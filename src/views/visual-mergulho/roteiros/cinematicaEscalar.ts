import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { caixa } from '../pecasPlanta';
import { ACE, campo, corpo, cota, DES, estrada, marcos, placar, rastro, RES, VEL, velocimetro, vetor, volta } from '../pecasMecanica';

const { max, min, PI } = Math, Y = -2.6, km = (k: number) => 3.75 + k * .055;

/** O mesmo trem visto de dois lugares: primeiro o chão fica parado, depois é o trem que fica. */
const referencial: Lugar = v => {
  const C = campo(v, Y, 15), T = corpo(v, 'metro', 3.9, [5.9, Y + .1, -.5]), trilhos = v.grupoVazio(); v.muitas(new THREE.BoxGeometry(.16, .06, 1.3), { cor: '#6a5240', relevo: .3, grao: 6, contorno: .1 }, 120, (i, o) => o.position.set(-14 + i * .35, Y + .03, -.5), { pai: trilhos });
  v.muitas(new THREE.BoxGeometry(70, .07, .06), { cor: '#a8b0bc', contorno: .4, lustro: 1.6, relevo: 0 }, 2, (i, o) => o.position.set(4, Y + .09, -.5 + (i ? .32 : -.32))); const vt = vetor(v, VEL, .04), va = vetor(v, VEL, .04), P = placar(v, ['Visto da plataforma', 'Visto de dentro do trem'], .27, '#ffffff', 12);
  v.ponto('trem', () => v3(T.position.x - .9, Y + 1.0, -.1)); v.ponto('chao', () => v3(4.3, Y + .1, .1)); let mata = 0;
  return t => { C.passo(t); const w = t % 14, fora = w < 7, d = w * .3; T.position.x = fora ? 4.9 + d : 6.1; mata = fora ? 0 : -((w - 7) * 1.3) % 3; C.arvores.position.x = mata; trilhos.position.x = fora ? 0 : -((w - 7) * 1.3) % .35; const o = v3(T.position.x + .4, Y + 1.75, .2); vt(o, v3(fora ? 1.1 : 0, 0, 0)); va(v3(5.3, .45, -5), v3(fora ? 0 : -1.5, 0, 0)); P(fora ? 0 : 1, v3(5.9, .1, .2)); };
};
/** Posição é o endereço na estrada, e não o quanto se andou. */
const posicao: Lugar = v => {
  const C = campo(v, Y); estrada(v, Y, 0); marcos(v, [0, 20, 40, 60, 80].map(k => [`km ${k}`, km(k)] as const), Y, -1.0); const A = corpo(v, 'carro', 1.15, [km(40), Y, .3]), S = vetor(v, DES, .04), q = cota(v, '#c8d4e0'); q(v3(km(20), Y + .1, 1.05), v3(km(40), Y + .1, 1.05)); letreiros(v, [['S = 40 km', km(12), Y + 1.68, .2], ['rodou 20 km', km(30), Y + .16, 1.75]], .25, '#ffffff', {}, 6);
  v.ponto('origem', () => v3(km(0), Y + .55, -.95)); v.ponto('carro', () => v3(km(40), Y + .45, .5)); v.ponto('seta', () => v3(km(37), Y + 1.4, .1)); return (t, f) => { C.passo(t); const u = min(1, f * 1.6); A.position.x = km(20 + 20 * u); S(v3(km(0), Y + 1.4, .1), v3(km(20 + 20 * u) - km(0), 0, 0)); };
};
/** Ida e volta: a distância soma tudo, o deslocamento só compara as pontas. */
const idaEVolta: Lugar = v => {
  const C = campo(v, Y); estrada(v, Y, 0); marcos(v, [0, 20, 40, 60, 80].map(k => [`km ${k}`, km(k)] as const), Y, -1.0); const A = corpo(v, 'carro', 1.05), ida = rastro(v, 26, RES, u => v3(km(20 + 40 * u), Y + .05, .52), .035), vem = rastro(v, 13, RES, u => v3(km(60 - 20 * u), Y + .05, -.5), .035), D = vetor(v, DES, .045), P = placar(v, ['andou 0 km', 'andou 20 km', 'andou 40 km', 'andou 60 km'], .27, RES, 6), Q = placar(v, ['ΔS = 0', 'ΔS = 20 km', 'ΔS = 40 km'], .27, DES, 6);
  v.ponto('d', () => v3(km(50), Y + .05, .52)); v.ponto('ds', () => v3(km(30), Y + 1.45, .1)); v.ponto('fim', () => v3(km(40), Y + .55, -.95)); return t => { C.passo(t); const u = volta(t, 11, .35), d = 60 * u, x = d < 40 ? 20 + d : 100 - d; A.position.set(km(x), Y, d < 40 ? .3 : -.32); A.rotation.y = d < 40 ? 0 : PI; ida(min(1, d / 40)); vem(max(0, (d - 40) / 20) || -1); D(v3(km(20), Y + 1.45, .1), v3(km(x) - km(20), 0, 0)); P(Math.floor(d / 20 + .01), v3(km(66), Y + 1.95, .1)); Q(Math.round((x - 20) / 20), v3(km(24), Y + 1.95, .1)); };
};
/** Duas metades do caminho não são duas metades do tempo. */
const media: Lugar = v => {
  const C = campo(v, Y), x0 = 3.6, x1 = 8.2, m = (x0 + x1) / 2, L = 4.6, h = L / 3; estrada(v, Y, 0); marcos(v, [['0', x0], ['100 km', m], ['200 km', x1]], Y, -1.0); const A = corpo(v, 'carro', 1.15, [x0, Y, .3]), y = -.55;
  v.malha(caixa(h - .04, .34, .3, .05, 24), { cor: VEL, contorno: .5, borda: '#ffffff', lustro: 1, relevo: .02, luz: .1 }, { em: [x0 + h / 2, y, 0] }); v.malha(caixa(2 * h - .04, .34, .3, .05, 24), { cor: ACE, contorno: .5, borda: '#ffffff', lustro: 1, relevo: .02, luz: .1 }, { em: [x0 + 2 * h, y, 0] }); const agulha = v.malha(new THREE.BoxGeometry(.045, .62, .4), { cor: '#ffffff', luz: .9, contorno: 0, relevo: 0 }, { em: [x0, y, .02] });
  letreiros(v, [['1 h', x0 + h / 2, y, .2], ['2 h', x0 + 2 * h, y, .2], ['100 km/h', (x0 + m) / 2, Y + 1.35, .3], ['50 km/h', (m + x1) / 2, Y + 1.35, .3]], .25, '#ffffff', {}, 5); v.ponto('ida', () => v3(x0 + h * .8, y + .17, .15)); v.ponto('volta', () => v3(x1 - .5, y + .17, .15)); v.ponto('meio', () => v3(m, Y + .55, -.95));
  return t => { C.passo(t); const u = volta(t, 11, .2); agulha.position.x = x0 + L * u; A.position.x = u < 1 / 3 ? x0 + (m - x0) * u * 3 : m + (x1 - m) * (u - 1 / 3) * 1.5; };
};
const aceleracao: Lugar = v => {
  const C = campo(v, Y), x0 = 3.9, L = 3.1; estrada(v, Y, 0); const A = corpo(v, 'carro', 1.5, [x0, Y, 0]), V = vetor(v, VEL, .045), K = vetor(v, ACE, .045), M = velocimetro(v, .82, [7.2, -.75, -.2], 100, 20, 'km/h'), P = placar(v, [0, 1, 2, 3, 4, 5].map(s => `t = ${s} s`), .3, '#ffffff', 5), Q = placar(v, [0, 4, 8, 12, 16, 20].map(s => `${s} m/s`), .3, VEL, 5);
  v.ponto('v', () => v3(V.G.visible ? V.G.position.x + 1.15 * vai + .65 : A.position.x, Y + .5, .1)); v.ponto('a', () => v3(A.position.x + .2, Y + 1.32, .1)); let vai = 0; v.ponto('painel', () => v3(7.2, -1.35, 0)); return t => { C.passo(t); const u = volta(t, 11, .3), s = 5 * u; vai = u; A.position.x = x0 + L * u * u; const o = v3(A.position.x - .1, Y + .82, .1); V(o, v3(1.15 * u, 0, 0)); K(v3(o.x, Y + 1.25, .1), v3(.75, 0, 0)); M.poe(72 * u); const i = Math.floor(s + .02); P(i, v3(4.6, -.1, 0)); Q(i, v3(4.6, -.55, 0)); };
};
/** A aceleração é negativa nos dois: um freia, o outro dispara de volta. */
const sinais: Lugar = v => {
  const C = campo(v, Y); estrada(v, Y, -.2, 2.4); const A = corpo(v, 'carro', 1.2), B = corpo(v, 'carro', 1.2, [0, 0, 0], {}, PI), va = vetor(v, VEL, .04), aa = vetor(v, ACE, .04), vb = vetor(v, VEL, .04), ab = vetor(v, ACE, .04), eixo = vetor(v, '#ffffff', .016); eixo(v3(3.7, Y + .06, 1.25), v3(4.5, 0, 0)); letreiros(v, [['sentido positivo', 7.2, Y - .12, 1.3]], .22, '#ffffff', {}, 7);
  v.ponto('freia', () => v3(A.position.x, Y + .5, -.8)); v.ponto('dispara', () => v3(B.position.x, Y + .35, .75)); v.ponto('ac', () => v3(B.position.x - .5, Y + 1.12, .45)); return t => { C.passo(t); const u = volta(t, 11, .15), w = 1 - u; A.position.set(4.3 + 3.2 * (1 - w * w), Y, -.85); B.position.set(8.0 - 3.6 * u * u, Y, .4); const a = v3(A.position.x + .1, Y + 1.25, -.85), b = v3(B.position.x - .1, Y + .8, .45); va(a, v3(1.3 * w, 0, 0)); aa(a.clone().setY(a.y + .3), v3(-.6, 0, 0)); vb(b, v3(-1.3 * u, 0, 0)); ab(b.clone().setY(b.y + .3), v3(-.6, 0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const cinematicaEscalar: Mergulho = {
  id: 'summary-fisica-cinematica-escalar-conceitos-fundamentais', materia: 'fisica', orgaos: ['metro', 'carro', 'arvore'], nome: 'Onde, quando e quão rápido',
  atos: [
    { trilho: 'O referencial', quando: 'Antes de medir qualquer coisa', onde: 'Ao lado dos trilhos', titulo: ['O trem anda.', 'Ou é a mata?'], tom: 'aurora', lugar: referencial, dura: 14,
      texto: 'Quem está na plataforma vê o trem passar. Quem está sentado dentro dele vê o banco parado e a mata correndo para trás. Os dois têm razão. Movimento é mudança de posição em relação a um referencial. Sem dizer qual é, a frase "está parado" não tem sentido.',
      gancho: 'E como dizer onde ele está?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Trem', em: 'trem', d: 4, nota: 'Parado para o passageiro, em movimento para a plataforma.' }, { t: 'Trilhos', em: 'chao', d: 4, nota: 'Fixos na Terra: é o referencial usado quando ninguém avisa.' }],
      previsao: { pergunta: 'Um carro no km 40 rodou 40 km?', opcoes: ['Sim', 'Não dá para saber'], certa: 1, porque: 'O marco diz onde ele está. Quanto rodou depende de onde saiu.' } },
    { trilho: 'A posição', quando: 'Com a origem escolhida', onde: 'Nos marcos da estrada', titulo: ['O marco é um endereço,', 'não um hodômetro.'], tom: 'ceu', lugar: posicao, dura: 10,
      texto: 'A posição S diz em que ponto da trajetória o corpo está, contando da origem. Este carro entrou na estrada no km 20 e está no km 40. A posição dele é 40 km, mas ele rodou só 20. A origem é uma escolha: se o zero mudar de lugar, a posição muda e o movimento continua igual.',
      gancho: 'E se ele der meia-volta?', planos: plano, retrato: .9,
      rotulos: [{ t: 'Origem', em: 'origem', d: 4, nota: 'O ponto de posição zero. Pode ficar em qualquer lugar.' }, { t: 'Posição', em: 'seta', d: 4, nota: 'Vai da origem até o carro. Atrás da origem, ela é negativa.' }, { t: 'Entrou no km 20', em: 'carro', d: 4, nota: 'Posição inicial, o S₀ das funções horárias.' }] },
    { trilho: 'Ida e volta', quando: 'Do km 20 ao 60, e de volta ao 40', onde: 'Na mesma estrada', titulo: ['Andou 60.', 'Saiu do lugar 20.'], tom: 'tarde', lugar: idaEVolta, dura: 10,
      texto: 'O deslocamento compara só o fim com o começo: ΔS = 40 − 20 = 20 km. A distância percorrida soma cada trecho: 40 na ida e 20 na volta, 60 km. As duas só coincidem quando não há inversão de sentido. Se ele voltasse ao km 20, o deslocamento seria zero.',
      gancho: 'E o tempo que ele levou?', planos: plano, retrato: .9,
      rotulos: [{ t: 'Distância percorrida', em: 'd', d: 4, nota: 'É a que gasta combustível. Nunca diminui.' }, { t: 'Deslocamento', em: 'ds', d: 4, nota: 'Tem sinal: pode ser positivo, negativo ou zero.' }, { t: 'Posição final', em: 'fim', d: 4, nota: 'Só ela e a inicial entram na conta do ΔS.' }],
      previsao: { pergunta: 'Metade do caminho a 100 km/h, metade a 50. A média é…', opcoes: ['75 km/h', 'menos que 75'], certa: 1, porque: 'Ele passa mais tempo no trecho lento, que pesa mais na conta.' } },
    { trilho: 'Velocidade média', quando: '200 km em 3 horas', onde: 'Num trecho livre e num lento', titulo: ['A média não é', 'a média das duas.'], tom: 'campo', lugar: media, dura: 12,
      texto: 'Cem quilômetros a 100 km/h levam 1 hora. Os outros cem, a 50 km/h, levam 2. A velocidade média é o deslocamento total dividido pelo tempo total: 200 ÷ 3, cerca de 67 km/h. A barra mostra por quê: o trecho lento ocupa dois terços do relógio.',
      gancho: 'E quando a velocidade muda?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Trecho rápido', em: 'ida', d: 4, nota: 'Metade da distância, mas só um terço do tempo.' }, { t: 'Trecho lento', em: 'volta', d: 4, nota: 'Metade da distância, dois terços do tempo.' }, { t: 'Metade do caminho', em: 'meio', d: 4, nota: 'O carro passa aqui quando só um terço do tempo correu.' }] },
    { trilho: 'Aceleração média', quando: 'De 0 a 72 km/h em 5 s', onde: 'Numa arrancada', titulo: ['Quanto a velocidade', 'ganha por segundo.'], tom: 'noite', lugar: aceleracao, dura: 10,
      texto: 'O painel vai de 0 a 72 km/h em 5 segundos. Para usar o metro e o segundo, divida por 3,6: são 20 m/s. A aceleração média é a variação da velocidade sobre o tempo: 20 ÷ 5 = 4 m/s². Leia assim: a cada segundo, a velocidade ganha 4 metros por segundo.',
      gancho: 'E o sinal, o que diz?', planos: plano, retrato: .8,
      rotulos: [{ t: 'Velocidade', em: 'v', d: 4, nota: 'Cresce 4 metros por segundo a cada segundo.' }, { t: 'Aceleração', em: 'a', d: 4, nota: 'Não cresce: fica em 4 m/s² durante toda a arrancada.' }, { t: 'Painel em km/h', em: 'painel', d: 4, nota: 'Dividir por 3,6 passa para m/s. Multiplicar faz o contrário.' }],
      previsao: { pergunta: 'Aceleração negativa quer dizer que o corpo freia?', opcoes: ['Sempre', 'Nem sempre'], certa: 1, porque: 'Depende do sinal da velocidade. Se os dois são negativos, ele dispara de ré.' } },
    { trilho: 'Os sinais', quando: 'Com a mesma aceleração negativa', onde: 'Em dois sentidos da pista', titulo: ['Um freia.', 'O outro dispara.'], tom: 'aurora', lugar: sinais, dura: 11,
      texto: 'Os dois carros têm aceleração negativa. O de trás anda no sentido positivo: velocidade e aceleração têm sinais opostos, e ele freia. O da frente anda no sentido negativo: sinais iguais, e ele ganha rapidez.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Movimento retardado', em: 'freia', d: 4, nota: 'v e a com sinais contrários: o módulo da velocidade diminui.' }, { t: 'Movimento acelerado', em: 'dispara', d: 4, nota: 'v e a com o mesmo sinal: o módulo da velocidade aumenta.' }] },
  ],
  fecho: 'Primeiro o referencial, depois a posição, depois o tempo. O sinal só diz o sentido.',
};
