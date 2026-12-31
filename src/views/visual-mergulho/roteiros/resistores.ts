import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { ELETRON } from '../pecasQuimica';
import { lampada } from '../pecasEletro';
import { corrente } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { CORRENTE, cristal, emParalelo, emSerie, mesa, resistor } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { sin, sqrt, max } = Math, Y = -2.6, AZUL = '#58b4dc', AREIA = '#d8b07a', FILAMENTO = '#ffb35a';

/** Cada esbarrão deixa um pouco de energia no átomo, e o metal esquenta. */
const atrito: Lugar = v => {
  chao(v, Y - .4, '#4a3428', '#2e2019'); const po = poeira(v, 110, '#ffe0c8', .018), C = v3(5.85, -1.3, 0), M = cristal(v, C), T = placar(v, ['20 °C', '90 °C', '160 °C'], .32, '#ffd8b0', 6); v.ponto('a', () => v3(C.x - 1.25, C.y + .75, .5)); v.ponto('e', () => v3(C.x + .75, C.y + .45, .65)); return t => { po(t); const s = fase(t, 11, .78), k = trecho(s, .08, .7) * (1 - trecho(s, .93, 1)); M(t, .22, .05 + .95 * k); T(k < .35 ? 0 : k < .8 ? 1 : 2, v3(C.x, C.y - 1.25, .7)); };
};
/** Reta para o ôhmico; curva para o filamento, que muda de resistência ao acender. */
const curva: Lugar = v => {
  chao(v, Y - .06, '#2a3a54', '#182338'); const po = poeira(v, 110, '#d4e4ff', .018), r = (i: number) => 2 * i, l = (i: number) => .7 * i + .16 * i ** 3, g = grafico(v, { em: [4.35, -1.35, -.3], w: 2.6, h: 1.5, T: 4, Y: [0, 13.5], nomes: ['i', 'U'], curvas: [{ f: r, cor: AZUL }, { f: l, cor: FILAMENTO }], marcas: [['1 A', 1, -1.1], ['3 A', 3, -1.1]] }), R = resistor(v, 1.15, { em: [4.7, Y + .32, .7] }), L = lampada(v, 1.05, { em: [6.7, Y - .04, .6] }); v.ponto('o', () => g.em(2.1, 0)); v.ponto('f', () => g.em(3.55, 1)); v.ponto('r', () => v3(4.7, Y + .5, .7)); v.ponto('l', () => v3(6.7, Y + .85, .6)); return t => { po(t); const i = 2 + 1.8 * sin((t - 21) * .7 + .7); g.poe(i); R.esquenta(.03 * i * i); L.acende(max(0, (i - 1) / 2.8) ** 1.5); };
};
/** Mesmo material, três medidas. */
const medidas: Lugar = v => {
  chao(v, Y - .3, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), F: readonly [number, number, number][] = [[1.7, .2, -.25], [3.4, .2, -1.15], [1.7, .2 * sqrt(2), -2.1]], N = placar(v, ['R', '2R', 'R/2'], .36, '#ffffff', 4), N2 = placar(v, ['R', '2R', 'R/2'], .36, CORRENTE, 4), N3 = placar(v, ['R', '2R', 'R/2'], .36, '#8df0a0', 4), P = [N, N2, N3], x0 = 3.95, A = F.map(([L, r, y], i) => { v.malha(new THREE.CylinderGeometry(r, r, L, 50, 1, true).rotateZ(Math.PI / 2), { cor: '#e8955a', opaco: .2, contorno: 1.4, borda: '#ffe0c0', lustro: 1.6, relevo: 0 }, { em: [x0 + L / 2, y, 0], ordem: 6 }); return corrente(v, [18, 18, 38][i], ELETRON.cor as string, u => v3(x0 + L * (1 - u), y, 0), .042, r * .62); }); v.ponto('a', () => v3(x0 + .4, F[0][2] + .2, 0)); v.ponto('b', () => v3(x0 + 2.4, F[1][2] + .2, 0)); v.ponto('c', () => v3(x0 + .4, F[2][2] + .28, 0)); return t => { po(t); [.16, .04, .16].forEach((q, i) => A[i](t * q)); F.forEach(([L, , y], i) => P[i](i, v3(x0 + L + .42, y, .1))); };
};
/** Um caminho só: as resistências somam e a tensão se reparte. */
const serie: Lugar = v => {
  chao(v, Y - .06, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), y = Y + .1, A = emSerie(v, { x: [4.0, 7.5], z: [-1, .9], y, L: 1.05 }, [AZUL, AREIA], 34), a = placar(v, ['10 Ω: 4 V', '20 Ω: 8 V'], .26, '#ffffff', 7), b = placar(v, ['10 Ω: 4 V', '20 Ω: 8 V'], .26, '#ffffff', 7), I = placar(v, ['0,4 A'], .3, CORRENTE, 5); v.ponto('a', () => A.em[0].clone().add(v3(0, .2, 0))); v.ponto('b', () => A.em[1].clone().add(v3(0, .2, 0))); v.ponto('p', () => v3(5.75, y + .3, .9)); return t => { po(t); A.fio.anda(t * .045); A.R[0].esquenta(.2); A.R[1].esquenta(.45); a(0, A.em[0].clone().add(v3(0, 0, .5))); b(1, A.em[1].clone().add(v3(0, 0, .5))); I(0, v3(7.95, y, .15)); };
};
/** Dois caminhos: as correntes somam e a resistência total cai. */
const paralelo: Lugar = v => {
  chao(v, Y - .06, '#2a4a5a', '#142430'); const po = poeira(v, 110, '#d8f0ff', .018), y = Y + .1, B = emParalelo(v, { x: [4.2, 7.2], z: [-1.15, 1.0], y, L: 1.05 }, [AZUL, AREIA], [17, 32]), a = placar(v, ['6 Ω: 2 A', '3 Ω: 4 A'], .26, '#ffffff', 7), b = placar(v, ['6 Ω: 2 A', '3 Ω: 4 A'], .26, '#ffffff', 7), I = placar(v, ['6 A'], .32, CORRENTE, 4); v.ponto('a', () => B.em[0].clone().add(v3(0, .2, 0))); v.ponto('b', () => B.em[1].clone().add(v3(.62, .06, 0))); v.ponto('t', () => v3(7.2, y + .05, .6)); return t => { po(t); B.fios.forEach(f => f.anda(t * .05)); B.R[0].esquenta(.25); B.R[1].esquenta(.5); a(0, B.em[0].clone().add(v3(0, 0, .46))); b(1, B.em[1].clone().add(v3(0, 0, .46))); I(0, v3(7.6, y, .62)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const resistores: Mergulho = {
  id: 'summary-fisica-resistores', materia: 'fisica', orgaos: ['eletronica', 'lampada', 'pilha'], nome: 'O caminho que esquenta',
  atos: [
    { trilho: 'O esbarrão', quando: 'Ao passar corrente', onde: 'Entre os átomos do metal', titulo: ['Bateu no átomo.', 'Virou calor.'], tom: 'aurora', lugar: atrito, dura: 11,
      texto: 'O campo empurra o elétron, ele ganha velocidade e esbarra num átomo. A energia que tinha ganhado vira vibração da rede: o metal esquenta. É o efeito Joule. Resistência mede quanto o caminho atrapalha: R = U/i, em ohms. Quanto mais quente o metal, mais os átomos vibram e mais difícil fica passar.',
      gancho: 'A resistência é sempre a mesma?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Átomo', em: 'a', d: 4, nota: 'Recebe energia no choque e passa a vibrar mais.' }, { t: 'Elétron', em: 'e', d: 4, nota: 'Avança aos trancos: acelera, esbarra, recomeça.' }] },
    { trilho: 'A lei de Ohm', quando: 'Ao subir a tensão', onde: 'Num resistor e numa lâmpada', titulo: ['Um dá reta.', 'O outro entorta.'], tom: 'noite', lugar: curva, dura: 10,
      texto: 'No resistor comum, dobrar a tensão dobra a corrente: o gráfico é uma reta que sai da origem, e a inclinação é R. Ele é ôhmico. No filamento da lâmpada, a temperatura vai a mais de 2000 °C, e a resistência cresce junto: a curva entorta. A conta R = U/i vale nos dois, mas ponto a ponto.',
      gancho: 'Do que depende esse R?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ôhmico', em: 'o', d: 4, nota: 'Reta pela origem: U/i dá o mesmo valor em todo ponto.' }, { t: 'Filamento', em: 'f', d: 4, nota: 'Quanto mais corrente, mais quente e maior a razão U/i.' }],
      previsao: { pergunta: 'Um fio com o dobro do diâmetro tem resistência…', opcoes: ['quatro vezes menor', 'duas vezes menor'], certa: 0, porque: 'A área cresce com o quadrado do diâmetro.' } },
    { trilho: 'O fio', quando: 'Ao trocar as medidas', onde: 'Em três fios de cobre', titulo: ['Comprido atrapalha.', 'Grosso ajuda.'], tom: 'bancada', lugar: medidas, dura: 9,
      texto: 'A resistência de um fio é R = ρ·L/A. Dobrar o comprimento dobra os esbarrões: 2R. Dobrar a área abre espaço para o dobro de elétrons por segundo: R/2. O ρ é a resistividade, própria do material: a do cobre é baixa; a da liga de níquel e cromo, usada em chuveiros, é umas sessenta vezes maior.',
      gancho: 'E com dois resistores?', planos: plano, retrato: .5,
      rotulos: [{ t: 'L e A', em: 'a', d: 4, nota: 'A referência: comprimento L, área A, resistência R.' }, { t: 'Dobro de L', em: 'b', d: 4, nota: 'É como dois fios iguais emendados em série.' }, { t: 'Dobro de A', em: 'c', d: 4, nota: 'É como dois fios iguais lado a lado, em paralelo.' }] },
    { trilho: 'Em série', quando: 'Num caminho só', onde: 'Com uma fonte de 12 V', titulo: ['Mesma corrente.', 'Tensão repartida.'], tom: 'tarde', lugar: serie, dura: 10,
      texto: 'Em série não há desvio: a carga que passa por um passa pelo outro. As resistências somam: 10 + 20 = 30 Ω. Com 12 V, i = 12/30 = 0,4 A. Cada um fica com a tensão proporcional ao seu valor: 4 V e 8 V, que somam 12 V. Se um queimar, o caminho se abre e tudo para.',
      gancho: 'E com dois caminhos?', planos: mesa(38, 9.4), retrato: .5,
      rotulos: [{ t: 'O menor', em: 'a', d: 4, nota: 'U = R·i = 10 × 0,4: fica com um terço da tensão.' }, { t: 'O maior', em: 'b', d: 4, nota: 'U = 20 × 0,4: fica com dois terços e esquenta mais.' }, { t: '12 V', em: 'p', d: 4, nota: 'A soma das tensões dos resistores dá a da fonte.' }],
      previsao: { pergunta: 'Pôr mais um resistor em paralelo faz a resistência total…', opcoes: ['cair', 'subir'], certa: 0, porque: 'É mais um caminho para a corrente passar.' } },
    { trilho: 'Em paralelo', quando: 'Com dois caminhos', onde: 'Com a mesma fonte de 12 V', titulo: ['Mesma tensão.', 'Corrente repartida.'], tom: 'ceu', lugar: paralelo, dura: 10,
      texto: 'Em paralelo, os dois recebem os 12 V inteiros. No de 6 Ω passam 2 A; no de 3 Ω, 4 A. A fonte entrega 6 A, como se houvesse um só resistor de 2 Ω, menor que qualquer um dos dois. Para dois, use produto sobre soma: 18/9. Se um queimar, o outro continua ligado, como em casa.',
      gancho: '', planos: mesa(38, 9.4), retrato: .5,
      rotulos: [{ t: '6 ohms', em: 'a', d: 4, nota: 'Mais resistência, menos corrente: 12/6 = 2 A.' }, { t: '3 ohms', em: 'b', d: 4, nota: 'Metade da resistência, o dobro da corrente: 4 A.' }, { t: 'Tronco', em: 't', d: 4, nota: 'Aqui as cargas dos dois ramos voltam a andar juntas.' }] },
  ],
  fecho: 'Resistência atrapalha e aquece. Em série, some os valores e reparta a tensão; em paralelo, reparta a corrente.',
};
