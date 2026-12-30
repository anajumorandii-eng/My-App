import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { formaDeCromossomo, PELE_CROMO } from '../pecasCromossomo';
import { chao, comGenes, criatura, poeira, vista } from '../pecasGenetica';

const { sin, cos } = Math;
const ROSA = '#ee7cb4', AZUL = '#4aa4f0', FALHA = '#ffe04a';

/** O X carrega centenas de genes; o Y, poucos. Só as pontas combinam. */
const xey: Lugar = v => {
  const genes = Array.from({ length: 21 }, (_, i) => [.05 + i * .045, ['#ffd0e8', '#ffe8b0', '#c8f0d8'][i % 3]] as const), g = v.grupoVazio({ em: [4.3, .1, 0] }), X = comGenes(v, 1.35, 2, 2, ROSA, genes, { pai: g, em: [-1.35, 0, 0], escala: 1.05 }, .24, .008), Y = comGenes(v, .45, .95, 2, AZUL, [[.9, '#ffe04a'], [.2, '#d8f0ff'], [.45, '#d8f0ff']], { pai: g, em: [1.9, .1, 0], escala: 1.05 }, .24, .03);
  v.multidao(['#e58fc0', '#5c98e8', '#8d6fc8'], 50, 10, 24, .26); const po = poeira(v, 50, '#ffe8c0', .035); v.ponto('x', () => X.localToWorld(v3(.3, -1.3, .3))); v.ponto('y', () => Y.localToWorld(v3(.2, -.6, .3))); v.ponto('sry', () => Y.localToWorld(v3(-.15, .3, .3)));
  return t => { po(t); X.rotation.set(0, sin(t * .35) * .4, sin(t * .25) * .05); Y.rotation.set(0, sin(t * .35 + 1) * .4, sin(t * .25 + 1) * .06); };
};

/** O mesmo mosaico da retina em duas pessoas: à direita, os cones do vermelho não funcionam. */
const retina: Lugar = v => {
  const L: { x: number; z: number; k: number }[] = []; for (let i = -16; i <= 16; i++) for (let j = -9; j <= 7; j++) L.push({ x: 4.4 + (i + (j % 2 ? .5 : 0)) * .62, z: j * .54, k: [0, 1, 0, 1, 0, 1, 2][Math.floor(v.sorte() * 7)] });
  const perfil = new THREE.LatheGeometry(([[0, -2], [.18, -1.9], [.24, -1.2], [.14, -.6], [.25, -.1], [.24, .3], [.07, 1.35], [0, 1.4]] as const).map(([x, y]) => new THREE.Vector2(x + 1e-4, y)), 14), COR = ['#ee4a3a', '#4fc070', '#4a78f0'];
  v.muitas(perfil, { cor: '#ffffff', relevo: .1, grao: 3, contorno: .7, borda: '#fff0f0', lustro: .5, pinta: 'float up = smoothstep(-.2, .5, vP.y); cor = mix(vec3(.62, .36, .34), cor, .25 + .75 * up); aceso += up * .22;' }, L.length, (i, o, c) => { const { x, z, k } = L[i], morto = k === 0 && x > 4.7; o.position.set(x + v.entre(-.06, .06), (morto ? -.12 : 0) + v.entre(-.1, .1), z + v.entre(-.06, .06)); o.rotation.y = v.entre(0, 6); c.set(morto ? '#241c26' : COR[k]); }, { em: [0, -.9, 0] });
  const n = 46, F = Array.from({ length: n }, () => ({ x: v.entre(0, 9), z: v.entre(-3, 3), u: v.sorte(), k: Math.floor(v.sorte() * 3) })), luz = v.muitas(new THREE.CapsuleGeometry(.03, .5, 3, 8), { cor: '#ffffff', luz: 1.3, relevo: 0, contorno: .3, soma: true }, n, () => {}), o = new THREE.Object3D(), c = new THREE.Color(); const acha = (k: number, dir: boolean) => L.filter(l => l.k === k && (dir ? l.x > 5.4 && l.x < 7.6 : l.x < 4 && l.x > 2.2) && l.z > 1 && l.z < 2.6)[0]; const a = acha(0, false), b = acha(0, true), d = acha(1, true);
  v.ponto('vermelho', () => v3(a.x, .35, a.z)); v.ponto('morto', () => v3(b.x, .25, b.z)); v.ponto('verde', () => v3(d.x, .35, d.z));
  return t => { F.forEach((f, i) => { const u = (f.u + t * .12) % 1; o.position.set(f.x, mistura(5.5, .3, u), f.z); o.scale.setScalar(suave(u * 5) * suave((1 - u) * 8) + 1e-3); o.updateMatrix(); luz.setMatrixAt(i, o.matrix); luz.setColorAt(i, c.set(COR[f.k])); }); luz.instanceMatrix.needsUpdate = true; if (luz.instanceColor) luz.instanceColor.needsUpdate = true; };
};

/** O X do pai vai para as filhas; o Y, para os filhos. */
const cruzamento: Lugar = v => {
  const FX = (p: Parameters<typeof v.malha>[2], falha: boolean, cor = ROSA) => comGenes(v, .5, .74, 1, cor, [[.78, falha ? FALHA : '#fff4f8']], p, .12, .06), FY = (p: Parameters<typeof v.malha>[2]) => comGenes(v, .17, .36, 1, AZUL, [], p, .12);
  const casa = (x: number, y: number, r: number, cor: string) => { const g = v.grupoVazio({ em: [x, y, 0] }); v.casca(bola(r, 26), { cor, opaco: .1, relevo: .08, contorno: 1.2, borda: '#ffffff', lustro: .8, mole: .06, onda: .4 }, { pai: g, ordem: 6 }); return g; };
  const pai = casa(2.9, 1.15, 1.02, '#7ca8e8'), mae = casa(6.6, 1.15, 1.02, '#e88cc0'), px = FX({ pai, em: [-.32, 0, 0] }, true), py = FY({ pai, em: [.34, .08, 0] }), m1 = FX({ pai: mae, em: [-.32, 0, 0] }, false, '#c85ad0'), m2 = FX({ pai: mae, em: [.32, 0, 0] }, false, '#c85ad0');
  const F = [0, 1, 2, 3].map(i => { const menina = i < 2, g = casa(1.65 + i * 2.12, -1.85, .95, menina ? '#e88cc0' : '#7ca8e8'), m = FX({ pai: g, em: [.3, 0, 0], escala: .92 }, false, '#c85ad0'), p = menina ? FX({ pai: g, em: [-.3, 0, 0], escala: .92 }, true) : FY({ pai: g, em: [-.32, .08, 0] }); return { g, m, p }; });
  const via = v.fibras(4, { cor: '#ffe04a', luz: .5, opaco: .5, relevo: 0, contorno: .5 }, .025), viaY = v.fibras(4, { cor: '#8cc8ff', luz: .4, opaco: .45, relevo: 0, contorno: .5 }, .02), viaja = [0, 1, 2, 3].map(i => v.malha(bola(.09, 8), { cor: i < 2 ? FALHA : '#8cc8ff', luz: 1, relevo: 0 }));
  [0, 1].forEach(i => { via.por(i, v3(2.6, .1, 0), v3(1.65 + i * 2.12, -.9, 0), 0, 1); viaY.por(i, v3(3.3, .1, 0), v3(5.89 + i * 2.12, -.95, 0), 0, 1); }); [2, 3].forEach(i => { via.por(i, v3(), v3(), 0, 0); viaY.por(i, v3(), v3(), 0, 0); }); via.pronto(); viaY.pronto(); v.multidao(['#e58fc0', '#5c98e8'], 40, 11, 24, .24);
  v.ponto('pai', () => px.localToWorld(v3(0, .3, .2))); v.ponto('filha', F[1].g); v.ponto('filho', F[2].g); v.ponto('mae', mae);
  return t => { [px, py, m1, m2, ...F.flatMap(f => [f.m, f.p])].forEach((m, i) => { m.rotation.y = t * .3 + i; }); viaja.forEach((b, i) => { const u = (t * .22 + (i % 2) * .5) % 1; b.position.set(mistura(i < 2 ? 2.6 : 3.3, 1.65 + i * 2.12, u), mistura(.1, -.92, u), 0); }); [pai, mae, ...F.map(f => f.g)].forEach((g, i) => { g.rotation.z = sin(t * .3 + i) * .06; }); };
};

/** Cada mancha do pelo veio de uma célula que desligou um dos X. */
const gata: Lugar = v => {
  const D = 8.4, g = criatura(v, 'gata', D, { em: [4.5, -1.1, 0], gira: [.42, -.35, 0] }, { relevo: .16, grao: 7, contorno: .3, lustro: .06, pinta: `vec3 m = vP / ${D.toFixed(2)}; float cinza = dot(cor, vec3(.35)); float lencol = max(smoothstep(-.03, -.045, m.y), 0.); float a = texture(ruido, m * 1.05 + vec3(.31, .12, .7)).r, b = texture(ruido, m * .95 + vec3(.72, .5, .22)).r; vec3 fogo = vec3(.86, .34, .07) * (.25 + 3.2 * cinza), preto = vec3(.05, .04, .038) * (.4 + 4. * cinza), neve = vec3(.95, .9, .84) * (.35 + 2.2 * cinza); vec3 pelo = mix(preto, fogo, smoothstep(.47, .5, a)); pelo = mix(pelo, neve, smoothstep(.56, .585, b)); cor = mix(pelo, cor * vec3(.62, .26, .2), lencol);` });
  const po = poeira(v, 60, '#ffe8c8', .03); v.ponto('laranja', () => g.localToWorld(v3(-.9, .8, .5))); v.ponto('preta', () => g.localToWorld(v3(.6, .9, .6))); v.ponto('cabeca', () => g.localToWorld(v3(2, .3, .9)));
  return t => { po(t); g.scale.set(1, 1 + sin(t * 1.3) * .012, 1); g.rotation.y = -.35 + sin(t * .15) * .1; };
};

/** Dentro das células: um X trabalha estendido, o outro vira um grão junto à borda do núcleo. */
const barr: Lugar = v => {
  const HEX: [number, number][] = [[0, 0], [2.35, .1], [-2.35, -.1], [1.15, 2.05], [-1.2, 2], [1.2, -2.05], [-1.15, -2.1], [3.55, 2.1], [3.6, -2]], LAR = [1, 0, 1, 0, 1, 0, 0, 0, 1], C = HEX.map(([x, y], i) => {
    const g = v.grupoVazio({ em: [4.3 + x, -.35 + y, (i % 3) * .2 - .3] }), cor = LAR[i] ? '#f08a34' : '#4a4250'; v.casca(bola(1.22, 26), { cor, opaco: .22, relevo: .15, contorno: 1.1, borda: LAR[i] ? '#ffd8a0' : '#c8c0dc', mole: .16, onda: .5 }, { pai: g, ordem: 6 }); v.casca(bola(.68, 22), { cor: '#b488e8', opaco: .2, relevo: .1, contorno: 1.1, borda: '#f0dcff' }, { pai: g, ordem: 5 });
    const pts = Array.from({ length: 13 }, (_, k) => { const a = k * 1.9 + i; return v3(cos(a) * .4 * (1 - .05 * k), sin(a * 1.3) * .38, sin(a) * .3); }); v.tubo(pts, .032, { cor: LAR[i] ? '#ffb45a' : '#9a90b8', relevo: .2, contorno: .8, luz: .25 }, { pai: g }, 200, 6);
    const w = i * 2.1 + .6, bc = v.malha(bola(.17, 14), { cor: '#e85aa8', mancha: '#7a1f5a', relevo: .5, grao: 5, contorno: .9, luz: .12 }, { pai: g, em: [cos(w) * .52, sin(w) * .46, .22], escala: [1.2, .8, .9] }); v.muitas(bola(.055, 5), { cor: LAR[i] ? '#f0762a' : '#241a20', relevo: .2, contorno: .6 }, 46, (_, o) => { const d = v.naEsfera(v.entre(.78, 1.08)); o.position.copy(d); }, { pai: g }); return { g, bc, pts }; });
  v.multidao(['#b488e8', '#f0a060'], 40, 11, 24, .28); v.ponto('barr', C[0].bc); v.ponto('ativo', () => C[1].g.localToWorld(C[1].pts[3].clone())); v.ponto('laranja', C[4].g); v.ponto('preta', C[5].g);
  return t => C.forEach(({ g }, i) => { g.rotation.set(sin(t * .25 + i) * .12, sin(t * .2 + i * 2) * .2, 0); });
};

/** Nas aves, quem tem dois cromossomos diferentes é a fêmea. */
const aves: Lugar = v => {
  const y = -2.6; chao(v, y, '#8a6a42', '#4a3a24'); const g = criatura(v, 'galinha', 5.4, { em: [2.9, y + 5.4 * .351, 0], gira: [0, .7, 0] }, { contorno: .3 }), par = (x: number, yy: number, genes: [number, number, string][]) => { const c = v.grupoVazio({ em: [x, yy, .4] }); genes.forEach(([a, b, cor], i) => v.malha(formaDeCromossomo(a, b, 1, .14), { ...PELE_CROMO, cor, mancha: '#301a4a', manchas: .2, luz: .08 }, { pai: c, em: [(i - .5) * .75, 0, 0] })); return c; };
  const ela = par(5.7, .35, [[.7, .95, '#f0a040'], [.22, .4, '#5cc890']]), ele = par(7.7, .35, [[.7, .95, '#f0a040'], [.7, .95, '#f0a040']]), ovo = new THREE.SphereGeometry(1, 40, 30), p = ovo.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const h = p.getY(i); p.setXYZ(i, p.getX(i) * (1 - .14 * h) * .76, h, p.getZ(i) * (1 - .14 * h) * .76); } ovo.computeVertexNormals();
  const O = [[5.3, .8], [6.5, 1.3], [7.7, .7]].map(([x, z], i) => v.malha(ovo.clone(), { cor: '#d9ab7c', mancha: '#b98456', manchas: .35, relevo: .08, grao: 7, contorno: .35, lustro: .25, luz: .04 }, { em: [x, y + .42, z], gira: [.12, .3, 1.35 + i * .5], escala: .62 })), po = poeira(v, 60, '#ffe8b0', .035);
  v.ponto('zw', () => ela.localToWorld(v3(.38, .1, .2))); v.ponto('zz', ele); v.ponto('galinha', () => g.localToWorld(v3(0, .7, 1))); v.ponto('ovo', O[1]);
  return t => { po(t); g.rotation.y = .7 + sin(t * .3) * .08; [ela, ele].forEach((c, i) => c.children.forEach((m, k) => { m.rotation.y = t * .3 + k + i; })); };
};

export const herancaSexual: Mergulho = {
  id: 'summary-biologia-heranca-sexual', materia: 'biologia', nome: 'Um X só', orgaos: ['gata', 'galinha'],
  atos: [
    { trilho: 'X e Y', quando: 'Na fecundação', onde: 'O par que decide o sexo', titulo: ['Um cheio de genes,', 'outro quase vazio.'], tom: 'nucleo', lugar: xey, dura: 13,
      texto: 'As faixas são genes. O X tem centenas; o Y, poucas dezenas. Quem tem dois X tem duas cópias de cada gene do X. Quem tem X e Y tem só uma, e não há outra para cobrir um defeito. Toda a genética ligada ao sexo nasce dessa diferença de tamanho.',
      gancho: 'O que acontece quando um gene do X falha?',
      planos: vista(19, 15, 12.5, [4.3, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Cromossomo X', em: 'x', d: 4.4, nota: 'A mãe só tem X para dar. Quem define o sexo, em humanos, é o espermatozoide.' }, { t: 'Cromossomo Y', em: 'y', d: 4, nota: 'Um gene exclusivo do Y passa do pai para todos os filhos homens: é a herança holândrica.' }, { t: 'Gene SRY', em: 'sry', d: 3.6, nota: 'Inicia a formação dos testículos. Sem ele, o embrião desenvolve ovários.' }] },
    { trilho: 'Daltonismo', quando: 'Sob luz do dia', onde: 'No fundo de duas retinas', titulo: ['Falta uma cor', 'no mosaico.'], tom: 'nervo', lugar: retina, dura: 13,
      texto: 'Cada bastão colorido é um cone, que percebe uma faixa de cor. À esquerda, os três tipos funcionam. À direita, os do vermelho estão apagados, e verde e vermelho se confundem. O gene fica no X. No homem, um alelo com defeito já basta: não há outro X.',
      gancho: 'O filho dele também será daltônico?',
      planos: [{ u: 0, de: [2.4, 6.5, 16], para: [3.6, 0, 0] }, { u: .5, de: [3.4, 5.5, 12.5], para: [4.1, -.5, 0] }, { u: 1, de: [4, 4.8, 10.6], para: [4.3, -.9, 0] }], retrato: .8,
      rotulos: [{ t: 'Cone do vermelho', em: 'vermelho', d: 3.6, nota: 'O pigmento que capta o vermelho é uma proteína, e a receita dela está no X.' }, { t: 'Cone sem função', em: 'morto', d: 3.6, nota: 'O homem é hemizigoto: tem um alelo só. Por isso o daltonismo é muito mais comum neles.' }, { t: 'Cone do verde', em: 'verde', d: 3.6, nota: 'O gene do verde também fica no X, ao lado do gene do vermelho.' }],
      previsao: { pergunta: 'Pai daltônico, mãe sem o alelo. Quem será daltônico?', opcoes: ['Os filhos homens', 'Nenhum dos filhos'], certa: 1, porque: 'Aos meninos ele passa o Y. O X com o alelo vai para as meninas, que ficam portadoras.' } },
    { trilho: 'Do pai às filhas', quando: 'Geração seguinte', onde: 'Os cromossomos sexuais de uma família', titulo: ['O X dele', 'vai todo para elas.'], tom: 'nucleo', lugar: cruzamento, dura: 13,
      texto: 'Siga a faixa amarela, o alelo do daltonismo. Ela está no único X do pai, e esse X vai para as duas filhas. Elas enxergam bem, porque o X da mãe funciona, mas são portadoras. Aos filhos o pai deu o Y, e eles não têm como herdar o alelo dele.',
      gancho: 'E por que gata tricolor é fêmea?',
      planos: vista(19, 16, 14, [4.6, -.75, 0]), retrato: .8,
      rotulos: [{ t: 'Pai daltônico', em: 'pai', d: 4, nota: 'Homem afetado nunca passa a característica ao filho homem. É a marca desse tipo de herança.' }, { t: 'Filha portadora', em: 'filha', d: 4, nota: 'Pode passar o alelo à metade dos filhos. Por isso a característica salta uma geração.' }, { t: 'Filho sadio', em: 'filho', d: 4, nota: 'Seu X veio da mãe. Se a mãe fosse daltônica, todos os filhos homens seriam.' }] },
    { trilho: 'Gata tricolor', quando: 'Desde antes de nascer', onde: 'Na pelagem de uma gata', titulo: ['Um mapa', 'desenhado ao acaso.'], tom: 'bancada', lugar: gata, dura: 12,
      texto: 'O gene que faz pelo laranja ou preto fica no X. Esta gata tem um alelo de cada. No embrião, cada célula desligou um dos dois X, ao acaso, e todas as descendentes dela mantiveram a escolha. Cada mancha é a família de uma dessas células.',
      gancho: 'Como se desliga um cromossomo?',
      planos: vista(17, 13, 10.5, [4.4, -1.2, 0]), retrato: .8,
      rotulos: [{ t: 'X do laranja ativo', em: 'laranja', d: 5, nota: 'Aqui quem foi desligado é o X com o alelo do preto.' }, { t: 'X do preto ativo', em: 'preta', d: 5, nota: 'O branco vem de outro gene, que não está no X.' }, { t: 'Quase sempre fêmea', em: 'cabeca', d: 5, nota: 'Macho tricolor existe, mas é raro: em geral é XXY.' }] },
    { trilho: 'Corpúsculo de Barr', quando: 'Em toda célula feminina', onde: 'Dentro do pelo da gata', titulo: ['Um trabalha,', 'o outro dorme.'], tom: 'nucleo', lugar: barr, dura: 12,
      texto: 'Em cada núcleo há dois X. Um está solto, em fio, e é lido. O outro foi compactado até virar um grão rosa encostado na borda: o corpúsculo de Barr. Assim a célula com dois X usa a mesma dose de genes que a célula com um só.',
      gancho: 'Isso vale para todos os animais?',
      planos: vista(18, 14.5, 12, [4.5, -.9, 0]), retrato: .8,
      rotulos: [{ t: 'Corpúsculo de Barr', em: 'barr', d: 3.4, nota: 'O número deles é o de X menos um. Um homem XXY tem um.' }, { t: 'X ativo', em: 'ativo', d: 3.4, nota: 'Pode ser o do pai ou o da mãe. O sorteio é feito célula a célula.' }, { t: 'Célula de pelo preto', em: 'preta', d: 4.4, nota: 'Vizinha de uma laranja, com o mesmo DNA e outra escolha: a gata é um mosaico.' }] },
    { trilho: 'Nas aves', quando: 'Sistema ZW', onde: 'Num terreiro', titulo: ['Na galinha,', 'é ela quem decide.'], tom: 'bancada', lugar: aves, dura: 12,
      texto: 'Nas aves e nas borboletas é o contrário. O macho tem dois iguais, ZZ, e a fêmea tem dois diferentes, ZW. É o óvulo que define o sexo do pintinho. A regra continua: quem tem um só mostra o alelo que tiver.',
      gancho: '',
      planos: vista(18, 14.5, 12.5, [4.6, -1, 0]), retrato: .8,
      rotulos: [{ t: 'Fêmea, ZW', em: 'zw', d: 4, nota: 'O W é o pequeno. Metade dos óvulos leva Z, metade leva W.' }, { t: 'Macho, ZZ', em: 'zz', d: 4, nota: 'Todo espermatozoide do galo leva um Z. Ele não define o sexo do filhote.' }, { t: 'Não confunda', em: 'galinha', d: 7, nota: 'Calvície não é ligada ao sexo: o gene é autossômico, e o hormônio muda a dominância.' }] },
  ],
  fecho: 'Homem daltônico com mulher sem o alelo: nenhum filho afetado, todas as filhas portadoras. É mais comum neles porque o homem tem um único X.',
};
