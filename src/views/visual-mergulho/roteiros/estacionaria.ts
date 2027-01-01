import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { corda, ONDA_A, ONDA_B, ONDA_C, ONDA_D, objeto, pontos } from '../pecasOnda';

const { PI, sin, cos, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

/** Uma vai, outra vem, e a soma não anda. */
const encontro: Lugar = v => {
  chao(v, -3.1, '#1f3a5a', '#132640'); const po = poeira(v, 90, '#cfe8ff', .016), Y = [-.35, -1.15, -2.3], l = 1.5, k = 2 * PI / l, C = [ONDA_A, ONDA_B, ONDA_D].map((c, i) => corda(v, 3.7, 8.2, { cor: c, r: i === 2 ? .04 : .028 })), N = pontos(v, 6, ONDA_C, .08), P = pontos(v, 2, '#ffffff', .08); let a = 5, b = 6; v.ponto('a', () => v3(a, Y[0] + .2, 0)); v.ponto('b', () => v3(b, Y[1] + .2, 0)); v.ponto('s', () => v3(3.75 + l * 1.25, Y[2] + .45, 0));
  return t => { po(t); const w = 1.7, x0 = 3.75, f = (x: number) => sin(k * (x - x0) - w * t), g = (x: number) => sin(k * (x - x0) + w * t); C[0](x => Y[0] + .2 * f(x)); C[1](x => Y[1] + .2 * g(x)); C[2](x => Y[2] + .2 * (f(x) + g(x))); const s = w * t / k + l / 4; a = x0 + s % l + l; b = x0 + (((l / 4 - w * t / k) % l) + l) % l + l; P(0, v3(a, Y[0] + .2, 0)); P(1, v3(b, Y[1] + .2, 0)); for (let i = 0; i < 6; i++) N(i, v3(x0 + i * l / 2, Y[2], 0)); };
};
/** O fantasma mostra onde a corda passa; os nós não saem do lugar. */
const nos: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 90, '#e4e0ff', .016), y = -1.15, l = 2.0, k = 2 * PI / l, x0 = 3.95, L = 4, A = .55, C = corda(v, x0, x0 + L, { cor: ONDA_A, r: .04 }), F = [-1, -.6, -.2, .2, .6, 1].map(q => ({ q, c: corda(v, x0, x0 + L, { cor: '#ffffff', r: .012, opaco: .3, contorno: 0 }) })), N = pontos(v, 5, ONDA_C, .1), m = cota(v, ['λ/2'], ONDA_C, .28, 4), n = cota(v, ['λ'], '#ffffff', .28, 3); F.forEach(({ q, c }) => c(x => y + A * q * sin(k * (x - x0)))); v.ponto('n', () => v3(x0 + l, y, .1)); v.ponto('v', () => v3(x0 + l * .75, y + A, 0));
  return t => { po(t); C(x => y + A * cos(3.1 * t) * sin(k * (x - x0))); for (let i = 0; i < 5; i++) N(i, v3(x0 + i * l / 2, y, 0)); m(x0 + l, x0 + 1.5 * l, y - .85); n(x0, x0 + l, y - 1.35); };
};
/** A corda só aceita um número inteiro de meias ondas. */
const cabem: Lugar = v => {
  chao(v, -2.95, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), y = -1.2, x0 = 4.0, L = 3.9, C = corda(v, x0, x0 + L, { cor: ONDA_B, r: .038, n: 240 }), T = placar(v, ['f: um ventre', '2f: dois ventres', '3f: três ventres', 'entre elas: nada firme'], .28, '#ffffff', 13); [x0 - .08, x0 + L + .08].forEach(x => v.malha(new THREE.BoxGeometry(.16, 1.5, .6), { cor: '#9a7450', mancha: '#6a4c32', manchas: .6, relevo: .12, grao: 3, contorno: .4 }, { em: [x, y - .35, 0] })); let q = 1; v.ponto('p', () => v3(x0, y + .4, 0)); v.ponto('v', () => v3(x0 + L / (2 * q), y + .5, 0));
  return t => { po(t); const u = fase(t, 13.5, .2) * 3, i = floor(u), d = u - i, e = trecho(d, .06, .2) - trecho(d, .84, .98), n = i + 1; q = n; const m = n + .5; C(x => { const s = (x - x0) / L; return y + e * .48 * sin(n * PI * s) * cos((1.6 + n * 1.1) * t) + (1 - e) * .07 * (sin(m * PI * s - 6 * t) - sin(m * PI * s + 6.4 * t) * .8) * sin(PI * s); }); T(e > .4 ? i : 3, v3(5.95, -2.5, .4)); };
};
/** Sem o prato girando, o queijo derrete em faixas: a régua vira velocímetro da luz. */
const forno: Lugar = v => {
  chao(v, -2.72, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), d = 1.05, x0 = 5.55, y = -1.75; objeto(v, 'microondas', 2.1, [4.4, -2.7, -.3], .35); const q = { value: 0 }; v.malha(new THREE.BoxGeometry(2.9, .26, 1.1, 60, 2, 20), { cor: '#f2c04a', mancha: '#d89a2a', manchas: .4, relevo: .08, grao: 3, contorno: .4, borda: '#fff2c4', lustro: .5, uniforms: { quente: q }, cabeca: 'uniform float quente;', pinta: `float s = 0.; for (int i = 0; i < 3; i++) { vec2 e = vec2(vP.x + 1.05 - float(i) * ${d}, vP.z); s += exp(-dot(e, e) * 14.); } cor = mix(cor, vec3(.62, .26, .06), clamp(s * quente, 0., 1.) * .9); aceso += s * quente * .22;` }, { em: [6.75, -2.5, .25] }); v.malha(new THREE.BoxGeometry(3.1, .06, 1.3), { cor: '#e8eef4', opaco: .5, denso: true, lustro: 1.6, contorno: .8, relevo: 0 }, { em: [6.75, -2.67, .25] }); const C = corda(v, x0 - .35, x0 + 2.75, { cor: ONDA_A, r: .03, z: .25 }), N = pontos(v, 3, ONDA_C, .07), m = cota(v, ['6,1 cm'], '#ffffff', .24, 6); v.ponto('m', () => v3(4.4, -1.35, 0)); v.ponto('q', () => v3(5.7 + d, -2.37, .3)); v.ponto('o', () => v3(5.7 + 2 * d, y + .35, .25));
  return t => { po(t); q.value = trecho(fase(t, 10, .5), .05, .5); C(x => y + .32 * cos(4 * t) * cos(PI * (x - 5.7) / d)); for (let i = 0; i < 3; i++) N(i, v3(5.7 + d * (i + .5), y, .25), i < 2 ? 1 : 0); m(5.7, 5.7 + d, -1.15, 0, .3); };
};

export const estacionaria: Mergulho = {
  id: 'summary-fisica-um-caso-particular-de-interferencia-onda-estacionaria', materia: 'fisica', orgaos: ['microondas'], nome: 'A onda que não anda',
  atos: [
    { trilho: 'O encontro', quando: 'Com duas ondas iguais', onde: 'Em sentidos opostos', titulo: ['Uma vai, outra vem.', 'A soma fica.'], tom: 'ceu', lugar: encontro, dura: 8, planos: plano, retrato: .5,
      texto: 'A de cima anda para a direita; a do meio, para a esquerda. São iguais em frequência, comprimento e amplitude. Some as duas, ponto a ponto, e a de baixo não anda para lado nenhum: só infla e esvazia no mesmo lugar. É a onda estacionária. Costuma nascer de uma onda com o próprio reflexo.',
      gancho: 'O que fica parado nela?', rotulos: [{ t: 'Vai', em: 'a', d: 4, nota: 'A crista caminha para a direita sem parar.' }, { t: 'Vem', em: 'b', d: 4, nota: 'A mesma onda, refletida, caminha para a esquerda.' }, { t: 'A soma', em: 's', d: 4, nota: 'Sobe e desce, mas os pontos rosa não se mexem.' }] },
    { trilho: 'Nós e ventres', quando: 'A cada meia onda', onde: 'Ao longo da corda', titulo: ['De nó a nó,', 'só meia onda.'], tom: 'noite', lugar: nos, dura: 7, planos: plano, retrato: .5,
      texto: 'Nos nós, as duas ondas se anulam o tempo todo. Nos ventres, elas se reforçam, e a corda balança ao máximo. De um nó ao seguinte há λ/2, não λ. De um ventre ao seguinte, também λ/2. De nó a ventre, λ/4. É a troca mais cobrada do assunto: conte dois gomos para fechar um comprimento de onda.',
      gancho: 'Qualquer frequência serve?', rotulos: [{ t: 'Nó', em: 'n', d: 4, nota: 'Interferência destrutiva permanente: não vibra.' }, { t: 'Ventre', em: 'v', d: 4, nota: 'Vibra com o dobro da amplitude de cada onda.' }],
      previsao: { pergunta: 'Numa onda estacionária, dois nós vizinhos estão a 30 cm. O λ é de…', opcoes: ['30 cm', '60 cm'], certa: 1, porque: 'Entre nós vizinhos cabe meia onda: λ = 2 × 30.' } },
    { trilho: 'O que cabe', quando: 'Ao mudar a frequência', onde: 'Com as pontas presas', titulo: ['Um gomo, dois, três.', 'Nunca dois e meio.'], tom: 'bancada', lugar: cabem, dura: 13.5, planos: plano, retrato: .5,
      texto: 'As pontas presas são nós. Então o comprimento L tem de guardar um número inteiro de meias ondas: L = n·λ/2. Só algumas frequências acertam isso: f, 2f, 3f. São os harmônicos. Entre uma e outra, os reflexos chegam fora de passo, e a corda treme sem formar desenho. É ressonância outra vez.',
      gancho: 'Isso existe com a luz?', rotulos: [{ t: 'Ponta presa', em: 'p', d: 4, nota: 'Obriga a existir um nó bem aqui, em todo harmônico.' }, { t: 'Primeiro ventre', em: 'v', d: 4, nota: 'Com mais frequência, os gomos ficam mais curtos.' }] },
    { trilho: 'O queijo', quando: 'Sem o prato girar', onde: 'Dentro do micro-ondas', titulo: ['O derretido mede', 'a velocidade da luz.'], tom: 'tarde', lugar: forno, dura: 10, planos: plano, retrato: .5,
      texto: 'As paredes de metal refletem as micro-ondas, e forma-se uma onda estacionária. Nos ventres a comida ferve; nos nós, fica fria. Por isso o prato gira. Sem girar, os pontos derretidos ficam a uns 6,1 cm: λ = 12,2 cm. O forno marca 2,45 GHz, e v = λ·f dá 0,122 × 2,45 × 10⁹, perto de 300 mil km/s.',
      gancho: '', rotulos: [{ t: 'Micro-ondas', em: 'm', d: 4, nota: 'Uma caixa de metal: a onda reflete e se cruza.' }, { t: 'Ponto derretido', em: 'q', d: 4, nota: 'Um ventre: aqui o campo oscila ao máximo.' }, { t: 'Onda no forno', em: 'o', d: 4, nota: 'De um ventre ao outro vai meio comprimento.' }],
      previsao: { pergunta: 'A onda estacionária leva energia de uma ponta à outra?', opcoes: ['não', 'sim'], certa: 0, porque: 'O que uma leva a outra traz. A energia fica presa entre os nós.' } },
  ],
  fecho: 'Duas ondas iguais em sentidos opostos dão nós e ventres fixos, separados por λ/2. Entre pontas presas, só cabem meias ondas inteiras.',
};
