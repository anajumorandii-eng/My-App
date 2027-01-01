import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, poligono, varetas } from '../pecasPlana';

const { sin, cos, PI, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const gangorra: Lugar = v => {
  const y = -2.6, h = .75; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), X = (n: number) => 4.0 + (n - 1) * .46, B = varetas(v, 1, '#c98a4a', .06), F = poligono(v, 3, '#e8c48a', { opaco: 1, esp: .4, z: -.15 }), G = [2, 3, 7].map(n => { const g = v.grupoVazio({}); criatura(v, 'maca', .44, { pai: g }, { contorno: .4, lustro: .9 }); return { g, n }; }), T = placar(v, ['apoio em 3: pende à direita', 'apoio em 4: equilibra', 'apoio em 5: pende à esquerda'], .32, '#ffffff', 12), N = Array.from({ length: 9 }, (_, i) => placar(v, [`${i + 1}`], .2, '#ffffff', 2)), A = [3, 4, 5]; let a = 4, w = 0; const em = (n: number, s = 0) => v3(X(a) + (X(n) - X(a)) * cos(w) - s * sin(w), y + h + (X(n) - X(a)) * sin(w) + s * cos(w), 0); v.ponto('f', () => v3(X(a), y + .3, .2)); v.ponto('e', () => em(2.5, .42)); v.ponto('d', () => em(7, .42));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .95, 3, .4); a = mistura(A[i], A[j], k); w = (a - 4) * .2; F([[X(a) - .28, y], [X(a) + .28, y], [X(a), y + h - .05]]); B(0, em(.6), em(9.4)); G.forEach(({ g, n }) => { const p = em(n, .25); g.position.set(p.x, p.y, 0); g.rotation.z = w; }); N.forEach((f, n) => { const p = em(n + 1, -.2); f(0, v3(p.x, p.y, .15)); }); T(q, v3(5.8, -2.4, 1.6)); };
};
const pesos: Lugar = v => {
  const y = -2.6; chao(v, y - .2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .24, X = (i: number) => 4.35 + i * .72 + (i ? .2 : 0), A = colunas(v, 1, TC, .62), B = colunas(v, 3, TB, .62), L = varetas(v, 1, TA, .03), T = placar(v, ['6 com peso 1, 9 com peso 3', '(6 + 9 + 9 + 9)/4', 'média: 8,25, e não 7,5'], .34, '#ffffff', 12), N = placar(v, ['6', '8,25'], .26, '#3a1a2a', 3), M = [0, 1, 2].map(() => placar(v, ['9', '8,25'], .26, '#0e2a36', 3)); let m = 1; v.ponto('a', () => v3(X(0), y + mistura(6, 8.25, m) * e + .05, .3)); v.ponto('b', () => v3(X(2), y + mistura(9, 8.25, m) * e + .05, .3)); v.ponto('l', () => v3(X(3) + .5, y + 8.25 * e, .3));
  return t => { po(t); const { i, j, k } = passos(t, 12, .9, 3, .35); m = i === 2 ? j === 0 ? 1 - k : 1 : i === 1 ? k : 0; A(0, X(0), y, mistura(6, 8.25, m) * e); for (let q = 0; q < 3; q++) { B(q, X(q + 1), y, mistura(9, 8.25, m) * e); M[q](m > .5 ? 1 : 0, v3(X(q + 1), y + .7, .36)); } N(m > .5 ? 1 : 0, v3(X(0), y + .7, .36)); L(0, v3(X(0) - .5, y + 8.25 * e, .35), v3(X(3) + .5, y + 8.25 * e, .35)); T(i, v3(5.7, -2.59, 1.6)); };
};
const viagem: Lugar = v => {
  const y = -2.3; chao(v, y - .02, '#5a5048', '#3a322c'); const po = poeira(v, 70, '#ffe8c8', .016), E = varetas(v, 12, '#f4f0e4', .025), g = v.grupoVazio({}); criatura(v, 'carro', .95, { pai: g }, { contorno: .4, lustro: 1.1 }); encosta(g, y); const g0 = g.position.y; for (let i = 0; i < 12; i++) E(i, v3(4.0 + i * .33, y + .01, .5), v3(4.17 + i * .33, y + .01, .5)); const C = colunas(v, 1, TC, .3, -.9), D = colunas(v, 1, TB, .3, -.9), T = placar(v, ['ida: 120 km a 60, 2 h', 'volta: 120 km a 120, 1 h', '240 km em 3 h: 80 km/h'], .32, '#ffffff', 12); C(0, 5.2, y, 1.6); D(0, 6.4, y, .8); letreiros(v, [['2 h', 5.2, y + 1.78, -.9], ['1 h', 6.4, y + .98, -.9]], .28, '#ffffff', {}, 3); v.ponto('c', () => v3(g.position.x, y + .5, .5)); v.ponto('i', () => v3(5.2, y + 2.0, -.9)); v.ponto('v', () => v3(6.4, y + 1.2, -.9));
  return t => { po(t); const u = ((t / 9 + .15) % 1) * 3, ida = u < 2, k = ida ? u / 2 : u - 2; g.position.set(ida ? mistura(4.1, 7.7, k) : mistura(7.7, 4.1, k), g0, .5); g.rotation.y = ida ? PI / 2 : -PI / 2; T(passos(t, 12, .9, 3).i, v3(5.8, -2.12, 2.0)); };
};
const salarios: Lugar = v => {
  const y = -2.65; chao(v, y - .15, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), V = [2, 2, 3, 3, 40], X = (i: number) => 4.3 + i * .72, e = .0675, C = colunas(v, 4, TB, .5), D = colunas(v, 1, TC, .5), L = varetas(v, 1, TA, .03), P = pontos(v, 1, TD, .12), T = placar(v, ['média: 50/5 = 10 mil', 'mediana: o do meio, 3 mil', 'quem resume o grupo? 3'], .34, '#ffffff', 11); V.forEach((n, i) => i < 4 ? C(i, X(i), y, n * e) : D(0, X(4), y, n * e)); L(0, v3(X(0) - .4, y + 10 * e, .3), v3(X(4) + .4, y + 10 * e, .3)); P(0, v3(X(2), y + 3 * e + .2, .1)); letreiros(v, V.map((n, i) => [`${n}`, X(i), y + n * e + (i === 2 ? .48 : .22), .3] as [string, number, number, number]).filter((_, i) => i !== 2), .25, '#ffffff', {}, 3); v.ponto('m', () => v3(X(.5), y + 10 * e, .3)); v.ponto('d', () => v3(X(2), y + 3 * e + .25, .1)); v.ponto('x', () => v3(X(4), y + 40 * e + .3, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); L(0, v3(X(0) - .4, y + 10 * e, .3), v3(X(4) + .4, y + 10 * e, .3), i === 1 ? 0 : 1); P(0, v3(X(2), y + 3 * e + .18, .1), 1); T(i, v3(5.75, -2.59, 1.6)); };
};
const feira: Lugar = v => {
  const y = -2.5; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), X = [4.5, 5.8, 7.1], F = [['banana', 2, .62], ['maca', 4, .46], ['limao', 3, .44]] as const, G: { g: ReturnType<typeof v.grupoVazio>; i: number; k: number }[] = []; F.forEach(([n, q, d], i) => { for (let k = 0; k < q; k++) { const g = v.grupoVazio({ em: [X[i], y + .24 + k * .46, 0] }); criatura(v, n, d, { pai: g }, { contorno: .4, lustro: .7 }); G.push({ g, i, k }); } }); const T = placar(v, ['2 bananas, 4 maçãs, 3 limões', 'fruta média não existe', 'moda: maçã'], .34, '#ffffff', 12); v.ponto('m', () => v3(X[1], y + 2.0, .1)); v.ponto('b', () => v3(X[0], y + 1.1, .1)); v.ponto('l', () => v3(X[2], y + 1.55, .1));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 3); G.forEach(({ g, i: c, k }) => { const s = i === 2 && c === 1 ? 1 + .12 * sin(min(1, u) * PI * 4) ** 2 : 1; g.scale.setScalar(s); g.rotation.y = t * .3 + k; }); T(i, v3(5.8, -2.29, 1.7)); };
};

export const medias: Mergulho = {
  id: 'summary-matematica-medias', materia: 'matematica', orgaos: ['maca', 'carro', 'banana', 'limao'], nome: 'Um número pelo grupo',
  atos: [
    { trilho: 'O apoio', quando: 'Ao equilibrar', onde: 'Na gangorra', titulo: ['A média é', 'onde equilibra.'], tom: 'campo', lugar: gangorra, dura: 13, planos: plano, retrato: .5,
      texto: 'Maçãs nas marcas 2, 3 e 7. Onde pôr o apoio? Em 4: à esquerda as distâncias são 2 e 1, à direita é 3. Empatam. A média (2 + 3 + 7)/3 = 4 é esse ponto de equilíbrio. Note que nenhuma maçã está no 4. E um valor muito distante puxa o apoio para o lado dele.',
      gancho: 'E se uma nota valer mais?', rotulos: [{ t: 'Apoio', em: 'f', d: 4, nota: 'A soma das distâncias fica igual dos dois lados.' }, { t: '2 + 1', em: 'e', d: 4, nota: 'As distâncias das duas maçãs da esquerda até o 4.' }, { t: '3', em: 'd', d: 4, nota: 'A distância da maçã da direita até o apoio.' }] },
    { trilho: 'Os pesos', quando: 'Com provas diferentes', onde: 'No boletim', titulo: ['Peso 3 conta', 'três vezes.'], tom: 'ceu', lugar: pesos, dura: 12, planos: plano, retrato: .5,
      texto: 'Nota 6 na prova de peso 1, nota 9 na de peso 3. A média é 7,5? Não. Peso 3 quer dizer que o 9 aparece três vezes: 6, 9, 9, 9. Somam 33. Divida por 4, a soma dos pesos, e não por 2. Dá 8,25. A média ponderada fica sempre mais perto de quem pesa mais.',
      gancho: 'E a velocidade média?', rotulos: [{ t: 'Peso 1', em: 'a', d: 4, nota: 'Uma coluna só: precisa subir bastante para nivelar.' }, { t: 'Peso 3', em: 'b', d: 4, nota: 'Três colunas: cada uma cede só um pouquinho.' }, { t: '8,25', em: 'l', d: 4, nota: 'A altura comum depois que todas se nivelam.' }],
      previsao: { pergunta: 'Nota 4, peso 2, e nota 10, peso 1. A média é…', opcoes: ['6', '7'], certa: 0, porque: '(4 + 4 + 10)/3 = 18/3 = 6.' } },
    { trilho: 'A viagem', quando: 'Ida a 60, volta a 120', onde: 'Na estrada', titulo: ['A média não', 'é 90.'], tom: 'tarde', lugar: viagem, dura: 12, planos: plano, retrato: .5,
      texto: 'Ida de 120 km a 60 km/h: 2 horas. Volta a 120 km/h: 1 hora. Total: 240 km em 3 horas, 80 km/h. Por que não 90? Porque você passou o dobro do tempo na velocidade baixa, e ela pesou mais. Com distâncias iguais, use 2ab/(a + b), a média harmônica. Ou, sempre: distância total sobre tempo total.',
      gancho: 'E se um valor for absurdo?', rotulos: [{ t: 'O carro', em: 'c', d: 4, nota: 'Mesma estrada na ida e na volta: 120 km cada.' }, { t: 'Ida', em: 'i', d: 4, nota: 'O dobro do tempo: é ela que pesa mais na média.' }, { t: 'Volta', em: 'v', d: 4, nota: 'Mais rápida, e por isso dura metade do tempo.' }],
      previsao: { pergunta: 'Metade do tempo a 60, metade a 120. A média é…', opcoes: ['80', '90'], certa: 1, porque: 'Com tempos iguais, a média simples funciona.' } },
    { trilho: 'O exagerado', quando: 'Com um valor extremo', onde: 'Na folha de salários', titulo: ['Média 10.', 'Quase todos, 3.'], tom: 'noite', lugar: salarios, dura: 12, planos: plano, retrato: .5,
      texto: 'Salários, em mil reais: 2, 2, 3, 3 e 40. A média dá 10, e ninguém ganha perto disso. A mediana é o valor do meio, com a fila em ordem: 3. Se o 40 virasse 400, a média saltaria para 82 e a mediana continuaria 3. Com número par de dados, tire a média dos dois do meio. E ordene antes, sempre.',
      gancho: 'E quando não há números?', rotulos: [{ t: 'Média: 10', em: 'm', d: 4, nota: 'Quatro das cinco pessoas estão bem abaixo dela.' }, { t: 'Mediana: 3', em: 'd', d: 4, nota: 'Duas pessoas antes, duas depois, na fila ordenada.' }, { t: 'O extremo', em: 'x', d: 4, nota: 'Puxa a média sozinho, mas não move a mediana.' }] },
    { trilho: 'A moda', quando: 'Ao contar frutas', onde: 'Na feira', titulo: ['O que mais', 'se repete.'], tom: 'bancada', lugar: feira, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas bananas, quatro maçãs, três limões. Qual é a média? Não faz sentido somar frutas. A moda faz: é o valor que mais aparece, maçã. Serve para cor, marca e tamanho de sapato. Atenção: a moda é a maçã, não o 4, que é só quantas vezes ela apareceu. Pode haver duas modas, ou nenhuma.',
      gancho: '', rotulos: [{ t: 'Moda', em: 'm', d: 4, nota: 'A pilha mais alta: a resposta é a fruta, não o 4.' }, { t: 'Banana', em: 'b', d: 4, nota: 'Aparece duas vezes: é a menos frequente aqui.' }, { t: 'Limão', em: 'l', d: 4, nota: 'Aparece três vezes: perto, mas não é a moda.' }] },
  ],
  fecho: 'Média equilibra, peso repete, velocidade média é total sobre total. Se houver um valor extremo, a mediana conta melhor a história.',
};
