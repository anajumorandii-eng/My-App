import * as THREE from 'three';

/**
 * Órgãos esculpidos por distância.
 *
 * Coração, estômago e rim têm câmaras, paredes de espessura própria e bocas que
 * se ligam: montar isso com esferas e tubos encostados deixa emenda à vista e
 * nada dentro. Aqui a forma é uma função de distância (negativa por dentro), o
 * oco é subtraído de verdade e o corte mostra a espessura real da parede.
 */
export type Forma = (x: number, y: number, z: number) => number;
export type P3 = readonly [number, number, number];

/** União com emenda macia de raio `k`. */
export const une = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const tira = (a: number, b: number, k: number) => -une(-a, b, k);

/** Elipsoide com o eixo Y levado à direção `eixo`. */
export function ovo(c: P3, r: P3, eixo: P3 = [0, 1, 0]): Forma {
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...eixo).normalize(), new THREE.Vector3(0, 1, 0)), m = new THREE.Matrix4().makeRotationFromQuaternion(q).elements;
  return (x, y, z) => {
    const a = x - c[0], b = y - c[1], d = z - c[2], u = m[0] * a + m[4] * b + m[8] * d, v = m[1] * a + m[5] * b + m[9] * d, w = m[2] * a + m[6] * b + m[10] * d;
    const k = Math.hypot(u / r[0], v / r[1], w / r[2]), g = Math.hypot(u / r[0] ** 2, v / r[1] ** 2, w / r[2] ** 2); return g < 1e-6 ? -Math.min(...r) : k * (k - 1) / g;
  };
}
/** Tubo por uma linha de pontos `[x, y, z, raio]`. */
export function cano(linha: readonly (readonly [number, number, number, number])[], passos = 26): Forma {
  const c = new THREE.CatmullRomCurve3(linha.map(p => new THREE.Vector3(p[0], p[1], p[2]))), n = linha.length - 1, p: number[] = [];
  for (let i = 0; i <= passos; i++) { const u = i / passos, q = c.getPoint(u), k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k; p.push(q.x, q.y, q.z, linha[k][3] * (1 - f) + linha[k + 1][3] * f); }
  return (x, y, z) => {
    let m = 1e9;
    for (let i = 0; i < passos; i++) { const j = i * 4, ax = p[j], ay = p[j + 1], az = p[j + 2], bx = p[j + 4] - ax, by = p[j + 5] - ay, bz = p[j + 6] - az, h = Math.min(1, Math.max(0, ((x - ax) * bx + (y - ay) * by + (z - az) * bz) / (bx * bx + by * by + bz * bz))); const d = Math.hypot(x - ax - bx * h, y - ay - by * h, z - az - bz * h) - p[j + 3] - (p[j + 7] - p[j + 3]) * h; if (d < m) m = d; }
    return m;
  };
}

/** Liga os vértices vizinhos em volta de cada aresta atravessada pela superfície. */
function tecer(nx: number, ny: number, nz: number, dentro: (i: number) => boolean, vert: Int32Array) {
  const idx: number[] = [], sy = nx, sz = nx * ny;
  const quad = (a: number, b: number, c: number, d: number, vira: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (vira) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = i + j * sy + k * sz, s = dentro(o);
    if (s !== dentro(o + 1)) quad(vert[o - sy - sz], vert[o - sz], vert[o], vert[o - sy], !s);
    if (s !== dentro(o + sy)) quad(vert[o - 1 - sz], vert[o - 1], vert[o], vert[o - sz], !s);
    if (s !== dentro(o + sz)) quad(vert[o - 1 - sy], vert[o - sy], vert[o], vert[o - 1], !s);
  }
  return idx;
}

/**
 * Transforma a forma em malha por redes de superfície: um vértice por célula
 * atravessada, no meio dos cruzamentos. A pele sai lisa com poucos pontos.
 * `pinta` grava a cor de cada vértice no atributo `tinta`.
 */
export function esculpir(f: Forma, de: P3, ate: P3, passo: number, pinta?: (x: number, y: number, z: number, n: THREE.Vector3) => readonly [number, number, number]) {
  const nx = Math.ceil((ate[0] - de[0]) / passo) + 1, ny = Math.ceil((ate[1] - de[1]) / passo) + 1, nz = Math.ceil((ate[2] - de[2]) / passo) + 1, campo = new Float32Array(nx * ny * nz), sy = nx, sz = nx * ny;
  // Longe da superfície um bloco inteiro tem o mesmo sinal: a amostra do centro poupa as outras 63.
  const B = 4, raio = Math.sqrt(3) * passo * B * .5 * 1.6;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const meio = f(de[0] + (i + (B - 1) / 2) * passo, de[1] + (j + (B - 1) / 2) * passo, de[2] + (k + (B - 1) / 2) * passo), longe = Math.abs(meio) > raio;
    for (let c = k; c < Math.min(nz, k + B); c++) for (let b = j; b < Math.min(ny, j + B); b++) for (let a = i; a < Math.min(nx, i + B); a++) campo[a + b * sy + c * sz] = longe ? meio : f(de[0] + a * passo, de[1] + b * passo, de[2] + c * passo);
  }
  const vert = new Int32Array(campo.length).fill(-1), pos: number[] = [], canto = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], aresta = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = i + j * sy + k * sz; let m = 0; for (let c = 0; c < 8; c++) if (campo[o + canto[c]] < 0) m |= 1 << c; if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of aresta) { if (((m >> a) & 1) === ((m >> b) & 1)) continue; const va = campo[o + canto[a]], vb = campo[o + canto[b]], t = va / (va - vb); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    vert[o] = pos.length / 3; pos.push(de[0] + (i + x / n) * passo, de[1] + (j + y / n) * passo, de[2] + (k + z / n) * passo);
  }
  const idx = tecer(nx, ny, nz, i => campo[i] < 0, vert);
  const g = new THREE.BufferGeometry(), nor = new Float32Array(pos.length), cor = pinta ? new Float32Array(pos.length) : null, n = new THREE.Vector3(), e = passo * .5;
  for (let i = 0; i < pos.length; i += 3) {
    const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]]; n.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)); if (n.lengthSq() < 1e-12) n.set(0, 1, 0); n.normalize(); nor.set([n.x, n.y, n.z], i);
    if (cor) cor.set(pinta!(x, y, z, n), i);
  }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); if (cor) g.setAttribute('tinta', new THREE.BufferAttribute(cor, 3));
  g.setIndex(idx); return g;
}

/** Leva `tinta` do vértice ao fragmento; some com `corpo` quando a peça também se mexe. */
export const TINTA = { cabeca: 'attribute vec3 tinta; varying vec3 vTinta;', pinta: 'cor = vTinta * mix(.82, 1.1, g.r) ;' } as const;
export const corDe = (h: string): readonly [number, number, number] => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
