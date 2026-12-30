import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { AGUINHA } from '../pecasMembrana';
import { ATOMO, molecula, MOLECULA, NEUTRON, nucleoAtomico, nuvem, PROTON, vidro } from '../pecasQuimica';
import { balanca, FORMULA, letreiros, monte } from '../pecasMedida';

const { sin, cos, PI, sqrt } = Math, AGUA: OpcoesDoTecido = { cor: '#5ac0f0', opaco: .34, contorno: 1, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, SAL: OpcoesDoTecido = { cor: '#ffffff', mancha: '#dfe8f4', manchas: .3, contorno: .7, borda: '#ffffff', lustro: 1.4, relevo: .02 };
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const isotopos: Lugar = v => {
  const po = poeira(v, 150, '#e0e8ff', .016), L = [[4.3, .05, 18], [6.15, .05, 18], [8, .05, 18], [6.15, -1.95, 20]] as const, N = L.map(([x, y, n], i) => { nuvem(v, .82, '#3fd060', { em: [x, y, 0] }, i === 3 ? .4 : .24); return nucleoAtomico(v, 17, n, .115, { em: [x, y, 0] }, 20); }); letreiros(v, [['Cl-35', 4.3, -.95, .3], ['Cl-35', 6.15, -.95, .3], ['Cl-35', 8, -.95, .3], ['Cl-37', 7.45, -1.95, .3]], .26, '#ffffff', {}, 4); letreiros(v, [['média 35,5 u', 4.7, -1.62, .2]], .34, '#ffe08a', {}, 7);
  v.muitas(bola(.115, 20), PROTON, 1, (_, o) => o.position.set(4.0, -2.2, .2)); v.muitas(bola(.115, 20), NEUTRON, 1, (_, o) => o.position.set(4.0, -2.62, .2)); letreiros(v, [['17 prótons', 4.75, -2.2, .2], ['18 ou 20 nêutrons', 4.98, -2.62, .2]], .19, '#ffffff', {}, 9); v.ponto('leve', () => v3(4.3, .55, .3)); v.ponto('pesado', () => v3(6.0, -1.5, .4)); v.ponto('media', () => v3(4.1, -1.5, .2)); return t => { po(t); N.forEach((g, i) => { g.rotation.set(t * .25 + i, t * .32 + i * 2, 0); g.position.y = L[i][1] + .04 * sin(t * .9 + i); }); };
};

const umMol: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), X = 4.55, R = .36, H = 2.9; vidro(v, [[.01, .12], [R * .9, .12], [R, .2], [R, H], [R + .06, H + .05]], { em: [X, Y, 0] }); v.malha(new THREE.CylinderGeometry(.62, .68, .12, 60), { cor: '#d8ecff', opaco: .3, contorno: 1.1, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [X, Y + .06, 0] }); v.malha(new THREE.CylinderGeometry(R * .95, R * .9, 1.55, 60), AGUA, { em: [X, Y + .94, 0], ordem: 5 }); v.muitas(new THREE.BoxGeometry(1, .012, .012), { cor: '#ffffff', luz: .6, contorno: 0, relevo: 0 }, 21, (i, o) => { o.position.set(X + .12, Y + .2 + i * .125, R + .015); o.scale.x = i % 5 ? .14 : .26; }); letreiros(v, [['18 mL', X - .85, Y + 1.72, .2]], .24, '#ffffff', {}, 3.4);
  const C = v3(7.05, -.75, 0), RL = 1.42, n = 420, A = Array.from({ length: n }, () => ({ p: v.naEsfera(1).multiplyScalar(RL * .93 * Math.cbrt(v.sorte())), e: v.naEsfera(1), f: v.entre(0, 6) })), m = v.muitas(AGUINHA.g(), { ...AGUINHA.cor, contorno: .9, borda: '#ffffff', lustro: .9, relevo: 0 }, n, () => {}), o = new THREE.Object3D(); v.malha(bola(RL, 70), { cor: '#8adcff', opaco: .1, contorno: 1.3, borda: '#ffffff', lustro: 2, relevo: 0 }, { em: [C.x, C.y, C.z], ordem: 12 }); v.malha(new THREE.TorusGeometry(RL * 1.01, .045, 14, 140), { cor: '#c8a060', mancha: '#a07838', contorno: .6, borda: '#fff0c0', lustro: 1.5, relevo: .01 }, { em: [C.x, C.y, C.z] }); v.malha(bola(.09, 24), { cor: '#ffffff', luz: .6, contorno: .5, opaco: .6, relevo: 0 }, { em: [X, Y + 1.1, R] }); for (const s of [1, -1]) v.tubo([v3(X + .06, Y + 1.1 + s * .07, R), v3(X + 1.0, mistura(Y + 1.1, C.y + s * RL * .9, .55), .2), v3(C.x - .35, C.y + s * RL * .98, 0)], .008, { cor: '#ffffff', luz: .6, opaco: .5, contorno: 0, relevo: 0 }, {}, 30, 6);
  letreiros(v, [['6,02 × 10²³', C.x, -2.55, .5]], .36, '#ffe08a', {}, 6); v.ponto('gole', () => v3(X, Y + 1.5, .4)); v.ponto('mol', () => v3(C.x + .7, C.y - .5, 1)); return t => { po(t); A.forEach((q, i) => { o.position.copy(C).add(q.p).addScaledVector(q.e, .07 * sin(t * .9 + q.f)); o.rotation.set(q.f + t * .5, q.f * 2 + t * .4, 0); o.scale.setScalar(1.05); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

const montes: Lugar = v => {
  const Y = -2.7; chao(v, Y, '#4a3626', '#22160e'); const po = poeira(v, 120, '#ffe8c8', .018), prato = (x: number, z: number, r: number) => vidro(v, [[.01, .03], [r * .7, .05], [r, .16], [r + .03, .17]], { em: [x, Y, z] }, { opaco: .14 }), k = .0026, cubo = caixa(1, 1, 1, .2, 4);
  prato(4.15, .3, .5); v.malha(bola(1, 50), { ...AGUA, opaco: .5 }, { em: [4.15, Y + .09, .3], escala: [.4, .13, .4], ordem: 6 }); prato(5.3, .5, .56); monte(v, 45 * k, cubo, .055, 260, SAL, { em: [5.3, Y + .06, .5] }); prato(6.4, .3, .42); const fe = Math.cbrt(7.1 * k); v.malha(caixa(fe, fe, fe, .12, 20), { cor: '#a8b0bc', mancha: '#7a8290', manchas: .4, grao: 3, contorno: .5, borda: '#ffffff', lustro: 1.6, relevo: .03 }, { em: [6.4, Y + .07 + fe / 2, .3], gira: [0, .6, 0] }); prato(7.6, 0, .9); monte(v, 400 * k, cubo, .06, 900, { ...SAL, cor: '#fffaf0', mancha: '#f0e4cc' }, { em: [7.6, Y + .06, 0] });
  letreiros(v, [['18 g', 4.15, Y + .82, .4], ['58,5 g', 5.3, Y + 1.15, .5], ['56 g', 6.4, Y + .95, .4], ['342 g', 7.6, Y + 1.35, .2]], .27, '#ffe08a', {}, 4); letreiros(v, [['1 mol de cada', 6.1, -.2, -.3]], .4, '#ffffff', {}, 7); v.ponto('agua', () => v3(4.15, Y + .15, .7)); v.ponto('sal', () => v3(5.3, Y + .3, .9)); v.ponto('ferro', () => v3(6.4, Y + .2, .6)); v.ponto('acucar', () => v3(7.9, Y + .5, .8)); return t => { po(t); };
};

const massaMolar: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#3a2a4a', '#181024'); const po = poeira(v, 120, '#e8d8ff', .018), B = balanca(v, 3.25, { em: [6.2, Y, -.1] }), [at, el] = FORMULA.H2SO4, M = v.malha(molecula(at, el, .8, 30), MOLECULA, { em: [0, .42, 0], pai: B.prato[0], escala: .52 }); v.muitas(bola(.115, 30), { ...ATOMO, cor: '#ffffff', luz: .04 }, 7, (i, o, c) => { const s = i < 2 ? .62 : i === 2 ? 1.12 : .85; c.set(i < 2 ? '#f4f6fa' : i === 2 ? '#ffd23a' : '#f2442f'); const a = i * PI * 2 / 6; o.position.set(i === 2 ? 0 : cos(a) * .3, .16 + (i === 2 ? .08 : 0), i === 2 ? 0 : sin(a) * .22); o.scale.setScalar(s * 1.2); }, { pai: B.prato[1] });
  letreiros(v, [['H₂SO₄ = 98', 4.75, .55, .3]], .28, '#ffe08a', {}, 5.5); letreiros(v, [['2×1 + 32 + 4×16', 6.2, -2.55, 1.2]], .28, '#ffffff', {}, 7); v.ponto('mol', () => B.prato[0].localToWorld(v3(0, .6, .2))); v.ponto('at', () => B.prato[1].localToWorld(v3(0, .35, .2))); v.ponto('s', () => B.prato[1].localToWorld(v3(.25, .1, .3))); return t => { po(t); const u = ciclo(t, 11, .8); B.pesa(.16 * Math.exp(-u * 7) * cos(u * 34)); M.rotation.y = t * .5; };
};

const volume: Lugar = v => {
  const Y = -2.8; chao(v, Y, '#5a3a24', '#26160c'); const po = poeira(v, 120, '#ffe0b8', .018), L = 1.72, X = 4.55, C = v3(X, Y + L / 2 + .01, .1), arest = new THREE.BoxGeometry(L, L, L); v.malha(arest, { cor: '#c8ecff', opaco: .09, contorno: .6, borda: '#ffffff', lustro: 1.6, relevo: 0, lado: THREE.DoubleSide }, { em: [C.x, C.y, C.z], gira: [0, .35, 0], ordem: 13 }); const G = v.grupoVazio({ em: [C.x, C.y, C.z], gira: [0, .35, 0] }); for (const a of [0, 1, 2]) for (const s of [1, -1]) for (const q of [1, -1]) { const g = new THREE.CylinderGeometry(.018, .018, L, 10); if (a === 0) g.rotateZ(PI / 2); if (a === 2) g.rotateX(PI / 2); const h = L / 2; v.malha(g, { cor: '#e8f6ff', luz: .3, contorno: .6, relevo: 0 }, { em: a === 0 ? [0, s * h, q * h] : a === 1 ? [s * h, 0, q * h] : [s * h, q * h, 0], pai: G }); }
  const n = 34, vai = (x: number) => { const m = ((x % 2) + 2) % 2; return (m > 1 ? 2 - m : m) - .5; }, A = Array.from({ length: n }, () => ({ a: [v.entre(0, 2), v.entre(0, 2), v.entre(0, 2)], w: [v.entre(.15, .4), v.entre(.15, .4), v.entre(.15, .4)] })), m = v.muitas(molecula(FORMULA.N2[0], FORMULA.N2[1], .7, 14), MOLECULA, n, () => {}, { pai: G }), o = new THREE.Object3D();
  const D = 1.46, bolas = [[6.6, 0, .2, .4], [8.02, 0, .15, 2], [7.3, 1, .15, 4]].map(([x, h, z, g]) => criatura(v, 'basquete', D * sqrt(3), { em: [x, Y + D / 2 + h * D * .86, z], gira: [g, g * 1.7, .4] }, { contorno: .4, borda: '#ffe8c8', lustro: .6, relevo: .05, grao: 14 })); void bolas; letreiros(v, [['22,4 L', X, Y + L + .42, .1]], .38, '#ffe08a', {}, 4); v.ponto('cubo', () => v3(X + .5, Y + .7, 1)); v.ponto('bola', () => v3(6.6, Y + 1, .9)); v.ponto('gas', () => v3(X - .4, Y + 1.35, .8));
  return t => { po(t); A.forEach((q, i) => { o.position.set(vai(q.a[0] + t * q.w[0]), vai(q.a[1] + t * q.w[1]), vai(q.a[2] + t * q.w[2])).multiplyScalar(L * .84); o.rotation.set(t + i, t * 1.3 + i, 0); o.scale.setScalar(.27); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

const noventa: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), MAD: OpcoesDoTecido = { cor: '#b07a4a', mancha: '#7a4e2a', manchas: .6, grao: 2.4, relevo: .05, contorno: .4, borda: '#ffe0b0', lustro: .4 }; for (const y of [.16, 1.35]) v.malha(caixa(4.5, .16, .8, .2, 24), MAD, { em: [6.15, Y + y, 0] }); for (const s of [1, -1]) v.malha(caixa(.16, 1.5, .8, .2, 14), MAD, { em: [6.15 + s * 2.2, Y + .75, 0] });
  const L = Array.from({ length: 5 }, (_, i) => { const x = 4.45 + i * .85, g = v.grupoVazio({ em: [x, Y + .3, 0] }); vidro(v, [...Array.from({ length: 12 }, (_, k) => { const a = k / 11 * PI / 2; return [Math.max(.001, sin(a) * .26), .26 - cos(a) * .26] as const; }), [.26, 2.1], [.31, 2.14]], { pai: g }); const q = v.malha(new THREE.LatheGeometry([...Array.from({ length: 12 }, (_, k) => { const a = k / 11 * PI / 2; return new THREE.Vector2(Math.max(.001, sin(a) * .24), .26 - cos(a) * .24); }), new THREE.Vector2(.24, 1.55), new THREE.Vector2(.001, 1.55)], 44), { ...AGUA, opaco: .5 }, { pai: g, ordem: 5 }); return { q, x }; });
  letreiros(v, L.map(({ x }) => ['18 g', x, Y + 2.72, .1] as const), .22, '#ffffff', {}, 3); letreiros(v, [['90 g = 5 mol', 6.0, .42, 0]], .4, '#ffe08a', {}, 6); v.ponto('tubo', () => v3(L[0].x, Y + 1.7, .3)); v.ponto('num', () => v3(L[2].x, Y + 1.75, .3)); v.ponto('vol', () => v3(L[4].x, Y + 1.7, .3)); return t => { po(t); const u = ciclo(t, 11, .8); L.forEach(({ q }, i) => { q.scale.y = Math.max(.08, suave(trecho(u, i * .08, .1 + i * .08))); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const massaEMol: Mergulho = {
  id: 'summary-quimica-massa-atomica-mol-e-massa-molar', materia: 'quimica', orgaos: ['balanca', 'basquete'], nome: 'Contar o que é pequeno demais para contar',
  atos: [
    { trilho: 'Massa atômica', quando: 'Num punhado de cloro', onde: 'Entre quatro átomos', titulo: ['Um número', 'que é média.'], tom: 'nucleo', lugar: isotopos, dura: 12,
      texto: 'De cada quatro átomos de cloro, cerca de três têm massa 35 e um tem massa 37. São isótopos: mesmos 17 prótons, nêutrons diferentes. A tabela traz a média ponderada, 35,5 u. Nenhum átomo de cloro pesa isso: é o valor médio da mistura natural.',
      gancho: 'E como pesar tantos átomos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cloro-35', em: 'leve', d: 4, nota: 'Cerca de 76% do cloro da natureza é assim.' }, { t: 'Cloro-37', em: 'pesado', d: 4, nota: 'Tem dois nêutrons a mais, e a mesma química.' }, { t: 'Média ponderada', em: 'media', d: 4, nota: '(3 × 35 + 1 × 37) ÷ 4 = 35,5. É conta de proporção.' }] },
    { trilho: 'O mol', quando: 'Em 18 g de água', onde: 'Numa proveta', titulo: ['Um gole,', 'um número absurdo.'], tom: 'profundo', lugar: umMol, dura: 13,
      texto: 'Dúzia são 12 coisas. Mol são 6,02 × 10²³ coisas: o número de Avogadro. Em 18 mL de água, pouco mais que uma colher de sopa, já existe um mol de moléculas. É assim que a química conta átomos: em vez de contar um a um, ela pesa.',
      gancho: 'Um mol pesa sempre igual?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Um mol de água', em: 'gole', d: 4, nota: '18 mL de água líquida têm massa de 18 gramas.' }, { t: 'Moléculas', em: 'mol', d: 4, nota: 'Aqui há algumas centenas. Na proveta, 6,02 × 10²³.' }] },
    { trilho: 'Mesma conta', quando: 'Com um mol de cada', onde: 'Sobre a bancada', titulo: ['Número igual,', 'massa diferente.'], tom: 'bancada', lugar: montes, dura: 12,
      texto: 'Nos quatro pratos há o mesmo número de partículas: um mol. O que muda é a massa de cada uma. Uma dúzia de ovos e uma dúzia de melancias são doze, mas não pesam igual. Aqui os montes estão em escala: o açúcar tem as moléculas maiores.',
      gancho: 'De onde sai esse valor?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Água', em: 'agua', d: 4, nota: 'H₂O: 18 g por mol, pouco mais que uma colher.' }, { t: 'Sal de cozinha', em: 'sal', d: 4, nota: 'NaCl: 23 + 35,5 = 58,5 g em um mol de sal.' }, { t: 'Ferro', em: 'ferro', d: 4, nota: 'Fe: 56 g por mol, num cubo de menos de 2 cm.' }, { t: 'Açúcar', em: 'acucar', d: 4, nota: 'C₁₂H₂₂O₁₁: 342 g em um mol. São 45 átomos por molécula.' }] },
    { trilho: 'Massa molar', quando: 'Ao somar os átomos', onde: 'No ácido sulfúrico', titulo: ['Some tudo,', 'com os índices.'], tom: 'nervo', lugar: massaMolar, dura: 11,
      texto: 'A massa de uma molécula é a soma dos seus átomos. No H₂SO₄: dois hidrogênios, 2; um enxofre, 32; quatro oxigênios, 64. Total de 98 u para uma molécula. O mesmo número, em gramas, é a massa de um mol: 98 g/mol. Dois mols pesam 196 g.',
      gancho: 'E se for gás?', planos: plano, retrato: .7,
      rotulos: [{ t: 'H₂SO₄ inteiro', em: 'mol', d: 4, nota: 'Uma molécula tem 98 u. Um mol delas tem 98 g.' }, { t: 'Enxofre: 32', em: 'at', d: 4, nota: 'Há só um átomo de enxofre, então ele conta uma vez.' }, { t: 'Oxigênios: 4 × 16', em: 's', d: 4, nota: 'Esquecer o índice 4 é o erro mais comum aqui.' }] },
    { trilho: 'Volume', quando: 'A 0 °C e 1 atm', onde: 'Ao lado de três bolas', titulo: ['Todo gás', 'ocupa o mesmo.'], tom: 'torax', lugar: volume, dura: 12,
      texto: 'Um mol de qualquer gás, nas CNTP, ocupa 22,4 litros: um cubo de 28 cm de lado, ou umas três bolas de basquete. Tanto faz se é nitrogênio ou gás carbônico. No gás as moléculas estão tão afastadas que o tamanho delas quase não conta.',
      gancho: 'E com 90 g de água?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Um mol de gás', em: 'cubo', d: 4, nota: 'Este valor vale só para gás, e só a 0 °C e 1 atm.' }, { t: 'Bola oficial: 7 L', em: 'bola', d: 4, nota: 'Três bolas de basquete somam cerca de 22 litros.' }, { t: 'Espaço vazio', em: 'gas', d: 4, nota: 'As moléculas foram desenhadas muito maiores que o real.' }],
      previsao: { pergunta: '90 g de água são quantos mols?', opcoes: ['5 mols', '90 mols'], certa: 0, porque: 'Divide-se pela massa molar: 90 ÷ 18 = 5 mols.' } },
    { trilho: 'A ponte', quando: 'Ao resolver a conta', onde: 'Em cinco tubos', titulo: ['Tudo passa', 'pelo mol.'], tom: 'agua', lugar: noventa, dura: 12,
      texto: 'São 90 g, e cada mol tem 18 g: dá 5 mols. Daí saem as outras respostas. Em moléculas, 5 × 6,02 × 10²³, cerca de 3 × 10²⁴. Em volume, se fosse gás nas CNTP, 5 × 22,4 = 112 L.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Massa', em: 'tubo', d: 4, nota: 'Mols = massa ÷ massa molar. Aqui, 90 ÷ 18 = 5.' }, { t: 'Moléculas', em: 'num', d: 4, nota: 'Mols × 6,02 × 10²³. Dá cerca de 3 × 10²⁴.' }, { t: 'Volume de gás', em: 'vol', d: 4, nota: 'Mols × 22,4 L, só para gás nas CNTP: 112 L.' }] },
  ],
  fecho: 'Massa, partículas e volume não conversam entre si: cada um conversa com o mol.',
};
