import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { passagem, vivas } from '../pecasOrganica';
import { bola } from '../pecasCelula';
import { poe } from '../pecasCalor';
import { seta } from '../pecasQuimica';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI } = Math, OURO = '#ffd24a', VERDE = '#5aff8a';

const chuva: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#3c4438', '#12160e'); const po = poeira(v, 120, '#e8ece0', .02), C = v.grupoVazio({ em: [4.6, 0, -.6], gira: [0, .3, 0] }); criatura(v, 'chamines', 3.9, { pai: C }, { relevo: .1, grao: 3, contorno: .35, borda: '#ffe8d8', lustro: .3 }); encosta(C, Y - .02); poe(v, 'SO2', .52, { em: [5.95, .1, 0] }); poe(v, 'SO3', .52, { em: [7.35, -.05, 0] }); poe(v, 'H2SO4', .52, { em: [7.4, -1.7, 0] }); seta(v, v3(6.4, .06, 0), v3(6.8, 0, 0), .03, '#ffffff'); seta(v, v3(7.4, -.55, 0), v3(7.4, -1.05, 0), .03, '#ffffff');
  const g = vivas(v, new THREE.CapsuleGeometry(.007, .16, 4, 8), { cor: '#c8e4ff', opaco: .35, luz: .2, contorno: .4, relevo: 0 }, 110), q = Array.from({ length: 110 }, () => [v.entre(5.4, 9), v.sorte(), v.entre(-1.5, .8)] as const); v.ponto('c', () => v3(4.6, -1.2, .3)); v.ponto('a', () => v3(5.95, .4, .2)); v.ponto('b', () => v3(7.35, .25, .2)); v.ponto('h', () => v3(7.4, -1.35, .3)); return t => { po(t); g((i, o) => { const u = ((q[i][1] + t * .35) % 1 + 1) % 1; o.position.set(q[i][0] - u * .2, .6 - u * 3.4, q[i][2]); }); };
};
const poeiraFina: Lugar = v => {
  const po = poeira(v, 120, '#ffd8d0', .018), A = v.grupoVazio({ em: [6.4, -1.0, -1.0] }); criatura(v, 'alveolos', 4.6, { pai: A, gira: [.1, -.5, 0] }, { relevo: .2, grao: 1.2, contorno: .7, borda: '#ffc8b0', lustro: .5 }); const g = vivas(v, bola(.055, 12), { cor: '#2a2220', contorno: .8, borda: '#c8a890', relevo: .2, luz: .02 }, 60), q = Array.from({ length: 60 }, () => [v.entre(0, PI * 2), v.entre(.3, 1.6), v.entre(0, 6)] as const); v.malha(bola(.36, 40), { cor: '#4a3c34', mancha: '#2a2220', manchas: .8, relevo: .5, grao: 4, contorno: .6, borda: '#e0c8b0' }, { em: [4.2, -.1, .6] });
  v.ponto('g', () => v3(4.2, .3, .7)); v.ponto('f', () => v3(5.6, -.55, 1)); v.ponto('a', () => v3(7.2, -1.5, .8)); return t => { po(t); g((i, o) => { const [w, r, f] = q[i]; o.position.set(6.2 + cos(w + t * .03) * r * 1.2, -1.0 + sin(w + t * .03) * r * .85, .75 + .25 * sin(f + t * .3)); o.scale.setScalar(.6 + .5 * Math.abs(sin(f))); }); };
};
/** O mesmo mercúrio, cada vez em menos bocas. */
const mercurio: Lugar = v => {
  const po = poeira(v, 140, '#c8ecff', .022), L = [['carpa', 1.0, 4.4, -2.0, 6], ['carpa', 1.8, 5.7, -1.15, 16], ['atum', 2.9, 6.95, -.1, 46]] as const, F = L.map(([m, d, x, y]) => { const G = v.grupoVazio({ em: [x, y, 0] }); criatura(v, m, d, { pai: G, gira: [0, m === 'atum' ? PI : 0, 0] }, { opaco: .5, contorno: 1, borda: '#e8f8ff', lustro: .8 }); return G; }); L.forEach(([, d, , , n], i) => v.muitas(bola(.05, 14), { cor: '#dfe6f0', luz: .35, contorno: .9, borda: '#ffffff', lustro: 2.4, relevo: 0 }, n, (_, o) => { const a = v.entre(0, PI * 2), r = Math.sqrt(v.sorte()); o.position.set(cos(a) * r * d * .3, sin(a) * r * d * .09, v.entre(-.1, .1) * d * .5); }, { pai: F[i], ordem: 12 }));
  v.ponto('a', () => v3(4.4, -1.75, .3)); v.ponto('b', () => v3(5.7, -.75, .3)); v.ponto('c', () => v3(6.95, .4, .3)); return t => { po(t); F.forEach((q, i) => { q.position.y = L[i][3] + .05 * sin(t * .7 + i); q.rotation.y = .1 * sin(t * .5 + i); }); };
};
/** Um corte do lago: algas em cima, bactérias e peixe embaixo. */
const lago: Lugar = v => {
  const Y = -2.95, W = 4.1, H = 3.0; chao(v, Y, '#2a4430', '#0c160e'); const po = poeira(v, 100, '#dcffd8', .016); v.malha(caixa(W, H, 1.6, .06, 40), { cor: '#5ab88a', opaco: .2, contorno: .5, borda: '#e8fff4', lustro: 1.6, relevo: 0 }, { em: [5.95, Y + H / 2, 0], ordem: 10 }); v.muitas(bola(.11, 14), { cor: '#4aa838', mancha: '#2a7a24', manchas: .7, relevo: .3, contorno: .5, borda: '#d8ffb0', lustro: .7 }, 420, (_, o) => { o.position.set(5.95 + v.entre(-.49, .49) * W, Y + H - .02 - v.sorte() * v.sorte() * .5, v.entre(-.75, .75)); o.scale.setScalar(v.entre(.6, 1.4)); });
  const P = v.grupoVazio({ em: [5.3, Y + .55, .1], gira: [2.7, .3, .1] }); criatura(v, 'carpa', 1.5, { pai: P }, { contorno: .5, borda: '#fff4d0', lustro: .7 }); const b = vivas(v, new THREE.CapsuleGeometry(.035, .1, 6, 12), { cor: '#ffb06a', luz: .2, contorno: .7, borda: '#ffffff', relevo: .1 }, 90), q = Array.from({ length: 90 }, () => [5.95 + v.entre(-.46, .46) * W, Y + v.entre(.15, 1.6), v.entre(-.7, .7), v.entre(0, 6)] as const);
  v.ponto('g', () => v3(5.0, Y + H - .1, .8)); v.ponto('b', () => v3(7.1, Y + 1.25, .7)); v.ponto('p', () => v3(5.3, Y + .75, .6)); return t => { po(t); b((i, o) => { const [x, y, z, f] = q[i]; o.position.set(x + .05 * sin(t * .8 + f), y + .05 * cos(t * .7 + f), z); o.rotation.set(f, f * 2 + t * .1, f * 3); }); };
};
/** Todos os átomos no produto, ou metade no lixo. */
const verde: Lugar = v => {
  const po = poeira(v, 140, '#e0ffdc', .02), A = passagem(v, 'hidrogenacao', { de: 4.7, ate: 7.2, y: -.25, escala: .56 }), B = passagem(v, 'cloracao', { de: 4.7, ate: 7.2, y: -2.05, escala: .56 }); B.luz([6], '#ff5a5a', true); A.luz([0, 1], VERDE, true); letreiros(v, [['100%', 5.95, .12, .3], ['58%', 5.95, -1.68, .3]], .32, OURO, {}, 3); v.ponto('a', () => A.depois(0, .3)); v.ponto('b', () => B.depois(5, .3)); v.ponto('c', () => B.depois(6, .3)); return t => { po(t); A.passo(t); B.passo(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const quimicaAmbiental: Mergulho = {
  id: 'summary-quimica-quimica-ambiental', materia: 'quimica', orgaos: ['chamines', 'alveolos', 'carpa', 'atum'], nome: 'O que se solta não some',
  atos: [
    { trilho: 'Chuva ácida', quando: 'Do carvão à nuvem', onde: 'Ao lado de uma usina', titulo: ['O enxofre sobe gás', 'e desce ácido.'], tom: 'tempestade', lugar: chuva, dura: 13,
      texto: 'O carvão traz enxofre, que ao queimar vira SO₂. No ar, ele ganha mais um oxigênio e vira SO₃. Com a água da nuvem, dá H₂SO₄. A chuva limpa já tem pH perto de 5,6, por causa do CO₂. A ácida fica abaixo disso, corrói mármore, empobrece o solo e queima folhas.',
      gancho: 'E o que não é gás?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Chaminés', em: 'c', d: 4, nota: 'O vento leva os gases: a chuva cai longe da fonte.' }, { t: 'SO₂', em: 'a', d: 4, nota: 'Dióxido de enxofre: irrita os olhos e os pulmões.' }, { t: 'SO₃', em: 'b', d: 4, nota: 'Trióxido de enxofre: reage na hora com a água.' }, { t: 'H₂SO₄', em: 'h', d: 4, nota: 'Ácido sulfúrico. Os óxidos de nitrogênio dão HNO₃.' }],
      previsao: { pergunta: 'Uma chuva de pH 5,6 é considerada ácida?', opcoes: ['Sim, poluída', 'Não, é a normal'], certa: 1, porque: 'O CO₂ do ar já deixa a água nesse pH, sem poluição.' } },
    { trilho: 'Poeira fina', quando: 'Ao respirar', onde: 'No fundo do pulmão', titulo: ['A que não se vê', 'é a que entra.'], tom: 'sangue', lugar: poeiraFina, dura: 12,
      texto: 'A queima incompleta solta fuligem. Os grãos maiores param no nariz e na garganta. Os menores que 2,5 milésimos de milímetro, os PM2,5, chegam aos alvéolos, e parte deles passa para o sangue. Quanto menor a partícula, mais fundo ela vai. Os tamanhos aqui são ilustrativos.',
      gancho: 'E na água, o que se acumula?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Grão maior', em: 'g', d: 4, nota: 'Fica preso no muco e sai com a tosse ou o espirro.' }, { t: 'PM2,5', em: 'f', d: 4, nota: 'Umas trinta vezes mais fina que um fio de cabelo.' }, { t: 'Alvéolo', em: 'a', d: 4, nota: 'Parede finíssima, feita para a troca de gases.' }] },
    { trilho: 'Mercúrio', quando: 'De boca em boca', onde: 'Numa cadeia de peixes', titulo: ['Ninguém o elimina.', 'Ele só se junta.'], tom: 'profundo', lugar: mercurio, dura: 12,
      texto: 'O mercúrio do garimpo não se decompõe. No rio, vira metilmercúrio, que entra nos seres vivos e quase não sai. O peixe grande come muitos pequenos e fica com o que cada um tinha. A concentração sobe a cada nível. No topo está quem come o peixe grande: nós.',
      gancho: 'E se o excesso for de adubo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Peixe pequeno', em: 'a', d: 4, nota: 'Traz pouco mercúrio, vindo das algas que comeu.' }, { t: 'Peixe médio', em: 'b', d: 4, nota: 'Soma o que havia em dezenas de presas pequenas.' }, { t: 'Predador', em: 'c', d: 4, nota: 'Tem a maior concentração: é a biomagnificação.' }] },
    { trilho: 'Eutrofização', quando: 'Depois do esgoto e do adubo', onde: 'Num lago em corte', titulo: ['Comida demais', 'tira o oxigênio.'], tom: 'mata', lugar: lago, dura: 12,
      texto: 'Nitrogênio e fósforo são adubo também para as algas. Elas cobrem a água e barram a luz. Embaixo, tudo morre e é decomposto por bactérias, que gastam o oxigênio dissolvido. Sem ele, os peixes sufocam. Não foi veneno: foi falta de O₂.',
      gancho: 'Dá para evitar antes?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Algas', em: 'g', d: 4, nota: 'Crescem até fechar a superfície e fazer sombra.' }, { t: 'Bactérias', em: 'b', d: 4, nota: 'Aeróbias: consomem O₂ para decompor a matéria morta.' }, { t: 'Peixe', em: 'p', d: 4, nota: 'Morre por asfixia, com a água cheia de alimento.' }],
      previsao: { pergunta: 'Numa água eutrofizada, a DBO está…', opcoes: ['alta', 'baixa'], certa: 0, porque: 'Muita matéria orgânica exige muito oxigênio das bactérias.' } },
    { trilho: 'Química verde', quando: 'Ainda no projeto', onde: 'Em duas reações', titulo: ['Melhor que limpar', 'é não sujar.'], tom: 'linfa', lugar: verde, dura: 13,
      texto: 'Em cima, todos os átomos dos reagentes estão no produto: a economia de átomos é de 100%. Embaixo, só 58% da massa vira o produto desejado; o resto é HCl. A química verde escolhe o primeiro tipo de caminho, com solventes seguros, catalisadores e menos calor.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Tudo aproveitado', em: 'a', d: 4, nota: 'Adição: nenhum átomo sobra fora do produto.' }, { t: 'O que se queria', em: 'b', d: 4, nota: 'Clorometano: 50,5 g de cada 87 g de reagentes.' }, { t: 'O que sobra', em: 'c', d: 4, nota: 'HCl: precisa ser vendido, tratado ou neutralizado.' }] },
  ],
  fecho: 'O que sobe volta na chuva, o que não se quebra se acumula. O melhor resíduo é o que nem se forma.',
};
