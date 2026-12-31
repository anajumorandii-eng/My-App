import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { nuvem, sinal } from '../pecasQuimica';
import { pilhaPalito } from '../pecasEletro';
import { trecho } from '../pecasGas';
import { apoiado, capacitor, CORRENTE, faisca, laco, mesa } from '../pecasCircuito';
import { CAMPO, fase, linhas, placa } from '../pecasCarga';

const { PI, sin, max, floor } = Math, Y = -2.6, y = Y + .1;

/** As placas enchem depressa no começo e devagar no fim. A carga nunca atravessa o vão. */
const carregando: Lugar = v => {
  chao(v, Y - .06, '#2a3a54', '#182338'); const po = poeira(v, 110, '#d4e4ff', .018), a = 6.35, b = 7.25, c = Y + .88, H = 1.4; placa(v, true, [.08, H, 1.3], [a, c, 0]); placa(v, false, [.08, H, 1.3], [b, c, 0]); pilhaPalito(v, 1.4, { em: [4.7, y + .72, .55], }); const F = laco(v, [v3(4.7, y + 1.45, .55), v3(4.7, y + 1.95, .55), v3(5.6, y + 1.95, .55), v3(5.6, c, 0), v3(a - .04, c, 0)], { n: 14, fechado: false }), G = laco(v, [v3(b + .04, c, 0), v3(8.0, c, 0), v3(8.0, y, .9), v3(4.7, y, .9), v3(4.7, y + .02, .55)], { n: 26, fechado: false }), n = 20, P = Array.from({ length: n }, (_, i) => v3(0, ((i % 5) - 2) * .27, (floor(i / 5) - 1.5) * .34)), M = P.map(p => [true, false].map(m => { const g = v.grupoVazio({ em: [m ? a + .1 : b - .1, c + p.y, p.z] }); sinal(v, m, .085, '#ffffff', { pai: g }); return g; })), L = linhas(v, [-.5, -.17, .17, .5].map(h => [v3(a + .1, c + h, .55), v3((a + b) / 2, c + h, .55), v3(b - .1, c + h, .55)]), CAMPO, .012, .6), Q = placar(v, ['Q = 0', 'Q = C·U'], .3, '#ffffff', 8); v.ponto('m', () => v3(a, c + H / 2, 0)); v.ponto('v', () => v3((a + b) / 2, c + .1, .6)); v.ponto('p', () => v3(4.7, y + 1.35, .55));
  let s = 0, z = -1; return t => { po(t); L(t); const k = fase(t, 9, .55), i = Math.exp(-5 * max(0, k - .05)) * (k > .05 && k < .95 ? 1 : 0); if (z >= 0) s += max(0, Math.min(.1, t - z)) * i * .5; z = t; F.anda(s); G.anda(s * .55); const q = k < .95 ? 1 - Math.exp(-5 * max(0, k - .05)) : 1 - trecho(k, .95, 1); M.forEach((p, j) => p.forEach(g => g.scale.setScalar(max(.001, Math.min(1, q * n - (j * 7) % n))))); Q(k < .06 || k > .95 ? 0 : 1, v3(6.35, Y + .02, 1.45)); };
};
/** Área, distância e recheio: as três formas de guardar mais. */
const geometria: Lugar = v => {
  chao(v, Y - .06, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), D: readonly [number, number, number][] = [[4.5, .75, .5], [5.95, 1.5, .5], [7.4, .75, .25]], c = Y + 1.05, T = ['C', '2C', '2C'], N = T.map((_, i) => placar(v, T, .36, i ? CORRENTE : '#ffffff', 3)); D.forEach(([x, h, d]) => { placa(v, true, [.06, h, 1.1], [x - d / 2, c, 0]); placa(v, false, [.06, h, 1.1], [x + d / 2, c, 0]); }); v.ponto('b', () => v3(4.5, c + .38, 0)); v.ponto('a', () => v3(5.95, c + .75, 0)); v.ponto('d', () => v3(7.4, c + .38, 0)); return t => { po(t); D.forEach(([x], i) => N[i](i, v3(x, Y + .05, .5))); };
};
/** O triângulo: a tensão cresce junto com a carga, e a área é a energia. */
const triangulo: Lugar = v => { chao(v, Y - .3, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), g = grafico(v, { em: [4.35, -2.35, 0], w: 3.0, h: 1.95, T: 10, Y: [0, 10.5], nomes: ['Q', 'U'], curvas: [{ f: q => q, cor: '#8df0a0', area: true }] }), E = placar(v, ['E/4', 'E = Q·U/2'], .32, '#ffffff', 10); v.ponto('m', () => g.em(5)); v.ponto('f', () => g.em(9.7)); v.ponto('a', () => v3(g.px(6.6), g.py(2.6), .1)); return t => { po(t); const k = fase(t, 9, .25), q = 9.7 * trecho(k, .05, .75) * (1 - trecho(k, .95, 1)); g.poe(q); E(q > 7.5 ? 1 : 0, v3(g.px(2.9), g.py(9), .1), q > 3.2 ? 1 : .001); }; };
/** O contrário dos resistores: em paralelo soma, em série encolhe. */
const juntos: Lugar = v => {
  chao(v, Y - .06, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), H = .85, U = ['3 µF', '6 µF', '= 2 µF', '= 9 µF'], N = [0, 1, 2, 3, 4, 5].map(i => placar(v, U, i > 3 ? .36 : .24, i > 3 ? CORRENTE : '#ffffff', 7)), S = [4.3, 5.2], P = [-.85, .45], h = Y + .72; S.forEach((x, i) => capacitor(v, H, { em: [x, h, -.2] }, i ? '#7a3ab0' : '#2a4fb8')); P.forEach((z, i) => capacitor(v, H, { em: [7.1, h, z] }, i ? '#7a3ab0' : '#2a4fb8')); const o = { n: 1, fechado: false, r: .035 }, W = [[v3(3.7, y, .5), v3(3.7, y, -.2), v3(4.2, y, -.2)], [v3(4.4, y, -.2), v3(5.1, y, -.2)], [v3(5.3, y, -.2), v3(5.8, y, -.2), v3(5.8, y, .5)], [v3(6.3, y, 1.0), v3(6.3, y, -.85), v3(7.0, y, -.85)], [v3(6.3, y, .45), v3(7.0, y, .45)], [v3(7.2, y, -.85), v3(7.9, y, -.85), v3(7.9, y, 1.0)], [v3(7.2, y, .45), v3(7.9, y, .45)]].map(p => laco(v, p, o)); W.forEach(w => w.anda(0, .0001)); v.ponto('s', () => v3(4.75, h + .5, -.2)); v.ponto('p', () => v3(7.1, h + .5, -.85)); return t => { po(t); N[0](0, v3(4.3, y - .05, .35)); N[1](1, v3(5.2, y - .05, .35)); N[2](0, v3(7.75, h, -.75)); N[3](1, v3(7.75, h, .5)); N[4](2, v3(4.75, y + .12, 1.25)); N[5](3, v3(7.1, y + .12, 1.5)); };
};
/** Segundos para encher, milésimos para soltar. */
const descarga: Lugar = v => {
  chao(v, Y - .06, '#4a2a34', '#2c1820'); const po = poeira(v, 110, '#ffdce4', .018); apoiado(v, 'camera', 1.25, [4.5, Y - .05, .3], 0); apoiado(v, 'desfibrilador', 2.5, [6.75, Y - .05, -.2], -PI / 2 + .25, { luz: .06 }); const f = nuvem(v, .55, '#fff4d8', { ordem: 12 }, .7, { luz: .4, pinta: 'alfa *= pow(nv, 2.4);' }), g = faisca(v, 30, '#ffffff'), T = placar(v, ['carregando…', '360 J em 5 ms'], .32, '#ffffff', 13); v.ponto('c', () => v3(4.5, Y + .75, .3)); v.ponto('d', () => v3(6.75, Y + 1.5, -.2)); return t => { po(t); const k = fase(t, 7, .86), on = k > .8 && k < .97 ? 1 : 0, q = v3(4.62, Y + .72, .75); f.position.copy(q); f.scale.setScalar(on ? .55 + .4 * sin((k - .8) * 18) : .001); g(t, q, on, .7); T(on, v3(6.6, Y + .02, 1.35)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), perto = mesa(26, 9.3);
export const capacitores: Mergulho = {
  id: 'summary-fisica-capacitores', materia: 'fisica', orgaos: ['pilha', 'eletronica', 'camera', 'desfibrilador'], nome: 'Guardar para soltar de uma vez',
  atos: [
    { trilho: 'As placas', quando: 'Ao ligar na pilha', onde: 'Entre duas placas de metal', titulo: ['Enche dos dois lados.', 'Nada atravessa.'], tom: 'noite', lugar: carregando, dura: 9,
      texto: 'Capacitor são duas placas condutoras com um isolante no meio. Ligado à pilha, uma placa fica com +Q e a outra com −Q. As cargas andam pelo fio, nunca pelo vão. Conforme enche, a corrente diminui, até a tensão das placas igualar a da pilha: aí ela para. A capacitância é a razão C = Q/U, em farads.',
      gancho: 'Como guardar mais?', planos: perto, retrato: .5,
      rotulos: [{ t: 'Placa +', em: 'm', d: 4, nota: 'Perdeu elétrons. A outra placa ganhou a mesma quantidade.' }, { t: 'Campo', em: 'v', d: 4, nota: 'Uniforme entre as placas: é ali que a energia mora.' }, { t: 'Pilha', em: 'p', d: 4, nota: 'Leva os elétrons de uma placa à outra pelo fio.' }],
      previsao: { pergunta: 'Aproximar as placas faz a capacitância…', opcoes: ['aumentar', 'diminuir'], certa: 0, porque: 'C = ε·A/d: menos distância, mais carga para a mesma tensão.' } },
    { trilho: 'A forma', quando: 'Ao mudar as medidas', onde: 'Em três pares de placas', titulo: ['Maiores ou mais perto.', 'Cabe mais.'], tom: 'ceu', lugar: geometria, dura: 8,
      texto: 'C = ε·A/d. O dobro da área guarda o dobro da carga na mesma tensão. Metade da distância também. E o isolante conta: papel, cerâmica ou óxido multiplicam o valor. A capacitância é da peça, não do uso: dobrar a tensão dobra a carga, e C continua igual. Se a tensão passar do limite, o isolante fura.',
      gancho: 'Quanta energia cabe ali?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Referência', em: 'b', d: 4, nota: 'Área A, distância d, capacitância C: a medida de partida.' }, { t: 'Dobro da área', em: 'a', d: 4, nota: 'Mais espaço para espalhar as mesmas cargas: 2C.' }, { t: 'Metade de d', em: 'd', d: 4, nota: 'As cargas opostas se atraem mais de perto: 2C.' }] },
    { trilho: 'A energia', quando: 'Enquanto enche', onde: 'No gráfico de U por Q', titulo: ['A última carga', 'custa mais.'], tom: 'campo', lugar: triangulo, dura: 9,
      texto: 'A primeira carga entra quase de graça. As próximas já encontram outras, que as repelem: a tensão sobe junto. A energia é a área sob a reta, um triângulo: E = Q·U/2, ou C·U²/2. O 2 não é detalhe, é a metade do retângulo. Com metade da carga, a tensão também é metade, e a energia é só um quarto.',
      gancho: 'E com dois capacitores?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Meia carga', em: 'm', d: 4, nota: 'Metade de Q e metade de U: um quarto da energia.' }, { t: 'Cheio', em: 'f', d: 4, nota: 'Tensão igual à da pilha. A corrente parou.' }, { t: 'Área', em: 'a', d: 4, nota: 'Igual à mola: k·x²/2 também vem de um triângulo.' }],
      previsao: { pergunta: 'Capacitores de 3 µF e 6 µF em paralelo equivalem a…', opcoes: ['9 µF', '2 µF'], certa: 0, porque: 'Em paralelo, as áreas se somam. É o contrário dos resistores.' } },
    { trilho: 'Associar', quando: 'Ao juntar dois', onde: 'Em série e em paralelo', titulo: ['O avesso', 'dos resistores.'], tom: 'bancada', lugar: juntos, dura: 8,
      texto: 'Em paralelo, a tensão é a mesma e as cargas somam: C = 3 + 6 = 9 µF, como uma placa maior. Em série, a carga é a mesma e as tensões somam: C = 3 × 6/9 = 2 µF, menor que qualquer um deles, como se as placas ficassem mais distantes. As fórmulas são as dos resistores, trocadas.',
      gancho: 'Para que guardar tão pouco?', planos: mesa(36, 9.4), retrato: .5,
      rotulos: [{ t: 'Em série', em: 's', d: 4, nota: 'Mesma carga nos dois. O menor fica com mais tensão.' }, { t: 'Em paralelo', em: 'p', d: 4, nota: 'Mesma tensão nos dois. O maior guarda mais carga.' }] },
    { trilho: 'A descarga', quando: 'Em milésimos de segundo', onde: 'No flash e no hospital', titulo: ['Demora a encher.', 'Solta num estalo.'], tom: 'aurora', lugar: descarga, dura: 7,
      texto: 'Um capacitor guarda pouca energia, mas entrega tudo num instante. O flash leva segundos para carregar e acende por um milésimo. O desfibrilador solta até 360 J em cerca de 5 ms: dezenas de quilowatts, que nenhuma pilha daria. O choque para o coração em desordem, para que ele retome o ritmo sozinho.',
      gancho: '', planos: perto, retrato: .5,
      rotulos: [{ t: 'Flash', em: 'c', d: 4, nota: 'O apito que se ouve é o capacitor carregando.' }, { t: 'Desfibrilador', em: 'd', d: 4, nota: 'P = E/t: 360 J divididos por 0,005 s dão 72 kW.' }] },
  ],
  fecho: 'Capacitor guarda energia no campo entre as placas: Q = C·U e E = Q·U/2. Enche devagar, solta de uma vez.',
};
