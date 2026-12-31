import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { ACE, anel, campo, corpo, deCima, DES, doAlto, estrada, fita, passa, placar, rastro, RES, solo, VEL, vetor, volta } from '../pecasMecanica';

const { sin, cos, PI, floor, min } = Math, Y = -2.6;

const sinuosa: Lugar = v => {
  const y = -2.1, c = new THREE.CatmullRomCurve3([[-6, 0, 2.2], [1, 0, 1.9], [4, 0, 1.45], [5.5, 0, .3], [6.1, 0, -1.2], [7.7, 0, -1.9], [9.3, 0, -.4], [12, 0, .6], [18, 0, 0]].map(p => v3(...(p as [number, number, number])))), po = poeira(v, 60, '#fff4d8', .014), A = corpo(v, 'carro', 1.2), V = vetor(v, VEL, .05), n = 5, F = Array.from({ length: n }, () => vetor(v, '#bfe8ff', .022)); solo(v, y - .02); fita(v, c, .95, y);
  const a = .39, b = .585; let u = a; F.forEach((f, i) => { const w = a + (b - a) * i / (n - 1); f(c.getPointAt(w).setY(y + .35), c.getTangentAt(w).multiplyScalar(.75)); }); v.ponto('v', () => c.getPointAt(u).setY(y + .6).addScaledVector(c.getTangentAt(u), 1.25)); v.ponto('pista', () => c.getPointAt(a + .02).setY(y + .05)); return t => { po(t); u = a + (b - a) * volta(t, 11, .1); const p = c.getPointAt(u), d = c.getTangentAt(u); A.position.set(p.x, y, p.z); A.rotation.y = Math.atan2(-d.z, d.x); V(p.setY(y + .6), d.multiplyScalar(1.1)); };
};
/** Meia volta: o arco é o caminho, a corda é o deslocamento. */
const meiaVolta: Lugar = v => {
  const y = -2.2, O = v3(5.75, y, 0), R = 1.7; solo(v, y); anel(v, R, .85, [O.x, y + .012, O.z]); const po = poeira(v, 60, '#fff4d8', .014), A = corpo(v, 'moto', .95), D = vetor(v, DES, .055), em = (w: number, h = .02) => v3(O.x - cos(w) * R, y + h, O.z + sin(w) * R), c = rastro(v, 64, RES, u => em(u * 2 * PI, .06), .028), P = placar(v, [0, 39, 79, 118, 157, 196, 236, 275, 314].map(k => `arco: ${k} m`), .27, RES, 6, 56), Q = placar(v, [0, 38, 71, 92, 100, 92, 71, 38, 0].map(k => `Δr = ${k} m`), .27, DES, 6, 56); let w = 0;
  v.ponto('ini', () => em(0, .1)); v.ponto('arco', () => em(PI * .5, .08)); v.ponto('dr', () => em(0).lerp(em(min(w, PI)), .22).setY(y + .3)); return t => { po(t); const u = volta(t, 15, .12); w = u * 2 * PI; A.position.copy(em(w)); A.rotation.y = w - PI / 2; const o = em(0, .3); D(o, em(w, .3).sub(o)); c(u); const i = floor(u * 8 + .5); P(i, v3(O.x, y + .1, -.62)); Q(i, v3(O.x, y + .1, .62)); };
};
/** Duas velocidades de mesmo tamanho postas na mesma origem: a diferença entre elas não é zero. */
const variacao: Lugar = v => {
  const y = -2.2, O = v3(4.1, y, 1.3), R = 2.35, po = poeira(v, 60, '#fff4d8', .014); solo(v, y); const c = new THREE.CatmullRomCurve3([v3(-6, 0, O.z - R), v3(0, 0, O.z - R), ...Array.from({ length: 13 }, (_, i) => v3(O.x + sin(i / 12 * PI / 2) * R, 0, O.z - cos(i / 12 * PI / 2) * R)), v3(O.x + R, 0, 5), v3(O.x + R, 0, 9)], false, 'centripetal'); fita(v, c, .9, y + .01); const A = corpo(v, 'carro', 1.1), V = vetor(v, VEL, .05), a = vetor(v, VEL, .045), b = vetor(v, VEL, .045), d = vetor(v, ACE, .05), Q = v3(7.15, y + .4, -.55), k = 1.15; a(Q, v3(k, 0, 0)); b(Q, v3(0, 0, k)); d(Q.clone().add(v3(k, .02, 0)), v3(-k, 0, k)); doAlto(v, [['v₁', Q.x + .6, y + .5, Q.z - .3], ['v₂', Q.x - .28, y + .5, Q.z + .6]], .27, '#ffffff', 56, 3); v.malha(bola(.06, 18), { cor: '#ffffff', luz: .8, contorno: .3, relevo: 0 }, { em: [Q.x, Q.y, Q.z] });
  v.ponto('dv', () => Q.clone().add(v3(k * .6, .05, k * .5))); v.ponto('carro', () => A.position.clone().setY(y + .5)); return t => { po(t); const u = volta(t, 11, .12), g = u < .2 ? 0 : u > .8 ? 1 : (u - .2) / .6, w = g * PI / 2, p = v3(O.x + sin(w) * R, y + .02, O.z - cos(w) * R); if (!g) p.x -= (.2 - u) * 2.2; if (g === 1) p.z += (u - .8) * .5; A.position.copy(p); A.rotation.y = -w; V(p.clone().setY(y + .6), v3(cos(w), 0, sin(w)).multiplyScalar(k)); };
};
/** A câmera viaja com o carro vermelho: o que se vê é a velocidade dos outros em relação a ele. */
const relativa: Lugar = v => {
  const C = campo(v, Y, 15), corre = estrada(v, Y, 0, 2.4), A = corpo(v, 'carro', 1.35, [5.6, Y, .55]), M = corpo(v, 'moto', 1.15, [0, Y, .55]), B = corpo(v, 'carro', 1.35, [0, Y, -.6], { cor: '#8ab4ff' }, PI), V = vetor(v, VEL, .045), P = placar(v, ['ela se afasta a 20 km/h', 'ele chega a 180 km/h'], .3, '#ffffff', 11); let qual = 0; v.ponto('eu', () => v3(5.6, Y + .55, .6)); v.ponto('outro', () => (qual ? B : M).position.clone().add(v3(0, .6, 0)));
  return t => { C.passo(t); corre.value = t * 1.6; C.arvores.position.x = -(t * 1.1) % 3; const w = t % 12; qual = w < 7 ? 0 : 1; if (!qual) { M.position.x = 6.3 + w * .17; B.position.x = 40; V(v3(M.position.x - .1, Y + 1.05, .55), v3(.4, 0, 0)); } else { M.position.x = 40; const s = w - 7; B.position.x = 10.4 - s * 1.5; V(v3(B.position.x, Y + 1.0, -.6), v3(-1.5, 0, 0)); } P(qual, v3(5.9, -.1, 0)); };
};
/** A chuva cai em pé; quem corre a encontra inclinada. */
const chuva: Lugar = v => {
  const C = campo(v, Y, 15), corre = estrada(v, Y, 0), A = corpo(v, 'carro', 2.1, [5.7, Y, 0]), n = 260, g = v.fibras(n, { cor: '#dff2ff', luz: .7, contorno: 0, relevo: 0, opaco: .75 }, .0075, 5), p = Array.from({ length: n }, () => v3(v.entre(-2, 12), v.entre(0, 4), v.entre(-2.6, 1.6))), a = v3(), b = v3(), VC = vetor(v, VEL, .045), VT = vetor(v, ACE, .045), VR = vetor(v, RES, .05), P = placar(v, ['carro parado', 'carro a 10 m/s'], .28, '#ffffff', 7); let anda = 0; const O = v3(7.5, -.35, .4);
  v.ponto('ch', () => O.clone().add(v3(.3, -.55, 0))); v.ponto('re', () => O.clone().add(v3(-.75 * anda - .3, -.95, 0))); let x = 0, antes = 0; return t => { C.passo(t); const w = (t % 12) / 12; anda = min(1, Math.max(0, (w - .3) * 8)) * min(1, (1 - w) * 12); x += Math.max(0, min(.1, t - antes)) * anda * 2.4; antes = t; corre.value = x; C.arvores.position.x = -x % 3; p.forEach((q, i) => { const h = 4 - ((q.y + t * 3) % 4), X = passa(q.x - anda * (4 - h), -2, 12); a.set(X, Y + h, q.z); b.set(X + .28 * anda, Y + h + .28, q.z); g.por(i, a, b, 0); }); g.pronto(); VC(O, v3(0, -.95, 0)); VT(O.clone().add(v3(0, -.95, 0)), v3(-.95 * anda, 0, 0)); VR(O.clone().add(v3(-.02, 0, .03)), v3(-.95 * anda, -.95, 0).multiplyScalar(anda > .05 ? 1 : 0)); P(anda > .5 ? 1 : 0, v3(4.7, .05, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const velocidadeVetorial: Mergulho = {
  id: 'summary-fisica-velocidade-vetorial', materia: 'fisica', orgaos: ['carro', 'moto', 'arvore'], nome: 'A velocidade aponta',
  atos: [
    { trilho: 'A tangente', quando: 'Em cada ponto da estrada', onde: 'Numa serra vista do alto', titulo: ['A seta segue', 'a estrada.'], tom: 'campo', lugar: sinuosa, dura: 12,
      texto: 'A velocidade vetorial instantânea aponta para onde o carro vai naquele momento. Por isso é sempre tangente à trajetória, no sentido do movimento. O velocímetro mostra só o tamanho da seta. Para saber a velocidade inteira, falta dizer para que lado ela aponta.',
      gancho: 'E numa volta completa?', planos: alto, retrato: .7,
      rotulos: [{ t: 'Velocidade agora', em: 'v', d: 4, nota: 'Encosta na curva sem cruzá-la: é tangente à trajetória.' }, { t: 'Trajetória', em: 'pista', d: 4, nota: 'O desenho do caminho depende do referencial escolhido.' }],
      previsao: { pergunta: 'Depois de uma volta completa, a velocidade média vetorial é…', opcoes: ['zero', 'a do velocímetro'], certa: 0, porque: 'Ela voltou ao ponto de partida: o deslocamento é nulo.' } },
    { trilho: 'A volta', quando: 'Meia volta em 20 segundos', onde: 'Numa pista de 50 m de raio', titulo: ['O arco conta o chão.', 'A corda, a mudança.'], tom: 'aurora', lugar: meiaVolta, dura: 14,
      texto: 'Em meia volta, a moto roda meio círculo: π × 50 = 157 m. O deslocamento é a reta entre os extremos, 100 m. Em 20 s, a velocidade escalar média é 7,9 m/s, e a vetorial tem módulo 5. Complete a volta: o arco dobra e o deslocamento some. A média vetorial vira zero.',
      gancho: 'E se o velocímetro não se mexer?', planos: alto, retrato: .5,
      rotulos: [{ t: 'Saída', em: 'ini', d: 4, nota: 'De onde sai a seta do deslocamento, o tempo todo.' }, { t: 'Arco', em: 'arco', d: 4, nota: 'Espaço percorrido: é o que dá a velocidade escalar média.' }, { t: 'Deslocamento Δr', em: 'dr', d: 4, nota: 'Vai em linha reta: nunca é maior que o arco.' }] },
    { trilho: 'A variação', quando: 'A 20 m/s, do começo ao fim', onde: 'Numa curva de 90°', titulo: ['O número ficou.', 'A velocidade mudou.'], tom: 'tarde', lugar: variacao, dura: 12,
      texto: 'O carro entra e sai da curva a 20 m/s. Ponha as duas setas na mesma origem: elas não coincidem. A variação vai da ponta da primeira à ponta da segunda. Como estão em ângulo reto, ela mede √(20² + 20²), cerca de 28 m/s. Só o movimento reto e uniforme mantém a seta intacta.',
      gancho: 'E a velocidade de quem se move ao lado?', planos: alto, retrato: .7,
      rotulos: [{ t: 'Variação Δv', em: 'dv', d: 4, nota: 'Aponta para dentro da curva, como a aceleração.' }, { t: 'O carro', em: 'carro', d: 4, nota: 'Movimento uniforme na rapidez, mas não na velocidade.' }],
      previsao: { pergunta: 'Você a 80 km/h e outro carro vem a 100, de frente. Ele se aproxima a…', opcoes: ['20 km/h', '180 km/h'], certa: 1, porque: 'Em sentidos opostos, a velocidade relativa é a soma dos módulos.' } },
    { trilho: 'Relativa', quando: 'Indo a 80 km/h', onde: 'Na janela do carro vermelho', titulo: ['Vinte ou', 'cento e oitenta.'], tom: 'ceu', lugar: relativa, dura: 12,
      texto: 'Aqui você viaja junto com o carro vermelho, a 80 km/h. A moto vai a 100 no mesmo sentido: para você, ela se afasta devagar, a 20. O carro azul vem a 100 no sentido oposto: chega a 180. A velocidade relativa é a do outro menos a sua, com os sinais.',
      gancho: 'E se a outra velocidade for a da chuva?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Você: parado', em: 'eu', d: 4, nota: 'No próprio referencial, a sua velocidade é sempre zero.' }, { t: 'O outro', em: 'outro', d: 4, nota: 'A seta mostra a velocidade dele vista por você.' }] },
    { trilho: 'A chuva', quando: 'Num dia sem vento', onde: 'No para-brisa', titulo: ['Ela cai em pé.', 'Você a vê inclinada.'], tom: 'noite', lugar: chuva, dura: 12,
      texto: 'A chuva desce a 10 m/s. Com o carro parado, ela cai em pé. A 10 m/s, o carro vê também um vento de frente de 10 m/s. As duas velocidades se somam em ângulo reto: a chuva vem inclinada 45°, a 14 m/s. Para quem está na calçada, ela continua em pé.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Chuva para o chão', em: 'ch', d: 4, nota: 'Vertical, 10 m/s: é o que a pessoa parada vê.' }, { t: 'Chuva para o carro', em: 're', d: 4, nota: 'A velocidade da chuva menos a do carro: vem da frente.' }] },
  ],
  fecho: 'Velocidade é seta: tangente ao caminho, medida contra um referencial e diferente quando vira.',
};
