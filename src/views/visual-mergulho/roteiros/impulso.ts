import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { campo, corpo, estrada, grafico, placar, RES, VEL, vetor, volta } from '../pecasMecanica';
import { NORMAL, PESO, TRACAO } from '../pecasForca';

const { sin, PI, min, max, exp, abs } = Math, Y = -2.75;

/** Mil quilos a 2 m/s ou duzentos a 10: a mesma quantidade de movimento. */
const quantidade: Lugar = v => {
  const C = campo(v, Y, 13), z = [-.75, .75]; estrada(v, Y, 0, 3, 2); const A = corpo(v, 'carro', 2.2, [0, Y, z[0]]), B = corpo(v, 'moto', 1.2, [0, Y, z[1]]), V = [vetor(v, VEL, .045), vetor(v, VEL, .045)], Q = [vetor(v, RES, .06), vetor(v, RES, .06)], X = [5, 5]; letreiros(v, [['1000 kg × 2 m/s', 5.9, -.35, -1.2], ['200 kg × 10 m/s', 5.75, Y - .12, 1.75]], .24, '#ffffff', {}, 8); v.ponto('a', () => v3(X[0], Y + .85, z[0])); v.ponto('b', () => v3(X[1], Y + .75, z[1])); return t => { C.passo(t); X[0] = 5.2 + ((t + 2) % 8) * .2; X[1] = 4.0 + ((t + 2.2) % 4.2) * 1.0; A.position.x = X[0]; B.position.x = X[1]; [[.22, 1.15], [1.1, .95]].forEach(([l, h], i) => { V[i](v3(X[i] - .1, Y + h, z[i]), v3(l, 0, 0)); Q[i](v3(X[i] - .1, Y + h + .22, z[i]), v3(.75, 0, 0)); }); };
};
/** O chute: 10 N·s em um centésimo de segundo. */
const chute: Lugar = v => {
  const C = campo(v, Y, 9), B = corpo(v, 'futebol', .75), F = vetor(v, TRACAO, .06), V = vetor(v, VEL, .05), f = (x: number) => x > 0 && x < 10 ? 1600 * sin(x / 10 * PI) : 0, G = grafico(v, { em: [5.0, -1.6, 0], w: 2.5, h: 1.3, T: 12, Y: [0, 1800], nomes: ['t (ms)', 'F (N)'], curvas: [{ f, cor: TRACAO, area: true }], marcas: [['10', 10, -170], ['1600', -1.6, 1600]] }); let x = 4; v.ponto('area', () => v3(G.px(5), G.py(560), .06)); v.ponto('v', () => v3(x + .1, Y + .55, .3)); return t => { C.passo(t); const s = (t + 2.6) % 6, u = min(1, max(0, s - 1) / 1.4), d = max(0, s - 2.4); x = 4.1 + .12 * u + min(5, d * 2.1); B.position.set(x, Y, .5); B.rotation.z = -d * 5; G.poe(12 * u * .9); F(v3(3.4, Y + .22, .5), v3(u > 0 && u < 1 ? .08 + .42 * f(12 * u * .9) / 1600 : 0, 0, 0)); V(v3(x - .1, Y + .62, .5), v3(d > 0 && x < 8 ? .9 : 0, 0, 0)); };
};
/** A mesma mudança de velocidade, com e sem tempo para acontecer. */
const batida: Lugar = v => {
  const po = poeira(v, 110, '#ffe8d0', .018); chao(v, Y - .3, '#4c5058', '#2e3238'); const f = (T: number, A: number) => (x: number) => x < T ? A * sin(x / T * PI) : 0, G = grafico(v, { em: [4.25, -2.35, 0], w: 3.4, h: 2.15, T: 120, Y: [0, 60], nomes: ['t (ms)', 'F (kN)'], curvas: [{ f: f(20, 52.5), cor: PESO, area: true }, { f: f(100, 10.5), cor: NORMAL, area: true }], marcas: [['20', 20, -5], ['100', 100, -5], ['52', -5, 52], ['10', -5, 10.5]] }); v.ponto('sem', () => v3(G.px(11), G.py(49), .05)); v.ponto('com', () => v3(G.px(62), G.py(10.5), .05)); return t => { po(t); G.poe(120 * volta(t + 2, 11, .3)); };
};
/** O mesmo ovo, a mesma queda: chão duro e almofada. */
const ovos: Lugar = v => {
  chao(v, Y - .2, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), X = [4.7, 7.1], E = X.map(x => { const g = v.grupoVazio({ em: [x, 0, 0] }); encosta(criatura(v, 'ovo', .62, { pai: g }, { contorno: .4, borda: '#ffffff', lustro: .7 }), 0); return g; }), alm = v.malha(new THREE.SphereGeometry(.85, 70, 44).scale(1, .42, .85), { cor: '#8ab4e0', mancha: '#6a94c4', manchas: .5, relevo: .12, grao: 9, contorno: .4, borda: '#ffffff', lustro: .2 }, { em: [X[1], Y + .16, 0] }); v.malha(new THREE.BoxGeometry(1.7, .14, 1.3), { cor: '#8a929e', mancha: '#5c6470', manchas: .6, relevo: .2, grao: 6, contorno: .3 }, { em: [X[0], Y - .07, 0] });
  const cacos = v.muitas(new THREE.SphereGeometry(.2, 14, 8, 0, 1.3, .5, 1.0), { cor: '#f0dcc4', contorno: .4, borda: '#ffffff', lustro: .6, relevo: 0, lado: THREE.DoubleSide }, 9, () => {}), gema = v.malha(new THREE.SphereGeometry(.2, 40, 24).scale(1, .4, 1), { cor: '#ffb21a', lustro: 1.6, contorno: .3, relevo: 0 }), clara = v.malha(new THREE.SphereGeometry(.42, 50, 20).scale(1, .06, .8), { cor: '#f4f0e0', opaco: .6, lustro: 1.6, contorno: .6, relevo: 0 }), F = [vetor(v, PESO, .055), vetor(v, NORMAL, .055)], o = new THREE.Object3D(); v.ponto('d', () => v3(X[0], Y + .35, .3)); v.ponto('m', () => v3(X[1], Y + .95, .3));
  return t => { po(t); const s = (t + 3.3) % 6, tq = .9, q = min(1, s / tq), h = 2.0 * (1 - q * q), d = max(0, s - tq), quebra = d > 0; E[0].visible = !quebra; E[0].position.y = Y + h; const afunda = quebra ? .26 * (1 - exp(-d * 7)) : 0; E[1].position.y = Y + .5 - afunda + h * .76; alm.scale.y = 1 - afunda * .9; const k = quebra ? min(1, d * 5) : .0001; cacos.visible = gema.visible = clara.visible = quebra; for (let i = 0; i < 9; i++) { const w = i * 2.4; o.position.set(X[0] + sin(w) * .42 * k, Y + .05 + .2 * k * (1 - k), Math.cos(w) * .32 * k); o.rotation.set(w, w * 2, i); o.updateMatrix(); cacos.setMatrixAt(i, o.matrix); } cacos.instanceMatrix.needsUpdate = true; gema.position.set(X[0] + .06, Y + .06, .1); clara.position.set(X[0], Y + .02, .05); clara.scale.setScalar(k); const p = quebra ? exp(-abs(d - .1) * 1.2) : 0; F[0](v3(X[0] - .75, Y + .02, .3), v3(0, quebra ? .3 + 1.2 * p : 0, 0)); F[1](v3(X[1] - 1.0, Y + .3, .3), v3(0, quebra ? .32 : 0, 0)); };
};
/** Grudar tira a velocidade; quicar tira e devolve ao contrário. */
const quique: Lugar = v => {
  chao(v, Y - .2, '#4c5058', '#2e3238'); const po = poeira(v, 110, '#ffe8d0', .018), y = [-.65, -2.0]; v.malha(new THREE.BoxGeometry(.4, 3.4, 1.4, 2, 12, 6), { cor: '#a8553c', mancha: '#7a3a28', manchas: .5, relevo: .25, grao: 5, contorno: .25, pinta: 'float l = floor(vP.y * 5.); float m = step(.06, fract(vP.y * 5.)) * step(.03, fract((vP.z + vP.x) * 2.2 + mod(l, 2.) * .5)); cor = mix(vec3(.62, .58, .54), cor, m);' }, { em: [8.35, -1.3, 0] }); const B = corpo(v, 'basquete', .6), M = v.malha(new THREE.SphereGeometry(.2, 40, 30), { cor: '#7a5a3a', mancha: '#5a3e26', manchas: .8, relevo: .5, grao: 6, contorno: .3 }), V = [vetor(v, VEL, .045), vetor(v, VEL, .045)], J = [vetor(v, RES, .06), vetor(v, RES, .06)], P = [placar(v, ['Δp = 2mv'], .28, RES, 6), placar(v, ['Δp = mv'], .28, RES, 6)]; const xb = [0, 0]; v.ponto('q', () => v3(xb[0], y[0] + .22, .2)); v.ponto('g', () => v3(xb[1], y[1] + .2, .2));
  return t => { po(t); const s = (t + 3.4) % 7, T = 2, v0 = 1.75, xi = 7.92; xb[0] = s < T ? xi - (T - s) * v0 : max(4.4, xi - (s - T) * v0); xb[1] = min(xi + .08, xi - (T - s) * v0); B.position.set(xb[0], y[0] - .17, 0); B.rotation.z = (s < T ? -1 : 1) * s * 3; const e = s > T ? min(1, (s - T) * 9) : 0; M.position.set(xb[1], y[1], 0); M.scale.set(1 - .45 * e, 1 + .3 * e, 1 + .3 * e); V[0](v3(xb[0], y[0] + .42, .1), v3(s < T ? .6 : -.6, 0, 0)); V[1](v3(xb[1] - .2, y[1] + .42, .1), v3(s < T ? .6 : 0, 0, 0)); const k = s > T ? 1 : 0; J[0](v3(7.6, y[0] - .42, .3), v3(-1.3 * k, 0, 0)); J[1](v3(7.6, y[1] - .42, .3), v3(-.65 * k, 0, 0)); P[0](0, v3(5.45, y[0] - .42, .2), k || .0001); P[1](0, v3(6.1, y[1] - .42, .2), k || .0001); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const impulso: Mergulho = {
  id: 'summary-fisica-impulso-e-quantidade-de-movimento', materia: 'fisica', orgaos: ['carro', 'moto', 'futebol', 'ovo', 'basquete', 'arvore'], nome: 'O tempo que a força tem',
  atos: [
    { trilho: 'O embalo', quando: 'No mesmo instante', onde: 'Num carro e numa moto', titulo: ['Pesado e lento.', 'Leve e veloz. Empate.'], tom: 'campo', lugar: quantidade, dura: 9,
      texto: 'Quantidade de movimento é massa vezes velocidade: Q = m·v. O carro de 1000 kg a 2 m/s tem 2000 kg·m/s. A moto de 200 kg a 10 m/s, também. Dão o mesmo trabalho para parar no mesmo tempo. É um vetor, com a direção e o sentido da velocidade.',
      gancho: 'E como se muda essa quantidade?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Q = 2000 kg·m/s', em: 'a', d: 4, nota: 'Muita massa e pouca velocidade. A seta amarela é Q.' }, { t: 'A mesma Q', em: 'b', d: 4, nota: 'Cinco vezes menos massa, cinco vezes mais velocidade.' }] },
    { trilho: 'O chute', quando: 'Em um centésimo', onde: 'Entre o pé e a bola', titulo: ['Força vezes tempo', 'vira velocidade.'], tom: 'ceu', lugar: chute, dura: 9,
      texto: 'O impulso é o efeito da força ao longo do tempo, e é igual à variação de Q. A bola de 0,4 kg sai do zero a 25 m/s: ganhou 10 N·s. Como o pé encosta só 10 milésimos de segundo, a força média é de 1000 N. No gráfico, o impulso é a área embaixo da curva.',
      gancho: 'E se o tempo aumentar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Área = 10 N·s', em: 'area', d: 4, nota: 'Vale para qualquer formato de curva, até para força variável.' }, { t: 'Sai a 25 m/s', em: 'v', d: 4, nota: 'São 10 N·s divididos por 0,4 kg: dá 25 m/s.' }],
      previsao: { pergunta: 'O airbag protege porque diminui…', opcoes: ['a variação de velocidade', 'a força'], certa: 1, porque: 'A variação é a mesma: você para do mesmo jeito. O tempo é que aumenta.' } },
    { trilho: 'O airbag', quando: 'De 20 a 100 milésimos', onde: 'Na mesma batida', titulo: ['A mesma área.', 'Um quinto do pico.'], tom: 'noite', lugar: batida, dura: 11,
      texto: 'Nas duas curvas a pessoa para, e o impulso é o mesmo: áreas iguais. Contra o painel, tudo acontece em 20 milésimos, e a força chega a 52 mil newtons. Com o airbag, em 100 milésimos, o pico cai para um quinto. Cinto, capacete e lataria que amassa fazem a mesma coisa.',
      gancho: 'Dá para ver isso em casa?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sem airbag', em: 'sem', d: 4, nota: 'Curto e altíssimo: é o pico que quebra os ossos.' }, { t: 'Com airbag', em: 'com', d: 4, nota: 'Cinco vezes o tempo, e só um quinto da força.' }] },
    { trilho: 'O ovo', quando: 'Na mesma queda', onde: 'No piso e na almofada', titulo: ['Chegam iguais.', 'Param diferente.'], tom: 'bancada', lugar: ovos, dura: 8,
      texto: 'Os dois ovos caem da mesma altura e chegam com a mesma velocidade. A variação de Q é idêntica. O piso para o ovo num instante, e a força passa do que a casca aguenta. A almofada afunda, gasta mais tempo, e a força fica pequena. Por isso você dobra os joelhos ao pular.',
      gancho: 'E quando a bola volta?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Parada brusca', em: 'd', d: 4, nota: 'Pouco tempo pede muita força para o mesmo impulso.' }, { t: 'Parada lenta', em: 'm', d: 4, nota: 'O mesmo impulso repartido num tempo maior.' }],
      previsao: { pergunta: 'Recebe mais impulso da parede a bola que…', opcoes: ['gruda', 'quica'], certa: 1, porque: 'Ela precisa parar e ainda ganhar velocidade para trás.' } },
    { trilho: 'O quique', quando: 'Antes e depois', onde: 'Contra o muro', titulo: ['Parar conta uma vez.', 'Voltar conta duas.'], tom: 'tarde', lugar: quique, dura: 9,
      texto: 'O barro chega com mv e fica: a variação é mv. A bola chega com mv e volta com −mv: a variação é 2mv, o dobro. Subtrair os módulos daria zero, e a parede não teria feito nada. É vetor: escolha um sentido positivo e ponha o sinal antes de fazer a conta.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Quica', em: 'q', d: 4, nota: 'Mesma rapidez, sentido trocado: −mv − mv = −2mv.' }, { t: 'Gruda', em: 'g', d: 4, nota: 'A velocidade final é zero, e 0 − mv = −mv.' }] },
  ],
  fecho: 'Impulso é a mudança de Q. Se ela já está decidida, dê tempo e a força encolhe.',
};
