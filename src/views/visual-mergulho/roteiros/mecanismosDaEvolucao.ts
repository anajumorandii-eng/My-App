import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { criatura, DELA, DELE, poeira, vista } from '../pecasGenetica';
import { dnaMutante, mariposa, sino, sumir } from '../pecasEvolucao';
import { formaDeCromossomo, glsl, PELE_CROMO } from '../pecasCromossomo';

const { sin, cos, PI, sqrt, floor, max } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

/** Cem indivíduos, dois alelos cada: p = 0,6 e q = 0,4. */
const populacao: Lugar = v => {
  const n = 100, ordem = Array.from({ length: n }, (_, i) => i).sort((a, b) => (a * 37 % 101) - (b * 37 % 101)), tipo = Array.from({ length: n }, (_, i) => { const k = ordem.indexOf(i); return k < 36 ? 0 : k < 84 ? 1 : 2; }), lugar = (i: number) => v3(2.5 + (i % 10) * .57, 1.35 - floor(i / 10) * .465, 0), o = new THREE.Object3D();
  const corpo = v.muitas(bola(.225, 12), { cor: '#d8ecf4', opaco: .2, relevo: .05, contorno: 1.3, borda: '#f4fcff', lustro: 1, denso: false }, n, () => {}), al = v.muitas(bola(.09, 10), { cor: '#ffffff', relevo: .1, contorno: .8, borda: '#fff4e0', lustro: .7, luz: .12 }, n * 2, (i, q, c) => { const k = tipo[i >> 1]; c.set(k === 0 ? DELE : k === 2 ? DELA : i % 2 ? DELA : DELE); q.scale.setScalar(1); }); corpo.renderOrder = 4;
  const acha = (k: number, q: number) => { const l = tipo.map((x, i) => x === k ? i : -1).filter(i => i >= 0); return l.sort((a, b) => lugar(a).distanceTo(v3(...ALVO[q])) - lugar(b).distanceTo(v3(...ALVO[q])))[0]; }, ALVO: [number, number, number][] = [[3.3, .7, 0], [5.1, -.6, 0], [7, -1.9, 0]], po = poeira(v, 50, '#d8f4ff', .03);
  ['doisA', 'misto', 'doisa'].forEach((nome, k) => { const i = acha(k, k); v.ponto(nome, () => lugar(i)); });
  return t => { po(t); for (let i = 0; i < n; i++) { const p = lugar(i), a = t * .4 + i * 1.7; o.rotation.set(0, 0, 0); o.position.copy(p).add(v3(sin(t * .5 + i) * .03, cos(t * .45 + i * 1.4) * .03, 0)); const b = o.position.clone(); o.scale.setScalar(1 + .06 * (tipo[i] === 1 ? sin(t * 1.4 + i) : 0)); o.updateMatrix(); corpo.setMatrixAt(i, o.matrix); o.scale.setScalar(1); for (const s of [0, 1]) { o.position.copy(b).add(v3(cos(a + s * PI) * .097, sin(a + s * PI) * .097, 0)); o.updateMatrix(); al.setMatrixAt(i * 2 + s, o.matrix); } } corpo.instanceMatrix.needsUpdate = al.instanceMatrix.needsUpdate = true; };
};

const mutacao: Lugar = v => {
  const d = dnaMutante(v, 4.9, -.4), po = poeira(v, 50, '#e8d4ff', .03); v.multidao(['#8d6fc8', '#5c78d8'], 40, 11, 24, .26); v.ponto('troca', () => d.onde()); v.ponto('fita', () => v3(7.2, .5, .3)); return t => { po(t); d.passo(t); };
};

/** Quatro cromátides depois da permutação: as duas do meio trocaram a ponta. */
const embaralha: Lugar = v => {
  const X = [2.9, 4.3, 5.7, 7.1], C = [DELE, DELE, DELA, DELA], O = [null, DELA, DELE, null], G = X.map((x, i) => v.malha(formaDeCromossomo(1.7, 1.55, 1, .42), { ...PELE_CROMO, cor: C[i], mancha: '#301a4a', manchas: .22, pinta: `${O[i] ? `cor = mix(cor, ${glsl(O[i]!)}, smoothstep(.335, .325, vUv.x));` : ''} float b = smoothstep(.045, .035, abs(vUv.x - .82)) + smoothstep(.045, .035, abs(vUv.x - .18)); cor = mix(cor, cor * 1.5 + .12, b);` }, { em: [x, -.5, 0] })), po = poeira(v, 60, '#e8d4ff', .03); v.multidao(['#8d6fc8', '#5c78d8'], 40, 11, 24, .26);
  v.ponto('igual', () => G[0].localToWorld(v3(0, 1.1, .2))); v.ponto('trocada', () => G[1].localToWorld(v3(0, -1.15, .2))); v.ponto('trocada2', () => G[2].localToWorld(v3(0, -1.15, .2)));
  return t => { po(t); G.forEach((g, i) => { g.rotation.set(sin(t * .3 + i) * .08, t * .15 + i, sin(t * .35 + i * 1.7) * .07); g.position.y = -.5 + sin(t * .5 + i) * .08; }); };
};

/** Tronco com líquen e tronco com fuligem: o fundo muda, e quem aparece demais é comido. */
const tronco: Lugar = v => {
  const fuligem = { value: 0 }, D = 13, T = criatura(v, 'tronco', D, { em: [5, -.4, -2.3], gira: [0, .4, 0] }, { relevo: .12, grao: 3, contorno: .2, lustro: .08, uniforms: { fuligem }, cabeca: 'uniform float fuligem;', pinta: 'float lum = dot(cor, vec3(.333)); cor = mix(cor * 1.15, vec3(.075, .07, .078) * (.45 + 1.9 * lum), fuligem);' });
  T.updateMatrixWorld(true); const raio = new THREE.Raycaster(), acha = (x: number, y: number) => { raio.set(v3(x, y, 9), v3(0, 0, -1)); const h = raio.intersectObject(T, true)[0]; return h ? h.point.z : 0; };
  const L = [[3.9, 1.35, 0], [5.9, .55, 0], [4.35, -1.75, 0], [5.8, 1.85, 1], [3.75, -.25, 1], [6, -1.2, 1]] as const, B = L.map(([x, y, e], i) => { const z = max(acha(x, y), acha(x - .5, y), acha(x + .5, y)); return { e, g: mariposa(v, Boolean(e), 1.75, { em: [x, y, z + .12], gira: [0, (x - 5) * .28, [.3, -.4, .15, .5, -.2, .35][i]] }) }; }), po = poeira(v, 60, '#f0f0e0', .035);
  v.ponto('clara', B[0].g); v.ponto('escura', B[5].g); v.ponto('liquen', () => v3(4.6, .3, .6));
  return t => { po(t); const c = ciclo(t, .055, .7), s = trecho(c, .32, .48) * (1 - trecho(c, .92, 1)); fuligem.value = s; const comeE = trecho(c, .1, .22) * (1 - trecho(c, .34, .46)), comeC = trecho(c, .52, .64) * (1 - trecho(c, .9, .99)); B.forEach(({ e, g }, i) => { const ultima = i === 0 || i === 5; sumir(g, ultima ? 0 : e ? comeE : comeC); g.scale.set(1 + .02 * sin(t * 2 + i), 1, 1); }); };
};

/** Três populações contadas por cor: a curva anda, aperta ou se parte. */
const curvas: Lugar = v => {
  const COL = 13, ALT = 8, r = .115, passo = .285, Y = [.1, -1.62, -3.35], cena = Y.map((y, k) => ({ y, k })), clara = new THREE.Color('#f4e2b8'), escura = new THREE.Color('#2c2430'), o = new THREE.Object3D(), depois = (k: number, x: number) => k === 0 ? sino(x, 9, 2.4) : k === 1 ? sino(x, 6, 1.35) : .92 * (sino(x, 2, 1.7) + sino(x, 10, 1.7));
  const S = cena.map(() => v.muitas(bola(r, 9), { cor: '#ffffff', relevo: .12, grao: 3, contorno: .85, borda: '#fff4e0', lustro: .6, luz: .05 }, COL * ALT, (i, _, c) => { c.copy(clara).lerp(escura, floor(i / ALT) / (COL - 1)); })), V = cena.map(({ y }) => { const pts = Array.from({ length: 70 }, (_, i) => { const x = i / 69 * (COL - 1); return v3(3.2 + x * passo, y - r + sino(x, 6, 2.9) * ALT * r * 1.75 + .12, -.05); }); return v.tubo(pts, .022, { cor: '#fff4d0', luz: .7, relevo: 0, contorno: .2 }, undefined, 140, 6); }), po = poeira(v, 50, '#ffe8c0', .03);
  v.ponto('direcional', () => v3(3.2 + 9 * passo, Y[0] + 1.35, 0)); v.ponto('estabiliza', () => v3(3.2 + 6 * passo, Y[1] + 1.1, 0)); v.ponto('disruptiva', () => v3(3.2 + 10 * passo, Y[2] + 1.1, 0));
  return t => { po(t); const u = suave(.5 + .9 * cos((t - 21) * .35)); S.forEach((m, k) => { for (let x = 0; x < COL; x++) { const h = mistura(sino(x, 6, 2.9), depois(k, x), u) * ALT; for (let j = 0; j < ALT; j++) { o.position.set(3.2 + x * passo, Y[k] + j * r * 1.75, (j % 2) * .06); o.scale.setScalar(max(.001, suave(h - j))); o.updateMatrix(); m.setMatrixAt(x * ALT + j, o.matrix); } } m.instanceMatrix.needsUpdate = true; V[k].visible = true; }); };
};

/** Garrafa de cabeça para baixo: passa quem calhar de passar. */
const gargalo: Lugar = v => {
  const g0 = v.grupoVazio({ em: [5, 0, 0] }), perfil = [[.34, -1.45], [.36, -1.4], [.34, -.55], [.42, -.3], [1.1, .25], [1.55, .7], [1.62, 1.2], [1.62, 1.75]].map(([x, y]) => new THREE.Vector2(x, y)), vidro = new THREE.LatheGeometry(new THREE.SplineCurve(perfil).getPoints(90), 72); v.casca(vidro, { cor: '#bfe0e4', opaco: .13, relevo: .02, contorno: 1.4, borda: '#f0ffff', lustro: 1.2 }, { pai: g0 });
  const COR = [DELE, DELA, '#62d08a'], r = .17, cabe = (y: number) => y < .25 ? mistura(.4, 1.05, max(0, (y + .3) / .55)) : y < .7 ? mistura(1.05, 1.5, (y - .25) / .45) : 1.56, P: THREE.Vector3[] = []; for (let y = .02, k = 0; y < 1.75; y += r * 1.62, k++) { const R = cabe(y) - r * 1.2; for (let x = -2; x <= 2; x += r * 2.02) for (let z = -2; z <= 2; z += r * 1.9) { const q = v3(x + (k % 2) * r, y, z + (k % 2) * r * .9); if (q.x * q.x + q.z * q.z < R * R) P.push(q.add(v3(v.entre(-.02, .02), v.entre(-.02, .02), 0))); } }
  const M = { cor: '#ffffff', relevo: .1, grao: 3, contorno: .8, borda: '#fff8e8', lustro: .8, luz: .05 }; v.muitas(bola(r, 10), M, P.length, (i, o, c) => { o.position.copy(P[i]); c.set(COR[floor(v.sorte() * 3)]); }, { pai: g0 });
  const cai = [1, 1, 0, 1, 1, 1], D = cai.map((_, i) => v3(cos(i * 1.05) * (i ? .42 : 0), -2.72 + (i % 2) * .02, sin(i * 1.05) * (i ? .42 : 0))), F = v.muitas(bola(r, 12), M, cai.length, (i, _, c) => { c.set(COR[cai[i]]); }, { pai: g0 }), prato = new THREE.CylinderGeometry(1.15, .95, .12, 60, 3); v.malha(prato, { cor: '#6a4c34', mancha: '#3c281a', manchas: .5, relevo: .3, grao: 3, contorno: .4, lustro: .3 }, { pai: g0, em: [0, -2.98, 0] }); const o = new THREE.Object3D(), po = poeira(v, 50, '#e0f0ff', .03);
  v.ponto('antes', () => g0.localToWorld(v3(1.2, 1.1, .9))); v.ponto('gargalo', () => g0.localToWorld(v3(.34, -1, .1))); v.ponto('depois', () => g0.localToWorld(v3(.45, -2.6, .3)));
  return t => { po(t); g0.rotation.y = sin(t * .2) * .35; const c = ciclo(t, .07, .75); cai.forEach((_, i) => { const u = (c - .06 - i * .085) * 9, q = Math.min(1, max(0, u)); o.position.set(D[i].x * q, mistura(-.35, D[i].y, q * q), D[i].z * q); o.scale.setScalar(max(.001, suave(u * 3) * (1 - trecho(c, .96, 1)))); o.updateMatrix(); F.setMatrixAt(i, o.matrix); }); F.instanceMatrix.needsUpdate = true; };
};

/** Uma montanha separa a população, e cada lado vai para uma cor. */
const separadas: Lugar = v => {
  const afasta = { value: 0 }, m = criatura(v, 'montanha', 15, { em: [5, -1.4, -4.5] }, { relevo: .2, grao: 2, contorno: .12, lustro: .1, pinta: 'float neve = smoothstep(.3, .6, dot(cor, vec3(.333))); cor = mix(cor * 1.5, mix(vec3(.17, .25, .09) * (.6 + .9 * g.r), cor * .8, smoothstep(-.6, 1., vP.y + g.g)), neve);' });
  const lado = (s: number, tinta: string) => [[1.5, .95, 0], [2.75, .1, -.5], [1.35, -.65, .3], [2.6, -1.35, -.2], [1.5, -2.1, .1]].map(([x, y, z], i) => mariposa(v, false, 1.5, { em: [5 + s * (x + .35), y, z], gira: [-.25, -s * .3, s * [.3, -.2, .15, -.35, .25][i]] }, `cor = mix(cor, cor * ${tinta}, afasta);`, 'uniform float afasta;')), A = lado(-1, 'vec3(1.45, .72, .28)'), B = lado(1, 'vec3(.42, .62, .95)'); [...A, ...B].forEach(g => g.traverse(o => { const x = o as THREE.Mesh; if (x.isMesh) (x.material as THREE.ShaderMaterial).uniforms.afasta = afasta; }));
  const po = poeira(v, 60, '#e8f0ff', .035); v.ponto('oeste', A[0]); v.ponto('leste', B[1]); v.ponto('morro', () => v3(5, 1.1, -3));
  return t => { po(t); const c = ciclo(t, .055, .72), alto = trecho(c, .06, .32) * (1 - trecho(c, .94, 1)); m.scale.y = mistura(.12, 1.25, alto); m.position.y = -3.2 + 1.8 * m.scale.y; afasta.value = trecho(c, .36, .66) * (1 - trecho(c, .94, 1)); [...A, ...B].forEach((g, i) => { g.scale.x = .82 + .18 * cos(t * 2.4 + i * 1.3); g.position.y += sin(t * .8 + i) * .0006; }); };
};

export const mecanismosDaEvolucao: Mergulho = {
  id: 'summary-biologia-mecanismos-da-evolucao-biologica', materia: 'biologia', nome: 'O que faz uma população mudar', orgaos: ['mariposa', 'mariposa-escura', 'tronco', 'montanha'],
  atos: [
    { trilho: 'População', quando: 'Numa geração qualquer', onde: 'Entre cem indivíduos', titulo: ['Conte os alelos,', 'não os bichos.'], tom: 'linfa', lugar: populacao, dura: 14,
      texto: 'Cada bolha é um indivíduo com dois alelos. No conjunto, 60% são laranja e 40% são azuis. Evoluir é mudar essa proporção de uma geração para outra. Se nada agir sobre ela, vale o equilíbrio de Hardy-Weinberg: p² + 2pq + q² = 1. Aqui, 36 laranja puros, 48 mistos e 16 azuis puros.',
      gancho: 'De onde sai um alelo novo?', planos: vista(17, 13.5, 11.8, [4.9, -.6, 0]), retrato: .82,
      rotulos: [{ t: 'AA: p² = 36%', em: 'doisA', d: 4.6, nota: 'p é a frequência do alelo A. Com p = 0,6, p² dá 0,36.' }, { t: 'Aa: 2pq = 48%', em: 'misto', d: 4.6, nota: 'Portadores: 2 × 0,6 × 0,4 = 0,48. É aqui que o alelo recessivo se esconde.' }, { t: 'aa: q² = 16%', em: 'doisa', d: 4.6, nota: 'Só estes mostram o caráter recessivo. A raiz de 0,16 dá q = 0,4.' }],
      previsao: { pergunta: '16% têm a doença recessiva. E portadores?', opcoes: ['Também 16%', '48%'], certa: 1, porque: 'q² = 0,16, então q = 0,4 e p = 0,6. Portadores são 2pq = 0,48, o triplo dos afetados.' } },
    { trilho: 'Mutação', quando: 'Ao copiar o DNA', onde: 'Num trecho de DNA', titulo: ['A única fonte', 'do novo.'], tom: 'nucleo', lugar: mutacao, dura: 12,
      texto: 'Uma letra trocada pode criar um alelo que não existia. Só a mutação faz isso. Ela acontece ao acaso, sem ligação com o que o organismo precisa. A maioria é neutra ou prejudicial, e umas poucas ajudam naquele ambiente.',
      gancho: 'E como a novidade se espalha?', planos: vista(15, 12, 10.5, [4.8, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Letra trocada', em: 'troca', d: 4.4, nota: 'Mutação gênica. Para passar aos filhos, precisa estar na linhagem dos gametas.' }, { t: 'Vizinhança intacta', em: 'fita', d: 4.4, nota: 'A troca não mira um gene útil: ela pode cair em qualquer ponto do DNA.' }] },
    { trilho: 'Recombinação', quando: 'Na meiose', onde: 'Entre quatro cromátides', titulo: ['Embaralhar', 'não é criar.'], tom: 'nucleo', lugar: embaralha, dura: 12,
      texto: 'Na meiose, os homólogos trocam pedaços e depois se separam ao acaso. A fecundação junta dois gametas quaisquer. Nenhum alelo novo aparece, mas as combinações se multiplicam: só a separação dos 23 pares humanos já dá mais de 8 milhões de gametas possíveis.',
      gancho: 'Quem escolhe entre tanta variedade?', planos: vista(16, 13, 11.2, [4.9, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Sem troca', em: 'igual', d: 4.6, nota: 'Esta cromátide ficou como veio de um dos genitores.' }, { t: 'Ponta trocada', em: 'trocada', d: 4.6, nota: 'Permutação, na prófase I: combinação inédita feita de alelos antigos.' }, { t: 'A outra metade', em: 'trocada2', d: 4.6, nota: 'O pedaço que saiu de uma foi parar na outra. Nada se perdeu.' }] },
    { trilho: 'Seleção', quando: 'Inglaterra, século XIX', onde: 'Num tronco com líquen e fuligem', titulo: ['O tronco mudou,', 'a mariposa não.'], tom: 'linfa', lugar: tronco, dura: 16,
      texto: 'A mariposa Biston betularia tem forma clara e forma escura. No tronco com líquen, a clara se disfarça e as aves comem a escura. A fuligem das fábricas mata o líquen e escurece a casca: agora é a clara que aparece. Nenhuma mudou de cor. Mudou quem sobrevive, e a forma escura virou maioria.',
      gancho: 'A seleção sempre empurra para um lado?', planos: vista(16, 12.5, 11, [5, -.3, 0]), retrato: .82,
      rotulos: [{ t: 'Forma clara', em: 'clara', d: 4.8, nota: 'Era a mais comum antes das fábricas. Com o ar mais limpo, voltou a ser.' }, { t: 'Forma escura', em: 'escura', d: 4.8, nota: 'Já existia, rara, antes da poluição. Veio de uma mutação antiga.' }],
      previsao: { pergunta: 'A fuligem escureceu as mariposas?', opcoes: ['Sim, tingiu as asas', 'Não, só selecionou'], certa: 1, porque: 'A cor está no gene. A fuligem mudou o fundo, e as aves passaram a comer mais as claras.' } },
    { trilho: 'Três formas', quando: 'Ao longo das gerações', onde: 'Em três populações, da clara à escura', titulo: ['Anda, aperta', 'ou se parte.'], tom: 'bancada', lugar: curvas, dura: 14,
      texto: 'Cada bolinha é um indivíduo, arrumado do mais claro ao mais escuro. O fio mostra a população no começo. Em cima, a seleção direcional leva todos para um extremo. No meio, a estabilizadora favorece o tipo médio. Embaixo, a disruptiva favorece os dois extremos.',
      gancho: 'E quando ninguém escolhe?', planos: vista(17, 13.8, 12, [4.9, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'Direcional', em: 'direcional', d: 5, nota: 'A média muda de lugar. É o caso da mariposa e o da bactéria resistente.' }, { t: 'Estabilizadora', em: 'estabiliza', d: 5, nota: 'A média fica e os extremos diminuem, como no peso dos bebês ao nascer.' }, { t: 'Disruptiva', em: 'disruptiva', d: 5, nota: 'O tipo médio perde. Pode ser o começo de duas espécies.' }] },
    { trilho: 'Deriva', quando: 'Depois de uma catástrofe', onde: 'Numa garrafa de gargalo estreito', titulo: ['Passou quem', 'passou.'], tom: 'bancada', lugar: gargalo, dura: 14,
      texto: 'Em cima, três cores em partes parecidas. Pelo gargalo passaram só seis, quase todas azuis. Não eram melhores: foi sorteio. Isso é deriva genética, que pesa muito em populações pequenas. Quando poucos sobrevivem, é o efeito gargalo. Quando poucos partem e colonizam outro lugar, é o efeito fundador.',
      gancho: 'E se o grupo se dividir?', planos: vista(17.5, 14, 12.4, [5, -.4, 0]), retrato: .82,
      rotulos: [{ t: 'População original', em: 'antes', d: 5, nota: 'Muita variedade: os três alelos aparecem em quantidade parecida.' }, { t: 'Gargalo', em: 'gargalo', d: 5, nota: 'Incêndio, caça, epidemia: sobra pouca gente, e sem critério de aptidão.' }, { t: 'Quem sobrou', em: 'depois', d: 5, nota: 'O verde sumiu para sempre, a não ser por nova mutação ou por migração.' }] },
    { trilho: 'Isolamento', quando: 'Por milhares de gerações', onde: 'Dos dois lados de uma montanha', titulo: ['Uma espécie', 'vira duas.'], tom: 'tempestade', lugar: separadas, dura: 15,
      texto: 'O fluxo de genes mantinha o grupo parecido. Com a barreira, cada lado acumula as próprias mutações e a própria seleção. Se um dia se reencontrarem e não tiverem mais descendentes férteis, já são duas espécies.',
      gancho: '', planos: vista(17.5, 14, 12.2, [5, -.6, 0]), retrato: .78,
      rotulos: [{ t: 'População do oeste', em: 'oeste', d: 5, nota: 'Sem migração, o que surge aqui não chega ao outro lado.' }, { t: 'População do leste', em: 'leste', d: 5, nota: 'O ambiente é outro, então a seleção também é outra.' }, { t: 'Barreira', em: 'morro', d: 5.6, nota: 'Isolamento geográfico. O que define espécie nova é o isolamento reprodutivo.' }] },
  ],
  fecho: 'A mutação cria, a recombinação embaralha, a seleção filtra e a deriva sorteia. Só a seleção produz adaptação.',
};
