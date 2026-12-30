import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { criatura, encosta, gramado, mao, poeira, vista } from '../pecasGenetica';
import { bolinhas } from '../pecasMembrana';
import { enzima } from '../pecasProteina';

const { sin, cos, PI, sqrt } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

/** O mesmo cachorro em três pelagens. A língua fica de fora da pintura. */
const PELAGEM = ['pelo = vec3(.045, .04, .046) * (.25 + 2.2 * lum);', 'pelo = vec3(.145, .052, .026) * (.25 + 2.1 * lum);', 'pelo = cor * vec3(1.12, 1.04, .84);'];
const caes: Lugar = v => {
  const y = -2.6, D = 5.2; gramado(v, y); const P = [[2.7, -.4, .75], [5.1, .3, .15], [7.5, -.5, -.5]] as const, C = P.map(([x, z, giro], i) => { const g = criatura(v, 'labrador', D, { em: [x, 0, z], gira: [0, giro, 0] }, { relevo: .12, grao: 7, contorno: .35, lustro: .22, pinta: `float lum = dot(cor, vec3(.333)); float lingua = smoothstep(.42, .56, (cor.r - cor.g) / max(cor.r, .02)); vec3 pelo; ${PELAGEM[i]} cor = mix(pelo, cor, lingua);` }); return { g, h: encosta(g, y) }; }), po = poeira(v, 50, '#f4f0c0', .035);
  ['preto', 'chocolate', 'amarelo'].forEach((n, i) => v.ponto(n, () => v3(P[i][0], y + C[i].h * .96, P[i][1])));
  return t => { po(t); C.forEach(({ g }, i) => { g.rotation.y = P[i][2] + sin(t * .3 + i * 2) * .06; g.scale.y = 1 + sin(t * 2.2 + i) * .004; }); };
};

/** Três fios por dentro. O grão é o pigmento; no terceiro, ele quase não entra. */
const fios: Lugar = v => {
  const F = [['#4a3a3c', '#120c10', 230], ['#8a5230', '#431d0c', 230], ['#f4d690', '#e0a040', 34]] as const, G = F.map(([cor, grao, n], i) => {
    const g = v.grupoVazio({ em: [2.7 + i * 2.35, -.2, [0, .3, 0][i]], gira: [.1, 0, -.16] }), c = new THREE.CylinderGeometry(.82, .82, 11, 44, 90, true); v.casca(c, { cor, opaco: .3, relevo: .12, grao: 2, contorno: 1.2, borda: '#fff4e0', lustro: .8, pinta: 'float esc = fract(vP.y * 1.5 + .16 * sin(atan(vP.z, vP.x) * 5.)); cor *= .72 + .5 * esc; alfa *= .8 + .9 * smoothstep(.9, 1., esc);' }, { pai: g, ordem: 6 });
    v.malha(new THREE.CylinderGeometry(.2, .2, 11, 18, 30), { cor, mancha: grao, manchas: .6, relevo: .4, grao: 3, contorno: .6 }, { pai: g }); const gr = v.muitas(bola(.1, 7), { cor: grao, relevo: .25, contorno: .8, borda: i < 2 ? '#e8b8a0' : '#fff0c0', lustro: .7 }, n, (_, o) => { const a = v.entre(0, 6.28), r = v.entre(.27, .66); o.position.set(cos(a) * r, v.entre(-5, 5), sin(a) * r); o.rotation.set(v.entre(-.4, .4), 0, v.entre(-.4, .4)); o.scale.set(.75, 1.7, .75); }, { pai: g }); return { g, gr };
  }), po = poeira(v, 50, '#ffe8c0', .035); [['preto', 0], ['marrom', 1], ['vazio', 2]].forEach(([n, i]) => v.ponto(n as string, () => G[i as number].g.localToWorld(v3(0, [1.4, .4, 1.4][i as number], .7))));
  return t => { po(t); G.forEach(({ g }, i) => { g.rotation.y = sin(t * .25 + i) * .3; }); };
};

/** Dezesseis filhotes, cada um mostrado por um corte do pelo. */
const quadro: Lugar = v => {
  const GAM = [[1, 1], [1, 0], [0, 1], [0, 0]], COR = { preto: ['#2c2226', '#0c080a'], marrom: ['#6e3a1e', '#2e1206'], amarelo: ['#f2cf86', '#dca048'] } as const, S = Array.from({ length: 16 }, (_, i) => { const a = GAM[i % 4], b = GAM[i >> 2], E = a[1] || b[1], B = a[0] || b[0]; return { x: 1.95 + (i % 4) * 1.72, y: 1.3 - (i >> 2) * 1.3, k: (E ? (B ? 'preto' : 'marrom') : 'amarelo') as keyof typeof COR, B }; });
  const disco = new THREE.CylinderGeometry(.56, .56, .5, 44, 4); disco.rotateX(PI / 2); const D = S.map(({ x, y, k }) => { const g = v.grupoVazio({ em: [x, y, 0] }); v.malha(disco.clone(), { cor: COR[k][0], relevo: .18, grao: 3, contorno: .75, borda: '#fff0d8', lustro: .6, pinta: 'float r = length(vP.xy); cor *= .8 + .4 * smoothstep(.12, .2, r); cor = mix(cor, cor * 1.5 + .04, smoothstep(.47, .52, r));' }, { pai: g }); v.muitas(bola(.05, 6), { cor: COR[k][1], relevo: .1, contorno: .7, lustro: .7 }, k === 'amarelo' ? 6 : 42, (_, o) => { const a = v.entre(0, 6.28), r = .15 + .3 * sqrt(v.sorte()); o.position.set(cos(a) * r, sin(a) * r, .26); }, { pai: g }); return g; }), po = poeira(v, 50, '#ffe8c0', .035), acha = (q: (s: typeof S[number]) => boolean, k = 0) => D[S.indexOf(S.filter(q)[k])];
  v.ponto('nove', acha(s => s.k === 'preto', 1)); v.ponto('tres', acha(s => s.k === 'marrom', 1)); v.ponto('quatro', acha(s => s.k === 'amarelo' && Boolean(s.B), 1));
  return t => { po(t); D.forEach((g, i) => { g.rotation.set(sin(t * .3 + i) * .22, cos(t * .26 + i * 1.3) * .28, 0); if (S[i].k === 'amarelo') g.scale.setScalar(1.06 + .05 * sin(t * 1.4)); }); };
};

/** Duas brancas de linhagens diferentes e a filha roxa. */
const flores: Lugar = v => {
  const pinta = (roxa: boolean) => `float lum = dot(cor, vec3(.4, .35, .25)); float pet = smoothstep(1.1, 1.35, cor.r / max(cor.g, .02)); cor = mix(cor, ${roxa ? 'vec3(.42, .07, .62) * (.35 + 2.2 * lum)' : 'vec3(.96, .93, .86) * (.5 + 1.1 * lum)'}, pet);`;
  const F = [[2.7, 1.35, -.8, false, 9], [7, 1.35, -.8, false, 9], [4.9, .75, .8, true, 11]].map(([x, y, z, r, D], i) => { const g = criatura(v, 'ervilha-de-cheiro', D as number, { em: [x as number, 0, z as number], gira: [0, [.3, -.6, 0][i], 0] }, { relevo: .1, grao: 5, contorno: .5, lustro: .25, borda: '#fff4ff', pinta: pinta(r as boolean) }); encosta(g, y as number, 'topo'); return g; }), po = poeira(v, 80, '#ffe8a0', .045);
  const pousa = F.map(g => g.position.clone()); v.ponto('mae', () => v3(2.7, .95, 0)); v.ponto('pai', () => v3(7, .95, 0)); v.ponto('filha', () => v3(4.9, .2, 1.2));
  return t => { po(t); F.forEach((g, i) => { g.position.copy(pousa[i]); g.rotation.z = sin(t * .5 + i * 1.8) * .025; }); };
};

/** Duas enzimas em fila. Em cima a linha inteira funciona; embaixo a segunda enzima não. */
const linha: Lugar = v => {
  const Y = [.55, -1.85], X = [3.1, 5.9], E = Y.map((y, l) => X.map((x, i) => enzima(v, .95, l && i ? { cor: '#7a7484', mancha: '#4a4654', sitio: '#5a5060' } : i ? { cor: '#c06ae0', mancha: '#7a3ab0', sitio: '#ffd27a' } : { cor: '#4fb8c8', mancha: '#1f6f94', sitio: '#ffd27a' }, { em: [x, y, -.45] }, i + 3)));
  E[1][1].u.torce.value = 1; const mol = bolinhas([0, 1, 2, 3, 4, 5].flatMap(i => { const a = i * PI / 3; return [[cos(a) * .15 - .13, sin(a) * .15, 0, .085], [cos(a) * .15 + .13, sin(a) * .15, 0, .085]] as [number, number, number, number][]; }).concat([[.4, .1, 0, .08], [.5, -.02, .02, .07]])), n = 26, M = v.muitas(mol, { cor: '#ffffff', relevo: .08, contorno: 1, borda: '#ffffff', lustro: .8, luz: .16 }, n, () => {}), o = new THREE.Object3D(), c = new THREE.Color(), A = new THREE.Color('#eef2f8'), B = new THREE.Color('#8ad8f0'), R = new THREE.Color('#a02ae0'); v.multidao(['#8d6fc8', '#4fb8c8'], 40, 11, 24, .24);
  v.ponto('um', () => E[0][0].boca(.2).add(v3(0, .7, 0))); v.ponto('dois', () => E[0][1].boca(.2).add(v3(0, .7, 0))); v.ponto('quebrada', () => E[1][1].boca(.2).add(v3(0, .7, 0))); v.ponto('roxo', () => v3(8.1, Y[0] + .1, .4));
  return t => {
    for (let i = 0; i < n; i++) { const l = i < 13 ? 0 : 1, j = i % 13, u = ciclo(t, .045, j / 13), fim = l ? 5.1 : 9.4, x = mistura(.4, fim, l ? 1 - (1 - u) ** 1.6 : u), perto = Math.max(1 - Math.abs(x - X[0]) / .8, l ? 0 : 1 - Math.abs(x - X[1]) / .8, 0); o.position.set(x, Y[l] + sin(j * 2.4 + t * .5) * .32 * (1 - perto) + (l ? sin(j * 4.1) * .3 * trecho(x, 3.8, 5) : 0), .5 + cos(j * 1.7) * .15); o.rotation.set(t * .5 + j, t * .4 + j * 2, j); o.scale.setScalar(suave(u * 12) * suave((1 - u) * 12) * 1.15 + 1e-3); o.updateMatrix(); M.setMatrixAt(i, o.matrix); c.copy(A).lerp(B, trecho(x, 2.9, 3.3)).lerp(R, l ? 0 : trecho(x, 5.7, 6.1)); M.setColorAt(i, c); }
    M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; E.flat().forEach((e, i) => { e.rotation.y = sin(t * .3 + i) * .14; if (i !== 3) e.u.aperta.value = .5 + .5 * sin(t * 1.5 + i); });
  };
};

/** Seis alelos que somam. Sete tons, e a pilha conta quantos filhos em 64. */
const maos: Lugar = v => {
  const N = [1, 6, 15, 20, 15, 6, 1], X = (i: number) => 1.5 + i * 1.13, H = N.map((_, i) => mao(v, 2.5, i / 6, { em: [X(i), .35, 0] })), tons = ['#f7d3c0', '#e8bb9e', '#d8a480', '#c98f68', '#9f6d4e', '#754b35', '#4a2a1c'], P = N.flatMap((n, i) => Array.from({ length: n }, (_, k) => ({ i, x: X(i) + ((k % 3) - Math.min(n - 1, 2) / 2) * .27, y: -2.75 + Math.floor(k / 3) * .26 })));
  v.muitas(bola(.125, 14), { cor: '#ffffff', relevo: .08, contorno: .9, borda: '#fff0e0', lustro: .8, luz: .08 }, P.length, (k, o, c) => { o.position.set(P[k].x, P[k].y, .3); c.set(tons[P[k].i]); }); const po = poeira(v, 40, '#ffe0c8', .03);
  v.ponto('nenhum', () => v3(X(0), 1.2, .3)); v.ponto('meio', () => v3(X(3), 1.35, .3)); v.ponto('seis', () => v3(X(6), 1.2, .3)); v.ponto('pilha', () => v3(X(3), -1, .4));
  return t => { po(t); H.forEach((m, i) => { m.rotation.y = sin(t * .4 + i * .6) * .16; }); };
};

export const interacaoGenica: Mergulho = {
  id: 'summary-biologia-segunda-lei-de-mendel-e-interacao-genica', materia: 'biologia', nome: 'Quando um gene cala o outro', orgaos: ['labrador', 'ervilha-de-cheiro', 'mao'],
  atos: [
    { trilho: 'Três pelagens', quando: 'Na mesma ninhada', onde: 'Num gramado com três labradores', titulo: ['Três cores,', 'dois genes.'], tom: 'linfa', lugar: caes, dura: 13,
      texto: 'Preto, chocolate e amarelo podem nascer da mesma mãe. Um gene escolhe a cor do pigmento: B faz preto, bb faz marrom. Outro gene, o E, decide se esse pigmento chega ao pelo. Dois genes cuidando de uma só característica: isso é interação gênica.',
      gancho: 'O que muda dentro do fio?',
      planos: vista(19, 15.5, 13.5, [4.8, -1, 0]), retrato: .8,
      rotulos: [{ t: 'Preto, B_E_', em: 'preto', d: 6, nota: 'Tem ao menos um B, que faz pigmento preto, e ao menos um E, que o leva ao pelo.' }, { t: 'Chocolate, bbE_', em: 'chocolate', d: 6, nota: 'O pigmento sai marrom, e o gene E deposita esse marrom no pelo.' }, { t: 'Amarelo, _ _ee', em: 'amarelo', d: 6, nota: 'Com ee, o pigmento escuro não vai para o pelo. Tanto faz ter B ou b.' }] },
    { trilho: 'Epistasia', quando: 'Enquanto o pelo cresce', onde: 'Dentro de três fios', titulo: ['O pigmento', 'que não entra.'], tom: 'bancada', lugar: fios, dura: 13,
      texto: 'Os grãos são pigmento. No primeiro fio, pretos; no segundo, marrons. O terceiro é do cão ee: quase nada escuro entrou. O gene da cor pode ser BB, mas ninguém vê. Quando um gene esconde o efeito de outro, dizemos que ele é epistático sobre o outro.',
      gancho: 'E como fica a proporção?',
      planos: vista(19, 15, 12.5, [4.9, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Pigmento preto', em: 'preto', d: 4.4, nota: 'Produzido na raiz do pelo por uma célula chamada melanócito.' }, { t: 'Pigmento marrom', em: 'marrom', d: 4.4, nota: 'Mesma via, com uma enzima diferente no fim: é o efeito de bb.' }, { t: 'Fio sem o escuro', em: 'vazio', d: 4.4, nota: 'Epistasia não é dominância. Dominância é entre alelos do mesmo gene.' }],
      previsao: { pergunta: 'BbEe com BbEe: quantos amarelos em 16?', opcoes: ['Três', 'Quatro'], certa: 1, porque: 'Basta ser ee, e isso é 1/4 dos filhotes, tenham eles B ou b.' } },
    { trilho: '9 : 3 : 4', quando: 'Dois heterozigotos cruzam', onde: 'Num corte de dezesseis pelos', titulo: ['O 3 e o 1', 'viraram 4.'], tom: 'bancada', lugar: quadro, dura: 13,
      texto: 'Conte: 9 pretos, 3 marrons e 4 amarelos. É o mesmo quadro da segunda lei, 9 : 3 : 3 : 1, com as duas últimas classes somadas. Os genes continuam se separando de modo independente. O que mudou foi só o jeito de os genótipos aparecerem.',
      gancho: 'E se faltar qualquer um dos dois?',
      planos: vista(19, 15.5, 13.6, [4.5, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'B_E_: 9', em: 'nove', d: 4, nota: 'Os dois dominantes presentes: pelo preto.' }, { t: 'bbE_: 3', em: 'tres', d: 4, nota: 'Sem B, o pigmento sai marrom; com E, ele chega ao pelo.' }, { t: '_ _ee: 4', em: 'quatro', d: 4, nota: 'São os 3 B_ee mais o 1 bbee. Este é o sinal da epistasia recessiva numa questão.' }] },
    { trilho: 'Ervilha-de-cheiro', quando: 'Início do século XX', onde: 'Num canteiro de Bateson e Punnett', titulo: ['Branca com branca', 'dá roxa.'], tom: 'nucleo', lugar: flores, dura: 12,
      texto: 'As duas de trás são brancas, de linhagens diferentes. A filha, na frente, nasceu roxa. A cada mãe faltava uma peça diferente: uma era CCpp, a outra ccPP. A filha CcPp recebeu a peça que faltava de cada lado e voltou a fabricar a cor.',
      gancho: 'Que peças são essas?',
      planos: vista(18, 14, 11.5, [4.9, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Branca, CCpp', em: 'mae', d: 4.4, nota: 'Tem o primeiro gene funcionando, mas não o segundo.' }, { t: 'Branca, ccPP', em: 'pai', d: 4.4, nota: 'Tem o segundo, mas não o primeiro. Por fora, igual à outra.' }, { t: 'Roxa, CcPp', em: 'filha', d: 4.4, nota: 'São genes complementares: a cor só aparece com um dominante de cada.' }] },
    { trilho: '9 : 7', quando: 'Dentro da pétala', onde: 'Numa linha de montagem', titulo: ['Duas enzimas', 'em fila.'], tom: 'nucleo', lugar: linha, dura: 13,
      texto: 'Cada gene faz uma enzima. Em cima, a primeira transforma a substância incolor, e a segunda termina o pigmento roxo. Embaixo, a segunda não funciona: tudo para no meio e a flor fica branca. Falhar em qualquer ponto dá branco, e por isso são 9 roxas para 7 brancas.',
      gancho: 'E quando os genes somam?',
      planos: vista(19, 15, 12.8, [4.7, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'Enzima do gene C', em: 'um', d: 4, nota: 'Sem ela, nem o intermediário azul-claro se forma.' }, { t: 'Enzima do gene P', em: 'dois', d: 4, nota: 'Só trabalha com o que a primeira entregou.' }, { t: 'Enzima sem função', em: 'quebrada', d: 4, nota: 'Planta pp. Os 7 são a soma de 3 C_pp, 3 ccP_ e 1 ccpp.' }, { t: 'Pigmento roxo', em: 'roxo', d: 4, nota: 'É uma antocianina, a mesma família de cor da uva.' }] },
    { trilho: 'Poligênica', quando: 'Três pares que somam', onde: 'Em sete mãos', titulo: ['Nem um nem outro:', 'todos os tons.'], tom: 'torax', lugar: maos, dura: 12,
      texto: 'Aqui nenhum gene manda. Cada alelo aditivo soma um pouco de melanina, de zero a seis. Com três pares, são sete tons, e as pilhas mostram quantos filhos em 64 caem em cada um. O meio é o mais comum.',
      gancho: '',
      planos: vista(19, 16, 14, [4.7, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'Nenhum aditivo', em: 'nenhum', d: 4, nota: 'Genótipo aabbcc: 1 em 64, porque é 1/4 × 1/4 × 1/4.' }, { t: 'Seis aditivos', em: 'seis', d: 4, nota: 'Genótipo AABBCC: também 1 em 64. O modelo simplifica: na pele real há muitos genes, e o sol conta.' }, { t: '20 em 64', em: 'pilha', d: 4, nota: 'Número de fenótipos: pares mais pares, mais um. Três pares: 6 + 1 = 7.' }] },
  ],
  fecho: 'A proporção 9:3:4 indica epistasia recessiva: um gene mascara o efeito do outro. Três pares de genes aditivos dão sete fenótipos.',
};
