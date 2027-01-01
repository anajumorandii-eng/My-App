import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { deCima, placar, solo } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano, regiao, retas } from '../pecasPlano';
import { TA, TB, TC, TD, meio, no3, poligono, rumo, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const J = { em: [4.15, -2.3] as P2, e: .56, X: [0, 7] as const, Y: [0, 5] as const }, r0 = [3, 4, -12] as const, P0: P2 = [5, 3], F0: P2 = [3.2, .6];

const rio: Lugar = v => {
  const y = -2.3, e = .62, O = v3(5.7, y, 1.25), zR = O.z - 4 * e; solo(v, y, '#6f9a3c', '#4f7a2c'); const po = poeira(v, 80, '#fff6d0', .014), g = v.grupoVazio({ em: [O.x, 0, O.z] }), b = criatura(v, 'capivara', 1.15, { pai: g, gira: [0, PI / 2, 0] }, { contorno: .4 }); encosta(b, y); v.malha(new THREE.PlaneGeometry(40, 9, 1, 1).rotateX(-PI / 2), { cor: '#3f9fd0', mancha: '#7fd0f0', manchas: .35, grao: 1.2, relevo: .12, lustro: 1.4, denso: true, opaco: .96, contorno: 0 }, { em: [O.x, y + .03, zR - 4.5], ordem: 3 }); const L = varetas(v, 1, TA, .035), N = varetas(v, 1, '#ffffff', .018), X = [3, 1, 0], T = placar(v, ['caminho torto: 5 m', 'menos torto: 4,1 m', 'reto: 4 m'], .3, '#ffffff', 11, 52); let x = 0; N(0, v3(O.x, y + .03, O.z), v3(O.x, y + .03, zR)); v.ponto('c', () => v3(O.x, y + .75, O.z)); v.ponto('p', () => v3(O.x, y + .05, zR)); v.ponto('m', () => v3(O.x + x * e, y + .05, zR));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .9, 3, .4); x = mistura(X[i], X[j], k); L(0, v3(O.x, y + .05, O.z), v3(O.x + x * e, y + .05, zR)); T(q, v3(5.7, y + .1, 2.35)); };
};
const formula: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, J), R = retas(v, 1, TA, p, J.X, J.Y, .034), D = varetas(v, 1, TC, .04), P = pontos(v, 2, '#ffffff', .09), S = setor(v, TD), T = placar(v, ['3 · 5 + 4 · 3 − 12 = 15', '√(3² + 4²) = 5', 'distância: 15/5 = 3'], .33, '#ffffff', 13); R(0, r0); P(0, no3(p(...P0), .08)); S(p(...F0), .2, rumo(F0, P0), rumo(F0, P0) + PI / 2, true); v.ponto('p', () => no3(p(...P0))); v.ponto('f', () => no3(p(...F0))); v.ponto('r', () => no3(p(.7, 2.475)));
  return t => { po(t); const { i } = passos(t, 12, .9, 3), k = Math.min(1, .2 + (t % 6) / 3); D(0, no3(p(...P0), .06), no3(p(...meio(P0, F0, k)), .06)); P(1, no3(p(...F0), .08), k > .98 ? 1 : 0); T(i, v3(5.9, -3.02, .5)); };
};
const lados: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), p = cartesiano(v, J), A = regiao(v, TB, p, J.X, J.Y, { opaco: .26 }), B = regiao(v, TC, p, J.X, J.Y, { opaco: .3 }), R = retas(v, 1, TA, p, J.X, J.Y, .034), P = pontos(v, 1, '#ffffff', .11), D: P2[] = [[5, 3], [2, 1.5], [1, 1]], T = placar(v, ['(5, 3) dá +15: um lado', '(2; 1,5) dá 0: na reta', '(1, 1) dá −5: outro lado'], .32, '#ffffff', 13); A([r0]); B([[-3, -4, 12]]); R(0, r0); let q = D[0]; v.ponto('q', () => no3(p(...q), .1)); v.ponto('a', () => no3(p(5.8, 1.1))); v.ponto('b', () => no3(p(.75, .35)));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 12, .9, 3, .4); q = meio(D[i], D[j], k); P(0, no3(p(...q), .1)); T(w, v3(5.9, -3.02, .5)); };
};
const altura: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), p = cartesiano(v, J), F = poligono(v, 3, TB, { opaco: .45, fio: .02 }), H = varetas(v, 1, TC, .04), K = varetas(v, 1, TA, .045), S = setor(v, TD), B: P2 = [4, 0], C: P2 = [0, 3], T = placar(v, ['base: 4² + 3² = 5²', 'altura: distância 3', 'área = 5 × 3/2 = 7,5'], .33, '#ffffff', 13); F([p(...B), p(...P0), p(...C)]); H(0, no3(p(...P0), .07), no3(p(...F0), .07)); K(0, no3(p(...B), .07), no3(p(...C), .07)); S(p(...F0), .2, rumo(F0, P0), rumo(F0, P0) + PI / 2, true); v.ponto('v', () => no3(p(...P0))); v.ponto('h', () => no3(meio(p(...P0), p(...F0), .5))); v.ponto('b', () => no3(p(1, 2.25)));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -3.02, .5)); };
};
const faixa: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), p = cartesiano(v, J), F = regiao(v, TD, p, J.X, J.Y, { opaco: .24 }), R = retas(v, 1, TA, p, J.X, J.Y, .034), Q = retas(v, 1, TB, p, J.X, J.Y, .034), D = varetas(v, 1, TC, .045), S = setor(v, '#ffffff'), T = placar(v, ['3x + 4y = 12   3x + 4y = 22', '(22 − 12)/5 = 2'], .31, '#ffffff', 14); F([r0, [-3, -4, 22]]); R(0, r0); Q(0, [3, 4, -22]); let a: P2 = [2, 1.5]; const b = (): P2 => [a[0] + 1.2, a[1] + 1.6]; v.ponto('a', () => no3(p(.6, 2.55))); v.ponto('b', () => no3(p(1.2, 4.6))); v.ponto('d', () => no3(p(...meio(a, b(), .5))));
  return t => { po(t); const s = .2 * sin(t * .7); a = [2 + 4 * s, 1.5 - 3 * s]; D(0, no3(p(...a), .07), no3(p(...b()), .07)); S(p(...a), .18, rumo(a, b()), rumo(a, b()) + PI / 2, true); T(passos(t, 10, .25, 2).i, v3(5.9, -3.02, .5)); };
};

export const pontoReta: Mergulho = {
  id: 'summary-matematica-distancia-entre-um-ponto-e-uma-reta', materia: 'matematica', orgaos: ['capivara'], nome: 'O caminho mais curto',
  atos: [
    { trilho: 'O atalho', quando: 'Ao ir beber água', onde: 'A 4 metros do rio', titulo: ['De todos os caminhos,', 'o reto é o menor.'], tom: 'campo', lugar: rio, dura: 12, planos: deCima(50), retrato: .5,
      texto: 'Uma capivara quer chegar à margem. Há infinitos caminhos em linha reta, mas um é o mais curto: o que chega em ângulo reto. Qualquer outro é hipotenusa de um triângulo em que ele é cateto. Andou 3 m de lado? O caminho vira √(4² + 3²) = 5. Distância de ponto a reta é sempre a perpendicular.',
      gancho: 'Dá para calcular sem desenhar?', rotulos: [{ t: 'Ponto', em: 'c', d: 4, nota: 'De onde se mede. Aqui, a capivara no pasto.' }, { t: 'Pé da perpendicular', em: 'p', d: 4, nota: 'O ponto da margem que está mais perto de todos.' }, { t: 'Onde chega', em: 'm', d: 4, nota: 'Quanto mais longe do pé, mais comprido o caminho.' }] },
    { trilho: 'A fórmula', quando: 'Ao pôr o ponto na reta', onde: 'Em 3x + 4y − 12 = 0', titulo: ['Substitua.', 'Divida pela raiz.'], tom: 'ceu', lugar: formula, dura: 12, planos: plano, retrato: .5,
      texto: 'Passe tudo para um lado: 3x + 4y − 12 = 0. Ponha o ponto (5, 3): 15 + 12 − 12 = 15. Ainda não é a distância: esse número cresce se você multiplicar a equação por 2. Divida por √(3² + 4²) = 5, e o exagero some: 15 ÷ 5 = 3. Em letras: |ax₀ + by₀ + c| ÷ √(a² + b²).',
      gancho: 'E se der negativo?', rotulos: [{ t: '(5, 3)', em: 'p', d: 4, nota: 'As coordenadas entram no lugar do x e do y.' }, { t: 'Pé', em: 'f', d: 4, nota: 'Nem é preciso achá-lo: a fórmula pula essa etapa.' }, { t: 'Reta', em: 'r', d: 4, nota: 'Precisa estar com o zero isolado de um dos lados.' }],
      previsao: { pergunta: 'A distância da origem a 6x + 8y − 20 = 0 é…', opcoes: ['2', '20'], certa: 0, porque: '|−20| ÷ √(36 + 64) = 20 ÷ 10 = 2.' } },
    { trilho: 'O sinal', quando: 'Ao tirar o módulo', onde: 'Dos dois lados', titulo: ['O sinal diz', 'de que lado está.'], tom: 'noite', lugar: lados, dura: 12, planos: plano, retrato: .5,
      texto: 'O módulo existe porque distância não é negativa. Mas olhe o sinal antes de apagá-lo. De um lado da reta, a conta dá positivo; do outro, negativo; em cima dela, zero. Dois pontos com sinais opostos estão separados pela reta: o segmento entre eles precisa cruzá-la. Cai muito em prova.',
      gancho: 'Para que serve num triângulo?', rotulos: [{ t: 'Ponto testado', em: 'q', d: 4, nota: 'Ao cruzar a reta, o resultado passa pelo zero.' }, { t: 'Positivo', em: 'a', d: 4, nota: 'Todos os pontos azuis dão resultado acima de zero.' }, { t: 'Negativo', em: 'b', d: 4, nota: 'Todos os pontos rosa dão resultado abaixo de zero.' }] },
    { trilho: 'A altura', quando: 'Ao apoiar na base', onde: 'Num triângulo torto', titulo: ['A altura é', 'essa distância.'], tom: 'bancada', lugar: altura, dura: 12, planos: plano, retrato: .5,
      texto: 'O triângulo está torto, e nenhum lado acompanha os eixos. Sem problema. Base: a distância entre (4, 0) e (0, 3) é 5. Altura: a distância do outro vértice até a reta da base é 3. Área: 5 × 3 ÷ 2 = 7,5. A mesma ideia dá o raio de uma circunferência que tangencia uma reta.',
      gancho: 'E entre duas paralelas?', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'O ponto (5, 3), do lado oposto à base escolhida.' }, { t: 'Altura: 3', em: 'h', d: 4, nota: 'Em ângulo reto com a base, não com o eixo x.' }, { t: 'Base: 5', em: 'b', d: 4, nota: 'Hipotenusa de catetos 4 e 3, sobre os eixos.' }] },
    { trilho: 'A faixa', quando: 'Ao deslizar a régua', onde: 'Entre duas paralelas', titulo: ['Em qualquer ponto,', 'a mesma largura.'], tom: 'campo', lugar: faixa, dura: 10, planos: plano, retrato: .5,
      texto: 'Entre paralelas, a distância é igual em todo lugar. Deixe as duas com os mesmos a e b e subtraia os números soltos: (22 − 12) ÷ 5 = 2. Cuidado: se uma vier como 6x + 8y = 44, divida por 2 antes. Sem igualar os coeficientes, a subtração não quer dizer nada.',
      gancho: '', rotulos: [{ t: 'Primeira', em: 'a', d: 4, nota: 'A reta 3x + 4y = 12, a mais próxima da origem.' }, { t: 'Segunda', em: 'b', d: 4, nota: 'A reta 3x + 4y = 22: mesmo a e mesmo b da outra.' }, { t: 'Largura: 2', em: 'd', d: 4, nota: 'Desliza pela faixa inteira sem mudar de tamanho.' }] },
  ],
  fecho: 'Distância de ponto a reta é na perpendicular: |ax₀ + by₀ + c| ÷ √(a² + b²). O sinal, antes do módulo, diz de que lado o ponto está.',
};
