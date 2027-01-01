import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { TA, TB, TC, TD, no3, poligono, polar, setor, varetas, type P2 } from '../pecasPlana';

const { PI, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const terreno: Lugar = v => {
  chao(v, -3.3, '#5a7a3a', '#40602a'); const po = poeira(v, 80, '#fff6d0', .016), e = .33, x = 4.25, y = -2.4, A = poligono(v, 4, TB, { opaco: .6 }), B = poligono(v, 4, TC, { opaco: .6 }), F = poligono(v, 4, TD, { opaco: .08, fio: .014, z: -.05 }), N = poligono(v, 4, '#ffffff', { opaco: .12, fio: .014 }), T = placar(v, ['40 + 12 = 52 m²', '70 − 18 = 52 m²'], .32, '#ffffff', 10), C = cota(v, ['10 m'], '#ffffff', .24, 4); let k = 0; v.ponto('a', () => v3(x + 1.7, y + .7, .1)); v.ponto('b', () => v3(x + .65, y + 1.85, .1)); v.ponto('v', () => v3(x + 2.35, y + 1.85, .1));
  return t => { po(t); const u = fase(t, 12, .3); k = trecho(u, .45, .55) - trecho(u, .95, 1); const g = .12 * (trecho(u, .08, .2) - trecho(u, .38, .45)); A(ret(x, y, 10 * e, 4 * e)); B(ret(x, y + 4 * e + g, 4 * e, 3 * e)); F(ret(x, y, 10 * e, 7 * e), k > .5); N(ret(x + 4 * e + k * .18, y + 4 * e + k * .12, 6 * e, 3 * e), k > .5); C(x, x + 10 * e, y - .16); T(k > .5 ? 1 : 0, v3(5.9, -3.04, .3)); };
};
const parede: Lugar = v => {
  chao(v, -3.3, '#8a7a68', '#6a5a4a'); const po = poeira(v, 80, '#fff0d8', .016), e = .62, x = 4.05, y = -2.45, W = poligono(v, 4, '#f0e0c0', { opaco: .75, fio: .02 }), K = poligono(v, 4, '#e8804a', { opaco: .8, fio: 0, z: .03 }), P = poligono(v, 4, '#5a3a26', { opaco: .97, z: .08, fio: .018 }), J = poligono(v, 4, '#8fd8ff', { opaco: .95, z: .08, fio: .018 }), G = varetas(v, 2, '#ffffff', .014), T = placar(v, ['18 − 2 − 2 = 14 m²'], .32, '#ffffff', 10), C = cota(v, ['6 m'], '#ffffff', .24, 4), D = ret(x + .6 * e, y, e, 2 * e), Q = ret(x + 3 * e, y + 1.1 * e, 2 * e, e); W(ret(x, y, 6 * e, 3 * e)); P(D); J(Q); G(0, v3(x + 4 * e, y + 1.1 * e, .2), v3(x + 4 * e, y + 2.1 * e, .2)); G(1, v3(x + 3 * e, y + 1.6 * e, .2), v3(x + 5 * e, y + 1.6 * e, .2)); v.ponto('p', () => v3(x + 1.1 * e, y + 1.5 * e, .2)); v.ponto('j', () => v3(x + 4 * e, y + 2.1 * e, .2)); v.ponto('w', () => v3(x + 5.5 * e, y + 1.1 * e, .2));
  return t => { po(t); const u = fase(t, 9, .6), k = trecho(u, .05, .55) * (1 - trecho(u, .96, 1)); K(ret(x, y, 6 * e * Math.max(k, .002), 3 * e), k > .004); C(x, x + 6 * e, y - .16); T(0, v3(5.9, -3.06, .3)); };
};
const sombra: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.9, -1.2], r = 1.1, Q = poligono(v, 4, TA, { opaco: .7 }), M = setor(v, '#1c3350', { opaco: .97, n: 90, z: .06 }), T = placar(v, ['quadrado: 16', '16 − 4π: perto de 3,4'], .3, '#ffffff', 13); Q(ret(c[0] - r, c[1] - r, 2 * r, 2 * r)); let k = 0; v.ponto('q', () => no3([c[0] - r * .88, c[1] + r * .88], .1)); v.ponto('c', () => no3([c[0], c[1] - r * .3], .1 + 1.2 * (1 - k)));
  return t => { po(t); const u = fase(t, 9, .35); k = trecho(u, .08, .35) - trecho(u, .9, 1); M(c, r, 0, 2 * PI - 1e-4); M.M.position.z = .06 + 2.4 * (1 - k); M.M.visible = k > .01; T(k > .9 ? 1 : 0, v3(5.9, -2.8, .5)); };
};
const petala: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), l = 2.3, o: P2 = [4.75, -2.4], q: P2 = [o[0] + l, o[1] + l], R = poligono(v, 4, '#ffffff', { opaco: .05, fio: .014, z: -.05 }), A = setor(v, TB, { opaco: .55, z: .0, n: 60 }), B = setor(v, TC, { opaco: .55, z: .05, n: 60 }), L = varetas(v, 48, TA, .026), T = placar(v, ['setor + setor − quadrado'], .3, '#ffffff', 13); R(ret(o[0], o[1], l, l)); for (let i = 0; i < 24; i++) { L(i, no3(polar(o, l, i * PI / 48), .12), no3(polar(o, l, (i + 1) * PI / 48), .12)); L(24 + i, no3(polar(q, l, PI + i * PI / 48), .12), no3(polar(q, l, PI + (i + 1) * PI / 48), .12)); } v.ponto('p', () => no3([o[0] + l / 2, o[1] + l / 2], .12)); v.ponto('a', () => no3([o[0] + l * .13, o[1] + l * .13], .1)); v.ponto('b', () => no3([o[0] + l * .87, o[1] + l * .87], .1));
  return t => { po(t); const u = fase(t, 10, .55), a = trecho(u, .05, .25) - trecho(u, .92, 1), b = trecho(u, .3, .5) - trecho(u, .92, 1); A(o, l, 0, PI / 2 * a); B(q, l, PI, PI + PI / 2 * b); T(0, v3(5.9, -2.86, 1.6)); };
};
const unidade: Lugar = v => {
  chao(v, -3.0, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), n = 10, l = 2.2, x = 4.8, y = -2.35, e = l / n, F = poligono(v, 4, TB, { opaco: .2 }), G = varetas(v, 2 * n - 2, '#ffffff', .006), Q = poligono(v, 4, TA, { opaco: .9, fio: .008, z: .06 }), K = poligono(v, 4, TC, { opaco: .45, fio: 0, z: .03 }), W = poligono(v, 4, TC, { opaco: .65, fio: 0, z: .03 }), T = placar(v, ['1 m² = 100 dm²'], .34, '#ffffff', 9), C = cota(v, ['1 m = 10 dm'], '#ffffff', .24, 7); F(ret(x, y, l, l)); for (let i = 1; i < n; i++) { G(i - 1, v3(x + i * e, y, .08), v3(x + i * e, y + l, .08)); G(n + i - 2, v3(x, y + i * e, .08), v3(x + l, y + i * e, .08)); } Q(ret(x, y, e, e)); let c = 0; v.ponto('u', () => v3(x + e / 2, y + e, .1)); v.ponto('m', () => v3(x + l, y + l * .8, .1)); v.ponto('f', () => v3(x + l * .5, y + floor(c / n) * e + e, .1));
  return t => { po(t); c = floor(Math.min(99.9, 104 * trecho(fase(t, 12, .1), 0, .85))); const f = floor(c / n), s = c % n + 1; K(ret(x, y, l, Math.max(.002, f * e)), f > 0); W(ret(x, y + f * e, s * e, e)); C(x, x + l, y - .16); T(0, v3(5.9, -2.79, 1.6)); };
};

export const areasPlanas: Mergulho = {
  id: 'summary-matematica-areas-de-figuras-planas', materia: 'matematica', orgaos: [], nome: 'Montar e descontar',
  atos: [
    { trilho: 'O terreno', quando: 'Ao escolher o corte', onde: 'Num lote em L', titulo: ['Somar os pedaços,', 'ou tirar o que falta.'], tom: 'campo', lugar: terreno, dura: 12, planos: plano, retrato: .5,
      texto: 'Um terreno em L não tem fórmula própria. Corte em dois retângulos: 10 × 4 e 4 × 3, que somam 52 m². Ou complete até 10 × 7 e desconte o canto vazio, 6 × 3: também 52. Os dois caminhos chegam ao mesmo lugar. Escolha o que usa medidas que o enunciado já dá, e a conta fica curta.',
      gancho: 'E numa parede com janela?', rotulos: [{ t: 'Faixa de baixo', em: 'a', d: 4, nota: 'Dez metros por quatro: quarenta metros quadrados.' }, { t: 'Parte de cima', em: 'b', d: 4, nota: 'Quatro metros por três: mais doze metros quadrados.' }, { t: 'Canto vazio', em: 'v', d: 4, nota: 'Seis por três: entra no completo e depois sai.' }] },
    { trilho: 'A parede', quando: 'Antes de comprar tinta', onde: 'Numa sala de 6 por 3', titulo: ['Pinte a parede.', 'Não pinte o vidro.'], tom: 'tarde', lugar: parede, dura: 9, planos: plano, retrato: .5,
      texto: 'A parede mede 6 por 3 m: 18 m². Mas a porta ocupa 2 m², e a janela, mais 2. Sobram 14 m² para pintar. Com uma lata que rende 10 m² por demão, duas demãos pedem 28 m²: três latas. Esquecer as aberturas faz gastar a mais; esquecer a segunda demão faz faltar. Leia o que o problema quer comprar.',
      gancho: 'E quando a região é sombreada?', rotulos: [{ t: 'Porta', em: 'p', d: 4, nota: 'Um metro por dois: desconte do total da parede.' }, { t: 'Janela', em: 'j', d: 4, nota: 'Dois metros por um: também não recebe tinta.' }, { t: 'Parede', em: 'w', d: 4, nota: 'Só esta parte colorida entra na compra da tinta.' }],
      previsao: { pergunta: 'Parede de 5 × 3 m com uma porta de 2 m². Uma demão cobre…', opcoes: ['13 m²', '17 m²'], certa: 0, porque: '15 − 2 = 13 m². A porta sai da conta, não entra.' } },
    { trilho: 'O sombreado', quando: 'Ao encaixar o círculo', onde: 'Num quadrado de lado 4', titulo: ['O que você quer', 'é o que sobra.'], tom: 'ceu', lugar: sombra, dura: 9, planos: plano, retrato: .5,
      texto: 'Os quatro cantinhos têm um lado curvo, e não há fórmula para eles. Inverta a pergunta: o quadrado inteiro tem 16; o círculo de raio 2, 4π. O que sobra é 16 − 4π, perto de 3,4. Antes de calcular, diga em palavras: "quadrado menos círculo". Com a frase certa, o resto é conta.',
      gancho: 'E se duas figuras se cruzam?', rotulos: [{ t: 'Um cantinho', em: 'q', d: 4, nota: 'São quatro iguais: cada um é 1/4 da sobra.' }, { t: 'Círculo', em: 'c', d: 4, nota: 'Raio 2: metade do lado do quadrado, não o lado.' }] },
    { trilho: 'A pétala', quando: 'Ao sobrepor dois quartos', onde: 'Dentro do quadrado', titulo: ['Contou duas vezes?', 'Tire uma.'], tom: 'noite', lugar: petala, dura: 10, planos: plano, retrato: .5,
      texto: 'Dois quartos de círculo saem de cantos opostos e se cruzam numa pétala. Some os dois: o quadrado fica todo coberto, e a pétala é contada duas vezes. O excesso é ela mesma. Então pétala = setor + setor − quadrado. Com lado 4, 4π + 4π − 16, perto de 9,1. Sobrepôs, conte uma vez só.',
      gancho: 'O que ainda pode dar errado?', rotulos: [{ t: 'Pétala', em: 'p', d: 4, nota: 'Pertence aos dois quartos: foi somada duas vezes.' }, { t: 'Só do azul', em: 'a', d: 4, nota: 'O quarto rosa não alcança este canto de baixo.' }, { t: 'Só do rosa', em: 'b', d: 4, nota: 'O quarto azul não alcança este canto de cima.' }],
      previsao: { pergunta: 'Duas figuras de áreas 10 e 8 se sobrepõem em 3. Juntas, cobrem…', opcoes: ['18', '15'], certa: 1, porque: '10 + 8 − 3 = 15. A parte comum conta uma vez só.' } },
    { trilho: 'A unidade', quando: 'Ao trocar de medida', onde: 'Num metro quadrado', titulo: ['Dez no lado.', 'Cem na área.'], tom: 'aurora', lugar: unidade, dura: 12, planos: plano, retrato: .5,
      texto: 'Um metro tem 10 decímetros. Um metro quadrado tem 10 fileiras de 10: cem decímetros quadrados, e não dez. Em centímetros, são 100 × 100 = 10.000. A área troca de unidade com o fator ao quadrado. Some só parcelas na mesma unidade: converta as medidas antes, quando ainda são comprimentos.',
      gancho: '', rotulos: [{ t: '1 dm²', em: 'u', d: 4, nota: 'Um quadradinho de 10 por 10 centímetros cada.' }, { t: '1 m²', em: 'm', d: 4, nota: 'O quadrado inteiro: cabem nele cem dos pequenos.' }, { t: 'Fileira', em: 'f', d: 4, nota: 'Cada fileira tem dez, e são dez fileiras.' }] },
  ],
  fecho: 'Figura composta: some pedaços ou desconte do todo. Sobreposição conta uma vez. Converta a unidade antes: na área, o fator vai ao quadrado.',
};
