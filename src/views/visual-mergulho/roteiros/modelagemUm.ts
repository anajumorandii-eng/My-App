import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, poligono, type P2 } from '../pecasPlana';

const { max, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const frase: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .3, x0 = 4.0, Y = [-1.0, -2.1], b = (y: number, a: number, w: number, c: string) => poligono(v, 4, c, { opaco: .85, esp: .1 })(ret(x0 + a * e + .015, y, w * e - .03, .5)); b(Y[0], 0, 5, TC); b(Y[0], 5, 5, TC); b(Y[0], 10, 3, TB); b(Y[1], 0, 5, TC); b(Y[1], 5, 3, TB); b(Y[1], 8, 5, TC); b(Y[1], 13, 3, TB); letreiros(v, [['x', x0 + 2.5 * e, Y[0] + .13, .08], ['x', x0 + 7.5 * e, Y[0] + .13, .08], ['3', x0 + 11.5 * e, Y[0] + .13, .08], ['x', x0 + 2.5 * e, Y[1] + .13, .08], ['3', x0 + 6.5 * e, Y[1] + .13, .08], ['x', x0 + 10.5 * e, Y[1] + .13, .08], ['3', x0 + 14.5 * e, Y[1] + .13, .08]], .3, '#1c2430', {}, 2); const T = placar(v, ['2x + 3', '2(x + 3) = 2x + 6'], .4, '#ffffff', 9); v.ponto('a', () => v3(x0 + 5 * e, Y[0] + .5, 0)); v.ponto('b', () => v3(x0 + 8 * e, Y[1] + .5, 0));
  return t => { po(t); T(passos(t, 10, .9, 2).i, v3(5.9, -2.85, .5)); };
};
const vizinhos: Lugar = v => {
  const y = -2.7; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), C = colunas(v, 3, TB, .6), D = colunas(v, 1, TC, .6), X = [4.7, 5.8, 6.9], e = .24, N = X.map(() => placar(v, ['7', '8', '9'], .34, '#10303a', 2)), T = placar(v, ['três seguidos: soma 24', 'iguale: 8, 8 e 8', 'são 7, 8 e 9'], .36, '#ffffff', 11); v.ponto('a', () => v3(X[0], y + 7 * e + .1, .3)); v.ponto('m', () => v3(X[1], y + 8 * e + .1, .3)); v.ponto('c', () => v3(X[2], y + 9 * e + .1, .3));
  return t => { po(t); const { i, j, k } = passos(t, 12, .3, 3, .35), w = [0, 1, 0], m = mistura(w[i], w[j], k); C(0, X[0], y, 7 * e); C(1, X[1], y, 8 * e); C(2, X[2], y, 8 * e); D(0, mistura(X[2], X[0], m), y + mistura(8, 7, m) * e + .35 * sin(m * Math.PI), e); [7, 8, 9].forEach((n, q) => { const h = m > .5 ? 8 : n; N[q](h - 7, v3(X[q], y + .7, .34)); }); T(i, v3(5.8, y - .14, 1.1)); };
};
const idades: Lugar = v => {
  const y = -2.75; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), A = colunas(v, 2, TB, .6), B = colunas(v, 2, TA, .6), e = .042, X = [4.9, 6.5], N = X.map((_, q) => placar(v, q ? ['10', '20', '30'] : ['40', '50', '60'], .32, '#1c2430', 2.4)), T = placar(v, ['hoje: 40 e 10', 'em 10 anos: 50 e 20', 'em 20 anos: 60 e 30'], .36, '#ffffff', 10), D = colunas(v, 1, TC, .25); let s = 20; v.ponto('m', () => v3(X[0], y + (40 + s) * e, .2)); v.ponto('f', () => v3(X[1], y + (10 + s) * e, .2)); v.ponto('d', () => v3(7.55, y + (10 + s + 15) * e, .2));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .6, 3, .4); s = mistura(i * 10, j * 10, k); A(0, X[0], y, 40 * e); A(1, X[1], y, 10 * e); B(0, X[0], y + 40 * e, s * e); B(1, X[1], y + 10 * e, s * e); D(0, 7.55, y + (10 + s) * e, 30 * e); N[0](q, v3(X[0], y + .75, .34)); N[1](q, v3(X[1], y + .1, .34)); T(q, v3(5.9, y - .14, 1.1)); };
};
const sitio: Lugar = v => {
  const y = -2.55; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), X = [3.9, 4.8, 5.7, 6.6], a = X.map((x, i) => { const g = v.grupoVazio({ em: [x + .2, 0, .9], gira: [0, .5 + i * .4, 0] }); criatura(v, 'galinha', .75, { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, y); return g; }), W = [4.3, 5.75, 7.2], T = placar(v, ['7 cabeças, 20 pés', 'se fossem só galinhas: 14', 'sobram 6 pés: 3 vacas'], .33, '#ffffff', 12); W.forEach((x, i) => { const g = v.grupoVazio({ em: [x, 0, -1.1], gira: [0, .4 - i * .25, 0] }); criatura(v, 'vaca', 1.55, { pai: g }, { contorno: .3, lustro: .3 }); encosta(g, y); }); v.ponto('g', () => v3(X[1] + .2, y + .7, .9)); v.ponto('v', () => v3(W[1], y + 1.2, -1.1)); v.ponto('p', () => v3(W[2], y + .35, -1.0));
  return t => { po(t); a.forEach((g, i) => { g.rotation.x = .12 * max(0, sin(t * 1.6 + i * 1.7)); }); T(passos(t, 12, .9, 3).i, v3(5.8, y + .1, 2.3)); };
};
const carros: Lugar = v => {
  const y = -2.6; chao(v, y, '#5a5048', '#3a322c'); const po = poeira(v, 70, '#ffe8c8', .016), X = [4.15, 5.3, 6.45, 7.6], P = pontos(v, 17, TA, .09), V = pontos(v, 3, '#8a8078', .09), T = placar(v, ['17 pessoas, 5 por carro', '17/5 = 3,4', '4 carros, 3 lugares vagos'], .33, '#ffffff', 12), em = (n: number) => v3(X[Math.floor(n / 5)] - .36 + (n % 5) * .18, y + .95, -.3); for (let i = 17; i < 20; i++) V(i - 17, em(i)); v.ponto('c', () => v3(X[0], y + 1.05, -.3)); v.ponto('u', () => v3(X[3], y + 1.05, -.3)); X.forEach(x => { const g = v.grupoVazio({ em: [x, 0, -.5], gira: [0, .5, 0] }); criatura(v, 'carro', 1.15, { pai: g }, { contorno: .4, lustro: 1.1 }); encosta(g, y); });
  return t => { po(t); for (let i = 0; i < 17; i++) { const q = em(i); q.y += .03 * sin(t * 2 + i); P(i, q); } T(passos(t, 12, .9, 3).i, v3(5.8, y + .05, 1.2)); };
};

export const modelagemUm: Mergulho = {
  id: 'summary-matematica-modelagem-algebrica-de-problemas-i', materia: 'matematica', orgaos: ['galinha', 'vaca', 'carro'], nome: 'Do português para a conta',
  atos: [
    { trilho: 'A frase', quando: 'Antes de calcular', onde: 'Entre duas leituras', titulo: ['O dobro de quê?', 'Muda tudo.'], tom: 'ceu', lugar: frase, dura: 10, planos: plano, retrato: .5,
      texto: '"O dobro de um número, mais 3": dobre, depois some. 2x + 3. "O dobro da soma de um número com 3": some, depois dobre. 2(x + 3). Quase as mesmas palavras, e uma diferença de 3 no fim. Antes da conta, escreva: x é o quê? Depois traduza pedaço por pedaço, na ordem em que as coisas acontecem.',
      gancho: 'E números seguidos?', rotulos: [{ t: 'Só o x dobrou', em: 'a', d: 4, nota: 'O 3 entrou uma vez, depois que a dobra terminou.' }, { t: 'Tudo dobrou', em: 'b', d: 4, nota: 'O 3 entrou antes da dobra, e por isso aparece duas vezes.' }] },
    { trilho: 'Os seguidos', quando: 'Com soma 24', onde: 'Três colunas', titulo: ['O do meio', 'é a média.'], tom: 'bancada', lugar: vizinhos, dura: 12, planos: plano, retrato: .5,
      texto: 'Três números seguidos somam 24. Pelo caminho comum: x + (x + 1) + (x + 2) = 24, x = 7. Agora o atalho: tire 1 do maior e dê ao menor. Ficam iguais: 8, 8, 8. O do meio é 24/3. Chame o do meio de x, e os outros de x − 1 e x + 1: os uns se cancelam. Pares ou ímpares seguidos pulam de 2 em 2.',
      gancho: 'E se o tempo passar?', rotulos: [{ t: 'x − 1', em: 'a', d: 4, nota: 'Recebe a peça rosa e fica igual ao número do meio.' }, { t: 'x', em: 'm', d: 4, nota: 'Não precisa mudar: já é a média dos três números.' }, { t: 'x + 1', em: 'c', d: 4, nota: 'Tem uma unidade a mais, que pode ser cedida.' }],
      previsao: { pergunta: 'Três pares seguidos somam 60. O maior é…', opcoes: ['22', '21'], certa: 0, porque: 'O do meio é 20; os pares são 18, 20 e 22.' } },
    { trilho: 'As idades', quando: 'Daqui a alguns anos', onde: 'Mãe e filha', titulo: ['O tempo soma', 'igual para as duas.'], tom: 'noite', lugar: idades, dura: 12, planos: plano, retrato: .5,
      texto: 'Mãe, 40. Filha, 10. Quando a mãe terá o dobro? O tempo passa para as duas: 40 + t = 2(10 + t), t = 20. Aos 60 e 30. Erro comum: somar t só de um lado. Repare na diferença: é sempre 30, a vida toda. Por isso a mãe terá o dobro exatamente quando a filha tiver 30.',
      gancho: 'E com dois tipos de bicho?', rotulos: [{ t: 'Mãe: 40 + t', em: 'm', d: 4, nota: 'A parte clara é o tempo que passou desde hoje.' }, { t: 'Filha: 10 + t', em: 'f', d: 4, nota: 'Recebe a mesma parte clara, nem mais nem menos.' }, { t: 'Diferença: 30', em: 'd', d: 4, nota: 'Nunca muda: a razão entre as idades é que muda.' }] },
    { trilho: 'O sítio', quando: 'Ao contar pés', onde: 'No pasto', titulo: ['7 cabeças.', '20 pés.'], tom: 'campo', lugar: sitio, dura: 12, planos: plano, retrato: .5,
      texto: 'Galinhas e vacas: 7 cabeças, 20 pés. Duas equações: g + v = 7 e 2g + 4v = 20. Ou pense: se todas fossem galinhas, seriam 14 pés. Há 6 a mais. Cada vaca no lugar de uma galinha acrescenta 2. Então são 3 vacas e 4 galinhas. O mesmo raciocínio serve para notas, ingressos e moedas.',
      gancho: 'E a resposta faz sentido?', rotulos: [{ t: 'Galinha: 2 pés', em: 'g', d: 4, nota: 'Uma cabeça e dois pés em cada uma das equações.' }, { t: 'Vaca: 4 pés', em: 'v', d: 4, nota: 'A mesma cabeça, com dois pés a mais na conta.' }, { t: 'Os 2 a mais', em: 'p', d: 4, nota: 'A diferença que permite descobrir quantas são.' }],
      previsao: { pergunta: '10 cabeças e 26 pés. Quantas vacas?', opcoes: ['3', '6'], certa: 0, porque: '26 − 20 = 6 pés a mais: 6/2 = 3 vacas.' } },
    { trilho: 'O sentido', quando: 'Antes de marcar', onde: 'No estacionamento', titulo: ['A conta deu 3,4.', 'A resposta é 4.'], tom: 'aurora', lugar: carros, dura: 12, planos: plano, retrato: .5,
      texto: '17 pessoas, 5 por carro: 17/5 = 3,4. Não existe 0,4 carro, e com 3 alguém fica. São 4. Toda resposta passa por dois testes: satisfaz a equação? E faz sentido na história? Idade negativa, comprimento negativo ou meia pessoa pedem outra leitura. E confira o que foi perguntado: às vezes não é o x.',
      gancho: '', rotulos: [{ t: 'Cheio', em: 'c', d: 4, nota: 'Cinco pessoas: o primeiro carro não leva mais ninguém.' }, { t: 'Duas pessoas', em: 'u', d: 4, nota: 'O último carro vai com lugares vagos, e precisa ir.' }] },
  ],
  fecho: 'Diga o que é x, traduza na ordem em que acontece, resolva e volte à história. A resposta certa passa na equação e faz sentido.',
};
