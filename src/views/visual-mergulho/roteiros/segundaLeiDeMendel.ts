import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, v3 } from '../vivo';
import { bola, corpoCelular, vesiculas } from '../pecasCelula';
import { comGenes, DELA, DELE, ervilha, FORTE, FRACO, poeira, vista } from '../pecasGenetica';

const { sin, cos, PI } = Math;
/** O segundo gene é a textura: branco para lisa, vinho para rugosa. */
const LISA = '#ffffff', RUGA = '#c02a6a', TIPOS: [string, string][] = [[FORTE, LISA], [FORTE, RUGA], [FRACO, LISA], [FRACO, RUGA]];
const longo = (c: string) => [[.72, c]] as [number, string][];

/** Metáfase I: cada par escolhe o lado sem consultar o outro. */
const placa: Lugar = v => {
  const g = v.grupoVazio({ em: [4.5, -.05, 0], gira: [.05, -.08, 0], escala: .96 }), corpo = corpoCelular(v, 3.25, { cor: '#8a9a5a', borda: '#f0f0b8' }); corpo.estica.value = .25; g.add(corpo); g.add(vesiculas(v, 56, () => { const d = v.naEsfera(v.entre(1.9, 2.7)); return v3(d.x * 1.3, d.y, -Math.abs(d.z)); }, ['#b8c97f', '#d9b070', '#f0dc9a'], .1));
  const par = (y: number, a: number, b: number, c0: string, c1: string) => { const p = v.grupoVazio({ pai: g, em: [0, y, .35] }); return { p, m: [0, 1].map(k => comGenes(v, a, b, 2, k ? DELA : DELE, longo(k ? c1 : c0), { pai: p, em: [(k ? 1 : -1) * .62, 0, 0], gira: [0, 0, 0] }, .13, .05)) }; }, P = [par(1.15, .7, .95, FORTE, FRACO), par(-1.35, .42, .58, LISA, RUGA)];
  const polos = [-1, 1].map(s => v3(s * 3.75, 0, 0)), fuso = v.fibras(34, { cor: '#ffd890', luz: .2, relevo: .1, contorno: .8, borda: '#fff4d0' }, .02), w = v3(); polos.forEach(p => v.malha(bola(.15, 8), { cor: '#ffe08a', luz: .8, relevo: 0 }, { pai: g, em: p.toArray() })); g.add(fuso.malha); v.multidao(['#9aa85a', '#c98a5a'], 40, 11, 24, .28); v.malha(new THREE.TorusGeometry(2.5, .012, 6, 90), { cor: '#fff0c0', luz: .5, opaco: .4, relevo: 0 }, { pai: g, gira: [0, PI / 2, 0] });
  v.ponto('cor', () => P[0].m[0].getWorldPosition(v3()).add(v3(0, .7, .2))); v.ponto('casca', () => P[1].m[1].getWorldPosition(v3()).add(v3(0, .4, .2))); v.ponto('fuso', () => g.localToWorld(v3(-2.2, -.6, .6)));
  // O par de cima gira de tempos em tempos; o de baixo, em outro compasso. As duas orientações nunca combinam de propósito.
  return t => { const a = t * .12, b = t * .12 * 1.62 + .3, passo = (u: number) => Math.floor(u) + suave((u - Math.floor(u) - .7) / .3); P[0].p.rotation.y = PI * passo(a); P[1].p.rotation.y = PI * passo(b); P.forEach(({ m }, i) => m.forEach((x, k) => { x.position.y = sin(t * .6 + i + k) * .04; }));
    for (let n = 0; n < 34; n++) { const q = n % 2, p = polos[q]; if (n < 16) { const i = (n >> 1) % 2, s = q ? 1 : -1, qual = P[i].m.reduce((A, B) => (A.getWorldPosition(w).x * s > B.getWorldPosition(v3()).x * s ? A : B)); g.worldToLocal(qual.getWorldPosition(w)); w.y += ((n >> 2) - 1.5) * .05; fuso.por(n, p, w, ((n >> 2) - 1.5) * .12, 1); } else { const h = n * 2.4; fuso.por(n, p, p.clone().add(v3((q ? -1 : 1) * (1 + (n % 5) * .5), cos(h) * 1.6, sin(h) * 1.1)), .2, .8); } } fuso.pronto(); };
};

const gameta = (v: Parameters<Lugar>[0], [c, s]: [string, string], r: number, x: number, y: number, z = 0) => { const g = v.grupoVazio({ em: [x, y, z] }); v.casca(bola(r, 24), { cor: '#e8c860', opaco: .14, relevo: .5, grao: 2.4, contorno: 1.2, borda: '#fff0b0', lustro: .5 }, { pai: g, ordem: 6 }); const k = r / .8, a = comGenes(v, .5, .68, 1, c === FORTE ? DELE : DELA, longo(c), { pai: g, em: [-.24 * k, 0, 0], escala: k * .82 }, .13, .06), b = comGenes(v, .3, .42, 1, s === LISA ? DELE : DELA, longo(s), { pai: g, em: [.28 * k, 0, 0], escala: k * .82 }, .13, .08); return { g, m: [a, b] }; };

/** Quatro tipos de gameta, um quarto de cada. */
const quatro: Lugar = v => {
  const mae = v.grupoVazio({ em: [4.6, 1.15, 0] }); v.casca(bola(1.25, 28), { cor: '#a8b86a', opaco: .13, relevo: .1, contorno: 1.2, borda: '#f4f4c0', lustro: .7, mole: .08, onda: .4 }, { pai: mae, ordem: 6 }); const M = [comGenes(v, .5, .7, 1, DELE, longo(FORTE), { pai: mae, em: [-.72, 0, 0] }, .13, .06), comGenes(v, .5, .7, 1, DELA, longo(FRACO), { pai: mae, em: [-.28, 0, 0] }, .13, .06), comGenes(v, .3, .44, 1, DELE, longo(LISA), { pai: mae, em: [.28, 0, 0] }, .13, .08), comGenes(v, .3, .44, 1, DELA, longo(RUGA), { pai: mae, em: [.7, 0, 0] }, .13, .08)];
  const G = TIPOS.map((q, i) => gameta(v, q, .92, 1.6 + i * 2.05, -1.85 + (i === 0 || i === 3 ? .15 : -.1))), via = v.fibras(4, { cor: '#fff0c0', luz: .5, opaco: .45, relevo: 0, contorno: .5 }, .025); G.forEach(({ g }, i) => via.por(i, v3(4.6 + (i - 1.5) * .5, .05, 0), g.position.clone().add(v3(0, .95, 0)), 0, 1)); via.pronto();
  const F = Array.from({ length: 34 }, () => ({ x: v.entre(-4, 13), y: v.entre(-5, 5), z: v.entre(-9, -4), s: v.entre(.3, .6) })), po = v.muitas(bola(1, 10), { cor: '#d8b850', mancha: '#a8803a', relevo: .7, grao: 3, contorno: .6 }, 34, (i, o) => { o.position.set(F[i].x, F[i].y, F[i].z); o.scale.setScalar(F[i].s); }); v.ponto('AB', G[0].g); v.ponto('Ab', G[1].g); v.ponto('ab', G[3].g); v.ponto('mae', mae);
  return t => { po.position.y = sin(t * .15) * .4; M.forEach((m, i) => { m.rotation.y = t * .3 + i; }); G.forEach(({ g, m }, i) => { g.rotation.z = sin(t * .4 + i) * .1; m.forEach((x, k) => { x.rotation.y = t * .3 + k + i; }); }); mae.rotation.z = sin(t * .3) * .05; };
};

/** Dezesseis encontros. No ato seguinte, a mesma mesa mostra a conta: primeiro as verdes, depois as rugosas. */
const mesa: Lugar = v => {
  const S = Array.from({ length: 16 }, (_, i) => { const a = TIPOS[i % 4], b = TIPOS[i >> 2], amarela = a[0] === FORTE || b[0] === FORTE, lisa = a[1] === LISA || b[1] === LISA, x = 1.95 + (i % 4) * 1.72, y = 1.35 - (i >> 2) * 1.3; return { amarela, lisa, x, y, m: ervilha(v, .6, amarela ? 'amarela' : 'verde', !lisa, { em: [x, y, 0], gira: [.5, i * 1.3, .4] }) as THREE.Mesh }; });
  const po = poeira(v, 60, '#f4e08a', .04), anel = v.malha(new THREE.TorusGeometry(.86, .025, 8, 80), { cor: '#fff4c8', luz: 1, relevo: 0, contorno: .3 }, { em: [S[15].x, S[15].y, 0] }), acha = (a: boolean, l: boolean, k = 0) => S.filter(s => s.amarela === a && s.lisa === l)[k]; v.ponto('nove', acha(true, true, 1).m); v.ponto('tresA', acha(true, false, 1).m); v.ponto('tresB', acha(false, true).m); v.ponto('um', acha(false, false).m); v.ponto('verdes', acha(false, true, 2).m);
  return (t, f) => {
    po(t); const g = Math.max(0, f - 1), c = f > 1 ? suave(g * 2.6) : 0, e = f > 1 ? suave((g - .4) * 2.6) : 0; S.forEach((s, i) => { const fora = (s.amarela ? c : 0) + (!s.amarela && s.lisa ? e : 0); s.m.rotation.set(.5 + sin(t * .3 + i) * .15, i * 1.3 + t * .15, .4); s.m.scale.setScalar(!s.amarela && !s.lisa ? 1 + .2 * e : 1 - .66 * fora); }); anel.scale.setScalar(Math.max(.001, e) * (1 + .03 * sin(t * 2))); anel.visible = e > .02;
  };
};

/** Cada gene novo dobra o número de gametas. */
const dobra: Lugar = v => {
  const X = 4.8, B = v.fibras(14, { cor: '#ffe8b0', luz: .5, opaco: .6, relevo: 0, contorno: .5 }, .03), niveis = [1, 2, 4, 8], CORES = [[FORTE, FRACO], [LISA, RUGA], ['#5cd0f0', '#7a5ae8']], em = (n: number, i: number) => v3(X + (i - (niveis[n] - 1) / 2) * [0, 3.7, 1.95, .98][n], 2 - n * 1.45, 0), viva: THREE.Object3D[] = []; let q = 0;
  niveis.forEach((qtd, n) => { for (let i = 0; i < qtd; i++) { const p = em(n, i), r = [.62, .56, .5, .43][n], g = v.grupoVazio({ em: p.toArray() }); v.casca(bola(r, 22), { cor: '#e8c860', opaco: .13, relevo: .4, grao: 2.6, contorno: 1.2, borda: '#fff0b0' }, { pai: g, ordem: 6 }); for (let k = 0; k < Math.max(1, n); k++) { if (!n) { v.malha(bola(.2, 10), { cor: '#d8c8f0', relevo: .4, luz: .2 }, { pai: g }); break; } const bit = (i >> (n - 1 - k)) & 1; comGenes(v, .34, .46, 1, bit ? DELA : DELE, longo(CORES[k][bit]), { pai: g, em: [(k - (n - 1) / 2) * r * .5, 0, 0], escala: r * .95 }, .14, .1); } viva.push(g); if (n) B.por(q++, em(n - 1, i >> 1).add(v3(0, -[.62, .56, .5][n - 1], 0)), p.clone().add(v3(0, r, 0)), 0, 1); } }); B.pronto(); v.multidao(['#d8b850', '#9aa85a'], 40, 11, 24, .24);
  v.ponto('um', viva[1]); v.ponto('dois', viva[5]); v.ponto('tres', viva[12]);
  return t => viva.forEach((g, i) => { g.children.forEach((c, k) => { if (k) c.rotation.y = t * .3 + k + i; }); g.position.z = sin(t * .4 + i) * .08; });
};

export const segundaLeiDeMendel: Mergulho = {
  id: 'summary-biologia-segunda-lei-de-mendel', materia: 'biologia', nome: 'Dois sorteios ao mesmo tempo',
  atos: [
    { trilho: 'Dois pares', quando: 'Metáfase I', onde: 'No centro de uma célula em meiose', titulo: ['Cada par', 'escolhe o seu lado.'], tom: 'linfa', lugar: placa, dura: 13,
      texto: 'O par grande leva o gene da cor; o pequeno, o da casca. Antes de separar, cada par se alinha no meio da célula com um lado virado para cada polo. Observe: um gira sem ligar para o outro. É daí que sai a segunda lei, a da segregação independente.',
      gancho: 'Que gametas saem daqui?',
      planos: vista(19, 15.5, 13, [4.4, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Gene da cor', em: 'cor', d: 4, nota: 'Amarelo ou verde. Este par, sozinho, segue a primeira lei de Mendel.' }, { t: 'Gene da casca', em: 'casca', d: 4, nota: 'Lisa ou rugosa. Está em outro cromossomo, e por isso é independente da cor.' }, { t: 'Fuso', em: 'fuso', d: 4.4, nota: 'Puxa cada cromossomo para o lado em que ele parou. A posição é puro acaso.' }] },
    { trilho: 'Quatro gametas', quando: 'Fim da meiose', onde: 'Entre grãos de pólen', titulo: ['Todas as misturas,', 'na mesma medida.'], tom: 'linfa', lugar: quatro, dura: 13,
      texto: 'Em cima, a célula AaBb. Embaixo, tudo o que ela pode produzir: AB, Ab, aB e ab, um quarto de cada. Todo gameta leva um alelo da cor e um da casca, nunca dois do mesmo gene.',
      gancho: 'E se dois desses se cruzam?',
      planos: vista(19, 15.5, 13.5, [4.5, -.35, 0]), retrato: .8,
      rotulos: [{ t: 'AaBb', em: 'mae', d: 4.4, nota: 'Heterozigota para os dois genes: dois alelos em cada par.' }, { t: 'Gameta AB', em: 'AB', d: 3.6, nota: 'Chance de receber A, 1/2; de receber B, 1/2. Juntas: 1/2 × 1/2 = 1/4.' }, { t: 'Gameta Ab', em: 'Ab', d: 3.6, nota: 'Uma mistura que não existia nos avós, AABB e aabb.' }, { t: 'Gameta ab', em: 'ab', d: 3.6, nota: 'Só este, encontrando outro igual, dá uma semente verde e rugosa.' }],
      previsao: { pergunta: 'Entre 16 filhas de AaBb com AaBb, quantas são verdes e rugosas?', opcoes: ['Uma', 'Quatro'], certa: 0, porque: 'Precisa ser aa, 1/4, e também bb, 1/4. As duas coisas juntas: 1/16.' } },
    { trilho: '9 : 3 : 3 : 1', quando: 'Segunda geração', onde: 'Sobre a mesa de Mendel', titulo: ['Dezesseis encontros,', 'quatro aparências.'], tom: 'bancada', lugar: mesa, dura: 13,
      texto: 'Conte as sementes: 9 amarelas lisas, 3 amarelas rugosas, 3 verdes lisas e 1 verde rugosa. Olhe só a cor: 12 amarelas para 4 verdes, o velho 3 para 1. Só a casca: também 3 para 1. São dois sorteios simples acontecendo juntos.',
      gancho: 'Dá para achar a última sem o quadro?',
      planos: vista(19, 15.5, 13.6, [4.5, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Amarela e lisa: 9', em: 'nove', d: 4, nota: 'Tem ao menos um alelo dominante em cada gene: A_B_.' }, { t: 'Amarela e rugosa: 3', em: 'tresA', d: 4, nota: 'A casca enruga porque a semente bb guarda mais açúcar, retém água e murcha ao secar.' }, { t: 'Verde e lisa: 3', em: 'tresB', d: 4, nota: 'Genótipo aaB_. Se a conta sair muito diferente disto, os genes podem estar ligados.' }] },
    { trilho: 'Multiplicar', quando: 'Sem desenhar o quadro', onde: 'Na mesma mesa', titulo: ['Um quarto', 'de um quarto.'], tom: 'bancada', lugar: mesa, dura: 10,
      texto: 'Primeiro encolhem as amarelas: ficam as verdes, 1/4 da mesa. Depois, as lisas: fica 1/4 do que restou. Sobra uma em dezesseis. Quando os sorteios são independentes e os dois precisam acontecer, multiplicam-se as chances: 1/4 × 1/4 = 1/16.',
      gancho: 'E com três genes?',
      planos: vista(14.4, 13.6, 12.8, [4.5, -.9, 0]), retrato: .97,
      rotulos: [{ t: 'Verde e rugosa: 1/16', em: 'um', d: 4, nota: 'Genótipo aabb. Vale para qualquer filho, não importa quantos já nasceram.' }, { t: 'Verdes lisas', em: 'verdes', d: 5, nota: 'Encolheram na segunda conta, porque têm ao menos um alelo B.' }] },
    { trilho: 'Dois elevado a n', quando: 'Um gene a mais por andar', onde: 'Numa árvore de gametas', titulo: ['Cada gene novo', 'dobra a conta.'], tom: 'nucleo', lugar: dobra, dura: 12,
      texto: 'Um par heterozigoto dá 2 gametas. Dois pares dão 4. Três dão 8. A conta é 2ⁿ, e n é só o número de pares heterozigotos. Em AaBbCC, o par CC não acrescenta nada: são 4 tipos de gametas.',
      gancho: '',
      planos: vista(19, 16, 14, [4.6, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Um gene: 2', em: 'um', d: 4, nota: 'Aa separa em A e a, metade de cada. É a primeira lei.' }, { t: 'Dois genes: 4', em: 'dois', d: 4, nota: 'A conta é de potência, não de soma: três genes dão 8, e não 6.' }, { t: 'Três genes: 8', em: 'tres', d: 4, nota: 'Com os 23 pares humanos, passam de oito milhões, antes mesmo do crossing-over.' }] },
  ],
  fecho: 'AaBb × AaBb: chance de aabb é 1/4 × 1/4 = 1/16, porque se multiplicam probabilidades independentes. AaBbCC dá quatro tipos de gametas.',
};
