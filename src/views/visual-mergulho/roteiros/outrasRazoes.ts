import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { ciclo, passos } from '../pecasCiclo';
import { abreFecha } from './cubosBlocos';
import { TA, TB, TC, TD, no3, poligono, setor, varetas, type P2 } from '../pecasPlana';
import { pontos } from '../pecasOnda';

const { PI, sin, cos, tan } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;

const tangente: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.1, -1.75], R = 1.05, p = ciclo(v, c, R), X = c[0] + R, E = varetas(v, 1, '#ffffff', .014), L = varetas(v, 1, TA, .03), Q = varetas(v, 1, TC, .055), S = setor(v, TD), A = [30, 45, 60], T = placar(v, ['tan 30° = 0,58', 'tan 45° = 1', 'tan 60° = 1,73'], .36, '#ffffff', 9); E(0, v3(X, -2.8, 0), v3(X, .35, 0)); let y = 1; v.ponto('t', () => v3(X, c[1] + y * .55, .05)); v.ponto('r', () => no3([c[0] + R * .6, c[1] + y * .6])); v.ponto('u', () => no3(p(0)));
  return t => { po(t); const { i, j, k, q } = passos(t, 11, .6, 3), a = mistura(A[i], A[j], k) * G; y = tan(a) * R; L(0, no3(c), v3(X, c[1] + y, .05)); Q(0, v3(X, c[1], .08), v3(X, c[1] + y, .08)); S(c, .38, 0, a); T(q, v3(5.9, -3.05, .5)); };
};
const sombra: Lugar = v => {
  const y = -2.75, h = 1.95, x0 = 4.35; chao(v, y, '#c8a060', '#a07c40'); const po = poeira(v, 120, '#fff0d0', .018), g = v.grupoVazio({ em: [x0, 0, 0], gira: [0, 1.35, 0] }); criatura(v, 'girafa', 3, { pai: g }, { relevo: .06, grao: 5, contorno: .3, lustro: .22 }); g.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(g); g.scale.setScalar(h / (b.max.y - b.min.y)); encosta(g, y); g.updateWorldMatrix(true, true); const topo = v3(0, -9, 0), m = v3(); g.traverse(o => { const a = (o as THREE.Mesh).geometry?.attributes.position; if (a) for (let i = 0; i < a.count; i++) { m.fromBufferAttribute(a as THREE.BufferAttribute, i).applyMatrix4(o.matrixWorld); if (m.y > topo.y) topo.copy(m); } });
  const s = v.grupoVazio(), d = v.grupoVazio({ pai: s, em: [g.position.x, g.position.y, 0], gira: [0, 1.35, 0] }); d.scale.copy(g.scale); criatura(v, 'girafa', 3, { pai: d }, { mapa: undefined, mapaRelevo: undefined, cor: '#2a1a08', relevo: 0, contorno: 0, lustro: 0, luz: 0, pintado: false }); s.matrixAutoUpdate = false; const C = [1 / tan(60 * G), 1, 1 / tan(30 * G)], L = varetas(v, 1, TA, .022), B = varetas(v, 1, '#5a2c0c', .034), T = placar(v, ['sol a 60°: sombra de 2,9 m', 'sol a 45°: sombra de 5 m', 'sol a 30°: sombra de 8,7 m'], .29, '#5a2c0c', 15); let k0 = 1; v.ponto('g', () => topo); v.ponto('s', () => v3(topo.x + h * k0 * .6, y + .05, topo.z)); v.ponto('r', () => v3(topo.x + h * k0 * .5, y + h * .5, topo.z));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .7, 3, .35); k0 = mistura(C[i], C[j], k); s.matrix.set(1, k0, 0, -k0 * y, 0, .004, 0, y + .02 - .004 * y, 0, 0, 1, 0, 0, 0, 0, 1); s.matrixWorldNeedsUpdate = true; const f = v3(topo.x + h * k0, y + .04, topo.z); L(0, topo.clone().addScaledVector(topo.clone().sub(f), .35), f); B(0, v3(topo.x, y + .04, topo.z + .5), v3(f.x, y + .04, topo.z + .5)); T(q, v3(5.9, y + .22, 2.0)); };
};
const secante: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), c: P2 = [4.95, -1.9], R = 1.05, p = ciclo(v, c, R), L = varetas(v, 1, '#ffffff', .022), A = varetas(v, 1, TA, .03), X = varetas(v, 1, TB, .05), Y = varetas(v, 1, TC, .05), S = setor(v, TD), T = placar(v, ['secante = 1/cosseno', 'cossecante = 1/seno'], .32, '#ffffff', 13); let a = .7; v.ponto('s', () => no3([c[0] + R / cos(a) * .8, c[1]])); v.ponto('c', () => no3([c[0], c[1] + R / sin(a) * .8])); v.ponto('p', () => no3(p(a)));
  return t => { po(t); a = (45 + 11 * sin(t * .5)) * G; const x = no3([c[0] + R / cos(a), c[1]], .07), y = no3([c[0], c[1] + R / sin(a)], .07); L(0, x, y); A(0, no3(c, .05), no3(p(a), .05)); X(0, no3(c, .07), x); Y(0, no3(c, .07), y); S(c, .32, 0, a); T(passos(t, 10, .1, 2).q, v3(5.9, -3.08, .5)); };
};
const identidade: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [4.9, -2.35], R = 1.5, a = 50 * G, F = poligono(v, 3, '#8fe0b0', { opaco: .35, fio: .01 }), K = [TB, TC, TA].map(k => varetas(v, 1, k, .05)), S = setor(v, TD), T = placar(v, ['cos² + sen² = 1', '1 + tan² = sec²'], .36, '#ffffff', 9), J = varetas(v, 40, '#ffffff', .01); for (let i = 0; i < 40; i++) J(i, no3([c[0] + R * cos(i * PI / 80), c[1] + R * sin(i * PI / 80)], 0), no3([c[0] + R * cos((i + .6) * PI / 80), c[1] + R * sin((i + .6) * PI / 80)], 0)); let P: P2[] = [c, c, c]; S(c, .36, 0, a); v.ponto('b', () => no3([(c[0] + P[1][0]) / 2, c[1]])); v.ponto('l', () => no3([P[1][0], (c[1] + P[2][1]) / 2])); v.ponto('h', () => no3([(c[0] + P[2][0]) / 2, (c[1] + P[2][1]) / 2]));
  return t => { po(t); const k = abreFecha(t, 11, .4), s = mistura(1, 1 / cos(a), k) * R; P = [c, [c[0] + s * cos(a), c[1]], [c[0] + s * cos(a), c[1] + s * sin(a)]]; F(P); K[0](0, no3(P[0], .08), no3(P[1], .08)); K[1](0, no3(P[1], .08), no3(P[2], .08)); K[2](0, no3(P[0], .08), no3(P[2], .08)); T(k > .5 ? 1 : 0, v3(5.9, -3.0, .5)); };
};
const abismo: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), x0 = 3.95, w = 4, e = .32, y0 = -1.25, px = (g: number) => x0 + (g + 90) / 360 * w, N = 70, E = varetas(v, 1, '#ffffff', .012), D = varetas(v, 42, TA, .016), B = pontos(v, 1, '#ffffff', .085), T = placar(v, ['89°: tangente 57', '90°: não existe', '91°: tangente −57'], .34, '#ffffff', 10), M = ['0°', '90°', '180°'].map((s, i) => { const p = placar(v, [s], .2, '#ffffff', 3); return () => p(0, v3(px(i * 90) + .2, y0 - .18, .05)); }); [0, 180].forEach((m, i) => { const C = varetas(v, N, i ? TC : TB, .03), q = (n: number) => { const a = m - 77 + 154 * n / N; return v3(px(a), y0 + e * tan(a * G), .03); }; for (let n = 0; n < N; n++) C(n, q(n), q(n + 1)); }); E(0, v3(x0 - .1, y0, 0), v3(x0 + w + .1, y0, 0)); [-90, 90, 270].forEach((g, j) => { for (let i = 0; i < 14; i++) D(j * 14 + i, v3(px(g), -2.7 + i * .2, 0), v3(px(g), -2.58 + i * .2, 0)); }); v.ponto('d', () => v3(px(90), -2.3, .05)); v.ponto('a', () => v3(px(45), y0 + e, .05)); v.ponto('b', () => v3(px(200), y0 + e * .36, .05));
  return t => { po(t); const { i, u } = passos(t, 12, .0, 3); if (i === 0) { const a = mistura(-20, 77, trecho(u, 0, .7)); B(0, v3(px(a), y0 + e * tan(a * G), .06)); } else if (i === 2) { const a = mistura(103, 200, trecho(u, .3, 1)); B(0, v3(px(a), y0 + e * tan(a * G), .06)); } else B(0, v3(px(90), y0, .06), 0); M.forEach(f => f()); T(i, v3(5.9, -3.05, .5)); };
};

export const outrasRazoes: Mergulho = {
  id: 'summary-matematica-outras-razoes-trigonometricas', materia: 'matematica', orgaos: ['girafa'], nome: 'A família da tangente',
  atos: [
    { trilho: 'A tangente', quando: 'Ao prolongar o raio', onde: 'Até a reta que toca', titulo: ['O raio sai do círculo', 'e marca a reta.'], tom: 'ceu', lugar: tangente, dura: 11, planos: plano, retrato: .5,
      texto: 'Ponha uma reta encostada no círculo, à direita. Prolongue o raio até ela. A altura em que ele bate é a tangente do ângulo, e daí vem o nome. Em 45°, ela vale 1, igual ao raio. Em 60°, 1,73. Ela é sen ÷ cos, a inclinação do raio: quanto sobe para cada 1 que anda.',
      gancho: 'E se eu inverter a divisão?', rotulos: [{ t: 'Tangente', em: 't', d: 4, nota: 'O trecho rosa da reta, do eixo até o raio.' }, { t: 'Raio esticado', em: 'r', d: 4, nota: 'Passa do círculo e vai até encontrar a reta.' }, { t: 'Contato', em: 'u', d: 4, nota: 'Aqui a reta toca o círculo, a 1 do centro.' }] },
    { trilho: 'A cotangente', quando: 'Ao baixar o sol', onde: 'Na savana', titulo: ['O sol desce.', 'A sombra estica.'], tom: 'tarde', lugar: sombra, dura: 12, planos: plano, retrato: .5,
      texto: 'Cotangente é o inverso da tangente: cos ÷ sen. Uma girafa de 5 m mostra para que serve: sombra = altura × cotangente do ângulo do sol. A 60°, 2,9 m. A 45°, 5 m, igual à altura. A 30°, 8,7 m. Com o sol quase no horizonte, a sombra não tem fim: a cotangente de 0° não existe.',
      gancho: 'E os inversos dos outros?', rotulos: [{ t: 'Girafa: 5 m', em: 'g', d: 4, nota: 'O lado oposto ao ângulo que o sol faz com o chão.' }, { t: 'Sombra', em: 's', d: 4, nota: 'O lado adjacente, que cresce quando o sol desce.' }, { t: 'Raio de sol', em: 'r', d: 4, nota: 'Passa pela cabeça e termina na ponta da sombra.' }],
      previsao: { pergunta: 'Se tan x = 4/3, a cotangente de x é…', opcoes: ['3/4', '−4/3'], certa: 0, porque: 'É o inverso da fração, não o número com sinal trocado.' } },
    { trilho: 'Os inversos', quando: 'Ao encostar outra reta', onde: 'No ponto do ângulo', titulo: ['Secante no chão.', 'Cossecante em pé.'], tom: 'noite', lugar: secante, dura: 13, planos: plano, retrato: .5,
      texto: 'Agora encoste a reta no próprio ponto do ângulo. Ela corta o eixo deitado na secante, 1 ÷ cos, e o eixo em pé na cossecante, 1 ÷ sen. As duas ficam fora do círculo: nunca estão entre −1 e 1. Cuidado com o nome: a secante é parceira do cosseno, e a cossecante, do seno. O "co" troca.',
      gancho: 'Como isso vira conta?', rotulos: [{ t: 'Secante', em: 's', d: 4, nota: 'Do centro até onde a reta corta o eixo deitado.' }, { t: 'Cossecante', em: 'c', d: 4, nota: 'Do centro até onde a reta corta o eixo em pé.' }, { t: 'Contato', em: 'p', d: 4, nota: 'O ponto do ângulo, onde raio e reta fazem 90°.' }] },
    { trilho: 'A ampliação', quando: 'Ao dividir por cosseno', onde: 'No mesmo triângulo', titulo: ['O triângulo cresce.', 'Nasce outra fórmula.'], tom: 'campo', lugar: identidade, dura: 11, planos: plano, retrato: .5,
      texto: 'Comece com lados cos, sen e 1. Amplie até a base valer 1, ou seja, divida tudo por cos. Os lados viram 1, tan e sec. Pitágoras continua valendo: 1 + tan² = sec². Dividindo por sen, sai cot² + 1 = csc². Não são fórmulas novas para decorar: é a mesma relação, em outro tamanho.',
      gancho: 'Quando não posso dividir?', rotulos: [{ t: 'Base', em: 'b', d: 4, nota: 'Era o cosseno; depois de ampliar, mede 1.' }, { t: 'Altura', em: 'l', d: 4, nota: 'Era o seno; depois de ampliar, é a tangente.' }, { t: 'Inclinado', em: 'h', d: 4, nota: 'Era o raio 1; depois de ampliar, é a secante.' }] },
    { trilho: 'O abismo', quando: 'Ao chegar em 90°', onde: 'No gráfico da tangente', titulo: ['Em 90 graus', 'não há valor.'], tom: 'aurora', lugar: abismo, dura: 12, planos: plano, retrato: .5,
      texto: 'Em 90°, o cosseno é zero, e não se divide por zero. O raio fica paralelo à reta e nunca a encontra. Em 89°, a tangente é 57; em 91°, −57. O gráfico sobe sem fim, salta e recomeça por baixo. Tangente e secante falham em 90° e 270°. Cotangente e cossecante, em 0° e 180°, onde o seno zera.',
      gancho: '', rotulos: [{ t: 'Linha proibida', em: 'd', d: 4, nota: 'A curva se aproxima dela e nunca encosta.' }, { t: '45 graus: 1', em: 'a', d: 4, nota: 'Ponto fácil de lembrar: seno e cosseno iguais.' }, { t: 'De novo', em: 'b', d: 4, nota: 'A tangente se repete a cada 180 graus, não 360.' }],
      previsao: { pergunta: 'Qual destas não existe?', opcoes: ['cotangente de 90°', 'secante de 90°'], certa: 1, porque: 'sec = 1/cos, e cos 90° = 0. Já cot 90° = 0/1 = 0.' } },
  ],
  fecho: 'Tangente é sen ÷ cos. Secante é o inverso do cosseno; cossecante, do seno; cotangente, da tangente. Nenhuma existe onde o divisor zera.',
};
