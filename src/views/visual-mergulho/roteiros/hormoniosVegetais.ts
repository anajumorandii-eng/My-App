import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { bolinhas } from '../pecasMembrana';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, GOTA, RAIZ, relva, TERRA } from '../pecasEcologia';
import { ACUCAR, feixeDeTubos } from '../pecasFungos';
import { superficie } from '../pecasOrganela';
import { broto, FOLHA, folhinha, tomateiro } from '../pecasTecidoVegetal';

const { sin, cos, PI, sqrt } = Math;
const f = (x: number) => x.toFixed(4);
const AUXINA: OpcoesDoTecido = { cor: '#ff5a9a', luz: .5, contorno: .9, borda: '#ffe8f4', lustro: .8, relevo: 0 };
const CITOCININA: OpcoesDoTecido = { ...AUXINA, cor: '#5ab4ff', borda: '#e8f8ff' };
const GIBERELINA: OpcoesDoTecido = { ...AUXINA, cor: '#6af0b0', borda: '#f0fff8' };
const ABA: OpcoesDoTecido = { ...AUXINA, cor: '#ff9a2e', borda: '#fff0d0' };
const CAULE: OpcoesDoTecido = { cor: '#7ab84a', mancha: '#4a8a30', manchas: .5, relevo: .14, grao: 6, contorno: .5, borda: '#f4ffd8', lustro: .45 };
const PELE: Partial<OpcoesDoTecido> = { contorno: .3, lustro: .35, relevo: .05, borda: '#fff0d8' };
const ciclo = (t: number, s: number, k = .5) => (((t - 21) / s + k) % 1 + 1) % 1;
const sol = (v: Vivo, x: number, y: number, z: number, r = .55) => { v.malha(bola(r, 34), { cor: '#ffe06a', luz: 1.3, contorno: .6, relevo: 0 }, { em: [x, y, z] }); v.malha(bola(r * 2.1, 30), { cor: '#ffc84a', soma: true, luz: .3, opaco: .25, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 2.5);' }, { em: [x, y, z], ordem: 1 }); };

const poda: Lugar = v => {
  const Y = -3, X = 6.1, D = 7.4; chao(v, Y, '#5a4028', '#2e1c10'); const po = poeira(v, 150, '#fbffd8', .022); feixes(v, 6, 4, 7, '#fff4c8'); bosque(v, 'tomateiro', 2.8, [[2, -4.8, 1, 1], [10, -5, 1.1, 2], [7.4, -7, 1, 3], [4.6, -7.5, 1.1, 5]], Y);
  const corta = { value: 0 }, P = tomateiro(v, D, { em: [X, Y, 0], gira: [0, -.3, 0] }, { poda: corta }), Q = tomateiro(v, D, { em: [X, Y, 0], gira: [0, -.3, 0] }, { poda: { value: 1 }, ponta: true });
  const nos = [[.2, .85, 1], [.29, -.85, 2.4], [.38, .45, 4], [.43, -.3, 5.4]].map(([u, a, g], i) => { const B = tomateiro(v, 3 - i * .15, { em: [.02 * D * Math.sign(a), P.H * u, .02 * D], gira: [.25, g, -a], pai: P }); return B; });
  const ax = corrente(v, bola(1, 12), AUXINA, 60, .055, (i, u) => P.eixo(mistura(.9, .05, u), .02 * D * (.4 + sin(i * 2.4)), .02 * D + .1 + .05 * cos(i * 1.7)), .08);
  v.ponto('topo', () => P.eixo(corta.value ? .5 : .95).add(v3(.1, 0, .3))); v.ponto('aux', () => P.eixo(.18, .1, .2)); v.ponto('gema', () => nos[0].localToWorld(v3(0, .75, .1)));
  return t => { po(t); const u = ciclo(t, 15, .74), volta = trecho(u, .95, 1), k = suave(trecho(u, .22, .4)), g = suave(trecho(u, .4, .8)) * (1 - volta), dentro = u < .22 || u > .97; corta.value = dentro ? 0 : 1; Q.visible = !dentro && k < .99; Q.position.set(X + 1.6 * k, Y + .7 * sin(k * PI) - 1.2 * k * k, .9 * k); Q.rotation.z = -1.3 * k; Q.scale.setScalar(Math.max(.001, 1 - .6 * k * k)); ax(t, 1 - trecho(u, .26, .42) * (1 - volta)); nos.forEach((b, i) => b.scale.setScalar(Math.max(.001, .06 + (.94 - i * .06) * g))); };
};

const luz: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a4028', '#2e1c10'); const po = poeira(v, 160, '#ffe8b0', .024); sol(v, 3.1, 1.15, -2.5, .5); const curva = { value: 0 }; bosque(v, 'tomateiro', 2.4, [[2, -4.6, 1, 1], [9.8, -5, 1, 2], [6.4, -6, 1.1, 4]], Y); const P = tomateiro(v, 5.4, { em: [5.55, Y, .1], gira: [0, .5, 0] }, { curva });
  const L = 3.4, n = 13, m = 4, c0 = v3(8.25, Y + .15, .55), w = .3, cel = v.muitas(caixa(.94, .94, .94, .3, 10), { cor: '#ffffff', mancha: '#c8e8a0', manchas: .25, opaco: .93, denso: true, contorno: .8, borda: '#fbffe8', lustro: .7, relevo: .06 }, n * m, (i, _, c) => { c.set(['#ffe88a', '#d8e87a', '#a8d868', '#7ac060'][i % m]); }), o = new THREE.Object3D(), pos = (u: number, dx: number, t: number, q: THREE.Vector3) => { const T = Math.max(.001, t), R = L / T, a = T * u; return q.set(c0.x - R + (R + dx) * cos(a), c0.y + (R + dx) * sin(a), c0.z); };
  const ax = corrente(v, bola(1, 12), AUXINA, 64, .055, (i, u) => { const y = 1 - u, d = mistura(.62 * sin(i * 2.4), .42 + .2 * sin(i * 2.4), Math.min(1, u * 2.4)); return pos(y, d, curva.value, v3()).add(v3(0, 0, .2)); }, .08), fot = corrente(v, bola(1, 10), { cor: '#fff0a0', luz: 1.2, contorno: 0, relevo: 0 }, 44, .035, (i, u) => v3(3.4, 1, -1).lerp(v3(5.4 + 2.6 * (i % 2), -.9 + 1.2 * ((i * .618) % 1), .5), u), .2);
  v.ponto('sol', () => v3(3.75, .75, -1.5)); v.ponto('escuro', () => pos(.62, .62, curva.value, v3()).add(v3(.1, 0, .3))); v.ponto('claro', () => pos(.32, -.6, curva.value, v3()).add(v3(-.05, 0, .3))); return t => { po(t); const u = ciclo(t, 14, .62), k = suave(trecho(u, .1, .55)) * (1 - suave(trecho(u, .9, 1))); curva.value = .95 * k; for (let i = 0; i < n * m; i++) { const r = Math.floor(i / m), dx = ((i % m) - (m - 1) / 2) * w, T = Math.max(.001, curva.value), h = L / n; pos((r + .5) / n, dx, T, o.position); o.rotation.set(0, 0, T * (r + .5) / n); o.scale.set(w, h * (1 + dx * T / L * 1.6), w * 1.3); o.updateMatrix(); cel.setMatrixAt(i, o.matrix); } cel.instanceMatrix.needsUpdate = true; ax(t, trecho(u, 0, .08)); fot(t); };
};

const DOBRA = (L: number) => `vec3 forma(vec3 p) { float T = max(.001, dobra), R = ${f(L)} / T, a = T * clamp((p.x - .25) / ${f(L)}, 0., 1.5); if (p.x < .25) return p; return vec3(.25 + (R - p.y) * sin(a), R - (R - p.y) * cos(a), p.z); }`;
const gravidade: Lugar = v => {
  const T = -.35, zf = -.35, S0 = v3(6.1, -1.35, .35); corte(v, T, zf, TERRA, { cor: '#6a5a2a', mancha: '#3a2c12' }); relva(v, T, zf, 90); const po = poeira(v, 120, '#ffe8c0', .022); feixes(v, 5, 4, 7, '#fff0c0'); bosque(v, 'arbusto', 2.2, [[2.2, -5, 1, 1], [5.4, -7, 1, 2]], T);
  v.malha(bola(.5, 48), { cor: '#c8743a', mancha: '#7a3418', manchas: .7, grao: 3, relevo: .04, contorno: .45, borda: '#ffe8d0', lustro: .3, forma: 'vec3 forma(vec3 p) { return vec3(p.x * 1.35, p.y * .92 + .28 * p.x * p.x, p.z * .8); }' }, { em: [S0.x, S0.y, S0.z] });
  const dobra = { value: 0 }, LC = 1.55, LR = 1.45, opt = (o: OpcoesDoTecido, L: number): OpcoesDoTecido => ({ ...o, uniforms: { dobra }, cabeca: 'uniform float dobra;', forma: DOBRA(L) }), linha = (L: number) => [v3(.3, 0, 0), v3(.3 + L * .33, .03, 0), v3(.3 + L * .66, -.02, 0), v3(.3 + L, 0, 0)];
  const C = v.grupoVazio({ em: [S0.x + .2, S0.y, S0.z] }), R = v.grupoVazio({ em: [S0.x - .2, S0.y, S0.z], gira: [0, 0, PI] }); v.tubo(linha(LC), .12, opt({ ...CAULE, cor: '#b8d87a' }, LC), { pai: C }, 90, 22);
  for (const s of [1, -1]) { const g = folhinha(.36); g.scale(.75, .75, .75); g.rotateY(s * .5); g.rotateZ(s * .35); g.translate(.28 + LC, 0, 0); v.malha(g, opt(FOLHA, LC), { pai: C }); }
  feixeDeTubos(v, [linha(LR + .15)], (_, u) => .12 * (1 - .85 * u ** 3), opt({ ...RAIZ, cor: '#f4e4c4' }, LR), { pai: R }, 90, 20); feixeDeTubos(v, Array.from({ length: 110 }, (_, i) => { const x = .5 + (LR - .8) * ((i * .618) % 1), a = i * 2.39996, r = .28 * v.entre(.6, 1); return [v3(x, cos(a) * .09, sin(a) * .09), v3(x + .03, cos(a) * r * .6, sin(a) * r * .6), v3(x + .05, cos(a) * r, sin(a) * r)]; }), () => .008, opt({ cor: '#fff8e8', contorno: .8, borda: '#ffffff', relevo: 0 }, LR), { pai: R }, 8, 5);
  const ponto = (x: number, y: number, z: number, L: number) => { const T2 = Math.max(.001, dobra.value), r = L / T2, a = T2 * Math.max(0, (x - .25) / L); return x < .25 ? v3(x, y, z) : v3(.25 + (r - y) * sin(a), r - (r - y) * cos(a), z); };
  const ax = corrente(v, bola(1, 12), AUXINA, 80, .045, (i, u) => { const c = i % 2 === 0, L = c ? LC : LR, x = c ? .3 + L * (1 - u) : .3 + L * u, q = Math.min(1, u * 2.5), y = mistura(.1 * sin(i * 2.4), c ? -.13 - .03 * sin(i) : .13 + .03 * sin(i), q); return (c ? C : R).localToWorld(ponto(x, y, .1 + .05 * cos(i), L)); }, .09), peso = corrente(v, GOTA.g, { cor: '#fff0c8', opaco: .35, luz: .3, contorno: .6, relevo: 0 }, 1, .001, () => v3(0, -9, 0));
  v.ponto('caule', () => C.localToWorld(ponto(.3 + LC * .85, 0, .1, LC))); v.ponto('baixo', () => C.localToWorld(ponto(.75, -.16, .15, LC))); v.ponto('raiz', () => R.localToWorld(ponto(.3 + LR * .8, 0, .1, LR))); return t => { po(t); peso(t, 0); const u = ciclo(t, 15, .66); dobra.value = 1.45 * suave(trecho(u, .12, .6)) * (1 - suave(trecho(u, .92, 1))); ax(t); };
};

const vidro: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#5a6a78', '#36424e'); const po = poeira(v, 110, '#e8f4ff', .018), xs = [4.25, 6.1, 7.95], z = .1, R = .76, H = 2.3;
  const PV: OpcoesDoTecido = { cor: '#d8f0ff', opaco: .07, contorno: 1.1, borda: '#e0f4ff', lustro: 1.4, relevo: 0, lado: THREE.DoubleSide }, cal = [0, 1, 2].map(k => { const b = v.grupoVazio({ em: [xs[k], Y, z] }); v.malha(new THREE.LatheGeometry([[0, .03], [R * .9, .03], [R, .12], [R, H * .82], [R * .84, H * .94], [R * .84, H]].map(([x, y]) => new THREE.Vector2(x, y)), 60), PV, { pai: b, ordem: 12 }); v.malha(new THREE.CylinderGeometry(R * .9, R * .9, .24, 50), { cor: '#d8dce0', contorno: .4, lustro: .7, relevo: .02 }, { em: [0, H + .08, 0], pai: b }); v.malha(new THREE.CylinderGeometry(R * .95, R * .9, .72, 50), { cor: '#f0b860', opaco: .3, contorno: .5, borda: '#fff0c8', lustro: .8, relevo: .02 }, { em: [0, .42, 0], pai: b, ordem: 6 }); return b; });
  cal.forEach((b, k) => { v.muitas(bola(1, 18), { cor: '#c8dc8a', mancha: '#8ab050', manchas: .6, grao: 4, relevo: .2, contorno: .5, borda: '#fbffe0', lustro: .5 }, 34, (i, o, c) => { const p = v.naEsfera(1), q = sqrt(v.sorte()); o.position.set(p.x * .42 * q, .86 + Math.abs(p.y) * .32 * q, p.z * .36 * q); o.scale.setScalar(v.entre(.09, .17)); c.setScalar(v.entre(.85, 1.1)); }, { pai: b });
    if (k === 0) feixeDeTubos(v, Array.from({ length: 15 }, (_, i) => { const a = i * 2.39996, r = .2 + .5 * ((i * .618) % 1), s = .8; return [v3(cos(a) * .15, .85, sin(a) * .15), v3(cos(a) * r * .6, .62, sin(a) * r * .6), v3(cos(a) * r * s + .05 * sin(i * 3), .36, sin(a) * r * s), v3(cos(a) * r, .13 + .1 * ((i * .37) % 1), sin(a) * r)]; }), (_, u) => .032 * (1 - .75 * u), { ...RAIZ, cor: '#fff4dc', luz: .12 }, { pai: b }, 40, 9);
    if (k === 2) [[-.2, .1, .3, .85], [.02, .18, 0, 1.05], [.24, .05, -.28, .8], [.05, -.15, .12, .9]].forEach(([x, zz, a, L]) => broto(v, b, v3(x, 1.02, zz), L, a, '#8ac85a')); });
  const mis = (o: OpcoesDoTecido, n: readonly number[]) => { const l = n.flatMap((q, k) => Array.from({ length: q }, () => { const a = v.sorte() * PI * 2, r = sqrt(v.sorte()) * R * .82; return [xs[k] + cos(a) * r, Y + v.entre(.14, .7), z + sin(a) * r, v.sorte() * 9]; })); return corrente(v, bola(1, 12), o, l.length, .05, (i, u) => { const [x, y, zz, s] = l[i]; return v3(x + .05 * sin(u * 6.28 + s), y + .05 * cos(u * 6.28 + s), zz); }, .08); }, a = mis(AUXINA, [40, 18, 6]), c = mis(CITOCININA, [6, 18, 40]);
  v.ponto('raizes', () => v3(xs[0], Y + 1.1, z + .4)); v.ponto('calo', () => v3(xs[1], Y + 1.1, z + .4)); v.ponto('brotos', () => v3(xs[2] - .1, Y + 1.75, z + .3)); return t => { po(t); a(t); c(t); };
};

const semente: Lugar = v => {
  const po = poeira(v, 130, '#fff0d0', .02); v.multidao(['#a87a4a', '#8a5a30', '#c8a070'], 40, 9, 22, .5); const G = v.grupoVazio({ em: [6.3, -1, -.2], gira: [.1, -.22, -.12] }), A = 2.25, B = 1.55;
  const casca = superficie(40, 60, (u, w) => { const a = u * PI, b = PI + w * PI; return v3(-cos(a) * A * 1.07, sin(a) * cos(b) * B * 1.09, sin(a) * sin(b) * B * .75); }, false); v.malha(casca, { cor: '#c88a48', mancha: '#8a5020', manchas: .5, relevo: .12, grao: 3, contorno: .5, borda: '#ffe8c8', lustro: .5, lado: THREE.DoubleSide }, { pai: G });
  const borda = Array.from({ length: 81 }, (_, i) => v3(cos(i / 80 * PI * 2) * A * 1.06, sin(i / 80 * PI * 2) * B * 1.08, 0)); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(borda.slice(0, -1), true), 200, .07, 12, true), { cor: '#d89a50', mancha: '#9a6028', manchas: .4, contorno: .5, borda: '#fff0d8', lustro: .5 }, { pai: G });
  const nA = 58, al = Array.from({ length: nA }, (_, i) => { const a = -2.45 + i / (nA - 1) * 4.9; return [a, cos(a) * A * .95, sin(a) * B * .94] as const; }); v.muitas(caixa(.2, .22, .3, .4, 8), { cor: '#ffb0a0', mancha: '#e87a6a', manchas: .4, contorno: .8, borda: '#fff0ec', lustro: .7, relevo: .08 }, nA, (i, o) => { const [a, x, y] = al[i]; o.position.set(x, y, .02); o.rotation.z = a; }, { pai: G });
  const am: number[][] = []; for (let k = 0; k < 900 && am.length < 210; k++) { const x = v.entre(-1.05, A * .84), y = v.entre(-B, B) * .82; if ((x / (A * .86)) ** 2 + (y / (B * .83)) ** 2 > 1 || Math.hypot(x + 1.45, y + .1) < .8 || am.some(q => Math.hypot(q[0] - x, q[1] - y) < .15)) continue; am.push([x, y, v.entre(-.14, .06), v.entre(.7, 1.2)]); }
  const o = new THREE.Object3D(), grao = v.muitas(bola(.115, 14), { cor: '#fff8ec', mancha: '#e8dcc8', manchas: .3, contorno: .7, borda: '#ffffff', lustro: .8, relevo: .04 }, am.length, () => {}, { pai: G }); v.malha(bola(1, 40), { cor: '#f0d8a8', mancha: '#d8b478', manchas: .4, relevo: .06, contorno: .3 }, { em: [.35, 0, -.42], escala: [1.65, 1.25, .3], pai: G });
  const E = v.grupoVazio({ em: [-1.45, -.1, .12], pai: G }); v.malha(bola(1, 34), { cor: '#d8ec9a', mancha: '#a8cc60', manchas: .4, contorno: .6, borda: '#fbffe8', lustro: .6, relevo: .08 }, { escala: [.34, .62, .26], pai: E }); const rad = v.grupoVazio({ em: [-.05, -.45, .05], pai: E }), plu = broto(v, E, v3(0, .4, .08), .95, .15); v.tubo([v3(0, .1, 0), v3(-.1, -.4, .05), v3(-.02, -.85, .08), v3(-.16, -1.25, .05)], .085, { ...RAIZ, cor: '#fff0d8' }, { pai: rad }, 50, 16); v.malha(bola(.086, 16), { ...RAIZ, cor: '#fff0d8' }, { em: [-.16, -1.25, .05], pai: rad });
  const doE = (i: number) => v3(-1.3, -.1 + .4 * sin(i * 2.4), .35), gib = corrente(v, bola(1, 12), GIBERELINA, 44, .062, (i, u) => { const [, x, y] = al[(i * 13) % nA]; return G.localToWorld(doE(i).lerp(v3(x * .95, y * .95, .3), u)); }, .11), ami = corrente(v, v.proteina(.1, 4, 2), { cor: '#b45aff', luz: .3, contorno: .9, borda: '#f4e0ff', lustro: .7 }, 46, 1, (i, u) => { const [, x, y] = al[(i * 11) % nA], q = am[(i * 7) % am.length]; return G.localToWorld(v3(x, y, .25).lerp(v3(q[0], q[1], .2), u)); }, .13), ac = corrente(v, ACUCAR.g, ACUCAR.o, 50, .6, (i, u) => { const q = am[(i * 5) % am.length]; return G.localToWorld(v3(q[0], q[1], .22).lerp(doE(i), u)); }, .1);
  const aba = corrente(v, bola(1, 12), ABA, 46, .066, (i, u) => { const a = i * 2.39996, r = sqrt((i + .5) / 46); return G.localToWorld(v3(cos(a) * r * A * .85 + .05 * sin(u * 6.28 + i), sin(a) * r * B * .8 + .05 * cos(u * 6.28 + i), .3)); }, .08), agua = corrente(v, GOTA.g, { cor: '#6ac8ff', luz: .35, contorno: .9, borda: '#ffffff', lustro: 1, relevo: 0 }, 40, .08, (i, u) => { const a = i * 2.39996, r = mistura(1.7, .85, u); return G.localToWorld(v3(cos(a) * r * A, sin(a) * r * B, .3)); }, .1);
  v.ponto('gib', () => G.localToWorld(v3(-.75, .55, .35))); v.ponto('aleu', () => G.localToWorld(v3(al[44][1], al[44][2], .2))); v.ponto('amido', () => G.localToWorld(v3(.95, -.45, .25))); v.ponto('emb', () => E.localToWorld(v3(-.1, -.1, .3)));
  return t => { po(t); const u = ciclo(t, 17, .68), fim = 1 - suave(trecho(u, .94, 1)), g = suave(trecho(u, .3, .85)) * fim; aba(t, (1 - trecho(u, .14, .32)) + (1 - fim)); agua(t, trecho(u, .08, .16) * (1 - trecho(u, .4, .5))); gib(t, trecho(u, .28, .36) * fim); ami(t, trecho(u, .38, .48) * fim); ac(t, trecho(u, .46, .56) * fim); rad.scale.setScalar(Math.max(.001, .1 + .9 * g)); plu.scale.setScalar(Math.max(.001, .05 + .95 * g)); am.forEach((q, i) => { o.position.set(q[0], q[1], q[2]); o.scale.setScalar(q[3] * (1 - g * .62 * (.4 + .6 * ((i * .618) % 1)))); o.updateMatrix(); grao.setMatrixAt(i, o.matrix); }); grao.instanceMatrix.needsUpdate = true; };
};

const etileno: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#8a5a34', '#5a3418'); const po = poeira(v, 150, '#ffe8c0', .022); feixes(v, 5, 4, 7, '#ffe0a0');
  const M = v.grupoVazio({ em: [6.15, 0, .55], gira: [.12, .4, .06] }); M.add(criatura(v, 'maca', 2.1, {}, PELE)); encosta(M, Y);
  const L = [[4.35, .35, 2.75, 1.25, .2, 1.1], [8.1, .1, 2.85, 1.35, 2.2, 1.7], [6.3, -1.75, 2.7, 1.2, 4, 2.4]] as const, U = L.map(() => ({ value: 0 })); L.forEach(([x, z, D, gz, gy], i) => { const G = v.grupoVazio({ em: [x, 0, z], gira: [.1, gy, gz] }); G.add(criatura(v, 'manga', D, {}, { ...PELE, lustro: .5, uniforms: { madura: U[i] }, cabeca: 'uniform float madura;', pinta: 'float l = .55 + 1.5 * dot(cor, vec3(.4)), e = texture(ruido, vG * .35).r, k = smoothstep(e - .18, e + .18, madura * 1.5 - .25); vec3 verde = vec3(.24, .46, .12) * l, boa = mix(vec3(1., .66, .12), vec3(.95, .26, .1), smoothstep(.45, .62, texture(ruido, vG * .22 + 3.).r)) * l; cor = mix(verde, boa, k);' })); encosta(G, Y); });
  const gas = corrente(v, bolinhas([[-.09, 0, 0, .085], [.09, 0, 0, .085], [-.16, .12, 0, .05], [-.16, -.12, 0, .05], [.16, .12, 0, .05], [.16, -.12, 0, .05]]), { cor: '#e8dcff', luz: .45, contorno: 1, borda: '#ffffff', lustro: .7, relevo: 0, opaco: .75 }, 54, .42, (i, u) => { const a = i * 2.39996, p = v3(6.15 + .8 * cos(a), Y + 1 + .5 * ((i * .618) % 1), .6 + .8 * Math.abs(sin(a))), d = L[i % 3]; return p.lerp(v3(d[0] + .8 * sin(i * 1.7), Y + 1 + .5 * cos(i * 1.3), d[1] + (i % 3 === 2 ? .6 : .9)), u).add(v3(.15 * sin(u * 7 + i), sin(u * PI) * (.6 + .7 * ((i * .377) % 1)), 0)); }, .08);
  v.ponto('maca', () => v3(6.15, Y + .75, 1.4)); v.ponto('gas', () => v3(7.05, Y + 2, .8)); v.ponto('manga', () => v3(4.35, Y + .9, 1.2)); return t => { po(t); gas(t); const u = ciclo(t, 16, .5); U.forEach((q, i) => { q.value = suave(trecho(u, .08 + i * .12, .62 + i * .12)) * (1 - suave(trecho(u, .95, 1))); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const hormoniosVegetais: Mergulho = {
  id: 'summary-biologia-fisiologia-vegetal-hormonios-vegetais', materia: 'biologia', nome: 'As ordens que a planta dá a si mesma',
  orgaos: ['tomateiro', 'arbusto', 'maca', 'manga'],
  atos: [
    { trilho: 'Poda', quando: 'No dia da poda', onde: 'Num pé de tomate', titulo: ['Corte a ponta,', 'nascem os lados.'], tom: 'campo', lugar: poda, dura: 15,
      texto: 'A ponta do caule fabrica auxina, que desce e manda as gemas dos lados esperarem. É a dominância apical. Quando a ponta é cortada, a auxina para de chegar. As gemas ficam livres, brotam e a planta enche. A poda não dá hormônio nenhum: ela tira o freio.',
      gancho: 'E como a auxina curva o caule?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gema apical', em: 'topo', d: 4, nota: 'A ponta que cresce é a maior fábrica de auxina da planta.' }, { t: 'Auxina', em: 'aux', d: 4, nota: 'Viaja sempre da ponta para a base do caule.' }, { t: 'Gema lateral', em: 'gema', d: 4, nota: 'Estava pronta desde o começo, só que inibida.' }],
      previsao: { pergunta: 'Por que podar a ponta faz a planta ramificar?', opcoes: ['A poda fornece hormônio', 'A poda tira a inibição'], certa: 1, porque: 'Sem a gema da ponta, a auxina cai e as gemas laterais são liberadas.' } },
    { trilho: 'Luz', quando: 'De manhã', onde: 'Com o sol de um lado só', titulo: ['O lado escuro', 'cresce mais.'], tom: 'bancada', lugar: luz, dura: 14,
      texto: 'A luz não puxa o caule. Quando ela vem de um lado só, a auxina migra para o lado da sombra. Ali as células se alongam mais do que no lado claro. Com um lado mais comprido que o outro, o caule se dobra para a luz. É o fototropismo.',
      gancho: 'E se a planta cair deitada?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Luz de um lado', em: 'sol', d: 4, nota: 'Se a luz vem igual de todos os lados, o caule cresce reto.' }, { t: 'Lado da sombra', em: 'escuro', d: 4, nota: 'Com mais auxina, as células ficam mais compridas.' }, { t: 'Lado claro', em: 'claro', d: 4, nota: 'Menos auxina, então as células crescem menos.' }] },
    { trilho: 'Gravidade', quando: 'Dias depois de plantar', onde: 'Uma semente deitada', titulo: ['A mesma ordem,', 'duas respostas.'], tom: 'mata', lugar: gravidade, dura: 15,
      texto: 'Na planta deitada, a auxina se junta na face de baixo. No caule, essa dose faz as células de baixo crescerem mais, e ele sobe. A raiz é muito mais sensível: a mesma dose freia a face de baixo, e ela desce. O hormônio é um só. Quem muda é o órgão.',
      gancho: 'E quando dois hormônios se misturam?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Caule sobe', em: 'caule', d: 4, nota: 'Gravitropismo negativo: foge da gravidade.' }, { t: 'Auxina embaixo', em: 'baixo', d: 4, nota: 'Acumula na face inferior dos dois órgãos.' }, { t: 'Raiz desce', em: 'raiz', d: 4, nota: 'Gravitropismo positivo: vai no sentido da gravidade.' }] },
    { trilho: 'Mistura', quando: 'Semanas de cultivo', onde: 'Num laboratório', titulo: ['A proporção', 'decide o órgão.'], tom: 'agua', lugar: vidro, dura: 14,
      texto: 'A citocinina faz a célula se dividir. Num frasco com gel, o que vale é a proporção entre ela e a auxina. Mais auxina: nascem raízes. Mais citocinina: nascem brotos. Meio a meio: o tecido só engorda, sem virar nada. Assim se clonam plantas em série.',
      gancho: 'E o que acorda uma semente?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Mais auxina: raiz', em: 'raizes', d: 4, nota: 'Os pontos rosa são auxina e vencem neste frasco.' }, { t: 'Iguais: calo', em: 'calo', d: 4, nota: 'Massa de células que ainda não se especializou.' }, { t: 'Mais citocinina: broto', em: 'brotos', d: 4, nota: 'Os pontos azuis são citocinina e vencem aqui.' }] },
    { trilho: 'Semente', quando: 'Depois da chuva', onde: 'Dentro de um grão', titulo: ['Um segura,', 'o outro acorda.'], tom: 'nucleo', lugar: semente, dura: 17,
      texto: 'O ácido abscísico mantém a semente dormindo. A chuva lava esse hormônio, e o embrião passa a fabricar giberelina. Ela avisa a camada de aleurona, que produz amilase. A amilase quebra o amido em açúcar, e o embrião tem energia para germinar.',
      gancho: 'E quem amadurece o fruto?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Giberelina', em: 'gib', d: 4, nota: 'Também alonga o caule e faz planta anã crescer.' }, { t: 'Aleurona', em: 'aleu', d: 4, nota: 'Camada viva em volta da reserva. Fabrica a amilase.' }, { t: 'Amido', em: 'amido', d: 4, nota: 'Os grãos encolhem aos poucos, conforme viram açúcar.' }, { t: 'Embrião', em: 'emb', d: 4, nota: 'Primeiro sai a raiz, que busca água. Depois, o broto.' }] },
    { trilho: 'Etileno', quando: 'Em poucos dias', onde: 'Na fruteira', titulo: ['O cheiro', 'que amadurece.'], tom: 'campo', lugar: etileno, dura: 14,
      texto: 'O etileno é o único hormônio vegetal que é gás. A fruta madura solta etileno no ar, e as vizinhas amadurecem: perdem o verde, amolecem e ficam doces. Cada uma passa a soltar mais gás. Ele também derruba folhas.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Fruta madura', em: 'maca', d: 4, nota: 'Uma fruta passada acelera o cesto inteiro.' }, { t: 'Etileno', em: 'gas', d: 4, nota: 'Por ser gás, age até em outra planta que esteja perto.' }, { t: 'Amadurecendo', em: 'manga', d: 4, nota: 'O amido vira açúcar e a parede das células amolece.' }] },
  ],
  fecho: 'A auxina freia as gemas e alonga a sombra. A giberelina acorda a semente. O etileno viaja pelo ar.',
};
