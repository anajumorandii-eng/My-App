// Conteúdo das imagens e folhas de PDF dos Cadernos, guardado fora da
// página. IndexedDB, e não localStorage: o localStorage tem uns 5 MB por
// origem e um PDF de vinte folhas já passaria disso sozinho.

const DB = 'crivo-notebook-assets';
const STORE = 'assets';
const cache = new Map<string, string>();

function open(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  const db = await open();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
}

/** O uid entra na chave pelo mesmo motivo do localStorage: troca de conta no aparelho. */
const key = (uid: string | null, id: string) => `${uid ?? 'local'}:${id}`;

export async function getLocalAsset(uid: string | null, id: string): Promise<string | null> {
  const k = key(uid, id);
  if (cache.has(k)) return cache.get(k)!;
  const v = await run<string>('readonly', (s) => s.get(k) as IDBRequest<string>);
  if (typeof v === 'string') cache.set(k, v);
  return typeof v === 'string' ? v : null;
}

export async function putLocalAsset(uid: string | null, id: string, data: string): Promise<boolean> {
  cache.set(key(uid, id), data);
  return (await run('readwrite', (s) => s.put(data, key(uid, id)))) !== null;
}

export async function deleteLocalAsset(uid: string | null, id: string): Promise<void> {
  cache.delete(key(uid, id));
  await run('readwrite', (s) => s.delete(key(uid, id)));
}

export function peekAsset(uid: string | null, id: string): string | undefined {
  return cache.get(key(uid, id));
}
