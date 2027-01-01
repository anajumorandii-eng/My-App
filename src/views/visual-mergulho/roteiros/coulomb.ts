import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { cota, grafico, placar, vetor } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { agua, tanque } from '../pecasTrabalho';
import { estrelas } from '../pecasOrbita';
import { CAMPO, carga, FORCA, fase } from '../pecasCarga';

const { sin, cos, PI } = Math, Y = -2.7, M = -1.35;

/** Sempre em par, do mesmo tamanho, na reta que une as duas. */
const par: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), y = [M + .75, M - .75], q = [[1, 1], [1, -1]], C = q.map(([a, b], i) => [carga(v, a, .34, [0, y[i], 0]), carga(v, b, .34, [0, y[i], 0])]), F = [0, 1, 2, 3].map(() => vetor(v, FORCA, .055)), L = v.fibras(2, { cor: '#ffffff', luz: .5, opaco: .35, contorno: 0, relevo: 0 }, .01, 6); v.ponto('r', () => C[0][1].position.clone().add(v3(.55, .2, .2))); v.ponto('a', () => C[1][0].position.clone().add(v3(.6, .1, .2))); v.ponto('d', () => v3(5.85, y[0] + .05, .1));
  return t => { po(t); const b = .5 + .5 * sin((t - 21) * .8 + .4), X = 5.85; q.forEach((_, i) => { const d = i ? 1.75 - .35 * b : 1.05 + .35 * b, k = i ? -1 : 1, f = .62 * (1.3 / d) ** 2; C[i][0].position.x = X - d; C[i][1].position.x = X + d; L.por(i, v3(X - d, y[i], 0), v3(X + d, y[i], 0), 0); F[i * 2](v3(X - d - k * .38, y[i], .05), v3(-k * f, 0, 0)); F[i * 2 + 1](v3(X + d + k * .38, y[i], .05), v3(k * f, 0, 0)); }); L.pronto(); };
};
/** Dobro da distância, um quarto da força. As duas setas têm sempre o mesmo tamanho: são ação e reação. */
const quadrado: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), y = Y + .1, B = carga(v, 1, .27, [5, y, .3]), F = vetor(v, FORCA, .045), G = vetor(v, FORCA, .045), q = cota(v, CAMPO), g = grafico(v, { em: [4.35, Y + .95, -.2], w: 3.3, h: 1.65, T: 4, Y: [0, 1.08], nomes: ['r', 'F'], curvas: [{ f: x => 1 / (x * x), cor: CAMPO, de: .97 }], marcas: [['F', -.2, 1], ['F/4', -.24, .25], ['r', 1, -.12], ['2r', 2, -.12], ['3r', 3, -.12]] }), P = placar(v, ['F', 'F/4', 'F/9'], .36, '#ffffff', 3); carga(v, 1, .27, [4.2, y, .3]); let r = 1; v.ponto('u', () => v3(g.px(1), g.py(1), 0)); v.ponto('q', () => v3(g.px(2), g.py(.25), 0)); v.ponto('n', () => v3(g.px(3), g.py(.11), 0));
  return t => { po(t); const s = fase(t, 12, .7); r = 1 + trecho(s, .15, .3) + trecho(s, .5, .65) - 2 * trecho(s, .92, 1); const x = 4.2 + .84 * r, f = .78 / (r * r); B.position.x = x; F(v3(x + .3, y, .3), v3(f, 0, 0)); G(v3(3.9, y, .3), v3(-f, 0, 0)); q(v3(4.2, y - .42, .4), v3(x, y - .42, .4)); g.poe(r); P(Math.round(r) - 1, v3(g.px(3.1), g.py(.8), .1)); };
};
/** Cada par conta separado; a resultante é a soma dos vetores. */
const soma: Lugar = v => {
  chao(v, Y - .4, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), O = v3(5.7, M - .55, 0), A = v3(4.05, M - .55, 0), B = v3(5.7, M + 1.0, 0); carga(v, 1, .3, [A.x, A.y, 0]); carga(v, 1, .3, [B.x, B.y, 0]); carga(v, 1, .34, [O.x, O.y, 0]); const Fa = vetor(v, '#ffb35a', .05), Fb = vetor(v, '#8df0a0', .05), R = vetor(v, FORCA, .065), L = v.fibras(4, { cor: '#ffffff', luz: .5, opaco: .45, contorno: 0, relevo: 0 }, .01, 6), a = 1.2, b = -.9; let k = 1; v.ponto('a', () => O.clone().add(v3(a * .9, .05, .1))); v.ponto('b', () => O.clone().add(v3(-.15, b - .28, .1))); v.ponto('r', () => O.clone().add(v3(a * k + .15, b * k + .05, .1)));
  return t => { po(t); const s = fase(t, 9, .3); k = trecho(s, .3, .62) * (1 - trecho(s, .95, 1)) || .001; Fa(O.clone().add(v3(0, 0, .3)), v3(a, 0, 0)); Fb(O.clone().add(v3(0, 0, .3)), v3(0, b, 0)); R(O.clone().add(v3(0, 0, .34)), v3(a * k, b * k, 0)); L.por(0, A, O, 0); L.por(1, B, O, 0); L.por(2, O.clone().add(v3(a, 0, .3)), O.clone().add(v3(a, b * k, .3)), 0); L.por(3, O.clone().add(v3(0, b, .3)), O.clone().add(v3(a * k, b, .3)), 0); L.pronto(); };
};
/** Na água, a mesma dupla se atrai oitenta vezes menos. */
const meio: Lugar = v => {
  chao(v, Y - .3, '#2a4a5a', '#142430'); const po = poeira(v, 120, '#d8f0ff', .018), X = [4.55, 7.15], y = Y + .95; tanque(v, 2.15, 1.75, 1.3, [X[1], Y - .1, 0]); agua(v, 2.09, 1.55, 1.24, [X[1], Y - .07, 0], { opaco: .3 }); const C = X.map(x => [carga(v, 1, .28, [x - .62, y, 0]), carga(v, -1, .28, [x + .62, y, 0])]), F = [0, 1, 2, 3].map(() => vetor(v, FORCA, .05)), n = 34, W = v.muitas(new THREE.CapsuleGeometry(.035, .09, 6, 12), { cor: '#e8f6ff', opaco: .8, denso: true, luz: .3, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}, { ordem: 7 }), o = new THREE.Object3D(), D = Array.from({ length: n }, (_, i) => { const w = i * 2.4, lado = i % 2 ? 1 : -1, r = .42 + .12 * v.sorte(); return { lado, p: v3(cos(w) * r, sin(w) * r * .95, .25 * sin(i * 1.7)), w }; }), P = [placar(v, ['F'], .42, '#ffffff', 3), placar(v, ['F/80'], .42, '#ffffff', 4)]; v.ponto('v', () => v3(X[0], y + .45, .2)); v.ponto('a', () => v3(X[1] + .1, y + .95, .5));
  return t => { po(t); C.forEach((c, i) => { const d = .62 + .02 * sin(t * 1.3 + i); c[0].position.x = X[i] - d; c[1].position.x = X[i] + d; }); F[0](v3(X[0] - .34, y, .05), v3(.32, 0, 0)); F[1](v3(X[0] + .34, y, .05), v3(-.32, 0, 0)); F[2](v3(X[1] - .34, y, .05), v3(.1, 0, 0)); F[3](v3(X[1] + .34, y, .05), v3(-.1, 0, 0)); D.forEach(({ lado, p, w }, i) => { o.position.set(X[1] + lado * .62 + p.x, y + p.y, p.z); o.rotation.z = Math.atan2(p.y, p.x) + PI / 2 + .25 * sin(t * 2 + w); o.updateMatrix(); W.setMatrixAt(i, o.matrix); }); W.instanceMatrix.needsUpdate = true; P[0](0, v3(X[0], y - .72, .2)); P[1](0, v3(X[1], y - .7, .7)); };
};
/** Entre dois elétrons, a repulsão elétrica engole a atração da gravidade. */
const gravidade: Lugar = v => {
  const po = estrelas(v), y = M + .35, d = .85, X = 5.85; [-1, 1].forEach(s => carga(v, -1, .36, [X + s * d, y, 0])); const E = [vetor(v, FORCA, .07), vetor(v, FORCA, .07)], P = placar(v, ['1 seguido de 42 zeros'], .34, '#ffffff', 11); v.muitas(new THREE.SphereGeometry(.014, 10, 8), { cor: '#8df0a0', luz: 1.2, contorno: 0, relevo: 0 }, 2, (i, o) => o.position.set(X + (i ? 1 : -1) * (d - .5), y, .3)); const n = 42, Z = v.muitas(new THREE.TorusGeometry(.07, .02, 10, 22), { cor: CAMPO, luz: .9, contorno: 0, relevo: 0 }, n, () => {}), o = new THREE.Object3D(); v.ponto('e', () => v3(X + d + 1.0, y + .08, .1)); v.ponto('g', () => v3(X + d - .5, y + .02, .3)); return t => { po(t); const f = 1.05 + .06 * sin(t * 2); E.forEach((e, i) => { const s = i ? 1 : -1; e(v3(X + s * (d + .4), y, .05), v3(s * f, 0, 0)); }); const u = fase(t, 8, .12) * 1.6 * n; for (let i = 0; i < n; i++) { o.position.set(4.05 + (i % 21) * .18, Y + .45 - Math.floor(i / 21) * .3, .2); o.scale.setScalar(i < u ? 1 : .001); o.updateMatrix(); Z.setMatrixAt(i, o.matrix); } Z.instanceMatrix.needsUpdate = true; P(0, v3(X, Y - .3, .2)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const coulomb: Mergulho = {
  id: 'summary-fisica-forca-eletrica-lei-de-coulomb', materia: 'fisica', nome: 'A força entre duas cargas',
  atos: [
    { trilho: 'O par', quando: 'Assim que se aproximam', onde: 'Entre duas cargas', titulo: ['Iguais se afastam.', 'Opostas se buscam.'], tom: 'noite', lugar: par, dura: 9,
      texto: 'Duas cargas interagem à distância, na reta que passa pelas duas. Sinais iguais se repelem; opostos se atraem. As forças formam um par de ação e reação: mesmo tamanho, sentidos contrários, uma em cada carga. Vale até quando uma é cem vezes maior que a outra: a força é a mesma nas duas.',
      gancho: 'E se elas ficarem mais longe?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Repulsão', em: 'r', d: 4, nota: 'Mesmo sinal: cada seta aponta para longe da outra carga.' }, { t: 'Atração', em: 'a', d: 4, nota: 'Sinais opostos: cada seta aponta para a outra carga.' }, { t: 'Mesma reta', em: 'd', d: 4, nota: 'A força nunca sai da linha que une as duas cargas.' }],
      previsao: { pergunta: 'Dobrando a distância, a força fica…', opcoes: ['a metade', 'um quarto'], certa: 1, porque: 'Ela depende do quadrado da distância: 2² = 4.' } },
    { trilho: 'A distância', quando: 'Ao afastar', onde: 'Na régua e no gráfico', titulo: ['O dobro de longe.', 'Um quarto da força.'], tom: 'bancada', lugar: quadrado, dura: 12,
      texto: 'A lei de Coulomb: F = k·|Q₁·Q₂|/r². Dobrar uma das cargas dobra a força. Dobrar a distância divide por quatro; triplicar divide por nove. No vácuo, k = 9 × 10⁹ em unidades do SI. Passe microcoulomb para coulomb e centímetro para metro antes de fazer qualquer conta.',
      gancho: 'E com três cargas?', planos: plano, retrato: .5,
      rotulos: [{ t: 'F', em: 'u', d: 4, nota: 'À distância r. É a referência para comparar.' }, { t: 'F/4', em: 'q', d: 4, nota: 'À distância 2r. O erro mais comum é marcar F/2.' }, { t: 'F/9', em: 'n', d: 4, nota: 'À distância 3r. A curva desce depressa e nunca zera.' }] },
    { trilho: 'A soma', quando: 'Com três cargas', onde: 'Num canto reto', titulo: ['Uma de cada vez.', 'Depois, some setas.'], tom: 'tarde', lugar: soma, dura: 9,
      texto: 'Cada par interage como se as outras cargas não estivessem ali. Calcule a força de cada vizinha, desenhe as setas e some como vetores. Aqui, com 4 N para a direita e 3 N para baixo, a resultante é 5 N, e não 7. Só se somam os números quando as setas estão na mesma reta.',
      gancho: 'O meio em volta importa?', planos: plano, retrato: .7,
      rotulos: [{ t: '4 N', em: 'a', d: 4, nota: 'Empurrão da carga que está à esquerda. Ela repele.' }, { t: '3 N', em: 'b', d: 4, nota: 'Empurrão da carga que está em cima, mais fraco.' }, { t: 'Resultante: 5 N', em: 'r', d: 4, nota: 'A diagonal do retângulo formado pelas duas setas.' }] },
    { trilho: 'O meio', quando: 'Ao mergulhar o par', onde: 'No ar e na água', titulo: ['A água se mete.', 'A força despenca.'], tom: 'ceu', lugar: meio, dura: 10,
      texto: 'O k depende do meio. Na água, a força entre as mesmas cargas cai cerca de 80 vezes. As moléculas de água são polares: viram o lado oposto para cada carga e a disfarçam. É assim que o sal de cozinha se dissolve. Os íons, que se atraíam com força no cristal, se soltam.',
      gancho: 'Isso é muito ou pouco, perto da gravidade?', planos: plano, retrato: .5,
      rotulos: [{ t: 'No ar', em: 'v', d: 4, nota: 'Quase igual ao vácuo: usa-se o mesmo valor de k.' }, { t: 'Na água', em: 'a', d: 4, nota: 'As moléculas cercam cada carga e enfraquecem a atração.' }],
      previsao: { pergunta: 'Entre dois elétrons, qual força é maior?', opcoes: ['a gravitacional', 'a elétrica'], certa: 1, porque: 'E não é por pouco: são 42 ordens de grandeza.' } },
    { trilho: 'A gravidade', quando: 'Na mesma distância', onde: 'Entre dois elétrons', titulo: ['As fórmulas são gêmeas.', 'As forças, não.'], tom: 'aurora', lugar: gravidade, dura: 10,
      texto: 'As duas leis têm a mesma forma e caem com r². Mas, entre dois elétrons, a elétrica é 10⁴² vezes maior. A gravidade só atrai; a elétrica também repele. Os planetas são neutros, e por isso a gravidade manda no céu.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Elétrica', em: 'e', d: 4, nota: 'É ela que segura átomos, moléculas e o seu corpo.' }, { t: 'Gravitacional', em: 'g', d: 4, nota: 'Existe, mas nesta escala nem um ponto daria para ver.' }] },
  ],
  fecho: 'Cargas no numerador, distância ao quadrado embaixo. O sinal diz se atrai ou repele; o meio diz quanto.',
};
