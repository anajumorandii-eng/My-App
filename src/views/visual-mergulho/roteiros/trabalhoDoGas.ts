import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar, RES, cota, vetor } from '../pecasMecanica';

import { cilindro, diagrama, fogareiro, FRIO, PRESSAO, QUENTE, TRABALHO, trecho } from '../pecasGas';

const Y = -2.7;
type Par = readonly [number, number];
const vaivem = (t: number, T: number) => { const s = ((t % T) + T) % T / T; return trecho(s, .06, .46) - trecho(s, .56, .96); };

/** A pressão empurra a área do êmbolo: isso é força. */
const embolo: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), y0 = Y + .1, C = cilindro(v, 1.0, 2.0, [5.6, y0, 0], { n: 70, haste: .1 }), f = fogareiro(v, 1.0, [5.6, Y - .35, 0], .38), W = v.grupoVazio(), F = Array.from({ length: 7 }, () => vetor(v, PRESSAO, .032)), q = cota(v, RES); encosta(criatura(v, 'caixa', 1.05, { pai: W }, { contorno: .4, borda: '#ffffff' }), 0); let h = 1; v.ponto('f', () => v3(4.95, y0 + h - .25, .8)); v.ponto('d', () => v3(6.95, y0 + .75 + (h - .75) / 2, .3)); v.ponto('w', () => v3(5.6, y0 + h + .55, .4)); return t => { po(t); const u = vaivem(t + 2.0, 10); h = .75 + .85 * u; C.poe(t, h, .35 + .45 * u); W.position.set(5.6, y0 + h + .13, 0); f(((t + 2.0) % 10) / 10 < .5 ? 1 : 0); F.forEach((g, i) => { const x = (i - 3) * .27; g(v3(5.6 + x, y0 + h - .42, .6 - Math.abs(x) * .4), v3(0, .36, 0)); }); q(v3(6.85, y0 + .75, .3), v3(6.85, y0 + Math.max(.77, h), .3), v3(1, 0, 0)); };
};
/** Pressão constante: o trabalho é um retângulo. */
const retangulo: Lugar = v => {
  chao(v, Y - .4, '#3e4854', '#262e38'); const po = poeira(v, 120, '#dce8ff', .018), y0 = Y + .1, C = cilindro(v, .64, 1.95, [4.2, y0, 0], { haste: .1 }), f = fogareiro(v, .64, [4.2, Y - .35, 0], .38), D = diagrama(v, [5.9, Y + .35, 0], 2.05, 1.75), cam = (u: number): Par => [.3 + .6 * u, .6], A = D.area(cam, TRABALHO), P = placar(v, ['0 J', '50 J', '100 J', '150 J', '200 J'], .3, '#ffffff', 4); D.linha(cam, PRESSAO); let u = 0; v.ponto('g', () => C.topo().add(v3(0, .2, .3))); v.ponto('p', () => D.p(.6, .62, .05)); v.ponto('a', () => D.p(.78, -.14, .05)); return t => { po(t); u = vaivem(t + 2, 10); C.poe(t, .4 + 1.15 * u, .3 + .5 * u); f(((t + 2) % 10) / 10 < .5 ? 1 : 0); D.ponto(...cam(u)); A(u); P(Math.round(u * 4), D.p(.5, .34, .1)); };
};
/** Pressão variando: a área continua sendo o trabalho. */
const area: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), D = diagrama(v, [4.15, Y + .3, 0], 3.6, 2.25), cam = (u: number): Par => { const V = .25 + .65 * u; return [V, .22 / V]; }, A = D.area(cam, TRABALHO), n = 9, B = v.muitas(new THREE.BoxGeometry(1, 1, .03), { cor: '#ffffff', opaco: .16, contorno: 1.2, borda: '#ffffff', relevo: 0 }, n, (i, o) => { const V = .25 + .65 * (i + .5) / n, a = D.p(V, 0), b = D.p(V, .22 / V); o.position.set(a.x, (a.y + b.y) / 2, .04); o.scale.set(3.6 * .65 / n * .94, b.y - a.y, 1); }, { ordem: 5 }); D.linha(cam, PRESSAO, .028); let u = 0; v.ponto('c', () => D.p(.36, .22 / .36 + .02, .05)); v.ponto('a', () => D.p(.45, .02, .05)); v.ponto('t', () => D.p(.25 + .65 * 7.5 / 9, .27, .05)); return t => { po(t); u = vaivem(t + 5.5, 11); B.count = Math.max(1, Math.round(u * n)); D.ponto(...cam(u)); A(u); };
};
/** Do mesmo começo ao mesmo fim, por cima ou por baixo. */
const caminhos: Lugar = v => {
  chao(v, Y - .3, '#5a4433', '#3a2a1e'); const po = poeira(v, 130, '#ffe4c0', .018), D = diagrama(v, [4.15, Y + .3, 0], 3.6, 2.25), a: Par = [.25, .85], b: Par = [.88, .3], quina = (p: Par, q: Par, r: Par) => (u: number): Par => (u < .5 ? [p[0] + (q[0] - p[0]) * u * 2, p[1] + (q[1] - p[1]) * u * 2] : [q[0] + (r[0] - q[0]) * (u * 2 - 1), q[1] + (r[1] - q[1]) * (u * 2 - 1)]), cima = quina(a, [b[0], a[1]], b), baixo = quina(a, [a[0], b[1]], b), A = [D.area(cima, TRABALHO), D.area(baixo, FRIO)]; for (const [c, cor] of [[cima, TRABALHO], [baixo, FRIO]] as const) { D.linha(u => c(u * .5), cor, .026); D.linha(u => c(.5 + u * .5), cor, .026); } v.ponto('c', () => D.p(.56, .87, .05)); v.ponto('b', () => D.p(.56, .16, .05)); v.ponto('f', () => D.p(b[0], b[1], .05)); return t => { po(t); const s = (((t + 7.3) % 12) + 12) % 12 / 12, i = s < .5 ? 0 : 1, u = trecho(s * 2 - i, .05, .7); A[i](u); A[1 - i](0); D.ponto(...(i ? baixo : cima)(u)); };
};
/** Uma volta fechada: a ida menos a volta é a área de dentro. */
const ciclo: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), C = cilindro(v, .6, 1.9, [4.1, Y, 0]), D = diagrama(v, [5.75, Y + .35, 0], 2.25, 1.85), V0 = .24, V1 = .9, p0 = .3, p1 = .82, Q: Par[] = [[V0, p0], [V0, p1], [V1, p1], [V1, p0], [V0, p0]], em = (s: number): Par => { const k = Math.min(3, Math.floor(s * 4)), u = s * 4 - k, [a, b] = [Q[k], Q[k + 1]]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }; for (let k = 0; k < 4; k++) D.linha(u => em((k + u * .9999) / 4), k === 1 ? QUENTE : k === 3 ? FRIO : '#e8f2ff', .024); D.area(u => [V0 + (V1 - V0) * u, p1], TRABALHO, () => p0)(1); let s = 0; v.ponto('d', () => D.p(.57, .52, .05)); v.ponto('i', () => D.p(.57, p1 + .02, .05)); v.ponto('v', () => D.p(.57, p0 - .3, .05)); return t => { po(t); s = ((t * .1 + .28) % 1 + 1) % 1; const [V, p] = em(s); D.ponto(V, p); C.poe(t, .25 + 1.25 * (V - .1), Math.min(1, V * p * 1.25)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const trabalhoDoGas: Mergulho = {
  id: 'summary-fisica-trabalho-da-forca-de-pressao-do-gas', materia: 'fisica', orgaos: ['caixa'], nome: 'O gás que empurra',
  atos: [
    { trilho: 'O empurrão', quando: 'Enquanto se expande', onde: 'Sob um êmbolo', titulo: ['Batida em batida,', 'ele ergue a carga.'], tom: 'torax', lugar: embolo, dura: 10,
      texto: 'Cada molécula que bate no êmbolo dá um empurrãozinho. Somados na área inteira, viram uma força: F = p·A. Se o êmbolo sobe, há força e deslocamento na mesma direção, e portanto trabalho. É assim que um gás quente levanta uma carga, move um pistão e anda com um carro.',
      gancho: 'Quanto trabalho, exatamente?', planos: plano, retrato: .6,
      rotulos: [{ t: 'F = p · A', em: 'f', d: 4, nota: 'O dobro da área dá o dobro da força, com a mesma pressão.' }, { t: 'Deslocamento', em: 'd', d: 4, nota: 'Êmbolo parado não faz trabalho, por maior que seja a pressão.' }, { t: 'A carga', em: 'w', d: 4, nota: 'Ganhou energia potencial, que saiu do gás.' }] },
    { trilho: 'O retângulo', quando: 'Sob pressão constante', onde: 'No cilindro e no gráfico', titulo: ['Pressão vezes', 'o volume ganho.'], tom: 'bancada', lugar: retangulo, dura: 10,
      texto: 'Força é p·A, e a área vezes a subida é o volume que o gás ganhou. Então τ = p·ΔV. A 100 mil pascals, ganhando 2 litros: 100 000 × 0,002 = 200 J. No gráfico é um retângulo: altura p, base ΔV. Passe litros para metros cúbicos: 1 litro é 0,001 m³.',
      gancho: 'E se a pressão mudar no caminho?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Subiu', em: 'g', d: 4, nota: 'Expansão: ΔV positivo, trabalho positivo.' }, { t: 'Pressão constante', em: 'p', d: 4, nota: 'O peso sobre o êmbolo não muda enquanto ele sobe.' }, { t: 'Trabalho', em: 'a', d: 4, nota: 'A conta p·ΔV só vale com a pressão constante.' }],
      previsao: { pergunta: 'Se a pressão cai enquanto o gás se expande, o trabalho é…', opcoes: ['p inicial × ΔV', 'a área sob a curva'], certa: 1, porque: 'Com p mudando, some fatias finas: isso é a área.' } },
    { trilho: 'A área', quando: 'Enquanto a pressão cai', onde: 'No diagrama p × V', titulo: ['Fatia por fatia,', 'a área conta tudo.'], tom: 'noite', lugar: area, dura: 11,
      texto: 'Cada fatia é estreita, e nela a pressão quase não muda: vale p·ΔV. Somando todas, sai o trabalho do processo inteiro. É a área entre a curva e o eixo do volume. Usar a pressão do começo daria demais, e a do fim daria de menos. Leia a escala dos eixos antes de contar quadradinhos.',
      gancho: 'O caminho faz diferença?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pressão caindo', em: 'c', d: 4, nota: 'O mesmo gás ocupa mais espaço e bate menos.' }, { t: 'Trabalho', em: 'a', d: 4, nota: 'Pascal vezes metro cúbico dá joule, sem conversão.' }, { t: 'Uma fatia', em: 't', d: 4, nota: 'Quanto mais fina, mais exata fica a soma.' }] },
    { trilho: 'Os caminhos', quando: 'Do mesmo começo ao mesmo fim', onde: 'Por duas rotas', titulo: ['As mesmas pontas.', 'Áreas diferentes.'], tom: 'tarde', lugar: caminhos, dura: 13,
      texto: 'Os dois começam e terminam no mesmo estado. Por cima, o gás se expande com pressão alta e só depois perde pressão: área grande. Por baixo, perde pressão primeiro e se expande fraco: área pequena. O trabalho depende do caminho, e por isso não se diz que um gás "tem" trabalho.',
      gancho: 'E se ele voltar ao começo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Por cima', em: 'c', d: 4, nota: 'Expande com a pressão alta e faz mais trabalho.' }, { t: 'Por baixo', em: 'b', d: 4, nota: 'Expande com pressão baixa: menos trabalho.' }, { t: 'Mesmo fim', em: 'f', d: 4, nota: 'A temperatura final é igual pelas duas rotas.' }],
      previsao: { pergunta: 'Numa volta completa, o trabalho do gás é…', opcoes: ['zero, ele voltou ao início', 'a área de dentro'], certa: 1, porque: 'Expandiu com pressão alta e voltou com pressão baixa.' } },
    { trilho: 'O ciclo', quando: 'A cada volta', onde: 'Num ciclo fechado', titulo: ['A ida rende.', 'A volta cobra menos.'], tom: 'aurora', lugar: ciclo, dura: 12,
      texto: 'Na ida, o gás quente se expande com pressão alta e faz muito trabalho. Na volta, frio, é comprimido com pressão baixa e recebe pouco. Sobra a área de dentro. Girando no sentido do relógio, o saldo é positivo: é um motor. No sentido contrário, é negativo: é uma geladeira.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Saldo', em: 'd', d: 4, nota: 'A área cercada: o que o gás entrega a cada volta.' }, { t: 'Ida', em: 'i', d: 4, nota: 'Expansão, com trabalho positivo. Toda a área até o eixo.' }, { t: 'Volta', em: 'v', d: 4, nota: 'Compressão: o trabalho do gás é negativo.' }] },
  ],
  fecho: 'Olhe o volume. Aumentou, o gás trabalhou. O quanto, a área diz.',
};
