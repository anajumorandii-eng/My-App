import type { Lugar, Mergulho } from '../tipos';
import * as THREE from 'three';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, type P2 } from '../pecasPlana';

const { sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
/** Retângulo por canto, largura e altura. */
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const comum: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), A = poligono(v, 4, TB, { opaco: .8 }), B = poligono(v, 4, TC, { opaco: .8 }), y = -2.1, h = 1.4, T = placar(v, ['3x + 6: duas peças', '3(x + 2): uma só'], .36, '#ffffff', 10), R = [placar(v, ['3x'], .32, '#10303a', 2), placar(v, ['6'], .32, '#3a1030', 2)]; let d = .5; v.ponto('a', () => no3([4.2 - d / 2 + 1, y + h])); v.ponto('b', () => no3([6.25 + d / 2 + .5, y + h])); v.ponto('h', () => no3([4.2 - d / 2, y + h / 2]));
  return t => { po(t); const { i, k, q } = passos(t, 10, .9, 2, .4); d = .7 * (i ? k : 1 - k); const x = 4.2 - d / 2; A(ret(x, y, 2.05, h)); B(ret(6.25 + d / 2, y, 1.0, h)); R[0](0, v3(x + 1.02, y + .55, .06)); R[1](0, v3(6.75 + d / 2, y + .55, .06)); T(q, v3(5.8, -2.85, .5)); };
};
const cento: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), a = 1.75, b = .62, F = [TB, TC, TC, TA].map(c => poligono(v, 4, c, { opaco: .82 })), T = placar(v, ['103² = (100 + 3)²', '10 000 + 300 + 300 + 9', '103² = 10 609'], .36, '#ffffff', 11); letreiros(v, [['100²', 5.35, -1.55, .08], ['300', 6.55, -1.55, .08], ['300', 5.35, -.38, .08], ['9', 6.55, -.38, .08]], .25, '#1c2430', {}, 4); v.ponto('q', () => no3([4.9, -1.0])); v.ponto('t', () => no3([6.7, -1.9])); v.ponto('c', () => no3([6.6, -.1]));
  return t => { po(t); const e = .05 + .05 * sin(t * .6), x = 4.45, y = -2.45; F[0](ret(x, y, a, a)); F[1](ret(x + a + e, y, b, a)); F[2](ret(x, y + a + e, a, b)); F[3](ret(x + a + e, y + a + e, b, b)); T(passos(t, 12, .9, 3).i, v3(5.75, -3.02, .5)); };
};
const tesoura: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), a = 2.0, b = .8, x = 4.2, y = -2.45, A = poligono(v, 4, TB, { opaco: .82 }), B = poligono(v, 4, TC, { opaco: .82 }), V = poligono(v, 4, '#ffffff', { opaco: .05, fio: .01 }), T = placar(v, ['a² − b²', '(a + b)(a − b)', '52² − 48² = 100 × 4'], .37, '#ffffff', 10); let k0 = 0; v.ponto('v', () => no3([x + a - b / 2, y + a - b / 2])); v.ponto('p', () => no3([x + .5, y + .6])); v.ponto('m', () => no3([mistura(x + a - .3, x + a + .4, k0), mistura(y + .8, y + .8, k0)]));
  return t => { po(t); const { i, k, q } = passos(t, 15, .6, 3, .4); k0 = i === 0 ? k : i === 1 ? 1 : 1 - k; const w = a - b; A(ret(x, y, a, w)); V(ret(x + w, y + w, b, b), k0 < .5); const g = k0 * Math.PI / 2, cx = mistura(x + w / 2, x + a + b / 2, k0), cy = mistura(y + w + b / 2, y + w / 2, k0), c = Math.cos(g), s = Math.sin(g); B(ret(-w / 2, -b / 2, w, b).map(([p, r]) => [cx + p * c - r * s, cy + p * s + r * c] as P2)); T(q, v3(5.8, -3.02, .5)); };
};
const cubo: Lugar = v => {
  chao(v, -3.1, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), a = 1.15, b = .55, G = v.grupoVazio({ em: [5.8, -1.05, 0], escala: .88 }), L = [a, b], P = [0, 1].flatMap(i => [0, 1].flatMap(j => [0, 1].map(k => ({ i, j, k, m: v.malha(new THREE.BoxGeometry(L[i], L[j], L[k]), { cor: [TB, TD, TC, TA][i + j + k], relevo: .02, lustro: .9, contorno: .5, borda: '#ffffff' }, { pai: G }) })))), T = placar(v, ['a³ + 3a²b + 3ab² + b³', '(a + b)³'], .38, '#ffffff', 11), pos = (i: number, e: number) => (i ? a / 2 + e : -b / 2 - e), w = v3(); let e0 = .3; const em = (i: number, j: number, k: number) => G.localToWorld(w.set(pos(i, e0), pos(j, e0), pos(k, e0)).clone()); v.ponto('a', () => em(0, 0, 0)); v.ponto('b', () => em(1, 1, 1)); v.ponto('c', () => em(0, 1, 0));
  return t => { po(t); const { i, k, q } = passos(t, 11, .1, 2, .4); e0 = .26 * (i ? k : 1 - k) + .01; G.rotation.set(.35, .55 + .25 * sin(t * .3), 0); P.forEach(({ i: x, j, k: z, m }) => m.position.set(pos(x, e0), pos(j, e0), pos(z, e0))); T(q, v3(5.8, -2.86, 1.5)); };
};
const furo: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [5.0, -2.2] as P2, e: .46, X: [-2, 5] as const, Y: [0, 5] as const }, p = cartesiano(v, K), G = grafico(v, 120, TB, p, K.X, K.Y, .038), O = pontos(v, 1, TA, .13), I = pontos(v, 1, '#1c3024', .085), T = placar(v, ['(x² − 4)/(x − 2)', '(x + 2)(x − 2)/(x − 2)', 'x + 2, com x ≠ 2'], .36, '#ffffff', 11); G(x => x + 2); O(0, no3(p(2, 4), .1)); I(0, no3(p(2, 4), .2)); v.ponto('f', () => no3(p(2, 4), .1)); v.ponto('r', () => no3(p(0, 2), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.8, -3.02, .5)); };
};

export const tecnicasAlgebricas: Mergulho = {
  id: 'summary-matematica-tecnicas-algebricas', materia: 'matematica', orgaos: [], nome: 'Álgebra que se recorta',
  atos: [
    { trilho: 'O comum', quando: 'Ao juntar as peças', onde: 'Com a mesma altura', titulo: ['A altura é igual?', 'Ponha em evidência.'], tom: 'ceu', lugar: comum, dura: 10, planos: plano, retrato: .5,
      texto: 'Um retângulo de 3 por x e outro de 3 por 2. Os dois têm altura 3, então encaixam: viram um só, de 3 por x + 2. Isso é fatorar: 3x + 6 = 3(x + 2). Trocar soma por produto. Por que interessa? Porque um produto que dá zero entrega a resposta: um dos fatores é zero.',
      gancho: 'E quando a soma está ao quadrado?', rotulos: [{ t: '3 por x', em: 'a', d: 4, nota: 'Área 3x: não sabemos a medida, mas a forma serve.' }, { t: '3 por 2', em: 'b', d: 4, nota: 'Área 6: o número esconde o mesmo fator 3.' }, { t: 'Altura 3', em: 'h', d: 4, nota: 'O fator comum: está presente nas duas parcelas.' }] },
    { trilho: 'O quadrado', quando: 'De cabeça', onde: 'Em 103²', titulo: ['São quatro peças.', 'Não duas.'], tom: 'bancada', lugar: cento, dura: 12, planos: plano, retrato: .5,
      texto: 'Quanto é 103²? Parta o lado em 100 e 3. O quadrado se divide em quatro: 10 000, duas tiras de 300 e um canto de 9. Total 10 609. Em letras: (a + b)² = a² + 2ab + b². O erro campeão é esquecer as duas tiras e escrever a² + b². Olhe a figura: faltariam os dois retângulos.',
      gancho: 'E a diferença de dois quadrados?', rotulos: [{ t: 'a²', em: 'q', d: 4, nota: 'O quadrado grande, com o lado de 100 inteiro.' }, { t: 'ab, duas vezes', em: 't', d: 4, nota: 'Uma tira ao lado e outra em cima: por isso 2ab.' }, { t: 'b²', em: 'c', d: 4, nota: 'O canto pequeno, que fecha o quadrado maior.' }],
      previsao: { pergunta: '(x − 5)² é igual a…', opcoes: ['x² − 10x + 25', 'x² − 25'], certa: 0, porque: 'Há sempre o termo do meio: 2 · x · 5.' } },
    { trilho: 'O recorte', quando: 'Ao mudar a peça de lugar', onde: 'Com uma tesoura', titulo: ['Tire um quadrado,', 'e sobra um retângulo.'], tom: 'noite', lugar: tesoura, dura: 15, planos: plano, retrato: .5,
      texto: 'De um quadrado de lado a, recorte um de lado b. Sobra um L. Corte a peça de cima, gire e encoste na direita: formou um retângulo de a + b por a − b. Então a² − b² = (a + b)(a − b). Serve para contas: 52² − 48² = 100 × 4 = 400, sem calcular quadrado nenhum.',
      gancho: 'E em três dimensões?', rotulos: [{ t: 'b² retirado', em: 'v', d: 4, nota: 'O quadrado que saiu: é ele que se subtrai.' }, { t: 'Fica parado', em: 'p', d: 4, nota: 'Um retângulo com base a e altura a − b. Não se move.' }, { t: 'Muda de lugar', em: 'm', d: 4, nota: 'Mesma área depois do giro: nada se perdeu no corte.' }] },
    { trilho: 'O cubo', quando: 'Ao abrir o bloco', onde: 'Em oito pedaços', titulo: ['Oito blocos', 'num cubo só.'], tom: 'aurora', lugar: cubo, dura: 11, planos: plano, retrato: .5,
      texto: 'Corte um cubo de lado a + b nas três direções. Saem oito blocos: um grande, a³; três placas, a²b; três barras, ab²; e um cubinho, b³. Por isso (a + b)³ = a³ + 3a²b + 3ab² + b³. Os números 1, 3, 3, 1 não são para decorar: são a contagem das peças.',
      gancho: 'E quando há divisão?', rotulos: [{ t: 'a³', em: 'a', d: 4, nota: 'O maior dos blocos, com as três medidas iguais a a.' }, { t: 'b³', em: 'b', d: 4, nota: 'O menor dos blocos, no canto oposto ao maior.' }, { t: 'a²b', em: 'c', d: 4, nota: 'Uma das três placas: duas medidas a e uma medida b.' }] },
    { trilho: 'O corte', quando: 'Ao simplificar', onde: 'Em cima e embaixo', titulo: ['Fator se corta.', 'Parcela, nunca.'], tom: 'campo', lugar: furo, dura: 12, planos: plano, retrato: .5,
      texto: '(x² − 4)/(x − 2): fatore em cima, e (x + 2)(x − 2) tem o mesmo fator de baixo. Corte: sobra x + 2. Mas x = 2 continua proibido, e a reta fica com um furo. Já em (x + 2)/x não há o que cortar: o x de cima é parcela, não fator. Teste: com x = 4 dá 1,5, e não 2.',
      gancho: '', rotulos: [{ t: 'Furo em x = 2', em: 'f', d: 4, nota: 'A fração original dividiria por zero nesse ponto.' }, { t: 'y = x + 2', em: 'r', d: 4, nota: 'Em todos os outros pontos, é a mesma reta.' }],
      previsao: { pergunta: '(x² + 3x)/x, com x ≠ 0, é…', opcoes: ['x + 3', 'x² + 3'], certa: 0, porque: 'x(x + 3)/x: o x é fator de tudo, e pode sair.' } },
  ],
  fecho: 'Fatorar é trocar soma por produto. (a + b)² tem o termo do meio; a² − b² vira (a + b)(a − b). E só se corta o que multiplica tudo.',
};
