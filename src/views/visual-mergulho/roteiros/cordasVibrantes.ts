import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { ar, corda, ONDA_A, ONDA_B, ONDA_C, ONDA_D, pontos } from '../pecasOnda';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
/** Violão de frente, com o cavalete em `x0` e a pestana em `x0 + L`: a corda da cena cai sobre a dele. O modelo traz o braço em −z e o tampo em +y. */
const violao = (v: Vivo, x0: number, L: number, y: number) => { const C = L / .665, g = v.grupoVazio({ em: [x0 + .32 * C, y, 0] }); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(v3(0, -1, 0), v3(0, 0, 1), v3(-1, 0, 0))); criatura(v, 'violao', C, { pai: g }, { relevo: .02, contorno: .4, lustro: 1 }); return .055 * C + .05; };
const pino = (v: Vivo, x: number, y: number) => v.malha(new THREE.CylinderGeometry(.05, .05, .5, 24).rotateX(PI / 2), { cor: '#d8b45a', lustro: 1.6, contorno: .5, borda: '#fff2c4', relevo: 0 }, { em: [x, y, 0] });

const fundamental: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), x0 = 4.5, L = 3.1, y = -1.2, z = violao(v, x0, L, y), C = corda(v, x0, x0 + L, { cor: ONDA_A, r: .032, z }), F = [-1, -.5, .5, 1].map(q => ({ q, c: corda(v, x0, x0 + L, { cor: '#ffffff', r: .012, opaco: .45, contorno: 0, z }) })), m = cota(v, ['L = 65 cm = λ/2'], '#ffffff', .24, 11), f = (x: number) => .36 * sin(PI * (x - x0) / L); F.forEach(({ q, c }) => c(x => y + q * f(x))); v.ponto('c', () => v3(x0, y + .1, 0)); v.ponto('v', () => v3(x0 + L / 2, y + .36, 0));
  return t => { po(t); C(x => y + f(x) * cos(3.4 * t)); m(x0, x0 + L, y - 1.3); };
};
const harmonicos: Lugar = v => {
  chao(v, -3.1, '#3a3a5a', '#24243e'); const po = poeira(v, 90, '#e4e0ff', .016), Y = [-.45, -1.45, -2.45], x0 = 4.3, L = 3.5, K = [ONDA_A, ONDA_B, ONDA_D], C = Y.map((_, i) => corda(v, x0, x0 + L, { cor: K[i], r: .034 })), N = pontos(v, 9, ONDA_C, .08), T = ['110 Hz', '220 Hz', '330 Hz'].map((s, i) => placar(v, [s], .24, K[i], 5)); let k = 0; Y.forEach((y, i) => { for (let j = 0; j <= i + 1; j++) N(k++, v3(x0 + L * j / (i + 1), y, .03)); }); v.ponto('a', () => v3(x0 + L / 2, Y[0] + .3, 0)); v.ponto('b', () => v3(x0 + L / 2, Y[1] + .05, 0)); v.ponto('c', () => v3(x0 + L / 6, Y[2] + .3, 0));
  return t => { po(t); C.forEach((c, i) => c(x => Y[i] + .3 * sin((i + 1) * PI * (x - x0) / L) * cos(2.1 * (i + 1) * t))); T.forEach((q, i) => q(0, v3(x0 + L + .1, Y[i] - .36, .3))); };
};
const dedo: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), x0 = 4.1, L = 3.9, y = -1.15; v.malha(new THREE.BoxGeometry(L + .3, .12, .62), { cor: '#4a2c1c', mancha: '#2c180e', manchas: .6, relevo: .08, grao: 4, contorno: .4, lustro: .6 }, { em: [x0 + L / 2, y - .46, 0] }); for (let i = 1; i <= 12; i++) v.malha(new THREE.CylinderGeometry(.018, .018, .62, 12).rotateX(PI / 2), { cor: '#d8dce4', lustro: 1.8, contorno: .4, relevo: 0 }, { em: [x0 + L * 2 ** (-i / 12), y - .39, 0] }); const C = corda(v, x0, x0 + L, { cor: ONDA_A, r: .03, n: 220 }), D = v.grupoVazio({ gira: [0, PI, .8] }), R = .3, T = placar(v, ['solta: 110 Hz', 'casa 7: 165 Hz', 'casa 12: 220 Hz'], .3, '#ffffff', 9), m = cota(v, ['L'], ONDA_A, .26, 2); let X = x0 + L; criatura(v, 'mao', 1.7, { pai: D }, { cor: '#d9a07c', mancha: '#c07f5e', manchas: .35, relevo: .03, contorno: .5, borda: '#ffe0d0', lustro: .5 }); v.ponto('d', () => v3(D.position.x - .1, D.position.y + .35, 0)); v.ponto('v', () => v3((x0 + X) / 2, y + .3, 0));
  return t => { po(t); const u = fase(t, 12, .0), a = trecho(u, .24, .32), b = trecho(u, .58, .66), c = trecho(u, .94, 1), k = 1 - a / 3 - b / 6 + c / 2; X = x0 + L * k; const q = a * (1 - c); D.position.set(X + .4, y - R * q + .63 + (1 - q) * .7, 0); const s = (x: number) => x < X ? (x - x0) / (X - x0) : (x0 + L - x) / (x0 + L - X + 1e-3); C(x => y - R * q * s(x) + (x < X ? .26 * sin(PI * s(x)) * cos(2.6 / k * (t - 21)) : 0)); m(x0, X, y - .95, 0, .35); T(k > .8 ? 0 : k > .58 ? 1 : 2, v3(5.95, -2.75, .5)); };
};
const ajuste: Lugar = v => {
  chao(v, -3.1, '#4a3448', '#2c1f2c'); const po = poeira(v, 90, '#ffe0f4', .016), Y = [-.45, -1.45, -2.45], x0 = 4.3, L = 3.5, K = [ONDA_A, ONDA_B, ONDA_D], R = [.03, .03, .062], W = [2, 4, 1], C = Y.map((_, i) => corda(v, x0, x0 + L, { cor: K[i], r: R[i] })), T = ['110 Hz', '220 Hz', '55 Hz'].map((s, i) => placar(v, [s], .24, K[i], 5)); Y.forEach(y => [x0, x0 + L].forEach(x => pino(v, x, y))); Y.forEach((y, i) => v.ponto('abc'[i], () => v3(x0 + L / 2, y + .28, 0)));
  return t => { po(t); C.forEach((c, i) => c(x => Y[i] + .28 * sin(PI * (x - x0) / L) * cos(1.7 * W[i] * t))); T.forEach((q, i) => q(0, v3(x0 + L + .1, Y[i] - .36, .3))); };
};
const noAr: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 60, '#cfe8ff', .016), x0 = 3.85, L = .84, y = -.75, ya = -2.05, l = 2.0, k = 2 * PI / l; const z = violao(v, x0, L, y), C = corda(v, x0, x0 + L, { cor: ONDA_A, r: .03, z }), A = ar(v, 4.0, 8.2, ya, .7, .9, 900), m = cota(v, ['λ no ar: 3,1 m'], '#ffffff', .24, 10), n = cota(v, ['meio λ: 65 cm'], ONDA_A, .2, 10); v.ponto('c', () => v3(x0 + L / 2, y + .25, 0)); v.ponto('a', () => v3(6.4, ya + .36, .2));
  return t => { po(t); const w = 2.4; C(x => y + .24 * sin(PI * (x - x0) / L) * cos(w * t)); A(x => .22 * sin(k * (x - 4) - w * t)); const b = 4.1, p = b + ((((w * t + PI) / k + 4 - b) % l) + l) % l; m(p, p + l, ya - .6, 0, .4); n(x0, x0 + L, y - .42); };
};

export const cordasVibrantes: Mergulho = {
  id: 'summary-fisica-ondas-estacionarias-em-cordas', materia: 'fisica', orgaos: ['violao', 'mao'], nome: 'A corda do violão',
  atos: [
    { trilho: 'A corda solta', quando: 'Ao tocar a quinta corda', onde: 'Entre o cavalete e a pestana', titulo: ['Presa nas pontas,', 'solta no meio.'], tom: 'bancada', lugar: fundamental, dura: 7, planos: plano, retrato: .5,
      texto: 'As pontas não se mexem: são nós. O jeito mais simples de vibrar é um gomo só, com um ventre no meio. Um gomo vale meia onda, então λ = 2L. Com 65 cm de corda, λ = 1,30 m. A nota sai de f = v/2L. Para dar o lá de 110 Hz, a onda precisa correr nessa corda a 143 m/s.',
      gancho: 'Ela só sabe vibrar assim?', rotulos: [{ t: 'Cavalete', em: 'c', d: 4, nota: 'Uma ponta presa. A outra fica na pestana, no braço.' }, { t: 'Ventre', em: 'v', d: 4, nota: 'É onde a corda balança mais, bem no meio.' }] },
    { trilho: 'Os harmônicos', quando: 'Na mesma corda', onde: 'Com um, dois e três gomos', titulo: ['O dobro, o triplo.', 'Sempre inteiros.'], tom: 'noite', lugar: harmonicos, dura: 8, planos: plano, retrato: .5,
      texto: 'Também cabem dois gomos, três, quatro: fₙ = n·v/2L. Se o primeiro é 110 Hz, os outros são 220, 330, 440. Nada de 165. Uma corda de verdade vibra de todos esses jeitos ao mesmo tempo, e a mistura é o timbre. O número do harmônico é o número de gomos, não o de nós.',
      gancho: 'Como tirar outra nota dela?', rotulos: [{ t: 'Primeiro', em: 'a', d: 4, nota: 'É o fundamental: é ele que dá nome à nota.' }, { t: 'Segundo', em: 'b', d: 4, nota: 'Tem um nó no meio e soa uma oitava acima.' }, { t: 'Terceiro', em: 'c', d: 4, nota: 'Três gomos, quatro nós, o triplo da frequência.' }],
      previsao: { pergunta: 'O terceiro harmônico de uma corda é 660 Hz. O fundamental é…', opcoes: ['220 Hz', '1 980 Hz'], certa: 0, porque: 'O terceiro é o triplo do primeiro: 660 ÷ 3.' } },
    { trilho: 'O dedo', quando: 'Ao apertar uma casa', onde: 'No braço do violão', titulo: ['Corda mais curta,', 'nota mais aguda.'], tom: 'campo', lugar: dedo, dura: 12, planos: plano, retrato: .5,
      texto: 'O dedo cria um nó novo. A tração e a massa por metro quase não mudam, então a velocidade também não. Só L encurta. Na casa 7 sobram dois terços da corda: 110 × 3/2 = 165 Hz. Na casa 12 sobra metade: 220 Hz, a mesma nota uma oitava acima. Metade do comprimento, o dobro da frequência.',
      gancho: 'E a tarraxa, mexe em quê?', rotulos: [{ t: 'Dedo', em: 'd', d: 4, nota: 'Prende a corda na casa: dali em diante ela não vibra.' }, { t: 'Parte que vibra', em: 'v', d: 4, nota: 'Mais curta, com λ menor e a mesma velocidade.' }] },
    { trilho: 'O ajuste', quando: 'Com o mesmo comprimento', onde: 'Em três cordas', titulo: ['Estique: sobe.', 'Engrosse: desce.'], tom: 'tarde', lugar: ajuste, dura: 8, planos: plano, retrato: .5,
      texto: 'Agora L é igual, e quem muda é v = √(T/μ). A tarraxa aumenta a tração: com quatro vezes mais força, a raiz dá o dobro, e a nota sobe uma oitava. A corda grossa tem mais massa por metro: com quatro vezes mais μ, a frequência cai à metade. É por isso que os bordões do violão são enrolados em metal.',
      gancho: 'E o som que chega até você?', rotulos: [{ t: 'A de referência', em: 'a', d: 4, nota: 'Mesmo comprimento das outras: vibra a 110 Hz.' }, { t: 'Quatro vezes a tração', em: 'b', d: 4, nota: 'A raiz de quatro é dois: o dobro da frequência.' }, { t: 'Quatro vezes a massa', em: 'c', d: 4, nota: 'Anda à metade da velocidade: metade da nota.' }] },
    { trilho: 'No ar', quando: 'Da corda ao ouvido', onde: 'Fora do violão', titulo: ['A nota é a mesma.', 'A onda é outra.'], tom: 'ceu', lugar: noAr, dura: 8, planos: plano, retrato: .5,
      texto: 'A corda empurra o tampo, e o tampo empurra o ar, 110 vezes por segundo. A frequência passa igual. A velocidade, não: 143 m/s na corda, 340 no ar. Então o comprimento de onda muda, de 1,30 m para 3,1 m. Confundir o λ da corda com o λ do som é o erro clássico. O que os liga é só o f.',
      gancho: '', rotulos: [{ t: 'Na corda', em: 'c', d: 4, nota: 'Onda estacionária e transversal: fica no lugar.' }, { t: 'No ar', em: 'a', d: 4, nota: 'Onda que viaja, longitudinal, com o mesmo ritmo.' }],
      previsao: { pergunta: 'Da corda para o ar, o que se conserva?', opcoes: ['o comprimento de onda', 'a frequência'], certa: 1, porque: 'Cada vaivém da corda produz um aperto no ar. O ritmo é o mesmo.' } },
  ],
  fecho: 'Corda presa nas pontas: fₙ = n·v/2L, com v = √(T/μ). Encurtar ou esticar sobe a nota; engrossar desce. No ar, a frequência é a mesma e o λ é outro.',
};
