import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3 } from '../vivo';
import { bola, corpoCelular, vesiculas } from '../pecasCelula';
import { bicamada, bolinhas, Folha, passeio, soltos } from '../pecasMembrana';
import { emRna, fita, letra } from '../pecasGene';
import { espalhar } from '../pecasSangue';

const CORES = ['#e8b23e', '#d9584a', '#4a90dc', '#58b07a', '#c86fc0', '#6fd0d8'];

/** Ato 1: o frasco de pescoço de cisne. */
const frasco: Lugar = v => {
  const perfil = [[.02, -2.6], [1.2, -2.55], [2.1, -2.1], [2.62, -1.2], [2.7, -.3], [2.4, .7], [1.7, 1.55], [.95, 2.05], [.62, 2.5], [.55, 3.1]].map(([x, y]) => new THREE.Vector2(x, y)), corpo = new THREE.LatheGeometry(new THREE.SplineCurve(perfil).getPoints(70), 72), vidro = { cor: '#bfe0d8', opaco: .05, relevo: .02, grao: .4, contorno: 1.5, borda: '#f2fff8', lustro: 1, afina: 2.6 };
  const S = v.grupoVazio({ em: [-.8, -.6, 0] }); v.casca(corpo, vidro, { pai: S });
  const pescoco = new THREE.CatmullRomCurve3([v3(0, 3.05, 0), v3(.1, 4.1, 0), v3(.9, 4.9, 0), v3(2.1, 4.6, 0), v3(2.9, 3.3, 0), v3(3.6, 2.2, 0), v3(4.7, 2.1, 0), v3(5.4, 3, 0), v3(5.7, 3.9, 0)]), cano = v.casca(new THREE.TubeGeometry(pescoco, 160, .54, 28), vidro, { pai: S }), toco = v.casca(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(0, 3.05, 0), v3(0, 3.4, 0), v3(.03, 3.9, 0)]), 20, .55, 28), vidro, { pai: S }); toco.visible = false;
  const caldo = new THREE.LatheGeometry(new THREE.SplineCurve(perfil.slice(0, 5)).getPoints(40).map(p => new THREE.Vector2(p.x * .965, p.y + .04)).concat(new THREE.Vector2(.001, -.26)), 60), u = { turvo: { value: 0 } }; const liq = v.malha(caldo, { cor: '#e2a53e', mancha: '#c47a2a', opaco: .5, relevo: .04, contorno: .8, borda: '#ffe6a0', lustro: .8, afina: 1.6, denso: false, uniforms: u, cabeca: 'uniform float turvo;', pinta: 'cor = mix(cor, vec3(.62, .58, .36) * (.7 + .6 * g.r), turvo); alfa = mix(alfa, .82, turvo);' }, { pai: S, ordem: 2 }); void liq;
  // A poeira entra com o ar e para na curva: é o detalhe que decidiu a discussão.
  const N = 60, po = soltos(v, N, { cor: '#8d6b45', raio: .055, relevo: .5, contorno: .8 }), B = 150, bact = soltos(v, B, { cor: '#9fcf6a', raio: 1, luz: .12, relevo: .2, forma2: new THREE.CapsuleGeometry(.05, .16, 4, 8) }), bd = Array.from({ length: B }, () => { const a = v.entre(0, 6.28), r = 2.3 * Math.sqrt(v.sorte()); return v3(Math.cos(a) * r - .8, v.entre(-2.7, -1), Math.sin(a) * r); });
  const mesa = v.malha(new THREE.CylinderGeometry(26, 26, .5, 80), { cor: '#6b4a30', mancha: '#3f2a1c', manchas: .8, relevo: .3, grao: .22, contorno: .1, lustro: .45, pinta: 'cor *= .75 + .5 * grao3x(vP.xz);', cabeca: 'float grao3x(vec2 p) { return fract(sin(floor(p.y * 1.1) * 12.9) * 43.7) * .4 + .6; }' }, { em: [0, -3.55, -4] }); void mesa;
  const aro = v.malha(new THREE.TorusGeometry(1.5, .13, 12, 60), { cor: '#c9a45a', relevo: .2, contorno: .6, lustro: .9 }, { em: [-.8, -3.2, 0], gira: [Math.PI / 2, 0, 0] }); void aro;
  const q = v3(); v.ponto('curva', () => v3(3.2, 1.55, .3)); v.ponto('caldo', () => v3(-1.6, -2, 1.8)); v.ponto('boca', () => v3(4.9, 3.3, .3)); v.ponto('microbio', () => bd[4]);
  return (t, f) => {
    const quebra = trecho(f, .55, .68), suja = trecho(f, .7, 1); cano.position.set(quebra * 3.4, -quebra * quebra * 4.6, quebra * 1.4); cano.rotation.z = -quebra * 1.3; cano.visible = quebra < .995; toco.visible = quebra > 0; for (const m of [cano.fora, cano.dentro]) unis(m).some.value = trecho(f, .62, .7) * .999; u.turvo.value = suja;
    po.mover((i, o) => { const c = (t * .05 + i / N) % 1; if (!quebra) { const p = i % 3 ? .52 + (i % 11) * .012 : 1 - c * .46; pescoco.getPointAt(Math.min(1, p), q); o.position.copy(q).add(v3(-.8 + Math.sin(i * 7) * .22, -.6 - (i % 3 ? .4 - Math.abs(Math.sin(i * 5)) * .12 : Math.sin(i * 3) * .2), Math.cos(i * 9) * .26)); } else { o.position.set(-.8 + Math.sin(i * 3 + t * .6) * .35 * (1 + c), mistura(6, -.9, c), Math.cos(i * 5) * .35); o.scale.setScalar(quebra); } });
    bact.mover((i, o) => { o.position.copy(bd[i]).add(passeio(i, t, .14)); o.rotation.set(i + t * .3, i * 2, i * 3 + t * .4); o.scale.setScalar(suave(suja * 2.2 - i / B) + 1e-4); });
  };
};

/** Ato 2: mar, vulcão e raio. A energia que não faltava. */
const terra: Lugar = v => {
  const mar = new THREE.PlaneGeometry(130, 90, 260, 180); mar.rotateX(-Math.PI / 2); v.malha(mar, { cor: '#17313c', mancha: '#0f2029', relevo: .55, grao: .45, pele: [.7, .1, .2, 0], contorno: .55, borda: '#c98a6a', lustro: 1, afina: 4, uniforms: { tempo: v.ar.tempo }, forma: 'vec3 forma(vec3 p) { float a = sin(p.x * .42 + tempo * .8 + sin(p.z * .3) * 1.4) * .2 + sin(p.z * .55 - tempo * .7 + p.x * .18) * .18 + sin(p.x * 1.3 + p.z * .9 + tempo * 1.3) * .09; float ilha = smoothstep(22., 8., length((p.xz - vec2(-13., -26.)) * vec2(1., 1.3))); p.y += a * (1. - ilha); return p; }' }, { em: [0, -2.6, -14] });
  const rocha = (x: number, z: number, r: number, h: number, s: number) => { const g = new THREE.ConeGeometry(r, h, 90, 60, true); return v.malha(g, { cor: '#4a3838', mancha: '#2a2226', manchas: .8, relevo: .8, grao: .22, pele: [.5, .3, .2, .1], contorno: .4, borda: '#ff9a5a', lustro: .15, forma: `vec3 forma(vec3 p) { float n = macia(p * .055 + ${s.toFixed(1)}).r - .5, m = macia(p * .16 + ${s.toFixed(1)}).r - .5; p.xz *= 1. + n * .55 + m * .3; p.y = min(p.y, ${(h * .36).toFixed(2)} + n * 2.); return p; }`, pinta: `float lava = smoothstep(.62, .78, texture(ruido, vP * vec3(.11, .03, .11) + ${s.toFixed(1)}).r) * smoothstep(${(-h * .5).toFixed(1)}, ${(h * .4).toFixed(1)}, vP.y); cor = mix(cor, vec3(1., .32, .06), lava); aceso += lava * 1.3;` }, { em: [x, h * .5 - 3.2, z] }); };
  rocha(-13, -27, 13, 19, 1.3); rocha(17, -38, 15, 17, 4.1); rocha(3, -46, 12, 10, 2.2);
  const fumo = v.muitas(bola(1, 9), { cor: '#5a4a50', mancha: '#8a5a48', opaco: .3, relevo: .5, grao: .35, contorno: 0, afina: 9, mole: .6, onda: .4, pinta: 'alfa = opaco * pow(max(0., dot(normalize(vN), V)), 2.2); cor = mix(cor, vec3(.85, .3, .1), smoothstep(8., 3., vM.y) * .7);' }, 70, (i, o) => { const u = i / 70; o.position.set(-13 + u * 13 + Math.sin(i * 3) * (1 + u * 3), 3.6 + u * 12 + Math.sin(i), -27 + Math.cos(i * 2) * (1 + u * 2)); o.scale.setScalar(1.8 + u * 5); }); void fumo;
  const pedras = v.muitas(bola(1, 7), { cor: '#4a3c3a', mancha: '#26201f', manchas: .7, relevo: .8, grao: .7, contorno: .5, mole: .7, onda: .5 }, 18, (i, o) => { const a = v.entre(-1.6, 1.6); o.position.set(Math.sin(a) * v.entre(5, 10), -2.7, 3 - Math.cos(a) * v.entre(1, 6)); o.scale.set(v.entre(.5, 1.6), v.entre(.3, .9), v.entre(.5, 1.4)); }); void pedras;
  const raios = [0, 1, 2].map(k => { const pts = [v3(-1 + k * 6, 21, -24 - k * 3)]; for (let i = 1; i < 16; i++) pts.push(pts[i - 1].clone().add(v3(v.entre(-1.1, 1.1), -1.6, v.entre(-.6, .6)))); const g = v.grupoVazio(), m = { cor: '#fff3d9', luz: 3.2, relevo: 0, contorno: 0 }; v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .05), 120, .055, 5), m, { pai: g }); for (const j of [5, 9]) { const r = [pts[j]]; for (let i = 1; i < 6; i++) r.push(r[i - 1].clone().add(v3((j % 2 ? 1 : -1) * v.entre(.3, 1.2), -v.entre(.5, 1.2), 0))); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(r, false, 'catmullrom', .05), 40, .028, 4), m, { pai: g }); } return g; });
  // No ar: metano, amônia, hidrogênio e vapor, fora de escala para se ver.
  const mol = [bolinhas([[0, 0, 0, .2], [.2, .14, .1, .11], [-.2, .14, -.1, .11], [.1, -.2, .12, .11], [-.1, -.16, -.18, .11]]), bolinhas([[0, 0, 0, .2], [.2, -.1, .08, .11], [-.2, -.1, .08, .11], [0, -.1, -.2, .11]]), bolinhas([[0, 0, 0, .2], [.18, .14, 0, .11], [-.18, .14, 0, .11]])].map((g, k) => soltos(v, 12, { cor: ['#5d6470', '#4a78d8', '#e2584a'][k], raio: 1, luz: .1, forma2: g, pinta: 'cor = mix(vec3(.92, .95, 1.), cor0, step(length(vP), .204));' })), onde = Array.from({ length: 36 }, () => v3(v.entre(-6, 6), v.entre(-.9, 3.6), v.entre(-7, .6))), P = [v3(), v3()];
  v.ponto('gas', () => P[0]); v.ponto('mar', () => v3(.6, -2.2, -5)); v.ponto('raio', () => v3(-1, 8, -24)); v.ponto('vulcao', () => v3(-13, 5.4, -25));
  return t => { mol.forEach((m, k) => m.mover((i, o) => { const p = onde[k * 12 + i]; o.position.copy(p).add(passeio(i + k * 20, t, .4)); o.rotation.set(t * .5 + i, t * .3, i); if (k === 0 && i === 3) P[0].copy(o.position); })); raios.forEach((r, k) => { const c = (t * .23 + k * .37) % 1; r.visible = c < .05 || (c > .07 && c < .1) || (t < .01 && k === 1); }); };
};

/** Ato 3: monômeros se enfileiram sobre a argila. */
const argila: Lugar = v => {
  const chao = new THREE.PlaneGeometry(40, 30, 200, 150); chao.rotateX(-Math.PI / 2); v.malha(chao, { cor: '#8a6a52', mancha: '#5a4238', manchas: .7, relevo: .5, grao: .4, contorno: .5, borda: '#f0c79a', lustro: .5, forma: 'vec3 forma(vec3 p) { float n = macia(p * .05).r - .5; float d = floor((n + .5) * 7.) / 7.; p.y += (d * .7 + n * .3) * 3.2 - 1.6 + macia(p * .3).g * .12; return p; }' }, { em: [0, -1.7, -2] });
  const N = 96, POR = 12, g = v.muitas(bola(.27, 6), { cor: '#ffffff', relevo: .16, grao: 1.2, contorno: 1, lustro: .5, luz: .06 }, N, (i, _, c) => c.set(CORES[(i * 5 + (i >> 2)) % 6])), o = new THREE.Object3D(), solto = Array.from({ length: N }, () => v3(v.entre(-7, 7), v.entre(.4, 5), v.entre(-6, 3))), elos = v.fibras(N, { cor: '#ffe3b0', luz: .25, relevo: .1, contorno: .7 }, .1, 6), pos = solto.map(p => p.clone()), linha = (i: number) => { const l = Math.floor(i / POR), k = i % POR; return v3(-4.6 + k * .74 + (l % 3) * .7 + Math.sin(k * .7 + l) * .22, -.62 + Math.sin(k * .9 + l * 2) * .1, 1.4 - l * 1.15 + Math.cos(k * .6 + l * 1.7) * .34); }; g.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const gente = v.multidao(['#c98a5a', '#5f9aa0'], 40, 10, 20, .2);
  v.ponto('monomero', () => pos[87]); v.ponto('polimero', () => pos[5]); v.ponto('argila', () => v3(1.4, -.9, .2));
  return (t, f) => { gente(t); for (let i = 0; i < N; i++) { const l = Math.floor(i / POR), k = l < 7 ? trecho(f, .04 + (i % POR) * .055 + l * .025, .22 + (i % POR) * .055 + l * .025) : 0, base = linha(i); pos[i].copy(solto[i]).add(passeio(i, t, .4)).lerp(base.add(v3(0, trecho(f, .85, 1.1) * (.3 + Math.sin(t + i * .5) * .08), 0)), k); o.position.copy(pos[i]); o.rotation.set(i, i, 0); o.updateMatrix(); g.setMatrixAt(i, o.matrix); const j = i % POR ? i - 1 : i, firme = k > .97 && j !== i; elos.por(i, pos[j], pos[i], 0, firme ? 1 : 0); } g.instanceMatrix.needsUpdate = true; elos.pronto(); };
};

/** Ato 4: gotas que se juntam, engordam e se partem. */
const gotas: Lugar = v => {
  const R = 2.1, u = corpoCelular(v, R, { cor: '#e6a55a', mancha: '#c9763f', manchas: .5, borda: '#ffe9bd', opaco: .16, relevo: .1, mole: .5, onda: .14, lustro: .9 }), dentro = 90, d = Array.from({ length: dentro }, () => v.naEsfera(R * .86 * Math.cbrt(v.sorte()))), mols = v.muitas(bola(.15, 5), { cor: '#ffffff', relevo: .2, contorno: 1, luz: .1, grao: 1.5 }, dentro + 60, (i, _, c) => c.set(CORES[i % 6])), fora = Array.from({ length: 60 }, () => v.naEsfera(v.entre(3.8, 8))), o = new THREE.Object3D(); mols.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const outras = [[-7, 2.6, -5, 1.4], [6.8, 3, -6, 1.7], [6, -3.4, -4, 1.1], [-5.6, -3.6, -6, 1.8], [1, 5.6, -8, 1.3], [-10, -.6, -9, 2]].map(([x, y, z, r]) => { const g = v.casca(bola(r, 20), { cor: '#e6a55a', opaco: .14, relevo: .1, contorno: 1.1, borda: '#ffe9bd', mole: r * .24, onda: .2, lustro: .9 }, { em: [x, y, z] }); vesiculas(v, 14, () => v.naEsfera(r * .6), CORES, .16).position.set(x, y, z); return g; }), gente = v.multidao(['#e8b23e', '#4a90dc', '#d9584a'], 80, 8, 22, .13);
  v.ponto('gota', () => v3(-1.5, 1.4, 1.2)); v.ponto('dentro', () => P); v.ponto('fora', () => fora[7]); v.ponto('limite', () => v3(2.3, .4, .9)); const P = v3();
  return (t, f) => {
    gente(t); const junta = trecho(f, .05, .45), parte = trecho(f, .66, .98), k = Math.max(1 - junta, parte); u.corte.value = k; u.estica.value = k * .8; u.rotation.z = Math.sin(t * .2) * .06; const engorda = 1 + .16 * trecho(f, .4, .66); u.scale.setScalar(engorda); outras.forEach((g, i) => { g.position.y += Math.sin(t * .3 + i) * .001; });
    for (let i = 0; i < dentro + 60; i++) { if (i < dentro) { const p = d[i], s = p.x >= 0 ? 1 : -1, w = 1 - k * Math.exp(-Math.pow(p.x / R * 1.5 / .42, 2)); o.position.set((p.x * (1 + .5 * k) + s * k * .25) * engorda, p.y * w * .9, p.z * w * .9).add(passeio(i, t, .09)); if (i === 8) P.copy(o.position); } else { const j = i - dentro, p = fora[j]; o.position.copy(p).add(passeio(i, t, .3)); if (j < 26) o.position.lerp(d[j * 3], trecho(f, .38 + j * .006, .62 + j * .006)); } o.scale.setScalar(.7 + (i % 5) * .12); o.updateMatrix(); mols.setMatrixAt(i, o.matrix); } mols.instanceMatrix.needsUpdate = true;
  };
};

/** Ato 5: lipídios se fecham sozinhos e prendem um RNA. */
const vesicula: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.raioDaBolsa.value = 2; f.u.balanco.value = .16; bicamada(v, f, { raio: 5.7, passo: .4, frente: .06, cabeca: '#e0a05a', dentro: '#c9703f', cauda: '#f6e6bd' });
  const N = 34, r = fita(v, N, '#ff8f7a'), gr = v3(), gente = v.multidao(['#e8b23e', '#4a90dc', '#d9584a'], 70, 8, 22, .14), livres = vesiculas(v, 46, () => v.naEsfera(v.entre(5, 10)), CORES, .15); void livres;
  const longe = [[-7.4, 3, -7, 1.6], [7.6, -2.6, -8, 1.9], [5.6, 4.6, -10, 1.3]].map(([x, y, z, q]) => v.casca(bola(q, 18), { cor: '#e0a05a', opaco: .14, relevo: .4, grao: 1.6, contorno: 1.2, borda: '#ffe6bd', mole: q * .1 }, { em: [x, y, z] })); void longe;
  v.ponto('bicamada', () => f.em(-3.4, -.1, .85)); v.ponto('rna', () => gr); v.ponto('fora', () => f.em(3.6, -.2, -.85));
  return (t, fase) => { gente(t); const B = trecho(fase, .12, .8); f.u.bolsa.value = B; const rc = f.u.raioDaBolsa.value * 2.86, fim = 3.05 * Math.max(B, .02), ro = rc / fim, alto = mistura(2.4, -ro * (1 - Math.cos(fim)) + 2, trecho(B, .15, .9)), curl = mistura(1.7, .72, B); for (let i = 0; i < N; i++) { const a = i * .5 + t * .1, y = (i / N - .5) * curl, p = v3(Math.cos(a) * curl * .62 + Math.sin(i * .9) * .1, alto + y, Math.sin(a) * curl * .4 - .1); r.por(i, p, v3(0, alto + y, -.1).lerp(p, .35), emRna(letra(i)), .62); if (i === 20) gr.copy(p); } r.pronto(); };
};

/** Ato 6: a protocélula que copia o RNA e se parte levando a cópia. */
const protocelula: Lugar = v => {
  const R = 2.7, u = corpoCelular(v, R, { cor: '#e0a05a', mancha: '#c9703f', borda: '#ffe6bd', opaco: .1, relevo: .42, grao: 1.5, pele: [.1, .8, .1, 0], mole: .3, onda: .16 }), N = 30, a = fita(v, N, '#ff8f7a'), b = fita(v, N, '#ffd06a'), nucl = soltos(v, 40, { cor: '#ffd06a', raio: .11, luz: .3 }), nd = espalhar(40).map((d, i) => d.multiplyScalar(R * (i % 3 ? .8 : 1.7))), gente = v.multidao(['#e8b23e', '#4a90dc', '#d9584a'], 80, 8, 22, .14), P = [v3(), v3()];
  const outras = [[-7.6, 2.8, -6, 1.8], [7.4, 2.4, -7, 2], [5.4, -4.4, -6, 1.4], [-5, -4.6, -8, 1.8]].map(([x, y, z, q]) => v.casca(bola(q, 18), { cor: '#e0a05a', opaco: .14, relevo: .4, grao: 1.6, contorno: 1.2, borda: '#ffe6bd', mole: q * .12 }, { em: [x, y, z] })); void outras;
  v.ponto('molde', () => P[0]); v.ponto('copia', () => P[1]); v.ponto('membrana', () => v3(-1.7, 1.9, .9)); v.ponto('filha', () => v3(2.9 * u.corte.value + .6, 1.7, .8));
  return (t, f) => { gente(t); const copia = trecho(f, .05, .5), k = trecho(f, .6, .98); u.corte.value = k; u.estica.value = trecho(f, .5, .7) * .9;
    for (let i = 0; i < N; i++) { const x = (i - N / 2) * .115, w = Math.sin(i * .35 + t * .3) * .22, s = trecho(f, .5, .72), p = v3(x - s * mistura(.3, 2.35, k), w + .34 * (1 - s), 0), q = v3(x + s * mistura(.3, 2.35, k), w - .34 * (1 - s) - .0, .05), m = p.clone().add(q).multiplyScalar(.5), solo = v3(0, -.5, .1); a.por(i, p, s > .05 ? p.clone().add(solo) : m, emRna(letra(i)), .6); b.por(i, q, s > .05 ? q.clone().sub(solo) : m, emRna(letra(i + 3)), .6 * suave(copia * (N + 3) - i)); if (i === 8) P[0].copy(p); if (i === 20) P[1].copy(q); } a.pronto(); b.pronto();
    nucl.mover((i, o) => { o.position.copy(nd[i]).add(passeio(i, t, .2)); if (i % 3) { const w = 1 - k * .9; o.position.set(o.position.x * (1 + k * .5) + Math.sign(o.position.x) * k * .5, o.position.y * mistura(1, w + .55 * k, k) * .8, o.position.z * .8); if (i < 30) o.scale.setScalar(1 - trecho(copia, i / 40, i / 40 + .2) * .98); } }); };
};

export const origemDaVida: Mergulho = {
  id: 'summary-biologia-origem-da-vida-e-as-primeiras-celulas', materia: 'biologia', nome: 'Do caldo à primeira célula',
  atos: [
    { trilho: 'Pasteur', quando: 'Século XIX', onde: 'Numa bancada de laboratório', titulo: ['O frasco que', 'encerrou a briga.'], tom: 'bancada', lugar: frasco, dura: 12,
      texto: 'Muita gente acreditava que a vida brotava da matéria. Pasteur ferveu um caldo num frasco de pescoço curvo. O ar entrava, mas a poeira e os micróbios paravam na curva: o caldo ficou limpo. Quebrado o pescoço, estragou em dias. Ser vivo vem de ser vivo.',
      gancho: 'E o primeiro de todos, de onde veio?',
      planos: [{ u: 0, de: [2.6, 1.8, 15], para: [1, .4, 0] }, { u: .45, de: [4, 2.2, 8.4], para: [2.4, 1.4, 0] }, { u: 1, de: [-.6, .2, 11], para: [-.4, -.4, 0] }],
      rotulos: [{ t: 'Curva do pescoço', em: 'curva', d: 4.4, nota: 'O ar passa por aqui. Isso derrubou o argumento de que faltava ar para a vida surgir.' }, { t: 'Caldo fervido', em: 'caldo', d: 4.6, nota: 'A fervura matou o que havia nele. Antes, Redi já mostrara com carne tampada que as larvas vêm de ovos de mosca.' }] },
    { trilho: 'Terra primitiva', quando: 'Há bilhões de anos', onde: 'Num mar sem oxigênio no ar', titulo: ['Tempestade', 'e ingredientes.'], tom: 'tempestade', lugar: terra, dura: 11,
      texto: 'Oparin e Haldane propuseram um começo químico. Sem oxigênio livre e sem camada de ozônio, raios, calor e ultravioleta atingiam gases simples. Em 1953, Miller e Urey imitaram isso num aparelho com descargas elétricas e obtiveram aminoácidos em dias.',
      gancho: 'Ver no que as moléculas dão',
      planos: [{ u: 0, de: [2, 1.4, 11], para: [-3, 3.4, -14] }, { u: 1, de: [-.6, .7, 7], para: [-2.4, 3, -12] }],
      rotulos: [{ t: 'Gases simples', em: 'gas', d: 3.6, nota: 'No modelo clássico: metano, amônia, hidrogênio e vapor. Hoje se supõe mais gás carbônico e nitrogênio.' }, { t: 'Descarga elétrica', em: 'raio', d: 12, nota: 'Energia para quebrar e refazer ligações. O calor dos vulcões e o ultravioleta também serviam.' }, { t: 'Mar primitivo', em: 'mar', d: 4, nota: 'As moléculas formadas caíam na água e se acumulavam: a chamada sopa primordial.' }],
      previsao: { pergunta: 'Miller e Urey criaram um ser vivo?', opcoes: ['Sim, uma bactéria simples', 'Não, só moléculas orgânicas'], certa: 1, porque: 'Eles mostraram que os tijolos da vida se formam sem vida. Montar a célula é outro passo.' } },
    { trilho: 'Cadeias', quando: 'Evolução química', onde: 'Sobre argila úmida', titulo: ['Peças soltas', 'viram fila.'], tom: 'tempestade', lugar: argila, dura: 10,
      texto: 'Aminoácidos e nucleotídeos soltos são monômeros. Para virar proteína ou ácido nucleico, precisam se ligar em cadeia. Uma hipótese é que a argila os segurava lado a lado. Outra, que poças secavam e enchiam de novo, e a secagem ajudava a formar as ligações.',
      gancho: 'Juntar tudo num lugar só',
      planos: [{ u: 0, de: [3.4, 3.6, 10], para: [0, .2, 0] }, { u: 1, de: [-1.4, 1.5, 6.4], para: [-1, -.4, 0] }],
      rotulos: [{ t: 'Monômero', em: 'monomero', d: 2.8, nota: 'Uma peça só. Vinte aminoácidos diferentes bastam para todas as proteínas.' }, { t: 'Polímero', em: 'polimero', d: 2.8, nota: 'Cadeia de monômeros. A cada ligação formada, sai uma molécula de água.' }, { t: 'Argila', em: 'argila', d: 3.4, nota: 'A superfície tem cargas que atraem moléculas e as deixam próximas o bastante para reagir.' }] },
    { trilho: 'Coacervado', quando: 'Hipótese de Oparin', onde: 'Dentro da água', titulo: ['Uma gota', 'reúne.'], tom: 'agua', lugar: gotas, dura: 13,
      texto: 'Na água, macromoléculas se juntam em gotas, os coacervados. Dentro delas tudo fica mais concentrado, e reações ganham chance. A gota encontra outra, cresce, e às vezes se parte em duas. Lembra uma célula, mas não há membrana nem instrução: é só química.',
      gancho: 'Dar uma parede a essa gota',
      planos: [{ u: 0, de: [1.8, 2, 11.4], para: [0, 0, 0] }, { u: .5, de: [-1.4, .9, 7], para: [0, 0, 0] }, { u: 1, de: [1.6, 1.4, 10.6], para: [0, 0, 0] }],
      rotulos: [{ t: 'Coacervado', em: 'gota', d: 4.4, nota: 'O limite é só o contato entre dois líquidos, como óleo e água. Não há camada dupla de lipídios.' }, { t: 'Moléculas reunidas', em: 'dentro', d: 3, nota: 'Mais concentradas dentro do que fora: é a vantagem da gota.' }, { t: 'Meio diluído', em: 'fora', d: 3.4, nota: 'No mar aberto as moléculas quase não se encontravam.' }],
      previsao: { pergunta: 'O que falta ao coacervado para ser um ser vivo?', opcoes: ['Tamanho', 'Informação que se copia'], certa: 1, porque: 'Ele cresce e se divide, mas sem hereditariedade. As duas metades não herdam instrução nenhuma.' } },
    { trilho: 'Membrana', quando: 'Bicamada de lipídios', onde: 'Dentro da água', titulo: ['A parede', 'se faz sozinha.'], tom: 'agua', lugar: vesicula, dura: 12,
      texto: 'Lipídios em água se arrumam em camada dupla, e uma folha solta tende a se curvar até fechar. Ninguém precisa montar. Ao fechar, ela prende o que estava por perto: aqui, uma fita de RNA. Agora há dentro e fora, e a parede escolhe parte do que passa.',
      gancho: 'Copiar o que ficou preso',
      planos: [{ u: 0, de: [2.6, 3.4, 11], para: [0, .6, 0] }, { u: .6, de: [.8, .6, 9.4], para: [0, -1.4, 0] }, { u: 1, de: [-1, -1, 9], para: [0, -2, 0] }],
      rotulos: [{ t: 'Camada dupla', em: 'bicamada', d: 3.4, nota: 'As caudas fogem da água e as cabeças a procuram. É a mesma estrutura da sua membrana hoje.' }, { t: 'RNA preso', em: 'rna', d: 3, nota: 'Só o que ficou dentro pode ser herdado junto. É assim que surge uma unidade.' }] },
    { trilho: 'Mundo de RNA', quando: 'Hipótese atual', onde: 'Numa protocélula', titulo: ['A primeira', 'herança.'], tom: 'agua', lugar: protocelula, dura: 12,
      texto: 'O DNA precisa de proteína para se copiar, e a proteína precisa do DNA para ser feita. O RNA resolve: guarda informação e, como ribozima, também acelera reações. Copiado aqui dentro, ele passa às duas metades quando a protocélula se parte. É hipótese, ainda em estudo.',
      gancho: '',
      planos: [{ u: 0, de: [1.8, 1.4, 8], para: [0, 0, 0] }, { u: .45, de: [-.8, .9, 5.6], para: [0, 0, 0] }, { u: 1, de: [1.6, 2.4, 12], para: [0, 0, 0] }],
      rotulos: [{ t: 'RNA molde', em: 'molde', d: 2.8, nota: 'Guarda a informação na ordem das bases.' + ' Ribozimas existem até hoje: o ribossomo é uma delas.' }, { t: 'Cópia', em: 'copia', d: 2.8, nota: 'Erros de cópia geram diferenças. Com diferença e herança, a seleção natural já pode agir.' }, { t: 'Membrana simples', em: 'membrana', d: 3.8, nota: 'As primeiras células teriam sido procariontes e heterótrofas, segundo a hipótese de Oparin e Haldane.' }] },
  ],
  fecho: 'Hoje, vida só vem de vida. Mas a primeira teria surgido por etapas: moléculas simples, cadeias, gotas, uma membrana e, por fim, uma informação capaz de se copiar.',
};
