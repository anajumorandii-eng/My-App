import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { corrente } from '../pecasEcologia';
import { molecula, MOLECULA, nuvem, seta, vidro } from '../pecasQuimica';
import { balanca, FORMULA, letreiros, monte, reacao, type Posta } from '../pecasMedida';

const { sin, cos, PI } = Math, OURO = '#ffe08a';
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;
const N2 = (x: number, y: number): Posta => ['N2', x, y, 0, PI / 2], H2 = (x: number, y: number): Posta => ['H2', x, y, 0, .5], NH3 = (x: number, y: number): Posta => ['NH3', x, y, 0];

const receita: Lugar = v => {
  const po = poeira(v, 150, '#d8f0ff', .016), Y = [.05, -1.75], a = Y.flatMap(y => [N2(4.4, y), H2(5.6, y), H2(6.6, y), H2(7.6, y)]), d = Y.flatMap(y => [NH3(5.2, y), NH3(7, y)]), R = reacao(v, a, d); for (const y of Y) v.malha(caixa(4.4, .08, 1, .3, 14), { cor: '#8ad0ff', opaco: .22, contorno: 1.1, borda: '#e8f8ff', lustro: 1.2, relevo: 0 }, { em: [6.1, y - .62, 0], ordem: 5 }); letreiros(v, [['1 N₂ + 3 H₂ → 2 NH₃', 6.1, -2.72, .3]], .38, OURO, {}, 9.5);
  v.ponto('n', () => R.onde[0].clone().add(v3(0, .3, .2))); v.ponto('h', () => R.onde[6].clone().add(v3(0, .2, .2))); v.ponto('dobro', () => v3(7.9, -2.3, .5)); return t => { po(t); const u = ciclo(t, 11, .1); R.move(suave(trecho(u, .3, .55)) * (1 - trecho(u, .92, 1)), t); };
};

const converte: Lugar = v => {
  const Y = -2.8; chao(v, Y, '#4a3626', '#22160e'); const po = poeira(v, 120, '#ffe8c8', .018), C = v3(6.2, .25, 0), cubo = caixa(1, 1, 1, .2, 4); vidro(v, [[.01, .03], [.45, .05], [.62, .16], [.65, .17]], { em: [4.45, Y, .1] }, { opaco: .14 }); monte(v, .16, cubo, .055, 300, { cor: '#ffffff', mancha: '#dfe8f4', manchas: .3, contorno: .7, lustro: 1.4, relevo: .02 }, { em: [4.45, Y + .06, .1] });
  const L = 1.02; v.malha(new THREE.BoxGeometry(L, L, L), { cor: '#c8ecff', opaco: .16, contorno: .9, borda: '#ffffff', lustro: 1.6, relevo: 0, lado: THREE.DoubleSide }, { em: [6.2, Y + L / 2 + .01, .1], gira: [0, .4, 0], ordem: 13 }); const n = 16, m = v.muitas(molecula(FORMULA.CO2[0], FORMULA.CO2[1], .8, 14), MOLECULA, n, () => {}), S = Array.from({ length: 70 }, () => v.naEsfera(1).multiplyScalar(.52 * Math.cbrt(v.sorte()))), en = v.muitas(bola(.07, 18), { cor: '#6ad0ff', contorno: .9, borda: '#ffffff', lustro: 1.2, relevo: 0 }, S.length, (i, o) => o.position.copy(S[i]).add(v3(7.95, Y + .62, .1))); void en;
  v.malha(new THREE.TorusGeometry(.62, .06, 20, 120), { cor: '#ffd05a', luz: .5, contorno: .8, borda: '#fff8d8', lustro: 1.6, relevo: 0 }, { em: [C.x, C.y, C.z] }); nuvem(v, .75, '#ffc83a', { em: [C.x, C.y, C.z] }, .5); letreiros(v, [['mol', C.x, C.y, .15]], .42, '#ffffff', {}, 2.6); letreiros(v, [['÷ M', 4.95, -.75, .2], ['÷ 22,4', 6.62, -.95, .2], ['÷ 6 × 10²³', 7.75, -.75, .2]], .25, OURO, {}, 5);
  const de = [v3(4.45, Y + .55, .1), v3(6.2, Y + L + .1, .1), v3(7.95, Y + 1.1, .1)], f = corrente(v, bola(1, 14), { cor: '#ffe8a0', luz: 1.5, contorno: 0, relevo: 0 }, 66, .032, (i, u) => { const p = de[i % 3], q = v3().copy(p).lerp(C, u); q.x += sin(u * PI) * [-.35, .0, .35][i % 3]; q.x += .05 * sin(i * 3 + u * 5) * (1 - u); q.z += .05 * cos(i * 2 + u * 5); return q; }, .22), o = new THREE.Object3D();
  v.ponto('g', () => v3(4.45, Y + .25, .6)); v.ponto('l', () => v3(6.2, Y + .5, .7)); v.ponto('p', () => v3(7.95, Y + .55, .6)); return t => { po(t); f(t); for (let i = 0; i < n; i++) { o.position.set(6.2 + sin(t * .4 + i * 2.1) * .36, Y + .5 + sin(t * .5 + i * 1.3) * .36, .1 + cos(t * .45 + i * 1.7) * .36); o.rotation.set(t + i, t * .7 + i, 0); o.scale.setScalar(.2); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
};

const pesa: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#2a2a5a', '#12122c'); const po = poeira(v, 120, '#d8d8ff', .018), B = balanca(v, 3.4, { em: [6.2, Y, -.1] }), coloca = (n: 'N2' | 'H2' | 'NH3', x: number, y: number, z: number, p: THREE.Object3D, g = 0) => v.malha(molecula(FORMULA[n][0], FORMULA[n][1], .95, 26), MOLECULA, { em: [x, y, z], gira: [0, g, .15], escala: .5, pai: p }); coloca('N2', -.1, .18, -.05, B.prato[0], .4); coloca('H2', -.28, .14, .24, B.prato[0], 1); coloca('H2', .1, .14, .3, B.prato[0], .2); coloca('H2', .32, .16, .02, B.prato[0], 1.4); coloca('NH3', -.22, .26, .05, B.prato[1]); coloca('NH3', .26, .26, .1, B.prato[1], 1.2);
  letreiros(v, [['28 g + 6 g = 34 g', 6.2, -2.55, 1.2]], .32, OURO, {}, 7); v.ponto('r', () => B.prato[0].localToWorld(v3(-.1, .35, .2))); v.ponto('p', () => B.prato[1].localToWorld(v3(.2, .5, .2))); v.ponto('eixo', () => v3(6.2, -.2, .2)); return t => { po(t); const u = ciclo(t, 11, .8); B.pesa(.15 * Math.exp(-u * 6) * cos(u * 32)); };
};

const excesso: Lugar = v => {
  const po = poeira(v, 150, '#ffe0e8', .016), R = reacao(v, [N2(4.4, -.55), H2(5.6, .1), H2(6.8, .1), H2(5.6, -1.2), H2(6.8, -1.2)], [NH3(5.3, -.55), NH3(7, -.55), ['H2', 6.15, -2.05, 0, .3]]); letreiros(v, [['1 ÷ 1 = 1', 4.75, -2.75, .2], ['4 ÷ 3 = 1,33', 7.3, -2.75, .2]], .3, OURO, {}, 5.5); v.ponto('n', () => R.onde[0].clone().add(v3(0, .3, .2))); v.ponto('h', () => R.onde[3].clone().add(v3(0, .2, .2))); v.ponto('sobra', () => R.onde[9].clone().add(v3(0, .2, .2)));
  return t => { po(t); const u = ciclo(t, 12, .72); R.move(suave(trecho(u, .22, .5)) * (1 - trecho(u, .94, 1)), t); };
};

const airbag: Lugar = v => {
  const po = poeira(v, 120, '#e8ecff', .018), G = v.grupoVazio({ em: [6.2, -1.05, -.6], gira: [.15, -.25, 0] }), VOL: Partial<OpcoesDoTecido> = { pinta: 'cor = mix(vec3(.13, .14, .17), vec3(.2, .21, .25), texture(ruido, vP * .8).r);', contorno: .5, borda: '#c8d0e0', lustro: .7, relevo: .05, grao: 5 }; G.add(criatura(v, 'volante', 5.4, { gira: [PI / 2 - .35, 0, 0] }, VOL));
  const cheio = { value: 1 }, B = v.malha(bola(1, 90), { cor: '#f4f2ea', mancha: '#d8d4c8', manchas: .3, grao: 2.4, contorno: .5, borda: '#ffffff', lustro: .25, relevo: .03, opaco: .6, denso: true, uniforms: { cheio }, cabeca: 'uniform float cheio;', forma: 'vec3 forma(vec3 p) { float a = atan(p.y, p.x), r = length(p.xy); p.z *= .5 + .08 * sin(a * 2.) * smoothstep(.1, .7, r); p.z += .035 * sin(a * 14.) * smoothstep(.55, 1., r) * (1.4 - cheio * .7); return p; }', pinta: 'float cost = abs(length(vG.xy) - .72); cor *= 1. - .22 * smoothstep(.016, .0, cost);' }, { em: [0, .05, .8], pai: G }), n = 46, D = Array.from({ length: n }, () => v.naEsfera(1).multiplyScalar(.85 * Math.cbrt(v.sorte()))), m = v.muitas(molecula(FORMULA.N2[0], FORMULA.N2[1], .9, 14), { ...MOLECULA, luz: .15 }, n, () => {}, { pai: G, ordem: 20 }), o = new THREE.Object3D(); void seta;
  letreiros(v, [['65 g → 1,5 mol → 33,6 L', 6.15, -2.85, 1.2]], .32, OURO, {}, 10); v.ponto('bolsa', () => G.localToWorld(v3(-.7, .85, 1.5))); v.ponto('n2', () => G.localToWorld(v3(.45, .1, 1.7))); v.ponto('volante', () => G.localToWorld(v3(1.55, -.6, .3))); return t => { po(t); const u = ciclo(t, 9, .6), k = suave(trecho(u, .1, .2)) * (1 - suave(trecho(u, .9, 1))), s = mistura(.12, 1, k) * (1 + .05 * sin(u * 60) * Math.exp(-Math.max(0, u - .2) * 20) * k); cheio.value = k; B.scale.set(1.08 * s, 1.02 * s, 1.1 * s); D.forEach((d, i) => { o.position.copy(d).multiplyScalar(.95 * s).add(v3(.08 * sin(t * 2 + i), .05 + .08 * cos(t * 1.7 + i), .8)); o.position.z = .8 + (o.position.z - .8) * .5; o.rotation.set(t + i, t * 1.4 + i, 0); o.scale.setScalar(.24 * k + .001); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const estequiometria: Mergulho = {
  id: 'summary-quimica-calculos-estequiometricos', materia: 'quimica', orgaos: ['balanca', 'volante'], nome: 'A receita que se lê em mols',
  atos: [
    { trilho: 'Receita', quando: 'Na equação balanceada', onde: 'Entre as moléculas', titulo: ['Um, três,', 'dois.'], tom: 'profundo', lugar: receita, dura: 11,
      texto: 'Os coeficientes são uma receita: um N₂ e três H₂ fazem dois NH₃. Dobrou a receita, dobra tudo. Eles contam moléculas, ou mols delas. Não contam gramas nem litros. Por isso a primeira tarefa é sempre escrever a equação e balancear.',
      gancho: 'Mas o problema vem em gramas!', planos: plano, retrato: .7,
      rotulos: [{ t: 'Um N₂', em: 'n', d: 4, nota: 'Os dois nitrogênios vão um para cada amônia.' }, { t: 'Três H₂', em: 'h', d: 4, nota: 'São seis átomos de H: três para cada amônia.' }, { t: 'Receita dobrada', em: 'dobro', d: 4, nota: 'Dois N₂, seis H₂, quatro NH₃. A proporção é igual.' }] },
    { trilho: 'Conversão', quando: 'Antes da regra de três', onde: 'Na bancada', titulo: ['Tudo vira', 'mol primeiro.'], tom: 'bancada', lugar: converte, dura: 12,
      texto: 'Massa, volume e número de partículas falam línguas diferentes. A massa se divide pela massa molar. O volume de gás, nas CNTP, por 22,4 L. As partículas, por 6,02 × 10²³. Só depois de tudo estar em mol a receita da equação pode ser usada.',
      gancho: 'E a massa, se conserva?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gramas', em: 'g', d: 4, nota: 'n = m ÷ M. Exemplo: 28 g de N₂ são 1 mol.' }, { t: 'Litros de gás', em: 'l', d: 4, nota: 'n = V ÷ 22,4. Só nas CNTP, e só para gás.' }, { t: 'Partículas', em: 'p', d: 4, nota: 'n = N ÷ 6,02 × 10²³, o número de Avogadro.' }] },
    { trilho: 'Proporção', quando: 'De volta à balança', onde: 'Reagentes e produtos', titulo: ['Quatro mols', 'viram dois.'], tom: 'nervo', lugar: pesa, dura: 11,
      texto: 'Um mol de N₂ tem 28 g, e três de H₂ têm 6 g. Dois mols de NH₃ têm 34 g. Os mols não se conservam: eram quatro e viraram dois. A massa, sim: 34 g de cada lado. Se a sua conta não fechar em massa, há um erro no caminho.',
      gancho: 'E se a mistura não for exata?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Reagentes', em: 'r', d: 4, nota: '28 g de N₂ mais 6 g de H₂: 34 g no total.' }, { t: 'Produto', em: 'p', d: 4, nota: 'São 2 × 17 g de NH₃, que também dão 34 g.' }, { t: 'Equilíbrio', em: 'eixo', d: 4, nota: 'É a conferência final de qualquer cálculo.' }],
      previsao: { pergunta: 'Com 1 mol de N₂ e 4 mols de H₂, quem limita?', opcoes: ['O nitrogênio', 'O hidrogênio'], certa: 0, porque: 'Divida pelo coeficiente: 1 ÷ 1 = 1 e 4 ÷ 3 = 1,33. O menor é o do N₂.' } },
    { trilho: 'Limitante', quando: '1 mol de N₂, 4 de H₂', onde: 'No mesmo reator', titulo: ['O menor quociente', 'decide.'], tom: 'torax', lugar: excesso, dura: 12,
      texto: 'Há mais hidrogênio do que a receita pede. Divida cada quantidade pelo seu coeficiente: N₂ dá 1, H₂ dá 1,33. O menor é o limitante. O N₂ acaba, formam-se dois NH₃ e sobra um H₂. Usar o reagente em excesso na conta infla o resultado.',
      gancho: 'Onde isso salva vidas?', planos: plano, retrato: .7,
      rotulos: [{ t: 'N₂: limitante', em: 'n', d: 4, nota: 'Acaba primeiro. É dele que sai a quantidade de produto.' }, { t: 'H₂: em excesso', em: 'h', d: 4, nota: 'Só três dos quatro H₂ encontram nitrogênio.' }, { t: 'Sobra um H₂', em: 'sobra', d: 4, nota: 'Fica no reator sem reagir, misturado à amônia.' }] },
    { trilho: 'Airbag', quando: 'Em 30 milésimos', onde: 'Diante do volante', titulo: ['65 gramas', 'enchem a bolsa.'], tom: 'nucleo', lugar: airbag, dura: 10,
      texto: 'Nos airbags clássicos, 2 NaN₃ → 2 Na + 3 N₂. Com 65 g de azida, 1 mol, formam-se 1,5 mol de gás. Nas CNTP, 1,5 × 22,4 dá 33,6 L. Gramas, mol, proporção e litros: é o caminho inteiro.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Bolsa', em: 'bolsa', d: 4, nota: 'Infla antes de o corpo chegar ao volante.' }, { t: 'Nitrogênio', em: 'n2', d: 4, nota: 'É o mesmo gás que forma cerca de 78% do ar.' }, { t: 'Volante', em: 'volante', d: 4, nota: 'A azida fica guardada atrás dele. Hoje há outros sais.' }] },
  ],
  fecho: 'Balanceie, converta em mol, use a proporção e só então volte para a unidade pedida.',
};
