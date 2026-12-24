import type { Kit } from './cenario';
import type { Pessoa } from './kit';
import { hoje } from './pecasSoc';

/** Peças de linguagem: a frase vira objeto da cena, e a relação entre palavras, um fio visível. */
type Trio = readonly [number, number, number];
type Palavra = string | readonly [texto: string, fundo: string, tinta?: string];
const larg = (t: string, h: number) => Math.max(h * .8, t.length * h * .38 + h * .55);

/** Frase montada em placas sobre um trilho de madeira. Devolve o centro de cada palavra, para ligar umas às outras. */
export const frase = (k: Kit, palavras: readonly Palavra[], [x, y, z]: Trio, o: { h?: number; solta?: boolean; vao?: number } = {}) => {
  const h = o.h ?? .36, vao = o.vao ?? .07, ws = palavras.map(p => larg(typeof p === 'string' ? p : p[0], h)), total = ws.reduce((a, b) => a + b + vao, -vao); let cx = x - total / 2;
  const xs = palavras.map((p, i) => { const [t, f, c] = typeof p === 'string' ? [p, '#fbf5e6', '#2a2430'] : [p[0], p[1], p[2] ?? '#fffaf0'], m = cx + ws[i] / 2; cx += ws[i] + vao; k.placa(t, [m, y, z], { w: ws[i], h, fundo: f, tinta: c }); return m; });
  if (!o.solta) k.com('madeira', () => { k.bloco('#6a4630', [x, y - .08, z], [total + .24, .08, .2]); for (const s of [-1, 1]) { k.bloco('#5a3a26', [x + s * total * .42, 0, z], [.08, Math.max(.02, y - .08), .1]); k.bloco('#5a3a26', [x + s * total * .42, 0, z], [.14, .05, .46]); } });
  return xs;
};
/** Fio em arco entre dois pontos, com uma luz que o percorre no sentido da relação. */
export const elo = (k: Kit, a: Trio, b: Trio, c = '#e0a030', alto = .5) => {
  const em = (f: number): Trio => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(f * Math.PI) * alto, a[2] + (b[2] - a[2]) * f];
  for (let i = 0; i < 16; i++) k.viga(c, em(i / 16), em((i + 1) / 16), .02, 8);
  k.esfera(c, a, .05, [1, 1, 1], 2); k.esfera(c, b, .05, [1, 1, 1], 2);
  k.vivo(() => k.luzinha(c, [0, 0, 0], .06), (g, t) => { const p = em((t * .35) % 1); g.position.set(p[0], p[1], p[2]); });
};
/** Balão de fala. `lado` diz para onde desce a ponta: -1 esquerda, 1 direita. */
export const balao = (k: Kit, texto: string, [x, y, z]: Trio, o: { w?: number; h?: number; lado?: number; fundo?: string; tinta?: string; pensa?: boolean } = {}) => {
  const linhas = texto.split('\n'), h = o.h ?? .26 * linhas.length + .08, w = o.w ?? Math.max(...linhas.map(l => l.length)) * .105 + .3, f = o.fundo ?? '#fffdf6', l = o.lado ?? -1;
  k.vivo(() => { const r = h * .32, pts: [number, number][] = []; for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]] as const) for (let i = 0; i <= 5; i++) { const a = (a0 + i / 5) * Math.PI / 2; pts.push([sx * (w / 2 + .06 - r) + Math.cos(a) * r, h / 2 + sy * (h / 2 + .06 - r) + Math.sin(a) * r]); }
    k.chapa(f, pts, [0, 0, -.03], 0, .05);
    if (o.pensa) { k.esfera(f, [l * w * .28, -.16, 0], .07, [1.2, 1, .5], 3); k.esfera(f, [l * w * .34, -.32, 0], .045, [1.2, 1, .5], 3); } else k.chapa(f, [[l * w * .16, 0], [l * w * .16 + l * .2, 0], [l * w * .16 + l * .24, -.28]], [0, 0, -.03], 0, .05);
    k.placa(texto, [0, 0, .02], { w, h, fundo: f, tinta: o.tinta });
  }, (g, t) => { g.position.set(x, y + Math.sin(t * .9 + x) * .02, z); });
};
/** Acervo: estantes cheias ao fundo e escada de correr. */
export const acervo = (k: Kit, z = -1.7, n = 4) => { for (let i = 0; i < n; i++) k.estante([(i - (n - 1) / 2) * 1.85, 0, z], 1.75, 2.3, 0); k.com('madeira', () => { for (const s of [-.17, .17]) k.viga('#8a5f3c', [n * .55 + s, 0, z + .75], [n * .55 + s, 2.1, z + .28], .025); for (let i = 1; i < 8; i++) k.viga('#8a5f3c', [n * .55 - .17, i * .25, z + .75 - i * .056], [n * .55 + .17, i * .25, z + .75 - i * .056], .016); }); };
/** Balcão de atendimento com quem atende, livros e luminária. */
export const balcao = (k: Kit, x: number, z: number, quem: Partial<Pessoa> = hoje(1), w = 1.8) => { k.pessoa([x - .1, 0, z - .5], { ...quem, rot: 0, esc: 1.55 }); k.com('madeira', () => { k.bloco('#8a5f3c', [x, 0, z], [w, .52, .5]); k.bloco('#a87a50', [x, .52, z], [w + .12, .05, .6]); for (let i = 0; i < 3; i++) k.bloco('#7a5232', [x + (i - 1) * w * .31, .08, z + .255], [w * .26, .36, .02]); }); for (let i = 0; i < 4; i++) k.bloco(['#8a2d3a', '#2f5a78', '#c08a3a', '#4a7a5a'][i], [x + w * .32, .57 + i * .05, z], [.3, .045, .22], [0, i * .15, 0]); k.com('metal', () => { k.cilindro('#3a4046', [x - w * .36, .57, z], .08, .02, .08, 18); k.viga('#3a4046', [x - w * .36, .58, z], [x - w * .36, .85, z], .014); k.cone('#2f6a5a', [x - w * .36, .82, z], .13, .12, 20); }); };
/** Porta com batente; `placa` escreve na folha, `cadeado` a tranca. */
export const porta = (k: Kit, x: number, z: number, o: { c?: string; rot?: number; placa?: string; aberta?: boolean; cadeado?: boolean; w?: number; h?: number } = {}) => k.em([x, 0, z], () => { const w = o.w ?? .95, h = o.h ?? 1.85; k.com('madeira', () => { for (const s of [-1, 1]) k.bloco('#e8dcc4', [s * (w / 2 + .06), 0, 0], [.12, h + .1, .18]); k.bloco('#e8dcc4', [0, h, 0], [w + .3, .14, .2]); }); if (o.aberta) k.bloco('#2a2622', [0, 0, -.06], [w, h, .02]); const folha = () => { k.com('madeira', () => { k.bloco(o.c ?? '#7a4a30', [0, 0, 0], [w, h, .07]); for (const y of [.12, .98]) k.bloco('#5f3824', [0, y * h / 1.85, .036], [w * .7, .68 * h / 1.85, .02]); }); k.com('metal', () => k.esfera('#d0a848', [w * .38, h * .47, .08], .045, [1, 1, 1], 3)); if (o.placa) k.placa(o.placa, [0, h * .6, .06], { w: w * .86, h: .3, fundo: '#fbf5e6', tinta: '#a83228' }); if (o.cadeado) k.com('metal', () => { k.bloco('#d0a040', [w * .3, h * .32, .1], [.2, .18, .08]); k.anel('#a8b0b6', [w * .3, h * .32 + .2, .1], .07, .018, [0, 0, 0]); k.viga('#8a9298', [-w * .5, h * .42, .09], [w * .5, h * .42, .09], .025); }); }; if (o.aberta) k.em([-w * .48, 0, .42], folha, -1.25); else folha(); }, o.rot ?? 0);
/** Praça: banco, árvores, canteiro e chafariz baixo. */
export const praca = (k: Kit, z = -1.1) => { k.arvore([-3.3, 0, z], 1.6); k.arvore([3.4, 0, z - .2], 1.7); k.com('pedra', () => { k.cilindro('#c8c0ae', [0, 0, z - .5], 1.05, .22, .98, 36); k.cilindro('#c8c0ae', [0, .22, z - .5], .16, .5, .1, 18); k.cilindro('#c8c0ae', [0, .7, z - .5], .12, .1, .42, 26); }); k.agua([0, .2, z - .5], 1.7, 1.7, false, '#5aa0b0'); for (const s of [-1, 1]) k.bancos(1, [s * 2, z + .1], 1.1); for (let i = 0; i < 9; i++) k.moita([-3.7 + i * .92, 0, z - 1.5], .34, undefined, ['#e85a6a', '#f0c040', '#e8e0f0'][i % 3]); };
/** Gente comum de hoje, com ajustes por cima. */
export const eu = (i: number, mais: Partial<Pessoa> = {}): Partial<Pessoa> => ({ ...hoje(i), esc: 1.55, ...mais });
/** Ponte de arcos sobre a água, vista de frente. */
export const ponte = (k: Kit, x: number, z: number, w = 2, c = '#b8a888') => k.em([x, 0, z], () => {
  const n = Math.max(2, Math.round(w / .7)), v = w / n;
  k.com('pedra', () => { k.bloco(c, [0, .55, 0], [w + .2, .14, .62]); for (const s of [-1, 1]) k.bloco(c, [0, .69, s * .28], [w + .2, .14, .07]); for (let i = 0; i <= n; i++) k.bloco(c, [-w / 2 + i * v, 0, 0], [.16, .56, .58]); for (let i = 0; i < n; i++) for (const s of [-1, 1]) k.anel(c, [-w / 2 + (i + .5) * v, .24, s * .24], v * .42, .06, [0, 0, 0], Math.PI); });
});
/** Ônibus urbano, com a frente para +x. */
export const onibus = (k: Kit, c = '#3f7a9a', esc = 1) => k.em([0, 0, 0], () => {
  k.com('metal', () => { k.bloco(c, [0, .2, 0], [2.1, .82, .72]); k.bloco('#f0ece0', [0, .98, 0], [2.04, .07, .68]); k.bloco('#2a2e34', [0, .16, 0], [2.12, .08, .74]); });
  for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) k.bloco('#bfe0ea', [-.8 + i * .36, .6, s * .362], [.29, .3, .012]); k.bloco('#d8eef4', [.93, .28, s * .362], [.18, .66, .012]); for (const a of [-.68, .62]) { k.cilindro('#1c1c1e', [a, .07, s * .3], .17, .12, .17, 26, [Math.PI / 2, 0, 0]); k.cilindro('#a8b0b6', [a, .07, s * .32], .08, .12, .08, 18, [Math.PI / 2, 0, 0]); } }
  k.bloco('#bfe0ea', [1.052, .52, 0], [.012, .42, .6]); for (const s of [-.24, .24]) k.luzinha('#fff0b0', [1.06, .32, s], .045);
}, 0, esc);
/** Ímã em ferradura; as pontas apontam para baixo (rot 0) ou para o lado, conforme o giro. */
export const ima = (k: Kit, p: Trio, r = .3, giro = 0) => k.em(p, () => k.com('metal', () => { k.anel('#c83a30', [0, 0, 0], r, r * .24, [0, 0, giro], Math.PI); const c = Math.cos(giro), s = Math.sin(giro); for (const l of [-1, 1]) { const a: Trio = [l * r * c, l * r * s, 0]; k.viga('#c83a30', a, [a[0] + s * r * .5, a[1] - c * r * .5, 0], r * .24, 16); k.viga('#dfe4e6', [a[0] + s * r * .5, a[1] - c * r * .5, 0], [a[0] + s * r * .85, a[1] - c * r * .85, 0], r * .25, 16); } }));
/** Vírgula recortada em madeira pintada, em pé; `e` é a altura aproximada. */
export const virgula = (k: Kit, p: Trio, e = 1, c = '#a83a30') => k.em(p, () => k.com('pintura', () => k.chapa(c, [[-.16, .02], [.02, .1], [.16, .24], [.25, .42], [.27, .6], [.21, .76], [.08, .85], [-.08, .85], [-.21, .75], [-.25, .6], [-.2, .46], [-.08, .38], [.04, .37], [.02, .26], [-.06, .14]], [0, 0, 0], 0, .16)), 0, e);
