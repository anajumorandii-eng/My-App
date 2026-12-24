import type { Kit } from './cenario';
import { eu, frase } from './pecasLing';

type Trio = readonly [number, number, number];

/** A frase em inglês fica de pé, atrás da cena que ela descreve: lê-se e confere-se no mesmo olhar. */
export const lousa = (k: Kit, partes: Parameters<typeof frase>[1], y = 1.55, z = -.9, h = .3) => frase(k, partes, [0, y, z], { h });

/** Bastonete: bactéria como cápsula, com pelos curtos em volta. */
export const bacilo = (k: Kit, c: string, [x, y, z]: Trio, l = .5, r = .13, giro = 0) => {
  const dx = Math.cos(giro) * l / 2, dz = Math.sin(giro) * l / 2;
  k.com('pintura', () => { k.viga(c, [x - dx, y, z - dz], [x + dx, y, z + dz], r, 22); for (const s of [-1, 1]) k.esfera(c, [x + dx * s, y, z + dz * s], r, [1, 1, 1], 3); });
  k.com('liso', () => { for (let i = 0; i < 12; i++) { const a = i * 2.4, f = -1 + (i / 11) * 2, u = Math.cos(a), v = Math.sin(a); k.viga(c, [x + dx * f, y + u * r, z + dz * f + v * r], [x + dx * f, y + u * r * 1.5, z + dz * f + v * r * 1.5], .008, 6); } });
};
/** Partícula viral: esfera com espículas distribuídas por igual. */
export const particula = (k: Kit, c: string, ponta: string, [x, y, z]: Trio, r = .3) => k.com('pintura', () => {
  k.esfera(c, [x, y, z], r, [1, 1, 1], 4);
  for (let i = 0; i < 34; i++) { const h = 1 - (i + .5) / 17, a = i * 2.39996, q = Math.sqrt(1 - h * h), d: Trio = [Math.cos(a) * q, h, Math.sin(a) * q]; k.viga(ponta, [x + d[0] * r, y + d[1] * r, z + d[2] * r], [x + d[0] * r * 1.28, y + d[1] * r * 1.28, z + d[2] * r * 1.28], r * .05, 8); k.esfera(ponta, [x + d[0] * r * 1.32, y + d[1] * r * 1.32, z + d[2] * r * 1.32], r * .1, [1, 1, 1], 2); }
});
/** Célula com membrana translúcida e núcleo. */
export const celula = (k: Kit, c: string, nucleo: string, [x, y, z]: Trio, r = .35) => { k.com('pintura', () => { k.esfera(c, [x, y, z], r, [1.15, .8, 1], 4); k.esfera(nucleo, [x + r * .1, y + r * .52, z + r * .42], r * .42, [1.1, .8, 1], 3); for (let i = 0; i < 7; i++) { const a = i * .9; k.esfera(nucleo, [x + Math.cos(a) * r * .85, y + r * .35, z + Math.sin(a) * r * .7], r * .09, [1, 1, 1], 2); } }); };
/** Cérebro em dois hemisférios, com giros, cerebelo e tronco. */
export const cerebro = (k: Kit, [x, y, z]: Trio, e = 1, c = '#d99a96') => k.em([x, y, z], () => k.com('pintura', () => {
  for (const s of [-1, 1]) { k.esfera('#c4827e', [0, .42, s * .17], .34, [1.35, 1, .55], 3); for (let i = 0; i < 46; i++) { const h = 1 - (i + .5) / 23, a = i * 2.39996, q = Math.sqrt(1 - h * h); if (Math.sin(a) * q * s < -.25) continue; k.esfera(c, [Math.cos(a) * q * .43, .43 + h * .3, s * .17 + Math.sin(a) * q * .19], .085, [1.5, .8, .9], 2); } }
  k.esfera('#b87470', [-.36, .14, 0], .16, [1.1, .75, 1.3], 3); k.viga('#c4827e', [-.14, .2, 0], [-.2, -.12, 0], .075, 16, .055);
}), 0, e);
/** Bancada de laboratório com vidraria e microscópio. */
export const bancada = (k: Kit, x: number, z: number, w = 2, cores: readonly string[] = ['#6ab0c0', '#d88a5a', '#8ab07a']) => {
  k.com('metal', () => { k.bloco('#c4ccd0', [x, 0, z], [w, .5, .6]); k.bloco('#e4e8ea', [x, .5, z], [w + .08, .04, .68]); });
  cores.forEach((c, i) => { const p = x - w * .38 + i * .27; k.com('liso', () => { k.cilindro(c, [p, .54, z], .1, .15, .055, 24); k.cilindro('#dfe8ea', [p, .69, z], .038, .13, .038, 18); }); });
  k.com('metal', () => { const m = x + w * .3; k.cilindro('#2a2c30', [m, .54, z], .15, .04, .15, 26); k.viga('#2a2c30', [m + .12, .56, z], [m + .12, .96, z], .03, 10); k.viga('#2a2c30', [m + .12, .94, z], [m - .1, .72, z], .045, 14); k.cilindro('#5a6068', [m - .02, .66, z], .1, .02, .1, 20); });
};
/** Quem pesquisa: jaleco claro sobre a roupa. */
export const jaleco = (i: number, rot = 0) => ({ ...eu(i), cor: '#eef0ee', calca: '#7a868c', saia: undefined, rot });
/** Ondas concêntricas no chão. */
export const ondas = (k: Kit, c: string, [x, z]: readonly [number, number], n = 4, r0 = .4, passo = .4) => { for (let i = 0; i < n; i++) k.com('liso', () => k.anel(c, [x, .03, z], r0 + i * passo, .022)); };
/** Chaminé com pluma. */
export const pluma = (k: Kit, p: Trio, c = '#7a746c') => k.fumaca(p, c, 1.2, 6);
