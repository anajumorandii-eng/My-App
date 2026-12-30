import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { bola, corpoCelular, vesiculas } from '../pecasCelula';
import { chao, comGenes, criatura, DELA, DELE, ervilha, FORTE, FRACO, mao, poeira, SEMENTES, vagem, vista } from '../pecasGenetica';

const { sin, cos } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

/** Uma vagem é uma família: cada semente veio de um grão de pólen e de um óvulo próprios. */
const familia: Lugar = v => {
  const D = 8.4, g = vagem(v, D, [0, 1, 3, 4, 6], { em: [4.5, -.2, 0], gira: [0, -.1, -.42] }); vagem(v, D, [1, 2, 4], { em: [10, 2.2, -7], gira: [.2, .7, .6] }); vagem(v, D, [0, 2, 5, 6], { em: [-1.5, 3.4, -9], gira: [0, -.5, 1.1] }); const po = poeira(v, 70, '#f4e08a');
  const em = (i: number) => () => g.localToWorld(v3(SEMENTES[i][0] * D, SEMENTES[i][1] * D, SEMENTES[i][2] * D + .3)); v.ponto('amarela', em(3)); v.ponto('verde', em(2)); v.ponto('cordao', () => g.localToWorld(v3(.022 * D, -.19 * D, .2))); v.ponto('calice', () => g.localToWorld(v3(0, .4 * D, .2)));
  return t => { po(t); g.rotation.set(sin(t * .3) * .04, -.1 + sin(t * .22) * .16, -.42 + sin(t * .18) * .02); };
};

/** Três combinações possíveis de um par de alelos, com a semente que cada uma dá. */
const pares: Lugar = v => {
  const L = [[FORTE, FORTE], [FORTE, FRACO], [FRACO, FRACO]].map((g, i) => { const c = v.grupoVazio({ em: [1.85 + i * 2.65, .1, 0] }), a = comGenes(v, 1, 1.35, 1, DELE, [[.72, g[0]]], { pai: c, em: [-.42, .75, 0] }, .2, .045), b = comGenes(v, 1, 1.35, 1, DELA, [[.72, g[1]]], { pai: c, em: [.42, .75, 0] }, .2, .045), s = ervilha(v, .62, i < 2 ? 'amarela' : 'verde', false, { pai: c, em: [0, -2.15, .1] }); return { c, a, b, s }; });
  v.multidao(['#8d6fc8', '#c98a5a'], 44, 11, 24, .26); v.ponto('locus', () => L[1].a.localToWorld(v3(-.1, .35, .3))); v.ponto('hetero', L[1].s); v.ponto('recessivo', L[2].s); v.ponto('homo', () => L[0].b.localToWorld(v3(0, -.9, .3)));
  return t => L.forEach(({ c, a, b, s }, i) => { c.position.y = .1 + sin(t * .5 + i) * .07; a.rotation.y = t * .25 + i; b.rotation.y = -t * .22 + i; s.rotation.set(.5, t * .2 + i, .3); });
};

/** Os homólogos se separam, e cada gameta fica com um alelo só. */
const separa: Lugar = v => {
  const g = v.grupoVazio({ em: [4.5, -.1, 0], gira: [.05, -.08, 0], escala: .95 }), corpo = corpoCelular(v, 3.2, { cor: '#8a9a5a', borda: '#f0f0b8' }); g.add(corpo); g.add(vesiculas(v, 56, () => { const d = v.naEsfera(v.entre(1.8, 2.7)); return v3(d.x * 1.3, d.y, -Math.abs(d.z)); }, ['#b8c97f', '#d9b070', '#f0dc9a'], .1));
  const cr = [0, 1].map(k => comGenes(v, .95, 1.25, 2, k ? DELA : DELE, [[.72, k ? FRACO : FORTE]], { pai: g }, .15, .045)), polos = [-1, 1].map(s => v.malha(bola(.15, 8), { cor: '#ffe08a', luz: .8, relevo: 0 }, { pai: g, em: [s * 3.2, 0, 0] })), fuso = v.fibras(36, { cor: '#ffd890', luz: .2, relevo: .1, contorno: .8, borda: '#fff4d0' }, .02), a = v3(), b = v3(); g.add(fuso.malha); v.multidao(['#9aa85a', '#c98a5a'], 40, 11, 24, .28);
  v.ponto('um', () => cr[0].localToWorld(v3(-.1, .65, .3))); v.ponto('outro', () => cr[1].localToWorld(v3(.1, .65, .3))); v.ponto('fuso', () => g.localToWorld(v3(0, -1.6, .8)));
  return t => {
    const c = ciclo(t, .055, .6), puxa = trecho(c, .15, .62) * (1 - trecho(c, .95, 1)); corpo.estica.value = puxa; corpo.corte.value = trecho(c, .45, .85) * .88 * (1 - trecho(c, .95, 1));
    cr.forEach((m, k) => { const s = k ? 1 : -1; m.position.set(mistura(s * .5, s * 2.55, puxa), sin(t * .7 + k) * .04, .35); m.rotation.set(0, sin(t * .5 + k) * .25, s * puxa * .16); }); polos.forEach((p, i) => { p.position.x = (i ? 1 : -1) * mistura(2.9, 3.8, puxa); });
    for (let n = 0; n < 36; n++) { const q = n % 2, w = n * 2.4; a.copy(polos[q].position); if (n < 12) { b.copy(cr[q].position); b.y += (n - 6) * .02; fuso.por(n, a, b, (n - 6) * .05, 1); } else { b.copy(a).add(v3((q ? -1 : 1) * (1 + (n % 5) * .4), cos(w) * 1.4, sin(w) * 1.1)); fuso.por(n, a, b, .2, .8); } } fuso.pronto();
  };
};

/** O quadro de cruzamento com as próprias sementes: em cima o pólen, à esquerda os óvulos. */
const quadro: Lugar = v => {
  const X = [4.4, 6.6], Y = [.3, -1.8], cor = [FORTE, FRACO], dono = [DELE, DELA], par = (p: THREE.Object3D, a: number, b: number, k: number) => [0, 1].map(q => comGenes(v, .42, .55, 1, dono[q], [[.7, cor[q ? b : a]]], { pai: p, em: [(q - .5) * .56, .04, 0], escala: k }, .12, .07));
  const polen = X.map((x, i) => { const g = v.grupoVazio({ em: [x, 2.08, 0] }); v.casca(bola(.52, 22), { cor: '#e8c860', opaco: .16, relevo: .5, grao: 3, contorno: 1.2, borda: '#fff0b0' }, { pai: g }); return { g, m: comGenes(v, .42, .55, 1, DELE, [[.7, cor[i]]], { pai: g, em: [0, .04, 0], escala: .7 }, .12, .07) }; });
  const ovulo = Y.map((y, i) => { const g = v.grupoVazio({ em: [2.35, y, 0] }); v.casca(bola(.6, 22), { cor: '#a8c8e8', opaco: .16, relevo: .1, contorno: 1.2, borda: '#e8f4ff' }, { pai: g }); return { g, m: comGenes(v, .42, .55, 1, DELA, [[.7, cor[i]]], { pai: g, em: [0, .04, 0], escala: .75 }, .12, .07) }; });
  const filhos = Y.flatMap((y, j) => X.map((x, i) => { const g = v.grupoVazio({ em: [x, y, 0] }), verde = i === 1 && j === 1; ervilha(v, .88, verde ? 'verde' : 'amarela', false, { pai: g }, .2); return { g, c: par(g, i, j, .9) }; })), po = poeira(v, 50, '#f4e08a', .04);
  const trilhos = v.fibras(8, { cor: '#fff0c0', luz: .5, opaco: .4, relevo: 0, contorno: .5 }, .018); let n = 0; X.forEach(x => { trilhos.por(n++, v3(x, 1.52, -.3), v3(x, 1.22, -.3), 0, 1); trilhos.por(n++, v3(x, -.6, -.3), v3(x, -.9, -.3), 0, 1); }); Y.forEach(y => { trilhos.por(n++, v3(3, y, -.3), v3(3.48, y, -.3), 0, 1); trilhos.por(n++, v3(5.32, y, -.3), v3(5.68, y, -.3), 0, 1); }); trilhos.pronto();
  v.ponto('polen', polen[1].g); v.ponto('ovulo', ovulo[0].g); v.ponto('aa', filhos[3].g); v.ponto('Aa', filhos[1].g);
  return t => { po(t); filhos.forEach(({ g, c }, i) => { g.scale.setScalar(1 + .05 * Math.max(0, sin(t * .8 - i * 1.57)) ** 4); g.rotation.y = sin(t * .3 + i) * .2; c.forEach((m, q) => { m.rotation.y = t * .3 + q; }); }); [...polen, ...ovulo].forEach(({ g, m }, i) => { g.rotation.z = sin(t * .4 + i) * .1; m.rotation.y = t * .3 + i; }); };
};

/** Galinha andaluza: preta com branca dá azulada, e as azuladas entre si devolvem as três cores. */
const andaluza: Lugar = v => {
  const y = -2.55; chao(v, y, '#8a6a42', '#4a3a24'); const tinta = ['', 'vec3(.05, .075, .12) + vec3(.5, .62, .8) * k', 'vec3(.62, .6, .55) + vec3(.7) * k'], A = [[2.7, .3, 0, .9], [4.5, -1.6, 1, .5], [6.1, .2, 1, -.35], [8.1, -1.4, 2, -.7]].map(([x, z, tipo, giro]) => criatura(v, 'galinha', 4, { em: [x, y + 4 * .351, z], gira: [0, giro, 0] }, { contorno: .3, luz: .06, ...(tipo ? { pinta: `float k = dot(cor, vec3(.4)), crista = smoothstep(1.5, 2.1, cor.r / max(cor.g, .02)); cor = mix(${tinta[tipo]}, cor, crista);` } : {}) }));
  const po = poeira(v, 60, '#ffe8b0', .035); A.forEach((a, i) => v.ponto(['preta', 'azul', 'azul2', 'branca'][i], () => a.localToWorld(v3(0, .5, .6)))); return t => { po(t); A.forEach((a, i) => { a.rotation.y = [.9, .5, -.35, -.7][i] + sin(t * .3 + i * 2) * .08; a.rotation.z = sin(t * .5 + i) * .012; }); };
};

/** Pais com pigmento, filho sem: cada um guardava um alelo recessivo. */
const familiaHumana: Lugar = v => {
  const M = [[2.5, .85, -.6, .42, 4.6], [6.9, .85, -.6, .56, 4.6], [4.7, -1.75, .8, 0, 3.4]].map(([x, y, z, tom, D], i) => mao(v, D, tom, { em: [x, y, z], gira: [0, i === 1 ? Math.PI : 0, i === 2 ? Math.PI : 0] })), par = (x: number, y: number, g: [string, string]) => { const c = v.grupoVazio({ em: [x, y, 1.6] }); comGenes(v, .42, .55, 1, DELE, [[.7, g[0]]], { pai: c, em: [-.24, 0, 0] }, .12, .08); comGenes(v, .42, .55, 1, DELA, [[.7, g[1]]], { pai: c, em: [.24, 0, 0] }, .12, .08); return c; };
  const P = [par(2.75, -1.75, [FORTE, FRACO]), par(6.6, -1.75, [FORTE, FRACO]), par(4.65, .75, [FRACO, FRACO])], po = poeira(v, 60, '#ffd8c0', .04); v.ponto('mae', P[0]); v.ponto('pai', P[1]); v.ponto('filho', () => M[2].localToWorld(v3(0, .6, .4))); v.ponto('aa', P[2]);
  return t => { po(t); M.forEach((m, i) => { m.rotation.z = (i === 2 ? Math.PI : 0) + sin(t * .4 + i) * .04; }); P.forEach((c, i) => { c.children.forEach((m, q) => { m.rotation.y = t * .3 + q + i; }); }); };
};

export const introducaoAGenetica: Mergulho = {
  id: 'summary-biologia-introducao-a-genetica', materia: 'biologia', nome: 'O que a ervilha escondia', orgaos: ['vagem', 'galinha', 'mao'],
  atos: [
    { trilho: 'Uma família', quando: 'Mosteiro de Brno, 1856', onde: 'Dentro de uma vagem de ervilha', titulo: ['Sete irmãs', 'na mesma vagem.'], tom: 'seiva', lugar: familia, dura: 13,
      texto: 'Cada ervilha aqui é uma filha: nasceu do próprio grão de pólen e do próprio óvulo. Por isso podem ser irmãs e ter cores diferentes. Mendel escolheu esta planta porque ela cresce rápido, dá muitas sementes e se fecunda sozinha, o que permite controlar quem cruza com quem.',
      gancho: 'O que decide a cor?',
      planos: vista(18, 13, 10.5, [4.4, -.4, 0]), retrato: .8,
      rotulos: [{ t: 'Semente amarela', em: 'amarela', d: 4, nota: 'A característica que se vê é o fenótipo. Ele depende dos genes e também do ambiente.' }, { t: 'Semente verde', em: 'verde', d: 4, nota: 'Irmã das outras, com a mesma mãe e o mesmo pai. A cor já estava nos pais, escondida.' }, { t: 'Funículo', em: 'cordao', d: 3.6, nota: 'O cordão que prendia a semente à vagem e levava alimento até ela.' }] },
    { trilho: 'Um par de alelos', quando: 'Em cada célula da planta', onde: 'Num par de cromossomos homólogos', titulo: ['Duas versões', 'no mesmo lugar.'], tom: 'nucleo', lugar: pares, dura: 13,
      texto: 'O gene da cor fica sempre na mesma altura do cromossomo. Como há dois cromossomos, um do pai e um da mãe, há duas versões: os alelos. Com dois amarelos, AA, a semente é amarela. Com um de cada, Aa, também. Só fica verde quem tem dois verdes, aa.',
      gancho: 'Como o verde se esconde?',
      planos: vista(19, 15.5, 13.5), retrato: .8,
      rotulos: [{ t: 'Mesmo lócus', em: 'locus', d: 4, nota: 'A faixa acesa marca o lugar do gene. Alelos são versões do mesmo gene, no mesmo lugar.' }, { t: 'Heterozigoto, Aa', em: 'hetero', d: 4, nota: 'O alelo verde está aqui, mas não aparece. Quem se manifesta em dose única é o dominante.' }, { t: 'Recessivo, aa', em: 'recessivo', d: 4, nota: 'É o único fenótipo que entrega o genótipo com certeza: verde só pode ser aa.' }] },
    { trilho: 'Primeira lei', quando: 'Anáfase I', onde: 'Numa célula que vai formar gametas', titulo: ['O par', 'sempre se separa.'], tom: 'linfa', lugar: separa, dura: 13,
      texto: 'Esta célula é Aa. Na meiose, os dois cromossomos do par vão para lados opostos, e cada gameta leva um alelo só. Metade recebe o amarelo, metade recebe o verde. É a primeira lei de Mendel, descrita décadas antes de alguém ver esta cena no microscópio.',
      gancho: 'E quando dois gametas se encontram?',
      planos: vista(19, 15.5, 13), retrato: .8,
      rotulos: [{ t: 'Alelo A', em: 'um', d: 4, nota: 'Chega sozinho ao gameta. Gameta não é dominante nem recessivo: ele só carrega um alelo.' }, { t: 'Alelo a', em: 'outro', d: 4, nota: 'Sai inteiro, sem se misturar com o outro. Mendel chamou isso de pureza dos gametas.' }, { t: 'Fuso', em: 'fuso', d: 5, nota: 'As fibras puxam cada cromossomo do par para um polo da célula.' }],
      previsao: { pergunta: 'Duas plantas Aa cruzam. Quantas filhas verdes, em média?', opcoes: ['Metade', 'Uma em quatro'], certa: 1, porque: 'Para ser verde, a semente precisa receber o alelo verde dos dois lados: 1/2 × 1/2 = 1/4.' } },
    { trilho: 'Três para um', quando: 'Fecundação', onde: 'O encontro do pólen com o óvulo', titulo: ['Quatro encontros,', 'todos possíveis.'], tom: 'linfa', lugar: quadro, dura: 13,
      texto: 'Em cima, os dois tipos de pólen; à esquerda, os dois tipos de óvulo. Cada semente é um encontro. Três saem amarelas e uma sai verde. Por dentro, a conta é outra: 1 AA, 2 Aa e 1 aa. Uma planta verde entre as filhas prova que os dois pais eram Aa.',
      gancho: 'Isso vale para tudo?',
      planos: vista(19, 15.5, 14, [4.3, -.1, 0]), retrato: .8,
      rotulos: [{ t: 'Pólen com a', em: 'polen', d: 4, nota: 'Metade do pólen é assim. A outra metade leva o alelo A.' }, { t: 'Óvulo com A', em: 'ovulo', d: 4, nota: 'Encontra qualquer pólen com a mesma chance. Por isso se multiplicam as probabilidades.' }, { t: 'Amarela, Aa', em: 'Aa', d: 4.4, nota: 'Por fora, igual à AA. Para descobrir, cruza-se com uma verde: é o cruzamento-teste.' }, { t: 'Verde, aa', em: 'aa', d: 4.4, nota: 'A proporção 3 para 1 aparece com muitas sementes. Numa vagem só, pode variar bastante.' }] },
    { trilho: 'Sem dominante', quando: 'Dominância incompleta', onde: 'Num terreiro de galinhas andaluzas', titulo: ['Preta com branca', 'dá azulada.'], tom: 'bancada', lugar: andaluza, dura: 12,
      texto: 'Nem sempre um alelo cobre o outro. Nestas galinhas, quem tem um alelo de cada nasce cinza-azulada, no meio do caminho. É a dominância incompleta, como na boca-de-leão cor-de-rosa. Cruzando duas azuladas, saem 1 preta, 2 azuladas e 1 branca.',
      gancho: 'E numa família humana?',
      planos: vista(19, 15.5, 13.5, [4.6, -.9, 0]), retrato: .8,
      rotulos: [{ t: 'Homozigota preta', em: 'preta', d: 6, nota: 'Tem os dois alelos iguais. Cruzada com a branca, só dá filhas azuladas.' }, { t: 'Heterozigota', em: 'azul2', d: 6, nota: 'Aqui o fenótipo entrega o genótipo: toda azulada tem um alelo de cada.' }, { t: 'Homozigota branca', em: 'branca', d: 6, nota: 'Na codominância é diferente: os dois alelos aparecem por inteiro, como no sangue AB.' }],
      previsao: { pergunta: 'Pais com pigmento podem ter um filho albino?', opcoes: ['Sim, se os dois forem Aa', 'Não, falta o alelo'], certa: 0, porque: 'O albinismo é recessivo. Cada um dos pais pode carregar o alelo sem mostrar.' } },
    { trilho: 'A criança aa', quando: 'Uma chance em quatro', onde: 'As mãos de uma família', titulo: ['Um alelo', 'de cada um.'], tom: 'torax', lugar: familiaHumana, dura: 12,
      texto: 'A criança é albina: aa. Um alelo veio da mãe, o outro veio do pai. Como os dois têm pigmento, só podem ser Aa. A chance do próximo filho é de novo 1/4, porque cada fecundação é um sorteio novo.',
      gancho: '',
      planos: vista(19, 16, 14, [4.4, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Mãe, Aa', em: 'mae', d: 4.4, nota: 'Tem um alelo que faz pigmento, e um basta. O outro passa adiante sem ser notado.' }, { t: 'Pai, Aa', em: 'pai', d: 4.4, nota: 'Se fosse AA, nenhum filho seria albino, porque todos receberiam um A.' }, { t: 'Sem melanina', em: 'filho', d: 5, nota: 'Falta a enzima que produz o pigmento da pele, do cabelo e dos olhos.' }] },
  ],
  fecho: 'Dois pais com fenótipo dominante e uma criança recessiva: ela é aa, recebeu um alelo recessivo de cada um, e os dois são heterozigotos, Aa.',
};
