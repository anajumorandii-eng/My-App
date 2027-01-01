import * as THREE from 'three';
import { v3, type Vivo } from './vivo';
import { criatura } from './pecasGenetica';

const { PI, sqrt, sin } = Math;
/** Giro que traz cada número do dado para a frente, medido no modelo: faces opostas somam 7. */
const FACE: Record<number, readonly [number, number]> = { 1: [0, PI / 2], 2: [PI / 2, 0], 3: [0, PI], 4: [0, 0], 5: [-PI / 2, 0], 6: [0, -PI / 2] };
/** Dado de verdade. `mostra(n, onde, rolando)` põe o número `n` de frente; `rolando` (0 a 1) gira antes de assentar. */
export function dado(v: Vivo, lado: number) {
  const g = v.grupoVazio({}), d = v.grupoVazio({ pai: g }); criatura(v, 'dado', lado * sqrt(3), { pai: d }, { contorno: .3, lustro: .7, relevo: .01 }); d.rotation.order = 'YXZ';
  return (n: number, em: THREE.Vector3, rolando = 0, k = 1) => { const [a, b] = FACE[n]; d.rotation.set(a + rolando * 9, b + rolando * 7, 0); g.rotation.set(.22, -.3, 0); g.position.copy(em); g.position.y += .5 * sin(PI * Math.min(1, rolando)); g.scale.setScalar(Math.max(1e-3, k)); };
}
/** Moeda que gira no ar e cai de um dos lados; a cara tem um anel a mais, para os dois lados se distinguirem. */
export function moeda(v: Vivo, D: number) {
  const g = v.grupoVazio({}), d = v.grupoVazio({ pai: g, gira: [0, PI / 2, 0] }); criatura(v, 'moeda', D * 1.35, { pai: d }, { contorno: .4, lustro: 1.2 });
  const face = (z: number) => v.malha(new THREE.TorusGeometry(D * .2, D * .025, 10, 48), { cor: '#8a5a10', luz: .3, relevo: 0 }, { pai: g, em: [0, 0, z] }); face(D * .07);
  // A coroa leva um disco prateado: com a moeda pequena, o relevo não basta para saber que lado caiu.
  v.malha(new THREE.CylinderGeometry(D * .31, D * .31, D * .02, 48).rotateX(PI / 2), { cor: '#e8eef6', lustro: 1, relevo: 0, contorno: .2 }, { pai: g, em: [0, 0, -D * .07] });
  return (cara: boolean, em: THREE.Vector3, rolando = 0, k = 1) => { g.rotation.set(rolando * 6 * PI, cara ? -.25 : PI - .25, 0); g.position.copy(em); g.position.y += .8 * sin(PI * Math.min(1, rolando)); g.scale.setScalar(Math.max(1e-3, k)); };
}
export const fatorial = (n: number): number => n < 2 ? 1 : n * fatorial(n - 1);
/** Ordens dos índices 0…n−1, na sequência do dicionário. */
export function ordens(n: number): number[][] { const R: number[][] = [], anda = (a: number[]) => { if (a.length === n) { R.push(a); return; } for (let i = 0; i < n; i++) if (!a.includes(i)) anda([...a, i]); }; anda([]); return R; }
export const meioDe = (a: THREE.Vector3, b: THREE.Vector3) => v3().addVectors(a, b).multiplyScalar(.5);
