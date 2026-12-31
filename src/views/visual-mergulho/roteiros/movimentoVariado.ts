import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { ACE, campo, corpo, cota, DES, estrada, fantasmas, grafico, marcos, placar, rastro, RES, VEL, vetor, volta } from '../pecasMecanica';

const { floor, min } = Math, Y = -2.6;

/** Em tempos iguais os espaços crescem como 1, 3, 5 e 7: a conta que Galileu fez no plano inclinado. */
const impares: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), x = (s: number) => 3.75 + s * s * .272; estrada(v, Y, 0); const n = 5, F = fantasmas(v, 'moto', .95, n), A = corpo(v, 'moto', .95), V = vetor(v, VEL, .04), K = vetor(v, ACE, .04), q = [0, 1, 2, 3].map(() => cota(v, RES)), T = placar(v, [0, 1, 2, 3, 4].map(s => `t = ${s} s`), .3, '#ffffff', 5), N = [2, 6, 10, 14].map(d => placar(v, [`${d} m`], .22, RES, 3));
  v.ponto('a', () => v3(A.position.x - .1, Y + 1.4, .1)); v.ponto('v', () => v3(A.position.x - 1.0, Y + .55, .1)); v.ponto('esp', () => v3(x(1.6), Y + .5, .1)); return t => { C.passo(t); const s = 4 * volta(t, 11, .25); A.position.set(x(s), Y, 0); K(v3(x(s) - .3, Y + 1.35, .1), v3(.6, 0, 0)); V(v3(x(s) - .3, Y + .95, .1), v3(.26 * s, 0, 0)); for (let k = 0; k < n; k++) F(k, v3(x(k), Y, 0), k < s - .05 ? 1 : 0); for (let k = 0; k < 4; k++) { const feito = s >= k + .99; q[k](v3(x(k), Y + .1, .95), v3(feito ? x(k + 1) : x(k) + .001, Y + .1, .95), undefined, feito ? .08 : .001); N[k](feito ? 0 : -1, v3(x(k + .55), Y + .1, 1.35)); } T(floor(s + .01), v3(5.0, -.3, 0)); };
};
const trapezio: Lugar = v => {
  const C = campo(v, Y - .5, 13, true, 'pinheiro'), P = placar(v, [0, 12, 28, 48, 72, 100].map(k => `ΔS = ${k} m`), .3, '#ffffff', 7), G = grafico(v, { em: [4.3, -2.45, 0], w: 3.1, h: 2.1, T: 5, Y: [0, 33], nomes: ['t (s)', 'v (m/s)'], curvas: [{ f: s => 10 + 4 * s, cor: VEL, area: true }], marcas: [['10', -.4, 10], ['30', -.4, 30], ['5', 5, -3]] }), base = v.fibras(1, { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0 }, .012, 8); base.por(0, v3(G.px(0), G.py(10), .02), v3(G.px(5), G.py(10), .02), 0); base.pronto();
  v.ponto('ret', () => v3(G.px(3.4), G.py(2.5), .05)); v.ponto('tri', () => v3(G.px(4.1), G.py(13), .05)); v.ponto('incl', () => G.em(1.6)); return t => { C.passo(t); const s = 5 * volta(t, 11, .25); G.poe(s); P(floor(s + .01), v3(5.4, -2.95, .3)); };
};
/** A reta da velocidade vira parábola na posição. */
const parabola: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), x = (S: number) => 3.85 + S * .041; estrada(v, Y, 0); marcos(v, [0, 25, 50, 75, 100].map(k => [`${k} m`, x(k)] as const), Y, -.95, .5); const A = corpo(v, 'moto', 1.0), f = (s: number) => 10 * s + 2 * s * s, G = grafico(v, { em: [4.4, -1.35, -.4], w: 2.9, h: 1.25, T: 5, Y: [0, 100], nomes: ['t (s)', 'S (m)'], curvas: [{ f, cor: DES }], marcas: [['100', -.55, 100], ['5', 5, -12]] }), g = vetor(v, RES, .025);
  v.ponto('tan', () => G.em(agora).add(v3(-.25, .05, 0))); v.ponto('ini', () => G.em(.5)); v.ponto('moto', () => v3(A.position.x, Y + .55, .1)); let agora = 0; return t => { C.passo(t); const s = agora = 5 * volta(t, 11, .25); A.position.set(x(f(s)), Y, .1); G.poe(s); const a = G.em(s), d = G.em(min(5, s + .01)).sub(G.em(min(5, s + .01) - .02)).normalize().multiplyScalar(.75); g(a, d); };
};
/** 108 km/h, freando 5 m/s a cada segundo: seis segundos e noventa metros até parar. */
const frenagem: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), x = (S: number) => 3.75 + S * .0485, S = (s: number) => 30 * s - 2.5 * s * s, n = 7; estrada(v, Y, 0); marcos(v, [0, 30, 60, 90].map(k => [`${k} m`, x(k)] as const), Y, -1.0); const F = fantasmas(v, 'carro', 1.05, n, '#ffd8c8', .16), A = corpo(v, 'carro', 1.05), V = vetor(v, VEL, .04), K = vetor(v, ACE, .04), T = placar(v, [0, 1, 2, 3, 4, 5, 6].map(s => `t = ${s} s`), .3, '#ffffff', 5), Q = placar(v, [30, 25, 20, 15, 10, 5, 0].map(s => `${s} m/s`), .3, VEL, 5);
  v.ponto('a', () => v3(A.position.x - .4, Y + 1.35, .1)); v.ponto('para', () => v3(x(90), Y + .55, -.95)); v.ponto('v', () => v3(x(20), Y + .42, .3)); return t => { C.passo(t); const s = 6 * volta(t, 11, .25); A.position.set(x(S(s)), Y, 0); const o = v3(x(S(s)) - .1, Y + .92, .1); V(o, v3((30 - 5 * s) * .04, 0, 0)); K(v3(o.x, Y + 1.35, .1), v3(-.7 * (s < 5.99 ? 1 : 0), 0, 0)); for (let k = 0; k < n; k++) F(k, v3(x(S(k)), Y, 0), k < s - .1 ? 1 : 0); T(floor(s + .01), v3(4.9, -.15, 0)); Q(floor(s + .01), v3(4.9, -.6, 0)); };
};
/** O dobro da velocidade pede quatro vezes a distância. */
const torricelli: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), x = (S: number) => 3.8 + S * .0465, S = (v0: number, s: number) => v0 * min(s, v0 / 5) - 2.5 * min(s, v0 / 5) ** 2; estrada(v, Y, -.1, 2.4); const A = corpo(v, 'carro', 1.05), B = corpo(v, 'moto', .95), pa = rastro(v, 70, '#ffb08a', u => v3(x(90 * u), Y + .04, .75), .022), pb = rastro(v, 18, '#ffb08a', u => v3(x(22.5 * u), Y + .04, -.35), .022), q = cota(v, RES), r = cota(v, RES);
  q(v3(x(0), Y + .1, 1.3), v3(x(90), Y + .1, 1.3)); r(v3(x(0), Y + 1.1, -.65), v3(x(22.5), Y + 1.1, -.65)); letreiros(v, [['90 m', x(45), Y + .15, 1.75], ['22,5 m', x(11), Y + 1.38, -.65]], .26, RES, {}, 5); v.ponto('carro', () => v3(A.position.x, Y + .45, .5)); v.ponto('moto', () => v3(B.position.x + .5, Y + .5, -.65)); return t => { C.passo(t); const s = 6 * volta(t, 11, .25); A.position.set(x(S(30, s)), Y, .45); B.position.set(x(S(15, s)), Y, -.65); pa(S(30, s) / 90); pb(S(15, s) / 22.5); };
};
/** No ponto mais alto a velocidade é zero e a aceleração continua lá. */
const bola: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), h = (s: number) => Y + .28 + (20 * s - 5 * s * s) * .115, B = v.grupoVazio(); B.add(corpo(v, 'basquete', .85, [0, -.25, 0])); const X = 4.35, V = vetor(v, VEL, .04), K = vetor(v, ACE, .04), G = grafico(v, { em: [5.75, -2.2, 0], w: 1.75, h: 2.0, T: 4, Y: [-20, 20], nomes: ['t (s)', 'v (m/s)'], curvas: [{ f: s => 20 - 10 * s, cor: VEL }], marcas: [['20', -.42, 20], ['-20', -.5, -20], ['2', 2.15, 4], ['4', 3.9, 4]], letra: .19 }); letreiros(v, [['20 m', X - .62, h(2), 0]], .24, '#ffffff', {}, 4);
  const q = cota(v, '#c8d4e0', .012); q(v3(X - .35, Y + .05, 0), v3(X - .35, h(2), 0), v3(1, 0, 0)); v.ponto('topo', () => G.em(2)); v.ponto('g', () => v3(X + .5, B.position.y - 1.05, .2)); return t => { C.passo(t); const s = 4 * volta(t, 8, .12), y = h(s); B.position.set(X, y, 0); B.rotation.z = s; V(v3(X, y, .45), v3(0, (20 - 10 * s) * .05, 0)); K(v3(X + .3, y, .4), v3(0, -.55, 0)); G.poe(s); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const movimentoVariado: Mergulho = {
  id: 'summary-fisica-movimento-uniformemente-variado', materia: 'fisica', orgaos: ['moto', 'carro', 'basquete', 'pinheiro'], nome: 'A velocidade que muda sempre igual',
  atos: [
    { trilho: 'As fotos', quando: 'Uma foto por segundo', onde: 'Numa arrancada', titulo: ['Cada segundo', 'rende mais chão.'], tom: 'ceu', lugar: impares, dura: 10,
      texto: 'A moto parte do repouso e ganha 4 m/s a cada segundo. No 1º segundo ela anda 2 m. No 2º, 6. Depois 10, depois 14. Os espaços crescem na proporção 1, 3, 5, 7, sempre com a mesma aceleração. O que muda é a velocidade, e ela muda sempre no mesmo ritmo.',
      gancho: 'Como somar esses espaços?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Aceleração', em: 'a', d: 4, nota: 'Constante: a mesma seta em todas as fotos.' }, { t: 'Velocidade', em: 'v', d: 4, nota: 'Zero na largada. Em 4 segundos, chega a 16 m/s.' }, { t: 'Espaço maior', em: 'esp', d: 4, nota: 'No uniforme, as fotos ficariam todas à mesma distância.' }] },
    { trilho: 'O trapézio', quando: 'De 10 a 30 m/s em 5 s', onde: 'No gráfico da velocidade', titulo: ['A área ainda é', 'o deslocamento.'], tom: 'noite', lugar: trapezio, dura: 10,
      texto: 'A velocidade parte de 10 m/s e ganha 4 por segundo: v = 10 + 4t. No gráfico, uma reta inclinada. A área embaixo tem duas partes. O retângulo, 10 × 5 = 50 m, é o que ela andaria sem acelerar. O triângulo, 20 × 5 ÷ 2 = 50 m, é o ganho. Total: 100 m.',
      gancho: 'E a posição, como cresce?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Retângulo: v₀t', em: 'ret', d: 4, nota: 'A parte que viria da velocidade inicial sozinha.' }, { t: 'Triângulo: at²/2', em: 'tri', d: 4, nota: 'O ½ da fórmula é o ½ da área do triângulo.' }, { t: 'Inclinação = aceleração', em: 'incl', d: 4, nota: 'São 20 m/s a mais em 5 segundos, ou 4 m/s².' }],
      previsao: { pergunta: 'O gráfico da posição pelo tempo será…', opcoes: ['uma reta', 'uma parábola'], certa: 1, porque: 'O termo at²/2 tem t ao quadrado: a curva é uma parábola.' } },
    { trilho: 'A parábola', quando: 'Nos mesmos 5 segundos', onde: 'Na pista de 100 metros', titulo: ['A curva fica', 'cada vez mais em pé.'], tom: 'tarde', lugar: parabola, dura: 10,
      texto: 'Somando as duas áreas, sai a função da posição: S = S₀ + v₀t + at²/2. Aqui, S = 10t + 2t². A reta amarela encosta na curva num ponto só, e a inclinação dela é a velocidade naquele instante. Ela vai ficando mais em pé porque a moto vai ficando mais rápida.',
      gancho: 'E quando se pisa no freio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Inclinação = velocidade', em: 'tan', d: 4, nota: 'Reta tangente deitada quer dizer velocidade zero.' }, { t: 'Já parte inclinada', em: 'ini', d: 4, nota: 'Porque a velocidade inicial é 10 m/s, e não zero.' }, { t: 'A moto', em: 'moto', d: 4, nota: 'Ela anda em linha reta. Quem é curva é só o gráfico.' }] },
    { trilho: 'A frenagem', quando: 'A 108 km/h', onde: 'Com o pé no freio', titulo: ['Seis segundos.', 'Noventa metros.'], tom: 'aurora', lugar: frenagem, dura: 10,
      texto: '108 km/h são 30 m/s. O freio tira 5 m/s a cada segundo, então o carro para em 30 ÷ 5 = 6 s, depois de 90 m. As fotos se apertam: ele anda cada vez menos. A conta vale até ele parar. Pôr t = 8 s na fórmula faria o carro voltar de ré, e isso não acontece.',
      gancho: 'E com metade da velocidade?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Aceleração contrária', em: 'a', d: 4, nota: 'Aponta para trás: −5 m/s², com sinal oposto ao da velocidade.' }, { t: 'Aqui ele para', em: 'para', d: 4, nota: 'Depois deste ponto, a fórmula perde o sentido físico.' }, { t: 'Metade em 2 segundos', em: 'v', d: 4, nota: 'Nos 2 primeiros segundos ele já andou 50 dos 90 metros.' }],
      previsao: { pergunta: 'Com metade da velocidade, ele para em…', opcoes: ['metade da distância', 'um quarto da distância'], certa: 1, porque: 'A distância cresce com o quadrado da velocidade.' } },
    { trilho: 'Torricelli', quando: 'Sem usar o relógio', onde: 'Em duas marcas de freio', titulo: ['O dobro da pressa,', 'quatro vezes o chão.'], tom: 'campo', lugar: torricelli, dura: 10,
      texto: 'Quando o problema não dá nem pede o tempo, use v² = v₀² + 2aΔS. Com o mesmo freio, a moto a 15 m/s para em 22,5 m. O carro, a 30 m/s, precisa de 90. A velocidade dobrou e a distância quadruplicou, porque na conta ela entra ao quadrado.',
      gancho: 'E se o freio for a gravidade?', planos: plano, retrato: .7,
      rotulos: [{ t: 'A 108 km/h', em: 'carro', d: 4, nota: 'A conta: 30² ÷ (2 × 5) = 90 metros até parar.' }, { t: 'A 54 km/h', em: 'moto', d: 4, nota: 'A conta: 15² ÷ (2 × 5) = 22,5 metros até parar.' }] },
    { trilho: 'A bola no alto', quando: '4 segundos no ar', onde: 'Num arremesso para cima', titulo: ['Lá no topo ela para.', 'A queda não.'], tom: 'ceu', lugar: bola, dura: 8,
      texto: 'Lançada a 20 m/s, a bola perde 10 m/s por segundo. Em 2 s a velocidade zera, a 20 m de altura. A aceleração não zera: é ela que inverte o sentido e traz a bola de volta. No gráfico, uma reta só cruza o eixo sem se quebrar.',
      gancho: '', planos: plano, retrato: .3,
      rotulos: [{ t: 'Topo: v = 0', em: 'topo', d: 4, nota: 'A reta passa por zero e segue: a inclinação não mudou.' }, { t: 'Gravidade', em: 'g', d: 4, nota: 'Aponta para baixo na subida, no topo e na descida.' }] },
  ],
  fecho: 'Aceleração constante: a velocidade é uma reta, a posição é uma parábola, e o freio cobra ao quadrado.',
};
