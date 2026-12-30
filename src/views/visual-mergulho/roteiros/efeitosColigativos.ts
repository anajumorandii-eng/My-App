import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { AGUINHA } from '../pecasMembrana';
import { atomo, chama, molecula, MOLECULA, seta, termometro, vidro } from '../pecasQuimica';
import { FORMULA, letreiros } from '../pecasMedida';
import { cacarola, enche, gas, noCilindro, raioDe, soltos, vidraria } from '../pecasLaboratorio';

const { sin, PI } = Math, AGUA: OpcoesDoTecido = { cor: '#5ac0f0', opaco: .3, contorno: 1, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, GRAO: OpcoesDoTecido = { cor: '#ffffff', contorno: .8, borda: '#ffffff', lustro: 1.4, relevo: 0 };

const quantas: Lugar = v => {
  const Y = -2.85, H = 1.75, X = [4.35, 6, 7.65], N = 1.28; chao(v, Y, '#2a2a5a', '#121230'); const po = poeira(v, 120, '#d8e0ff', .018), R = raioDe('bequer', H, H * .5) * .85, onde = () => noCilindro(v, R, .2, N - .1), [ga, gl] = FORMULA.GLICOSE; X.forEach(x => { vidraria(v, 'bequer', H, { em: [x, Y, 0] }); enche(v, 'bequer', H, N, AGUA, { em: [x, Y, 0] }); });
  const p = (i: number) => ({ em: [X[i], Y, 0] as [number, number, number], ordem: 7 }), S = [soltos(v, molecula(ga, gl, .9, 9), MOLECULA, 8, onde, .13, p(0)), soltos(v, bola(.07, 20), atomo('Na'), 8, onde, 1, p(1)), soltos(v, bola(.1, 20), atomo('Cl'), 8, onde, 1, p(1)), soltos(v, bola(.08, 20), atomo('Ca'), 8, onde, 1, p(2)), soltos(v, bola(.1, 20), atomo('Cl'), 16, onde, 1, p(2))];
  letreiros(v, [['i = 1', X[0], Y + H + .28, 0], ['i = 2', X[1], Y + H + .28, 0], ['i = 3', X[2], Y + H + .28, 0]], .34, '#ffe08a', {}, 4); letreiros(v, [['glicose', X[0], Y + .02, .95], ['NaCl', X[1], Y + .02, .95], ['CaCl₂', X[2], Y + .02, .95]], .24, '#ffffff', {}, 5); v.ponto('a', () => v3(X[0], Y + .8, .7)); v.ponto('b', () => v3(X[1], Y + .8, .7)); v.ponto('c', () => v3(X[2], Y + .8, .7)); return t => { po(t); S.forEach(s => s.passo(t)); };
};

const vapor: Lugar = v => {
  const Y = -2.8, X = [4.9, 7.25], R = .88, N = 1.2, T = 2.7; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), g = AGUINHA.g(), A = X.map((x, i) => { vidro(v, [[.01, .03], [R, .03], [R + .03, .1], [R + .03, T], [.01, T + .02]], { em: [x, Y, 0] }, { opaco: .07 }); v.malha(new THREE.CylinderGeometry(R * .985, R * .985, N, 64), AGUA, { em: [x, Y + .04 + N / 2, 0], ordem: 5 }); const eh = (k: number) => i === 1 && k % 3 === 0, face = 54, passa = soltos(v, g, { ...AGUINHA.cor, contorno: .9, borda: '#ffffff', relevo: 0 }, 190, k => { const q = noCilindro(v, R * .93, .1, N - .08); if (k < face) q.y = N; return q; }, k => (k < face && eh(k) ? .0001 : .95), { em: [x, Y, 0], ordem: 7 }, .035), sol = i ? soltos(v, bola(.1, 24), { cor: '#ffb84a', luz: .15, contorno: .9, borda: '#fff4d8', relevo: 0 }, 38, k => { const q = noCilindro(v, R * .92, .15, N - .1); if (k < 18) q.y = N; return q; }, 1, { em: [x, Y, 0], ordem: 7 }, .03) : null; return { passa, sol, v: gas(v, g, { ...AGUINHA.cor, contorno: 1, borda: '#ffffff', luz: .2, relevo: 0 }, i ? 11 : 24, R * .9, 1.15, { em: [x, Y, 0], ordem: 8 }) }; });
  letreiros(v, [['água pura', X[0], Y + T + .3, 0], ['água com soluto', X[1], Y + T + .3, 0]], .27, '#ffffff', {}, 6.4); v.ponto('v', () => v3(X[0], Y + 2.1, .5)); v.ponto('m', () => v3(X[1], Y + 2.1, .5)); v.ponto('s', () => v3(X[1] - .3, Y + N + .04, .75)); return t => { po(t); A.forEach(a => { a.passa.passo(t); a.sol?.passo(t); a.v(t * 1.1, N + .16, T - .1); }); };
};

const ferver: Lugar = v => {
  const Y = -2.85, X = 5.85, YP = Y + .82; chao(v, Y, '#4a2a20', '#220e0a'); const po = poeira(v, 120, '#ffe0c0', .018), P = cacarola(v, 1.75, { em: [X, YP, 0] }), R = P.R * .97, N = 1.28;
  v.malha(new THREE.CylinderGeometry(R, R, N, 80), { ...AGUA, opaco: .36 }, { em: [X, YP + .06 + N / 2, 0], ordem: 5 }); for (const a of [0, 1, 2]) v.malha(caixa(.12, .74, .12, .3, 10), { cor: '#3a3e48', contorno: .5, borda: '#a8b0c0', lustro: 1, relevo: .02 }, { em: [X + 1.2 * sin(a * 2.1 + .5), Y + .37, 1.2 * Math.cos(a * 2.1 + .5)] }); v.malha(new THREE.TorusGeometry(1.25, .055, 14, 90).rotateX(PI / 2), { cor: '#3a3e48', contorno: .5, borda: '#a8b0c0', lustro: 1, relevo: .02 }, { em: [X, Y + .76, 0] }); for (let i = 0; i < 9; i++) chama(v, .09, .46, { em: [X + .72 * sin(i * PI * 2 / 9), Y + .3, .72 * Math.cos(i * PI * 2 / 9)] }); v.malha(new THREE.CylinderGeometry(.8, .9, .26, 60), { cor: '#4a4e58', contorno: .5, borda: '#a8b0c0', lustro: 1, relevo: .02 }, { em: [X, Y + .15, 0] });
  const o = () => noCilindro(v, R * .86, .22, N - .05), na = soltos(v, bola(.07, 20), atomo('Na'), 26, o, 1, { em: [X, YP, 0], ordem: 7 }, .09), cl = soltos(v, bola(.1, 20), atomo('Cl'), 26, o, 1, { em: [X, YP, 0], ordem: 7 }, .09), f = Array.from({ length: 60 }, () => [v.sorte(), v.entre(.25, .5)]), bol = soltos(v, bola(1, 16), { cor: '#ffffff', opaco: .3, contorno: 1.4, borda: '#ffffff', lustro: 1.8, relevo: 0 }, 60, () => noCilindro(v, R * .85, 0, 0), i => .04 + .025 * (i % 4), { em: [X, YP, 0], ordem: 8 }, .02), fumo = soltos(v, bola(1, 14), { cor: '#ffffff', soma: true, opaco: .07, contorno: 0, relevo: 0, pinta: 'alfa *= nv * nv;' }, 40, () => noCilindro(v, R * .7, 0, 0), i => .16 + .06 * (i % 4), { em: [X, YP, 0], ordem: 9 }, .06), F = Array.from({ length: 40 }, () => v.sorte());
  const T = termometro(v, 2.1, { em: [X + .75, YP + .75, .5], gira: [0, 0, -.12] }); T.marca(.82); letreiros(v, [['101 °C', X + 1.62, YP + 1.95, .5]], .36, '#ffe08a', {}, 3.6); v.ponto('t', () => v3(X + 1.05, YP + 2.3, .55)); v.ponto('ion', () => v3(X - .5, YP + .6, .9)); v.ponto('bol', () => v3(X + .35, YP + 1.15, .9));
  return t => { po(t); na.passo(t * 1.8); cl.passo(t * 1.8); bol.passo(t, (i, e) => { const u = (f[i][0] + t * f[i][1]) % 1; e.y = .12 + u * (N - .06); return .4 + .9 * u; }); fumo.passo(t, (i, e) => { const u = (F[i] + t * .16) % 1; e.y = N + u * 1.5; return (.6 + u) * sin(u * PI); }); };
};

const estrada: Lugar = v => {
  const Y = -2.6; chao(v, Y, '#e4eef8', '#a8bcd4'); const flocos = soltos(v, bola(1, 6), { cor: '#ffffff', luz: .5, contorno: .3, relevo: 0 }, 260, () => v3(v.entre(-1, 12), 0, v.entre(-6, 2.5)), i => .014 + .008 * (i % 3), {}, .12), q = Array.from({ length: 260 }, () => v.sorte()); v.malha(caixa(16, .1, 2.6, .12, 70), { cor: '#3a4250', mancha: '#20262e', manchas: .6, relevo: .22, grao: 14, contorno: .15, lustro: .3 }, { em: [5.5, Y + .02, -.35] });
  v.malha(caixa(3.4, .07, 1.5, .5, 40), { cor: '#bfe8ff', opaco: .5, contorno: 1.2, borda: '#ffffff', lustro: 2.2, relevo: .06, grao: 5 }, { em: [4.6, Y + .1, .25], ordem: 5 }); const c = criatura(v, 'carro', 2.7, { em: [6.5, 0, -.75], gira: [0, -PI / 2 + .25, 0] }, { relevo: .03, contorno: .4, borda: '#ffffff', lustro: 1 }); encosta(c, Y + .07); for (let i = 0; i < 16; i++) v.malha(bola(v.entre(.3, .9), 26), { cor: '#f4f9ff', mancha: '#c0d4ea', manchas: .5, relevo: .3, grao: 2, contorno: .5, borda: '#ffffff', lustro: .3 }, { em: [v.entre(1, 11), Y - .12, i % 3 ? v.entre(-3.6, -2.4) : v.entre(1.9, 2.4)], escala: [1.5, .55, .9] });
  const SX = () => v3(v.entre(3.4, 5.9), Y + .16, v.entre(-.2, 1)), sal = soltos(v, caixa(1, 1, 1, .2, 4), GRAO, 130, SX, i => .035 + .012 * (i % 3), {}, 0), poca = v.malha(new THREE.CircleGeometry(1, 80).rotateX(-PI / 2), { cor: '#3a8ac8', opaco: .55, contorno: .3, borda: '#ffffff', lustro: 2.4, relevo: .1, grao: 3 }, { em: [4.65, Y + .15, .4], escala: [1.2, 1, .55], ordem: 6 }); const T = termometro(v, 1.7, { em: [3.95, Y + .75, .5] }); T.marca(.34); letreiros(v, [['−5 °C', 4.62, Y + 1.75, .5]], .32, '#0e3a5a', {}, 3.4);
  v.ponto('sal', () => v3(5.35, Y + .2, .85)); v.ponto('agua', () => v3(4.7, Y + .17, .75)); v.ponto('neve', () => v3(8, Y + .3, .8)); return t => { flocos.passo(t, (i, e) => { e.y = Y + 4.6 * (1 - (q[i] + t * .05) % 1); return undefined; }); sal.passo(0); poca.scale.set(1.2 + .06 * sin(t * .5), 1, .55 + .03 * sin(t * .5)); };
};

const osmose: Lugar = v => {
  const Y = -2.75, X = 6, L = 2.05, P = 1.25, a = 1.45, b = 2.35; chao(v, Y, '#1e3a5a', '#0e1c30'); const po = poeira(v, 120, '#d8ecff', .018); v.malha(new THREE.BoxGeometry(L * 2, 2.9, P), { cor: '#d8ecff', opaco: .07, contorno: 1, borda: '#ffffff', lustro: 1.6, relevo: 0, lado: THREE.DoubleSide }, { em: [X, Y + 1.46, 0], ordem: 14 });
  for (const [s, h] of [[-1, a], [1, b]]) v.malha(new THREE.BoxGeometry(L - .06, h, P - .06), { ...AGUA, cor: s < 0 ? '#5ac0f0' : '#4a9af0' }, { em: [X + s * L / 2, Y + .03 + h / 2, 0], ordem: 5 }); const furos: [number, number][] = []; for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) furos.push([.25 + i * .27, -.42 + k * .28]);
  v.malha(caixa(.07, 2.9, P, .1, 40), { cor: '#ffc890', mancha: '#d88a4a', manchas: .4, relevo: .05, grao: 4, contorno: .8, borda: '#fff0dc', opaco: .8, pinta: 'vec2 f = fract(vec2(vG.y, vG.z) / .28) - .5; if (length(f) < .2) discard;' }, { em: [X, Y + 1.46, 0], ordem: 8 });
  const g = AGUINHA.g(), o: OpcoesDoTecido = { ...AGUINHA.cor, contorno: .9, borda: '#ffffff', relevo: 0 }, dentro = (s: number, h: number) => v3(X + s * v.entre(.15, L - .15), Y + v.entre(.15, h - .08), v.entre(-.5, .5)), w = soltos(v, g, o, 230, i => dentro(i < 85 ? -1 : 1, i < 85 ? a : b), 1, { ordem: 7 }, .06), sol = soltos(v, bola(.13, 26), { cor: '#ffb84a', luz: .12, contorno: .9, borda: '#fff4d8', relevo: 0 }, 26, () => dentro(1, b), 1, { ordem: 7 }, .05), R = Array.from({ length: 26 }, (_, i) => ({ f: v.sorte(), y: furos[(i * 7) % furos.length], w: v.entre(.1, .17) })), anda = soltos(v, g, { ...o, luz: .35 }, 26, () => v3(), 1.15, { ordem: 9 }, .02);
  seta(v, v3(X - .85, Y + 2.05, .3), v3(X + .65, Y + 2.05, .3), .035, '#8ae8ff'); seta(v, v3(X + 1.45, Y + 3.25, 0), v3(X + 1.45, Y + 2.45, 0), .045, '#ffe08a'); letreiros(v, [['π', X + 1.72, Y + 2.95, .1]], .42, '#ffe08a', {}, 1.4); v.ponto('m', () => v3(X, Y + .75, .66)); v.ponto('ag', () => v3(X - 1.1, Y + .9, .6)); v.ponto('so', () => v3(X + 1.2, Y + 1.3, .6)); v.ponto('pi', () => v3(X + 1.45, Y + 2.6, .1));
  return t => { po(t); w.passo(t); sol.passo(t); anda.passo(t, (i, e) => { const r = R[i], u = (r.f + t * r.w) % 1; e.set(X - .9 + u * 1.8, Y + .11 + r.y[0], r.y[1]); return e.y < Y + a ? Math.min(1, sin(u * PI) * 3) : .0001; }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const efeitosColigativos: Mergulho = {
  id: 'summary-quimica-efeitos-coligativos', materia: 'quimica', orgaos: ['vidraria', 'panelas', 'carro'], nome: 'O que importa é quantas são',
  atos: [
    { trilho: 'Contar', quando: 'Com 8 fórmulas em cada', onde: 'Em três copos', titulo: ['Mesma dose,', 'números diferentes.'], tom: 'nucleo', lugar: quantas, dura: 12,
      texto: 'Em cada copo entraram 8 unidades de soluto. A glicose não se separa: 8 partículas. O NaCl vira Na⁺ e Cl⁻: 16. O CaCl₂ vira Ca²⁺ e dois Cl⁻: 24. Os efeitos coligativos só enxergam essa contagem, e não quem são as partículas. O número i é o fator de van’t Hoff.',
      gancho: 'E o que essas partículas fazem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Glicose: 8', em: 'a', d: 4, nota: 'Composto molecular: dissolve inteiro, sem formar íons.' }, { t: 'NaCl: 16', em: 'b', d: 4, nota: 'Efeito em dobro, com a mesma quantidade em mol.' }, { t: 'CaCl₂: 24', em: 'c', d: 4, nota: 'Efeito triplo, se a separação em íons for completa.' }] },
    { trilho: 'Tonoscopia', quando: 'Com a tampa fechada', onde: 'Na superfície da água', titulo: ['Menos água', 'consegue sair.'], tom: 'agua', lugar: vapor, dura: 12,
      texto: 'Na água pura, moléculas da superfície escapam o tempo todo e viram vapor. Com soluto, parte da superfície fica ocupada por partículas que não evaporam. Menos água sai, e a pressão de vapor cai. Os outros efeitos saem deste.',
      gancho: 'E na hora de ferver?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Muito vapor', em: 'v', d: 4, nota: 'Pressão de vapor maior: a água pura é mais volátil.' }, { t: 'Pouco vapor', em: 'm', d: 4, nota: 'Mesma temperatura, mesma água e menos moléculas no ar.' }, { t: 'Soluto', em: 's', d: 4, nota: 'Não é volátil: ocupa o lugar e segura água por perto.' }] },
    { trilho: 'Ebulioscopia', quando: 'Ao salgar a água', onde: 'Na panela em corte', titulo: ['Passou de 100', 'e ainda é líquida.'], tom: 'torax', lugar: ferver, dura: 12,
      texto: 'Para ferver, a pressão de vapor precisa alcançar a pressão do ar. Se o sal a diminuiu, é preciso esquentar mais. Com 1 mol de NaCl (58,5 g) por quilo de água, a fervura começa perto de 101 °C. Na cozinha a pitada de sal quase não muda nada.',
      gancho: 'E do outro lado, no frio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Termômetro', em: 't', d: 4, nota: 'Cada mol de partículas por quilo de água soma 0,52 °C.' }, { t: 'Na⁺ e Cl⁻', em: 'ion', d: 4, nota: 'Dois mols de íons por mol de sal: por isso 1,04 °C.' }, { t: 'Bolhas', em: 'bol', d: 4, nota: 'São de vapor de água. O sal fica todo na panela.' }],
      previsao: { pergunta: 'Mesma quantidade em mol: quem sobe mais a fervura?', opcoes: ['NaCl', 'Glicose'], certa: 0, porque: 'O NaCl libera dois íons por fórmula. A glicose continua sendo uma partícula só.' } },
    { trilho: 'Crioscopia', quando: 'Numa manhã de neve', onde: 'Na estrada congelada', titulo: ['Cinco abaixo de zero,', 'e o gelo derrete.'], tom: 'linfa', lugar: estrada, dura: 12,
      texto: 'O caminhão passa jogando sal na pista. O sal se dissolve na película de água sobre o gelo, e a mistura só congela bem abaixo de 0 °C. A −5 °C ela continua líquida, e o gelo em volta vai derretendo. O sal não esquenta nada: ele baixa o ponto de congelamento.',
      gancho: 'E se houver uma membrana no meio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sal', em: 'sal', d: 4, nota: 'Muitos países usam CaCl₂, que libera três íons.' }, { t: 'Água salgada', em: 'agua', d: 4, nota: 'Líquida a −5 °C. O aditivo do radiador faz o mesmo.' }, { t: 'Neve sem sal', em: 'neve', d: 4, nota: 'Abaixo de 0 °C, continua sólida na beira da pista.' }],
      previsao: { pergunta: 'O sal derrete o gelo porque…', opcoes: ['baixa o congelamento', 'esquenta a pista'], certa: 0, porque: 'A solução salgada congela numa temperatura menor que a da água pura.' } },
    { trilho: 'Osmose', quando: 'Com uma parede furada', onde: 'Entre duas soluções', titulo: ['A água vai', 'atrás do soluto.'], tom: 'profundo', lugar: osmose, dura: 12,
      texto: 'A membrana deixa passar água, mas barra o soluto. A água entra mais no lado concentrado, e o nível dele sobe. A pressão que seria preciso fazer para impedir isso é a pressão osmótica: π = i · M · R · T. É por ela que o soro tem de ser 0,9%.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Semipermeável', em: 'm', d: 4, nota: 'Passa a água, não passa o soluto. A célula tem uma assim.' }, { t: 'Lado diluído', em: 'ag', d: 4, nota: 'Perde água. O nível desce até o equilíbrio.' }, { t: 'Lado concentrado', em: 'so', d: 4, nota: 'Ganha água. Uma hemácia em água pura incha e estoura.' }, { t: 'Pressão osmótica', em: 'pi', d: 4, nota: 'Aperte mais que π e a água volta: é assim que se dessaliniza.' }] },
  ],
  fecho: 'Quanto mais partículas dissolvidas, menos vapor, fervura mais alta, congelamento mais baixo.',
};
