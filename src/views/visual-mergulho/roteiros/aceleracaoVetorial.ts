import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { poeira, vista } from '../pecasGenetica';
import { pontilhado } from '../pecasQuimica';
import { ACE, anel, campo, corpo, deCima, DES, doAlto, estrada, fita, placar, RES, solo, VEL, vetor, volta } from '../pecasMecanica';

const { sin, cos, PI, sqrt } = Math, y = -2.2;
const esquina = (O: THREE.Vector3, R: number) => new THREE.CatmullRomCurve3([v3(-6, 0, O.z - R), v3(0, 0, O.z - R), ...Array.from({ length: 13 }, (_, i) => v3(O.x + sin(i / 12 * PI / 2) * R, 0, O.z - cos(i / 12 * PI / 2) * R)), v3(O.x + R, 0, 5), v3(O.x + R, 0, 9)], false, 'centripetal');

/** Em cima a seta cresce; embaixo ela só vira. Nos dois casos houve aceleração. */
const doisJeitos: Lugar = v => {
  const po = poeira(v, 60, '#fff4d8', .014); solo(v, y); fita(v, new THREE.LineCurve3(v3(-6, 0, -1.55), v3(18, 0, -1.55)), .85, y + .01); const O = v3(5.9, y, 1.55), R = 1.7, A = corpo(v, 'moto', .95), B = corpo(v, 'carro', 1.0), V = vetor(v, VEL, .045), W = vetor(v, VEL, .045); fita(v, new THREE.CatmullRomCurve3([v3(-6, 0, O.z - R), v3(0, 0, O.z - R), ...Array.from({ length: 13 }, (_, i) => v3(O.x + sin(i / 12 * PI / 2) * R, 0, O.z - cos(i / 12 * PI / 2) * R)), v3(O.x + R, 0, 5)], false, 'centripetal'), .8, y + .012);
  v.ponto('m', () => A.position.clone().add(v3(0, .5, 0))); v.ponto('d', () => B.position.clone().add(v3(0, .5, 0))); return t => { po(t); const u = volta(t, 11, .15), x = 3.7 + 3.2 * (.25 * u + .75 * u * u); A.position.set(x, y, -1.55); V(v3(x + .1, y + .55, -1.55), v3(.35 + 1.0 * u, 0, 0)); const g = u < .3 ? 0 : (u - .3) / .7, w = g * PI / 2 * .95, p = v3(O.x + sin(w) * R, y + .02, O.z - cos(w) * R); if (!g) p.x -= (.3 - u) * 5.5; B.position.copy(p); B.rotation.y = -w; W(p.clone().setY(y + .55), v3(cos(w), 0, sin(w)).multiplyScalar(.95)); };
};
/** Mesma reta: a aceleração a favor alonga a velocidade, contra encurta. */
const tangencial: Lugar = v => {
  const Y = -2.6, C = campo(v, Y, 15), corre = estrada(v, Y, 0), A = corpo(v, 'carro', 2.1, [5.5, Y, 0]), V = vetor(v, VEL, .055), K = vetor(v, ACE, .055), P = placar(v, ['acelerando', 'freando'], .32, '#ffffff', 5); let x = 0, antes = 0; v.ponto('v', () => v3(5.5 + .6, Y + 1.35, .1)); v.ponto('a', () => v3(5.5 + .35 * lado, Y + 1.85, .1)); let lado = 1;
  return t => { C.passo(t); const f = (t % 12) / 12, ace = f < .5, q = ace ? f * 2 : 2 - f * 2; lado = ace ? 1 : -1; x += Math.max(0, Math.min(.1, t - antes)) * (.5 + 2.6 * q); antes = t; corre.value = x; C.arvores.position.x = -x % 3; V(v3(5.4, Y + 1.3, .1), v3(.45 + 1.7 * q, 0, 0)); K(v3(5.4, Y + 1.8, .1), v3(.8 * lado, 0, 0)); P(ace ? 0 : 1, v3(5.6, .05, 0)); };
};
/** Três voltas para comparar: base, dobro da velocidade e metade do raio. */
const centripeta: Lugar = v => {
  const po = poeira(v, 60, '#fff4d8', .014); solo(v, y); const L = [{ x: 4.3, R: .82, k: 1, s: 'a' }, { x: 6.36, R: .82, k: 2, s: '4a' }, { x: 8.08, R: .41, k: 1, s: '2a' }].map(c => ({ ...c, A: corpo(v, 'carro', .6), V: vetor(v, VEL, .032), K: vetor(v, ACE, .036) })); L.forEach(c => anel(v, c.R, .36, [c.x, y + .012, 0])); doAlto(v, L.map(c => [c.s, c.x, y + .1, -c.R - .55] as const), .36, ACE, 56, 3); doAlto(v, [['v, R', 4.3, y + .1, 1.45], ['2v, R', 6.36, y + .1, 1.45], ['v, R/2', 8.08, y + .1, 1.0]], .25, '#ffffff', 56, 4); const em = (c: typeof L[number], w: number, r: number, h: number) => v3(c.x + cos(w) * r, y + h, -sin(w) * r); let ws = [0, 0, 0];
  L.forEach((c, i) => v.ponto(['base', 'dobro', 'meio'][i], () => v3(c.x, y + .1, 0))); return t => { po(t); ws = L.map((c, i) => 1 + i * .5 + t * .38 * c.k / c.R); L.forEach((c, i) => { const w = ws[i], a = c.k * c.k * .82 / c.R * .175; c.A.position.copy(em(c, w, c.R, .02)); c.A.rotation.y = w + PI / 2; const q = em(c, w, c.R, .35); c.V(q, v3(-sin(w), 0, -cos(w)).multiplyScalar(.36 * c.k)); c.K(q, v3(-cos(w), 0, sin(w)).multiplyScalar(a)); }); };
};
/** Saindo da curva pisando: 3 m/s² no rumo do carro e 4 para o centro, no instante em que ele chega a 20 m/s. */
const resultante: Lugar = v => {
  const O = v3(4.0, y, 1.75), R = 2.7, po = poeira(v, 60, '#fff4d8', .014); solo(v, y); fita(v, esquina(O, R), .95, y + .01); const A = corpo(v, 'carro', 1.2), T = vetor(v, VEL, .045), C = vetor(v, ACE, .045), S = vetor(v, RES, .06), L = pontilhado(v, 2, 9, .02, { cor: '#ffffff' }), P = placar(v, [6, 10, 12, 14, 16, 18, 20].map(k => `v = ${k} m/s`), .28, '#ffffff', 6, 56), vs = [6, 10, 12, 14, 16, 18, 20], k = .42; let w = 0, ac = 4; const em = (h: number) => v3(O.x + sin(w) * R, y + h, O.z - cos(w) * R), tg = () => v3(cos(w), 0, sin(w)), ct = () => v3(-sin(w), 0, cos(w));
  v.ponto('t', () => em(.55).addScaledVector(tg(), 3 * k + .35)); v.ponto('c', () => em(.55).addScaledVector(ct(), ac * k + .2)); v.ponto('r', () => em(.55).addScaledVector(tg(), 3 * k + .1).addScaledVector(ct(), ac * k + .55)); return t => { po(t); const q = 4.558 * volta(t, 11, .35), s = sqrt(40) * q + 1.5 * q * q, v2 = 40 + 6 * s; w = .3 + s / 100; ac = v2 / 100; const p = em(.02); A.position.copy(p); A.rotation.y = -w; const o = em(.55), a = tg().multiplyScalar(3 * k), c = ct().multiplyScalar(ac * k), f = o.clone().add(a).add(c); T(o, a); C(o, c); S(o.clone().add(v3(0, .03, 0)), a.clone().add(c)); L(0, o.clone().add(a), f); L(1, o.clone().add(c), f); let i = 0; vs.forEach((q, j) => { if (sqrt(v2) >= q - .02) i = j; }); P(i, v3(7.7, y + .1, -1.35)); };
};
/** Duas perguntas dão quatro movimentos: a rapidez muda? a direção muda? */
const mapa: Lugar = v => {
  const po = poeira(v, 60, '#fff4d8', .014); solo(v, y); const z = [-1.05, 1.05]; z.forEach(q => { fita(v, new THREE.LineCurve3(v3(3.55, 0, q), v3(5.95, 0, q)), .55, y + .01, 40); anel(v, .72, .42, [7.35, y + .012, q]); }); const A = [0, 1].map(() => corpo(v, 'carro', .72)), B = [0, 1].map(() => corpo(v, 'carro', .72)), V = Array.from({ length: 4 }, () => vetor(v, VEL, .034)), K = [vetor(v, ACE, .034), vetor(v, ACE, .034)], T = [vetor(v, DES, .034), vetor(v, DES, .034)]; doAlto(v, [['MRU', 4.75, y + .1, z[0] - .62], ['MRUV', 4.75, y + .1, z[1] - .62], ['MCU', 8.55, y + .1, z[0]], ['MCUV', 8.6, y + .1, z[1]]], .25, '#ffffff', 56, 3);
  v.ponto('mru', () => A[0].position.clone().add(v3(0, .1, .95))); v.ponto('mruv', () => A[1].position.clone().add(v3(0, .3, 0))); v.ponto('mcu', () => v3(7.35, y + .1, z[0])); v.ponto('mcuv', () => v3(7.35, y + .1, z[1])); return t => { po(t); const u = (t % 5.4) / 5.4, x = [3.8 + 1.6 * u, 3.8 + 1.6 * u * u]; A.forEach((g, i) => { g.position.set(x[i], y + .02, z[i]); V[i](v3(x[i] + .05, y + .38, z[i]), v3(i ? .2 + .75 * u : .5, 0, 0)); }); T[0](v3(x[1] + .05, y + .38, z[1] + .24), v3(.42, 0, 0)); const w = [t * .7, 2 * PI * (.35 * u + .65 * u * u)], s = [.5, .3 + .5 * u]; B.forEach((g, i) => { const c = cos(w[i]), n = sin(w[i]), p = v3(7.35 + c * .72, y + .02, z[i] - n * .72); g.position.copy(p); g.rotation.y = w[i] + PI / 2; p.y = y + .38; V[2 + i](p, v3(-n, 0, -c).multiplyScalar(s[i])); K[i](p, v3(-c, 0, n).multiplyScalar(i ? .16 + .45 * u * u : .36)); if (i) T[1](p.clone().add(v3(c * .16, 0, -n * .16)), v3(-n, 0, -c).multiplyScalar(.34)); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const aceleracaoVetorial: Mergulho = {
  id: 'summary-fisica-aceleracao-vetorial', materia: 'fisica', orgaos: ['moto', 'carro', 'arvore'], nome: 'Crescer ou virar',
  atos: [
    { trilho: 'Dois jeitos', quando: 'No mesmo instante', onde: 'Em duas pistas vizinhas', titulo: ['Uma seta cresce.', 'A outra vira.'], tom: 'campo', lugar: doisJeitos, dura: 11,
      texto: 'Velocidade é seta, então há dois jeitos de mudá-la. A moto segue reto e a seta dela cresce. O carro mantém os 20 m/s e a seta dele vira. Os dois têm aceleração. Quem olha só o velocímetro enxerga a primeira e deixa passar a segunda.',
      gancho: 'O que faz a seta crescer?', planos: alto, retrato: .7,
      rotulos: [{ t: 'Muda o módulo', em: 'm', d: 4, nota: 'Direção igual, tamanho maior: aceleração tangencial.' }, { t: 'Muda a direção', em: 'd', d: 4, nota: 'Tamanho igual, rumo diferente: aceleração centrípeta.' }] },
    { trilho: 'Tangencial', quando: 'Ao pisar e ao frear', onde: 'Numa estrada reta', titulo: ['A favor, cresce.', 'Contra, encolhe.'], tom: 'ceu', lugar: tangencial, dura: 12,
      texto: 'A aceleração tangencial fica na mesma reta da velocidade. No mesmo sentido, alonga a seta: o carro ganha rapidez. No sentido oposto, encurta: ele freia. O módulo dela é a variação da rapidez dividida pelo tempo, a mesma conta da cinemática escalar.',
      gancho: 'E o que faz a seta virar?', planos: plano, retrato: .4,
      rotulos: [{ t: 'Velocidade', em: 'v', d: 4, nota: 'Aponta para a frente mesmo enquanto o carro freia.' }, { t: 'Tangencial', em: 'a', d: 4, nota: 'Na reta da velocidade: só mexe no tamanho dela.' }],
      previsao: { pergunta: 'Na mesma velocidade, com metade do raio, a centrípeta…', opcoes: ['dobra', 'cai pela metade'], certa: 0, porque: 'Em v²/R o raio está embaixo: curva mais fechada pede mais.' } },
    { trilho: 'Centrípeta', quando: 'Em três voltas', onde: 'Em pistas de raios diferentes', titulo: ['O dobro da rapidez', 'pede quatro vezes.'], tom: 'aurora', lugar: centripeta, dura: 12,
      texto: 'A centrípeta aponta para o centro da curva e vale v²/R. Compare com a primeira pista. No dobro da velocidade e no mesmo raio, ela fica 4 vezes maior. Na mesma velocidade e com metade do raio, 2 vezes. Por isso a curva fechada exige tirar o pé antes.',
      gancho: 'E se as duas agirem juntas?', planos: alto, retrato: .7,
      rotulos: [{ t: 'Referência', em: 'base', d: 4, nota: 'Velocidade v e raio R: a centrípeta vale a.' }, { t: 'Dobro de v', em: 'dobro', d: 4, nota: 'A velocidade entra ao quadrado na conta: 2² = 4.' }, { t: 'Metade de R', em: 'meio', d: 4, nota: 'O raio divide: metade embaixo, dobro no resultado.' }] },
    { trilho: 'Resultante', quando: 'Ao chegar a 20 m/s', onde: 'Numa curva de 100 m de raio', titulo: ['Três e quatro.', 'Outra vez, cinco.'], tom: 'tarde', lugar: resultante, dura: 11,
      texto: 'O carro faz a curva pisando: ganha 3 m/s a cada segundo. A 20 m/s, com raio de 100 m, a centrípeta vale 400 ÷ 100 = 4 m/s². As duas formam sempre ângulo reto, então a soma sai por Pitágoras: 5 m/s². Ela aponta para dentro da curva e um pouco para a frente.',
      gancho: 'Dá para resumir todos os casos?', planos: alto, retrato: .6,
      rotulos: [{ t: 'Tangencial: 3', em: 't', d: 4, nota: 'Se ele estivesse freando, esta seta iria para trás.' }, { t: 'Centrípeta: 4', em: 'c', d: 4, nota: 'Cresce junto com a velocidade, mesmo no mesmo raio.' }, { t: 'Resultante: 5', em: 'r', d: 4, nota: 'É a aceleração vetorial do carro naquele instante.' }],
      previsao: { pergunta: 'Qual destes movimentos não tem aceleração nenhuma?', opcoes: ['Circular uniforme', 'Retilíneo uniforme'], certa: 1, porque: 'No circular uniforme a direção muda, e isso já é aceleração.' } },
    { trilho: 'O mapa', quando: 'Com duas perguntas', onde: 'Em quatro pistas', titulo: ['A rapidez muda?', 'A direção muda?'], tom: 'campo', lugar: mapa, dura: 11,
      texto: 'Verde é a tangencial, laranja é a centrípeta. Na reta e na mesma rapidez, nenhuma das duas. Na reta, ganhando rapidez, só a tangencial. Na curva uniforme, só a centrípeta. Na curva, ganhando rapidez, as duas juntas.',
      gancho: '', planos: alto, retrato: .7,
      rotulos: [{ t: 'Só velocidade', em: 'mru', d: 4, nota: 'Movimento retilíneo uniforme: aceleração zero.' }, { t: 'As duas', em: 'mcuv', d: 4, nota: 'Movimento circular variado: tangencial e centrípeta.' }] },
  ],
  fecho: 'Tangencial muda o tamanho da seta. Centrípeta muda o rumo. Juntas, somam por Pitágoras.',
};
