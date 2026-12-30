import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { AGUINHA } from '../pecasMembrana';
import { CARGA, emVolta, ELETRON, formaDaCarga, molecula, MOLECULA, poeMolecula, seta, sinal, TETRA, vidro, type Atomo } from '../pecasQuimica';

const { sin, cos, PI, sqrt } = Math, OURO = '#ffe08a';
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;
const agua = () => { const a = 104.5 * PI / 360; return emVolta('O', ['H', 'H'], [v3(sin(a), -cos(a), 0), v3(-sin(a), -cos(a), 0)], .85); };

const cabo: Lugar = v => {
  const po = poeira(v, 150, '#e8e0ff', .016), A = v.grupoVazio({ em: [6.2, .05, 0] }), B = v.grupoVazio({ em: [6.2, -2.05, .1] }), h2: Atomo[] = [['H', -.55, 0, 0], ['H', .55, 0, 0]], hcl: Atomo[] = [['H', -.95, 0, 0], ['Cl', .45, 0, 0]];
  poeMolecula(v, h2, [[0, 1]], { pai: A }, 1.15); v.malha(formaDaCarga(h2, [0, 0], 2.6), CARGA, { pai: A, ordem: 8 }); poeMolecula(v, hcl, [[0, 1]], { pai: B }, 1.15); v.malha(formaDaCarga(hcl, [1, -1], 2.05), CARGA, { pai: B, ordem: 8 }); seta(v, v3(-1, 1.12, 0), v3(.75, 1.12, 0), .045, OURO, { pai: B }); const e = [0, 1, 2, 3].map(i => v.malha(bola(.07, 18), ELETRON, { pai: i < 2 ? A : B }));
  v.ponto('igual', () => A.localToWorld(v3(0, .5, .3))); v.ponto('menos', () => B.localToWorld(v3(.75, .4, .6))); v.ponto('mais', () => B.localToWorld(v3(-1.2, .1, .4))); return t => { po(t); e.forEach((m, i) => { const a = t * 1.7 + i * PI, f = i < 2; m.position.set(f ? cos(a) * .32 : -.02 + cos(a) * .26, sin(a) * (f ? .34 : .3), .42 * (f ? 1 : 1.05) + .08 * sin(a * 2)); }); A.rotation.y = .2 * sin(t * .4); B.rotation.y = .18 * sin(t * .35 + 1); };
};

const lados: Lugar = v => {
  const po = poeira(v, 150, '#d8f4ff', .016), L = [[4.85, 0], [7.4, 1]] as const, w = agua(), co: Atomo[] = [['C', 0, 0, 0], ['O', 1.05, 0, 0], ['O', -1.05, 0, 0]];
  const placa = [-1, 1].map(s => { const g = new THREE.BoxGeometry(4.9, .12, 1.5, 1, 1, 1); v.malha(g, { cor: s > 0 ? '#ff7a5a' : '#5a9aff', contorno: .5, borda: '#ffffff', lustro: 1, relevo: 0, luz: .12 }, { em: [6.1, -1 + s * 1.62, -.2] }); for (let i = 0; i < 6; i++) sinal(v, s > 0, .1, '#ffffff', { em: [4.05 + i * .82, -1 + s * 1.62, .58] }); return s; }); void placa;
  const G = L.map(([x, k]) => { const g = v.grupoVazio({ em: [x, -1, 0] }), a = k ? w.a : co; poeMolecula(v, a, k ? w.l : [[0, 1, 2], [0, 2, 2]], { pai: g }, 1); v.malha(formaDaCarga(a, k ? [-1, 1, 1] : [.9, -.8, -.8], k ? 2 : 1.75), CARGA, { pai: g, ordem: 8 }); return g; });
  v.ponto('co2', () => v3(4.85, -.5, .5)); v.ponto('agua', () => v3(7.4, -.5, .6)); v.ponto('placa', () => v3(5.6, .62, .6)); return t => { po(t); const u = ciclo(t, 11, .62), k = suave(trecho(u, .15, .4)) * (1 - suave(trecho(u, .92, 1))); G[0].rotation.set(.3 * sin(t * .5), t * .35, .5 * sin(t * .4)); G[1].rotation.set(0, .5 * sin(t * .5) * (1 - k * .6), mistura(2.3 + .5 * sin(t * .8), .08 * sin(t * 1.2), k)); };
};

const simetria: Lugar = v => {
  const po = poeira(v, 150, '#e0ffe8', .016), mk = (x: number, viz: readonly ('Cl' | 'H')[], q: readonly number[]) => { const g = v.grupoVazio({ em: [x, -1.1, 0], escala: .8 }), d = TETRA.map((e, i) => e.clone().multiplyScalar(viz[i] === 'H' ? .85 : 1.12)), a: Atomo[] = [['C', 0, 0, 0], ...d.map((e, i) => [viz[i], e.x, e.y, e.z] as Atomo)]; poeMolecula(v, a, d.map((_, i) => [0, i + 1] as const), { pai: g }, .85); v.malha(formaDaCarga(a, q, 1.5), { ...CARGA, opaco: .3 }, { pai: g, ordem: 8 }); TETRA.forEach((e, i) => { if (viz[i] === 'Cl') seta(v, e.clone().multiplyScalar(1.62), e.clone().multiplyScalar(2.1), .034, OURO, { pai: g }); }); return g; }, A = mk(4.75, ['Cl', 'Cl', 'Cl', 'Cl'], [.6, -.55, -.55, -.55, -.55]), B = mk(7.6, ['H', 'Cl', 'Cl', 'Cl'], [.7, 1, -.9, -.9, -.9]), r = seta(v, v3(0, 1.55, 0), v3(0, .75, 0), .06, '#ffffff', { pai: B });
  v.ponto('ccl4', () => A.localToWorld(v3(0, .35, .6))); v.ponto('chcl3', () => B.localToWorld(v3(0, .05, 1))); v.ponto('sobra', () => B.localToWorld(v3(0, 1.4, 0))); return t => { po(t); A.rotation.set(.15, t * .25, 0); B.rotation.set(.15, t * .25 + .5, 0); r.scale.setScalar(1 + .03 * sin(t * 2)); };
};

const copo: Lugar = v => {
  const Y = -3, X = 6.2, R = 1.55, H = 3.3, Z = 0, NA = 1.55, NO = 2.55; chao(v, Y, '#5a4028', '#2c1c10'); const po = poeira(v, 130, '#ffe8c0', .02); vidro(v, [[.01, .06], [R * .93, .06], [R, .2], [R * 1.04, H], [R * 1.06, H + .04], [R * 1.08, H], [R * 1.03, .15], [R * .95, -.02], [.01, 0]], { em: [X, Y, Z] });
  v.malha(new THREE.CylinderGeometry(R * .985, R * .93, NA - .08, 90), { cor: '#7ad0f0', opaco: .3, contorno: .9, borda: '#e8faff', lustro: 1.3, relevo: 0 }, { em: [X, Y + .08 + (NA - .08) / 2, Z], ordem: 5 }); v.malha(new THREE.CylinderGeometry(R * 1.0, R * .985, NO - NA, 90, 1), { cor: '#ffc02a', mancha: '#e89a10', manchas: .3, opaco: .62, contorno: .9, borda: '#fff4b8', lustro: 1.5, relevo: 0, luz: .06 }, { em: [X, Y + (NO + NA) / 2, Z], ordem: 6 });
  const n = 46, D = Array.from({ length: n }, () => { const a = v.sorte() * PI * 2, r = sqrt(v.sorte()) * R * .8; return { x: cos(a) * r, z: sin(a) * r * .9, k: v.entre(.05, .17), w: v.entre(.045, .11), f: v.sorte() }; }), g = v.muitas(bola(1, 26), { cor: '#ffc83a', mancha: '#f0a018', manchas: .3, opaco: .85, denso: true, contorno: 1, borda: '#fff8d0', lustro: 1.6, relevo: 0, luz: .06 }, n, () => {}), o = new THREE.Object3D(); const jato = v.tubo([v3(X + .3, 1.8, Z), v3(X + .28, .9, Z), v3(X + .25, Y + NO, Z)], .055, { cor: '#ffc83a', opaco: .85, contorno: .9, borda: '#fff8d0', lustro: 1.6, relevo: 0, luz: .06 }, {}, 60, 16);
  v.ponto('oleo', () => v3(X - .6, Y + 2.1, 1.4)); v.ponto('agua', () => v3(X + .5, Y + .55, 1.4)); v.ponto('gota', () => v3(X - .55, Y + 1.15, 1.1)); return t => { po(t); jato.visible = false; D.forEach((d, i) => { const u = ((t * d.w + d.f) % 1 + 1) % 1, y = Y + .3 + u * (NA - .25), s = d.k * Math.min(1, u * 8) * (1 - trecho(u, .95, 1)); o.position.set(X + d.x + .03 * sin(t * 2 + i), y, Z + d.z); o.scale.set(s, s * (1 - .1 * sin(t * 4 + i)), s); o.scale.multiplyScalar(1).max(v3(.0005, .0005, .0005)); o.updateMatrix(); g.setMatrixAt(i, o.matrix); }); g.instanceMatrix.needsUpdate = true; };
};

const fronteira: Lugar = v => {
  const po = poeira(v, 120, '#ffeac0', .016), F = -1.05, nA = 225, W = Array.from({ length: nA }, () => ({ p: v3(v.entre(4, 9.9), F - .12 - 2.3 * v.sorte(), v.entre(-2.4, .9)), e: v.naEsfera(1), g: v.entre(0, 6) })), am = v.muitas(AGUINHA.g(), { ...AGUINHA.cor, contorno: .9, borda: '#ffffff', lustro: .8, relevo: 0 }, nA, () => {}), o = new THREE.Object3D();
  const cad: Atomo[] = [], lig: [number, number][] = []; for (let i = 0; i < 6; i++) { cad.push(['C', (i - 2.5) * .3, i % 2 ? .1 : -.1, 0]); if (i) lig.push([i - 1, i]); } for (let i = 0; i < 6; i++) for (const s of [1, -1]) { cad.push(['H', (i - 2.5) * .3, (i % 2 ? .1 : -.1) + (i % 2 ? .13 : -.13), s * .2]); lig.push([i, cad.length - 1]); } const oleo = molecula(cad, lig, .5, 12), nO = 52, O = Array.from({ length: nO }, (_, i) => ({ p: v3(4 + (i * .618 % 1) * 5.9, F + .28 + 2.2 * v.sorte(), v.entre(-2.4, .8)), g: v.entre(0, 6), r: v.entre(-.5, .5) })), om = v.muitas(oleo, { ...MOLECULA, pinta: 'cor = mix(cor, vec3(1., .72, .2), .42);' }, nO, () => {});
  const PT = 60, pon = v.muitas(bola(.017, 8), { cor: '#c8f4ff', luz: 1.2, contorno: 0, relevo: 0 }, PT * 3, () => {}); const par: [number, number][] = []; for (let i = 0; i < nA && par.length < PT; i++) for (let j = i + 1; j < nA && par.length < PT; j++) { const d = W[i].p.distanceTo(W[j].p); if (W[i].p.z > -.8 && d > .3 && d < .46) { par.push([i, j]); break; } }
  const q = v3(), r = v3(); v.ponto('agua', () => v3(5.2, -2, .9)); v.ponto('oleo', () => v3(6.9, .15, .9)); v.ponto('limite', () => v3(8, F + .05, 1)); return t => { po(t); const onde = (i: number, x: THREE.Vector3) => { const w = W[i]; return x.copy(w.p).addScaledVector(w.e, .06 * sin(t * .9 + w.g)); }; W.forEach((w, i) => { onde(i, o.position); o.rotation.set(w.g + .5 * sin(t * .6 + w.g), w.g * 2 + t * .2, w.g * 3); o.scale.setScalar(1.35); o.updateMatrix(); am.setMatrixAt(i, o.matrix); }); O.forEach((w, i) => { o.position.copy(w.p); o.position.x += .15 * sin(t * .3 + w.g); o.position.y += .04 * sin(t * .5 + w.g); o.rotation.set(.4 * sin(t * .3 + w.g), w.r + .2 * sin(t * .25 + w.g), w.r * .6); o.scale.setScalar(.95); o.updateMatrix(); om.setMatrixAt(i, o.matrix); }); for (let i = 0; i < PT; i++) for (let k = 0; k < 3; k++) { if (par[i]) { onde(par[i][0], q); onde(par[i][1], r); q.lerp(r, .35 + k * .15); } o.position.copy(q); o.rotation.set(0, 0, 0); o.scale.setScalar(par[i] ? 1 : .001); o.updateMatrix(); pon.setMatrixAt(i * 3 + k, o.matrix); } for (const m of [am, om, pon]) m.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const polaridade: Mergulho = {
  id: 'summary-quimica-polaridade-das-ligacoes-e-das-moleculas', materia: 'quimica', nome: 'Por que o óleo não se mistura',
  atos: [
    { trilho: 'Cabo de guerra', quando: 'Em cada ligação', onde: 'No H₂ e no HCl', titulo: ['Quem puxa mais', 'fica negativo.'], tom: 'nucleo', lugar: cabo, dura: 12,
      texto: 'Os dois hidrogênios do H₂ puxam o par de elétrons com a mesma força: ninguém ganha, e a ligação é apolar. No HCl, o cloro é mais eletronegativo e puxa o par para perto dele. O lado do cloro fica um pouco negativo; o do hidrogênio, um pouco positivo.',
      gancho: 'E a molécula inteira, tem lados?', planos: plano, retrato: .7,
      rotulos: [{ t: 'H₂: empate', em: 'igual', d: 4, nota: 'Átomos iguais sempre fazem ligação apolar.' }, { t: 'Cloro: δ−', em: 'menos', d: 4, nota: 'O par passa mais tempo aqui. Vermelho é onde ele sobra.' }, { t: 'Hidrogênio: δ+', em: 'mais', d: 4, nota: 'O par é dividido, mas de modo desigual. Não vira íon.' }] },
    { trilho: 'Teste do campo', quando: 'Entre placas carregadas', onde: 'CO₂ ao lado da água', titulo: ['Uma se alinha,', 'a outra não liga.'], tom: 'profundo', lugar: lados, dura: 12,
      texto: 'Entre duas placas carregadas, a água se vira: o oxigênio para a placa positiva, os hidrogênios para a negativa. Ela é polar. O CO₂ também tem ligações polares, mas é reto, e um lado anula o outro. Ele gira sem preferir direção: é apolar.',
      gancho: 'Quatro ligações polares: e agora?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂: apolar', em: 'co2', d: 4, nota: 'As duas pontas são iguais. Não há um lado negativo só.' }, { t: 'Água: polar', em: 'agua', d: 4, nota: 'Por ser angular, ela tem um lado de cada carga.' }, { t: 'Placa positiva', em: 'placa', d: 4, nota: 'Atrai o lado vermelho das moléculas polares.' }],
      previsao: { pergunta: 'O CCl₄ tem quatro ligações polares. Ele é polar?', opcoes: ['Não, elas se anulam', 'Sim, são quatro ligações'], certa: 0, porque: 'As quatro puxam para os cantos de um tetraedro perfeito, e a soma é zero.' } },
    { trilho: 'Simetria', quando: 'Ao trocar um átomo', onde: 'No CCl₄ e no CHCl₃', titulo: ['Um átomo', 'desfaz o empate.'], tom: 'linfa', lugar: simetria, dura: 12,
      texto: 'No CCl₄, quatro cloros puxam para os quatro cantos com a mesma força. A soma dá zero: apolar. Troque um cloro por hidrogênio e o CHCl₃ perde a simetria. Agora três puxam para um lado e nada equilibra. Sobra uma seta: polar.',
      gancho: 'E isso aparece num copo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CCl₄: apolar', em: 'ccl4', d: 4, nota: 'Ligações polares, molécula apolar. É a pegadinha.' }, { t: 'CHCl₃: polar', em: 'chcl3', d: 4, nota: 'Mesma forma do CCl₄, mas com vizinhos diferentes.' }, { t: 'O que sobra', em: 'sobra', d: 4, nota: 'A seta branca é a soma das outras. Aqui não é zero.' }] },
    { trilho: 'Óleo e água', quando: 'Depois de agitar', onde: 'Num copo de cozinha', titulo: ['Cada um', 'procura os seus.'], tom: 'bancada', lugar: copo, dura: 13,
      texto: 'Agite óleo e água e pare: as gotas de óleo sobem, se juntam e refazem a camada. O óleo é apolar, a água é polar. Semelhante dissolve semelhante. Por isso o sal e o açúcar somem na água, e a gordura só sai com um solvente apolar ou com sabão.',
      gancho: 'O que acontece na fronteira?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Óleo: apolar', em: 'oleo', d: 4, nota: 'Fica em cima porque é menos denso, não por ser apolar.' }, { t: 'Água: polar', em: 'agua', d: 4, nota: 'Suas moléculas se atraem com força umas às outras.' }, { t: 'Gota subindo', em: 'gota', d: 4, nota: 'Ao se juntarem, elas encostam menos na água.' }] },
    { trilho: 'Fronteira', quando: 'No mesmo copo', onde: 'Entre as moléculas', titulo: ['A água prefere', 'a água.'], tom: 'citosol', lugar: fronteira, dura: 13,
      texto: 'Embaixo, as moléculas de água se prendem umas às outras. Para abrir espaço ao óleo, teriam de romper essas ligações e não ganhariam nada em troca. Então elas se fecham entre si, e o óleo fica de fora.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Rede de água', em: 'agua', d: 4, nota: 'Os pontinhos são ligações de hidrogênio entre elas.' }, { t: 'Cadeias de óleo', em: 'oleo', d: 4, nota: 'Só carbono e hidrogênio: quase nenhuma carga exposta.' }, { t: 'Fronteira', em: 'limite', d: 4, nota: 'O sabão tem uma ponta de cada tipo e une os dois lados.' }] },
  ],
  fecho: 'Olhe a ligação, depois a forma, e só então a molécula. Polar dissolve polar; apolar, apolar.',
};
