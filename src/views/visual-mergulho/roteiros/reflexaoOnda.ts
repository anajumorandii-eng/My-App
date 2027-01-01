import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { encosta, chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { tracos } from '../pecasOtica';
import { corda, frentes, mar, ONDA_A, ONDA_B, ONDA_C, objeto, pontos, sino } from '../pecasOnda';

const { PI, sin, cos, min, max, asin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;

/** O grito vai até a parede e volta: 34 metros em um décimo de segundo. */
const eco: Lugar = v => {
  chao(v, -2.75, '#1f3a5a', '#132640'); const po = poeira(v, 90, '#cfe8ff', .016), y = -1.5, X0 = 4.55, W = 7.45, D = W - X0; objeto(v, 'megafone', 1.25, [4.15, -2.1, 0], PI); const serra = objeto(v, 'montanha', 3.4, [8.6, 0, -.9], .4); serra.scale.y = 1.9; encosta(serra, -2.7);
  const c = 5.5, F = frentes(v, 2 * (W - c), 2.6, [c, y, -.1], ONDA_A, 3), E = frentes(v, 2 * (W - c), 2.6, [c, y, -.05], ONDA_C, 3), T = placar(v, ['0,05 s: 17 m', '0,10 s: 34 m'], .3, '#ffffff', 8), P = pontos(v, 1, ONDA_A, .09); let x = X0; v.ponto('m', () => v3(4.15, -1.15, 0)); v.ponto('p', () => v3(W + .25, -.75, 0)); v.ponto('o', () => v3(x, y + .1, .1));
  return t => { po(t); const u = min(1, fase(t, 7, .75) * 1.15), r = u * 2 * D; x = r < D ? X0 + r : W - (r - D); [0, 1, 2].forEach(i => { const q = r - i * .13; F[i].set(X0 - c, 0, max(0, q), q > 0 && q < D + .3 ? .85 - i * .2 : 0); E[i].set(2 * W - X0 - c, 0, max(0, q), q > D ? .75 - i * .2 : 0); }); P(0, v3(x, y, .05)); T(u < .55 ? 0 : 1, v3(5.9, -2.55, .5)); };
};
/** Na sala, os caminhos são curtos: tudo chega embolado. */
const sala: Lugar = v => {
  chao(v, -3.1, '#4c4038', '#30261f'); const po = poeira(v, 60, '#ffe8c8', .016), a = 3.95, b = 7.95, h0 = -1.75, h1 = -.05, S = v3(4.55, -1.2, 0), O = v3(7.15, -1.2, 0); objeto(v, 'megafone', .85, [4.4, -1.62, 0], PI); objeto(v, 'orelha', .7, [7.3, -1.55, 0], -.9); v.malha(new THREE.BoxGeometry(b - a + .12, .06, 1.2), { cor: '#8a7462', relevo: .1, grao: 3, contorno: .4 }, { em: [(a + b) / 2, h0 - .03, -.1] }); v.malha(new THREE.BoxGeometry(b - a + .12, .06, 1.2), { cor: '#8a7462', relevo: .1, grao: 3, contorno: .4 }, { em: [(a + b) / 2, h1 + .03, -.1] }); [a, b].forEach(x => v.malha(new THREE.BoxGeometry(.06, h1 - h0, 1.2), { cor: '#a08a74', relevo: .1, grao: 3, contorno: .4 }, { em: [x, (h0 + h1) / 2, -.1] }));
  const C = [[S, O], [S, v3((S.x + O.x) / 2, h1, 0), O], [S, v3((S.x + O.x) / 2, h0, 0), O], [S, v3(b, -1.2, .1), O.clone().add(v3(0, 0, .1))], [S, v3(a, -1.2, -.1), v3(O.x, -1.2, -.1)], [S, v3(5.3, h1, 0), v3(6.55, h0, 0), O]], L = C.map(c => c.slice(1).reduce((s, p, i) => s + p.distanceTo(c[i]), 0)), P = pontos(v, 6, ONDA_A, .075, { luz: 1.3 }), T = tracos(v, '#ffffff', 110, .008), R = corda(v, 3.95, 7.95, { cor: ONDA_B, r: .026, n: 360 }), N = placar(v, ['tempo'], .2, '#ffffff', 4), K = L.map((l, i) => i ? .7 / Math.sqrt(l / L[0]) * (.85 - i * .06) : 1); v.ponto('d', () => v3(5.85, -1.14, 0)); v.ponto('t', () => v3((S.x + O.x) / 2, h1 - .08, 0)); v.ponto('r', () => v3(6.2, -2.3, .1));
  return t => { po(t); const s = fase(t, 7, .75) * 6.2; T(C.flatMap(c => c.slice(1).map((p, i) => [c[i], p] as const))); C.forEach((c, i) => { let q = min(s, L[i]), k = 0; while (k < c.length - 2 && q > c[k].distanceTo(c[k + 1])) { q -= c[k].distanceTo(c[k + 1]); k++; } P(i, c[k].clone().lerp(c[k + 1], min(1, q / c[k].distanceTo(c[k + 1]))), s < L[i] ? 1 : 0); }); R(x => { const z = (x - 3.95) / 4 * 6.2; return -2.72 + (z < s ? .42 * L.reduce((m, l, i) => m + K[i] * sino(z, l, .11), 0) : 0); }); N(0, v3(7.75, -2.95, .1)); };
};
/** O morcego grita e escuta: o tempo da volta vira distância. */
const sonar: Lugar = v => {
  const po = poeira(v, 150, '#ffffff', .014), A = v3(4.55, -1.0, 0), B = v3(7.65, -1.35, 0), m = objeto(v, 'morcego', 1.7, [A.x - .15, -1.5, -.1], .7), q = objeto(v, 'mosquito', .75, [B.x + .1, -1.6, 0], -.7), my = m.position.y, qy = q.position.y, d = A.distanceTo(B), F = frentes(v, 4.6, 3, [6.1, -1.2, .05], ONDA_B, 4), E = frentes(v, 4.6, 3, [6.1, -1.2, .1], ONDA_C, 4), T = placar(v, ['ida: 10 ms', 'volta: 20 ms'], .28, '#ffffff', 7); v.ponto('m', () => v3(4.45, -.55, 0)); v.ponto('q', () => v3(B.x, B.y + .3, 0)); v.ponto('e', () => v3(6.1, -.6, .1));
  return t => { po(t); m.position.y = my + .06 * sin(t * 3); q.position.y = qy + .04 * sin(t * 7); const s = fase(t, 6, .25) * 2.3 * d; for (let i = 0; i < 4; i++) { const r = s - i * .14; F[i].set(A.x - 6.1, A.y + 1.2, max(0, r), r > 0 && r < d + .1 ? .9 - .4 * r / d : 0); const e = s - d - i * .14; E[i].set(B.x - 6.1, B.y + 1.2, max(0, e), e > 0 && e < d + .1 ? .65 - .35 * e / d : 0); } T(s < d ? 0 : 1, v3(6.1, -2.45, .3)); };
};
const nos = (n: number) => n.toFixed(4);
/** Um feixe de ondas bate na parede da cuba e sai com o mesmo ângulo. */
const bate: Lugar = v => {
  const po = poeira(v, 60, '#d8fff0', .016), i = 45 * G, s = sin(i), c = cos(i), H = -1.3, k = 2 * PI / .36, y = -1.9; mar(v, { w: 4.7, d: 3.2, em: [5.95, y, 0], amp: .07, cor: '#1f7a80', altura: `float altura(vec2 p) { vec2 a = p - vec2(0., ${nos(H)}); float l1 = a.x * ${nos(s)} - a.y * ${nos(c)}, q1 = a.x * ${nos(c)} + a.y * ${nos(s)}, l2 = a.x * ${nos(s)} + a.y * ${nos(c)}, q2 = a.x * ${nos(c)} - a.y * ${nos(s)}; return .07 * (exp(-pow(q1 / .52, 4.)) * sin(${nos(k)} * l1 - 4. * tempo) + exp(-pow(q2 / .52, 4.)) * sin(${nos(k)} * l2 - 4. * tempo)); }` }); v.malha(new THREE.BoxGeometry(4.7, .42, .14), { cor: '#d8c8a8', relevo: .1, grao: 3, contorno: .4 }, { em: [5.95, y + .05, H - .08] });
  const T = tracos(v, '#ffffff', 60, .012), O = v3(5.95, y + .16, H), R = 2.1; v.ponto('n', () => v3(5.95, y + .16, H + 1.5)); v.ponto('i', () => v3(5.95 - 1.55 * s, y + .14, H + 1.55 * c)); v.ponto('r', () => v3(5.95 + 1.55 * s, y + .14, H + 1.55 * c)); return t => { po(t); T([[O, v3(O.x, O.y, H + 1.7)], [v3(O.x - R * s, O.y, H + R * c), O], [O, v3(O.x + R * s, O.y, H + R * c)]]); };
};
/** Do fundo para o raso, em diagonal: as cristas dobram na linha. */
const dobra: Lugar = v => {
  const po = poeira(v, 60, '#e4e0ff', .016), y = -1.9, i = 45 * G, n = .6, r = asin(sin(i) * n), k1 = 2 * PI / .62, k2 = k1 / n, kz = k1 * sin(i); mar(v, { w: 4.7, d: 3.4, em: [5.95, y, 0], amp: .07, cor: '#2a5ab0', altura: `float altura(vec2 p) { float x = p.x < 0. ? ${nos(k1 * cos(i))} * p.x : ${nos(k2 * cos(r))} * p.x; return .07 * sin(x - ${nos(kz)} * p.y - 3. * tempo) * (1. + .25 * step(0., p.x)); }` }); v.malha(new THREE.PlaneGeometry(2.35, 3.4).rotateX(-PI / 2), { cor: '#7ee8d8', opaco: .22, denso: true, contorno: 0, relevo: 0, lustro: 0 }, { em: [7.125, y + .13, 0], ordem: 7 });
  const T = tracos(v, '#ffffff', 80, .012), O = v3(5.95, y + .17, 0); v.ponto('f', () => v3(4.6, y + .12, 1.2)); v.ponto('r', () => v3(7.4, y + .12, .7)); v.ponto('n', () => v3(7.4, y + .16, 0)); return t => { po(t); T([[v3(O.x - 1.9, O.y, 0), v3(O.x + 2.1, O.y, 0)], [v3(O.x - 1.7 * cos(i), O.y, 1.7 * sin(i)), O], [O, v3(O.x + 1.9 * cos(r), O.y, -1.9 * sin(r))]]); };
};

export const reflexaoOnda: Mergulho = {
  id: 'summary-fisica-reflexao-eco-reverberacao-e-refracao-de-ondas', materia: 'fisica', orgaos: ['megafone', 'montanha', 'orelha', 'morcego', 'mosquito'], nome: 'A onda que volta',
  atos: [
    { trilho: 'O eco', quando: 'Um décimo de segundo depois', onde: 'Diante da montanha', titulo: ['O grito foi', 'e voltou.'], tom: 'ceu', lugar: eco, dura: 7, planos: plano, retrato: .5,
      texto: 'O som bate na pedra e volta. O ouvido só separa dois sons se houver pelo menos 0,1 s entre eles. Nesse tempo, a 340 m/s, ele anda 34 m: 17 m de ida e 17 m de volta. É a distância mínima para ouvir um eco. Esquecer que o caminho é de ida e volta é o erro que mais aparece nesta conta.',
      gancho: 'E numa sala, mais perto?', rotulos: [{ t: 'Quem grita', em: 'm', d: 4, nota: 'Também é quem escuta: o caminho conta em dobro.' }, { t: 'Paredão', em: 'p', d: 4, nota: 'Duro e grande, devolve quase toda a energia.' }] },
    { trilho: 'A sala', quando: 'Antes de um décimo', onde: 'Entre quatro paredes', titulo: ['Os ecos chegam', 'todos embolados.'], tom: 'bancada', lugar: sala, dura: 7, planos: plano, retrato: .5,
      texto: 'O som direto chega primeiro. Logo atrás vêm o do teto, o do chão, o do fundo. Os atrasos são menores que 0,1 s, e o ouvido junta tudo: a nota parece durar mais. Isso é reverberação. Um pouco enriquece a música; demais embola a fala. Cortina, tapete e espuma absorvem e secam a sala.',
      gancho: 'Dá para enxergar com o eco?', rotulos: [{ t: 'Som direto', em: 'd', d: 4, nota: 'O caminho mais curto: chega primeiro e mais forte.' }, { t: 'Pelo teto', em: 't', d: 4, nota: 'Caminho maior, uns milésimos de segundo depois.' }, { t: 'O que se ouve', em: 'r', d: 4, nota: 'Vários picos colados: o ouvido lê como um só som.' }],
      previsao: { pergunta: 'O eco de um navio volta em 4 s. Na água, 1 500 m/s. O fundo está a…', opcoes: ['3 000 m', '6 000 m'], certa: 0, porque: 'Em 4 s o som fez 6 000 m, contando ida e volta.' } },
    { trilho: 'O sonar', quando: 'No escuro total', onde: 'Do morcego ao mosquito', titulo: ['Ele grita', 'e mede a volta.'], tom: 'noite', lugar: sonar, dura: 6, planos: plano, retrato: .5,
      texto: 'O morcego solta ultrassom, acima de 20 mil Hz, que nós não ouvimos. Se o eco volta em 20 milésimos, o mosquito está a 340 × 0,02 ÷ 2 = 3,4 m. A frequência alta tem um motivo: ondas de poucos milímetros são devolvidas por alvos pequenos. Uma onda grande passaria pelo inseto sem dar por ele.',
      gancho: 'E em que direção ela volta?', rotulos: [{ t: 'Morcego', em: 'm', d: 4, nota: 'Usa a boca como caixa de som e a orelha como régua.' }, { t: 'Mosquito', em: 'q', d: 4, nota: 'Devolve um eco fraco, mas já é o que basta.' }, { t: 'Ultrassom', em: 'e', d: 4, nota: 'É o mesmo princípio do exame de gravidez.' }] },
    { trilho: 'O ângulo', quando: 'Ao bater na borda', onde: 'Numa cuba de água', titulo: ['Entrou a 45°.', 'Saiu a 45°.'], tom: 'campo', lugar: bate, dura: 7, planos: mesa(44, 9.6), retrato: .5,
      texto: 'Aqui a onda é de água, vista de cima. Ela chega em diagonal, bate na borda e sai do outro lado da normal, com o mesmo ângulo. É a lei da reflexão, igual à da luz no espelho. O meio é o mesmo, então nada muda na onda: nem a velocidade, nem a frequência, nem o comprimento. Só o rumo.',
      gancho: 'E se ela trocar de meio?', rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'Perpendicular à borda: é dela que se mede o ângulo.' }, { t: 'Onda que chega', em: 'i', d: 4, nota: 'O rumo é sempre perpendicular às cristas.' }, { t: 'Onda que sai', em: 'r', d: 4, nota: 'O mesmo comprimento de onda e o mesmo ângulo.' }] },
    { trilho: 'A dobra', quando: 'Ao entrar no raso', onde: 'Do fundo para o raso', titulo: ['Um lado freia antes.', 'A onda vira.'], tom: 'aurora', lugar: dobra, dura: 7, planos: mesa(48, 9.6), retrato: .5,
      texto: 'À direita a água é rasa e a onda anda menos. Cada crista chega torta: a ponta que entra primeiro freia primeiro, e a linha inteira dobra. No meio lento, o rumo se aproxima da normal. Vale sen i ÷ sen r = v₁ ÷ v₂ = λ₁ ÷ λ₂. É por isso que as ondas do mar chegam quase de frente à praia.',
      gancho: '', rotulos: [{ t: 'Fundo', em: 'f', d: 4, nota: 'Onda mais rápida, com cristas bem separadas.' }, { t: 'Raso', em: 'r', d: 4, nota: 'Mais lenta e apertada. A frequência é a mesma.' }, { t: 'Normal', em: 'n', d: 4, nota: 'No meio lento, a onda anda mais perto dela.' }],
      previsao: { pergunta: 'O que nunca muda, na reflexão nem na refração?', opcoes: ['a velocidade', 'a frequência'], certa: 1, porque: 'Quem a decide é a fonte. O meio só mexe em v e em λ.' } },
  ],
  fecho: 'O eco pede 0,1 s de atraso, ou 17 m até a parede. A onda reflete com o mesmo ângulo e, ao mudar de meio, muda de rumo sem mudar de frequência.',
};
