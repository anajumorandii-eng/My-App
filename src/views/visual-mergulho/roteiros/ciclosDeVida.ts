import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, comGenes, criatura, encosta, poeira, raio3, vista } from '../pecasGenetica';
import { bosque, corrente, feixes } from '../pecasEcologia';
import { feixeDeTubos, FIO, micelio } from '../pecasFungos';
import { clamidomonas, VERDE } from '../pecasAlgas';
import { protalo } from '../pecasBotanica';
import { caixa } from '../pecasPlanta';
import { espermas } from '../pecasReproducao';
import { luaFina, NUCLEO, PLASMODIO } from '../pecasMicrobios';

const { sin, cos, PI, max } = Math;
const FOLHA: Partial<OpcoesDoTecido> = { contorno: .4, borda: '#f4ffd8', lustro: .35, relevo: .05, pinta: 'cor = pow(cor, vec3(.82)) * 1.2;' };
const DELE = '#3f9af0', DELA = '#ff9a3a';
/** Núcleo de vidro com um jogo de cromossomos por cor: um jogo é n, dois são 2n. */
const nucleo = (v: Vivo, r: number, jogos: readonly string[], em: readonly [number, number, number]) => {
  const G = v.grupoVazio({ em }); v.malha(bola(r, 44), { cor: '#e8d8ff', opaco: .13, contorno: 1.1, borda: '#ffffff', lustro: 1, relevo: .03 }, { pai: G, ordem: 8 });
  jogos.forEach((cor, j) => [[.42, .3], [.3, .24], [.2, .18]].forEach(([a, b], k) => { const ang = (k / 3 + j / 6) * PI * 2 + .5, q = r * (jogos.length > 1 ? .52 : .42), e = r * .95 / (jogos.length > 1 ? 1.35 : 1); comGenes(v, a * e, b * e, 1, cor, [], { pai: G, em: [cos(ang) * q, sin(ang) * q, .1 * sin(ang * 3)], gira: [0, .3, ang * 1.7] }, .16 * e); })); return G;
};

const roda: Lugar = v => {
  const po = poeira(v, 170, '#e0d0ff', .022); v.multidao(['#8a6ad8', '#5a8ad8', '#c87ad0'], 40, 8, 20, .5); const a = nucleo(v, .82, [DELE], [4.3, .15, 0]), b = nucleo(v, .82, [DELA], [4.3, -2.3, .1]), z = nucleo(v, 1.35, [DELE, DELA], [7.7, -1.05, 0]);
  const vai = corrente(v, bola(1, 12), { cor: '#ffd86a', luz: .5, contorno: .8, borda: '#fff', relevo: 0 }, 34, .055, (i, u) => { const y = i % 2 ? .15 : -2.3; return v3(mistura(5.1, 6.5, u), mistura(y, -1.05, u) + .12 * sin(i * 2.4), .3 + .2 * cos(i)); }, .12), volta = corrente(v, bola(1, 12), { cor: '#e07aff', luz: .5, contorno: .8, borda: '#fff', relevo: 0 }, 60, .05, (i, u) => { const c = u * PI, s = i % 2 ? 1 : -1; return v3(mistura(7.7, 4.3, u), s * (1.45 + .75 * sin(c)) * (s > 0 ? .85 : .72) - 1.05 + .06 * sin(i * 3), -.4 + .1 * cos(i)); }, .06);
  v.ponto('n', () => v3(4.3, .95, .2)); v.ponto('2n', () => v3(7.9, .15, .3)); v.ponto('fec', () => v3(5.75, -1.05, .5)); v.ponto('mei', () => v3(6.2, -2.65, .2)); return t => { po(t); vai(t); volta(t); a.rotation.y = .4 * sin(t * .5); b.rotation.y = .4 * sin(t * .5 + 2); z.rotation.y = .5 * sin(t * .4); };
};

const alga: Lugar = v => {
  const po = poeira(v, 190, '#d8fff0', .022); feixes(v, 6, 4, 7, '#d8fff0'); v.multidao(['#7ac85a', '#4aa88a', '#a8d870'], 40, 8, 20, .5); const A = clamidomonas(v, .85, { em: [4.6, -.95, .2], gira: [0, 0, .35] }), B = clamidomonas(v, .5, { em: [9.7, .1, -1.6], gira: [0, .5, -.9] }), C = clamidomonas(v, .42, { em: [2.4, .6, -2.2], gira: [0, 0, 1.2] }), Z = v.grupoVazio({ em: [7.6, -1.15, .1] });
  v.malha(new THREE.SphereGeometry(1.28, 70, 50, PI * .85, PI * 1.35), { cor: '#b8741e', mancha: '#6a3a0c', manchas: .6, relevo: .7, grao: 3, contorno: .6, borda: '#ffe0a0', lustro: .5, lado: THREE.DoubleSide }, { pai: Z }); v.casca(bola(1.12, 40), { cor: '#ffe8b8', opaco: .1, contorno: .9, borda: '#fffbe0', lustro: .8, relevo: .02 }, { pai: Z, ordem: 8 }); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; const g = v.grupoVazio({ em: [cos(a) * .5, sin(a) * .5, .25], pai: Z }); v.malha(bola(.42, 30), { ...VERDE, opaco: .92 }, { pai: g }); v.malha(bola(.15, 18), NUCLEO, { pai: g, em: [0, .05, .34] }); }
  v.ponto('adulta', () => v3(4.6, .15, .4)); v.ponto('zigoto', () => v3(7.5, .3, .3)); v.ponto('filhas', () => v3(7.2, -1.7, .9)); return t => { po(t); A.position.set(4.6 + .15 * sin(t * .8), -.95 + .12 * cos(t * 1.1), .2); A.rotation.z = .35 + .12 * sin(t * .7); B.position.y = .1 + .3 * sin(t * .5); C.position.x = 2.4 + .4 * sin(t * .4); Z.rotation.y = .18 * sin(t * .5); };
};

const animal: Lugar = v => {
  const po = poeira(v, 170, '#ffe0d8', .022); v.multidao(['#e88a90', '#d86a80', '#f0b090'], 40, 8, 20, .5); const O = v3(6.6, -1.1, -.2), R = 1.5; v.malha(bola(R, 60), { cor: '#ffc890', mancha: '#ff9a6a', manchas: .4, relevo: .1, grao: 3, contorno: .9, borda: '#fff4e0', lustro: .8, opaco: .72, denso: false }, { em: [O.x, O.y, O.z], ordem: 5 }); v.malha(bola(.45, 30), { ...NUCLEO, luz: .3 }, { em: [O.x + .3, O.y + .15, O.z + .5], ordem: 4 }); v.malha(bola(R * 1.24, 60), { cor: '#ffd8f0', opaco: .15, contorno: 1.3, borda: '#ffffff', lustro: 1, relevo: .06 }, { em: [O.x, O.y, O.z], ordem: 8 });
  const P = [[.95, 1.36], [.72, 1.55], [.5, 1.36]].map(([a], k) => v.malha(bola(.17, 22), { cor: '#e87ab0', mancha: '#a83a78', manchas: .5, contorno: 1, borda: '#fff', luz: .2, lustro: .8, relevo: .15 }, { em: [O.x + cos(a) * R * 1.12, O.y + sin(a) * R * 1.12, O.z + .25 + k * .08], ordem: 6 })); const cor = Array.from({ length: 70 }, (_, i) => raio3(i, 70)); v.muitas(bola(.21, 16), { cor: '#f0a070', mancha: '#c86a4a', manchas: .5, contorno: .8, borda: '#fff0d8', relevo: .2, lustro: .5 }, 70, (i, o) => { const d = cor[i], fora = d.z > .35 || (d.x > .1 && d.y > .1); o.position.copy(O).addScaledVector(d, R * 1.36); o.scale.setScalar(fora ? .0001 : 1); });
  const E = espermas(v, 26, .24, { luz: .35 }), poe = (t: number) => E.mover((i, p, r) => { const u = (i * .618 + t * .05) % 1, d = raio3(i, 26); d.z = Math.abs(d.z) * .6; d.x = -Math.abs(d.x) - .25; d.normalize(); const k = R * (1.42 + 2.4 * (1 - u) ** 1.2); p.copy(O).addScaledVector(d, k); p.y += .15 * sin(t + i); r.copy(d).negate(); return Math.min(1, u * 8, (1 - u) * 12 + .15); });
  v.ponto('ovulo', () => v3(6.9, -.7, 1.3)); v.ponto('polar', () => v3(7.9, .3, .4)); v.ponto('esp', () => v3(4, -.35, .5)); return t => { po(t); poe(t); P.forEach((m, i) => { m.scale.setScalar(1 + .05 * sin(t * 1.4 + i)); }); };
};

const planta: Lugar = v => {
  const Y = -3; chao(v, Y, '#4a4a24', '#222a10'); const po = poeira(v, 120, '#f4ffd0', .022); feixes(v, 6, 4, 7, '#f0ffc8'); bosque(v, 'arvore', 10, [[-1, -12], [5, -15], [11, -13]], Y); bosque(v, 'samambaia', 4, [[1.4, -4.6], [11, -5], [6.6, -7]], Y); bosque(v, 'samambaia', 5, [[4.8, -.8, 1, .6]], Y); const P = protalo(v, 2.3, { em: [8, -2, .5], gira: [-.62, -.1, .06] }); bosque(v, 'musgo-rosa', 2, [[9.7, -.4, 1, 0], [6.4, 1, .7, 2]], Y - .1, FOLHA);
  const e = corrente(v, v.proteina(1, 9, 3), { cor: '#ffd84a', mancha: '#c88a1a', manchas: .5, luz: .3, contorno: .8, borda: '#fff8d0', relevo: .3, grao: 5 }, 80, .05, (i, u) => v3(mistura(5.3 + .7 * sin(i * 2.4), 8 + .8 * sin(i * 1.7), u), mistura(-.4 + .5 * cos(i * 1.3), -1.7, u) + 1.4 * sin(u * PI) * (.5 + .5 * ((i * .37) % 1)), .4 + .5 * sin(i * 3)), .07);
  v.ponto('espo', () => v3(4.7, -.1, .2)); v.ponto('esporo', () => v3(6.7, .45, .5)); v.ponto('game', () => P.localToWorld(v3(.5, .55, .3))); return t => { po(t); e(t); };
};

const troca: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a5230', '#2a3416'); const po = poeira(v, 120, '#f4ffd0', .022); feixes(v, 6, 4, 7, '#f0ffc8'); bosque(v, 'arvore', 10, [[-1, -13], [4, -15], [8, -14]], Y); const M = v.grupoVazio({ em: [4.1, 0, .9], gira: [.2, .3, 0] }); M.add(criatura(v, 'musgo-capsula', 3, {}, FOLHA)); encosta(M, Y - .1); bosque(v, 'samambaia', 5.4, [[6.3, -1, 1, 1], [1.6, -5, .9, 3], [11.4, -5, 1, 2]], Y); bosque(v, 'pinheiro', 4.6, [[8.5, -1.3, 1, 0], [10.8, -3.6, 1.1, 2], [4.2, -6, 1.2, 4], [7.4, -7, 1.3, 1]], Y, { contorno: .15, lustro: .1, relevo: .08 }); const H = v.grupoVazio({ em: [7.6, 0, 1.2], gira: [.1, .4, 0] }); H.add(criatura(v, 'hibisco', 2.3, {}, { contorno: .4 })); encosta(H, Y);
  const p = corrente(v, bola(1, 10), { cor: '#ffd84a', luz: .4, contorno: .6, relevo: .2 }, 60, .026, (i, u) => v3(mistura(7.6, 9.6, u) + .3 * sin(i), .1 + .8 * sin(i * 2) + .3 * sin(u * 5 + i), -.4 + .5 * cos(i * 3)), .06); v.ponto('musgo', () => v3(4.1, -1.5, 1.2)); v.ponto('samam', () => v3(6, .1, -.6)); v.ponto('pinho', () => v3(8, -.55, .9)); return t => { po(t); p(t); };
};

const bolor: Lugar = v => {
  const Y = -2.75; v.malha(new THREE.CylinderGeometry(26, 26, .5, 90), { cor: '#e8c890', mancha: '#b8874a', manchas: .8, relevo: .8, grao: 1.6, contorno: .1, lustro: .08, pinta: 'float f = texture(ruido, vP * .5).r; cor *= mix(.55, 1.1, smoothstep(.36, .5, f));' }, { em: [5, Y - .25, -8] }); const po = poeira(v, 130, '#fff0d8', .022); encosta(criatura(v, 'pao-fatiado', 8.4, { em: [9.4, 0, -6.6], gira: [0, -2.3, 0] }, { contorno: .3 }), Y);
  const c = v3(6.5, -.75, .1), arco = [-1, 1].map(s => Array.from({ length: 14 }, (_, k) => { const u = k / 13; return v3(c.x + s * (3.1 - 2.35 * u), Y + (c.y - Y) * Math.pow(u, .55) + .12 * sin(u * 7), c.z + .25 * sin(u * 4 + s)); })); feixeDeTubos(v, arco, (_, u) => .12 + .34 * Math.pow(u, 3), { ...FIO, cor: '#fff0d0' }, undefined, 60, 22); const nos = Array.from({ length: 10 }, (_, i) => { const x = 1.5 + i * .95, z = -1.8 + 2.2 * ((i * .618) % 1); return { de: v3(x, Y + .05, z), para: v3(x + 1.6 * cos(i * 2.4), Y + .05, z + 1.2 * sin(i * 2.4)) }; }); micelio(v, nos, { comprido: 2, niveis: 3, filhos: 3, grossura: .035, prende: p => p.setY(max(p.y, Y + .04)) });
  const Z = v.grupoVazio({ em: [c.x, c.y, c.z] }); v.malha(bola(.92, 60), { cor: '#4a2a1a', mancha: '#1a0c08', manchas: .6, relevo: .5, grao: 3, contorno: .7, borda: '#ffc890', lustro: .8 }, { pai: Z }); const cone = new THREE.ConeGeometry(.12, .24, 7, 1), cima = v3(0, 1, 0); v.muitas(cone, { cor: '#6a3a20', mancha: '#2a140a', manchas: .5, contorno: .6, borda: '#ffd0a0', lustro: .7, relevo: .1 }, 190, (i, o) => { const d = raio3(i, 190); o.position.copy(d).multiplyScalar(.98); o.quaternion.setFromUnitVectors(cima, d); o.scale.setScalar(v.entre(.8, 1.15)); }, { pai: Z });
  const E = v3(3.7, .35, -1.4); feixeDeTubos(v, [[v3(3.5, Y, -1.3), v3(3.55, -1.4, -1.35), E]], () => .07, FIO, undefined, 40, 12); v.malha(bola(.42, 34), { cor: '#4a4238', mancha: '#1a1612', manchas: .5, opaco: .55, denso: true, contorno: .8, borda: '#fff0d0', relevo: .3 }, { em: [E.x, E.y, E.z] }); const s = corrente(v, bola(1, 10), { cor: '#3a3028', contorno: .8, borda: '#ffe8c0', relevo: .2 }, 60, .045, (i, u) => { const d = raio3(i, 60); return v3(E.x + d.x * (.3 + 1.6 * u), E.y + d.y * (.3 + u) - u * u * 1.4, E.z + d.z * (.3 + 1.4 * u)); }, .06);
  v.ponto('zigo', () => v3(6.6, .3, .8)); v.ponto('hifa', () => v3(8.5, -1.2, .4)); v.ponto('esporo', () => v3(3.9, .7, -1)); return t => { po(t); s(t); Z.rotation.y = t * .1; };
};

const malaria: Lugar = v => {
  const po = poeira(v, 170, '#ffd8d0', .022); v.multidao(['#c84848', '#a83048', '#e08a6a'], 40, 9, 22, .5); const F = -2.55; v.muitas(caixa(1, 1.1, 1, .5, 8), { cor: '#e88a7a', mancha: '#b84a58', manchas: .5, relevo: .12, contorno: .8, borda: '#ffe0d0', lustro: .7 }, 150, (i, o, c) => { const l = Math.floor(i / 25); o.position.set(-4 + (i % 25) * .92 + (l % 2) * .46, F - .5 + .15 * sin(i * 1.7), 1.6 - l * .92); c.setScalar(v.entre(.8, 1.08)); });
  const oo = ([[7.3, -1.75, .1, 1.02], [10, -2.1, -1.6, .8], [3, -2.1, -1.9, .75]] as const).map(([x, y, z, r], k) => { const G = v.grupoVazio({ em: [x, y, z] }); v.malha(bola(r, 46), { cor: '#e8d0ff', opaco: .15, contorno: 1.2, borda: '#ffffff', lustro: 1, relevo: .04 }, { pai: G, ordem: 8 }); v.muitas(luaFina(.5), PLASMODIO, 60, (i, o) => { const d = raio3(i, 60), q = Math.cbrt((i * .618) % 1) * r * .78; o.position.copy(d).multiplyScalar(q); o.rotation.set(i, i * 2, i * 3); o.scale.setScalar(r * (k ? .8 : 1)); }, { pai: G }); return G; });
  const M = v.grupoVazio({ em: [5, -.35, .5] }); v.malha(bola(.56, 40), { cor: '#ff9ac8', mancha: '#d84a90', manchas: .5, relevo: .15, grao: 3, contorno: 1, borda: '#fff0f8', lustro: .9, opaco: .85 }, { pai: M }); v.malha(bola(.2, 20), NUCLEO, { pai: M, em: [.1, .1, .45] }); const fio = luaFina(.62), m = v.muitas(fio, { cor: '#6ad8ff', luz: .35, contorno: .9, borda: '#fff', relevo: 0, lustro: .6 }, 14, () => {}), o = new THREE.Object3D(), eixo = v3(1, 0, 0);
  const nada = (t: number) => { for (let i = 0; i < 14; i++) { const u = (i * .618 + t * .06) % 1, d = raio3(i, 14); d.z = Math.abs(d.z); d.normalize(); o.position.set(5, -.35, .5).addScaledVector(d, .72 + 1.9 * (1 - u)); o.quaternion.setFromUnitVectors(eixo, d.negate()); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 10 + .2)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
  const s = corrente(v, luaFina(.42), PLASMODIO, 30, 1, (i, u) => v3(7.3 + (.7 + 2.6 * u) * cos(.4 + i * .11), -1.2 + 2 * u + .4 * sin(i * 2), .3 + sin(i) * .7), .07); v.ponto('gam', () => v3(5.05, .35, .7)); v.ponto('oo', () => v3(7.1, -1.15, .7)); v.ponto('espz', () => v3(8.6, -.05, .4)); return t => { po(t); nada(t); s(t); oo.forEach((g, i) => { g.rotation.y = t * .08 * (i % 2 ? -1 : 1); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const ciclosDeVida: Mergulho = {
  id: 'summary-biologia-ciclos-de-vida', materia: 'biologia', nome: 'Onde a meiose acontece', orgaos: ['samambaia', 'arvore', 'musgo-rosa', 'musgo-capsula', 'pinheiro', 'hibisco', 'pao-fatiado'],
  atos: [
    { trilho: 'n e 2n', quando: 'Em todo ser sexuado', onde: 'Dentro do núcleo', titulo: ['Juntar dois,', 'depois separar.'], tom: 'nucleo', lugar: roda, dura: 14,
      texto: 'Todo ciclo sexuado gira entre duas contagens. Uma célula n tem um jogo de cromossomos. A fecundação junta dois jogos e faz uma célula 2n. A meiose desfaz a conta. O que muda de um ser vivo para outro é o momento em que ela acontece.',
      gancho: 'E se só o zigoto for 2n?', planos: plano, retrato: .7,
      rotulos: [{ t: 'n: um jogo', em: 'n', d: 4, nota: 'Haploide. Cada cromossomo aparece uma vez só.' }, { t: '2n: dois jogos', em: '2n', d: 4, nota: 'Diploide. Um jogo de cada lado, formando pares.' }, { t: 'Fecundação', em: 'fec', d: 4, nota: 'Fusão de duas células n. Dobra a contagem.' }, { t: 'Meiose', em: 'mei', d: 4, nota: 'Corta a contagem pela metade: de 2n para n.' }],
      previsao: { pergunta: 'Toda meiose produz gametas?', opcoes: ['Não', 'Sim'], certa: 0, porque: 'Nos animais, sim. Nas plantas ela produz esporos, e em muitas algas e fungos ela acontece no próprio zigoto.' } },
    { trilho: 'Haplonte', quando: 'No começo da seca', onde: 'Numa poça', titulo: ['O adulto', 'vive pela metade.'], tom: 'agua', lugar: alga, dura: 14,
      texto: 'No ciclo haplonte, o organismo adulto é n. É o caso de muitas algas e fungos. Duas células se unem, e o zigoto é a única célula 2n de toda a história. Logo ele sofre meiose, chamada zigótica, e devolve ao mundo quatro células n.',
      gancho: 'E nos animais?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Alga adulta (n)', em: 'adulta', d: 4, nota: 'Chlamydomonas. Vive, come luz e se divide sendo haploide.' }, { t: 'Zigoto (2n)', em: 'zigoto', d: 4, nota: 'Parede grossa: atravessa a seca até a água voltar.' }, { t: 'Quatro células n', em: 'filhas', d: 4, nota: 'Resultado da meiose zigótica. Cada uma já é uma alga.' }] },
    { trilho: 'Diplonte', quando: 'Na ovulação', onde: 'Na tuba uterina', titulo: ['Só o gameta', 'tem metade.'], tom: 'torax', lugar: animal, dura: 14,
      texto: 'No ciclo diplonte, o dos animais, o adulto é 2n. A meiose é gamética: acontece nas gônadas e entrega direto o gameta, sem mitose no meio. No ovário, a divisão é desigual. Uma célula guarda quase todo o citoplasma, e as outras viram corpúsculos polares, que se perdem.',
      gancho: 'E quando há dois corpos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gameta feminino (n)', em: 'ovulo', d: 4, nota: 'Uma célula grande, com reserva para o começo do embrião.' }, { t: 'Corpúsculos polares', em: 'polar', d: 4, nota: 'Restos da meiose. Quase sem citoplasma, degeneram.' }, { t: 'Espermatozoides (n)', em: 'esp', d: 4, nota: 'No testículo, os quatro produtos da meiose funcionam.' }] },
    { trilho: 'Dois corpos', quando: 'O ano inteiro', onde: 'Num chão de mata', titulo: ['Uma planta', 'faz a outra.'], tom: 'mata', lugar: planta, dura: 14,
      texto: 'As plantas têm o ciclo haplodiplonte, com dois corpos que se alternam. O esporófito, 2n, faz meiose espórica e solta esporos. O esporo cresce por mitose e vira o gametófito, n. Como ele já é haploide, produz os gametas por mitose, nunca por meiose.',
      gancho: 'Qual dos dois manda?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Esporófito (2n)', em: 'espo', d: 4, nota: 'A samambaia que se vê. A meiose fica embaixo das folhas.' }, { t: 'Esporos (n)', em: 'esporo', d: 4, nota: 'Germinam sozinhos. O gameta precisa encontrar outro.' }, { t: 'Gametófito (n)', em: 'game', d: 4, nota: 'O protalo, com um centímetro. Faz gametas por mitose.' }] },
    { trilho: 'Quem domina', quando: 'Ao longo da evolução', onde: 'Do musgo à flor', titulo: ['O gametófito', 'foi encolhendo.'], tom: 'mata', lugar: troca, dura: 14,
      texto: 'No musgo, o corpo verde é o gametófito, e o esporófito vive preso a ele. Na samambaia, a relação se inverte. No pinheiro e na flor, o gametófito virou poucas células: o grão de pólen e o saco embrionário. Protegido no pólen, o gameta deixou de precisar da água.',
      gancho: 'E os fungos?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Musgo: manda o n', em: 'musgo', d: 4, nota: 'Gametófito verde e duradouro. Só a haste com cápsula é 2n.' }, { t: 'Samambaia: manda o 2n', em: 'samam', d: 4, nota: 'O gametófito ainda vive solto, mas é minúsculo.' }, { t: 'Pinheiro e flor: 2n', em: 'pinho', d: 4, nota: 'Gametófito dentro do pólen e do óvulo, protegido.' }] },
    { trilho: 'Zigósporo', quando: 'Quando falta comida', onde: 'Num pão velho', titulo: ['Um cofre', 'cheio de espinhos.'], tom: 'bancada', lugar: bolor, dura: 14,
      texto: 'O bolor do pão, Rhizopus, é n quase a vida toda. Quando duas hifas de tipos diferentes se tocam, as pontas se fundem e formam o zigósporo, a parte 2n do ciclo. Ele espera meses. Ao germinar, faz a meiose e volta a soltar esporos haploides.',
      gancho: 'E um parasita, onde cruza?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zigósporo (2n)', em: 'zigo', d: 4, nota: 'Parede escura e grossa, que resiste ao frio e à seca.' }, { t: 'Hifa (n)', em: 'hifa', d: 4, nota: 'Fio do fungo. Cada ponta veio de um micélio diferente.' }, { t: 'Esporos (n)', em: 'esporo', d: 4, nota: 'Também saem sem sexo nenhum, por mitose, quando há comida.' }] },
    { trilho: 'Malária', quando: 'Depois da picada', onde: 'No estômago do Anopheles', titulo: ['O definitivo', 'é o mosquito.'], tom: 'sangue', lugar: malaria, dura: 14,
      texto: 'Na gente, o Plasmodium só se multiplica sem sexo. Os gametas se unem no intestino do mosquito. Por isso o Anopheles é o hospedeiro definitivo: a palavra fala de reprodução sexuada, e não de gravidade.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gametas se unindo', em: 'gam', d: 4, nota: 'O feminino é redondo. Os masculinos são fios que nadam.' }, { t: 'Oocisto', em: 'oo', d: 4, nota: 'Preso à parede do intestino. A meiose vem logo depois do zigoto.' }, { t: 'Esporozoítos (n)', em: 'espz', d: 4, nota: 'Vão para a glândula salivar e entram na próxima picada.' }] },
  ],
  fecho: 'Meiose no zigoto: haplonte. Para fazer gameta: diplonte. Para fazer esporo: haplodiplonte, e o gametófito faz gametas por mitose.',
};
