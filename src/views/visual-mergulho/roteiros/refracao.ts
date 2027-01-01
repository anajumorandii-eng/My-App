import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { desvia, LUZ_A, LUZ_B, LUZ_C, raios, tanque, tracos } from '../pecasOtica';

const { PI, sin, cos, min, max, asin } = Math, Y = -2.6, G = PI / 180;
const arco = (C: THREE.Vector3, r: number, a: number, b: number, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const w = a + (b - a) * i / n; return v3(C.x + r * sin(w), C.y + r * cos(w), C.z); });
const escada = (u: number, L: readonly number[], w = .05) => { const n = L.length, i = Math.floor(u * n), f = u * n - i; return L[i] + (L[(i + 1) % n] - L[i]) * trecho(f, 1 - w * n, 1); };

/** As cristas se apertam no vidro porque andam mais devagar. */
const devagar: Lugar = v => {
  chao(v, Y - .3, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), y = -1.3, X = 5.9, F = 8.1, n = 1.5, c = .55, L = .42; v.malha(new THREE.BoxGeometry(F - X, 1.7, 1.5), { cor: '#8ad0ff', opaco: .16, denso: true, contorno: 1.2, borda: '#ffffff', lustro: 1.8, relevo: 0 }, { em: [(X + F) / 2, y, 0], ordem: 12 }); const N = 16, M = v.muitas(new THREE.BoxGeometry(.035, 1.25, 1.05), { cor: LUZ_A, luz: 1, opaco: .55, denso: true, contorno: .5, borda: '#ffffff', relevo: 0 }, N, () => {}, { ordem: 9 }), q = new THREE.Object3D(), T = [placar(v, ['300 mil km/s'], .26, '#ffffff', 7), placar(v, ['200 mil km/s'], .26, '#ffffff', 7)]; v.ponto('a', () => v3(4.75, y + .75, 0)); v.ponto('v', () => v3(7.2, y + .85, 0));
  return t => { po(t); const s = (t * c) % L; for (let i = 0; i < N; i++) { const d = 3.75 + i * L + s, x = d < X ? d : X + (d - X) / n; q.position.set(x, y, 0); q.scale.setScalar(x > F - .05 ? .001 : min(1, max(.001, (d - 3.75) * 4))); q.updateMatrix(); M.setMatrixAt(i, q.matrix); } M.instanceMatrix.needsUpdate = true; T[0](0, v3(4.75, y - 1.1, .2)); T[1](0, v3(7.0, y - 1.1, .2)); };
};
/** Entrou na água, chegou mais perto da normal. */
const snell: Lugar = v => {
  chao(v, Y - .3, '#2a4a5a', '#142430'); const po = poeira(v, 110, '#d8f0ff', .018), A = tanque(v, 3.7, 1.75, 1.3, [5.8, Y - .2, 0], .8), P = v3(5.8, A.topo, 0), R = 1.75, B = raios(v, LUZ_A, 4, .024), N = tracos(v), a1 = raios(v, LUZ_B, 16, .012), a2 = raios(v, LUZ_C, 16, .012), S = tracos(v, LUZ_A, 60, .009), g1 = [0, 30, 60], g2 = [0, 22, 41], T1 = placar(v, g1.map(x => x + '°'), .26, LUZ_B, 3), T2 = placar(v, g2.map(x => x + '°'), .26, LUZ_C, 3); let a = 1; v.ponto('i', () => v3(P.x - 1.5 * sin(a), P.y + 1.5 * cos(a), 0)); v.ponto('n', () => v3(P.x, P.y + 1.4, 0)); v.ponto('r', () => { const b = asin(sin(a) / 1.33); return v3(P.x + 1.0 * sin(b), P.y - 1.0 * cos(b), 0); });
  return t => { po(t); const g = escada(fase(t, 12, .85), [0, 30, 60]); a = g * G; const b = asin(sin(a) / 1.33), l = (A.topo - Y + .1) / cos(b); B([[v3(P.x - R * sin(a), P.y + R * cos(a), 0), P, v3(P.x + l * sin(b), P.y - l * cos(b), 0)]]); N([[v3(P.x, P.y + 1.4, 0), v3(P.x, Y - .1, 0)]]); S(a > .05 ? [[P, v3(P.x + 1.3 * sin(a), P.y - 1.3 * cos(a), 0)]] : []); a1([a > .05 ? arco(P, .6, 0, -a) : []]); a2([a > .05 ? arco(P, .6, PI, PI - b) : []]); const k = g < 15 ? 0 : g < 45 ? 1 : 2; T1(k, v3(P.x - .9 * sin(max(.32, a / 2)), P.y + .9 * cos(a / 2), .05)); T2(k, v3(P.x + .92 * sin(max(.3, b / 2)), P.y - .92 * cos(b / 2), .05)); };
};
/** A garça vê o peixe mais alto do que ele está. */
const peixe: Lugar = v => {
  chao(v, Y - .55, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), A = tanque(v, 3.3, 1.85, 1.7, [6.65, Y - .45, 0], .86, '#4aa8c8'), top = A.topo; v.malha(new THREE.BoxGeometry(1.35, top - Y + .55, 1.7), { cor: '#7a6a4a', mancha: '#4e5a34', manchas: .8, relevo: .3, grao: 3, contorno: .3 }, { em: [4.3, (top + Y - .55) / 2, 0] }); const g = v.grupoVazio({ em: [4.35, 0, .1], gira: [0, 0, 0] }); encosta(criatura(v, 'garca', 1.9, { pai: g }, { contorno: .5 }), top); const cx = new THREE.Box3().setFromObject(g), E = v3(cx.max.x - .28, cx.max.y - .14, .1), D = top - Y + .1, F = v3(7.1, top - D * .8, .1), x = (() => { let a = E.x, b = F.x; for (let i = 0; i < 50; i++) { const m = (a + b) / 2, s1 = (m - E.x) / Math.hypot(m - E.x, E.y - top), s2 = (F.x - m) / Math.hypot(F.x - m, top - F.y); if (s1 < 1.33 * s2) a = m; else b = m; } return (a + b) / 2; })(), S = v3(x, top, .1), I = v3(F.x, top - (F.x - x) * (E.y - top) / (x - E.x), .1), R = raios(v, LUZ_A, 4, .02), T = tracos(v), N = tracos(v, LUZ_B, 40, .009), p1 = v.grupoVazio(), p2 = v.grupoVazio(); criatura(v, 'carpa', .95, { pai: p1, gira: [0, .25, 0] }, { luz: .2, contorno: .5 }); criatura(v, 'carpa', .95, { pai: p2, gira: [0, .25, 0] }, { luz: .4, opaco: .38, denso: true, contorno: 1, borda: '#ffffff' }); v.ponto('p', () => F.clone().add(v3(.2, -.55, 0))); v.ponto('v', () => I.clone().add(v3(.15, .18, 0))); v.ponto('g', () => v3(E.x - .25, E.y + .1, .1));
  return t => { po(t); const b = .025 * sin(t * 1.6); p1.position.set(F.x, F.y + b, F.z); p2.position.set(I.x, I.y + b, I.z); R([[F, S, E]], min(1, fase(t, 7, .8) * 1.6)); T([[S, I]]); N([[v3(S.x, top + .7, .1), v3(S.x, top - .7, .1)]]); };
};
/** De dentro da água para fora: passou do limite, nada sai. */
const total: Lugar = v => {
  chao(v, Y - .3, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), A = tanque(v, 4.1, 1.9, 1.3, [5.75, Y - .2, 0], .85, '#4a9ae0'), P = v3(5.75, A.topo, 0), R = 1.45, B = raios(v, LUZ_A, 6, .024), W = raios(v, LUZ_C, 3, .012), N = tracos(v), T = placar(v, ['30°: sai', '48,6°: raspa', '60°: volta toda'], .28, '#ffffff', 8), L = v.malha(new THREE.CylinderGeometry(.08, .08, .4, 28), { cor: '#38424f', contorno: .7, borda: '#cfe0f4', lustro: 1.3, relevo: 0 }); let a = 1; v.ponto('l', () => v3(P.x - (R - .1) * sin(a), P.y - (R - .1) * cos(a), 0)); v.ponto('s', () => v3(P.x + .1, P.y, 0)); v.ponto('r', () => v3(P.x + 1.05 * sin(a), P.y - 1.05 * cos(a), 0));
  return t => { po(t); const g = escada(fase(t, 13, .85), [30, 48.6, 60]); a = g * G; const e = v3(P.x - R * sin(a), P.y - R * cos(a), 0), s = 1.33 * sin(a), f = v3(P.x + R * sin(a), e.y, 0); L.position.copy(e); L.rotation.z = -a; const tot = s > 1.001, b = asin(min(1, s)); B(tot ? [[e, P, f]] : [[e, P, v3(P.x + 1.7 * sin(b), P.y + 1.7 * cos(b) + .012, 0)]]); W(tot ? [] : [[P, f]]); N([[v3(P.x, P.y + 1.1, 0), v3(P.x, Y, 0)]]); T(g < 40 ? 0 : g < 54 ? 1 : 2, v3(P.x, Y - .2, .95)); };
};
/** A luz fica presa no fio de vidro e faz a curva com ele. */
const fibra: Lugar = v => {
  chao(v, Y - .4, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), K = new THREE.CatmullRomCurve3([v3(3.75, -2.1, 0), v3(4.7, -2.1, 0), v3(5.5, -1.6, 0), v3(5.75, -.75, 0), v3(6.4, -.25, 0), v3(7.1, -.75, 0), v3(7.35, -1.7, 0), v3(8.2, -2.1, 0)], false, 'centripetal'), r = .2, tubo = (R: number, cor: string, op: number, ordem: number) => v.malha(new THREE.TubeGeometry(K, 220, R, 36), { cor, opaco: op, denso: true, contorno: 1.2, borda: '#ffffff', lustro: 1.8, relevo: 0 }, { ordem }); tubo(r, '#a8dcff', .16, 12); tubo(r * 1.35, '#ff9ad0', .07, 13); const n = 26, Z = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, p = K.getPointAt(u), d = K.getTangentAt(u), s = i === 0 ? 0 : i % 2 ? 1 : -1; return p.add(v3(-d.y, d.x, 0).multiplyScalar(s * r * .93)); }), B = raios(v, LUZ_A, 30, .016), pulso = v.muitas(bola(.07, 18), { cor: '#ffffff', luz: 1.7, contorno: .4, relevo: 0 }, 3, () => {}, { ordem: 11 }), q = new THREE.Object3D(); B([Z], 1, .5); v.ponto('n', () => K.getPointAt(.52).add(v3(0, r, 0))); v.ponto('c', () => K.getPointAt(.2).add(v3(0, r * 1.3, 0))); v.ponto('f', () => K.getPointAt(.9).add(v3(0, r, 0)));
  return t => { po(t); for (let i = 0; i < 3; i++) { const u = ((t * .16 + i / 3) % 1) * n, k = Math.floor(u); q.position.copy(Z[k]).lerp(Z[min(n, k + 1)], u - k); q.updateMatrix(); pulso.setMatrixAt(i, q.matrix); } pulso.instanceMatrix.needsUpdate = true; };
};
/** O violeta freia mais, então dobra mais. */
const prisma: Lugar = v => {
  chao(v, Y - .4, '#24243a', '#161626'); const po = poeira(v, 110, '#ffffff', .016), C = v3(5.5, -1.35, 0), l = 1.9, h = l * Math.sqrt(3) / 2, A = v3(C.x, C.y + h * .62, 0), Bq = v3(C.x - l / 2, C.y - h * .38, 0), D = v3(C.x + l / 2, C.y - h * .38, 0), g = new THREE.Shape([[Bq.x, Bq.y], [D.x, D.y], [A.x, A.y]].map(([x, y]) => new THREE.Vector2(x, y))); v.malha(new THREE.ExtrudeGeometry(g, { depth: 1.1, bevelEnabled: false }).translate(0, 0, -.55), { cor: '#dff0ff', opaco: .16, denso: true, contorno: 1.4, borda: '#ffffff', lustro: 2, relevo: 0 }, { ordem: 12 }); const nE = v3(-cos(30 * G), sin(30 * G), 0), nS = v3(cos(30 * G), sin(30 * G), 0), P = Bq.clone().lerp(A, .5), d0 = v3(cos(18 * G), sin(18 * G), 0), COR = ['#ff3a2a', '#ff9a2a', '#ffee3a', '#4aff6a', '#3aa8ff', '#a05aff'], W = raios(v, '#ffffff', 2, .03), R = COR.map(c => raios(v, c, 3, .02)); const cam = COR.map((_, i) => { const n = 1.42 + i * .035, a = desvia(d0, nE, 1 / n)!, s = A.clone().sub(P).dot(nS) / a.dot(nS), Q = P.clone().addScaledVector(a, s), b = desvia(a, nS.clone().negate(), n) ?? a; return [P, Q, Q.clone().addScaledVector(b, 2.0)]; }), v0 = P.clone().addScaledVector(d0, -1.7); v.ponto('b', () => P.clone().addScaledVector(d0, -1.1)); v.ponto('v', () => cam[0][2].clone().lerp(cam[0][1], .25)); v.ponto('x', () => cam[5][2].clone().lerp(cam[5][1], .3).add(v3(0, -.85, 0)));
  return t => { po(t); const k = min(1, fase(t, 7, .85) * 1.7); W([[v0, P]], min(1, k * 2)); R.forEach((r, i) => r([cam[i]], max(0, k * 2 - 1))); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const refracao: Mergulho = {
  id: 'summary-fisica-refracao-fundamentos-leis-e-aplicacoes', materia: 'fisica', orgaos: ['garca', 'carpa'], nome: 'A luz que freia',
  atos: [
    { trilho: 'A freada', quando: 'Ao entrar no vidro', onde: 'De frente', titulo: ['Mais devagar.', 'E mais apertada.'], tom: 'ceu', lugar: devagar, dura: 8,
      texto: 'Refratar é mudar de velocidade ao mudar de meio. No ar, a luz anda quase a 300 mil km/s; no vidro comum, a 200 mil. A razão é o índice de refração: n = c/v = 1,5. As cristas chegam no mesmo ritmo, mas andam menos entre uma e outra: a frequência não muda, o comprimento de onda encolhe.',
      gancho: 'E se ela entrar torta?', planos: plano, retrato: .5,
      rotulos: [{ t: 'No ar', em: 'a', d: 4, nota: 'n quase igual a 1. É a maior velocidade possível.' }, { t: 'No vidro', em: 'v', d: 4, nota: 'De frente ela freia, mas não muda de direção.' }] },
    { trilho: 'O desvio', quando: 'Ao inclinar o raio', onde: 'Do ar para a água', titulo: ['Quem freia', 'chega para perto da normal.'], tom: 'noite', lugar: snell, dura: 12,
      texto: 'O lado do feixe que entra primeiro freia primeiro, e o feixe gira. A lei de Snell mede isso: n₁·sen θ₁ = n₂·sen θ₂. Com 60° no ar e n = 1,33 na água, sen θ₂ = 0,866/1,33 = 0,65, e o raio segue a 41°. Para um meio mais lento, ele se aproxima da normal. Para um mais rápido, se afasta.',
      gancho: 'O que isso faz com o que você vê?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Incidente', em: 'i', d: 4, nota: 'O ângulo é com a normal, não com a superfície.' }, { t: 'Normal', em: 'n', d: 4, nota: 'Quem entra por ela segue reto, sem desvio nenhum.' }, { t: 'Refratado', em: 'r', d: 4, nota: 'O tracejado mostra por onde ele iria se não freasse.' }],
      previsao: { pergunta: 'Para pegar um peixe com a lança, mire…', opcoes: ['onde ele aparece', 'abaixo de onde ele aparece'], certa: 1, porque: 'A imagem fica mais rasa que o peixe de verdade.' } },
    { trilho: 'O peixe', quando: 'Na hora do bote', onde: 'Na beira do lago', titulo: ['Ele está', 'mais fundo.'], tom: 'campo', lugar: peixe, dura: 8,
      texto: 'A luz sai do peixe e, ao passar para o ar, se afasta da normal. O olho da garça não sabe disso: prolonga o raio em linha reta e vê o peixe mais acima. Olhando de cima, a profundidade aparente é a real dividida por 1,33: um lago de 2 m parece ter 1,5 m. A garça aprende a corrigir a mira.',
      gancho: 'E se a luz não conseguir sair?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Garça', em: 'g', d: 4, nota: 'O raio chega ao olho dela vindo de mais acima.' }, { t: 'Onde parece', em: 'v', d: 4, nota: 'Imagem virtual: nenhum raio passa por aqui.' }, { t: 'Onde está', em: 'p', d: 4, nota: 'Mais fundo, e um pouco mais perto do que parece.' }] },
    { trilho: 'O limite', quando: 'Ao inclinar demais', onde: 'De dentro da água', titulo: ['Passou de 48,6°,', 'virou espelho.'], tom: 'aurora', lugar: total, dura: 13,
      texto: 'Da água para o ar, o raio se afasta da normal. Aumente o ângulo e ele deita, até sair raspando: é o ângulo limite, sen L = 1/1,33, ou 48,6°. Além dele, Snell pediria um seno maior que 1. Não existe. A luz volta inteira para a água. Só acontece do meio mais lento para o mais rápido.',
      gancho: 'Dá para prender a luz assim?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Laser', em: 'l', d: 4, nota: 'Está dentro da água: o meio de índice maior.' }, { t: 'Superfície', em: 's', d: 4, nota: 'Acima do limite, reflete melhor que qualquer espelho.' }, { t: 'Refletido', em: 'r', d: 4, nota: 'Antes do limite, só uma parte pequena volta.' }] },
    { trilho: 'A fibra', quando: 'A cada batida', onde: 'Num fio de vidro', titulo: ['Presa no vidro.', 'Até o outro lado.'], tom: 'tarde', lugar: fibra, dura: 8,
      texto: 'A fibra óptica tem um núcleo de vidro com índice maior e uma casca com índice menor. A luz entra pela ponta e bate na parede sempre acima do ângulo limite: reflexão total, milhares de vezes por metro, sem perder quase nada. Leva a internet pelo fundo do mar. E deixa ver o estômago na endoscopia.',
      gancho: 'E a luz branca, dobra por igual?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Casca', em: 'c', d: 4, nota: 'Índice menor que o do núcleo: sem ela a luz vazaria.' }, { t: 'Núcleo', em: 'n', d: 4, nota: 'Mais fino que um fio de cabelo em muitas fibras.' }, { t: 'Reflexão total', em: 'f', d: 4, nota: 'Uma curva fechada demais deixa parte da luz escapar.' }],
      previsao: { pergunta: 'No prisma, a cor que mais desvia é…', opcoes: ['a violeta', 'a vermelha'], certa: 0, porque: 'O índice do vidro é maior para o violeta: ele freia mais.' } },
    { trilho: 'O prisma', quando: 'Nas duas faces', onde: 'Com luz branca', titulo: ['O branco', 'era uma mistura.'], tom: 'noite', lugar: prisma, dura: 7,
      texto: 'O vidro freia cada cor de um jeito. O violeta freia mais e dobra mais; o vermelho, menos. O prisma dobra a luz duas vezes para o mesmo lado, e as cores se abrem. No arco-íris, a gota de chuva faz o mesmo: refrata na entrada, reflete no fundo e refrata na saída. Newton mostrou que a cor já estava na luz.',
      gancho: '', planos: mesa(8, 10), retrato: .5,
      rotulos: [{ t: 'Luz branca', em: 'b', d: 4, nota: 'Todas as cores juntas, com a mesma direção.' }, { t: 'Vermelho', em: 'v', d: 4, nota: 'Índice menor no vidro: é o que menos desvia.' }, { t: 'Violeta', em: 'x', d: 4, nota: 'Índice maior: anda mais devagar e dobra mais.' }] },
  ],
  fecho: 'Refratar é mudar de velocidade. Snell dá o desvio, e, do meio lento para o rápido, além do limite, a luz não sai.',
};
