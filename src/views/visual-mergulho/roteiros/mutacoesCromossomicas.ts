import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola, corpoCelular, vesiculas } from '../pecasCelula';
import { cromossomoDeFaixas, formaDeCromossomo, PELE_CROMO } from '../pecasCromossomo';
import { nuvem, passeio } from '../pecasMembrana';
import { espermas, ovocito } from '../pecasReproducao';

const { sin, cos, PI } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;
const A = '#e8564c', B = '#f0a83c', C = '#5cc07c', D = '#4a9ce8', E = '#a878e0', FORA = '#f078c0';

/** As cinco letras do mesmo cromossomo, em cinco versões. */
const pecas: Lugar = v => {
  const base = v.grupoVazio({ em: [4, -.1, 0], escala: .95 }), normal = cromossomoDeFaixas(v, 1.35, 1.75, [[.2, A], [.4, B], [.6, C], [.8, D], [1, E]], { pai: base, em: [-3.6, .2, .6], escala: 1.12 });
  const del = cromossomoDeFaixas(v, 1.35, 1.12, [[.25, B], [.5, C], [.75, D], [1, E]], { pai: base, em: [-1.35, .1, 0] }), dup = cromossomoDeFaixas(v, 1.35, 2.35, [[.167, A], [.333, B], [.5, B], [.667, C], [.833, D], [1, E]], { pai: base, em: [.45, .1, 0] }), inv = cromossomoDeFaixas(v, 1.35, 1.75, [[.2, A], [.4, C], [.6, B], [.8, D], [1, E]], { pai: base, em: [2.25, .1, 0] }), tra = cromossomoDeFaixas(v, 1.35, 1.75, [[.4, FORA], [.6, C], [.8, D], [1, E]], { pai: base, em: [4.05, .1, 0] });
  const solto = cromossomoDeFaixas(v, .18, .2, [[1, A]], { pai: base, em: [-1.35, -2.5, .3], gira: [0, 0, .7] }), todos = [normal, del, dup, inv, tra]; v.multidao(['#8d6fc8', '#5c98e8'], 50, 10, 24, .25); const poe = (n: string, m: THREE.Object3D, y: number) => v.ponto(n, () => m.localToWorld(v3(0, y, .3))); poe('del', del, 1.5); poe('dup', dup, -2.2); poe('inv', inv, 1.5); poe('tra', tra, -1.7);
  return t => { todos.forEach((m, i) => { m.rotation.y = sin(t * .4 + i) * .3; m.position.y = .15 + sin(t * .6 + i * 1.3) * .06; }); solto.position.y = -2.4 + sin(t * .5) * .15; solto.rotation.z = .7 + t * .1; };
};

/** Um par não se separa: um gameta fica com dois, o outro com nenhum. */
const falha: Lugar = v => {
  const g = v.grupoVazio({ em: [4.5, -.1, 0], gira: [.06, -.1, 0], escala: .92 }), R = 3.3, corpo = corpoCelular(v, R, { cor: '#b98a6a', borda: '#ffd8b0' }); g.add(corpo); g.add(vesiculas(v, 60, () => { const d = v.naEsfera(v.entre(1.8, 2.8)); return v3(d.x * 1.3, d.y, -Math.abs(d.z)); }, ['#7fb8c9', '#d98f70', '#f0c27a'], .1));
  const tam: [number, number][] = [[.85, 1.05], [.62, .7], [.32, .42]], cr = tam.flatMap(([a, b], i) => [0, 1].map(k => ({ i, k, m: v.malha(formaDeCromossomo(a, b, 2, .13), { ...PELE_CROMO, cor: k ? '#4a94e8' : '#f0a040', mancha: k ? '#2a4f9a' : '#b3591f', manchas: .4, ...(i === 2 ? { luz: .14 } : {}) }, { pai: g }) }))), polos = [-1, 1].map(s => v.malha(bola(.15, 8), { cor: '#ffe08a', luz: .8, relevo: 0 }, { pai: g, em: [s * 3.3, 0, 0] })), fuso = v.fibras(40, { cor: '#ffd890', luz: .2, relevo: .1, contorno: .8, borda: '#fff4d0' }, .02); g.add(fuso.malha); v.multidao(['#8d6fc8', '#c98a5a'], 40, 11, 24, .28);
  v.ponto('dois', cr[5].m); v.ponto('fuso', () => g.localToWorld(v3(-2.4, .9, .5))); v.ponto('nenhum', () => g.localToWorld(v3(-3, -1.3, .8))); v.ponto('certo', cr[1].m); const a = v3(), b = v3();
  return t => {
    const c = ciclo(t, .055, .6), puxa = trecho(c, .15, .62) * (1 - trecho(c, .95, 1)); corpo.estica.value = puxa; corpo.corte.value = trecho(c, .45, .85) * .8 * (1 - trecho(c, .95, 1));
    cr.forEach(({ i, k, m }) => { const s = i === 2 ? 1 : k ? 1 : -1, y = [1.25, -.35, -1.55][i], ini = (k ? 1 : -1) * .42; m.position.set(mistura(ini, s * 2.75 + (i === 2 ? (k ? .32 : -.42) : 0), puxa), y * mistura(1, .62, puxa) + sin(t * .7 + i + k) * .03, .35); m.rotation.set(0, sin(t * .5 + k) * .2, s * puxa * .2 - (k ? -1 : 1) * .05); });
    polos.forEach((p, i) => { p.position.x = (i ? 1 : -1) * mistura(3, 3.95, puxa); }); let n = 0; cr.forEach(({ i, k, m }) => { a.copy(polos[i === 2 ? 1 : k].position); b.copy(m.position); fuso.por(n++, a, b, .1, 1.3); }); while (n < 40) { const q = polos[n % 2].position, w = n * 2.4; a.copy(q); b.copy(q).add(v3((n % 2 ? -1 : 1) * (.8 + (n % 5) * .4), cos(w) * 1.4, sin(w) * 1.1)); fuso.por(n++, a, b, .2, .8); } fuso.pronto();
  };
};

/** Uma célula vira quatro gametas pequenos e iguais. */
// A meiose II separa cromátides, não reduz de novo: 4 duplicados, 2 duplicados, 2 simples.
const quatro: Lugar = v => {
  const X = 4.4, nivel = [[v3(X, 2, 0)], [-1, 1].map(s => v3(X + s * 1.75, .25, 0)), [-3, -1, 1, 3].map(s => v3(X + s * .98, -1.4, .2))], rs = [.86, .7, .52], cores = ['#b27fe0', '#d07cc8', '#f08cb0'], cel: THREE.Object3D[] = []; nivel.flat().forEach((p, i) => { const k = i < 1 ? 0 : i < 3 ? 1 : 2, r = rs[k], g = v.grupoVazio({ em: p.toArray() }); v.casca(bola(r, 28), { cor: cores[k], relevo: .1, grao: 1.4, opaco: .24, contorno: 1.25, borda: '#ffffff', lustro: .8, mole: .06, onda: .5 }, { pai: g }); v.casca(bola(r * .56, 18), { cor: '#8468d8', opaco: .3, relevo: .1, contorno: 1, borda: '#ece0ff' }, { pai: g }); const q = [4, 2, 2][k]; for (let j = 0; j < q; j++) v.malha(formaDeCromossomo(.3, .36, k === 2 ? 1 : 2, .075), { ...PELE_CROMO, cor: (j + (i % 2)) % 2 ? '#4a94e8' : '#f0a040', luz: .08 }, { pai: g, em: [(j - (q - 1) / 2) * r * .24, (j % 2) * .08 - .04, .1], gira: [0, 0, j * .5 - .6], escala: r * .9 }); cel.push(g); });
  const via = v.fibras(6, { cor: '#f4c8ff', luz: .3, contorno: .6, opaco: .6 }, .035); [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b], i) => { const p = nivel.flat(), d = p[b].clone().sub(p[a]).normalize(), ra = a ? .72 : .88, rb = b < 3 ? .72 : .54; via.por(i, p[a].clone().addScaledVector(d, ra), p[b].clone().addScaledVector(d, -rb), 0, 1); }); via.pronto();
  const es = espermas(v, 34, .62), s0 = Array.from({ length: 34 }, (_, i) => ({ x: i < 4 ? nivel[2][i].x : v.entre(-4, 13), z: i < 4 ? .3 : v.entre(-7, -2), u: v.sorte(), w: v.entre(-.5, .5) })); v.multidao(['#b27fe0', '#e58fc0', '#7f8fe0'], 40, 11, 22, .3); const e0 = v3();
  v.ponto('um', () => nivel[0][0].clone().add(v3(-.5, .75, .5))); v.ponto('segunda', () => nivel[1][1].clone().add(v3(.5, .5, .4))); v.ponto('espermatide', () => nivel[2][1].clone().add(v3(.2, .4, .3))); v.ponto('gameta', () => e0);
  return t => { cel.forEach((c, i) => { c.rotation.set(0, sin(t * .4 + i) * .25, sin(t * .3 + i) * .08); }); es.mover((i, p, r) => { const q = s0[i]; if (i < 4) { p.set(q.x + sin(t + i) * .05, -2.5 + sin(t * .8 + i) * .08, .3); r.set(sin(t * .7 + i) * .1, 1, 0); if (i === 3) e0.copy(p); return 1.25; } const u = (q.u + t * .03) % 1; p.set(q.x + sin(t * .3 + i) * .4, mistura(-6, 6, u), q.z); r.set(q.w, 1, 0); return .9; }); };
};

/** Um óvulo grande e corpúsculos que ficam com quase nada. */
const um: Lugar = v => {
  const O = ovocito(v, 1.75, { em: [4.7, -.35, 0] }, 130), polar = [[3.3, 1.05, 1.25], [3.95, 1.5, 1.05]].map((p, i) => { const g = v.grupoVazio({ em: p as [number, number, number] }); v.casca(bola(.36 - i * .05, 18), { cor: '#f0a0a8', opaco: .4, relevo: .1, contorno: 1.2, borda: '#fff0ec', lustro: .8 }, { pai: g, ordem: 6 }); v.malha(formaDeCromossomo(.3, .34, 2, .08), { ...PELE_CROMO, cor: i ? '#4a94e8' : '#f0a040', luz: .1 }, { pai: g, escala: .5 }); return g; });
  const M = v.grupoVazio({ em: [4.75, -.1, 1.3], escala: .85 }), cr = [-1.5, -.5, .5, 1.5].map((x, i) => v.malha(formaDeCromossomo(.3 + (i % 2) * .1, .4, 2, .09), { ...PELE_CROMO, cor: i % 2 ? '#4a94e8' : '#f0a040', luz: .16 }, { pai: M, em: [0, x * .36, 0], gira: [0, 0, PI / 2 + i * .1], escala: .82 })), fu = v.fibras(18, { cor: '#ffe8a8', luz: .4, relevo: 0, contorno: .6 }, .016); M.add(fu.malha); for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1, y = ((i >> 1) - 4) * .15; fu.por(i, v3(s * 1.05, 0, 0), v3(s * .1, y, 0), -s * y * .5, 1); } fu.pronto();
  v.muitas(bola(.05, 6), { cor: '#ffe6a0', relevo: .1, contorno: .8 }, 150, (_, o) => { const d = v.naEsfera(v.entre(.95, 1.6)); o.position.copy(d).add(v3(4.7, -.35, 0)); }); const es = espermas(v, 12, .5, { cor: '#dfe8ff' }), s0 = Array.from({ length: 12 }, () => ({ u: v.sorte(), y: v.entre(-3.4, 3.4), z: v.entre(-1, 2.5) })); v.multidao(['#e58fc0', '#f0a08c'], 40, 11, 22, .28); const e0 = v3();
  v.ponto('ovocito', () => v3(5.6, -1.5, 1.2)); v.ponto('polar', polar[0]); v.ponto('metafase', () => M.localToWorld(v3(.3, -.75, .2))); v.ponto('esperma', () => e0);
  return t => { O.rotation.y = sin(t * .15) * .2; M.rotation.set(0, sin(t * .3) * .25, .25 + sin(t * .2) * .08); cr.forEach((c, i) => { c.rotation.x = sin(t * .5 + i) * .2; }); polar.forEach((p, i) => { p.position.y = 1.05 + i * .45 + sin(t * .7 + i) * .05; p.rotation.z = t * .1; }); es.mover((i, p, r) => { const q = s0[i], u = (q.u + t * .03) % 1; p.set(mistura(-3.6, 2.1, u), q.y * mistura(1, .55, u) + sin(t + i) * .1, q.z); r.set(1, -q.y * .12, 0); if (i === 2) e0.copy(p); return suave(u * 6) * suave((1 - u) * 6); }); };
};

/** Cariótipo: 46 cromossomos em pares, e um intruso no 21. */
const LINHAS = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 23]], ALTO = [0, 1, .97, .8, .76, .73, .69, .64, .59, .57, .55, .55, .54, .46, .43, .41, .37, .34, .32, .25, .26, .2, .21, .6, .24], BRACO = [0, .48, .39, .47, .28, .27, .37, .4, .32, .35, .3, .4, .27, .14, .14, .14, .42, .3, .27, .45, .44, .2, .22, .4, .25];
const cariotipo: Lugar = v => {
  const g = v.grupoVazio({ em: [4.85, -.45, 0], gira: [-.06, -.16, 0], escala: .8 }); v.malha(new THREE.BoxGeometry(8.6, 7.1, .12), { cor: '#b4c8e8', mancha: '#8ca8d4', manchas: .4, luz: .06, relevo: .04, contorno: .4, lustro: .7 }, { pai: g, em: [0, 0, -.34] }); const poe = (f: THREE.BufferGeometry, x: number, y: number, k: number, cor: string, giro: number, luz = 0) => v.malha(f, { ...PELE_CROMO, cor, contorno: .35, relevo: .25, luz, pinta: 'float fx = smoothstep(.1, .5, sin(vUv.x * 34.) * .6 + sin(vUv.x * 71. + 1.) * .5); cor = mix(cor * .42, cor, fx);' }, { pai: g, em: [x, y, 0], gira: [0, 0, giro], escala: k });
  const forma = new Map<number, THREE.BufferGeometry>(), faz = (n: number) => { if (!forma.has(n)) forma.set(n, formaDeCromossomo(2 * BRACO[n], 2 * (1 - BRACO[n]), 2, .17 / Math.max(.32, ALTO[n]) ** .7)); return forma.get(n)!; }, y0 = [2.35, .62, -.98, -2.45]; let tres = v3(), par1 = v3(), sx = v3(); const vivos: THREE.Object3D[] = [];
  LINHAS.forEach((l, i) => l.forEach((n, j) => { const x = (j - (l.length - 1) / 2) * (8 / l.length), q = n === 21 ? 3 : 2; for (let k = 0; k < q; k++) { const tipo = n === 23 && k ? 24 : n, a = ALTO[tipo] * .82, cor = n === 21 ? '#ff5c4c' : n === 23 ? (k ? '#5cb0f0' : '#f078c0') : k ? '#5c74c8' : '#7c64c0', m = poe(faz(tipo), x + (k - (q - 1) / 2) * .38, y0[i] + (BRACO[tipo] < .5 ? a * (.5 - BRACO[tipo]) * 1 : 0) * .6, a, cor, v.entre(-.07, .07), n === 21 ? .3 : 0); if (n === 21) vivos.push(m); } if (n === 21) tres = v3(x, y0[i] + .3, .2); if (n === 1) par1 = v3(x, y0[i] + .85, .2); if (n === 23) sx = v3(x, y0[i] + .55, .2); }));
  const aro = v.malha(new THREE.TorusGeometry(.78, .035, 10, 80), { cor: '#ff7c5c', luz: 1, relevo: 0, contorno: .4 }, { pai: g, em: [tres.x, y0[3], .1] }); v.multidao(['#8d6fc8', '#5c98e8'], 40, 10, 22, .22); v.ponto('trio', () => g.localToWorld(tres.clone())); v.ponto('par', () => g.localToWorld(par1.clone())); v.ponto('sexuais', () => g.localToWorld(sx.clone()));
  return t => { g.rotation.y = -.16 + sin(t * .22) * .12; aro.scale.setScalar(1 + .04 * sin(t * 2)); vivos.forEach((m, i) => { m.position.z = .06 + .05 * sin(t * 1.4 + i); }); };
};

/** O Y decide: um X sozinho é menina, dois X com um Y é menino. */
const sexuais: Lugar = v => {
  const FX = formaDeCromossomo(1.05, 1.5, 2, .2), FY = formaDeCromossomo(.3, .75, 2, .2), X = (p: Parameters<typeof v.malha>[2]) => v.malha(FX, { ...PELE_CROMO, cor: '#f07cb8', mancha: '#a83478', manchas: .5, luz: .04 }, p), a = v.grupoVazio({ em: [1.55, .1, 0] }), b = v.grupoVazio({ em: [6.3, .1, 0] }), t1 = X({ pai: a, em: [-.55, 0, 0] }), vazio = v.casca(FX.clone(), { cor: '#f0a8d0', opaco: .05, relevo: .1, contorno: 1, borda: '#ffd8ec' }, { pai: a, em: [1, 0, 0] }), k1 = X({ pai: b, em: [-1.35, 0, 0] }), k2 = X({ pai: b, em: [.05, 0, 0] }), y = v.malha(FY, { ...PELE_CROMO, cor: '#4aa0f0', mancha: '#2a5cb0', manchas: .5, luz: .12 }, { pai: b, em: [1.35, 0, 0] });
  [a, b].forEach((g, i) => v.casca(bola(i ? 2.65 : 2.25, 34), { cor: i ? '#7ca8e8' : '#e88cc0', opaco: .07, relevo: .08, contorno: 1.2, borda: '#ffffff', lustro: .8, mole: .1, onda: .4 }, { pai: g, ordem: 6 })); const po = nuvem(v, bola(.06, 6), '#ffe8c0', 60, .5), p0 = Array.from({ length: 60 }, () => v3(v.entre(-4, 12), v.entre(-4, 4), v.entre(-4, 2))); v.multidao(['#e58fc0', '#5c98e8', '#8d6fc8'], 45, 11, 24, .28);
  v.ponto('turner', () => t1.localToWorld(v3(-.1, 1.2, .3))); v.ponto('falta', () => vazio.localToWorld(v3(0, -1.2, .2))); v.ponto('klinefelter', () => k2.localToWorld(v3(0, 1.2, .3))); v.ponto('y', () => y.localToWorld(v3(0, -.8, .3)));
  return t => { [t1, k1, k2, y, vazio].forEach((m, i) => { m.rotation.set(0, sin(t * .4 + i) * .3, sin(t * .3 + i * 2) * .06); }); a.position.y = .1 + sin(t * .4) * .08; b.position.y = .1 + cos(t * .4) * .08; po(t, (i, p) => { p.copy(p0[i]).add(passeio(i, t, .3)); return 1; }); };
};

export const mutacoesCromossomicas: Mergulho = {
  id: 'summary-biologia-mutacoes-cromossomicas-e-gametogenese', materia: 'biologia', nome: 'Um cromossomo a mais',
  atos: [
    { trilho: 'Estruturais', quando: 'Quando um pedaço quebra', onde: 'O mesmo cromossomo em cinco versões', titulo: ['Perder, repetir,', 'virar, trocar.'], tom: 'nucleo', lugar: pecas, dura: 13,
      texto: 'O primeiro da esquerda é o normal: siga as cores de baixo para cima. Nos outros, um trecho sumiu, apareceu duas vezes, ficou de cabeça para baixo ou veio de outro cromossomo. São as mutações estruturais: a quantidade de cromossomos é a mesma, o que muda é o desenho.',
      gancho: 'E quando muda a quantidade?',
      planos: [{ u: 0, de: [1.6, 1.6, 19], para: [3.4, .2, 0] }, { u: .5, de: [3, 1, 15.5], para: [3.9, -.7, 0] }, { u: 1, de: [3.8, .6, 14], para: [4.2, -.6, 0] }], retrato: .8,
      rotulos: [{ t: 'Deleção', em: 'del', d: 4.4, nota: 'Perdeu o trecho vermelho. A síndrome do miado do gato vem de uma deleção no cromossomo 5.' }, { t: 'Duplicação', em: 'dup', d: 4.4, nota: 'O trecho amarelo aparece duas vezes seguidas.' }, { t: 'Inversão', em: 'inv', d: 4.4, nota: 'Nada se perdeu, mas o amarelo e o verde trocaram de ordem.' }, { t: 'Translocação', em: 'tra', d: 4.4, nota: 'O trecho rosa veio de um cromossomo que não é o par deste.' }] },
    { trilho: 'Não disjunção', quando: 'Anáfase I', onde: 'Dentro de uma célula em meiose', titulo: ['O par', 'que não se soltou.'], tom: 'nucleo', lugar: falha, dura: 13,
      texto: 'Cada par deveria se dividir: um para a esquerda, outro para a direita. Os dois maiores fazem isso. O menor não se solta e vai inteiro para um lado só. Um gameta fica com um cromossomo a mais, e o outro, sem nenhum. É a não disjunção.',
      gancho: 'Como se formam os gametas?',
      planos: [{ u: 0, de: [1.6, 1.8, 19], para: [3.4, .2, 0] }, { u: .5, de: [3.2, 1, 15.5], para: [4.1, -.8, 0] }, { u: 1, de: [4.2, .6, 13], para: [4.4, -.7, 0] }], retrato: .8,
      rotulos: [{ t: 'Os dois juntos', em: 'dois', d: 4, nota: 'Se este gameta for fecundado, o embrião terá três cópias: uma trissomia.' }, { t: 'Falta um', em: 'nenhum', d: 4.4, nota: 'Daqui sairia uma monossomia. Quase nenhuma é compatível com a vida.' }, { t: 'Par separado', em: 'certo', d: 4, nota: 'A falha também pode acontecer na anáfase II, entre cromátides irmãs.' }] },
    { trilho: 'Espermatogênese', quando: 'Todos os dias, desde a puberdade', onde: 'Nos testículos', titulo: ['Uma célula,', 'quatro gametas.'], tom: 'nucleo', lugar: quatro, dura: 13,
      texto: 'De cima para baixo, a célula se divide duas vezes. Na primeira divisão, os pares se separam; na segunda, as cópias. Saem quatro células pequenas e iguais, e cada uma ganha uma cauda. O processo leva cerca de setenta dias e não para.',
      gancho: 'E no ovário?',
      planos: [{ u: 0, de: [1.6, 1.4, 20], para: [3.4, .3, 0] }, { u: .5, de: [3.2, .8, 16.5], para: [4, -.5, 0] }, { u: 1, de: [4, .4, 15], para: [4.2, -.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Espermatócito I', em: 'um', d: 4.4, nota: 'Tem os cromossomos em pares e já duplicados.' }, { t: 'Espermatócito II', em: 'segunda', d: 4.4, nota: 'Já não tem pares: é haploide, com cromátides ainda unidas.' }, { t: 'Espermátide', em: 'espermatide', d: 4, nota: 'Haploide, com cromossomos simples. Só falta mudar de forma.' }, { t: 'Espermatozoide', em: 'gameta', d: 4, nota: 'Quatro por célula inicial, e todos funcionam.' }],
      previsao: { pergunta: 'Quantos óvulos funcionais saem de uma ovogônia que faz meiose?', opcoes: ['Quatro', 'Um'], certa: 1, porque: 'A divisão é desigual: uma célula fica com quase todo o citoplasma, e as outras viram corpúsculos polares.' } },
    { trilho: 'Ovogênese', quando: 'Começa antes de nascer', onde: 'No ovário', titulo: ['Uma guarda tudo', 'para o começo.'], tom: 'nucleo', lugar: um, dura: 13,
      texto: 'Aqui a divisão é desigual. Uma célula fica com quase todas as reservas, e as pequenas bolsas ao lado são descartadas. E há uma espera longa: o ovócito entra em meiose antes do nascimento e para na prófase I por anos. Só termina a meiose se for fecundado.',
      gancho: 'O que essa espera causa?',
      planos: [{ u: 0, de: [1.6, 1.6, 18], para: [3.4, .2, 0] }, { u: .5, de: [3.2, 1, 14], para: [4, -.4, 0] }, { u: 1, de: [4, .8, 11.5], para: [4.3, -.2, 0] }], retrato: .85,
      rotulos: [{ t: 'Ovócito II', em: 'ovocito', d: 4.4, nota: 'É esta a célula liberada na ovulação. Vira óvulo no instante da fecundação.' }, { t: 'Corpúsculo polar', em: 'polar', d: 3.6, nota: 'Leva cromossomos e quase nenhum citoplasma. Depois degenera.' }, { t: 'Parada na metáfase II', em: 'metafase', d: 3.6, nota: 'É a segunda pausa. A primeira foi na prófase I, desde antes do nascimento.' }],
      previsao: { pergunta: 'Por que o risco de Down cresce com a idade materna?', opcoes: ['O ovócito esperou décadas', 'Os genes sofrem mutação'], certa: 0, porque: 'As proteínas que mantêm as cromátides unidas se desgastam na espera, e a não disjunção fica mais provável.' } },
    { trilho: 'Cariótipo', quando: 'Metáfase, fotografada', onde: 'Na mesa de luz do laboratório', titulo: ['Contar', 'até quarenta e sete.'], tom: 'nervo', lugar: cariotipo, dura: 13,
      texto: 'Os cromossomos foram fotografados na metáfase, quando estão mais enrolados, e postos em pares por tamanho. Confira a última fileira: o 21, em vermelho, tem três. São 47 no total. É a síndrome de Down, e o exame se escreve 47,XY,+21.',
      gancho: 'E quando o erro é no X ou no Y?',
      planos: [{ u: 0, de: [1.6, 1.4, 20], para: [3.4, .3, 0] }, { u: .5, de: [3.2, .8, 16.5], para: [4, -.6, 0] }, { u: 1, de: [4.2, -.2, 13.5], para: [4.4, -1, 0] }], retrato: .8,
      rotulos: [{ t: 'Três cópias do 21', em: 'trio', d: 4.4, nota: 'Nenhum gene mudou: há um cromossomo inteiro a mais. Na maioria dos casos, não é herdado.' }, { t: 'Par 1', em: 'par', d: 5, nota: 'É o maior de todos. A numeração segue o tamanho.' }, { t: 'X e Y', em: 'sexuais', d: 4.4, nota: 'Trissomia do 18 é a síndrome de Edwards; do 13, a de Patau.' }] },
    { trilho: 'X e Y', quando: 'Turner e Klinefelter', onde: 'Dois núcleos lado a lado', titulo: ['Quem decide', 'é o Y.'], tom: 'nucleo', lugar: sexuais, dura: 12,
      texto: 'À esquerda, um X sozinho: 45,X, a síndrome de Turner. À direita, dois X e um Y: 47,XXY, a de Klinefelter. A primeira é menina, a segunda é menino, porque o que decide é ter ou não o Y.',
      gancho: '',
      planos: [{ u: 0, de: [1.6, 1.4, 19], para: [3.4, .2, 0] }, { u: .5, de: [3, .8, 15.5], para: [3.9, -.7, 0] }, { u: 1, de: [3.8, .6, 14.5], para: [4.1, -.6, 0] }], retrato: .8,
      rotulos: [{ t: 'Turner: 45,X', em: 'turner', d: 4.4, nota: 'Baixa estatura e, em geral, infertilidade.' }, { t: 'O que falta', em: 'falta', d: 4.4, nota: 'É a única monossomia inteira compatível com a vida.' }, { t: 'Klinefelter: 47,XXY', em: 'klinefelter', d: 4.4, nota: 'Um dos X fica inativo e forma o corpúsculo de Barr.' }, { t: 'Cromossomo Y', em: 'y', d: 4, nota: 'Leva o gene que inicia a formação dos testículos.' }] },
  ],
  fecho: 'Não disjunção na meiose leva à trissomia do 21, com 47 cromossomos. Uma célula dá quatro espermatozoides, mas só um óvulo.',
};
