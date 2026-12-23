/**
 * Corpos das narrativas: moldes prontos, em poses, que o kit pinta e posiciona.
 *
 * Os bonecos de cabeça grande feitos de cilindros eram o que mais denunciava a
 * maquete. O corpo, a roupa e o rosto agora são malhas humanas, montadas fora
 * do app por `scripts/gerar-gente-narrativas` e guardadas em dois tamanhos:
 * perto da câmera e no meio da multidão. Créditos em
 * `docs/visual/narrativas-humanas/README.md`.
 */
export const PARTE = { pele: 0, cabelo: 1, roupa: 2, calca: 3, sapato: 4, branco: 5, iris: 6, labio: 7, gola: 8, cinto: 9 } as const;
export const BICHO = { pelo: 0, crina: 1, couro: 2, casco: 3, chifre: 4, madeira: 5, vela: 6, corda: 7 } as const;
export interface Molde { pos: Float32Array; nor: Float32Array; /** Quanto do céu cada vértice enxerga. */ ceu: Float32Array; tri: Uint16Array; parte: Uint8Array; direita?: readonly number[]; esquerda?: readonly number[] }
type Colecao = Map<string, Molde>;
interface Registro { n: string; v: number; t: number; p: number; m: number; o: number; i: number; k: number; d?: number[]; e?: number[] }

export function lerMoldes(dados: ArrayBuffer): Colecao {
  const tam = new DataView(dados).getUint32(0, true), lista = JSON.parse(new TextDecoder().decode(new Uint8Array(dados, 4, tam))) as Registro[], b = 4 + tam, saida: Colecao = new Map();
  for (const r of lista) {
    const p = new Int16Array(dados, b + r.p, r.v * 3), m = new Int8Array(dados, b + r.m, r.v * 3), o = new Uint8Array(dados, b + r.o, r.v);
    saida.set(r.n, { pos: Float32Array.from(p, x => x / 32767 * 1.4), nor: Float32Array.from(m, x => x / 127), ceu: Float32Array.from(o, x => x / 255), tri: new Uint16Array(dados, b + r.i, r.t * 3), parte: new Uint8Array(dados, b + r.k, r.t), direita: r.d, esquerda: r.e });
  }
  return saida;
}

let perto: Colecao = new Map(), longe: Colecao = new Map(), pedido: Promise<void> | null = null;
export const ARQUIVOS_DE_MOLDES = ['gente.bin', 'gente-longe.bin', 'bichos.bin', 'bichos-longe.bin'] as const;
export function usarGente(a: ArrayBuffer, b: ArrayBuffer, c: ArrayBuffer, d: ArrayBuffer) { perto = new Map([...lerMoldes(a), ...lerMoldes(c)]); longe = new Map([...lerMoldes(b), ...lerMoldes(d)]); }
export const molde = (nome: string, simples: boolean) => (simples ? longe : perto).get(nome);
/** Sem os moldes a cena se conta sem gente; por isso o palco espera por eles. */
export function carregarGente(): Promise<void> {
  const pegar = async (f: string) => { const r = await fetch(`/visual-assets/narrativas/${f}`); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.arrayBuffer(); };
  return pedido ??= Promise.all(ARQUIVOS_DE_MOLDES.map(pegar)).then(([a, b, c, d]) => usarGente(a, b, c, d)).catch(() => { pedido = null; });
}
