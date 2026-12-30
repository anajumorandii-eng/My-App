import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, GOTA, HUMO, molecula, PO4, raiz, relva } from '../pecasEcologia';
import { ACUCAR, feixeDeTubos, FIO, levedura, micelio } from '../pecasFungos';

const { sin, cos, pow, max } = Math;
const VIVO: Partial<OpcoesDoTecido> = { contorno: .4, borda: '#fff0d8', lustro: .4 };
/** A luz esverdeada da mata clareia o húmus até virar areia; aqui ele precisa ficar escuro para o branco das hifas aparecer. */
const TERRA = `${HUMO} cor = pow(cor, vec3(1.35)) * .62;`;
const CO2 = molecula('#4a4a58', .1, '#ff4a34', .09, [[.16, 0, 0], [-.16, 0, 0]]);

const cogumelo: Lugar = v => {
  const T = -.95, zf = .5; corte(v, T, zf, TERRA, { cor: '#6a5230', mancha: '#38461c' }); bosque(v, 'folhas-secas', 3.4, [[1.5, -1.2], [4.6, -2.2], [7.8, -1.6], [10.8, -2.4], [6.4, -4]], T - .1); bosque(v, 'samambaia', 2.6, [[1, -3.4], [10.6, -3.8], [3.2, -5]], T); bosque(v, 'arvore', 9, [[-2, -10], [2.6, -13], [7.6, -11], [12.6, -12]], T); const po = poeira(v, 110, '#fff0c0', .022);
  const A = v.grupoVazio({ em: [5.5, 0, -.35], gira: [0, .3, 0] }); A.add(criatura(v, 'amanita', 3.3, {}, VIVO)); encosta(A, T - .45); const B = v.grupoVazio({ em: [8, 0, -.8], gira: [0, 2, 0] }); B.add(criatura(v, 'amanita', 2, {}, VIVO)); encosta(B, T - .28);
  micelio(v, [5.5, 5.3, 5.7, 5.1, 5.9, 8, 7.8, 8.2].flatMap((x, i) => [{ de: v3(x, T - .05, zf + .1), para: v3((i % 2 ? 1 : -1) * (.5 + i * .12), -1, 0) }]), { comprido: 2.7, niveis: 4, filhos: 3, grossura: .042, prende: p => v3(p.x, Math.min(T - .08, max(-3.6, p.y)), zf + .18 + .04 * sin(p.x * 9)) });
  const e = corrente(v, bola(1, 10), { cor: '#fff8e0', luz: .5, contorno: .8, borda: '#fff', relevo: 0 }, 130, .024, (i, u) => { const a = i * 2.39996; return v3(5.5 + cos(a) * (.3 + .5 * ((i * .37) % 1)) + u * u * 2.6 + .12 * sin(u * 9 + i), .95 - u * 1.2 + .25 * sin(u * 5 + i), -.3 + sin(a) * .6); }, .09);
  v.ponto('chapeu', () => v3(5.5, 1.75, -.2)); v.ponto('mic', () => v3(6.6, -2.2, 1)); v.ponto('esp', () => v3(7, .4, .2)); return t => { po(t); e(t); };
};

const hifa: Lugar = v => {
  const Y = -2.55, R = .74; chao(v, Y, '#8a5a30', '#4a2a14'); bosque(v, 'folhas-secas', 5, [[5.2, -1.4], [9.6, -3], [1.6, -4]], Y - .3); const po = poeira(v, 120, '#ffe0a8', .022); v.multidao(['#c87a3a', '#e8a04a', '#a8562a'], 60, 8, 22, .26);
  const L = [v3(12, .7, -1.2), v3(9, .25, -.2), v3(6.4, -.1, .4), v3(4.1, -.45, .7), v3(2.9, -.6, .8)], C = new THREE.CatmullRomCurve3(L), F: Partial<OpcoesDoTecido> = { cor: '#f8ecc8', mancha: '#e8c888', manchas: .3, contorno: 1.4, borda: '#ffffff', lustro: 1.1, relevo: .04 }, pontas = (r: number) => (_: number, u: number) => r * pow(max(0, 1 - pow(u, 26)), .5);
  feixeDeTubos(v, [L], pontas(R), { ...F as OpcoesDoTecido, opaco: .3 }, { ordem: 8 }, 260, 40); feixeDeTubos(v, [L], pontas(R * .9), { cor: '#ffc890', mancha: '#f09a58', manchas: .6, opaco: .34, contorno: .5, borda: '#fff0d0', lustro: .4, relevo: .1 }, { ordem: 2 }, 220, 32);
  for (const u of [.36, .62]) { const p = C.getPoint(u), q = C.getTangent(u); const s = v.malha(new THREE.TorusGeometry(R * .55, R * .33, 18, 60), { cor: '#fff4d0', mancha: '#e8c070', manchas: .4, opaco: .8, contorno: 1.1, borda: '#fff', lustro: .9 }, { em: [p.x, p.y, p.z], ordem: 5 }); s.scale.z = .22; s.quaternion.setFromUnitVectors(v3(0, 0, 1), q); }
  const nuc = v.muitas(bola(.2, 22), { cor: '#9a5ad8', mancha: '#5a2a9a', manchas: .6, contorno: .9, borda: '#ecd8ff', luz: .16, relevo: .25, grao: 3 }, 9, (i, o) => { const p = C.getPoint(.1 + i * .098); o.position.set(p.x, p.y + .22 * sin(i * 2.3), p.z + .2 * cos(i * 1.7)); o.scale.setScalar(.85 + .3 * ((i * .37) % 1)); }); nuc.renderOrder = 4; v.muitas(bola(.05, 10), { cor: '#ff9a70', contorno: .8, borda: '#ffe8d8', luz: .15 }, 170, (i, o) => { const p = C.getPoint(.03 + .92 * ((i * .618) % 1)), a = i * 2.4, r = .5 * ((i * .37) % 1); o.position.set(p.x, p.y + cos(a) * r, p.z + sin(a) * r); }).renderOrder = 4;
  feixeDeTubos(v, [[v3(-1, 1.6, -4), v3(4, .9, -3.4), v3(9, 1.8, -4.4), v3(14, 1.4, -5)], [v3(9.4, 5, -5), v3(8.6, 2, -4), v3(9.4, -1, -3.4), v3(8.6, -3, -3)], [v3(6.6, .1, .2), v3(7.2, 1.2, -.6), v3(6.8, 2.4, -1.6), v3(7.4, 4.4, -2.4)]], i => [.4, .36, .3][i], { ...F as OpcoesDoTecido, opaco: .55 }, { ordem: 1 }, 90, 22);
  const x = (i: number) => 3.7 + 4.8 * ((i * .618) % 1), alto = (i: number) => C.getPoint(1 - (x(i) - 2.9) / 9.1).y - R * .85, enz = corrente(v, v.proteina(1, 7, 3), { cor: '#ff7a3a', mancha: '#d84a1a', manchas: .5, contorno: .9, borda: '#ffe0c8', luz: .15, relevo: .3 }, 26, .13, (i, u) => v3(x(i) + .3 * sin(u * 5 + i), mistura(alto(i), Y + .2, u), .9 + .5 * sin(i * 2)), .12), ac = corrente(v, ACUCAR.g, ACUCAR.o, 34, .85, (i, u) => v3(x(i + 7) + .3 * sin(u * 4 + i * 2), mistura(Y + .15, alto(i + 7) + .5, u), 1 + .5 * sin(i * 3)), .13);
  v.ponto('parede', () => v3(5.6, .55, .5)); v.ponto('nucleo', () => v3(7.6, .5, .2)); v.ponto('enz', () => v3(4.6, -1.7, 1.2)); v.ponto('ac', () => v3(7.2, -1.8, 1.2)); return t => { po(t); enz(t); ac(t); };
};

const bolor: Lugar = v => {
  const Y = -2.75; v.malha(new THREE.CylinderGeometry(26, 26, .5, 90), { cor: '#e8c890', mancha: '#b8874a', manchas: .8, relevo: .8, grao: 1.6, contorno: .1, lustro: .08, pinta: 'float f = texture(ruido, vP * .5).r; cor *= mix(.55, 1.1, smoothstep(.36, .5, f));' }, { em: [5, Y - .25, -8] }); encosta(criatura(v, 'pao-fatiado', 8.4, { em: [7.6, 0, -4.6], gira: [0, -2.3, 0] }, VIVO), Y); const po = poeira(v, 90, '#fff0d8', .02);
  const pes = Array.from({ length: 34 }, (_, i) => { const f = i < 7, x = f ? [4.3, 5.1, 5.9, 6.6, 7.3, 8, 5.5][i] : v.entre(-2, 12), z = f ? [.9, .2, 1.1, .1, .9, .3, -.7][i] : v.entre(-6.5, -.8); return { x, z, h: f ? [2.1, 2.9, 1.7, 2.6, 2, 2.7, 3.1][i] : v.entre(1.2, 2.6), d: v.entre(-.35, .35) }; }), topo = (p: typeof pes[number]) => v3(p.x + p.d, Y + p.h, p.z);
  feixeDeTubos(v, pes.map(p => [v3(p.x, Y - .1, p.z), v3(p.x + p.d * .2, Y + p.h * .4, p.z), v3(p.x + p.d * .6, Y + p.h * .75, p.z), topo(p)]), (_, u) => .05 - .015 * u, { ...FIO, opaco: .9 }, undefined, 30, 10); const S = v.muitas(bola(.27, 30), { cor: '#3a3a44', mancha: '#14141c', manchas: .6, contorno: .7, borda: '#c8c8e0', lustro: .7, relevo: .5, grao: 7 }, pes.length, (i, o) => { o.position.copy(topo(pes[i])); o.scale.setScalar(.75 + .5 * ((i * .618) % 1)); }); void S;
  feixeDeTubos(v, pes.slice(0, 6).map((p, i, a) => { const q = a[(i + 1) % 6]; return [v3(p.x, Y + .02, p.z), v3((p.x * 2 + q.x) / 3, Y + .42, (p.z * 2 + q.z) / 3 + .2), v3((p.x + q.x * 2) / 3, Y + .4, (p.z + q.z * 2) / 3 + .2), v3(q.x, Y + .02, q.z)]; }), () => .055, FIO, undefined, 40, 10); micelio(v, pes.slice(0, 7).flatMap(p => [0, 1, 2, 3].map(k => ({ de: v3(p.x, Y + .06, p.z), para: v3(cos(k * 1.6 + p.x), 0, .4 + sin(k * 1.6 + p.x)) }))), { comprido: .9, niveis: 3, filhos: 2, grossura: .03, prende: q => v3(q.x, Y + .05, q.z) });
  const e = corrente(v, bola(1, 10), { cor: '#4a4a58', contorno: .6, borda: '#d8d8f0', relevo: 0 }, 120, .035, (i, u) => { const p = topo(pes[i % 6]), a = i * 2.39996; return v3(p.x + cos(a) * .3 + u * 1.3 + .15 * sin(u * 7 + i), p.y + .1 + u * 1.3 * ((i * .37) % 1) - u * .4, p.z + sin(a) * .3); }, .08);
  v.ponto('bola', () => v3(5, Y + 3.15, .2)); v.ponto('rizo', () => v3(5.9, Y + .15, 1.3)); v.ponto('fio', () => v3(7.35, Y + 1.1, .9)); return t => { po(t); e(t); };
};

const massa: Lugar = v => {
  const ce = [[5.7, -1, .4, 1.15, .1], [8.1, .4, -1.6, .85, -.8], [3.6, .9, -2, .8, .9], [8.4, -2.5, -.6, .75, 1.6], [3.9, -2.9, -1.2, .7, -1.8], [10.6, -.6, -3.4, 1, .4], [6.4, 2, -4, .9, 2.4], [1.6, -.8, -4, .9, 1.1], [11, 2.4, -6, 1, -.4]].map(([x, y, z, r, a], i) => ({ ...levedura(v, r, { em: [x, y, z], gira: [0, 0, a] }), y, i })), po = poeira(v, 140, '#fff0b8', .02);
  const g = v.muitas(bola(.16, 22), { cor: '#ffffff', opaco: .22, contorno: 1.6, borda: '#ffffff', lustro: 1.6, relevo: 0 }, 90, () => {}); g.renderOrder = 10; const o = new THREE.Object3D(), sobe = (t: number) => { for (let i = 0; i < 90; i++) { const u = (i * .618 + t * .06 * (1 + (i % 5) * .15)) % 1; o.position.set(1 + 11 * ((i * .377) % 1) + .2 * sin(t + i), -5 + u * 9, -4 + 5.4 * ((i * .27) % 1)); o.scale.setScalar(.4 + 1.1 * u * (.5 + ((i * .73) % 1))); o.updateMatrix(); g.setMatrixAt(i, o.matrix); } g.instanceMatrix.needsUpdate = true; }; sobe(0);
  const gas = corrente(v, CO2.g, CO2.o, 22, .9, (i, u) => { const a = i * 2.39996; return v3(5.7 + cos(a) * mistura(.9, 2.6, u), -1 + sin(a) * mistura(.9, 1.4, u) + u * 1.2, 1.3 + .4 * sin(i)); }, .1), ac = corrente(v, ACUCAR.g, ACUCAR.o, 18, 1, (i, u) => { const a = i * 2.39996 + 1; return v3(5.7 + cos(a) * mistura(2.7, .7, u), -1 + sin(a) * mistura(1.9, .7, u), 1.2); }, .1);
  v.ponto('broto', () => ce[0].B.getWorldPosition(v3(0, 0, 0)).add(v3(.1, .5, .4))); v.ponto('nucleo', () => v3(5.6, -.45, 1.3)); v.ponto('gas', () => v3(7.7, -.4, 1.3)); return t => { po(t); sobe(t); gas(t); ac(t); ce.forEach(({ G, B, y, i }) => { G.position.y = y + .08 * sin(t * .6 + i); B.scale.setScalar(.72 + .3 * (.5 - .5 * cos(t * .3 + i))); }); };
};

const tronco: Lugar = v => {
  const Y = -3; chao(v, Y, '#5a4a2a', '#2e3a18'); bosque(v, 'folhas-secas', 3.6, [[2.4, -1], [6, .4], [9.4, -1.2], [4.4, -3.2], [11.6, -3]], Y - .15); bosque(v, 'samambaia', 3, [[1, -3], [11, -4], [2.6, -5.5]], Y); bosque(v, 'arvore', 10, [[-1, -11], [4, -14], [9, -12], [14, -13]], Y); feixes(v, 7, 4, 7, '#f0ffc8'); const po = poeira(v, 120, '#fff4c8', .022);
  const S = v.grupoVazio({ em: [6.3, 0, -.9], gira: [.06, .3, -.1] }); S.add(criatura(v, 'tronco-shiitake', 5.6, {}, { ...VIVO, pinta: 'if (vG.x > .42 && vG.y < .6) discard;' })); encosta(S, Y - .1); const P = v.grupoVazio({ em: [9.6, 0, -2.4], gira: [0, 1.2, 0] }); P.add(criatura(v, 'tronco-podre', 5, {}, { contorno: .3 })); encosta(P, Y - .2); const C = v.grupoVazio({ em: [7.2, Y + .3, .9], gira: [-.5, -.1, 0] }); C.add(criatura(v, 'cantarelos', 7.4, {}, { ...VIVO, pinta: 'if (length(vG.xz - vec2(-.1, .1)) > 1.25 + .25 * sin(atan(vG.z, vG.x) * 5.)) discard;' }));
  v.ponto('shiitake', () => v3(6, .7, -.4)); v.ponto('lignina', () => v3(4.4, -.6, -.4)); v.ponto('cantarelo', () => v3(7.2, -1.5, 1.2)); return t => { po(t); };
};

const micorriza: Lugar = v => {
  const T = .55, zf = -.2; corte(v, T, zf, TERRA, { cor: '#5f7a34', mancha: '#3a4a1c' }); relva(v, T, zf); const po = poeira(v, 80, '#fff0c8', .02), M = v.grupoVazio({ em: [6, 0, -.7] }); M.add(criatura(v, 'muda', 2.2, {}, VIVO)); encosta(M, T - .1);
  const RAIZ: OpcoesDoTecido = { cor: '#c89a62', mancha: '#8a5c30', manchas: .5, relevo: .35, grao: 4, contorno: .45, borda: '#ffe8c0' }, ls = [[v3(6, T + .05, zf), v3(6, -.5, .2), v3(5.8, -1.5, .5), v3(5.2, -2.4, .6), v3(4.6, -3.1, .5)], [v3(6, -.4, .2), v3(6.8, -1, .4), v3(7.5, -1.7, .5), v3(7.9, -2.8, .4)], [v3(5.95, -.7, .2), v3(5, -1.05, .4), v3(4.1, -1.5, .4), v3(3.5, -2.2, .3)]], cs = ls.map(l => new THREE.CatmullRomCurve3(l)); ls.forEach((l, i) => raiz(v, l, [.22, .15, .14][i], .05, RAIZ, 110, 20));
  const sem = cs.flatMap((c, k) => Array.from({ length: 13 }, (_, i) => { const u = .3 + .7 * (i / 12), p = c.getPoint(u), a = i * 2.4 + k; return { de: p.clone().add(v3(cos(a) * .06, sin(a) * .06, .08)), para: v3(cos(a), sin(a) * .8 - .1, .15) }; })), m = micelio(v, sem, { comprido: 1.35, niveis: 3, filhos: 2, grossura: .026, prende: p => v3(p.x, Math.min(T - .25, p.y), max(zf + .25, p.z)) }, { luz: .2 });
  const rota = m.linhas.filter((_, i) => i % 3 === 0).map(l => new THREE.CatmullRomCurve3(l)), ag = corrente(v, GOTA.g, { cor: '#5ac0ff', contorno: 1.1, borda: '#e8f8ff', lustro: 1.6, luz: .2, relevo: 0 }, 44, .075, (i, u) => rota[i % rota.length].getPoint(1 - u).add(v3(0, 0, .08)), .12), fo = corrente(v, PO4.g, PO4.o, 24, .62, (i, u) => rota[(i * 3 + 1) % rota.length].getPoint(1 - u).add(v3(0, 0, .1)), .11), ac = corrente(v, ACUCAR.g, ACUCAR.o, 26, .62, (i, u) => { const c = cs[i % 3], p = c.getPoint(u); return p.add(v3(.06 * sin(i * 3), 0, .3)); }, .1);
  v.ponto('raiz', () => v3(6.05, -.35, .5)); v.ponto('hifa', () => v3(4.2, -2.6, .7)); v.ponto('fos', () => v3(7.9, -2.1, .7)); return t => { po(t); ag(t); fo(t); ac(t); };
};

const liquen: Lugar = v => {
  const Y = -3; chao(v, Y, '#8a8478', '#4a4a44'); for (const [x, z, D, a] of [[10.6, -5, 7, 1], [1, -7, 8, 2.2], [6, -10, 10, .4]] as const) encosta(criatura(v, 'pedra-musgo', D, { em: [x, 0, z], gira: [0, a, 0] }, { contorno: .3, pinta: 'cor = mix(vec3(dot(cor, vec3(.33))), cor, .45) * 1.1;' }), Y - .4); const po = poeira(v, 110, '#ffffff', .022), Lq = v.grupoVazio({ em: [6.7, 0, -1], gira: [.18, .2, 0] }); Lq.add(criatura(v, 'liquen', 5.2, {}, { ...VIVO, lustro: .2, pinta: 'cor = pow(cor, vec3(.72)) * 1.35;' })); encosta(Lq, Y - .3);
  const Z = v.grupoVazio({ em: [4.7, -1.9, 1.9] }); Z.scale.setScalar(.72); v.muitas(bola(.3, 26), { cor: '#5ac83a', mancha: '#1e8a2a', manchas: .6, contorno: .9, borda: '#e0ffc8', lustro: .9, luz: .12, relevo: .15 }, 15, (i, o) => { const a = i * 2.39996, r = .95 * Math.sqrt((i + .5) / 15); o.position.set(cos(a) * r, sin(a) * r * .85, .25 * sin(i * 2)); o.scale.setScalar(.8 + .3 * ((i * .37) % 1)); }, { pai: Z }); const fios = Array.from({ length: 40 }, (_, i) => { const a = i * 2.39996, r = .2 + .9 * ((i * .618) % 1), c = v3(cos(a) * r, sin(a) * r * .85, 0), b = i * 1.7; return Array.from({ length: 6 }, (_, k) => v3(c.x + cos(b) * (k - 2.5) * .26 + .14 * sin(k * 1.9 + i), c.y + sin(b) * (k - 2.5) * .24 + .14 * cos(k * 1.7 + i), .36 * sin(k * 1.3 + i * 2))); }); feixeDeTubos(v, fios, () => .05, FIO, { pai: Z }, 30, 9);
  v.ponto('liq', () => v3(7.2, -.1, .1)); v.ponto('par', () => v3(4.7, -1.2, 2.1)); v.ponto('rocha', () => v3(8.4, -2.3, .4)); return t => { po(t); Z.rotation.y = .3 * sin(t * .3); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const fungos: Mergulho = {
  id: 'summary-biologia-fungos', materia: 'biologia', nome: 'A rede que digere a floresta', orgaos: ['amanita', 'cantarelos', 'liquen', 'tronco-shiitake', 'tronco-podre', 'pao-fatiado', 'folhas-secas', 'samambaia', 'arvore', 'muda', 'pedra-musgo'],
  atos: [
    { trilho: 'Cogumelo', quando: 'Depois da chuva', onde: 'No chão da mata', titulo: ['Isto não é', 'o fungo inteiro.'], tom: 'mata', lugar: cogumelo, dura: 14,
      texto: 'O cogumelo é só o corpo de frutificação: brota, solta esporos e some em poucos dias. O organismo de verdade fica embaixo, numa rede de fios brancos chamada micélio, que pode ocupar hectares de solo.',
      gancho: 'E como esse fio come?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Corpo de frutificação', em: 'chapeu', d: 4, nota: 'A parte que faz e espalha esporos. Nem todo fungo forma cogumelo.' }, { t: 'Micélio', em: 'mic', d: 4, nota: 'O conjunto das hifas. Vive no solo, na madeira ou no pão.' }, { t: 'Esporos', em: 'esp', d: 4, nota: 'Nos basidiomicetos, nascem por meiose em células das lamelas, os basídios.' }],
      previsao: { pergunta: 'Se você colher o cogumelo, o fungo morre?', opcoes: ['Morre', 'Continua vivo'], certa: 1, porque: 'Você levou só a estrutura reprodutiva. O micélio segue no solo e pode frutificar de novo.' } },
    { trilho: 'Hifa', quando: 'Mil vezes mais perto', onde: 'Sobre uma folha morta', titulo: ['Digere fora,', 'absorve depois.'], tom: 'citosol', lugar: hifa, dura: 14,
      texto: 'O fungo não engole nada. A hifa solta enzimas no alimento, a digestão acontece do lado de fora, e ela absorve o que ficou pequeno. Por isso o corpo é feito de fios: quanto mais fio, mais superfície. A parede é de quitina e a reserva é glicogênio, nunca amido.',
      gancho: 'Quem estragou o pão?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Parede de quitina', em: 'parede', d: 4, nota: 'O mesmo material do esqueleto dos insetos. Na planta, seria celulose.' }, { t: 'Núcleo', em: 'nucleo', d: 4, nota: 'Fungo é eucarionte. Os anéis são septos, paredes com um poro no meio.' }, { t: 'Enzimas', em: 'enz', d: 4, nota: 'Saem da hifa e quebram a matéria morta: digestão extracorpórea.' }, { t: 'Açúcar', em: 'ac', d: 4, nota: 'Já pequeno, atravessa a membrana. Fungo é heterótrofo por absorção.' }] },
    { trilho: 'Bolor', quando: 'No quarto dia', onde: 'Num pão esquecido', titulo: ['Cada bolinha', 'é um berçário.'], tom: 'bancada', lugar: bolor, dura: 14,
      texto: 'O bolor preto do pão é o Rhizopus, um zigomiceto. Suas hifas não têm septos: são um tubo só, com muitos núcleos. Cada bolinha preta guarda milhares de esporos feitos por mitose. Na reprodução sexuada, dois fios se fundem e formam o zigósporo.',
      gancho: 'E quem fez o pão crescer?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Esporângio', em: 'bola', d: 4, nota: 'Quando rompe, os esporos vão pelo ar até outro pedaço de comida.' }, { t: 'Rizoides', em: 'rizo', d: 4, nota: 'Fios que entram no miolo, prendem o fungo e absorvem o alimento.' }, { t: 'Hifa cenocítica', em: 'fio', d: 4, nota: 'Sem paredes internas: o citoplasma corre livre por todo o fio.' }] },
    { trilho: 'Levedura', quando: 'Antes do forno', onde: 'Dentro da massa', titulo: ['Um fungo de', 'uma célula só.'], tom: 'bancada', lugar: massa, dura: 14,
      texto: 'A levedura Saccharomyces é um ascomiceto unicelular. Ela se multiplica por brotamento e, sem oxigênio, fermenta: do açúcar saem álcool e gás carbônico. O gás faz o pão crescer. Do mesmo grupo é o Penicillium, de onde veio a penicilina, em 1928.',
      gancho: 'Quem limpa a floresta?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Broto', em: 'broto', d: 4, nota: 'A célula-filha cresce presa à mãe. É reprodução assexuada, por mitose.' }, { t: 'Núcleo', em: 'nucleo', d: 4, nota: 'Unicelular não quer dizer procarionte: aqui há núcleo organizado.' }, { t: 'Gás carbônico', em: 'gas', d: 4, nota: 'Forma as bolhas da massa. O álcool evapora no forno.' }] },
    { trilho: 'Decompositor', quando: 'Anos a fio', onde: 'Num tronco caído', titulo: ['Devolve tudo', 'ao chão.'], tom: 'mata', lugar: tronco, dura: 14,
      texto: 'Madeira é dura de digerir por causa da lignina, e os fungos são quase os únicos que dão conta dela. Com as bactérias, eles devolvem ao ambiente o carbono, o nitrogênio e os minerais presos no que morreu. Sem isso, os restos se acumulariam e faltaria nutriente.',
      gancho: 'E com a planta viva?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Shiitake', em: 'shiitake', d: 4, nota: 'Basidiomiceto cultivado em toras: o micélio come a madeira por dentro.' }, { t: 'Madeira', em: 'lignina', d: 4, nota: 'Celulose e lignina. Os fios já atravessam o tronco inteiro.' }, { t: 'Cantarelos', em: 'cantarelo', d: 4, nota: 'Estes não decompõem madeira: vivem ligados a raízes de árvores.' }] },
    { trilho: 'Micorriza', quando: 'Neste momento', onde: 'Na ponta da raiz', titulo: ['A raiz', 'emprestada.'], tom: 'mata', lugar: micorriza, dura: 14,
      texto: 'As hifas abraçam a raiz e se espalham muito além dela. A planta ganha uma superfície enorme para absorver água e fósforo. Em troca, entrega açúcar. É mutualismo: os dois lucram. A maioria das plantas terrestres depende dessa parceria.',
      gancho: 'E onde não há solo?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Raiz', em: 'raiz', d: 4, nota: 'Desce por ela o açúcar feito nas folhas, que alimenta o fungo.' }, { t: 'Hifas', em: 'hifa', d: 4, nota: 'Mais finas que os pelos da raiz, entram onde ela não chega.' }, { t: 'Fosfato e água', em: 'fos', d: 4, nota: 'Quem fixa o nitrogênio do ar são bactérias, nunca o fungo.' }] },
    { trilho: 'Líquen', quando: 'Antes de todos', onde: 'Na rocha nua', titulo: ['Dois seres,', 'um só corpo.'], tom: 'campo', lugar: liquen, dura: 14,
      texto: 'O líquen é um fungo com uma alga ou cianobactéria. O fungo dá abrigo e umidade; a parceira, alimento. É pioneiro na rocha nua. Como absorve tudo do ar, some onde há poluição: é bioindicador.',
      gancho: '', planos: plano, retrato: .74,
      rotulos: [{ t: 'Líquen', em: 'liq', d: 4, nota: 'Não é um organismo único, nem planta: é uma associação.' }, { t: 'Alga entre hifas', em: 'par', d: 4, nota: 'Ampliado: as bolas verdes fazem fotossíntese, os fios as protegem.' }, { t: 'Rocha', em: 'rocha', d: 4, nota: 'O líquen a desgasta aos poucos e começa o solo para as plantas.' }] },
  ],
  fecho: 'Fungo não é planta: come por absorção, tem parede de quitina e guarda glicogênio. Em parceria, estende raízes e veste rochas.',
};
