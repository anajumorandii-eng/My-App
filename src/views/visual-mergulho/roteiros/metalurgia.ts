import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { atomo, ELETRON, molecula, MOLECULA, seta, type Simbolo } from '../pecasQuimica';
import { FORMULA, letreiros } from '../pecasMedida';
import { enche, fundoDe, noCilindro, raioDe, soltos, vidraria } from '../pecasLaboratorio';
import { fio, fonte, ION, lamina, lingote, METAL, multimetro, SULFATO_CU } from '../pecasEletro';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI, sqrt } = Math;

const carga: Lugar = v => {
  const Y = -2.95, X = 4.95, H = 2.05; chao(v, Y, '#1f3e66', '#0c1a30'); const po = poeira(v, 120, '#d0e4ff', .018), N = H * .66, R = raioDe('bequer', H, N), f = fundoDe('bequer', H), d = R * .55; vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, N, SULFATO_CU, { em: [X, Y, 0] }); lamina(v, 'Cu', .34, 2.0, { em: [X - d, Y + f + .15, 0] }); lamina(v, 'Cu', .34, 2.0, { em: [X + d, Y + f + .15, 0] }); v.malha(caixa(.42, N * .72, .17, .35, 34), METAL.crosta, { em: [X - d, Y + f + .1 + N * .4, 0] });
  const top = Y + f + 2.15, F = fonte(v, 1.25, [X, top + .75, -.1]), M = multimetro(v, 2.7, '9,65', { em: [7.35, Y + 1.36, -.2] }), p = M.bornes.map(q => q.clone().add(v3(7.35, Y + 1.36, -.2))); const a = fio(v, [F.borne[0], v3(X - d - .15, top + .3, .1), v3(X - d, top - .02, 0)], 5, {}, '#3a4250'), b = fio(v, [v3(X + d, top - .02, 0), v3(X + d + .3, top + .1, .15), v3(6.2, Y + .9, .5), v3(6.75, Y + .1, .4), p[0]], 11), c = fio(v, [p[1], v3(8.35, Y + .3, .4), v3(8.35, Y + 2.6, .1), v3(7.2, Y + 3.35, 0), v3(6.0, top + .9, .1), F.borne[1]], 18, {}, '#d8443a');
  letreiros(v, [['1.000 s', 7.35, Y + 2.98, 0]], .32, '#ffe08a', {}, 4); const cu = soltos(v, bola(.05, 16), ION.Cu, 26, () => noCilindro(v, R * .85, f + .1, N - .1), 1, { em: [X, Y, 0], ordem: 7 }, .09); v.ponto('m', () => v3(7.35, Y + 2.2, .2)); v.ponto('ca', () => v3(X - d, Y + 1.0, .3)); v.ponto('fio', () => b.c.getPointAt(.5)); return t => { po(t); cu.passo(t); a.anda(t * .24); b.anda(t * .12); c.anda(t * .08); };
};

/** Dois elétrons para cada átomo: o metal cresce em camadas enquanto eles chegam. */
const pares: Lugar = v => {
  const po = poeira(v, 140, '#ffd8b8', .02), a = .5, X = 5.05, P: THREE.Vector3[] = []; for (let y = 0; y < 2; y++) for (let x = 0; x < 9; x++) for (let z = 0; z < 4; z++) P.push(v3(3.75 + x * a + (y % 2) * a * .5, -3.05 + y * a * .84, .5 - z * a + (y % 2) * a * .3)); v.muitas(bola(.27, 26), { ...METAL.Cu, relevo: .01 }, P.length, (i, o) => o.position.copy(P[i])); const topo = -3.05 + 2 * a * .84;
  const L = [0, 1, 2, 3].map(i => v3(X - .8 + i * 1.02, topo - .02, .42)), C = L.map(() => v.malha(bola(.25, 34), ION.Cu)), D = L.map(() => v.malha(bola(.27, 34), atomo('Cu'))), e = v.muitas(bola(.085, 22), ELETRON, 8, () => {}, {}), x = new THREE.Object3D(), s = soltos(v, bola(.24, 22), ION.Cu, 9, () => v3(v.entre(4, 8.4), v.entre(.4, 1.5), v.entre(-2, -.4)), 1, {}, .12); const cs = [0, 1, 2, 3].map(() => v3());
  v.ponto('ion', () => cs[2]); v.ponto('e', () => v3(L[2].x + .4, L[2].y + .1, .75)); v.ponto('m', () => v3(4.3, -2.5, .6)); letreiros(v, [['Cu²⁺ + 2 e⁻ → Cu', 5.9, .1, .5]], .34, '#ffe0c0', {}, 9);
  return t => { po(t); s.passo(t); const u = ((t + 3) % 14) / 14; L.forEach((l, i) => { const w = trecho(u, .06 + i * .17, .28 + i * .17), some = trecho(u, .95, 1), q = cs[i].copy(l).add(v3(.5 * (1 - w), 2.0 * (1 - w) + .06 * sin(t * 1.4 + i), 0)), ok = w > .92; C[i].position.copy(q); D[i].position.copy(q); C[i].scale.setScalar(ok ? .001 : 1); D[i].scale.setScalar(ok ? 1 - some * .999 : .001); for (let k = 0; k < 2; k++) { x.position.copy(l).add(v3(cos(t * 2.4 + k * PI) * .4, .2 + .16 * sin(t * 2.4 + k * PI), .3)); x.position.y += -.75 * (1 - trecho(w, .3, .8)); x.scale.setScalar(ok ? .001 : 1); x.updateMatrix(); e.setMatrixAt(i * 2 + k, x.matrix); } }); e.instanceMatrix.needsUpdate = true; };
};

/** Os mesmos seis elétrons rendem 6, 3 ou 2 átomos. */
const seis: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#3a2e58', '#181230'); const po = poeira(v, 120, '#e4dcff', .018), T: [Simbolo, number, string, number][] = [['Ag', 1, 'Ag⁺', 4.35], ['Cu', 2, 'Cu²⁺', 5.95], ['Al', 3, 'Al³⁺', 7.55]], E: { m: THREE.InstancedMesh; x: number; q: number; P: THREE.Vector3[] }[] = [];
  T.forEach(([s, q, , x]) => { const n = 6 / q, P = Array.from({ length: n }, (_, i) => v3(x + (n > 3 ? (i % 2 ? .3 : -.3) : 0), Y + .36 + (n > 3 ? Math.floor(i / 2) : i) * .66, 0)); v.muitas(bola(.29, 46), { ...atomo(s), lustro: 1.8 }, n, (i, o) => o.position.copy(P[i])); v.malha(new THREE.CylinderGeometry(.72, .78, .14, 70), { cor: '#4a4a66', mancha: '#2e2e48', manchas: .5, relevo: .03, contorno: .5, borda: '#c8c8f0', lustro: 1.2 }, { em: [x, Y + .02, 0] }); E.push({ m: v.muitas(bola(.07, 20), ELETRON, 6, () => {}, {}), x, q, P }); });
  letreiros(v, [...T.map(([, , n, x]) => [n, x, Y + 2.72, 0] as const)], .4, '#ffffff', {}, 3); letreiros(v, [['6 átomos', 4.35, Y + 2.36, 0], ['3 átomos', 5.95, Y + 2.36, 0], ['2 átomos', 7.55, Y + 2.36, 0]], .24, '#ffe08a', {}, 5); const o = new THREE.Object3D(); v.ponto('ag', () => v3(4.35, Y + 1, .35)); v.ponto('cu', () => v3(5.95, Y + 1, .35)); v.ponto('al', () => v3(7.55, Y + .7, .35));
  return t => { po(t); E.forEach(({ m, q, P }) => { for (let i = 0; i < 6; i++) { const c = P[Math.floor(i / q)], w = t * 1.6 + (i % q) * PI * 2 / q + i; o.position.set(c.x + cos(w) * .4, c.y + .13 * sin(w), sin(w) * .4 + .06); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; }); };
};

const usina: Lugar = v => {
  const Y = -2.95; gramado(v, Y - .06); const po = poeira(v, 100, '#fff0d8', .02), S = v.grupoVazio({ em: [6.1, 0, -1.1], gira: [0, -.42, 0] }); criatura(v, 'siderurgica', 10.4, { pai: S }, { contorno: .18, lustro: .4, relevo: .01, luz: .07 }); encosta(S, Y - .04); const f = soltos(v, bola(1, 14), { cor: '#ffffff', soma: true, opaco: .09, contorno: 0, relevo: 0, pinta: 'alfa *= nv * nv;' }, 60, () => v3(0, 0, 0), i => .16 + .05 * (i % 4), { ordem: 9 }, .05), q = Array.from({ length: 60 }, () => [v.sorte(), v.entre(-.1, .1), v.entre(-.1, .1)]), topo = v3(), chamine = v3(), G = S;
  // Coordenadas do arquivo: topo do forno e chaminé menor, medidos no perfil do modelo.
  const k = 10.4 / 13.86, no = (x: number, y: number, z: number, a: THREE.Vector3) => a.set(x * k, y * k, z * k).applyAxisAngle(v3(0, 1, 0), -.42).add(G.position); no(-.33, 1.9, -.1, topo); no(-3.5, -.15, .5, chamine); v.ponto('forno', () => topo.clone().add(v3(0, -.7, .3))); v.ponto('regen', () => { const a = v3(); no(-2.15, .7, 0, a); return a.add(v3(0, 0, .35)); }); v.ponto('patio', () => { const a = v3(); no(-.35, -1.3, 1.9, a); return a.add(v3(0, .1, .2)); }); return t => { po(t); f.passo(t, (i, e) => { const u = (q[i][0] + t * .06) % 1, b = i % 3 ? topo : chamine; e.set(b.x + q[i][1] + u * .9, b.y + u * 1.3, b.z + q[i][2]); return (.5 + 1.5 * u) * sin(PI * u); }); };
};

/** Alto-forno aberto ao meio. */
const forno: Lugar = v => {
  const Y = -3.0, X = 5.75, perfil: [number, number][] = [[.98, 0], [1.0, .75], [1.38, 1.35], [1.36, 1.75], [.86, 3.9], [.84, 4.2]], PE = perfil.map(([a, b]) => [a, b] as const); chao(v, Y, '#3a2018', '#180c08'); const po = poeira(v, 120, '#ffc89a', .018), rz = (y: number) => { for (let i = 1; i < perfil.length; i++) if (y <= perfil[i][1]) { const [a, b] = perfil[i - 1], [c, d] = perfil[i]; return a + (c - a) * (y - b) / (d - b); } return .84; };
  const meia = (de: number, o: OpcoesDoTecido) => v.malha(new THREE.LatheGeometry(PE.map(([a, b]) => new THREE.Vector2(a + de, b)), 70, PI / 2, PI), { ...o, lado: THREE.DoubleSide }, { em: [X, Y, -.1] }); meia(0, { cor: '#d8683a', mancha: '#8a2c14', manchas: .6, relevo: .12, grao: 7, luz: .16, contorno: .2, lustro: .2 }); meia(.24, { cor: '#5a5e68', mancha: '#3a3e48', manchas: .6, relevo: .08, grao: 5, contorno: .5, borda: '#c0c8d8', lustro: .8 });
  for (const s of [-1, 1]) { const sh = new THREE.Shape(); PE.forEach(([a, b], i) => i ? sh.lineTo(s * a, b) : sh.moveTo(s * a, b)); [...PE].reverse().forEach(([a, b]) => sh.lineTo(s * (a + .24), b)); v.malha(new THREE.ShapeGeometry(sh), { cor: '#e09a6a', mancha: '#a8603a', manchas: .5, relevo: .2, grao: 9, contorno: .2, borda: '#ffe0c0', lustro: .3, lado: THREE.DoubleSide }, { em: [X, Y, -.09] }); }
  const pedra = new THREE.IcosahedronGeometry(1, 2), camada = (cor: string, m: string, par: number, luz: number) => v.muitas(pedra, { cor, mancha: m, manchas: .6, relevo: .5, grao: 3, contorno: .4, borda: '#ffd8b0', lustro: .4, luz }, 330, (i, o, c) => { const k = i % 5, y = 1.62 + (k * 2 + par) * .235 + v.entre(-.09, .09), r = rz(y) - .1, w = v.entre(PI, PI * 2), d = r * sqrt(v.sorte()); o.position.set(X + cos(w) * d, Y + y, -.1 + sin(w) * d * .9 + .02); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); o.scale.setScalar(v.entre(.06, .11)); c.setScalar(v.entre(.7, 1.15)); c.g *= 1 - .06 * (4 - k); }); camada('#b0502e', '#6a2814', 0, .06); camada('#3a3c44', '#1a1c22', 1, .05);
  v.malha(new THREE.CylinderGeometry(.97, .96, .42, 70, 1, false, PI / 2, PI), { cor: '#ffb03a', mancha: '#ffe89a', manchas: .7, luz: .9, contorno: .3, relevo: .05, lustro: 1.2, lado: THREE.DoubleSide }, { em: [X, Y + .26, -.1] }); v.malha(new THREE.PlaneGeometry(1.92, .42), { cor: '#ffa832', mancha: '#ffe08a', manchas: .7, luz: .9, contorno: 0, relevo: .06, grao: 2, lustro: 1 }, { em: [X, Y + .26, -.08] }); v.malha(new THREE.PlaneGeometry(1.94, .14), { cor: '#c87a4a', mancha: '#8a4a2a', manchas: .6, luz: .3, contorno: 0, relevo: .1, lustro: .4 }, { em: [X, Y + .54, -.08] }); v.malha(new THREE.PlaneGeometry(4, 3), { cor: '#ff6a2a', soma: true, opaco: .34, contorno: 0, relevo: 0, pinta: 'alfa *= smoothstep(.5, .0, length(vUv - .5));' }, { em: [X, Y + 1.0, .05], ordem: 8 });
  for (const s of [-1, 1]) { v.malha(new THREE.CylinderGeometry(.09, .09, .95, 26).rotateZ(PI / 2), METAL.Fe, { em: [X + s * 1.62, Y + .95, 0] }); seta(v, v3(X + s * 2.5, Y + .95, .15), v3(X + s * 1.75, Y + .95, .15), .035, '#bfe8ff'); } v.tubo([v3(X - .95, Y + .2, .1), v3(X - 1.5, Y + .16, .3), v3(X - 1.9, Y + .02, .5)], .07, { cor: '#ffb84a', luz: 1, contorno: .3, relevo: 0 });
  const co = soltos(v, molecula(FORMULA.CO[0], FORMULA.CO[1], .9, 12), MOLECULA, 26, () => v3(0, 0, .35), .29, { ordem: 7 }, .03), q = Array.from({ length: 26 }, () => [v.sorte(), v.entre(-.85, .85)]), pinga = soltos(v, bola(.05, 16), { cor: '#ffc85a', luz: 1.1, contorno: .3, relevo: 0 }, 22, () => v3(0, 0, .12), 1, { ordem: 7 }, .01), g = Array.from({ length: 22 }, () => [v.sorte(), v.entre(-.8, .8)]); let onde = v3();
  v.ponto('min', () => v3(X - .4, Y + 3.0, .3)); v.ponto('ar', () => v3(X + 2.1, Y + 1.02, .15)); v.ponto('co', () => onde); v.ponto('fe', () => v3(X + .3, Y + .28, .05)); return t => { po(t); co.passo(t, (i, e) => { const u = (q[i][0] + t * .05) % 1, y = .95 + u * 3.1; e.set(X + q[i][1] * (rz(y) - .15) + .05 * sin(t * 2 + i), Y + y, .35); if (i === 4) onde = e.clone(); return Math.min(1, u * 8, (1 - u) * 8); }); pinga.passo(t, (i, e) => { const u = (g[i][0] + t * .22) % 1; e.x = X + g[i][1]; e.y = Y + 1.7 - 1.2 * u * u; return Math.min(1, u * 6); }); };
};

/** Quanto custa cada quilo: minério contra sucata. */
const recicla: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#2a4a48', '#10201e'); const po = poeira(v, 120, '#d0fff0', .018), X = [4.75, 7.2], L: [number, number, number][] = [[-.48, 0, .1], [.48, 0, .12], [0, .3, .08]]; X.forEach(x => L.forEach(([a, b, c], i) => lingote(v, 'Al', 1.0, { em: [x + a, Y + .16 + b, c], gira: [0, (i - 1) * .06, 0] }))); const alto = [2.1, .105], cor = ['#ffb03a', '#6af0b0'];
  X.forEach((x, i) => { v.malha(caixa(.7, 2.1, .3, .12, 40), { cor: '#e8f4ff', opaco: .08, contorno: 1.1, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [x, Y + 1.85, -.35], ordem: 12 }); v.malha(caixa(.6, alto[i], .22, .1, 30), { cor: cor[i], luz: .7, contorno: .4, borda: '#ffffff', relevo: 0 }, { em: [x, Y + .82 + alto[i] / 2, -.35] }); }); letreiros(v, [['da bauxita', X[0], Y + 3.12, 0], ['da sucata', X[1], Y + 3.12, 0]], .28, '#ffffff', {}, 5); letreiros(v, [['100%', X[0], Y + 1.9, 0], ['5%', X[1], Y + 1.25, 0]], .36, '#ffffff', {}, 3);
  v.ponto('b', () => v3(X[0] + .4, Y + 2.4, .1)); v.ponto('s', () => v3(X[1] + .1, Y + .42, .4)); v.ponto('al', () => v3(X[0] - .5, Y + .35, .4)); return t => po(t);
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const metalurgia: Mergulho = {
  id: 'summary-quimica-aspectos-quantitativos-da-eletroquimica-e-metalurgia', materia: 'quimica', orgaos: ['vidraria', 'multimetro', 'siderurgica', 'lingote'], nome: 'Contar elétrons, pesar metal',
  atos: [
    { trilho: 'Corrente e tempo', quando: 'Durante 1.000 segundos', onde: 'Numa cuba de cobre', titulo: ['O relógio e o aparelho', 'contam elétrons.'], tom: 'agua', lugar: carga, dura: 12,
      texto: 'O aparelho marca 9,65 ampères, e a corrente passa por 1.000 segundos. A carga é corrente vezes tempo: Q = i · t = 9.650 coulombs. Um mol de elétrons carrega cerca de 96.500 coulombs, a constante de Faraday. Passou, então, 0,1 mol de elétrons.',
      gancho: 'Quanto cobre isso rende?', planos: plano, retrato: .7,
      rotulos: [{ t: '9,65 A', em: 'm', d: 4, nota: 'Ampère é coulomb por segundo: 9,65 C a cada segundo.' }, { t: 'Cátodo', em: 'ca', d: 4, nota: 'É aqui que o cobre se deposita e a massa aumenta.' }, { t: 'Elétrons', em: 'fio', d: 4, nota: 'O tempo entra sempre em segundos: converta antes.' }] },
    { trilho: 'Dois por átomo', quando: 'Elétron por elétron', onde: 'Na superfície do cátodo', titulo: ['Cada cobre', 'custa dois elétrons.'], tom: 'torax', lugar: pares, dura: 14,
      texto: 'O íon é Cu²⁺, então cada átomo depositado usa dois elétrons. Com 0,1 mol de elétrons, formam-se 0,05 mol de cobre. Vezes 63,5 g por mol, dá cerca de 3,2 g de metal novo. O caminho é sempre o mesmo: carga, mol de elétrons, mol de metal, massa.',
      gancho: 'E se o íon tiver outra carga?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cu²⁺', em: 'ion', d: 4, nota: 'Faltam dois elétrons para ele virar átomo neutro.' }, { t: 'Dois elétrons', em: 'e', d: 4, nota: 'Chegam pelo fio e ficam no metal até o íon encostar.' }, { t: 'Cobre', em: 'm', d: 4, nota: '0,05 mol × 63,5 g/mol ≈ 3,2 g. É a massa que surge.' }],
      previsao: { pergunta: '0,1 mol de elétrons deposita quanto cobre?', opcoes: ['0,1 mol', '0,05 mol'], certa: 1, porque: 'São dois elétrons por Cu²⁺: a quantidade de metal é a metade.' } },
    { trilho: 'Mesma carga', quando: 'Com seis elétrons em cada', onde: 'Em três cátodos', titulo: ['Seis elétrons rendem', 'seis, três ou dois.'], tom: 'nucleo', lugar: seis, dura: 12,
      texto: 'A mesma carga passou pelas três cubas. A prata, Ag⁺, pede um elétron por átomo: saem seis. O cobre, Cu²⁺, pede dois: saem três. O alumínio, Al³⁺, pede três: saem só dois. Por isso a conta depende sempre da semirreação, e não só da corrente.',
      gancho: 'E o ferro, precisa de corrente?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Prata', em: 'ag', d: 4, nota: 'Ag⁺ + e⁻ → Ag. Um mol de elétrons dá um mol de prata.' }, { t: 'Cobre', em: 'cu', d: 4, nota: 'Cu²⁺ + 2 e⁻ → Cu. O mol de elétrons se divide por dois.' }, { t: 'Alumínio', em: 'al', d: 4, nota: 'Al³⁺ + 3 e⁻ → Al. O mol de elétrons se divide por três.' }] },
    { trilho: 'A usina', quando: 'Dia e noite, sem parar', onde: 'Numa siderúrgica', titulo: ['Para o ferro,', 'basta carvão.'], tom: 'campo', lugar: usina, dura: 12,
      texto: 'O ferro é bem menos reativo que o alumínio, e o carbono consegue tirar o oxigênio do minério. É o que faz um alto-forno: uma torre que recebe minério, coque e calcário pelo topo e entrega ferro líquido embaixo. Funciona sem parar, por anos.',
      gancho: 'O que acontece lá dentro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Alto-forno', em: 'forno', d: 4, nota: 'A torre central. A carga sobe pela rampa e entra por cima.' }, { t: 'Regeneradores', em: 'regen', d: 4, nota: 'Esquentam o ar antes de ele ser soprado no forno.' }, { t: 'Pátio', em: 'patio', d: 4, nota: 'Por aqui chegam o minério, o coque e o calcário.' }] },
    { trilho: 'No alto-forno', quando: 'Do topo à base', onde: 'Com a parede aberta', titulo: ['Quem reduz o ferro', 'é um gás.'], tom: 'torax', lugar: forno, dura: 12,
      texto: 'O ar quente queima o coque e forma monóxido de carbono, CO. Subindo, o CO tira o oxigênio do minério: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. O ferro vai de +3 a 0, reduz, derrete e escorre. O calcário junta as impurezas na escória, que boia no metal.',
      gancho: 'Então por que não fazer igual com o alumínio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Minério e coque', em: 'min', d: 4, nota: 'Entram em camadas. O minério é a parte avermelhada.' }, { t: 'Ar quente', em: 'ar', d: 4, nota: 'Soprado pela base: queima o coque e gera o CO.' }, { t: 'CO', em: 'co', d: 4, nota: 'É o agente redutor: tira o oxigênio e oxida a CO₂.' }, { t: 'Ferro líquido', em: 'fe', d: 4, nota: 'É o gusa, com uns 4% de carbono. Dele se faz o aço.' }] },
    { trilho: 'Alumínio', quando: 'Na conta de energia', onde: 'Em duas pilhas de lingotes', titulo: ['O alumínio cobra caro.', 'Uma vez só.'], tom: 'mata', lugar: recicla, dura: 12,
      texto: 'O alumínio é tão reativo que o carbono não o reduz de forma viável. Só sai do minério por eletrólise ígnea, com muita energia elétrica. Mas, depois de pronto, basta derreter: reciclar gasta cerca de 5% da energia. Por isso vale tanto juntar latinhas.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Do minério', em: 'b', d: 4, nota: 'Al³⁺ + 3 e⁻ → Al: a corrente faz o trabalho todo.' }, { t: 'Da sucata', em: 's', d: 4, nota: 'Já é metal: não precisa reduzir de novo, só fundir.' }, { t: 'Alumínio', em: 'al', d: 4, nota: 'O lingote é igual nos dois casos. Muda o caminho.' }],
      previsao: { pergunta: 'O alumínio não sai em alto-forno porque é…', opcoes: ['muito reativo', 'muito leve'], certa: 0, porque: 'Ele segura o oxigênio com mais força que o carbono consegue tirar.' } },
  ],
  fecho: 'Corrente vezes tempo dá a carga. A carga dá os elétrons. A semirreação diz quanto metal sai.',
};
