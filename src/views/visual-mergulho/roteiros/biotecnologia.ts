import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { DEGRAU, fita, GIRO, letra, naHelice, par, SULCO, type Base } from '../pecasGene';
import { criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { ovocito } from '../pecasReproducao';

const { sin, cos, PI } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;
const VELHA = '#8fb7e6', VELHA2 = '#b59ae0', GENE = '#ffa63a', GENE2 = '#ff7a4a';

/** A enzima acha a sequência GAATTC e corta cada fita num ponto diferente. */
const restricao: Lugar = v => {
  const N = 58, C = 30, ALVO = 'GAATTC', a = fita(v, N, VELHA), b = fita(v, N, VELHA2), enz = v.casca(v.proteina(2, 71, 5), { cor: '#e2607a', mancha: '#8f2f5c', opaco: .26, relevo: .35, grao: .6, contorno: 1.2, borda: '#ffd0dc', afina: 2 }, { em: [4.7, -.2, -.1] }), P = [v3(), v3()], po = poeira(v, 40, '#d8ccff', .03); v.multidao(['#8d6fc8', '#5c78d8'], 40, 11, 24, .26);
  v.ponto('enzima', () => v3(4.2, 1.6, .8)); v.ponto('sitio', () => P[0]); v.ponto('ponta', () => P[1]);
  return t => {
    po(t); const c = ciclo(t, .06, .6), sep = trecho(c, .3, .55) * (1 - trecho(c, .95, 1)) * 1.15; enz.rotation.set(sin(t * .4) * .1, sin(t * .3) * .12, 0); enz.position.y = -.2 + sep * .6; enz.scale.setScalar(1 - sep * .2);
    for (let i = 0; i < N; i++) {
      const s = i - (C - 3), l: Base = s >= 0 && s < 6 ? ALVO[s] as Base : letra(i), w = i * GIRO - C * GIRO + .5 + sin(t * .2) * .12, x = 4.7 + (i - C + .5) * DEGRAU, ladoA = s <= 0 ? -1 : 1, ladoB = s <= 4 ? -1 : 1, pa = naHelice(x + ladoA * sep, w, -.2), pb = naHelice(x + ladoB * sep, w + SULCO, -.2), ma = pa.clone().add(pb).multiplyScalar(.5).setX(pa.x), mb = ma.clone().setX(pb.x);
      // O nucleotídeo logo depois do corte sai solto: sem elo com o anterior.
      a.por(i, pa, ma, l); b.por(i, pb, mb, par(l)); if (s === 1) P[0].copy(pa); if (s === 3) P[1].copy(pb);
    } a.pronto(); b.pronto();
  };
};

/** Plasmídeo: DNA em anel. O gene humano entra no vão e a ligase solda. */
const plasmideo: Lugar = v => {
  const N = 104, R = N * DEGRAU / (2 * PI), K = .39, g = v.grupoVazio({ em: [4.9, -.35, 0], escala: K, gira: [-.35, .2, 0] }), a = fita(v, N, VELHA, { pai: g }), b = fita(v, N, VELHA2, { pai: g }), G0 = 18, G1 = 40, ga = fita(v, N, GENE, { pai: g }), gb = fita(v, N, GENE2, { pai: g }), lig = [0, 1].map(i => v.malha(v.proteina(.58, 77 + i, 4), { cor: '#62c39a', mancha: '#2f7f86', relevo: .4, grao: 1, contorno: 1, borda: '#c9ffe6' })), P = [v3(), v3(), v3()], po = poeira(v, 50, '#d8ccff', .03), rad = v3(), z = v3(0, 0, 1); v.multidao(['#8d6fc8', '#62c39a'], 40, 11, 24, .26);
  v.ponto('gene', () => P[0]); v.ponto('anel', () => P[1]); v.ponto('ligase', lig[0]);
  return t => {
    po(t); const c = ciclo(t, .055, .78), longe = (1 - trecho(c, .15, .55)) + trecho(c, .97, 1), giro = 1.15 + sin(t * .15) * .1, am = (G0 + G1) / 2 / N * 2 * PI + giro, fora = v3(cos(am), sin(am), 0).multiplyScalar(longe * 3.6);
    for (let i = 0; i < N; i++) { const q = i / N * 2 * PI + giro, dentro = i >= G0 && i < G1, w = i * GIRO + t * .1; rad.set(cos(q), sin(q), 0); const o = rad.clone().multiplyScalar(R); if (dentro) o.add(fora); const pa = o.clone().addScaledVector(rad, cos(w)).addScaledVector(z, sin(w)), pb = o.clone().addScaledVector(rad, cos(w + SULCO)).addScaledVector(z, sin(w + SULCO)), m = pa.clone().add(pb).multiplyScalar(.5), l = letra(i); a.por(i, pa, m, l, dentro ? 0 : 1); b.por(i, pb, m, par(l), dentro ? 0 : 1); ga.por(i, pa, m, l, dentro ? 1 : 0); gb.por(i, pb, m, par(l), dentro ? 1 : 0); if (i === 29) P[0].copy(o); if (i === 76) P[1].copy(o); if (i === G0) lig[0].position.copy(o); if (i === G1) lig[1].position.copy(o); }
    [a, b, ga, gb].forEach(x => x.pronto()); P.slice(0, 2).forEach(p => g.localToWorld(p)); lig.forEach((m, i) => { m.position.addScaledVector(v3(cos(am), sin(am), 0), longe * 1.6); g.localToWorld(m.position); m.position.z += .5; m.rotation.set(t * .3 + i, t * .2, 0); });
  };
};

/** Bactérias com o anel dentro, soltando insulina humana. */
const fabrica: Lugar = v => {
  const B = [[4.8, .1, .2, 1, .25], [8.2, 1.9, -3.2, .8, -.5], [2, 2.4, -4, .75, .6], [7.4, -2.9, -2.4, .8, .1]].map(([x, y, z, k, r]) => {
    const g = v.grupoVazio({ em: [x, y, z], gira: [0, -.25, r], escala: k }), c = new THREE.CapsuleGeometry(1.25, 2.9, 20, 40); c.rotateZ(PI / 2); v.casca(c, { cor: '#6fc0a0', mancha: '#2f8a78', opaco: .24, relevo: .22, grao: 1.4, contorno: 1.25, borda: '#d0ffe8', lustro: .8, mole: .04, onda: .5 }, { pai: g, ordem: 6 });
    const no = Array.from({ length: 26 }, (_, i) => v3(-.55 + sin(i * 1.9) * .85, cos(i * 2.3) * .5, sin(i * 1.3) * .45)); v.tubo(no, .05, { cor: VELHA, relevo: .2, contorno: .9 }, { pai: g }, 420, 6); const an = [[1.35, .4, .5], [1.5, -.45, .3], [-1.9, .35, .6]].map(([X, Y, Z], i) => { const m = v.malha(new THREE.TorusGeometry(.32, .055, 10, 60), { cor: '#8fb7e6', relevo: .15, contorno: .9, luz: .1, pinta: `float q = atan(vP.y, vP.x); cor = mix(cor, vec3(1., .5, .1), step(.2, q) * step(q, 1.5));` }, { pai: g, em: [X, Y, Z] }); m.rotation.set(i, i * .8, 0); return m; });
    v.muitas(bola(.05, 6), { cor: '#f0dcae', relevo: .2, contorno: .7 }, 90, (_, o) => { o.position.set(v.entre(-2.2, 2.2), v.entre(-.85, .85), v.entre(-.7, .7)); }, { pai: g }); const pil = v.fibras(34, { cor: '#bfeede', relevo: .1, contorno: .8, opaco: .7 }, .014, 5); g.add(pil.malha); for (let i = 0; i < 34; i++) { const X = v.entre(-1.6, 1.6), q = v.entre(0, 6.28), d = v3(0, cos(q), sin(q)); pil.por(i, v3(X, 0, 0).addScaledVector(d, 1.22), v3(X + v.entre(-.2, .2), 0, 0).addScaledVector(d, 1.22 + v.entre(.35, .7)), .1, 1); } pil.pronto(); return { g, an, y }; });
  const n = 60, I = v.muitas(v.proteina(.15, 19, 3), { cor: '#ffb04c', mancha: '#ff7a3a', relevo: .3, grao: 3, contorno: .95, borda: '#fff0c8', lustro: .7, luz: .2 }, n, () => {}), o = new THREE.Object3D(), S0 = Array.from({ length: n }, () => ({ u: v.sorte(), d: v.naEsfera(1) })), qual = S0.findIndex((s, i) => i > 13 && s.d.y < -.5 && s.d.x < .1 && Math.abs(((s.u + 1.05) % 1) - .5) < .3), P = v3(), po = poeira(v, 40, '#d0ffe8', .03); v.ponto('bacteria', () => B[0].g.localToWorld(v3(-1.5, 1.2, .3))); v.ponto('anel', B[0].an[0]); v.ponto('insulina', () => P);
  return t => { po(t); B.forEach(({ g, an, y }, i) => { g.position.y = y + sin(t * .4 + i * 2) * .1; g.rotation.y = -.25 + sin(t * .25 + i) * .15; an.forEach((m, k) => { m.rotation.z = t * .3 + k; }); }); S0.forEach((s, i) => { const u = (s.u + t * .05) % 1, dentro = i < 14; o.position.set(4.8, B[0].g.position.y, .2).add(dentro ? v3(s.d.x * 1.8, s.d.y * .7, s.d.z * .6) : v3(s.d.x * mistura(2.3, 4.6, u), s.d.y * mistura(1.1, 3.1, u), s.d.z * 1.6 + .6)); o.rotation.set(t * .4 + i, t * .3 + i, 0); o.scale.setScalar(dentro ? .8 : 1.15 * suave(u * 6) * suave((1 - u) * 5) + 1e-3); o.updateMatrix(); I.setMatrixAt(i, o.matrix); if (i === qual) P.copy(o.position); }); I.instanceMatrix.needsUpdate = true; };
};

/** Três ciclos: uma molécula, duas, quatro, oito. Azul é a fita original; laranja, a nova. */
const pcr: Lugar = v => {
  const N = 15, K = .33, g = v.grupoVazio({ escala: K }), velha = fita(v, 2 * N, VELHA, { pai: g }), nova = fita(v, 16 * N, GENE, { pai: g }), P = [v3(), v3()], po = poeira(v, 60, '#d0f4ff', .035); v.multidao(['#5c98d8', '#62c39a'], 36, 11, 24, .24);
  const casa = (k: number, m: number) => { const q = 2 ** k, col = q > 4 ? 2 : 1, lin = q / col; return v3((4.9 + (col > 1 ? (m % 2 - .5) * 3.1 : 0)) / K, (-.8 + ((lin - 1) / 2 - Math.floor(m / col)) * (q > 2 ? 1.05 : 1.7)) / K, 0); };
  v.ponto('molde', () => P[0]); v.ponto('nova', () => P[1]); v.ponto('calor', () => v3(4.9, -.75, .3));
  return t => {
    po(t); const c = ciclo(t, .04, .86) * 3.25, k = Math.min(2, Math.floor(c)), u = c >= 3 ? 1 : c - k, abre = trecho(u, .05, .4), cresce = trecho(u, .5, .92); let iv = 0, inn = 0;
    for (let h = 0; h < 8; h++) { const vivo = h < 2 ** (k + 1), m = h >> 1, slotA = h % 2 === 0, de = casa(k, Math.min(m, 2 ** k - 1)), ate = casa(k + 1, Math.min(h, 2 ** (k + 1) - 1)), o = de.clone().lerp(ate, abre), orig = h === 0 || h === 2 ** (k + 1) - 1;
      for (let i = 0; i < N; i++) { const x = o.x + (i - (N - 1) / 2) * DEGRAU, w = i * GIRO + t * .15 + h, wt = slotA ? w : w + SULCO, wn = slotA ? w + SULCO : w, pt = naHelice(x, wt, o.y), pn = naHelice(x, wn, o.y), meio = pt.clone().add(pn).multiplyScalar(.5), lt = slotA ? letra(i) : par(letra(i)); if (vivo && orig) velha.por(iv++, pt, meio, lt, 1); else nova.por(inn++, pt, meio, lt, vivo ? 1 : 0); nova.por(inn++, pn, meio, par(lt), vivo ? suave(cresce * (N + 3) - (slotA ? i : N - 1 - i)) : 0); if (h === 0 && i === 3) P[0].copy(pt); if (h === 1 && i === 11) P[1].copy(pn); } }
    while (inn < 16 * N) nova.por(inn++, v3(), v3(0, 1, 0), 'A', 0); while (iv < 2 * N) velha.por(iv++, v3(), v3(0, 1, 0), 'A', 0); velha.pronto(); nova.pronto(); P.forEach(p => g.localToWorld(p));
  };
};

/** Gel sob luz ultravioleta. A coluna da cena só bate com uma das outras. */
const gel: Lugar = v => {
  const g = v.grupoVazio({ em: [4.9, -.3, 0], gira: [-.62, -.12, .04], escala: .9 }), W = 5.6, H = 5, placa = new THREE.BoxGeometry(W, H, .34, 20, 20, 2); v.casca(placa, { cor: '#4a6ae8', opaco: .3, relevo: .06, grao: .8, contorno: 1.1, borda: '#cfe0ff', lustro: .9 }, { pai: g, ordem: 6 });
  const COL = [[.1, .22, .34, .46, .58, .7, .82, .92], [.24, .5, .77], [.17, .43, .88], [.24, .5, .77], [.31, .62, .7]], F = COL.flatMap((c, i) => c.map(u => ({ i, u }))), X = (i: number) => (i - 2) * 1.02, Y = (u: number) => H / 2 - .55 - u * (H - 1);
  const poco = new THREE.BoxGeometry(.66, .12, .2); v.muitas(poco, { cor: '#16245c', relevo: 0, contorno: .6 }, 5, (i, o) => { o.position.set(X(i), H / 2 - .3, .1); }, { pai: g }); const barra = new THREE.CapsuleGeometry(.055, .56, 4, 12); barra.rotateZ(PI / 2); const M = v.muitas(barra, { cor: '#ffffff', luz: 1.1, relevo: 0, contorno: .3 }, F.length, () => {}, { pai: g }), o = new THREE.Object3D(), c = new THREE.Color();
  ['#7ab0ff', '#ff6a5a'].forEach((cor, i) => v.malha(new THREE.CylinderGeometry(.06, .06, W + .5, 14).rotateZ(PI / 2) as THREE.BufferGeometry, { cor, luz: .5, relevo: 0, contorno: .6 }, { pai: g, em: [0, i ? -H / 2 - .28 : H / 2 + .28, 0] })); const po = poeira(v, 60, '#bcd0ff', .035);
  v.ponto('cena', () => g.localToWorld(v3(X(1), H / 2 - .1, .3))); v.ponto('igual', () => g.localToWorld(v3(X(3), H / 2 - .1, .3))); v.ponto('positivo', () => g.localToWorld(v3(1.6, -H / 2 - .2, .2))); v.ponto('pequeno', () => g.localToWorld(v3(X(0), Y(.92), .3)));
  return t => { po(t); const corre = trecho(ciclo(t, .07, .7), .05, .6); F.forEach(({ i, u }, k) => { o.position.set(X(i), Y(u * corre), .2); o.scale.set(1, 1 + .1 * sin(t * 2 + k), 1); o.updateMatrix(); M.setMatrixAt(k, o.matrix); M.setColorAt(k, c.set(i === 1 || i === 3 ? '#7dffb0' : i ? '#ffcf6a' : '#cfe0ff')); }); M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; g.rotation.y = -.12 + sin(t * .25) * .08; };
};

/** Dolly e a ovelha que a gerou: a cara branca denuncia de quem veio o núcleo. */
const dolly: Lugar = v => {
  const y = -2.6; gramado(v, y); const mae = criatura(v, 'ovelha', 6, { em: [7, 0, -2.4], gira: [0, -.9, 0] }, { contorno: .3 }), d = criatura(v, 'ovelha', 4.7, { em: [3.9, 0, .5], gira: [0, .55, 0] }, { contorno: .3, pinta: 'float lum = dot(cor, vec3(.333)); float cara = smoothstep(.16, .05, lum); cor = mix(cor * 1.12, vec3(.8, .68, .58) * (.45 + 4.5 * lum), cara * .92);' }), hm = encosta(mae, y), hd = encosta(d, y), ov = ovocito(v, .6, { em: [3.1, .95, .6] }, 26), nuc = v.malha(bola(.2, 16), { cor: '#e8508a', mancha: '#8a1850', relevo: .4, grao: 3, contorno: .9, luz: .3 }), agulha = v.malha(new THREE.CylinderGeometry(.05, .085, 2.4, 16, 1, true).rotateZ(PI / 2) as THREE.BufferGeometry, { cor: '#dff4ff', opaco: .5, relevo: 0, contorno: 1.2, lado: THREE.DoubleSide }), po = poeira(v, 50, '#f4f0c0', .035);
  v.ponto('dolly', () => v3(3.9, y + hd * .98, .6)); v.ponto('gestou', () => v3(7, y + hm * .98, -2.2)); v.ponto('nucleo', nuc);
  return t => { po(t); d.rotation.y = .55 + sin(t * .25) * .06; mae.rotation.y = -.9 + sin(t * .22 + 1) * .05; const c = ciclo(t, .08, .6), x = mistura(4.7, 3.2, trecho(c, .05, .5)); nuc.position.set(x, .95, 1.1); agulha.position.set(Math.max(x + 1.25, 4.9), .95, 1.1); ov.rotation.y = sin(t * .2) * .2; };
};

/** O RNA guia leva a Cas9 até o ponto exato. */
const crispr: Lugar = v => {
  const N = 60, NG = 20, C = 32, a = fita(v, N, VELHA), b = fita(v, N, VELHA2), r = fita(v, NG + 12, '#6ff0b0'), cas = v.casca(v.proteina(2.35, 23, 6), { cor: '#f0b04a', mancha: '#b8602a', opaco: .22, relevo: .35, grao: .55, contorno: 1.2, borda: '#ffe8b8', afina: 2 }, { em: [4.6, .05, -.2] }), P = [v3(), v3(), v3()], po = poeira(v, 40, '#d8ccff', .03), corte = v.malha(bola(.13, 12), { cor: '#ffffff', luz: 1.6, relevo: 0, contorno: .3 }); v.multidao(['#8d6fc8', '#f0b04a'], 40, 11, 24, .26);
  v.ponto('cas9', () => v3(3.6, 1.7, .8)); v.ponto('guia', () => P[0]); v.ponto('corte', corte);
  return t => {
    po(t); const g = sin(t * .2) * .15; cas.rotation.set(sin(t * .3) * .08, sin(t * .25) * .1, 0);
    for (let i = 0; i < N; i++) { const x = 4.7 + (i - C) * DEGRAU, w = (i - C) * GIRO + g, k = suave((3.1 - Math.abs(x - 4.7)) / 1.2), l = letra(i), pa = naHelice(x, w * (1 - k * .55), .85 * k - .3, 0), pb = naHelice(x, w * (1 - k * .55) + SULCO, -.75 * k - .3), m = pa.clone().add(pb).multiplyScalar(.5), solta = pa.clone().add(v3(0, k > .5 ? -.75 : 0, 0)); a.por(i, pa, k > .1 ? solta.lerp(m, 1 - k) : m, l); const q = i - (C - NG / 2); if (q >= 0 && q < NG) { const pr = pb.clone().add(v3(0, 1.55 * k, .25 * k)), mm = pb.clone().add(pr).multiplyScalar(.5); r.por(q, pr, mm, l === 'T' ? 'U' : l, k); b.por(i, pb, mm, par(l)); if (q === 6) P[0].copy(pr); if (q === 14) corte.position.copy(mm).add(v3(0, 0, .35)); } else b.por(i, pb, m, par(l)); if (q === NG - 1) P[1].copy(pb).add(v3(0, 1.55 * k, .25 * k)); }
    for (let j = 0; j < 12; j++) { const p = P[1].clone().add(v3(j * .2 + .2, j * .22 + sin(j) * .15, .3 + sin(j * .8) * .3)); r.por(NG + j, p, p.clone().add(v3(sin(j * 1.3) * .6, .5, .3)), 'ACGU'[j % 4] as Base); } a.pronto(); b.pronto(); r.pronto(); corte.scale.setScalar(1 + .5 * sin(t * 3));
  };
};

export const biotecnologia: Mergulho = {
  id: 'summary-biologia-biotecnologia', materia: 'biologia', nome: 'Cortar, colar, copiar', orgaos: ['ovelha'],
  atos: [
    { trilho: 'Cortar', quando: 'Primeiro passo', onde: 'Sobre uma molécula de DNA', titulo: ['Uma tesoura', 'que sabe ler.'], tom: 'nucleo', lugar: restricao, dura: 13,
      texto: 'A massa rosa é uma enzima de restrição. Ela desliza pelo DNA até achar uma sequência exata, GAATTC, e corta as duas fitas em pontos desencontrados. Sobram pontas com letras soltas. Todo DNA cortado por esta enzima fica com a mesma ponta, seja de gente ou de bactéria.',
      gancho: 'Para que serve uma ponta igual?',
      planos: vista(18, 13.8, 11.4, [4.5, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Enzima de restrição', em: 'enzima', d: 4, nota: 'As bactérias a usam para picar o DNA de vírus invasores. O laboratório só a tomou emprestada.' }, { t: 'Sequência GAATTC', em: 'sitio', d: 3.6, nota: 'É um palíndromo: a fita da frente, lida ao contrário, diz a mesma coisa.' }, { t: 'Ponta coesiva', em: 'ponta', d: 3.6, nota: 'As letras soltas se pareiam com qualquer outra ponta igual.' }] },
    { trilho: 'Colar', quando: 'Segundo passo', onde: 'Num anel de DNA de bactéria', titulo: ['O gene entra', 'no anel.'], tom: 'nucleo', lugar: plasmideo, dura: 13,
      texto: 'O anel azul é um plasmídeo, um DNA pequeno e extra das bactérias. Foi aberto com a mesma enzima que recortou o gene humano, em laranja. As pontas se encaixam, e a DNA ligase, em verde, solda. Isso é DNA recombinante: duas espécies numa molécula só.',
      gancho: 'E quem lê esse gene?',
      planos: vista(18, 14.4, 12, [4.6, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Gene humano', em: 'gene', d: 4, nota: 'Costuma ser copiado do RNA maduro, porque a bactéria não sabe retirar íntrons.' }, { t: 'Plasmídeo', em: 'anel', d: 4, nota: 'É o vetor: leva o gene para dentro da bactéria e se copia junto com ela.' }, { t: 'DNA ligase', em: 'ligase', d: 3.8, nota: 'Restrição corta, ligase cola. Trocar as duas é o erro mais comum.' }] },
    { trilho: 'Fabricar', quando: 'Desde 1982', onde: 'Num tanque de bactérias', titulo: ['Insulina humana,', 'feita por bactéria.'], tom: 'linfa', lugar: fabrica, dura: 13,
      texto: 'O anel com o gene laranja entrou na bactéria. O código genético é o mesmo para quase todos os seres vivos, então ela lê a receita e monta insulina humana, os grãos laranja. A cada divisão, a filha recebe o anel. Antes, a insulina vinha do pâncreas de porcos e bois.',
      gancho: 'E se houver pouquíssimo DNA?',
      planos: vista(19, 14.6, 12, [4.6, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Bactéria transgênica', em: 'bacteria', d: 4.4, nota: 'Transgênico é o ser que recebeu gene de outra espécie.' }, { t: 'Plasmídeo com o gene', em: 'anel', d: 3.6, nota: 'Leva também um gene de resistência a antibiótico: assim se separa quem recebeu o anel.' }, { t: 'Insulina', em: 'insulina', d: 4, nota: 'O mesmo método produz hormônio do crescimento e a vacina de hepatite B, esta em leveduras.' }] },
    { trilho: 'Copiar', quando: 'Em cerca de duas horas', onde: 'Dentro de um tubinho', titulo: ['Dobrar,', 'e dobrar de novo.'], tom: 'agua', lugar: pcr, dura: 14,
      texto: 'Esta é a PCR. A 95 °C, as duas fitas se soltam. Perto de 55 °C, pequenos iniciadores se prendem nas pontas. A 72 °C, a enzima completa a fita nova, em laranja. Cada ciclo dobra a quantidade. Depois de 30 ciclos, uma molécula vira cerca de um bilhão.',
      gancho: 'Como comparar duas amostras?',
      planos: vista(18, 14.4, 12.2, [4.5, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Fita original', em: 'molde', d: 4, nota: 'Continua lá até o fim, sempre como molde.' }, { t: 'Fita nova', em: 'nova', d: 4, nota: 'A Taq polimerase veio de uma bactéria de fontes termais: por isso aguenta o calor.' }, { t: 'Três temperaturas', em: 'calor', d: 6, nota: 'Separar, prender, completar. PCR amplia DNA; ela não corta nem cola.' }],
      previsao: { pergunta: 'No gel, qual pedaço de DNA anda mais?', opcoes: ['O maior', 'O menor'], certa: 1, porque: 'O gel é uma malha fina. O pedaço pequeno passa pelos poros com mais facilidade.' } },
    { trilho: 'Comparar', quando: 'Com a corrente ligada', onde: 'Num gel sob luz ultravioleta', titulo: ['Duas colunas', 'que batem.'], tom: 'nervo', lugar: gel, dura: 13,
      texto: 'O DNA tem carga negativa e corre para o polo positivo, a barra vermelha. O gel segura os pedaços grandes, e os pequenos chegam mais longe. Cada pessoa forma o seu desenho de faixas. Compare as duas colunas verdes: são iguais. As amarelas são de outras pessoas.',
      gancho: 'Dá para copiar um animal inteiro?',
      planos: vista(18, 14, 11.6, [4.6, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Amostra da cena', em: 'cena', d: 4, nota: 'Num teste de paternidade é diferente: metade das faixas do filho vem da mãe, metade do pai.' }, { t: 'Suspeito que coincide', em: 'igual', d: 4, nota: 'Só gêmeos idênticos teriam o mesmo padrão.' }, { t: 'Polo positivo', em: 'positivo', d: 4, nota: 'Atrai o DNA, que é negativo por causa dos fosfatos.' }, { t: 'Pedaço menor', em: 'pequeno', d: 4, nota: 'A primeira coluna é a régua, com pedaços de tamanho conhecido.' }] },
    { trilho: 'Clonar', quando: '1996, Escócia', onde: 'Num pasto', titulo: ['A cara branca', 'conta de quem é.'], tom: 'linfa', lugar: dolly, dura: 13,
      texto: 'A da frente é Dolly. O núcleo dela veio de uma célula da mama de uma ovelha de cara branca. Foi posto num óvulo sem núcleo de uma ovelha de cara preta, e outra de cara preta fez a gestação. Dolly nasceu de cara branca: quem mandou foi o DNA do núcleo.',
      gancho: 'E mudar uma letra só?',
      planos: vista(19, 15, 12.6, [4.6, -.8, 0]), retrato: .8,
      rotulos: [{ t: 'Dolly', em: 'dolly', d: 5.4, nota: 'Clone não é cópia perfeita: o DNA das mitocôndrias veio do óvulo.' }, { t: 'Quem gestou', em: 'gestou', d: 6, nota: 'Emprestou o útero, mas não passou genes à Dolly.' }, { t: 'Troca de núcleo', em: 'nucleo', d: 4, nota: 'Provou que uma célula já especializada ainda guarda todos os genes.' }] },
    { trilho: 'Editar', quando: 'Desde 2012', onde: 'No ponto exato do DNA', titulo: ['Um guia', 'para cada endereço.'], tom: 'nucleo', lugar: crispr, dura: 12,
      texto: 'A proteína Cas9 leva um RNA guia, em verde. Onde o guia encontra letras que combinam, ela corta. A célula conserta o corte, e nesse conserto dá para desligar ou corrigir o gene. É o CRISPR: editar sem precisar trazer gene de fora.',
      gancho: '',
      planos: vista(18, 13.8, 11.4, [4.4, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Cas9', em: 'cas9', d: 4, nota: 'Também nasceu como defesa de bactérias contra vírus.' }, { t: 'RNA guia', em: 'guia', d: 3.6, nota: 'Trocar o alvo é trocar o guia. A enzima é sempre a mesma.' }, { t: 'Ponto de corte', em: 'corte', d: 3.6, nota: 'Mexer em embriões humanos muda também os descendentes: daí o debate ético.' }] },
  ],
  fecho: 'Para pôr um gene humano num plasmídeo: enzima de restrição corta, DNA ligase cola. Para ampliar pouco DNA, usa-se a PCR.',
};
