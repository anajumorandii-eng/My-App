import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { bicamada, bolinhas, canal, Folha, nuvem, passeio, soltos } from '../pecasMembrana';
import { espalhar } from '../pecasSangue';
import { formaDoADH } from '../pecasRim';
import { celula, comando, pancreas, sumir, tireoide, veia, viagem } from '../pecasGlandulas';

const pecaPequena = (k = 1) => bolinhas([[0, 0, 0, .16], [.2, .06, 0, .13], [-.18, .08, 0, .12]]).scale(k, k, k);
/** Vaivém entre dois estados, com parada nas pontas. */
const vaivem = (t: number, ritmo = .5, fase = .6) => suave(.5 + 1.1 * Math.sin((t - 21) * ritmo + fase));

/** Glândula, vaso e duas células: só uma tem o encaixe. */
const mensagem: Lugar = v => {
  const vaso = veia(v, [v3(-14, -1.2, -1), v3(-4, -.6, 0), v3(3, -.9, 0), v3(9, -.4, 0), v3(18, -1.4, -2)], 1.25), G = [[-.6, 3], [.7, 3.7], [.9, 2.5], [-.1, 4.3], [-1.6, 3.9]].map(([x, y], i) => celula(v, .82, i % 2 ? '#e8a05a' : '#e2b46a', { em: [x, y, Math.sin(i * 2) * .5] }));
  const sem = celula(v, 1.35, '#7fb0d8', { em: [4, 3.1, -.3] }), com = celula(v, 1.5, '#e58a9a', { em: [7.5, 2.9, .2] }, 46), bocas = com.D.map((d, i) => ({ d, i })).filter(x => x.d.y < .25 && x.d.z > -.35).map(x => x.i);
  const boa = viagem(v, pecaPequena(1.05), '#ffd23e', 46, { de: () => G[Math.floor(v.sorte() * 5)].position.clone().add(v.naEsfera(.4)), curva: vaso.curva, entra: .42, sai: .69, para: i => com.boca(bocas[i % bocas.length]), r: .7 });
  const perdida = viagem(v, pecaPequena(1.05), '#ffd23e', 20, { de: () => G[Math.floor(v.sorte() * 5)].position.clone().add(v.naEsfera(.4)), curva: vaso.curva, entra: .42, sai: .58, para: i => v3(4 + Math.sin(i * 2.4) * 1.9, 1.5 + Math.cos(i * 1.7) * .3, 1), r: .7 });
  v.multidao(['#a8504a', '#c98a6a'], 60, 10, 26, .3);
  v.ponto('glandula', () => v3(.3, 3.9, .8)); v.ponto('vaso', () => v3(2.4, -.6, 1.2)); v.ponto('alvo', () => com.boca(bocas[2])); v.ponto('surda', () => v3(4, 3.6, 1));
  return t => { vaso.mover(t); let k = 0; boa(t, 1, () => { k++; }); perdida(t, 1); com.brilho.value = Math.min(1, k * .16); };
};

/** O hipotálamo manda na hipófise por dois caminhos: fios para trás, sangue para a frente. */
const D = 96;
const mestra: Lugar = v => {
  const c = comando(v, D), A = v3((.098 - .082) * D, (-.072 + .04) * D, .4), N = v3((.083 - .082) * D, (-.072 + .04) * D, .4), topo = v3(-.2, 3, 1.2), vaso = veia(v, [v3(-9, -6.6, -2), v3(-2, -5.4, .3), v3(2.4, -5.1, .6), v3(8, -6, 0), v3(16, -8, -3)], .85, { n: 34 });
  const fio = new THREE.CatmullRomCurve3([topo, v3(-.15, 1.2, .9), v3(-.05, -.6, .55), v3(0, -1.9, .7), N.clone().add(v3(0, 0, .9))]), P = 70, pronto = nuvem(v, formaDoADH().scale(.24, .24, .24), '#6fb4ff', P, .7), d = Array.from({ length: P }, () => ({ u: v.sorte(), j: v.naEsfera(.3), s: v.entre(.34, .62) })), q = v3();
  const Q = 40, ordem = nuvem(v, bola(.1, 6), '#ffe27a', Q, 1), CORES = ['#7be08a', '#ff9a4a', '#ff7ab8', '#c79bff', '#fff2b0'], varios = CORES.map(x => nuvem(v, pecaPequena(.72), x, 18, .7)), e = CORES.map(() => Array.from({ length: 18 }, () => ({ u: v.sorte(), j: v.naEsfera(.8), s: v.entre(.5, .82) })));
  v.ponto('hipotalamo', () => v3(.4, 2.9, 1.6)); v.ponto('neuro', () => N.clone().add(v3(-.7, -.2, 1.1))); v.ponto('adeno', () => A.clone().add(v3(.7, .1, 1.3))); v.ponto('visao', () => v3(4.2, 1.1, .8));
  return (t, f) => {
    sumir(c.cerebro, trecho(f, .1, .42)); vaso.mover(t); c.acendeH.value = .5 + .5 * Math.sin(t * 2); c.acende.value = .5 + .5 * Math.sin(t * 2 - 1.4);
    pronto(t, (i, p) => { const x = d[i], u = (x.u + t * .06) % 1; if (u < .62) fio.getPoint(u / .62, p).addScaledVector(x.j, .5); else { const k = (u - .62) / .38; vaso.curva.getPoint(mistura(.33, x.s, k), q).add(x.j); p.copy(N).setZ(1.3).lerp(q, suave(k * 2)); } return suave(u * 12) * suave((1 - u) * 10) * 1.1; });
    ordem(t, (i, p) => { const u = (i / Q + t * .09) % 1; p.set(mistura(.7, A.x, u) + Math.sin(i * 2.3) * .25, mistura(1.4, A.y + .8, u), 1.1 + Math.cos(i * 1.9) * .2); return Math.sin(u * Math.PI); });
    varios.forEach((m, k) => m(t, (i, p) => { const x = e[k][i], u = (x.u + t * .07) % 1; vaso.curva.getPoint(mistura(.45, x.s, u), q).addScaledVector(x.j, .7); p.copy(A).setZ(1.5).addScaledVector(x.j, .5).lerp(q, suave(u * 2.2)); return suave(u * 10) * suave((1 - u) * 8); }));
  };
};

/** Fase 0–1: iodo entra, T3 e T4 saem. 1–2: falta iodo, sobra TSH, a glândula incha. */
const pescoco: Lugar = v => {
  const T = tireoide(v, 21, { em: [3, 2.2, 0] }), P = T.pele.attributes.position, N = T.pele.attributes.normal, onde = () => { for (;;) { const i = Math.floor(v.sorte() * P.count), n = v3().fromBufferAttribute(N, i); if (n.z > .1) return { p: v3().fromBufferAttribute(P, i).add(T.position), n }; } };
  const I = 90, iodo = nuvem(v, bola(.13, 8), '#a06bff', I, .8), i0 = Array.from({ length: I }, () => ({ ...onde(), u: v.sorte(), j: v.naEsfera(v.entre(4, 8)) })), H = 110, t4 = nuvem(v, pecaPequena(.85), '#ffd060', H, .75), h0 = Array.from({ length: H }, () => ({ ...onde(), u: v.sorte(), j: v.naEsfera(v.entre(4, 9)) })), S = 100, tsh = nuvem(v, pecaPequena(1), '#6fe08a', S, .75), s0 = Array.from({ length: S }, () => ({ ...onde(), u: v.sorte(), x: v.entre(-6, 6) }));
  v.multidao(['#a8554a', '#c97a62'], 60, 13, 28, .3); const m = v3(); T.pele.computeBoundingBox(); T.pele.boundingBox!.getCenter(m).add(T.position);
  v.ponto('tireoide', () => v3(m.x + 1.7 + T.cresce.value * .8, m.y, m.z + 1.4)); v.ponto('traqueia', () => v3(m.x, m.y - 4.2, m.z)); v.ponto('laringe', () => v3(m.x, m.y + 4, m.z + .6)); v.ponto('iodo', () => v3(m.x + 4.6, m.y - 1.2, m.z + 2)); v.ponto('tsh', () => v3(m.x - 1.4, m.y + 3.6, m.z + 2.6));
  return (t, f) => {
    const falta = trecho(f, 1.02, 1.3), k = 1 - falta; T.cresce.value = falta * (.82 + .1 * Math.sin(t * 1.6)); T.acende.value = k;
    iodo(t, (i, p) => { const x = i0[i], u = (x.u + t * .1) % 1; p.copy(x.p).addScaledVector(x.n, .1).addScaledVector(x.j, Math.pow(1 - u, 1.4)); return (i / I < k * .94 + .04 ? 1 : 0) * suave(u * 6) * suave((1 - u) * 10); });
    t4(t, (i, p) => { const x = h0[i], u = (x.u + t * .09) % 1; p.copy(x.p).addScaledVector(x.n, u * 2.4).addScaledVector(x.j, u * u); return (i / H < k * .95 + .03 ? 1 : 0) * suave(u * 10) * suave((1 - u) * 5); });
    tsh(t, (i, p) => { const x = s0[i], u = (x.u + t * .1) % 1; p.set(m.x + x.x * .6, m.y + 9, m.z + 3).lerp(x.p, suave(u)).addScaledVector(x.n, .3 + T.cresce.value * .9); return (i / S < mistura(.16, 1, falta) ? 1 : 0) * suave(u * 6) * suave((1 - u) * 8); });
  };
};

/** O osso é o cofre do cálcio. Um hormônio saca, o outro deposita. */
const osso: Lugar = v => {
  const g = new THREE.PlaneGeometry(34, 16, 220, 110); g.rotateX(-Math.PI / 2); const p = g.attributes.position, alt = (x: number, z: number) => .5 * Math.sin(x * .55 + 1) * Math.cos(z * .5) + .22 * Math.sin(x * 1.7 + z * 1.2) - 1.15 * Math.exp(-((x - 2.2) ** 2 + (z - .6) ** 2) / 3.2) - .5 * Math.max(0, z - 2.5) ** 1.3; for (let i = 0; i < p.count; i++) p.setY(i, alt(p.getX(i), p.getZ(i))); g.computeVertexNormals();
  const Y = -2.2, saca = { value: 0 }, um = { saca }; v.malha(g, { cor: '#f2e3c4', mancha: '#c9a878', manchas: .6, relevo: .55, grao: .9, pele: [.3, .3, .5, .2], contorno: .5, borda: '#fff6e0', lustro: .3, uniforms: um, cabeca: 'uniform float saca;', pinta: 'vec2 d = vP.xz - vec2(2.2, .6); aceso += saca * exp(-dot(d, d) * .35) * .5;' }, { em: [0, Y, 0] });
  // O osteoclasto junta vários núcleos e rói embaixo de si; os osteoblastos trabalham em fila.
  const roe = v.grupoVazio({ em: [2.2, Y + .55, .6] }), corpo = bola(1.75, 26); { const q = corpo.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), r = Math.hypot(q.getX(i), q.getZ(i)), a = Math.atan2(q.getZ(i), q.getX(i)); q.setY(i, y > 0 ? y * .78 : y * .62 + .1 * Math.sin(r * 9) * Math.sin(a * 11)); q.setX(i, q.getX(i) * 1.18); } corpo.computeVertexNormals(); }
  v.casca(corpo, { cor: '#c97ab8', mancha: '#8f4a90', manchas: .5, relevo: .16, grao: 1, opaco: .3, contorno: 1, borda: '#ffe0f8', lustro: .6, mole: .08, onda: .4, uniforms: um, cabeca: 'uniform float saca;', pinta: 'aceso += saca * .25;' }, { pai: roe }); [[-.7, .3, .4], [.1, .5, .7], [.8, .25, .3], [-.2, .2, -.5], [.6, .45, -.5]].forEach(q => v.malha(bola(.34, 12), { cor: '#7a5ad0', mancha: '#4f3a98', manchas: .5, relevo: .2, contorno: .8, borda: '#e0d0ff' }, { pai: roe, em: q as [number, number, number] }));
  const blastos = Array.from({ length: 7 }, (_, i) => { const x = 5.3 + (i % 4) * 1.05 + (i > 3 ? .5 : 0), z = i > 3 ? -.4 : .9; const c = celula(v, .56, '#6fb89a', { em: [x, Y + alt(x, z) + .5, z] }); return c; });
  const vaso = veia(v, [v3(-14, 3.6, -2), v3(-3, 3.4, 0), v3(3, 3.1, .3), v3(9, 3.6, 0), v3(18, 3, -2)], 1.05, { n: 44 }), C = 210, ca = nuvem(v, bola(.1, 7), '#f4fff0', C, 1), c0 = Array.from({ length: C }, () => ({ u: v.sorte(), a: v.entre(0, 6.283), r: Math.sqrt(v.sorte()), j: v.naEsfera(.75), s: v.entre(.38, .62), b: Math.floor(v.sorte() * 7) })), q = v3();
  const pth = nuvem(v, pecaPequena(1), '#ff9a4a', 26, .8), calc = nuvem(v, pecaPequena(1), '#5ad0ff', 26, .8), h0 = Array.from({ length: 26 }, () => ({ u: v.sorte(), j: v.naEsfera(.6) }));
  v.ponto('clasto', () => v3(1.4, Y + 1.5, 1.6)); v.ponto('blasto', () => blastos[1].position.clone().add(v3(.4, .4, .4))); v.ponto('calcio', () => v3(3.2, .9, .8)); v.ponto('sangue', () => v3(5.6, 3.4, 1));
  return t => {
    const k = vaivem(t, .42, .9); saca.value = k; vaso.mover(t); blastos.forEach(b => { b.brilho.value = 1 - k; });
    ca(t, (i, p) => { const x = c0[i], sobe = i / C < k, u = (x.u + t * .1) % 1, w = sobe ? u : 1 - u; vaso.curva.getPoint(mistura(x.s, x.s + (sobe ? .1 : -.05) , w), q).add(x.j); if (sobe) p.set(2.2 + Math.cos(x.a) * x.r * 1.9, Y - .5, 1.9 + Math.sin(x.a) * x.r * .5); else p.copy(blastos[x.b].position).add(v3(Math.cos(x.a) * .6, -.4, .5)); p.lerp(q, suave(w)); p.x += Math.sin(w * 6 + i) * .2; return suave(u * 8) * suave((1 - u) * 8); });
    for (const [m, forca] of [[pth, k], [calc, 1 - k]] as const) m(t, (i, p) => { const x = h0[i]; vaso.curva.getPoint((x.u + t * vaso.anda) % 1, p).add(x.j); return forca; });
  };
};

/** O pâncreas inteiro ao fundo e uma ilhota ampliada à frente, que troca de hormônio com a glicose do sangue. */
const ilhota: Lugar = v => {
  pancreas(v, 19, { em: [2, 1.4, -3] }); const beta = { value: 0 }, L = espalhar(120), n = L.map((_, i) => i % 4 === 0), centro = v3(6, -.6, 2.6), I0 = v.grupoVazio({ em: centro.toArray() });
  v.muitas(bola(.36, 12), { cor: '#ffffff', relevo: .16, grao: 1.6, contorno: .9, borda: '#fff4e0', lustro: .5, uniforms: { beta }, cabeca: 'uniform float beta;', pinta: 'float ehBeta = step(vCor.r, vCor.b); aceso += .7 * mix(1. - beta, beta, ehBeta) * (.6 + .4 * sin(tempo * 3. + vM.x * 4. + vM.y * 3.));' }, 120, (i, o, c) => { o.position.copy(L[i]).multiplyScalar(i % 4 === 0 ? 1.75 : 1.2 + .5 * v.sorte()); o.scale.setScalar(v.entre(.85, 1.15)); c.set(n[i] ? '#f09a4a' : '#5f8fe8'); }, { pai: I0 });
  const via = new THREE.CatmullRomCurve3([v3(-6, -3.4, 0), v3(1.5, -2.2, 2.4), v3(4.2, -1.6, 4.7), v3(6.4, .2, 5), v3(7.6, 1.8, 3.6), v3(12, 3.8, 0)]), vaso = veia(v, via.points, .5, { n: 40, anda: 1.2 }), A = 150, ac = nuvem(v, new THREE.CylinderGeometry(.1, .1, .06, 6), '#fff0b0', A, 1), a0 = Array.from({ length: A }, () => ({ u: v.sorte(), j: v.naEsfera(.36) }));
  const sai = (cor: string) => { const m = nuvem(v, pecaPequena(.72), cor, 60, .85), d = Array.from({ length: 60 }, () => ({ u: v.sorte(), s: v.entre(.42, .66), p: v.naEsfera(1.3), j: v.naEsfera(.3) })), q = v3(); return (t: number, k: number) => m(t, (i, p) => { const x = d[i], u = (x.u + t * .09) % 1; vaso.curva.getPoint(Math.min(.98, x.s + Math.max(0, u - .4) * .5), q).add(x.j); p.copy(centro).add(x.p).lerp(q, suave(u * 2.4)); return i / 60 < k ? suave(u * 10) * suave((1 - u) * 7) : 0; }); }, ins = sai('#7fc4ff'), glu = sai('#ff9a3c');
  v.ponto('beta', () => centro.clone().add(v3(-.9, .9, 1.4))); v.ponto('alfa', () => centro.clone().add(v3(1.5, -.8, 1))); v.ponto('ducto', () => v3(2.6, 2.4, -3)); v.ponto('duodeno', () => v3(-.6, -.6, -3.4)); v.ponto('sangue', () => v3(2, -2.1, 3));
  return t => { const k = vaivem(t, .42, .9); beta.value = k; vaso.mover(t); ac(t, (i, p) => { const x = a0[i]; vaso.curva.getPoint((x.u + t * vaso.anda) % 1, p).add(x.j); return i / A < mistura(.18, 1, k) ? 1 : 0; }); ins(t, k); glu(t, 1 - k); };
};

/** A porta da glicose só vem à membrana quando a insulina se encaixa no receptor. */
const porta: Lugar = v => {
  const f0 = new Folha(), C: [number, number][] = [[-1.6, 1.4], [.9, -.6], [3, 1.5], [5.2, 0], [7.4, 1.5]], R: [number, number][] = [[-.3, 2.1], [4.2, 2.2], [6.4, -1.2]], g0 = v.grupoVazio({ em: [0, .6, 0] }); f0.u.balanco.value = .1;
  bicamada(v, f0, { raio: 15, passo: .46, frente: 2.9, fundo: 9, cabeca: '#e8a05a', dentro: '#d9785c' }, { pai: g0 });
  const portas = C.map(([x, z]) => canal(v, f0, { cor: '#58b8a0', mancha: '#2f8a80', borda: '#d8fff2', x, z, n: 6, raio: .55, alto: 1.3 })), bolsas = C.map(([x, z]) => { const b = v.grupoVazio({ em: [x, 0, z] }); v.casca(bola(1.05, 14), { cor: '#f0b878', opaco: .16, contorno: .9, borda: '#ffe6c0', lustro: .5 }, { pai: b }); return b; });
  R.forEach(([x, z]) => { const m = canal(v, f0, { cor: '#e0608c', mancha: '#a83a78', borda: '#ffd0e4', x, z, n: 4, raio: .42, alto: 1.7 }).malha; m.position.y = .6 + .35; });
  const N = 24, ins = nuvem(v, pecaPequena(1.5), '#6fb8ff', N, .7), n0 = Array.from({ length: N }, (_, i) => ({ de: v3(v.entre(-6, 11), v.entre(6, 9), v.entre(-3, 3)), ate: i < 6 ? v3(R[i % 3][0] + (i < 3 ? -.35 : .35), 3.05, R[i % 3][1]) : v3(v.entre(-4, 9), v.entre(3.2, 5.6), v.entre(-3, 2)) }));
  const G = 300, gl = soltos(v, G, { raio: 1, forma2: new THREE.CylinderGeometry(.17, .17, .1, 6), cor: '#ffcf5a', luz: .6, contorno: .9, borda: '#fffbe0', relevo: 0 }), a0 = Array.from({ length: G }, (_, i) => ({ c: i % C.length, x: v.entre(-9, 14), y: v.entre(2.4, 6.4), z: v.entre(-6, 2.6), u: v.sorte(), w: v.entre(.08, .13), j: v.naEsfera(), passa: v.sorte() < .55 })), q = v3();
  v.ponto('insulina', () => v3(R[1][0] - .3, 3.1, R[1][1])); v.ponto('receptor', () => v3(R[1][0], 1.6, R[1][1] + .4)); v.ponto('porta', () => v3(C[3][0] + .3, .9 + portas[3].malha.position.y - .6, C[3][1] + .6)); v.ponto('glicose', () => v3(1.4, 3.9, 1.6)); v.ponto('dentro', () => v3(2.4, -2.4, 1.4));
  return t => {
    f0.u.tempo.value = t; const k = vaivem(t, .42, .9), sobe = trecho(k, .3, .8); ins(t, (i, p) => { const x = n0[i]; p.copy(x.de).lerp(x.ate, trecho(k, .02, .4)).add(passeio(i, t, i < 6 ? .03 : .2)); return trecho(k, 0, .15); });
    portas.forEach((c, i) => { const y = mistura(-2.9 + Math.sin(i * 2.1) * .5, .6, sobe); c.malha.position.y = y; bolsas[i].position.y = y; bolsas[i].scale.setScalar(Math.max(.001, 1 - trecho(sobe, .7, 1))); bolsas[i].visible = sobe < .99; c.abre.value = trecho(sobe, .85, 1) * .7; });
    gl.mover((i, o) => { const x = a0[i], u = (x.u + t * x.w) % 1, passa = x.passa ? trecho(sobe, .8, 1) : 0; q.set(x.x, x.y, x.z).add(passeio(i, t, .35)); if (passa > 0) { const [cx, cz] = C[x.c], w = v3(cx, mistura(4.4, -4.4, u), cz); const funil = suave(Math.abs(w.y - .6) / 3.4); w.x += x.j.x * funil * 2; w.z += x.j.z * funil * 1.4; q.lerp(w, passa); o.scale.setScalar(Math.max(.001, mistura(1, suave(u * 8) * suave((1 - u) * 6), passa))); } o.position.copy(q); o.rotation.set(t * .5 + i, i * 1.3, t * .3); });
  };
};

export const endocrinaUm: Mergulho = {
  id: 'summary-biologia-coordenacao-endocrina-i', materia: 'biologia', nome: 'Mensagens pelo sangue', orgaos: ['hipofise', 'tireoide', 'pancreas'],
  atos: [
    { trilho: 'O hormônio', quando: 'Minutos a dias', onde: 'Da glândula ao alvo', titulo: ['Passa por todas.', 'Fala com uma.'], tom: 'sangue', lugar: mensagem, dura: 12,
      texto: 'A glândula endócrina não tem ducto: ela solta o hormônio direto no sangue, e ele passa por quase todas as células. Só responde quem tem o receptor onde ele se encaixa. Por isso o recado é mais lento que o impulso nervoso, mas alcança longe e dura mais.',
      gancho: 'Quem manda nas glândulas?',
      planos: [{ u: 0, de: [-1, 5, 19], para: [2.8, 1.8, 0] }, { u: .5, de: [4, 2.8, 18.5], para: [4, 1.6, 0] }, { u: 1, de: [6.5, 2.4, 17], para: [4.7, 1.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Glândula', em: 'glandula', d: 5, nota: 'Endócrina: lança no sangue. Exócrina, como a salivar: lança por um ducto, para fora ou numa cavidade.' }, { t: 'Hormônio no sangue', em: 'vaso', d: 5, nota: 'Ele não procura o órgão. É levado pela circulação e só age onde encontra encaixe.' }, { t: 'Célula com receptor', em: 'alvo', d: 4.6, nota: 'O encaixe dispara a resposta. Ela brilha aqui cada vez que o hormônio chega.' }, { t: 'Sem receptor', em: 'surda', d: 5, nota: 'Recebe o mesmo sangue e o mesmo hormônio, e nada acontece.' }] },
    { trilho: 'Hipófise', quando: 'O tempo todo', onde: 'Na base do cérebro', titulo: ['Uma ervilha', 'com dois patrões.'], tom: 'nervo', lugar: mestra, dura: 14,
      texto: 'O hipotálamo comanda a hipófise por dois caminhos. Para trás vão fibras nervosas: ele fabrica ADH e ocitocina, e a neuro-hipófise só guarda e libera. Para a frente vai um recado químico: a adeno-hipófise fabrica os próprios hormônios e com eles comanda outras glândulas.',
      gancho: 'Seguir um deles até o pescoço',
      planos: [{ u: 0, de: [8, 4, 46], para: [-3, 1, 0] }, { u: .45, de: [1, .5, 21], para: [-.2, -1, 0] }, { u: 1, de: [2, -.5, 18.5], para: [.2, -1.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Hipotálamo', em: 'hipotalamo', d: 6, nota: 'Une os dois sistemas: é tecido nervoso que também fabrica hormônios.' }, { t: 'Neuro-hipófise', em: 'neuro', d: 5, nota: 'Armazena e libera ADH e ocitocina. Dizer que ela os produz é a pegadinha mais cobrada.' }, { t: 'Adeno-hipófise', em: 'adeno', d: 5, nota: 'Produz hormônio do crescimento, prolactina, TSH, ACTH, FSH e LH.' }, { t: 'Nervos ópticos', em: 'visao', d: 6, nota: 'Cruzam logo à frente. Por isso um tumor de hipófise pode atrapalhar a visão lateral.' }],
      previsao: { pergunta: 'Quem fabrica o ADH?', opcoes: ['A neuro-hipófise', 'O hipotálamo'], certa: 1, porque: 'A neuro-hipófise recebe o ADH pronto, por fibras nervosas, e só o libera no sangue.' } },
    { trilho: 'Tireoide', quando: 'O ritmo de base', onde: 'No pescoço', titulo: ['Ela regula', 'o fogo das células.'], tom: 'torax', lugar: pescoco, dura: 12,
      texto: 'A tireoide capta o iodo do sangue e monta com ele o T3 e o T4. Esses hormônios aceleram o metabolismo: mais oxigênio consumido, mais calor produzido. Em excesso, a pessoa emagrece, sente calor e o coração dispara. Em falta, engorda, sente frio e fica sonolenta.',
      gancho: 'E sem iodo?',
      planos: [{ u: 0, de: [9, 4, 25], para: [2.2, .2, 0] }, { u: .5, de: [5, 0, 18], para: [2.4, -1.7, 0] }, { u: 1, de: [2, -1, 16.5], para: [2.4, -2, 0] }], retrato: .8,
      rotulos: [{ t: 'Tireoide', em: 'tireoide', d: 5, nota: 'Dois lobos ligados na frente da traqueia. Atrás dela ficam quatro paratireoides, do tamanho de lentilhas.' }, { t: 'Laringe', em: 'laringe', d: 6, nota: 'A saliência no pescoço é cartilagem da laringe. A tireoide fica logo abaixo.' }, { t: 'Iodo', em: 'iodo', d: 5, nota: 'Entra na própria molécula do hormônio. Sem ele, não há T3 nem T4: por isso o sal é iodado.' }],
      previsao: { pergunta: 'Se faltar iodo, a tireoide…', opcoes: ['Encolhe', 'Aumenta'], certa: 1, porque: 'Sem T3 e T4 ninguém freia a hipófise. O TSH sobe, estimula sem parar, e a glândula cresce.' } },
    { trilho: 'Bócio', quando: 'Meses sem iodo', onde: 'No mesmo pescoço', titulo: ['Cresce porque', 'não consegue.'], tom: 'torax', lugar: pescoco, dura: 12,
      texto: 'Sem iodo, o hormônio não sai. O T4 baixo deixa de frear a hipófise, e o TSH, em verde, sobe. A glândula recebe a ordem de trabalhar o tempo todo e aumenta, sem produzir o que falta. Bócio é só isso: glândula crescida. Ele também aparece no hipertireoidismo.',
      gancho: 'Outro equilíbrio: o cálcio',
      planos: [{ u: 0, de: [2, -1, 16.5], para: [2.4, -2, 0] }, { u: .5, de: [0, -2, 17], para: [2.3, -2, 0] }, { u: 1, de: [1, -1, 18], para: [2.4, -1.8, 0] }], retrato: .8,
      rotulos: [{ t: 'TSH em excesso', em: 'tsh', d: 5, nota: 'Hormônio da adeno-hipófise que estimula a tireoide. É o T4 que deveria freá-lo.' }, { t: 'Tireoide aumentada', em: 'tireoide', d: 5, nota: 'Na criança, a falta desse hormônio também prejudica o crescimento e o desenvolvimento do cérebro.' }] },
    { trilho: 'Cálcio', quando: 'A cada refeição', onde: 'Na superfície do osso', titulo: ['O osso', 'é um cofre.'], tom: 'bancada', lugar: osso, dura: 12,
      texto: 'Quando o cálcio do sangue cai, as paratireoides soltam paratormônio, em laranja. O osso é corroído e o cálcio sobe para o vaso. Quando sobra cálcio, a calcitonina da tireoide, em azul, faz o contrário: a corrosão para e ele volta a ser depositado.',
      gancho: 'E o açúcar do sangue?',
      planos: [{ u: 0, de: [-2, 5, 19], para: [2.4, .6, 0] }, { u: .5, de: [3, 2.2, 17], para: [2.9, .1, 0] }, { u: 1, de: [6, 1.8, 15.5], para: [3.2, .2, 0] }], retrato: .85,
      rotulos: [{ t: 'Osteoclasto', em: 'clasto', d: 5, nota: 'Célula grande, de vários núcleos, que dissolve o osso. Trabalha mais quando há paratormônio.' }, { t: 'Osteoblastos', em: 'blasto', d: 4.6, nota: 'Depositam a matriz nova. Osso vivo é desfeito e refeito a vida inteira.' }, { t: 'Cálcio', em: 'calcio', d: 5, nota: 'O paratormônio também faz o rim poupar cálcio e o intestino absorver mais.' }, { t: 'Sangue', em: 'sangue', d: 5, nota: 'Para lembrar: a calcitonina guarda o cálcio no osso; o paratormônio o retira.' }] },
    { trilho: 'Ilhotas', quando: 'Depois de comer', onde: 'No pâncreas', titulo: ['Duas células,', 'ordens opostas.'], tom: 'torax', lugar: ilhota, dura: 13,
      texto: 'O pâncreas é misto. Pelo ducto, manda suco digestivo ao duodeno. Pelas ilhotas, manda hormônio ao sangue. Se a glicose sobe, as células beta, azuis, soltam insulina. Se ela cai, no jejum, as células alfa, laranja, soltam glucagon, e o fígado devolve glicose.',
      gancho: 'O que a insulina faz na célula?',
      planos: [{ u: 0, de: [0, 3, 22], para: [2, .8, -2] }, { u: .5, de: [3, 1, 19.5], para: [3, .2, 0] }, { u: 1, de: [5, .6, 18], para: [3.6, 0, 0] }], retrato: .8,
      rotulos: [{ t: 'Célula beta', em: 'beta', d: 5, nota: 'Produz insulina. No diabetes tipo 1, as defesas do próprio corpo destroem estas células.' }, { t: 'Célula alfa', em: 'alfa', d: 5, nota: 'Produz glucagon, que quebra o glicogênio do fígado e estimula a fabricar glicose nova.' }, { t: 'Ducto', em: 'ducto', d: 7, nota: 'A parte exócrina: enzimas e bicarbonato saem por aqui. A maior parte do pâncreas faz isso.' }] },
    { trilho: 'Insulina', quando: 'Glicose alta', onde: 'Na célula muscular', titulo: ['Ela não quebra.', 'Ela abre a porta.'], tom: 'citosol', lugar: porta, dura: 14,
      texto: 'A insulina se encaixa e a célula traz à membrana as portas que guardava dentro. A glicose entra. No diabetes tipo 1 falta insulina; no tipo 2 a célula responde pouco a ela. Nos dois, a glicose sobra no sangue, sai na urina e puxa água junto.',
      gancho: '',
      planos: [{ u: 0, de: [-3, 5, 18], para: [2.4, 1.2, 0] }, { u: .5, de: [3, 3, 16], para: [2.6, .8, 0] }, { u: 1, de: [6, 2.6, 15], para: [2.8, .8, 0] }], retrato: .85,
      rotulos: [{ t: 'Insulina', em: 'insulina', d: 4.6, nota: 'Encaixa no receptor do lado de fora. Ela mesma não entra para carregar a glicose.' }, { t: 'Porta de glicose', em: 'porta', d: 4.8, nota: 'Sem insulina, espera em bolsinhas dentro da célula. No músculo, o exercício também a leva à membrana.' }, { t: 'Glicose', em: 'glicose', d: 5, nota: 'Já dentro da célula, vira energia, glicogênio ou gordura.' }] },
  ],
  fecho: 'Sem iodo, o TSH sobe e a tireoide cresce. Insulina baixa a glicemia; glucagon a eleva.',
};
