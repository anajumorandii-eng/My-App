import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { ATOMO, atomo, molecula, MOLECULA, vidro } from '../pecasQuimica';
import { bico, FORMULA, letreiros, reacao, type Formula, type Posta } from '../pecasMedida';

const { sin, cos, PI, sqrt } = Math, OURO = '#ffe08a', COR = { C: '#5a6476', H: '#f4f6fa', O: '#f2442f' } as const;
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const amostra: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#4a3424', '#20140c'); const po = poeira(v, 120, '#ffe8c8', .018), c = .2, T = (['C', 'H', 'O'] as const).flatMap((s, j) => Array.from({ length: [40, 7, 53][j] }, (_, i) => ({ s, p: v3([4.45, 5.95, 7.4][j] + (i % 4 - 1.5) * c, Y + (Math.floor(i / 4) + .5) * c, 0) }))), ordem = T.map((_, i) => [v.sorte(), i]).sort((a, b) => a[0] - b[0]).map(q => q[1]), bloco = T.map(() => v3()); ordem.forEach((k, i) => bloco[k].set(5.95 + (i % 5 - 2) * c, Y + (Math.floor(i / 25) + .5) * c + .75, (Math.floor(i / 5) % 5 - 2) * c));
  const m = v.muitas(caixa(c * .92, c * .92, c * .92, .22, 7), { ...ATOMO, cor: '#ffffff', luz: .05, contorno: .7 }, 100, (i, _, k) => { k.set(COR[T[i].s]); }), o = new THREE.Object3D(), at = (i: number, h: number) => v3(T[i].p.x, Y + h, .2); letreiros(v, [['C 40%', 4.45, Y + .2, .8], ['H 6,7%', 5.95, Y + .2, .8], ['O 53,3%', 7.4, Y + .2, .8]], .26, '#ffffff', {}, 4); v.ponto('c', () => at(0, 1.7)); v.ponto('h', () => v3(5.95, Y + .42, .2)); v.ponto('o', () => at(60, 2.3));
  return t => { po(t); const u = ciclo(t, 13, .72); T.forEach(({ p }, i) => { const d = (i % 17) * .008, k = suave(trecho(u, .14 + d, .42 + d)) * (1 - suave(trecho(u, .92, 1))); o.position.copy(bloco[i]).lerp(p, k); o.position.y += sin(k * PI) * .7; o.rotation.set(k * PI, k * PI, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

const emMol: Lugar = v => {
  const Y = -2.6; chao(v, Y, '#2a3a5a', '#121a2c'); const po = poeira(v, 120, '#d8e4ff', .018), L = [['C', 4.5, 40, 3.33, '40 ÷ 12 = 3,33'], ['H', 6.1, 6.7, 6.7, '6,7 ÷ 1 = 6,7'], ['O', 7.7, 53.3, 3.33, '53,3 ÷ 16 = 3,33']] as const, hg = (g: number) => g / 53.3 * 2.5, hm = (n: number) => n / 6.7 * 2.5;
  const B = L.map(([s, x, g]) => { v.malha(new THREE.CylinderGeometry(.3, .3, hg(g), 60, 1, true).translate(0, hg(g) / 2, 0), { cor: COR[s], opaco: .16, contorno: 1.4, borda: '#ffffff', relevo: 0, lustro: .8, lado: THREE.DoubleSide }, { em: [x - .36, Y, -.1], ordem: 4 }); v.malha(new THREE.CylinderGeometry(.3, .3, hg(g), 60).translate(0, hg(g) / 2, 0), { ...ATOMO, cor: COR[s], opaco: .5 }, { em: [x - .36, Y, -.1], escala: [.96, 1, .96], ordem: 3 }); return v.malha(new THREE.CylinderGeometry(.3, .3, 1, 60).translate(0, .5, 0), { ...ATOMO, cor: COR[s], luz: .12 }, { em: [x + .34, Y, .15] }); });
  letreiros(v, L.map(l => [l[4], l[1], .3, .1] as const), .25, OURO, {}, 6.4); v.ponto('g', () => v3(7.34, Y + 2.2, .3)); v.ponto('mol', () => v3(6.44, Y + 1.7, .4)); v.ponto('ig', () => v3(4.84, Y + .9, .4)); return t => { po(t); const u = ciclo(t, 11, .8); B.forEach((b, i) => { b.scale.y = Math.max(.01, hm(L[i][3]) * suave(trecho(u, .08 + i * .05, .4 + i * .05))); }); };
};

const minima: Lugar = v => {
  const po = poeira(v, 150, '#d8f0ff', .016), M = v.malha(molecula(FORMULA.CH2O[0], FORMULA.CH2O[1], 1.05, 44), MOLECULA, { em: [6.0, -.62, 0], escala: 1.05 }); letreiros(v, [['3,33 ÷ 3,33 = 1', 4.75, -2.05, .2], ['6,7 ÷ 3,33 = 2', 6.15, -2.5, .2], ['3,33 ÷ 3,33 = 1', 7.55, -2.05, .2]], .235, '#ffffff', {}, 6.2); letreiros(v, [['CH₂O = 30', 7.65, -.6, 0]], .32, OURO, {}, 4.6);
  v.ponto('c', () => M.localToWorld(v3(-.1, .05, .4))); v.ponto('h', () => M.localToWorld(v3(-.5, -.3, .2))); v.ponto('o', () => M.localToWorld(v3(0, .75, .3))); return t => { po(t); M.rotation.set(.12 * sin(t * .4), .5 * sin(t * .45), 0); };
};

const irmas: Lugar = v => {
  const po = poeira(v, 150, '#e0ffe8', .016), L = [['CH2O', 4.25, .1, .62], ['C2H4O2', 5.0, -1.95, .56], ['GLICOSE', 7.25, -.8, .82]] as const, M = L.map(([f, x, y, k]) => v.malha(molecula(FORMULA[f][0], FORMULA[f][1], .95, 34), MOLECULA, { em: [x, y, 0], escala: k })); letreiros(v, [['30', 5.15, .1, .1], ['60', 6.05, -1.95, .1], ['180', 7.25, -2.5, .1]], .36, OURO, {}, 2.6);
  v.ponto('f', () => v3(4.25, .5, .3)); v.ponto('a', () => v3(4.8, -1.6, .3)); v.ponto('g', () => v3(7.25, .2, .3)); return t => { po(t); M.forEach((m, i) => { m.rotation.set(i === 2 ? .95 + .15 * sin(t * .3) : .1 * sin(t * .5), t * .28 + i, 0); m.position.y = L[i][2] + .04 * sin(t + i * 2); }); };
};

const seisVezes: Lugar = v => {
  const po = poeira(v, 150, '#f0e0ff', .016), A = Array.from({ length: 6 }, (_, i) => { const a = i * PI / 3 + .3; return ['CH2O' as Formula, cos(a) * 1.55, sin(a) * 1.35, 0, a * 1.7] as Posta; }), R = reacao(v, A, [['GLICOSE', 0, 0, 0, 0]], { em: [6.1, -1.05, 0], escala: .92 }, .8); letreiros(v, [['180 ÷ 30 = 6', 6.1, -2.95, .6]], .36, OURO, {}, 5.2); v.ponto('c', () => R.G.localToWorld(R.onde[0].clone().add(v3(0, .2, .2)))); v.ponto('o', () => R.G.localToWorld(R.onde[21].clone().add(v3(0, .2, .2))));
  return t => { po(t); const u = ciclo(t, 12, .74); R.move(trecho(u, .18, .52) * (1 - trecho(u, .92, 1)), t); R.G.rotation.set(.55 + .1 * sin(t * .4), .35 * sin(t * .35), 0); };
};

const combustao: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#1e4a4a', '#0e2424'); const po = poeira(v, 120, '#d8fff4', .018), TY = -.72, V: OpcoesDoTecido = { cor: '#dff2ff', opaco: .16, contorno: 1.2, borda: '#ffffff', lustro: 1.7, relevo: 0 }; bico(v, 1.55, { em: [4.7, Y, 0] }, .55, '#6ab8ff'); v.tubo([v3(3.75, TY, 0), v3(4.7, TY, 0), v3(5.55, TY, 0)], .24, { ...V, lado: THREE.DoubleSide }, { ordem: 13 }, 40, 44); v.tubo([v3(5.5, TY, 0), v3(6.1, TY, 0), v3(6.35, TY - .1, 0), v3(6.4, TY - .6, 0)], .06, V, { ordem: 13 }, 50, 20); v.tubo([v3(6.65, TY - .5, 0), v3(6.7, TY - .05, 0), v3(7.05, TY + .08, 0), v3(7.55, TY - .05, 0), v3(7.62, TY - .6, 0)], .06, V, { ordem: 13 }, 60, 20);
  v.malha(caixa(.5, .09, .22, .4, 14), { cor: '#e8e4dc', contorno: .5, lustro: .4, relevo: .02 }, { em: [4.7, TY - .15, 0] }); const am = v.malha(bola(.11, 34), { cor: '#fffaf0', mancha: '#5a4a3a', manchas: .4, luz: .3, relevo: .15, grao: 5 }, { em: [4.7, TY - .06, 0], escala: [1.6, .7, .8] }), H = 1.45; for (const [x, cor, n] of [[6.52, '#4a7cff', 1], [7.75, '#f0ead8', 2]] as const) { vidro(v, [[.01, .03], [.4, .03], [.46, .12], [.46, H], [.3, H + .14], [.3, H + .24]], { em: [x, Y, 0] }); v.malha(new THREE.CylinderGeometry(.29, .24, .22, 34), { cor: '#a86a3a', mancha: '#7a4a24', manchas: .5, relevo: .04 }, { em: [x, Y + H + .28, 0] }); v.muitas(bola(.085, 12), { cor, contorno: .6, borda: '#ffffff', lustro: .8, relevo: .08, grao: 4 }, 190, (_, o, c) => { const a = v.sorte() * PI * 2, r = sqrt(v.sorte()) * .36; o.position.set(x + cos(a) * r, Y + .13 + v.sorte() * (n === 1 ? .92 : .98), sin(a) * r); c.setScalar(v.entre(.8, 1.1)); }); }
  const rota = new THREE.CatmullRomCurve3([v3(4.7, TY + .02, 0), v3(5.5, TY, 0), v3(6.1, TY, 0), v3(6.36, TY - .15, 0), v3(6.4, TY - .7, 0), v3(6.55, Y + .7, .1), v3(6.66, TY - .55, 0), v3(6.72, TY - .05, 0), v3(7.05, TY + .08, 0), v3(7.55, TY - .05, 0), v3(7.62, TY - .7, 0), v3(7.75, Y + .7, .1)]), p = v3(), mk = (f: 'H2O' | 'CO2', n: number) => v.muitas(molecula(FORMULA[f][0], FORMULA[f][1], .9, 16), MOLECULA, n, () => {}), A = mk('H2O', 12), C = mk('CO2', 14), o = new THREE.Object3D(), anda = (m: typeof A, n: number, ate: number, t: number, k: number) => { for (let i = 0; i < n; i++) { const u = ((t * .09 + i / n + k) % 1 + 1) % 1 * ate; rota.getPointAt(u, p); o.position.copy(p).add(v3(.03 * sin(i * 3 + t), .05 * cos(i * 2 + t * 1.3), .05 * sin(i * 5))); o.rotation.set(t + i, t * .8 + i, 0); o.scale.setScalar(.2 * Math.min(1, u * 14, (ate - u) * 14)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
  v.ponto('am', () => v3(4.7, TY + .18, .2)); v.ponto('agua', () => v3(6.5, Y + .75, .5)); v.ponto('co2', () => v3(7.8, Y + .75, .5)); return t => { po(t); am.scale.setScalar(1).set(1.6, .7, .8).multiplyScalar(1 - .5 * ciclo(t, 20, .3)); anda(A, 12, .52, t, 0); anda(C, 14, 1, t, .04); void mistura; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]); void atomo;
export const formulas: Mergulho = {
  id: 'summary-quimica-determinacao-de-formulas-quimicas', materia: 'quimica', orgaos: ['bunsen'], nome: 'Da porcentagem à molécula',
  atos: [
    { trilho: 'Percentual', quando: 'Em 100 g de amostra', onde: 'Cada cubo é 1 g', titulo: ['Separe', 'por elemento.'], tom: 'bancada', lugar: amostra, dura: 13,
      texto: 'A análise de um composto deu 40% de carbono, 6,7% de hidrogênio e 53,3% de oxigênio. O truque é imaginar 100 g: a porcentagem vira grama. São 40 g de C, 6,7 g de H e 53,3 g de O. Isso é a fórmula percentual. Ela ainda não diz quantos átomos há.',
      gancho: 'O hidrogênio é mesmo o menor?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbono: 40 g', em: 'c', d: 4, nota: 'Quarenta cubos de 1 g, os cinzentos. São 40%.' }, { t: 'Hidrogênio: 6,7 g', em: 'h', d: 4, nota: 'Pouca massa, porque cada átomo de H é muito leve.' }, { t: 'Oxigênio: 53,3 g', em: 'o', d: 4, nota: 'Mais da metade da massa do composto. É o maior.' }] },
    { trilho: 'Em mol', quando: 'Ao dividir pela massa', onde: 'Massa e mol lado a lado', titulo: ['O mais leve', 'é o mais numeroso.'], tom: 'nervo', lugar: emMol, dura: 11,
      texto: 'Coluna de trás: gramas. Coluna da frente: mols. Dividindo pela massa atômica, tudo muda: 3,33 mols de C, 6,7 de H e 3,33 de O. O hidrogênio, que era o menor em massa, passa a ser o maior em número. Fórmula conta átomos, então o que vale é o mol.',
      gancho: 'E como virar número inteiro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Massa', em: 'g', d: 4, nota: 'Comparar gramas direto é o erro mais comum aqui.' }, { t: 'Hidrogênio', em: 'mol', d: 4, nota: 'Divide por 1: o dobro de mols dos outros dois.' }, { t: 'Carbono e oxigênio', em: 'ig', d: 4, nota: 'Massas diferentes, mesma quantidade de átomos.' }] },
    { trilho: 'Mínima', quando: 'Ao dividir pelo menor', onde: 'Na menor proporção', titulo: ['Um, dois,', 'um.'], tom: 'profundo', lugar: minima, dura: 11,
      texto: 'Divida os três valores pelo menor deles, 3,33. Dá 1 de C, 2 de H e 1 de O: CH₂O. É a fórmula mínima, a menor proporção de inteiros. Se aparecer 1,5, não arredonde: multiplique tudo por 2. Se for 1,33, por 3.',
      gancho: 'É essa a substância?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Um carbono', em: 'c', d: 4, nota: '3,33 ÷ 3,33 = 1. É o menor, por isso vira 1.' }, { t: 'Dois hidrogênios', em: 'h', d: 4, nota: '6,7 ÷ 3,33 dá 2, com um arredondamento mínimo.' }, { t: 'Um oxigênio', em: 'o', d: 4, nota: 'A massa da unidade: 12 + 2 + 16 = 30. Guarde esse 30.' }],
      previsao: { pergunta: 'A mínima CH₂O já diz qual é a substância?', opcoes: ['Sim', 'Não'], certa: 1, porque: 'Várias substâncias têm a mesma proporção. Falta a massa molar.' } },
    { trilho: 'Irmãs', quando: 'Com a mesma proporção', onde: 'Entre três moléculas', titulo: ['Mesma mínima,', 'outra substância.'], tom: 'linfa', lugar: irmas, dura: 12,
      texto: 'Formaldeído, ácido acético e glicose: conserva de museu, vinagre e açúcar do sangue. As três têm 40% de C, 6,7% de H e 53,3% de O. A porcentagem sozinha não as separa. O que muda é a massa molar: 30, 60 e 180 g/mol.',
      gancho: 'A nossa tem 180. E agora?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Formaldeído', em: 'f', d: 4, nota: 'CH₂O: a molecular é igual à mínima. Fator 1.' }, { t: 'Ácido acético', em: 'a', d: 4, nota: 'C₂H₄O₂: duas vezes a mínima. É o do vinagre.' }, { t: 'Glicose', em: 'g', d: 4, nota: 'C₆H₁₂O₆: seis vezes a mínima, com 24 átomos.' }] },
    { trilho: 'Molecular', quando: 'Com 180 g/mol', onde: 'Seis unidades juntas', titulo: ['Quantas mínimas', 'cabem na massa?'], tom: 'nucleo', lugar: seisVezes, dura: 12,
      texto: 'Divida a massa molar pela massa da mínima: 180 ÷ 30 = 6. Multiplique todos os índices por 6: C₆H₁₂O₆, a glicose. É só uma conta de átomos: na natureza ela não se forma juntando seis formaldeídos. O fator é sempre inteiro. Se não for, refaça a conta.',
      gancho: 'E se só derem a queima?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbonos', em: 'c', d: 4, nota: '1 × 6 = 6 carbonos na molécula inteira de glicose.' }, { t: 'Oxigênios', em: 'o', d: 4, nota: '1 × 6 = 6 oxigênios. Os hidrogênios são 12.' }] },
    { trilho: 'Combustão', quando: 'Ao queimar 3,0 g', onde: 'Do tubo aos frascos', titulo: ['A queima', 'entrega a fórmula.'], tom: 'citosol', lugar: combustao, dura: 13,
      texto: 'Um frasco retém a água, 1,8 g, e o outro retém o CO₂, 4,4 g. São 0,2 mol de H e 0,1 de C, ou 1,4 g. O oxigênio sai por diferença: 1,6 g, 0,1 mol. A proporção se repete: CH₂O.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Amostra', em: 'am', d: 4, nota: 'Só com C, H e O, queimada em excesso de O₂.' }, { t: 'Retém a água', em: 'agua', d: 4, nota: 'Cada H₂O traz dois H: não esqueça de dobrar.' }, { t: 'Retém o CO₂', em: 'co2', d: 4, nota: 'Cada CO₂ traz um carbono da amostra. Um para um.' }] },
  ],
  fecho: 'Massa vira mol, mol vira proporção, e a massa molar diz quantas vezes ela se repete.',
};
