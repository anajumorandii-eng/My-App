import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { cota } from '../pecasOtica';
import { corda, mar, ONDA_A, ONDA_B, ONDA_C, ONDA_D, objeto, pontos, sino } from '../pecasOnda';

const { PI, sin, cos, asin, tan } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

/** Em cima, duas cristas. Embaixo, uma crista e um vale. */
const soma: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 90, '#cfe8ff', .016), Y = [-.8, -2.2], C = [corda(v, 3.7, 8.2, { cor: ONDA_D, r: .036 }), corda(v, 3.7, 8.2, { cor: ONDA_C, r: .036 })], g = [0, 1].map(() => [corda(v, 3.7, 8.2, { cor: '#ffffff', r: .012, opaco: .5, contorno: 0 }), corda(v, 3.7, 8.2, { cor: '#ffffff', r: .012, opaco: .5, contorno: 0 })]), A = .34; let d = 0; v.ponto('a', () => v3(5.95, Y[0] + A * (1 + sino(d, 0, .3)), 0)); v.ponto('b', () => v3(5.95, Y[1] + .02, 0));
  return t => { po(t); d = (fase(t, 8, .875) - .5) * 4.6; [1, -1].forEach((s, i) => { const f = (x: number) => A * sino(x, 5.95 + d, .24), h = (x: number) => s * A * sino(x, 5.95 - d, .24); C[i](x => Y[i] + f(x) + h(x)); g[i][0](x => Y[i] + f(x)); g[i][1](x => Y[i] + h(x)); }); };
};
/** Duas fontes na água: faixas agitadas e faixas paradas. */
const duasFontes: Lugar = v => {
  const po = poeira(v, 60, '#e4e0ff', .016), y = -1.9, X = 4.0, s = .6, l = .52, k = 2 * PI / l; mar(v, { w: 4.7, d: 3.6, em: [5.95, y, 0], amp: .085, cor: '#2a4ab0', nx: 220, nz: 170, altura: `float altura(vec2 p) { float a = length(p - vec2(${(X - 5.95).toFixed(3)}, ${s.toFixed(2)})), b = length(p - vec2(${(X - 5.95).toFixed(3)}, -${s.toFixed(2)})); return .075 * (sin(${k.toFixed(3)} * a - 4. * tempo) / sqrt(a + .45) + sin(${k.toFixed(3)} * b - 4. * tempo) / sqrt(b + .45)); }` }); const P = pontos(v, 2, ONDA_C, .1), q = asin(l / 2 / (2 * s)), r = asin(l / (2 * s)); v.ponto('c', () => v3(7.5, y + .15, 0)); v.ponto('n', () => v3(7.3, y + .06, 3.3 * tan(q))); v.ponto('l', () => v3(6.5, y + .14, -2.5 * tan(r)));
  return t => { po(t); [s, -s].forEach((z, i) => P(i, v3(X, y + .15 + .05 * cos(4 * t), z))); };
};
/** Uma caixa recua. O que muda no ouvido é o quanto a segunda onda chega atrasada. */
const caminhos: Lugar = v => {
  chao(v, -3.1, '#4c4038', '#30261f'); const po = poeira(v, 60, '#ffe8c8', .016), Y = [-.4, -1.35, -2.4], l = 1.0, k = 2 * PI / l, x0 = 4.7, X = 7.45, C = [ONDA_A, ONDA_B, ONDA_D].map((c, i) => corda(v, i === 2 ? 5.2 : 3.6, X, { cor: c, r: i === 2 ? .04 : .028, n: 220 })), b = objeto(v, 'caixa-som', .85, [x0, Y[1] - .42, 0], PI / 2 - .5), m = cota(v, ['Δr'], '#ffffff', .24, 3), T = placar(v, ['Δr = 0: reforço', 'Δr = λ/2: silêncio', 'Δr = λ: reforço'], .26, '#ffffff', 10); objeto(v, 'caixa-som', .85, [x0, Y[0] - .42, 0], PI / 2 - .5); objeto(v, 'orelha', .85, [7.8, -2.75, 0], -.9); let D = 0; v.ponto('a', () => v3(6.2, Y[0] + .2, 0)); v.ponto('b', () => v3(6.2, Y[1] + .2, 0)); v.ponto('s', () => v3(6.2, Y[2] + .4, 0));
  return t => { po(t); const u = fase(t, 13, .05); D = .5 * trecho(u, .24, .34) + .5 * trecho(u, .58, .68) - trecho(u, .92, 1); b.position.x = x0 - D; const w = 3, f = (x: number) => sin(k * (x - x0) - w * t), g = (x: number) => sin(k * (x - x0 + D) - w * t); C[0](x => Y[0] + (x > x0 + .15 ? .17 * f(x) : 0)); C[1](x => Y[1] + (x > x0 - D + .15 ? .17 * g(x) : 0)); C[2](x => Y[2] + .17 * (f(x) + g(x))); m(x0 - D, x0 + 1e-3, Y[1] - .62, 0, .3); T(D < .25 ? 0 : D < .75 ? 1 : 2, v3(5.9, -3.0, .5)); };
};
/** O fone escuta o ruído e toca o contrário dele. */
const fone: Lugar = v => {
  chao(v, -3.1, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), Y = [-.35, -1.4, -2.45], C = [ONDA_C, ONDA_B, '#ffffff'].map((c, i) => corda(v, 3.7, i < 2 ? 8.1 : 7.3, { cor: c, r: .034, n: 260 })), T = placar(v, ['fone desligado', 'fone ligado'], .27, '#ffffff', 8); objeto(v, 'orelha', 1.0, [7.75, -2.95, 0], -.9); v.ponto('r', () => v3(5.0, Y[0] + .25, 0)); v.ponto('a', () => v3(5.0, Y[1] + .25, 0)); v.ponto('s', () => v3(5.0, Y[2] + .2, 0));
  return t => { po(t); const u = fase(t, 9, .4), q = trecho(u, .34, .46) - trecho(u, .94, 1), f = (x: number) => .13 * (sin(5.2 * x - 3 * t) + .6 * sin(8.9 * x - 5.1 * t + 1) + .4 * sin(13 * x - 7.5 * t)); C[0](x => Y[0] + f(x)); C[1](x => Y[1] - q * f(x)); C[2](x => Y[2] + (1 - .94 * q) * f(x)); T(q > .5 ? 1 : 0, v3(5.4, -2.95, .4)); };
};
/** Duas notas quase iguais: ora se somam, ora se cancelam. */
const batimento: Lugar = v => {
  chao(v, -3.1, '#4a3448', '#2c1f2c'); const po = poeira(v, 90, '#ffe0f4', .016), a = 2 * PI / .2, b = 2 * PI / .224, E = 1 / (1 / .2 - 1 / .224), Y = [-.35, -1.0, -2.15], C = [ONDA_A, ONDA_B, ONDA_D].map((c, i) => corda(v, 3.7, 8.2, { cor: c, r: i === 2 ? .026 : .02, n: 520, contorno: .2 })), T = [placar(v, ['440 Hz'], .22, ONDA_A, 5), placar(v, ['444 Hz'], .22, ONDA_B, 5)], m = cota(v, ['uma batida: 0,25 s'], '#ffffff', .24, 11); let x0 = 5; const vel = .35; v.ponto('f', () => v3(x0, Y[2] + .5, 0)); v.ponto('n', () => v3(x0 + E / 2, Y[2] + .06, 0));
  return t => { po(t); const f = (x: number) => sin(a * (x - vel * t)), g = (x: number) => sin(b * (x - vel * t)); C[0](x => Y[0] + .16 * f(x)); C[1](x => Y[1] + .16 * g(x)); C[2](x => Y[2] + .25 * (f(x) + g(x))); x0 = 4.2 + (vel * t) % E; m(x0, x0 + E, Y[2] - .62); T[0](0, v3(4.1, Y[0] - .33, .2)); T[1](0, v3(4.1, Y[1] - .33, .2)); };
};

export const interferencia: Mergulho = {
  id: 'summary-fisica-interferencia-de-ondas-analise-quantitativa-aplicacoes-e-batimento', materia: 'fisica', orgaos: ['caixa-som', 'orelha'], nome: 'Quando duas se encontram',
  atos: [
    { trilho: 'A soma', quando: 'No instante do encontro', onde: 'No meio da corda', titulo: ['Elas se somam', 'e seguem intactas.'], tom: 'ceu', lugar: soma, dura: 8, planos: plano, retrato: .5,
      texto: 'Quando duas ondas passam pelo mesmo ponto, os deslocamentos se somam. Crista com crista dá uma crista em dobro: interferência construtiva. Crista com vale, do mesmo tamanho, dá zero: destrutiva. E depois cada uma segue seu caminho, igual ao que era. Pulsos não batem um no outro como bolas.',
      gancho: 'E se as fontes não pararem?', rotulos: [{ t: 'Crista com crista', em: 'a', d: 4, nota: 'Bem no encontro, a altura é a soma das duas.' }, { t: 'Crista com vale', em: 'b', d: 4, nota: 'Por um instante a corda fica reta, mas se mexe.' }],
      previsao: { pergunta: 'Depois do cancelamento, os pulsos…', opcoes: ['somem de vez', 'reaparecem e seguem'], certa: 1, porque: 'A energia estava no movimento da corda. Nada se perdeu.' } },
    { trilho: 'Duas fontes', quando: 'Batendo no mesmo ritmo', onde: 'Na água, vista de cima', titulo: ['Faixas agitadas.', 'Faixas paradas.'], tom: 'noite', lugar: duasFontes, dura: 8, planos: mesa(48, 9.6), retrato: .5,
      texto: 'Duas hastes batem juntas na água. Em algumas direções as cristas chegam ao mesmo tempo, e a água pula o dobro. Em outras, crista encontra vale, e ela quase não se mexe. As faixas não saem do lugar enquanto as fontes mantiverem o compasso: são fontes coerentes. A energia só mudou de endereço.',
      gancho: 'Como saber onde cada uma fica?', rotulos: [{ t: 'Faixa central', em: 'c', d: 4, nota: 'À mesma distância das duas: sempre reforço.' }, { t: 'Linha calma', em: 'n', d: 4, nota: 'Uma das ondas andou meio comprimento a mais.' }, { t: 'Faixa seguinte', em: 'l', d: 4, nota: 'A diferença é de um λ inteiro: reforço outra vez.' }] },
    { trilho: 'A diferença', quando: 'Ao recuar uma caixa', onde: 'Entre as caixas e o ouvido', titulo: ['Meio comprimento a mais,', 'e o som some.'], tom: 'bancada', lugar: caminhos, dura: 13, planos: plano, retrato: .5,
      texto: 'O que decide é a diferença de percurso, Δr. Se for 0, λ, 2λ, as ondas chegam em passo e se reforçam. Se for λ/2, 3λ/2, chegam trocadas e se anulam. Em 340 Hz, λ é 1 m: recuar uma caixa 50 cm cala a nota naquele ponto. Isso vale para fontes em fase. Se uma já sai invertida, tudo se troca.',
      gancho: 'Dá para usar isso a favor?', rotulos: [{ t: 'Primeira caixa', em: 'a', d: 4, nota: 'Fica parada: serve de referência do percurso.' }, { t: 'Segunda caixa', em: 'b', d: 4, nota: 'Recua, e a sua onda chega cada vez mais atrasada.' }, { t: 'No ouvido', em: 's', d: 4, nota: 'A soma das duas ondas: ora em dobro, ora nada.' }] },
    { trilho: 'O fone', quando: 'No meio do voo', onde: 'Dentro do fone de ouvido', titulo: ['Som contra som', 'dá silêncio.'], tom: 'campo', lugar: fone, dura: 9, planos: plano, retrato: .5,
      texto: 'Um microfone no fone capta o ronco do avião. O circuito toca a mesma onda de cabeça para baixo: onde há aperto, ele põe folga. No ouvido, as duas se cancelam. Funciona melhor com sons graves e constantes, que mudam devagar e dão tempo ao circuito. Voz e palmas, bruscas, escapam em parte.',
      gancho: 'E se as notas forem quase iguais?', rotulos: [{ t: 'Ruído', em: 'r', d: 4, nota: 'Várias frequências misturadas, sem parar.' }, { t: 'Onda contrária', em: 'a', d: 4, nota: 'A mesma forma, invertida a cada instante.' }, { t: 'O que sobra', em: 's', d: 4, nota: 'Quase nada: interferência destrutiva sob medida.' }] },
    { trilho: 'O batimento', quando: 'Quatro vezes por segundo', onde: 'Entre duas notas vizinhas', titulo: ['O som cresce', 'e murcha sozinho.'], tom: 'tarde', lugar: batimento, dura: 8, planos: plano, retrato: .5,
      texto: 'Toque 440 e 444 Hz juntas. Ora as ondas estão em passo, ora trocadas, e o volume sobe e desce. O número de batidas por segundo é a diferença: 444 − 440 = 4. Quem afina um violão ouve isso: conforme as notas se aproximam, as batidas ficam lentas, e somem quando elas ficam iguais.',
      gancho: '', rotulos: [{ t: 'Forte', em: 'f', d: 4, nota: 'As duas ondas em passo: amplitude em dobro.' }, { t: 'Quase mudo', em: 'n', d: 4, nota: 'Uma ganhou meia volta da outra, e se anulam.' }],
      previsao: { pergunta: 'Uma corda dá 3 batidas por segundo com um diapasão de 440 Hz. Ela está em…', opcoes: ['437 ou 443 Hz', '1 320 Hz'], certa: 0, porque: 'A batida só diz a diferença, não quem é a mais alta.' } },
  ],
  fecho: 'Onda com onda se soma. Com fontes em fase, Δr de λ inteiro reforça e de meio λ anula. Frequências vizinhas batem |f₁ − f₂| vezes por segundo.',
};
