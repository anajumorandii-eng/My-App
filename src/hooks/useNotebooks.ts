import { useCallback, useEffect, useRef, useState } from 'react';
import { collection, deleteDoc, doc, getDoc, getDocs, setDoc, writeBatch } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firestore';
import { assetsInUse, encodePage, newId, parseNotebook, parseNotebooks, parsePage, type Notebook } from '../lib/notebooks';
import { deleteLocalAsset, getLocalAsset, putLocalAsset } from '../lib/notebookAssets';

// O caderno vive primeiro no navegador: escrever à mão não pode esperar a
// rede a cada traço. Com conta, cada página também vai para
// users/{uid}/notebooks/{id}/pages/{pageId}; uma página por documento porque
// um caderno inteiro estoura o limite de 1 MiB do Firestore.
//
// A chave local leva o uid: sem isso, quem trocasse de conta no mesmo
// aparelho abriria os cadernos da conta anterior.
export const NOTEBOOKS_KEY = 'crivo-notebooks-v1';
const localKey = (uid: string | null) => `${NOTEBOOKS_KEY}:${uid ?? 'local'}`;

function readLocal(uid: string | null): Notebook[] {
  try {
    const raw = localStorage.getItem(localKey(uid));
    return raw ? parseNotebooks(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

function writeLocal(uid: string | null, notebooks: Notebook[]): boolean {
  try {
    localStorage.setItem(localKey(uid), JSON.stringify(notebooks.map((nb) => ({ ...nb, pages: nb.pages.map(encodePage) }))));
    return true;
  } catch {
    // Cota do navegador cheia. Avisa mesmo com conta: o envio à nuvem é
    // adiado e pode não acontecer (offline, app fechado antes do envio).
    return false;
  }
}

const meta = (nb: Notebook) => ({
  id: nb.id, title: nb.title, subject: nb.subject, cover: nb.cover, hasCover: nb.hasCover, paper: nb.paper, tone: nb.tone,
  // Firestore recusa campo undefined; sem ilustração o campo some.
  ...(nb.coverArt ? { coverArt: nb.coverArt } : {}),
  ...(nb.cards?.length ? { cards: nb.cards } : {}),
  createdAt: nb.createdAt, updatedAt: nb.updatedAt, pageIds: nb.pages.map((p) => p.id),
});

async function loadRemote(uid: string): Promise<Notebook[]> {
  const snap = await getDocs(collection(db, 'users', uid, 'notebooks'));
  const out: Notebook[] = [];
  for (const d of snap.docs) {
    const data = d.data() as Record<string, unknown>;
    const pagesSnap = await getDocs(collection(db, 'users', uid, 'notebooks', d.id, 'pages'));
    const byId = new Map(pagesSnap.docs.map((p) => [p.id, parsePage(p.data())]));
    const order = Array.isArray(data.pageIds) ? (data.pageIds as unknown[]).filter((v): v is string => typeof v === 'string') : [...byId.keys()];
    const nb = parseNotebook({ ...data, pages: order.map((id) => byId.get(id)).filter(Boolean) });
    if (nb) out.push(nb);
  }
  return out;
}

type Job = { nb: Notebook; pageIds: Set<string>; removed: Set<string>; metaChanged: boolean };

export function useNotebooks() {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [notebooks, setNotebooks] = useState<Notebook[]>(() => readLocal(uid));
  const [loading, setLoading] = useState(Boolean(uid));
  const [warning, setWarning] = useState<string | null>(null);
  const pending = useRef(new Map<string, Job>());
  // Imagens ainda não enviadas: { nbId, id }. Vão antes das páginas no flush,
  // para nenhuma página na nuvem apontar para um asset que lá não existe.
  const pendingAssets = useRef(new Map<string, { nbId: string; id: string }>());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef(notebooks);
  latest.current = notebooks;

  useEffect(() => {
    setNotebooks(readLocal(uid));
    if (!uid) { setLoading(false); return; }
    let cancelled = false;
    setLoading(true);
    loadRemote(uid).then((remote) => {
      if (cancelled) return;
      // Junta por id ficando com a versão mais nova: o que foi escrito
      // offline neste aparelho não é apagado pela cópia antiga da nuvem.
      // A versão local mais nova volta para a fila de envio: um envio que
      // falhou na sessão anterior não pode ficar só neste aparelho para sempre.
      const local = readLocal(uid);
      const merged = new Map(remote.map((nb) => [nb.id, nb]));
      let stale = false;
      for (const nb of local) {
        const other = merged.get(nb.id);
        if (!other || nb.updatedAt > other.updatedAt) {
          merged.set(nb.id, nb);
          const ids = new Set(nb.pages.map((p) => p.id));
          pending.current.set(nb.id, {
            nb, pageIds: ids, metaChanged: true,
            removed: new Set((other?.pages ?? []).map((p) => p.id).filter((id) => !ids.has(id))),
          });
          // A fila de imagens vive só na memória: se a sessão anterior fechou
          // antes de enviá-las, as páginas recuperadas subiriam apontando para
          // imagens que a nuvem não tem. O flush pula o que não estiver no
          // aparelho, e reenviar uma que já subiu só a regrava.
          for (const id of assetsInUse(nb)) pendingAssets.current.set(`${nb.id}/${id}`, { nbId: nb.id, id });
          stale = true;
        }
      }
      const list = [...merged.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      setNotebooks(list);
      writeLocal(uid, list);
      if (stale) scheduleRef.current();
    }).catch(() => {
      if (!cancelled) setWarning('Sem conexão com a nuvem agora: os cadernos ficam salvos neste aparelho.');
    }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [uid]);

  const flush = useCallback(async () => {
    timer.current = null;
    if (!uid) { pending.current.clear(); pendingAssets.current.clear(); return; }
    let failed = false;
    for (const [k, a] of [...pendingAssets.current]) {
      const data = await getLocalAsset(uid, a.id);
      if (!data) { pendingAssets.current.delete(k); continue; }
      try {
        await setDoc(doc(db, 'users', uid, 'notebooks', a.nbId, 'assets', a.id), { data });
        pendingAssets.current.delete(k);
      } catch { failed = true; }
    }
    // Sem as imagens na nuvem, as páginas esperam: subir só a página deixaria
    // outro aparelho com um quadro vazio no lugar da imagem.
    if (failed) {
      setWarning('Não consegui enviar a última alteração para a nuvem; ela continua salva neste aparelho e será reenviada.');
      return;
    }
    const jobs = [...pending.current.values()];
    pending.current.clear();
    for (const job of jobs) {
      try {
        const base = doc(db, 'users', uid, 'notebooks', job.nb.id);
        const batch = writeBatch(db);
        if (job.metaChanged) batch.set(base, meta(job.nb));
        for (const page of job.nb.pages) if (job.pageIds.has(page.id)) batch.set(doc(base, 'pages', page.id), encodePage(page));
        for (const id of job.removed) batch.delete(doc(base, 'pages', id));
        await batch.commit();
      } catch {
        // Devolve o job à fila, somando ao que chegou depois, para a próxima
        // gravação reenviar também estas páginas.
        failed = true;
        const later = pending.current.get(job.nb.id);
        if (later) {
          for (const id of job.pageIds) later.pageIds.add(id);
          for (const id of job.removed) if (!later.nb.pages.some((p) => p.id === id)) later.removed.add(id);
          later.metaChanged = later.metaChanged || job.metaChanged;
        } else {
          pending.current.set(job.nb.id, job);
        }
      }
    }
    setWarning(failed ? 'Não consegui enviar a última alteração para a nuvem; ela continua salva neste aparelho e será reenviada.' : null);
  }, [uid]);

  const schedule = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { void flush(); }, 1200);
  }, [flush]);

  const scheduleRef = useRef(schedule);
  scheduleRef.current = schedule;

  useEffect(() => () => { if (timer.current) { clearTimeout(timer.current); void flush(); } }, [flush]);

  /** Grava o caderno; `changedPages` diz quais páginas subir (omitido = todas). */
  const save = useCallback((nb: Notebook, changedPages?: string[]) => {
    const prev = latest.current.find((n) => n.id === nb.id);
    const next = [nb, ...latest.current.filter((n) => n.id !== nb.id)];
    setNotebooks(next);
    if (!writeLocal(uid, next)) setWarning(uid
      ? 'O armazenamento deste navegador encheu: a última alteração depende do envio à nuvem. Mantenha a conexão até ele terminar.'
      : 'O armazenamento deste navegador encheu. Entre na sua conta para guardar os cadernos na nuvem.');
    const job = pending.current.get(nb.id) ?? { nb, pageIds: new Set<string>(), removed: new Set<string>(), metaChanged: false };
    job.nb = nb;
    for (const id of changedPages ?? nb.pages.map((p) => p.id)) job.pageIds.add(id);
    const ids = new Set(nb.pages.map((p) => p.id));
    for (const p of prev?.pages ?? []) if (!ids.has(p.id)) job.removed.add(p.id);
    job.metaChanged = job.metaChanged || !prev || JSON.stringify(meta(prev)) !== JSON.stringify(meta(nb));
    pending.current.set(nb.id, job);
    schedule();
  }, [uid, schedule]);

  /**
   * Põe a ilustração na capa lendo o caderno no momento da gravação: a
   * geração leva até dois minutos, e gravar a cópia de quando ela começou
   * apagaria o que a estudante escreveu nesse meio tempo.
   */
  const setCoverArt = useCallback((nbId: string, asset: string) => {
    const current = latest.current.find((n) => n.id === nbId);
    if (current) save({ ...current, coverArt: asset, updatedAt: new Date().toISOString() }, []);
  }, [save]);

  /** Guarda o conteúdo de uma imagem e devolve o id que a página referencia. */
  const addAsset = useCallback(async (nbId: string, data: string) => {
    const id = newId('as');
    const ok = await putLocalAsset(uid, id, data);
    if (!ok && !uid) setWarning('Este navegador não deixou guardar a imagem. Entre na sua conta para guardá-la na nuvem.');
    if (uid) { pendingAssets.current.set(`${nbId}/${id}`, { nbId, id }); schedule(); }
    return id;
  }, [uid, schedule]);

  const loadAsset = useCallback(async (nbId: string, id: string) => {
    const local = await getLocalAsset(uid, id);
    if (local || !uid) return local;
    try {
      const snap = await getDoc(doc(db, 'users', uid, 'notebooks', nbId, 'assets', id));
      const data = snap.data()?.data;
      if (typeof data !== 'string') return null;
      await putLocalAsset(uid, id, data);
      return data;
    } catch {
      return null;
    }
  }, [uid]);

  const remove = useCallback(async (id: string) => {
    const target = latest.current.find((n) => n.id === id);
    if (target) for (const a of assetsInUse(target)) { void deleteLocalAsset(uid, a); pendingAssets.current.delete(`${id}/${a}`); }
    const next = latest.current.filter((n) => n.id !== id);
    setNotebooks(next);
    writeLocal(uid, next);
    pending.current.delete(id);
    if (!uid || !target) return;
    try {
      const base = doc(db, 'users', uid, 'notebooks', id);
      await Promise.all(target.pages.map((p) => deleteDoc(doc(base, 'pages', p.id))));
      const assets = await getDocs(collection(base, 'assets'));
      await Promise.all(assets.docs.map((a) => deleteDoc(a.ref)));
      await deleteDoc(base);
    } catch {
      setWarning('Não consegui apagar o caderno na nuvem agora.');
    }
  }, [uid]);

  return { notebooks, loading, warning, save, remove, flush, addAsset, loadAsset, setCoverArt, signedIn: Boolean(uid) };
}

