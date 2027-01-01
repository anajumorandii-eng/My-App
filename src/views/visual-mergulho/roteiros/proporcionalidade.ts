import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { cota } from '../pecasOtica';
import { TA, TB, TC, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sin, floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
/** Quadradinhos de lado 1 que enchem um quadrado de lado k. */
const azulejos = (v: Parameters<Lugar>[0], c: P2, n: number, e: number, cor: string) => v.muitas(new THREE.BoxGeometry(.93 * e, .93 * e, .1), { cor, luz: .25, contorno: .4, borda: '#ffffff', lustro: .7, relevo: .02 }, n * n, (i, o) => { o.position.set(c[0] + (i % n + .5) * e, c[1] + (floor(i / n) + .5) * e, 0); });

/** Onde marcar no primeiro plano (z = 1.6) para ficar debaixo do ponto `x` do fundo. */
const perto = (x: number) => 5.1 + (x - 5.1) / 1.18;

const feixe: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), R = varetas(v, 3, '#ffffff', .022), T = varetas(v, 2, TA, .016), A = varetas(v, 2, TB, .036), B = varetas(v, 2, TC, .036), N = pontos(v, 6, '#ffffff', .06), Y = [-.1, -1.02, -2.4], V = ['2,0 e 3,0', '2,2 e 3,3', '2,4 e 3,6', '2,6 e 3,9'], P = placar(v, V.map(s => s + ': razão 2/3'), .26, '#ffffff', 13), a: P2[] = Y.map(y => [4.55, y] as P2); let b: P2[] = a; v.ponto('a', () => no3([4.55, -.56])); v.ponto('b', () => no3([(b[1][0] + b[2][0]) / 2, (b[1][1] + b[2][1]) / 2])); v.ponto('p', () => v3(8.1, Y[1], 0)); Y.forEach((y, i) => R(i, v3(3.7, y, 0), v3(8.3, y, 0))); T(0, v3(4.55, .25, 0), v3(4.55, -2.7, 0));
  return t => { po(t); const i = Math.round(1.5 + 1.5 * sin(t * .45 + 1)), k = Math.sqrt((1 + .1 * i) ** 2 - 1); b = Y.map(y => [6.2 + (Y[0] - y) * k + (.5 - k * .8), y] as P2); T(1, no3([b[0][0] - .35 * k, .25], 0), no3([b[2][0] + .3 * k, -2.7], 0)); [0, 1].forEach(j => { A(j, no3(a[j], .03), no3(a[j + 1], .03), j ? 1 : .75); B(j, no3(b[j], .03), no3(b[j + 1], .03), j ? 1 : .75); }); [...a, ...b].forEach((p, j) => N(j, no3(p, .05))); P(i, v3(5.9, -2.92, .5)); };
};
const sombra: Lugar = v => {
  chao(v, -2.8, '#c8a468', '#a8824a'); const po = poeira(v, 120, '#fff0d0', .016), g = v.grupoVazio({ em: [5.0, 0, -1.7] }); criatura(v, 'piramides', 6, { pai: g }, { relevo: .04, contorno: .2, lustro: .1 }); const b = new THREE.Box3().setFromObject(g); g.position.y = -2.85 - b.min.y; const F = poligono(v, 3, TA, { opaco: .3, z: .1, fio: .018 }), f = poligono(v, 3, TB, { opaco: .55, z: .5, fio: .016 }), L = varetas(v, 2, '#fff2b0', .014, { luz: 1.3 }), C = cota(v, ['sombra + meia base'], TA, .2, 11), D = cota(v, ['sombra'], TB, .2, 5); const H = 2.15, h = .62, x = 5.0, e = 7.55; let s = 1; v.ponto('p', () => v3(x, -2.75 + H * .75, .1)); v.ponto('e', () => v3(e, -2.75 + h, .5)); v.ponto('s', () => v3(x + H * s * .92, -2.7, .1));
  return t => { po(t); s = 1.0 + .12 * sin(t * .4); const y = -2.75; F([[x, y], [x + H * s, y], [x, y + H]]); f([[e, y], [e + h * s, y], [e, y + h]]); L(0, v3(x - .8 * s, y + H + .8, .1), v3(x, y + H, .1)); L(1, v3(e - .8 * s, y + h + .8, .5), v3(e, y + h, .5)); C(perto(x), perto(x + H * s), -2.42, 0, 1.6); D(perto(e), perto(e + h * s), -2.42, 0, 1.6); };
};
const quadrado: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .56, Y = -2.2, X = [3.8, 4.95, 6.65]; X.forEach((x, i) => azulejos(v, [x, Y], i + 1, e, [TA, TB, TC][i])); const T = ['k = 1', 'k = 2', 'k = 3'].map((s, i) => { const p = placar(v, [s], .24, '#ffffff', 4); return () => p(0, v3(X[i] + (i + 1) * e / 2, Y - .3, .2)); }), U = ['área 1', 'área 4', 'área 9'].map((s, i) => { const p = placar(v, [s], .24, [TA, TB, TC][i], 5); return () => p(0, v3(X[i] + (i + 1) * e / 2, Y - .62, .3)); }), C = varetas(v, 1, '#ffffff', .03); v.ponto('u', () => v3(X[0] + e / 2, Y + e, .1)); v.ponto('q', () => v3(X[1] + e, Y + 2 * e, .1)); v.ponto('n', () => v3(X[2] + 1.5 * e, Y + 3 * e, .1));
  return t => { po(t); T.forEach(f => f()); U.forEach(f => f()); const i = floor(fase(t, 6, .55) * 3), k = (i + 1) * e; C(0, v3(X[i], Y - .04, .1), v3(X[i] + k, Y - .04, .1)); };
};
const cubo: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .5, X = [3.95, 5.35, 7.35], G = X.map((x, j) => { const n = j + 1, g = v.grupoVazio({ em: [x, -2.95 + n * e / 2 + .35, 0], gira: [.3, .5, 0] }); v.muitas(new THREE.BoxGeometry(.93 * e, .93 * e, .93 * e), { cor: [TA, TB, TC][j], luz: .15, contorno: .7, borda: '#ffffff', lustro: .8, relevo: .02 }, n ** 3, (i, o) => o.position.set((i % n - (n - 1) / 2) * e, (floor(i / n) % n - (n - 1) / 2) * e, (floor(i / n / n) - (n - 1) / 2) * e), { pai: g }); return g; }), T = ['1', '8', '27'].map((s, i) => { const p = placar(v, [s], .34, [TA, TB, TC][i], 3); return () => p(0, v3(X[i], -3.0 + (i + 1) * e + .95, .2)); }); 'abc'.split('').forEach((c, i) => v.ponto(c, () => v3(X[i], -2.95 + (i + 1) * e * .55, .9)));
  return t => { po(t); T.forEach(f => f()); G.forEach(g => { g.rotation.y = .5 + t * .15; }); };
};
const torto: Lugar = v => {
  chao(v, -3.05, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), R = varetas(v, 3, '#ffffff', .022), T = varetas(v, 2, TA, .016), A = varetas(v, 2, TB, .036), B = varetas(v, 2, TC, .036), N = pontos(v, 6, '#ffffff', .06), P = placar(v, ['paralelas: razões iguais', 'não paralelas: razões diferentes'], .25, '#ffffff', 16), Y = [-.1, -1.02, -2.4]; let a: P2[] = [], b: P2[] = []; v.ponto('m', () => v3(8.0, -1.02, 0)); v.ponto('b', () => no3([(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2]));
  return t => { po(t); const s = sin(t * .5 + .7), m = .34 * Math.sign(s) * min(1, Math.max(0, Math.abs(s) - .25) / .6); const M = [0, m, 0]; a = Y.map((y, i) => [4.55, y + M[i] * (4.55 - 5.9)] as P2); b = Y.map((y, i) => { const x0 = 6.6, k = .5, yy = (y + M[i] * (x0 + Y[0] * k - 5.9)) / (1 + M[i] * k); return [x0 + (Y[0] - yy) * k, yy] as P2; }); Y.forEach((y, i) => R(i, v3(3.7, y + M[i] * (3.7 - 5.9), 0), v3(8.3, y + M[i] * (8.3 - 5.9), 0))); T(0, v3(4.55, .25, 0), v3(4.55, -2.7, 0)); T(1, v3(6.43, .25, 0), v3(7.9, -2.7, 0)); [0, 1].forEach(j => { A(j, no3(a[j], .03), no3(a[j + 1], .03)); B(j, no3(b[j], .03), no3(b[j + 1], .03)); }); [...a, ...b].forEach((p, j) => N(j, no3(p, .05))); P(Math.abs(m) < .01 ? 0 : 1, v3(5.9, -2.92, .5)); };
};

export const proporcionalidade: Mergulho = {
  id: 'summary-matematica-a-geometria-da-proporcionalidade', materia: 'matematica', orgaos: ['piramides'], nome: 'A sombra da pirâmide',
  atos: [
    { trilho: 'O feixe', quando: 'Ao cortar paralelas', onde: 'Com duas transversais', titulo: ['Incline à vontade.', 'A razão não muda.'], tom: 'noite', lugar: feixe, dura: 9, planos: plano, retrato: .5,
      texto: 'Três paralelas cortam duas retas. Na azul, os pedaços medem 2 e 3. Na rosa, inclinada, medem outra coisa: 2,2 e 3,3, ou 2,6 e 3,9. Mas a divisão dá sempre 2/3. É o teorema de Tales: paralelas cortam transversais em partes proporcionais. Incline mais, e os dois pedaços crescem juntos.',
      gancho: 'Para que serviu isso?', rotulos: [{ t: 'Pedaço de cima', em: 'a', d: 4, nota: 'Corresponde ao pedaço rosa entre as mesmas paralelas.' }, { t: 'Pedaço de baixo', em: 'b', d: 4, nota: 'Maior que o azul em medida, igual em proporção.' }, { t: 'Paralela', em: 'p', d: 4, nota: 'Sem o paralelismo, a proporção toda se perde.' }] },
    { trilho: 'A sombra', quando: 'Com o sol baixo', onde: 'No planalto de Gizé', titulo: ['Uma estaca mede', 'a pirâmide.'], tom: 'tarde', lugar: sombra, dura: 9, planos: plano, retrato: .5,
      texto: 'Conta-se que Tales mediu a pirâmide sem subir nela. Os raios do Sol chegam paralelos, então a estaca e a pirâmide formam triângulos de mesma forma. Altura dividida por sombra dá o mesmo nos dois. Na pirâmide, a sombra conta desde o centro: é preciso somar meia base. Estaca de 1 m com sombra de 2 m, e 294 m até o centro: 147 m.',
      gancho: 'E a área, cresce igual?', rotulos: [{ t: 'Pirâmide', em: 'p', d: 4, nota: 'A altura vai do topo ao centro da base, por dentro.' }, { t: 'Estaca', em: 'e', d: 4, nota: 'Pequena, mas com a mesma razão entre altura e sombra.' }, { t: 'Ponta da sombra', em: 's', d: 4, nota: 'O raio de Sol que raspa o topo termina aqui.' }],
      previsao: { pergunta: 'Um poste faz sombra de 6 m; uma pessoa de 1,5 m, sombra de 1 m. O poste mede…', opcoes: ['9 m', '4 m'], certa: 0, porque: '1,5/1 = x/6, então x = 9 m. Mesma hora, mesma razão.' } },
    { trilho: 'O quadrado', quando: 'Ao dobrar e triplicar', onde: 'Num piso de azulejos', titulo: ['Dobre o lado.', 'A área quadruplica.'], tom: 'bancada', lugar: quadrado, dura: 6, planos: plano, retrato: .5,
      texto: 'Conte os azulejos. Lado 1, um azulejo. Lado 2, quatro. Lado 3, nove. Quando as medidas crescem k vezes, a área cresce k², porque há mais azulejos na largura e mais fileiras na altura. Perímetro, altura e diagonal crescem só k. Uma foto ampliada para o dobro gasta quatro vezes mais papel.',
      gancho: 'E em três dimensões?', rotulos: [{ t: 'Unidade', em: 'u', d: 4, nota: 'Um azulejo: a medida com que se comparam os outros.' }, { t: 'O dobro', em: 'q', d: 4, nota: 'Dois por dois: quatro azulejos no mesmo formato.' }, { t: 'O triplo', em: 'n', d: 4, nota: 'Três por três: nove, e não três, azulejos.' }] },
    { trilho: 'O cubo', quando: 'Ao empilhar blocos', onde: 'Em três tamanhos', titulo: ['Dobre a aresta.', 'Cabem oito.'], tom: 'ceu', lugar: cubo, dura: 9, planos: plano, retrato: .5,
      texto: 'Agora em volume. Aresta 1, um bloco; aresta 2, oito; aresta 3, vinte e sete. São três direções crescendo ao mesmo tempo: k³. Por isso uma garrafa com o dobro das medidas leva oito vezes mais líquido. Comprimento pede k, área pede k², volume pede k³. Usar k para tudo é o erro mais cobrado.',
      gancho: 'E se as retas não forem paralelas?', rotulos: [{ t: 'k = 1', em: 'a', d: 4, nota: 'Um bloco: serve de unidade para os outros dois.' }, { t: 'k = 2', em: 'b', d: 4, nota: 'Dois na largura, na altura e no fundo: oito.' }, { t: 'k = 3', em: 'c', d: 4, nota: 'Três camadas de nove blocos: vinte e sete.' }],
      previsao: { pergunta: 'Duas estátuas iguais na forma, uma com o triplo da altura. A maior gasta quanto bronze a mais?', opcoes: ['9 vezes', '27 vezes'], certa: 1, porque: 'Bronze maciço é volume: 3³ = 27 vezes o da menor.' } },
    { trilho: 'Sem paralelas', quando: 'Ao entortar a do meio', onde: 'No mesmo feixe', titulo: ['Entortou uma,', 'acabou a proporção.'], tom: 'aurora', lugar: torto, dura: 12, planos: plano, retrato: .5,
      texto: 'Gire a reta do meio. Os pedaços azuis e rosas mudam em sentidos opostos, e as razões deixam de bater. Basta uma fora do lugar para o teorema falhar. Antes de montar a proporção, procure no enunciado o sinal de paralelismo: "paralelas", "r // s", base média, trapézio. Sem isso, a conta não tem apoio.',
      gancho: '', rotulos: [{ t: 'Reta do meio', em: 'm', d: 4, nota: 'Ao girar, encurta um lado e estica o outro.' }, { t: 'Pedaço rosa', em: 'b', d: 4, nota: 'Muda ao contrário do azul: a razão se desfaz.' }] },
  ],
  fecho: 'Paralelas cortam transversais na mesma razão. Comprimento cresce com k, área com k² e volume com k³. Sem paralelismo, não há proporção.',
};
