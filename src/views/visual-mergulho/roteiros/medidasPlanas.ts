import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { TA, TB, TC, circulo, no3, polar, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
const arco = (S: ReturnType<typeof varetas>, c: P2, r: number, a: number, b: number, n: number, de = 0, z = .06) => { for (let i = 0; i < n; i++) S(de + i, no3(polar(c, r, a + (b - a) * i / n), z), no3(polar(c, r, a + (b - a) * (i + 1) / n), z)); };
/** O modelo na medida pedida: o maior lado visto de frente fica com `d`. */
function deFrente(v: Parameters<Lugar>[0], n: 'basquete' | 'relogio', d: number, em: readonly [number, number, number]) { const P = v.grupoVazio({ em: [...em] }), g = v.grupoVazio({ pai: P }); criatura(v, n, d, { pai: g }, { relevo: .02, contorno: .4, lustro: .8 }); P.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g), s = b.getSize(v3()), k = d / Math.max(s.x, s.y), c = b.getCenter(v3()).sub(P.position); g.scale.setScalar(k); g.position.copy(c).multiplyScalar(-k); return P; }

const rola: Lugar = v => {
  chao(v, -2.5, '#8a5a30', '#6a4020'); const po = poeira(v, 80, '#ffe8c8', .016), R = .44, x0 = 4.3, C = 2 * PI * R, B = deFrente(v, 'basquete', 2 * R, [x0, -2.45 + R, 0]), L = varetas(v, 1, TA, .03), D = varetas(v, 4, '#ffffff', .018), P = varetas(v, 1, TC, .03), K = cota(v, ['uma volta = π diâmetros'], '#ffffff', .25, 13), m = x0; let x = x0; v.ponto('b', () => v3(x, -2.45 + 2 * R, 0)); v.ponto('d', () => v3(m + R, -2.4, .5)); v.ponto('f', () => v3(m + C, -2.4, .5)); for (let i = 0; i < 4; i++) D(i, v3(m + i * 2 * R, -2.46, .38), v3(m + i * 2 * R, -2.3, .38));
  return t => { po(t); const u = fase(t, 8, .3), k = trecho(u, .08, .85) * (1 - trecho(u, .97, 1)); x = x0 + C * k; B.position.x = x; B.rotation.z = -C * k / R; L(0, v3(m, -2.44, .42), v3(x, -2.44, .42), k > .01 ? 1 : 0); P(0, v3(x, -2.45 + R, R + .04), v3(x + R * .9 * cos(-PI / 2 - C * k / R), -2.45 + R + R * .9 * sin(-PI / 2 - C * k / R), R + .04)); K(m, m + C, -1.15, 0, .44); };
};
const radiano: Lugar = v => {
  chao(v, -3.2, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), o: P2 = [5.8, -1.4], R = 1.3, n = 26; circulo(v, '#9fb0ff', R, o, { opaco: .12 }); const A = varetas(v, n, TC, .042), Q = varetas(v, 2, TA, .03), S = setor(v, TB), T = placar(v, ['1 radiano: uns 57°', 'um raio de barbante'], .28, '#ffffff', 11); let f: P2 = [7, 0]; v.ponto('r', () => no3([o[0] + R * .6, o[1]])); v.ponto('b', () => no3(f)); v.ponto('o', () => no3(o));
  return t => { po(t); const u = fase(t, 9, .35), k = trecho(u, .12, .5) - trecho(u, .92, 1), w = k / R, p = (s: number): P2 => { if (w < 1e-3) return [o[0] + R, o[1] + s]; const r = 1 / w; return [o[0] + R - r + r * cos(s * w), o[1] + r * sin(s * w)]; }; for (let i = 0; i < n; i++) A(i, no3(p(i * R / n), .08), no3(p((i + 1) * R / n), .08)); f = p(R); Q(0, no3(o), no3([o[0] + R, o[1]])); Q(1, no3(o), no3(polar(o, R, 1)), k > .95 ? 1 : 0); S(o, .5, 0, k > .95 ? 1 : 0); T(k > .95 ? 0 : 1, v3(5.8, -3.05, .4)); };
};
const arcos: Lugar = v => {
  chao(v, -3.0, '#8a3a2a', '#6a2a1e'); const po = poeira(v, 80, '#ffe0d0', .016), o: P2 = [4.0, -2.55], R = [1.2, 2.4, 3.6], A = R.map((_, i) => varetas(v, 24, [TA, TB, TC][i], .04)), W = R.map(() => varetas(v, 24, '#ffffff', .01)), Q = varetas(v, 2, '#ffffff', .016), S = setor(v, TA, { opaco: .6 }), T = ['L', '2L', '3L'].map((s, i) => placar(v, [s], .3, [TA, TB, TC][i], 3)); let a = .8; R.forEach((r, i) => { arco(W[i], o, r, 0, 52 * G, 24, 0, 0); v.ponto('abc'[i], () => no3(polar(o, r, a * .55), .1)); });
  return t => { po(t); a = (36 + 15 * sin(t * .5 + .4)) * G; R.forEach((r, i) => { arco(A[i], o, r, 0, a, 24); T[i](0, no3([o[0] + r, o[1] - .28], .2)); }); Q(0, no3(o), no3(polar(o, 3.9, 0))); Q(1, no3(o), no3(polar(o, 3.9, a))); S(o, .5, 0, a); };
};
const setores: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), a: P2 = [4.05, -2.2], b: P2 = [5.7, -2.2], r = 1.1, S = [setor(v, TB, { opaco: .6 }), setor(v, TC, { opaco: .6 })], A = varetas(v, 48, TA, .036), T = placar(v, ['arco: 2 vezes', 'área: 4 vezes'], .32, '#ffffff', 9), w = 62 * G; v.ponto('a', () => no3(polar(a, r * .7, w / 2))); v.ponto('b', () => no3(polar(b, r * 1.4, w / 2))); v.ponto('c', () => no3(polar(b, 2 * r, w * .5)));
  return t => { po(t); const u = fase(t, 8, .3), n = u < .5, p = .06 * sin(t * 3); S[0](a, r, 0, w); S[1](b, 2 * r, 0, w); S.forEach(s => { s.M.scale.multiplyScalar(n ? 1 : 1 + p * .3); }); arco(A, a, r, 0, w, 24, 0, .12); arco(A, b, 2 * r, 0, w, 24, 24, .12); A.M.visible = n; T(n ? 0 : 1, v3(5.9, -2.75, .2)); };
};
const relogio: Lugar = v => {
  const po = poeira(v, 120, '#ffffff', .015), o: P2 = [5.8, -1.3], R = 1.3; deFrente(v, 'relogio', 3.2, [o[0], o[1], -.25]); const M = varetas(v, 12, '#2a2a34', .022, { luz: .2 }), H = varetas(v, 2, '#1e2430', .045, { luz: .1 }), S = setor(v, '#ff9a5a', { opaco: .5, z: .04 }), X = [10, 15, 20, 30, 45], N = ['10 min: 60° = π/3', '15 min: 90° = π/2', '20 min: 120° = 2π/3', '30 min: 180° = π', '45 min: 270° = 3π/2'], T = placar(v, N, .3, '#ffffff', 12); for (let i = 0; i < 12; i++) M(i, no3(polar(o, R * (i % 3 ? .9 : .82), i * 30 * G), .05), no3(polar(o, R, i * 30 * G), .05)); let g = 60; v.ponto('m', () => no3(polar(o, R * .8, (90 - g) * G), .1)); v.ponto('o', () => no3(o, .1));
  return t => { po(t); const f = fase(t, 20, .44) * 5, i = floor(f), k = trecho(f % 1, .7, 1), m = mistura(X[i], X[(i + 1) % 5], k); g = m * 6; S(o, R * .8, 90 * G, (90 - g) * G); H(0, no3(o, .1), no3(polar(o, R * .82, (90 - g) * G), .1)); H(1, no3(o, .08), no3(polar(o, R * .5, (90 - g / 12 - 60) * G), .08), 1.3); T(k > .5 ? (i + 1) % 5 : i, v3(5.8, -3.1, .3)); };
};

export const medidasPlanas: Mergulho = {
  id: 'summary-matematica-a-geometria-metrica-plana', materia: 'matematica', orgaos: ['basquete', 'relogio'], nome: 'Medir o que é curvo',
  atos: [
    { trilho: 'Uma volta', quando: 'Ao rolar a bola', onde: 'No piso da quadra', titulo: ['Uma volta inteira:', 'três diâmetros e um pouco.'], tom: 'bancada', lugar: rola, dura: 8, planos: plano, retrato: .5,
      texto: 'Role a bola por uma volta exata e meça o rastro. Cabem nele três diâmetros e mais um pedacinho. Faça com moeda ou com pneu: a razão é sempre a mesma, 3,14159… É isso que π significa: comprimento da volta dividido pelo diâmetro. Daí C = 2πR. Não é um número mágico, é uma medida que se repete.',
      gancho: 'E se eu medir só um raio?', rotulos: [{ t: 'Bola', em: 'b', d: 4, nota: 'Gira sem escorregar: anda o que a borda mede.' }, { t: 'Um diâmetro', em: 'd', d: 4, nota: 'Cada risco no chão marca mais um diâmetro.' }, { t: 'Fim da volta', em: 'f', d: 4, nota: 'Passa um pouco do terceiro risco: 3,14 diâmetros.' }] },
    { trilho: 'O radiano', quando: 'Ao curvar um barbante', onde: 'Sobre a borda', titulo: ['Dobre um raio na borda.', 'Esse é o radiano.'], tom: 'noite', lugar: radiano, dura: 9, planos: plano, retrato: .5,
      texto: 'Corte um barbante do tamanho do raio e deite-o sobre a borda. O ângulo que ele ocupa é 1 radiano, perto de 57°. Como a borda inteira mede 2π raios, a volta tem 2π radianos: 360° = 2π e 180° = π. De graus para radianos, multiplique por π/180. O radiano não é invenção: é o próprio raio servindo de régua.',
      gancho: 'Para que trocar de unidade?', rotulos: [{ t: 'Raio', em: 'r', d: 4, nota: 'A medida que serve de régua para o arco todo.' }, { t: 'Barbante', em: 'b', d: 4, nota: 'Tem o tamanho do raio, esticado ou curvado.' }, { t: 'Centro', em: 'o', d: 4, nota: 'Daqui o barbante curvado é visto com 1 radiano.' }],
      previsao: { pergunta: 'Em radianos, 135° são…', opcoes: ['3π/4', '4π/3'], certa: 0, porque: '135 × π/180 = 3π/4. Já 4π/3 seriam 240°.' } },
    { trilho: 'O arco', quando: 'Ao abrir o ângulo', onde: 'Em três raias', titulo: ['Mesma curva.', 'A raia de fora é maior.'], tom: 'tarde', lugar: arcos, dura: 12, planos: plano, retrato: .5,
      texto: 'Na pista, três raias fazem a mesma curva, com o mesmo ângulo. Quem corre com o dobro do raio percorre o dobro do arco: L = R·θ, com θ em radianos. Por isso as largadas são escalonadas. A fórmula é curta porque o radiano já foi definido pelo raio. Com graus, ela daria um número sem sentido.',
      gancho: 'E a área da fatia?', rotulos: [{ t: 'Raia de dentro', em: 'a', d: 4, nota: 'Raio menor, curva mais curta para o mesmo ângulo.' }, { t: 'Raia do meio', em: 'b', d: 4, nota: 'O dobro do raio: o dobro de distância na curva.' }, { t: 'Raia de fora', em: 'c', d: 4, nota: 'O triplo do raio: larga bem mais à frente.' }] },
    { trilho: 'A fatia', quando: 'Ao dobrar o raio', onde: 'Com a mesma abertura', titulo: ['Borda, o dobro.', 'Recheio, o quádruplo.'], tom: 'campo', lugar: setores, dura: 8, planos: plano, retrato: .5,
      texto: 'O setor é a fatia de pizza: dois raios e um arco. Sua área é A = R²·θ/2. Dobre o raio sem mexer no ângulo: o arco dobra, mas a área quadruplica, porque o raio entra ao quadrado. Arco é comprimento, em cm; setor é superfície, em cm². A unidade da resposta já avisa qual das duas fórmulas usar.',
      gancho: 'Como isso aparece no relógio?', rotulos: [{ t: 'Fatia', em: 'a', d: 4, nota: 'Raio R e ângulo de pouco mais de 1 radiano.' }, { t: 'Fatia dobrada', em: 'b', d: 4, nota: 'Mesmo ângulo, raio 2R: quatro vezes a área.' }, { t: 'Arco', em: 'c', d: 4, nota: 'Só dobrou, porque é comprimento e não área.' }],
      previsao: { pergunta: 'Setor de raio 6 cm e ângulo π/3. A área é…', opcoes: ['6π cm²', '2π cm²'], certa: 0, porque: 'A = 36 × (π/3)/2 = 6π cm². O valor 2π é o comprimento do arco, em cm.' } },
    { trilho: 'O relógio', quando: 'A cada minuto', onde: 'No mostrador', titulo: ['Cada minuto', 'vale seis graus.'], tom: 'ceu', lugar: relogio, dura: 20, planos: plano, retrato: .5,
      texto: 'O ponteiro dos minutos dá 360° em 60 minutos: 6° por minuto. Em 20 minutos, 120°, ou 2π/3. Se ele mede 15 cm, a ponta percorre 15 × 2π/3 = 10π cm, uns 31 cm. O das horas também anda: 30° por hora, meio grau por minuto. Esquecer esse passo é o erro clássico das questões de relógio.',
      gancho: '', rotulos: [{ t: 'Ponteiro', em: 'm', d: 4, nota: 'O raio do arco que a ponta dele percorre.' }, { t: 'Eixo', em: 'o', d: 4, nota: 'O centro: daqui se mede o ângulo varrido.' }] },
  ],
  fecho: 'π é a volta dividida pelo diâmetro. O radiano mede o ângulo com o próprio raio: L = R·θ e A = R²·θ/2. Com graus, converta antes.',
};
