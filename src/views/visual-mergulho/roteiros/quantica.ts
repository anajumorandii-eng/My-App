import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { corda, ONDA_A, ONDA_B, pontos } from '../pecasOnda';

const { PI, sin, cos, exp, min, max, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), VERM = '#ff6a4a', VERDE = '#6aff8a', VIOL = '#b08aff';
/** Pacote de luz: uma ondinha curta que anda inteira. */
const pacote = (v: Vivo, x0: number, x1: number, cor: string) => { const c = corda(v, x0, x1, { cor, r: .03, n: 420, contorno: 0, luz: 1.2, pinta: 'if (abs(vP.x - centro) > .42) discard;', uniforms: { centro: { value: 0 } }, cabeca: 'uniform float centro;' }), U = (c.M.material as THREE.ShaderMaterial).uniforms; return (x: number, y: number, l: number, A = .2) => { c.M.visible = x > x0 - .4 && x < x1 + .4; U.centro.value = x; c(z => y + A * exp(-(((z - x) / .22) ** 2)) * sin(2 * PI * (z - x) / l)); }; };

const pacotes: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 90, '#e4e0ff', .016), Y = [-.5, -1.4, -2.3], L = [.2, .145, .095], K = [VERM, VERDE, VIOL], P = Y.map((_, i) => [0, 1, 2].map(() => pacote(v, 4.3, 7.0, K[i]))), T = ['1,8 eV', '2,3 eV', '3,1 eV'].map((s, i) => placar(v, [s], .3, K[i], 5)); Y.forEach((y, i) => v.malha(new THREE.CylinderGeometry(.16, .22, .5, 40).rotateZ(-PI / 2), { cor: K[i], luz: .4, lustro: 1.2, contorno: .6, relevo: 0 }, { em: [4.0, y, 0] })); 'abc'.split('').forEach((c, i) => v.ponto(c, () => v3(5.6, Y[i] + .22, 0)));
  return t => { po(t); P.forEach((q, i) => q.forEach((p, j) => p(4.35 + ((t * .8 + j * .95) % 2.85), Y[i], L[i]))); T.forEach((q, i) => q(0, v3(7.65, Y[i], .1))); };
};
/** Placa de metal, um feixe por vez; só o violeta paga a saída. */
const placa = (v: Vivo, em: [number, number, number], h = 1.1) => v.malha(new THREE.BoxGeometry(.22, h, 1.1), { cor: '#c8d0dc', mancha: '#98a2b2', manchas: .5, relevo: .08, grao: 3, lustro: 1.7, contorno: .5, borda: '#ffffff' }, { em });
/** O ciclo tem duas fases que não se misturam: o fóton voa e é absorvido; só depois o elétron sai. Juntas, o elétron parecia saltar antes da batida. */
const batida = (t: number) => { const p = fase(t, 6, .2); return { voo: Math.min(1, p / .5), fuga: max(0, (p - .5) / .5) }; };
const arranca: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), Y = [-.65, -2.05], X = 7.1, K = [VERM, VIOL], P = K.map(k => pacote(v, 3.8, X - .1, k)), E = pontos(v, 8, ONDA_B, .085, { luz: 1.2 }), T = [placar(v, ['1,8 < 2,3: nada sai'], .25, VERM, 12), placar(v, ['3,1 − 2,3 = 0,8 eV'], .25, VIOL, 12)]; Y.forEach(y => placa(v, [X, y, 0])); let e = v3(6, -1.6, 0); v.ponto('m', () => v3(X, Y[0] + .55, 0)); v.ponto('e', () => e.clone());
  return t => { po(t); const { voo, fuga: h } = batida(t); P.forEach((q, i) => q(3.9 + voo * (X + .5 - 3.9), Y[i], i ? .095 : .2)); Y.forEach((y, i) => [0, 1, 2, 3].forEach(j => { const b = v3(X - .1 + .03 * sin(t * 5 + j * 2 + i), y + .38 - j * .25, .4 - (j % 2) * .3); if (i && j === 1 && h > 0) { e = v3(X - .15 - h * 2.6, y + .13 + h * .42, .3); E(i * 4 + j, e); } else { if (i && j === 1) e = b.clone(); E(i * 4 + j, b); } })); T.forEach((q, i) => q(0, v3(5.3, Y[i] - .5, .2))); };
};
const reta: Lugar = v => {
  chao(v, -3.1, '#1f3a5a', '#132640'); const po = poeira(v, 90, '#cfe8ff', .016), h = .414, g = grafico(v, { em: [4.35, -2.6, 0], w: 3.4, h: 2.2, T: 16, Y: [0, 4.2], nomes: ['f (10¹⁴ Hz)', 'Ec (eV)'], curvas: [{ f: f => max(0, h * f - 2.3), cor: ONDA_A, de: 2.3 / h }, { f: f => max(0, h * f - 4.3), cor: ONDA_B, de: 4.3 / h }], marcas: [['5,6', 2.3 / h, -.35], ['10,4', 4.3 / h, -.35]], letra: .18 }); v.ponto('s', () => g.em(13)); v.ponto('z', () => v3(g.px(14.5), g.py(h * 14.5 - 4.3), 0)); v.ponto('c', () => v3(g.px(2.3 / h), g.py(0), 0)); return t => { po(t); g.poe(5.6 + fase(t, 7, .6) * 9); };
};
const intensa: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), Y = [-.45, -2.05], X = 7.3, n = [1, 4], P = Y.map((_, i) => Array.from({ length: n[i] }, () => pacote(v, 3.8, X - .1, VIOL))), E = pontos(v, 5, ONDA_B, .085, { luz: 1.2 }), T = [placar(v, ['fraca: 1 elétron'], .25, '#ffffff', 10), placar(v, ['forte: 4 elétrons'], .25, '#ffffff', 10)]; Y.forEach(y => placa(v, [X, y, 0], 1.15)); v.ponto('a', () => v3(4.6, Y[0] + .2, 0)); v.ponto('b', () => v3(4.6, Y[1] + .5, 0)); let e = v3(6, -2, 0); v.ponto('e', () => e.clone());
  return t => { po(t); const { voo, fuga: h } = batida(t); let k = 0; P.forEach((L, i) => L.forEach((q, j) => { const y = Y[i] + (n[i] > 1 ? .4 - j * .27 : 0), o = n[i] > 1 ? (j % 2) * .22 : 0; q(3.9 - o + voo * (X + .5 - 3.9 + o), y, .095, .11); const b = v3(X - .15 - h * 2.4, y + h * (.35 - j * .12), .3); E(k++, b, h > 0 ? 1 : 0); if (!i) e = h > 0 ? b : v3(X - .1, y, .3); })); T.forEach((q, i) => q(0, v3(5.3, Y[i] - (i ? .68 : .42), .2))); };
};
/** Um elétron por vez, e as faixas aparecem sozinhas. */
const fendas: Lugar = v => {
  chao(v, -2.95, '#1a1a34', '#101022'); const po = poeira(v, 120, '#ffffff', .014), X = 5.35; [[-.55, .7], [.55, .7]].forEach(([z, l]) => v.malha(new THREE.BoxGeometry(.08, 1.7, l), { cor: '#8a96a8', lustro: 1.3, contorno: .5, relevo: .03 }, { em: [X, -1.35, z] })); v.malha(new THREE.BoxGeometry(.08, 1.7, .12), { cor: '#8a96a8', lustro: 1.3, contorno: .5, relevo: .03 }, { em: [X, -1.35, 0] }); const g = v.grupoVazio({ em: [7.35, -1.35, 0], gira: [0, -.55, 0] }); v.malha(new THREE.BoxGeometry(1.75, 2.0, .06), { cor: '#0c1828', relevo: 0, contorno: .6, borda: '#8fc8ff', lustro: .4 }, { pai: g, em: [0, 0, -.05] });
  const N = 900; let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, D: [number, number][] = []; while (D.length < N) { const a = r() * 2 - 1; if (r() < cos(a * 9.4) ** 2 * exp(-((a / .62) ** 2))) D.push([a * .82, (r() * 2 - 1) * .92]); } const M = v.muitas(new THREE.CircleGeometry(.016, 10), { cor: '#a8f0ff', luz: 1.3, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, N, () => {}, { pai: g, em: [0, 0, 0], ordem: 9 }), q = new THREE.Object3D(); D.forEach(([x, y], i) => { q.position.set(x, y, 0); q.updateMatrix(); M.setMatrixAt(i, q.matrix); }); M.instanceMatrix.needsUpdate = true; M.frustumCulled = false; const E = pontos(v, 1, ONDA_B, .07, { luz: 1.4 }); v.malha(new THREE.CylinderGeometry(.14, .2, .5, 40).rotateZ(-PI / 2), { cor: '#c8743a', lustro: 1.3, contorno: .5, relevo: 0 }, { em: [4.0, -1.35, 0] }); const T = placar(v, ['10 elétrons', '100 elétrons', '900 elétrons'], .28, '#ffffff', 8); v.ponto('c', () => v3(4.0, -1.1, 0)); v.ponto('f', () => v3(X, -.5, 0)); v.ponto('t', () => v3(7.35, -.35, 0));
  return t => { po(t); const u = fase(t, 14, .2), n = floor(min(1, u * 1.18) ** 2.4 * (N - 4)) + 4; M.count = n; const k = (t * 1.6) % 1, a = k < .42 ? k / .42 : (k - .42) / .58, j = floor(t * 1.6) % 2 ? .13 : -.13; E(0, k < .42 ? v3(4.2 + a * (X - 4.2), -1.35, a * j) : v3(X + a * (7.1 - X), -1.35 + a * .3 * sin(floor(t * 1.6) * 2.1), j)); T(n < 60 ? 0 : n < 420 ? 1 : 2, v3(7.1, -2.75, .3)); };
};

export const quantica: Mergulho = {
  id: 'summary-fisica-nocoes-basicas-de-fisica-quantica', materia: 'fisica', orgaos: [], nome: 'A luz aos pedaços',
  atos: [
    { trilho: 'Os pacotes', quando: 'Desde 1900', onde: 'Dentro de um feixe de luz', titulo: ['A luz chega', 'em pedaços.'], tom: 'noite', lugar: pacotes, dura: 7, planos: plano, retrato: .5,
      texto: 'A luz não entrega energia aos poucos, e sim em pacotes, os fótons. Cada um carrega E = h·f, em que h é a constante de Planck. Não existe meio fóton. O vermelho leva 1,8 eV; o verde, 2,3; o violeta, 3,1. Mais frequência, pacote mais caro. Em 1900 Planck usou a ideia; em 1905 Einstein a levou a sério.',
      gancho: 'Que diferença isso faz?', rotulos: [{ t: 'Fóton vermelho', em: 'a', d: 4, nota: 'Frequência baixa, o pacote mais barato dos três.' }, { t: 'Fóton verde', em: 'b', d: 4, nota: 'Um elétron-volt é 1,6 × 10⁻¹⁹ J: quase nada.' }, { t: 'Fóton violeta', em: 'c', d: 4, nota: 'Ondas mais juntas e mais energia em cada pacote.' }],
      previsao: { pergunta: 'O sódio só solta elétron com 2,3 eV. Mil lâmpadas vermelhas, de 1,8 eV, resolvem?', opcoes: ['não', 'sim'], certa: 0, porque: 'Cada elétron recebe um fóton por vez, e nenhum deles paga o preço.' } },
    { trilho: 'O preço', quando: 'Ao iluminar o metal', onde: 'Numa placa de sódio', titulo: ['Ou o fóton paga,', 'ou ninguém sai.'], tom: 'bancada', lugar: arranca, dura: 6, planos: plano, retrato: .5,
      texto: 'Para sair do sódio, o elétron precisa de 2,3 eV: é a função trabalho, W. O fóton vermelho traz 1,8 e não consegue. O violeta traz 3,1: paga a saída, e sobra 0,8 eV como velocidade. Ec = h·f − W. É o efeito fotoelétrico, que a onda clássica não explicava. Ele deu o Nobel a Einstein.',
      gancho: 'E se eu mudar a frequência aos poucos?', rotulos: [{ t: 'Sódio', em: 'm', d: 4, nota: 'Cada metal tem o seu preço: o do zinco é 4,3 eV.' }, { t: 'Elétron', em: 'e', d: 4, nota: 'Sai na mesma hora, sem esperar juntar energia.' }] },
    { trilho: 'O gráfico', quando: 'Na hora da prova', onde: 'Energia contra frequência', titulo: ['Retas paralelas.', 'Largadas diferentes.'], tom: 'ceu', lugar: reta, dura: 7, planos: plano, retrato: .5,
      texto: 'Abaixo da frequência de corte, nada. Nela, o elétron sai parado: h·f₀ = W. Daí em diante, a energia cresce em linha reta. A inclinação é h, igual para todo metal: por isso as retas são paralelas. Onde a reta toca o eixo está f₀. Para o sódio, 5,6 × 10¹⁴ Hz; para o zinco, 10,4, já no ultravioleta.',
      gancho: 'E a luz mais forte, faz o quê?', rotulos: [{ t: 'Frequência de corte', em: 'c', d: 4, nota: 'O mínimo para arrancar: o fóton paga só a saída.' }, { t: 'Sódio', em: 's', d: 4, nota: 'Função trabalho baixa: luz visível já resolve.' }, { t: 'Zinco', em: 'z', d: 4, nota: 'Mesma inclinação, mas só com ultravioleta.' }] },
    { trilho: 'A intensidade', quando: 'Ao aumentar o brilho', onde: 'Com a mesma cor', titulo: ['Mais elétrons.', 'Não mais velozes.'], tom: 'campo', lugar: intensa, dura: 6, planos: plano, retrato: .5,
      texto: 'Aumentar a intensidade, na mesma cor, é mandar mais fótons por segundo. Cada um arranca no máximo um elétron: saem mais elétrons, e a corrente cresce. A energia de cada um continua igual, porque cada fóton continua igual. Para elétrons mais rápidos, mude a cor. Quantidade é intensidade; energia é frequência.',
      gancho: 'Então a luz é partícula?', rotulos: [{ t: 'Luz fraca', em: 'a', d: 4, nota: 'Um fóton por vez: poucos elétrons arrancados.' }, { t: 'Luz forte', em: 'b', d: 4, nota: 'Mais fótons iguais, não fótons mais fortes.' }, { t: 'Elétron', em: 'e', d: 4, nota: 'Sai com os mesmos 0,8 eV em ambos os casos.' }] },
    { trilho: 'As duas faces', quando: 'Um elétron de cada vez', onde: 'Diante de duas fendas', titulo: ['Chega como ponto.', 'Desenha uma onda.'], tom: 'aurora', lugar: fendas, dura: 14, planos: plano, retrato: .5,
      texto: 'Atire elétrons um a um contra duas fendas. Cada um marca um ponto só, como partícula. Mas, depois de centenas, os pontos formam faixas de interferência, como onda. De Broglie deu a conta: λ = h/(m·v). Para um elétron, λ é do tamanho do átomo. Para uma bola, é tão pequeno que nunca aparece.',
      gancho: '', rotulos: [{ t: 'Canhão', em: 'c', d: 4, nota: 'Solta um elétron por vez: um não encontra o outro.' }, { t: 'Fendas', em: 'f', d: 4, nota: 'Quem espia por qual ele passou apaga as faixas.' }, { t: 'Tela', em: 't', d: 4, nota: 'Faixas claras e escuras, feitas de pontos isolados.' }],
      previsao: { pergunta: 'O efeito fotoelétrico mostra a luz como…', opcoes: ['onda', 'partícula'], certa: 1, porque: 'Um fóton, um elétron. Já a interferência mostra a face de onda.' } },
  ],
  fecho: 'A luz vem em fótons de energia h·f. Frequência decide se o elétron sai e com quanta energia; intensidade decide quantos. Luz e matéria são onda e partícula.',
};
