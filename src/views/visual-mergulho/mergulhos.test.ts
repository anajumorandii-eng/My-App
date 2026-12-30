// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { interactiveSummaries } from '../../data/interactiveSummaries';
import { CASCA } from '../visual-narrativa/tinta';
import { montarLugar, planoEm } from './palcoVivo';
import { MERGULHOS } from './registro';
import { CREDITO_DO_ORGAO, orgao, receberOrgao } from './orgaos';
import { TONS } from './tom';
import type { Mergulho } from './tipos';

const modulos = import.meta.glob<Record<string, Mergulho>>('./roteiros/*.ts', { eager: true });
const todos = Object.values(modulos).flatMap(m => Object.values(m)).filter(n => Array.isArray(n?.atos));
/** O arquivo real do órgão, sem as imagens: o Node não decodifica WebP, e a forma é o que se confere aqui. */
async function lerOrgao(nome: string) {
  const b = readFileSync(`public/visual/orgaos/${nome}.glb`), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString()); delete j.images; delete j.textures; j.materials = j.materials.map((m: { name: string }) => ({ name: m.name })); j.extensionsUsed = j.extensionsRequired = ['KHR_mesh_quantization'];
  const t = Buffer.from(JSON.stringify(j)), cauda = b.subarray(20 + n), u = Buffer.alloc(20 + Math.ceil(t.length / 4) * 4 + cauda.length, 32); [0x46546c67, 2, u.length, Math.ceil(t.length / 4) * 4, 0x4e4f534a].forEach((x, i) => u.writeUInt32LE(x, i * 4)); t.copy(u, 20); cauda.copy(u, u.length - cauda.length);
  const g = await new GLTFLoader().parseAsync(new Uint8Array(u).buffer, ''); receberOrgao(nome, { cena: g.scene, poses: g.animations });
}
(globalThis as { self?: unknown }).self ??= globalThis;
for (const n of new Set(todos.flatMap(t => t.orgaos ?? []))) await lerOrgao(n);
const lum = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);

it('todo roteiro escrito está registrado num capítulo que existe', () => {
  const ids = new Set(interactiveSummaries.map(s => s.id));
  expect(todos.map(n => n.id).sort()).toEqual(Object.keys(MERGULHOS).sort());
  expect(Object.keys(MERGULHOS).filter(id => !ids.has(id))).toEqual([]);
});

// O texto fica direto sobre a cena: é o véu do tom que garante a leitura.
it('o véu de cada tom dá contraste de leitura ao texto', () => {
  for (const [nome, t] of Object.entries(TONS)) { const [a, b] = [lum(CASCA.noite.suave), lum(t.veu)]; expect((a + .05) / (b + .05), nome).toBeGreaterThanOrEqual(5); }
});

describe.each(todos.map(n => [n.id, n] as const))('%s', (_id, n) => {
  it('conta um processo com começo, elos e fecho', () => {
    expect(n.atos.length).toBeGreaterThanOrEqual(4); expect(n.atos.length).toBeLessThanOrEqual(7);
    expect(n.fecho.length).toBeGreaterThan(60);
    expect(new Set(n.atos.map(a => a.trilho)).size).toBe(n.atos.length);
    expect(new Set(n.atos.map(a => a.titulo.join(' '))).size).toBe(n.atos.length);
    expect(n.atos.some(a => a.previsao)).toBe(true);
    n.atos.forEach((a, i) => {
      expect(a.texto.length, a.trilho).toBeGreaterThan(170); expect(a.texto.length, a.trilho).toBeLessThan(460);
      if (i < n.atos.length - 1) expect(a.gancho.length, a.trilho).toBeGreaterThan(8); else expect(a.gancho).toBe('');
      expect(a.trilho.length).toBeLessThanOrEqual(18);
      expect(a.rotulos?.length ?? 0, a.trilho).toBeGreaterThanOrEqual(2); expect(a.rotulos?.length ?? 0, a.trilho).toBeLessThanOrEqual(4);
      for (const r of a.rotulos ?? []) { expect(r.nota.length, r.t).toBeGreaterThan(40); expect(r.nota.length, r.t).toBeLessThan(190); expect(r.t.length, r.t).toBeLessThanOrEqual(28); }
      expect(a.planos[0].u, a.trilho).toBe(0); expect(a.planos.at(-1)?.u, a.trilho).toBe(1);
    });
  });

  it('monta cada lugar e o anima sem posição inválida', () => {
    n.atos.forEach((a, i) => {
      if (i && n.atos[i - 1].lugar === a.lugar) return;
      const l = montarLugar(n, i); let faces = 0;
      l.vivo.grupo.traverse(o => { const m = o as THREE.InstancedMesh; if (m.geometry) faces += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : 1); });
      expect(faces, a.trilho).toBeGreaterThan(3000); expect(faces, a.trilho).toBeLessThan(4_000_000);
      for (const [t, f] of [[0, 0], [2.2, .4], [40, 1], [55, l.atos]] as const) {
        l.atualizar(t, f, .016);
        l.vivo.grupo.traverse(o => { if (!Number.isFinite([...o.position.toArray(), ...o.scale.toArray(), ...o.quaternion.toArray()].reduce((x, y) => x + y, 0))) throw new Error(`${a.trilho}: posição inválida`); const m = o as THREE.InstancedMesh; if (m.isInstancedMesh && !Array.from(m.instanceMatrix.array as ArrayLike<number>).every(Number.isFinite)) throw new Error(`${a.trilho}: peça repetida em posição inválida`); });
      }
    });
  });

  // Um nome de ponto errado levava a câmera ao centro da cena sem avisar.
  it('todo rótulo aponta para uma peça que existe e está à frente da câmera', () => {
    const cam = new THREE.PerspectiveCamera(42, 1366 / 768, .12, 150), de = new THREE.Vector3(), para = new THREE.Vector3(), fora: string[] = [];
    n.atos.forEach((a, i) => {
      const l = montarLugar(n, i), k = i - l.de, u = a.retrato ?? 1; l.atualizar(20, k + u, .016); l.vivo.grupo.updateMatrixWorld(true);
      planoEm(a, u, de, para); cam.position.copy(de); cam.lookAt(para); cam.updateMatrixWorld(); let dentro = 0;
      for (const r of a.rotulos ?? []) {
        const p = typeof r.em === 'string' ? l.vivo.pontos.get(r.em) : new THREE.Vector3(...r.em); expect(p, `${a.trilho}: ${r.em}`).toBeDefined();
        const w = typeof p === 'function' ? p().clone() : p instanceof THREE.Vector3 ? p : (p as THREE.Object3D).getWorldPosition(new THREE.Vector3()); w.project(cam);
        if (Math.abs(w.x) < 1.02 && Math.abs(w.y) < 1.02 && w.z < 1) dentro++; else fora.push(`${a.trilho}: ${r.t} (${w.x.toFixed(2)}, ${w.y.toFixed(2)})`);
      }
      expect(dentro, `${a.trilho} | ${fora.join(' | ')}`).toBeGreaterThanOrEqual(1);
    });
    if (process.env.MOSTRA_FORA) process.stderr.write(fora.map(f => `FORA ${n.nome} · ${f}\n`).join(''));
  });
});

// O neutrófilo é translúcido: uma hemácia dentro dele ensinaria que ele a engoliu.
it('nenhuma hemácia atravessa o neutrófilo', () => {
  const l = montarLugar(todos.find(n => n.id === 'summary-biologia-sangue-e-imunologia')!, 0), hem = l.vivo.grupo.getObjectByName('hemacias') as THREE.InstancedMesh, m = new THREE.Matrix4(), p = new THREE.Vector3(), leuco = l.vivo.pontos.get('leucocito') as THREE.Object3D;
  for (let t = 0; t < 60; t += 1.7) for (const f of [.1, .6, 1, 1.5, 2]) { l.atualizar(t, f, .016); for (let i = 0; i < hem.count; i++) { hem.getMatrixAt(i, m); expect(p.setFromMatrixPosition(m).distanceTo(leuco.position)).toBeGreaterThan(2.7); } }
});

// Os modelos são de terceiros, com licença que exige crédito.
it('todo órgão usado tem crédito escrito e cabe num carregamento de celular', () => {
  const creditos = readFileSync('public/visual/orgaos/ATTRIBUTION.md', 'utf8');
  for (const n of new Set(todos.flatMap(t => t.orgaos ?? []))) { expect(creditos, n).toContain(`${n}.glb`); expect(creditos, n).toContain(CREDITO_DO_ORGAO[n][2]); expect(readFileSync(`public/visual/orgaos/${n}.glb`).length, n).toBeLessThan(2_000_000); expect(orgao(n, 1).cena.children.length).toBe(1); }
});

// A mitral aberta durante a ejeção ensinaria o refluxo como se fosse o normal.
it('as valvas do coração aberto se alternam com o compasso', async () => {
  const { compasso, CICLO } = await import('./pecasCoracao'), l = montarLugar(todos.find(n => n.id === 'summary-biologia-coracao-e-vasos-sanguineos')!, 1), junta = (r: RegExp) => { let a: THREE.Object3D | undefined; l.vivo.grupo.traverse(o => { if ((o as THREE.Bone).isBone && r.test(o.name)) a ??= o; }); return a!; }, mitral = junta(/left_mitral/), aortica = junta(/aortic_valve_01/);
  const pose = (t: number) => { l.atualizar(t, 0, .016); return [mitral.quaternion.clone(), aortica.quaternion.clone()] as const; }, enche = pose(CICLO * 10.8), ejeta = pose(CICLO * 10.36);
  expect(compasso(CICLO * 10.8)).toMatchObject({ av: 1, semi: 0 }); expect(compasso(CICLO * 10.36)).toMatchObject({ av: 0, semi: 1 });
  expect(enche[0].angleTo(ejeta[0]) + enche[1].angleTo(ejeta[1])).toBeGreaterThan(.1);
});
