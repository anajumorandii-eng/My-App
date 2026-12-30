import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { formaDeCromossomo, glsl, PELE_CROMO } from '../pecasCromossomo';
import { comGenes, DELA, DELE, mosca, poeira, vista } from '../pecasGenetica';

const { sin, exp, PI } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;
/** Corpo cinza ou preto em amarelo e roxo; asa longa ou curta em branco e rosa. Igual em todos os atos. */
const CINZA = '#ffe04a', PRETO = '#7a3ae0', LONGA = '#ffffff', CURTA = '#ff4f9a';

/** A mosca comum e a mutante, no vidro do laboratório. */
const vidro: Lugar = v => {
  const A = mosca(v, 5.6, {}, { em: [3.4, .1, 0], gira: [.35, -.75, 0] }), B = mosca(v, 4.6, { preta: true, semAsa: true }, { em: [6.9, -1.2, .6], gira: [.35, .8, 0] }), po = poeira(v, 70, '#ffe8b0', .035); v.ponto('cinza', () => A.localToWorld(v3(0, 1.2, .3))); v.ponto('preta', () => B.localToWorld(v3(0, .9, .2))); v.ponto('olho', () => A.localToWorld(v3(-.42, .6, 1.35)));
  return t => { po(t); A.rotation.y = -.75 + sin(t * .3) * .12; B.rotation.y = .8 + sin(t * .27 + 1) * .12; A.position.y = .1 + sin(t * .6) * .05; B.position.y = -1.2 + sin(t * .55 + 1) * .05; };
};

/** Um cromossomo inteiro passa junto: os dois genes vão de carona. */
const juntos: Lugar = v => {
  const g = v.grupoVazio({ em: [4.6, -.2, 0] }); v.casca(bola(2.95, 40), { cor: '#8a6fd8', opaco: .12, relevo: .12, contorno: 1.2, borda: '#e8dcff', lustro: .7, mole: .1, onda: .35 }, { pai: g, ordem: 6 }); const genes = (a: string, b: string) => [[.8, a], [.66, b]] as [number, string][];
  const P = [comGenes(v, 1.05, 1.35, 1, DELE, genes(CINZA, LONGA), { pai: g, em: [-.55, .1, .6] }, .2, .035), comGenes(v, 1.05, 1.35, 1, DELA, genes(PRETO, CURTA), { pai: g, em: [.35, .1, .6] }, .2, .035)];
  const resto = [[-1.75, .9, .5, .7], [-1.35, -1.2, .35, .5], [1.7, .8, .45, .6], [1.55, -1.1, .12, .16]].map(([x, y, a, b], i) => [0, 1].map(k => comGenes(v, a, b, 1, k ? '#6d86b8' : '#b89a78', [], { pai: g, em: [x + (k - .5) * .42, y, -.5], gira: [0, 0, (i - 1.5) * .2] }, .13))); v.multidao(['#8d6fc8', '#c88fd8'], 40, 11, 24, .26); const po = poeira(v, 40, '#e8dcff', .03);
  v.ponto('corpo', () => P[0].localToWorld(v3(0, .62, .2))); v.ponto('asa', () => P[1].localToWorld(v3(0, .28, .2))); v.ponto('outro', () => resto[1][0].localToWorld(v3(0, -.1, .1)));
  return t => { po(t); g.rotation.set(sin(t * .2) * .06, sin(t * .23) * .2, 0); P.forEach((m, i) => { m.rotation.y = t * .25 + i; }); resto.flat().forEach((m, i) => { m.rotation.y = t * .2 + i; }); };
};

/** Quatro cromátides. As duas do meio encostam, quebram no mesmo ponto e trocam a ponta. */
const troca: Lugar = v => {
  const QX = -.25, passo = { value: 0 }, corte = .5, X = [-1.75, -.62, .62, 1.75], g = v.grupoVazio({ em: [4.7, -.45, 0] }), faixa = (u: number, c: string) => `{ float b = smoothstep(.04, .032, abs(vUv.x - ${u})); cor = mix(cor, ${glsl(c)}, b); aceso += b * .5; }`;
  const C = X.map((x, i) => { const meu = i < 2, dentro = i === 1 || i === 2, lado = i === 1 ? 1 : -1, [ca, cb] = [meu ? DELE : DELA, meu ? DELA : DELE], [ga, gb] = [meu ? LONGA : CURTA, meu ? CURTA : LONGA];
    return v.malha(formaDeCromossomo(1.8, 1.9, 1, .24), { ...PELE_CROMO, cor: ca, mancha: '#301a4a', manchas: .22, uniforms: { passo }, cabeca: 'uniform float passo;', forma: dentro ? `vec3 forma(vec3 p) { float perto = exp(-pow((p.y - ${QX.toFixed(2)}) / .75, 2.)), c = sin(min(passo * 2., 1.) * 1.5708) * (1. - smoothstep(.62, 1., passo) * .85); return p + vec3(${(lado * .5).toFixed(2)} * perto * c, 0., 0.); }` : undefined,
      pinta: `${dentro ? `float tr = step(.5, passo) * smoothstep(${corte - .01}, ${corte + .01}, 1. - vUv.x); cor = mix(cor, ${glsl(cb)} * (.55 + .6 * g.g), tr);` : ''} ${faixa(.86, meu ? CINZA : PRETO)} ${dentro ? `{ float b = smoothstep(.04, .032, abs(vUv.x - .2)); vec3 q = passo > .5 ? ${glsl(gb)} : ${glsl(ga)}; cor = mix(cor, q, b); aceso += b * .5; }` : faixa(.2, ga)}` }, { pai: g, em: [x, 0, 0] }); }), po = poeira(v, 60, '#e8dcff', .035); v.multidao(['#8d6fc8', '#c88fd8'], 40, 11, 24, .26);
  const faisca = v.malha(bola(.16, 14), { cor: '#fff4d0', luz: 1.4, relevo: 0, contorno: .3, opaco: .8 }, { pai: g, em: [0, QX, .2] }); v.ponto('quiasma', () => g.localToWorld(v3(0, QX, .4))); v.ponto('igual', () => C[0].localToWorld(v3(0, 1.3, .2))); v.ponto('mista', () => C[2].localToWorld(v3(0, -1.15, .2)));
  return t => { po(t); const c = ciclo(t, .06, .72); passo.value = trecho(c, .12, .7) * (1 - trecho(c, .96, 1)); faisca.scale.setScalar(.001 + 1.3 * exp(-(((passo.value - .5) / .09) ** 2))); g.rotation.y = sin(t * .3) * .16; };
};

/** O cruzamento-teste contado mosca a mosca. */
const contagem: Lugar = v => {
  const T = Array.from({ length: 20 }, (_, i) => i < 9 ? { preta: false, semAsa: false } : i < 18 ? { preta: true, semAsa: true } : i < 19 ? { preta: false, semAsa: true } : { preta: true, semAsa: false });
  const M = T.map((q, i) => { const bloco = i < 9 ? 0 : i < 18 ? 1 : 2, k = bloco === 2 ? i - 18 : i % 9, x = bloco === 2 ? 8.05 : 1.75 + bloco * 3.05 + (k % 3) * .98, y = bloco === 2 ? .3 - k * 2 : 1 - Math.floor(k / 3) * 1.4; return { x, y, m: mosca(v, bloco === 2 ? 1.75 : 1.42, { ...q, leve: true }, { em: [x, y, 0], gira: [.7, -.6, 0] }) }; }), po = poeira(v, 50, '#ffe8b0', .03);
  v.ponto('pc', M[1].m); v.ponto('pp', M[10].m); v.ponto('r1', M[18].m); v.ponto('r2', M[19].m);
  return t => { po(t); M.forEach(({ m, x, y }, i) => { m.rotation.y = -.6 + sin(t * .5 + i * 1.3) * .3; m.position.set(x, y + sin(t * .8 + i) * .04, 0); if (i > 17) m.scale.setScalar(1.05 + .06 * sin(t * 1.6)); }); };
};

/** O mapa: a régua é a própria taxa de troca. */
const mapa: Lugar = v => {
  const L = 3.5, em = (cM: number) => -L * .8 + cM / 20 * L * 1.6, u = (cM: number) => (em(cM) + L) / (2 * L), g = v.grupoVazio({ em: [4.75, 0, 0] }), cr = comGenes(v, L, L, 1, DELE, [[u(0), CINZA], [u(8), '#5cf0c0'], [u(20), CURTA]], { pai: g, gira: [0, 0, -PI / 2] }, .42, .018);
  v.muitas(bola(.05, 8), { cor: '#fff4d8', luz: .6, relevo: 0, contorno: .4 }, 21, (i, o) => { o.position.set(em(i), -1.05, .2); o.scale.setScalar(i === 0 || i === 8 || i === 20 ? 2.3 : 1); }, { pai: g }); const via = v.fibras(5, { cor: '#fff0c8', luz: .5, opaco: .6, relevo: 0, contorno: .4 }, .022); g.add(via.malha); via.por(0, v3(em(0), -1.05, .2), v3(em(20), -1.05, .2), 0, 1); [0, 8, 20].forEach((c, i) => via.por(i + 1, v3(em(c), -.5, .2), v3(em(c), -1, .2), 0, 1)); via.por(4, v3(), v3(), 0, 0); via.pronto();
  const viaja = v.malha(bola(.1, 12), { cor: '#ffffff', luz: 1.2, relevo: 0, contorno: .3 }, { pai: g }), po = poeira(v, 60, '#ffe8c0', .035); v.multidao(['#c98a5a', '#8d6fc8'], 40, 11, 24, .26);
  v.ponto('a', () => g.localToWorld(v3(em(0), .4, .3))); v.ponto('b', () => g.localToWorld(v3(em(8), .4, .3))); v.ponto('c', () => g.localToWorld(v3(em(20), .4, .3))); v.ponto('ab', () => g.localToWorld(v3(em(4), -1.25, .3)));
  return t => { po(t); cr.rotation.x = t * .25; const c = ciclo(t, .07, .4); viaja.position.set(mistura(em(0), em(20), suave(c)), -1.05, .25); g.rotation.y = sin(t * .25) * .1; };
};

export const ligacaoGenica: Mergulho = {
  id: 'summary-biologia-ligacao-genica', materia: 'biologia', nome: 'A mosca de Morgan', orgaos: ['drosofila', 'drosofila-leve'],
  atos: [
    { trilho: 'A mosca', quando: 'Início do século XX', onde: 'Num vidro do laboratório de Morgan', titulo: ['Duas marcas', 'que andam juntas.'], tom: 'bancada', lugar: vidro, dura: 13,
      texto: 'A da esquerda é a drosófila comum: corpo claro e asas longas. A outra é mutante: corpo preto e asas tão curtas que quase somem. Thomas Morgan cruzou as duas linhagens e esperava ver as características se misturando. Quase sempre elas voltavam juntas.',
      gancho: 'Por que não se separam?',
      planos: vista(18, 13.5, 11, [4.8, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Corpo cinza, asa longa', em: 'cinza', d: 4.4, nota: 'É o tipo selvagem, com os dois alelos dominantes: P e V.' }, { t: 'Corpo preto, asa curta', em: 'preta', d: 4.4, nota: 'Dupla recessiva, ppvv. A asa vestigial não serve para voar.' }, { t: 'Olho vermelho', em: 'olho', d: 3, nota: 'Outra marca estudada por Morgan. O gene do olho branco fica no cromossomo X.' }] },
    { trilho: 'Ligados', quando: 'Antes da meiose', onde: 'No núcleo de uma célula da mosca', titulo: ['Dois genes,', 'uma só carona.'], tom: 'nucleo', lugar: juntos, dura: 13,
      texto: 'A segunda lei de Mendel vale para genes em cromossomos diferentes. Estes dois estão no mesmo. Quando o cromossomo laranja vai para um gameta, leva a faixa amarela e a branca de uma vez. São genes ligados. Sem nenhuma troca, só sairiam dois tipos de gametas.',
      gancho: 'Então nunca se separam?',
      planos: vista(19, 15, 12.5, [4.4, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'P e V juntos', em: 'corpo', d: 3.8, nota: 'Os dois dominantes no mesmo cromossomo: posição cis. Um dominante em cada homólogo é a posição trans.' }, { t: 'p e v juntos', em: 'asa', d: 3.8, nota: 'O homólogo leva os dois recessivos. Escreve-se PV/pv.' }, { t: 'Outro par', em: 'outro', d: 4.4, nota: 'A drosófila tem 4 pares, logo 4 grupos de ligação. Nós temos 23 pares.' }] },
    { trilho: 'Crossing-over', quando: 'Prófase I', onde: 'Entre dois cromossomos emparelhados', titulo: ['Quebram no mesmo ponto', 'e trocam a ponta.'], tom: 'nucleo', lugar: troca, dura: 13,
      texto: 'Cada cromossomo já se copiou, e são quatro fitas lado a lado. As duas do meio se encostam, quebram na mesma altura e se soldam trocadas. Surgem combinações que não existiam: faixa amarela com rosa, roxa com branca. As fitas de fora continuam iguais às dos pais.',
      gancho: 'Quantos filhos mostram essa troca?',
      planos: vista(19, 15, 12.6, [4.5, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Ponto de troca', em: 'quiasma', d: 3.8, nota: 'Visto ao microscópio, o cruzamento das fitas se chama quiasma.' }, { t: 'Fita parental', em: 'igual', d: 4, nota: 'Não participou da troca. Vai formar um gameta igual ao do genitor.' }, { t: 'Fita recombinante', em: 'mista', d: 4, nota: 'Só metade das fitas troca em cada evento. Por isso a recombinação nunca passa de 50%.' }],
      previsao: { pergunta: 'Se os genes estivessem em cromossomos diferentes, quantos recombinantes haveria?', opcoes: ['Metade', 'Nenhum'], certa: 0, porque: 'Na segregação independente saem quatro gametas iguais em número: 50% parentais, 50% recombinantes.' } },
    { trilho: 'Contar os filhos', quando: 'Duas semanas depois', onde: 'No cruzamento-teste', titulo: ['Dezoito iguais,', 'duas trocadas.'], tom: 'bancada', lugar: contagem, dura: 13,
      texto: 'Morgan cruzou a fêmea PV/pv com um macho ppvv, que só entrega recessivos: assim o filho revela o gameta da mãe. Nesta contagem são 9 cinzas de asa longa, 9 pretas de asa curta e só 2 misturas. São 2 em 20, ou 10% de recombinantes.',
      gancho: 'O que esses 10% medem?',
      planos: vista(19, 15.5, 13.4, [4.7, -.8, 0]), retrato: .8,
      rotulos: [{ t: 'Parental: 9', em: 'pc', d: 4, nota: 'Cinza de asa longa: recebeu o cromossomo PV inteiro.' }, { t: 'Parental: 9', em: 'pp', d: 4, nota: 'Preta de asa curta: recebeu o cromossomo pv inteiro. Os parentais são sempre os mais numerosos.' }, { t: 'Recombinante: 1', em: 'r1', d: 3.4, nota: 'Cinza de asa curta. Só existe porque houve crossing-over entre os dois genes.' }, { t: 'Recombinante: 1', em: 'r2', d: 3.4, nota: 'Preta de asa longa, a troca oposta. As duas classes raras saem em número parecido.' }] },
    { trilho: 'O mapa', quando: 'Uma ideia de 1913', onde: 'Ao longo de um cromossomo', titulo: ['A troca', 'virou régua.'], tom: 'torax', lugar: mapa, dura: 12,
      texto: 'Quanto mais longe dois genes, mais lugares para quebrar entre eles, e mais recombinantes. Cada 1% vale um centimorgan, cM. Aqui A e B trocam em 8%, B e C em 12%. Então B está no meio, e A dista 20 cM de C.',
      gancho: '',
      planos: vista(19, 15.5, 13.4, [4.6, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Gene A', em: 'a', d: 4, nota: 'Para montar o mapa, ache a maior distância: ela põe os dois genes nas pontas.' }, { t: 'Gene B', em: 'b', d: 4, nota: 'Medindo direto A com C, costuma dar pouco menos de 20%: duas trocas no caminho se anulam.' }, { t: '8 cM', em: 'ab', d: 4, nota: 'De cada 100 gametas, 8 trazem troca entre A e B.' }, { t: 'Gene C', em: 'c', d: 4, nota: 'A 12 cM de B. Genes muito distantes chegam a 50% e parecem independentes, mesmo no mesmo cromossomo.' }] },
  ],
  fecho: '10% de recombinantes: os genes estão a 10 cM. A taxa mede a distância entre eles, e 50% equivale à segregação independente.',
};
