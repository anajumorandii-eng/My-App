import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { seta, VIDRO } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { bolhas } from '../pecasEletro';
import { caixa } from '../pecasPlanta';
import { soltos } from '../pecasLaboratorio';
import { caixaDeVidro, GAS, gasNaCaixa, gelos, muda, tubo } from '../pecasCalor';

const { sin, exp, min, PI, cos, sqrt } = Math, ciclo = (t: number, s: number) => (t % s) / s;

const garrafa: Lugar = v => {
  const Y = -2.9, X = 5.7, D = 4.7; chao(v, Y, '#2a5a6a', '#0e2430'); const po = poeira(v, 120, '#d8f8ff', .018), G = v.grupoVazio({ em: [X, Y + D * .46, 0] }); criatura(v, 'garrafa-ramune', D, { pai: G }, { ...VIDRO, cor: '#a8e8f0', pintado: false, mapa: undefined, opaco: .12, contorno: 1.5, borda: '#f0ffff', lustro: 2.2 }); G.updateMatrixWorld(true); const c = new THREE.Box3().setFromObject(G), alto = c.max.y - c.min.y; G.position.y += Y - c.min.y;
  const b = bolhas(v, 80, '#ffffff', () => { const w = v.entre(0, PI * 2), r = .42 * sqrt(v.sorte()); return v3(X + cos(w) * r, Y + v.entre(.15, .6), sin(w) * r); }, Y + alto * .55, { ordem: 6 }, .05), co = soltos(v, muda('CO2', 10), { ...GAS }, 12, () => v3(X + v.entre(-.1, .1), Y + alto + .02, 0), .32, {}, .02), q = Array.from({ length: 12 }, () => [v.sorte(), v.entre(-1, 1), v.entre(-.4, .6)]); v.malha(new THREE.CylinderGeometry(.55, .55, alto * .5, 60), { cor: '#d8f4c8', opaco: .22, contorno: .6, borda: '#ffffff', lustro: 1.2, relevo: 0 }, { em: [X, Y + alto * .28, 0], ordem: 4 });
  v.ponto('l', () => v3(X - .15, Y + 1, .5)); v.ponto('g', () => v3(X + .45, Y + alto + .3, .2)); v.ponto('b', () => v3(X + .2, Y + 1.7, .45)); return t => { po(t); b(t); co.passo(t, (i, e) => { const u = (q[i][0] + t * .1) % 1; e.x += q[i][1] * u * 1.5; e.y += u * 1.15; e.z += q[i][2] * u; return min(1, u * 8, (1 - u) * 5); }); };
};

/** Três tubos de FeSCN²⁺: o do meio é a referência, os outros receberam íon. */
const tubos: Lugar = v => {
  const Y = -2.75, X = [4.7, 5.95, 7.2], r = .4, H = 2.6; chao(v, Y - .25, '#5a3030', '#1e0c0c'); const po = poeira(v, 120, '#ffe0d0', .018), liq = (cor: string, op: number) => ({ cor, opaco: op, contorno: .3, borda: cor, lustro: .8, relevo: 0, luz: .12 }); tubo(v, r, H, 2.0, liq('#e8803a', .45), { em: [X[0], Y, 0] }); tubo(v, r, H, 2.0, liq('#b02408', .72), { em: [X[1], Y, 0] }); tubo(v, r, H, 2.0, liq('#3c0202', .93), { em: [X[2], Y, 0] }); v.malha(caixa(3.9, .16, 1.15, .12, 40), { cor: '#a8784a', mancha: '#6a4424', manchas: .6, relevo: .05, contorno: .3, lustro: .4 }, { em: [X[1], Y - .1, 0] });
  const g = [soltos(v, bola(.075, 18), { cor: '#ffffff', luz: .3, contorno: .6, relevo: 0 }, 9, () => v3(X[0] + v.entre(-.12, .12), Y + 2.75, 0), 1, {}, .02), soltos(v, bola(.075, 18), { cor: '#ffc04a', luz: .4, contorno: .6, relevo: 0 }, 9, () => v3(X[2] + v.entre(-.12, .12), Y + 2.75, 0), 1, {}, .02)], q = Array.from({ length: 9 }, (_, i) => i / 9);
  letreiros(v, [['− Fe³⁺', X[0], Y + 3.05, .1], ['+ Fe³⁺', X[2], Y + 3.05, .1]], .3, '#ffffff', {}, 4); v.ponto('a', () => v3(X[0], Y + 1, .4)); v.ponto('m', () => v3(X[1], Y + 1, .4)); v.ponto('c', () => v3(X[2], Y + 1, .4)); return t => { po(t); g.forEach((s, k) => s.passo(t, (i, e) => { const u = (q[i] + t * .12) % 1; if (!k) e.y = -99; else e.y -= u * 1.1; return min(1, u * 8, (1 - u) * 5); })); };
};

/** O êmbolo desce e quatro moléculas viram duas. */
const aperto: Lugar = v => {
  const Y = -2.8, X = 5.95, W = 2.9, H = 3.2, D = 1.6, n = 12; chao(v, Y - .06, '#2a4a7a', '#0e1a34'); const po = poeira(v, 110, '#d8e8ff', .018), a = gasNaCaixa(v, muda('N2', 8), { ...GAS }, n, [W, H, D], .42, [X, Y, 0]), b = gasNaCaixa(v, muda('H2', 8), { ...GAS }, n * 3, [W, H, D], .42, [X, Y, 0]), c = gasNaCaixa(v, muda('NH3', 8), { ...GAS }, n * 2, [W, H, D], .44, [X, Y, 0]); caixaDeVidro(v, W, H, D, [X, Y, 0]);
  const P = v.grupoVazio(); v.malha(caixa(W * .97, .2, D * .96, .1, 40), { cor: '#c8d0dc', contorno: .6, borda: '#ffffff', lustro: 1.8, relevo: .01 }, { pai: P, em: [0, .1, 0] }); v.malha(new THREE.CylinderGeometry(.13, .13, 1.5, 40), { cor: '#a8b0c0', contorno: .6, borda: '#ffffff', lustro: 1.8, relevo: .01 }, { pai: P, em: [0, .9, 0] }); v.ponto('p', () => v3(X + .9, P.position.y + .15, .75)); v.ponto('n', () => v3(X - .8, Y + .55, .8)); v.ponto('q', () => v3(X + .6, Y + 1.15, .8));
  return t => { po(t); const u = ciclo(t, 14), s = trecho(u, .2, .42) * (1 - trecho(u, .92, 1)), h = H * (1 - .45 * s), k = trecho(u, .34, .66) * (1 - trecho(u, .92, 1)); P.position.set(X, Y + h, 0); const f = (cabe: (i: number) => boolean) => (i: number, p: THREE.Vector3) => { p.y *= h / H; return cabe(i) ? 1 : 0; }; a(t * .9, f(i => i >= n * .6 * k)); b(t * 1.2, f(i => i >= n * 3 * .6 * k)); c(t * .8, f(i => i < n * 2 * (.25 + .6 * k))); };
};

/** O mesmo gás no gelo e na água quente. */
const banho: Lugar = v => {
  const Y = -2.75, X = [4.8, 7.3]; chao(v, Y, '#40506a', '#141c2c'); const po = poeira(v, 120, '#e8eeff', .018), cuba = (x: number, cor: string) => { caixaDeVidro(v, 1.9, 1.25, 1.6, [x, Y + .02, 0]); v.malha(new THREE.BoxGeometry(1.84, .95, 1.54), { cor, opaco: .2, contorno: .2, borda: '#ffffff', lustro: 1, relevo: 0 }, { em: [x, Y + .52, 0], ordem: 6 }); }; cuba(X[0], '#9ad8ff'); cuba(X[1], '#c8dcec'); gelos(v, 1.5, { em: [X[0] - .3, Y + .75, .35], gira: [.3, .5, 0] }); gelos(v, 1.3, { em: [X[0] + .3, Y + .7, -.35], gira: [.8, 1.6, .3] });
  tubo(v, .36, 2.5, 0, GAS, { em: [X[0], Y + .3, 0] }); tubo(v, .36, 2.5, 0, GAS, { em: [X[1], Y + .3, 0] }); const g = (x: number, cor: string, op: number) => v.malha(new THREE.CapsuleGeometry(.32, 1.7, 16, 50), { cor, borda: cor, opaco: op, luz: .12, contorno: .2, relevo: 0, lustro: .5 }, { em: [x, Y + 1.52, 0], ordem: 5 }); g(X[0], '#ecd0a0', .16); g(X[1], '#4a1604', .92); const va = soltos(v, bola(1, 14), { cor: '#ffffff', opaco: .16, soma: true, contorno: 0, relevo: 0, luz: .4, pinta: 'alfa *= pow(nv, 1.6);' }, 16, () => v3(X[1] + v.entre(-.8, .8), Y + 1.05, v.entre(-.5, .5)), () => .22, { ordem: 12 }, .05), q = Array.from({ length: 16 }, () => v.sorte());
  letreiros(v, [['no gelo', X[0], Y - .25, 1.1], ['na água quente', X[1], Y - .25, 1.1]], .29, '#ffffff', {}, 6); v.ponto('f', () => v3(X[0], Y + 1.95, .35)); v.ponto('q', () => v3(X[1], Y + 1.95, .35)); return t => { po(t); va.passo(t, (i, e) => { const u = (q[i] + t * .12) % 1; e.y += u * 1.3; e.x += .15 * sin(u * 5 + i); return u * (1 - u) * 4; }); };
};

const chegada: Lugar = v => {
  const Y = -2.6, x0 = 4.2, L = 3.9, po = poeira(v, 120, '#e0ffe0', .02), T = 2.25, f = (k: number) => (u: number) => T * (1 - exp(-u * k)), p = (g: (u: number) => number, z: number) => Array.from({ length: 50 }, (_, i) => v3(x0 + L * i / 49, Y + g(i / 49), z)), A = f(3.6), B = f(13), o = (cor: string) => ({ cor, luz: .35, contorno: .7, borda: '#ffffff', lustro: 1.2, relevo: 0 }); v.tubo(p(A, 0), .06, o('#e8783a'), {}, 130, 16); v.tubo(p(B, .12), .06, o('#3ac87a'), {}, 130, 16); v.malha(new THREE.BoxGeometry(L, .015, .015), { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0 }, { em: [x0 + L / 2, Y + T + .08, 0] });
  seta(v, v3(x0, Y - .1, 0), v3(x0 + L + .35, Y - .1, 0), .03, '#ffffff'); seta(v, v3(x0, Y - .1, 0), v3(x0, Y + 3.1, 0), .03, '#ffffff'); letreiros(v, [['tempo', x0 + L - .2, Y - .38, 0], ['amônia', x0 + .75, Y + 3.1, 0]], .27, '#ffffff', {}, 5); const b = [A, B].map((_, i) => v.malha(bola(.14, 30), { cor: i ? '#c0ffd8' : '#ffd0a8', luz: .7, contorno: .6, relevo: 0 })); v.ponto('c', () => v3(x0 + L * .13, Y + B(.13), .15)); v.ponto('s', () => v3(x0 + L * .27, Y + A(.27), .1)); v.ponto('t', () => v3(x0 + L * .9, Y + T + .05, .1));
  return t => { po(t); const u = min(1, ciclo(t, 11) * 1.15); b[0].position.set(x0 + L * u, Y + A(u), .06); b[1].position.set(x0 + L * u, Y + B(u), .18); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const deslocamentoDeEquilibrio: Mergulho = {
  id: 'summary-quimica-deslocamento-de-equilibrio', materia: 'quimica', orgaos: ['garrafa-ramune', 'gelos'], nome: 'Mexeu, ele responde',
  atos: [
    { trilho: 'A garrafa', quando: 'Logo depois de abrir', onde: 'Num refrigerante', titulo: ['Abriu, e o gás', 'começou a fugir.'], tom: 'agua', lugar: garrafa, dura: 12,
      texto: 'Fechada, a garrafa estava em equilíbrio: saía e voltava CO₂ ao líquido no mesmo ritmo. Ao abrir, o gás escapa e a pressão dele cai. O sistema repõe o que perdeu, e o CO₂ dissolvido vira bolha. É o princípio de Le Chatelier: a resposta diminui o efeito da mudança.',
      gancho: 'E se a mudança for pôr mais reagente?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂ que escapa', em: 'g', d: 4, nota: 'Sem ele por cima, menos gás volta para o líquido.' }, { t: 'Bolhas', em: 'b', d: 4, nota: 'O CO₂ dissolvido passando a gás para repor.' }, { t: 'Líquido', em: 'l', d: 4, nota: 'Vai ficando com menos gás, até o novo equilíbrio.' }] },
    { trilho: 'Concentração', quando: 'Pondo e tirando ferro', onde: 'Em três tubos', titulo: ['A cor mostra', 'para onde ele foi.'], tom: 'bancada', lugar: tubos, dura: 12,
      texto: 'Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺, que é vermelho. O tubo do meio é a referência. No da direita entrou mais Fe³⁺: o equilíbrio foi para os produtos e escureceu. No da esquerda, o Fe³⁺ foi retirado, e ele voltou para os reagentes. Kc é o mesmo nos três.',
      gancho: 'E se tudo for gás?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Com menos Fe³⁺', em: 'a', d: 4, nota: 'O produto se desfaz para repor o íon retirado.' }, { t: 'Referência', em: 'm', d: 4, nota: 'Mostra o equilíbrio antes de qualquer mudança.' }, { t: 'Com mais Fe³⁺', em: 'c', d: 4, nota: 'Parte do ferro extra é consumida e forma produto.' }],
      previsao: { pergunta: 'Acrescentar SCN⁻ deixaria o tubo…', opcoes: ['mais vermelho', 'mais claro'], certa: 0, porque: 'SCN⁻ também é reagente: o equilíbrio se desloca para formar FeSCN²⁺.' } },
    { trilho: 'Pressão', quando: 'Com o êmbolo descendo', onde: 'Na síntese da amônia', titulo: ['Apertou?', 'Quatro viram duas.'], tom: 'nucleo', lugar: aperto, dura: 14,
      texto: 'Em N₂ + 3 H₂ ⇌ 2 NH₃, há quatro moléculas de um lado e duas do outro. Comprimir a mistura favorece o lado com menos gás, e surge mais amônia. Se os dois lados tivessem o mesmo número de mols de gás, a pressão não deslocaria nada.',
      gancho: 'E esquentar, ajuda?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Êmbolo', em: 'p', d: 4, nota: 'Ao descer, diminui o volume e aumenta a pressão.' }, { t: 'Amônia', em: 'n', d: 4, nota: 'Menos mols de gás: favorecida pela pressão alta.' }, { t: 'N₂ e H₂', em: 'q', d: 4, nota: 'Quatro mols de gás para cada dois de amônia.' }] },
    { trilho: 'Temperatura', quando: 'No frio e no quente', onde: 'No mesmo gás', titulo: ['O calor escolhe', 'o lado que o absorve.'], tom: 'bancada', lugar: banho, dura: 12,
      texto: 'N₂O₄ incolor ⇌ 2 NO₂ castanho, com ΔH positivo. Na água quente, o equilíbrio vai para o lado que absorve calor, e o gás escurece. No gelo, volta para o incolor. É a única mudança que altera o valor de Kc. Na amônia, exotérmica, esquentar diminui o rendimento.',
      gancho: 'Então por que usar catalisador?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Quase incolor', em: 'f', d: 4, nota: 'No frio predomina o N₂O₄, e o Kc é menor.' }, { t: 'Castanho', em: 'q', d: 4, nota: 'No quente predomina o NO₂, e o Kc é maior.' }],
      previsao: { pergunta: 'Numa reação exotérmica, aumentar a temperatura desloca para…', opcoes: ['os produtos', 'os reagentes'], certa: 1, porque: 'O sentido inverso é o endotérmico, que absorve o calor fornecido.' } },
    { trilho: 'Catalisador', quando: 'Com e sem ele', onde: 'Na produção de amônia', titulo: ['Chega antes,', 'ao mesmo lugar.'], tom: 'mata', lugar: chegada, dura: 11,
      texto: 'As duas curvas param na mesma altura. O catalisador acelera igualmente a reação direta e a inversa: chega ao equilíbrio mais cedo, sem aumentar o rendimento. Na indústria, usam-se cerca de 200 atm, uns 450 °C e ferro como catalisador, um acordo entre rendimento e pressa.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Com catalisador', em: 'c', d: 4, nota: 'Sobe depressa: menor energia de ativação.' }, { t: 'Sem catalisador', em: 's', d: 4, nota: 'Demora mais, mas chega à mesma quantidade.' }, { t: 'Mesmo rendimento', em: 't', d: 4, nota: 'Kc não muda, porque a temperatura é a mesma.' }] },
  ],
  fecho: 'O equilíbrio responde diminuindo o efeito da mudança. Catalisador só apressa a chegada.',
};
