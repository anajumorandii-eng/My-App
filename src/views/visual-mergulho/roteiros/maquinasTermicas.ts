import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { grafico, placar, vetor, volta } from '../pecasMecanica';
import { ACO } from '../pecasForca';
import { CALOR, colunas, corrente } from '../pecasTrabalho';
import { cilindro, diagrama, FRIO, QUENTE, soltas, TRABALHO } from '../pecasGas';

const { sin, cos, PI, min, max, floor } = Math, Y = -2.7;
type Par = readonly [number, number];
const gira = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;

/** Fornalha, caldeira e vapor: calor que vira movimento. */
const locomotiva: Lugar = v => {
  chao(v, Y - .25, '#6a5a44', '#40352a'); const po = poeira(v, 120, '#ffe8c8', .02), e = .355, G = v.grupoVazio({ em: [5.75, Y - .02, -.2], gira: [0, .2, 0] }), T = malhasDoOrgao('trilho', Math.hypot(4, 2.82, .38) * .62)[0]; T.g.computeBoundingBox(); T.g.translate(0, -T.g.boundingBox!.max.y, 0); [-1, 0, 1].forEach(i => v.malha(T.g, { cor: '#ffffff', mapa: T.m.map ?? undefined, relevo: .04, contorno: .3, borda: '#ffffff', lustro: .6 }, { pai: G, em: [i * 2.48, 0, 0] })); encosta(criatura(v, 'locomotiva', 11.5 * e, { pai: G }, { contorno: .4, borda: '#ffe8d0', lustro: 1, relevo: .02 }), 0);
  const n = 70, F = v.muitas(bola(.5, 14), { cor: '#e8e4de', mancha: '#a8a098', manchas: .5, opaco: .2, denso: true, contorno: .4, borda: '#ffffff', relevo: .2, grao: 3, lustro: 0 }, n, () => {}, { ordem: 12 }), o = new THREE.Object3D(), D = Array.from({ length: n }, () => [v.entre(0, 1), v.entre(-1, 1), v.entre(-1, 1), v.entre(.7, 1.3)]); G.updateMatrixWorld(true); const pt = (x: number, y: number, z = .3) => G.localToWorld(v3(x, y, z)), ch = pt(1.5, 1.28, 0); v.ponto('c', () => pt(.75, .85)); v.ponto('f', () => pt(-.3, .75)); v.ponto('s', () => ch.clone().add(v3(-.35, .5, 0)));
  return t => { po(t); D.forEach(([f, a, b, k], i) => { const u = (f + t * .11) % 1, s = .12 + .55 * u; o.position.set(ch.x - 2.1 * u * u - .1 * u + a * .22 * u, ch.y + 1.25 * u ** .7 + b * .1 * u, ch.z + b * .3 * u); o.scale.setScalar(max(.001, s * k * min(1, u * 8) * min(1, (1 - u) * 2.2))); o.updateMatrix(); F.setMatrixAt(i, o.matrix); }); F.instanceMatrix.needsUpdate = true; };
};
/** Cada bolinha vale 100 J: dez descem, quatro viram trabalho, seis seguem para o frio. */
function pacotes(v: Vivo, X: number, y1: number, ym: number, y0: number, vira: readonly number[], xf: number) {
  const n = 10, r = .1, cor = [CALOR, TRABALHO, FRIO].map(c => new THREE.Color(c)), M = v.muitas(bola(r, 24), { cor: '#ffffff', luz: .6, contorno: .8, borda: '#ffffff', relevo: 0, lustro: .9 }, n * 2, (_, o, c) => { o.position.set(0, 0, 0); c.set('#ffffff'); }, { ordem: 7 }), o = new THREE.Object3D();
  return (t: number) => { for (let i = 0; i < n * 2; i++) { const k = i % n, u = gira(t, 9, i / (n * 2)), x = X + ((k * 7) % 10 - 4.5) * .085, z = .15 * sin(i * 2.4); let c = cor[0]; if (u < .5) o.position.set(x, y1 + (ym - y1) * u * 2, z); else { const s = u * 2 - 1; if (vira.includes(k)) { c = cor[1]; o.position.set(x + (xf - x) * s, ym + .05 * (k % 3 - 1), z); } else { c = cor[2]; o.position.set(x, ym + (y0 - ym) * s, z); } } o.scale.setScalar(max(.001, min(1, u * 14, (1 - u) * 14))); o.updateMatrix(); M.setMatrixAt(i, o.matrix); M.setColorAt(i, c); } M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; };
}
const fonte = (v: Vivo, cor: string, em: [number, number, number], w = 2.0) => v.malha(new THREE.BoxGeometry(w, .42, 1.0, 20, 6, 10), { cor, luz: .28, mancha: '#ffffff', manchas: .15, contorno: .8, borda: '#ffffff', relevo: .05, grao: 6, lustro: .8 }, { em });
const fluxo: Lugar = v => {
  chao(v, Y - .35, '#3e4854', '#262e38'); const po = poeira(v, 120, '#dce8ff', .018), X = 5.1, ym = Y + 1.25; fonte(v, QUENTE, [X, Y + 2.5, 0]); fonte(v, FRIO, [X, Y + .02, 0]); const M = v.grupoVazio({ em: [X, ym, 0] }); v.malha(new THREE.TorusGeometry(.62, .085, 24, 80), ACO, { pai: M }); v.muitas(new THREE.CylinderGeometry(.028, .028, 1.2, 12), ACO, 3, (i, o) => { o.rotation.z = i * PI / 3; o.position.z = -.12; }, { pai: M }); const P = pacotes(v, X, Y + 2.25, ym, Y + .25, [1, 4, 6, 9], 7.35), w = vetor(v, TRABALHO, .06); letreiros(v, [['1000 J', X - 1.05, Y + 1.85, .3], ['400 J', 6.85, ym + .38, .3], ['600 J', X - 1.0, Y + .62, .3]], .27, '#ffffff', {}, 4); v.ponto('q', () => v3(X - .75, Y + 2.62, .5)); v.ponto('t', () => v3(7.65, ym + .02, .2)); v.ponto('f', () => v3(X + .85, Y + .15, .5)); return t => { po(t); P(t); M.rotation.z = -t * .8; w(v3(7.15, ym - .28, .1), v3(.75, 0, 0)); };
};
/** O real fica abaixo do Carnot, e o Carnot fica abaixo de 100%. */
const teto: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), K = colunas(v, [TRABALHO, '#8df0a0', '#ff7a8a'], [4.35, Y + .05, 0], 2.3, 1.45, .72), P = placar(v, ['40%'], .32, '#ffffff', 3), C = placar(v, ['50%'], .32, '#ffffff', 3), Z = placar(v, ['100%'], .32, '#ffffff', 3), xis = v.grupoVazio({ em: [7.25, Y + 1.15, .5] }); [-1, 1].forEach(s => v.malha(new THREE.BoxGeometry(.1, 1.25, .06), { cor: '#ff5a6a', luz: .5, contorno: .6, relevo: 0 }, { pai: xis, gira: [0, 0, s * .7] })); v.ponto('r', () => K.topo(0)); v.ponto('c', () => K.topo(1)); v.ponto('z', () => K.topo(2)); return t => { po(t); const u = min(1, gira(t, 10, .6) * 2.2); K.poe(0, .4 * u); K.poe(1, .5 * u); K.poe(2, u); P(0, v3(4.35, Y - .3, .45)); C(0, v3(5.8, Y - .3, .45)); Z(0, v3(7.25, Y - .3, .45)); xis.visible = u > .9; };
};
const K1 = .152, K2 = .076, g = 5 / 3, A: Par = [.16, .95], B = .3, C2 = .85, D2 = C2 * A[0] / B;
/** Duas isotermas e duas adiabáticas: o ciclo de maior rendimento entre duas temperaturas. */
const carnot: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), V0 = A[0], etapa: ((u: number) => Par)[] = [u => { const V = V0 + (B - V0) * u; return [V, K1 / V]; }, u => { const V = B + (C2 - B) * u; return [V, K1 / B * (B / V) ** g]; }, u => { const V = C2 + (D2 - C2) * u; return [V, K2 / V]; }, u => { const V = D2 + (V0 - D2) * u; return [V, K1 / V0 * (V0 / V) ** g]; }], D = diagrama(v, [5.75, Y + .3, 0], 2.25, 2.1); etapa.forEach((c, i) => D.linha(c, ['#ff7a4a', '#e8f2ff', '#5ab8ff', '#e8f2ff'][i], .024));
  const alto = (V: number) => (V < B ? K1 / V : K1 / B * (B / V) ** g), baixo = (V: number) => (V < D2 ? K1 / V0 * (V0 / V) ** g : K2 / V); D.area(u => { const V = V0 + (C2 - V0) * u; return [V, alto(V)]; }, TRABALHO, u => baixo(V0 + (C2 - V0) * u))(1); const X = 4.15, y0 = Y + .15, C = cilindro(v, .6, 1.95, [X, y0, 0], { n: 40, haste: .3 }), base = [QUENTE, '#f2efe6', FRIO].map(c => v.malha(new THREE.CylinderGeometry(.74, .74, .3, 60), { cor: c, luz: c === '#f2efe6' ? 0 : .3, contorno: .6, borda: '#ffffff', relevo: .05, lustro: .5 }, { em: [X, y0 - .27, 0] })), N = placar(v, ['1. recebe calor', '2. esfria', '3. cede calor', '4. esquenta'], .24, '#ffffff', 7);
  v.ponto('q', () => D.p(.215, K1 / .215, .05)); v.ponto('f', () => D.p(.62, K2 / .62 - .1, .05)); v.ponto('a', () => D.p(.34, .31, .05)); return t => { po(t); const s = gira(t, 16, .72), i = min(3, floor(s * 4)), u = s * 4 - i, [V, p] = etapa[i](u); D.ponto(V, p); C.poe(t, .2 + 1.65 * V, i === 0 ? .85 : i === 2 ? .15 : i === 1 ? .85 - .7 * u : .15 + .7 * u); base.forEach((b, k) => { b.visible = k === (i === 0 ? 0 : i === 2 ? 2 : 1); }); N(i, v3(X + .1, y0 + 2.45, .2)); };
};
/** Com a fonte fria em 300 K, dobrar a quente leva o teto a 50%. */
const curva: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), G = grafico(v, { em: [4.15, Y + .15, 0], w: 3.4, h: 2.15, T: 1300, Y: [0, 105], nomes: ['K', '%'], curvas: [{ f: x => 100 * (1 - 300 / (300 + x)), cor: TRABALHO }], marcas: [['300', 0, -9], ['600', 300, -9], ['1200', 900, -9]] }), P = placar(v, ['25%', '50%', '67%', '75%'], .34, TRABALHO, 3), q = [400, 600, 900, 1200], f = v.fibras(1, { cor: '#ffffff', luz: .6, contorno: 0, relevo: 0 }, .012, 8); f.por(0, v3(G.px(0), G.py(100), .02), v3(G.px(1300), G.py(100), .02), 0); f.pronto(); v.ponto('t', () => v3(G.px(200), G.py(100), .1)); v.ponto('m', () => v3(G.px(300), G.py(50), .1)); v.ponto('z', () => v3(G.px(1080), G.py(78), .1)); return t => { po(t); const x = 1300 * volta(t + 2.0, 12, .15); G.poe(x); let i = 0; q.forEach((k, j) => { if (Math.abs(k - 300 - x) < Math.abs(q[i] - 300 - x)) i = j; }); P(i, v3(G.px(750), G.py(38), .1)); };
};
/** A máquina ao contrário: o trabalho entra e o calor sobe do frio para o quente. */
const geladeira: Lugar = v => {
  chao(v, Y - .3, '#5a6670', '#3a444c'); const po = poeira(v, 110, '#eaf4ff', .018), G = v.grupoVazio({ em: [5.35, Y - .28, 0], gira: [0, .55, 0] }); encosta(criatura(v, 'geladeira', 3.35, { pai: G }, { contorno: .4, borda: '#ffffff', lustro: 1, relevo: .02, lado: THREE.DoubleSide }), 0); G.updateMatrixWorld(true); const S = soltas(v, 16, .04, [5.35, Y + .2, .35], [.7, 1.6, .5]), sai = [0, 1, 2].map(i => corrente(v, 12, CALOR, u => v3(4.35 - 1.05 * u, Y + .3 + i * .6 + .08 * sin(u * 10 + i), -.3), .05, .08)), entra = corrente(v, 16, FRIO, u => v3(5.45 - .95 * u, Y + 1.0 + .12 * sin(u * 6), .75 - .6 * u), .05, .12), w = corrente(v, 14, TRABALHO, u => v3(7.95 - 1.5 * u, Y - .12 + .04 * cos(u * 8), .25), .05, .04); v.ponto('f', () => v3(5.6, Y + 1.6, .9)); v.ponto('q', () => v3(3.75, Y + 1.7, 0)); v.ponto('w', () => v3(7.35, Y + .05, .3)); return t => { po(t); S(t, .05); sai.forEach(c => c(t * .22, 1)); entra(t * .22, 1); w(t * .25, 1); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const maquinasTermicas: Mergulho = {
  id: 'summary-fisica-maquinas-termicas-e-ciclo-de-carnot', materia: 'fisica', orgaos: ['locomotiva', 'trilho', 'geladeira'], nome: 'O preço de cada volta',
  atos: [
    { trilho: 'A locomotiva', quando: 'No século XIX', onde: 'Numa estação', titulo: ['Fogo de um lado.', 'Movimento do outro.'], tom: 'tarde', lugar: locomotiva, dura: 11,
      texto: 'O carvão queima, a água ferve, o vapor empurra um pistão e a roda gira. Uma máquina térmica faz isto: transforma parte do calor em trabalho, volta após volta. Parte, nunca tudo. Quanto dá para aproveitar? Essa pergunta de engenheiro deu origem à segunda lei da Termodinâmica.',
      gancho: 'Para onde vai o resto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Fornalha', em: 'f', d: 4, nota: 'A fonte quente. Fica junto da cabine, onde se joga o carvão.' }, { t: 'Caldeira', em: 'c', d: 4, nota: 'A água vira vapor sob pressão e segue para os cilindros.' }, { t: 'Calor perdido', em: 's', d: 4, nota: 'Sai com a fumaça e o vapor para o ar, a fonte fria.' }] },
    { trilho: 'O fluxo', quando: 'A cada volta', onde: 'Entre o quente e o frio', titulo: ['Entram dez.', 'Trabalham quatro.'], tom: 'noite', lugar: fluxo, dura: 11,
      texto: 'Cada bolinha vale 100 J. A máquina recebe 1000 J da fonte quente, entrega 400 J como trabalho e rejeita 600 J na fonte fria. O rendimento é o que se aproveita dividido pelo que se recebe: η = 400/1000 = 40%. Outra forma de escrever: η = 1 − 600/1000. É a mesma conta.',
      gancho: 'Não dá para zerar os 600?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Fonte quente', em: 'q', d: 4, nota: 'A combustão, o vapor, o reator: de onde vem o calor.' }, { t: 'Trabalho', em: 't', d: 4, nota: 'O que move a roda. É o numerador do rendimento.' }, { t: 'Fonte fria', em: 'f', d: 4, nota: 'Quase sempre o ar ou um rio. Recebe o que sobrou.' }],
      previsao: { pergunta: 'Sem atrito e com materiais perfeitos, uma máquina térmica chegaria a 100%?', opcoes: ['sim', 'não'], certa: 1, porque: 'O limite não é defeito de construção. É uma lei da natureza.' } },
    { trilho: 'O teto', quando: 'Por melhor que seja', onde: 'Entre 600 K e 300 K', titulo: ['O real perde.', 'O perfeito também.'], tom: 'torax', lugar: teto, dura: 10,
      texto: 'A segunda lei diz: nenhuma máquina em ciclo transforma todo o calor em trabalho. Entre 600 K e 300 K, o máximo possível é 50%, o rendimento de Carnot. Se alguém anunciar 60% entre essas temperaturas, é falso, mesmo que a energia feche. A primeira lei permite; a segunda proíbe.',
      gancho: 'Que máquina chega ao teto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Máquina real', em: 'r', d: 4, nota: 'Perde também por atrito e por calor que escapa.' }, { t: 'Carnot', em: 'c', d: 4, nota: 'O máximo entre estas duas temperaturas. Nem um ponto a mais.' }, { t: 'Impossível', em: 'z', d: 4, nota: 'Exigiria uma fonte fria a zero kelvin, que não existe.' }] },
    { trilho: 'O ciclo', quando: 'Em quatro tempos', onde: 'No diagrama p–V', titulo: ['Duas a calor fixo.', 'Duas sem calor.'], tom: 'aurora', lugar: carnot, dura: 16,
      texto: 'Primeiro, o gás se expande encostado na fonte quente e recebe calor. Depois, isolado, continua a expandir e esfria. Encostado na fria, é comprimido e cede calor. Isolado de novo, é comprimido e volta a esquentar. São duas isotérmicas e duas adiabáticas, todas lentas e reversíveis.',
      gancho: 'E como se eleva o teto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Recebe Q₁', em: 'q', d: 4, nota: 'Isotérmica de cima, na temperatura da fonte quente.' }, { t: 'Cede Q₂', em: 'f', d: 4, nota: 'Isotérmica de baixo, na temperatura da fonte fria.' }, { t: 'Trabalho', em: 'a', d: 4, nota: 'A área cercada. Sentido horário: é um motor.' }],
      previsao: { pergunta: 'Entre 327 °C e 27 °C, o rendimento máximo é…', opcoes: ['50%', 'cerca de 92%'], certa: 0, porque: 'Em Kelvin: 1 − 300/600. Com Celsius, a conta sai errada.' } },
    { trilho: 'As temperaturas', quando: 'Com o frio em 300 K', onde: 'Na curva do rendimento', titulo: ['Mais quente,', 'mais perto do teto.'], tom: 'bancada', lugar: curva, dura: 12,
      texto: 'O rendimento de Carnot só depende das temperaturas: η = 1 − T fria / T quente, sempre em Kelvin. Não importa o gás nem o desenho da máquina. Como a fonte fria costuma ser o ambiente, resta esquentar a outra, até onde o metal aguentar. A curva sobe, mas nunca toca os 100%.',
      gancho: 'E se a máquina girar ao contrário?', planos: plano, retrato: .7,
      rotulos: [{ t: '100%', em: 't', d: 4, nota: 'A linha que a curva persegue e nunca alcança.' }, { t: '600 K: 50%', em: 'm', d: 4, nota: 'O dobro da temperatura fria dá metade de aproveitamento.' }, { t: 'Rende menos', em: 'z', d: 4, nota: 'Cada grau a mais ajuda menos que o anterior.' }] },
    { trilho: 'A geladeira', quando: 'Ao ligar na tomada', onde: 'Na cozinha', titulo: ['Do frio para o quente.', 'Pagando.'], tom: 'ceu', lugar: geladeira, dura: 11,
      texto: 'A geladeira é a máquina ao contrário: gasta trabalho para tirar calor de dentro e jogar fora, atrás. O que sai é a soma dos dois. Por isso, deixar a porta aberta não refresca a cozinha: esquenta.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Tira calor', em: 'f', d: 4, nota: 'O gás frio circula na parede e absorve o calor dos alimentos.' }, { t: 'Joga fora', em: 'q', d: 4, nota: 'A grade de trás fica quente: é Q frio mais o trabalho.' }, { t: 'Trabalho', em: 'w', d: 4, nota: 'A energia da tomada move o compressor, que força o fluxo.' }] },
  ],
  fecho: 'Recebe, aproveita uma parte, devolve o resto. O tamanho da parte depende só de duas temperaturas.',
};
