import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { bola } from '../pecasCelula';
import { ACE, campo, corpo, estrada, placar, solo, VEL, vetor, volta } from '../pecasMecanica';
import { ACO, ALTO, caixote, CORDA, MADEIRA, NORMAL, PESO, TRACAO } from '../pecasForca';

const { sin, PI, max, min } = Math, Y = -2.7;

/** O carro freia e o caixote solto no teto segue em frente. Ninguém o empurrou. */
const inercia: Lugar = v => {
  const C = campo(v, Y, 15); estrada(v, Y, 0); const A = corpo(v, 'carro', 2.4, [0, Y, 0]), K = caixote(v, .62), V = vetor(v, VEL, .045), W = vetor(v, VEL, .045), teto = Y + .86; let xc = 4.5, xk = 4.5; const r = 1.05; v.ponto('carro', () => v3(xc + .2, Y + .45, .6)); v.ponto('k', () => v3(xk, K.position.y + .42, .2));
  return t => { C.passo(t); const s = (t + 3.4) % 7, anda = 1.5, freia = 1.6; const d = s < anda ? s * r : r * anda + min(s - anda, freia) * r * (1 - min(s - anda, freia) / freia / 2); xc = 4.4 + d; const vc = s < anda ? 1 : max(0, 1 - (s - anda) / freia), q = max(0, s - anda), livre = min(q * r, 1.75), dx = anda * r + livre; xk = 4.4 + dx - .12; const sobre = xk - xc < .62, cai = sobre ? 0 : min(1, max(0, q - 1.0) * 2.2); K.position.set(xk + cai * .35, teto - cai * cai * (teto - Y), cai * .02); A.position.x = xc; V(v3(xc - .1, Y + 1.75, .1), v3(.8 * vc, 0, 0)); W(v3(K.position.x - .1, K.position.y + .62 + (cai > .9 ? .1 : 0), .1), v3(cai >= 1 ? 0 : .8, 0, 0)); };
};
/** F = m·a em três raias: base, dobro da força, dobro da massa. */
const segunda: Lugar = v => {
  const po = poeira(v, 120, '#ffe8c8', .018), y = [-.62, -1.72, -2.82], w = .62; chao(v, Y - .35, '#4a525e', '#2e3540'); v.muitas(new THREE.BoxGeometry(5.3, .07, .9, 30, 1, 6), MADEIRA, 3, (i, o) => o.position.set(6.0, y[i] - .035, 0)); v.muitas(new THREE.BoxGeometry(.09, 2.6, .8), { ...MADEIRA, cor: '#7a5230' }, 2, (i, o) => o.position.set(3.4 + i * 5.2, -1.9, 0)); const G = y.map((q, i) => { const g = v.grupoVazio({ em: [0, q, 0] }); g.add(caixote(v, w)); if (i === 2) g.add(caixote(v, w, [0, ALTO * w, 0])); return g; }), F = y.map(() => vetor(v, TRACAO, .04)), a = [1, 2, .5], f = [1, 2, 1]; letreiros(v, [['F, m → a', 7.55, y[0] + .52, .3], ['2F, m → 2a', 7.55, y[1] + .52, .3], ['F, 2m → a/2', 7.5, y[2] + .62, .3]], .2, '#ffffff', {}, 7);
  v.ponto('base', () => G[0].position.clone().add(v3(0, .35, .2))); v.ponto('forca', () => G[1].position.clone().add(v3(0, .35, .2))); v.ponto('massa', () => G[2].position.clone().add(v3(0, .55, .2))); return t => { po(t); const u = volta(t + 4, 7, .2); y.forEach((q, i) => { const x = 3.85 + 1.75 * a[i] * u * u; G[i].position.x = x; F[i](v3(x + w / 2, q + .22, .25), v3(.34 * f[i], 0, 0)); }); };
};
/** O foguete empurra os gases para baixo e os gases empurram o foguete para cima. */
const foguete: Lugar = v => {
  solo(v, Y, '#6a7280', '#4a525e'); const po = poeira(v, 160, '#ffe8d0', .02), F = v.grupoVazio(); encosta(criatura(v, 'foguete', 3.0, { pai: F }, { contorno: .4, borda: '#ffffff', lustro: .7 }), 0); v.malha(new THREE.CylinderGeometry(.55, .75, .25, 60), { ...ACO, cor: '#6c7480' }, { em: [5.7, Y + .12, 0] }); v.muitas(new THREE.BoxGeometry(.05, 3, .05), { ...ACO, cor: '#b45a3a' }, 4, (i, o) => o.position.set(4.95 + (i % 2) * .3, Y + 1.5, -.3 + (i >> 1) * .3)); v.muitas(new THREE.BoxGeometry(.32, .03, .32), { ...ACO, cor: '#b45a3a' }, 12, (i, o) => o.position.set(5.1, Y + .2 + i * .25, -.15));
  const n = 240, g = v.muitas(bola(.09, 10), { cor: '#ffffff', pintado: true, luz: .9, contorno: .2, relevo: 0, opaco: .75, soma: true }, n, () => {}), S = Array.from({ length: n }, () => [v.entre(0, 1), v.entre(-1, 1), v.entre(-1, 1)]), o = new THREE.Object3D(), c = new THREE.Color(), a = vetor(v, NORMAL, .055), b = vetor(v, PESO, .055); let h = 0; v.ponto('sobe', () => v3(6.35, Y + .25 + h + 1.75, .2)); v.ponto('desce', () => v3(6.35, Y + .25 + h - .3, .2));
  return t => { po(t); const u = volta(t, 9, .05); h = 2.1 * u * u; F.position.set(5.7, Y + .25 + h, 0); S.forEach((s, i) => { const q = (s[0] + t * .9) % 1, y = Y + .22 + h - q * 1.7, piso = max(0, Y + .1 - y), r = .04 + q * .16 + piso * .9; o.position.set(5.7 + s[1] * r, max(y, Y + .1 + Math.abs(s[2]) * piso * .3), s[2] * r); o.scale.setScalar(.5 + q * 1.5); o.updateMatrix(); g.setMatrixAt(i, o.matrix); g.setColorAt(i, c.set(q < .25 ? '#fff2c0' : q < .55 ? '#ff9a3a' : '#7a4a3a')); }); g.instanceMatrix.needsUpdate = true; if (g.instanceColor) g.instanceColor.needsUpdate = true; a(v3(6.35, Y + .3 + h + .5, .2), v3(0, .95, 0)); b(v3(6.35, Y + .3 + h + .3, .2), v3(0, -.95, 0)); };
};
/** No espaço, astronauta e caixote se afastam: a mesma força, acelerações diferentes. */
const empurrao: Lugar = v => {
  const po = poeira(v, 320, '#e8eeff', .02), T = v.grupoVazio({ em: [7.5, -9.6, -8] }); criatura(v, 'terra', 21, { pai: T }, { contorno: 1, borda: '#9ad0ff' }); const A = v.grupoVazio(), B = v.grupoVazio(); criatura(v, 'astronauta', 2.4, { pai: A, gira: [0, PI / 2, 0] }, { contorno: .5, borda: '#ffffff', lustro: .7 }); B.add(caixote(v, .85, [0, -.28, 0])); const F = vetor(v, TRACAO, .05), R = vetor(v, NORMAL, .05), VA = vetor(v, VEL, .035), VB = vetor(v, VEL, .035); v.ponto('ast', () => A.position.clone().add(v3(-.2, .95, .2))); v.ponto('cx', () => B.position.clone().add(v3(0, .4, .2)));
  return t => { po(t); T.rotation.y = t * .03; const u = volta(t, 9, .1), junto = min(1, u / .18), d = max(0, u - .18) / .82; A.position.set(4.75 - .42 * d, -1.15, 0); A.rotation.z = .12 * d; B.position.set(5.95 + 1.68 * d, -1.0, 0); B.rotation.z = -.5 * d; const k = d > 0 ? 0 : junto; F(v3(5.95, -.35, .3), v3(.8 * k, 0, 0)); R(v3(5.2, -.35, .3), v3(-.8 * k, 0, 0)); VA(v3(A.position.x - .3, -2.45, .2), v3(d > 0 ? -.28 : 0, 0, 0)); VB(v3(B.position.x + .1, -2.45, .2), v3(d > 0 ? 1.12 : 0, 0, 0)); };
};
/** A balança lê a normal, e a normal muda com a aceleração do elevador. */
const elevador: Lugar = v => {
  chao(v, Y - .75, '#3a4658', '#242e3e'); const po = poeira(v, 140, '#cfe0ff', .018), E = v.grupoVazio(), W = 2.2, H = 2.25; v.malha(new THREE.BoxGeometry(W, .1, 1.3), ACO, { pai: E, em: [0, -.05, 0] }); v.malha(new THREE.BoxGeometry(W, .1, 1.3), ACO, { pai: E, em: [0, H, 0] }); v.muitas(new THREE.BoxGeometry(.07, H, .07), ACO, 4, (i, o) => o.position.set((i % 2 ? 1 : -1) * (W / 2 - .04), H / 2, i < 2 ? -.6 : .6), { pai: E }); v.malha(new THREE.BoxGeometry(1.0, .14, .75), { ...ACO, cor: '#4a5668', lustro: .6 }, { pai: E, em: [0, .07, 0] }); E.add(caixote(v, .95, [0, .14, 0])); const c = v.fibras(1, { ...CORDA, cor: '#8a94a4' }, .035, 10), N = vetor(v, NORMAL, .05), P = vetor(v, PESO, .05), A = vetor(v, ACE, .05), T = [['parado: 500 N', 0], ['acelera para cima: 600 N', 1], ['velocidade constante: 500 N', 0], ['freando na subida: 400 N', -1]] as const, L = placar(v, T.map(q => q[0]), .27, '#ffffff', 13); v.muitas(new THREE.BoxGeometry(.05, 5.4, .05), { ...ACO, cor: '#5c6878' }, 2, (i, o) => o.position.set(5.75 + (i ? 1 : -1) * 1.35, -.6, -.5));
  let y = Y, f = 0; v.ponto('n', () => v3(5.75 - .3, y + .85 + .85, .55)); v.ponto('p', () => v3(5.75 + .3, y - .25, .65)); v.ponto('a', () => v3(7.35, y + 1.35, .2)); return t => { po(t); const s = t % 12, i = s < 2.5 ? 0 : s < 5 ? 1 : s < 8 ? 2 : s < 10.5 ? 3 : 0, a = .09, q = (x: number) => a * x * x / 2; const v1 = a * 2.5; y = Y - .15 + (s < 2.5 ? 0 : s < 5 ? q(s - 2.5) : s < 8 ? q(2.5) + v1 * (s - 5) : s < 10.5 ? q(2.5) + v1 * 3 + v1 * (s - 8) - q(s - 8) : q(2.5) + v1 * 5.5 - q(2.5)); f = T[i][1]; E.position.set(5.75, y, 0); c.por(0, v3(5.75, y + H, 0), v3(5.75, 3.2, 0), 0); c.pronto(); N(v3(5.45, y + .78, .55), v3(0, .75 * (1 + .2 * f), 0)); P(v3(6.05, y + .62, .55), v3(0, -.75, 0)); A(v3(7.35, y + 1.0, .2), v3(0, .5 * f, 0)); L(i, v3(5.75, Y - .4, 1.0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const leisDeNewton: Mergulho = {
  id: 'summary-fisica-as-leis-de-newton', materia: 'fisica', orgaos: ['carro', 'caixa', 'foguete', 'astronauta', 'terra', 'arvore'], nome: 'O que faz mudar',
  atos: [
    { trilho: 'Inércia', quando: 'Na hora da freada', onde: 'No teto do carro', titulo: ['O carro parou.', 'O caixote, não.'], tom: 'ceu', lugar: inercia, dura: 7,
      texto: 'O freio segura o carro, mas quase nada segura o caixote. Ele não foi jogado para a frente: só continuou como estava. Essa é a primeira lei. Sem resultante, quem está parado fica parado, e quem se move segue em linha reta na mesma velocidade. Inércia não é uma força.',
      gancho: 'E quando existe uma resultante?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Freado pelo chão', em: 'carro', d: 4, nota: 'Só ele recebeu a força que muda a velocidade.' }, { t: 'Segue em frente', em: 'k', d: 4, nota: 'Mantém a velocidade que tinha. É para isso que existe o cinto.' }] },
    { trilho: 'Força e massa', quando: 'No mesmo intervalo', onde: 'Em três bancadas', titulo: ['Mais força, mais.', 'Mais massa, menos.'], tom: 'bancada', lugar: segunda, dura: 8,
      texto: 'A segunda lei diz quanto: F = m·a. Com o dobro da força, o caixote acelera o dobro. Com o dobro da massa e a mesma força, a metade. A aceleração aponta sempre para onde aponta a resultante. Força não garante velocidade: garante mudança de velocidade.',
      gancho: 'E a força que volta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Referência', em: 'base', d: 4, nota: 'Força F em massa m dá aceleração a: é a base da comparação.' }, { t: 'Dobro da força', em: 'forca', d: 4, nota: 'No mesmo tempo, percorre o dobro da distância.' }, { t: 'Dobro da massa', em: 'massa', d: 4, nota: 'Massa é a resistência a mudar de velocidade.' }],
      previsao: { pergunta: 'O foguete sobe porque o jato empurra…', opcoes: ['o chão', 'o próprio foguete'], certa: 1, porque: 'Por isso ele funciona no vácuo, onde não há chão nem ar para empurrar.' } },
    { trilho: 'Ação e reação', quando: 'Na decolagem', onde: 'Embaixo do foguete', titulo: ['Ele empurra o gás.', 'O gás empurra ele.'], tom: 'tarde', lugar: foguete, dura: 9,
      texto: 'O motor joga gases para baixo com uma força enorme. Pela terceira lei, os gases empurram o foguete para cima com o mesmo módulo. As duas forças nascem juntas, na mesma reta e em sentidos opostos. Não dependem do chão: no espaço vazio funcionam igual.',
      gancho: 'Se são iguais, por que não se anulam?', planos: plano, retrato: .5,
      rotulos: [{ t: 'No foguete', em: 'sobe', d: 4, nota: 'Feita pelos gases. Se for maior que o peso, ele decola.' }, { t: 'Nos gases', em: 'desce', d: 4, nota: 'Feita pelo foguete, que os expulsa a milhares de m/s.' }] },
    { trilho: 'Corpos diferentes', quando: 'Num empurrão', onde: 'Em órbita da Terra', titulo: ['A mesma força.', 'Quatro vezes a pressa.'], tom: 'noite', lugar: empurrao, dura: 9,
      texto: 'O astronauta empurra o caixote e é empurrado de volta, com a mesma força. Elas não se anulam porque agem em corpos diferentes: cada um acelera por causa da sua. Com 100 kg contra 25, o caixote ganha quatro vezes a velocidade. Só se cancelam forças no mesmo corpo.',
      gancho: 'E a balança do elevador?', planos: plano, retrato: .7,
      rotulos: [{ t: '100 kg', em: 'ast', d: 4, nota: 'Mais massa, menos aceleração, com a mesma força.' }, { t: '25 kg', em: 'cx', d: 4, nota: 'Um quarto da massa: quatro vezes a aceleração.' }],
      previsao: { pergunta: 'O elevador sobe com velocidade constante. A balança marca…', opcoes: ['o peso', 'mais que o peso'], certa: 0, porque: 'Velocidade constante: aceleração zero, normal igual ao peso.' } },
    { trilho: 'O elevador', quando: 'Durante uma subida', onde: 'Em cima da balança', titulo: ['A balança lê', 'o chão, não o peso.'], tom: 'torax', lugar: elevador, dura: 12,
      texto: 'O caixote tem 50 kg e pesa 500 N o tempo todo. A balança marca a normal. Acelerando para cima a 2 m/s²: N = 500 + 50 × 2 = 600 N. Em velocidade constante, 500. Freando na subida, 400. O que conta é a aceleração, não o sentido em que ele anda.',
      gancho: '', planos: plano, retrato: .35,
      rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'É ela que a balança mostra. Cabo partido: N = 0.' }, { t: 'Peso: 500 N', em: 'p', d: 4, nota: 'Não muda em momento nenhum da viagem: a massa é a mesma.' }] },
  ],
  fecho: 'Sem resultante, nada muda. Com resultante, F = m·a. E toda força volta, no outro corpo.',
};
