import type { Kit } from './cenario';
import { gente, lida } from './turma';

/** Peças de cidade, fábrica e órbita que mais de uma narrativa monta. */
export const executivo = (i: number) => ({ ...gente(i), cor: ['#2f3440', '#4a4038', '#38464a', '#54404a'][i % 4], calca: '#2f3440' });
export const operario = (i: number) => ({ ...lida(i), cor: ['#3f6c94', '#4a7088', '#35607f'][i % 3], calca: '#35506a', chapeu: 'capacete' as const });
/** Pista ao longo do eixo x. */
export const rua = (k: Kit, z: number, w = 12, l = 1.4) => { k.com('pedra', () => k.bloco('#4a4a4c', [0, -.02, z], [w, .05, l])); for (let i = 0; i < w / .8; i++) k.bloco('#e8d9a0', [-w / 2 + .4 + i * .8, .032, z], [.42, .006, .035]); };
/** Torre de vidro, com caixilho por andar. */
export const torre = (k: Kit, x: number, z: number, h: number, w = .7, cor = '#6f93a8') => k.em([x, 0, z], () => { k.com('metal', () => k.bloco(cor, [0, 0, 0], [w, h, w * .8])); for (let j = 0; j < h / .16; j++) k.bloco('#d5dde0', [0, .06 + j * .16, 0], [w + .02, .025, w * .8 + .02]); for (let i = 0; i < 5; i++) k.bloco('#c2ccd0', [-w / 2 + i * w / 4, 0, w * .405], [.018, h, .015]); k.viga('#6a7278', [0, h, 0], [0, h + .5, 0], .014); });
export const barco = (k: Kit, esc = 1, c = '#6a4a34') => k.em([0, 0, 0], () => { k.com('madeira', () => k.casco(c, [[-1, .02, .3, .2, .26], [0, -.05, .28, .24, .3], [.9, .02, .34, .1, .16], [1.15, .1, .4, .01, .03]])); k.bloco('#efe6d2', [-.45, .3, 0], [.5, .4, .36]); k.bloco('#22303a', [-.19, .46, 0], [.012, .12, .28]); k.viga('#6a5a48', [.2, .3, 0], [.2, 1.1, 0], .02); }, 0, esc);

export const jaleco = (i: number) => ({ ...gente(i), cor: '#eef0ee', saia: undefined, calca: '#4a5058' });
/** Esteira de fábrica com rolos; os itens correm por cima. */
export const esteira = (k: Kit, z: number, w: number, item: (k: Kit, i: number) => void, n = 6, laco = 12) => { k.com('metal', () => { k.bloco('#5a6266', [0, .36, z], [w, .07, .62]); for (const s of [-1, 1]) k.bloco('#c98a2e', [0, .4, z + s * .33], [w, .07, .04]); for (let i = 0; i <= w / 1.2; i++) for (const s of [-.24, .24]) k.bloco('#4a5054', [-w / 2 + .1 + i * (w - .2) / Math.floor(w / 1.2), 0, z + s], [.08, .37, .08]); }); k.bloco('#23272a', [0, .43, z], [w, .012, .54]); for (let i = 0; i < n; i++) k.percurso(() => item(k, i), [[-w / 2 + .3, .445, z], [w / 2 - .3, .445, z]], { laco, fase: i / n, virar: false }); };
/** Braço robótico apoiado no chão. */
export const robo = (k: Kit, x: number, z: number, lado = 1, fase = 0) => k.em([x, 0, z], () => k.com('metal', () => { k.cilindro('#4a4f54', [0, 0, 0], .28, .1, .28, 24); k.cilindro('#e08a2e', [0, .1, 0], .2, .3, .17, 24); k.vivo(() => { k.viga('#e08a2e', [0, 0, 0], [0, .8, -.1 * lado], .075); k.esfera('#4a4f54', [0, .8, -.1 * lado], .11, [1, 1, 1], 2); k.viga('#e08a2e', [0, .8, -.1 * lado], [0, .98, .5 * lado], .058); k.viga('#4a4f54', [0, .98, .5 * lado], [0, .62, .66 * lado], .035); k.esfera('#ffd27a', [0, .6, .66 * lado], .035, [1, 1, 1], 1); }, (g, t) => { g.position.y = .38; g.rotation.y = Math.sin(t * .8 + fase) * .35; }); }));
/** Satélite atual, com corpo dourado, painéis solares e antena. O `satelite` do kit é o Sputnik, de 1957. */
export const orbital = (k: Kit, esc = 1, olho = true) => k.em([0, 0, 0], () => k.com('metal', () => { k.bloco('#d9ae52', [0, -.17, 0], [.3, .34, .3]); k.bloco('#c9ced0', [0, .17, 0], [.22, .05, .22]); for (const s of [-1, 1]) { k.viga('#c9ced0', [s * .15, 0, 0], [s * .26, 0, 0], .018); for (let i = 0; i < 3; i++) { k.bloco('#1f3f78', [s * (.4 + i * .27), -.13, 0], [.25, .26, .015]); k.bloco('#c9d6e6', [s * (.4 + i * .27), -.005, .009], [.25, .008, .004]); } } if (olho) { k.cilindro('#2a3036', [0, -.17, .15], .09, .13, .1, 24, [Math.PI / 2, 0, 0]); k.esfera('#8fd3f0', [0, -.17, .27], .07, [1, 1, .4], 2); } k.viga('#c9ced0', [0, .2, 0], [0, .36, 0], .012); k.esfera('#eef0f0', [0, .38, 0], .09, [1, .4, 1], 2); }), 0, esc);

/** Carro de passeio com cor variada pelo índice. */
export const carro = (k: Kit, i: number, esc = 1) => k.carro(['#c9ced0', '#a8433a', '#2f3a44', '#e3c06a', '#5b8aa8', '#7aa08a'][i % 6], esc);
