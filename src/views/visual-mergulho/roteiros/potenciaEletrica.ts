import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { lampada } from '../pecasEletro';
import { colunas } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { malhasDoOrgao } from '../orgaos';
import { apoiado, CORRENTE, emParalelo, emSerie, faisca, laco, mesa } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { sin, max } = Math, Y = -2.6, AZUL = '#58b4dc', AREIA = '#d8b07a';

/** Toda a água passa por um fio curto que arde: 5500 joules por segundo. */
const chuveiro: Lugar = v => {
  chao(v, Y - .1, '#3a5a66', '#223842'); const po = poeira(v, 110, '#e0f6ff', .018), G = v.grupoVazio({ em: [6.2, 0, -.9], gira: [0, -.3, 0] }), M = malhasDoOrgao('chuveiro', 3.7), cx = new THREE.Box3(), h = new THREE.Box3(); M.forEach(({ g, m }) => { g.computeBoundingBox(); cx.union(g.boundingBox!); if (m.name === 'ABS_OffWhite') h.union(g.boundingBox!); });
  M.forEach(({ g, m }) => v.malha(g.translate(0, .55 - cx.max.y, 0), { cor: m.map ? '#ffffff' : `#${m.color.getHexString()}`, mapa: m.map, contorno: .3, borda: '#ffffff', lustro: .9, relevo: .01, luz: .05 }, { pai: G })); const b = v3((h.min.x + h.max.x) / 2, h.min.y + .55 - cx.max.y, (h.min.z + h.max.z) / 2), n = 150, r = (h.max.x - h.min.x) * .3, A = v.muitas(new THREE.CapsuleGeometry(.012, .13, 4, 8), { cor: '#c8ecff', luz: .5, opaco: .75, contorno: .6, borda: '#ffffff', relevo: 0 }, n, () => {}, { pai: G, ordem: 7 }), o = new THREE.Object3D(), P = Array.from({ length: n }, () => { const a = v.entre(0, 6.283), q = r * Math.sqrt(v.sorte()); return [Math.cos(a) * q, sin(a) * q, v.sorte(), v.entre(.85, 1.15)]; }), q = b.y - Y;
  const W = placar(v, ['5500 W'], .34, '#ffffff', 5), I = placar(v, ['220 V × 25 A'], .27, CORRENTE, 8); v.ponto('r', () => G.localToWorld(b.clone().add(v3(0, .42, .1)))); v.ponto('a', () => G.localToWorld(b.clone().add(v3(.1, -.75, .1)))); return t => { po(t); P.forEach(([x, z, f, k], i) => { const u = ((f + t * .95 * k) % 1 + 1) % 1; o.position.set(b.x + x * (1 + .5 * u), b.y - q * (.25 * u + .75 * u * u), b.z + z * (1 + .5 * u)); o.updateMatrix(); A.setMatrixAt(i, o.matrix); }); A.instanceMatrix.needsUpdate = true; W(0, v3(4.35, -.7, .3)); I(0, v3(4.35, -1.12, .3)); };
};
/** A mesma lâmpada em duas tomadas: metade da tensão, um quarto do brilho. */
const tomadas: Lugar = v => {
  chao(v, Y, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = [4.55, 6.15], L = X.map(x => lampada(v, 1.75, { em: [x, Y, 0] })), C = colunas(v, ['#ffd98a', '#ffd98a'], [7.35, Y + .35, 0], 1.7, .6, .38, { nomes: ['100 W', '25 W'], letra: .2 }); v.ponto('a', () => v3(X[0], Y + 1.75, 0)); v.ponto('b', () => v3(X[1], Y + 1.75, 0)); v.ponto('c', () => v3(7.95, Y + .8, 0)); return t => { po(t); L[0].acende(1); L[1].acende(.25); [1, .25].forEach((k, i) => C.poe(i, k * .94)); };
};
/** Em série o maior esquenta mais; em paralelo, o menor. */
const formulas: Lugar = v => {
  chao(v, Y - .06, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), y = Y + .1, A = emSerie(v, { x: [3.75, 5.55], z: [-1, .85], y, L: .72 }, [AZUL, AREIA], 24), B = emParalelo(v, { x: [6.1, 7.6], z: [-1, .85], y, L: .72 }, [AZUL, AREIA], [27, 9]), O = [placar(v, ['10 Ω'], .22, '#ffffff', 5), placar(v, ['30 Ω'], .22, '#ffffff', 5), placar(v, ['10 Ω'], .22, '#ffffff', 5), placar(v, ['30 Ω'], .22, '#ffffff', 5)]; v.ponto('s', () => A.em[1].clone().add(v3(0, .16, 0))); v.ponto('p', () => B.em[0].clone().add(v3(0, .16, 0))); return t => { po(t); const f = .85 + .15 * sin(t * 3); A.R[0].esquenta(.12); A.R[1].esquenta(.75 * f); B.R[0].esquenta(f); B.R[1].esquenta(.25); A.fio.anda(t * .05); B.fios[0].anda(t * .05); B.fios[1].anda(t * .05); A.em.forEach((p, i) => O[i](0, p.clone().add(v3(0, 0, .42)))); B.em.forEach((p, i) => O[2 + i](0, p.clone().add(v3(0, 0, .4)))); };
};
/** Dois secadores no mesmo fio: a corrente soma, e o disjuntor corta. */
const quadro: Lugar = v => {
  chao(v, Y - .06, '#5a3a30', '#38221c'); const po = poeira(v, 110, '#ffe0d0', .018); apoiado(v, 'secador', 1.75, [4.5, Y - .05, -.75], .25); apoiado(v, 'secador', 1.75, [6.15, Y - .05, -.75], .25); apoiado(v, 'regua-tomadas', 2.0, [5.0, Y - .05, .7], 0, { cor: '#e8edf4' }); apoiado(v, 'disjuntor', 1.5, [7.55, Y - .05, .1], Math.PI / 2 - .3); const F = laco(v, [v3(7.3, Y + .04, .55), v3(6.7, Y + .04, .75), v3(5.8, Y + .06, .7)], { n: 14, fechado: false, r: .045 }), f = faisca(v, 26), I = placar(v, ['18 A', '36 A', '0 A'], .36, CORRENTE, 5); v.ponto('s', () => v3(4.55, Y + 1.0, -.75)); v.ponto('d', () => v3(7.55, Y + 1.15, .15)); v.ponto('r', () => v3(4.6, Y + .15, .8));
  return t => { po(t); const s = fase(t, 10, .55), i = s < .34 ? 0 : s < .72 ? 1 : 2; F.anda(i === 2 ? 0 : t * .12 * (i + 1), i === 2 ? .001 : i ? 1 : .5); f(t, v3(7.5, Y + .55, .55), (trecho(s, .66, .7) - trecho(s, .76, .84)), .35); I(i, v3(6.45, Y + .42, 1.0)); };
};
/** O medidor não cobra watts: cobra watts vezes horas. */
const conta: Lugar = v => {
  chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018); apoiado(v, 'medidor-luz', 2.5, [5.1, Y - .05, -.2], .18, { luz: .06 }, Math.PI / 2); const N = placar(v, ['dia 1: 1,4 kWh', 'dia 10: 14 kWh', 'dia 20: 28 kWh', 'dia 30: 41 kWh'], .27, '#eafff0', 11), C = colunas(v, ['#ff9a5a', '#8df0a0'], [6.95, Y + .35, 0], 1.75, .78, .42, { nomes: ['chuveiro', 'LED'], letra: .19 }); v.ponto('m', () => v3(5.1, Y + 1.6, .1)); v.ponto('c', () => v3(6.95, Y + 1.55, .1)); v.ponto('l', () => v3(7.73, Y + .42, .1)); return t => { po(t); const s = fase(t, 10, .82), k = trecho(s, .06, .74) * (1 - trecho(s, .95, 1)), i = s < .12 || s > .95 ? 0 : s < .34 ? 1 : s < .6 ? 2 : 3; [max(.02, 1.45 * k), max(.01, .053 * k)].forEach((h, j) => C.poe(j, h / 1.75)); N(i, v3(6.9, Y + 2.5, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), perto = mesa(22, 9.4);
export const potenciaEletrica: Mergulho = {
  id: 'summary-fisica-potencia-eletrica', materia: 'fisica', orgaos: ['chuveiro', 'lampada', 'pilha', 'eletronica', 'secador', 'regua-tomadas', 'disjuntor', 'medidor-luz'], nome: 'Energia por segundo',
  atos: [
    { trilho: 'O chuveiro', quando: 'A cada segundo', onde: 'Num banho quente', titulo: ['Cinco mil e quinhentos', 'joules por segundo.'], tom: 'ceu', lugar: chuveiro, dura: 10,
      texto: 'Potência é energia por segundo. Tensão diz quanta energia cada coulomb carrega; corrente diz quantos coulombs passam por segundo. Multiplicando, P = U·i. Num chuveiro de 5500 W em 220 V, passam 25 A pela resistência. Em 127 V, a mesma potência pediria uns 43 A e um fio bem mais grosso.',
      gancho: 'E se a tensão for a errada?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Resistência', em: 'r', d: 4, nota: 'Fio metálico que arde lá dentro e aquece a água.' }, { t: 'Água', em: 'a', d: 4, nota: 'Menos água por segundo sai mais quente, com a mesma potência.' }],
      previsao: { pergunta: 'Lâmpada de 100 W e 220 V, ligada em 110 V, dissipa…', opcoes: ['25 W', '50 W'], certa: 0, porque: 'P = U²/R: metade da tensão, um quarto da potência.' } },
    { trilho: 'A etiqueta', quando: 'Na tomada errada', onde: 'Com duas lâmpadas iguais', titulo: ['Metade da tensão.', 'Um quarto da luz.'], tom: 'tarde', lugar: tomadas, dura: 8,
      texto: 'Os 100 W da etiqueta só valem na tensão indicada. O que a lâmpada leva consigo é a resistência: R = U²/P, aqui 484 Ω. Ligada em 110 V, a corrente cai pela metade, e a tensão também. A potência vira 25 W. Invertendo o engano, o aparelho de 110 V ligado em 220 V tenta dissipar o quádruplo, e queima.',
      gancho: 'Qual das fórmulas usar?', planos: plano, retrato: .5,
      rotulos: [{ t: '220 V', em: 'a', d: 4, nota: 'Tensão nominal: a lâmpada entrega os 100 W prometidos.' }, { t: '110 V', em: 'b', d: 4, nota: 'Mesma resistência, metade da corrente, luz fraca.' }] },
    { trilho: 'Três fórmulas', quando: 'Antes de substituir', onde: 'Em série e em paralelo', titulo: ['O que é igual', 'escolhe a conta.'], tom: 'noite', lugar: formulas, dura: 9,
      texto: 'Com P = U·i e a lei de Ohm nascem mais duas: P = R·i² e P = U²/R. Em série, a corrente é a mesma: use R·i², e o maior resistor esquenta mais. Em paralelo, a tensão é a mesma: use U²/R, e quem esquenta mais é o menor. As duas estão certas; muda o que ficou constante.',
      gancho: 'E quando se liga coisa demais?', planos: mesa(40, 9.4), retrato: .5,
      rotulos: [{ t: 'Em série', em: 's', d: 4, nota: 'Mesma corrente nos dois: o de 30 Ω dissipa o triplo.' }, { t: 'Em paralelo', em: 'p', d: 4, nota: 'Mesma tensão nos dois: o de 10 Ω dissipa o triplo.' }],
      previsao: { pergunta: 'Dois secadores de 18 A na mesma régua, disjuntor de 25 A:', opcoes: ['ele desarma', 'cada um usa metade'], certa: 0, porque: 'Em paralelo as correntes somam: 36 A.' } },
    { trilho: 'O limite', quando: 'Ao ligar o segundo', onde: 'Na mesma régua', titulo: ['Somou demais.', 'O disjuntor cortou.'], tom: 'aurora', lugar: quadro, dura: 10,
      texto: 'Aparelhos da casa ficam em paralelo, e o fio que alimenta a régua leva a soma das correntes. Um secador de 2000 W em 110 V pede 18 A; dois pedem 36 A. O fio esquenta com i²: o dobro de corrente é quatro vezes mais calor. O disjuntor de 25 A abre antes que a capa do fio derreta.',
      gancho: 'E quanto isso custa?', planos: perto, retrato: .5,
      rotulos: [{ t: 'Secador', em: 's', d: 4, nota: 'i = P/U: 2000 dividido por 110, cerca de 18 A.' }, { t: 'Disjuntor', em: 'd', d: 4, nota: 'Protege o fio, não o aparelho. Trocar por um maior é risco.' }, { t: 'Régua', em: 'r', d: 4, nota: 'Mais tomadas não aumentam o que o fio aguenta.' }] },
    { trilho: 'A conta de luz', quando: 'Ao fim de um mês', onde: 'No medidor da casa', titulo: ['Quinze minutos pesam', 'mais que cinco horas.'], tom: 'campo', lugar: conta, dura: 10,
      texto: 'A conta cobra energia: E = P·t, em quilowatt-hora. Um banho de 15 minutos por dia a 5,5 kW gasta 41 kWh no mês. Uma lâmpada de 10 W acesa 5 horas por dia gasta 1,5 kWh. Potência em kW, tempo em horas; 1 kWh são 3,6 milhões de joules.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Medidor', em: 'm', d: 4, nota: 'Registra energia acumulada, nunca a potência do instante.' }, { t: '41 kWh', em: 'c', d: 4, nota: '5,5 kW × 0,25 h × 30 dias. Quase tudo no banho.' }, { t: '1,5 kWh', em: 'l', d: 4, nota: '0,01 kW × 5 h × 30 dias. Quase não aparece.' }] },
  ],
  fecho: 'Potência é tensão vezes corrente. Escolha a fórmula pelo que é igual, e multiplique pelo tempo para ter a energia.',
};
