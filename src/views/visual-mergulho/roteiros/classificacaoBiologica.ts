import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3, type Vivo } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import type { NomeDoOrgao } from '../orgaos';
import { bosque, bruma, raiz } from '../pecasEcologia';
import { alturas, LENHO, ramos, type No } from '../pecasZoologia';

const { sin, cos, PI } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

const nome: Lugar = v => {
  const Y = -5; chao(v, Y, '#3a5a2a', '#1e3216'); const A = bosque(v, 'arvore', 7, [[1, -4, 1, 0], [4, -5.5, 1.1, 2], [8, -4.6, 1, 4], [11, -6, 1.1, 1], [6, -9, 1.2, 3], [-2, -7, 1.2, 5]], Y, { cor: '#b4d880', contorno: .2 }, .08), D = 5.6;
  const ar = v.grupoVazio({ em: [6.3, -1.1, .3], gira: [0, -.35, 0] }); ar.add(criatura(v, 'arara', D, {}, { contorno: .4, relevo: .06, pinta: `if (vP.y < ${(-.165 * D).toFixed(3)} && length(vP.xz - vec2(${(-.015 * D).toFixed(3)}, ${(.046 * D).toFixed(3)})) < ${(.19 * D).toFixed(3)}) discard; cor = pow(cor, vec3(.85)) * 1.12;` })); raiz(v, [v3(13, -2.5, -.4), v3(9.4, -1.75, .35), v3(6.4, -1.36, .55), v3(2.4, -1.15, .3)], .52, .16, { cor: '#8a7460', mancha: '#3e3026', manchas: .8, relevo: 1, grao: 1.8, contorno: .3, borda: '#f0dcc0', lustro: .05 }, 60, 18);
  const F = bosque(v, 'arbusto', 1.8, [[9.8, .2, 1, 0], [3, .1, .7, 2]], -2.4, { cor: '#a8d468' }), po = poeira(v, 50, '#f4ffd8', .02); bruma(v, Y, -1.8, '#dceed8', .16, [-12, -8]);
  v.ponto('genero', () => v3(5.5, .75, .8)); v.ponto('especie', () => v3(7.2, -.75, .9)); return t => { po(t); A.passo(t); F.passo(t); ar.rotation.y = -.35 + .06 * sin(t * .6); };
};

/** Conjuntos dentro de conjuntos: cada bolha é uma categoria, e a de fora contém tudo o que há nas de dentro. */
const caixas: Lugar = v => {
  const B = [[3.95, -2, 1.3, 1, '#ffb45a'], [4.7, -1.65, 2.15, 1.5, '#ffe07a'], [5.35, -1.35, 2.9, 1.95, '#7ae0b0'], [6.05, -1.15, 3.65, 2.3, '#7ab8ff']] as const, C = B.map(([x, y, rx, ry, cor], i) => v.casca(bola(1, 70), { cor, opaco: .5, relevo: .02, grao: .8, contorno: 0, onda: .02, pinta: 'float f = pow(1. - abs(nv), 3.4); alfa = .025 + .75 * f; aceso += .25 + .9 * f;' }, { em: [x, y, -.2 - i * .25], escala: [rx, ry, .9 + i * .35] })); C.forEach((c, i) => { c.renderOrder = 3 + i; });
  const Q: readonly (readonly [NomeDoOrgao, number, number, number, number, number])[] = [['gata', 1.5, 3.45, -1.95, .1, -.35], ['labrador', 1.6, 4.5, -2.05, 0, -.4], ['capivara', 1.6, 5.95, -1.8, .1, .5], ['coelho', 1.2, 4.7, -.75, .1, -.5], ['tucano', 1.9, 5.75, -.05, .1, .7], ['peixe', 1.6, 7.25, -1.3, .2, -.4], ['libelula', 2, 8.1, -.1, .1, .5], ['caranguejo', 1.45, 8.6, -1.6, .2, 0]], G = Q.map(([n, D, x, y, z, a], i) => { const g = v.grupoVazio({ em: [x, y, z], gira: [n === 'libelula' ? .7 : .12, a, 0] }); g.add(criatura(v, n, D, {}, { contorno: .45, ...(n === 'gata' ? { cor: '#ffd0a0', pinta: 'cor = pow(cor, vec3(.75)) * 1.3;' } : {}) })); return { g, a, y, i }; }), po = poeira(v, 80, '#dfe8ff', .02);
  v.ponto('ordem', () => v3(3.6, -1.05, .4)); v.ponto('classe', () => v3(3.9, -.2, .4)); v.ponto('filo', () => v3(5, .55, .4)); v.ponto('reino', () => v3(7.4, .95, .4)); return t => { po(t); G.forEach(({ g, a, y, i }) => { g.rotation.y = a + .16 * sin(t * .4 + i); g.position.y = y + .04 * sin(t * .8 + i * 2); }); };
};

/** O mesmo osso, a mesma cor: laranja o úmero, azul o antebraço, verde a mão. */
const OSSOS = 'vec3 A = vec3(1., .55, .16), B = vec3(.2, .55, 1.), M = vec3(.35, .85, .38);';
const homologia: Lugar = v => {
  const D = 6.6, d = D.toFixed(2), g = v.grupoVazio({ em: [6.4, -.5, -.3], gira: [.1, 0, 0] }); g.add(criatura(v, 'esqueleto-morcego', D, {}, { relevo: .1, grao: 4, contorno: .5, lustro: .3, luz: .08, pinta: `${OSSOS} vec3 m = vP / ${d}; float s = abs(m.x); vec3 osso = vec3(.95, .9, .8); float asa = step(.052, s) * step(-.012, m.y + s * .02); vec3 k = mix(A, B, smoothstep(.118, .128, s)); k = mix(k, M, smoothstep(.252, .262, s)); asa = max(asa, step(.2, s)); cor = mix(osso, k * (.75 + .3 * osso), asa);` }));
  const h = v.grupoVazio({ em: [3.75, -1.6, .9], gira: [0, .2, 0] }); h.add(criatura(v, 'braco-humano', 3, {}, { relevo: .1, grao: 4, contorno: .5, lustro: .3, luz: .08, pinta: `${OSSOS} float y = vP.y / 3.; vec3 osso = vec3(.95, .9, .8); vec3 k = mix(M, B, smoothstep(-.245, -.235, y)); k = mix(k, A, smoothstep(.075, .085, y)); cor = k * (.75 + .3 * osso);` })); const po = poeira(v, 60, '#ffe8c0', .025);
  v.ponto('umero', () => v3(5.85, .05, .2)); v.ponto('antebraco', () => v3(5.25, .4, .2)); v.ponto('mao', () => v3(8.5, .15, .2)); return t => { po(t); g.rotation.z = .05 * sin(t * .5); g.position.y = -.5 + .06 * sin(t * .9); h.rotation.y = .2 + .25 * sin(t * .35); };
};

const analogia: Lugar = v => {
  const L = v.grupoVazio({ em: [4.35, -1.75, .9], gira: [.85, .5, .1] }); L.add(criatura(v, 'libelula', 3.2, {}, { contorno: .6, lustro: .7, pinta: 'cor = pow(cor, vec3(.7)) * 1.35;' })); const A = v.grupoVazio({ em: [6.1, -.35, -.6], gira: [.1, .35, 0] }); A.add(criatura(v, 'beija-flor', 4, {}, { contorno: .5, lustro: .6, pinta: 'cor = pow(cor, vec3(.85)) * 1.2;' })); const M = v.grupoVazio({ em: [7.8, -1.9, .3], gira: [.15, PI / 2 - .35, 0] }); M.add(criatura(v, 'morcego', 3.5, {}, { contorno: .4, lustro: .2, pinta: 'float n = dot(cor, vec3(.34)); cor = mix(vec3(.1, .055, .04), vec3(.62, .36, .25), smoothstep(.04, .6, n));' })); const po = poeira(v, 90, '#fff4d8', .02);
  v.ponto('inseto', () => v3(4.3, -1.05, 1.2)); v.ponto('ave', () => v3(7, .3, -.4)); v.ponto('mamifero', () => v3(8.2, -1.3, .5)); return t => { po(t); L.position.y = -1.75 + .1 * sin(t * 1.3); L.rotation.z = .1 + .05 * sin(t * 2.1); A.position.y = -.35 + .1 * sin(t * .6); A.rotation.z = .08 * sin(t * .5); M.position.y = -1.9 + .1 * sin(t * .9 + 1); M.rotation.z = .08 * sin(t * .8); };
};

type Bicho = readonly [NomeDoOrgao, number, number];
const XF = 7;
/** Árvore de parentesco com bichos nas pontas. `ordem(t)` dá a fileira de cada folha. */
function cladograma(v: Vivo, bichos: readonly Bicho[], nos: readonly No[], fila: (i: number, t: number) => number, alto = .6, topo = .08) {
  const pares: [number, number][] = nos.flatMap((n, i) => (n.filhos ?? []).map(f => [i, f] as [number, number])), R = ramos(v, pares.length + 1), P = nos.map(() => v3()), raizP = v3(), bol = v.muitas(bola(1, 14), { cor: '#ff9a3a', luz: .5, relevo: .05, contorno: .9, borda: '#ffe8c0' }, nos.length, () => {}), q = new THREE.Object3D();
  const G = bichos.map(([n, D, a], i) => { const g = v.grupoVazio({ gira: [.1, a, 0] }); g.add(criatura(v, n, D, {}, { contorno: .45 })); return { g, a, i }; });
  const passo = (t: number) => { const y = alturas(nos, i => topo - alto * fila(i, t)); nos.forEach((n, i) => { P[i].set(n.x, y[i], n.z ?? 0); q.position.copy(P[i]); q.scale.setScalar(n.filhos ? .105 : .05); q.updateMatrix(); bol.setMatrixAt(i, q.matrix); }); bol.instanceMatrix.needsUpdate = true; const r = nos.length - 1; raizP.copy(P[r]).x -= .7; R(i => i < pares.length ? [P[pares[i][0]], P[pares[i][1]], .062, .042] : [raizP, P[r], .075, .062]); G.forEach(({ g, a }, i) => { g.position.set(P[i].x + 1.05, P[i].y, P[i].z + .1); g.rotation.y = a + .12 * sin(t * .5 + i); }); };
  return { passo, P };
}
const arvore: Lugar = v => {
  const nos: No[] = [{ x: XF }, { x: XF }, { x: XF }, { x: XF }, { x: XF }, { x: XF }, { x: 6.15, filhos: [0, 1] }, { x: 5.4, filhos: [6, 2] }, { x: 4.6, filhos: [7, 3] }, { x: 3.7, filhos: [8, 4] }, { x: 2.9, filhos: [9, 5] }], ANTES = [0, 1, 2, 3, 4, 5], DEPOIS = [3, 2, 1, 4, 0, 5];
  const T = cladograma(v, [['beija-flor', 1.7, .2], ['jacare', 2, .3], ['lagarto', 2, .3], ['capivara', 1.25, .4], ['perereca', 1.15, .4], ['cacao', 1.8, .3]], nos, (i, t) => { const c = ciclo(t, .05, .1), k = trecho(c, .35, .5) * (1 - trecho(c, .85, 1)); return mistura(ANTES[i], DEPOIS[i], k * k * (3 - 2 * k)); }), po = poeira(v, 70, '#dff0ff', .02);
  v.ponto('no', () => T.P[6].clone()); v.ponto('raiz', () => T.P[10].clone()); v.ponto('cobra', () => T.P[9].clone()); return t => { po(t); T.passo(t); };
};
const repteis: Lugar = v => {
  const nos: No[] = [{ x: XF }, { x: XF }, { x: XF }, { x: XF }, { x: XF }, { x: 6.1, filhos: [0, 1] }, { x: 5.2, filhos: [5, 2] }, { x: 4.35, filhos: [6, 3] }, { x: 3.2, filhos: [7, 4] }];
  const T = cladograma(v, [['beija-flor', 2, .2], ['jacare', 2.2, .3], ['lagarto', 2.2, .3], ['cagado', 1.7, .4], ['capivara', 1.5, .4]], nos, i => i, .67, -.16), vai = { value: 0 }, po = poeira(v, 70, '#dff0ff', .02);
  const env = v.casca(new THREE.BoxGeometry(2, 2, 2, 60, 60, 24), { cor: '#ff7a5a', opaco: .5, relevo: 0, grao: .6, contorno: 0, uniforms: { vai }, forma: 'vec3 forma(vec3 p) { float n = 4.5; vec3 a = pow(abs(p), vec3(n)); return p / pow(a.x + a.y + a.z, 1. / n); }', cabeca: 'uniform float vai;', pinta: 'cor = mix(vec3(1., .42, .25), vec3(.3, .95, .55), vai); float f = pow(1. - abs(nv), 4.); alfa = .05 + .6 * f; aceso += .2 + .8 * f;' }); env.frustumCulled = false; env.renderOrder = 8;
  v.ponto('ave', () => v3(7.9, .32, .4)); v.ponto('grupo', () => v3(5.5, mistura(-.46, .4, vai.value), .8)); v.ponto('ancestral', () => T.P[7].clone()); return t => { po(t); T.passo(t); const c = ciclo(t, .05, .2), k = trecho(c, .4, .55) * (1 - trecho(c, .9, 1)); vai.value = k; const alto = mistura(-.5, .42, k), base = -2.42; env.position.set(6.45, (alto + base) / 2, .1); env.scale.set(2.65, (alto - base) / 2, .75); };
};

/** Três domínios: a arqueia parece bactéria, mas o ramo dela sai junto do nosso. */
const dominios: Lugar = v => {
  const Yb = -2.68, Ya = -1.5, Ye = -.12, X = 6.6, R = ramos(v, 5, { ...LENHO, cor: '#9ad8ff', mancha: '#4a8ac8', borda: '#ffffff' }), raizP = v3(2.5, -1.7, 0), n1 = v3(3.5, -1.75, 0), n2 = v3(4.8, -.7, 0), b = v3(X - .8, Yb, 0), a = v3(X - .8, Ya, 0), e = v3(X - .8, Ye, 0);
  const cel = (y: number, cor: string, borda: string, lobo: boolean) => { const g = v.grupoVazio({ em: [X + .75, y, 0] }); v.casca(lobo ? bola(.66, 60) : new THREE.CapsuleGeometry(.36, .95, 20, 40).rotateZ(PI / 2) as THREE.BufferGeometry, { cor, opaco: .3, relevo: .12, grao: 2.4, contorno: 1.3, borda, afina: 1.6, lustro: .7, ...(lobo ? { forma: 'vec3 forma(vec3 p) { return p * (.86 + .34 * texture(ruido, normalize(p) * .5).r) + normalize(p) * .015 * sin(tempo + p.x * 6.); }' } : {}) }, { pai: g, ordem: 4 }); const dna = Array.from({ length: 80 }, (_, i) => { const u = i / 79 * PI * 2, s = lobo ? .34 : .42; return v3(cos(u) * s * (1 + .3 * sin(u * 5)), sin(u) * s * .42 * (1 + .4 * cos(u * 7)), .12 * sin(u * 4)); }); v.tubo(dna, .03, { cor: '#ffd84a', luz: .5, relevo: .1, contorno: .6 }, { pai: g }, 200, 8); return g; };
  const Gb = cel(Yb, '#5ad07a', '#d8ffe0', false), Ga = cel(Ya, '#ff7a9a', '#ffe0ea', true), Ge = v.grupoVazio({ em: [X + .95, Ye, 0], escala: .9 }); v.casca(bola(.86, 70), { cor: '#6ab4ff', opaco: .14, relevo: .06, grao: 1, contorno: 1.4, borda: '#e0f2ff', afina: 2, onda: .03 }, { pai: Ge, ordem: 5 }); v.malha(bola(.36, 40), { cor: '#a86ae8', mancha: '#5a2a9a', manchas: .6, relevo: .3, grao: 3, contorno: .9, borda: '#ecd8ff', luz: .16 }, { em: [.05, .02, 0], pai: Ge }); v.muitas(new THREE.CapsuleGeometry(.055, .13, 6, 12), { cor: '#ff9a4a', relevo: .3, grao: 5, contorno: .7, luz: .12 }, 22, (i, o) => { const u = i * 2.4; o.position.set(cos(u) * .58, sin(u) * .56, .3 * sin(i * 1.7)); o.rotation.set(i, i * 2, i * 1.3); }, { pai: Ge });
  const fl = Array.from({ length: 3 }, (_, k) => { const m = v.tubo(Array.from({ length: 24 }, (_, i) => v3(i * .055, .07 * sin(i * .75 + k * 2), .07 * cos(i * .75 + k))), .014, { cor: '#b8f0c8', contorno: .8, relevo: 0 }, { em: [.8, (k - 1) * .14, 0], pai: Gb }, 90, 6); return m; }), po = poeira(v, 80, '#d8ecff', .02);
  v.ponto('bac', () => v3(X + .5, Yb + .4, .3)); v.ponto('arq', () => v3(X + .5, Ya + .55, .3)); v.ponto('euc', () => v3(X + .6, Ye + .8, .3)); v.ponto('nosso', () => n2.clone()); return t => { po(t); R(i => ([[raizP, n1, .08, .07], [n1, b, .065, .05], [n1, n2, .065, .06], [n2, a, .055, .045], [n2, e, .055, .045]] as const)[i]); Ga.rotation.set(.2 * sin(t * .4), t * .15, 0); Ge.rotation.y = t * .12; Gb.rotation.x = .15 * sin(t * .5); fl.forEach((m, i) => { m.rotation.x = t * 3 + i; }); };
};


export const classificacaoBiologica: Mergulho = {
  id: 'summary-biologia-classificacao-biologica-nomenclatura-cientifica-e-nocoes-de-sistematica-filogenetica', materia: 'biologia', nome: 'Quem é parente de quem', orgaos: ['arara', 'arvore', 'arbusto', 'gata', 'labrador', 'capivara', 'coelho', 'tucano', 'peixe', 'libelula', 'caranguejo', 'esqueleto-morcego', 'braco-humano', 'beija-flor', 'morcego', 'jacare', 'lagarto', 'perereca', 'cacao', 'cagado'],
  atos: [
    { trilho: 'O nome', quando: 'Desde 1758', onde: 'Num galho da floresta', titulo: ['Um bicho,', 'muitos apelidos.'], tom: 'mata', lugar: nome, dura: 13,
      texto: 'Aqui é canindé. Em outro estado é arara-de-barriga-amarela, e em inglês o nome é outro. Para que todos falem do mesmo animal, Lineu propôs um nome em latim com duas palavras: Ara ararauna. O gênero vem com maiúscula, a segunda palavra com minúscula, e as duas em itálico.',
      gancho: 'E como esses nomes se organizam?', planos: vista(15.5, 12.4, 10.6, [5.2, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'Gênero: Ara', em: 'genero', d: 4, nota: 'Pode aparecer sozinho. Depois da primeira vez, abrevia-se: A. ararauna.' }, { t: 'Epíteto: ararauna', em: 'especie', d: 4, nota: 'Nunca aparece sozinho. À mão, os dois nomes são sublinhados.' }] },
    { trilho: 'Categorias', quando: 'Do geral ao específico', onde: 'Dentro do reino Animal', titulo: ['Caixas', 'dentro de caixas.'], tom: 'profundo', lugar: caixas, dura: 14,
      texto: 'Reino, filo, classe, ordem, família, gênero e espécie: cada categoria cabe dentro da anterior. Gato e cachorro dividem a mesma ordem. Com a capivara, só a classe dos mamíferos. Com o tucano, só o filo. Quanto menor a caixa em comum, mais próximo o parentesco.',
      gancho: 'Que semelhança prova parentesco?', planos: vista(16, 12.8, 10.9, [5.3, -.8, 0]), retrato: .74,
      rotulos: [{ t: 'Ordem Carnívora', em: 'ordem', d: 4, nota: 'Gato e cachorro. As famílias já são diferentes: felídeos e canídeos.' }, { t: 'Classe Mamíferos', em: 'classe', d: 4.2, nota: 'Entram capivara e coelho: pelos e glândulas mamárias.' }, { t: 'Filo Cordados', em: 'filo', d: 4.4, nota: 'Entram ave e peixe: todos têm notocorda em alguma fase da vida.' }, { t: 'Reino Animal', em: 'reino', d: 4.8, nota: 'Entram os sem coluna, como libélula e caranguejo.' }],
      previsao: { pergunta: 'Dois animais do mesmo gênero também são:', opcoes: ['Da mesma família', 'Da mesma espécie'], certa: 0, porque: 'A caixa menor está dentro da maior. O contrário não vale: a família tem vários gêneros.' } },
    { trilho: 'Homologia', quando: 'Um braço, duas histórias', onde: 'Num esqueleto de morcego', titulo: ['Por dentro da asa', 'há uma mão.'], tom: 'nucleo', lugar: homologia, dura: 14,
      texto: 'Compare as cores: um osso até o cotovelo, dois no antebraço e, depois, os da mão. O morcego voa com dedos compridos e você segura o lápis com os seus. A função mudou, mas o plano e a origem embrionária são os mesmos. São órgãos homólogos, e indicam ancestral comum.',
      gancho: 'E a asa de uma libélula?', planos: vista(16, 12.8, 10.9, [5.4, -.6, 0]), retrato: .74,
      rotulos: [{ t: 'Úmero', em: 'umero', d: 4, nota: 'Um osso só, do ombro ao cotovelo. Em laranja nos dois.' }, { t: 'Antebraço', em: 'antebraco', d: 4, nota: 'Rádio e ulna. No morcego, a ulna é bem reduzida.' }, { t: 'Dedos', em: 'mao', d: 4.4, nota: 'Metacarpos e falanges muito alongados, que esticam a membrana da asa.' }] },
    { trilho: 'Analogia', quando: 'Três origens diferentes', onde: 'No ar', titulo: ['Voar não faz', 'parente.'], tom: 'citosol', lugar: analogia, dura: 13,
      texto: 'A asa da libélula é uma lâmina da casca do corpo, sem osso nenhum. A da ave é um braço com penas. Mesma função, origens distintas: são análogas, fruto de convergência. E atenção: morcego e ave têm braços homólogos, mas cada um virou asa por conta própria.',
      gancho: 'Como se desenha o parentesco?', planos: vista(16.5, 13.2, 11.2, [5.4, -.7, 0]), retrato: .74,
      rotulos: [{ t: 'Asa de inseto', em: 'inseto', d: 4, nota: 'Quitina e nervuras. Análoga às outras duas.' }, { t: 'Asa de ave', em: 'ave', d: 5, nota: 'Superfície de penas presas ao braço e à mão reduzida.' }, { t: 'Asa de morcego', em: 'mamifero', d: 4, nota: 'Pele esticada entre os dedos. Como asa, surgiu à parte das aves.' }],
      previsao: { pergunta: 'Asa de morcego e asa de ave são:', opcoes: ['Homólogas como braço, análogas como asa', 'Sem nenhuma relação'], certa: 0, porque: 'O ancestral comum já tinha o membro anterior, mas não voava.' } },
    { trilho: 'Cladograma', quando: 'Do ancestral até hoje', onde: 'Numa árvore de parentesco', titulo: ['Leia os nós,', 'não a vizinhança.'], tom: 'profundo', lugar: arvore, dura: 16,
      texto: 'Cada bolinha é um ancestral comum. Repare que os ramos giram e os bichos trocam de lugar, mas quem se liga a quem não muda. O jacaré divide com o beija-flor um ancestral mais recente do que com o lagarto. Logo, é mais parente da ave, por mais estranho que pareça.',
      gancho: 'Então o que são os répteis?', planos: vista(16, 12.8, 10.9, [5.4, -.9, 0]), retrato: .74,
      rotulos: [{ t: 'Ancestral mais recente', em: 'no', d: 4.2, nota: 'De jacarés e aves. Uma novidade herdada daqui é uma sinapomorfia.' }, { t: 'Nó dos tetrápodes', em: 'cobra', d: 4.2, nota: 'Daqui para a frente, todos descendem de um animal de quatro patas.' }, { t: 'Raiz', em: 'raiz', d: 4.2, nota: 'O ancestral de todos os seis. Nenhum bicho atual é ancestral de outro.' }] },
    { trilho: 'Grupos naturais', quando: 'Na revisão da árvore', onde: 'No ramo dos répteis', titulo: ['O grupo que', 'esqueceu alguém.'], tom: 'profundo', lugar: repteis, dura: 16,
      texto: 'Tartaruga, lagarto e jacaré formam os répteis tradicionais. Só que a ave nasce do mesmo ancestral e ficou de fora: é um grupo parafilético. Incluída a ave, ele reúne o ancestral e todos os descendentes, e passa a ser monofilético. Só esse tipo de grupo é natural.',
      gancho: 'E lá na base da vida?', planos: vista(16, 12.8, 10.9, [5.4, -.9, 0]), retrato: .74,
      rotulos: [{ t: 'Ave', em: 'ave', d: 4.2, nota: 'Descende de dinossauros terópodes, que estão dentro dos répteis.' }, { t: 'Limite do grupo', em: 'grupo', d: 4.4, nota: 'Vermelho: parafilético. Verde: monofilético, com todos os descendentes.' }, { t: 'Ancestral comum', em: 'ancestral', d: 4.2, nota: 'Polifilético seria juntar ramos sem este nó, como aves e morcegos.' }],
      previsao: { pergunta: 'Grupo com o ancestral e todos os descendentes:', opcoes: ['Monofilético', 'Parafilético'], certa: 0, porque: 'Parafilético deixa algum descendente de fora, como os répteis sem as aves.' } },
    { trilho: 'Três domínios', quando: 'Com o DNA na mão', onde: 'Perto da raiz da vida', titulo: ['A semelhança', 'engana de novo.'], tom: 'profundo', lugar: dominios, dura: 14,
      texto: 'Bactérias e arqueias não têm núcleo e se parecem ao microscópio. O DNA conta outra história: as arqueias são mais próximas de nós. Procarionte descreve uma célula, não um grupo natural.',
      gancho: '', planos: vista(15.5, 12.4, 10.6, [5.2, -.9, 0]), retrato: .74,
      rotulos: [{ t: 'Bacteria', em: 'bac', d: 4, nota: 'Sem núcleo e com parede de peptidoglicano.' }, { t: 'Archaea', em: 'arq', d: 4, nota: 'Também sem núcleo, mas copia o DNA com proteínas parecidas com as nossas.' }, { t: 'Eukarya', em: 'euc', d: 4, nota: 'Com núcleo: animais, plantas, fungos e protozoários.' }, { t: 'Ancestral só deles', em: 'nosso', d: 4.2, nota: 'Comum a arqueias e eucariontes, e não às bactérias.' }] },
  ],
  fecho: 'Parentesco se lê pelo ancestral comum. Homologia aproxima, analogia engana, e grupo natural não esquece nenhum descendente.',
};
