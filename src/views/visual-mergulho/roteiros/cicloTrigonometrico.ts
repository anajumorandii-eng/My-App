import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { campo, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { ciclo, passos } from '../pecasCiclo';
import { TA, TB, TC, TD, no3, poligono, polar, setor, varetas, type P2 } from '../pecasPlana';
import { rodaGigante } from './movimentoCircular';

const { PI, sin, cos, floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180, VT = 2 * PI;

const gigante: Lugar = v => {
  const Y = -2.9, C = campo(v, Y, 13, true, 'cerejeira'), W = rodaGigante(v, 4.6, [5.75, Y, -.6]), E = varetas(v, 1, '#ffffff', .012), R = varetas(v, 1, TA, .03), S = varetas(v, 1, TC, .045), K = varetas(v, 1, TB, .045), A = setor(v, TD), c = W.centro(), at = (a: number, k = 1) => v3(c.x + cos(a) * W.R * k, c.y + sin(a) * W.R * k, c.z); let a = .9; E(0, at(PI, 1.1), at(0, 1.1)); v.ponto('p', () => at(a)); v.ponto('s', () => v3(at(a).x, (at(a).y + c.y) / 2, c.z)); v.ponto('c', () => v3((at(a).x + c.x) / 2, c.y, c.z));
  return t => { C.passo(t); a = .24 * t; W.gira(PI - a - W.a0); const p = at(a), q = v3(p.x, c.y, c.z); R(0, c, p); S(0, q, p); K(0, c, q); A([c.x, c.y], .45, 0, a % VT); A.M.position.z = c.z - .02; };
};
const radiano: Lugar = v => {
  chao(v, -3.2, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), c: P2 = [5.7, -1.25], R = 1.2, N = 126, p = ciclo(v, c, R), F = [TA, TC].map(k => varetas(v, N, k, .045)), D = varetas(v, 7, '#ffffff', .014), S = setor(v, TD, { opaco: .5 }), Q = varetas(v, 1, TA, .03), T = placar(v, ['1 raio de arco = 1 rad, 57,3°', '2 rad', '3 rad', '4 rad', '5 rad', '6 rad', 'volta inteira: 2π, ou 6,28 rad'], .32, '#ffffff', 15); S(c, .5, 0, 1); Q(0, no3(c, .06), no3(p(0), .06)); v.ponto('r', () => no3([c[0] + R * .5, c[1]])); v.ponto('a', () => no3(p(.6))); v.ponto('u', () => no3(polar(c, .5, .5)));
  return t => { po(t); const u = fase(t, 14, .4), k = min(1, u * 1.25) * VT, cur = min(1, u * 8), w = (s: number): P2 => s > 1 || cur === 1 ? p(s) : cur < .02 ? [c[0] + R, c[1] + R * s] : [c[0] + R - R * (1 - cos(s * cur)) / cur, c[1] + R * sin(s * cur) / cur]; for (let i = 0; i < N; i++) { const a = i / N * VT, b = (i + 1.05) / N * VT, h = floor((i + .5) / N * VT) % 2; F[h](i, no3(w(a), .06), no3(w(b), .06), a < k || (a < 1 && u > 0) ? 1 : 0); F[1 - h](i, no3(c), no3(c), 0); } for (let i = 0; i < 7; i++) D(i, no3(c, .05), no3(p(i), .05), i && i <= k ? 1 : 0); T(k > 6.2 ? 6 : Math.max(0, min(5, floor(k) - 1)), v3(5.8, -3.0, .4)); };
};
const voltas: Lugar = v => {
  chao(v, -3.2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.8, -1.3], R = 1.35, N = 130, p = ciclo(v, c, R), L = varetas(v, N, TA, .026), Q = varetas(v, 1, TC, .034), X = [390, -330, 750], T = placar(v, ['390° − 360° = 30°', '−330° + 360° = 30°', '750° − 720° = 30°'], .34, '#ffffff', 11), A = setor(v, TD); Q(0, no3(c, .05), no3(p(PI / 6), .05)); A(c, .34, 0, PI / 6); let f = c; v.ponto('p', () => no3(p(PI / 6))); v.ponto('c', () => no3(f)); v.ponto('o', () => no3(p(0)));
  return t => { po(t); const { i, u } = passos(t, 15, .2, 3), a = X[i] * G, k = min(1, u * 1.5), e = (s: number) => polar(c, R * (.45 + .5 * s), a * s); for (let n = 0; n < N; n++) { const s = n / N * k, q = (n + 1.05) / N * k; L(n, no3(e(s), .08), no3(e(q), .08)); } f = e(k); T(i, v3(5.8, -3.0, .4)); };
};
const quadrantes: Lugar = v => {
  chao(v, -3.2, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), c: P2 = [5.8, -1.3], R = 1.35, p = ciclo(v, c, R), Q = setor(v, '#ffffff', { opaco: .2, z: .01 }), A = varetas(v, 1, TA, .026), S = varetas(v, 1, TC, .045), K = varetas(v, 1, TB, .045), T = placar(v, ['1º: seno +   cosseno +', '2º: seno +   cosseno −', '3º: seno −   cosseno −', '4º: seno −   cosseno +'], .32, '#ffffff', 13); let w: P2 = c; v.ponto('s', () => no3([w[0], (w[1] + c[1]) / 2])); v.ponto('k', () => no3([(w[0] + c[0]) / 2, c[1]])); v.ponto('p', () => no3(w));
  return t => { po(t); const a = (t * .36 + .9) % VT, i = floor(a / (PI / 2)); w = p(a); Q(c, R, i * PI / 2, (i + 1) * PI / 2); A(0, no3(c), no3(w)); S(0, no3([w[0], c[1]], .07), no3(w, .07)); K(0, no3(c, .07), no3([w[0], c[1]], .07)); T(i, v3(5.8, -3.0, .4)); };
};
const reducao: Lugar = v => {
  chao(v, -3.2, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [5.8, -1.3], R = 1.35, p = ciclo(v, c, R), F = poligono(v, 4, '#ffffff', { opaco: .08, fio: .014 }), A = varetas(v, 1, TA, .034), S = varetas(v, 1, TC, .05), B = setor(v, TD), X = [30, 150, 210, 330], T = placar(v, ['sen 30° = 0,5', 'sen 150° = sen 30° = 0,5', 'sen 210° = −sen 30° = −0,5', 'sen 330° = −sen 30° = −0,5'], .31, '#ffffff', 14); F(X.map(x => p(x * G))); let w: P2 = c; v.ponto('p', () => no3(w)); v.ponto('s', () => no3([w[0], (w[1] + c[1]) / 2])); v.ponto('o', () => no3(p(PI / 6)));
  return t => { po(t); const { i, j, k, q } = passos(t, 16, .05, 4, .3), a = mistura(X[i], X[j] + (j ? 0 : 360), k) * G; w = p(a); A(0, no3(c, .06), no3(w, .06)); S(0, no3([w[0], c[1]], .08), no3(w, .08)); B(c, .4, 0, a); T(q, v3(5.8, -3.0, .4)); };
};

export const cicloTrigonometrico: Mergulho = {
  id: 'summary-matematica-a-trigonometria-dos-numeros-reais', materia: 'matematica', orgaos: ['roda-gigante', 'cerejeira'], nome: 'O ângulo que não para',
  atos: [
    { trilho: 'A roda', quando: 'Ao dar a volta', onde: 'Numa roda-gigante', titulo: ['O ângulo gira.', 'O seno sobe e desce.'], tom: 'tarde', lugar: gigante, dura: 16, planos: plano, retrato: .6,
      texto: 'No triângulo, o ângulo parava antes de 90°. Na roda, ele segue. Tome o raio como 1 e acompanhe uma cabine: a altura em relação ao centro é o seno; o afastamento para o lado é o cosseno. Passou do topo, o cosseno fica negativo. Desceu do meio, o seno também. Agora todo ângulo tem seno e cosseno.',
      gancho: 'Como medir o giro sem graus?', rotulos: [{ t: 'Cabine', em: 'p', d: 4, nota: 'As coordenadas dela são cosseno e seno, nessa ordem.' }, { t: 'Seno', em: 's', d: 4, nota: 'Altura acima ou abaixo do centro da roda.' }, { t: 'Cosseno', em: 'c', d: 4, nota: 'Distância para a direita ou para a esquerda do eixo.' }] },
    { trilho: 'O radiano', quando: 'Ao deitar o raio na curva', onde: 'Sobre a circunferência', titulo: ['Um raio de arco,', 'um radiano.'], tom: 'noite', lugar: radiano, dura: 14, planos: plano, retrato: .5,
      texto: 'Pegue um raio e dobre sobre a circunferência. O ângulo que ele ocupa é 1 radiano, perto de 57,3°. Repita: cabem seis raios e mais um pedaço, 6,28, que é 2π. Por isso 360° = 2π e 180° = π. Para converter, regra de três com π e 180. Em radianos, o ângulo vira um número comum, medido em raios.',
      gancho: 'E depois de uma volta?', rotulos: [{ t: 'Raio', em: 'r', d: 4, nota: 'A régua da medida: vale 1 em qualquer círculo.' }, { t: 'Arco', em: 'a', d: 4, nota: 'Tem o mesmo comprimento do raio, só que curvo.' }, { t: '1 rad', em: 'u', d: 4, nota: 'O ângulo que esse arco abre a partir do centro.' }] },
    { trilho: 'As voltas', quando: 'Ao passar de 360°', onde: 'No mesmo ponto', titulo: ['Ângulos diferentes,', 'mesma chegada.'], tom: 'ceu', lugar: voltas, dura: 15, planos: plano, retrato: .5,
      texto: 'Parta da direita. Para o lado contrário ao dos ponteiros, o ângulo é positivo; no sentido deles, negativo. 390° dá uma volta e para em 30°. 750°, duas voltas, para em 30°. E −330° chega lá pelo outro lado. Mesmo ponto, mesmo seno, mesmo cosseno. Tire ou some 360° até cair entre 0 e 360.',
      gancho: 'E o sinal?', rotulos: [{ t: 'Chegada', em: 'p', d: 4, nota: 'O ponto de 30°, comum a infinitos ângulos.' }, { t: 'Caminho', em: 'c', d: 4, nota: 'A espiral mostra quantas voltas foram dadas.' }, { t: 'Partida', em: 'o', d: 4, nota: 'O zero fica à direita, e não no alto do círculo.' }],
      previsao: { pergunta: 'O ângulo de 1.110° para no mesmo ponto que…', opcoes: ['30°', '110°'], certa: 0, porque: '1.110 − 3 × 360 = 30.' } },
    { trilho: 'Os sinais', quando: 'Ao mudar de quadrante', onde: 'Nos quatro quartos', titulo: ['Acima, seno positivo.', 'À direita, cosseno.'], tom: 'bancada', lugar: quadrantes, dura: 17, planos: plano, retrato: .5,
      texto: 'Não decore a tabela: olhe onde o ponto está. Acima do eixo, seno positivo; abaixo, negativo. À direita, cosseno positivo; à esquerda, negativo. No segundo quadrante, está acima e à esquerda: seno mais, cosseno menos. A tangente é a divisão dos dois: positiva quando os sinais são iguais, no 1º e no 3º.',
      gancho: 'Preciso de uma tabela até 360°?', rotulos: [{ t: 'Seno', em: 's', d: 4, nota: 'Troca de sinal quando cruza o eixo deitado.' }, { t: 'Cosseno', em: 'k', d: 4, nota: 'Troca de sinal quando cruza o eixo em pé.' }, { t: 'Ponto', em: 'p', d: 4, nota: 'O quadrante dele já responde pelos dois sinais.' }] },
    { trilho: 'Os espelhos', quando: 'Ao refletir 30°', onde: 'Nos outros quadrantes', titulo: ['Quatro ângulos,', 'um retângulo.'], tom: 'campo', lugar: reducao, dura: 16, planos: plano, retrato: .5,
      texto: 'Os pontos de 30°, 150°, 210° e 330° formam um retângulo. Estão à mesma distância do eixo deitado, então o seno vale 0,5 ou −0,5. Basta conhecer o primeiro quadrante: ache quanto falta até 180° ou 360°, use esse ângulo e ponha o sinal do quadrante. 210° passa 30° de 180°: seno −0,5.',
      gancho: '', rotulos: [{ t: 'Ângulo', em: 'p', d: 4, nota: 'Cada canto é o reflexo de 30° em um dos eixos.' }, { t: 'Seno', em: 's', d: 4, nota: 'Mede sempre meio raio, para cima ou para baixo.' }, { t: '30 graus', em: 'o', d: 4, nota: 'O único canto que você precisa saber de cor.' }],
      previsao: { pergunta: 'cos 120° vale…', opcoes: ['0,5', '−0,5'], certa: 1, porque: 'Faltam 60° para 180°, e cos 60° = 0,5. No 2º quadrante, fica negativo.' } },
  ],
  fecho: 'No ciclo de raio 1, o ponto é (cosseno, seno). Volta inteira vale 2π. Tire as voltas, veja o quadrante para o sinal e reflita no primeiro para o valor.',
};
