import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { deCima, placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { colunas, grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { PI, min, sqrt, cos, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const placa: Lugar = v => {
  const y = -2.3; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 60, '#ffe8c8', .014), c = v3(5.6, y + .12, -.15), R = 1.75; v.malha(new THREE.CylinderGeometry(R + .1, R + .1, .12, 90), { cor: '#e8d9a8', mancha: '#d8c48a', manchas: .3, lustro: 1, relevo: .01, contorno: .3 }, { em: [c.x, y + .06, c.z] }); v.malha(new THREE.TorusGeometry(R + .1, .05, 16, 120).rotateX(PI / 2), { cor: '#dff4ff', lustro: 2, relevo: 0, contorno: .6 }, { em: [c.x, y + .2, c.z] }); const B = pontos(v, 128, '#4ad0a0', .085), T = placar(v, ['0 min: 1', '20 min: 2', '40 min: 4', '1 h: 8', '1 h 20: 16', '1 h 40: 32', '2 h: 64', '2 h 20: 128'], .32, '#ffffff', 8, 56), L = Array.from({ length: 128 }, (_, i) => { const r = R * .93 * sqrt((i + .3) / 128), a = i * 2.39996; return v3(c.x + r * cos(a), y + .17, c.z + r * sin(a)); }); v.ponto('b', () => L[0]); v.ponto('p', () => v3(c.x + R, y + .25, c.z)); v.ponto('n', () => L[40]);
  return t => { po(t); const { i, j, k, q } = passos(t, 16, .44, 8, .45), de = 2 ** i, ate = j ? 2 ** j : 1; L.forEach((s, n) => { if (j && n < ate) { const pai = L[n < de ? n : n - de], m = pai.clone().lerp(s, n < de ? 1 : k); B(n, m, n < de ? 1 : min(1, .6 + k)); } else B(n, s, n < de ? j ? 1 : n < 1 ? 1 : 1 - k : 0); }); T(q, v3(c.x, y + .1, 2.5)); };
};
const papel: Lugar = v => {
  const y = -2.75; chao(v, y, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), C = colunas(v, 7, '#f4f0e4', .44), L = [0, 1, 2, 3, 4, 5, 6], X = L.map(i => 3.95 + i * .62); letreiros(v, L.map(i => [`${2 ** i}`, X[i], y + .12 + Math.max(.03, .036 * 2 ** i), .1] as [string, number, number, number]), .2, '#ffffff', {}, 2.5); const F = varetas(v, 130, '#a8a294', .006), T = placar(v, ['6 dobras: 64 camadas', '42 dobras: passa da Lua'], .33, '#ffffff', 12); let n = 0; L.forEach(i => { C(i, X[i], y, Math.max(.03, .036 * 2 ** i)); for (let k = 1; k < 2 ** i; k++) { const h = y + .036 * k; F(n++, v3(X[i] - .22, h, .225), v3(X[i] + .22, h, .225)); } }); v.ponto('a', () => v3(X[0], y + .3, .1)); v.ponto('m', () => v3(X[3], y + .6, .1)); v.ponto('z', () => v3(X[6], y + 2.6, .1));
  return t => { po(t); T(passos(t, 11, .6, 2).i, v3(5.8, y - .12, 1.1)); };
};
const disputa: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.5, -2.45] as P2, e: .44, X: [0, 8] as const, Y: [0, 6] as const, numeros: false }, p = cartesiano(v, K), u = (y: number) => y / 20, A = grafico(v, 60, TB, p, K.X, K.Y), B = grafico(v, 120, TC, p, K.X, K.Y, .038), P = pontos(v, 2, '#ffffff', .1), T = placar(v, ['3 h: 30 contra 8', '5 h: 50 contra 32', '6 h: 60 contra 64', '6,8 h: 68 contra 111'], .33, '#ffffff', 11), H = [3, 5, 6, 6.8]; A(x => u(10 * x)); B(x => u(2 ** x), 0, 6.9); let h = 3; v.ponto('l', () => no3(p(2.2, u(22)))); v.ponto('e', () => no3(p(6.75, u(2 ** 6.75)))); v.ponto('c', () => no3(p(5.88, u(58.8)), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 14, .6, 4, .4); h = H[i] + (H[j] - H[i]) * k; P(0, no3(p(h, u(10 * h)), .1)); P(1, no3(p(h, u(2 ** h)), .1)); T(q, v3(5.9, -3.05, .5)); };
};
const taxa: Lugar = v => {
  const y = -2.75; chao(v, y, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), A = colunas(v, 8, TD, .36), B = colunas(v, 8, TC, .36), T = placar(v, ['+20%: vezes 1,2', '−20%: vezes 0,8'], .36, '#ffffff', 10), S = varetas(v, 8, '#ffffff', .018), X = Array.from({ length: 8 }, (_, i) => 4.0 + i * .5); let q0 = 0; v.ponto('a', () => v3(X[0], y + (q0 ? 2.3 : .6) + .1, .1)); v.ponto('z', () => v3(X[7], y + (q0 ? 2.3 * .8 ** 7 : .6 * 1.2 ** 7) + .1, .1));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 2); q0 = i; X.forEach((x, n) => { const k = min(1, Math.max(0, u * 14 - n)), h = i ? 2.3 * .8 ** n : .6 * 1.2 ** n; A(n, x, y, i ? 0 : h * k); B(n, x, y, i ? h * k : 0); const w = i ? 2.3 * .8 ** (n + 1) : .6 * 1.2 ** (n + 1); S(n, v3(x + .18, y + h, .2), v3(x + .32, y + w, .2), n < 7 && k > .95 ? 1 : 0); }); T(i, v3(5.75, y - .12, 1.1)); };
};
const piso: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [4.5, -2.45] as P2, e: .44, X: [0, 8] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 120, TB, p, K.X, K.Y, .038), P = pontos(v, 1, TA, .11), L = varetas(v, 1, TA, .026), T = placar(v, ['metade...', 'metade da metade...', 'nunca chega a zero'], .34, '#ffffff', 10), F = (x: number) => 4.6 * .5 ** (x / 1.3); G(F); let x = 1; v.ponto('i', () => no3(p(0, 4.6), .1)); v.ponto('r', () => no3(p(x, F(x)), .1)); v.ponto('p', () => no3(p(7.3, .1), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 14, .3, 5, .4); x = 1.3 * (i + (j - i) * k); P(0, no3(p(x, F(x)), .1)); L(0, no3(p(x, 0), .09), no3(p(x, F(x)), .09)); T(min(2, q), v3(5.9, -3.05, .5)); };
};

export const exponencial: Mergulho = {
  id: 'summary-matematica-introducao-ao-modelo-exponencial', materia: 'matematica', orgaos: [], nome: 'Quem tem mais, cresce mais',
  atos: [
    { trilho: 'A placa', quando: 'De 20 em 20 minutos', onde: 'No laboratório', titulo: ['Uma vira duas.', 'Em duas horas, 64.'], tom: 'bancada', lugar: placa, dura: 16, planos: deCima(56), retrato: .5,
      texto: 'Uma bactéria se divide a cada 20 minutos. Uma, duas, quatro, oito. No começo, parece devagar. Mas cada nova bactéria também se divide: quanto mais há, mais nascem. Depois de n divisões, 2ⁿ. Crescimento exponencial é isso: o aumento é proporcional ao que já existe. E o tempo para dobrar é sempre o mesmo.',
      gancho: 'Até onde isso vai?', rotulos: [{ t: 'A primeira', em: 'b', d: 4, nota: 'Todas as outras descendem desta única célula.' }, { t: 'Placa', em: 'p', d: 4, nota: 'O espaço e o alimento acabam: na vida real, isso para.' }, { t: 'Colônia', em: 'n', d: 4, nota: 'Cada ponto daqui a 20 minutos será dois pontos.' }],
      previsao: { pergunta: 'A placa enche em 10 h, dobrando a cada 20 min. Meia placa foi às…', opcoes: ['5 h', '9 h 40'], certa: 1, porque: 'Se dobra em 20 minutos, estava na metade 20 minutos antes.' } },
    { trilho: 'O papel', quando: 'Ao dobrar de novo', onde: 'Com uma folha só', titulo: ['Cada dobra', 'dobra a pilha.'], tom: 'ceu', lugar: papel, dura: 12, planos: plano, retrato: .5,
      texto: 'Dobre uma folha ao meio: 2 camadas. De novo: 4. Na sexta dobra, 64. Uma folha tem 0,1 mm. Se desse para dobrar 42 vezes, a pilha teria 440 mil km: passaria da Lua, que fica a 384 mil. Nosso olho espera somar; a exponencial multiplica. Por isso ela surpreende.',
      gancho: 'E contra uma reta bem rápida?', rotulos: [{ t: 'Sem dobra', em: 'a', d: 4, nota: 'Uma camada, com um décimo de milímetro de altura.' }, { t: 'Três dobras', em: 'm', d: 4, nota: 'Oito camadas: 2 × 2 × 2, ou 2 elevado a 3.' }, { t: 'Seis dobras', em: 'z', d: 4, nota: 'Mais alta que todas as outras pilhas somadas.' }] },
    { trilho: 'A disputa', quando: 'Hora após hora', onde: 'Entre 10t e 2ᵗ', titulo: ['A reta sai na frente.', 'A curva vence.'], tom: 'noite', lugar: disputa, dura: 14, planos: plano, retrato: .5,
      texto: 'De um lado, mais 10 por hora. Do outro, o dobro a cada hora. Em 3 h, 30 contra 8: a reta ganha fácil. Em 6 h, 60 contra 64. Depois disso, a curva some da tela. Toda exponencial que cresce passa qualquer reta, por mais inclinada que seja. Linear soma sempre igual; exponencial multiplica sempre igual.',
      gancho: 'Como escrever 5% ao mês?', rotulos: [{ t: 'Linear: 10t', em: 'l', d: 4, nota: 'Mesma diferença entre uma hora e a seguinte.' }, { t: 'Exponencial', em: 'e', d: 4, nota: 'Mesma razão entre uma hora e a seguinte: sempre 2.' }, { t: 'Virada', em: 'c', d: 4, nota: 'Perto de 5,9 horas, as duas valem o mesmo.' }] },
    { trilho: 'O fator', quando: 'Ao ler a porcentagem', onde: 'De um mês a outro', titulo: ['Subiu 20%? Vezes 1,2.', 'Caiu 20%? Vezes 0,8.'], tom: 'aurora', lugar: taxa, dura: 12, planos: plano, retrato: .5,
      texto: 'Aumentar 20% é ficar com 120% do que havia: multiplicar por 1,2. Cair 20% é ficar com 80%: multiplicar por 0,8. Repetiu t vezes? V = V₀ · bᵗ. Com b maior que 1, cresce; entre 0 e 1, decresce. Duas altas de 20% não dão 40%: dão 1,2² = 1,44, ou 44%.',
      gancho: 'Caindo sempre, chega a zero?', rotulos: [{ t: 'Início: V₀', em: 'a', d: 4, nota: 'O valor em t = 0, antes de qualquer mudança.' }, { t: 'Depois de 7', em: 'z', d: 4, nota: 'O fator foi usado sete vezes seguidas: b elevado a 7.' }],
      previsao: { pergunta: 'Cai 10% ao ano. Qual é o fator?', opcoes: ['0,1', '0,9'], certa: 1, porque: 'Sobram 90% a cada ano. O 0,1 é o que se perde.' } },
    { trilho: 'O piso', quando: 'Ao cair pela metade', onde: 'Rente ao eixo', titulo: ['Cada vez menos.', 'Nunca nada.'], tom: 'campo', lugar: piso, dura: 14, planos: plano, retrato: .5,
      texto: 'Tire metade, depois metade do que sobrou, e de novo. Sempre resta alguma coisa. A curva se aproxima do eixo e não encosta: o eixo é a assíntota. Uma potência de base positiva nunca dá zero nem negativo, qualquer que seja o expoente. Em t = 0, sempre dá o valor inicial, porque b⁰ = 1.',
      gancho: '', rotulos: [{ t: 'Valor inicial', em: 'i', d: 4, nota: 'Onde a curva corta o eixo y: expoente igual a zero.' }, { t: 'Agora', em: 'r', d: 4, nota: 'A cada passo igual no tempo, metade da altura.' }, { t: 'Assíntota', em: 'p', d: 4, nota: 'Perto daqui a curva parece parar, mas ainda desce.' }] },
  ],
  fecho: 'Exponencial multiplica sempre pelo mesmo fator: V₀ · bᵗ. Subir 5% é vezes 1,05; cair 5% é vezes 0,95. Ganha de qualquer reta e nunca toca o zero.',
};
