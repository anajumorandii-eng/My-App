import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { MOLECULA } from '../pecasQuimica';
import { escritos, letreiros } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { caixa } from '../pecasPlanta';
import { tubo } from '../pecasCalor';
import { AGUA, copo, forma, IONS, nada, sal, tinta, vaivem } from '../pecasIonicas';

const { sin, min, PI } = Math, ciclo = (t: number, s: number) => (t % s) / s;

/** pH + pOH = 14: quando uma coluna sobe, a outra desce o mesmo tanto. */
const gangorra: Lugar = v => {
  const Y = -2.75, X = 5.95, k = .19; chao(v, Y, '#2c4a72', '#0f1a30'); const po = poeira(v, 120, '#dce8ff', .018), g = () => new THREE.CylinderGeometry(.55, .55, 1, 60).translate(0, .5, 0), A = v.malha(g(), { cor: '#ffd84a', luz: .12, contorno: .8, borda: '#ffffff', lustro: 1.4, relevo: .02 }, { em: [X - .95, Y, 0] }), B = v.malha(g(), { cor: '#ff5a4a', luz: .12, contorno: .8, borda: '#ffffff', lustro: 1.4, relevo: .02 }, { em: [X + .95, Y, 0] }), P = [2, 5, 7, 9], e = escritos(v, [...P.map(p => `pH ${p}`), ...P.map(p => `pOH ${14 - p}`)], .36, '#ffffff', {}, 4);
  letreiros(v, [['soma 14', X, Y + 3.2, 0]], .36, '#ffe08a', {}, 5); v.ponto('a', () => v3(X - .95, Y + .55, .6)); v.ponto('b', () => v3(X + .95, Y + .55, .6)); return t => { po(t); const c = ciclo(t, 16) * 4, i = Math.floor(c) % 4, u = trecho(c - i, 0, .35), d = P[(i + 3) % 4], p = d + (P[i] - d) * u; A.scale.y = p * k; B.scale.y = (14 - p) * k; P.forEach((_, n) => { e(n, v3(X - .95, n === i ? Y + p * k + .42 : 99, .2)); e(n + 4, v3(X + .95, n === i ? Y + (14 - p) * k + .42 : 99, .2)); }); };
};

/** O acetato arranca um H⁺ da água e deixa OH⁻ solto. */
const hidrolise: Lugar = v => {
  const po = poeira(v, 140, '#d0f0ff', .02), X = 5.95, Y = -1.0, A = v.grupoVazio({ em: [X - 1.05, Y, 0], escala: 1.05, gira: [0, 0, .2] }), W = v.grupoVazio({ em: [X + 1.15, Y + .1, 0], escala: 1.05 }); v.malha(forma('acetato'), { ...MOLECULA, luz: .12 }, { pai: A }); v.muitas(bola(.33, 34), { cor: '#f2442f', contorno: .8, borda: '#ffffff', lustro: 1.1, relevo: .015 }, 1, () => {}, { pai: W }); v.malha(bola(.24, 30), { cor: '#f4f6fa', contorno: .8, borda: '#ffffff', lustro: 1.1, relevo: .015 }, { pai: W, em: [.38, -.32, 0] }); const h = v.malha(bola(.25, 34), { ...IONS.H }), de = v3(X + .68, Y - .18, 0), ate = v3(X + .02, Y - .22, .05);
  const ou = soltos(v, bola(.12, 12), { cor: '#8ac8f0', opaco: .25, contorno: .8, relevo: 0 }, 26, () => v3(v.entre(4, 8.4), v.entre(-3, 1), v.entre(-2.5, -1)), 1, {}, .1), e = escritos(v, ['H₂O', 'OH⁻'], .36, '#ffffff', {}, 4); letreiros(v, [['acetato', X - 1.1, Y - 1.05, .3]], .3, '#ffffff', {}, 5); v.ponto('a', () => v3(X - .95, Y + .55, .4)); v.ponto('h', () => h.position); v.ponto('o', () => v3(X + 1.35, Y + .4, .3));
  return t => { po(t); ou.passo(t); const u = ciclo(t, 9), k = trecho(u, .25, .55) * (1 - trecho(u, .93, 1)); h.position.copy(de).lerp(ate, k); h.position.y += .25 * sin(PI * k); W.position.x = X + 1.15 + .25 * k; e(0, v3(X + 1.3, k < .5 ? Y - 1.05 : 99, .3)); e(1, v3(X + 1.45, k < .5 ? 99 : Y - 1.05, .3)); };
};

/** O repolho roxo dá a cor: três sais, três pH. */
const repolho: Lugar = v => {
  const Y = -2.75, X = [5.35, 6.45, 7.55], H = 2.3; chao(v, Y - .1, '#4a3458', '#180e20'); const po = poeira(v, 120, '#f4e0ff', .018), G = v.grupoVazio({ em: [4.2, 0, .35], gira: [0, .5, 0] }); criatura(v, 'repolho', 1.7, { pai: G }, { contorno: .5, borda: '#f0d0ff', lustro: .6 }); encosta(G, Y - .1); v.malha(caixa(3.4, .16, 1.0, .1, 40), { cor: '#a8784a', mancha: '#6a4424', manchas: .6, relevo: .05, contorno: .3, lustro: .4 }, { em: [X[1], Y - .02, 0] });
  (['#c01850', '#5a2aa8', '#0a7a6a'] as const).forEach((c, i) => { tubo(v, .36, H, 1.6, tinta(c, .8), { em: [X[i], Y + .08, 0] }); }); letreiros(v, [['NH₄Cl', X[0], Y + H + .4, 0], ['NaCl', X[1], Y + H + .4, 0], ['acetato', X[2], Y + H + .4, 0]], .27, '#ffffff', {}, 4); v.ponto('a', () => v3(X[0], Y + 1, .36)); v.ponto('n', () => v3(X[1], Y + 1, .36)); v.ponto('b', () => v3(X[2], Y + 1, .36)); v.ponto('r', () => v3(4.25, Y + .95, .7)); return t => po(t);
};

/** AgCl no fundo do copo: sai um par, volta outro. */
const kps: Lugar = v => {
  const Y = -2.85, X = 5.95, H = 3; chao(v, Y, '#33406a', '#11172c'); const po = poeira(v, 120, '#e0e6ff', .018), C = copo(v, 'bequer', H, .76, [X, Y, 0]), d = .19, S = sal(v, 'Ag', 'Cl', [7, 3, 5], d, [X, Y + .2, 0]), de = () => v3(X + v.entre(-.55, .55), S.topo + .02, v.entre(-.35, .35)), ate = () => C.dentro(.5, .92), a = vaivem(v, 'Ag', 6, .085, de, ate), c = vaivem(v, 'Cl', 6, .11, de, ate);
  letreiros(v, [['Kps = [Ag⁺][Cl⁻]', X, Y + H + .35, 0]], .36, '#ffe08a', {}, 8); v.ponto('s', () => v3(X - .3, Y + .5, .6)); v.ponto('i', () => v3(X + .3, Y + 1.65, .7)); return t => { po(t); a(t); c(t); };
};

/** Oxalato de cálcio que passou do limite. */
const pedra: Lugar = v => {
  const po = poeira(v, 150, '#ffe0c8', .02), R = v.grupoVazio({ em: [4.95, -1.05, -.5], gira: [0, .2, 0] }); criatura(v, 'rim-aberto', 3.8, { pai: R }, { contorno: .4, borda: '#ffd0c0', lustro: .7 }); const P = v.grupoVazio({ em: [7.35, -1.25, .3] }); P.add(criatura(v, 'calculo-renal', 1.9, {}, { contorno: .5, borda: '#fff0d8', lustro: .5 }));
  const n = 16, D = Array.from({ length: n }, () => v.naEsfera(1)), s = (['Ca', 'Ox'] as const).map((i, k) => ({ k, m: soltos(v, bola(k ? .1 : .085, 20), IONS[i], n / 2, () => v3(0, 0, 0), 1, { ordem: 6 }, .04) })); v.ponto('r', () => v3(4.6, .2, .3)); v.ponto('p', () => v3(7.35, -.75, .9)); v.ponto('i', () => v3(6.55, -2.35, .8));
  return t => { po(t); P.rotation.y = t * .12; s.forEach(({ k, m }) => m.passo(t, (i, e) => { const q = D[i * 2 + k], u = (ciclo(t, 9) + (i * 2 + k) / n) % 1; e.set(7.35, -1.25, .3).addScaledVector(q, 1.75 - trecho(u, 0, .85) * 1.0); return min(1, u * 8) * (1 - trecho(u, .86, 1)); })); };
};

/** O mesmo AgCl em água pura e em água com NaCl. */
const comum: Lugar = v => {
  const Y = -2.85, X = [4.75, 7.35], H = 2.6; chao(v, Y, '#2a5058', '#0e1e24'); const po = poeira(v, 120, '#dcfff8', .018), d = .17, C = X.map(x => copo(v, 'bequer', H, .74, [x, Y, 0], AGUA)); X.forEach((x, i) => sal(v, 'Ag', 'Cl', i ? [6, 4, 5] : [6, 2, 5], d, [x, Y + .18, 0])); const s = [nada(v, 'Ag', 8, () => C[0].dentro(.35), .08), nada(v, 'Cl', 8, () => C[0].dentro(.35), .11), nada(v, 'Ag', 1, () => C[1].dentro(.5, .8), .08), nada(v, 'Cl', 22, () => C[1].dentro(.42), .11), nada(v, 'Na', 21, () => C[1].dentro(.42), .08)];
  letreiros(v, [['água pura', X[0], Y + H + .3, 0], ['água com NaCl', X[1], Y + H + .3, 0]], .29, '#ffffff', {}, 6); v.ponto('p', () => v3(X[0], Y + 1.3, .8)); v.ponto('c', () => v3(X[1], Y + 1.35, .8)); v.ponto('s', () => v3(X[1], Y + .6, .7)); return t => { po(t); s.forEach(q => q.passo(t)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const equilibriosIonicosII: Mergulho = {
  id: 'summary-quimica-equilibrios-ionicos-ii', materia: 'quimica', orgaos: ['repolho', 'vidraria', 'rim-aberto', 'calculo-renal'], nome: 'O sal que não é neutro',
  atos: [
    { trilho: 'pH e pOH', quando: 'A 25 °C', onde: 'Entre H⁺ e OH⁻', titulo: ['Um sobe,', 'o outro desce.'], tom: 'nervo', lugar: gangorra, dura: 16,
      texto: 'Na água, [H⁺] × [OH⁻] é sempre 10⁻¹⁴ a 25 °C. Por isso pH + pOH = 14. Se o pH é 9, o pOH é 5, e [OH⁻] vale 10⁻⁵ mol/L. As duas concentrações nunca chegam a zero: numa solução ácida ainda há OH⁻, só que muito pouco.',
      gancho: 'Sal na água muda o pH?', planos: plano, retrato: .7,
      rotulos: [{ t: 'pH', em: 'a', d: 4, nota: 'Quanto mais alto, menos H⁺ há na solução.' }, { t: 'pOH', em: 'b', d: 4, nota: 'Quanto mais alto, menos OH⁻ há na solução.' }] },
    { trilho: 'Hidrólise', quando: 'Depois de dissolver', onde: 'Entre o acetato e a água', titulo: ['O íon rouba um H⁺.', 'Sobra OH⁻.'], tom: 'agua', lugar: hidrolise, dura: 9,
      texto: 'O acetato de sódio se dissolve por completo. O Na⁺ não reage com a água. O acetato vem de um ácido fraco e aceita um H⁺ dela, deixando OH⁻ para trás. A solução fica básica. Isso é hidrólise: uma reação do íon com a água, depois da dissolução.',
      gancho: 'Dá para ver essa diferença?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Acetato', em: 'a', d: 4, nota: 'Base conjugada de um ácido fraco: aceita H⁺.' }, { t: 'H⁺ que passa', em: 'h', d: 4, nota: 'Troca o oxigênio da água pelo do acetato.' }, { t: 'Oxigênio da água', em: 'o', d: 4, nota: 'Ao perder o H⁺, a molécula vira OH⁻ e fica solta.' }],
      previsao: { pergunta: 'Um sal de ácido forte com base fraca deixa a água…', opcoes: ['ácida', 'básica'], certa: 0, porque: 'Quem reage com a água é o cátion da base fraca, e ele libera H⁺.' } },
    { trilho: 'Três sais', quando: 'Com suco de repolho', onde: 'Em três tubos', titulo: ['O repolho roxo', 'mostra a cor do pH.'], tom: 'nucleo', lugar: repolho, dura: 12,
      texto: 'O repolho roxo tem um corante que muda com o pH. No NH₄Cl, de base fraca e ácido forte, fica rosado: ácido. No NaCl, de forte com forte, continua roxo: neutro. No acetato de sódio, de base forte e ácido fraco, vai para o verde-azulado: básico.',
      gancho: 'E o sal que não se dissolve?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ácido', em: 'a', d: 4, nota: 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺. Por isso o pH cai.' }, { t: 'Neutro', em: 'n', d: 4, nota: 'Nem Na⁺ nem Cl⁻ reagem com a água. O pH é 7.' }, { t: 'Básico', em: 'b', d: 4, nota: 'O acetato aceita H⁺ da água, e sobra OH⁻ solto.' }, { t: 'Repolho roxo', em: 'r', d: 4, nota: 'As antocianinas dele servem de indicador caseiro.' }] },
    { trilho: 'Kps', quando: 'Com sólido no fundo', onde: 'Num copo com AgCl', titulo: ['Insolúvel?', 'Quase.'], tom: 'profundo', lugar: kps, dura: 12,
      texto: 'O AgCl parece não se dissolver, mas alguns íons saem do sólido enquanto outros voltam. Kps = [Ag⁺][Cl⁻] = 1,8 × 10⁻¹⁰. Num sal AB, a solubilidade s dá Kps = s². Se s fosse 10⁻⁵ mol/L, o Kps seria 10⁻¹⁰. O sólido fica fora da expressão.',
      gancho: 'E quando há íon demais?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sólido', em: 's', d: 4, nota: 'A quantidade dele não altera a concentração na água.' }, { t: 'Íons dissolvidos', em: 'i', d: 4, nota: 'Solução saturada: a mesma taxa que sai é a que volta.' }],
      previsao: { pergunta: 'Num sal AB com s = 10⁻⁴ mol/L, o Kps é…', opcoes: ['10⁻⁴', '10⁻⁸'], certa: 1, porque: 'Kps = s × s = 10⁻⁴ × 10⁻⁴ = 10⁻⁸.' } },
    { trilho: 'A pedra', quando: 'Bebendo pouca água', onde: 'Dentro do rim', titulo: ['Passou do limite.', 'Virou pedra.'], tom: 'sangue', lugar: pedra, dura: 9,
      texto: 'Na urina há íons cálcio e oxalato. Com pouca água, eles se concentram, e o produto das concentrações, Q, pode passar do Kps. Aí o excesso precipita como oxalato de cálcio, o cálculo renal mais comum. Beber água dilui os íons e mantém Q baixo.',
      gancho: 'Dá para forçar um sal a precipitar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Rim em corte', em: 'r', d: 4, nota: 'A urina se junta no centro, onde a pedra costuma crescer.' }, { t: 'Cálculo', em: 'p', d: 4, nota: 'Está ampliado: os comuns têm poucos milímetros.' }, { t: 'Ca²⁺ e oxalato', em: 'i', d: 4, nota: 'Q > Kps precipita. Q < Kps dissolve. Q = Kps é o equilíbrio.' }] },
    { trilho: 'Íon comum', quando: 'Com sal de cozinha', onde: 'No mesmo AgCl', titulo: ['Mais cloreto na água,', 'menos prata.'], tom: 'mata', lugar: comum, dura: 12,
      texto: 'À direita, a água já tinha NaCl. O Cl⁻ extra empurra o equilíbrio de volta para o sólido, e quase não sobra Ag⁺ dissolvida. O Kps é o mesmo nos dois copos. Se há vários metais, o que tem menor solubilidade precipita antes: é a precipitação seletiva.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Só AgCl', em: 'p', d: 4, nota: 'Ag⁺ e Cl⁻ em quantidades iguais. Está ampliado.' }, { t: 'Com íon comum', em: 'c', d: 4, nota: 'O Na⁺, em roxo, só assiste. Quem age é o Cl⁻.' }, { t: 'Mais sólido', em: 's', d: 4, nota: 'A prata que sairia para a água ficou no fundo.' }] },
  ],
  fecho: 'O íon de ácido ou base fraca reage com a água. E Q acima do Kps vira sólido.',
};
