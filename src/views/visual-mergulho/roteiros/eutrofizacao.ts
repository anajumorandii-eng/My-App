import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { bastonetes, bosque, cardume, corrente, espalha, feixes, lamina, NO3, O2, PO4, type Pe } from '../pecasEcologia';

const { sin, cos, PI, max } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, Y = -2.7, TOPO = 1.55;
const ALGA = { cor: '#6fae2a', mancha: '#2f6a1c', manchas: .6, relevo: .5, grao: 3, contorno: .7, borda: '#e4ffa0', lustro: .4, luz: .08 }, CLARA_NINFEIA = 'cor = pow(cor, vec3(.62)) * 1.25;';
const BOLHA = { cor: '#e6f8ff', opaco: .16, relevo: 0, contorno: 1.4, borda: '#ffffff', lustro: 1.4, afina: 2 };

/** O mesmo lago em três momentos. `verde` é quanto a superfície fechou, de 0 a 1. */
function lago(v: Vivo2, verde: number, vivo: number) {
  chao(v, Y - .1, verde > .5 ? '#4a4630' : '#8a7a50', verde > .5 ? '#22241a' : '#4c4630'); const sol = feixes(v, 12, 3, 6.4), nata = { value: verde }; sol.value = 1 - .92 * verde;
  lamina(v, TOPO + .55, verde > .5 ? '#4f7a2a' : '#8fd0d8', { em: [4, -8], tam: [44, 24], opaco: verde > .5 ? .9 : .4, onda: .05, o: { uniforms: { nata }, cabeca: 'uniform float nata;', pinta: 'float m = smoothstep(.95 - nata * .75, 1.05 - nata * .75, texture(ruido, vP * .11).r + .3 * texture(ruido, vP * .5).g); cor = mix(cor, vec3(.2, .36, .05), m); alfa = mix(alfa, .95, m);' } }).renderOrder = 1;
  const planta = { value: vivo }, C = bosque(v, 'capim-seco', 2.6, espalha(v, 60, [1, 12], [-5.5, 1.4], .55, [.6, 1.25]), Y - .05, { uniforms: { planta }, cabeca: 'uniform float planta;', pinta: 'float l = dot(cor, vec3(.4)); cor = mix(vec3(.34, .25, .12), vec3(.22, .62, .16), planta) * (.4 + 2.4 * l);' }), N = bosque(v, 'ninfeia', 9.6, [[8.2, -2.6, 1, .4], [1.6, -6, 1.02, 2]], Y - .2, { pinta: CLARA_NINFEIA + (vivo < .5 ? ' cor = mix(cor, vec3(.3, .22, .08), .6);' : '') });
  if (verde > .5) v.muitas(new THREE.IcosahedronGeometry(1, 3), ALGA, 620, (_, o) => { o.position.set(v.entre(-1, 12.5), TOPO + .5 - .35 * Math.pow(v.sorte(), 2), v.entre(-6, 1.7)); o.scale.set(v.entre(.08, .24), v.entre(.04, .1), v.entre(.08, .24)); });
  return (t: number) => { C.passo(t * 1.3); N.passo(t * .6); };
}
type Vivo2 = Parameters<Lugar>[0];
const nada = (x: number, y: number, z: number, a: number, r: number, fase: number, ritmo = .22) => (t: number, o: THREE.Object3D) => { const w = t * ritmo + fase; o.position.set(x + cos(w) * a, y + sin(t * .4 + fase) * .12, z + sin(w) * r); o.rotation.y = Math.atan2(-sin(w) * a, cos(w) * r); };

const limpo: Lugar = v => {
  const L = lago(v, 0, 1), rotas = [nada(5.3, -.4, .2, 1.9, 1, 0), nada(6.2, -1.2, -.8, 2.2, 1, 2.2), nada(4.6, .3, -1.6, 2, 1.2, 4), nada(7.4, -.1, -2.6, 2, 1, 1), nada(3.8, -1.5, -2.4, 1.7, 1, 5)], P = cardume(v, 1.45, 5, (i, t, o) => rotas[i](t, o)), bolhas = corrente(v, bola(1, 12), BOLHA, 46, .055, (i, u) => { const a = i * 2.4; return v3(2.2 + (i * .618 % 1) * 7 + .06 * sin(u * 18 + i), mistura(Y + .7, TOPO + .4, u), .8 - (i * .37 % 1) * 3 + .1 * cos(a)); }, .1), po = poeira(v, 60, '#dff4e0', .025);
  v.ponto('sol', () => v3(4.6, 1.2, -.5)); v.ponto('submersa', () => v3(5.8, Y + .8, .6)); v.ponto('o2', () => v3(7.6, -.9, .7)); return t => { po(t); L(t); P(t); bolhas(t); };
};

const chega: Lugar = v => {
  chao(v, Y, '#5e3f28', '#342012'); const f: Pe[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) f.push([-1.2 + i * 1.2 + .15 * sin(i * 3 + j), -2 - j * 1.6, .9 + .12 * sin(i * 1.7 + j), i * 2 + j]); const M = bosque(v, 'milho', 4.2, f, Y, { cor: '#7d9a3a', mancha: '#4d6a22', manchas: .5, contorno: .3 }, .05), agua = { value: 0 };
  lamina(v, Y + .2, '#4f9aa8', { em: [4, 2.1], tam: [40, 5], opaco: .88, onda: .025, o: { uniforms: { agua }, cabeca: 'uniform float agua;', pinta: 'float b = vP.z + 1.7 + .5 * sin(vP.x * .7) + (texture(ruido, vP * .3).r - .5) * .8; if (b < 0.) discard; float m = smoothstep(1.02 - agua * .5, 1.1 - agua * .5, texture(ruido, vP * .16).r + .35 * texture(ruido, vP * .6).g); cor = mix(cor, vec3(.24, .42, .06), m);' } });
  const grao = new THREE.IcosahedronGeometry(1, 2); v.muitas(grao, { cor: '#f4f2ec', relevo: .2, contorno: .5, lustro: .4 }, 260, (_, o) => { o.position.set(v.entre(1, 10.5), Y + .04, v.entre(-3.4, -.4)); o.scale.setScalar(v.entre(.025, .05)); });
  const desce = (i: number, u: number) => v3(2.2 + (i * .618 % 1) * 7 + .3 * sin(i), Y + .24 + .05 * sin(i * 3), mistura(-1.8, 2.9, u)), n = corrente(v, NO3.g, NO3.o, 24, 1.15, desce, .08), p = corrente(v, PO4.g, PO4.o, 14, 1.15, (i, u) => desce(i + 40, u), .08), po = poeira(v, 50, '#fff0c0', .03);
  v.ponto('adubo', () => v3(4, Y + .1, -.9)); v.ponto('n', () => v3(5.7, Y + .35, .8)); v.ponto('lago', () => v3(7.8, Y + .1, 2)); return t => { po(t); M.passo(t); n(t); p(t); agua.value = trecho(ciclo(t, .05, .6), .2, .7); };
};

/** Pelo microscópio: colônias em bola e fios, cada célula virando duas. */
const flor: Lugar = v => {
  const q = new THREE.Object3D(), po = poeira(v, 110, '#d8f4a0', .03), N = 240, C: { p: THREE.Vector3; k: number }[] = []; const cent = [[5.2, -.5, .2, 1.55], [8.3, .7, -1.4, 1.1], [7.9, -2.2, -.6, 1], [2.6, 1.4, -2.6, 1], [10, -1, -3, 1.2], [3, -2.6, -2, 1]]; cent.forEach(([x, y, z, r], c) => { const n = c ? 90 : N; for (let i = 0; i < n; i++) { const d = v.naEsfera(1).multiplyScalar(r * Math.cbrt((i + 1) / n)); C.push({ p: v3(x + d.x, y + d.y, z + d.z), k: (i + 1) / n }); } });
  const cel = v.muitas(bola(1, 12), { cor: '#7cc832', mancha: '#3a8a24', manchas: .6, relevo: .35, grao: 2.4, contorno: 1, borda: '#f0ffb0', lustro: .6, luz: .12 }, C.length, () => {}); cent.forEach(([x, y, z, r], i) => { if (i < 3) v.casca(bola(r * 1.18, 40), { cor: '#c8f08a', opaco: .06, relevo: .15, grao: .8, contorno: .8, borda: '#f4ffd0', afina: 2.6, mole: .12, onda: .5 }, { em: [x, y, z] }); });
  const fios = [[1.8, -1.2, 1, .25, 26], [3.4, 2, .4, -.35, 30], [6.2, -3, 1.2, .18, 28], [6.4, 2.3, -1, .1, 30]].map(([x, y, z, a, n]) => Array.from({ length: n }, (_, i) => ({ x: x + i * .21 * cos(a), y: y + i * .21 * sin(a), z, i }))).flat(), fio = v.muitas(bola(1, 11), { cor: '#4fb8a0', mancha: '#1f7a78', manchas: .5, relevo: .3, grao: 2.4, contorno: 1, borda: '#d0fff0', lustro: .6, luz: .14 }, fios.length, () => {}), n = corrente(v, NO3.g, NO3.o, 16, .9, (i, u) => { const a = i * 2.4, d = 3.4 * (1 - u) + 1; return v3(5.2 + cos(a) * d, -.5 + sin(a * 1.3) * d * .7, .8 + .8 * (1 - u)); }, .1), p = corrente(v, PO4.g, PO4.o, 12, .9, (i, u) => { const a = i * 2.4 + 1, d = 3.4 * (1 - u) + 1; return v3(5.2 + cos(a) * d, -.5 + sin(a * 1.3) * d * .7, .8 + .8 * (1 - u)); }, .1);
  v.ponto('colonia', () => v3(5.2, .9, .9)); v.ponto('fio', () => v3(7.4, -2.55, 1.2)); v.ponto('fosfato', () => v3(3.5, -.4, 1.4));
  return t => { po(t); n(t); p(t); const c = ciclo(t, .06, .66), cresce = trecho(c, .02, .7) * (1 - trecho(c, .95, 1)); C.forEach(({ p: o, k }, i) => { const nasce = trecho(cresce, k * .85 - .02, k * .85 + .08); q.position.copy(o).add(v3(sin(t * .3 + i) * .012, cos(t * .33 + i) * .012, 0)); q.rotation.set(0, 0, 0); q.scale.setScalar(max(.0001, .165 * nasce)); q.updateMatrix(); cel.setMatrixAt(i, q.matrix); }); cel.instanceMatrix.needsUpdate = true; fios.forEach(({ x, y, z, i }, j) => { const grande = i % 11 === 5; q.position.set(x, y + .12 * sin(i * .35 + t * .6), z + .1 * cos(i * .3 + t * .4)); q.scale.setScalar(grande ? .17 : .125); q.updateMatrix(); fio.setMatrixAt(j, q.matrix); }); fio.instanceMatrix.needsUpdate = true; };
};

const escuro: Lugar = v => {
  const L = lago(v, 1, .15), rotas = [nada(5.4, -.3, .2, 1.8, 1, 1), nada(6.8, -1.2, -1, 2, 1, 3.4), nada(4.2, -.9, -2, 1.8, 1, 5)], P = cardume(v, 1.45, 3, (i, t, o) => rotas[i](t * .8, o)), caem = corrente(v, new THREE.IcosahedronGeometry(1, 3), { ...ALGA, cor: '#7a8a34', mancha: '#4a4a1c' }, 50, .06, (i, u) => v3(1.8 + (i * .618 % 1) * 8 + .2 * sin(u * 6 + i), mistura(TOPO + .3, Y, u), 1.2 - (i * .37 % 1) * 3), .045), po = poeira(v, 130, '#a8b868', .03);
  v.ponto('tapete', () => v3(5.2, TOPO + .25, .6)); v.ponto('morta', () => v3(5.8, Y + .8, .6)); v.ponto('chuva', () => v3(7.8, -.7, .6)); return t => { po(t); L(t); P(t); caem(t); };
};

const banquete: Lugar = v => {
  const fundo = new THREE.PlaneGeometry(40, 20, 120, 70); fundo.rotateX(-PI / 2); v.malha(fundo, { cor: '#4c4a26', mancha: '#1f2010', manchas: .9, relevo: 1, grao: .7, contorno: .15, lustro: .2 }, { em: [4, Y - .15, -5] }); const resto = v.muitas(new THREE.IcosahedronGeometry(1, 4), { cor: '#8a8a3a', mancha: '#4f4a1e', manchas: .7, relevo: .9, grao: 1.3, contorno: .35, borda: '#e0e09a', lustro: .15 }, 150, (_, o) => { o.position.set(v.entre(-1, 12), Y + v.entre(-.1, .3), v.entre(-6, 2)); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); o.scale.set(v.entre(.2, .5), v.entre(.12, .3), v.entre(.2, .45)); }); void resto;
  const B = Array.from({ length: 230 }, (_, i) => ({ p: v3(v.entre(1.4, 10.4), Y + .45 + Math.pow(v.sorte(), 2) * 3.4, v.entre(-3, 2)), a: v.entre(0, 6), i })), q = new THREE.Object3D(), bac = bastonetes(v, B.length, '#ffae5a', '#d4622a', () => {}, { luz: .22 }), ar = corrente(v, O2.g, O2.o, 40, 1.2, (i, u) => { const b = B[i * 4].p; return v3(b.x + 1.4 * cos(i) * (1 - u), mistura(2.4, b.y, u), b.z + .3); }, .09), sai = corrente(v, bola(1, 10), { ...BOLHA, cor: '#c8d0d8' }, 40, .05, (i, u) => { const b = B[i * 5 + 1].p; return v3(b.x + .1 * sin(u * 12 + i), mistura(b.y, 2.4, u), b.z); }, .08), caem = corrente(v, new THREE.IcosahedronGeometry(1, 3), { ...ALGA, cor: '#7a8a34', mancha: '#4a4a1c' }, 26, .13, (i, u) => v3(1.8 + (i * .618 % 1) * 8, mistura(2.5, Y + .2, u), 1 - (i * .37 % 1) * 3), .05), po = poeira(v, 90, '#c8c088', .03);
  v.ponto('bac', () => v3(6.3, -1.35, 1)); v.ponto('resto', () => v3(4, Y + .2, 1.2)); v.ponto('o2', () => v3(7.6, .55, .6));
  return t => { po(t); const c = ciclo(t, .055, .55), k = trecho(c, .05, .6) * (1 - trecho(c, .94, 1)); ar(t, 1 - .8 * trecho(k, .5, 1)); sai(t, .3 + .7 * k); caem(t); B.forEach(({ p, a }, i) => { q.position.copy(p).add(v3(sin(t * .5 + i) * .1, cos(t * .45 + i) * .1, 0)); q.rotation.set(a, a * 2 + t * .15, a); q.scale.setScalar(max(.0001, .75 * trecho(k, i / 230 * .8, i / 230 * .8 + .2))); q.updateMatrix(); bac.setMatrixAt(i, q.matrix); }); bac.instanceMatrix.needsUpdate = true; };
};

const anoxia: Lugar = v => {
  const L = lago(v, .85, 0), X = [[4.5, .85, .5, .4], [6.6, .95, -.4, 2.6], [8.3, .8, .2, 4], [3, .9, -2, 1], [5.6, 1, -2.4, 5], [9.6, .95, -2, 3]], P = cardume(v, 1.55, 6, (i, t, o) => { const [x, y, z, a] = X[i]; o.position.set(x + .08 * sin(t * .3 + i), y + .05 * sin(t * .7 + i * 2), z); o.rotation.order = 'YXZ'; o.rotation.set(.12 * sin(i * 3), a, PI * .92 + .12 * sin(t * .5 + i)); }, { forma: undefined, pinta: 'cor = mix(cor, vec3(dot(cor, vec3(.33))) * vec3(1., .95, .8), .65);' }), rotas = nada(6, -1.5, .4, .6, .3, 0, .1), F = cardume(v, 1.45, 1, (_, t, o) => { rotas(t, o); o.rotation.x = -.6; }), fundo = v.muitas(new THREE.IcosahedronGeometry(1, 3), { cor: '#3a3420', mancha: '#191710', manchas: .7, relevo: .9, grao: 1.4, contorno: .3 }, 180, (_, o) => { o.position.set(v.entre(0, 12), Y + v.entre(-.1, .12), v.entre(-4, 1.8)); o.scale.set(v.entre(.12, .34), v.entre(.06, .16), v.entre(.12, .3)); }), gas = corrente(v, bola(1, 12), { ...BOLHA, cor: '#e8e0b0' }, 26, .07, (i, u) => v3(2 + (i * .618 % 1) * 7.5 + .08 * sin(u * 14 + i), mistura(Y, TOPO + .3, u), 1 - (i * .37 % 1) * 2.6), .09), po = poeira(v, 120, '#a8a068', .03); void fundo;
  v.ponto('mortos', () => v3(4.5, 1.1, .6)); v.ponto('ultimo', () => v3(6, -1.2, .5)); v.ponto('gas', () => v3(8.1, -1.7, .7)); return t => { po(t); L(t * .3); P(t); F(t); gas(t); };
};

const margem: Lugar = v => {
  chao(v, Y, '#5a4a2c', '#34281a'); const f: Pe[] = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) f.push([-1.2 + i * 1.2 + .15 * sin(i * 3 + j), -6.5 - j * 1.6, .9 + .12 * sin(i * 1.7 + j), i * 2 + j]); const M = bosque(v, 'milho', 4.2, f, Y, { cor: '#8aa63e', mancha: '#5a7a28', manchas: .5, contorno: .3 }, .05), A = bosque(v, 'arvore', 5.4, [[1.6, -2.4, 1, 0], [4, -1.9, .95, 2], [6.3, -2.5, 1.05, 4], [8.6, -1.9, .95, 1], [10.8, -2.6, 1, 3], [5.2, -3.9, 1, 5], [7.8, -4, .95, 2.6], [2.8, -4, 1, 1.4]], Y, {}, .09), S = bosque(v, 'samambaia', 1.5, espalha(v, 26, [.5, 11.5], [-2.2, .1], .75, [.7, 1.15]), Y, { contorno: .3 }), C = bosque(v, 'capim-seco', 1.6, espalha(v, 50, [0, 12], [-1.6, .3], .5, [.6, 1]), Y, {}, 0, () => '#a6c65c');
  lamina(v, Y + .2, '#3f98a8', { em: [4, 2.6], tam: [40, 5], opaco: .82, onda: .025, o: { pinta: 'float b = vP.z + 2. + .4 * sin(vP.x * .8) + (texture(ruido, vP * .3).r - .5) * .7; if (b < 0.) discard;' } }); const para = (i: number, u: number) => { const x = 1.6 + (i * .618 % 1) * 8, fica = i % 6 ? .55 + .2 * (i * .37 % 1) : 1; return v3(x, Y + .25, mistura(-5.6, 2.6, u * fica)); }, n = corrente(v, NO3.g, NO3.o, 40, 1, para, .06), p = corrente(v, PO4.g, PO4.o, 20, 1, (i, u) => para(i + 41, u), .06), N = bosque(v, 'ninfeia', 2.6, [[8.2, 2, .8, 1]], Y - .72, { pinta: CLARA_NINFEIA }), po = poeira(v, 50, '#fff2c0', .03);
  v.ponto('mata', () => v3(4.2, .1, -1.6)); v.ponto('retem', () => v3(6.4, Y + .4, -.7)); v.ponto('limpo', () => v3(7.2, Y + .15, 1.8)); return t => { po(t); M.passo(t); A.passo(t); S.passo(t); C.passo(t); N.passo(t * .4); n(t); p(t); };
};

export const eutrofizacao: Mergulho = {
  id: 'bio-ecologia-eutrofizacao', materia: 'biologia', nome: 'O lago que comeu demais', orgaos: ['ninfeia', 'capim-seco', 'peixe', 'milho', 'arvore', 'samambaia'],
  atos: [
    { trilho: 'Lago limpo', quando: 'Antes do adubo', onde: 'Debaixo da água', titulo: ['A luz chega', 'até o fundo.'], tom: 'agua', lugar: limpo, dura: 13,
      texto: 'A água é clara porque há poucas algas. E há poucas algas porque faltam nitrogênio e fósforo, os nutrientes que limitam o crescimento delas. Com luz no fundo, as plantas submersas fazem fotossíntese e soltam oxigênio na água. Os peixes respiram esse oxigênio.',
      gancho: 'E se o alimento sobrar?', planos: vista(17, 13.6, 11.6, [5, -.8, 0]), retrato: .78,
      rotulos: [{ t: 'Luz do Sol', em: 'sol', d: 4.8, nota: 'Atravessa a água limpa. É a energia de tudo o que vive aqui.' }, { t: 'Plantas submersas', em: 'submersa', d: 4.4, nota: 'Produtoras do fundo: dão oxigênio, alimento e abrigo.' }, { t: 'O₂ dissolvido', em: 'o2', d: 4.4, nota: 'Vem da fotossíntese e do contato da água com o ar.' }] },
    { trilho: 'Nutrientes', quando: 'Depois da chuva', onde: 'Entre a lavoura e o lago', titulo: ['O adubo', 'não ficou na roça.'], tom: 'campo', lugar: chega, dura: 13,
      texto: 'A chuva lava o adubo que o milho não absorveu e leva nitrato e fosfato para o lago. O esgoto e os detergentes levam os mesmos nutrientes. Eutrofização quer dizer isso: água bem nutrida demais. O adubo não envenena ninguém; ele alimenta quem estava com fome.',
      gancho: 'Quem estava com fome?', planos: vista(17, 13.8, 11.8, [5, -1.2, 0]), retrato: .78,
      rotulos: [{ t: 'Adubo solto', em: 'adubo', d: 4.8, nota: 'Fonte difusa: vem da lavoura inteira, não de um cano só.' }, { t: 'Nitrato e fosfato', em: 'n', d: 4.6, nota: 'O azul tem nitrogênio no centro; o laranja tem fósforo.' }, { t: 'Lago', em: 'lago', d: 4.6, nota: 'Água parada acumula nutriente. No rio corrente ele se dilui mais.' }] },
    { trilho: 'Floração', quando: 'Em poucos dias', onde: 'Numa gota da superfície', titulo: ['Uma vira duas,', 'duas viram quatro.'], tom: 'linfa', lugar: flor, dura: 14,
      texto: 'Com nitrogênio e fósforo de sobra, algas e cianobactérias se dividem sem parar. Em dias a população multiplica e a água fica verde: é a floração. Algumas cianobactérias ainda soltam toxinas que atacam o fígado e os nervos de quem bebe essa água.',
      gancho: 'E embaixo desse verde?', planos: vista(16, 12.8, 10.8, [5, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Colônia crescendo', em: 'colonia', d: 4, nota: 'Células presas por uma gelatina. Boiam e ficam com a melhor luz.' }, { t: 'Cianobactéria em fio', em: 'fio', d: 3.8, nota: 'As células maiores fixam N₂ do ar. Por isso o fósforo costuma ser o limite.' }, { t: 'Nutriente chegando', em: 'fosfato', d: 4, nota: 'Fosfato entra no DNA, no ATP e na membrana de cada célula nova.' }] },
    { trilho: 'Escuridão', quando: 'Duas semanas depois', onde: 'Debaixo do tapete', titulo: ['A água', 'apagou a luz.'], tom: 'linfa', lugar: escuro, dura: 13,
      texto: 'O tapete de algas cobre o lago e a luz não passa. No fundo, as plantas submersas param de fazer fotossíntese e morrem. As algas também vivem pouco: as de baixo ficam sem luz, morrem e afundam. O lago está cheio de matéria orgânica morta.',
      gancho: 'Quem vai comer tudo isso?', planos: vista(17, 13.6, 11.6, [5, -.8, 0]), retrato: .78,
      rotulos: [{ t: 'Tapete de algas', em: 'tapete', d: 4.6, nota: 'Vivas, as de cima ainda produzem O₂. Boa parte dele escapa para o ar.' }, { t: 'Planta sem luz', em: 'morta', d: 4.4, nota: 'Sem fotossíntese no fundo, acaba o oxigênio que nascia ali.' }, { t: 'Algas mortas', em: 'chuva', d: 4.2, nota: 'Afundam aos montes. Viram alimento para os decompositores.' }] },
    { trilho: 'Decomposição', quando: 'Logo em seguida', onde: 'No fundo do lago', titulo: ['O banquete', 'gasta o ar.'], tom: 'bancada', lugar: banquete, dura: 14,
      texto: 'Bactérias aeróbias atacam a matéria morta e se multiplicam. Para comer, elas respiram, e respirar gasta O₂. A demanda bioquímica de oxigênio, a DBO, dispara. O oxigênio some mais rápido do que o ar consegue repor. Este é o elo que mais se esquece na prova.',
      gancho: 'O que sobra para os peixes?', planos: vista(15.5, 12.4, 10.4, [5, -1, 0]), retrato: .78,
      rotulos: [{ t: 'Bactérias aeróbias', em: 'bac', d: 3.8, nota: 'Cada célula nova é mais uma a gastar oxigênio.' }, { t: 'Matéria morta', em: 'resto', d: 3.8, nota: 'Algas e plantas acumuladas. Quanto mais, maior a DBO.' }, { t: 'O₂ sumindo', em: 'o2', d: 4, nota: 'Primeiro cai no fundo, onde a decomposição é mais forte e o ar não chega.' }],
      previsao: { pergunta: 'Quem gasta a maior parte do O₂?', opcoes: ['As bactérias decompositoras', 'As algas vivas'], certa: 0, porque: 'Alga viva respira, mas também produz O₂. Quem derruba o oxigênio é a decomposição.' } },
    { trilho: 'Sem oxigênio', quando: 'Numa madrugada quente', onde: 'No mesmo lago', titulo: ['Morreram', 'de falta de ar.'], tom: 'linfa', lugar: anoxia, dura: 13,
      texto: 'Sem oxigênio, os peixes morrem asfixiados. De madrugada é pior: não há fotossíntese e todos respiram. A água quente ainda dissolve menos gás. Agora só bactérias anaeróbias crescem, e elas soltam metano e gás sulfídrico, com cheiro de ovo podre.',
      gancho: 'Tem volta?', planos: vista(17, 13.6, 11.6, [5, -.8, 0]), retrato: .78,
      rotulos: [{ t: 'Peixes mortos', em: 'mortos', d: 4.2, nota: 'A causa é a asfixia, no fim da cadeia, e não o adubo em si.' }, { t: 'Último a resistir', em: 'ultimo', d: 4, nota: 'Vai para a superfície, onde a água encosta no ar e ainda há algum O₂.' }, { t: 'Gases do fundo', em: 'gas', d: 4, nota: 'Metano e gás sulfídrico: sinal de decomposição sem oxigênio.' }] },
    { trilho: 'Prevenção', quando: 'Anos depois', onde: 'Na margem replantada', titulo: ['Uma faixa de mata', 'no caminho.'], tom: 'campo', lugar: margem, dura: 14,
      texto: 'A saída é cortar o nutriente antes do lago. A mata ciliar segura solo, nitrato e fosfato nas raízes. Adubar na dose certa e tratar o esgoto até a etapa terciária, que tira N e P, completam o serviço.',
      gancho: '', planos: vista(17, 13.8, 11.8, [5, -1.1, 0]), retrato: .78,
      rotulos: [{ t: 'Mata ciliar', em: 'mata', d: 5, nota: 'Protege como o cílio protege o olho. É exigida pelo Código Florestal.' }, { t: 'Nutriente retido', em: 'retem', d: 4.4, nota: 'A maior parte para aqui e vira folha, em vez de virar alga.' }, { t: 'Água clara', em: 'limpo', d: 4.4, nota: 'A luz volta ao fundo. Um lago muito carregado leva anos para se recuperar.' }],
      previsao: { pergunta: 'O que resolve a causa do problema?', opcoes: ['Reduzir N e P que chegam', 'Repor peixes no lago'], certa: 0, porque: 'Enquanto o nutriente chegar, a floração volta e o oxigênio cai de novo.' } },
  ],
  fecho: 'Nutriente demais, alga demais, matéria morta demais. A decomposição gasta o oxigênio e os peixes asfixiam.',
};
