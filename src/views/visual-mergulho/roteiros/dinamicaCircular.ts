import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { anel, campo, corpo, deCima, rastro, RES, roda, solo, VEL, vetor, volta } from '../pecasMecanica';
import { ACO, ATRITO, CORDA, NORMAL, PESO, rampa, TRACAO } from '../pecasForca';

const { sin, cos, PI, min, sqrt } = Math, y = -2.2;

/** Curva plana vista do alto: só o atrito dos pneus aponta para o centro. */
const curva: Lugar = v => {
  const O = v3(5.75, y, 0), R = 1.65; solo(v, y); anel(v, R, .95, [O.x, y + .012, O.z]); const po = poeira(v, 60, '#fff4d8', .014), A = corpo(v, 'carro', 1.1), V = vetor(v, VEL, .045), f = vetor(v, ATRITO, .06); v.malha(bola(.06, 18), { cor: '#ffffff', luz: .8, contorno: .3, relevo: 0 }, { em: [O.x, y + .07, O.z] }); let w = 0; const em = (r: number, h: number) => v3(O.x + cos(w) * r, y + h, O.z - sin(w) * r); v.ponto('f', () => em(R * .42, .4)); v.ponto('v', () => em(R, .5).add(v3(-sin(w), 0, -cos(w)).multiplyScalar(1.15))); v.ponto('c', () => O.clone().setY(y + .1)); return t => { po(t); w = t * .4; A.position.copy(em(R, .02)); A.rotation.y = w + PI / 2; const q = em(R, .5); V(q, v3(-sin(w), 0, -cos(w)).multiplyScalar(1.1)); f(q, em(0, .5).sub(q).setLength(.95)); };
};
/** O carro de 20 m/s cabe na curva; o de 25 pede mais atrito do que existe. */
const limite: Lugar = v => {
  const O = v3(4.1, y, 1.9), R = 2.7, po = poeira(v, 60, '#fff4d8', .014); solo(v, y); anel(v, R, 1.3, [O.x, y + .012, O.z]); const A = corpo(v, 'carro', .95), B = corpo(v, 'carro', .95, [0, 0, 0], { cor: '#8ab4ff' }), em = (w: number, r: number) => v3(O.x + sin(w) * r, y + .02, O.z - cos(w) * r), F = [vetor(v, ATRITO, .045), vetor(v, ATRITO, .045)], w0 = .5, ri = R - .3, ro = R + .28, sai = em(w0, ro), tg = v3(cos(w0), 0, sin(w0)), traj = rastro(v, 40, '#bcd4ff', u => { const w = -.75 + (w0 + .75) * u * 2; return u < .5 ? em(w, ro).setY(y + .05) : sai.clone().addScaledVector(tg, (u - .5) * 3.6).setY(y + .05); }, .022);
  v.ponto('ok', () => A.position.clone().add(v3(0, .35, 0))); v.ponto('sai', () => B.position.clone().add(v3(0, .35, 0))); return t => { po(t); const u = volta(t, 8, .18), wa = -.75 + 1.75 * u; A.position.copy(em(wa, ri)); A.rotation.y = -wa; const s = u * 2.05 * 1.12, wb = -.75 + s; if (wb < w0) { B.position.copy(em(wb, ro)); B.rotation.y = -wb; traj((wb + .75) / (w0 + .75) / 2); } else { const d = min(1.75, (wb - w0) * ro * .8); B.position.copy(sai).addScaledVector(tg, d); B.rotation.y = -w0 - d * .25; traj(.5 + d / 3.6); } const ca = v3(O.x, y + .45, O.z); F[0](A.position.clone().setY(y + .45), ca.clone().sub(A.position).setY(0).setLength(.85)); F[1](B.position.clone().setY(y + .45), wb < w0 ? ca.clone().sub(B.position).setY(0).setLength(.85) : tg.clone().multiplyScalar(-.6)); };
};
/** Pista inclinada, vista por trás do carro: a própria normal já aponta um pouco para dentro. */
const inclinada: Lugar = v => {
  const C = campo(v, -2.9), R = rampa(v, 22, 4.6, 3.75, -2.9, 9, { cor: '#4a4d55', mancha: '#33353c', relevo: .2, grao: 7 }), A = corpo(v, 'carro', 1.9); const g = v.grupoVazio(); g.add(A); A.rotation.y = PI / 2; g.position.copy(R.em(2.4, 0, 3.4)); g.rotation.z = R.w; const P = vetor(v, PESO, .055), N = vetor(v, NORMAL, .055), S = vetor(v, RES, .06), L = pontilhado(v, 2, 10, .02, { cor: '#ffffff' }), o = R.em(2.4, .75, 3.6), k = 1.05; letreiros(v, [['22°', 4.7, -2.72, 4.55]], .22, '#ffffff', {}, 3); v.ponto('n', () => o.clone().addScaledVector(R.n, k / cos(R.w))); v.ponto('r', () => o.clone().add(v3(-.62, .02, 0))); v.ponto('p', () => o.clone().add(v3(.15, -k - .1, 0))); return t => { C.passo(t); const q = 1 + .02 * sin(t * 2); P(o, v3(0, -k, 0)); N(o, R.n.clone().multiplyScalar(k / cos(R.w) * q)); S(o.clone().add(v3(0, 0, .05)), v3(-k * Math.tan(R.w), 0, 0)); L(0, o.clone().addScaledVector(R.n, k / cos(R.w)), o.clone().add(v3(-k * Math.tan(R.w), 0, 0))); L(1, o.clone().addScaledVector(R.n, k / cos(R.w)), o.clone().add(v3(0, k, 0))); };
};
/** Pêndulo cônico: o fio segura e puxa para dentro ao mesmo tempo. */
const conico: Lugar = v => {
  chao(v, -2.95, '#3e4854', '#262e38'); const po = poeira(v, 140, '#dce8ff', .018), T = v3(5.9, .5, 0), L = 2.55, w = 36.87 * PI / 180, r = L * sin(w), h = L * cos(w), c = v.fibras(1, CORDA, .026, 10), B = v.grupoVazio(); B.add(corpo(v, 'basquete', .75, [0, -.22, 0])); v.malha(new THREE.CylinderGeometry(.05, .05, .9, 20), ACO, { em: [T.x, T.y + .45, 0] }); roda(v, r, [T.x, T.y - h, 0], '#ffffff', .01); const t1 = vetor(v, TRACAO, .055), P = vetor(v, PESO, .055), S = vetor(v, RES, .055), eixo = pontilhado(v, 1, 18, .014, { cor: '#ffffff' }); eixo(0, T, v3(T.x, T.y - h, 0)); const k = .75, p = v3(); v.ponto('t', () => p.clone().lerp(T, .45)); v.ponto('p', () => p.clone().add(v3(.1, -k - .1, 0))); v.ponto('r', () => p.clone().lerp(v3(T.x, p.y, 0), .5).add(v3(0, -.38, 0)));
  return t => { po(t); const a = t * 1.35; p.set(T.x + cos(a) * r, T.y - h, sin(a) * r * .98); B.position.copy(p); B.rotation.y = a; c.por(0, T, p, 0); c.pronto(); const d = T.clone().sub(p).normalize(); t1(p, d.multiplyScalar(k / cos(w))); P(p, v3(0, -k, 0)); S(p, v3(T.x, p.y, 0).sub(p).setLength(k * Math.tan(w))); };
};
/** Globo da morte: a moto corre na linha do equador da gaiola. */
const globo: Lugar = v => {
  chao(v, -3.1, '#4a3c4a', '#2c2430'); const po = poeira(v, 160, '#ffd8c8', .018), O = v3(5.9, -1.25, 0), R = 1.72, n = 16; for (let i = 0; i < n / 2; i++) v.malha(new THREE.TorusGeometry(R, .013, 8, 120).rotateY(i / (n / 2) * PI), { ...ACO, lustro: 1.2 }, { em: [O.x, O.y, 0] }); for (let i = -3; i <= 3; i++) { const h = i / 4 * R; v.malha(new THREE.TorusGeometry(sqrt(R * R - h * h), .013, 8, 120).rotateX(PI / 2), { ...ACO, lustro: 1.2 }, { em: [O.x, O.y + h, 0] }); }
  const M = corpo(v, 'moto', 1.15), m = new THREE.Matrix4(), N = vetor(v, NORMAL, .05), f = vetor(v, ATRITO, .05), P = vetor(v, PESO, .05), q = v3(); let a = 0; const em = (r: number) => v3(O.x + cos(a) * r, O.y, sin(a) * r); v.ponto('n', () => em(R * .1)); v.ponto('f', () => em(R * .8).add(v3(0, .8, 0))); v.ponto('p', () => em(R * .8).add(v3(0, -.85, 0))); return t => { po(t); a = 1.2 + t * 1.05; const u = v3(-cos(a), 0, -sin(a)), x = v3(-sin(a), 0, cos(a)), z = x.clone().cross(u); m.makeBasis(x, u, z); M.quaternion.setFromRotationMatrix(m); M.position.copy(em(R - .03)); q.copy(em(R - .42)); N(q, u.clone().multiplyScalar(1.0)); f(q, v3(0, .7, 0)); P(q, v3(0, -.7, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const dinamicaCircular: Mergulho = {
  id: 'summary-fisica-dinamica-do-movimento-circular', materia: 'fisica', orgaos: ['carro', 'basquete', 'moto', 'arvore'], nome: 'Quem segura na curva',
  atos: [
    { trilho: 'Quem puxa', quando: 'Numa curva plana', onde: 'Entre os pneus e o asfalto', titulo: ['Centrípeta não é', 'mais uma força.'], tom: 'campo', lugar: curva, dura: 12,
      texto: 'Para virar, o carro precisa de uma resultante apontando para o centro, de módulo m·v²/R. "Centrípeta" é o papel, não o nome de uma força nova. Alguma força real tem de fazer esse papel. Numa curva plana, é o atrito estático entre os pneus e o asfalto.',
      gancho: 'E se o atrito não bastar?', planos: alto, retrato: .7,
      rotulos: [{ t: 'Atrito', em: 'f', d: 4, nota: 'Aponta para o centro. Estático: o pneu não desliza de lado.' }, { t: 'Velocidade', em: 'v', d: 4, nota: 'Tangente: sem o atrito, o carro seguiria por ela.' }] },
    { trilho: 'O limite', quando: 'A 20 e a 25 m/s', onde: 'Numa curva de 50 m de raio', titulo: ['Ninguém o jogou', 'para fora.'], tom: 'tarde', lugar: limite, dura: 9,
      texto: 'O atrito máximo é μ·m·g. Igualando a m·v²/R, a massa some: v = √(μgR). Com μ = 0,8 e R = 50 m, dá 20 m/s. A 25, o carro azul pede mais do que o asfalto oferece e escapa seguindo quase reto. Não existe força para fora: falta força para dentro.',
      gancho: 'E sem depender do atrito?', planos: alto, retrato: .7,
      rotulos: [{ t: '20 m/s: faz a curva', em: 'ok', d: 4, nota: 'Usa todo o atrito disponível, sem sobra nenhuma.' }, { t: '25 m/s: escapa', em: 'sai', d: 4, nota: 'Precisaria de μ = 1,25. Sai perto da tangente.' }],
      previsao: { pergunta: 'Um caminhão na mesma curva, com o mesmo μ, tem limite…', opcoes: ['menor', 'igual'], certa: 1, porque: 'Em √(μgR) não aparece a massa.' } },
    { trilho: 'Pista inclinada', quando: 'A 20 m/s, sem atrito', onde: 'Numa curva de 100 m de raio', titulo: ['A própria pista', 'empurra para dentro.'], tom: 'aurora', lugar: inclinada, dura: 11,
      texto: 'Incline a pista e a normal inclina junto. Na vertical, ela equilibra o peso. Na horizontal, sobra uma parte apontando para o centro, que faz a curva sozinha. A conta dá tan θ = v²/(R·g) = 400 ÷ 1000 = 0,4: cerca de 22°. Vale para qualquer massa, sem usar atrito.',
      gancho: 'E pendurado num fio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'Aqui ela é maior que o peso: vale P ÷ cos θ.' }, { t: 'Resultante', em: 'r', d: 4, nota: 'Horizontal, para o centro da curva, e não ladeira abaixo.' }, { t: 'Peso', em: 'p', d: 4, nota: 'É anulado pela parte vertical da normal, e não por ela inteira.' }] },
    { trilho: 'Pêndulo cônico', quando: 'Com o fio a 37°', onde: 'Numa bola que roda', titulo: ['Um fio,', 'duas tarefas.'], tom: 'noite', lugar: conico, dura: 12,
      texto: 'A bola roda num círculo horizontal. Na vertical, T·cos θ = P: o fio a sustenta. Na horizontal, T·sen θ = m·v²/R: o fio a puxa para o centro. Divida uma pela outra e sai tan θ = v²/(R·g), a mesma relação da pista inclinada. Mais rápido, mais aberto.',
      gancho: 'E rodando numa parede?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Tração', em: 't', d: 4, nota: 'Maior que o peso: faz os dois serviços de uma vez.' }, { t: 'Resultante', em: 'r', d: 4, nota: 'Sempre horizontal, para o centro do círculo.' }],
      previsao: { pergunta: 'No globo da morte, na linha do meio, quem segura o peso da moto é…', opcoes: ['a normal', 'o atrito'], certa: 1, porque: 'A normal é horizontal ali. Só o atrito aponta para cima.' } },
    { trilho: 'Globo da morte', quando: 'Na linha do equador', onde: 'Numa gaiola de aço', titulo: ['Correr', 'para não cair.'], tom: 'tempestade', lugar: globo, dura: 12,
      texto: 'Na linha do equador da gaiola, a normal aponta para o centro e faz a moto virar. O peso puxa para baixo, e só o atrito o equilibra. Como o atrito máximo é μ·N, é preciso normal grande, e normal grande pede velocidade: v ≥ √(gR/μ).',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'Horizontal: é ela que vale m·v²/R. Cresce com a velocidade.' }, { t: 'Atrito', em: 'f', d: 4, nota: 'Vertical, para cima, com o módulo do peso.' }, { t: 'Peso', em: 'p', d: 4, nota: 'Não ajuda na curva: é perpendicular ao raio.' }] },
  ],
  fecho: 'Desenhe as forças reais. O que sobra para o centro tem de valer m·v²/R.',
};
