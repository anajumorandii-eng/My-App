import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { chao, poeira, vista } from '../pecasGenetica';
import { cota, placar, vetor } from '../pecasMecanica';
import { ACO, PESO, TRACAO } from '../pecasForca';
import { bola } from '../pecasCelula';
import { CINETICA, corrente } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { CAMPO, carga, fase, FORCA, linhas, NEG, placa, POS } from '../pecasCarga';

const { sin, cos, min, max, sqrt, tan, PI } = Math, Y = -2.7, C = v3(5.85, -1.3, 0);

/** Mesma força, massas muito diferentes. */
const razao: Lugar = v => {
  chao(v, Y - .5, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), y = [C.y + .55, C.y - .55], anda = linhas(v, [-1.1, 0, 1.1].map(h => [v3(3.75, C.y + h, -.3), v3(5.8, C.y + h, -.3), v3(8, C.y + h, -.3)]), CAMPO, .011, .93), e = carga(v, -1, .13), p = carga(v, 1, .3), F = [vetor(v, FORCA, .05), vetor(v, FORCA, .05)], n = 9, R = v.muitas(bola(.045, 16), { cor: NEG, luz: .7, opaco: .75, denso: true, contorno: 0, relevo: 0 }, n, () => {}), o = new THREE.Object3D(); v.ponto('e', () => e.position.clone().add(v3(0, .15, 0))); v.ponto('p', () => p.position.clone().add(v3(0, .3, 0))); v.ponto('c', () => v3(7.7, C.y + 1.1, -.3));
  return t => { po(t); anda(t); const s = fase(t, 5, .5), k = max(.01, min(1, s * 14, (1 - s) * 9)), D = 3.3, u = min(1, (s / .7) ** 2), X = 7.6; e.position.set(X - D * u, y[0], .2); e.scale.setScalar(k); p.position.set(4.25 + D * u / 1836, y[1], .2); F[0](e.position.clone().add(v3(-.14, 0, 0)), v3(-.6 * k, 0, 0)); F[1](p.position.clone().add(v3(.31, 0, 0)), v3(.6, 0, 0)); for (let i = 0; i < n; i++) { const w = (i / n) ** 2; o.position.set(X - D * w, y[0], .2); o.scale.setScalar(w < u ? k : .001); o.updateMatrix(); R.setMatrixAt(i, o.matrix); } R.instanceMatrix.needsUpdate = true; };
};
/** O ângulo do fio mede a carga. */
const pendulo: Lugar = v => {
  chao(v, Y - .5, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), d = 1.7, O = v3(C.x - .25, C.y + 1.35, 0), L = 1.75; placa(v, true, [.08, 2.1, 1.4], [C.x - d, C.y, 0]); placa(v, false, [.08, 2.1, 1.4], [C.x + d, C.y, 0]); v.malha(new THREE.BoxGeometry(2 * d + .5, .07, .12), ACO, { em: [C.x, O.y + .03, 0] }); const F = v.fibras(4, { cor: CAMPO, luz: .8, opaco: .8, denso: true, contorno: 0, relevo: 0 }, .011, 6), fio = v.fibras(2, { cor: '#f4ead8', luz: .25, contorno: .3, relevo: 0 }, .014, 6), b = carga(v, 1, .17), E = vetor(v, FORCA, .045), P = vetor(v, PESO, .045), T = vetor(v, TRACAO, .045), G = placar(v, ['0°', '15°', '30°', '45°'], .28, '#ffffff', 4), Q = placar(v, ['qE = 0', 'qE = 0,27 mg', 'qE = 0,58 mg', 'qE = mg'], .26, CAMPO, 9); v.ponto('e', () => b.position.clone().add(v3(.42, .06, .1))); v.ponto('p', () => b.position.clone().add(v3(-.05, -.62, .1))); v.ponto('t', () => b.position.clone().lerp(O, .42));
  return t => { po(t); const s = fase(t, 14, .86), n = (trecho(s, .1, .2) + trecho(s, .36, .46) + trecho(s, .62, .72)) * (1 - trecho(s, .94, 1)), a = n * PI / 12, m = .45; b.position.set(O.x + L * sin(a), O.y - L * cos(a), 0); for (let i = 0; i < 4; i++) { const y = C.y - .85 + i * .5; F.por(i, v3(C.x - d + .05, y, -.3), v3(C.x + d - .05, y, -.3), 0, max(.001, tan(a) * 1.4)); } F.pronto(); fio.por(0, O, b.position, 0); fio.por(1, O, v3(O.x, O.y - L, 0), 0, .5); fio.pronto(); E(b.position.clone().add(v3(.17, 0, .05)), v3(max(.001, m * tan(a)), 0, 0)); P(b.position.clone().add(v3(0, -.17, .05)), v3(0, -m, 0)); T(b.position.clone().add(v3(-sin(a) * .17, cos(a) * .17, .05)), v3(-sin(a), cos(a), 0).multiplyScalar(m / cos(a))); const i = Math.round(n); G(i, v3(O.x + .12 + .28 * sin(a / 2) * i, O.y - .72, .15)); Q(i, v3(C.x + .1, Y - .02, .4)); };
};
/** O ponto onde os dois empurrões se igualam. */
const terceira: Lugar = v => {
  chao(v, Y - .5, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), x0 = 4.0, D = 3.6, y = C.y + .15; carga(v, 1, .24, [x0, y, 0]); carga(v, 1, .42, [x0 + D, y, 0]); const q = carga(v, 1, .15), A = vetor(v, '#ffb35a', .045), B = vetor(v, '#8df0a0', .045), P = placar(v, ['Q'], .3, '#ffffff', 3), P4 = placar(v, ['4Q'], .3, '#ffffff', 3), c = cota(v, '#ffffff'), c2 = cota(v, '#ffffff'), T = placar(v, ['d'], .26, '#ffffff', 3), T2 = placar(v, ['2d'], .26, '#ffffff', 3); v.ponto('a', () => q.position.clone().add(v3(.38, .1, .1))); v.ponto('b', () => q.position.clone().add(v3(-.38, -.02, .1)));
  return t => { po(t); const s = fase(t, 10, .5), r = 1.2 + .75 * (1 - trecho(s, .1, .38)) * cos(s * 12) * (s < .4 ? 1 : 0); q.position.set(x0 + r, y, .05); const f = .55 * 1.44; A(q.position.clone().add(v3(.16, .0, .06)), v3(min(1.1, f / (r * r)), 0, 0)); B(q.position.clone().add(v3(-.16, .0, .06)), v3(-min(1.1, f * 4 / ((D - r) * (D - r))), 0, 0)); P(0, v3(x0, y + .5, .2)); P4(0, v3(x0 + D, y + .68, .2)); c(v3(x0, y - .75, .2), v3(x0 + r, y - .75, .2)); c2(v3(x0 + r, y - .75, .2), v3(x0 + D, y - .75, .2)); const e = Math.abs(r - 1.2) < .03 ? 1 : .001; T(0, v3(x0 + .6, y - 1.02, .25), e); T2(0, v3(x0 + 2.4, y - 1.02, .25), e); };
};
/** O feixe atrás da tela: a tensão entrega velocidade aos elétrons. */
const tubo: Lugar = v => {
  chao(v, Y - .2, '#3a3040', '#201a28'); const po = poeira(v, 120, '#ffe0f0', .018), M = malhasDoOrgao('televisao', 2.5), cx = new THREE.Box3(); M.forEach(m => { m.g.computeBoundingBox(); cx.union(m.g.boundingBox!); }); const pe = cx.min.y, G = v.grupoVazio({ em: [6.75, Y - .18, -.1], gira: [0, -.95, 0] }); M.forEach(({ g, m }) => v.malha(g.translate(0, -pe, 0), { mapa: m.map, cor: '#ffffff', contorno: .35, borda: '#ffe8d0', lustro: .8, relevo: 0, luz: m.name === 'screenReflect' ? .35 : .06 }, { pai: G })); const y = Y + 1.0, x0 = 3.85, x1 = 5.95; v.malha(new THREE.CylinderGeometry(.24, .24, 1.5, 50, 1, true).rotateZ(PI / 2), { cor: '#cfe6ff', opaco: .2, contorno: 1.4, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [x0 + .9, y, .35], ordem: 6 }); [[x0 + .25, NEG], [x0 + 1.5, POS]].forEach(([x, cor]) => v.malha(new THREE.TorusGeometry(.2, .045, 14, 50).rotateY(PI / 2), { cor: cor as string, luz: .3, contorno: .7, borda: '#ffffff', relevo: 0 }, { em: [x as number, y, .35] })); const L = x1 - x0 - .2, f = corrente(v, 34, '#8fd8ff', u => v3(x0 + .2 + L * (u < .7 ? u * u * 1.02 : .5 + (u - .7) * 1.667), y + (u > .7 ? (u - .7) * .12 : 0), .35), .035, .05), U = placar(v, ['20 000 V'], .28, '#ffffff', 6); v.ponto('c', () => v3(x0 + .25, y - .2, .4)); v.ponto('a', () => v3(x0 + 1.5, y + .2, .4)); v.ponto('t', () => G.localToWorld(v3(-.2, 1.35, .35))); return t => { po(t); f(t * .55, 1); U(0, v3(x0 + .9, y + .72, .35)); };
};
/** Muitos empurrões pequenos somam uma energia enorme. */
const estagios: Lugar = v => {
  chao(v, Y - .5, '#1c2436', '#0e131e'); const po = poeira(v, 160, '#bcd4ff', .02), n = 5, y = C.y + .1, X: number[] = [3.85]; for (let i = 0; i < n; i++) X.push(X[i] + .42 + .17 * i + .16); for (let i = 0; i < n; i++) { const w = X[i + 1] - X[i] - .16; v.malha(new THREE.CylinderGeometry(.3, .3, w, 60, 1, true).rotateZ(PI / 2), { cor: i % 2 ? '#ffb090' : '#9cc4ff', opaco: .34, contorno: 1.3, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [X[i] + w / 2, y, 0], ordem: 6 }); [X[i], X[i] + w].forEach(x => v.malha(new THREE.TorusGeometry(.3, .022, 12, 60).rotateY(PI / 2), { cor: i % 2 ? '#ff9a7a' : '#8abaff', luz: .4, contorno: .6, borda: '#ffffff', relevo: 0 }, { em: [x, y, 0] })); } const q = carga(v, 1, .13), V = vetor(v, CINETICA, .045), P = placar(v, ['1 qU', '2 qU', '3 qU', '4 qU', '5 qU'], .34, CINETICA, 4), B = v.muitas(new THREE.BoxGeometry(.34, 1, .2).translate(0, .5, 0), { cor: CINETICA, luz: .25, contorno: .6, borda: '#ffffff', relevo: 0 }, n, () => {}), o = new THREE.Object3D(), T = Array.from({ length: n }, (_, i) => 1 / sqrt(i + 1) * (X[i + 1] - X[i])), S = T.reduce((a, b) => a + b, 0); v.ponto('v', () => v3(X[1] - .08, y + .32, 0)); v.ponto('t', () => v3(X[4] + .45, y + .32, 0)); v.ponto('q', () => q.position.clone().add(v3(0, -.5, 0)));
  return t => { po(t); const s = fase(t, 6, .16); let r = min(1, s / .85) * S, i = 0; while (i < n - 1 && r > T[i]) r -= T[i++]; const x = X[i] + (X[i + 1] - X[i]) * min(1, r / T[i]), k = max(.01, min(1, s * 14, (1 - s) * 12)); q.position.set(x, y, 0); q.scale.setScalar(k); V(v3(x + .14, y, .05), v3(.2 * sqrt(i + 1) * k + .001, 0, 0)); for (let j = 0; j < n; j++) { o.position.set((X[j] + X[j + 1]) / 2 - .08, Y - .2, .3); o.scale.set(1, j <= i ? .14 * (j + 1) : .001, 1); o.updateMatrix(); B.setMatrixAt(j, o.matrix); } B.instanceMatrix.needsUpdate = true; P(i, v3(C.x - .2, y + 1.05, .1)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const dinamicaCargas: Mergulho = {
  id: 'summary-fisica-dinamica-das-cargas-eletricas', materia: 'fisica', orgaos: ['televisao'], nome: 'Newton com carga elétrica',
  atos: [
    { trilho: 'Carga e massa', quando: 'No mesmo campo', onde: 'Com um elétron e um próton', titulo: ['A mesma força.', 'Outra resposta.'], tom: 'noite', lugar: razao, dura: 8,
      texto: 'Elétron e próton têm cargas do mesmo tamanho: no mesmo campo, sentem forças iguais, em sentidos opostos. Mas F = m·a continua valendo, e o próton tem 1836 vezes mais massa. O elétron dispara; o próton mal se move. Quem manda é a razão carga/massa: a = q·E/m.',
      gancho: 'Dá para medir a carga sem instrumento elétrico?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Elétron', em: 'e', d: 4, nota: 'Negativo: anda contra o campo, com aceleração enorme.' }, { t: 'Próton', em: 'p', d: 4, nota: 'Positivo: vai a favor do campo, 1836 vezes mais devagar.' }, { t: 'Campo', em: 'c', d: 4, nota: 'O mesmo para os dois, apontando para a direita.' }] },
    { trilho: 'O pêndulo', quando: 'Ao aumentar o campo', onde: 'Numa esfera pendurada', titulo: ['O fio inclina.', 'E entrega a carga.'], tom: 'tarde', lugar: pendulo, dura: 14,
      texto: 'Uma esfera carregada pende de um fio entre duas placas. O campo empurra de lado, o peso puxa para baixo e a tração segura os dois. No equilíbrio, tan θ = q·E/(m·g). Com 45°, a força elétrica é igual ao peso. Basta medir o ângulo, a massa e o campo para achar a carga.',
      gancho: 'E sem fio nenhum?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Força elétrica', em: 'e', d: 4, nota: 'Horizontal, porque o campo também é horizontal.' }, { t: 'Peso', em: 'p', d: 4, nota: 'Não muda: quem cresce é a força elétrica.' }, { t: 'Tração', em: 't', d: 4, nota: 'Ao longo do fio, equilibra a soma das outras duas.' }],
      previsao: { pergunta: 'Entre Q e 4Q, uma terceira carga fica parada…', opcoes: ['bem no meio', 'mais perto da Q'], certa: 1, porque: 'Perto da fraca, para compensar a força da outra.' } },
    { trilho: 'O ponto', quando: 'Até achar o lugar', onde: 'Entre Q e 4Q', titulo: ['Não é no meio.', 'É a um terço.'], tom: 'bancada', lugar: terceira, dura: 10,
      texto: 'Uma carga entre Q e 4Q é empurrada pelas duas. Para ficar parada, as forças precisam ser iguais: Q/d² = 4Q/(2d)². Quatro vezes a carga pede o dobro da distância. O ponto fica a um terço do caminho, do lado da menor. E o valor da terceira carga nem entra na conta: ele se cancela.',
      gancho: 'E quando ela sai em disparada?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Empurrão de Q', em: 'a', d: 4, nota: 'Carga pequena, mas perto. Força para a direita.' }, { t: 'Empurrão de 4Q', em: 'b', d: 4, nota: 'Carga grande, mas longe. Força para a esquerda.' }] },
    { trilho: 'O tubo', quando: 'Ao ligar a TV antiga', onde: 'Atrás da tela', titulo: ['Parados aqui.', 'Voando ali.'], tom: 'torax', lugar: tubo, dura: 10,
      texto: 'Nas TVs de tubo, elétrons saíam de um filamento quente e atravessavam uma tensão de milhares de volts. A energia que ganham é q·U, sem depender do trajeto. Essa energia vira velocidade e, na batida contra a tela, vira luz. Para dobrar a velocidade é preciso quadruplicar a tensão.',
      gancho: 'E para ir muito além disso?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Saída', em: 'c', d: 4, nota: 'Eletrodo negativo: os elétrons partem quase do repouso.' }, { t: 'Acelerador', em: 'a', d: 4, nota: 'Eletrodo positivo: atrai os elétrons e os deixa passar.' }, { t: 'Tela', em: 't', d: 4, nota: 'Coberta por um material que brilha ao ser atingido.' }],
      previsao: { pergunta: 'Cinco trechos seguidos de tensão U dão a energia de…', opcoes: ['q·U', '5·q·U'], certa: 1, porque: 'Cada travessia soma mais um q·U.' } },
    { trilho: 'Os estágios', quando: 'A cada passagem', onde: 'Num acelerador linear', titulo: ['Um empurrão pequeno.', 'Muitas vezes.'], tom: 'tempestade', lugar: estagios, dura: 8,
      texto: 'Em vez de uma tensão gigantesca, muitas moderadas em fila. A cada vão entre os tubos, a partícula ganha mais q·U. Dentro do tubo não há campo, e ela só segue adiante. Como vai cada vez mais rápida, os tubos são cada vez mais compridos.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vão', em: 'v', d: 4, nota: 'É só aqui que há campo e que ela acelera.' }, { t: 'Tubo mais longo', em: 't', d: 4, nota: 'Mais rápida, ela percorre mais espaço no mesmo tempo.' }, { t: 'Partícula', em: 'q', d: 4, nota: 'A energia cresce por igual; a velocidade, cada vez menos.' }] },
  ],
  fecho: 'Força q·E, aceleração q·E/m, energia q·U. As leis são as de Newton; a carga só decide o sentido.',
};
