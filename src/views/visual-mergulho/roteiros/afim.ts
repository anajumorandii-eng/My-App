import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, retas } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { min, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const vela: Lugar = v => {
  const Y = -2.75, K = { em: [5.3, -2.35] as P2, e: .29, X: [0, 10] as const, Y: [0, 10] as const, numeros: false, grade: false }; chao(v, Y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), p = cartesiano(v, K), R = varetas(v, 1, TA, .036), P = pontos(v, 1, '#ffffff', .1), C = v.malha(new THREE.CylinderGeometry(.26, .28, 1, 50), { cor: '#f4e8cc', mancha: '#e0cfa4', manchas: .5, relevo: .05, lustro: .5, contorno: .4 }, {}), F = v.malha(new THREE.SphereGeometry(.11, 30, 30).scale(.8, 1.9, .8), { cor: '#ffc060', luz: 1.4, contorno: 1, borda: '#fff4c0', relevo: 0 }, {}), W = varetas(v, 1, '#2a1c10', .016), T = placar(v, ['0 h: 20 cm', '2,5 h: 15 cm', '5 h: 10 cm', '7,5 h: 5 cm', '10 h: acabou'], .32, '#ffffff', 8); v.malha(new THREE.CylinderGeometry(.5, .42, .1, 60), { cor: '#b08a4a', lustro: 1.4, relevo: .02, contorno: .5 }, { em: [4.25, Y + .05, .2] }); let h = 5; const alt = () => Math.max(.02, 2.4 * (1 - h / 10)), topo = () => Y + .1 + alt(); v.ponto('v', () => v3(4.25, topo() + .3, .3)); v.ponto('p', () => no3(p(h, 10 - h), .1)); v.ponto('z', () => no3(p(10, 0)));
  return t => { po(t); h = min(10, fase(t, 15, .05) * 11.5); C.scale.y = alt(); C.position.set(4.25, Y + .1 + alt() / 2, .2); const on = h < 9.95 ? 1 : 0; W(0, v3(4.25, topo(), .2), v3(4.25, topo() + .1, .2), on); F.visible = on > 0; F.position.set(4.25 + .01 * sin(t * 9), topo() + .24, .2); F.scale.set(1, 1 + .08 * sin(t * 11), 1); R(0, no3(p(0, 10)), no3(p(h, 10 - h))); P(0, no3(p(h, 10 - h), .1)); T(Math.round(h / 2.5), v3(7.2, -.35, .2)); };
};
const ritmo: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const }, p = cartesiano(v, K), R = retas(v, 1, TA, p, K.X, K.Y, .036), B = pontos(v, 1, TC, .1), H = varetas(v, 2, TB, .03), M = [1, 0, -.5], T = placar(v, ['a = 1: cresce', 'a = 0: constante', 'a = −1/2: decresce'], .35, '#ffffff', 10); let a = 1; B(0, no3(p(0, 1), .1)); v.ponto('b', () => no3(p(0, 1), .1)); v.ponto('r', () => no3(p(2, 2 * a + 1)));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .9, 3, .35); a = mistura(M[i], M[j], k); R(0, [a, -1, 1]); H(0, no3(p(1, a + 1), .08), no3(p(2, a + 1), .08)); H(1, no3(p(2, a + 1), .08), no3(p(2, 2 * a + 1), .08), Math.abs(a) > .03 ? 1 : 0); T(q, v3(5.9, -3.1, .5)); };
};
const planos2: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.6, -2.4] as P2, e: .5, X: [0, 7] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), A = retas(v, 1, TB, p, K.X, K.Y, .034), B = retas(v, 1, TC, p, K.X, K.Y, .034), P = pontos(v, 2, '#ffffff', .1), L = varetas(v, 1, '#ffffff', .014), g = v.grupoVazio({ em: [3.95, -1.5, .3] }); criatura(v, 'celular', 1.3, { pai: g }, { cor: '#2a3040', pintado: false, relevo: 0, contorno: .6, borda: '#a8c4ff', lustro: 1.2 }); v.malha(new THREE.PlaneGeometry(.5, 1.06), { cor: '#0e2a4a', luz: .5, contorno: 0, relevo: 0 }, { pai: g, em: [0, 0, .06] }); [.18, .3, .46, .38, .62].forEach((h, i) => v.malha(new THREE.PlaneGeometry(.06, h), { cor: TC, luz: .9, contorno: 0, relevo: 0 }, { pai: g, em: [-.17 + i * .085, -.4 + h / 2, .066] })); A(0, [0, 1, -3]); B(0, [.5, -1, 1]); const T = placar(v, ['2 GB: 30 contra 20', '4 GB: 30 contra 30', '6 GB: 30 contra 40'], .34, '#ffffff', 10), X = [2, 4, 6]; let x = 4; v.ponto('a', () => no3(p(.8, 3))); v.ponto('b', () => no3(p(5.8, 3.9))); v.ponto('p', () => no3(p(4, 3), .1));
  return t => { po(t); g.rotation.y = .3 + .15 * sin(t * .4); const { i, j, k, q } = passos(t, 12, .6, 3, .4); x = mistura(X[i], X[j], k); L(0, no3(p(x, 0)), no3(p(x, Math.max(3, .5 * x + 1)))); P(0, no3(p(x, 3), .1)); P(1, no3(p(x, .5 * x + 1), .1)); T(q, v3(5.9, -3.05, .5)); };
};
const dobroCena: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = [{ em: [3.9, -2.3] as P2, e: .44, X: [0, 4] as const, Y: [0, 5] as const, numeros: false }, { em: [6.25, -2.3] as P2, e: .44, X: [0, 4] as const, Y: [0, 5] as const, numeros: false }], p = K.map(k => cartesiano(v, k)), R = K.map((k, i) => retas(v, 1, [TD, TC][i], p[i], k.X, k.Y, .034)), P = pontos(v, 4, '#ffffff', .085), L = varetas(v, 4, '#ffffff', .012); R[0](0, [1, -1, 0]); R[1](0, [1, -1, 1]); const A = placar(v, ['x dobra, y dobra'], .25, TD, 10), B = placar(v, ['x dobra, 3 vira 5'], .25, TC, 10), T = placar(v, ['proporcional só com b = 0'], .32, '#ffffff', 13); [0, 1].forEach(i => [2, 4].forEach((x, n) => { const y = x + i; P(i * 2 + n, no3(p[i](x, y), .1)); L(i * 2 + n, no3(p[i](x, 0)), no3(p[i](x, y))); })); A(0, v3(4.8, -2.58, .2)); B(0, v3(7.15, -2.58, .2)); v.ponto('a', () => no3(p[0](0, 0))); v.ponto('b', () => no3(p[1](0, 1))); v.ponto('c', () => no3(p[1](4, 5)));
  return t => { po(t); T(0, v3(5.9, -3.1, .6)); };
};
const zero: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.55, -1.6] as P2, e: .46, X: [0, 8] as const, Y: [-2, 4] as const }, p = cartesiano(v, K), R = grafico(v, 60, TB, p, K.X, K.Y), N = grafico(v, 60, TC, p, K.X, K.Y), Z = pontos(v, 1, TA, .12), f = (x: number) => .5 * x - 2, T = placar(v, ['ax + b = 0', 'x = −b/a', '0,5x − 2 = 0: x = 4'], .35, '#ffffff', 10); R(f, 4, 8); N(f, 0, 4); Z(0, no3(p(4, 0), .1)); v.ponto('z', () => no3(p(4, 0), .1)); v.ponto('n', () => no3(p(1, -1.5))); v.ponto('p', () => no3(p(7, 1.5)));
  return t => { po(t); T(passos(t, 11, .6, 3).i, v3(5.9, -3.05, .5)); };
};

export const afim: Mergulho = {
  id: 'summary-matematica-funcao-constante-e-funcao-afim', materia: 'matematica', orgaos: ['celular'], nome: 'Sempre no mesmo ritmo',
  atos: [
    { trilho: 'A vela', quando: 'Hora após hora', onde: 'Na mesa escura', titulo: ['Perde 2 cm', 'em cada hora.'], tom: 'bancada', lugar: vela, dura: 15, planos: plano, retrato: .5,
      texto: 'Uma vela de 20 cm queima 2 cm por hora. Depois de x horas, sobra 20 − 2x. O ritmo é sempre o mesmo, e é isso que faz o gráfico ser uma reta. Função afim: f(x) = ax + b. O a é o ritmo, −2; o b é o começo, 20. Viu "por hora", "por quilo", "por pessoa"? Pense em afim.',
      gancho: 'E se o ritmo mudar de sinal?', rotulos: [{ t: 'Vela', em: 'v', d: 4, nota: 'Diminui a mesma medida em cada hora que passa.' }, { t: 'Altura agora', em: 'p', d: 4, nota: 'O ponto da reta que corresponde a este instante.' }, { t: 'Acaba em 10 h', em: 'z', d: 4, nota: 'Onde 20 − 2x dá zero: é a raiz da função.' }],
      previsao: { pergunta: 'Nessa vela, quanto sobra depois de 3 horas e meia?', opcoes: ['13 cm', '7 cm'], certa: 0, porque: '20 − 2 × 3,5 = 13. O 7 é o que queimou.' } },
    { trilho: 'O ritmo', quando: 'Ao mudar o a', onde: 'Com b = 1', titulo: ['Positivo sobe.', 'Zero fica. Negativo desce.'], tom: 'ceu', lugar: ritmo, dura: 12, planos: plano, retrato: .5,
      texto: 'O a diz quanto y muda quando x aumenta 1. Positivo: cresce. Negativo: decresce. Zero: não muda nada, e a função é constante, uma reta deitada completa, não um ponto. Para achar o a com dois valores: variação do y dividida pela do x. O b você lê em x = 0.',
      gancho: 'Quando a constante compensa?', rotulos: [{ t: 'b', em: 'b', d: 4, nota: 'Não depende do a: toda reta passa por esse ponto.' }, { t: 'a', em: 'r', d: 4, nota: 'A subida do degrau quando x avança uma unidade.' }] },
    { trilho: 'Os planos', quando: 'Ao escolher a internet', onde: 'Entre fixo e por uso', titulo: ['Até 4, um.', 'Depois de 4, o outro.'], tom: 'noite', lugar: planos2, dura: 12, planos: plano, retrato: .5,
      texto: 'Plano azul: 30 reais, use quanto quiser. É constante. Plano rosa: 10 reais mais 5 por giga. É afim. Iguale: 10 + 5x = 30, x = 4. Usa menos de 4 GB? O rosa é mais barato. Mais de 4? O azul. Nas questões, ache o empate primeiro e depois teste um valor de cada lado.',
      gancho: 'Afim é regra de três?', rotulos: [{ t: 'Fixo: 30', em: 'a', d: 4, nota: 'Reta deitada: o preço ignora o quanto você usa.' }, { t: 'Por uso', em: 'b', d: 4, nota: 'Começa em 10 e sobe 5 reais a cada giga. Sempre.' }, { t: 'Empate', em: 'p', d: 4, nota: 'Em 4 GB, os dois cobram os mesmos 30 reais.' }] },
    { trilho: 'O dobro', quando: 'Ao dobrar o x', onde: 'Com e sem começo', titulo: ['Só dobra junto', 'quem parte do zero.'], tom: 'campo', lugar: dobroCena, dura: 11, planos: plano, retrato: .5,
      texto: 'Dobrar o x dobra o y? Só se b = 0. À esquerda, y = x: 2 vira 4, e 2 vira 4. À direita, y = x + 1: com 2 dá 3, com 4 dá 5, e não 6. Regra de três serve para a proporcional, que passa pela origem. Numa corrida de táxi, com bandeirada, ela erra. Cheque o valor em x = 0 antes.',
      gancho: 'E quando a função dá zero?', rotulos: [{ t: 'Passa na origem', em: 'a', d: 4, nota: 'Zero de x, zero de y: aqui vale regra de três.' }, { t: 'Começa em 1', em: 'b', d: 4, nota: 'O valor inicial não dobra quando o x dobra.' }, { t: 'Só 5', em: 'c', d: 4, nota: 'Por regra de três daria 6, e estaria errado.' }] },
    { trilho: 'O zero', quando: 'Ao cruzar o eixo', onde: 'Em f(x) = 0,5x − 2', titulo: ['Antes, negativa.', 'Depois, positiva.'], tom: 'aurora', lugar: zero, dura: 11, planos: plano, retrato: .5,
      texto: 'A raiz é o x que zera a função: ax + b = 0, então x = −b/a. Aqui, 4. É ali que a reta cruza o eixo x e troca de sinal. Numa empresa, é o ponto de equilíbrio: antes dele, prejuízo; depois, lucro. Não confunda: a raiz se lê no eixo x; o b, no eixo y.',
      gancho: '', rotulos: [{ t: 'Raiz: 4', em: 'z', d: 4, nota: 'O único ponto em que a função afim vale zero.' }, { t: 'Negativa', em: 'n', d: 4, nota: 'Abaixo do eixo: aqui a saída é menor que zero.' }, { t: 'Positiva', em: 'p', d: 4, nota: 'Acima do eixo: aqui a saída é maior que zero.' }],
      previsao: { pergunta: 'A raiz de f(x) = −3x + 12 é…', opcoes: ['4', '12'], certa: 0, porque: '−3x + 12 = 0 dá x = 4. O 12 é o b.' } },
  ],
  fecho: 'f(x) = ax + b: a é o ritmo, b é o começo. Com a = 0, é constante. Raiz em −b/a. Regra de três, só quando b = 0.',
};
