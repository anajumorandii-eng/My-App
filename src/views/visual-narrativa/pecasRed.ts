import type { Kit } from './cenario';
type Trio = readonly [number, number, number];
import { hoje } from './pecasSoc';
type Quem = Parameters<Kit['pessoa']>[1];

/** Folha de prova em pé, com a letra em traços. `marcas` pinta a linha por trás; `cheias` diz quantas já foram escritas. */
export const folhao = (k: Kit, p: Trio, o: { w?: number; h?: number; linhas?: number; cheias?: number; marcas?: Readonly<Record<number, string>>; rot?: number; pes?: boolean; tinta?: string } = {}) => k.em(p, () => {
  const w = o.w ?? 1.5, h = o.h ?? 1.9, n = o.linhas ?? 14, passo = (h - .24) / n, cheias = o.cheias ?? n;
  k.com('liso', () => { k.bloco('#fffaf0', [0, 0, 0], [w, h, .04]); k.bloco('#e8c0b8', [-w / 2 + .13, .04, .021], [.012, h - .08, .004]); });
  for (let i = 0; i < n; i++) {
    const y = h - .14 - i * passo;
    k.com('liso', () => { if (o.marcas?.[i]) k.bloco(o.marcas[i], [.06, y - passo * .34, .022], [w - .26, passo * .86, .006]); k.bloco('#c8d2da', [0, y - passo * .36, .022], [w - .06, .006, .004]); });
    if (i >= cheias) continue;
    let x = -w / 2 + .19 + (i % 5 === 0 ? .14 : 0); const fim = w / 2 - .1 - (i % 5 === 4 ? w * .34 : 0);
    k.com('liso', () => { for (let j = 0; x < fim; j++) { const l = Math.min(fim - x, .09 + ((i * 7 + j * 5) % 6) * .035); if (l > .03) k.bloco(o.tinta ?? '#2f3a52', [x + l / 2, y - passo * .26, .027], [l, passo * .32, .006]); x += l + .045; } });
  }
  if (o.pes !== false && p[1] > .1) k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [s * w * .36, -p[1], -.12], [s * w * .36, h * .7, -.05], .035); k.bloco('#7a5236', [0, -.06, .02], [w * .95, .06, .16]); });
}, o.rot ?? 0);

/** Alvo de anéis: o miolo é o recorte; os anéis de fora, o assunto. */
export const alvo = (k: Kit, [x, y, z]: Trio, r = .8, cores: readonly string[] = ['#2f5a78', '#f4ecd8', '#5a86a0', '#f4ecd8', '#c8402e']) => {
  k.com('palha', () => k.cilindro('#c9a866', [x, y, z - .16], r * 1.06, .14, r * 1.06, 40, [Math.PI / 2, 0, 0]));
  k.com('pintura', () => cores.forEach((c, i) => k.cilindro(c, [x, y, z - .07 + i * .01], r * (1 - i / cores.length), .02, r * (1 - i / cores.length), 40, [Math.PI / 2, 0, 0])));
  k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#6a4630', [x + s * r * .8, 0, z - .3], [x + s * r * .3, y + r * .9, z - .2], .05); });
};
/** Flecha cravada: a ponta fica em `ate`, a haste sai na direção de `de`. */
export const flecha = (k: Kit, ate: Trio, c = '#c8402e', vem: Trio = [.35, .25, .75]) => { const f: Trio = [ate[0] + vem[0], ate[1] + vem[1], ate[2] + vem[2]], m: Trio = [ate[0] + vem[0] * .74, ate[1] + vem[1] * .74, ate[2] + vem[2] * .74]; k.com('madeira', () => k.viga('#8a5f3c', ate, f, .018)); k.com('pano', () => k.viga(c, m, f, .05, 4)); };

/** Quem corrige: mesa, pilha de provas, luminária e caneta vermelha. */
export const corretor = (k: Kit, x: number, z: number, quem: Quem = hoje(2), w = 1.5) => {
  k.pessoa([x, 0, z - .5], { ...quem, rot: 0, esc: 1.6 }); k.mesa([x, 0, z], w, .7, { h: .52, papeis: 1 });
  k.com('liso', () => { for (let i = 0; i < 9; i++) k.bloco(i % 3 ? '#fffaf0' : '#f0e6d0', [x - w * .32 + (i % 2) * .02, .52 + i * .022, z], [.32, .02, .42]); });
  k.com('metal', () => { k.cilindro('#2f5a4a', [x + w * .36, .52, z - .1], .09, .03, .09, 22); k.viga('#c8a050', [x + w * .36, .54, z - .1], [x + w * .36, .92, z - .1], .018); k.cone('#2f7a5a', [x + w * .36, .84, z - .1], .17, .16, 22); }); k.luzinha('#fff0c0', [x + w * .36, .85, z - .1], .04);
  k.viga('#c8302a', [x + .1, .56, z + .12], [x + .32, .56, z + .02], .018);
};

/** As cinco competências em colunas de 0 a 200. */
export const competencias = (k: Kit, notas: readonly number[], x: number, z: number, o: { passo?: number; alto?: number; cores?: readonly string[] } = {}) => {
  const p = o.passo ?? .72, a = o.alto ?? 1.5, c = o.cores ?? ['#2f5a78', '#b8802a', '#2f6a5a', '#6a4a8a', '#a83a30'];
  notas.forEach((n, i) => { const px = x + (i - (notas.length - 1) / 2) * p; k.com('marmore', () => { k.cilindro('#d8d0be', [px, 0, z], .27, .08, .27, 30); k.surgir(() => k.cilindro(c[i % c.length], [px, .08, z], .2, Math.max(.03, n / 200 * a), .2, 30), i * .06, .3 + i * .1); });
    k.placa(`${n}`, [px, .1, z + .34], { w: .44, h: .22, fundo: '#fffaf0', tinta: c[i % c.length] }); });
};

/** Tesoura aberta, deitada em pé diante da câmera. */
export const tesoura = (k: Kit, p: Trio, e = 1, giro = 0) => k.em(p, () => { k.com('metal', () => { for (const s of [-1, 1]) k.viga('#c8ccd0', [0, 0, s * .01], [s * .2 * e, .55 * e, s * .01], .04 * e, 4, .012 * e); k.esfera('#8a9298', [0, 0, .03], .035 * e, [1, 1, .6], 2); }); k.com('pintura', () => { for (const s of [-1, 1]) { k.viga('#c83a30', [0, 0, 0], [s * .1 * e, -.16 * e, 0], .035 * e); k.anel('#c83a30', [s * .15 * e, -.27 * e, 0], .1 * e, .028 * e, [0, 0, 0]); } }); }, giro);

/** Tábuas numeradas de um fio que passa de poste a poste: o encadeamento dos parágrafos. */
export const varal = (k: Kit, textos: readonly string[], z: number, y = 1.15, w = 1.45, cores: readonly string[] = ['#2f5a78', '#b8802a', '#2f6a5a', '#a83a30']) => { const n = textos.length, L = w * n + .3; k.com('madeira', () => { for (const s of [-1, 1]) k.cilindro('#6a4630', [s * (L / 2 + .1), 0, z], .05, y + .72, .05, 14); }); k.viga('#d8c8a0', [-L / 2 - .1, y + .66, z], [L / 2 + .1, y + .66, z], .014);
  textos.forEach((t, i) => k.placa(t, [(i - (n - 1) / 2) * w, y, z + .03], { w: w - .16, h: .6, fundo: cores[i % cores.length], tinta: '#fffaf0' })); };
