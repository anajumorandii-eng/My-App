import * as THREE from 'three';
import { arredondar, v3, type Peca, type Vivo } from './vivo';
import { nuvem, passeio } from './pecasMembrana';
import type { OpcoesDoTecido } from './tecido';

const { PI, cos, sin, abs, pow, sign } = Math;
/** Caixa de cantos macios: a forma de uma célula apertada entre vizinhas. */
export function caixa(w: number, h: number, d: number, e = .42, det = 9) { const g = new THREE.IcosahedronGeometry(1, det), P = g.attributes.position, q = v3(), s = (x: number) => sign(x) * pow(abs(x), e); for (let i = 0; i < P.count; i++) { q.fromBufferAttribute(P, i).normalize(); const x = s(q.x), y = s(q.y), z = s(q.z), k = 1 / Math.max(1, pow(pow(abs(x), 6) + pow(abs(y), 6) + pow(abs(z), 6), 1 / 6)); P.setXYZ(i, x * k * w / 2, y * k * h / 2, z * k * d / 2); } return arredondar(g); }

/** Folha cortada: epiderme, paliçada, lacunoso, nervura e um estômato que abre e fecha. */
export function folhaCortada(v: Vivo, W: number, p: Peca = {}) {
  const g = v.grupoVazio(p), D = 5, topo = 2.15, base = -2.15, PELE: OpcoesDoTecido = { cor: '#d8ecb0', mancha: '#a8cc7c', manchas: .4, relevo: .1, grao: 1.2, opaco: .55, denso: true, contorno: 1.1, borda: '#fbffe8', lustro: .8 }, CEL: OpcoesDoTecido = { cor: '#a4d870', relevo: .08, grao: 1.2, opaco: .3, denso: true, contorno: 1.15, borda: '#f0ffd0', lustro: .7 };
  const abre = { value: 1 }, EX = W * .12, nx = Math.round(W / .92), epi = caixa(.98, .5, .98), linhas = 5;
  v.muitas(epi, PELE, nx * linhas, (i, o, c) => { o.position.set((i % nx - nx / 2 + .5) * .92 + (Math.floor(i / nx) % 2) * .3, topo + v.entre(-.03, .03), -(Math.floor(i / nx)) * .95); c.setScalar(v.entre(.9, 1.08)); }, { pai: g });
  v.malha(caixa(W + .6, .13, D, .3, 14), { cor: '#f4ffd0', opaco: .4, relevo: .05, contorno: 1.2, borda: '#ffffff', lustro: 1 }, { pai: g, em: [.1, topo + .32, -D * .4], ordem: 5 });
  const baixo: [number, number][] = []; for (let l = 0; l < linhas; l++) for (let i = 0; i < nx; i++) { const x = (i - nx / 2 + .5) * .92 + (l % 2) * .3; if (l === 0 && abs(x - EX) < 1.15) continue; baixo.push([x, -l * .95]); }
  v.muitas(epi, PELE, baixo.length, (i, o, c) => { o.position.set(baixo[i][0], base, baixo[i][1]); c.setScalar(v.entre(.9, 1.08)); }, { pai: g });
  // Paliçada: colunas em pé, coladas na luz, com os cloroplastos encostados na parede.
  const pal = Array.from({ length: Math.round(W / .74) * 4 }, (_, i) => { const m = Math.round(W / .74), l = Math.floor(i / m); return v3((i % m - m / 2 + .5) * .74 + (l % 2) * .36, .98 + v.entre(-.05, .05), -l * .78 - .05); }); v.muitas(caixa(.68, 1.78, .68, .5, 11), CEL, pal.length, (i, o) => { o.position.copy(pal[i]); }, { pai: g });
  const esp = Array.from({ length: Math.round(W * 3.6) }, (_, i) => v3((i / (W * 3.6) - .5) * W + v.entre(-.2, .2), -.45 - (i % 3) * .48 + v.entre(-.1, .1), -v.entre(0, 3.2))).filter(q => !(abs(q.x - EX) < .85 && q.y < -.9) && Math.hypot(q.x + W * .3, q.y + .35) > .85); v.muitas(v.proteina(.42, 23, 4), CEL, esp.length, (i, o) => { o.position.copy(esp[i]); o.rotation.set(i, i * 2, 0); o.scale.setScalar(v.entre(.85, 1.2)); }, { pai: g });
  const clo = new THREE.IcosahedronGeometry(1, 4), CLO: OpcoesDoTecido = { cor: '#3fa53c', mancha: '#1f7432', manchas: .5, relevo: .2, grao: 4, contorno: .9, borda: '#d8ffa0', lustro: .6 }, n1 = pal.length * 15, n2 = esp.length * 6;
  v.muitas(clo, CLO, n1 + n2, (i, o, c) => { if (i < n1) { const q = pal[Math.floor(i / 15)], j = i % 15, a = j * 2.4; o.position.set(q.x + cos(a) * .24, q.y + (j / 14 - .5) * 1.45, q.z + sin(a) * .24); o.rotation.set(0, -a, 0); o.scale.set(.055, .12, .1); } else { const q = esp[Math.floor((i - n1) / 6)], d = v.naEsfera(.27); o.position.copy(q).add(d); o.scale.set(.09, .075, .09); } c.setScalar(v.entre(.85, 1.15)); }, { pai: g });
  // Nervura: a água chega pelo xilema (em cima) e o açúcar sai pelo floema.
  const N = v.grupoVazio({ pai: g, em: [-W * .3, -.35, -.1] }), tubo = new THREE.CylinderGeometry(1, 1, 4.6, 26, 1, true); tubo.rotateX(PI / 2); const feixe = (cor: string, y: number, r: number, m: number) => { v.muitas(tubo, { cor, relevo: .2, grao: 1.8, contorno: .9, borda: '#ffffff', lustro: .5, lado: THREE.DoubleSide }, m, (i, o) => { o.position.set((i - (m - 1) / 2) * r * 2.05, y + (i % 2) * r * .5, -2.2); o.scale.set(r, r, 1); }, { pai: N }); }; feixe('#6cb8f0', .2, .17, 4); feixe('#f0b04c', -.24, .11, 5);
  // Células-guarda: dois feijões que se afastam quando incham.
  const guarda = [-1, 1].map(s => { const c = new THREE.TorusGeometry(.42, .21, 18, 40, PI); c.rotateZ(-s * PI / 2); c.rotateX(PI / 2); const h = v.muitas(c, { ...PELE, cor: '#8ccc64', mancha: '#5ca848', opaco: .8 }, 1, (_, o) => o.position.set(0, 0, 0), { pai: g }); const cl = v.muitas(clo, CLO, 7, (i, o) => { const a = (i / 6 - .5) * 2.4; o.position.set(s * cos(a) * .42, .05, sin(a) * .42); o.scale.set(.08, .065, .08); }, { pai: h }); void cl; return h; });
  const luz = v.fibras(9, { cor: '#fff2a8', soma: true, luz: .16, relevo: 0, contorno: 0, opaco: .35 }, .32, 14); luz.malha.renderOrder = 9; g.add(luz.malha); const brilho = { value: 1 };
  return Object.assign(g, { W, abre, brilho, estomato: () => g.localToWorld(v3(EX, base, .1)), epiderme: () => g.localToWorld(v3(W * .1, topo + .2, .5)), palica: (i = 0) => g.localToWorld(v3(W * i, 1, .4)), lacuna: () => g.localToWorld(v3(EX + .9, -.7, .4)), xilema: () => N.localToWorld(v3(-.1, .3, .15)), floema: () => N.localToWorld(v3(.2, -.24, .15)), EX, base,
    mover(t: number) { const a = abre.value; guarda.forEach((m, i) => { const s = i ? 1 : -1; m.position.set(EX + s * (.02 + a * .17), base + .02, -.12); m.scale.set(1 + (1 - a) * -.12, 1, 1 + (1 - a) * .12); }); for (let i = 0; i < 9; i++) { const x = (i / 8 - .5) * W * .95; luz.por(i, v3(x - 3, 9, 1.4), v3(x, topo - .2 - (i % 2) * .8, .3), 0, brilho.value); } luz.pronto(); luz.malha.visible = brilho.value > .02; void t; } });
}
export type FolhaCortada = ReturnType<typeof folhaCortada>;

/** Gases que passam pelo estômato. `entra` 1 para dentro, -1 para fora. */
export function gasesDaFolha(v: Vivo, F: FolhaCortada, g: THREE.BufferGeometry, cor: OpcoesDoTecido, n: number, entra: () => number, lado: number) {
  const s0 = Array.from({ length: n }, () => ({ u: v.sorte(), x: v.entre(-2.6, 2.6), y: v.entre(1.6, 3), z: v.entre(-.3, 1.6), d: v3(v.entre(-F.W * .3, F.W * .34), v.entre(-1.1, .9), v.entre(-.3, .35)) })), nu = nuvem(v, g, cor, n, .35), a = v3(), b = v3(), pega = v3();
  return { pega, mover(t: number) { const e = entra(); nu(t, (i, p) => { const q = s0[i], u = (q.u + t * .06) % 1, w = e >= 0 ? u : 1 - u; const boca = v3(F.EX + lado * .05, F.base, .05); if (w < .5) { a.set(F.EX + q.x + lado * 1.2, F.base - q.y, q.z); p.lerpVectors(a, boca, w * 2); p.x += sin(w * 2 * PI) * .3 * q.x; } else { b.copy(q.d); p.lerpVectors(boca, b, w * 2 - 1); } p.add(passeio(i, t, .05)); F.localToWorld(p); if (i === 1) pega.copy(p); return Math.min(1, u * 8) * Math.min(1, (1 - u) * 8) * Math.min(1, abs(e) * 2 + .001) * F.abre.value; }); } };
}
