import * as THREE from 'three';

/** Sorteio com semente: a mesma cena nasce igual em toda visita e no teste. */
export function sorteio(semente: number) { let s = (semente * 9301 + 49297) % 2147483647 || 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

/**
 * Textura 3D de ruído, gerada uma vez no aparelho e repetível nos três eixos.
 *
 * Cada canal é um grão: R nuvem macia, G calombos arredondados (superfície de
 * proteína), B grão fino, A veios. Ler um texel custa ao iPad muito menos do
 * que calcular o ruído em cada pixel, e é isso que deixa toda peça ter pele.
 */
export interface Graos { ruido: THREE.Data3DTexture; declive: THREE.Data3DTexture }
/** Declive máximo guardado no byte; o shader multiplica de volta. */
export const DECLIVE = 14;
let pronta: Graos | null = null;
export function texturaDeRuido(): Graos {
  if (pronta) return pronta;
  const N = 48, dado = new Uint8Array(N * N * N * 4), alto = new Float32Array(N * N * N), r = sorteio(11);
  const rede = (n: number) => { const g = new Float32Array(n * n * n).map(() => r()); return (x: number, y: number, z: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), s = (v: number) => v * v * (3 - 2 * v), u = s(x - xi), v = s(y - yi), w = s(z - zi);
    const p = (a: number, b: number, c: number) => g[((a % n + n) % n) + ((b % n + n) % n) * n + ((c % n + n) % n) * n * n], m = (a: number, b: number, t: number) => a + (b - a) * t;
    return m(m(m(p(xi, yi, zi), p(xi + 1, yi, zi), u), m(p(xi, yi + 1, zi), p(xi + 1, yi + 1, zi), u), v), m(m(p(xi, yi, zi + 1), p(xi + 1, yi, zi + 1), u), m(p(xi, yi + 1, zi + 1), p(xi + 1, yi + 1, zi + 1), u), v), w);
  }; };
  const a4 = rede(4), a8 = rede(8), a16 = rede(16), b16 = rede(16);
  const C = 7, centros = Array.from({ length: C * C * C }, () => [r(), r(), r()] as const);
  for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, w = z / N, i = (x + y * N + z * N * N) * 4;
    const nuvem = a4(u * 4, v * 4, w * 4) * .55 + a8(u * 8, v * 8, w * 8) * .3 + a16(u * 16, v * 16, w * 16) * .15;
    const cx = Math.floor(u * C), cy = Math.floor(v * C), cz = Math.floor(w * C); let perto = 9;
    for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let q = -1; q < 2; q++) {
      const c = centros[(cx + q + C) % C + ((cy + j + C) % C) * C + ((cz + k + C) % C) * C * C];
      perto = Math.min(perto, (cx + q + c[0] - u * C) ** 2 + (cy + j + c[1] - v * C) ** 2 + (cz + k + c[2] - w * C) ** 2);
    }
    const veio = 1 - Math.abs(a8(u * 8 + 3, v * 8, w * 8) * 2 - 1) * 1.6;
    const calombo = Math.sqrt(Math.max(0, 1 - Math.min(1, perto * 1.15)));
    alto[i / 4] = nuvem * .35 + calombo * .5 + a16(u * 16, v * 16, w * 16) * .15;
    dado[i] = nuvem * 255; dado[i + 1] = calombo * 255; dado[i + 2] = (b16(u * 16, v * 16, w * 16) * .6 + a16(u * 16 + 5, v * 16, w * 16) * .4) * 255; dado[i + 3] = Math.max(0, veio) * 255;
  }
  // O declive do relevo vai pronto, ponto a ponto. Tirá-lo da altura em cada
  // pixel deixava a luz quadriculada: a altura interpolada tem quinas, o
  // declive interpolado não.
  const inc = new Uint8Array(N * N * N * 4), em = (x: number, y: number, z: number) => alto[((x + N) % N) + ((y + N) % N) * N + ((z + N) % N) * N * N];
  const macio = (x: number, y: number, z: number) => em(x, y, z) * .4 + (em(x + 1, y, z) + em(x - 1, y, z) + em(x, y + 1, z) + em(x, y - 1, z) + em(x, y, z + 1) + em(x, y, z - 1)) * .1;
  const byte = (v: number) => Math.min(255, Math.max(0, (v / DECLIVE * .5 + .5) * 255));
  for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (x + y * N + z * N * N) * 4, k = N / 2;
    inc[i] = byte((macio(x + 1, y, z) - macio(x - 1, y, z)) * k); inc[i + 1] = byte((macio(x, y + 1, z) - macio(x, y - 1, z)) * k); inc[i + 2] = byte((macio(x, y, z + 1) - macio(x, y, z - 1)) * k); inc[i + 3] = macio(x, y, z) * 255;
  }
  const textura = (d: Uint8Array<ArrayBuffer>) => {
    const t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType;
    t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  };
  pronta = { ruido: textura(dado), declive: textura(inc) }; return pronta;
}
