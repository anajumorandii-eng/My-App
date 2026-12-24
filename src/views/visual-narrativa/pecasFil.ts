import type { Kit } from './cenario';
import type { Pessoa } from './kit';

/* Peças dos capítulos de Filosofia, da Idade Média ao século XIX. */
export const PELE = ['#e0b08c', '#c98f66', '#edc4a2'];
export const frade = (i: number): Partial<Pessoa> => ({ pele: PELE[i % 3], cor: ['#5a4636', '#3a3430', '#7d6a52', '#4a4038'][i % 4], tunica: true, barba: i % 2 === 1 });
export const burgues = (i: number): Partial<Pessoa> => ({ pele: PELE[i % 3], cor: ['#3f4a5c', '#6a3a34', '#4a5a44', '#7a6242', '#4a3a52'][i % 5], calca: ['#2f2a28', '#5a4a3a', '#3a3f4a'][i % 3], barba: i % 3 === 1 });
export const dama = (i: number): Partial<Pessoa> => ({ pele: PELE[(i + 1) % 3], cor: ['#7a4a52', '#4a6272', '#8a7048'][i % 3], saia: ['#6a3a44', '#3f5464', '#7a603c'][i % 3], cabelo: 'longo' });
export const aldea = (i: number): Partial<Pessoa> => ({ pele: PELE[i % 3], cor: ['#8a6a48', '#6f7a58', '#9a7a5a'][i % 3], calca: '#5a4a38', chapeu: i % 2 ? 'palha' : undefined });

/** Pilha de livros fechados, cada um com a sua capa. */
export const pilha = (k: Kit, x: number, y: number, z: number, n = 4) => k.com('pano', () => { for (let i = 0; i < n; i++) { k.bloco(['#7a3a30', '#3f5a48', '#8a6a3a', '#3a4a6a'][i % 4], [x + (i % 2) * .03, y + i * .075, z], [.34, .06, .25], [0, i * .25, 0]); k.bloco('#efe4c8', [x + (i % 2) * .03 + .012, y + i * .075 + .01, z + .012], [.33, .04, .245], [0, i * .25, 0]); } });
/** Vela acesa com castiçal; a chama é o ponto de luz da mesa. */
export const vela = (k: Kit, x: number, y: number, z: number) => { k.com('metal', () => k.cilindro('#a8803a', [x, y, z], .08, .03, .1, 18)); k.cilindro('#f2e8cc', [x, y + .03, z], .028, .2, .03, 14); k.vivo(() => { k.luzinha('#ffd27a', [0, 0, 0], .035, [.8, 1.7, .8]); }, (g, t) => { g.position.set(x, y + .28, z); g.scale.y = 1 + Math.sin(t * 7) * .12; }); };
/** Escrivaninha com papéis, vela e pilha de livros; quem estuda fica atrás. */
export const escrivaninha = (k: Kit, x: number, z: number, quem: Partial<Pessoa>, w = 1.7) => { k.mesa([x, 0, z], w, .75, { h: .46, papeis: 3 }); k.livro([x, .47, z + .05], .17, '#7a3a30'); vela(k, x + w * .38, .46, z - .1); pilha(k, x - w * .36, .46, z - .05, 4); k.cadeira([x, 0, z - .62], 0); k.pessoa([x, .06, z - .52], { ...quem, esc: 1.18, rot: 0 }); };
/** Bola de marfim sobre a mesa de bilhar. */
export const bilhar = (k: Kit, x: number, z: number) => { k.com('madeira', () => { k.bloco('#5f3f28', [x, .42, z], [3.6, .16, 1.7]); for (const a of [-1, 1]) for (const b of [-1, 1]) k.cilindro('#4a301e', [x + a * 1.6, 0, z + b * .7], .09, .42, .07, 16); for (const b of [-1, 1]) k.bloco('#6f4a2e', [x, .58, z + b * .8], [3.6, .09, .1]); for (const a of [-1, 1]) k.bloco('#6f4a2e', [x + a * 1.75, .58, z], [.1, .09, 1.7]); }); k.com('pano', () => k.bloco('#2f6a4a', [x, .58, z], [3.4, .02, 1.5])); };
