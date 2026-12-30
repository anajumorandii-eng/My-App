import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { ATOMO, molecula, MOLECULA, nuvem, vidro } from '../pecasQuimica';
import { balanca, FORMULA, letreiros, reacao, type Formula, type Posta } from '../pecasMedida';

const { sin, cos, PI, sqrt } = Math, AGUA: OpcoesDoTecido = { cor: '#5ac0f0', opaco: .34, contorno: 1, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, LATAO: OpcoesDoTecido = { cor: '#d8a850', mancha: '#a87830', manchas: .3, contorno: .6, borda: '#fff0c0', lustro: 1.6, relevo: .015 };
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;
const peso = (r: number, h: number) => { const g = [[.001, 0], [r, 0], [r, h * .7], [r * .4, h * .78], [r * .3, h * .86], [r * .5, h * .92], [r * .45, h], [.001, h]].map(([x, y]) => new THREE.Vector2(x, y)); return new THREE.LatheGeometry(g, 44); };

const fechado: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#4a3424', '#20140c'); const po = poeira(v, 120, '#ffe8c8', .018), B = balanca(v, 3.4, { em: [6.2, Y, -.1] }), F = v.grupoVazio({ pai: B.prato[0], em: [0, -.06, 0] }); vidro(v, [[.01, 0], [.4, .02], [.5, .14], [.52, .34], [.42, .58], [.2, .78], [.17, .92], [.2, .95]], { pai: F }); v.malha(new THREE.CylinderGeometry(.18, .15, .2, 30), { cor: '#a86a3a', mancha: '#7a4a24', manchas: .5, relevo: .04 }, { em: [0, .96, 0], pai: F });
  const brasa = v.malha(bola(.15, 40), { cor: '#3a3a44', mancha: '#ff6a1a', manchas: .7, grao: 6, relevo: .2, luz: .35, contorno: .8, borda: '#ffb04a' }, { em: [0, .15, 0], pai: F }), luz = nuvem(v, .36, '#ff8a2a', { em: [0, .2, 0], pai: F }, .7), n = 20, D = Array.from({ length: n }, () => ({ a: v.entre(0, 6.3), r: sqrt(v.sorte()) * .34, y: v.entre(.1, .62), w: v.entre(.5, 1.1) })), o2 = v.muitas(molecula(FORMULA.O2[0], FORMULA.O2[1], .8, 12), MOLECULA, n, () => {}, { pai: F }), co2 = v.muitas(molecula(FORMULA.CO2[0], FORMULA.CO2[1], .8, 12), MOLECULA, n, () => {}, { pai: F }), o = new THREE.Object3D();
  [[.2, .42, -.16], [.16, .34, .22], [.12, .26, .5]].forEach(([r, h, x]) => v.malha(peso(r, h), LATAO, { em: [x, -.05, .05], pai: B.prato[1] })); letreiros(v, [['3 g + 8 g = 11 g', 6.2, .82, -.2]], .34, '#ffe08a', {}, 7); v.ponto('frasco', () => F.localToWorld(v3(-.3, .5, .3))); v.ponto('carvao', () => F.localToWorld(v3(.1, .15, .2))); v.ponto('peso', () => B.prato[1].localToWorld(v3(-.1, .3, .2)));
  return t => { po(t); const u = ciclo(t, 14, .5), k = suave(trecho(u, .08, .85)) * (1 - trecho(u, .96, 1)); B.pesa(.012 * sin(t * .8)); brasa.scale.setScalar(1 - .75 * k); luz.scale.setScalar((.9 + .12 * sin(t * 7)) * (1 - .6 * k)); D.forEach((d, i) => { const s = trecho(k, i / n, (i + 1) / n), r = d.r * (1 - Math.max(0, d.y - .4)); o.position.set(cos(d.a + t * d.w * .5) * r, .12 + d.y + .04 * sin(t * d.w + i), sin(d.a + t * d.w * .5) * r); o.rotation.set(t * d.w + i, t * .8 + i, 0); o.scale.setScalar(Math.max(.001, .19 * (1 - s))); o.updateMatrix(); o2.setMatrixAt(i, o.matrix); o.scale.setScalar(Math.max(.001, .19 * s)); o.updateMatrix(); co2.setMatrixAt(i, o.matrix); }); o2.instanceMatrix.needsUpdate = co2.instanceMatrix.needsUpdate = true; };
};

const aberto: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), B = balanca(v, 3.4, { em: [6.2, Y, -.1] }), F = v.grupoVazio({ pai: B.prato[0], em: [0, -.06, 0] }); vidro(v, [[.01, .02], [.36, .02], [.4, .08], [.44, .95], [.47, .97]], { pai: F }); v.malha(new THREE.CylinderGeometry(.415, .37, .56, 50), AGUA, { em: [0, .33, 0], pai: F, ordem: 5 }); const past = v.malha(new THREE.CylinderGeometry(.2, .2, .08, 44), { cor: '#ffffff', mancha: '#ffe0b8', manchas: .4, grao: 6, relevo: .06, contorno: .5 }, { em: [0, .1, 0], pai: F });
  const nb = 60, D = Array.from({ length: nb }, () => ({ a: v.entre(0, 6.3), r: sqrt(v.sorte()) * .24, w: v.entre(.5, 1.1), f: v.sorte(), s: v.entre(.014, .036) })), bol = v.muitas(bola(1, 14), { cor: '#ffffff', opaco: .35, contorno: 1.3, borda: '#ffffff', lustro: 1.6, relevo: 0 }, nb, () => {}, { pai: F }), ng = 22, gas = v.muitas(molecula(FORMULA.CO2[0], FORMULA.CO2[1], .85, 14), MOLECULA, ng, () => {}, { pai: F }), o = new THREE.Object3D(); [[.17, .36, -.12], [.13, .28, .22]].forEach(([r, h, x]) => v.malha(peso(r, h), LATAO, { em: [x, -.05, .05], pai: B.prato[1] }));
  v.ponto('gas', () => F.localToWorld(v3(-.15, 1.75, .2))); v.ponto('copo', () => F.localToWorld(v3(-.3, .5, .3))); v.ponto('peso', () => B.prato[1].localToWorld(v3(.1, .3, .2))); return t => { po(t); const u = ciclo(t, 14, .62), k = suave(trecho(u, .06, .8)) * (1 - trecho(u, .96, 1)); B.pesa(-.17 * k + .008 * sin(t)); past.scale.setScalar(1 - .85 * k); D.forEach((d, i) => { const q = ((t * d.w + d.f) % 1 + 1) % 1; o.position.set(cos(d.a) * d.r * (1 + q * .4), .12 + q * .48, sin(d.a) * d.r * (1 + q * .4)); o.rotation.set(0, 0, 0); o.scale.setScalar(d.s * (.5 + q) * (1 - k * .55)); o.updateMatrix(); bol.setMatrixAt(i, o.matrix); }); for (let i = 0; i < ng; i++) { const q = ((t * .13 + i * .618) % 1 + 1) % 1; o.position.set(sin(i * 2.4) * (.15 + q * .75), .62 + q * 2.1, cos(i * 2.4) * (.15 + q * .5)); o.rotation.set(t + i, t * .7 + i, 0); o.scale.setScalar(.26 * Math.min(1, q * 6, (1 - q) * 5)); o.updateMatrix(); gas.setMatrixAt(i, o.matrix); } bol.instanceMatrix.needsUpdate = gas.instanceMatrix.needsUpdate = true; };
};

/** Torre de cubinhos: cada cubo é 1 g. `faixas` empilha as cores de baixo para cima. */
const torre = (v: Parameters<Lugar>[0], x: number, Y: number, larg: number, faixas: readonly (readonly [number, string])[], c = .23) => { const L: [number, number, string][] = []; let y = 0; for (const [n, cor] of faixas) { for (let i = 0; i < n; i++) L.push([i % larg, y + Math.floor(i / larg), cor]); y += Math.ceil(n / larg); } const G = v.grupoVazio({ em: [x, Y, 0] }); const m = v.muitas(caixa(c * .92, c * .92, c * .92, .22, 8), { ...ATOMO, cor: '#ffffff', luz: .05, contorno: .7 }, L.length, (i, o, k) => { o.position.set((L[i][0] - (larg - 1) / 2) * c, (L[i][1] + .5) * c, 0); k.set(L[i][2]); }, { pai: G }); return { G, m, L, H: y * c, c }; };
const cresce = (T: ReturnType<typeof torre>, u: number) => { const o = new THREE.Object3D(), w = Math.max(...T.L.map(l => l[0])) + 1; T.L.forEach(([x, y], i) => { const s = suave(trecho(u, y * .07, y * .07 + .2)); o.position.set((x - (w - 1) / 2) * T.c, (y + .5) * T.c + (1 - s) * 1.6, 0); o.scale.setScalar(Math.max(.001, s)); o.updateMatrix(); T.m.setMatrixAt(i, o.matrix); }); T.m.instanceMatrix.needsUpdate = true; };
const BR = '#f4f6fa', VM = '#f2442f', PT = '#5a6476';

const proust: Lugar = v => {
  const Y = -2.6; chao(v, Y, '#2a3a5a', '#121a2c'); const po = poeira(v, 120, '#d8e4ff', .018), T = [[4.35, 1], [5.9, 2], [7.7, 3]].map(([x, n]) => torre(v, x, Y, n, [[n, BR], [8 * n, VM]])); letreiros(v, [['9 g', 4.35, Y + .2, 1.2], ['18 g', 5.9, Y + .2, 1.2], ['27 g', 7.7, Y + .2, 1.2]], .26, '#ffffff', {}, 3); const M = [4.35, 5.9, 7.7].map(x => v.malha(molecula(FORMULA.H2O[0], FORMULA.H2O[1], .9, 30), MOLECULA, { em: [x, .15, 0], escala: .5 }));
  v.ponto('h', () => v3(4.45, Y + .12, .2)); v.ponto('o', () => v3(5.95, Y + 1.3, .2)); v.ponto('tres', () => v3(7.8, Y + 1.7, .2)); return t => { po(t); const u = ciclo(t, 12, .8); T.forEach((q, i) => cresce(q, trecho(u, .02 + i * .06, .5 + i * .06))); M.forEach((m, i) => { m.rotation.y = .6 * sin(t * .6 + i); m.position.y = .2 + .04 * sin(t + i); }); };
};

const dalton: Lugar = v => {
  const Y = -2.6; chao(v, Y, '#3a4a2a', '#18200e'); const po = poeira(v, 120, '#f0ffd8', .018), c = .25, T = [torre(v, 4.35, Y, 1, [[3, PT]], c), torre(v, 4.85, Y, 1, [[4, VM]], c), torre(v, 7.05, Y, 1, [[3, PT]], c), torre(v, 7.55, Y, 1, [[8, VM]], c)], A = v.malha(molecula(FORMULA.CO[0], FORMULA.CO[1], 1, 34), MOLECULA, { em: [4.6, -.55, 0], escala: .8 }), B = v.malha(molecula(FORMULA.CO2[0], FORMULA.CO2[1], 1, 34), MOLECULA, { em: [7.3, .2, 0], escala: .75 });
  letreiros(v, [['3 g + 4 g', 4.6, Y + .2, 1.2], ['3 g + 8 g', 7.3, Y + .2, 1.2]], .26, '#ffffff', {}, 5); v.ponto('co', () => A.localToWorld(v3(.3, .3, 0))); v.ponto('co2', () => B.localToWorld(v3(.4, .3, 0))); v.ponto('quatro', () => v3(4.95, Y + .75, .2)); v.ponto('oito', () => v3(7.65, Y + 1.6, .2)); return t => { po(t); const u = ciclo(t, 11, .8); T.forEach(q => cresce(q, trecho(u, .02, .6))); A.rotation.set(0, .5 * sin(t * .5), .2 * sin(t * .4)); B.rotation.set(0, .5 * sin(t * .45 + 1), .15 * sin(t * .5)); };
};

const N2 = (x: number, y: number, z = 0): Posta => ['N2' as Formula, x, y, z, PI / 2], H2 = (x: number, y: number, z = 0): Posta => ['H2' as Formula, x, y, z, .5], NH3 = (x: number, y: number, z = 0): Posta => ['NH3' as Formula, x, y, z];
const limite: Lugar = v => {
  const po = poeira(v, 150, '#e0e0ff', .016), R = reacao(v, [N2(4.25, .1), N2(4.25, -1.05), N2(4.25, -2.2), H2(5.35, .1), H2(6.3, .1), H2(7.25, .1), H2(5.35, -1.05), H2(6.3, -1.05), H2(7.25, -1.05)], [NH3(5.5, .1), NH3(7.2, .1), NH3(5.5, -1.05), NH3(7.2, -1.05), N2(4.25, -2.2)].sort((a, b) => (a[0] === 'N2' ? 1 : 0) - (b[0] === 'N2' ? 1 : 0)));
  letreiros(v, [['N₂ + 3 H₂ → 2 NH₃', 6.6, -2.35, .1]], .36, '#ffe08a', {}, 8.5); v.ponto('n', () => R.onde[0].clone().add(v3(0, .3, .2))); v.ponto('h', () => R.onde[8].clone().add(v3(0, .2, .2))); v.ponto('sobra', () => v3(4.25, -1.85, .2)); return t => { po(t); const u = ciclo(t, 13, .7); R.move(trecho(u, .2, .52) * (1 - trecho(u, .94, 1)), t); };
};

const rendimento: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#1e4a4a', '#0e2424'); const po = poeira(v, 120, '#d8fff4', .018), X = [4.35, 5.55, 6.75, 7.95], g = molecula(FORMULA.NH3[0], FORMULA.NH3[1], 1, 34), base = X.map(x => { vidro(v, [[.01, 0], [.42, .02], [.48, .1], [.48, 1.3], [.5, 1.32]], { em: [x, Y + .12, 0] }); v.malha(new THREE.CylinderGeometry(.52, .56, .12, 50), { cor: '#8a92a2', contorno: .5, lustro: 1.2, relevo: .01 }, { em: [x, Y + .06, 0] }); return x; }), M = base.map((x, i) => i < 3 ? v.malha(g, MOLECULA, { em: [x, Y + .85, 0], escala: .72 }) : v.malha(g, { cor: '#c8f0ff', opaco: .2, contorno: 1.2, borda: '#ffffff', relevo: 0 }, { em: [x, Y + .85, 0], escala: .72 }));
  letreiros(v, [['1,33 mol × 0,75 = 1 mol', 6.15, -.55, 0]], .36, '#ffe08a', {}, 9); v.ponto('real', () => v3(4.45, Y + 1.15, .4)); v.ponto('falta', () => v3(7.95, Y + 1.15, .4)); v.ponto('teorico', () => v3(6.75, Y + .35, .5)); return t => { po(t); M.forEach((m, i) => { m.rotation.y = t * .4 + i; m.position.y = Y + .85 + .05 * sin(t * .9 + i * 1.4); }); void mistura; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const leisPonderais: Mergulho = {
  id: 'summary-quimica-estequiometria-leis-ponderais', materia: 'quimica', orgaos: ['balanca'], nome: 'A balança que fundou a Química',
  atos: [
    { trilho: 'Lavoisier', quando: 'No frasco fechado', onde: 'Num prato da balança', titulo: ['Queimou,', 'e nada se perdeu.'], tom: 'bancada', lugar: fechado, dura: 14,
      texto: 'O carvão queima dentro do frasco fechado. Ele some, mas a balança nem se mexe: 3 g de carbono e 8 g de oxigênio viraram 11 g de gás carbônico. É a lei de Lavoisier. Os átomos só trocam de par, e nenhum aparece nem desaparece.',
      gancho: 'E com o frasco aberto?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Frasco fechado', em: 'frasco', d: 4, nota: 'Nada entra e nada sai: é essa a condição da lei.' }, { t: 'Carvão', em: 'carvao', d: 4, nota: 'Diminui porque os átomos dele vão para o gás.' }, { t: 'Pesos', em: 'peso', d: 4, nota: 'São os mesmos do começo ao fim da queima.' }] },
    { trilho: 'Aberto', quando: 'Com o copo destampado', onde: 'No mesmo prato', titulo: ['Parece perder,', 'mas escapou.'], tom: 'agua', lugar: aberto, dura: 14,
      texto: 'A pastilha efervescente solta gás carbônico, e o prato do copo sobe. A massa não sumiu: foi embora com o gás. Se você pesasse também o que escapou, a conta fecharia. É a pegadinha clássica: em recipiente aberto, a balança mostra só o que ficou.',
      gancho: 'A receita é sempre a mesma?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂ saindo', em: 'gas', d: 4, nota: 'É esse gás que falta na leitura da balança.' }, { t: 'Copo aberto', em: 'copo', d: 4, nota: 'A lei continua valendo. O sistema é que não é fechado.' }, { t: 'Lado mais pesado', em: 'peso', d: 4, nota: 'Os pesos não mudaram: foi o outro lado que ficou leve.' }] },
    { trilho: 'Proust', quando: 'Em qualquer água', onde: 'Em três amostras', titulo: ['Sempre', 'um para oito.'], tom: 'nervo', lugar: proust, dura: 12,
      texto: 'Cada cubo é 1 g. Em 9 g de água há 1 g de hidrogênio e 8 g de oxigênio. Em 18 g, 2 e 16. Em 27 g, 3 e 24. Água de chuva, de laboratório ou de incêndio: a proporção não muda. É a lei de Proust. Dobrou um, dobra o outro.',
      gancho: 'E se a proporção for outra?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Hidrogênio', em: 'h', d: 4, nota: 'É um cubo branco para cada oito vermelhos.' }, { t: 'Oxigênio', em: 'o', d: 4, nota: 'A altura vermelha é igual nas três torres.' }, { t: 'Três vezes mais', em: 'tres', d: 4, nota: 'A torre fica mais larga, e a proporção é a mesma.' }] },
    { trilho: 'Dalton', quando: 'Com os mesmos elementos', onde: 'No CO e no CO₂', titulo: ['Outra proporção,', 'outra substância.'], tom: 'linfa', lugar: dalton, dura: 11,
      texto: 'Com 3 g de carbono, 4 g de oxigênio formam monóxido de carbono, um gás tóxico. Já 8 g formam gás carbônico. Entre 4 e 8 há uma razão simples: 1 para 2. É a lei de Dalton, e ela é uma boa pista de que a matéria vem em átomos inteiros.',
      gancho: 'E se faltar um reagente?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO', em: 'co', d: 4, nota: 'Um oxigênio para cada carbono. É o da queima incompleta.' }, { t: 'CO₂', em: 'co2', d: 4, nota: 'Dois oxigênios para cada carbono: o dobro.' }, { t: '4 g', em: 'quatro', d: 4, nota: 'Oxigênio que se junta a 3 g de carbono no CO.' }, { t: '8 g', em: 'oito', d: 4, nota: 'O dobro de oxigênio para a mesma massa de carbono.' }] },
    { trilho: 'Limitante', quando: '1 mol de N₂, 2 de H₂', onde: 'Na síntese da amônia', titulo: ['Acaba primeiro', 'quem manda.'], tom: 'nucleo', lugar: limite, dura: 13,
      texto: 'Cada N₂ pede três H₂. Aqui há três N₂ e só seis H₂: dá para duas rodadas, que formam quatro NH₃. Um N₂ fica de fora. O hidrogênio acabou primeiro, então é o limitante. Em mols, 2 de H₂ rendem 2 × ⅔, cerca de 1,33 mol de amônia.',
      gancho: 'E sai tudo isso mesmo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Nitrogênio', em: 'n', d: 4, nota: 'Está em excesso: sobra uma molécula no fim.' }, { t: 'Hidrogênio', em: 'h', d: 4, nota: 'É ele que acaba primeiro e para a reação.' }, { t: 'Sobra', em: 'sobra', d: 4, nota: 'O que está em excesso não entra na conta do produto.' }],
      previsao: { pergunta: 'Com rendimento de 75%, quanto de NH₃ sai?', opcoes: ['1 mol', '1,33 mol'], certa: 0, porque: 'O rendimento se aplica ao produto calculado: 1,33 × 0,75 = 1 mol.' } },
    { trilho: 'Rendimento', quando: 'Na prática', onde: 'Na saída do reator', titulo: ['Quatro no papel,', 'três no frasco.'], tom: 'citosol', lugar: rendimento, dura: 12,
      texto: 'O cálculo dava quatro moléculas de amônia. Com rendimento de 75%, saem três. O desconto é feito no produto, depois de achar o limitante: 1,33 mol vezes 0,75 dá 1 mol. Nunca nos reagentes.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Obtido', em: 'real', d: 4, nota: 'O que de fato foi recolhido no fim da reação.' }, { t: 'Não formou', em: 'falta', d: 4, nota: 'A reação não se completa ou parte se perde no caminho.' }, { t: 'Máximo teórico: 4', em: 'teorico', d: 4, nota: 'É o que o reagente limitante permitiria formar.' }] },
  ],
  fecho: 'A massa se conserva, a proporção é fixa e o limitante decide o quanto sai.',
};
