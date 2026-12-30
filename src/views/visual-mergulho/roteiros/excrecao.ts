import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { bicamada, bolinhas, canal, Folha, nuvem, passeio } from '../pecasMembrana';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { bicho, COR, corpusculo, corrente, formaDoADH, formaDoOvo, gotaDeAgua, nefron, rimAberto, rins } from '../pecasRim';

const hexagono = (r: number) => new THREE.CylinderGeometry(r, r, r * .6, 6);

const DR = 20, RA = 20;
const par: Lugar = v => {
  rins(v, DR); v.multidao(['#8a4a44', '#a8755a'], 50, 14, 30, .3);
  v.ponto('rim', () => v3(-.26, .1, .11).multiplyScalar(DR)); v.ponto('arteria', () => v3(.03, .12, .06).multiplyScalar(DR)); v.ponto('ureter', () => v3(-.06, -.17, .03).multiplyScalar(DR)); return () => {};
};
const aberto: Lugar = v => {
  rimAberto(v, RA); v.multidao(['#8a4a44', '#a8755a'], 50, 14, 30, .3); const e = (x: number, y: number, z: number) => () => v3(x, y, z).multiplyScalar(RA);
  // A urina pinga das pontas das pirâmides para a pelve e desce pelo ureter.
  const via = new THREE.CatmullRomCurve3([[-.02, .06, .08], [.03, .0, .08], [.07, -.08, .08], [.1, -.2, .07], [.115, -.36, .06]].map(p => v3(p[0], p[1], p[2]).multiplyScalar(RA))), gotas = nuvem(v, bola(.1, 6), '#ffd860', 70, .8), d = Array.from({ length: 70 }, () => ({ u: v.sorte(), j: v.naEsfera(.35) }));
  v.ponto('cortex', e(-.255, .02, .06)); v.ponto('medula', e(-.17, .035, .07)); v.ponto('pelve', e(.05, -.05, .08)); v.ponto('ureter', e(.1, -.27, .06));
  return t => gotas(t, (i, p) => { const u = (d[i].u + t * .06) % 1; via.getPoint(u, p).addScaledVector(d[i].j, 1 - u * .6); return suave(u * 8) * suave((1 - u) * 8); });
};

/** O que passa pela parede e o que fica: a pressão empurra, o tamanho decide. */
const CO = 15;
const filtro: Lugar = v => {
  const vaso = corpusculo(v, CO), P = vaso.attributes.position, N = vaso.attributes.normal, e = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(CO), ponto = (dentro: boolean) => { for (;;) { const i = Math.floor(v.sorte() * P.count), p = v3().fromBufferAttribute(P, i); if (dentro && p.x < -.1 * CO) continue; return { p, n: v3().fromBufferAttribute(N, i) }; } };
  const H = 130, hem = v.muitas(discoBiconcavo(.21), { ...HEMACIA, mole: 0, luz: .25 }, H, () => {}), o = new THREE.Object3D(), h = Array.from({ length: H }, () => { const { p, n } = ponto(false); return { p: p.addScaledVector(n, -.3), g: v.naEsfera(), a: v.entre(0, 6) }; }); hem.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const sai = [e(.13, -.03, .06), e(.22, -.13, .05), e(.26, -.24, .04), e(.27, -.36, .04)], via = new THREE.CatmullRomCurve3(sai), jorro = (g: THREE.BufferGeometry, cor: string, n: number, luz: number) => { const m = nuvem(v, g, cor, n, luz), d = Array.from({ length: n }, () => ({ ...ponto(true), u: v.sorte(), w: v.entre(.05, .09), j: v.naEsfera(v.entre(.1, .6)) })), q = v3(); return (t: number, f: number) => m(t, (i, p) => { const x = d[i], u = (x.u + t * x.w) % 1; p.copy(x.p).addScaledVector(x.n, .1 + Math.min(1, u * 3) * .8); if (u > .25) { const k = (u - .25) / .75; via.getPoint(k, q); p.lerp(q.add(x.j), suave(k * 1.5)); } return f * suave(u * 10) * suave((1 - u) * 6); }); };
  const correntes = [jorro(gotaDeAgua(.17), COR.agua, 170, .6), jorro(hexagono(.11), COR.glicose, 60, .7), jorro(bola(.07, 5), COR.sal, 90, .9), jorro(bolinhas([[0, 0, 0, .09], [.12, .06, 0, .07], [-.12, .06, 0, .07]]), COR.ureia, 60, .7)];
  v.ponto('aferente', () => e(-.27, .19, .06)); v.ponto('eferente', () => e(-.27, -.085, .05)); v.ponto('glomerulo', () => e(.04, .06, .12)); v.ponto('capsula', () => e(.14, .2, .0)); v.ponto('tubulo', () => e(.26, -.22, .05));
  return (t, f) => { const k = mistura(.35, 1, trecho(f, 0, .4)); for (const c of correntes) c(t, k); h.forEach((x, i) => { o.position.copy(x.p).add(passeio(i, t * 3, .04)); o.quaternion.setFromAxisAngle(x.g, x.a + t * 1.2); o.updateMatrix(); hem.setMatrixAt(i, o.matrix); }); hem.instanceMatrix.needsUpdate = true; };
};

/** Fase 0–1: o contorcido devolve o que serve. 1–2: a alça usa o sal da medula para puxar água. */
const tubulo: Lugar = v => {
  const n = nefron(v), M = n.M, entre = (a: number, b: number, s: number) => a + (b - a) * s;
  const fluxos = [corrente(v, n, gotaDeAgua(.15), COR.agua, 260, s => s < .62 ? entre(.05, M.desce, s / .62) : s < .8 ? entre(M.desce + .02, M.volta - .02, (s - .62) / .18) : s < .95 ? entre(M.coletor + .03, .97, (s - .8) / .15) : 1, .55), corrente(v, n, hexagono(.12), COR.glicose, 90, s => entre(.045, M.desce * .85, s), .7), corrente(v, n, bola(.075, 5), COR.sal, 220, s => s < .55 ? entre(.05, M.desce, s / .55) : s < .85 ? entre(M.volta + .02, M.distal, (s - .55) / .3) : s < .97 ? entre(M.distal, M.coletor, (s - .85) / .12) : 1, .9), corrente(v, n, bolinhas([[0, 0, 0, .09], [.12, .06, 0, .07], [-.12, .06, 0, .07]]), COR.ureia, 90, s => s < .35 ? entre(.05, M.desce, s / .35) : 1, .7)];
  // Secreção: o caminho inverso, do vaso para dentro do túbulo.
  const S = 34, sec = nuvem(v, bola(.1, 6), COR.secreta, S, .9), s0 = Array.from({ length: S }, () => ({ u: v.entre(M.distal, M.coletor - .02), a: v.naEsfera(), f: v.sorte() }));
  const G = 620, sal = nuvem(v, bola(.085, 5), COR.sal, G, .8), g0 = Array.from({ length: G }, () => { const y = 1 - Math.pow(v.sorte(), 1.9) * 11 - 0; return { p: v3(v.entre(-4.5, 8), -9.5 + (1 - y), v.entre(-6, 2.2)), s: v.entre(.6, 1.3) }; });
  v.ponto('proximal', () => n.em(M.desce * .42)); v.ponto('capilar', () => v3(-2.55, 1.6, .8)); v.ponto('distal', () => n.em((M.distal + M.coletor) / 2)); v.ponto('desce', () => v3(-.9, -2.2, .2)); v.ponto('sobe', () => v3(.35, -4, .3)); v.ponto('medula', () => v3(2.3, -7, 0)); v.ponto('coletor', () => v3(4.2, -3.4, .5));
  return (t, f) => { for (const c of fluxos) c(t); sec(t, (i, p) => { const x = s0[i], k = (x.f + t * .16) % 1; n.em(x.u, p).addScaledVector(x.a, 1.3 * (1 - suave(k * 1.3))); return Math.sin(k * Math.PI); }); const k = mistura(.45, 1, trecho(f, .95, 1.3)); sal(t, (i, p) => { const x = g0[i]; p.copy(x.p).add(passeio(i, t, .22)); return k * x.s; }); };
};

/** A célula do ducto coletor, entre a urina em formação (em cima) e o sangue (embaixo). */
const TOPO = 2.5, BASE = -2.7;
const ducto: Lugar = v => {
  const f0 = new Folha(), C: [number, number][] = [[-2.6, 2.3], [-1.2, -.6], [.2, 2.4], [1.6, 0], [3, 2.3], [4.6, .4], [5.9, 2.2]], gt = v.grupoVazio({ em: [0, TOPO, 0] }), gb = v.grupoVazio({ em: [0, BASE, 0] }); f0.u.balanco.value = .1;
  bicamada(v, f0, { raio: 13, passo: .46, frente: 2.6, fundo: 9, cabeca: '#e98a5c', dentro: '#d9785c' }, { pai: gt }); bicamada(v, f0, { raio: 13, passo: .46, frente: 2.6, fundo: 9, cabeca: '#d9785c', dentro: '#b85a68' }, { pai: gb });
  const portas = C.map(([x, z]) => canal(v, f0, { cor: '#4f9fe0', mancha: '#2f6fc0', borda: '#d4f0ff', x, z, n: 4, raio: .42, alto: 1.2 })); C.forEach(([x, z], i) => { if (i % 2) canal(v, f0, { cor: '#7f8fd0', mancha: '#5560a8', x: x + .7, z, n: 4, raio: .4, alto: 1.15 }).malha.position.y = BASE; });
  // Porta guardada em bolsinha até o hormônio chamar: é a mesma porta que depois aparece na membrana.
  const bolsas = C.map(([x, z], i) => { const g = v.grupoVazio({ em: [x, 0, z] }); v.casca(bola(.95, 14), { cor: '#f0b878', opaco: .18, contorno: .9, borda: '#ffe6c0', lustro: .5 }, { pai: g }); return { g, y: -.7 + Math.sin(i * 2.3) * .6 }; });
  const R = [-2.4, 1.2, 4.6].map(x => { const m = canal(v, f0, { cor: '#e0608c', mancha: '#a83a78', borda: '#ffd0e4', x, z: 1.5, n: 7, raio: .5, alto: 1.35 }).malha; m.position.y = BASE; return x; });
  const A = 9, adh = v.muitas(formaDoADH(), { cor: '#ffd23e', mancha: '#f09a2a', manchas: .4, relevo: .05, contorno: .9, borda: '#fff6c8', luz: .45, lustro: .5 }, A, () => {}), o = new THREE.Object3D(); adh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const a0 = Array.from({ length: A }, (_, i) => ({ de: v3(v.entre(-9, 9), v.entre(-9, -7), v.entre(0, 4)), ate: i < 3 ? v3(R[i], BASE - 1.75, 1.6) : v3(v.entre(-6, 7), v.entre(-6.4, -5), v.entre(-3, 2)) }));
  const W = 340, agua = nuvem(v, gotaDeAgua(.24), COR.agua, W, .5), w0 = Array.from({ length: W }, (_, i) => ({ c: C[i % C.length], x: v.entre(-12, 12), y: v.entre(TOPO + 1.3, TOPO + 5), z: v.entre(-7, 2.6), u: v.sorte(), w: v.entre(.09, .15), k: v.sorte(), j: v.naEsfera() })), q = v3(), S = 260, sal = nuvem(v, bola(.1, 5), COR.sal, S, .85), s0 = Array.from({ length: S }, () => v3(v.entre(-12, 12), v.entre(-9, BASE - 1.3), v.entre(-7, 3)));
  v.ponto('adh', () => v3(R[1], BASE - 1.75, 1.6)); v.ponto('porta', () => v3(C[2][0], TOPO + .7, C[2][1])); v.ponto('urina', () => v3(3.4, TOPO + 2.6, .5)); v.ponto('sangue', () => v3(3.2, BASE - 2.6, 1)); v.ponto('receptor', () => v3(R[2], BASE + .3, 1.6));
  return (t, f) => {
    f0.u.tempo.value = t; const chega = trecho(f, .12, .36);
    a0.forEach((x, i) => { o.position.copy(x.de).lerp(x.ate, chega).add(passeio(i, t, i < 3 ? .3 * (1 - chega) + .03 : .3)); o.rotation.set(.3, i + (i < 3 ? 0 : t * .3), t * .2 * (1 - chega) + i); o.scale.setScalar(1.15); o.updateMatrix(); adh.setMatrixAt(i, o.matrix); }); adh.instanceMatrix.needsUpdate = true;
    portas.forEach((p, i) => { const k = trecho(f, .36 + i * .025, .58 + i * .025), y = mistura(bolsas[i].y, TOPO, k); p.malha.position.y = y; p.malha.scale.setScalar(mistura(.55, 1, k)); bolsas[i].g.position.y = y; bolsas[i].g.scale.setScalar(Math.max(1e-3, 1 - trecho(k, .82, 1))); });
    agua(t, (i, p) => { const x = w0[i], k = trecho(f, .58 + x.k * .25, .7 + x.k * .25), u = (x.u + t * x.w) % 1; p.set(((x.x + t * .7 + 12) % 24) - 12, x.y, x.z).add(passeio(i, t, .25)); let tam = 1; if (k > 0 && x.k < .82) { const [cx, cz] = x.c, y = mistura(TOPO + 3.4, BASE - 4.4, u), perto = Math.max(Math.exp(-(((y - TOPO) / 1.5) ** 2)), Math.exp(-(((y - BASE) / 1.5) ** 2)) * .8); q.set(cx + x.j.x * 2.4 * (1 - perto), y, cz + x.j.z * 1.6 * (1 - perto)); p.lerp(q, k); tam = mistura(1, suave(u * 8) * suave((1 - u) * 6), k); } return tam * (1 - suave((Math.abs(p.x) - 10) / 2)); });
    sal(t, (i, p) => { p.copy(s0[i]).add(passeio(i, t, .3)); return 1; });
  };
};

/** O mesmo nitrogênio, três embalagens. */
const animais: Lugar = v => {
  const CH = -3.1, relva = new THREE.PlaneGeometry(90, 60, 120, 80); relva.rotateX(-Math.PI / 2); const alto = (x: number, z: number) => Math.sin(x * .3) * .22 + Math.cos(z * .37 + x * .1) * .25; { const p = relva.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, alto(p.getX(i), p.getZ(i))); relva.computeVertexNormals(); }
  v.malha(relva, { cor: '#5f7a3a', mancha: '#7a5a34', manchas: .7, relevo: .8, grao: .9, pele: [.3, .6, .7, 0], contorno: .3, lustro: .1 }, { em: [0, CH, 0] }); const pes = (x: number, z: number) => CH + alto(x, z);
  const PX = v3(-1.3, 1.5, 0), globo = v.grupoVazio({ em: [PX.x, PX.y, PX.z] }); v.casca(bola(2.05, 40), { cor: '#6cc4e0', mancha: '#3f9ab8', manchas: .4, relevo: .1, grao: .6, opaco: .14, contorno: 1, borda: '#d8f8ff', lustro: .95, mole: .12, onda: .3 }, { pai: globo });
  const peixe = bicho(v, 'peixe', 3.3, { gira: [0, .95, 0], pai: globo }, 'vec3 forma(vec3 p) { float k = smoothstep(1.2, -1.6, p.z); return p + vec3(sin(tempo * 3.4 + p.z * 1.4) * .22 * k, 0., 0.); }');
  bicho(v, 'capivara', 6, { em: [2.7, pes(2.7, -1.6) + 6 * .276 - .05, -1.6], gira: [0, .8, 0] }, 'vec3 forma(vec3 p) { return p * (1. + sin(tempo * 1.7) * .008 * smoothstep(1.4, -.6, p.z)); }'); bicho(v, 'galinha', 4.2, { em: [6.5, pes(6.5, 1.2) + 4.2 * .351 - .05, 1.2], gira: [0, -.8, 0] });
  const ovo = v.malha(formaDoOvo(.5), { cor: '#f3e2cc', mancha: '#e2c4a0', manchas: .5, relevo: .06, grao: 3, contorno: .4, lustro: .3 }, { em: [4.9, pes(4.9, 2.6) + .36, 2.6], gira: [0, 0, 1.25] });
  const A = 60, am = nuvem(v, bolinhas([[0, 0, 0, .13], [.13, -.06, 0, .08], [-.07, -.06, .11, .08], [-.07, -.06, -.11, .08]]), '#8fb8ff', A, .6), U = 46, ur = nuvem(v, bolinhas([[0, 0, 0, .1], [0, .15, 0, .1], [.13, -.08, 0, .1], [-.13, -.08, 0, .1]]), COR.ureia, U, .6), K = 60, cr = nuvem(v, new THREE.OctahedronGeometry(.1, 0), '#ffffff', K, .55), d = Array.from({ length: A }, () => ({ u: v.sorte(), a: v.naEsfera(), w: v.entre(.08, .16), r: v.sorte() }));
  v.ponto('amonia', () => PX.clone().add(v3(-1.1, 1.5, .8))); v.ponto('ureia', () => v3(.8, -1.7, -2.4)); v.ponto('urico', () => ovo.position); v.ponto('galinha', () => v3(5.9, .3, 1.9));
  return t => {
    peixe.rotation.y = .95 + Math.sin(t * .4) * .18; peixe.position.y = Math.sin(t * .8) * .12;
    am(t, (i, p) => { const x = d[i], u = (x.u + t * x.w) % 1; p.copy(PX).addScaledVector(x.a, .5 + u * 2.7); return Math.sin(u * Math.PI); });
    ur(t, (i, p) => { const x = d[i], u = (x.u + t * x.w * .7) % 1; p.set(.75 + x.a.x * .3, mistura(-1.3, CH + .25, Math.min(1, u * 1.3)), -2.9 + x.a.z * .3); p.x += x.a.x * u * .8; p.z += x.a.z * u * .8; return suave(u * 8) * suave((1 - u) * 4); });
    cr(t, (i, p) => { const x = d[i], r = .25 + x.r * .75; p.set(7.7 + x.a.x * r, 0, .3 + x.a.z * r); p.y = pes(p.x, p.z) + .06 + (1 - x.r) * .16; return .7 + .6 * x.r; });
  };
};

export const excrecao: Mergulho = {
  id: 'summary-biologia-fisiologia-da-excrecao', materia: 'biologia', nome: 'O filtro do sangue', orgaos: ['rins', 'rim-aberto', 'corpusculo', 'peixe', 'capivara', 'galinha'],
  atos: [
    { trilho: 'Os rins', quando: 'O dia inteiro', onde: 'Junto à coluna', titulo: ['Jogar quase tudo', 'para pegar de volta.'], tom: 'torax', lugar: par, dura: 11,
      texto: 'Os rins retiram do sangue cerca de 180 litros de líquido por dia, e só perto de 1,5 litro sai como urina. O método parece estranho: em vez de procurar cada resíduo, eles filtram quase tudo o que é pequeno e depois recuperam o que presta. Assim até uma substância nova acaba indo embora.',
      gancho: 'Abrir um rim',
      planos: [{ u: 0, de: [-3, 2, 27], para: [-5, -.6, 0] }, { u: .6, de: [2, 1, 20], para: [-4.4, -.4, 0] }, { u: 1, de: [-4, .6, 21], para: [-5.6, -.6, 0] }], retrato: .5,
      rotulos: [{ t: 'Rim', em: 'rim', d: 8, nota: 'Do tamanho de um punho fechado. Os dois juntos recebem mais ou menos um quinto do sangue que o coração bombeia.' }, { t: 'Aorta', em: 'arteria', d: 7, nota: 'Dela saem as artérias renais. A pressão que vem do coração é a força que faz a filtração.' }, { t: 'Ureter', em: 'ureter', d: 7, nota: 'Leva a urina pronta até a bexiga. Depois da pelve renal, a composição dela não muda mais.' }] },
    { trilho: 'Por dentro', quando: 'Em corte', onde: 'Córtex e medula', titulo: ['Um milhão', 'de filtros.'], tom: 'torax', lugar: aberto, dura: 11,
      texto: 'Aberto, o rim mostra duas regiões. Na casca de fora, o córtex, ficam os glomérulos. No miolo, a medula, descem as alças, reunidas em pirâmides. Cada rim tem perto de um milhão de néfrons, e a ponta de cada pirâmide goteja urina na pelve.',
      gancho: 'Entrar num néfron',
      planos: [{ u: 0, de: [-3, 1, 28], para: [-6, -1, 0] }, { u: .6, de: [-2.6, 2, 18], para: [-3.8, -.2, 0] }, { u: 1, de: [-.6, 1, 22], para: [-4.4, -.8, 0] }], retrato: .3,
      rotulos: [{ t: 'Córtex', em: 'cortex', d: 6, nota: 'A região mais externa e a mais irrigada: é nela que o sangue é filtrado e que os túbulos se enrolam.' }, { t: 'Pirâmide da medula', em: 'medula', d: 6, nota: 'Reúne as alças e os ductos coletores. É mais salgada quanto mais fundo, e isso vai fazer diferença.' }, { t: 'Pelve renal', em: 'pelve', d: 6.5, nota: 'Funil que recolhe a urina de todas as pirâmides e a entrega ao ureter.' }],
      previsao: { pergunta: 'O que empurra o líquido para fora do capilar, na filtração?', opcoes: ['A pressão do sangue', 'Bombas que gastam ATP'], certa: 0, porque: 'A arteríola que entra é mais larga que a que sai. O sangue se represa, e a pressão empurra o líquido.' } },
    { trilho: 'Filtração', quando: 'A cada batimento', onde: 'O glomérulo', titulo: ['O tamanho', 'decide quem passa.'], tom: 'torax', lugar: filtro, dura: 12,
      texto: 'O sangue entra por um vaso largo e sai por um estreito. No novelo entre os dois, a pressão sobe e espreme o líquido para a cápsula. Passa tudo o que é pequeno: água, sais, glicose, aminoácidos e ureia. Células e proteínas grandes ficam no sangue.',
      gancho: 'Seguir o filtrado',
      planos: [{ u: 0, de: [-3, 2, 20], para: [-3.6, 0, 0] }, { u: .55, de: [2.6, 1.4, 12.5], para: [-1.3, .1, 0] }, { u: 1, de: [.4, .6, 16.5], para: [-2, -.9, 0] }], retrato: 1,
      rotulos: [{ t: 'Arteríola aferente', em: 'aferente', d: 5, nota: 'Traz o sangue e é mais larga que a de saída. Essa diferença mantém alta a pressão no novelo.' }, { t: 'Arteríola eferente', em: 'eferente', d: 5, nota: 'Leva o sangue que não foi filtrado, já concentrado, para a rede que abraça o túbulo.' }, { t: 'Glomérulo', em: 'glomerulo', d: 4.6, nota: 'Novelo de capilares com poros. Proteína na urina é sinal de que esta barreira foi lesada.' }, { t: 'Cápsula', em: 'capsula', d: 6, nota: 'Recebe o filtrado, que se parece com o plasma sem as proteínas. Ainda não é urina.' }] },
    { trilho: 'Reabsorção', quando: 'Logo em seguida', onde: 'O túbulo proximal', titulo: ['Devolver', 'o que serve.'], tom: 'torax', lugar: tubulo, dura: 13,
      texto: 'O filtrado leva embora coisas valiosas, e o túbulo proximal as busca de volta. Suas células gastam ATP para recuperar toda a glicose e os aminoácidos, junto com a maior parte da água e dos sais. Mais adiante ocorre o inverso, a secreção: H⁺, K⁺ e remédios passam do sangue para o túbulo.',
      gancho: 'Descer a alça',
      planos: [{ u: 0, de: [-6, 4.6, 13], para: [-6.4, 2.6, 0] }, { u: .5, de: [-1.4, 4.4, 10.4], para: [-3.6, 2.6, 0] }, { u: 1, de: [0, 3.6, 13], para: [-3.6, 1.8, 0] }], retrato: .6,
      rotulos: [{ t: 'Túbulo proximal', em: 'proximal', d: 4.4, nota: 'Se há glicose demais no sangue, os transportadores não dão conta, e ela aparece na urina: é o que ocorre no diabetes.' }, { t: 'Capilar', em: 'capilar', d: 4, nota: 'Vem da arteríola eferente. O que o túbulo devolve entra aqui e volta à circulação.' }, { t: 'Túbulo distal', em: 'distal', d: 4.6, nota: 'Aqui a aldosterona manda reabsorver Na⁺ e secretar K⁺. A água segue o sódio, e a pressão sobe.' }] },
    { trilho: 'Alça de Henle', quando: 'No meio do caminho', onde: 'A medula do rim', titulo: ['Sal embaixo', 'para puxar água.'], tom: 'torax', lugar: tubulo, dura: 13,
      texto: 'A alça desce até a medula e volta. O ramo que desce deixa sair água; o que sobe não deixa, mas bombeia sal para fora. O resultado é uma medula cada vez mais salgada em direção ao fundo. É esse sal que vai atrair a água do ducto coletor na hora de concentrar a urina.',
      gancho: 'Quem abre a porta da água?',
      planos: [{ u: 0, de: [0, 3.6, 13], para: [-3.6, 1.8, 0] }, { u: .45, de: [1, -2.6, 18], para: [-2.8, -4, 0] }, { u: 1, de: [-.6, -4.6, 14.5], para: [-2.4, -5.6, 0] }], retrato: .5,
      rotulos: [{ t: 'Ramo descendente', em: 'desce', d: 4, nota: 'Fino e permeável à água, que sai por osmose para a medula salgada. O filtrado fica concentrado.' }, { t: 'Ramo ascendente', em: 'sobe', d: 4, nota: 'Impermeável à água. Tira sal do filtrado e o deixa na medula: é ele que constrói o gradiente.' }, { t: 'Medula salgada', em: 'medula', d: 5, nota: 'Mamíferos de deserto costumam ter alças bem longas e, por isso, conseguem urina muito concentrada.' }, { t: 'Ducto coletor', em: 'coletor', d: 5, nota: 'Recebe vários néfrons e atravessa toda essa região salgada antes de chegar à pelve.' }],
      previsao: { pergunta: 'Quem bebe muita água em pouco tempo tem:', opcoes: ['Mais ADH no sangue', 'Menos ADH no sangue'], certa: 1, porque: 'O sangue diluído inibe a liberação do hormônio. Sem ele, a água fica no ducto e a urina sai clara.' } },
    { trilho: 'ADH', quando: 'Quando falta água', onde: 'Parede do ducto coletor', titulo: ['Um hormônio', 'abre as portas.'], tom: 'nucleo', lugar: ducto, dura: 14,
      texto: 'Sem hormônio, esta parede quase não deixa passar água, e a urina sai diluída. Quando o sangue fica concentrado, o hipotálamo produz ADH, e a neuro-hipófise o libera. Ele se prende à célula pelo lado do sangue, e canais guardados dentro dela sobem à membrana. A água então passa para a medula salgada.',
      gancho: 'E nos outros animais?',
      planos: [{ u: 0, de: [-1.4, .6, 23], para: [-4.6, -1.2, 0] }, { u: .45, de: [-.6, .8, 17.5], para: [-4, -1.1, 0] }, { u: 1, de: [.6, 2.4, 20], para: [-4.2, -1, 0] }], retrato: .92,
      rotulos: [{ t: 'Canal de água', em: 'porta', d: 4.4, nota: 'A aquaporina. A água passa por osmose, sem gasto de ATP: o hormônio só coloca a porta no lugar.' }, { t: 'ADH', em: 'adh', d: 4.4, nota: 'Também chamado vasopressina. O álcool inibe sua liberação: por isso quem bebe urina mais e se desidrata.' }, { t: 'Futura urina', em: 'urina', d: 5.5, nota: 'Perde água pelos canais e fica concentrada. Sem ADH suficiente, a pessoa chega a urinar muitos litros por dia.' }] },
    { trilho: 'Outros bichos', quando: 'Ao longo da evolução', onde: 'Na água e em terra', titulo: ['O mesmo nitrogênio,', 'três destinos.'], tom: 'linfa', lugar: animais, dura: 13,
      texto: 'Quebrar proteína sempre gera amônia, que é muito tóxica. O peixe tem água de sobra e a solta diluída. Mamíferos gastam energia para transformá-la em ureia, menos tóxica. Aves produzem ácido úrico, que quase não se dissolve: sai como pasta e poupa água.',
      gancho: '',
      planos: [{ u: 0, de: [-1.6, 1.8, 12.5], para: [-3, .2, 0] }, { u: .45, de: [3.4, .8, 13.5], para: [1.2, -1.3, 0] }, { u: 1, de: [3.2, 1.6, 21.5], para: [1.3, -1.6, 0] }], retrato: 1,
      rotulos: [{ t: 'Amônia', em: 'amonia', d: 5, nota: 'Muito solúvel e muito tóxica. Sai principalmente pelas brânquias e exige muita água em volta.' }, { t: 'Ureia', em: 'ureia', d: 6, nota: 'Feita no fígado a partir de amônia e gás carbônico. Bem menos tóxica, pode esperar na bexiga.' }, { t: 'Ovo com casca', em: 'urico', d: 4.6, nota: 'O embrião não tem para onde mandar o resíduo. O ácido úrico, insolúvel, fica guardado no alantoide sem intoxicá-lo.' }, { t: 'Ave', em: 'galinha', d: 6, nota: 'Insetos e muitos répteis também usam ácido úrico. É caro de fabricar, mas economiza água.' }] },
  ],
  fecho: 'Filtrar é pressão e tamanho; reabsorver é escolher. A alça salga a medula, e o ADH abre a porta para a água sair. Amônia pede muita água, ureia pede menos, e ácido úrico quase nenhuma, por isso cabe num ovo.',
};
