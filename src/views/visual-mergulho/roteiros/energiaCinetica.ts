import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { astro, estrelas } from '../pecasOrbita';
import { campo, corpo, cota, estrada, placar, RES, roda, VEL, vetor } from '../pecasMecanica';
import { ALTO, ATRITO, caixote, CORDA, PESO, tabua, TRACAO } from '../pecasForca';
import { CINETICA, colunas } from '../pecasTrabalho';

const { cos, sin, PI, min, max } = Math, Y = -2.55;

/** O que a força entrega aparece, joule por joule, como movimento. */
const entrega: Lugar = v => {
  chao(v, Y - .5, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), T = tabua(v, 3.6, 1.3, .12), K = caixote(v, .85), F = vetor(v, TRACAO, .055), V = vetor(v, VEL, .05), c = v.fibras(1, CORDA, .018, 8), C = colunas(v, [TRACAO, CINETICA], [7.65, Y + .1, .1], 1.9, .6, .38); T.position.set(3.55, Y, 0); let x = 4.1; v.ponto('w', () => C.topo(0)); v.ponto('k', () => C.topo(1)); v.ponto('x', () => v3(x - .1, Y + 1.0, .1));
  return t => { po(t); const s = min(1, ((t + 3.6) % 5) / 3.4), u = s * s; x = 4.1 + 2.05 * u; K.position.set(x, Y, 0); const p = v3(x + .42, Y + .3, .1); F(p, v3(1.0, 0, 0)); c.por(0, p, p.clone().add(v3(1.2, 0, 0)), 0); c.pronto(); V(v3(x - .2, Y + ALTO * .85 + .16, .1), v3(1.1 * s, 0, 0)); C.poe(0, u * .95); C.poe(1, u * .95); };
};
/** Dobrar a velocidade quadruplica a energia. */
const quadrado: Lugar = v => {
  const C = campo(v, -2.75, 13), y = -2.75; estrada(v, y, 0, 3, 2); const A = corpo(v, 'carro', 1.7), B = corpo(v, 'carro', 1.7, [0, 0, 0], { cor: '#8ab4ff' }), V = [vetor(v, VEL, .045), vetor(v, VEL, .045)], K = colunas(v, [CINETICA, CINETICA], [7.45, -1.35, -.9], 1.75, .62, .4); let xa = 4, xb = 4; v.ponto('um', () => K.topo(0)); v.ponto('quatro', () => K.topo(1)); v.ponto('b', () => v3(xb, y + .75, .75));
  return t => { C.passo(t); xa = 3.9 + ((t * .42 + .9) % 2.6); xb = 3.7 + ((t * .84 + 1.6) % 4.4); A.position.set(xa, y, -.75); B.position.set(xb, y, .75); V[0](v3(xa, y + .72, -.75), v3(.5, 0, 0)); V[1](v3(xb - .2, y + .72, .75), v3(1.0, 0, 0)); K.poe(0, .24); K.poe(1, .96); };
};
/** Mesmo freio: o dobro da velocidade gasta quatro vezes a pista. */
const freada: Lugar = v => {
  const C = campo(v, -2.75, 13), y = -2.75; estrada(v, y, 0, 3, 2); const x0 = 4.1, L = .92, A = corpo(v, 'carro', 1.05), B = corpo(v, 'carro', 1.05, [0, 0, 0], { cor: '#8ab4ff' }), q = [cota(v, RES), cota(v, RES)], m = v.muitas(new THREE.PlaneGeometry(1, .07).rotateX(-PI / 2), { cor: '#15161a', opaco: .8, contorno: 0, relevo: 0 }, 4, () => {}), o = new THREE.Object3D(), d = [L, L * 4], T = 4.2; letreiros(v, [['10 m', x0 + L / 2 + .5, y + .85, -.75], ['40 m', x0 + 2.4, y - .02, 1.75]], .26, RES, {}, 3); let X = [x0, x0]; v.ponto('a', () => v3(X[0], y + .5, -.75)); v.ponto('b', () => v3(X[1], y + .5, .75));
  return t => { C.passo(t); const s = (t + 3.4) % 6.2; X = d.map((D, i) => { const Tp = T * (i ? 1 : .5), k = min(1, s / Tp); return x0 + D * (2 * k - k * k); }); A.position.set(X[0], y, -.75); B.position.set(X[1], y, .75); X.forEach((x, i) => { const z = i ? .75 : -.75; q[i](v3(x0, y + .03, z + .5), v3(max(x0 + .02, x), y + .03, z + .5), v3(0, 0, 1)); [-1, 1].forEach((k, j) => { const w = max(.001, x - x0); o.position.set(x0 + w / 2, y + .012, z + k * .16); o.scale.set(w, 1, 1); o.updateMatrix(); m.setMatrixAt(i * 2 + j, o.matrix); }); }); m.instanceMatrix.needsUpdate = true; };
};
/** Some os trabalhos de todas as forças: o que sobra é o que o corpo ganhou. */
const soma: Lugar = v => {
  chao(v, Y - .5, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), T = tabua(v, 3.0, 1.3, .12), K = caixote(v, .8), F = [vetor(v, TRACAO, .05), vetor(v, ATRITO, .05)], C = colunas(v, [TRACAO, ATRITO, CINETICA], [6.85, Y + .8, .1], 1.55, .6, .38, { vidro: false }), P = placar(v, ['+400', '−150', '+250'], .24, '#ffffff', 3), P2 = placar(v, ['−150'], .24, '#ffffff', 3), P3 = placar(v, ['+250'], .24, '#ffffff', 3); T.position.set(3.5, Y, 0); v.malha(new THREE.BoxGeometry(1.9, .03, .34), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0 }, { em: [7.45, Y + .8, .1] }); let x = 4; v.ponto('t', () => C.topo(0, .3)); v.ponto('k', () => C.topo(2, .3)); v.ponto('at', () => v3(x - .75, Y + .1, .5));
  return t => { po(t); const s = min(1, ((t + 3.4) % 5) / 3), u = s * s; x = 4.0 + 1.5 * u; K.position.set(x, Y, 0); F[0](v3(x + .4, Y + .28, .1), v3(1.0, 0, 0)); F[1](v3(x - .35, Y + .05, .5), v3(-.4, 0, 0)); C.poe(0, u); C.poe(1, -.375 * u); C.poe(2, .625 * u); const z = .35; P(0, v3(6.85, Y + .8 + 1.55 * u + .16, z)); P2(0, v3(7.45, Y + .8 - .58 * u - .17, z)); P3(0, v3(8.05, Y + .8 + .97 * u + .16, z)); };
};
/** Na órbita circular a força é sempre perpendicular: vira o rumo, não muda a rapidez. */
const lado: Lugar = v => {
  const po = estrelas(v), O = v3(5.8, -1.25, 0), R = 1.55, T = astro(v, 'terra', 1.35, [O.x, O.y, 0], {}, .3), S = v.grupoVazio(); criatura(v, 'satelite', .8, { pai: S, gira: [0, PI / 2, 0] }, { contorno: .6, borda: '#ffffff', lustro: 1 }); roda(v, R, [O.x, O.y, 0], '#bcd4ff', .01, false); const F = vetor(v, PESO, .045), V = vetor(v, VEL, .045), l = pontilhado(v, 1, 5, .012, { cor: '#ffffff' }), p = v3(), r = v3(), d = v3(); v.ponto('f', () => p.clone().addScaledVector(r, -.45)); v.ponto('v', () => p.clone().addScaledVector(d, .85)); return t => { po(t); T.rotation.y = t * .15; const a = t * .5 + .9; r.set(cos(a), sin(a), 0); d.set(-sin(a), cos(a), 0); p.copy(O).addScaledVector(r, R); S.position.copy(p); S.rotation.z = a; const q = p.clone().setZ(.3); F(q, r.clone().multiplyScalar(-.62)); V(q, d.clone().multiplyScalar(.85)); l(0, q.clone().addScaledVector(r, -.18), q.clone().addScaledVector(r, -.18).addScaledVector(d, .18)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const energiaCinetica: Mergulho = {
  id: 'summary-fisica-trabalho-e-energia-teorema-da-energia-cinetica', materia: 'fisica', orgaos: ['caixa', 'carro', 'terra', 'satelite', 'arvore'], nome: 'O trabalho vira embalo',
  atos: [
    { trilho: 'A entrega', quando: 'Durante o puxão', onde: 'Num caixote sem atrito', titulo: ['Entra trabalho.', 'Sai movimento.'], tom: 'bancada', lugar: entrega, dura: 9,
      texto: 'Todo corpo em movimento carrega energia cinética: Ec = mv²/2. De onde ela vem? Do trabalho da resultante. As duas colunas sobem juntas porque são a mesma conta: τ = Ec final − Ec inicial. Esse é o teorema da energia cinética. Ele não pergunta quanto tempo levou.',
      gancho: 'E se a velocidade dobrar?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Trabalho', em: 'w', d: 4, nota: 'Cresce com cada centímetro que o caixote percorre.' }, { t: 'Energia cinética', em: 'k', d: 4, nota: 'Sobe na mesma medida: nada se perdeu no caminho.' }, { t: 'Partiu do zero', em: 'x', d: 4, nota: 'Se já viesse andando, desconte a energia que tinha.' }],
      previsao: { pergunta: 'Com o dobro da velocidade, a energia cinética fica…', opcoes: ['o dobro', 'quatro vezes maior'], certa: 1, porque: 'A velocidade entra ao quadrado: 2² = 4.' } },
    { trilho: 'O quadrado', quando: 'A 36 e a 72 km/h', onde: 'Em dois carros iguais', titulo: ['O dobro de pressa.', 'Quatro vezes a energia.'], tom: 'ceu', lugar: quadrado, dura: 9,
      texto: 'O carro vermelho, de 1000 kg, vai a 10 m/s: 1000 × 100 ÷ 2 = 50 mil joules. O azul, a 20 m/s: 1000 × 400 ÷ 2 = 200 mil. A massa entra uma vez, a velocidade entra ao quadrado. Dobrar a carga dobra a energia. Dobrar a velocidade quadruplica.',
      gancho: 'Isso muda a freada?', planos: plano, retrato: .6,
      rotulos: [{ t: '50 mil J', em: 'um', d: 4, nota: '36 km/h são 10 m/s. Converta antes de elevar ao quadrado.' }, { t: '200 mil J', em: 'quatro', d: 4, nota: 'O mesmo carro, com o dobro da velocidade.' }] },
    { trilho: 'A freada', quando: 'Pisando igual', onde: 'Na mesma estrada', titulo: ['Quatro vezes a energia.', 'Quatro vezes a pista.'], tom: 'tarde', lugar: freada, dura: 9,
      texto: 'Para parar, o atrito precisa tirar toda a energia: F·d = mv²/2. A força do freio é a mesma nos dois. Quem tem quatro vezes a energia precisa de quatro vezes a distância. A 10 m/s, 10 metros. A 20 m/s, 40. A massa some da conta: carro cheio ou vazio, com o mesmo μ, para igual.',
      gancho: 'E se houver mais de uma força?', planos: plano, retrato: .8,
      rotulos: [{ t: '36 km/h', em: 'a', d: 4, nota: 'Com desaceleração de 5 m/s², para em 10 metros.' }, { t: '72 km/h', em: 'b', d: 4, nota: 'Ainda faltam 30 metros quando o vermelho já parou.' }] },
    { trilho: 'A soma', quando: 'Com tração e atrito', onde: 'No mesmo trecho', titulo: ['Junte todos.', 'O saldo é o embalo.'], tom: 'aurora', lugar: soma, dura: 9,
      texto: 'A tração entrega 400 J, o atrito tira 150, peso e normal não fazem nada. O saldo, 250 J, é o que o caixote de 20 kg ganhou: 250 = 20v²/2, e v = 5 m/s. Usar só os 400 J daria velocidade demais. O teorema pede o trabalho total, com os sinais.',
      gancho: 'Existe força que nunca muda o embalo?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Tração', em: 't', d: 4, nota: 'Trabalho positivo: energia que entra no caixote.' }, { t: 'Saldo de 250 J', em: 'k', d: 4, nota: '400 − 150. É isto que vira energia cinética.' }, { t: 'Atrito', em: 'at', d: 4, nota: 'Contra o movimento: tira 150 J no caminho.' }],
      previsao: { pergunta: 'A gravidade faz trabalho num satélite em órbita circular?', opcoes: ['sim, o tempo todo', 'não'], certa: 1, porque: 'A força é sempre perpendicular à velocidade.' } },
    { trilho: 'De lado', quando: 'A volta inteira', onde: 'Numa órbita circular', titulo: ['Ela só vira.', 'A rapidez não muda.'], tom: 'noite', lugar: lado, dura: 12,
      texto: 'A gravidade puxa o satélite para o centro e a velocidade é tangente: 90° o tempo todo. Trabalho zero, energia cinética constante, mesma rapidez a volta inteira. A força existe e é grande, mas só muda o rumo. O mesmo vale para a normal num trilho e para a força magnética.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Gravidade', em: 'f', d: 4, nota: 'É a resultante centrípeta: para o centro, sempre.' }, { t: 'Velocidade', em: 'v', d: 4, nota: 'Muda de direção o tempo todo, sem mudar de tamanho.' }] },
  ],
  fecho: 'Sem tempo no enunciado, pense em energia: o trabalho total é o que mudou em mv²/2.',
};
