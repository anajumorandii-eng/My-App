#!/usr/bin/env node
/**
 * Reduz as faces de um .glb antes de `preparar-modelo-visual.py`.
 *
 * Modelo de tomografia ou de escultura digital chega com 600 mil a 2 milhões de
 * faces, e o iPad trava ao abrir. Junta as malhas de cada material, solda os
 * vértices repetidos e simplifica guardando a borda da textura e a silhueta.
 *
 *     node scripts/reduzir-malha-visual.mjs entrada.glb saida.glb 90000 [materiais,a,deixar,de,fora]
 *
 * Escaneamento com a textura picada em retalhos não solda nem simplifica: com
 * SEM_TEXTURA=1 a pele do modelo sai, e a cena pinta por cima da forma.
 *
 * A conta reparte as faces pelo tamanho de cada material. Peça pequena ao lado de
 * outra enorme (a hipófise junto do cérebro) sumiria: FACES=hipofise=4000,vasos=20000
 * diz quantas ficam em cada um.
 *
 * Escultura pintada nos vértices, sem textura, tem a cor levada junto (COLOR_0).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { MeshoptSimplifier as M } from 'meshoptimizer';
import * as THREE from 'three';

const [, , entrada, saida, alvo = '90000', fora = ''] = process.argv; await M.ready; const nua = Boolean(process.env.SEM_TEXTURA), faces = Object.fromEntries((process.env.FACES ?? '').split(',').filter(Boolean).map(x => x.split('=')));
const b = readFileSync(entrada), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
const TIPO = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, K = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const ler = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], T = TIPO[a.componentType], k = K[a.type], passo = v.byteStride ?? T.BYTES_PER_ELEMENT * k, r = new T(a.count * k), d = new DataView(bin.buffer, bin.byteOffset + (v.byteOffset ?? 0) + (a.byteOffset ?? 0)); const le = { 1: 'getUint8', 2: 'getUint16', 4: T === Float32Array ? 'getFloat32' : 'getUint32' }[T.BYTES_PER_ELEMENT];
  for (let q = 0; q < a.count; q++) for (let c = 0; c < k; c++) r[q * k + c] = d[le](q * passo + c * T.BYTES_PER_ELEMENT, true); return r; };

if (nua) { for (const m of j.materials ?? []) { delete m.normalTexture; delete m.pbrMetallicRoughness?.baseColorTexture; } delete j.images; delete j.textures; }
const lotes = new Map(), visita = (i, pai) => {
  const o = j.nodes[i], m = new THREE.Matrix4(); if (o.matrix) m.fromArray(o.matrix); else m.compose(new THREE.Vector3(...(o.translation ?? [0, 0, 0])), new THREE.Quaternion(...(o.rotation ?? [0, 0, 0, 1])), new THREE.Vector3(...(o.scale ?? [1, 1, 1]))); m.premultiply(pai);
  if (o.mesh !== undefined) for (const p of j.meshes[o.mesh].primitives) { if (fora.split(',').includes(j.materials?.[p.material]?.name)) continue; const A = p.attributes, P = ler(A.POSITION), N = A.NORMAL === undefined ? null : ler(A.NORMAL), U = nua || A.TEXCOORD_0 === undefined ? new Float32Array(P.length / 3 * 2) : ler(A.TEXCOORD_0), I = ler(p.indices), C = A.COLOR_0 === undefined ? null : ler(A.COLOR_0), kc = C && K[j.accessors[A.COLOR_0].type], nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3(), k = p.material ?? 0, L = lotes.get(k) ?? { p: [], n: [], u: [], c: [], i: [], base: 0 }; lotes.set(k, L); if (C && !(C instanceof Float32Array)) throw new Error('Cor de vértice em inteiro: ainda não lida');
    for (let q = 0; q < P.length / 3; q++) { v.fromArray(P, q * 3).applyMatrix4(m); L.p.push(v.x, v.y, v.z); if (N) v.fromArray(N, q * 3).applyMatrix3(nm).normalize(); else v.set(0, 0, 0); L.n.push(v.x, v.y, v.z); L.u.push(U[q * 2], U[q * 2 + 1]); if (C) L.c.push(C[q * kc], C[q * kc + 1], C[q * kc + 2]); } for (const x of I) L.i.push(x + L.base); L.base += P.length / 3; }
  for (const f of o.children ?? []) visita(f, m);
}; for (const r of j.scenes[j.scene ?? 0].nodes) visita(r, new THREE.Matrix4());

const total = [...lotes.values()].reduce((s, L) => s + L.i.length / 3, 0), partes = [], views = [], acc = []; let tam = 0;
const poe = x => { const c = Buffer.from(x.buffer, x.byteOffset, x.byteLength), f = Buffer.alloc((4 - c.length % 4) % 4); views.push({ buffer: 0, byteOffset: tam, byteLength: c.length }); partes.push(c, f); tam += c.length + f.length; return views.length - 1; };
const meshes = [], nodes = []; let sobrou = 0;
for (const [mat, L] of lotes) {
  const d = Math.max(...[0, 1, 2].map(c => { let a = 1e9, z = -1e9; for (let q = c; q < L.p.length; q += 3) { a = Math.min(a, L.p[q]); z = Math.max(z, L.p[q]); } return z - a; })), vistos = new Map(), novo = new Uint32Array(L.p.length / 3), P = [], N = [], U = [], C = [], pinta = L.c.length === L.p.length;
  for (let q = 0; q < novo.length; q++) { const h = `${Math.round(L.p[q * 3] / d * 1e5)},${Math.round(L.p[q * 3 + 1] / d * 1e5)},${Math.round(L.p[q * 3 + 2] / d * 1e5)},${Math.round(L.u[q * 2] * 8192)},${Math.round(L.u[q * 2 + 1] * 8192)}`; let i = vistos.get(h); if (i === undefined) { i = P.length / 3; vistos.set(h, i); P.push(L.p[q * 3], L.p[q * 3 + 1], L.p[q * 3 + 2]); N.push(0, 0, 0); U.push(L.u[q * 2], L.u[q * 2 + 1]); if (pinta) C.push(L.c[q * 3], L.c[q * 3 + 1], L.c[q * 3 + 2]); } novo[q] = i; for (let c = 0; c < 3; c++) N[i * 3 + c] += L.n[q * 3 + c]; }
  for (let i = 0; i < N.length; i += 3) { const h = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= h; N[i + 1] /= h; N[i + 2] /= h; }
  const I = Uint32Array.from(L.i, x => novo[x]), fp = Float32Array.from(P), ka = pinta ? 8 : 5, at = new Float32Array(P.length / 3 * ka); for (let i = 0; i < P.length / 3; i++) at.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], U[i * 2], U[i * 2 + 1], ...(pinta ? C.slice(i * 3, i * 3 + 3) : [])], i * ka);
  const nome = j.materials?.[mat]?.name ?? `m${mat}`, quer = Math.floor(Number(faces[nome] ?? Number(alvo) * (L.i.length / 3 / total))) * 3, [S, erro] = M.simplifyWithAttributes(I, fp, 3, at, ka, [.4, .4, .4, 1, 1, ...(pinta ? [1, 1, 1] : [])], null, Math.min(quer, I.length), .02, ['Prune']), [remapa, qtd] = M.compactMesh(S);
  const p = new Float32Array(qtd * 3), nn = new Float32Array(qtd * 3), uu = new Float32Array(qtd * 2), cc = new Float32Array(qtd * 3); remapa.forEach((para, de) => { if (para === 0xffffffff) return; p.set(P.slice(de * 3, de * 3 + 3), para * 3); nn.set(N.slice(de * 3, de * 3 + 3), para * 3); uu.set(U.slice(de * 2, de * 2 + 2), para * 2); if (pinta) cc.set(C.slice(de * 3, de * 3 + 3), para * 3); });
  const min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9]; p.forEach((x, i) => { min[i % 3] = Math.min(min[i % 3], x); max[i % 3] = Math.max(max[i % 3], x); });
  acc.push({ bufferView: poe(p), componentType: 5126, count: qtd, type: 'VEC3', min, max }, { bufferView: poe(nn), componentType: 5126, count: qtd, type: 'VEC3' }, { bufferView: poe(uu), componentType: 5126, count: qtd, type: 'VEC2' }, { bufferView: poe(S), componentType: 5125, count: S.length, type: 'SCALAR' });
  const attributes = { POSITION: acc.length - 4, NORMAL: acc.length - 3, TEXCOORD_0: acc.length - 2 }, indices = acc.length - 1; if (pinta) { acc.push({ bufferView: poe(cc), componentType: 5126, count: qtd, type: 'VEC3' }); attributes.COLOR_0 = acc.length - 1; }
  meshes.push({ name: nome, primitives: [{ attributes, indices, material: mat }] }); nodes.push({ name: nome, mesh: meshes.length - 1 }); sobrou += S.length / 3; console.log(nome, I.length / 3, '→', S.length / 3, 'erro', erro.toFixed(4));
}
const images = (j.images ?? []).map(i => { const v = j.bufferViews[i.bufferView]; return { mimeType: i.mimeType, bufferView: poe(bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength)) }; });
const doc = { asset: j.asset, extensionsUsed: j.extensionsUsed?.filter(x => /material/i.test(x)), scene: 0, scenes: [{ nodes: nodes.map((_, i) => i) }], nodes, meshes, materials: j.materials ?? [{}], images, textures: j.textures ?? [], samplers: j.samplers ?? [], accessors: acc, bufferViews: views, buffers: [{ byteLength: tam }] };
let t = Buffer.from(JSON.stringify(doc)); t = Buffer.concat([t, Buffer.alloc((4 - t.length % 4) % 4, 32)]); const cab = (a, c) => { const x = Buffer.alloc(8); x.writeUInt32LE(a); x.writeUInt32LE(c, 4); return x; }, topo = Buffer.alloc(12); topo.writeUInt32LE(0x46546c67); topo.writeUInt32LE(2, 4); topo.writeUInt32LE(28 + t.length + tam, 8);
writeFileSync(saida, Buffer.concat([topo, cab(t.length, 0x4e4f534a), t, cab(tam, 0x004e4942), ...partes])); console.log(saida, total, '→', sobrou, 'faces');
