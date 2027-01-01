import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { deCima, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { mar } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { ficha, maquina } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { PI, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
type V = Parameters<Lugar>[0];
/** Duas máquinas em linha: a ficha entra, some dentro e sai com outro número. */
function linha(v: V, y: number, regras: readonly [string, string], cores: readonly [string, string], valores: readonly string[]) {
  const a: P2 = [5.05, y], b: P2 = [6.85, y]; maquina(v, a, 1.05, regras[0], cores[0]); maquina(v, b, 1.05, regras[1], cores[1]); const F = ficha(v, valores, TA, .22), L = varetas(v, 3, '#ffffff', .014); [[3.75, 4.5], [5.6, 6.3], [7.4, 8.2]].forEach(([s, e], i) => L(i, v3(s, y, .02), v3(e, y, .02)));
  return (u: number) => { const x = 3.75 + 4.45 * min(1, u * 1.15), q = x < a[0] ? 0 : x < b[0] ? 1 : 2, some = [a, b].some(c => Math.abs(x - c[0]) < .5); F(q, [x, y], some ? 0 : 1); return x; };
}
const fabrica: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), y = -1.4, M = linha(v, y, ['× 2', '+ 1'], [TB, TC], ['3', '6', '7']), T = placar(v, ['f(g(3)) = 7'], .4, '#ffffff', 8); let x = 4; v.ponto('g', () => v3(5.05, y + .38, .15)); v.ponto('f', () => v3(6.85, y + .38, .15)); v.ponto('x', () => v3(x, y + .25, .3));
  return t => { po(t); x = M(fase(t, 8, .33)); T(0, v3(5.9, -2.55, .5)); };
};
const ordem: Lugar = v => {
  chao(v, -3.25, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), A = linha(v, -.75, ['× 2', '+ 1'], [TB, TC], ['3', '6', '7']), B = linha(v, -2.05, ['+ 1', '× 2'], [TC, TB], ['3', '4', '8']), T = placar(v, ['mesmas máquinas: 7 e 8'], .35, '#ffffff', 12); v.ponto('a', () => v3(8.1, -.75, .1)); v.ponto('b', () => v3(8.1, -2.05, .1));
  return t => { po(t); const u = fase(t, 9, .6); A(u); B(u); T(0, v3(5.9, -2.98, .5)); };
};
const mancha: Lugar = v => {
  const y0 = -2.3, uT = { value: 0 }, po = poeira(v, 70, '#ffffff', .014), c = v3(5.7, y0 + .06, -.1), e = .17; mar(v, { w: 40, d: 26, em: [5, y0, -2], altura: 'float altura(vec2 p) { return .02 * sin(p.x * 1.9 + uT) + .02 * sin(p.y * 2.3 + p.x * .5 - uT * .8); }', amp: .04, uniforms: { uT }, cabeca: 'uniform float uT;', cor: '#1f7fb0' }); const D = v.malha(new THREE.CircleGeometry(1, 100).rotateX(-PI / 2), { cor: '#241a2e', mancha: '#7a4a9a', manchas: .55, grao: 2.2, opaco: .86, denso: true, contorno: .8, borda: '#d8a0ff', lustro: 2, relevo: .04 }, { em: [c.x, c.y, c.z], ordem: 9 }), R = varetas(v, 1, TA, .034), T = placar(v, ['1 h: raio 2 m, área 12,6 m²', '2 h: raio 4 m, área 50 m²', '3 h: raio 6 m, área 113 m²', '4 h: raio 8 m, área 201 m²'], .28, '#ffffff', 15, 52); let r = 1; v.ponto('r', () => v3(c.x + r * .55, c.y, c.z)); v.ponto('m', () => v3(c.x - r * .6, c.y, c.z - r * .3)); v.ponto('c', () => c);
  return t => { po(t); uT.value = t; const { i, j, k, q } = passos(t, 14, .25, 4, .5), h = j ? i + 1 + k : 4 - 3 * k; r = 2 * h * e; D.scale.setScalar(r); R(0, v3(c.x, c.y + .05, c.z), v3(c.x + r, c.y + .05, c.z)); T(q, v3(5.6, y0 + .15, 1.95)); };
};
const recusa: Lugar = v => {
  chao(v, -3.25, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), ys = [-.75, -2.05], F = [ficha(v, ['7', '4', '2'], TD, .22), ficha(v, ['1', '−2', '?'], TC, .22)]; ys.forEach(y => { maquina(v, [5.05, y], 1.05, 'x − 3', TB, .27); maquina(v, [6.85, y], 1.05, '√', TA, .36); }); const L = varetas(v, 6, '#ffffff', .014); ys.forEach((y, n) => [[3.75, 4.5], [5.6, 6.3], [7.4, 8.2]].forEach(([s, e], i) => L(n * 3 + i, v3(s, y, .02), v3(e, y, .02), n && i === 2 ? 0 : 1))); const T = placar(v, ['√(x − 3): só x ≥ 3'], .36, '#ffffff', 11); let x1 = 4; v.ponto('a', () => v3(7.9, ys[0], .1)); v.ponto('b', () => v3(x1, ys[1] + .2, .3)); v.ponto('f', () => v3(6.85, ys[1] + .38, .15));
  return t => { po(t); const u = fase(t, 8, .6), x = 3.75 + 4.45 * min(1, u * 1.2), some = (w: number) => [5.05, 6.85].some(c => Math.abs(w - c) < .5); F[0](x < 5.05 ? 0 : x < 6.85 ? 1 : 2, [x, ys[0]], some(x) ? 0 : 1); x1 = min(x, 6.05 - (x > 6.05 ? .08 * Math.sin((x - 6.05) * 8) : 0)); F[1](x1 < 5.05 ? 0 : 1, [x1, ys[1]], Math.abs(x1 - 5.05) < .5 ? 0 : 1); T(0, v3(5.9, -2.98, .5)); };
};
const camadas: Lugar = v => {
  chao(v, -3.25, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [5.7, -1.3]; [[2.1, 1.35], [1.5, .95], [.85, .5]].forEach(([w, h], i) => { const F = poligono(v, 4, [TC, TB, TA][i], { opaco: .45, fio: .022, esp: .06, z: i * .16 }); F([[c[0] - w, c[1] - h], [c[0] + w, c[1] - h], [c[0] + w, c[1] + h], [c[0] - w, c[1] + h]]); }); placar(v, ['x'], .44, '#ffffff', 2)(0, v3(c[0], c[1], .45)); placar(v, ['2x + 1'], .26, '#ffffff', 4)(0, v3(c[0], c[1] + .72, .3)); placar(v, ['( )³'], .26, '#ffffff', 4)(0, v3(c[0], c[1] + 1.15, .14)); const G = varetas(v, 4, '#ffffff', .03), T = placar(v, ['dentro: 2x + 1', 'fora: elevar ao cubo', 'juntas: (2x + 1)³'], .35, '#ffffff', 11); v.ponto('d', () => v3(c[0] + .85, c[1] + .2, .35)); v.ponto('m', () => v3(c[0] + 1.35, c[1] - .6, .2)); v.ponto('f', () => v3(c[0] + 2.0, c[1] + .9, .05));
  return t => { po(t); const { i } = passos(t, 11, .1, 3), [w, h] = [[1.5, .95], [2.1, 1.35], [2.1, 1.35]][i], z = .3, q = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => no3([c[0] + x, c[1] + y], z)); q.forEach((a, n) => G(n, a, q[(n + 1) % 4])); T(i, v3(5.9, -3.0, .5)); };
};

export const composicao: Mergulho = {
  id: 'summary-matematica-composicao-de-funcoes', materia: 'matematica', orgaos: [], nome: 'Uma máquina alimenta a outra',
  atos: [
    { trilho: 'A linha', quando: 'Ao ligar duas máquinas', onde: 'Na mesma esteira', titulo: ['A saída de uma', 'entra na outra.'], tom: 'bancada', lugar: fabrica, dura: 9, planos: plano, retrato: .5,
      texto: 'A primeira máquina dobra. A segunda soma 1. Entra 3, sai 6, entra 6, sai 7. Ligadas, as duas viram uma função só: f(g(x)) = 2x + 1. Escreve-se também f∘g. Repare: a que está colada no x age primeiro, mesmo aparecendo depois na escrita. Leia de dentro para fora.',
      gancho: 'E se eu trocar a ordem?', rotulos: [{ t: 'g: dobra', em: 'g', d: 4, nota: 'A de dentro. É a primeira a receber o x. Sempre.' }, { t: 'f: soma 1', em: 'f', d: 4, nota: 'A de fora. Recebe o que a outra produziu.' }, { t: 'Ficha', em: 'x', d: 4, nota: 'O número muda de valor cada vez que é processado.' }] },
    { trilho: 'A ordem', quando: 'Ao trocar as máquinas', onde: 'Na esteira de baixo', titulo: ['As mesmas duas.', 'Outro resultado.'], tom: 'noite', lugar: ordem, dura: 10, planos: plano, retrato: .5,
      texto: 'Em cima, dobra e depois soma: 7. Embaixo, soma e depois dobra: 8. f(g(x)) = 2x + 1; g(f(x)) = 2(x + 1) = 2x + 2. Trocar a ordem muda a função. Na vida também: lavar e secar não é secar e lavar. Um desconto de 10 reais antes ou depois de outro de 10% dá preços diferentes.',
      gancho: 'E onde isso aparece de verdade?', rotulos: [{ t: 'Sai 7', em: 'a', d: 4, nota: 'Três vezes dois, mais um: a soma veio por último.' }, { t: 'Sai 8', em: 'b', d: 4, nota: 'Três mais um, vezes dois: o 1 também foi dobrado.' }],
      previsao: { pergunta: 'f(x) = x² e g(x) = x + 3. Quanto é f(g(1))?', opcoes: ['4', '16'], certa: 1, porque: 'g(1) = 4, e 4² = 16. O 4 seria g(f(1)).' } },
    { trilho: 'A mancha', quando: 'Hora após hora', onde: 'No mar', titulo: ['O tempo dá o raio.', 'O raio dá a área.'], tom: 'tarde', lugar: mancha, dura: 16, planos: deCima(52), retrato: .5,
      texto: 'Um vazamento de óleo se espalha em círculo, e o raio cresce 2 m por hora: r = 2t. A área depende do raio: A = πr². Junte: A = π(2t)² = 4πt². Agora a área depende direto do tempo. Em 1 h, 12,6 m². Em 2 h, 50: o raio dobrou, e a área quadruplicou. Não esqueça de elevar o 2 também.',
      gancho: 'Toda entrada passa?', rotulos: [{ t: 'Raio', em: 'r', d: 4, nota: 'Cresce sempre no mesmo ritmo: 2 metros por hora.' }, { t: 'Área', em: 'm', d: 4, nota: 'Cresce cada vez mais depressa, com o quadrado.' }, { t: 'Vazamento', em: 'c', d: 4, nota: 'O centro do círculo, de onde o óleo continua saindo.' }] },
    { trilho: 'A recusa', quando: 'Ao entrar o número errado', onde: 'Na segunda máquina', titulo: ['Passou na primeira,', 'travou na segunda.'], tom: 'aurora', lugar: recusa, dura: 9, planos: plano, retrato: .5,
      texto: 'Subtrair 3 aceita qualquer número. A raiz, não. O 7 vira 4, e sai 2. O 1 vira −2, e a raiz recusa. O domínio da composta tem duas exigências: x precisa servir para a de dentro, e o resultado precisa servir para a de fora. Aqui, x − 3 ≥ 0, ou seja, x ≥ 3.',
      gancho: 'Como desmontar uma composta?', rotulos: [{ t: 'Passou', em: 'a', d: 4, nota: 'Sete menos três dá 4, e a raiz de 4 existe.' }, { t: 'Travou', em: 'b', d: 4, nota: 'Chegou negativo: não há raiz quadrada real.' }, { t: 'Raiz', em: 'f', d: 4, nota: 'É ela quem põe a condição, e não a primeira.' }] },
    { trilho: 'As camadas', quando: 'Ao abrir a fórmula', onde: 'De fora para dentro', titulo: ['Uma conta', 'dentro da outra.'], tom: 'campo', lugar: camadas, dura: 11, planos: plano, retrato: .5,
      texto: '(2x + 1)³ parece uma conta só, mas são caixas. Lá dentro, o x. Em volta, 2x + 1. Por fora, o cubo. Para calcular, vá de dentro para fora. Para desfazer, comece pela última: raiz cúbica, depois tire 1, depois divida por 2. Enxergar as camadas resolve metade dos problemas de função.',
      gancho: '', rotulos: [{ t: 'x', em: 'd', d: 4, nota: 'A entrada, escondida no centro de tudo. É a primeira.' }, { t: 'A de dentro', em: 'm', d: 4, nota: 'Dobra e soma 1. Entrega o resultado à próxima.' }, { t: 'A de fora', em: 'f', d: 4, nota: 'Eleva ao cubo tudo o que recebeu, e não só o x.' }],
      previsao: { pergunta: 'Se f(x) = x + 1 e f(g(x)) = 3x, então g(x) é…', opcoes: ['3x − 1', '3x + 1'], certa: 0, porque: 'g(x) + 1 = 3x, logo g(x) = 3x − 1.' } },
  ],
  fecho: 'f(g(x)): primeiro a de dentro, depois a de fora. A ordem importa. Para o x valer, ele precisa passar pelas duas máquinas.',
};
