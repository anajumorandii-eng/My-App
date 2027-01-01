import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { deCima, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, no3, varetas, type P2 } from '../pecasPlana';

const { sin, PI } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const arremesso: Lugar = v => {
  chao(v, -2.75, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), g = v.grupoVazio({}); criatura(v, 'basquete', .5, { pai: g }, { contorno: .4, lustro: .8, relevo: .03 }); const H = 2.35, x0 = 3.9, y0 = -2.5, L = 3.9, f = (k: number): P2 => [x0 + L * k, y0 + 4 * H * k * (1 - k)], R = varetas(v, 60, '#ffffff', .016), E = varetas(v, 1, TA, .02), T = placar(v, ['h = 4x − x²'], .36, '#ffffff', 8); let k0 = .5; for (let i = 0; i < 60; i++) R(i, no3(f(i / 60), .05), no3(f((i + .55) / 60), .05)); E(0, v3(x0 + L / 2, y0, .05), v3(x0 + L / 2, y0 + H, .05)); v.ponto('v', () => no3(f(.5), .1)); v.ponto('a', () => no3(f(0), .1)); v.ponto('b', () => no3(f(1), .1)); v.ponto('o', () => no3(f(k0), .25));
  return t => { po(t); k0 = fase(t, 5, .12); const q = f(k0); g.position.set(q[0], q[1], .2); g.rotation.set(t * 3, 0, t * 2); T(0, v3(5.85, -2.55, 1.1)); };
};
const coefs: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [5.9, -1.4] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const }, p = cartesiano(v, K), G = grafico(v, 120, TB, p, K.X, K.Y, .036), P = pontos(v, 1, TC, .11), Q = [[1, 0], [.3, 0], [-.6, 0], [.6, -2]], T = placar(v, ['a = 1', 'a = 0,3: mais aberta', 'a = −0,6: para baixo', 'c = −2: desceu'], .35, '#ffffff', 11); let a = 1, c = 0; v.ponto('c', () => no3(p(0, c), .1)); v.ponto('g', () => { const x = Math.min(2.2, Math.sqrt(2.6 / Math.abs(a))); return no3(p(x, a * x * x + c), .1); });
  return t => { po(t); const { i, j, k, q } = passos(t, 15, .9, 4, .35); a = mistura(Q[i][0], Q[j][0], k); if (Math.abs(a) < .02) a = .02; c = mistura(Q[i][1], Q[j][1], k); G(x => a * x * x + c); P(0, no3(p(0, c), .1)); T(q, v3(5.9, -3.12, .5)); };
};
const raizes: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.9, -1.75] as P2, e: .48, X: [-1, 6] as const, Y: [-2, 4] as const }, p = cartesiano(v, K), G = grafico(v, 120, TB, p, K.X, K.Y, .036), E = varetas(v, 16, TA, .018), P = pontos(v, 3, '#ffffff', .1), H = [-1, 0, 1], T = placar(v, ['duas raízes: 2 e 4', 'uma raiz dupla: 3', 'nenhuma raiz real'], .34, '#ffffff', 11); let h = -1; for (let i = 0; i < 16; i++) E(i, no3(p(3, -2 + i * 6 / 16)), no3(p(3, -2 + (i + .55) * 6 / 16))); v.ponto('v', () => no3(p(3, h), .1)); v.ponto('e', () => no3(p(3, 3.9))); v.ponto('c', () => no3(p(3 + Math.sqrt(2.4 - h), 2.4), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .3, 3, .35); h = mistura(H[i], H[j], k); G(x => (x - 3) ** 2 + h); const r = Math.sqrt(Math.max(0, -h)); P(0, no3(p(3 - r, 0), .1), h <= .02 ? 1 : 0); P(1, no3(p(3 + r, 0), .1), h <= .02 ? 1 : 0); P(2, no3(p(3, h), .1)); T(q, v3(5.9, -3.05, .5)); };
};
const cercado: Lugar = v => {
  const y = -2.3; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), M = varetas(v, 4, '#c98a4a', .05), E = varetas(v, 40, '#a86a32', .045), c = v3(5.6, y, -.1), e = .41, g = v.grupoVazio({ em: [5.6, 0, 0] }); criatura(v, 'galinha', .8, { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, y); const T = placar(v, ['2 × 8 = 16 m²', '5 × 5 = 25 m²', '7 × 3 = 21 m²'], .34, '#ffffff', 9, 56), A = [2, 5, 7]; let w = 5; v.ponto('l', () => v3(c.x, y + .25, c.z + (10 - w) * e / 2)); v.ponto('h', () => v3(c.x + w * e / 2, y + .25, c.z)); v.ponto('g', () => v3(g.position.x, y + .6, g.position.z));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .6, 3, .4); w = mistura(A[i], A[j], k); const W = w * e / 2, D = (10 - w) * e / 2, C = [[-W, -D], [W, -D], [W, D], [-W, D]].map(([a, b]) => v3(c.x + a, y + .28, c.z + b)); C.forEach((a, n) => { const b = C[(n + 1) % 4]; M(n, a, b); for (let s = 0; s < 10; s++) { const m = a.clone().lerp(b, s / 10); E(n * 10 + s, v3(m.x, y, m.z), v3(m.x, y + .38, m.z)); } }); g.position.x = c.x + (W - .4) * sin(t * .5) * .7; g.position.z = c.z + (D - .4) * sin(t * .37) * .5; g.rotation.y = PI / 2 + sin(t * .5) * .8; T(q, v3(c.x, y + .1, 2.1)); };
};
const fatores: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.9, -1.5] as P2, e: .46, X: [-1, 6] as const, Y: [-3, 4] as const }, p = cartesiano(v, K), G = grafico(v, 120, TB, p, K.X, K.Y, .036), P = pontos(v, 3, '#ffffff', .1), N = pontos(v, 1, TC, .12), T = placar(v, ['y = a(x − 1)(x − 5)', 'em x = 3: −4a = −2', 'a = 1/2'], .35, '#ffffff', 11); G(x => .5 * (x - 1) * (x - 5)); P(0, no3(p(1, 0), .1)); P(1, no3(p(5, 0), .1)); N(0, no3(p(3, -2), .1)); v.ponto('a', () => no3(p(1, 0), .1)); v.ponto('b', () => no3(p(5, 0), .1)); v.ponto('v', () => no3(p(3, -2), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -3.1, .55)); };
};

export const quadratica: Mergulho = {
  id: 'summary-matematica-funcao-quadratica', materia: 'matematica', orgaos: ['basquete', 'galinha'], nome: 'A curva que volta',
  atos: [
    { trilho: 'O arremesso', quando: 'Ao soltar a bola', onde: 'Na quadra', titulo: ['Sobe, para', 'e desce igual.'], tom: 'bancada', lugar: arremesso, dura: 10, planos: plano, retrato: .5,
      texto: 'Uma bola no ar desenha uma parábola. Aqui, h = 4x − x². Sai do chão em x = 0, volta ao chão em x = 4, e o ponto mais alto fica bem no meio: x = 2, altura 4. O termo com x² é quem faz a curva voltar. Sem ele, seria uma reta, e a bola nunca desceria.',
      gancho: 'O que cada número faz?', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'O ponto mais alto, na metade entre as duas raízes.' }, { t: 'x = 0', em: 'a', d: 4, nota: 'Altura zero na saída: é esta a primeira raiz.' }, { t: 'x = 4', em: 'b', d: 4, nota: 'Altura zero na chegada: é a segunda raiz.' }],
      previsao: { pergunta: 'Raízes 0 e 10. Em que x está o ponto mais alto?', opcoes: ['5', '10'], certa: 0, porque: 'O vértice fica na metade do caminho entre as raízes.' } },
    { trilho: 'Os números', quando: 'Ao mudar a e c', onde: 'Em ax² + c', titulo: ['O a abre ou vira.', 'O c sobe ou desce.'], tom: 'ceu', lugar: coefs, dura: 15, planos: plano, retrato: .5,
      texto: 'O a manda na boca: positivo, para cima; negativo, para baixo. Perto de zero, a curva abre; longe de zero, fecha. O c é a altura em x = 0, onde a curva corta o eixo y. O b desloca o vértice para o lado. Leia primeiro o sinal de a: ele já diz se existe ponto mais alto ou mais baixo.',
      gancho: 'E onde ela cruza o chão?', rotulos: [{ t: 'c', em: 'c', d: 4, nota: 'Troque x por zero, e só sobra o valor de c.' }, { t: 'Abertura', em: 'g', d: 4, nota: 'Depende do tamanho de a, sem contar o sinal.' }] },
    { trilho: 'As raízes', quando: 'Ao levantar a curva', onde: 'Sobre o eixo x', titulo: ['Duas, uma', 'ou nenhuma.'], tom: 'noite', lugar: raizes, dura: 13, planos: plano, retrato: .5,
      texto: 'Levante a parábola devagar. Com o vértice embaixo do eixo, duas raízes. Encostado, uma só. Acima, nenhuma real. Quem avisa é o delta, b² − 4ac: positivo, zero ou negativo. A reta tracejada é o eixo de simetria, x = −b/2a. As raízes ficam à mesma distância dela, uma de cada lado.',
      gancho: 'Para que serve o vértice?', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'Fica em x = −b/2a, com altura igual a −Δ/4a.' }, { t: 'Eixo de simetria', em: 'e', d: 4, nota: 'Dobre aqui, e um lado cai em cima do outro.' }, { t: 'Curva', em: 'c', d: 4, nota: 'Subiu sem mudar de forma: só a altura é outra.' }] },
    { trilho: 'O cercado', quando: 'Com 20 m de cerca', onde: 'No galinheiro', titulo: ['A mesma cerca.', 'Qual cabe mais?'], tom: 'campo', lugar: cercado, dura: 12, planos: deCima(56), retrato: .5,
      texto: 'Com 20 m de cerca, os dois lados somam 10. Se um é x, o outro é 10 − x, e a área é x(10 − x). Com 2, dá 16. Com 7, dá 21. Com 5, dá 25: o máximo. As raízes são 0 e 10, e o vértice está no meio. Problema de maior área, maior lucro ou menor custo: procure o vértice.',
      gancho: 'E montar a fórmula pelo gráfico?', rotulos: [{ t: 'x', em: 'l', d: 4, nota: 'O lado que escolhemos, de 0 a 10 metros. Não mais.' }, { t: '10 − x', em: 'h', d: 4, nota: 'O outro lado, que encolhe quando o primeiro cresce.' }, { t: 'Galinha', em: 'g', d: 4, nota: 'Tem mais espaço quando o cercado é quadrado.' }],
      previsao: { pergunta: 'Com 40 m de cerca, a maior área retangular é…', opcoes: ['400 m²', '100 m²'], certa: 1, porque: 'Os lados somam 20: o melhor é 10 × 10.' } },
    { trilho: 'Os fatores', quando: 'Ao ler o gráfico', onde: 'Nas raízes', titulo: ['Viu as raízes?', 'Já tem quase tudo.'], tom: 'aurora', lugar: fatores, dura: 12, planos: plano, retrato: .5,
      texto: 'Se as raízes são 1 e 5, a fórmula é y = a(x − 1)(x − 5). Falta só o a, e qualquer outro ponto entrega. Em x = 3 o gráfico mostra −2: a · 2 · (−2) = −2, então a = 1/2. Três pontos resolvem a parábola. Com o vértice à vista, use a outra forma: y = a(x − m)² + n.',
      gancho: '', rotulos: [{ t: 'Raiz 1', em: 'a', d: 4, nota: 'Em x = 1, o fator (x − 1) zera o produto todo.' }, { t: 'Raiz 5', em: 'b', d: 4, nota: 'Em x = 5, quem zera tudo é o fator (x − 5).' }, { t: '(3, −2)', em: 'v', d: 4, nota: 'O terceiro ponto: é ele que revela o valor de a.' }] },
  ],
  fecho: 'O a diz para que lado abre, o c é a altura em zero, e o delta conta as raízes. Máximo ou mínimo mora no vértice, no meio delas.',
};
