import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { pontilhado } from '../pecasQuimica';
import { campo, corpo, placar, rastro, RES, VEL, vetor, volta } from '../pecasMecanica';
import { ACO, caixote, MADEIRA } from '../pecasForca';
import { estrelas } from '../pecasOrbita';

const { sin, cos, PI, min, max, abs } = Math, Y = -2.75;

/** Antes do tiro, zero. Depois do tiro, duas setas iguais e opostas: continua zero. */
const recuo: Lugar = v => {
  const C = campo(v, Y, 11), K = v.grupoVazio(); encosta(criatura(v, 'canhao', 2.5, { pai: K, gira: [0, PI / 2, 0] }, { contorno: .4, borda: '#ffffff', lustro: .7 }), Y); const B = v.malha(bola(.1, 30), { cor: '#3a4048', contorno: .8, borda: '#ffffff', lustro: 1.2, relevo: .02 }), f = v.muitas(bola(.12, 12), { cor: '#e8dccc', opaco: .4, luz: .3, contorno: 0, relevo: 0 }, 26, () => {}), D = Array.from({ length: 26 }, () => [v.entre(.2, 1), v.entre(-1, 1), v.entre(-1, 1)]), Q = [vetor(v, RES, .06), vetor(v, RES, .06)], o = new THREE.Object3D(); let xk = 5.3, xb = 6; const yc = Y + .98; v.ponto('k', () => v3(xk - .2, Y + 1.3, .2)); v.ponto('b', () => v3(xb, yc + .14, 0));
  return t => { C.passo(t); const s = (t + 2.9) % 7, d = max(0, s - 1.8), foi = d > 0; xk = 5.35 - .75 * (1 - Math.exp(-d * 1.3)); K.position.x = xk; xb = foi ? 6.4 + d * 1.15 : xk + .6; B.position.set(min(xb, 12), yc, 0); D.forEach((q, i) => { const r = min(1, d * 1.6) * q[0]; o.position.set(6.45 + r * 1.3, yc + q[1] * r * .35, q[2] * r * .4); o.scale.setScalar(foi ? (.4 + r * 1.6) * max(.001, 1 - d / 2.4) : .0001); o.updateMatrix(); f.setMatrixAt(i, o.matrix); }); f.instanceMatrix.needsUpdate = true; Q[0](v3(xk - .3, Y + 1.62, .2), v3(foi ? -1 : 0, 0, 0)); Q[1](v3(xk + .1, Y + 1.62, .2), v3(foi ? 1 : 0, 0, 0)); };
};
/** Três pedaços: as setas de Q, postas em fila, fecham um triângulo. */
const pedacos: Lugar = v => {
  const po = estrelas(v), O = v3(5.0, -1.35, 0), Q = [[1.05, 0], [-.42, .78], [-.63, -.78]] as const, m = [.62, .5, .38], vel = [.55, .72, 1.05], P = m.map((r, i) => v.malha(new THREE.IcosahedronGeometry(r * .55, 5), { cor: ['#b08a68', '#8a94a4', '#a8553c'][i], mancha: '#4c4038', manchas: .7, relevo: .55, grao: 5, contorno: .5, borda: '#ffffff' })), V = Q.map(() => vetor(v, RES, .05)), T = Q.map(() => vetor(v, RES, .05)), cl = v.malha(bola(.5, 40), { cor: '#ffd890', luz: 1, opaco: .5, contorno: 1, relevo: 0, soma: true }), L = placar(v, ['soma = 0'], .27, '#ffffff', 5); v.ponto('a', () => P[0].position.clone().add(v3(.1, .3, .1))); v.ponto('b', () => P[2].position.clone().add(v3(-.05, .25, .1))); v.ponto('tri', () => v3(7.65, -.55, 0));
  return t => { po(t); const s = (t + 2.6) % 7, d = max(0, s - 1.1), u = 1 - Math.exp(-d * .9); P.forEach((p, i) => { const k = 1.35 * vel[i] * u, L2 = Math.hypot(...Q[i]), e = v3(Q[i][0] / L2, Q[i][1] / L2, 0); p.position.copy(O).addScaledVector(e, .16 + k); p.rotation.set(d * .5, d * (.4 + i * .2), i); V[i](p.position.clone().setZ(.4), v3(Q[i][0], Q[i][1], 0).multiplyScalar(d > 0 ? .75 : 0)); }); cl.position.copy(O); cl.scale.setScalar(d > 0 && d < .9 ? .4 + d * 2 : .0001); const a = v3(7.0, -1.75, 0); Q.forEach((q, i) => { T[i](a.clone(), v3(q[0], q[1], 0).multiplyScalar(d > 0 ? 1.05 : 0)); a.add(v3(q[0], q[1], 0).multiplyScalar(1.05)); }); L(0, v3(7.6, -2.15, 0), d > 0 ? 1 : .0001); };
};
/** O cão anda para a frente e a jangada anda para trás. */
const jangada: Lugar = v => {
  const po = poeira(v, 90, '#ffffff', .018), nivel = Y + .35; v.malha(new THREE.PlaneGeometry(60, 30, 160, 80).rotateX(-PI / 2), { cor: '#3a94bc', mancha: '#1f6a94', manchas: .7, relevo: .22, grao: 2.2, contorno: .25, borda: '#d8f4ff', lustro: 1.6 }, { em: [4, nivel - .1, -9] }); const J = v.grupoVazio(); v.muitas(new THREE.CylinderGeometry(.13, .13, 3.1, 26).rotateZ(PI / 2), { ...MADEIRA, cor: '#8a6038', pinta: '' }, 6, (i, o) => o.position.set(0, 0, -.65 + i * .26), { pai: J }); v.muitas(new THREE.BoxGeometry(.12, .06, 1.6), MADEIRA, 2, (i, o) => o.position.set(-1.1 + i * 2.2, .14, 0), { pai: J });
  const D = corpo(v, 'labrador', 1.35), V = [vetor(v, VEL, .045), vetor(v, VEL, .045)], m = v.malha(new THREE.ConeGeometry(.1, .2, 24).rotateX(PI), { cor: RES, luz: .8, contorno: .5, relevo: 0 }), l = pontilhado(v, 1, 18, .014, { cor: RES }), cm = 6.0; let xd = 5, xj = 6; v.ponto('d', () => v3(xd + .1, nivel + 1.15, .1)); v.ponto('j', () => v3(xj - 1.2, nivel + .22, .7)); v.ponto('cm', () => v3(cm, Y + .12, 1.2)); return t => { po(t); const f = (t + 2.6) % 9, w = PI * 2 / 9, r = -cos(f * w); xd = cm + .72 * r; xj = cm - .36 * r; D.position.set(xd, nivel + .13 + .012 * abs(sin(t * 7)), 0); D.rotation.y = sin(f * w) >= 0 ? 0 : PI; J.position.set(xj, nivel + .015 * sin(t * .9), 0); const k = sin(f * w); V[0](v3(xd, nivel + 1.2, .1), v3(.95 * k, 0, 0)); V[1](v3(xj, nivel - .02, .95), v3(-.475 * k, 0, 0)); m.position.set(cm, nivel - .12, 1.25); l(0, v3(cm, nivel - .05, 1.2), v3(cm, nivel + 1.7, 1.2)); };
};
/** O caixote cai de cima no carrinho: mais massa, menos velocidade, o mesmo Q na horizontal. */
const carga: Lugar = v => {
  chao(v, Y - .1, '#4c5058', '#2e3238'); const po = poeira(v, 120, '#ffe8d0', .018); v.muitas(new THREE.BoxGeometry(6, .05, .06), { ...ACO, lustro: 1.3 }, 2, (i, o) => o.position.set(6, Y + .02, -.35 + i * .7)); const G = v.grupoVazio(), rr = .16, R = v.muitas(new THREE.CylinderGeometry(rr, rr, .08, 40).rotateX(PI / 2), { ...ACO, cor: '#5c6878' }, 4, () => {}, { pai: G }); v.malha(new THREE.BoxGeometry(1.7, .1, .95, 16, 1, 8), MADEIRA, { pai: G, em: [0, rr * 2 + .05, 0] }); G.add(caixote(v, .7, [-.42, rr * 2 + .1, 0])); const K = caixote(v, .5), V = vetor(v, VEL, .05), P = placar(v, ['20 kg a 6 m/s', '30 kg a 4 m/s'], .28, '#ffffff', 8), o = new THREE.Object3D(); let x = 4; v.ponto('q', () => v3(x + .4, Y + 1.0, .2)); v.ponto('k', () => K.position.clone().add(v3(.1, .35, .1)));
  return t => { po(t); const s = (t + 3.4) % 6, tc = 1.55, va = 1.2, vb = .8; x = s < tc ? 4.15 + va * s : 4.15 + va * tc + vb * (s - tc); x = min(x, 8.6); const topo = Y + rr * 2 + .1, xq = 4.15 + va * tc + .45; G.position.set(x, Y + .04, 0); for (let i = 0; i < 4; i++) { o.position.set(i % 2 ? .6 : -.6, rr, i < 2 ? -.35 : .35); o.rotation.z = -(x - 4) / rr; o.updateMatrix(); R.setMatrixAt(i, o.matrix); } R.instanceMatrix.needsUpdate = true; const q = min(1, s / tc); K.position.set(s < tc ? xq : x + .45, topo + .04 + (s < tc ? 1.75 * (1 - q * q) : 0), 0); const d = s < tc ? 0 : 1; V(v3(x + .95, Y + .45, .3), v3(d ? .6 : .9, 0, 0)); P(d, v3(4.8, -.35, 0)); };
};
/** O projétil estoura no ar; o centro de massa nem percebe. */
const estouro: Lugar = v => {
  const C = campo(v, Y, 9), po = poeira(v, 60, '#ffffff', .014), pc = (u: number) => v3(3.8 + 4.2 * u, Y + .15 + 8.4 * u * (1 - u), 0), r = rastro(v, 50, '#ffffff', u => pc(u), .014), U = .5, S = [[-.95, .25], [.95, -.25]] as const, B = [0, 1].map(i => v.malha(new THREE.IcosahedronGeometry(.17, 4), { cor: ['#ff9a6a', '#8ab4ff'][i], mancha: '#3a3038', manchas: .4, relevo: .4, grao: 6, contorno: .7, borda: '#ffffff', luz: .15 })), A = v.malha(bola(.2, 40), { cor: '#4a5058', contorno: .7, borda: '#ffffff', lustro: 1.1, relevo: .03 }), M = v.malha(bola(.085, 24), { cor: RES, luz: .9, contorno: .5, relevo: 0 }, { ordem: 12 }), cl = v.malha(bola(.3, 40), { cor: '#ffd890', luz: 1, opaco: .55, contorno: 1, relevo: 0, soma: true }), l = pontilhado(v, 1, 20, .013, { cor: '#ffffff' }); v.ponto('cm', () => M.position.clone().add(v3(0, .1, 0))); v.ponto('a', () => B[0].position.clone().add(v3(0, .14, 0))); v.ponto('b', () => B[1].position.clone().add(v3(0, .14, 0)));
  return t => { C.passo(t); po(t); const u = volta(t + 3.1, 9, .15), p = pc(u), d = max(0, u - U), foi = d > 0; r(u); M.position.copy(p); M.visible = foi; A.visible = !foi; A.position.copy(p); B.forEach((b, i) => { b.visible = foi; b.position.copy(p).add(v3(S[i][0] * (.2 + d * 2.1), S[i][1] * (.2 + d * 2.1) * (1 - d * 1.2), 0)); b.rotation.set(t, t * 1.3, i); }); cl.position.copy(pc(U)); cl.scale.setScalar(foi && d < .12 ? .5 + d * 16 : .0001); l(0, B[0].position, B[1].position, foi ? 1 : .0001); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const sistemasIsolados: Mergulho = {
  id: 'summary-fisica-sistemas-isolados-e-a-conservacao-da-quantidade-de-movimento', materia: 'fisica', orgaos: ['canhao', 'labrador', 'caixa', 'arvore'], nome: 'A soma que não muda',
  atos: [
    { trilho: 'O recuo', quando: 'Na hora do tiro', onde: 'No canhão', titulo: ['Zero antes.', 'Zero depois.'], tom: 'tarde', lugar: recuo, dura: 9,
      texto: 'Antes do tiro, tudo parado: Q total zero. A pólvora empurra a bala para a frente e o canhão para trás, com forças internas, iguais e opostas. Depois, a bala de 5 kg sai a 200 m/s, e o canhão de 1000 kg recua a 1 m/s. São 1000 para um lado e 1000 para o outro: a soma segue zero.',
      gancho: 'E com três pedaços?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Canhão: −1000', em: 'k', d: 4, nota: '1000 kg × 1 m/s para trás. Muita massa, pouca velocidade.' }, { t: 'Bala: +1000', em: 'b', d: 4, nota: '5 kg × 200 m/s para a frente. O mesmo módulo.' }] },
    { trilho: 'Os pedaços', quando: 'Depois da explosão', onde: 'Numa rocha parada', titulo: ['Três setas', 'que se fecham.'], tom: 'noite', lugar: pedacos, dura: 9,
      texto: 'A rocha estava parada e se partiu em três. Cada pedaço leva sua quantidade de movimento para um lado. Ponha as setas em fila, a ponta de uma na origem da outra: elas voltam ao começo. A soma vetorial é zero, como antes. O pedaço menor precisa ser o mais rápido.',
      gancho: 'E num barco solto na água?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Mais massa', em: 'a', d: 4, nota: 'A maior seta de Q, mas não a maior velocidade.' }, { t: 'Menos massa', em: 'b', d: 4, nota: 'Para o mesmo Q, menos massa pede mais rapidez.' }, { t: 'Soma zero', em: 'tri', d: 4, nota: 'Triângulo fechado. Some vetores, nunca só os módulos.' }],
      previsao: { pergunta: 'O cão anda para a frente numa jangada solta. A jangada…', opcoes: ['fica parada', 'vai para trás'], certa: 1, porque: 'A pata empurra a madeira para trás, e nada de fora a segura.' } },
    { trilho: 'A jangada', quando: 'Enquanto ele passeia', onde: 'Numa água sem atrito', titulo: ['Ele vai.', 'Ela vem.'], tom: 'ceu', lugar: jangada, dura: 9,
      texto: 'O cão de 30 kg anda para a direita e a jangada de 60 anda para a esquerda, com metade da velocidade. O Q dos dois se cancela a todo instante. Quando ele para, ela também para. A marca amarela é o centro de massa: sem força externa na horizontal, não sai do lugar.',
      gancho: 'E se entrar massa no meio do caminho?', planos: plano, retrato: .6,
      rotulos: [{ t: '30 kg', em: 'd', d: 4, nota: 'Velocidade em relação à água, e não à jangada.' }, { t: '60 kg', em: 'j', d: 4, nota: 'Com o dobro da massa, metade da velocidade.' }, { t: 'Centro de massa', em: 'cm', d: 4, nota: 'Continua onde estava antes de o cão andar.' }] },
    { trilho: 'A carga', quando: 'Quando o caixote cai', onde: 'Num carrinho sem atrito', titulo: ['Ganhou massa.', 'Perdeu velocidade.'], tom: 'bancada', lugar: carga, dura: 8,
      texto: 'O carrinho de 20 kg corre a 6 m/s: Q = 120. Um caixote de 10 kg cai de cima e fica. Ele não trazia nada na horizontal, então Q continua 120, agora em 30 kg: 4 m/s. Na vertical, o trilho segura a queda, e ali Q não se conserva. Cada direção tem sua conta.',
      gancho: 'E se estourar em pleno voo?', planos: plano, retrato: .4,
      rotulos: [{ t: 'Q = 120 kg·m/s', em: 'q', d: 4, nota: '20 × 6 antes, 30 × 4 depois. Igual na horizontal.' }, { t: 'Entra sem Q na horizontal', em: 'k', d: 4, nota: 'O atrito com o carrinho o acelera até os 4 m/s.' }],
      previsao: { pergunta: 'Um projétil estoura no ar. O centro de massa dos pedaços…', opcoes: ['segue a mesma parábola', 'para e cai reto'], certa: 0, porque: 'As forças da explosão são internas, e a soma delas é zero.' } },
    { trilho: 'O estouro', quando: 'No ponto mais alto', onde: 'No meio da parábola', titulo: ['Os pedaços se abrem.', 'O centro segue.'], tom: 'aurora', lugar: estouro, dura: 9,
      texto: 'A explosão só tem forças internas. Cada pedaço muda de caminho, mas o centro de massa continua na parábola que o projétil já fazia. O peso é força externa, então o Q total muda durante a queda. No instante do estouro, curtíssimo, ele quase não age, e por isso vale igualar antes e depois.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Centro de massa', em: 'cm', d: 4, nota: 'Segue a mesma parábola, como se nada tivesse acontecido.' }, { t: 'Pedaço de trás', em: 'a', d: 4, nota: 'Perdeu velocidade para a frente no estouro.' }, { t: 'Pedaço da frente', em: 'b', d: 4, nota: 'Ganhou exatamente o que o outro pedaço perdeu.' }] },
  ],
  fecho: 'Força de dentro só reparte. Para mudar a soma, é preciso alguém de fora.',
};
