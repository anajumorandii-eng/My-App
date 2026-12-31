import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { poeira, vista } from '../pecasGenetica';
import { lamina } from '../pecasEcologia';
import { bola } from '../pecasCelula';
import { pontilhado } from '../pecasQuimica';
import { ACE, campo, corpo, cota, deCima, doAlto, fantasmas, placar, RES, solo, VEL, vetor, volta } from '../pecasMecanica';
import { bicicleta } from './movimentoCircular';

const { sin, cos, PI, floor, asin, sqrt } = Math, y = -2.1;

/** Rio visto do alto, com riscos que descem na velocidade da correnteza. */
function rio(v: Vivo, z0: number, z1: number, veloz = 1) {
  const po = poeira(v, 60, '#eef8ff', .014), n = 34; solo(v, y - .03); lamina(v, y + .03, '#3f8ba8', { em: [4, (z0 + z1) / 2], tam: [60, z1 - z0], opaco: .97, onda: .012 }); const r = v.muitas(new THREE.BoxGeometry(.34, .004, .014), { cor: '#d4f2ff', luz: .5, contorno: 0, relevo: 0, opaco: .55 }, n, () => {}), o = new THREE.Object3D(), p = Array.from({ length: n }, () => [v.entre(-2, 12), v.entre(z0 + .12, z1 - .12)]);
  return (t: number) => { po(t); p.forEach(([x, z], i) => { o.position.set(((x + 2 + t * .42 * veloz) % 14) - 2, y + .06, z); o.updateMatrix(); r.setMatrixAt(i, o.matrix); }); r.instanceMatrix.needsUpdate = true; };
}
const aFavor: Lugar = v => {
  const R = rio(v, -1.75, 1.6), A = corpo(v, 'lancha', 1.25), B = corpo(v, 'lancha', 1.25, [0, 0, 0], {}, PI), k = .21, F = [vetor(v, VEL, .04), vetor(v, ACE, .04), vetor(v, RES, .05)], G = [vetor(v, VEL, .04), vetor(v, ACE, .04), vetor(v, RES, .05)]; doAlto(v, [['4 + 3 = 7 m/s', 4.55, y + .2, -1.3], ['4 − 3 = 1 m/s', 4.55, y + .2, 1.28]], .27, RES, 56, 6);
  v.ponto('desce', () => A.position.clone().add(v3(.2, .6, 0))); v.ponto('sobe', () => B.position.clone().add(v3(.1, .6, 0))); return t => { R(t); const u = volta(t, 11, .1); A.position.set(4.0 + 7 * .42 * u, y, -.62); B.position.set(7.6 - .42 * u, y, .62); const a = A.position.clone().add(v3(-.35, .55, -.22)), b = B.position.clone().add(v3(.35, .55, -.2)); F[0](a, v3(4 * k, 0, 0)); F[1](a.clone().add(v3(4 * k, 0, 0)), v3(3 * k, 0, 0)); F[2](a.clone().add(v3(0, 0, .6)), v3(7 * k, 0, 0)); G[0](b, v3(-4 * k, 0, 0)); G[1](b.clone().add(v3(-4 * k, 0, .14)), v3(3 * k, 0, 0)); G[2](b.clone().add(v3(0, 0, .6)), v3(-k, 0, 0)); };
};
/** Quarenta metros de rio a 4 m/s, com 3 m/s de correnteza de lado. */
const travessia: Lugar = v => {
  const m = .078, zi = 1.45, zf = zi - 40 * m, R = rio(v, zf - .1, zi + .1), n = 5, xi = 4.35, em = (s: number, h = 0) => v3(xi + 3 * s * m, y + h, zi - 4 * s * m), F = fantasmas(v, 'lancha', .85, n, '#dff2ff', .2), A = corpo(v, 'lancha', .95, [0, 0, 0], {}, PI / 2), V = vetor(v, VEL, .045), C = vetor(v, ACE, .045), T = vetor(v, RES, .055), L = pontilhado(v, 1, 22, .02, { cor: '#ffffff' }), q = cota(v, '#ffffff'), l = cota(v, ACE), P = placar(v, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => `t = ${s} s`), .28, '#ffffff', 5, 56); q(v3(xi - .5, y + .1, zi), v3(xi - .5, y + .1, zf), v3(1, 0, 0)); l(v3(xi, y + .1, zf - .28), v3(xi + 30 * m, y + .1, zf - .28), v3(0, 0, 1)); doAlto(v, [['40 m', xi - .95, y + .1, 0], ['30 m', xi + 1.15, y + .1, zf - .55]], .26, '#ffffff', 56, 3);
  v.ponto('motor', () => em(4.4, .5).add(v3(0, 0, -.95))); v.ponto('rio', () => em(4.4, .5).add(v3(.85, 0, .2))); v.ponto('sai', () => em(10, .1)); return t => { R(t); const s = 10 * volta(t, 11, .2); A.position.copy(em(s)); for (let i = 0; i < n; i++) F(i, em(i * 2.5), i * 2.5 < s - .3 ? 1 : 0, PI / 2); const o = em(4.4, .5), k = .23; V(o, v3(0, 0, -4 * k)); C(o, v3(3 * k, 0, 0)); T(o, v3(3 * k, 0, -4 * k)); L(0, em(0, .09), em(10, .09)); P(floor(s + .01), v3(7.6, y + .1, 1.1)); };
};
/** Dois rios lado a lado: dobrar a correnteza muda onde se chega, não quando. */
const maisForte: Lugar = v => {
  const m = .07, zi = 1.4, zf = zi - 40 * m, R = rio(v, zf - .1, zi + .1, 1.8), xi = 3.95, em = (c: number, s: number, h = 0) => v3(xi + c * s * m, y + h, zi - 4 * s * m), A = corpo(v, 'lancha', .9, [0, 0, 0], {}, PI / 2), B = corpo(v, 'lancha', .9, [0, 0, 0], { cor: '#ffc8a0' }, PI / 2), L = pontilhado(v, 2, 24, .02, { cor: '#ffffff' }), C = [vetor(v, ACE, .04), vetor(v, ACE, .04)], M = [vetor(v, VEL, .04), vetor(v, VEL, .04)], N = pontilhado(v, 1, 26, .016, { cor: RES }), P = placar(v, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => `t = ${s} s para os dois`), .27, '#ffffff', 9, 56); doAlto(v, [['30 m', em(3, 10).x, y + .1, zf - .72], ['60 m', em(6, 10).x, y + .1, zf - .72]], .26, ACE, 56, 3);
  v.ponto('a', () => em(3, 6.2, .1)); v.ponto('b', () => em(6, 5.2, .1)); return t => { R(t); const s = 10 * volta(t, 11, .2); [[A, 3], [B, 6]].forEach(([g, c], i) => { const q = c as number; (g as THREE.Group).position.copy(em(q, s)); L(i, em(q, 0, .08), em(q, 10, .08)); const o = em(q, 3.4, .5); C[i](o, v3(q * .15, 0, 0)); M[i](o, v3(0, 0, -.6)); }); N(0, v3(xi - .2, y + .1, zi - 4 * s * m), v3(8.4, y + .1, zi - 4 * s * m)); P(floor(s + .01), v3(6.6, y + .1, zi + .5)); };
};
/** Proa apontada rio acima o bastante para anular a correnteza. */
const contra: Lugar = v => {
  const m = .078, zi = 1.45, zf = zi - 40 * m, R = rio(v, zf - .1, zi + .1), w = asin(.75), x = 5.9, A = corpo(v, 'lancha', 1.05), V = vetor(v, VEL, .045), C = vetor(v, ACE, .045), T = vetor(v, RES, .055), L = pontilhado(v, 1, 20, .02, { cor: '#ffffff' }), P = placar(v, Array.from({ length: 16 }, (_, s) => `t = ${s} s`), .28, '#ffffff', 5, 56), k = .27; doAlto(v, [['bem em frente', x + 1.55, y + .1, zf - .3]], .25, '#ffffff', 56, 9);
  const o = v3(), d = v3(-3 * k, 0, -sqrt(7) * k); v.ponto('v', () => o.clone().addScaledVector(d, .5).add(v3(-.45, 0, .2))); v.ponto('c', () => o.clone().add(d).add(v3(1.2 * k, 0, 0))); v.ponto('r', () => o.clone().add(v3(.55, 0, -.1))); return t => { R(t); const s = 15.1 * volta(t, 11, .15), z = zi - sqrt(7) * s * m; A.position.set(x, y, z); A.rotation.y = PI / 2 + w; o.set(x, y + .5, zi - .95); V(o, d); C(o.clone().add(d), v3(3 * k, 0, 0)); T(o, v3(0, 0, -sqrt(7) * k)); L(0, v3(x, y + .08, zi), v3(x, y + .08, zf)); P(floor(s + .01), v3(7.6, y + .1, .9)); };
};
/** O avião aponta um pouco para o vento e segue reto pela rota. */
const ventoDeLado: Lugar = v => {
  const Y = -3.1, po = poeira(v, 120, '#ffffff', .02); solo(v, Y - 3, '#7c9a6a', '#5a7a54'); const w = asin(1 / 8), A = corpo(v, 'aviao', 2.6), V = vetor(v, VEL, .05), C = vetor(v, ACE, .05), T = vetor(v, RES, .06), rota = pontilhado(v, 1, 40, .02, { cor: '#ffffff' }), n = 26, g = v.fibras(n, { cor: '#ffe0cc', luz: .5, contorno: 0, relevo: 0, opaco: .5 }, .012, 6), q = Array.from({ length: n }, () => v3(v.entre(2.4, 9), 0, v.entre(-3, 3))); const h = -1.9;
  v.ponto('ar', () => v3(6.3, h + .5, -.35)); v.ponto('ve', () => v3(7.62, h + .5, .12)); v.ponto('ch', () => v3(7.1, h + .5, 1.05)); return t => { po(t); const x = 5.0 + .08 * sin(t * .5); A.position.set(x, h - .3, .25); A.rotation.y = w; A.rotation.z = .015 * sin(t * .8); const o = v3(x + .3, h + .45, .25), k = .0031; V(o, v3(794 * k, 0, -100 * k)); C(v3(o.x + 794 * k, o.y, o.z - 100 * k), v3(0, 0, 100 * k)); T(o.clone().add(v3(0, 0, .06)), v3(794 * k, 0, 0)); rota(0, v3(2.8, h - .3, .25), v3(9.6, h - .3, .25)); q.forEach((p, i) => { const z = ((p.z + 3 + t * .8) % 6) - 3; g.por(i, v3(p.x, h - 1.2, z), v3(p.x, h - 1.2, z + .38), 0); }); g.pronto(); };
};
/** Roda que rola: translação mais rotação. No chão, as duas se anulam. */
const rolando: Lugar = v => {
  const Y = -2.7, C = campo(v, Y, 15), D = 4.4, B = bicicleta(v, D, [5.55, Y, -.1]), c = B.p('frente'), r = B.raio, k = .62, V = [vetor(v, VEL, .045), vetor(v, VEL, .045), vetor(v, ACE, .03)], T = vetor(v, RES, .055), p = v.malha(bola(.075, 20), { cor: RES, luz: .8, contorno: .4, relevo: 0 }), z = .35; v.ponto('topo', () => v3(c.x + 1.0, c.y + r, z)); v.ponto('meio', () => v3(c.x + .5, c.y, z)); v.ponto('chao', () => v3(c.x, c.y - r, z)); p.position.set(c.x, c.y - r + .04, z);
  return t => { const x = t * .8; C.passo(t); C.arvores.position.x = -x % 3; B.gira(x / r, x / r / 2.5); T(v3(c.x, c.y + r, z), v3(2 * k, 0, 0)); V[0](v3(c.x, c.y, z), v3(k, 0, 0)); V[1](v3(c.x, c.y - r + .04, z), v3(k, 0, 0)); V[2](v3(c.x, c.y - r + .04, z), v3(-k, 0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const composicaoMovimentos: Mergulho = {
  id: 'summary-fisica-composicao-de-movimentos', materia: 'fisica', orgaos: ['lancha', 'aviao', 'bicicleta', 'arvore'], nome: 'Duas velocidades ao mesmo tempo',
  atos: [
    { trilho: 'A favor e contra', quando: 'Com o motor a 4 m/s', onde: 'Num rio que desce a 3 m/s', titulo: ['O mesmo motor.', 'Sete ou um.'], tom: 'campo', lugar: aFavor, dura: 11,
      texto: 'O motor dá ao barco 4 m/s em relação à água. Mas a água também anda, a 3 m/s. Para quem está na margem, descendo o rio as velocidades se somam: 7 m/s. Subindo, se subtraem: 1 m/s. O motor não mudou nada, quem mudou foi a ajuda da correnteza.',
      gancho: 'E para cruzar o rio?', planos: alto, retrato: .7,
      rotulos: [{ t: 'Descendo', em: 'desce', d: 4, nota: 'Azul é o motor, laranja é a correnteza. Amarelo é a soma.' }, { t: 'Subindo', em: 'sobe', d: 4, nota: 'Se o motor desse só 3 m/s, ele ficaria parado na margem.' }],
      previsao: { pergunta: 'Com a proa reta para a outra margem, a correnteza muda o tempo da travessia?', opcoes: ['Muda', 'Não muda'], certa: 1, porque: 'Ela empurra só para o lado: não ajuda nem atrapalha a cruzar.' } },
    { trilho: 'A travessia', quando: 'Em 10 segundos', onde: 'Num rio de 40 metros', titulo: ['A proa aponta reto.', 'O barco vai torto.'], tom: 'ceu', lugar: travessia, dura: 11,
      texto: 'A proa aponta para a frente a 4 m/s, e 40 metros pedem 10 s. Nesses mesmos 10 s, o rio carrega o barco 30 m para o lado. Em relação à margem, a velocidade é a diagonal: √(4² + 3²) = 5 m/s, e o caminho tem 50 m. Cada movimento segue como se o outro não existisse.',
      gancho: 'E se o rio correr o dobro?', planos: alto, retrato: .75,
      rotulos: [{ t: 'Motor: 4 m/s', em: 'motor', d: 4, nota: 'Só esta parte cruza o rio, e só ela define o tempo.' }, { t: 'Rio: 3 m/s', em: 'rio', d: 4, nota: 'Só esta parte define quanto o barco é arrastado.' }, { t: 'Chegada', em: 'sai', d: 4, nota: 'Trinta metros abaixo do ponto em frente à saída.' }] },
    { trilho: 'Correnteza dobrada', quando: 'Nos mesmos 10 segundos', onde: 'Com 3 e com 6 m/s de rio', titulo: ['Chega mais longe.', 'Não mais tarde.'], tom: 'aurora', lugar: maisForte, dura: 11,
      texto: 'Compare os dois barcos: mesmo motor, mesma proa. Um pega o rio a 3 m/s, o outro a 6. A linha amarela mostra que os dois avançam juntos e encostam no mesmo instante. O que dobrou foi só o arrasto, de 30 para 60 m. É o princípio da independência, de Galileu.',
      gancho: 'E se eu quiser chegar em frente?', planos: alto, retrato: .75,
      rotulos: [{ t: 'Rio a 3 m/s', em: 'a', d: 4, nota: 'A velocidade em relação à margem é de 5 m/s.' }, { t: 'Rio a 6 m/s', em: 'b', d: 4, nota: 'Mais rápido, 7,2 m/s, mas num caminho mais comprido.' }],
      previsao: { pergunta: 'Mirando rio acima para chegar bem em frente, a travessia…', opcoes: ['demora mais', 'demora o mesmo'], certa: 0, porque: 'Parte do motor é gasta para anular a correnteza.' } },
    { trilho: 'Mirar contra', quando: 'Em 15 segundos', onde: 'Com a proa rio acima', titulo: ['Torto na água,', 'reto na margem.'], tom: 'tarde', lugar: contra, dura: 11,
      texto: 'Para sair e chegar em frente, a proa aponta rio acima. Dos 4 m/s do motor, 3 servem para anular a correnteza. Sobra para cruzar √(4² − 3²) = 2,6 m/s, e os 40 metros levam 15 s em vez de 10. É o menor caminho, mas não o menor tempo.',
      gancho: 'O avião faz a mesma coisa?', planos: alto, retrato: .5,
      rotulos: [{ t: 'Motor: 4 m/s', em: 'v', d: 4, nota: 'Agora ele é a hipotenusa do triângulo, e não um cateto.' }, { t: 'Rio: 3 m/s', em: 'c', d: 4, nota: 'Se o rio passasse de 4 m/s, chegar em frente seria impossível.' }, { t: 'Resultado', em: 'r', d: 4, nota: 'Perpendicular à margem, com cerca de 2,6 m/s.' }] },
    { trilho: 'Vento de lado', quando: 'A 800 km/h', onde: 'Num voo com vento cruzado', titulo: ['O nariz aponta', 'para o vento.'], tom: 'ceu', lugar: ventoDeLado, dura: 12,
      texto: 'O ar faz com o avião o que o rio faz com o barco. Com vento de 100 km/h vindo de lado, o piloto vira o nariz uns 7° contra ele. O avião voa meio de lado e segue reto na rota. A velocidade em relação ao solo cai de 800 para cerca de 794 km/h.',
      gancho: 'E numa roda que rola?', planos: alto, retrato: .7,
      rotulos: [{ t: 'No ar: 800 km/h', em: 'ar', d: 4, nota: 'Para onde o nariz aponta: a velocidade em relação ao ar.' }, { t: 'Vento: 100 km/h', em: 've', d: 4, nota: 'A velocidade do próprio ar em relação ao solo.' }, { t: 'No solo: 794 km/h', em: 'ch', d: 4, nota: 'A soma das duas: a rota que se vê no mapa.' }] },
    { trilho: 'A roda', quando: 'A cada instante', onde: 'No pneu da bicicleta', titulo: ['O pneu toca o chão', 'parado.'], tom: 'campo', lugar: rolando, dura: 12,
      texto: 'A roda avança e gira ao mesmo tempo. No alto, os dois movimentos apontam para a frente e se somam: 2v. No contato com o chão, apontam em sentidos opostos e se anulam. Sem derrapar, o ponto que toca o chão está parado naquele instante.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Alto: 2v', em: 'topo', d: 4, nota: 'v do avanço mais v do giro, no mesmo sentido.' }, { t: 'Eixo: v', em: 'meio', d: 4, nota: 'O centro só avança: é a velocidade da bicicleta.' }, { t: 'Contato: zero', em: 'chao', d: 4, nota: 'O avanço vai para a frente, o giro vai para trás.' }] },
  ],
  fecho: 'Cada movimento corre por conta própria, no mesmo relógio. A margem vê a soma das setas.',
};
