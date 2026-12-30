import * as THREE from 'three';
import { arredondar, unis, v3, type Peca, type Vivo } from './vivo';
import { indices, tuboCru } from './pecasCelula';
import { bolinhas } from './pecasMembrana';
import { sorteio } from './ruido';

const { PI, cos, sin, exp, hypot } = Math;

/** Anel de açúcar: seis lados na glicose, cinco na frutose, com o oxigênio marcado pela cor. */
export function anel(v: Vivo, lados: 5 | 6, k: number, cor: string, p?: Peca) {
  const r = lados === 6 ? .42 : .36, partes = Array.from({ length: lados }, (_, i) => { const a = i / lados * 2 * PI; return [cos(a) * r * k, sin(a) * r * k, (i % 2 ? .09 : -.09) * k, .23 * k] as const; }), pontas = Array.from({ length: lados - 1 }, (_, i) => { const a = (i + 1) / lados * 2 * PI; return [cos(a) * r * 1.75 * k, sin(a) * r * 1.75 * k, (i % 2 ? .2 : -.2) * k, .13 * k] as const; });
  return v.malha(bolinhas([...partes, ...pontas]), { cor, mancha: '#ffffff', manchas: .12, relevo: .08, grao: 2, contorno: 1.1, borda: '#fffbe8', lustro: .8, luz: .08, pinta: `float ox = 1. - smoothstep(${(.22 * k).toFixed(3)}, ${(.26 * k).toFixed(3)}, length(vP - vec3(${(r * k).toFixed(3)}, 0., ${(-.09 * k).toFixed(3)}))); cor = mix(cor, vec3(.93, .25, .2), ox);` }, p);
}
/** Dissacarídeo: dois anéis que podem se separar. `abre` é a distância entre eles. */
export function dupla(v: Vivo, k: number, p?: Peca, cores: readonly [string, string] = ['#ffb03c', '#58b8ff']) {
  const g = v.grupoVazio(p), a = anel(v, 6, k, cores[0], { pai: g }), b = anel(v, 5, k, cores[1], { pai: g }), elo = v.malha(bolinhas([[0, 0, 0, .17 * k]]), { cor: '#ee4436', relevo: .05, contorno: 1, lustro: .8, luz: .1 }, { pai: g });
  const abre = (x: number) => { a.position.set(-(.68 + x) * k, 0, 0); b.position.set((.62 + x) * k, 0, 0); elo.visible = x < .06; }; abre(0); return Object.assign(g, { a, b, elo, abre });
}

/**
 * Enzima com a fenda virada para quem olha. `aperta` fecha as duas metades em
 * volta do substrato (o encaixe é induzido, não rígido) e `torce` estraga a
 * fenda quando o inibidor prende em outro lugar.
 */
export function enzima(v: Vivo, R: number, cores: { cor: string; mancha: string; sitio: string }, p: Peca = {}, semente = 9) {
  const s = sorteio(semente * 31 + 7), lobos = Array.from({ length: 46 }, () => { const z = s() * 2 - 1, a = s() * 2 * PI, q = Math.sqrt(1 - z * z); return { d: v3(q * cos(a), z, q * sin(a)), k: .07 + s() * .17, w: 26 + s() * 50 }; }), g = new THREE.IcosahedronGeometry(1, 40), P = g.attributes.position as THREE.BufferAttribute, d = v3();
  for (let i = 0; i < P.count; i++) {
    d.fromBufferAttribute(P, i).normalize(); let k = .84; for (const l of lobos) k += l.k * exp((d.dot(l.d) - 1) * l.w);
    // Bolso fundo e torto. Rasgo reto e largo, com as bordas acesas, virava uma boca.
    const yt = d.y - d.x * .28 - .05 * sin(d.x * 7), f = d.z > 0 ? 1 / (1 + ((d.x / .5) ** 2 + (yt / .33) ** 2) ** 2.6) : 0; d.multiplyScalar(R * k * (1 + .1 * f)); d.z -= R * .6 * f; d.x *= 1.08; d.y *= .94; P.setXYZ(i, d.x, d.y, d.z);
  }
  const u = { aperta: { value: 0 }, torce: { value: 0 }, acende: { value: 0 }, sitio: { value: new THREE.Color(cores.sitio) } }, m = v.malha(arredondar(g), { cor: cores.cor, mancha: cores.mancha, manchas: .5, relevo: .32, grao: 1.5, pele: [.2, .7, .1, 0], contorno: .85, borda: '#eafcff', lustro: .5, mole: R * .04, onda: .5, uniforms: u, cabeca: 'uniform vec3 sitio; uniform float acende;',
    forma: `uniform float aperta, torce; vec3 forma(vec3 p) { float lado = p.y / (abs(p.y) + ${(R * .12).toFixed(3)}), a = -aperta * .1 * lado + torce * .34 * lado * smoothstep(-.4, 1., p.x / ${R.toFixed(2)}), z = p.z + ${(R * .5).toFixed(3)}; return vec3(p.x, p.y * cos(a) + z * sin(a), z * cos(a) - p.y * sin(a) - ${(R * .5).toFixed(3)}); }`,
    pinta: `vec3 q0 = vP / ${R.toFixed(3)}; float fenda = smoothstep(.62, .2, length(vec3(q0.x * .9, (q0.y - q0.x * .26) * 1.35, (q0.z - .3) * .8))); cor = mix(cor, sitio, fenda * .85); aceso += fenda * acende * .5;` }, p);
  return Object.assign(m, { u, R, boca: (z = .5) => m.localToWorld(v3(0, 0, R * z)) });
}

/**
 * Cadeia de aminoácidos que é um fio só: enovelada em `vira` 0 e esticada em
 * `vira` 1. Desnaturar é isto: o fio continua inteiro e a forma se perde.
 */
export function cadeia(v: Vivo, R: number, o: { helices?: number; grosso?: number; semente?: number; cores?: readonly [string, string, string]; reta?: boolean } = {}, p?: Peca) {
  const n = 1100, H = o.helices ?? 8, s = sorteio((o.semente ?? 3) * 17), dobrada: THREE.Vector3[] = [], solta: THREE.Vector3[] = [], eixos = Array.from({ length: H }, (_, i) => { const a = i * 2.4, r = R * .62 * Math.sqrt((i + .4) / H); return { x: cos(a) * r, z: sin(a) * r, l: R * (.62 + .22 * s()), ix: (s() - .5) * .7, iz: (s() - .5) * .7 }; }), eixo = (k: number, y: number) => { const e = eixos[k]; return v3(e.x + e.ix * y, y, e.z + e.iz * y); }, nos: THREE.Vector3[] = [];
  for (let k = 0; k < H; k++) { const e = eixos[k], sobe = k % 2 ? 1 : -1; for (let j = 0; j <= 26; j++) { const y = sobe * (j / 26 * 2 - 1) * e.l, a = j * .98 + k; nos.push(eixo(k, y).add(v3(cos(a) * R * .15, 0, sin(a) * R * .15))); } if (k < H - 1) nos.push(eixo(k, sobe * e.l * 1.22).lerp(eixo(k + 1, sobe * eixos[k + 1].l * 1.22), .5).add(v3((s() - .5) * R * .2, sobe * R * .1, (s() - .5) * R * .2))); }
  const c = new THREE.CatmullRomCurve3(nos), larga = Array.from({ length: 15 }, (_, i) => o.reta ? v3((i / 14 - .5) * R * 5, sin(i * 1.1) * R * .1, 0) : v3((i / 14 - .5) * R * 3.6, sin(i * 1.7) * R * .75 + (s() - .5) * R * .5, (s() - .5) * R * .9)), f = new THREE.CatmullRomCurve3(larga);
  for (let i = 0; i < n; i++) { dobrada.push(c.getPoint(i / (n - 1))); const q = f.getPoint(i / (n - 1)); if (!o.reta) q.add(v3(0, sin(i * .11) * R * .05, cos(i * .13) * R * .05)); solta.push(q); }
  const lados = 9, g0 = (o.grosso ?? .08) * R, A = tuboCru(dobrada, () => g0, lados), B = tuboCru(solta, () => g0, lados), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(A.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(A.N, 3)); g.setAttribute('posB', new THREE.BufferAttribute(B.P, 3)); g.setAttribute('norB', new THREE.BufferAttribute(B.N, 3));
  const uv = new Float32Array(n * (lados + 1) * 2); for (let i = 0; i < n; i++) for (let k = 0; k <= lados; k++) uv.set([i / (n - 1), k / lados], (i * (lados + 1) + k) * 2); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(indices(n, lados)); const cs = o.cores ?? ['#4f8cf0', '#6fdc9c', '#ffa24c'];
  const m = v.malha(g, { cor: '#ffffff', relevo: .16, grao: 2.4, contorno: .95, borda: '#ffffff', lustro: .7, morfa: true, mole: 1e-5, uniforms: { ca: { value: new THREE.Color(cs[0]) }, cb: { value: new THREE.Color(cs[1]) }, cc: { value: new THREE.Color(cs[2]) } }, cabeca: 'uniform vec3 ca, cb, cc;', pinta: 'cor *= mix(mix(ca, cb, smoothstep(0., .5, vUv.x)), cc, smoothstep(.5, 1., vUv.x));' }, p); m.frustumCulled = false;
  return Object.assign(m, { solta: unis(m).vira as THREE.IUniform<number>, onde: (u: number) => { const i = Math.round(u * (n - 1)), k = unis(m).vira.value as number; return m.localToWorld(dobrada[i].clone().lerp(solta[i], k)); }, larguraSolta: hypot(R * 3.6, 0) });
}
