import * as THREE from 'three';
import { bolinhas } from './pecasMembrana';
import type { OpcoesDoTecido } from './tecido';
import { v3 } from './vivo';

const MEIO = 52.25 * Math.PI / 180, LIGA = .5;
/** Molécula de água: O na origem, os dois H a 104,5°, abertos para +y. */
export const formaDaAgua = (k = 1) => { const g = bolinhas([[0, 0, 0, .4], [Math.sin(MEIO) * LIGA, Math.cos(MEIO) * LIGA, 0, .25], [-Math.sin(MEIO) * LIGA, Math.cos(MEIO) * LIGA, 0, .25]]); g.scale(k, k, k); return g; };
/** Vermelho no oxigênio e branco nos hidrogênios, a convenção dos modelos de química. */
export const PELE_AGUA = (k = 1): OpcoesDoTecido => ({ cor: '#ea5a45', relevo: .04, grao: .8, contorno: 1.5, borda: '#c9f3ff', lustro: .8, afina: 2,
  pinta: `cor = mix(vec3(.72, .87, .97), cor0, step(length(vP), ${(.404 * k).toFixed(3)})) * mix(.72, 1.1, fino); aceso += .1 * (1. - fino);` });
const X = v3(), Y = v3(), Z = v3(), M = new THREE.Matrix4();
/** Vira a molécula: `h0` e `h1` são os lados para onde vão os dois hidrogênios. */
export function virar(q: THREE.Quaternion, h0: THREE.Vector3, h1: THREE.Vector3) { Y.copy(h0).add(h1).normalize(); X.copy(h0).sub(h1); X.addScaledVector(Y, -X.dot(Y)).normalize(); Z.crossVectors(X, Y); return q.setFromRotationMatrix(M.makeBasis(X, Y, Z)); }
/** Só o eixo importa: `cima` é o lado dos hidrogênios. */
export function virarPara(q: THREE.Quaternion, cima: THREE.Vector3, giro = 0) { const a = v3(Math.cos(giro), Math.sin(giro * 1.7), Math.sin(giro)); Y.copy(cima).normalize(); X.crossVectors(Y, a).normalize(); Z.crossVectors(X, Y); return q.setFromRotationMatrix(M.makeBasis(X, Y, Z)); }

/**
 * Rede de água: cada molécula com quatro vizinhas, dando dois hidrogênios e
 * recebendo dois. É a regra do gelo; no líquido as ligações se rompem e refazem.
 */
export function redeDeAgua(raio: number, passo = 1.5, vaga = 0) {
  const a = passo * 4 / Math.sqrt(3), rumos = [v3(1, 1, 1), v3(1, -1, -1), v3(-1, 1, -1), v3(-1, -1, 1)].map(r => r.normalize()), pontos: { p: THREE.Vector3; h: [THREE.Vector3, THREE.Vector3] }[] = [], ligas: [THREE.Vector3, THREE.Vector3][] = [], N = Math.ceil(raio / a) + 1;
  const dentro = (p: THREE.Vector3) => p.length() < raio && p.length() > vaga;
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) for (let k = -N; k <= N; k++) for (const f of [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]]) {
    const A = v3(i + f[0], j + f[1], k + f[2]).multiplyScalar(a), B = A.clone().addScaledVector(rumos[0], passo);
    if (dentro(A)) { pontos.push({ p: A, h: [rumos[0], rumos[1]] }); for (const r of rumos) { const c = A.clone().addScaledVector(r, passo); if (dentro(c)) ligas.push([A, c]); } }
    if (dentro(B)) pontos.push({ p: B, h: [rumos[2].clone().negate(), rumos[3].clone().negate()] });
  }
  return { pontos, ligas };
}
