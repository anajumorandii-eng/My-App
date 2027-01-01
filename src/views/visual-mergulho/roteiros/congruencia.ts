import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, canto, gira, no3, poligono, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
/** Peça em L: não tem eixo nem centro, então denuncia qualquer giro ou espelhamento. */
const ELE: readonly P2[] = [[-.5, -.7], [.5, -.7], [.5, -.3], [-.05, -.3], [-.05, .7], [-.5, .7]];
const leva = (c: P2, a = 0, k = 1, espelho = 1): P2[] => ELE.map(p => gira([c[0] + p[0] * k * espelho, c[1] + p[1] * k], c, a));

const sobrepor: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), A = poligono(v, 6, TB, { opaco: .3, z: -.12 }), B = poligono(v, 6, TA, { opaco: .55, z: .1 }), T = placar(v, ['a caminho', 'coincidem: congruentes'], .28, '#ffffff', 12), a: P2 = [7.3, -1.3]; let c: P2 = [4.4, -1.2]; A(leva(a, -.35)); v.ponto('m', () => no3(c, .15)); v.ponto('f', () => v3(a[0] + .25, a[1] - .5, 0));
  return t => { po(t); const u = fase(t, 9, .35), k = trecho(u, .12, .6) - trecho(u, .94, 1); c = [4.5 + (a[0] - 4.5) * k, -1.1 + (a[1] + 1.1) * k + .5 * sin(PI * k)]; B(leva(c, 1.5 - 1.85 * k)); T(k > .995 ? 1 : 0, v3(5.9, -2.7, .2)); };
};
const tres: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), C: P2[] = [[4.35, -1.3], [6.05, -1.3], [7.75, -1.3]], F = C.map(() => poligono(v, 6, '#ffffff', { opaco: .12, fio: .01, z: -.1 })), M = [TA, TB, TC].map(k => poligono(v, 6, k, { opaco: .6, z: .08 })), R = varetas(v, 1, '#ffffff', .016), N = pontos(v, 1, '#ffffff', .06), T = ['desliza', 'gira', 'espelha'].map((x, i) => { const p = placar(v, [x], .25, [TA, TB, TC][i], 6); return () => p(0, v3(C[i][0], -2.72, .2)); }), k = .62; v.ponto('t', () => v3(C[0][0], -.4, .1)); v.ponto('g', () => no3([C[1][0], C[1][1]])); v.ponto('e', () => v3(C[2][0], -.35, 0));
  F[0](leva([C[0][0] - .36, C[0][1]], 0, k)); F[1](leva([C[1][0] - .36, C[1][1] + .2], 0, k)); F[2](leva([C[2][0] - .38, C[2][1]], 0, k)); R(0, v3(C[2][0], -2.3, 0), v3(C[2][0], -.35, 0)); N(0, no3(C[1]));
  return t => { po(t); T.forEach(f => f()); const u = fase(t, 7, .6), q = trecho(u, .1, .55) - trecho(u, .9, 1); M[0](leva([C[0][0] - .36 + .76 * q, C[0][1]], 0, k)); M[1](leva([C[1][0] - .36, C[1][1] + .2], 0, k).map(p => gira(p, C[1], -150 * G * q))); M[2](leva([C[2][0] - .38, C[2][1]], 0, k).map(p => [C[2][0] + (p[0] - C[2][0]) * cos(PI * q), p[1]] as P2)); };
};
const criterios: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), A = poligono(v, 3, TA, { opaco: .4 }), B = poligono(v, 3, TB, { opaco: .4 }), C = poligono(v, 3, TC, { opaco: .35 }), S = [0, 1, 2].map(() => setor(v, '#ffffff', { opaco: .5 })), T = [placar(v, ['LAL: só há um'], .24, '#ffffff', 9), placar(v, ['AAA: há infinitos'], .24, '#ffffff', 10)], f = (o: P2, k: number): P2[] => [o, [o[0] + 1.5 * k, o[1]], [o[0] + 1.05 * k * cos(58 * G), o[1] + 1.05 * k * sin(58 * G)]]; let g: P2[] = f([6.5, -2], 1); v.ponto('l', () => no3([4.1, -2.0])); v.ponto('k', () => no3(g[1])); v.ponto('a', () => no3([6.5, -2.0]));
  return t => { po(t); const u = fase(t, 8, .5), k = trecho(u, .05, .4) - trecho(u, .92, 1), L = f([4.1, -2], 1); A(L); S[0](L[0], .34, 0, 58 * G); const q = L.map(p => [p[0], p[1] + 1.5 * (1 - k) * .55] as P2); B(q); const s = 1 + .32 * sin(t * .8); g = f([6.5, -2], s); C(g); S[1](g[0], .3, 0, 58 * G); canto(S[2], g, 1, .3); T[0](0, v3(4.8, -2.6, .2)); T[1](0, v3(7.4, -2.6, .2)); };
};
const nela: Lugar = v => {
  const po = poeira(v, 150, '#ffffff', .015), g = v.grupoVazio({ em: [5.9, -1.3, -.2], gira: [0, 0, -PI / 2] }); criatura(v, 'borboleta', 4.1, { pai: g, gira: [PI / 2, 0, 0] }, { relevo: .02, contorno: .5, lustro: .5 }); const X = varetas(v, 1, TA, .02), L = varetas(v, 3, '#ffffff', .012), P = pontos(v, 6, TC, .055, { luz: 1.2 }), D: P2[] = [[1.25, .42], [.85, -.05], [.5, -.62]]; v.ponto('x', () => v3(5.9, .05, .2)); v.ponto('p', () => no3([5.9 - D[0][0], -1.3 + D[0][1]], .3)); v.ponto('q', () => no3([5.9 + D[0][0], -1.3 + D[0][1]], .3));
  return t => { po(t); X(0, v3(5.9, -2.9, .2), v3(5.9, .15, .2)); D.forEach((d, i) => { const k = .5 + .5 * sin(Math.min(1, Math.max(0, fase(t, 7, .5) * 2 - i * .2)) * PI - PI / 2), y = -1.3 + d[1]; P(2 * i, v3(5.9 - d[0], y, .28)); P(2 * i + 1, v3(5.9 - d[0] + 2 * d[0] * k, y, .28)); L(i, v3(5.9 - d[0], y, .26), v3(5.9 - d[0] + 2 * d[0] * k, y, .26)); }); };
};
const razao: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), A = poligono(v, 6, TB, { opaco: .5 }), B = poligono(v, 6, TD, { opaco: .5 }), K = Array.from({ length: 11 }, (_, i) => .5 + i * .1), T = placar(v, K.map(k => 'k = ' + k.toFixed(1).replace('.', ',')), .34, '#ffffff', 5), U = placar(v, ['semelhantes', 'congruentes'], .28, TA, 8); A(leva([4.5, -1.3])); v.ponto('a', () => v3(4.6, -1.8, .1)); v.ponto('b', () => v3(7.3, -1.8, .1));
  return t => { po(t); const s = sin(t * .5 + 2.2), i = Math.round(5 + 5 * Math.sign(s) * Math.max(0, Math.abs(s) - .25) / .75), k = K[i]; B(leva([7.3, -1.3], 0, k)); T(i, v3(5.9, -1.1, .2)); U(i === 5 ? 1 : 0, v3(5.9, -2.75, .3)); };
};

export const congruencia: Mergulho = {
  id: 'summary-matematica-simetrias-e-congruencias', materia: 'matematica', orgaos: ['borboleta'], nome: 'Uma sobre a outra',
  atos: [
    { trilho: 'Sobrepor', quando: 'Ao mover a peça', onde: 'Em cima da outra', titulo: ['Encaixou inteira?', 'É congruente.'], tom: 'bancada', lugar: sobrepor, dura: 9, planos: plano, retrato: .5,
      texto: 'Duas figuras são congruentes quando uma cobre a outra por inteiro: mesma forma e mesmo tamanho. Pode deslizar, girar e até virar do avesso; só não pode esticar. A posição não conta. Por isso duas peças podem parecer diferentes na página e serem a mesma figura, apenas em outro canto e com outra inclinação.',
      gancho: 'Que movimentos valem?', rotulos: [{ t: 'Peça', em: 'm', d: 4, nota: 'Muda de lugar e de rumo, nunca de medida.' }, { t: 'Lugar dela', em: 'f', d: 4, nota: 'Coberto sem sobra: lados e ângulos são iguais.' }] },
    { trilho: 'Os movimentos', quando: 'Ao mudar de posição', onde: 'Três vezes, lado a lado', titulo: ['Deslize, gire', 'ou vire no espelho.'], tom: 'campo', lugar: tres, dura: 7, planos: plano, retrato: .5,
      texto: 'São os movimentos rígidos, ou isometrias. A translação desliza; a rotação gira em torno de um ponto; a reflexão espelha numa reta. Nenhum muda a distância entre dois pontos da figura, e é isso que garante a congruência. Juntar vários também não muda. O espelho só inverte o sentido: o L vira um L ao contrário.',
      gancho: 'Quanto preciso medir para ter certeza?', rotulos: [{ t: 'Translação', em: 't', d: 4, nota: 'Todos os pontos andam o mesmo tanto, no mesmo rumo.' }, { t: 'Rotação', em: 'g', d: 4, nota: 'Um ponto fica parado e a figura gira em volta.' }, { t: 'Reflexão', em: 'e', d: 4, nota: 'Cada ponto passa para o outro lado, à mesma distância.' }],
      previsao: { pergunta: 'Qual destas transformações não conserva o tamanho?', opcoes: ['ampliação', 'reflexão'], certa: 0, porque: 'Ampliar muda as distâncias: dá uma figura semelhante, não congruente.' } },
    { trilho: 'Os critérios', quando: 'Ao comparar triângulos', onde: 'Com três medidas', titulo: ['Três medidas bastam.', 'Três ângulos, não.'], tom: 'noite', lugar: criterios, dura: 8, planos: plano, retrato: .5,
      texto: 'Um triângulo tem seis medidas, mas três bem escolhidas o prendem. Três lados, LLL. Dois lados e o ângulo entre eles, LAL. Dois ângulos e o lado entre eles, ALA. Já três ângulos, AAA, fixam só a forma: o da direita cresce e encolhe sem mudar nenhum deles. Sem um lado, não há congruência provada.',
      gancho: 'Uma figura pode coincidir consigo?', rotulos: [{ t: 'Ângulo entre', em: 'l', d: 4, nota: 'Os dois lados medidos saem deste mesmo canto.' }, { t: 'Mesmo ângulo', em: 'a', d: 4, nota: 'Não muda, por mais que o triângulo cresça.' }, { t: 'Lado solto', em: 'k', d: 4, nota: 'Sem medida fixa, o tamanho fica em aberto.' }] },
    { trilho: 'Consigo mesma', quando: 'Ao espelhar a borboleta', onde: 'De uma asa à outra', titulo: ['Espelhe, e ela', 'volta a ser ela.'], tom: 'aurora', lugar: nela, dura: 7, planos: plano, retrato: .5,
      texto: 'Simetria é congruência da figura com ela própria. Espelhada na linha do corpo, a borboleta cai sobre si mesma: cada mancha de uma asa tem par na outra, à mesma distância do eixo. O desenho real tem pequenas falhas; o modelo matemático, não. Se a volta é por giro, a simetria é de rotação.',
      gancho: 'E quando o tamanho muda?', rotulos: [{ t: 'Eixo', em: 'x', d: 4, nota: 'A linha do espelho: o que está nela não sai do lugar.' }, { t: 'Ponto', em: 'p', d: 4, nota: 'Uma marca da asa, a certa distância do eixo.' }, { t: 'Par', em: 'q', d: 4, nota: 'À mesma distância, do outro lado da linha.' }] },
    { trilho: 'Quando k é 1', quando: 'Ao ampliar e reduzir', onde: 'Entre duas figuras', titulo: ['Mesma forma sempre.', 'Mesmo tamanho, só em 1.'], tom: 'ceu', lugar: razao, dura: 12, planos: plano, retrato: .5,
      texto: 'A figura verde muda de tamanho e conserva a forma: é semelhante à azul, com razão k. Quando k passa por 1, as medidas se igualam e a semelhança vira congruência. Toda figura congruente é semelhante; a volta não vale. Trocar as duas palavras é o erro mais comum do capítulo.',
      gancho: '', rotulos: [{ t: 'Referência', em: 'a', d: 4, nota: 'A figura com que se compara: nela, k vale 1.' }, { t: 'Comparada', em: 'b', d: 4, nota: 'Cada lado é k vezes o lado correspondente.' }],
      previsao: { pergunta: 'Dois quadrados quaisquer são sempre…', opcoes: ['semelhantes', 'congruentes'], certa: 0, porque: 'Todos têm a mesma forma, mas os lados podem medir diferente.' } },
  ],
  fecho: 'Congruente é mesma forma e mesmo tamanho: k = 1. Deslizar, girar e espelhar conservam tudo. Simetria é a figura congruente com ela mesma.',
};
