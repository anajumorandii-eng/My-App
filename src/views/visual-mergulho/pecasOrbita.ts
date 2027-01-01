import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import type { Ponto } from './tipos';
import { v3, type Vivo } from './vivo';
import { type NomeDoOrgao } from './orgaos';
import { bola } from './pecasCelula';
import { criatura, poeira } from './pecasGenetica';

const { sin, cos, PI, sqrt, abs, max } = Math;
/** Céu de estrelas: as poeiras de sempre, só que longe e paradas o bastante para não parecerem neve. */
export function estrelas(v: Vivo) { const po = poeira(v, 90, '#e8eeff', .014), n = 420; v.muitas(bola(.03, 6), { cor: '#ffffff', luz: .9, contorno: 0, relevo: 0 }, n, (i, o) => { const a = i * 2.39996, r = 4 + sqrt(i) * 1.5; o.position.set(4 + cos(a) * r, -1 + sin(a) * r * .7, -20 - (i % 7) * 2); o.scale.setScalar(.6 + (i * 37 % 10) / 8); }); return po; }
/** Astro de modelo pronto, medido pelo diâmetro, num grupo que pode girar em torno do próprio eixo. */
export function astro(v: Vivo, nome: NomeDoOrgao, diam: number, em: Ponto, o: Partial<OpcoesDoTecido> = {}, inclina = 0) { const F = v.grupoVazio({ em: [...em], gira: [0, 0, inclina] }), G = v.grupoVazio({ pai: F }); criatura(v, nome, diam * sqrt(3), { pai: G }, { contorno: .8, borda: '#9ad0ff', lustro: .3, ...o }); return G; }
/** O Sol: modelo com luz própria e um halo que encara a câmera. */
export function solAceso(v: Vivo, diam: number, em: Ponto) { const G = astro(v, 'sol', diam, em, { luz: .85, contorno: .9, borda: '#ffd890', lustro: 0 }); v.malha(new THREE.SphereGeometry(diam * .72, 40, 30), { cor: '#ffa03a', opaco: .16, luz: .9, contorno: 1.4, borda: '#ffcf7a', relevo: 0, lustro: 0, soma: true }, { em: [...em], ordem: 4 }); return G; }
/** Posição numa elipse com o astro no foco, na fração `f` do período: a mesma área em tempos iguais. */
export function elipse(a: number, e: number, f: number) { const M = (f % 1) * PI * 2; let E = M; for (let i = 0; i < 9; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E)); return [a * (cos(E) - e), a * sqrt(1 - e * e) * sin(E)] as const; }
/** Cometa: núcleo escuro e uma cauda que foge do Sol, seja qual for o rumo dele. */
export function cometa(v: Vivo, r: number) {
  const G = v.grupoVazio(); v.malha(bola(r, 30), { cor: '#d8e6f0', mancha: '#8aa0b4', manchas: .7, relevo: .3, grao: 9, contorno: .9, borda: '#ffffff', luz: .35 }, { pai: G }); const c = v.malha(new THREE.ConeGeometry(r * 1.5, 1, 30, 1, true).rotateX(PI).translate(0, .5, 0), { cor: '#a8dcff', opaco: .3, luz: .9, contorno: .6, relevo: 0, lustro: 0, soma: true, lado: THREE.DoubleSide }, { pai: G, ordem: 5 }), q = v3();
  return (p: THREE.Vector3, sol: THREE.Vector3) => { G.position.copy(p); q.copy(p).sub(sol); const d = q.length(); c.quaternion.setFromUnitVectors(v3(0, 1, 0), q.divideScalar(d)); c.scale.set(1, max(.18, 1.3 / d ** 1.2), 1); };
}
/** Queda numérica em torno de um centro: devolve os pontos até bater em `chao`, fechar a volta ou sair do quadro. */
export function trajetoria(r0: number, v0: number, chaoR: number, longe: number, n = 4000) {
  const P: THREE.Vector3[] = [], d = .004; let x = 0, y = r0, vx = v0 / sqrt(r0), vy = 0, a = 0; for (let i = 0; i < n; i++) { P.push(v3(x, y, 0)); const r = Math.hypot(x, y), g = 1 / (r * r * r), ant = Math.atan2(x, y); vx -= x * g * d; vy -= y * g * d; x += vx * d; y += vy * d; const da = Math.atan2(x, y) - ant; a += abs(da) > PI ? 0 : da; if (Math.hypot(x, y) < chaoR || Math.hypot(x, y) > longe || a > PI * 2 - .01) break; } return P;
}
