import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { espalhar, virus } from '../pecasSangue';
import { bolinhas, nuvem, passeio } from '../pecasMembrana';
import { caminhoDaTuba, noUtero, OVARIO, utero } from '../pecasGlandulas';
import { diu, embriao, espermas, ovocito, tubulo } from '../pecasReproducao';

const pontinho = (k = 1) => bolinhas([[0, 0, 0, .13], [.17, .05, 0, .1], [-.15, .07, 0, .1]]).scale(k, k, k);

const fabrica: Lugar = v => {
  const C = v3(4.3, .3, 0), R = 4.3, T = tubulo(v, R, { em: C.toArray() }); tubulo(v, 3.6, { em: [-5.6, 5.4, -5] }, false); tubulo(v, 3.6, { em: [13.4, 5, -6] }, false); tubulo(v, 3.6, { em: [-4.4, -6.4, -5] }, false); tubulo(v, 3.6, { em: [12.6, -7, -5] }, false);
  // Entre um túbulo e outro ficam as células que fabricam a testosterona.
  const ley = [v3(-1.6, 3, .2), v3(-2.3, 2.2, -.3), v3(-1.5, 2, -.6), v3(-2.6, 3.2, -.8), v3(9.6, 2.6, -.4), v3(10.3, 1.7, -.6), v3(9.7, -2.6, -.4), v3(-1.7, -2.4, -.3), v3(-2.5, -1.6, -.7)];
  v.muitas(bola(.52, 16), { cor: '#f0a43c', mancha: '#c86a1c', manchas: .5, relevo: .16, grao: 1.2, contorno: 1, borda: '#fff0c0', lustro: .6, luz: .08 }, ley.length, (i, o) => { o.position.copy(ley[i]); o.scale.set(v.entre(.9, 1.2), v.entre(.85, 1.1), 1); });
  const N = 64, nadam = espermas(v, N, .62), d0 = Array.from({ length: N }, (_, i) => ({ a: i * 2.399, z: -v.entre(0, 5.6), r: v.entre(.4, .47), u: v.sorte(), j: v.entre(-.12, .12) }));
  const testo = nuvem(v, pontinho(.8), '#ffd23e', 60, .9), k0 = Array.from({ length: 60 }, (_, i) => ({ de: ley[i % ley.length], u: v.sorte(), a: v.entre(0, 6.28) }));
  v.ponto('gonia', () => C.clone().add(v3(-R * .925 * .8, R * .925 * .6, .4))); v.ponto('cito', () => C.clone().add(v3(R * .755 * .5, R * .755 * .86, .4))); v.ponto('esperma', () => C.clone().add(v3(.1, -.4, .3))); v.ponto('leydig', () => ley[4].clone().add(v3(0, .3, .5)));
  return t => {
    const ciclo = ((t - 21) * .11 + .5) % 1, c = (ciclo + 1) % 1; T.frente.value = mistura(R * 1.02, R * .2, c);
    nadam.mover((i, p, rumo) => { const x = d0[i], solta = i % 4 === 0 ? (x.u + t * .05) % 1 : 0, r = R * x.r * (1 - suave(solta * 2) * .8), a = x.a + x.j; p.set(C.x + Math.cos(a) * r, C.y + Math.sin(a) * r, x.z + solta * 7); if (solta > .02) rumo.set(Math.cos(a) * (1 - suave(solta * 3)), Math.sin(a) * (1 - suave(solta * 3)), suave(solta * 3) + .05); else rumo.set(Math.cos(a), Math.sin(a), .12); return solta ? suave((1 - solta) * 6) : 1; });
    testo(t, (i, p) => { const x = k0[i], u = (x.u + t * .1) % 1; p.set(C.x + Math.cos(x.a) * R * .85, C.y + Math.sin(x.a) * R * .85, .7).lerp(x.de, 1 - suave(u)).add(passeio(i, t, .12)); return suave(u * 8) * suave((1 - u) * 6); });
  };
};

const estoque: Lugar = v => {
  const n = 210, onde = Array.from({ length: n }, () => { const p = v3(v.entre(-7, 14), v.entre(-6, 7.5), v.entre(-9, 1.2)); return { p, r: v.entre(.42, .72), some: v.sorte() }; }).filter(x => x.p.distanceTo(v3(5, .2, -.4)) > 3.4 && !(x.p.z > -2 && x.p.x < 0)), vive = Array.from({ length: onde.length }, () => 1);
  const pele = nuvem(v, bola(1, 9), '#e8949c', onde.length, .02), gema = nuvem(v, bola(1, 8), '#f2bc6a', onde.length, .06), miolo = nuvem(v, bola(1, 6), '#6a3ca8', onde.length, .1);
  v.malhaDeFibras('#c8606a', 40, 5, 16, .06);
  // O folículo do mês: cresce com líquido dentro e empurra o ovócito para um lado.
  const F = v.grupoVazio({ em: [5, .2, -.4] }), D = espalhar(420); v.casca(bola(2.75, 30), { cor: '#f0a0a0', mancha: '#c86472', manchas: .5, relevo: .16, grao: 1, opaco: .3, contorno: 1.1, borda: '#fff0ea', lustro: .7, mole: .08, onda: .3 }, { pai: F });
  v.muitas(bola(.2, 6), { cor: '#d8607c', mancha: '#983058', manchas: .5, relevo: .12, contorno: .8, borda: '#ffd8dc', lustro: .5 }, 420, (i, o) => { const abre = D[i].z > .35 ? 0 : 1; o.position.copy(D[i]).multiplyScalar(v.entre(2.3, 2.62)); o.scale.setScalar(abre ? v.entre(.8, 1.2) : .001); }, { pai: F });
  const O = ovocito(v, .95, { em: [-.5, -.7, .6], pai: F }, 70); v.malha(bola(.34, 16), { cor: '#6a3ca8', mancha: '#c8a0f0', manchas: .5, relevo: .3, grao: 2.4, contorno: 1, borda: '#e8d8ff', luz: .2 }, { em: [.1, .1, .86], pai: O, ordem: 6 });
  v.ponto('foliculo', () => F.localToWorld(v3(1.4, 1.9, 1.2))); v.ponto('ovocito', () => F.localToWorld(v3(-.5, -.1, 1.6))); const perto = onde.filter(x => x.p.x > 8 && x.p.x < 10.5 && x.p.y > -3 && x.p.y < 3).sort((a, b) => b.p.z - a.p.z)[0] ?? onde[0]; v.ponto('reserva', () => perto.p.clone().add(v3(0, .5, .4)));
  return t => {
    const c = (((t - 21) * .05 + .5) % 1 + 1) % 1, resta = c < .9 ? 1 - .8 * trecho(c, .05, .85) : mistura(.2, 1, trecho(c, .9, 1)); onde.forEach((x, i) => { vive[i] = x === perto ? 1 : suave((resta - x.some) * 8 + .5); });
    pele(t * .1, (i, p) => { p.copy(onde[i].p).add(passeio(i, t, .06)); return onde[i].r * vive[i]; }); gema(t * .1, (i, p) => { p.copy(onde[i].p).add(passeio(i, t, .06)); p.z += onde[i].r * .42; return onde[i].r * .78 * vive[i]; }); miolo(t * .1, (i, p) => { p.copy(onde[i].p).add(passeio(i, t, .06)); p.z += onde[i].r * .95; return onde[i].r * .36 * vive[i]; });
    F.scale.setScalar(1 + .02 * Math.sin(t * .7)); F.rotation.set(0, Math.sin(t * .15) * .14, Math.sin(t * .2) * .05); O.rotation.y = Math.sin(t * .2) * .2;
  };
};

const encontro: Lugar = v => {
  const C = v3(5, .3, 0), r = 2.5, O = ovocito(v, r, { em: C.toArray() }, 130), Z = r * 1.2, N = 90, S = espermas(v, N, .82, { luz: .35 }), heroi = v3(-.86, .3, .42).normalize();
  const d0 = Array.from({ length: N }, (_, i) => { const d = i ? v.naEsfera() : heroi.clone(); if (i) d.z = d.z * .8 - .16; if (i && i % 3) d.x = -Math.abs(d.x); d.normalize(); return { d, longe: v.entre(6, 13), u: v.sorte(), chega: v.entre(.12, .6), j: v.naEsfera(.6) }; });
  const mae = v.malha(bola(.52, 18), { cor: '#e85c8c', mancha: '#ffc0d4', manchas: .5, relevo: .25, grao: 2, contorno: 1, borda: '#ffe4ee', luz: .35 }, { pai: O, ordem: 6 }), pai = v.malha(bola(.44, 18), { cor: '#4a8cf0', mancha: '#c0dcff', manchas: .5, relevo: .25, grao: 2, contorno: 1, borda: '#e4f0ff', luz: .35 }, { pai: O, ordem: 6 });
  const polar = v.malha(bola(.3, 14), { cor: '#f0b47c', relevo: .1, contorno: 1, borda: '#fff4e0', lustro: .6 }, { em: [r * .3, r * 1.06, .5], pai: O }); v.multidao(['#d8707c', '#e8a090'], 60, 11, 24, .3);
  v.ponto('zona', () => C.clone().add(v3(Z * .72, Z * .66, .6))); v.ponto('esperma', () => C.clone().addScaledVector(heroi, Z + .5)); v.ponto('nucleos', () => O.localToWorld(mae.position.clone().add(v3(.2, .4, .4)))); v.ponto('coroa', () => C.clone().add(v3(Z * .8, -Z * .72, .8)));
  return t => {
    const c = (((t - 21) * .06 + .66) % 1 + 1) % 1, entra = trecho(c, .4, .56), trava = trecho(c, .5, .62) * (1 - trecho(c, .96, 1)), une = trecho(c, .6, .86), vai = 1 - trecho(c, .97, 1);
    S.mover((i, p, rumo) => { const x = d0[i], u = trecho(c, x.chega - .12 - x.u * .1, x.chega + .1), solta = i ? trecho(c, .62, .95) * (.5 + x.u) : 0; const dist = i ? mistura(x.longe, Z + .3, u) + solta * 2.6 : mistura(mistura(9, Z + .22, trecho(c, .05, .38)), r * .35, entra);
      p.copy(x.d).multiplyScalar(dist).add(C).addScaledVector(x.j, 1 - u).add(passeio(i, t, i ? .06 : .02)); rumo.copy(x.d).negate().addScaledVector(x.j, .25 * (1 - u) + solta * .5); return (i ? 1 : 1 - trecho(c, .54, .62)) * vai * trecho(c, 0, .05); });
    O.trava.value = trava; const a = mistura(1.25, .3, une); mae.position.set(a * .8, a * .5, r * .84); pai.position.copy(heroi).multiplyScalar(r * .35).lerp(v3(-.32, -.14, r * .86), une); pai.scale.setScalar(Math.max(.001, trecho(c, .54, .66) * vai)); mae.scale.setScalar(1 + .06 * Math.sin(t)); polar.scale.setScalar(Math.max(.001, trecho(c, .56, .68) * vai)); O.rotation.z = Math.sin(t * .12) * .04;
  };
};

/** Um útero para quatro atos. 0–1: do zigoto à implantação. 1–2: pílula. 2–3: preservativo. 3–4: DIU e laqueadura. */
const EM = v3(1, -4.4, -2), em = (x: number, y: number, z = .1) => noUtero(x, y, z).add(EM);
const corpo: Lugar = v => {
  const U = utero(v, { em: EM.toArray() }), O = em(...OVARIO), tuba = caminhoDaTuba(em), E = embriao(v, .62), ninho = em(.02, .172, .13);
  const luteo = v.malha(v.proteina(.8, 7, 5), { cor: '#f0b428', mancha: '#d8842a', manchas: .6, relevo: .3, grao: 1.6, contorno: .8, borda: '#fff2b4', lustro: .5, luz: .12 }, { em: O.toArray() });
  const segue = (cor: string, n: number, de: () => THREE.Vector3, para: () => THREE.Vector3, k = .72, arco = 1.6) => { const m = nuvem(v, pontinho(k), cor, n, .85), d = Array.from({ length: n }, () => ({ u: v.sorte(), a: de(), b: para(), j: v.naEsfera(.5) })); return (t: number, f: number) => m(t, (i, p) => { const x = d[i], u = (x.u + t * .09) % 1; p.copy(x.a).lerp(x.b, suave(u)).addScaledVector(x.j, Math.sin(u * Math.PI)); p.z += Math.sin(u * Math.PI) * arco; return i / n < f ? suave(u * 8) * suave((1 - u) * 8) : 0; }); };
  const hcg = segue('#6fd8ff', 70, () => ninho.clone().add(v.naEsfera(.4)), () => O.clone().add(v.naEsfera(.6)));
  // Pílula: hormônio em dose constante, folículos que não crescem e muco grosso no colo.
  const P = v3(6, -1.5, 2), pilula = v.grupoVazio({ em: P.toArray(), gira: [1.1, 0, .35] }), disco = new THREE.CylinderGeometry(.62, .62, .2, 48, 1), borda = new THREE.TorusGeometry(.6, .1, 14, 48); borda.rotateX(Math.PI / 2); const branco = { cor: '#fbe9f0', relevo: .02, contorno: .9, borda: '#ffffff', lustro: .8, luz: .18 }; v.malha(disco, branco, { pai: pilula }); v.malha(borda, branco, { pai: pilula });
  const dose = segue('#ff9cc4', 60, () => P.clone().add(v.naEsfera(.5)), () => v.sorte() < .6 ? O.clone().add(v.naEsfera(.7)) : em(v.entre(-.04, .04), v.entre(.14, .19), .11)), folic = v.muitas(bola(1, 14), { cor: '#ffc4b4', relevo: .06, opaco: .6, contorno: 1.1, borda: '#fff4ec', lustro: .8 }, 6, (i, o) => { o.position.copy(O).add(v3(Math.cos(i * 1.05) * .5, Math.sin(i * 1.05) * .55, .55)); o.scale.setScalar(.17 + (i % 3) * .03); });
  const colo = em(0, .075, -.095), muco = v.casca(bola(1, 20), { cor: '#cfe8d0', mancha: '#8fc8a8', manchas: .4, relevo: .2, grao: .8, opaco: .4, contorno: 1.1, borda: '#f2fff4', lustro: .9, mole: .15, onda: .5 }, { em: colo.toArray(), escala: [.42, 1.15, .5] });
  // Preservativo: látex fechado, com tudo do lado de dentro.
  const L = em(0, -.1, -.1), latex = v.grupoVazio({ em: L.toArray() }), perfil = [[0, 1.75], [.2, 1.72], [.27, 1.55], [.24, 1.36], [.5, 1.2], [.86, .9], [1.02, .45], [1.04, .1], [1.04, -.4], [1.04, -1], [1.04, -2], [1.04, -3.2], [1.04, -4.5]].map(([x, y]) => new THREE.Vector2(x, y)), capa = new THREE.LatheGeometry(new THREE.SplineCurve(perfil).getPoints(70), 56);
  v.casca(capa, { cor: '#bfe4ff', relevo: .03, grao: .6, opaco: .2, contorno: 1.3, borda: '#ffffff', lustro: 1, afina: 2, lado: THREE.DoubleSide }, { pai: latex }); const vs = Array.from({ length: 6 }, (_, i) => virus(v, .13, { cor: '#8fd05a', espicula: '#d8f08c', n: 26 }, { em: [Math.cos(i * 1.9) * .55, -.9 + i * .3, .3 + Math.sin(i * 1.9) * .3], pai: latex }));
  const N = 46, nadam = espermas(v, N, .34, { luz: .4 }), s0 = Array.from({ length: N }, () => ({ x: v.entre(-1, 1), y: v.sorte(), z: v.entre(-1, 1), u: v.sorte(), a: v.entre(-.5, .5) }));
  const haste = diu(v, 2.1, { em: em(0, .098, .085).toArray(), gira: [.5, 0, 0] }), ions = nuvem(v, bola(.05, 6), '#ffa24a', 90, 1), i0 = Array.from({ length: 90 }, () => ({ u: v.sorte(), h: v.entre(.15, 1), d: v.naEsfera(1.3) }));
  const aneis = [-1, 1].map(s => { const u = .56, q = tuba.getPoint(u), d = tuba.getTangent(u); const g = v.grupoVazio({ em: [EM.x + s * (q.x - EM.x), q.y, q.z - .25] }); g.quaternion.setFromUnitVectors(v3(0, 0, 1), v3(d.x * s, d.y, d.z).normalize()); for (const z of [-.16, .16]) v.malha(new THREE.TorusGeometry(.42, .09, 14, 40), { cor: '#dfe8f2', relevo: .03, contorno: 1, borda: '#ffffff', lustro: 1, luz: .2 }, { em: [0, 0, z], pai: g }); return g; });
  const ovo = v.malha(bola(.24, 16), { cor: '#ffd890', relevo: .08, contorno: 1.1, borda: '#ffffff', luz: .3 });
  v.ponto('embriao', E); v.ponto('hcg', () => ninho.clone().lerp(O, .5).add(v3(0, .2, 1.6))); v.ponto('luteo', () => O.clone().add(v3(.1, .5, .8))); v.ponto('pilula', pilula); v.ponto('foliculo', () => O.clone().add(v3(.2, .4, .8))); v.ponto('muco', () => colo.clone().add(v3(.2, .3, .5))); v.ponto('latex', () => L.clone().add(v3(.85, 1, .4))); v.ponto('virus', () => L.clone().add(v3(-.5, -.2, .7))); v.ponto('esperma', () => L.clone().add(v3(.2, .35, .8))); v.ponto('diu', () => em(-.025, .165, .13)); v.ponto('anel', aneis[1]); v.ponto('ovulo', ovo);
  return (t, f) => {
    const vez = (k: number) => trecho(f, k - .04, k + .1) * (1 - trecho(f, k + .94, k + 1.04)), zig = f < .94 ? 1 : 1 - trecho(f, .94, 1.04), pil = vez(1), cam = vez(2), fim = trecho(f, 2.96, 3.1), a = (((t - 21) * .05 + .84) % 1 + 1) % 1, viaja = trecho(a, 0, .58), gruda = trecho(a, .6, .7), fica = trecho(a, 0, .03) * (1 - trecho(a, .97, 1));
    U.grosso.value = mistura(mistura(1.02, .42, pil), .4, Math.max(cam, fim));
    tuba.getPoint(mistura(.34, .97, viaja), E.position); E.position.z += .7; E.position.lerp(ninho, gruda); E.scale.setScalar(Math.max(.001, zig * fica)); E.visible = zig * fica > .01; E.rotation.set(t * .16, t * .1, 0); E.divide(mistura(0, 5, trecho(a, .02, .6)), trecho(a, .56, .62)); hcg(t, zig * trecho(a, .7, .82) * fica); luteo.scale.setScalar(Math.max(.001, zig)); luteo.visible = zig > .01;
    pilula.visible = pil > .01; pilula.scale.setScalar(Math.max(.001, pil)); pilula.rotation.y = t * .3; dose(t, pil * .9); folic.visible = pil > .4; muco.visible = pil > .01; muco.scale.set(.42 * Math.max(.01, pil), 1.15, .5);
    latex.visible = cam > .01; latex.scale.setScalar(Math.max(.001, cam)); vs.forEach((x, i) => { x.rotation.set(t * .3 + i, t * .2, 0); x.position.y = -.2 - ((i * .37 + t * .05) % 1) * 1.6 + .9; });
    haste.visible = fim > .01; haste.scale.setScalar(Math.max(.001, fim)); aneis.forEach(g => { g.visible = fim > .01; g.scale.setScalar(Math.max(.001, fim)); });
    ions(t, (i, p) => { const x = i0[i], u = (x.u + t * .13) % 1; p.copy(em(0, .098, .085)).add(v3(0, x.h * 1.8, x.h).addScaledVector(x.d, suave(u))); return fim * suave(u * 8) * suave((1 - u) * 4); });
    ovo.visible = fim > .01; const vem = (((t - 21) * .09 + .8) % 1 + 1) % 1; tuba.getPoint(mistura(.2, .5, suave(vem * 1.5)), ovo.position); ovo.position.z += .35; ovo.scale.setScalar(Math.max(.001, fim * trecho(vem, 0, .08) * (1 - trecho(vem, .92, 1))));
    // O mesmo grupo sobe, para no muco, bate no látex ou perde a força perto do cobre.
    nadam.nada.value = fim > .5 ? .12 : 1; nadam.mover((i, p, rumo) => { const x = s0[i], q = i / N; rumo.set(x.a, 1, x.z * .15);
      if (cam > .02) { p.set(x.x * .62, -1.9 + x.y * 2.3 + .12 * Math.sin(t * 1.3 + i), .15 + x.z * .4).add(L); return cam; }
      if (pil > .02) { const u = (x.u + t * .04) % 1; p.copy(colo).add(v3(x.x * .22, mistura(-3.2, -.5 - x.y * .6, suave(u * 1.4)), .3 + x.z * .15)); return q < .5 ? pil * .8 * suave(u * 8) * suave((1 - u) * 8) : 0; }
      if (fim > .02) { p.copy(em((x.x < 0 ? -1 : 1) * (.02 + Math.abs(x.x) * .025), .1 + x.y * .06, .08)).add(passeio(i, t * .4, .08)); rumo.set(Math.sin(i * 2.4), Math.cos(i * 2.4), .2); return q < .3 ? fim * .7 : 0; } return 0; });
  };
};

export const reproducao: Mergulho = {
  id: 'summary-biologia-reproducao-humana-e-metodos-contraceptivos', materia: 'biologia', nome: 'Do gameta ao embrião', orgaos: ['utero'],
  atos: [
    { trilho: 'Espermatozoide', quando: 'Da puberdade em diante', onde: 'Num túbulo do testículo', titulo: ['Uma fábrica', 'que não para.'], tom: 'citosol', lugar: fabrica, dura: 12,
      texto: 'Este é um túbulo de testículo cortado ao meio. Junto da parede ficam as células-tronco. Elas se dividem, e a cada etapa a célula avança para o centro: faz a meiose, perde metade dos cromossomos e ganha cauda. São milhões por dia, da puberdade à velhice.',
      gancho: 'E o óvulo, também é assim?',
      planos: [{ u: 0, de: [-1, 4, 21], para: [2.6, .2, 0] }, { u: .5, de: [3, 1.2, 15.5], para: [3.6, -.5, 0] }, { u: 1, de: [5, .4, 12], para: [4, -.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Espermatogônia', em: 'gonia', d: 5, nota: 'Célula-tronco com 46 cromossomos. Uma parte se renova, e por isso o estoque não acaba.' }, { t: 'Espermatócito', em: 'cito', d: 5, nota: 'É a célula que faz a meiose. O FSH estimula esta produção.' }, { t: 'Espermatozoide', em: 'esperma', d: 5, nota: 'Vinte e três cromossomos. Só ganha movimento depois de amadurecer no epidídimo.' }, { t: 'Célula de Leydig', em: 'leydig', d: 6, nota: 'Fora do túbulo. Produz testosterona, em amarelo, quando recebe o LH.' }] },
    { trilho: 'Ovócito', quando: 'Desde antes de nascer', onde: 'Dentro do ovário', titulo: ['Um estoque', 'que só diminui.'], tom: 'torax', lugar: estoque, dura: 12,
      texto: 'No ovário não há fábrica. Todos os ovócitos se formam antes do nascimento e ficam parados na prófase da primeira meiose, por anos ou décadas. A maioria se perde pelo caminho. A cada ciclo, um deles retoma a meiose, amadurece neste folículo e é liberado.',
      gancho: 'O que acontece no encontro?',
      planos: [{ u: 0, de: [0, 3, 20], para: [3, .2, 0] }, { u: .5, de: [4, .8, 18.5], para: [4.5, -.9, 0] }, { u: 1, de: [6, .4, 15], para: [4.8, -.7, 0] }], retrato: .85,
      rotulos: [{ t: 'Folículo em crescimento', em: 'foliculo', d: 5, nota: 'As células em volta produzem estrógeno. O líquido que se junta vai rompê-lo na ovulação.' }, { t: 'Ovócito', em: 'ovocito', d: 4, nota: 'Sai como ovócito II, parado na metáfase da segunda meiose. Só termina se for fecundado.' }, { t: 'Folículo em repouso', em: 'reserva', d: 5, nota: 'Ao nascer são cerca de 1 milhão; na puberdade, uns 300 mil. Cerca de 400 chegam a ovular.' }] },
    { trilho: 'Fecundação', quando: 'Até um dia após a ovulação', onde: 'Na tuba uterina', titulo: ['Entra um,', 'a porta fecha.'], tom: 'citosol', lugar: encontro, dura: 13,
      texto: 'Centenas chegam, um entra. No instante em que ele se funde ao ovócito, a camada em volta muda e barra os outros. Só agora a segunda meiose termina e sobra o corpúsculo polar. Os dois núcleos, com 23 cromossomos cada, se juntam: 46 de novo.',
      gancho: 'E para onde vai o zigoto?',
      planos: [{ u: 0, de: [-3, 2, 23], para: [2.4, 0, 0] }, { u: .5, de: [3, 1, 20], para: [4, -1, 0] }, { u: 1, de: [5, .6, 16], para: [4.4, -.8, 0] }], retrato: .85,
      rotulos: [{ t: 'Zona pelúcida', em: 'zona', d: 5, nota: 'Endurece assim que o primeiro entra. Evita que o embrião receba cromossomos a mais.' }, { t: 'Núcleos se unindo', em: 'nucleos', d: 5, nota: 'Em rosa o da mãe, em azul o do pai. O cromossomo sexual do espermatozoide, X ou Y, define o sexo.' }, { t: 'Coroa de células', em: 'coroa', d: 5, nota: 'Vieram do folículo junto com o ovócito. As enzimas do acrossomo abrem caminho por elas.' }] },
    { trilho: 'Implantação', quando: 'Dias 1 a 7', onde: 'Da tuba ao útero', titulo: ['Uma semana', 'de viagem.'], tom: 'torax', lugar: corpo, dura: 14,
      texto: 'O zigoto desce pela tuba e se divide sem crescer: duas células, quatro, oito. Chega ao útero como uma bola oca e se prende ao endométrio, por volta do sétimo dia. Só então começa a soltar HCG, em azul, que mantém o corpo lúteo e impede a menstruação.',
      gancho: 'Como evitar uma gravidez?',
      planos: [{ u: 0, de: [5, .6, 20], para: [3.6, 1, 0] }, { u: .5, de: [3, .4, 20], para: [3.5, 1.4, 0] }, { u: 1, de: [2, 0, 18], para: [3.3, 1, 0] }], retrato: .85,
      rotulos: [{ t: 'Embrião', em: 'embriao', d: 6, nota: 'Muito ampliado: nesta fase ele é menor que um grão de areia.' }, { t: 'HCG', em: 'hcg', d: 6, nota: 'O teste de farmácia procura este hormônio. Antes da implantação ele ainda não existe.' }, { t: 'Corpo lúteo', em: 'luteo', d: 5, nota: 'Com o HCG, continua a produzir progesterona até a placenta assumir.' }],
      previsao: { pergunta: 'O teste no dia seguinte à relação dá positivo?', opcoes: ['Sim, se engravidou', 'Ainda não'], certa: 1, porque: 'O HCG só aparece depois que o embrião se prende ao útero, cerca de uma semana mais tarde.' } },
    { trilho: 'Pílula', quando: 'Um por dia', onde: 'Do sangue ao ovário', titulo: ['O sinal', 'que não vem.'], tom: 'torax', lugar: corpo, dura: 13,
      texto: 'A pílula mantém estrógeno e progesterona em nível constante. O cérebro lê isso como hormônio de sobra e freia FSH e LH. Sem o pico de LH, nenhum folículo se rompe: não há ovulação. De quebra, o muco do colo do útero fica grosso e segura os espermatozoides.',
      gancho: 'E contra infecções?',
      planos: [{ u: 0, de: [2, 0, 18], para: [3.3, 1, 0] }, { u: .5, de: [3, -.2, 20], para: [3.4, .6, 0] }, { u: 1, de: [2, -2, 17], para: [2.4, -.8, 0] }], retrato: .85,
      rotulos: [{ t: 'Pílula', em: 'pilula', d: 5, nota: 'Injeção, adesivo e anel vaginal usam o mesmo mecanismo: feedback negativo.' }, { t: 'Folículos parados', em: 'foliculo', d: 5, nota: 'Não crescem até a ovulação. A pílula não destrói um óvulo já liberado.' }, { t: 'Muco espesso', em: 'muco', d: 5, nota: 'Efeito da progesterona. É uma segunda barreira, não a principal.' }],
      previsao: { pergunta: 'Qual método também protege contra ISTs?', opcoes: ['Pílula', 'Preservativo'], certa: 1, porque: 'Só o preservativo impede o contato com as secreções que levam vírus e bactérias.' } },
    { trilho: 'Preservativo', quando: 'Em cada relação', onde: 'Abaixo do colo do útero', titulo: ['O único que barra', 'os dois.'], tom: 'torax', lugar: corpo, dura: 12,
      texto: 'O látex é uma parede: segura os espermatozoides e também vírus e bactérias. Por isso o preservativo, masculino ou feminino, é o único método que evita a gravidez e as infecções sexualmente transmissíveis. Nenhum hormônio, DIU ou cirurgia faz isso.',
      gancho: 'E sem hormônio nenhum?',
      planos: [{ u: 0, de: [2, -5, 12], para: [1.4, -6, -3] }, { u: .5, de: [2, -6.6, 6], para: [1.5, -7.5, -4] }, { u: 1, de: [1.6, -6.6, 4.8], para: [1.4, -7.4, -4] }], retrato: .85,
      rotulos: [{ t: 'Látex', em: 'latex', d: 3, nota: 'O diafragma também é barreira, mas só cobre o colo do útero e não protege contra ISTs.' }, { t: 'Vírus', em: 'virus', d: 3, nota: 'HIV, HPV, hepatite B. Estão fora de escala: na verdade são centenas de vezes menores que a cabeça do espermatozoide.' }, { t: 'Espermatozoides', em: 'esperma', d: 3, nota: 'Ficam do lado de dentro, sem chegar ao colo do útero.' }] },
    { trilho: 'DIU e cirurgia', quando: 'Por anos', onde: 'No útero e nas tubas', titulo: ['Sem mexer', 'nos hormônios.'], tom: 'torax', lugar: corpo, dura: 13,
      texto: 'O DIU de cobre solta íons que tiram o movimento dos espermatozoides. A laqueadura fecha as tubas; a vasectomia, os ductos deferentes. Os gametas não se encontram, mas ovários e testículos seguem produzindo hormônios.',
      gancho: '',
      planos: [{ u: 0, de: [2, -2, 12], para: [2, -.6, 0] }, { u: .5, de: [2.6, -.8, 17.5], para: [3.2, .9, 0] }, { u: 1, de: [2.4, -.6, 18.5], para: [3.2, .8, 0] }], retrato: .85,
      rotulos: [{ t: 'DIU de cobre', em: 'diu', d: 5, nota: 'Não impede a ovulação. Os dois métodos aparecem juntos só para comparar: usa-se um ou outro.' }, { t: 'Tuba fechada', em: 'anel', d: 5, nota: 'A libido e o ciclo não mudam: só o caminho dos gametas é interrompido.' }, { t: 'Óvulo barrado', em: 'ovulo', d: 5, nota: 'A ovulação continua todo mês. O óvulo para antes do bloqueio e é reabsorvido.' }] },
  ],
  fecho: 'A pílula freia FSH e LH e impede a ovulação. Só o preservativo também evita ISTs.',
};
