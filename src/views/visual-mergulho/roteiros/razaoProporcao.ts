import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { corpo, estrada, placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const receita: Lugar = v => {
  const y = -2.3; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), mk = (n: 'maca' | 'limao', x: number, h: number) => { const g = v.grupoVazio({ em: [x, 0, 0] }); criatura(v, n, n === 'maca' ? .56 : .46, { pai: g }, { contorno: .4, lustro: .7 }); encosta(g, h); return g; }, P = poligono(v, 4, '#c98a4a', { opaco: 1, esp: .8, fio: 0, z: 0 }), A = [0, 1, 2, 3, 4, 5].map(i => mk('maca', 4.05 + i * .68, y + 1.35)), B = [0, 1].map(i => mk('limao', 4.73 + i * 2.04, y)), T = placar(v, ['3 maçãs para cada limão', '6 maçãs para 2 limões', '3/1 = 6/2: a razão é a mesma'], .34, '#ffffff', 12); P(ret(3.65, y + 1.24, 4.2, .1)); v.ponto('m', () => v3(4.73, y + 1.9, 0)); v.ponto('l', () => v3(4.73, y + .45, 0)); v.ponto('d', () => v3(6.77, y + .45, 0));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); A.forEach((g, n) => { g.scale.setScalar(i === 0 && n > 2 ? .01 : 1); g.rotation.y = t * .3 + n; }); B[1].scale.setScalar(i === 0 ? .01 : 1); T(i, v3(5.8, y + .22, 2.2)); };
};
const direta: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [4.2, -2.35] as P2, e: .4, X: [0, 9] as const, Y: [0, 6] as const, numeros: false }, p = cartesiano(v, K), R = grafico(v, 30, TB, p, K.X, K.Y, .035), L = varetas(v, 2, TA, .03), P = pontos(v, 1, TA, .13), W = [2, 4, 8], T = placar(v, ['2 kg: R$ 12', '4 kg: R$ 24', '8 kg: R$ 48'], .38, '#ffffff', 8); let x = 4; R(a => a * .7); letreiros(v, [['quilos', p(8, 0)[0], p(0, 0)[1] - .24, .05], ['preço', p(0, 6)[0] + .1, p(0, 6)[1] + .2, .05]], .24, '#ffffff', {}, 4); v.ponto('p', () => no3(p(x, x * .7), .1)); v.ponto('o', () => no3(p(0, 0), .1)); v.ponto('k', () => no3(p(x / 2, x * .35), .05));
  return t => { po(t); const { i, j, k } = passos(t, 12, .7, 3, .35); x = mistura(W[i], W[j], k); const q = p(x, x * .7); P(0, no3(q, .1)); L(0, no3(p(x, 0), .06), no3(q, .06)); L(1, no3(p(0, x * .7), .06), no3(q, .06)); T(i, v3(5.9, -2.98, .6)); };
};
const inversa: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), K = { em: [4.2, -2.35] as P2, e: .4, X: [0, 9] as const, Y: [0, 6] as const, numeros: false }, p = cartesiano(v, K), R = grafico(v, 80, TC, p, K.X, K.Y, .035), A = poligono(v, 4, TA, { opaco: .35 }), P = pontos(v, 1, TA, .13), W = [2, 3, 4, 6], T = placar(v, W.map(n => `${n} máquinas: ${12 / n} horas`), .36, '#ffffff', 11); let x = 3; R(a => 12 / a * .9, 1.85, 9); letreiros(v, [['máquinas', p(7.7, 0)[0], p(0, 0)[1] - .24, .05], ['horas', p(0, 6)[0] + .1, p(0, 6)[1] + .2, .05]], .24, '#ffffff', {}, 5); v.ponto('p', () => no3(p(x, 10.8 / x), .1)); v.ponto('a', () => no3(p(x * .5, 5.4 / x), .05)); v.ponto('c', () => no3(p(8, 10.8 / 8), .05));
  return t => { po(t); const { i, j, k } = passos(t, 14, .5, 4, .35); x = mistura(W[i], W[j], k); const o = p(0, 0), q = p(x, 10.8 / x); A(ret(o[0], o[1], q[0] - o[0], q[1] - o[1])); P(0, no3(q, .1)); T(i, v3(5.9, -2.98, .6)); };
};
const escalaMapa: Lugar = v => {
  const y = -2.2; chao(v, y, '#7ab648', '#4f8a2c'); estrada(v, y + .02, .1, .9); const po = poeira(v, 60, '#f4ffe0', .014), C = corpo(v, 'carro', 1.3, [5, y + .28, .1], { contorno: .4, lustro: .8 }), M = poligono(v, 4, '#fff6df', { opaco: 1, esp: .06, fio: .03 }), L = varetas(v, 1, TC, .035), P = pontos(v, 3, TC, .08), D = pontos(v, 1, '#5a3a8a', .1), T = placar(v, ['no papel: 1 cm', 'na estrada: 10 km', '4 cm no mapa: 40 km'], .34, '#ffffff', 10); M(ret(4.3, -.95, 3.0, 1.0)); const a = v3(4.6, -.6, .1), b = v3(7.0, -.25, .1); L(0, a, b); P(0, a); P(1, b); P(2, a.clone().lerp(b, .25), .8); v.ponto('m', () => a.clone().lerp(b, .125).add(v3(0, .05, 0))); v.ponto('t', () => b.clone()); v.ponto('c', () => v3(C.position.x, y + .7, .1));
  return t => { po(t); const u = (t / 16 + .3) % 1; C.position.x = 3.9 + 4 * u; D(0, a.clone().lerp(b, u).setZ(.16)); T(passos(t, 12, .9, 3).i, v3(5.8, y + .2, 2.2)); };
};
const partilha: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), F = [2, 3, 5], K = [TB, TC, TD], e = .4, x0 = 3.9, T = placar(v, ['R$ 600 em partes 2, 3 e 5', '2 + 3 + 5 = 10 partes', '600/10 = R$ 60 por parte', '120, 180 e 300'], .35, '#ffffff', 12), I = [0, 2, 5], B = Array.from({ length: 10 }, (_, n) => poligono(v, 4, K[n < 2 ? 0 : n < 5 ? 1 : 2], { opaco: .85, esp: .15 })), N = F.map((f, i) => placar(v, [`R$ ${f * 60}`], .32, '#ffffff', 5)), c = (i: number) => x0 + (I[i] + F[i] / 2) * e + (i - 1) * .12; B.forEach((b, n) => { const i = n < 2 ? 0 : n < 5 ? 1 : 2; b(ret(x0 + n * e + (i - 1) * .12, -1.35, e - .04, .7)); }); F.forEach((_, i) => v.ponto('abc'[i], () => v3(c(i), -.6, .1)));
  return t => { po(t); const { i } = passos(t, 14, .9, 4); N.forEach((n, j) => n(0, v3(c(j), -1.65, .2), i === 3 ? 1 : 0)); T(i, v3(5.9, -2.55, .6)); };
};

export const razaoProporcao: Mergulho = {
  id: 'summary-matematica-razao-e-proporcao', materia: 'matematica', orgaos: ['maca', 'limao', 'carro'], nome: 'Comparar dividindo',
  atos: [
    { trilho: 'A razão', quando: 'Ao seguir a receita', onde: 'Na bancada', titulo: ['Três para um.', 'Seis para dois.'], tom: 'bancada', lugar: receita, dura: 12, planos: plano, retrato: .5,
      texto: 'Um suco leva 3 maçãs para 1 limão. Para o dobro, 6 maçãs e 2 limões. As quantidades mudaram, mas a divisão não: 3/1 = 6/2. Essa divisão é a razão, e duas razões iguais formam uma proporção. Somar 1 de cada lado estragaria a receita: 4 para 2 é outra razão, e outro gosto.',
      gancho: 'E em um gráfico?', rotulos: [{ t: '3 maçãs', em: 'm', d: 4, nota: 'A parte de cima da razão, sempre três por limão.' }, { t: '1 limão', em: 'l', d: 4, nota: 'A parte de baixo: a unidade de comparação.' }, { t: 'Mais um grupo', em: 'd', d: 4, nota: 'Dobrar é repetir o grupo inteiro outra vez.' }] },
    { trilho: 'A direta', quando: 'Ao pesar mais', onde: 'Na reta do preço', titulo: ['Dobrou um,', 'dobrou o outro.'], tom: 'ceu', lugar: direta, dura: 12, planos: plano, retrato: .5,
      texto: 'Dois quilos custam 12 reais; quatro custam 24; oito, 48. Preço dividido por quilos dá sempre 6. Divisão constante: grandezas diretamente proporcionais. O gráfico é uma reta que sai da origem. Se houvesse taxa de entrega, a reta começaria mais alto, e dobrar o peso já não dobraria o preço.',
      gancho: 'E quando um sobe e o outro desce?', rotulos: [{ t: 'A compra', em: 'p', d: 4, nota: 'Anda pela reta: a divisão entre os dois dá sempre 6.' }, { t: 'Zero e zero', em: 'o', d: 4, nota: 'Nenhum quilo, nenhum real: sem isso, não é direta.' }] },
    { trilho: 'A inversa', quando: 'Com mais máquinas', onde: 'Na curva', titulo: ['Dobrou um,', 'caiu pela metade.'], tom: 'tarde', lugar: inversa, dura: 14, planos: plano, retrato: .5,
      texto: 'Duas máquinas fazem o serviço em 6 horas. Com quatro, 3 horas. Agora é o produto que não muda: 2 × 6 = 4 × 3 = 12. É a inversa. O retângulo amarelo muda de forma, mas guarda a mesma área. Antes de montar a regra de três, pergunte: se este dobra, o outro dobra ou cai pela metade?',
      gancho: 'Onde isso aparece no mapa?', rotulos: [{ t: 'O serviço', em: 'p', d: 4, nota: 'Mais máquinas levam o ponto para baixo, em curva.' }, { t: 'Área fixa: 12', em: 'a', d: 4, nota: 'Máquinas vezes horas: o total de trabalho a fazer.' }, { t: 'Nunca zero', em: 'c', d: 4, nota: 'Muitas máquinas encurtam, mas não zeram o tempo.' }],
      previsao: { pergunta: '3 torneiras enchem em 8 h. Com 6, são…', opcoes: ['16 h', '4 h'], certa: 1, porque: 'Dobrou as torneiras, caiu o tempo pela metade.' } },
    { trilho: 'A escala', quando: 'Do papel à estrada', onde: 'No mapa', titulo: ['Um centímetro,', 'dez quilômetros.'], tom: 'campo', lugar: escalaMapa, dura: 12, planos: plano, retrato: .5,
      texto: 'Escala 1 : 1 000 000. Cada centímetro no papel são 1 000 000 de centímetros na estrada: 10 000 metros, 10 quilômetros. Quatro centímetros no mapa, 40 quilômetros. A escala é uma razão sem unidade: os dois lados na mesma medida. E em área ela entra ao quadrado: 1 cm² vale 100 km².',
      gancho: 'E para repartir dinheiro?', rotulos: [{ t: '1 cm', em: 'm', d: 4, nota: 'Um quarto do trajeto que foi desenhado no papel.' }, { t: 'O destino', em: 't', d: 4, nota: 'A 4 cm do início: são 40 km de estrada real.' }, { t: 'O carro', em: 'c', d: 4, nota: 'Anda junto com o ponto roxo que está no mapa.' }] },
    { trilho: 'A partilha', quando: 'Ao dividir 600 reais', onde: 'Em dez partes', titulo: ['Conte as partes.', 'Ache o valor de uma.'], tom: 'aurora', lugar: partilha, dura: 14, planos: plano, retrato: .5,
      texto: 'Seiscentos reais divididos na proporção 2, 3 e 5. Some as partes: 10. Cada parte vale 600/10 = 60. Então são 120, 180 e 300. Confira a soma: 600. Se a divisão fosse inversa a 2 e 3, as partes seriam 1/2 e 1/3, isto é, 3 e 2: quem tem o número maior recebe menos.',
      gancho: '', rotulos: [{ t: '2 partes', em: 'a', d: 4, nota: 'Duas vezes 60 reais: um quinto de todo o dinheiro.' }, { t: '3 partes', em: 'b', d: 4, nota: 'Três vezes 60 reais: a razão com a primeira é 3/2.' }, { t: '5 partes', em: 'c', d: 4, nota: 'Cinco vezes 60 reais: metade de todo o dinheiro.' }],
      previsao: { pergunta: 'Divida 90 na proporção 4 e 5. A menor parte é…', opcoes: ['40', '22,5'], certa: 0, porque: '90/9 = 10 por parte, e 4 × 10 = 40.' } },
  ],
  fecho: 'Pergunte o que não muda: se é a divisão, é direta; se é o produto, é inversa. Para repartir, some as partes e ache o valor de uma.',
};
