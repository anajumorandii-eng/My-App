import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, poligono, varetas, type P2 } from '../pecasPlana';

const { floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const cem: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .225, o: P2 = [4.75, -2.3], Q = Array.from({ length: 100 }, (_, n) => { const r = ret(o[0] + (n % 10) * e, o[1] + floor(n / 10) * e, e * .9, e * .9); return { r, A: poligono(v, 4, TA, { opaco: .95, fio: 0 }), B: poligono(v, 4, '#3d6a90', { opaco: .8, fio: 0 }) }; }), V = [30, 50, 7], T = placar(v, ['30% = 30/100 = 0,30', '50% = 50/100 = metade', '7% = 7/100 = 0,07'], .36, '#ffffff', 11); let q = 30; v.ponto('p', () => v3(o[0] + 3 * e, o[1] + Math.max(.1, q / 100 * 10 * e - .15), .1)); v.ponto('t', () => v3(o[0] + 8 * e, o[1] + 9.6 * e, .1)); v.ponto('l', () => v3(o[0] + 9.5 * e, o[1] + .1, .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .05, 3, .35); q = mistura(V[i], V[j], k); Q.forEach(({ r, A, B }, n) => { const on = n < q - .01; A(r, on); B(r, !on); }); T(i, v3(5.9, -2.98, .6)); };
};
const fator: Lugar = v => {
  const y = -2.3; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .0125, X = [4.5, 5.85, 7.2], N = [160, 192, 120], C = colunas(v, 1, TB, .7), D = colunas(v, 1, TC, .7), F = colunas(v, 1, TD, .7), T = placar(v, ['aumento de 20%: vezes 1,20', 'desconto de 25%: vezes 0,75', 'um número só faz a conta inteira'], .33, '#ffffff', 14); letreiros(v, N.map((n, i) => [`R$ ${n}`, X[i], y + n * e + .22, .3] as [string, number, number, number]), .28, '#ffffff', {}, 4); letreiros(v, [['160', X[0], y + .2, .45], ['× 1,20', X[1], y + .2, .45], ['× 0,75', X[2], y + .2, .45]], .2, '#0e2a36', {}, 3); C(0, X[0], y, 160 * e); D(0, X[1], y, 192 * e); F(0, X[2], y, 120 * e); const L = varetas(v, 1, TA, .025); L(0, v3(3.9, y + 160 * e, .42), v3(7.8, y + 160 * e, .42)); v.ponto('a', () => v3(X[0], y + 160 * e + .35, .1)); v.ponto('b', () => v3(X[1], y + 192 * e + .35, .1)); v.ponto('c', () => v3(X[2], y + 120 * e + .7, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.8, y + .2, 2.1)); };
};
const volta: Lugar = v => {
  const y = -2.35; chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), e = .0115, X = [4.5, 5.85, 7.2], N = [100, 150, 75], C = colunas(v, 3, TB, .7), G = poligono(v, 4, TC, { opaco: .2, z: .36 }), T = placar(v, ['sobe 50%: 100 vira 150', 'cai 50%: metade de 150 é 75', '1,5 × 0,5 = 0,75: perdeu 25%'], .34, '#ffffff', 13); N.forEach((n, i) => C(i, X[i], y, n * e)); letreiros(v, N.map((n, i) => [`${n}`, X[i], y + n * e + .2, .3] as [string, number, number, number]), .3, '#ffffff', {}, 2); G(ret(X[2] - .35, y + 75 * e, .7, 25 * e)); const L = varetas(v, 1, TA, .025); L(0, v3(3.9, y + 100 * e, .42), v3(7.8, y + 100 * e, .42)); v.ponto('a', () => v3(X[0], y + 100 * e + .35, .1)); v.ponto('b', () => v3(X[1], y + 150 * e + .35, .1)); v.ponto('c', () => v3(X[2], y + 100 * e + .15, .4));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.95, .6)); };
};
const pontosPct: Lugar = v => {
  const y = -2.3; chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), e = .27, C = colunas(v, 2, TB, .85), D = colunas(v, 1, TC, .85), L = varetas(v, 2, TA, .025), T = placar(v, ['de 5% para 8%', 'subiu 3 pontos percentuais', '3/5 = 60% de aumento'], .36, '#ffffff', 12); C(0, 4.8, y, 5 * e); C(1, 6.5, y, 5 * e); D(0, 6.5, y + 5 * e, 3 * e); letreiros(v, [['5%', 4.8, y + .3, .5], ['8%', 6.5, y + 8 * e + .2, .3]], .34, '#ffffff', {}, 2); L(0, v3(4.3, y + 5 * e, .5), v3(7.7, y + 5 * e, .5)); L(1, v3(6.9, y + 8 * e, .5), v3(7.7, y + 8 * e, .5)); letreiros(v, [['+ 3', 7.45, y + 6.5 * e, .3]], .34, TA, {}, 2); v.ponto('a', () => v3(4.8, y + 5 * e, .1)); v.ponto('b', () => v3(6.5, y + 6.3 * e, .5)); v.ponto('p', () => v3(7.5, y + 8 * e, .2));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.93, .6)); };
};
const seca: Lugar = v => {
  const y = -2.35; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), g = v.grupoVazio({ em: [4.55, 0, 0] }), h = v.grupoVazio({ em: [6.75, 0, 0] }); criatura(v, 'repolho', 1.7, { pai: g }, { contorno: .35, lustro: .4 }); encosta(g, y); criatura(v, 'repolho', 1.3, { pai: h }, { contorno: .35, lustro: .2 }); encosta(h, y); const A = poligono(v, 4, TB, { opaco: .9 }), S = poligono(v, 4, TA, { opaco: 1 }), B = poligono(v, 4, TB, { opaco: .9 }), R = poligono(v, 4, TA, { opaco: 1 }), T = placar(v, ['100 kg: 99 de água, 1 de resto', 'seca até 98% de água', 'o 1 kg agora é 2%: total de 50 kg'], .33, '#ffffff', 14), u = .018, yb = -.95; A(ret(5.35, yb - .85, .3, 99 * u)); S(ret(5.35, yb - .85 + 99 * u, .3, .08)); B(ret(7.5, yb - .85, .3, 49 * u)); R(ret(7.5, yb - .85 + 49 * u, .3, .08)); v.ponto('a', () => v3(6.05, yb - 1.2 + 99 * u, .1)); v.ponto('b', () => v3(7.65, yb - .8 + 49 * u, .1)); v.ponto('r', () => v3(4.55, y + 1.05, 0));
  return t => { po(t); g.rotation.y = t * .15; h.rotation.y = t * .15 + 1; T(passos(t, 12, .9, 3).i, v3(5.8, y + .2, 2.1)); };
};

export const porcentagem: Mergulho = {
  id: 'summary-matematica-porcentagem', materia: 'matematica', orgaos: ['repolho'], nome: 'De cada cem',
  atos: [
    { trilho: 'Cem casas', quando: 'Ao ler 30%', onde: 'Em cem quadrinhos', titulo: ['Por cento:', 'de cada cem.'], tom: 'ceu', lugar: cem, dura: 12, planos: plano, retrato: .5,
      texto: 'Pinte 30 quadrinhos em 100. Isso é 30%: a fração 30/100, ou 0,30. São três jeitos de escrever a mesma coisa. Cuidado com 7%: é 0,07, não 0,7. Para achar 30% de 250, multiplique: 0,30 × 250 = 75. De cabeça: 10% é 25, e três vezes isso dá 75.',
      gancho: 'E um aumento de 20%?', rotulos: [{ t: 'A parte', em: 'p', d: 4, nota: 'Os quadrinhos pintados: o número antes do %.' }, { t: 'O todo: 100%', em: 't', d: 4, nota: 'Todos os cem: o valor inteiro, igual a 1.' }, { t: '1%', em: 'l', d: 4, nota: 'Um único quadrinho: um centésimo do todo.' }] },
    { trilho: 'O fator', quando: 'Na hora do preço', onde: 'Em três colunas', titulo: ['Aumentar', 'é multiplicar.'], tom: 'bancada', lugar: fator, dura: 12, planos: plano, retrato: .5,
      texto: 'Um tênis de 160 sobe 20%. Ele continua inteiro, 100%, e ganha mais 20%: 120%, ou 1,20. Então 160 × 1,20 = 192. Com desconto de 25%, sobram 75%: 160 × 0,75 = 120. Um número faz a conta toda. E serve para voltar: se custou 192 depois do aumento, antes era 192/1,20 = 160.',
      gancho: 'Subir e descer 50% dá no mesmo?', rotulos: [{ t: 'Preço inicial', em: 'a', d: 4, nota: 'Os 100% de partida: todo fator age sobre ele.' }, { t: 'Com aumento', em: 'b', d: 4, nota: 'O inteiro mais 20 centésimos: fator 1,20.' }, { t: 'Com desconto', em: 'c', d: 4, nota: 'O que sobra depois do desconto: fator 0,75.' }],
      previsao: { pergunta: 'Desconto de 8%: multiplique por…', opcoes: ['0,92', '0,2'], certa: 0, porque: '100% − 8% = 92%, que é 0,92.' } },
    { trilho: 'O vaivém', quando: 'Ao subir e descer', onde: 'Na mesma régua', titulo: ['Subiu metade.', 'Caiu metade.'], tom: 'noite', lugar: volta, dura: 12, planos: plano, retrato: .5,
      texto: 'Cem reais sobem 50%: 150. Depois caem 50%: 75. Não voltou aos 100. A segunda porcentagem foi tirada de 150, um todo maior. Porcentagens seguidas não se somam: os fatores se multiplicam, 1,5 × 0,5 = 0,75. Dois aumentos de 10% dão 1,21, isto é, 21%. Pergunte sempre: por cento de quê?',
      gancho: 'E quando a taxa é que sobe?', rotulos: [{ t: 'Partida', em: 'a', d: 4, nota: 'O todo da primeira conta: 50% dele são 50.' }, { t: 'O novo todo', em: 'b', d: 4, nota: 'A queda é calculada aqui: 50% dele são 75.' }, { t: 'A perda', em: 'c', d: 4, nota: 'Faltam 25 para voltar ao valor da partida.' }],
      previsao: { pergunta: 'Dois descontos seguidos de 20% equivalem a…', opcoes: ['40%', '36%'], certa: 1, porque: '0,8 × 0,8 = 0,64: o desconto total é 36%.' } },
    { trilho: 'O ponto', quando: 'Ao mudar a taxa', onde: 'Em duas colunas', titulo: ['Três pontos', 'ou sessenta por cento?'], tom: 'campo', lugar: pontosPct, dura: 12, planos: plano, retrato: .5,
      texto: 'O desemprego foi de 5% para 8%. Subiu 3%? Não. Subiu 3 pontos percentuais: a diferença entre as duas taxas. E em relação ao que era, 3 sobre 5 é 60% de aumento. As duas frases estão certas e dizem coisas diferentes. Manchete costuma trocar uma pela outra. Na prova, leia qual das duas foi pedida.',
      gancho: 'E quando o que muda é o todo?', rotulos: [{ t: 'Antes: 5%', em: 'a', d: 4, nota: 'A base da variação percentual: divide por ela.' }, { t: 'O que entrou', em: 'b', d: 4, nota: 'Três pontos percentuais, a simples diferença.' }, { t: 'Depois: 8%', em: 'p', d: 4, nota: 'É 1,6 vez a taxa antiga: 60% a mais do que era.' }] },
    { trilho: 'A seca', quando: 'De 99% a 98%', onde: 'Na horta', titulo: ['Perdeu 1%', 'de água?'], tom: 'tarde', lugar: seca, dura: 12, planos: plano, retrato: .5,
      texto: 'Cem quilos de verdura têm 99% de água: 99 kg de água e 1 kg de resto. Secam ao sol até 98% de água. Quanto pesam agora? O resto ainda é 1 kg, mas passou a ser 2% do total. Se 1 kg é 2%, o total é 50 kg. Perdeu metade do peso! Ache o que não mudou e faça a conta a partir dele.',
      gancho: '', rotulos: [{ t: '1 kg: 1%', em: 'a', d: 4, nota: 'A faixa amarela é o que não é água, e não seca.' }, { t: '1 kg: 2%', em: 'b', d: 4, nota: 'A mesma faixa, agora em um total bem menor.' }, { t: 'A verdura', em: 'r', d: 4, nota: 'Só a água sai: o resto fica inteiro até o fim.' }] },
  ],
  fecho: 'Troque a porcentagem por um fator e multiplique. Antes, responda sempre: por cento de quê?',
};
