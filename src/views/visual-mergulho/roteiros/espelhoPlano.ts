import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { castical, LUZ_A, LUZ_B, LUZ_C, olhar, raios, tracos } from '../pecasOtica';

const { PI, sin, cos } = Math, Y = -2.6, G = PI / 180;
const PRATA = { cor: '#5f86aa', contorno: .5, borda: '#e8f4ff', lustro: 2.4, luz: .03, relevo: 0 } as const, VIDRO = { ...PRATA, opaco: .32, denso: false, lado: THREE.DoubleSide } as const;
const arco = (C: THREE.Vector3, r: number, a: number, b: number, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const w = a + (b - a) * i / n; return v3(C.x + r * sin(w), C.y + r * cos(w), C.z); });
const escada = (u: number, L: readonly number[], w = .06) => { const n = L.length, i = Math.floor(u * n), f = u * n - i; return L[i] + (L[(i + 1) % n] - L[i]) * trecho(f, 1 - w * n, 1); };

/** O ângulo se mede com a normal, e o que entra é igual ao que sai. */
const lei: Lugar = v => {
  chao(v, Y - .35, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), P = v3(5.8, -2.15, 0), R = 2.15; v.malha(new THREE.BoxGeometry(4, .06, 1.5), PRATA, { em: [P.x, P.y - .035, 0] }); v.malha(new THREE.BoxGeometry(4.1, .1, 1.6), { cor: '#4a5668', contorno: .4, relevo: 0 }, { em: [P.x, P.y - .115, 0] }); const A = raios(v, LUZ_A, 3, .024), N = tracos(v), a1 = raios(v, LUZ_B, 16, .012), a2 = raios(v, LUZ_C, 16, .012), T = ['30°', '45°', '60°'], ti = placar(v, T, .26, LUZ_B, 3), tr = placar(v, T, .26, LUZ_C, 3), L = v.grupoVazio(); v.malha(new THREE.CylinderGeometry(.09, .09, .5, 30), { cor: '#38424f', contorno: .6, borda: '#cfe0f4', lustro: 1.3, relevo: 0 }, { pai: L }); let q = 45 * G; v.ponto('i', () => v3(P.x - R * .72 * sin(q), P.y + R * .72 * cos(q), 0)); v.ponto('n', () => v3(P.x, P.y + 1.95, 0)); v.ponto('r', () => v3(P.x + R * .72 * sin(q), P.y + R * .72 * cos(q), 0));
  return t => { po(t); const g = escada(fase(t, 12, .5), [30, 45, 60, 45]); q = g * G; const e = v3(P.x - R * sin(q), P.y + R * cos(q), 0); L.position.copy(e); L.rotation.z = q; A([[e, P, v3(P.x + R * sin(q), e.y, 0)]]); N([[P, v3(P.x, P.y + 1.95, 0)]]); a1([arco(P, .62, 0, -q)]); a2([arco(P, .62, 0, q)]); const k = g < 37 ? 0 : g < 53 ? 1 : 2, w = q / 2; ti(k, v3(P.x - .92 * sin(w), P.y + .92 * cos(w), .05)); tr(k, v3(P.x + .92 * sin(w), P.y + .92 * cos(w), .05)); };
};
/** Mesma lei em cada ponto. No papel, cada ponto tem a sua normal. */
const difusa: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), y = -2.35, f = (x: number) => .055 * sin(x * 13) + .04 * sin(x * 29 + 1) + .02 * sin(x * 51), d = (x: number) => .055 * 13 * cos(x * 13) + .04 * 29 * cos(x * 29 + 1) * .5; v.malha(new THREE.BoxGeometry(1.75, .08, 1.4), PRATA, { em: [4.7, y - .04, 0] }); const g = new THREE.BoxGeometry(1.75, .2, 1.4, 160, 1, 1), p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, .1 + f(p.getX(i))); g.computeVertexNormals(); v.malha(g, { cor: '#f0e8d8', contorno: .3, relevo: .06, grao: 5, lustro: .05 }, { em: [6.95, y - .1, 0] }); const A = raios(v, LUZ_A, 14, .015), B = raios(v, LUZ_B, 14, .015), D = v3(.55, -1, 0).normalize(); v.ponto('e', () => v3(4.7, y + 1.7, 0)); v.ponto('d', () => v3(6.95, y + 1.55, 0));
  return t => { po(t); const k = Math.min(1, fase(t, 7, .75) * 1.7), L = (X: number, on: number) => Array.from({ length: 6 }, (_, i) => { const x = -.62 + i * .25, q = v3(X + x, y + on * f(x), 0), m = v3(-on * d(x), 1, 0).normalize(), r = D.clone().sub(m.clone().multiplyScalar(2 * D.dot(m))); if (r.y < .12) { r.y = .12; r.normalize(); } return [q.clone().addScaledVector(D, -1.75), q, q.clone().addScaledVector(r, 1.75)]; }); const a = L(4.7, 0), b = L(6.95, 1); A([...a.map(l => [l[0], l[1], l[2]])], k); B([...b.map(l => [l[0], l[1], l[2]])], k); };
};
/** A imagem fica atrás do vidro, à mesma distância, e nenhum raio passa por ela. */
const atras: Lugar = v => {
  chao(v, Y - .05, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), M = 6.15, h = 1.15; v.malha(new THREE.BoxGeometry(.05, 2.2, 1.7), VIDRO, { em: [M, Y + 1.1, 0], ordem: 6 }); const O = castical(v), I = castical(v, true), E = v3(3.95, -.45, .55); olhar(v, [E.x, E.y, E.z], .75, .95); const A = raios(v, LUZ_A, 3), B = raios(v, LUZ_B, 3), T = tracos(v), c = tracos(v, '#ffffff', 60, .008), K = [placar(v, ['d'], .28, '#ffffff', 2), placar(v, ['d'], .28, '#ffffff', 2)]; let d = 1.2; v.ponto('o', () => v3(M - d, Y + h, 0)); v.ponto('i', () => v3(M + d, Y + h, 0)); v.ponto('e', () => v3(M, Y + 2.2, 0));
  return t => { po(t); const u = fase(t, 9, .2); d = 1.2 + .5 * (trecho(u, .4, .55) - trecho(u, .88, 1)); O.position.set(M - d, Y, 0); O.scale.setScalar(h); I.position.set(M + d, Y, 0); I.scale.setScalar(h); const q = (y: number) => { const i = v3(M + d, y, 0), s = (M - E.x) / (i.x - E.x); return { p: E.clone().lerp(i, s), i }; }, a = q(Y + h), b = q(Y + .12); A([[v3(M - d, a.i.y, 0), a.p, E]]); B([[v3(M - d, b.i.y, 0), b.p, E]]); T([[a.p, a.i], [b.p, b.i]]); c([[v3(M - d, Y + .03, .75), v3(M, Y + .03, .75)], [v3(M, Y + .03, .75), v3(M + d, Y + .03, .75)]]); K[0](0, v3(M - d / 2, Y + .05, 1.0)); K[1](0, v3(M + d / 2, Y + .05, 1.0)); };
};
/** Do pé ao olho e do topo ao olho: o espelho só precisa cobrir metade. */
const metade: Lugar = v => {
  chao(v, Y - .05, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), M = 6.1, H = 2.3, e = H * .9, P = v.grupoVazio(), Q = v.grupoVazio(), a = criatura(v, 'astronauta', H * 1.3, { pai: P, gira: [0, PI / 2, 0] }, { contorno: .4 }), b = criatura(v, 'astronauta', H * 1.3, { pai: Q, gira: [0, -PI / 2, 0] }, { contorno: 1, borda: '#ffffff', opaco: .4, denso: true, luz: .2 }); [a, b].forEach(g => { const c = new THREE.Box3().setFromObject(g), k = H / (c.max.y - c.min.y); g.scale.multiplyScalar(k); encosta(g, Y); }); const y0 = Y + e / 2, y1 = Y + (e + H) / 2; v.malha(new THREE.BoxGeometry(.06, y1 - y0, 1.3), VIDRO, { em: [M, (y0 + y1) / 2, 0], ordem: 7 }); v.malha(new THREE.BoxGeometry(.05, 2.9, 1.9), { cor: '#c8b89a', opaco: .16, contorno: .5, relevo: 0 }, { em: [M + .06, Y + 1.45, 0], ordem: 5 }); const A = raios(v, LUZ_A, 3), B = raios(v, LUZ_B, 3); let d = 1.2; v.ponto('t', () => v3(M, y1, 0)); v.ponto('p', () => v3(M, y0 - .4, .2)); v.ponto('o', () => v3(M - d, Y + H, 0));
  return t => { po(t); const u = fase(t, 9, .2); d = 1.2 + .6 * (trecho(u, .4, .55) - trecho(u, .88, 1)); P.position.x = M - d; Q.position.x = M + d; const o = v3(M - d + .22, Y + e, 0); A([[v3(M - d, Y + H, 0), v3(M, y1, 0), o]]); B([[v3(M - d + .12, Y + .02, 0), v3(M, y0, 0), o]]); };
};
/** Vira o espelho um tanto, e o raio vira o dobro. */
const giro: Lugar = v => {
  chao(v, Y - .4, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), P = v3(5.75, -2.05, 0), R = 2.0, M = v.grupoVazio({ em: [P.x, P.y, 0] }); v.malha(new THREE.BoxGeometry(2.6, .06, 1.2), PRATA, { pai: M, em: [0, -.035, 0] }); v.malha(new THREE.CylinderGeometry(.07, .07, 1.4, 24).rotateX(PI / 2), { cor: '#8a94a4', contorno: .5, lustro: 1.4, relevo: 0 }, { pai: M, em: [0, -.1, 0] }); const A = raios(v, LUZ_A, 3, .024), F = tracos(v, LUZ_A), N = tracos(v), a = raios(v, LUZ_C, 20, .012), T = placar(v, ['espelho 0°', 'espelho 15°'], .26, '#ffffff', 8), U = placar(v, ['raio 0°', 'raio 30°'], .26, LUZ_C, 6), i0 = 20 * G; let r = i0; v.ponto('e', () => v3(P.x - 1.6 * sin(i0), P.y + 1.6 * cos(i0), 0)); v.ponto('n', () => v3(P.x + 1.35 * sin(-M.rotation.z), P.y + 1.35 * cos(M.rotation.z), 0)); v.ponto('s', () => v3(P.x + 1.75 * sin(r), P.y + 1.75 * cos(r), 0));
  return t => { po(t); const u = fase(t, 9, .3), k = trecho(u, .15, .4) - trecho(u, .85, 1), w = 15 * G * k; M.rotation.z = -w; r = i0 + 2 * w; const s = v3(P.x + R * sin(r), P.y + R * cos(r), 0); A([[v3(P.x - R * sin(i0), P.y + R * cos(i0), 0), P, s]]); F([[P, v3(P.x + R * sin(i0), P.y + R * cos(i0), 0)]]); N([[P, v3(P.x + 1.35 * sin(w), P.y + 1.35 * cos(w), 0)]]); a([k > .04 ? arco(P, 1.5, i0, r) : []]); T(k > .5 ? 1 : 0, v3(5.0, Y + .02, .8)); U(k > .5 ? 1 : 0, v3(7.4, -1.2, .1)); };
};
/** Dois espelhos em ângulo: as imagens se espelham umas às outras. */
const dois: Lugar = v => {
  chao(v, Y - .04, '#2a4a5a', '#142430'); const po = poeira(v, 90, '#d8f0ff', .016), C = v3(5.75, Y, .1), h = .85, r = .95, E = [0, 1].map(() => { const g = v.grupoVazio({ em: [C.x, C.y, C.z] }); v.malha(new THREE.BoxGeometry(1.75, 1.05, .04).translate(.875, .525, 0), { ...VIDRO, opaco: .3 }, { pai: g, ordem: 6 }); return g; }), O = castical(v), I = Array.from({ length: 5 }, () => castical(v, true)), T = placar(v, ['90°: 3 imagens', '60°: 5 imagens'], .3, '#ffffff', 9), lugar = (a: number) => v3(C.x + r * sin(a), C.y, C.z + r * cos(a)); O.scale.setScalar(h); v.ponto('o', () => lugar(0).add(v3(0, h, 0))); v.ponto('i', () => lugar(PI).add(v3(0, h, 0))); v.ponto('v', () => v3(C.x + .02, C.y + .62, C.z));
  return t => { po(t); const u = fase(t, 10, .75), k = trecho(u, .42, .52) - trecho(u, .92, 1), a = (90 - 30 * k) * G, parado = k < .02 || k > .98, n = k > .5 ? 5 : 3; O.position.copy(lugar(0)); E[0].rotation.y = -PI / 2 + a / 2; E[1].rotation.y = -PI / 2 - a / 2; I.forEach((g, i) => { g.visible = parado && i < n; g.position.copy(lugar((i + 1) * a)); g.scale.setScalar(h); }); T(k > .5 ? 1 : 0, v3(C.x, C.y + .28, C.z + 1.75)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const espelhoPlano: Mergulho = {
  id: 'summary-fisica-reflexao-em-superficies-planas', materia: 'fisica', orgaos: ['vela', 'olho', 'astronauta'], nome: 'Do outro lado do vidro',
  atos: [
    { trilho: 'A lei', quando: 'Ao girar o laser', onde: 'Num espelho deitado', titulo: ['O que entra', 'é igual ao que sai.'], tom: 'ceu', lugar: lei, dura: 12,
      texto: 'Trace a normal: a reta a 90° do espelho, no ponto onde a luz bate. O ângulo entre o raio que chega e a normal é igual ao ângulo entre a normal e o raio que sai. Os três ficam no mesmo plano. Se o enunciado dá 30° com a superfície, o ângulo de incidência é 60°. É o deslize mais comum.',
      gancho: 'E por que o papel não reflete assim?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Incidente', em: 'i', d: 4, nota: 'O ângulo se conta da normal até ele, nunca do espelho.' }, { t: 'Normal', em: 'n', d: 4, nota: 'Perpendicular à superfície no ponto em que a luz bate.' }, { t: 'Refletido', em: 'r', d: 4, nota: 'O mesmo ângulo, só que do outro lado da normal.' }] },
    { trilho: 'O papel', quando: 'Na mesma luz', onde: 'No espelho e na folha', titulo: ['A lei vale nos dois.', 'A forma muda.'], tom: 'bancada', lugar: difusa, dura: 7,
      texto: 'Visto bem de perto, o papel é cheio de morros. Em cada ponto a normal aponta para um lado, e a luz obedece à mesma lei: ângulo igual. Só que o feixe sai espalhado. É a reflexão difusa, e é ela que deixa você ver a página de qualquer lugar. No espelho liso, o feixe sai inteiro e leva uma imagem.',
      gancho: 'Onde fica essa imagem?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Espelho', em: 'e', d: 4, nota: 'Raios que chegam paralelos saem todos paralelos.' }, { t: 'Papel', em: 'd', d: 4, nota: 'Cada raio vai para um lado: nenhuma imagem se forma.' }],
      previsao: { pergunta: 'Você anda 1 m em direção ao espelho. A sua imagem se aproxima de você…', opcoes: ['1 m', '2 m'], certa: 1, porque: 'Você avança 1 m e ela também avança 1 m para a superfície.' } },
    { trilho: 'A imagem', quando: 'Olhando para o vidro', onde: 'Atrás do espelho', titulo: ['À mesma distância,', 'do lado de lá.'], tom: 'noite', lugar: atras, dura: 9,
      texto: 'A luz sai da vela, bate no vidro e chega ao olho. O cérebro só sabe pensar em linha reta: prolonga os raios para trás e vê a vela ali. A imagem é virtual, direita, do mesmo tamanho, à mesma distância. O espelho não troca esquerda por direita. Ele troca frente por fundo.',
      gancho: 'De que tamanho ele precisa ser?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objeto', em: 'o', d: 4, nota: 'Afaste a vela do vidro e a imagem se afasta junto.' }, { t: 'Imagem virtual', em: 'i', d: 4, nota: 'Só o tracejado passa por aqui. Uma tela não a mostraria.' }, { t: 'Espelho', em: 'e', d: 4, nota: 'É o plano bem no meio entre o objeto e a imagem.' }] },
    { trilho: 'Meio corpo', quando: 'Perto ou longe', onde: 'Diante da parede', titulo: ['Metade da altura', 'mostra tudo.'], tom: 'campo', lugar: metade, dura: 9,
      texto: 'Para se ver inteiro, basta um espelho com metade da sua altura. O raio que sai do pé bate no meio do caminho até o olho; o que sai do topo, também. Quem tem 1,80 m precisa de 90 cm, com a base na metade da altura dos olhos. Chegar para trás não ajuda: os dois pontos ficam no mesmo lugar.',
      gancho: 'E se eu girar o espelho?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Borda de cima', em: 't', d: 4, nota: 'No meio entre a altura dos olhos e a do topo.' }, { t: 'Borda de baixo', em: 'p', d: 4, nota: 'Na metade da altura dos olhos. Abaixo disso, sobra parede.' }, { t: 'Observador', em: 'o', d: 4, nota: 'Anda para lá e para cá, e o espelho serve igual.' }] },
    { trilho: 'O giro', quando: 'Ao inclinar 15 graus', onde: 'Com o laser parado', titulo: ['Vire um tanto.', 'O raio vira o dobro.'], tom: 'aurora', lugar: giro, dura: 9,
      texto: 'O laser não se mexe. Incline o espelho em 15° e a normal gira 15°. A incidência cresce 15° e a reflexão também: o raio que sai desvia 30°. É o dobro, sempre. Aparelhos sensíveis usam isso: um espelhinho colado num fio transforma uma torção minúscula num ponto de luz que anda na parede.',
      gancho: 'E com dois espelhos?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Laser fixo', em: 'e', d: 4, nota: 'O raio que chega é o mesmo antes e depois do giro.' }, { t: 'Normal', em: 'n', d: 4, nota: 'Acompanha o espelho: girou 15°, ela também.' }, { t: 'Raio refletido', em: 's', d: 4, nota: '15° da normal mais 15° do novo ângulo: 30°.' }],
      previsao: { pergunta: 'Dois espelhos a 60° com um objeto no meio formam…', opcoes: ['5 imagens', '6 imagens'], certa: 0, porque: '360/60 = 6, menos 1, que é o próprio objeto.' } },
    { trilho: 'A roda', quando: 'Ao fechar o ângulo', onde: 'Entre dois espelhos', titulo: ['Uma vela.', 'Uma roda de velas.'], tom: 'tarde', lugar: dois, dura: 10,
      texto: 'Com dois espelhos em ângulo, a imagem de um serve de objeto para o outro. As cópias se arrumam num círculo em volta do canto. A conta é N = 360°/α − 1. Com 90°, três imagens; com 60°, cinco. Quanto mais fechado, mais imagens. Paralelos, seriam infinitas: é o corredor sem fim do elevador.',
      gancho: '', planos: mesa(33, 9.4), retrato: .5,
      rotulos: [{ t: 'Vela', em: 'o', d: 4, nota: 'Só esta existe. É ela o "menos 1" da fórmula.' }, { t: 'Imagem da imagem', em: 'i', d: 4, nota: 'A luz bateu nos dois espelhos antes de chegar a você.' }, { t: 'Canto', em: 'v', d: 4, nota: 'Todas as cópias ficam à mesma distância daqui.' }] },
  ],
  fecho: 'Ângulos iguais, medidos da normal. A imagem do espelho plano é virtual, do mesmo tamanho e à mesma distância, do lado de lá.',
};
