import type { Lugar, Mergulho } from '../tipos';
import * as THREE from 'three';
import { mistura, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { TA, TB, TC, circulo, no3, polar, poligono, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
/** Pizza redonda vista de frente, com diâmetro `d`. */
function pizza(v: Parameters<Lugar>[0], d: number, c: P2, z = -.2) { const g = v.grupoVazio({ em: [c[0], c[1], z] }), k = v.grupoVazio({ pai: g }); criatura(v, 'pizza', d, { pai: k, gira: [PI / 2, 0, 0] }, { relevo: .02, contorno: .3, lustro: .6 }); g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(k), s = b.getSize(v3()), m = b.getCenter(v3()).sub(g.position), e = d / Math.max(s.x, s.y); k.scale.setScalar(e); k.position.copy(m).multiplyScalar(-e); return g; }

const fatias: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), N = 16, r = 1.12, w = 2 * PI / N, S = Array.from({ length: N }, (_, i) => setor(v, i % 2 ? TA : TC, { opaco: .75, n: 8, z: .05 + i * .001 })), c: P2 = [5.9, -1.15], C = cota(v, ['πr'], '#ffffff', .28, 3), R = varetas(v, 1, '#ffffff', .026), T = placar(v, ['um círculo', 'quase um retângulo: πr × r'], .28, '#ffffff', 14); let k = 0; const L = PI * r, x0 = c[0] - L / 2; v.ponto('a', () => no3([mistura(c[0], x0 + L * .5, k), c[1] + (k > .5 ? r / 2 : r * .7)], .1)); v.ponto('r', () => no3(k > .5 ? [x0 + L + .05, c[1]] : [c[0] + r * .5, c[1]], .1)); v.ponto('b', () => no3(k > .5 ? [x0 + .5, c[1] - r / 2] : [c[0] - r, c[1]], .1));
  return t => { po(t); const u = fase(t, 11, .7); k = trecho(u, .1, .4) - trecho(u, .9, 1); S.forEach((f, i) => { const cima = i % 2 === 0, a0 = i * w, j = i / 2, px = x0 + (floor(j) + (cima ? .5 : 1)) * (L / (N / 2)), py = cima ? c[1] - r / 2 : c[1] + r / 2, a1 = (cima ? PI / 2 : -PI / 2) - w / 2; let d = a1 - a0; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; const a = a0 + d * k; f([mistura(c[0], px, k), mistura(c[1], py, k) + .5 * sin(PI * k) * (cima ? -.4 : .4)], r, a, a + w); }); C(x0, x0 + L, c[1] - r / 2 - .3, k > .97 ? 0 : -1); R(0, no3([x0 + L + .12, c[1] - r / 2], .1), no3([x0 + L + .12, c[1] + r / 2], .1), k > .97 ? 1 : 0); T(k > .5 ? 1 : 0, v3(c[0], -2.85, .4)); };
};
const dobro: Lugar = v => {
  const po = poeira(v, 120, '#ffe8d0', .015), a: P2 = [4.25, -1.75], b: P2 = [6.7, -1.25], r = .62; pizza(v, 2 * r, a); pizza(v, 4 * r, b); const D = varetas(v, 2, '#ffffff', .026), Q = [0, 1, 2, 3].map(() => setor(v, TB, { opaco: .5, z: .12 })), [T, T2] = ['20 cm', '40 cm'].map(s => placar(v, [s], .26, '#ffffff', 4)), U = placar(v, ['quatro pequenas em uma grande'], .28, '#ffffff', 16); v.ponto('a', () => no3([a[0], a[1] + r])); v.ponto('b', () => no3([b[0] - .7, b[1] + 1])); v.ponto('q', () => no3(polar(b, r * 1.3, -PI / 4), .15));
  return t => { po(t); const u = fase(t, 9, .45) * 5; Q.forEach((q, i) => q(b, 2 * r, i * PI / 2 + .03, (i + 1) * PI / 2 - .03 - (u > i ? 0 : PI / 2 - .061))); D(0, no3([a[0] - r, a[1]], .15), no3([a[0] + r, a[1]], .15)); D(1, no3([b[0] - 2 * r, b[1]], .15), no3([b[0] + 2 * r, b[1]], .15)); T(0, v3(a[0], a[1] - r - .22, .1)); T2(0, v3(b[0], b[1] - 2 * r - .2, .1)); U(0, v3(5.8, -3.1, .3)); };
};
const setorArea: Lugar = v => {
  const po = poeira(v, 120, '#e8f4ff', .015), c: P2 = [5.9, -1.25], r = 1.35; circulo(v, TB, r, c, { opaco: .2 }); const S = setor(v, TA, { opaco: .7 }), W = varetas(v, 12, '#ffffff', .01), X = [60, 90, 120, 180, 270], N = ['1/6', '1/4', '1/3', '1/2', '3/4'], T = placar(v, X.map((a, i) => `${a}°: ${N[i]} da área`), .32, '#ffffff', 11); let a = 60; for (let i = 0; i < 12; i++) W(i, no3(polar(c, r * .92, i * PI / 6), .1), no3(polar(c, r, i * PI / 6), .1)); v.ponto('s', () => no3(polar(c, r * .6, (90 - a / 2) * G), .15)); v.ponto('c', () => no3(c, .15));
  return t => { po(t); const f = fase(t, 20, .24) * 5, i = floor(f), k = trecho(f % 1, .7, 1); a = mistura(X[i], X[(i + 1) % 5], k); S(c, r, (90 - a) * G, 90 * G); T(k > .5 ? (i + 1) % 5 : i, v3(5.9, -3.05, .3)); };
};
const segmento: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), c: P2 = [5.9, -1.75], r = 1.6, w = 100 * G, a0 = PI / 2 - w / 2, a1 = PI / 2 + w / 2, p = polar(c, r, a0), q = polar(c, r, a1), S = setor(v, TC, { opaco: .55, z: .0 }), F = poligono(v, 3, TB, { opaco: .6, z: .08 }), T = placar(v, ['setor − triângulo = segmento'], .28, '#ffffff', 15), A = varetas(v, 24, TA, .03), B = varetas(v, 1, TA, .03); circulo(v, '#ffffff', r * .999, c, { opaco: .03, fio: .008, z: -.06 }); let d = 0; v.ponto('s', () => no3([c[0], c[1] + r * .84], .1)); v.ponto('t', () => no3([c[0], c[1] + r * .35 - d], .1)); v.ponto('k', () => no3([p[0] - .25, p[1]], .1));
  return t => { po(t); const u = fase(t, 9, .25); d = .55 * (trecho(u, .12, .4) - trecho(u, .88, 1)); S(c, r, a0, a1); F([[c[0], c[1] - d], [p[0], p[1] - d], [q[0], q[1] - d]]); for (let i = 0; i < 24; i++) A(i, no3(polar(c, r, a0 + w * i / 24), .1), no3(polar(c, r, a0 + w * (i + 1) / 24), .1)); B(0, no3(p, .1), no3(q, .1)); T(0, v3(5.9, -2.9, .5)); };
};
const coroa: Lugar = v => {
  const po = poeira(v, 120, '#ffe8ff', .015), c: P2 = [5.9, -1.25], R = 1.45, r = R * .6, S = setor(v, TC, { opaco: .6, n: 90, z: 0 }), M = setor(v, '#3a2a58', { opaco: .96, n: 90, z: .05 }), L = varetas(v, 2, TA, .028), T = placar(v, ['25π − 9π = 16π'], .32, '#ffffff', 10); v.ponto('c', () => no3(polar(c, (R + r) / 2, 150 * G), .1)); v.ponto('f', () => no3([c[0], c[1] - r * .5], .5));
  return t => { po(t); const u = fase(t, 9, .3); const k = trecho(u, .1, .35) - trecho(u, .88, 1); S(c, R, 0, 2 * PI - 1e-4); M(c, r, 0, 2 * PI - 1e-4); M.M.position.z = .05 + 1.3 * (1 - k); L(0, no3(c, .12), no3(polar(c, R, 55 * G), .12)); L(1, no3(c, .12), no3(polar(c, r, -8 * G), .12)); T(0, v3(5.9, -3.1, .3)); };
};

export const areaDoCirculo: Mergulho = {
  id: 'summary-matematica-area-do-circulo-e-de-suas-partes', materia: 'matematica', orgaos: ['pizza'], nome: 'O círculo desmontado',
  atos: [
    { trilho: 'As fatias', quando: 'Ao abrir o círculo', onde: 'Em dezesseis pedaços', titulo: ['Corte em fatias.', 'Monte um retângulo.'], tom: 'bancada', lugar: fatias, dura: 11, planos: plano, retrato: .5,
      texto: 'Corte o círculo em fatias e encaixe, uma para cima e outra para baixo. Sai quase um retângulo. A altura é o raio; a base é metade da circunferência, πr, porque metade das fatias fica embaixo. Quanto mais finas, mais reto ele fica. A área é πr × r = πr². O quadrado vem daí: o raio aparece duas vezes.',
      gancho: 'E se o raio dobrar?', rotulos: [{ t: 'Fatias', em: 'a', d: 4, nota: 'São 16 no total, sem sobrar nem faltar nada.' }, { t: 'Raio', em: 'r', d: 4, nota: 'Vira a altura da figura quando as fatias se encaixam.' }, { t: 'Borda', em: 'b', d: 4, nota: 'Metade dela forma a base de baixo: mede πr.' }] },
    { trilho: 'O dobro', quando: 'Ao escolher o tamanho', onde: 'Diante de duas pizzas', titulo: ['O dobro da largura.', 'Quatro vezes a massa.'], tom: 'tarde', lugar: dobro, dura: 9, planos: plano, retrato: .5,
      texto: 'Uma pizza de 20 cm e outra de 40. A grande parece o dobro, mas os raios são 10 e 20: as áreas, 100π e 400π. São quatro pequenas em uma grande. Cada quarto dela vale uma inteira da menor. Usar o diâmetro no lugar do raio dá esse mesmo erro: a resposta sai quatro vezes maior que a certa.',
      gancho: 'E se eu comer só um pedaço?', rotulos: [{ t: 'Pequena', em: 'a', d: 4, nota: 'Diâmetro 20 e raio 10: a área é 100π cm².' }, { t: 'Grande', em: 'b', d: 4, nota: 'Diâmetro 40 e raio 20: a área é 400π cm².' }, { t: 'Um quarto', em: 'q', d: 4, nota: 'Tem a mesma área que a pizza pequena inteira.' }],
      previsao: { pergunta: 'Uma praça redonda tem 10 m de diâmetro. A área é…', opcoes: ['25π m²', '100π m²'], certa: 0, porque: 'O raio é 5: π × 5² = 25π. Com 10, usou-se o diâmetro.' } },
    { trilho: 'O setor', quando: 'Ao abrir o ângulo', onde: 'Em volta do centro', titulo: ['Que parte da volta?', 'Essa parte da área.'], tom: 'ceu', lugar: setorArea, dura: 20, planos: plano, retrato: .5,
      texto: 'O setor é uma parte do círculo, e o ângulo diz qual. Com 60°, é 60/360: um sexto. Com 90°, um quarto. Então a área é πr² vezes θ/360. Em radianos, a mesma ideia vira θ·r²/2. Não são duas fórmulas: é uma fração da volta, escrita em duas unidades. Escolha uma e não misture.',
      gancho: 'E sem os dois raios?', rotulos: [{ t: 'Setor', em: 's', d: 4, nota: 'Limitado por dois raios e um arco: a fatia.' }, { t: 'Centro', em: 'c', d: 4, nota: 'O ângulo de cada fatia se mede sempre daqui.' }] },
    { trilho: 'O segmento', quando: 'Ao tirar o triângulo', onde: 'Entre a corda e o arco', titulo: ['Tire o triângulo.', 'Sobra a calota.'], tom: 'noite', lugar: segmento, dura: 9, planos: plano, retrato: .5,
      texto: 'Segmento circular é a parte entre a corda e o arco. Não tem fórmula para decorar: é o setor menos o triângulo dos dois raios. O setor vale θ·r²/2; o triângulo, r²·sen θ/2. Com 90° e raio 4, são 4π − 8, perto de 4,6. Setor tem raios na borda; segmento tem corda. Olhe a borda antes de calcular.',
      gancho: 'E um anel?', rotulos: [{ t: 'Segmento', em: 's', d: 4, nota: 'O que sobra do setor quando o triângulo sai.' }, { t: 'Triângulo', em: 't', d: 4, nota: 'Dois lados são raios; o terceiro é a corda.' }, { t: 'Corda', em: 'k', d: 4, nota: 'Liga as pontas do arco sem passar pelo centro.' }],
      previsao: { pergunta: 'Raio 6 e ângulo de 90°. A área do segmento é…', opcoes: ['9π', '9π − 18'], certa: 1, porque: 'Setor: 36π/4 = 9π. Triângulo: 6 × 6/2 = 18. Subtraia.' } },
    { trilho: 'A coroa', quando: 'Ao furar o disco', onde: 'Entre dois círculos', titulo: ['Inteiro menos furo.', 'Sobra o anel.'], tom: 'aurora', lugar: coroa, dura: 9, planos: plano, retrato: .5,
      texto: 'Coroa é o disco grande sem o pequeno. Com R = 5 e r = 3, são 25π − 9π = 16π. Eleve cada raio ao quadrado e só depois subtraia. Fazer (5 − 3)² daria 4π, que é a área de outro círculo, bem menor. A ideia serve para pista, arruela, calçada em volta da praça: o todo menos o que falta.',
      gancho: '', rotulos: [{ t: 'Coroa', em: 'c', d: 4, nota: 'A faixa entre as duas bordas: 16π de área.' }, { t: 'Furo', em: 'f', d: 4, nota: 'O círculo de raio 3, que se desconta do todo.' }] },
  ],
  fecho: 'Círculo é πr², com o raio, nunca o diâmetro. Setor é fração da volta. Segmento é setor menos triângulo. Coroa é πR² menos πr².',
};
