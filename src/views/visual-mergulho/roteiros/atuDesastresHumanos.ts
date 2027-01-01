import { BoxGeometry } from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { bosque, type Pe } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { TA, TD, varetas } from '../pecasPlana';
import { camada, frente, sopro } from '../pecasAtual';

const { sin, exp, max } = Math, ciclo = (t: number, T: number, f: number) => (((t - 21) / T + f) % 1 + 1) % 1, X = [3.1, 8.6] as const, Z = [-2.4, .6] as const, SINO = (x: number, c: number, l: number) => exp(-(((x - c) / l) ** 2));
/** O buraco no sal: teto e piso se afastam, e a camada de cima aparece com um vão. */
const SAL = { cor: '#f0e4ec', o: { mancha: '#d0b4c8', manchas: .6, relevo: .5, lustro: .5, luz: .12 } };

const salgema: Lugar = v => {
  const y = -.78, pe = -2.8; chao(v, pe - .2, '#3c3430', '#241e1c'); const po = poeira(v, 50, '#fff0e0', .016); camada(v, X, Z, '#8a7a50', { mancha: '#6a7a3c', manchas: .7, relevo: .6 })(x => y + .03 * sin(x * 4), () => y - .35); camada(v, X, Z, '#a0704c', { mancha: '#7c5034', manchas: .7 })(() => y - .35, () => y - 1); camada(v, X, Z, SAL.cor, SAL.o)(() => y - 1, () => pe + .2); camada(v, X, Z, '#54463c', { mancha: '#3a302a', manchas: .7 })(() => pe + .2, () => pe);
  const C = camada(v, [4.6, 7.2], [.58, .64], '#3a8ab4', { opaco: .9, contorno: .6, borda: '#c8f0ff', luz: .1 }), P = varetas(v, 1, '#e8eef4', .035), S = sopro(v, 9, '#ffffff', .2, .045), D = sopro(v, 9, '#7ed0ff', .2, .045); P(0, v3(5.9, y + .15, .68), v3(5.9, y - 1.15, .68)); [[4, -.9], [5, -1.6], [7.2, -1], [8, -1.7]].forEach(([x, z], i) => { const g = criatura(v, i % 2 ? 'casa-branca' : 'casa-simples', 1.05, { em: [x, 0, z], gira: [0, i % 2 ? .2 : Math.PI + .2, 0] }); encosta(g, y); });
  const T = placar(v, ['a água dissolve o sal', 'fica um vazio no lugar'], .32, '#ffffff', 11); v.ponto('poco', () => v3(5.9, y + .3, .7)); v.ponto('sal', () => v3(7.7, y - 1.2, .7)); v.ponto('vao', () => v3(5.5, y - 1.45, .7));
  return t => { po(t); const c = ciclo(t, 13, .66), k = .15 + .85 * trecho(c, .05, .7) * (1 - trecho(c, .95, 1)), h = (x: number) => .3 * k * SINO(x, 5.9, .55 * (.5 + .5 * k)); C(x => y - 1.47 + h(x), x => y - 1.47 - h(x)); D(t, (i, u) => v3(5.84, mistura(y + .15, y - 1.1, u), .74), .16); S(t, (i, u) => v3(5.97, mistura(y - 1.1, y + .15, u), .74), .16); T(c < .4 ? 0 : 1, v3(5.8, pe + .05, 1.5)); };
};

const afunda: Lugar = v => {
  const y = -1.05, pe = -3.1; chao(v, pe - .2, '#3a3444', '#221e2a'); const po = poeira(v, 50, '#f0e4ff', .016); let k = 0; const q = (x: number) => .5 * k * SINO(x, 5.9, 1), topo = (x: number) => y - q(x);
  const A = camada(v, X, Z, '#8a7a50', { mancha: '#6a7a3c', manchas: .7, relevo: .6 }), B = camada(v, X, Z, '#a0704c', { mancha: '#7c5034', manchas: .7 }), S = camada(v, X, Z, SAL.cor, SAL.o), V = camada(v, [4.6, 7.2], [.58, .64], '#2a2430', { opaco: .95, contorno: .5, borda: '#c8b0e0' }); const casas = [[4, -.9], [5.25, -.6], [6.6, -.8], [8, -1.2]].map(([x, z], i) => { const g = criatura(v, i % 2 ? 'casa-branca' : 'casa-simples', 1.15, {}); encosta(g, 0); return { g, x, z, y0: g.position.y, i }; }), F = varetas(v, 8, '#1c1418', .016);
  const T = placar(v, ['o teto do vazio cede', 'o bairro afunda devagar'], .32, '#ffffff', 11); v.ponto('racha', () => v3(5.9, topo(5.9) + .1, .6)); v.ponto('casa', () => casas[1].g.position.clone().add(v3(0, .55, .2))); v.ponto('vao', () => v3(5.5, y - 1.5, .7));
  return t => { po(t); const c = ciclo(t, 15, .68); k = trecho(c, .12, .62) * (1 - trecho(c, .94, 1)); A(topo, x => y - .35 - q(x) * 1.05); B(x => y - .35 - q(x) * 1.05, x => y - 1 - q(x) * 1.1); S(x => y - 1 - q(x) * 1.1, () => pe); V(x => y - 1.47 + .36 * SINO(x, 5.9, .55) - .2 * q(x), x => y - 1.47 - .36 * SINO(x, 5.9, .55) + .25 * q(x));
    casas.forEach(({ g, x, z, y0, i }) => { const d = (topo(x + .1) - topo(x - .1)) / .2; g.position.set(x, topo(x) + y0, z); g.rotation.set(0, i % 2 ? .2 : Math.PI + .2, (i % 2 ? 1 : -1) * d * 1.1); }); for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, j = i % 4, a = 5.9 + s * (.75 + .05 * sin(i * 9)), yy = (n: number) => topo(a) - .02 - n * .16; F(i, v3(a + .05 * (j % 2), yy(j), .63), v3(a + .05 * ((j + 1) % 2), yy(j + 1), .63), k > .2 + j * .12 ? 1 : 0); } T(c < .35 ? 0 : 1, v3(5.8, pe + .05, 1.5)); };
};

/** Barragem de rejeitos cortada ao meio. O muro cede e a lama desce o vale. */
const barragem: Lugar = v => {
  const pe = -3.1, r = (x: number) => -1.6 - 1 * trecho(x, 5, 6.6) - .06 * (x - 3); chao(v, pe - .2, '#3c3a2c', '#24221a'); const po = poeira(v, 50, '#fff0d8', .016); camada(v, X, [-2.6, .6], '#6a7a40', { mancha: '#7c5c38', manchas: .8, relevo: .7 })(r, () => pe); const L = camada(v, X, [-2.2, .58], '#a8542c', { mancha: '#7c3818', manchas: .7, relevo: .5, lustro: .7, contorno: .3, borda: '#ffb890' }), D = camada(v, [4.7, 5.7], [-2.3, .64], '#b8a078', { mancha: '#8c7650', manchas: .6, relevo: .6 }), H = [[6.9, -.9], [7.8, -1.6], [8.1, -.3]].map(([x, z], i) => { const g = criatura(v, i % 2 ? 'casa-branca' : 'casa-simples', .95, { em: [x, 0, z], gira: [0, i % 2 ? .2 : Math.PI + .2, 0] }); encosta(g, r(x)); return g; }), A = bosque(v, 'arvore', 1.2, [[7.3, -2.3, 1, 0], [6.5, -2.4, .9, 2], [8.3, -2.4, 1, 3]], r(7.4), {}, .08); void H;
  const T = placar(v, ['o rejeito fica represado', 'o muro cede de uma vez', 'a lama toma o vale'], .32, '#ffffff', 11); let k = 0; v.ponto('rejeito', () => v3(3.9, -.95 - .4 * k, .6)); v.ponto('muro', () => v3(5.2, -.85 - .8 * k, .7)); v.ponto('vale', () => v3(7.7, r(7.7) + .6, 0));
  return t => { po(t); A.passo(t); const c = ciclo(t, 15, .5); k = trecho(c, .4, .55) * (1 - trecho(c, .96, 1)); const f = mistura(5.2, 8.9, trecho(c, .42, .72) * (1 - trecho(c, .96, 1))), nivel = mistura(-.95, -1.5, k); L(x => max(r(x) - .03, x < 5.3 ? mistura(nivel, r(x) + .3, k * trecho(x, 4, 5.3)) : r(x) + .3 * (1 - trecho(x, f - .5, f))), x => r(x) - .04); D(x => r(x) + max(0, (-.85 - r(x)) * (1 - trecho(x, 5.1, 5.7)) * trecho(x, 4.68, 4.75)) * (1 - .85 * k), x => r(x) - .05); T(c < .4 ? 0 : c < .55 ? 1 : 2, v3(5.8, pe + .05, 1.5)); };
};

const mata: Lugar = v => {
  const y = -2.3, pe = -3; chao(v, pe - .2, '#33382a', '#1e2218'); const po = poeira(v, 50, '#f4f0d8', .016); camada(v, [3.1, 5.7], [-3, .7], '#b08a50', { mancha: '#8a8a3c', manchas: .7, relevo: .6 })(x => y + .03 * sin(x * 4), () => pe); camada(v, [6, 8.6], [-3, .7], '#5a7a38', { mancha: '#7a5a34', manchas: .7, relevo: .6 })(x => y + .03 * sin(x * 4), () => pe);
  const grade = (x0: number): Pe[] => Array.from({ length: 16 }, (_, i) => [x0 + (i % 4) * .6 + .12 * sin(i * 7), .2 - Math.floor(i / 4) * .8 + .1 * sin(i * 5), .8 + .3 * ((i * .37) % 1), i]), G = grade(3.5), M = grade(6.4), A = bosque(v, 'arvore-torta', 1, G, y, {}, .05), B = bosque(v, 'arvore', 1.5, M, y, {}, .08), K = bosque(v, 'toco', .28, [...G, ...M], y, {}, .05), E = criatura(v, 'trator', .9, { gira: [0, 1.2, 0] }); encosta(E, y); let k = 0; const some = (i: number) => 1 - trecho(k * 12, i * .7, i * .7 + .6), T = placar(v, ['a mata vira pasto e lavoura', 'cada mapa tem bioma e data'], .32, '#ffffff', 12);
  letreiros(v, [['Cerrado', 4.4, pe + .3, .76], ['Amazônia', 7.3, pe + .3, .76]], .26, '#ffffff', {}, 5); v.ponto('matopiba', () => v3(4.1, y + .75, -1)); v.ponto('amacro', () => v3(7.9, y + 1.25, -1.6)); v.ponto('trator', () => E.position.clone().add(v3(0, .5, 0)));
  return t => { po(t); const c = ciclo(t, 16, .44); k = trecho(c, .05, .8) * (1 - trecho(c, .94, 1)); A.passo(t, i => some(i)); B.passo(t, i => some(i)); K.passo(t, i => 1 - some(i % 16)); E.position.x = mistura(3.4, 5.2, c); E.position.z = .35; T(c < .5 ? 0 : 1, v3(5.8, pe + .02, 1.6)); };
};

const reparar: Lugar = v => {
  const y = -2.3, N = ['casa', 'renda', 'vizinhança', 'rio']; chao(v, y, '#3a3450', '#221e34'); const po = poeira(v, 70, '#ece4ff', .016), Xs = [4, 5.25, 6.5, 7.75], B = Xs.map((x, i) => v.malha(new BoxGeometry(1, .22, 1), { cor: i ? '#4a4662' : TA, relevo: .05, contorno: .5, borda: '#ffffff', luz: i ? 0 : .3 }, { em: [x, y + .11, 0] })), L = pontos(v, 1, TD, .13), V = pontos(v, 3, '#6a6684', .13), P = pontos(v, 8, '#8f8ab0', .11), T = placar(v, ['pagou a casa', 'faltam a renda e os laços', 'falta recuperar o rio'], .34, '#ffffff', 11); void B;
  const c = criatura(v, 'casa-branca', 1, { em: [Xs[0], 0, 0], gira: [0, .3, 0] }); encosta(c, y + .22); const m = criatura(v, 'carrinho', .8, { em: [Xs[1], 0, 0], gira: [0, .5, 0] }); encosta(m, y + .22); const A = v.malha(new BoxGeometry(.9, .04, .9), { cor: '#9a5a38', mancha: '#6a3c20', manchas: .7, lustro: .8 }, { em: [Xs[3], y + .25, 0] }), p = criatura(v, 'peixe', .55, { em: [Xs[3], y + .42, .1], gira: [0, .6, 1.4] }); void A; void p; letreiros(v, [[N[0], Xs[0], y + .11, .52]], .17, '#2a1c10', {}, 5); letreiros(v, N.slice(1).map((s, i) => [s, Xs[i + 1], y + .11, .52]), .17, '#ffffff', {}, 5);
  v.ponto('casa', () => v3(Xs[0], y + 1, .1)); v.ponto('renda', () => v3(Xs[1], y + .85, .1)); v.ponto('laco', () => v3(Xs[2], y + .85, .1)); v.ponto('rio', () => v3(Xs[3], y + .75, .1)); return t => { po(t); const { i } = passos(t, 15, .5, 3); L(0, v3(Xs[0], y + 1.75, 0)); [1, 2, 3].forEach(n => V(n - 1, v3(Xs[n], y + 1.75, 0), (i === 1 && n < 3) || (i === 2 && n === 3) ? 1.35 : 1)); for (let n = 0; n < 8; n++) { const a = n * .785, r = .3 + .05 * sin(t * .5 + n); P(n, v3(Xs[2] + r * Math.cos(a), y + .36, r * sin(a))); } T(i, v3(5.85, -2.09, 2.1)); };
};

export const desastresHumanos: Mergulho = {
  id: 'atu-desastres-antropicos', materia: 'atualidades', orgaos: ['casa-branca', 'casa-simples', 'arvore', 'arvore-torta', 'toco', 'trator', 'carrinho', 'peixe'], nome: 'Desastres que a gente fez',
  atos: [
    { trilho: 'O sal', quando: 'Durante décadas', onde: 'Embaixo de Maceió', titulo: ['Um vazio', 'debaixo das casas.'], tom: 'tarde', lugar: salgema, dura: 13, planos: frente, retrato: .5,
      texto: 'Embaixo de Maceió existe uma camada grossa de sal-gema. Para tirá-lo, um poço joga água lá no fundo: o sal dissolve e sobe na salmoura. No lugar dele fica uma caverna. O Serviço Geológico do Brasil relacionou essa extração à instabilidade de bairros inteiros da cidade.',
      gancho: 'O que acontece em cima?', rotulos: [{ t: 'O poço', em: 'poco', d: 4, nota: 'Desce água, sobe água com sal: a salmoura.' }, { t: 'Sal-gema', em: 'sal', d: 4, nota: 'Sal de rocha, matéria-prima da indústria química.' }, { t: 'A caverna', em: 'vao', d: 4, nota: 'Cresce sem ninguém ver, longe da superfície.' }],
      previsao: { pergunta: 'A caverna cresce. O que se espera na superfície?', opcoes: ['Nada muda', 'O chão afunda'], certa: 1, porque: 'O terreno de cima perde apoio e cede.' } },
    { trilho: 'O afundamento', quando: 'Anos depois', onde: 'No bairro', titulo: ['O chão desce', 'e a casa racha.'], tom: 'aurora', lugar: afunda, dura: 15, planos: frente, retrato: .5,
      texto: 'O teto da caverna perde apoio e cede. As camadas de cima vão junto, e a rua afunda. As casas inclinam, as paredes racham, os canos se rompem. Isso se chama subsidência. É lento e silencioso, mas obriga milhares de pessoas a sair, e o bairro deixa de existir mesmo com casas de pé.',
      gancho: 'E uma barragem?', rotulos: [{ t: 'A rua cedeu', em: 'racha', d: 4, nota: 'O afundamento é maior bem em cima da caverna.' }, { t: 'A casa inclina', em: 'casa', d: 4, nota: 'Um lado desce mais que o outro, e a parede racha.' }, { t: 'O vazio', em: 'vao', d: 4, nota: 'O teto perdeu o sal que antes o segurava ali.' }] },
    { trilho: 'A barragem', quando: 'Em 2015 e em 2019', onde: 'Em Minas Gerais', titulo: ['Aqui o risco', 'vem de uma vez.'], tom: 'tempestade', lugar: barragem, dura: 15, planos: frente, retrato: .5,
      texto: 'A mineração separa o ferro e sobra uma lama: o rejeito. Ele fica preso atrás de um muro. Em Mariana, em 2015, e em Brumadinho, em 2019, o muro rompeu e a lama desceu o vale. O mecanismo é outro: em Maceió o chão afunda aos poucos, aqui uma massa represada escapa em minutos.',
      gancho: 'E sem nenhuma mina?', rotulos: [{ t: 'Rejeito', em: 'rejeito', d: 4, nota: 'Lama que sobra depois de separar o minério.' }, { t: 'O muro', em: 'muro', d: 4, nota: 'Precisa de projeto, vistoria e monitoramento.' }, { t: 'O vale', em: 'vale', d: 4, nota: 'Casas e rio abaixo ficam no caminho da lama.' }] },
    { trilho: 'A mata', quando: 'Ano após ano', onde: 'Em duas fronteiras', titulo: ['Não é só', 'na Amazônia.'], tom: 'campo', lugar: mata, dura: 16, planos: frente, retrato: .5,
      texto: 'O desmatamento também é um desastre, só que espalhado. MATOPIBA junta partes de Maranhão, Tocantins, Piauí e Bahia, sobretudo no Cerrado. AMACRO reúne áreas de Amazonas, Acre e Rondônia. Ao ler um mapa, procure bioma, período e método. Alerta não é o mesmo que desmate confirmado.',
      gancho: 'E depois do desastre?', rotulos: [{ t: 'MATOPIBA', em: 'matopiba', d: 4, nota: 'MA, TO, PI e BA: avanço da lavoura no Cerrado.' }, { t: 'AMACRO', em: 'amacro', d: 4, nota: 'AM, AC e RO: pressão na floresta amazônica.' }, { t: 'Troca de uso', em: 'trator', d: 4, nota: 'Terra com mata vira pasto, lavoura ou especulação.' }] },
    { trilho: 'A reparação', quando: 'Depois do acordo', onde: 'No que foi perdido', titulo: ['Pagar a casa', 'não devolve a vida.'], tom: 'noite', lugar: reparar, dura: 15, planos: frente, retrato: .4,
      texto: 'Uma família recebe o valor da casa. Mas perdeu também o ponto de venda, os vizinhos que ajudavam e o rio onde pescava. Isso não volta com o depósito. Para avaliar uma reparação, veja quem teve acesso, quanto demorou e se o ambiente se recuperou. E investigação ainda não é condenação.',
      gancho: '', rotulos: [{ t: 'Casa paga', em: 'casa', d: 4, nota: 'A parte mais fácil de medir, e só uma delas.' }, { t: 'Renda', em: 'renda', d: 4, nota: 'O trabalho dependia daquele lugar e da freguesia.' }, { t: 'Vizinhança', em: 'laco', d: 4, nota: 'Rede de apoio e memória, que ninguém indeniza.' }, { t: 'Rio', em: 'rio', d: 4, nota: 'Recuperar o ambiente leva muito mais tempo.' }] },
  ],
  fecho: 'Afundar, romper e desmatar são mecanismos diferentes. Em todos, a decisão humana veio antes do desastre.',
};
