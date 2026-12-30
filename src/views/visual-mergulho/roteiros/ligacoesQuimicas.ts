import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { corrente } from '../pecasEcologia';
import { AGUINHA } from '../pecasMembrana';
import { ATOMO, atomo, elos, ELEMENTO, ELETRON, molecula, MOLECULA, nuvem, PROTON, sinal, vidro } from '../pecasQuimica';

const { sin, cos, PI, sqrt } = Math;
const METAL: OpcoesDoTecido = { cor: '#b8bcc8', mancha: '#7a808e', manchas: .3, grao: 2, relevo: .03, contorno: .5, borda: '#ffffff', lustro: 1.2 };
const BASTAO: OpcoesDoTecido = { cor: '#aeb8c8', contorno: .5, borda: '#ffffff', lustro: .7, relevo: 0 };
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const troca: Lugar = v => {
  const po = poeira(v, 150, '#d8e4ff', .016), N = v.grupoVazio({ em: [4.75, -.95, 0] }), C = v.grupoVazio({ em: [7.75, -.95, 0] }), aro = (r: number) => new THREE.TorusGeometry(r, .012, 8, 130), RN = 1.12, RC = 1.12;
  v.malha(bola(.55, 54), atomo('Na'), { pai: N }); v.malha(bola(.62, 54), atomo('Cl'), { pai: C }); const camN = v.grupoVazio({ pai: N, gira: [1.15, .15, 0] }), camC = v.grupoVazio({ pai: C, gira: [1.15, -.15, 0] }); v.malha(aro(RN), { cor: '#c8a0ff', luz: .7, contorno: 0, relevo: 0 }, { pai: camN }); v.malha(aro(RC), { cor: '#8affa8', luz: .7, contorno: 0, relevo: 0 }, { pai: camC });
  const nN = nuvem(v, RN, '#a86aff', { pai: N }, .3), nC = nuvem(v, RC, '#3fd060', { pai: C }, .3), sete = v.grupoVazio({ pai: camC }), lug = Array.from({ length: 8 }, (_, i) => { const a = Math.floor(i / 2) * PI / 2 + (i % 2 ? .13 : -.13); return v3(cos(a) * RC, sin(a) * RC, 0); }); v.muitas(bola(.075, 18), ELETRON, 7, (i, o) => o.position.copy(lug[i]), { pai: sete });
  const e = v.malha(bola(.1, 22), { ...ELETRON, cor: '#fff08a', luz: 1.4 }), mais = sinal(v, true, .17, '#ffffff', { em: [0, 0, .62], pai: N }), menos = sinal(v, false, .17, '#ffffff', { em: [0, 0, .68], pai: C });
  v.ponto('na', () => N.position.clone().add(v3(-.25, .5, .3))); v.ponto('cl', () => C.position.clone().add(v3(.3, .6, .3))); v.ponto('e', () => e.position);
  return t => { po(t); const u = ciclo(t, 13, .5), pula = suave(trecho(u, .2, .5)), junta = suave(trecho(u, .58, .76)) * (1 - suave(trecho(u, .95, 1))), a = t * .7; N.position.x = mistura(4.75, 5.55, junta); C.position.x = mistura(7.75, 6.85, junta); sete.rotation.z = a * .3; const de = camN.localToWorld(v3(cos(a) * RN, sin(a) * RN, 0)), para = sete.localToWorld(lug[7].clone()); e.position.copy(de).lerp(para, pula); e.position.y += sin(pula * PI) * .8; e.position.z += sin(pula * PI) * .5; const sN = Math.max(.001, 1 - .999 * suave(trecho(u, .45, .56)) * (1 - trecho(u, .97, 1))); camN.scale.setScalar(sN); camN.visible = nN.visible = sN > .3; nN.scale.setScalar(sN); const sC = 1 + .1 * suave(trecho(u, .48, .58)); nC.scale.setScalar(sC); const q = Math.max(.001, trecho(u, .5, .58)); mais.scale.setScalar(q); menos.scale.setScalar(q); };
};

const reticulo: Lugar = v => {
  const po = poeira(v, 150, '#e8f0ff', .016), G = v.grupoVazio({ em: [6.45, -1.25, -.4], gira: [.42, .6, 0], escala: .76 }), d = .56, n = 5, alto = v.grupoVazio({ pai: G }), baixo = v.grupoVazio({ pai: G }), L: { p: THREE.Vector3; na: boolean; cima: boolean }[] = []; for (let x = 0; x < n + 1; x++) for (let y = 0; y < n + 1; y++) for (let z = 0; z < n; z++) L.push({ p: v3((x - n / 2) * d, (y - n / 2) * d, (z - (n - 1) / 2) * d), na: (x + y + z) % 2 === 0, cima: y >= 3 });
  for (const cima of [true, false]) for (const na of [true, false]) { const l = L.filter(q => q.cima === cima && q.na === na); v.muitas(bola(na ? .19 : .3, 26), atomo(na ? 'Na' : 'Cl'), l.length, (i, o) => o.position.copy(l[i].p), { pai: cima ? alto : baixo }); }
  const bate = v.malha(new THREE.CylinderGeometry(.42, .5, 1.5, 6, 1).rotateZ(PI / 2), { ...METAL, cor: '#a8b0c0', relevo: .01 }, { pai: G }); v.ponto('na', () => baixo.localToWorld(v3(-n / 2 * d, -d * .5, (n - 1) / 2 * d))); v.ponto('cl', () => baixo.localToWorld(v3(n / 2 * d - d, -d * 1.5, (n - 1) / 2 * d + .2))); v.ponto('plano', () => alto.localToWorld(v3(.2, d * .3, (n - 1) / 2 * d + .2)));
  return t => { po(t); G.rotation.y = .6 + .12 * sin(t * .3); const u = ciclo(t, 12, .58), vem = suave(trecho(u, .15, .32)), k = suave(trecho(u, .32, .42)), abre = suave(trecho(u, .44, .66)), volta = suave(trecho(u, .92, 1)), w = 1 - volta; alto.position.set((d * k + .25 * abre) * w, .75 * abre * w, 0); alto.rotation.z = -.2 * abre * w; bate.position.set(mistura(-4, -n / 2 * d - 1.05, vem) + d * k - 1.6 * suave(trecho(u, .44, .6)) * w, d * 1.5, 0); bate.visible = u > .1 && u < .62; };
};

const solucao: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#3a4a5a', '#1a2430'); const po = poeira(v, 120, '#d8ecff', .018), X = 6.2, R = 1.75, H = 2.6, Z = -.1; vidro(v, [[.01, 0], [R * .96, 0], [R, .08], [R, H], [R + .07, H + .05]], { em: [X, Y, Z] }); v.malha(new THREE.CylinderGeometry(R * .96, R * .94, H * .78, 70), { cor: '#4ab8e8', opaco: .16, contorno: .8, borda: '#d8f6ff', lustro: 1, relevo: 0 }, { em: [X, Y + H * .4, Z], ordem: 5 });
  const pol = [-1, 1].map(s => { v.malha(new THREE.CylinderGeometry(.11, .11, 2.6, 26), { ...METAL, cor: '#5a606c' }, { em: [X + s * 1.15, Y + 1.75, Z] }); sinal(v, s > 0, .13, s > 0 ? '#ff8a6a' : '#7ad0ff', { em: [X + s * 1.15, Y + 2.72, Z + .16] }); return X + s * 1.15; });
  const B = v.grupoVazio({ em: [X, .72, Z] }); v.malha(new THREE.LatheGeometry([[.001, .62], [.2, .58], [.36, .4], [.4, .2], [.32, -.02], [.17, -.2], [.15, -.34]].map(([x, y]) => new THREE.Vector2(x, y)), 50), { cor: '#fff8e0', opaco: .14, contorno: 1.3, borda: '#ffffff', lustro: 1.6, relevo: 0, lado: THREE.DoubleSide }, { pai: B, ordem: 14 }); v.malha(new THREE.CylinderGeometry(.16, .14, .3, 30), { ...METAL, cor: '#c8a060' }, { em: [0, -.46, 0], pai: B }); v.tubo([v3(-.12, -.3, 0), v3(-.15, .1, 0), v3(-.08, .22, .03), v3(0, .15, -.03), v3(.08, .22, .03), v3(.15, .1, 0), v3(.12, -.3, 0)], .016, { cor: '#ffe08a', luz: 3, contorno: 0, relevo: 0 }, { pai: B }, 80, 8); const luz = nuvem(v, .85, '#ffd06a', { pai: B, em: [0, .15, 0] }, .8);
  for (const s of [0, 1]) v.tubo([v3(pol[s], Y + 3.05, Z), v3(pol[s], .2, Z), v3(X + (s ? .5 : -.5), .15, Z), v3(X + (s ? .12 : -.12), .15, Z)], .025, { cor: s ? '#d8503a' : '#3a6ad8', contorno: .5, lustro: .7, relevo: 0 }, {}, 60, 10);
  const agua = Array.from({ length: 130 }, () => { const a = v.sorte() * PI * 2, r = sqrt(v.sorte()) * R * .86; return { p: v3(X + cos(a) * r, Y + v.entre(.15, H * .74), Z + sin(a) * r * .8), e: v.naEsfera(1), g: v.entre(0, 6) }; }), am = v.muitas(AGUINHA.g(), { ...AGUINHA.cor, contorno: .8, borda: '#ffffff', lustro: .7, relevo: 0, opaco: .85 }, agua.length, () => {}), o = new THREE.Object3D();
  const anda = (s: number) => (i: number, u: number) => v3(X + s * mistura(-1.02, 1.02, u) + .06 * sin(u * 9 + i), Y + .3 + (H * .62) * ((i * .618 + .1) % 1) + .08 * sin(u * 7 + i * 2), Z + .75 * sin(i * 2.4)), na = corrente(v, bola(1, 26), atomo('Na'), 16, .14, anda(-1), .06), cl = corrente(v, bola(1, 26), atomo('Cl'), 16, .2, anda(1), .06);
  v.ponto('na', () => anda(-1)(3, ((.06 * 21 + 3 * .618034) % 1))); v.ponto('cl', () => v3(X + 1.15, Y + .75, Z + .3)); v.ponto('luz', () => B.position.clone().add(v3(.3, .3, 0))); return t => { po(t); na(t); cl(t); luz.scale.setScalar(1 + .05 * sin(t * 6)); agua.forEach(({ p, e, g }, i) => { o.position.copy(p).addScaledVector(e, .1 * sin(t * .8 + g)); o.rotation.set(g + t * .4, g * 2 + t * .3, g); o.updateMatrix(); am.setMatrixAt(i, o.matrix); }); am.instanceMatrix.needsUpdate = true; };
};

const covalente: Lugar = v => {
  const po = poeira(v, 150, '#d8f4ff', .016), G = v.grupoVazio({ em: [6.2, -.35, 0], gira: [.1, .1, 0] }), A = v.malha(bola(.2, 36), PROTON, { pai: G }), B = v.malha(bola(.2, 36), PROTON, { pai: G }), nA = nuvem(v, .95, '#5ad0ff', { pai: G }, .55), nB = nuvem(v, .95, '#5ad0ff', { pai: G }, .55), par = v.malha(bola(.7, 40), { cor: '#a8f0ff', soma: true, opaco: .5, luz: .3, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 2.);' }, { pai: G, ordem: 10 }), e = [0, 1].map(() => v.malha(bola(.085, 20), ELETRON, { pai: G }));
  const M = [[4.5, [['O', -.45, 0, 0], ['O', .45, 0, 0]], [[0, 1, 2]]], [6.25, [['N', -.43, 0, 0], ['N', .43, 0, 0]], [[0, 1, 3]]], [8.05, [['O', 0, 0, 0], ['H', .5, -.38, 0], ['H', -.5, -.38, 0]], [[0, 1], [0, 2]]]] as const, S = M.map(([x, a, l]) => v.malha(molecula(a, l, 1, 40), MOLECULA, { em: [x, -2.35, .2], escala: 1.05 }));
  v.ponto('par', () => G.localToWorld(v3(0, .35, .2))); v.ponto('o2', () => v3(4.5, -2, .4)); v.ponto('n2', () => v3(6.25, -2, .4)); v.ponto('agua', () => v3(8.05, -2, .4));
  return t => { po(t); const u = ciclo(t, 12, .6), k = suave(trecho(u, .08, .4)) * (1 - suave(trecho(u, .93, 1))), d = mistura(1.7, .62, k); A.position.x = -d; B.position.x = d; nA.position.x = -d * (1 - .15 * k); nB.position.x = d * (1 - .15 * k); par.scale.set(.6 * k + .001, k + .001, k + .001); e.forEach((m, i) => { const a = t * 1.9 + i * PI, s = i ? 1 : -1, sol = v3(s * d + cos(a) * .72, sin(a) * .72, .3 * sin(a * .7)), jun = v3(cos(a) * .95, sin(a * 2) * .42, .35 * cos(a)); m.position.copy(sol.lerp(jun, k)); }); S.forEach((m, i) => { m.rotation.y = .5 * sin(t * .5 + i); m.position.y = -2.35 + .05 * sin(t * .8 + i * 2); }); };
};

const metalica: Lugar = v => {
  const po = poeira(v, 140, '#ffe0c0', .018), G = v.grupoVazio({ em: [6.2, -1, -.4], gira: [.35, -.45, 0], escala: .82 }), d = .72, cam = [2, 1, 0, -1, -2].map(k => { const g = v.grupoVazio({ pai: G }), l: THREE.Vector3[] = []; for (let x = 0; x < 6; x++) for (let z = 0; z < 4; z++) l.push(v3((x - 2.5 + (z % 2) * .5 + (Math.abs(k) % 2) * .5) * d, k * d * .84, (z - 1.5) * d * .87)); v.muitas(bola(.27, 32), { ...atomo('Cu'), lustro: 1.4 }, l.length, (i, o) => o.position.copy(l[i]), { pai: g }); return { g, k }; });
  const n = 150, dado = Array.from({ length: n }, () => ({ x: v.entre(0, 1), y: v.entre(-2.3, 2.3) * d * .84, z: v.entre(-1.9, 1.9) * d, f: v.entre(0, 6), w: v.entre(.05, .1) })), el = v.muitas(bola(.052, 12), { ...ELETRON, luz: 1.4 }, n, () => {}, { pai: G }), o = new THREE.Object3D(), mar = v.malha(bola(1, 40), { cor: '#4ab8ff', soma: true, opaco: .22, luz: .1, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 1.5);' }, { pai: G, escala: [2.7, 1.9, 1.6], ordem: 9 });
  v.ponto('ion', () => cam[1].g.localToWorld(v3(-1.6 * d, d * .84, 1.4 * d))); v.ponto('mar', () => G.localToWorld(v3(1.1, -.35, 1.3))); v.ponto('camada', () => cam[0].g.localToWorld(v3(.8, 2 * d * .84 + .2, .8))); return t => { po(t); const u = ciclo(t, 13, .6), s = suave(trecho(u, .12, .5)) * (1 - suave(trecho(u, .85, 1))); cam.forEach(({ g, k }) => { g.position.x = s * d * (k + 2) * .5 - s * d; }); mar.rotation.y = .1 * sin(t); dado.forEach((q, i) => { const x = ((q.x + t * q.w) % 1) * 5.4 - 2.7; o.position.set(x, q.y + .14 * sin(t * 2 + q.f), q.z + .14 * cos(t * 1.7 + q.f)); o.updateMatrix(); el.setMatrixAt(i, o.matrix); }); el.instanceMatrix.needsUpdate = true; };
};

const CARBONO: OpcoesDoTecido = { ...ATOMO, cor: '#8a98ac', mancha: '#5a6880', manchas: .3 };
const diamante: Lugar = v => {
  const po = poeira(v, 160, '#e8f4ff', .018), G = v.grupoVazio({ em: [6.3, -.95, -.3] }), a = 1.3, base = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]], P: THREE.Vector3[] = [], ok = (p: THREE.Vector3) => Math.abs(p.x) + Math.abs(p.y) * .85 + Math.abs(p.z) < 2.25; for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) for (let k = -3; k < 3; k++) for (const [x, y, z] of base) for (const s of [0, .25]) { const p = v3(i + x + s, j + y + s, k + z + s).multiplyScalar(a).subScalar(a * .125); if (ok(p)) P.push(p); }
  const L: [THREE.Vector3, THREE.Vector3][] = []; P.forEach((p, i) => { for (let j = i + 1; j < P.length; j++) if (p.distanceTo(P[j]) < a * .45) L.push([p, P[j]]); }); v.muitas(bola(.15, 26), CARBONO, P.length, (i, o) => o.position.copy(P[i]), { pai: G }); elos(v, L, .05, { cor: '#c8dcff', contorno: .8, borda: '#ffffff', lustro: 1.2, relevo: 0 }, { pai: G });
  const oct = new THREE.OctahedronGeometry(2.5, 0); oct.scale(1, 1.12, 1); v.malha(oct, { cor: '#d8f0ff', opaco: .07, contorno: 1, borda: '#ffffff', lustro: 2, relevo: 0 }, { pai: G, ordem: 13 }); const meio = P.map((p, i) => [p.length(), i]).sort((x, y) => x[0] - y[0])[0][1], q = P[meio], viz = P.filter(p => p !== q && p.distanceTo(q) < a * .45); v.malha(bola(.24, 30), { ...CARBONO, cor: '#ffc84a', mancha: '#ff9a2a', luz: .6 }, { em: [q.x, q.y, q.z], pai: G }); viz.forEach(p => v.malha(bola(.2, 28), { ...CARBONO, cor: '#6ad0ff', mancha: '#3a9ae0', luz: .4 }, { em: [p.x, p.y, p.z], pai: G }));
  v.ponto('c', () => G.localToWorld(q.clone()).add(v3(-.35, .2, .4))); v.ponto('rede', () => v3(7.6, -.35, .6)); v.ponto('elo', () => G.localToWorld(q.clone()).add(v3(.35, -.75, .4))); return t => { po(t); G.rotation.set(.12, t * .16, 0); };
};

const grafite: Lugar = v => {
  const po = poeira(v, 140, '#d8e0f0', .018), G = v.grupoVazio({ em: [6.25, -1.05, -.5], gira: [.36, .35, 0], escala: .9 }), a = .5, pts: THREE.Vector3[] = []; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) for (const s of [0, 1]) { const p = v3((i + j * .5) * a * sqrt(3) + (s ? 0 : 0), 0, j * a * 1.5 + s * a); if (Math.abs(p.x) < 2.35 && Math.abs(p.z) < 1.65) pts.push(p); }
  const L: [THREE.Vector3, THREE.Vector3][] = []; pts.forEach((p, i) => { for (let j = i + 1; j < pts.length; j++) if (p.distanceTo(pts[j]) < a * 1.1) L.push([p, pts[j]]); }); const cam = [1.15, 0, -1.15].map((y, k) => { const g = v.grupoVazio({ em: [k % 2 ? a * .5 : 0, y, 0], pai: G }); v.muitas(bola(.125, 24), CARBONO, pts.length, (i, o) => o.position.copy(pts[i]), { pai: g }); elos(v, L, .042, BASTAO, { pai: g }); return g; });
  const n = 100, dado = Array.from({ length: n }, (_, i) => ({ k: i % 3, x: v.sorte(), z: v.entre(-1.5, 1.5), f: v.entre(0, 6), w: v.entre(.06, .12), s: v.sorte() > .5 ? 1 : -1 })), el = v.muitas(bola(.045, 12), { ...ELETRON, luz: 1.4 }, n, () => {}, { pai: G }), o = new THREE.Object3D();
  v.ponto('camada', () => cam[0].localToWorld(v3(-1.6, .1, 1))); v.ponto('e', () => G.localToWorld(v3(.9, .2, 1.5))); v.ponto('fraca', () => G.localToWorld(v3(-.2, -.6, 1.6))); return t => { po(t); const s = .55 * sin(t * .35 + .8); cam[0].position.x = s; dado.forEach((q, i) => { o.position.set(((q.x + t * q.w) % 1) * 4.6 - 2.3 + (q.k ? 0 : s), [1.15, 0, -1.15][q.k] + q.s * .16, q.z + .1 * sin(t * 2 + q.f)); o.updateMatrix(); el.setMatrixAt(i, o.matrix); }); el.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const ligacoesQuimicas: Mergulho = {
  id: 'summary-quimica-ligacoes-quimicas-e-alotropia', materia: 'quimica', nome: 'O que segura os átomos juntos',
  atos: [
    { trilho: 'Troca', quando: 'Quando sódio encontra cloro', onde: 'Entre dois átomos', titulo: ['Um entrega,', 'o outro recebe.'], tom: 'nucleo', lugar: troca, dura: 13,
      texto: 'O sódio tem um elétron sozinho na última camada. Ao cloro falta um para completar oito. O elétron passa de um para o outro. O sódio vira um íon positivo, o cloro vira um negativo, e as cargas opostas se atraem. É a ligação iônica.',
      gancho: 'E quando são bilhões deles?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sódio', em: 'na', d: 4, nota: 'Metal: perde elétron com facilidade e encolhe.' }, { t: 'Cloro', em: 'cl', d: 4, nota: 'Ametal: ganha o elétron que faltava e fica maior.' }, { t: 'Elétron que muda', em: 'e', d: 4, nota: 'Ele é transferido de vez, não é dividido entre os dois.' }] },
    { trilho: 'Cristal', quando: 'No sal de cozinha', onde: 'Num grão de sal', titulo: ['Duro,', 'mas quebra fácil.'], tom: 'agua', lugar: reticulo, dura: 12,
      texto: 'No sal não há moléculas. Há um retículo: cada sódio cercado de cloros e cada cloro cercado de sódios. A atração é forte, e por isso ele só funde a 801 °C. Mas um golpe desliza uma camada, cargas iguais ficam frente a frente e o cristal se parte.',
      gancho: 'E se ele cair na água?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Na⁺', em: 'na', d: 4, nota: 'Preso no lugar: vibra sem parar, mas não anda.' }, { t: 'Cl⁻', em: 'cl', d: 4, nota: 'Cada um tem seis vizinhos de carga oposta.' }, { t: 'Plano que desliza', em: 'plano', d: 4, nota: 'Positivo com positivo se repelem, e ele racha.' }],
      previsao: { pergunta: 'O sal sólido conduz corrente elétrica?', opcoes: ['Sim, porque tem íons', 'Não, os íons estão presos'], certa: 1, porque: 'Ter carga não basta: ela precisa se deslocar. No sólido os íons só vibram.' } },
    { trilho: 'Solução', quando: 'Com o sal dissolvido', onde: 'Num copo com dois fios', titulo: ['Agora', 'eles andam.'], tom: 'profundo', lugar: solucao, dura: 13,
      texto: 'Na água, o retículo se desfaz e os íons ficam soltos. Ligados os fios, o sódio vai para o polo negativo e o cloreto para o positivo. Carga que anda é corrente, e a lâmpada acende. Fundido, o sal também conduz. Sólido, não.',
      gancho: 'E quem não quer entregar elétron?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sódio, para o negativo', em: 'na', d: 4, nota: 'O íon positivo é atraído pelo polo de carga oposta.' }, { t: 'Cloreto, para o positivo', em: 'cl', d: 4, nota: 'Quem conduz são os íons, não elétrons soltos na água.' }, { t: 'Lâmpada acesa', em: 'luz', d: 4, nota: 'Com água pura, ou com açúcar, ela quase não acende.' }] },
    { trilho: 'Partilha', quando: 'Entre dois ametais', onde: 'Numa molécula de hidrogênio', titulo: ['Ninguém perde:', 'os dois usam.'], tom: 'citosol', lugar: covalente, dura: 12,
      texto: 'Dois hidrogênios têm um elétron cada, e nenhum entrega o seu. Eles se aproximam e o par passa a pertencer aos dois. É a ligação covalente, e o resultado é uma molécula. Um par faz ligação simples; dois pares, dupla; três, tripla.',
      gancho: 'E entre metais?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Par compartilhado', em: 'par', d: 4, nota: 'Fica mais tempo entre os núcleos e os segura.' }, { t: 'O₂: dupla', em: 'o2', d: 4, nota: 'São dois pares de elétrons divididos entre os oxigênios.' }, { t: 'N₂: tripla', em: 'n2', d: 4, nota: 'Três pares: uma das ligações mais difíceis de romper.' }, { t: 'H₂O: duas simples', em: 'agua', d: 4, nota: 'Forte dentro da molécula, fraco entre uma e outra.' }] },
    { trilho: 'Metal', quando: 'Num fio de cobre', onde: 'Dentro do metal', titulo: ['Um mar', 'de elétrons.'], tom: 'torax', lugar: metalica, dura: 13,
      texto: 'No metal, os elétrons da última camada não são de ninguém: circulam entre todos os íons. Por isso ele conduz bem eletricidade e calor. E quando uma camada desliza, o mar continua em volta dela. O metal se dobra em vez de quebrar.',
      gancho: 'Só com carbono dá para fazer o quê?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Íon do metal', em: 'ion', d: 4, nota: 'Cada íon é positivo e ocupa uma posição organizada.' }, { t: 'Elétrons livres', em: 'mar', d: 4, nota: 'Andam pelo metal todo, até no estado sólido.' }, { t: 'Camada que desliza', em: 'camada', d: 4, nota: 'É por isso que o metal vira fio e chapa sem partir.' }] },
    { trilho: 'Diamante', quando: 'Sob alta pressão', onde: 'Dentro da pedra', titulo: ['Quatro braços,', 'todos presos.'], tom: 'nervo', lugar: diamante, dura: 13,
      texto: 'Alótropos são formas diferentes de um mesmo elemento. No diamante, cada carbono se liga a quatro outros, para todos os lados. A rede inteira é travada: por isso é o material natural mais duro. E não sobra elétron livre, então ele não conduz.',
      gancho: 'E se forem só três braços?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Um carbono', em: 'c', d: 4, nota: 'Usa os quatro elétrons de valência em ligações.' }, { t: 'Ligação covalente', em: 'elo', d: 4, nota: 'Curta e forte, igual nas quatro direções.' }, { t: 'Rede em 3D', em: 'rede', d: 4, nota: 'Para riscar, é preciso romper muitas ligações.' }] },
    { trilho: 'Grafite', quando: 'Na ponta do lápis', onde: 'Entre as folhas de carbono', titulo: ['O mesmo átomo,', 'outra matéria.'], tom: 'profundo', lugar: grafite, dura: 13,
      texto: 'No grafite, cada carbono se liga a três, em folhas planas. O quarto elétron fica solto e conduz corrente. Entre as folhas a atração é fraca: elas deslizam e deixam o risco do lápis no papel.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Folha de carbono', em: 'camada', d: 4, nota: 'Dentro dela, as ligações são tão fortes quanto as do diamante.' }, { t: 'Elétron solto', em: 'e', d: 4, nota: 'Corre ao longo da folha, e o grafite conduz.' }, { t: 'Atração fraca', em: 'fraca', d: 4, nota: 'Só forças de London prendem uma folha à outra.' }] },
  ],
  fecho: 'Doar, dividir ou soltar elétrons: a ligação decide se a matéria quebra, dobra, risca ou conduz.',
};
