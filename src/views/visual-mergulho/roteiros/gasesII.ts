import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { ATOMO, chama, molecula, MOLECULA, seta, vidro } from '../pecasQuimica';
import { FORMULA, letreiros, type Formula } from '../pecasMedida';
import { gas, soltos } from '../pecasLaboratorio';

const { sin, cos, PI } = Math, ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1, GAS: OpcoesDoTecido = { ...MOLECULA, luz: .12 }, de = (f: Formula, det = 14) => molecula(FORMULA[f][0], FORMULA[f][1], .9, det);
const METAL: OpcoesDoTecido = { cor: '#8a93a4', mancha: '#5a6274', manchas: .4, relevo: .03, contorno: .5, borda: '#ffffff', lustro: 1.6 };
/** Cilindro com êmbolo: `h` é a altura do gás, e cada peso é um atm a mais. */
function embolo(v: Vivo, x: number, Y: number, R: number, T: number, h: number, pesos: number) {
  vidro(v, [[.01, .03], [R, .03], [R + .04, .1], [R + .04, T]], { em: [x, Y, 0] }, { opaco: .09 }); const G = v.grupoVazio({ em: [x, Y + h, 0] }); v.malha(new THREE.CylinderGeometry(R * .985, R * .985, .14, 70).translate(0, .07, 0), METAL, { pai: G }); v.malha(new THREE.CylinderGeometry(.07, .07, .3, 24).translate(0, .28, 0), METAL, { pai: G }); v.malha(new THREE.CylinderGeometry(R * .7, R * .7, .07, 60).translate(0, .46, 0), METAL, { pai: G });
  for (let i = 0; i < pesos; i++) v.malha(new THREE.CylinderGeometry(R * .42, R * .46, .26, 50).translate(0, .64 + i * .29, 0), { cor: '#c8963a', mancha: '#8a6020', manchas: .4, relevo: .04, contorno: .6, borda: '#fff0c0', lustro: 1.7 }, { pai: G }); return G;
}

const combinada: Lugar = v => {
  const Y = -2.75, X = [4.75, 7.15], R = .92, h = [.62, 2.48]; chao(v, Y, '#4a2a20', '#220e0a'); const po = poeira(v, 120, '#ffe0c0', .018), g = X.map((x, i) => { embolo(v, x, Y, R, i ? 3.05 : 2.1, h[i], i ? 0 : 1); return gas(v, de('N2'), GAS, 26, R * .88, .25, { em: [x, Y, 0], ordem: 7 }); }); for (let i = 0; i < 6; i++) chama(v, .08, .34, { em: [X[1] + .5 * sin(i * PI / 3), Y - .02, 1.05 + .1 * cos(i * PI / 3)] });
  letreiros(v, [['2 atm · 300 K', X[0], Y + 2.42, 0]], .27, '#ffffff', {}, 6); letreiros(v, [['1 atm · 600 K', X[1], Y + 3.42 - .52, 1.2]], .27, '#ffffff', {}, 6); letreiros(v, [['5 L', X[0] - .35, Y + .5, 1.2], ['20 L', X[1], Y + .5, 1.2]], .42, '#ffe08a', {}, 3); v.ponto('a', () => v3(X[0] + .45, Y + .35, .8)); v.ponto('b', () => v3(X[1] + .5, Y + 1.9, .8)); v.ponto('p', () => v3(X[0], Y + 1.4, .4)); return t => { po(t); g.forEach((q, i) => q(t * (i ? 1.8 : 1), .16, h[i] - .1)); };
};

const clapeyron: Lugar = v => {
  const Y = -2.55, X = 6.1, R = 1.05, h = 1.75; chao(v, Y, '#1e2a5a', '#0c1230'); const po = poeira(v, 120, '#d8e0ff', .016), G = embolo(v, X, Y, R, 2.55, h, 1), g = gas(v, de('N2'), GAS, 30, R * .88, .28, { em: [X, Y, 0], ordem: 7 }); for (let i = 0; i < 7; i++) chama(v, .08, .32, { em: [X + .62 * sin(i * PI * 2 / 7), Y - .28, .3 + .4 * cos(i * PI * 2 / 7)] }); seta(v, v3(X + R + .28, Y + .95, 0), v3(X + R + .28, Y + h, 0), .03, '#8ae8ff'); seta(v, v3(X + R + .28, Y + .85, 0), v3(X + R + .28, Y + .08, 0), .03, '#8ae8ff');
  letreiros(v, [['P', X - .75, Y + 2.62, .3], ['V', X + R + .66, Y + .92, 0], ['n', X - R - .36, Y + .92, 0], ['T', X - .95, Y - .16, .9]], .44, '#ffe08a', {}, 1.4); letreiros(v, [['P · V = n · R · T', X, .62, 0]], .42, '#ffffff', {}, 7); v.ponto('p', () => v3(X + .3, G.position.y + .8, .4)); v.ponto('v', () => v3(X + R + .28, Y + 1.3, .1)); v.ponto('n', () => v3(X - .3, Y + .9, .8)); v.ponto('t', () => v3(X + .3, Y - .1, .8)); return t => { po(t); const y = h + .025 * sin(t * 2.2); G.position.y = Y + y; g(t * 1.4, .16, y - .1); };
};

const dalton: Lugar = v => {
  const Y = -2.8, X = [4.35, 5.95, 7.55], R = .66, T = 2.15; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), n2 = de('N2'), o2 = de('O2'), S = X.flatMap((x, i) => { vidro(v, [[.01, .03], [R, .03], [R + .04, .1], [R + .04, T], [R, T + .05], [.01, T + .05]], { em: [x, Y, 0] }, { opaco: .09 }); const p = { em: [x, Y, 0] as [number, number, number], ordem: 7 }; return [...(i !== 1 ? [gas(v, n2, GAS, 16, R * .86, .25, p)] : []), ...(i ? [gas(v, o2, GAS, 8, R * .86, .25, p)] : [])]; });
  letreiros(v, [['N₂', X[0], Y + T + .72, 0], ['O₂', X[1], Y + T + .72, 0], ['N₂ + O₂', X[2], Y + T + .72, 0]], .3, '#ffffff', {}, 4); letreiros(v, [['4,92 atm', X[0], Y + T + .33, 0], ['2,46 atm', X[1], Y + T + .33, 0], ['7,38 atm', X[2], Y + T + .33, 0]], .28, '#ffe08a', {}, 5); letreiros(v, [['+', (X[0] + X[1]) / 2, Y + 1.1, .2], ['=', (X[1] + X[2]) / 2, Y + 1.1, .2]], .4, '#ffe08a', {}, 1.2); v.ponto('n', () => v3(X[0], Y + 1.2, .6)); v.ponto('o', () => v3(X[1], Y + 1.2, .6)); v.ponto('t', () => v3(X[2], Y + 1.2, .6)); return t => { po(t); S.forEach((g, i) => g(t * (1.2 + .1 * i), .2, T - .12)); };
};

const fundo: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#c8b888', '#6a7a68'); const po = poeira(v, 170, '#c8f4ff', .02), G = criatura(v, 'cilindro-mergulho', 12.123 * .31, { em: [5.6, 0, -.1], gira: [0, .5, -.06] }, { contorno: .6, borda: '#ffffff', lustro: 1.2, relevo: .02, pinta: 'if (min(cor.r, min(cor.g, cor.b)) > .55) cor = vec3(1., .74, .08);' }); encosta(G, Y - .08); criatura(v, 'coral-galho', 1.9, { em: [3.7, Y + .45, -1.5] }); criatura(v, 'coral-cerebro', 1.3, { em: [8.3, Y + .3, -.9] }); criatura(v, 'estrela-do-mar', .8, { em: [4.3, Y + .1, .8], gira: [.1, .4, 0] });
  const C = v3(7.45, -1.55, .2), R = .82; v.malha(bola(R, 60), { cor: '#8adcff', opaco: .1, contorno: 1.4, borda: '#ffffff', lustro: 2, relevo: 0 }, { em: [C.x, C.y, C.z], ordem: 12 }); v.malha(new THREE.TorusGeometry(R * 1.01, .035, 12, 110), { cor: '#c8a060', contorno: .6, borda: '#fff0c0', lustro: 1.5, relevo: .01 }, { em: [C.x, C.y, C.z] }); const p = { em: [C.x, C.y, C.z] as [number, number, number], ordem: 7 }, a = gas(v, de('N2'), GAS, 16, R * .68, .21, p), b = gas(v, de('O2'), GAS, 4, R * .68, .21, p);
  const n = 44, F = Array.from({ length: n }, () => [v.sorte(), v.entre(-.3, .3), v.entre(.7, 1.3)]), bol = soltos(v, bola(1, 22), { cor: '#e8fbff', opaco: .28, contorno: 1.5, borda: '#ffffff', lustro: 2, relevo: 0 }, n, () => v3(), i => .035 + .02 * (i % 4), { ordem: 11 }, .03); v.ponto('c', () => v3(5.6, -1.3, .8)); v.ponto('ar', () => v3(C.x + .2, C.y + .1, .9)); v.ponto('b', () => v3(6.35, .45, .2)); return t => { po(t); a(t, -R * .6, R * .6); b(t * .95, -R * .6, R * .6); bol.passo(t, (i, e) => { const u = (F[i][0] + t * .07 * F[i][2]) % 1; e.set(6.1 + F[i][1] * (.4 + u) + .12 * sin(u * 9 + i), .1 + u * 3.6, .1 + F[i][1] * .6); return .6 + u * 1.5; }); };
};

const BROMO: OpcoesDoTecido = { ...ATOMO, cor: '#d8602a', luz: .15 }, AR: OpcoesDoTecido = { ...ATOMO, cor: '#5ab8ff', luz: .15 };
const difusao: Lugar = v => {
  const Y = -2.7, X = 6, L = 1.95, A = 2.1, P = 1.15; chao(v, Y, '#5a3a24', '#26160c'); const po = poeira(v, 120, '#ffe0b8', .018); v.malha(new THREE.BoxGeometry(L * 2, A, P), { cor: '#d8ecff', opaco: .08, contorno: 1, borda: '#ffffff', lustro: 1.8, relevo: 0, lado: THREE.DoubleSide }, { em: [X, Y + A / 2 + .02, 0], ordem: 14 }); for (const s of [-1, 1]) for (const y of [0, A]) v.malha(new THREE.CylinderGeometry(.018, .018, L * 2, 10).rotateZ(PI / 2), { cor: '#e8f6ff', luz: .3, contorno: .6, relevo: 0 }, { em: [X, Y + .02 + y, s * P / 2] }); const porta = v.malha(caixa(.05, A + .1, P - .04, .1, 24), METAL, { em: [X, Y + A / 2, 0] }), vai = (x: number) => { const m = ((x % 2) + 2) % 2; return m > 1 ? 2 - m : m; };
  const n = 62, D = Array.from({ length: n * 2 }, (_, i) => ({ s: i < n ? -1 : 1, x: v.entre(.06, .94), a: v.entre(0, 2), b: v.entre(0, 2), w: [v.entre(.25, .6), v.entre(.3, .7), v.entre(.3, .7)], fim: v.entre(-.95, .95), f: v.entre(0, 6) })), m = [0, 1].map(k => v.muitas(bola(k ? .062 : .085, 18), k ? AR : BROMO, n, () => {}, { ordem: 7 })), o = new THREE.Object3D(); v.ponto('br', () => v3(X - 1.5, Y + 1.4, .55)); v.ponto('ar', () => v3(X + 1.5, Y + 1.4, .55)); v.ponto('p', () => v3(X, porta.position.y + .5, .55));
  return t => { po(t); const u = ciclo(t, 18, .72), abre = trecho(u, .12, .24), e = suave(trecho(u, .2, .85)); porta.position.y = Y + A / 2 + abre * (A + .7); D.forEach((d, i) => { const ini = d.s * (.08 + .84 * vai(d.x + t * d.w[0] * .35)), fim = d.fim * cos(t * .22 + d.f) * .9; o.position.set(X + L * .95 * (ini + (fim - ini) * e), Y + .14 + (A - .25) * vai(d.a + t * d.w[1] * .5), (P - .2) * (vai(d.b + t * d.w[2] * .5) - .5)); o.updateMatrix(); m[i < n ? 0 : 1].setMatrixAt(i % n, o.matrix); }); m.forEach(q => { q.instanceMatrix.needsUpdate = true; }); };
};

const efusao: Lugar = v => {
  const Y = -2.75, X = 4.3, R = .85, H = [Y + 2.2, Y + .72]; chao(v, Y, '#2a1e4a', '#100a22'); const po = poeira(v, 120, '#e8d8ff', .018); const F = (['H2', 'O2'] as const).map((f, i) => { const y = H[i]; v.malha(bola(R * .78, 60), { cor: '#d8ecff', opaco: .1, contorno: 1.3, borda: '#ffffff', lustro: 2, relevo: 0 }, { em: [X, y, 0], ordem: 14 }); const g = gas(v, de(f), GAS, 14, R * .52, .24, { em: [X, y, 0], ordem: 7 }); v.malha(new THREE.TorusGeometry(.07, .022, 12, 40).rotateY(PI / 2), { cor: '#ffe08a', luz: .5, contorno: .6, relevo: 0 }, { em: [X + R * .78, y, 0] }); const n = i ? 4 : 16, S = Array.from({ length: n }, (_, k) => [k / n + v.entre(0, .02), v.entre(-.22, .22), v.entre(-.3, .3)]), m = v.muitas(de(f), GAS, n, () => {}, { ordem: 7 }), o = new THREE.Object3D(); return (t: number) => { g(t * (i ? .6 : 2.4), -R * .5, R * .5); S.forEach(([a, b, c], k) => { const u = (a + t * (i ? .055 : .055)) % 1; o.position.set(X + R * .8 + u * 3.1, y + b * u * 1.4, c * u); o.rotation.set(k + t, k * 2 + t * .7, 0); o.scale.setScalar(.26 * Math.min(1, u * 12, (1 - u) * 8)); o.updateMatrix(); m.setMatrixAt(k, o.matrix); }); m.instanceMatrix.needsUpdate = true; }; });
  letreiros(v, [['H₂ · 2 g/mol', 6.6, H[0] + .62, 0], ['O₂ · 32 g/mol', 6.6, H[1] + .66, 0]], .27, '#ffffff', {}, 6); letreiros(v, [['4×', 8.15, H[0] - .5, .3], ['1×', 8.15, H[1] - .45, .3]], .42, '#ffe08a', {}, 2); v.ponto('h', () => v3(6.4, H[0], .2)); v.ponto('o', () => v3(6.4, H[1] - .75, .2)); v.ponto('f', () => v3(X + R * .78, H[0], .1)); return t => { po(t); F.forEach(f => f(t)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const gasesII: Mergulho = {
  id: 'summary-quimica-estudo-dos-gases-ii', materia: 'quimica', orgaos: ['cilindro-mergulho', 'coral-galho', 'coral-cerebro', 'estrela-do-mar'], nome: 'Quando tudo muda ao mesmo tempo',
  atos: [
    { trilho: 'Equação geral', quando: 'Aliviando e aquecendo', onde: 'Sob dois êmbolos', titulo: ['Duas mudanças,', 'um só resultado.'], tom: 'bancada', lugar: combinada, dura: 12,
      texto: 'A mesma porção de gás, antes e depois. Tirar o peso corta a pressão de 2 para 1 atm: sozinho, isso dobra o volume. Passar de 300 para 600 K dobra de novo. Resultado: de 5 L para 20 L. Em toda a mudança, P vezes V dividido por T fica igual.',
      gancho: 'E sem um antes para comparar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Antes', em: 'a', d: 4, nota: '2 × 5 ÷ 300 = 0,033. Guarde este número para comparar.' }, { t: 'Depois', em: 'b', d: 4, nota: '1 × 20 ÷ 600 = 0,033. O mesmo, com tudo diferente.' }, { t: 'Peso', em: 'p', d: 4, nota: 'O ar já faz 1 atm. O peso soma mais 1 atm.' }],
      previsao: { pergunta: 'P cai à metade e T (K) dobra. O volume…', opcoes: ['quadruplica', 'fica igual'], certa: 0, porque: 'Cada mudança dobra o volume: 2 × 2 = 4. As duas empurram para o mesmo lado.' } },
    { trilho: 'Clapeyron', quando: 'Num instante só', onde: 'Num cilindro parado', titulo: ['Três medidas', 'contam as moléculas.'], tom: 'nucleo', lugar: clapeyron, dura: 12,
      texto: 'Se você sabe a pressão, o volume e a temperatura, já sabe quantos mols há ali dentro, seja qual for o gás. A constante R faz a ponte: 0,082 atm·L/(mol·K). Com 1 mol, 1 atm e 273 K, o volume dá 22,4 L. O número famoso sai daqui.',
      gancho: 'E se houver dois gases?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pressão', em: 'p', d: 4, nota: 'Em atm, para combinar com o R de 0,082 desta conta.' }, { t: 'Volume', em: 'v', d: 4, nota: 'Em litros. Se vier em mL, divida por 1000 antes.' }, { t: 'Mols', em: 'n', d: 4, nota: 'Massa dividida pela massa molar: n = m ÷ M.' }, { t: 'Temperatura', em: 't', d: 4, nota: 'Sempre em kelvin. Este é o erro mais comum da prova.' }] },
    { trilho: 'Dalton', quando: 'Ao juntar dois gases', onde: 'Em frascos de 10 L', titulo: ['Cada um empurra', 'como se fosse só.'], tom: 'agua', lugar: dalton, dura: 12,
      texto: 'Frascos de 10 L a 300 K. Dois mols de N₂ fazem 4,92 atm; um mol de O₂ faz 2,46 atm. Ponha os três mols num frasco só: 7,38 atm. As moléculas estão tão longe que uma não atrapalha a outra. A pressão total é a soma das parciais.',
      gancho: 'Quem depende dessa conta?', planos: plano, retrato: .7,
      rotulos: [{ t: '2 mol de N₂', em: 'n', d: 4, nota: 'P = nRT ÷ V: 2 × 0,082 × 300 ÷ 10 = 4,92 atm.' }, { t: '1 mol de O₂', em: 'o', d: 4, nota: 'Metade dos mols, metade da pressão. O tipo do gás não importa.' }, { t: 'Juntos', em: 't', d: 4, nota: 'O₂ é um terço dos mols e responde por um terço da pressão.' }],
      previsao: { pergunta: 'Pressão parcial de um gás é…', opcoes: ['fração molar × total', 'massa × total'], certa: 0, porque: 'O que conta é a fração em mol: 1/3 de 7,38 dá 2,46 atm para o oxigênio.' } },
    { trilho: 'No fundo do mar', quando: 'A 10 metros', onde: 'Ao lado do cilindro', titulo: ['O mesmo ar', 'pesa em dobro.'], tom: 'profundo', lugar: fundo, dura: 13,
      texto: 'A cada 10 metros de água a pressão ganha 1 atm. A 10 m são 2 atm, e o ar do cilindro chega nessa pressão ao pulmão. O oxigênio, que é 21% do ar, sai de 0,21 para 0,42 atm. Lá embaixo, até o oxigênio em excesso é tóxico: daí a conta.',
      gancho: 'E como os gases se misturam?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cilindro', em: 'c', d: 4, nota: 'Guarda ar a cerca de 200 atm. O regulador solta aos poucos.' }, { t: 'Ar respirado', em: 'ar', d: 4, nota: '79% de N₂ e 21% de O₂, em qualquer profundidade.' }, { t: 'Bolhas', em: 'b', d: 4, nota: 'Crescem ao subir: a pressão cai e o volume aumenta.' }] },
    { trilho: 'Difusão', quando: 'Ao tirar a divisória', onde: 'Numa caixa de vidro', titulo: ['Ninguém mexeu', 'e misturou.'], tom: 'citosol', lugar: difusao, dura: 16,
      texto: 'De um lado, um gás pesado e alaranjado; do outro, um gás leve. Levante a divisória. Cada molécula só segue o próprio caminho, aos trancos, e em pouco tempo os dois lados têm a mesma mistura. É assim que o cheiro do café atravessa a casa.',
      gancho: 'Quem chega primeiro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gás pesado', em: 'br', d: 4, nota: 'Anda mais devagar que o leve, na mesma temperatura.' }, { t: 'Gás leve', em: 'ar', d: 4, nota: 'Mais rápido, chega antes ao outro lado da caixa.' }, { t: 'Divisória', em: 'p', d: 4, nota: 'Sem ela, os dois se misturam sozinhos e não voltam.' }] },
    { trilho: 'Efusão', quando: 'Por um furo minúsculo', onde: 'Dois balões iguais', titulo: ['O leve foge', 'quatro vezes mais.'], tom: 'nucleo', lugar: efusao, dura: 12,
      texto: 'Na mesma temperatura, molécula leve é mais rápida. A lei de Graham diz quanto: a velocidade cai com a raiz da massa molar. O O₂ pesa 16 vezes o H₂, e a raiz de 16 é 4: ele fica para trás.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Hidrogênio', em: 'h', d: 4, nota: 'Escapam 16 moléculas no tempo em que saem 4 de oxigênio.' }, { t: 'Oxigênio', em: 'o', d: 4, nota: 'Mesma energia média, massa maior, velocidade menor.' }, { t: 'Furo', em: 'f', d: 4, nota: 'O balão de festa com hélio murcha mais cedo por isso.' }] },
  ],
  fecho: 'P·V = n·R·T, com T em kelvin: some os gases, divida pela fração e nada mais escapa.',
};
