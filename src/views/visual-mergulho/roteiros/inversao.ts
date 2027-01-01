import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, retas } from '../pecasPlano';
import { ficha, grafico, maquina } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { min, sqrt, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const Q5 = { em: [4.35, -2.4] as P2, e: .55, X: [0, 6] as const, Y: [0, 5] as const };

const volta: Lugar = v => {
  chao(v, -3.25, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), y1 = -.75, y2 = -2.05; maquina(v, [5.05, y1], 1.05, '× 2', TB); maquina(v, [6.85, y1], 1.05, '+ 1', TC); maquina(v, [6.85, y2], 1.05, '− 1', TC); maquina(v, [5.05, y2], 1.05, '÷ 2', TB); const F = ficha(v, ['3', '6', '7'], TA, .22), L = varetas(v, 7, '#ffffff', .014); [[3.75, 4.5, y1], [5.6, 6.3, y1], [7.4, 8.1, y1], [7.4, 8.1, y2], [5.6, 6.3, y2], [3.75, 4.5, y2]].forEach(([a, b, y], i) => L(i, v3(a, y, .02), v3(b, y, .02))); L(6, v3(8.1, y1, .02), v3(8.1, y2, .02)); const T = placar(v, ['ida: 3 vira 7', 'volta: 7 vira 3'], .36, '#ffffff', 9); let q: P2 = [4, y1]; v.ponto('i', () => v3(5.05, y1 + .38, .15)); v.ponto('v', () => v3(5.05, y2 + .38, .15)); v.ponto('x', () => v3(q[0], q[1] + .2, .3));
  return t => { po(t); const u = fase(t, 12, .6) * 10.6, A = 4.35, B = 1.3; q = u < A ? [3.75 + u, y1] : u < A + B ? [8.1, y1 - (u - A)] : [8.1 - min(4.35, u - A - B), y2]; const n = q[0] < 5.05 ? 0 : q[0] < 6.85 ? 1 : 2, some = u < A || u > A + B ? [5.05, 6.85].some(c => Math.abs(q[0] - c) < .5) : false; F(n, q, some ? 0 : 1); T(u < A + B / 2 ? 0 : 1, v3(5.9, -2.98, .5)); };
};
const termometros: Lugar = v => {
  chao(v, -3.25, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), g = v.grupoVazio({ em: [5.9, -1.15, -.1] }); criatura(v, 'termometro', 2.9, { pai: g }, { relevo: .02, contorno: .4, borda: '#ffffff', lustro: .9 }); g.scale.set(2.8, 1, 2.8); const T = placar(v, ['0 °C: 32 °F', '37 °C: 98,6 °F', '100 °C: 212 °F'], .36, '#ffffff', 9), I = placar(v, ['F = 1,8C + 32'], .3, TB, 9), O = placar(v, ['C = (F − 32)/1,8'], .3, TC, 9); I(0, v3(4.7, -.85, .1)); O(0, v3(7.15, -.85, .1)); const S = varetas(v, 6, '#ffffff', .022), fl = (i: number, a: number, b: number, y: number) => { S(i, v3(a, y, .1), v3(b, y, .1)); const d = Math.sign(b - a) * .14; S(i + 1, v3(b, y, .1), v3(b - d, y + .09, .1)); S(i + 2, v3(b, y, .1), v3(b - d, y - .09, .1)); }; fl(0, 4.1, 5.3, -.5); fl(3, 7.7, 6.5, -.5); v.ponto('i', () => v3(4.7, -.5, .1)); v.ponto('v', () => v3(7.1, -.5, .1)); v.ponto('t', () => v3(5.9, -1.3, .3));
  return t => { po(t); g.rotation.y = .25 * sin(t * .4); T(passos(t, 12, .9, 3).i, v3(5.9, -2.98, .5)); };
};
const espelho: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), p = cartesiano(v, Q5), D = retas(v, 1, '#ffffff', p, [0, 5], Q5.Y, .016, .02), A = grafico(v, 90, TB, p, Q5.X, Q5.Y), B = grafico(v, 90, TC, p, Q5.X, Q5.Y), P = pontos(v, 2, '#ffffff', .1), L = varetas(v, 1, TA, .02), f = (x: number) => 2 ** x, T = placar(v, ['f passa em (1, 2)', 'a inversa passa em (2, 1)'], .34, '#ffffff', 12); D(0, [1, -1, 0]); A(f, 0, 2.32); B(x => Math.log2(x), 1, 5); let x = 1; v.ponto('a', () => no3(p(x, f(x)), .1)); v.ponto('b', () => no3(p(f(x), x), .1)); v.ponto('d', () => no3(p(4.3, 4.3)));
  return t => { po(t); x = 1 + .9 * sin(t * .5); const a = p(x, f(x)), b = p(f(x), x); P(0, no3(a, .1)); P(1, no3(b, .1)); L(0, no3(a, .08), no3(b, .08)); T(passos(t, 10, .2, 2).i, v3(5.9, -3.05, .5)); };
};
const confusao: Lugar = v => {
  chao(v, -3.25, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), Y = [-.6, -1.5, -2.4], C = ['#ffffff', TD, TC], K = Y.map((y, i) => { const F = poligono(v, 4, C[i], { opaco: .22, fio: .018, esp: .08, z: -.08, borda: C[i] }); F([[4.0, y - .36], [7.8, y - .36], [7.8, y + .36], [4.0, y + .36]]); return y; }); letreiros(v, [['f(x) = 2x + 1', 5.9, K[0], .05], ['inversa: (x − 1)/2', 5.9, K[1], .05], ['um sobre: 1/(2x + 1)', 5.9, K[2], .05]], .32, '#ffffff', {}, 12); const T = placar(v, ['para x = 7:  15', 'para x = 7:  3', 'para x = 7:  1/15'], .34, '#ffffff', 10), M = varetas(v, 4, TA, .03); v.ponto('f', () => v3(7.8, K[0] + .3, .05)); v.ponto('i', () => v3(7.8, K[1] + .3, .05)); v.ponto('u', () => v3(7.8, K[2] + .3, .05));
  return t => { po(t); const { i } = passos(t, 12, .9, 3), y = K[i], q = [[3.95, y - .41], [7.85, y - .41], [7.85, y + .41], [3.95, y + .41]].map(([a, b]) => v3(a, b, .06)); q.forEach((a, n) => M(n, a, q[(n + 1) % 4])); T(i, v3(5.9, -3.08, .6)); };
};
const metade: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [5.5, -2.3] as P2, e: .55, X: [-2, 4] as const, Y: [-1, 4] as const }, p = cartesiano(v, K), A = grafico(v, 90, TB, p, K.X, K.Y), G = grafico(v, 60, '#ffffff', p, K.X, K.Y, .012), B = grafico(v, 90, TC, p, K.X, K.Y), D = retas(v, 1, '#ffffff', p, [-1, 4], K.Y, .012, .02), P = pontos(v, 2, TA, .1), L = varetas(v, 1, TA, .02), T = placar(v, ['x² inteiro: 4 vem de 2 e −2', 'só x ≥ 0: a inversa é √x'], .33, '#ffffff', 14); let i0 = 0; v.ponto('a', () => no3(p(i0 ? 1.7 : -1.7, 2.89))); v.ponto('b', () => no3(i0 ? p(3.4, sqrt(3.4)) : p(2, 4), .1));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 2); i0 = i; A(x => x * x, i ? 0 : -2, 2); G(x => x * x, -2, 0, i); B(x => sqrt(x), 0, 4 * min(1, u / .5), i); D(0, [1, -1, 0], i); P(0, no3(p(2, 4), .1), 1 - i); P(1, no3(p(-2, 4), .1), 1 - i); L(0, no3(p(-2, 4), .08), no3(p(2, 4), .08), 1 - i); T(i, v3(5.9, -3.05, .5)); };
};

export const inversao: Mergulho = {
  id: 'summary-matematica-inversao-de-funcoes', materia: 'matematica', orgaos: ['termometro'], nome: 'O caminho de volta',
  atos: [
    { trilho: 'A volta', quando: 'Ao desfazer a conta', onde: 'Na esteira de baixo', titulo: ['O último a entrar', 'é o primeiro a sair.'], tom: 'bancada', lugar: volta, dura: 12, planos: plano, retrato: .5,
      texto: 'Na ida, dobra e soma 1: o 3 vira 7. Na volta, desfaça na ordem contrária: tire 1 e divida por 2. O 7 vira 3. A inversa é a função que leva de volta, e se escreve f⁻¹. Com sapato e meia é igual: a meia entra primeiro e sai por último. Aplicar f e depois f⁻¹ devolve o x.',
      gancho: 'E numa fórmula de verdade?', rotulos: [{ t: 'Ida', em: 'i', d: 4, nota: 'Primeiro dobra, depois soma 1: f(x) = 2x + 1.' }, { t: 'Volta', em: 'v', d: 4, nota: 'Primeiro tira 1, depois divide: (x − 1)/2.' }, { t: 'Ficha', em: 'x', d: 4, nota: 'Sai com 3, chega a 7 e retorna como 3 de novo.' }] },
    { trilho: 'Os graus', quando: 'Ao ler uma febre', onde: 'Em Celsius e Fahrenheit', titulo: ['Uma fórmula vai.', 'A outra volta.'], tom: 'ceu', lugar: termometros, dura: 12, planos: plano, retrato: .5,
      texto: 'De Celsius para Fahrenheit: multiplique por 1,8 e some 32. Febre de 37 °C? 98,6 °F. E para voltar? Isole o C: tire 32, divida por 1,8. Na prova é isso: escreva y = f(x), isole o x e troque os nomes no fim. Duas etapas, e a inversa aparece. Confira com um valor conhecido, como 0 e 32.',
      gancho: 'Que cara tem o gráfico dela?', rotulos: [{ t: 'De C para F', em: 'i', d: 4, nota: 'Recebe Celsius e devolve Fahrenheit: a ida.' }, { t: 'De F para C', em: 'v', d: 4, nota: 'A inversa: recebe Fahrenheit e devolve Celsius.' }, { t: 'Termômetro', em: 't', d: 4, nota: 'A temperatura é uma só; muda a escala usada.' }],
      previsao: { pergunta: 'A inversa de f(x) = 3x − 6 é…', opcoes: ['(x + 6)/3', 'x/3 + 6'], certa: 0, porque: 'Desfaça: some 6 primeiro, depois divida por 3.' } },
    { trilho: 'O espelho', quando: 'Ao trocar x por y', onde: 'Na diagonal', titulo: ['O par (1, 2)', 'vira (2, 1).'], tom: 'noite', lugar: espelho, dura: 12, planos: plano, retrato: .5,
      texto: 'Se f leva 1 em 2, a inversa leva 2 em 1. Todo ponto (a, b) vira (b, a). Trocar as coordenadas é refletir na reta y = x: as duas curvas são o espelho uma da outra. A azul é 2ˣ; a rosa é o logaritmo de base 2. O domínio de uma é a imagem da outra, sempre.',
      gancho: 'E aquele −1, é expoente?', rotulos: [{ t: 'f', em: 'a', d: 4, nota: 'A curva original, com o ponto (a, b) andando nela.' }, { t: 'Inversa', em: 'b', d: 4, nota: 'O ponto correspondente, com as coordenadas trocadas.' }, { t: 'y = x', em: 'd', d: 4, nota: 'O espelho: fica no meio do caminho entre os dois.' }] },
    { trilho: 'O nome', quando: 'Ao ler f⁻¹', onde: 'Entre duas contas', titulo: ['Desfazer não é', 'virar fração.'], tom: 'aurora', lugar: confusao, dura: 12, planos: plano, retrato: .5,
      texto: 'O −1 de f⁻¹ é só um nome. Não é expoente. f⁻¹(x) não é 1/f(x). Com f(x) = 2x + 1 e x = 7: a função dá 15; a inversa dá 3; um sobre f dá 1/15. Três respostas diferentes. Num número, 5⁻¹ é mesmo 1/5. Numa função, f⁻¹ quer dizer "a que volta".',
      gancho: 'Toda função tem volta?', rotulos: [{ t: 'f', em: 'f', d: 4, nota: 'Dobra o 7 e soma 1: o resultado é 15. É a ida.' }, { t: 'f⁻¹', em: 'i', d: 4, nota: 'Responde qual número, dobrado e mais 1, dá 7.' }, { t: '1/f', em: 'u', d: 4, nota: 'Divide 1 pelo resultado. Não desfaz coisa nenhuma.' }] },
    { trilho: 'A metade', quando: 'Ao inverter x²', onde: 'Só do lado direito', titulo: ['Dois vieram do mesmo.', 'Escolha um lado.'], tom: 'campo', lugar: metade, dura: 12, planos: plano, retrato: .5,
      texto: 'De onde veio o 4? De 2 ou de −2. A volta não saberia qual escolher, então x² inteira não tem inversa. Fique só com x ≥ 0: cada saída passa a vir de uma entrada, e a inversa é √x. Só tem volta a função em que ninguém divide a mesma saída e nenhuma saída sobra: a bijetora.',
      gancho: '', rotulos: [{ t: 'x²', em: 'a', d: 4, nota: 'Com os dois lados, cada altura aparece duas vezes.' }, { t: 'O que decide', em: 'b', d: 4, nota: 'Com um lado só, o 4 volta para o 2 sem dúvida.' }],
      previsao: { pergunta: 'Se f(5) = 12, quanto é f⁻¹(12)?', opcoes: ['5', '1/12'], certa: 0, porque: 'A inversa leva a saída de volta à entrada.' } },
  ],
  fecho: 'Para inverter: escreva y = f(x), isole o x, troque os nomes. Nos gráficos, espelho em y = x. E f⁻¹ nunca quer dizer 1/f.',
};
