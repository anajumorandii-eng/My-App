import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { pontilhado } from '../pecasQuimica';
import { cota, RES, VEL, vetor } from '../pecasMecanica';
import { ACO, ACO_BOLA, caixote, mola, rampa } from '../pecasForca';
import { CALOR, CINETICA, colunas, deslize, ELASTICA, pista, POTENCIAL } from '../pecasTrabalho';

const { sin, cos, PI, min, max, sqrt, exp } = Math, Y = -2.65;
const BOLA = { ...ACO_BOLA, cor: '#ffd24a' };

/** A bola troca altura por velocidade, e a soma fica parada. */
const troca: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), f = (x: number) => Y + .15 + 1.75 * ((x - 5.35) / 1.55) ** 2 * (1 - .22 * ((x - 5.35) / 1.55) ** 2) / .78, p = pista(v, f, 3.8, 6.9, .8), g = 2.2, D = deslize(f, 3.86, g, 24), topo = f(3.86), B = v.malha(bola(.17, 44), BOLA), V = vetor(v, VEL, .045), C = colunas(v, [POTENCIAL, CINETICA], [7.45, Y + .1, .1], 1.9, .62, .4), l = pontilhado(v, 1, 34, .012, { cor: '#ffffff' }); l(0, v3(3.7, topo + .17, .42), v3(7.0, topo + .17, .42)); let b = v3(); v.ponto('b', () => b.clone().add(v3(0, .18, 0))); v.ponto('p', () => C.topo(0)); v.ponto('c', () => C.topo(1));
  return t => { po(t); const q = D((t + 1.1) % 24), h = max(0, (f(q.x) - f(5.35)) / (topo - f(5.35))); b = p.em(q.x, .17); B.position.copy(b); B.rotation.z = -q.x / .17; const a = p.incl(q.x); V(b.clone().setZ(.3), v3(cos(a), sin(a), 0).multiplyScalar(q.v * .38)); C.poe(0, .95 * h); C.poe(1, .95 * (1 - h)); };
};
/** Mesma altura, rampas diferentes: chegam com a mesma rapidez, mas não juntas. */
const rampas: Lugar = v => {
  chao(v, Y - .1, '#4c5058', '#2e3238'); const po = poeira(v, 120, '#ffe8d0', .018), H = 1.7, A = [55, 30], L = A.map(a => H / sin(a * PI / 180)), x0 = [3.85, 5.3], R = A.map((a, i) => rampa(v, a, L[i], x0[i], Y, .9)), B = A.map((_, i) => v.malha(bola(.15, 40), { ...ACO_BOLA, cor: i ? '#8ab4ff' : '#ffd24a' })), V = A.map(() => vetor(v, VEL, .045)), g = 1.0, T = L.map((l, i) => sqrt(2 * l / (g * sin(A[i] * PI / 180)))), q = cota(v, RES), k = [v3(), v3()]; v.ponto('a', () => k[0].clone().add(v3(-.05, .16, 0))); v.ponto('b', () => k[1].clone().add(v3(.05, .16, 0))); v.ponto('h', () => v3(8.42, Y + H * .55, .4));
  return t => { po(t); const s = (t + 4.4) % 6.4; A.forEach((_, i) => { const u = min(1, s / T[i]), d = L[i] * (1 - u * u), z = .15; k[i] = R[i].em(d, .15, z); B[i].position.copy(k[i]); B[i].rotation.z = d / .15; V[i](k[i].clone().setZ(.55), R[i].u.clone().multiplyScalar(-.95 * u)); }); q(v3(8.42, Y + .02, .4), v3(8.42, Y + H, .4), v3(1, 0, 0)); };
};
/** Com atrito, a parte que falta aparece como calor. */
const perde: Lugar = v => {
  chao(v, Y - .3, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), f = (x: number) => Y + .15 + 1.75 * ((x - 5.2) / 1.45) ** 2 * (1 - .22 * ((x - 5.2) / 1.45) ** 2) / .78, p = pista(v, f, 3.75, 6.65, .9, { cor: '#a8785a', mancha: '#7a5238', lustro: .15, relevo: .25, grao: 9 }), D = deslize(f, 3.8, 2.2, 26, .13), K = caixote(v, .42), topo = f(3.8), y0 = f(5.2), C = colunas(v, [POTENCIAL, CINETICA, CALOR], [7.1, Y + .1, .1], 1.9, .56, .38), l = pontilhado(v, 1, 30, .012, { cor: '#ffffff' }); l(0, v3(3.65, topo, .5), v3(6.75, topo, .5)); let x = 4; const T = 13; v.ponto('m', () => C.topo(0)); v.ponto('q', () => C.topo(2)); v.ponto('k', () => p.em(x, .3));
  const vmax = 2 * 2.2 * (topo - y0); return t => { po(t); const q = D((t + 9) % T); x = q.x; K.position.copy(p.em(x)); K.rotation.z = p.incl(x); const h = max(0, (f(x) - y0) / (topo - y0)), c = min(1 - h, q.v * q.v / vmax); C.poe(0, .95 * h); C.poe(1, .95 * c); C.poe(2, .95 * max(0, 1 - h - c)); };
};
/** Da altura à mola: três formas, uma soma. */
const freia: Lugar = v => {
  chao(v, Y - .3, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), xa = 3.8, xb = 5.15, f = (x: number) => x < xb ? Y + 1.75 * ((xb - x) / (xb - xa)) ** 2 : Y, p = pista(v, f, xa - .05, 7.1, .9), w = .4, g = 2.4, H = f(xa + .06) - Y, vf = sqrt(2 * g * H), D = deslize(f, xa + .06, g, 6), xm = 6.05, cx = .55, om = vf / cx; let t1 = 0; while (D(t1).x < xm) t1 += .01; const tq = PI / om, M = mola(v, .15, 12, .022), K = caixote(v, w), C = colunas(v, [POTENCIAL, CINETICA, ELASTICA], [7.55, Y + .1, .1], 1.85, .5, .34), T = 2 * t1 + tq; v.malha(new THREE.BoxGeometry(.13, .7, .9), { ...ACO, cor: '#6c7684' }, { em: [7.1, Y + .33, 0] }); let x = 4; v.ponto('g', () => C.topo(0)); v.ponto('e', () => C.topo(2)); v.ponto('k', () => p.em(x, .3));
  return t => { po(t); const s = (t + 2.35) % T; let h = 0, el = 0; if (s < t1 || s > t1 + tq) { x = D(s < t1 ? s : T - s).x; h = (f(x) - Y) / H; } else { const d = cx * sin((s - t1) * om); x = xm + d; el = (d / cx) ** 2; } K.position.copy(p.em(x)); K.rotation.z = p.incl(x); M(v3(7.03, Y + .17, 0), v3(max(x, xm) + w / 2 + .02, Y + .17, 0)); C.poe(0, .95 * h); C.poe(2, .95 * el); C.poe(1, .95 * max(0, 1 - h - el)); };
};
/** Quanto sobe quem larga do alto: nunca acima do ponto de partida. */
const limite: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), m = (x: number, c: number, h: number, l: number) => h * exp(-(((x - c) / l) ** 2)), f = (x: number) => Y + .15 + 1.95 * exp(-(((x - 3.7) / .75) ** 2)) + m(x, 5.55, 1.15, .42) + m(x, 7.55, 2.45, .5), p = pista(v, f, 3.7, 7.75, .8), D = deslize(f, 3.78, 2.2, 16), topo = f(3.78), B = v.malha(bola(.16, 44), BOLA), l = pontilhado(v, 1, 44, .013, { cor: RES }), V = vetor(v, VEL, .045); l(0, v3(3.6, topo + .16, .42), v3(8.0, topo + .16, .42)); let x = 4; let xr = 7; while (f(xr) < topo) xr += .005; let Tv = 0; { let a = 0; while (D(a).v >= -.0001 && a < 15) a += .01; Tv = a * 2; } v.ponto('l', () => v3(4.6, topo + .16, .42)); v.ponto('um', () => v3(5.55, f(5.55) + .02, .1)); v.ponto('dois', () => v3(xr + .02, topo + .1, .1));
  return t => { po(t); const q = D((t + 3.3) % Tv); x = q.x; const b = p.em(x, .16); B.position.copy(b); B.rotation.z = -x / .16; const a = p.incl(x); V(b.setZ(.3), v3(cos(a), sin(a), 0).multiplyScalar(q.v * .34)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const sistemasConservativos: Mergulho = {
  id: 'summary-fisica-sistemas-conservativos-e-sistemas-nao-conservativos', materia: 'fisica', orgaos: ['caixa'], nome: 'A soma que fica, ou quase',
  atos: [
    { trilho: 'A troca', quando: 'No vaivém', onde: 'Numa pista sem atrito', titulo: ['Desce uma,', 'sobe a outra.'], tom: 'noite', lugar: troca, dura: 12,
      texto: 'Some a energia da posição com a do movimento: isso é a energia mecânica. Na pista lisa, só o peso faz trabalho, e a soma fica igual em todo ponto. No alto, tudo é potencial. No fundo, tudo é cinética. A bola volta exatamente à linha de onde saiu, e recomeça.',
      gancho: 'A forma da pista importa?', planos: plano, retrato: .5,
      rotulos: [{ t: 'A bola', em: 'b', d: 4, nota: 'A normal é perpendicular à pista e não faz trabalho.' }, { t: 'Potencial', em: 'p', d: 4, nota: 'Vale m·g·h, com a altura contada do fundo da pista.' }, { t: 'Cinética', em: 'c', d: 4, nota: 'Vale sempre o que falta para completar a soma.' }],
      previsao: { pergunta: 'Duas rampas lisas, mesma altura, inclinações diferentes. No pé delas, as velocidades são…', opcoes: ['iguais', 'maior na mais inclinada'], certa: 0, porque: 'v = √(2gh). Nem o ângulo nem a massa aparecem.' } },
    { trilho: 'As rampas', quando: 'Soltas juntas', onde: 'A 5 metros de altura', titulo: ['Não chegam juntas.', 'Chegam iguais.'], tom: 'aurora', lugar: rampas, dura: 9,
      texto: 'As duas descem 5 metros. A da rampa íngreme acelera mais e chega primeiro. A outra acelera menos, por mais tempo. No pé, as duas têm √(2 × 10 × 5) = 10 m/s. A conservação dá a velocidade direto, só com a altura. O tempo ela não conta: para isso, volte à cinemática.',
      gancho: 'E se a pista raspar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Rampa de 55°', em: 'a', d: 4, nota: 'Menos caminho, mais aceleração: ganha a corrida.' }, { t: 'Rampa de 30°', em: 'b', d: 4, nota: 'Chega depois, com a mesma rapidez da outra.' }, { t: 'h = 5 m', em: 'h', d: 4, nota: 'A única medida da rampa que entra na conta.' }] },
    { trilho: 'O atrito', quando: 'A cada passagem', onde: 'Numa pista áspera', titulo: ['Falta um pouco', 'a cada volta.'], tom: 'torax', lugar: perde, dura: 13,
      texto: 'Agora o atrito também faz trabalho, e negativo. O caixote não alcança mais a linha de partida, e cada subida é menor que a anterior. A energia mecânica diminui. A diferença esquentou a madeira: E final − E inicial = trabalho do atrito. Somando o calor, a conta fecha de novo.',
      gancho: 'E com uma mola no caminho?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Potencial', em: 'm', d: 4, nota: 'O pico dela diminui um pouco a cada subida.' }, { t: 'Calor', em: 'q', d: 4, nota: 'Só cresce: não volta sozinho a virar movimento.' }, { t: 'O caixote', em: 'k', d: 4, nota: 'Para de vez quando a energia mecânica acaba.' }] },
    { trilho: 'A mola', quando: 'Do alto ao aperto', onde: 'Num trilho com mola', titulo: ['Três formas.', 'Uma soma só.'], tom: 'bancada', lugar: freia, dura: 10,
      texto: 'O caixote desce, corre e comprime a mola até parar. O caminho da energia: altura, movimento, mola. Peso e força elástica são conservativas, então a soma das três não muda. Para saber o aperto máximo, pule o meio e iguale as pontas: m·g·h = k·x²/2.',
      gancho: 'Dá para subir mais alto que a partida?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Potencial', em: 'g', d: 4, nota: 'Toda a energia no começo, zero no trecho plano.' }, { t: 'Elástica', em: 'e', d: 4, nota: 'Cheia no aperto máximo, quando a velocidade é zero.' }, { t: 'O caixote', em: 'k', d: 4, nota: 'A mola o devolve com a rapidez com que ele chegou.' }],
      previsao: { pergunta: 'Largada do repouso, a bola passa de um morro mais alto que a partida?', opcoes: ['passa, se for pesada', 'não passa'], certa: 1, porque: 'Faltaria energia. A massa some dos dois lados da igualdade.' } },
    { trilho: 'O limite', quando: 'Largada do repouso', onde: 'Diante de dois morros', titulo: ['O primeiro passa.', 'O segundo devolve.'], tom: 'tarde', lugar: limite, dura: 12,
      texto: 'A linha amarela é a energia que a bola tem, traduzida em altura. O primeiro morro fica abaixo dela: a bola passa, com o que sobra em velocidade. O segundo fura a linha: ela sobe até encostar, para e volta. Sem ninguém empurrando, não há como passar da linha.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Energia total', em: 'l', d: 4, nota: 'Com atrito, esta linha iria descendo aos poucos.' }, { t: 'Passa', em: 'um', d: 4, nota: 'A distância até a linha diz a velocidade ali em cima.' }, { t: 'Volta daqui', em: 'dois', d: 4, nota: 'Velocidade zero: tudo virou altura outra vez.' }] },
  ],
  fecho: 'Sem atrito, iguale as pontas. Com atrito, desconte o calor e iguale do mesmo jeito.',
};
