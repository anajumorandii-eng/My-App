import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { feixeDeTubos } from './pecasFungos';
import { caixa } from './pecasPlanta';
import { CLOROPLASTO } from './pecasBotanica';
import { NUCLEO } from './pecasMicrobios';

const { sin, cos, PI, sqrt, abs, hypot } = Math;
const f = (x: number) => x.toFixed(3);
export const GUARDA: OpcoesDoTecido = { cor: '#8ccc64', mancha: '#4e9a40', manchas: .4, relevo: .1, contorno: .8, borda: '#f4ffd8', lustro: .7, opaco: .99, denso: true };
/** Potássio: íon roxo com brilho próprio, para se achar no meio do verde. */
export const K: OpcoesDoTecido = { cor: '#b06aff', luz: .55, contorno: .9, borda: '#f4e4ff', lustro: .9, relevo: 0 };
/** Duas células-guarda deitadas no plano xz, com o poro ao longo de z. `abre` vai de 0 a 1. */
export function guardas(v: Vivo, s: number, p: Peca, det = 1) {
  const G = v.grupoVazio(p), abre = { value: 1 }, n = Math.round(60 * det), l = Math.round(34 * det), perfil = (z: number) => .36 * sqrt(1 - .5 * z * z) * (z > .86 ? sqrt(Math.max(0, 1 - ((z - .86) / .14) ** 2)) : z < -.86 ? sqrt(Math.max(0, 1 - ((-z - .86) / .14) ** 2)) : 1);
  const cano = new THREE.CylinderGeometry(1, 1, 2, l, n, false); cano.rotateX(PI / 2); const q = cano.attributes.position; for (let i = 0; i < q.count; i++) { const z = q.getZ(i), r = perfil(z); q.setXY(i, q.getX(i) * r, q.getY(i) * r * .9); } cano.computeVertexNormals();
  const curva = (lado: number, x: string) => `float a = ${x} + ${lado}. * (.33 * sqrt(1. - .5 * p.z * p.z) + abre * .3 * (1. - p.z * p.z)); return vec3(a, p.y, p.z * (1. + .06 * abre)) * ${f(s)};`;
  for (const lado of [-1, 1]) {
    v.malha(cano, { ...GUARDA, uniforms: { abre }, cabeca: 'uniform float abre;', forma: `vec3 forma(vec3 p) { ${curva(lado, 'p.x')} }`, pinta: `cor = mix(cor, vec3(.95, 1., .72), smoothstep(.12, .3, ${-lado}. * vG.x) * .85);` }, { pai: G });
    const k = bola(.085, 12), g = new THREE.BufferGeometry(), P: number[] = [], N: number[] = [], I: number[] = []; for (let i = 0; i < 26; i++) { const z = ((i + .5) / 26 - .5) * 1.7, a = .25 + 2.6 * ((i * .618) % 1), r = perfil(z) * .98, b = P.length / 3, kp = k.attributes.position, kn = k.attributes.normal; for (let j = 0; j < kp.count; j++) { P.push(kp.getX(j) * 1.1 + cos(a) * r, kp.getY(j) * .6 + sin(a) * r * .9, kp.getZ(j) * 1.3 + z); N.push(kn.getX(j), kn.getY(j), kn.getZ(j)); } if (k.index) for (let j = 0; j < k.index.count; j++) I.push(b + k.index.getX(j)); else for (let j = 0; j < kp.count; j++) I.push(b + j); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0), 2)); g.setIndex(I);
    v.malha(g, { ...CLOROPLASTO, uniforms: { abre }, cabeca: 'uniform float abre;', forma: `vec3 forma(vec3 p) { ${curva(lado, 'p.x')} }` }, { pai: G });
  }
  return Object.assign(G, { abre, poro: () => G.localToWorld(v3(0, 0, 0)), dentro: (lado: number, z: number) => G.localToWorld(v3(lado * s * (.33 + .36 * abre.value * (1 - z * z)), s * .2, z * s)) });
}
/** Pele da folha vista de cima: células em quebra-cabeça, estômatos e, se pedido, tricomas. Fica no plano xz. */
export function epiderme(v: Vivo, W: number, D: number, cel: number, est: readonly (readonly [x: number, z: number, giro?: number])[], s: number, p: Peca, o: { cor?: string; mancha?: string; pelos?: number; det?: number } = {}) {
  const G = v.grupoVazio(p), g = new THREE.PlaneGeometry(W, D, Math.round(W * 46), Math.round(D * 46)); g.rotateX(-PI / 2);
  const poros = est.map(([x, z, a = 0]) => { const c = cos(a), n = sin(a); return `{ vec2 e = q - vec2(${f(x)}, ${f(z)}); e = vec2(${f(c)} * e.x - ${f(n)} * e.y, ${f(n)} * e.x + ${f(c)} * e.y) / ${f(s)}; d = min(d, length(e * vec2(1., .72))); }`; }).join(' ');
  const cabeca = `vec2 sorteio(vec2 c) { return fract(sin(vec2(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)))) * 43758.5453); }
    float poro(vec2 q) { float d = 9.; ${poros} return d; }
    float parede(vec2 q) { q = q / ${f(cel)}; q += .09 * vec2(sin(q.y * 9.), sin(q.x * 9.)); vec2 n = floor(q), r = fract(q); float a = 9., b = 9.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 k = vec2(float(i), float(j)); float d = length(k + .5 + .38 * (sorteio(n + k) - .5) * 2. - r); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }`;
  v.malha(g, { cor: o.cor ?? '#7cc04e', mancha: o.mancha ?? '#4e9a3a', manchas: .5, relevo: .08, grao: 3, contorno: .25, borda: '#f4ffd8', lustro: .6, opaco: .99, denso: true, lado: THREE.DoubleSide, cabeca, forma: `vec3 forma(vec3 p) { float d = poro(p.xz), w = smoothstep(0., .42, parede(p.xz)); vec2 b = p.xz / vec2(${f(W / 2)}, ${f(D / 2)}); return vec3(p.x, p.y - ${f(cel * 1.2)} * pow(dot(b, b), 2.) * .5 + ${f(cel * .3)} * w * smoothstep(.9, 1.35, d) - ${f(s * .55)} * (1. - smoothstep(.35, .95, d)), p.z); }`,
    pinta: `float d = poro(vG.xz), w = parede(vG.xz); cor = mix(vec3(.9, 1., .66), cor, smoothstep(.02, .13, w)); cor *= .82 + .3 * smoothstep(.1, .6, w); if (d < .36) discard; cor = mix(vec3(.02, .06, .03), cor, smoothstep(.36, .8, d)); vec2 b = abs(vG.xz) / vec2(${f(W / 2)}, ${f(D / 2)}); float fim = pow(pow(b.x, 4.) + pow(b.y, 4.), .25) + .16 * (texture(ruido, vec3(vG.xz * .5, 0.)).r - .5); alfa *= 1. - smoothstep(.72, .97, fim); if (alfa < .02) discard;` }, { pai: G });
  const L = est.map(([x, z, a = 0]) => guardas(v, s, { pai: G, em: [x, s * .02, z], gira: [0, a, 0] }, .6));
  if (o.pelos) feixeDeTubos(v, Array.from({ length: o.pelos }, () => { let x = 0, z = 0, k = 0; do { x = v.entre(-W / 2, W / 2); z = v.entre(-D / 2, D / 2); } while (k++ < 20 && est.some(e => hypot(e[0] - x, e[1] - z) < s * 1.8)); const h = cel * v.entre(1.8, 3.4), a = v.entre(-.5, .5), b = v.entre(-.4, .4); return [v3(x, 0, z), v3(x + a * h * .2, h * .5, z + b * h * .2), v3(x + a * h * .8, h, z + b * h * .7)]; }), (_, u) => cel * .11 * (1 - u * .92), { cor: '#f4ffe8', opaco: .72, denso: true, contorno: 1, borda: '#ffffff', lustro: 1, relevo: .05 }, { pai: G }, 18, 9);
  return Object.assign(G, { estomatos: L, abrir(k: number) { L.forEach(e => { e.abre.value = k; }); } });
}
/** Ponta do caule cortada ao meio: camadas de células miúdas, cada uma com o núcleo à mostra, e as folhas nascendo dos lados. */
export function apice(v: Vivo, h: number, p: Peca) {
  const G = v.grupoVazio(p), d = h * .062, l: { q: THREE.Vector3; k: number; a: number; topo: number }[] = [], raio = (y: number, k: number) => h * .36 * sqrt(Math.max(0, (h * .5 - k * d - y) / h)) * (1 - k * .02);
  for (let k = 0; k < 17; k++) for (let y = -h * .5; y < h * .5 - k * d; y += d * .92) { const r = raio(y, k); if (r < d * (k > 8 ? .5 : .3) && y < h * .5 - (k + 1) * d) continue; const m = Math.max(1, Math.round(r * PI * 2 / d)); for (let i = 0; i < m; i++) { const a = (i + (k % 2) * .5) / m * PI * 2, z = sin(a) * r; if (z > d * .55 || (k > 1 && z < -d * 2.4)) continue; l.push({ q: v3(cos(a) * r, y, z), k, a, topo: (y / h + .5) }); } }
  v.muitas(caixa(d * .95, d * .95, d * .95, .5, 6), { cor: '#ffffff', mancha: '#c8d89a', manchas: .25, relevo: .08, contorno: .8, borda: '#fbffe8', lustro: .6, opaco: .97, denso: true }, l.length, (i, o, c) => { const { q, k, topo } = l[i]; o.position.copy(q); o.scale.y = 1 + (1 - topo) * .35; c.set(k < 2 ? '#8ed05a' : '#e8e07a').lerp(new THREE.Color('#ffd84a'), k < 2 ? topo * .2 : topo * .8).multiplyScalar(v.entre(.86, 1.08)); }, { pai: G });
  const frente = l.filter(c => c.q.z > -d * .5); v.muitas(bola(d * .27, 14), { ...NUCLEO, luz: .18 }, frente.length, (i, o) => { const c = frente[i]; o.position.copy(c.q); o.position.z += d * .42; o.scale.setScalar(.55 + .6 * c.topo); }, { pai: G });
  feixeDeTubos(v, [[1, .02, .34, .3], [-1, -.12, .52, .33], [1, -.36, .98, .4], [-1, -.44, 1.2, .43]].map(([s, y, alto, fora], i) => { const r = raio(y * h, 0) * .86; return Array.from({ length: 9 }, (_, k) => { const u = k / 8; return v3(s * (r + h * fora * .55 * sin(u * 2.3) * (i < 2 ? .6 : 1)), h * (y + alto * u), -h * .02 * i); }); }), (i, u) => h * [.045, .06, .085, .1][i] * (1 - .82 * u ** 1.6), { cor: '#7ac048', mancha: '#4a8a30', manchas: .5, relevo: .3, grao: 9, contorno: .8, borda: '#f4ffd8', lustro: .5 }, { pai: G }, 60, 24);
  return Object.assign(G, { ponta: () => G.localToWorld(v3(0, h * .5, d)), folha: () => G.localToWorld(v3(-h * .28, h * .2, 0)), miolo: () => G.localToWorld(v3(h * .02, h * .36, d)), base: () => G.localToWorld(v3(h * .06, -h * .32, d)) });
}
/** Anéis de um tronco, pintados no topo: medula, cerne, alburno, câmbio e casca. */
export const ANEIS = (R: number) => `vec2 q = vG.xz / ${f(R)}; float a = atan(q.y, q.x), n1 = texture(ruido, vec3(q * 1.1, .3)).r - .5, r = length(q) * (1. + .05 * sin(a * 3. + .7) + .16 * n1), t = pow(r, 1.15) * 17. + .9 * sin(r * 21.), anel = fract(t);
  vec3 claro = mix(vec3(.7, .38, .18), vec3(.98, .8, .52), smoothstep(.42, .56, r)), tardio = mix(vec3(.36, .16, .07), vec3(.6, .33, .14), smoothstep(.42, .56, r)); cor = mix(claro, tardio, smoothstep(.35, .92, anel) * (1. - smoothstep(.95, 1., anel)));
  cor *= .9 + .2 * smoothstep(.35, .65, texture(ruido, vec3(a * 9., r * .6, 1.)).r); cor = pow(mix(vec3(.3, .14, .07), cor, smoothstep(.03, .06, r)), vec3(1.6)) * .72; cor = mix(cor, vec3(.25, .85, .12), smoothstep(.855, .866, r)); aceso += .25 * smoothstep(.86, .872, r) * (1. - smoothstep(.885, .9, r));
  cor = mix(cor, vec3(.62, .26, .16), smoothstep(.885, .9, r)); cor = mix(cor, vec3(.14, .08, .05), smoothstep(.945, .965, r));`;
/** Prisma de seis lados com furo: uma célula de sustentação cortada, com a parede à vista. */
export function celulaDeParede(furo: number, alto: number) {
  const s = new THREE.Shape(), k = .985; for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6, x = cos(a) * k, y = sin(a) * k; if (i) s.lineTo(x, y); else s.moveTo(x, y); } s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, furo, 0, PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: alto, bevelEnabled: true, bevelSize: .03, bevelThickness: .05, bevelSegments: 2, curveSegments: 22 }); g.rotateX(-PI / 2); return g;
}
export const colmeia = (n: number, passo: number) => { const l: [number, number][] = []; for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) if (abs(a + b) <= n) l.push([passo * (a * sqrt(3) + b * sqrt(3) / 2), passo * b * 1.5]); return l; };
