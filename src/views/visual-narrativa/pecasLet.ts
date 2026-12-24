import type { Kit } from './cenario';
import type { Pessoa, Trio } from './kit';
import { gente } from './turma';

/* Peças de ateliê, palco, sala e rua que as narrativas de Linguagens montam. */
type Quem = Partial<Pessoa>;
/** Quadro emoldurado de pé em `p`; `pintar` desenha no plano da tela, com a origem no meio da base. */
export const tela = (k: Kit, p: Trio, w: number, h: number, pintar: (k: Kit) => void, o: { rot?: number; ouro?: boolean; fundo?: string } = {}) => k.em(p, () => {
  k.com(o.ouro ? 'metal' : 'madeira', () => { const c = o.ouro ? '#c79a45' : '#5a3c26'; for (const s of [-1, 1]) k.bloco(c, [s * (w / 2 + .04), -.08, 0], [.08, h + .16, .09]); for (const y of [-.08, h]) k.bloco(c, [0, y, 0], [w, .08, .09]); });
  k.bloco(o.fundo ?? '#efe6d0', [0, 0, -.01], [w, h, .04]); k.em([0, 0, .016], () => pintar(k));
}, o.rot ?? 0);
/** Cavalete com a tela em cima. */
export const cavalete = (k: Kit, x: number, z: number, pintar: (k: Kit) => void, o: { w?: number; h?: number; rot?: number; fundo?: string; esc?: number } = {}) => k.em([x, 0, z], () => {
  const w = o.w ?? .9, h = o.h ?? 1.1; k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#8a6238', [s * w * .45, 0, .1], [s * .08, .62 + h + .2, -.08], .025); k.viga('#8a6238', [0, 0, -.55], [0, .62 + h, -.1], .025); k.bloco('#8a6238', [0, .52, .06], [w + .1, .05, .12]); });
  tela(k, [0, .62, .06], w, h, pintar, { fundo: o.fundo });
}, o.rot ?? 0, o.esc ?? 1);
/** Boca de cena: tablado, cortinas abertas, bambolina e luz de ribalta. */
export const teatro = (k: Kit, c = '#8c2430', w = 6.4) => {
  k.com('madeira', () => { k.bloco('#7a5232', [0, 0, -1], [w, .3, 2.6]); for (let i = 0; i < w / .4; i++) k.bloco('#4a3020', [-w / 2 + .2 + i * .4, .3, -1], [.012, .004, 2.6]); });
  k.com('pano', () => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.cilindro(i % 2 ? c : '#6e1a26', [s * (w / 2 - .08 - i * .13), .3, -.2 - (i % 2) * .08], .1, 2.7, .1, 14); for (let i = 0; i < w / .32; i++) k.cilindro(i % 2 ? c : '#6e1a26', [-w / 2 + .16 + i * .32, 2.62, -.12], .17, .42, .15, 14); k.bloco('#3a1a20', [0, .3, -2.3], [w, 2.6, .05]); });
  k.com('metal', () => k.bloco('#c79a45', [0, 2.6, .04], [w, .05, .03])); for (let i = 0; i < 9; i++) k.luzinha('#ffdf9a', [-w / 2 + .5 + i * (w - 1) / 8, .34, .25], .045);
};
/** Máquina de escrever com a folha no rolo. */
export const maquina = (k: Kit, p: Trio, esc = 1, rot = 0) => k.em(p, () => { k.com('metal', () => { k.bloco('#2f3a3c', [0, 0, 0], [.42, .1, .36]); k.bloco('#2f3a3c', [0, .1, -.07], [.4, .09, .16]); k.cilindro('#1c1e20', [0, -.03, -.08], .04, .5, .04, 16, [0, 0, -Math.PI / 2]); }); for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) k.cilindro('#efe6d2', [-.15 + i * .043 + j * .01, .1, .04 + j * .05], .016, .02, .016, 8); k.bloco('#fbf6ea', [0, .24, -.1], [.28, .3, .008], [-.2, 0, 0]); for (let i = 0; i < 4; i++) k.bloco('#6a5a4c', [-.02, .3 + i * .05, -.086 - i * .01], [.18, .008, .006], [-.2, 0, 0]); }, rot, esc);
/** Poltrona estofada; quem senta olha para a frente dela. */
export const poltrona = (k: Kit, x: number, z: number, quem?: Quem, o: { rot?: number; c?: string; esc?: number } = {}) => k.em([x, 0, z], () => { const c = o.c ?? '#7a3a34'; k.em([0, 0, 0], () => { k.com('pano', () => { k.bloco(c, [0, .08, 0], [.62, .24, .56]); k.bloco(c, [0, .1, -.27], [.66, .78, .14]); for (const s of [-1, 1]) { k.bloco(c, [s * .34, .08, .02], [.13, .42, .58]); k.cilindro(c, [s * .34, .21, .02], .075, .58, .075, 16, [Math.PI / 2, 0, 0]); } }); k.com('madeira', () => { for (const a of [-1, 1]) for (const b of [-1, 1]) k.cilindro('#3f2a1c', [a * .3, 0, b * .22], .03, .1, .04, 10); }); }, 0, .72); if (quem) k.pessoa([0, .05, .08], { ...quem, sentada: true, rot: 0 }); }, o.rot ?? 0, o.esc ?? 1.2);
/** Bonde elétrico aberto, com bancos e passageiros, virado para +x. */
export const bonde = (k: Kit, esc = 1, quem: (i: number) => Quem = gente) => k.em([0, 0, 0], () => {
  k.com('metal', () => { for (const x of [-.95, .95]) for (const s of [-.3, .3]) k.anel('#3a3c3e', [x, .16, s], .13, .035, [0, 0, 0]); k.bloco('#4a3a2c', [0, .24, 0], [3, .08, .86]); for (let i = 0; i < 6; i++) for (const s of [-.4, .4]) k.viga('#e8dcc0', [-1.3 + i * .52, .3, s], [-1.3 + i * .52, 1.24, s], .018); k.viga('#3a3c3e', [0, 1.36, 0], [-.6, 1.95, 0], .015); });
  k.com('madeira', () => { k.bloco('#a83a2c', [0, 1.24, 0], [3.1, .1, .96]); k.bloco('#efe2c0', [0, 1.18, 0], [3, .06, .92]); for (const x of [-1.46, 1.46]) k.bloco('#a83a2c', [x, .3, 0], [.08, .42, .84]); for (let i = 0; i < 5; i++) { k.bloco('#8a5a34', [-1.06 + i * .52, .46, 0], [.24, .04, .78]); k.bloco('#8a5a34', [-1.18 + i * .52, .46, 0], [.03, .28, .78]); } });
  for (let i = 0; i < 5; i++) k.pessoa([-1.02 + i * .52, .26, .16], { ...quem(i), sentada: true, rot: Math.PI / 2, esc: .92 }); k.luzinha('#ffe6a8', [1.53, .62, 0], .06);
}, 0, esc);
/** Violão ou guitarra de pé, com braço e cordas. */
/** Pequeno, vai deitado no colo de quem toca; grande, fica de pé encostado. */
export const violao = (k: Kit, p: Trio, o: { esc?: number; rot?: number; c?: string; eletrica?: boolean; colo?: boolean } = {}) => { const c = o.c ?? '#c08a4a'; const corpo = () => { k.com(o.eletrica ? 'metal' : 'madeira', () => { k.esfera(c, [0, .2, 0], .2, [1, .95, .28], 3); k.esfera(c, [0, .46, 0], .15, [1, .95, .34], 3); if (o.eletrica) for (const s of [-1, 1]) k.viga(c, [s * .1, .5, 0], [s * .17, .68, 0], .03); }); if (!o.eletrica) k.cilindro('#2a1a10', [0, .38, .045], .055, .012, .055, 20, [Math.PI / 2, 0, 0]); k.com('madeira', () => { k.bloco('#4a2e1c', [0, .55, .03], [.055, .62, .03]); k.bloco('#4a2e1c', [0, 1.16, .02], [.09, .14, .03]); k.bloco('#2a1a10', [0, .15, .06], [.14, .02, .02]); }); for (let i = 0; i < 4; i++) k.viga('#e8e2d0', [-.018 + i * .012, .16, .072], [-.018 + i * .012, 1.18, .05], .0025, 3); }; k.em(p, () => { if (o.colo ?? (o.esc ?? 1) < .8) k.vivo(corpo, (g, t) => { const a = 1.12 + Math.sin(t * 1.6) * .02; g.rotation.z = -a; g.position.set(-Math.sin(a) * .34, .34 - Math.cos(a) * .34, 0); }); else corpo(); }, o.rot ?? 0, o.esc ?? 1); };
/** Cama com cabeceira, travesseiro e coberta. */
export const cama = (k: Kit, x: number, z: number, o: { c?: string; rot?: number; quem?: Quem } = {}) => k.em([x, 0, z], () => { k.com('madeira', () => { k.bloco('#5f3f28', [0, .18, 0], [2, .1, .95]); k.bloco('#5f3f28', [-1, 0, 0], [.08, .95, .98]); k.bloco('#5f3f28', [1, 0, 0], [.08, .5, .98]); }); k.com('pano', () => { k.bloco('#f2ecdf', [0, .28, 0], [1.9, .14, .88]); k.bloco(o.c ?? '#7f8fa8', [.28, .4, 0], [1.34, o.quem ? .2 : .06, .92]); k.esfera('#fffaf0', [-.72, .47, 0], .17, [.9, .42, 1.6], 3); }); if (o.quem) k.vivo(() => k.pessoa([0, 0, 0], { ...o.quem, rot: Math.PI / 2, esc: 1.35 }), g => { g.position.set(.2, .47, 0); g.rotation.z = Math.PI / 2; }); }, o.rot ?? 0);
/** Janela alta de parede, com cortina, para fechar um quarto. */
export const parede = (k: Kit, z: number, w: number, c = '#b9a58a', h = 2.5) => { k.com('reboco', () => k.bloco(c, [0, 0, z], [w, h, .1])); k.com('madeira', () => k.bloco('#5a4030', [0, 0, z + .06], [w, .14, .04])); };
export const cortina = (k: Kit, x: number, z: number, c = '#a86a4a', luz = '#f6e4b0') => { k.janela([x, .95, z + .06], .8, 1.1, 0, luz); k.com('madeira', () => { k.bloco('#6a4a34', [x, .95, z + .08], [.03, 1.1, .03]); k.bloco('#6a4a34', [x, 1.5, z + .08], [.8, .03, .03]); k.bloco('#6a4a34', [x, 2.08, z + .1], [1.3, .05, .06]); }); k.com('pano', () => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.cilindro(c, [x + s * (.4 + i * .08), .82, z + .12], .05, 1.27, .045, 10); }); };
/** Folhas soltas que sobem de um ponto, como texto que ganha o ar. */
export const folhasAoVento = (k: Kit, [x, y, z]: Trio, n = 7, r = 1) => { for (let i = 0; i < n; i++) k.vivo(() => k.bloco('#fbf4e2', [0, 0, 0], [.2, .006, .27]), (g, t) => { const f = (t * .09 + i / n) % 1, a = i * 2.4 + f * 3; g.position.set(x + Math.cos(a) * r * (.3 + f), y + f * 1.7, z + Math.sin(a) * r * .5); g.rotation.set(f * 5 + i, a, f * 3); g.scale.setScalar(Math.sin(f * Math.PI) + .001); }); };

const T = ['#e2b48e', '#c98f66', '#eac4a4', '#8a5a3c'];
/** Trajes de cada século. */
export const corte = (i: number): Pessoa => ({ pele: T[i % 3], cor: ['#7a2f3a', '#3a4a6a', '#5a4a2f', '#4a3a5a'][i % 4], calca: '#3a2f2a', barba: i % 2 === 0 });
export const damaDaCorte = (i: number): Pessoa => ({ pele: T[(i + 2) % 3], cor: ['#a8434a', '#4a6a8a', '#b08a3a'][i % 3], saia: ['#8c3038', '#3a5674', '#94702c'][i % 3], cabelo: 'longo' });
export const oitocentos = (i: number): Pessoa => ({ pele: T[i % 4], cor: ['#2f3440', '#4a3a34', '#3a4438', '#50404a'][i % 4], calca: ['#4a4640', '#2f3036', '#5a5044'][i % 3], chapeu: i % 2 ? undefined : 'cartola', barba: i % 3 === 1 });
export const sinha = (i: number): Pessoa => ({ pele: T[(i + 2) % 3], cor: ['#c9a0a8', '#8fa8b8', '#c8b48a', '#9a7a98'][i % 4], saia: ['#b8848e', '#7490a2', '#b09a6c', '#84627f'][i % 4], cabelo: 'longo' });
/** Primeira metade do século XX. */
export const moderno = (i: number): Pessoa => (i % 3 === 1 ? { pele: T[i % 4], cor: ['#b8574a', '#4f7a80', '#c49a4a'][i % 3], saia: ['#8f3f38', '#3f666c', '#a47e38'][i % 3], cabelo: 'longo' } : { pele: T[i % 4], cor: ['#e8e0cc', '#5a5348', '#3f4a5a', '#8a7a5c'][i % 4], calca: ['#5a5348', '#3a3a40', '#6a6050'][i % 3], chapeu: i % 4 === 0 ? 'boina' : undefined });
/** Gente retirante do sertão. */
export const retirante = (i: number): Pessoa => ({ pele: ['#8a5a3c', '#a06a44', '#6e4630'][i % 3], cor: ['#b09a78', '#9a7a5c', '#a88a70'][i % 3], calca: '#6a5a48', saia: i % 3 === 1 ? '#94785c' : undefined, cabelo: i % 3 === 1 ? 'longo' : undefined, chapeu: i % 3 === 0 ? 'palha' : i % 3 === 1 ? 'lenco' : undefined });
