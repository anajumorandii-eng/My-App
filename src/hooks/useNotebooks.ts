import { useCallback, useEffect, useRef, useState } from 'react';
import { collection, deleteDoc, doc, getDocs, writeBatch } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firestore';
import { encodePage, parseNotebook, parseNotebooks, parsePage, type Notebook } from '../lib/notebooks';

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
    // Cota do navegador cheia: com conta, a nuvem ainda guarda; sem conta,
    // a tela avisa em vez de fingir que salvou.
    return false;
  }
}

const meta = (nb: Notebook) => ({
  id: nb.id, title: nb.title, subject: nb.subject, cover: nb.cover, paper: nb.paper,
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

export function useNotebooks() {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [notebooks, setNotebooks] = useState<Notebook[]>(() => readLocal(uid));
  const [loading, setLoading] = useState(Boolean(uid));
  const [warning, setWarning] = useState<string | null>(null);
  const pending = useRef(new Map<string, { nb: Notebook; pageIds: Set<string>; removed: Set<string>; metaChanged: boolean }>());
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
      const local = readLocal(uid);
      const merged = new Map(remote.map((nb) => [nb.id, nb]));
      for (const nb of local) {
        const other = merged.get(nb.id);
        if (!other || nb.updatedAt > other.updatedAt) merged.set(nb.id, nb);
      }
      const list = [...merged.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      setNotebooks(list);
      writeLocal(uid, list);
    }).catch(() => {
      if (!cancelled) setWarning('Sem conexão com a nuvem agora: os cadernos ficam salvos neste aparelho.');
    }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [uid]);

  const flush = useCallback(async () => {
    timer.current = null;
    if (!uid) { pending.current.clear(); return; }
    const jobs = [...pending.current.values()];
    pending.current.clear();
    try {
      for (const job of jobs) {
        const base = doc(db, 'users', uid, 'notebooks', job.nb.id);
        const batch = writeBatch(db);
        if (job.metaChanged) batch.set(base, meta(job.nb));
        for (const page of job.nb.pages) if (job.pageIds.has(page.id)) batch.set(doc(base, 'pages', page.id), encodePage(page));
        for (const id of job.removed) batch.delete(doc(base, 'pages', id));
        await batch.commit();
      }
      setWarning(null);
    } catch {
      setWarning('Não consegui enviar a última alteração para a nuvem; ela continua salva neste aparelho.');
    }
  }, [uid]);

  const schedule = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { void flush(); }, 1200);
  }, [flush]);

  useEffect(() => () => { if (timer.current) { clearTimeout(timer.current); void flush(); } }, [flush]);

  /** Grava o caderno; `changedPages` diz quais páginas subir (omitido = todas). */
  const save = useCallback((nb: Notebook, changedPages?: string[]) => {
    const prev = latest.current.find((n) => n.id === nb.id);
    const next = [nb, ...latest.current.filter((n) => n.id !== nb.id)];
    setNotebooks(next);
    if (!writeLocal(uid, next) && !uid) setWarning('O armazenamento deste navegador encheu. Entre na sua conta para guardar os cadernos na nuvem.');
    const job = pending.current.get(nb.id) ?? { nb, pageIds: new Set<string>(), removed: new Set<string>(), metaChanged: false };
    job.nb = nb;
    for (const id of changedPages ?? nb.pages.map((p) => p.id)) job.pageIds.add(id);
    const ids = new Set(nb.pages.map((p) => p.id));
    for (const p of prev?.pages ?? []) if (!ids.has(p.id)) job.removed.add(p.id);
    job.metaChanged = job.metaChanged || !prev || JSON.stringify(meta(prev)) !== JSON.stringify(meta(nb));
    pending.current.set(nb.id, job);
    schedule();
  }, [uid, schedule]);

  const remove = useCallback(async (id: string) => {
    const target = latest.current.find((n) => n.id === id);
    const next = latest.current.filter((n) => n.id !== id);
    setNotebooks(next);
    writeLocal(uid, next);
    pending.current.delete(id);
    if (!uid || !target) return;
    try {
      const base = doc(db, 'users', uid, 'notebooks', id);
      await Promise.all(target.pages.map((p) => deleteDoc(doc(base, 'pages', p.id))));
      await deleteDoc(base);
    } catch {
      setWarning('Não consegui apagar o caderno na nuvem agora.');
    }
  }, [uid]);

  return { notebooks, loading, warning, save, remove, flush, signedIn: Boolean(uid) };
}

