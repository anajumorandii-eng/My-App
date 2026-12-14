// Converte imagem e PDF em folhas dos Cadernos, no navegador.
//
// Cada resultado vira um documento próprio no Firestore, que aceita até
// 1 MiB. Por isso a imagem é reduzida e recomprimida até caber em
// ASSET_MAX_CHARS. Ir baixando a qualidade, em vez de recusar o arquivo,
// faz uma foto de celular de 12 MP entrar sem pedir nada à estudante.

export const ASSET_MAX_CHARS = 900_000;
export const PDF_PAGE_LIMIT = 60;

function canvasToData(canvas: HTMLCanvasElement): string {
  for (const q of [0.85, 0.75, 0.62, 0.5, 0.4]) {
    const data = canvas.toDataURL('image/webp', q);
    // Safari antigo ignora webp e devolve PNG; aí o JPEG é o que comprime.
    const out = data.startsWith('data:image/webp') ? data : canvas.toDataURL('image/jpeg', q);
    if (out.length <= ASSET_MAX_CHARS) return out;
  }
  return '';
}

function shrink(canvas: HTMLCanvasElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.round(canvas.width * 0.75); c.height = Math.round(canvas.height * 0.75);
  c.getContext('2d')!.drawImage(canvas, 0, 0, c.width, c.height);
  return c;
}

function encode(canvas: HTMLCanvasElement): { data: string; w: number; h: number } | null {
  let c = canvas;
  for (let i = 0; i < 5; i++) {
    const data = canvasToData(c);
    if (data) return { data, w: c.width, h: c.height };
    c = shrink(c);
  }
  return null;
}

export async function imageFileToAsset(file: File, maxSide = 1600): Promise<{ data: string; w: number; h: number } | null> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return null;
  const k = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * k)); canvas.height = Math.max(1, Math.round(bitmap.height * k));
  const ctx = canvas.getContext('2d')!;
  // Fundo branco: PNG transparente viraria preto ao passar para JPEG.
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  return encode(canvas);
}

export interface PdfImport { pages: { data: string; w: number; h: number }[]; total: number; truncated: boolean }

export async function pdfFileToAssets(file: File, onProgress?: (done: number, total: number) => void, width = 1240): Promise<PdfImport> {
  const pdfjs = await import('pdfjs-dist');
  const worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const total = doc.numPages;
  const count = Math.min(total, PDF_PAGE_LIMIT);
  const pages: PdfImport['pages'] = [];
  for (let i = 1; i <= count; i++) {
    const page = await doc.getPage(i);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: width / base.width });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width); canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    const out = encode(canvas);
    if (out) pages.push(out);
    page.cleanup();
    onProgress?.(i, count);
  }
  await doc.destroy();
  return { pages, total, truncated: total > count };
}
