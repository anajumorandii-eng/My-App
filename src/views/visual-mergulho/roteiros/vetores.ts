import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { criatura, encosta, poeira, vista } from '../pecasGenetica';
import { lamina } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { arco, pontilhado } from '../pecasQuimica';
import { caixa } from '../pecasPlanta';
import { ACE, campo, corpo, deCima, doAlto, placar, RES, solo, VEL, vetor } from '../pecasMecanica';

const { sin, cos, PI, floor, min, max, sqrt } = Math, Y = -2.6, G = PI / 180;

const aviao: Lugar = v => {
  const po = poeira(v, 160, '#ffffff', .03); solo(v, -9, '#7c9a6a', '#5a7a54'); const A = corpo(v, 'aviao', 3.0, [4.95, -1.75, 0], {}, .28), V = vetor(v, VEL, .055), d = v3(cos(.28), 0, -sin(.28)), linha = pontilhado(v, 1, 26, .018, { cor: '#ffffff' }); const T = v.grupoVazio({ em: [7.85, 0, .5], gira: [0, 0, 0] }); encosta(criatura(v, 'termometro', 2.3, { pai: T }, { contorno: .5, borda: '#ffffff', lustro: 1 }), -2.75); v.malha(caixa(.5, 2.5, .08, .06, 20), { cor: '#24323e', contorno: .5, borda: '#ffffff', lustro: .5, relevo: 0 }, { em: [7.85, -1.6, .38] }); v.malha(new THREE.CylinderGeometry(.045, .045, .75, 20), { cor: '#ff4a3a', luz: .5, contorno: .4, relevo: 0 }, { em: [7.85, -2.2, .5] }); v.malha(new THREE.SphereGeometry(.1, 24, 16), { cor: '#ff4a3a', luz: .5, contorno: .4, relevo: 0 }, { em: [7.85, -2.6, .5] }); v.muitas(new THREE.BoxGeometry(.12, .016, .02), { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0 }, 9, (i, o) => o.position.set(7.99, -2.35 + i * .22, .46));
  v.ponto('mod', () => A.position.clone().addScaledVector(d, .95).add(v3(0, 1.2, 0))); v.ponto('dir', () => A.position.clone().addScaledVector(d, -1.5).add(v3(0, 1.2, 0))); v.ponto('sen', () => A.position.clone().addScaledVector(d, 2.0).add(v3(0, 1.2, 0))); v.ponto('t', () => v3(7.85, -.4, .5)); return t => { po(t); A.position.y = -1.75 + .05 * sin(t * .8); A.rotation.z = .02 * sin(t * .6); const o = A.position.clone().add(v3(0, 1.2, 0)); V(o.clone().addScaledVector(d, .1), d.clone().multiplyScalar(1.85)); linha(0, o.clone().addScaledVector(d, -2.3), o.clone().addScaledVector(d, 3.4)); };
};
/** Dois tratores puxam o barco pelas margens; ele segue pelo meio, na diagonal do paralelogramo. */
const cordas: Lugar = v => {
  const y = -1.9, k = .43, a = 36.87 * G, b = -53.13 * G, po = poeira(v, 60, '#eef8ff', .014); solo(v, y - .02); lamina(v, y + .04, '#3f8ba8', { em: [4, 0], tam: [60, 3.1], opaco: .97, onda: .015 }); const B = corpo(v, 'lancha', 1.7, [0, y - .1, 0]), O = v3(4.75, y + .55, 0), VA = vetor(v, VEL, .045), VB = vetor(v, ACE, .045), VR = vetor(v, RES, .06), lado = pontilhado(v, 2, 9, .022, { cor: '#ffffff' }), cabo = v.fibras(2, { cor: '#e8dcc0', luz: .2, contorno: .4, relevo: 0 }, .016, 8);
  const u = (w: number, r: number) => v3(cos(w) * r, 0, -sin(w) * r), T = [corpo(v, 'trator', 1.1, [0, y, 0]), corpo(v, 'trator', 1.1, [0, y, 0])]; doAlto(v, [['4', O.x + .95, y + .75, -.98], ['3', O.x + .32, y + .75, .85], ['5', O.x + 1.15, y + .75, -.22]], .32, '#ffffff', 56, 2);
  v.ponto('a', () => O.clone().add(u(a, 4 * k))); v.ponto('b', () => O.clone().add(u(b, 3 * k * .95))); v.ponto('r', () => O.clone().add(v3(5 * k + .3, 0, 0))); return t => { po(t); const s = .06 * sin(t * .5); B.position.x = 3.95 + s; B.rotation.z = .015 * sin(t * .9); const o = O.clone().setX(O.x + s); VA(o, u(a, 4 * k)); VB(o, u(b, 3 * k)); VR(o, v3(5 * k, 0, 0)); lado(0, o.clone().add(u(a, 4 * k)), o.clone().add(v3(5 * k, 0, 0))); lado(1, o.clone().add(u(b, 3 * k)), o.clone().add(v3(5 * k, 0, 0))); const p = [o.clone().add(u(a, 2.95)), o.clone().add(u(b, 2.35))]; p.forEach((q, i) => { T[i].position.set(q.x + .1, y, q.z); T[i].rotation.y = 0; cabo.por(i, o, q.clone().setY(y + .3), 0); }); cabo.pronto(); };
};
/** Os mesmos dois vetores, 4 e 3, abrindo de 0 a 180 graus. */
const abre: Lugar = v => {
  const C = campo(v, Y - .3, 13, true, 'arvore'), O = v3(4.7, -1.95, 0), k = .48, A = vetor(v, VEL, .05), B = vetor(v, ACE, .05), S = vetor(v, RES, .06), L = pontilhado(v, 2, 10, .022, { cor: '#ffffff' }), n = 13, val = Array.from({ length: n }, (_, i) => sqrt(25 + 24 * cos(i * 15 * G))), P = placar(v, val.map((x, i) => `${i * 15}°  →  R = ${x.toFixed(1).replace('.', ',')}`), .34, RES, 8); let b = v3(1, 0, 0), r = v3(1, 0, 0);
  v.ponto('a', () => O.clone().add(v3(1.55, -.5, 0))); v.ponto('b', () => O.clone().add(b)); v.ponto('r', () => O.clone().addScaledVector(r, .8)); v.malha(new THREE.SphereGeometry(.09, 24, 16), { cor: '#ffffff', luz: .8, contorno: .4, relevo: 0 }, { em: [O.x, O.y, O.z] });
  return t => { C.passo(t); const w = (1 - cos(t * .25)) / 2 * PI; const a = v3(4 * k, 0, 0); b = v3(cos(w) * 3 * k, sin(w) * 3 * k, 0); r = a.clone().add(b); A(O, a); B(O, b); S(O.clone().add(v3(0, 0, .04)), r); L(0, O.clone().add(a), O.clone().add(r)); L(1, O.clone().add(b), O.clone().add(r)); P(floor(w / PI * 12 + .5), v3(6.2, .0, 0)); };
};
/** A corda puxa para a frente e para cima ao mesmo tempo. */
const decompoe: Lugar = v => {
  const C = campo(v, Y, 13, true, 'arvore'), T = v.grupoVazio(), w = 36.87 * G, k = .019; encosta(criatura(v, 'tronco-serrado', 1.75, { pai: T, gira: [0, .12, PI / 2] }, { relevo: .1, contorno: .3 }), Y - .02); const F = vetor(v, RES, .055), X = vetor(v, VEL, .045), Z = vetor(v, ACE, .045), L = pontilhado(v, 2, 9, .022, { cor: '#ffffff' }), corda = v.fibras(1, { cor: '#e8dcc0', luz: .2, contorno: .4, relevo: .2, grao: 12 }, .02, 8); letreiros(v, [['37°', 6.45, Y + .82, .3]], .24, '#ffffff', {}, 3); arco(v, v3(5.55, Y + .55, .3), v3(1, 0, 0), v3(cos(w), sin(w), 0), .62, '#ffffff');
  const O = v3(5.55, Y + .55, .3); v.ponto('f', () => O.clone().add(v3(cos(w) * 100 * k * .95, sin(w) * 100 * k * .95, 0))); v.ponto('x', () => O.clone().add(v3(80 * k * .8, -.42, .1))); v.ponto('y', () => O.clone().add(v3(-.4, 60 * k * .95, 0))); return (t, f) => { C.passo(t); const u = min(1, f * 2.2), g = max(0, min(1, f * 2.2 - .5) * 2); T.position.x = 4.7; F(O, v3(cos(w), sin(w), 0).multiplyScalar(100 * k * u)); X(O, v3(80 * k * g, 0, 0)); Z(O, v3(0, 60 * k * g, 0)); const p = O.clone().add(v3(80 * k, 60 * k, 0)); L(0, O.clone().add(v3(80 * k, 0, 0)), p, g); L(1, O.clone().add(v3(0, 60 * k, 0)), p, g); corda.por(0, O, O.clone().add(v3(cos(w) * 5, sin(w) * 5, -.02)), 0); corda.pronto(); };
};
/** A bola bate e volta com a mesma rapidez: a velocidade não ficou igual, ela inverteu. */
const parede: Lugar = v => {
  const C = campo(v, Y, 13, true, 'arvore'), B = v.grupoVazio(); v.malha(caixa(.4, 2.5, 2.4, .03, 20), { cor: '#b4694a', mancha: '#8a4a34', manchas: .5, relevo: .15, grao: 6, contorno: .3, borda: '#ffe0d0', pinta: 'vec2 q = vec2(vP.z * 2.2, vP.y * 4.4); q.x += .5 * step(.5, fract(q.y * .5)); vec2 e = abs(fract(q) - .5); cor = mix(cor, vec3(.78, .72, .66), smoothstep(.44, .47, max(e.x, e.y)));' }, { em: [8.1, Y + 1.25, -.3] }); B.add(corpo(v, 'basquete', .8, [0, -.24, 0])); const I = vetor(v, VEL, .045), F = vetor(v, ACE, .045), D = vetor(v, RES, .055), m = vetor(v, '#ffffff', .03); letreiros(v, [['antes', 4.15, -.02, 0], ['depois', 4.15, -.48, 0], ['Δv', 4.3, -.94, 0]], .25, '#ffffff', {}, 4);
  v.ponto('i', () => v3(6.55, -.02, 0)); v.ponto('d', () => v3(7.15, -.94, 0)); v.ponto('b', () => v3(B.position.x, B.position.y + .3, 0)); return t => { C.passo(t); const u = (t % 5) / 5, s = u < .5 ? u * 2 : 2 - u * 2; B.position.set(4.5 + 3.12 * s, Y + .75 + .35 * sin(PI * s), 0); B.rotation.z = -s * 5; m(v3(B.position.x, B.position.y, .35), v3(u < .5 ? .75 : -.75, 0, 0)); I(v3(5.9, -.02, 0), v3(.95, 0, 0)); F(v3(5.9, -.48, 0), v3(-.95, 0, 0)); D(v3(6.85, -.94, 0), v3(-1.9, 0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const vetores: Mergulho = {
  id: 'summary-fisica-grandezas-fisicas-e-operacoes-com-vetores', materia: 'fisica', orgaos: ['aviao', 'termometro', 'lancha', 'trator', 'tronco-serrado', 'basquete', 'arvore'], nome: 'Quando o número não basta',
  atos: [
    { trilho: 'Dois tipos', quando: 'A 10 mil metros', onde: 'Do lado de fora do avião', titulo: ['O frio é um número.', 'A velocidade, não.'], tom: 'ceu', lugar: aviao, dura: 12,
      texto: '"Faz −50 °C" diz tudo sobre a temperatura: ela é grandeza escalar, um número com unidade. "A 800 km/h" não diz para onde o avião vai. Velocidade é grandeza vetorial. Precisa de módulo, que é o tamanho da seta, de direção, que é a reta, e de sentido, que é a ponta.',
      gancho: 'E como se somam duas setas?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Módulo', em: 'mod', d: 4, nota: 'O comprimento da seta: 800 km/h. Nunca é negativo.' }, { t: 'Direção', em: 'dir', d: 4, nota: 'A reta em que a seta está. Uma direção tem dois sentidos.' }, { t: 'Sentido', em: 'sen', d: 4, nota: 'Para que lado da reta: é o que a ponta mostra.' }, { t: 'Escalar', em: 't', d: 4, nota: 'Temperatura, massa e tempo: basta o número com a unidade.' }],
      previsao: { pergunta: 'Forças de 4 e de 3, em ângulo reto, somam…', opcoes: ['7', '5'], certa: 1, porque: 'Pitágoras: 4² + 3² = 25, e a raiz é 5. Setas não somam como números.' } },
    { trilho: 'O paralelogramo', quando: 'Com dois tratores puxando', onde: 'Num canal', titulo: ['Quatro mais três', 'dá cinco.'], tom: 'campo', lugar: cordas, dura: 12,
      texto: 'Cada trator puxa o barco para a sua margem, com forças de módulo 4 e 3, em ângulo reto. O barco não vai para nenhuma das duas: segue pelo meio do canal. Desenhe uma paralela a cada seta pela ponta da outra. A soma é a diagonal que sai da mesma origem: 5.',
      gancho: 'E se o ângulo mudar?', planos: deCima(56), retrato: .7,
      rotulos: [{ t: 'Força A', em: 'a', d: 4, nota: 'Módulo 4, para a margem de cima. Forma 90° com a outra.' }, { t: 'Força B', em: 'b', d: 4, nota: 'Módulo 3, para a margem de baixo. As duas setas saem da proa.' }, { t: 'Resultante', em: 'r', d: 4, nota: 'Substitui as duas: o barco se move como se só ela existisse.' }] },
    { trilho: 'O ângulo', quando: 'De 0° a 180°', onde: 'Entre as mesmas duas setas', titulo: ['O tamanho não mudou.', 'A soma, sim.'], tom: 'noite', lugar: abre, dura: 12,
      texto: 'As setas valem sempre 4 e 3. Juntas, no mesmo sentido, somam 7. Opostas, sobra 1. No meio do caminho, vale R² = A² + B² + 2AB·cos θ. A 90° o cosseno zera e resta Pitágoras. Nenhum ângulo faz a soma passar de 7 nem ficar abaixo de 1.',
      gancho: 'E dá para fazer o contrário?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Vetor fixo', em: 'a', d: 4, nota: 'Módulo 4. Ele fica parado enquanto o outro gira.' }, { t: 'Vetor que gira', em: 'b', d: 4, nota: 'Módulo 3 o tempo todo, só a direção dele muda.' }, { t: 'Soma', em: 'r', d: 4, nota: 'Encolhe à medida que as duas setas se afastam.' }] },
    { trilho: 'Decompor', quando: 'Puxando a 37°', onde: 'Na corda presa ao tronco', titulo: ['Uma força.', 'Dois serviços.'], tom: 'tarde', lugar: decompoe, dura: 10,
      texto: 'A corda puxa com 100 N, inclinada 37°. Parte da força arrasta o tronco e parte o alivia do chão. A componente encostada no ângulo leva o cosseno: 100 × 0,8 = 80 N. A oposta leva o seno: 100 × 0,6 = 60 N. Decompor troca uma seta torta por duas retas.',
      gancho: 'E subtrair duas setas?', planos: plano, retrato: .8,
      rotulos: [{ t: 'F = 100 N', em: 'f', d: 4, nota: 'As componentes substituem a força. Não se somam a ela.' }, { t: 'F·cos 37° = 80 N', em: 'x', d: 4, nota: 'Adjacente ao ângulo: é a que arrasta o tronco.' }, { t: 'F·sen 37° = 60 N', em: 'y', d: 4, nota: 'Oposta ao ângulo: puxa para cima e alivia o apoio.' }],
      previsao: { pergunta: 'Uma bola bate a 10 m/s e volta a 10 m/s. A variação da velocidade é…', opcoes: ['zero', '20 m/s'], certa: 1, porque: 'O sentido inverteu: 10 menos (−10) dá 20.' } },
    { trilho: 'Subtrair', quando: 'No instante da batida', onde: 'Contra o muro', titulo: ['Mesma rapidez.', 'Outra velocidade.'], tom: 'aurora', lugar: parede, dura: 10,
      texto: 'A bola chega a 10 m/s e volta a 10 m/s. O módulo é o mesmo, mas a seta virou. Para subtrair, some o oposto: Δv = v₂ + (−v₁). As duas setas apontam para trás, e a variação tem módulo 20 m/s. É essa variação que revela a força do muro.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Velocidade antes', em: 'i', d: 4, nota: 'Aponta para o muro, com 10 m/s de módulo.' }, { t: 'Variação: 20 m/s', em: 'd', d: 4, nota: 'Aponta para longe do muro, como a força que a bola recebeu.' }] },
  ],
  fecho: 'Vetor tem tamanho, direção e sentido. Por isso 4 e 3 podem somar 7, 5 ou 1.',
};
