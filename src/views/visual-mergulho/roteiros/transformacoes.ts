import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { ATOMO, ELEMENTO, molecula, MOLECULA, vidro, type Simbolo } from '../pecasQuimica';
import { balanca, bico, FORMULA, letreiros, reacao, type Posta } from '../pecasMedida';

const { sin, cos, PI, sqrt } = Math, OURO = '#ffe08a', AGUA: OpcoesDoTecido = { cor: '#5ac0f0', opaco: .3, contorno: 1, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, LATAO: OpcoesDoTecido = { cor: '#d8a850', mancha: '#a87830', manchas: .3, contorno: .6, borda: '#fff0c0', lustro: 1.6, relevo: .015 };
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const fisica: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), X = 6.1, R = 1.35, H = 2.5, N = 1.9; vidro(v, [[.01, .05], [R * .95, .05], [R, .16], [R, H], [R + .05, H + .04]], { em: [X, Y, 0] }); v.malha(new THREE.CylinderGeometry(R * .97, R * .95, N, 90), AGUA, { em: [X, Y + .07 + N / 2, 0], ordem: 4 }); const ACU: OpcoesDoTecido = { cor: '#fffdf6', mancha: '#e8e0cc', manchas: .3, grao: 9, relevo: .12, contorno: .6, borda: '#ffffff', lustro: .8 }, C = [[-.35, .1, .3], [.4, -.15, 1.1], [.02, .38, 2]].map(([x, z, g]) => v.malha(caixa(.52, .52, .52, .12, 22), ACU, { em: [X + x, Y + .36, z], gira: [0, g, 0] }));
  const n = 260, D = Array.from({ length: n }, () => ({ a: v.sorte() * PI * 2, r: sqrt(v.sorte()) * R * .86, h: v.entre(.15, N - .05), c: C[Math.floor(v.sorte() * 3)].position, e: v.naEsfera(1), d: v.sorte(), f: v.entre(0, 6) })), m = v.muitas(bola(.032, 10), { cor: '#ffffff', luz: .5, contorno: .8, borda: '#ffffff', relevo: 0 }, n, () => {}), o = new THREE.Object3D(), q = v3(); v.ponto('cubo', () => C[0].position.clone().add(v3(0, .25, .2))); v.ponto('sol', () => v3(X + .7, Y + 1.35, .7));
  return t => { po(t); const u = ciclo(t, 15, .52), k = trecho(u, .08, .85) * (1 - trecho(u, .97, 1)); C.forEach(c => c.scale.setScalar(Math.max(.02, 1 - k * .95) ** .7)); D.forEach((d, i) => { const w = suave(trecho(k, d.d * .7, d.d * .7 + .3)); o.position.copy(d.c).addScaledVector(d.e, .24 * (1 - k)); q.set(X + cos(d.a + t * .08) * d.r, Y + d.h + .04 * sin(t + d.f), sin(d.a + t * .08) * d.r); o.position.lerp(q, w); o.scale.setScalar(Math.max(.001, Math.min(1, w * 5))); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

const quimica: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#4a3424', '#20140c'); const po = poeira(v, 120, '#ffe8c8', .018), B = balanca(v, 3.4, { em: [6.2, Y, -.1] }), ox = { value: 0 }, F: OpcoesDoTecido = { cor: '#c4ccd8', mancha: '#8a94a4', manchas: .3, contorno: .5, borda: '#ffffff', lustro: 1.6, relevo: .02, uniforms: { ox }, cabeca: 'uniform float ox;', pinta: 'float f = smoothstep(.0, .25, ox * 1.25 - texture(ruido, vP * 1.6 + .3).r * .9); cor = mix(cor, mix(vec3(.62, .22, .06), vec3(.86, .42, .14), texture(ruido, vP * 5.).r), f);' };
  // Palha de aço é um emaranhado de fios: cada fio é uma volta frouxa em torno do novelo.
  for (let i = 0; i < 44; i++) { const e = v.naEsfera(1), a = v3(0, 1, 0).cross(e).normalize(), b = e.clone().cross(a), r = v.entre(.55, 1), f = v.entre(0, 6), n = 9; v.tubo(Array.from({ length: n }, (_, k) => { const w = f + k / (n - 1) * v.entre(4, 6); return a.clone().multiplyScalar(cos(w)).addScaledVector(b, sin(w)).multiplyScalar(r).add(v.naEsfera(.16)).multiply(v3(.5, .32, .42)).add(v3(0, .3, 0)); }), .011, F, { pai: B.prato[0] }, 60, 6); }
  const peso = (r: number, h: number, x: number) => v.malha(new THREE.LatheGeometry([[.001, 0], [r, 0], [r, h * .7], [r * .4, h * .78], [r * .3, h * .86], [r * .5, h * .92], [r * .45, h], [.001, h]].map(([a, b]) => new THREE.Vector2(a, b)), 44), LATAO, { em: [x, -.05, .05], pai: B.prato[1] }); peso(.2, .42, -.14); peso(.14, .32, .24); const n = 16, m = v.muitas(molecula(FORMULA.O2[0], FORMULA.O2[1], .9, 16), MOLECULA, n, () => {}, { pai: B.prato[0] }), E = Array.from({ length: n }, () => { const e = v.naEsfera(1); e.y = Math.abs(e.y) * .8 + .15; e.z = Math.abs(e.z); return e; }), o = new THREE.Object3D();
  v.ponto('palha', () => B.prato[0].localToWorld(v3(-.2, .45, .3))); v.ponto('o2', () => { o.position.copy(E[0]).multiplyScalar(1.1).add(v3(0, .3, 0)); return B.prato[0].localToWorld(o.position.clone()); }); v.ponto('peso', () => B.prato[1].localToWorld(v3(-.1, .3, .2))); return t => { po(t); const u = ciclo(t, 16, .62), k = suave(trecho(u, .1, .85)) * (1 - suave(trecho(u, .95, 1))); ox.value = k; B.pesa(.15 * k + .008 * sin(t * .9)); for (let i = 0; i < n; i++) { const q = ((t * .14 + i * .618) % 1 + 1) % 1; o.position.copy(E[i]).multiplyScalar(mistura(1.5, .3, q)).add(v3(0, .3, 0)); o.rotation.set(t + i, t * .7 + i, 0); o.scale.setScalar(.24 * Math.min(1, q * 6, (1 - q) * 5) + .0005); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
};

const conta: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#5a2424', '#260e0e'); const po = poeira(v, 120, '#ffd8d0', .018), B = balanca(v, 3.3, { em: [6.2, Y, -.1] }), bolas = (L: Simbolo[], p: THREE.Object3D) => L.forEach((s, i) => { const a = i * PI * 2 / L.length; v.malha(bola(ELEMENTO[s][1] * .42, 32), { ...ATOMO, cor: ELEMENTO[s][0] }, { em: [cos(a) * .32, ELEMENTO[s][1] * .42 - .02, sin(a) * .26], pai: p }); }); bolas(['C', 'H', 'H', 'O', 'O', 'H', 'H'], B.prato[0]); bolas(['C', 'O', 'O', 'O', 'H', 'H'], B.prato[1]); letreiros(v, [['CH₄ + O₂ → CO₂ + H₂O', 6.2, -2.5, 1.3]], .3, OURO, {}, 9); letreiros(v, [['48', 4.55, .1, .2], ['62', 7.85, .1, .2]], .32, '#ffffff', {}, 2);
  v.ponto('r', () => B.prato[0].localToWorld(v3(-.2, .3, .3))); v.ponto('p', () => B.prato[1].localToWorld(v3(.2, .3, .3))); return t => { po(t); B.pesa(-.15 + .012 * sin(t * 1.1)); };
};

const O2 = (x: number, y: number): Posta => ['O2', x, y, 0, .6], AGUAS = (x: number, y: number): Posta => ['H2O', x, y, 0, 0];
const balanceada: Lugar = v => {
  const po = poeira(v, 150, '#d8f0ff', .016), R = reacao(v, [['CH4', 4.75, -.6, 0, .3], O2(6.6, .1), O2(6.6, -1.4)], [['CO2', 5.0, -.65, 0, 0], AGUAS(7.1, .1), AGUAS(7.1, -1.25)], {}, 1.05); letreiros(v, [['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 6.1, -2.6, .3]], .34, OURO, {}, 11); v.ponto('c', () => R.onde[0].clone().add(v3(0, .2, .3))); v.ponto('h', () => R.onde[1].clone().add(v3(0, .15, .2))); v.ponto('o', () => R.onde[5].clone().add(v3(0, .2, .2)));
  return t => { po(t); const u = ciclo(t, 11, .1); R.move(suave(trecho(u, .28, .55)) * (1 - trecho(u, .92, 1)), t); };
};

const indice: Lugar = v => {
  const po = poeira(v, 150, '#f0e0ff', .016), g = molecula(FORMULA.H2O[0], FORMULA.H2O[1], 1.05, 40), A = [v.malha(g, MOLECULA, { em: [4.55, .1, 0], escala: .85 }), v.malha(g, MOLECULA, { em: [4.55, -1.3, 0], escala: .85 })], P = v.malha(molecula(FORMULA.H2O2[0], FORMULA.H2O2[1], 1.05, 40), MOLECULA, { em: [7.4, -.6, 0], escala: 1.05 }); letreiros(v, [['2 H₂O', 4.55, -2.35, .2], ['H₂O₂', 7.4, -2.35, .2]], .42, OURO, {}, 3); letreiros(v, [['×', 6.0, -.65, 0]], .6, '#ffffff', {}, 1.2);
  v.ponto('a', () => A[0].position.clone().add(v3(0, .3, .3))); v.ponto('p', () => P.position.clone().add(v3(.3, .4, .3))); return t => { po(t); A.forEach((m, i) => { m.rotation.y = .5 * sin(t * .5 + i); m.position.y = (i ? -1.3 : .1) + .04 * sin(t + i); }); P.rotation.y = t * .35; };
};

const chamaDoFogao: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#22305a', '#0e142a'); const po = poeira(v, 110, '#d0e0ff', .018), X = 6.1, T = Y + 1.95; bico(v, 2.25, { em: [X, Y, 0] }, .95, '#4a90ff'); const mk = (f: 'CH4' | 'O2' | 'CO2' | 'H2O', n: number) => ({ n, m: v.muitas(molecula(FORMULA[f][0], FORMULA[f][1], .95, 18), MOLECULA, n, () => {}) }), g = mk('CH4', 7), ar = mk('O2', 14), c = mk('CO2', 8), a = mk('H2O', 14), o = new THREE.Object3D(), vai = (q: typeof g, t: number, w: number, em: (u: number, i: number) => void) => { for (let i = 0; i < q.n; i++) { const u = ((t * w + i * .618) % 1 + 1) % 1; em(u, i); o.rotation.set(t * .8 + i, t + i * 2, 0); o.scale.setScalar(.25 * Math.min(1, u * 7, (1 - u) * 6) + .0005); o.updateMatrix(); q.m.setMatrixAt(i, o.matrix); } q.m.instanceMatrix.needsUpdate = true; };
  v.ponto('g', () => v3(X + .1, T - .7, .3)); v.ponto('ar', () => v3(X - 1.35, T + .3, .3)); v.ponto('sai', () => v3(X + .6, T + 1.5, .2)); return t => { po(t); vai(g, t, .16, (u, i) => { o.position.set(X + .05 * sin(i * 3), Y + .7 + u * 1.35, .28); }); vai(ar, t, .13, (u, i) => { const l = i % 2 ? 1 : -1; o.position.set(X + l * mistura(1.9, .2, u), T + mistura(-.35 + .8 * ((i * .37) % 1), .35, u), .35 * cos(i * 2)); }); vai(c, t, .12, (u, i) => { o.position.set(X + sin(i * 2.4) * (.15 + u * 1.1), T + .7 + u * 1.2, cos(i * 2.4) * .5); }); vai(a, t, .13, (u, i) => { o.position.set(X + sin(i * 2.4 + 1) * (.15 + u * 1.35), T + .65 + u * 1.25, cos(i * 2.4 + 1) * .5); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const transformacoes: Mergulho = {
  id: 'summary-quimica-transformacoes-fisicas-e-quimicas-e-balanceamento-de-equacoes', materia: 'quimica', orgaos: ['balanca', 'bunsen'], nome: 'O que muda e o que se conserva',
  atos: [
    { trilho: 'Física', quando: 'Ao adoçar a água', onde: 'Dentro do copo', titulo: ['Sumiu de vista,', 'não de lugar.'], tom: 'agua', lugar: fisica, dura: 14,
      texto: 'O cubo de açúcar se desfaz, mas cada molécula continua sendo açúcar. Ela só se separou das vizinhas e se espalhou na água. Evapore a água e o açúcar volta. Nenhuma substância nova apareceu: a transformação é física. Fundir gelo e dobrar um fio também são.',
      gancho: 'Quando deixa de ser física?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Açúcar', em: 'cubo', d: 4, nota: 'A sacarose é a mesma, no cubo e dissolvida na água.' }, { t: 'Dissolvido', em: 'sol', d: 4, nota: 'As moléculas se afastam. Nenhuma ligação dentro delas se rompe.' }] },
    { trilho: 'Química', quando: 'Dias depois', onde: 'No prato da balança', titulo: ['Enferrujou', 'e engordou.'], tom: 'bancada', lugar: quimica, dura: 15,
      texto: 'A palha de aço enferruja e o prato dela desce. Ela ficou mais pesada porque o ferro incorporou oxigênio do ar. Surgiu outra substância, com outra cor e outras propriedades: a transformação é química. A massa não veio do nada, veio do ar.',
      gancho: 'E como escrever isso?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Palha de aço', em: 'palha', d: 4, nota: 'O ferro cinzento vira óxido de ferro, alaranjado.' }, { t: 'O₂ do ar', em: 'o2', d: 4, nota: 'É dele a massa que apareceu no prato. A umidade também ajuda.' }, { t: 'Pesos', em: 'peso', d: 4, nota: 'Equilibravam a palha nova. Agora são leves demais.' }] },
    { trilho: 'A conta', quando: 'Com a equação crua', onde: 'Sobre os dois pratos', titulo: ['Não fecha:', 'falta átomo.'], tom: 'torax', lugar: conta, dura: 11,
      texto: 'Ponha num prato os átomos de CH₄ + O₂ e no outro os de CO₂ + H₂O. De um lado há 4 hidrogênios e 2 oxigênios; do outro, 2 e 3. A massa dá 48 contra 62. Uma equação assim diz que átomos surgiram do nada. A lei de Lavoisier não permite.',
      gancho: 'O que se pode mudar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Reagentes: 48', em: 'r', d: 4, nota: 'CH₄ tem 16 e O₂ tem 32: somam 48. Prato leve.' }, { t: 'Produtos: 62', em: 'p', d: 4, nota: 'CO₂ tem 44 e H₂O tem 18: somam 62. Prato pesado.' }],
      previsao: { pergunta: 'Para acertar os átomos, o que se ajusta?', opcoes: ['O número na frente', 'O número pequeno'], certa: 0, porque: 'O número da frente é o coeficiente: muda a quantidade, e não a substância.' } },
    { trilho: 'Coeficiente', quando: 'Ao pôr dois na frente', onde: 'Entre as moléculas', titulo: ['Os mesmos átomos,', 'outros pares.'], tom: 'profundo', lugar: balanceada, dura: 11,
      texto: 'Comece pelo carbono: um de cada lado. Depois o hidrogênio: quatro pedem 2 H₂O. Por fim o oxigênio: agora são quatro à direita, então 2 O₂. Pronto: 1, 2, 1 e 2. Siga um átomo com os olhos: ele só troca de par. Nenhum aparece e nenhum some.',
      gancho: 'E se eu mexesse no índice?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbono', em: 'c', d: 4, nota: 'Aparece em uma só substância de cada lado: comece por ele.' }, { t: 'Hidrogênio', em: 'h', d: 4, nota: 'Quatro no metano, quatro nas duas águas. Fechou.' }, { t: 'Oxigênio', em: 'o', d: 4, nota: 'Fica por último, porque está em dois produtos.' }] },
    { trilho: 'Índice', quando: 'Na hora do erro', onde: 'Água e água oxigenada', titulo: ['Duas águas', 'ou outra coisa.'], tom: 'nucleo', lugar: indice, dura: 11,
      texto: 'O coeficiente conta moléculas: 2 H₂O são duas águas. O índice faz parte da molécula: H₂O₂ é água oxigenada, que descora cabelo e não serve para beber. Trocar o índice para fechar a conta troca a substância. O índice nunca muda.',
      gancho: 'Onde essa reação acontece?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Duas moléculas', em: 'a', d: 4, nota: 'Continuam sendo água, só que em dobro. Pode.' }, { t: 'Outra molécula', em: 'p', d: 4, nota: 'Dois oxigênios ligados entre si: peróxido de hidrogênio.' }] },
    { trilho: 'No fogo', quando: 'Ao acender o gás', onde: 'Na boca do bico', titulo: ['A equação', 'está na chama.'], tom: 'nervo', lugar: chamaDoFogao, dura: 12,
      texto: 'O metano sobe pelo tubo, encontra o oxigênio do ar e vira CO₂ e vapor de água, soltando muito calor e luz. São duas moléculas de O₂ para cada uma de CH₄, como diz a equação.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metano', em: 'g', d: 4, nota: 'É o principal componente do gás natural encanado.' }, { t: 'Oxigênio', em: 'ar', d: 4, nota: 'Se faltar, forma-se monóxido de carbono, que é tóxico.' }, { t: 'CO₂ e água', em: 'sai', d: 4, nota: 'A água sai como vapor. Ela embaça a panela fria.' }] },
  ],
  fecho: 'Substância nova é química; e a conta fecha com coeficientes, nunca com índices.',
};
