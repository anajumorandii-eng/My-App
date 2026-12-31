import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { lamina } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { caixa } from '../pecasPlanta';
import { ACE, campo, corpo, cota, DES, estrada, fantasmas, grafico, marcos, placar, RES, VEL, vetor, volta } from '../pecasMecanica';

const { floor } = Math, Y = -2.6;

/** Uma foto por segundo: no MU os espaços entre elas são todos iguais. */
const fotos: Lugar = v => {
  const C = campo(v, Y, 13, true, 'butia'), x = (s: number) => 3.75 + s * 1.08, n = 5; estrada(v, Y, 0); marcos(v, [0, 1, 2, 3, 4].map(i => [`${i * 20} m`, x(i)] as const), Y, -1.0); const F = fantasmas(v, 'moto', 1.05, n), A = corpo(v, 'moto', 1.05), V = vetor(v, VEL, .04), q = cota(v, RES), P = placar(v, ['1 s', '2 s', '3 s', '4 s'], .24, RES, 4), T = placar(v, [0, 1, 2, 3, 4].map(s => `t = ${s} s`), .3, '#ffffff', 5);
  v.ponto('v', () => v3(A.position.x + .75, Y + 1.0, .1)); v.ponto('foto', () => v3(x(1), Y + .5, .1)); v.ponto('esp', () => v3(x(1.5), Y + .1, .95)); return t => { C.passo(t); const s = 4 * volta(t, 11, .25), i = floor(s + .01); A.position.set(x(s), Y, 0); V(v3(x(s) - .1, Y + 1.0, .1), v3(.85, 0, 0)); for (let k = 0; k < n; k++) F(k, v3(x(k), Y, 0), k < s - .05 ? 1 : 0); T(i, v3(5.9, -.1, 0)); const k = Math.max(0, i - 1); q(v3(x(k), Y + .1, .95), v3(x(k + 1), Y + .1, .95)); P(i ? k : -1, v3(x(k + .5), Y + .32, 1)); };
};
const horaria: Lugar = v => {
  const C = campo(v, Y, 13, true, 'butia'), x = (S: number) => 3.7 + S / 340 * 4.4; estrada(v, Y, 0); marcos(v, [20, 100, 180, 260, 340].map(k => [`km ${k}`, x(k)] as const), Y, -.95, .5); const A = corpo(v, 'carro', 1.0), G = grafico(v, { em: [4.2, -1.15, -.4], w: 3.1, h: 1.15, T: 4, Y: [0, 340], nomes: ['t (h)', 'S (km)'], curvas: [{ f: s => 20 + 80 * s, cor: DES }], marcas: [['20', -.28, 20], ['340', -.33, 340], ['4', 4, -45]] });
  v.ponto('s0', () => G.em(0)); v.ponto('reta', () => G.em(2.2)); v.ponto('carro', () => v3(A.position.x, Y + .45, .4)); return t => { C.passo(t); const s = 4 * volta(t, 11, .25); A.position.set(x(20 + 80 * s), Y, .3); G.poe(s); };
};
const area: Lugar = v => {
  const C = campo(v, Y - .5, 13, true, 'butia'), P = placar(v, [0, 80, 160, 240, 320].map(k => `ΔS = ${k} km`), .3, VEL, 7); const G = grafico(v, { em: [4.2, -2.4, 0], w: 3.2, h: 1.95, T: 4, Y: [0, 100], nomes: ['t (h)', 'v (km/h)'], curvas: [{ f: () => 80, cor: VEL, area: true }], marcas: [['80', -.28, 80], ['1', 1, -8], ['2', 2, -8], ['3', 3, -8]] });
  v.ponto('reta', () => G.em(2.6)); v.ponto('area', () => v3(G.px(2), G.py(0), .05)); return t => { C.passo(t); const s = 4 * volta(t, 11, .25); G.poe(s); P(floor(s + .01), v3(G.px(2), G.py(45), .06)); };
};
/** A lebre alcança a tartaruga onde as duas retas se cruzam. */
const encontro: Lugar = v => {
  const C = campo(v, Y, 13, true, 'butia'), x = (S: number) => 3.85 + S * .041; estrada(v, Y, 0, 1.7); const L = corpo(v, 'coelho', .75, [0, 0, 0], { relevo: .2, grao: 9, lustro: .06 }), J = corpo(v, 'cagado', .7, [0, 0, 0], { lustro: .3 }), T = placar(v, [0, 2, 4, 6, 8, 10].map(s => `t = ${s} s`), .27, '#ffffff', 5);
  const G = grafico(v, { em: [4.45, -1.35, -.5], w: 2.8, h: 1.1, T: 10, Y: [0, 105], nomes: ['t (s)', 'S (m)'], curvas: [{ f: s => 10 * s, cor: ACE }, { f: s => 99 + .1 * s, cor: DES }], marcas: [['99', -.85, 99], ['10', 10, -13]] }); v.ponto('cruza', () => G.em(10)); v.ponto('lebre', () => v3(L.position.x - .3, Y + .55, .3)); v.ponto('tarta', () => v3(J.position.x + .45, Y + .12, -.3));
  return t => { C.passo(t); const s = 10 * volta(t, 11, .25), u = s < 9.99 ? 1 : 0; L.position.set(x(10 * s), Y + Math.abs(Math.sin(s * 3)) * .22 * u, .32); L.rotation.z = Math.cos(s * 3) * .18 * u; J.position.set(x(99 + .1 * s), Y, -.35); G.poe(s); T(floor(s / 2 + .01), v3(5.6, -1.75, .1)); };
};
/** O trem só acaba de passar quando a traseira sai: a frente anda a ponte mais o trem. */
const ponte: Lugar = v => {
  const m = .074, x0 = 3.5, bx = x0 + 20 * m, y = -1.45; chao(v, Y - .5, '#4a5a34', '#2a3820'); lamina(v, Y - .1, '#3a7a94', { opaco: .8 }); const po = poeira(v, 90, '#e8f4ff', .018); v.malha(caixa(30 * m, .16, 1.1, .03, 24), { cor: '#a89c8c', mancha: '#8a7e6e', manchas: .5, relevo: .06, grao: 5, contorno: .3 }, { em: [bx + 15 * m, y - .1, 0] });
  for (const s of [-1, 1]) v.malha(caixa(9, 1.5, 3, .3, 30), { cor: '#5c6a3a', mancha: '#46542a', manchas: .8, relevo: .3, grao: 1.6, contorno: .1, lustro: .05 }, { em: [bx + 15 * m + s * (15 * m + 4.5), y - .77, -.4] }); v.muitas(caixa(.2, 1.7, .9, .04, 10), { cor: '#948878', mancha: '#6e6458', manchas: .5, relevo: .06, grao: 5, contorno: .25 }, 3, (i, o) => o.position.set(bx + (7.5 + 7.5 * i) * m, y - 1.0, 0));
  const T = v.grupoVazio(), W = 20 * m; corpoEm(v, T, W, -W / 2); const q = cota(v, '#ffffff'), p = cota(v, RES); q(v3(bx, y - .42, .7), v3(bx + 30 * m, y - .42, .7)); const D = placar(v, ['a frente entra', 'a traseira sai'], .26, '#ffffff', 8); letreiros(v, [['30 m', bx + 15 * m, y - .66, .75], ['20 m', x0 + W / 2, y + 1.02, .2]], .24, '#ffffff', {}, 4); p(v3(x0, y + .8, .1), v3(x0 + W, y + .8, .1));
  v.ponto('frente', () => v3(T.position.x, y + .45, .2)); v.ponto('fim', () => v3(T.position.x - W, y + .45, .2)); v.ponto('ponte', () => v3(bx + 22 * m, y - .1, .55)); return t => { po(t); const u = volta(t, 11, .25); T.position.set(bx + 50 * m * u, y, 0); D(u < .5 ? 0 : 1, v3(6.6, .05, 0)); };
};
function corpoEm(v: Parameters<Lugar>[0], pai: THREE.Object3D, L: number, x: number) { const g = criatura(v, 'metro', L * 1.03, { pai, gira: [0, Math.PI / 2, 0] }, { relevo: .01, contorno: .4, lustro: 1 }); encosta(g, 0); g.position.x = x; }

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const movimentoUniforme: Mergulho = {
  id: 'summary-fisica-movimento-uniforme', materia: 'fisica', orgaos: ['moto', 'carro', 'coelho', 'cagado', 'metro', 'butia'], nome: 'Sempre o mesmo passo',
  atos: [
    { trilho: 'As fotos', quando: 'Uma foto por segundo', onde: 'Numa reta sem pressa', titulo: ['Tempos iguais,', 'espaços iguais.'], tom: 'aurora', lugar: fotos, dura: 10,
      texto: 'Uma câmera dispara a cada segundo. Entre uma foto e a seguinte, a moto anda sempre 20 metros. Essa é a marca do movimento uniforme: a velocidade escalar não muda, então a aceleração escalar é zero. Aqui, 20 m/s, que no painel aparecem como 72 km/h.',
      gancho: 'Dá para prever onde ela estará?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Velocidade', em: 'v', d: 4, nota: 'A seta não estica nem encolhe durante o percurso.' }, { t: 'Foto do 1º segundo', em: 'foto', d: 4, nota: 'Marcar o corpo em tempos iguais revela o tipo de movimento.' }, { t: 'Espaço de 20 m', em: 'esp', d: 4, nota: 'É o mesmo em qualquer segundo que você escolher.' }] },
    { trilho: 'Função horária', quando: 'Da partida até 4 horas', onde: 'Do km 20 em diante', titulo: ['S = 20 + 80t', 'conta a viagem toda.'], tom: 'ceu', lugar: horaria, dura: 10,
      texto: 'O carro parte do km 20 a 80 km/h. A cada hora, soma 80 à posição: S = 20 + 80t. Em 4 horas ele está no km 340. No gráfico isso é uma reta. Ela começa em 20, a posição inicial, e sobe 80 para cada hora: a inclinação é a velocidade.',
      gancho: 'E o gráfico da velocidade?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Posição inicial', em: 's0', d: 4, nota: 'S₀ = 20 km. A reta só passa pelo zero se S₀ for zero.' }, { t: 'Inclinação = velocidade', em: 'reta', d: 4, nota: 'Reta que desce quer dizer velocidade negativa: ele volta.' }, { t: 'O carro agora', em: 'carro', d: 4, nota: 'O ponto do gráfico e o carro contam a mesma história.' }],
      previsao: { pergunta: 'No gráfico v × t, o deslocamento aparece como…', opcoes: ['a altura', 'a área'], certa: 1, porque: 'Altura vezes base é velocidade vezes tempo: exatamente o ΔS.' } },
    { trilho: 'A área', quando: 'Nas mesmas 4 horas', onde: 'No gráfico da velocidade', titulo: ['A reta não sobe.', 'A área enche.'], tom: 'noite', lugar: area, dura: 10,
      texto: 'Velocidade constante é uma reta deitada, em 80 km/h. O deslocamento é a área embaixo dela: 80 de altura por 4 de base, 320 km. Some os 20 km da posição inicial e chega ao km 340. O gráfico da velocidade não mostra de onde o carro saiu, só quanto ele andou.',
      gancho: 'E se forem dois corpos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'v = 80 km/h', em: 'reta', d: 4, nota: 'Reta horizontal aqui é movimento. No S × t, seria repouso.' }, { t: 'Área = deslocamento', em: 'area', d: 4, nota: 'Vale para qualquer movimento, até com velocidade variável.' }] },
    { trilho: 'O encontro', quando: '99 metros de vantagem', onde: 'Na corrida da lebre', titulo: ['Encontrar é ter', 'a mesma posição.'], tom: 'campo', lugar: encontro, dura: 10,
      texto: 'A tartaruga sai 99 m à frente e anda a 0,1 m/s. A lebre corre a 10 m/s. Iguale as posições: 10t = 99 + 0,1t, e t = 10 s. O atalho é a velocidade relativa. A distância entre elas diminui 9,9 m por segundo, e 99 ÷ 9,9 dá os mesmos 10 s.',
      gancho: 'E se o corpo for comprido?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Encontro', em: 'cruza', d: 4, nota: 'Mesmo instante e mesma posição: as retas se cruzam.' }, { t: 'Lebre', em: 'lebre', d: 4, nota: 'Reta mais inclinada no gráfico: velocidade maior.' }, { t: 'Tartaruga', em: 'tarta', d: 4, nota: 'Em 10 segundos ela anda só 1 metro: a reta parece deitada.' }],
      previsao: { pergunta: 'Um vagão de 20 m cruza uma ponte de 30 m. A frente dele percorre…', opcoes: ['30 m', '50 m'], certa: 1, porque: 'A travessia só acaba quando a traseira sai da ponte.' } },
    { trilho: 'O trem na ponte', quando: 'A 10 m/s', onde: 'Sobre o rio', titulo: ['O trem também', 'entra na conta.'], tom: 'tarde', lugar: ponte, dura: 10,
      texto: 'A travessia começa quando a frente entra e só termina quando a traseira sai. Nesse tempo, a frente andou a ponte mais o próprio vagão: 30 + 20 = 50 m. A 10 m/s, são 5 segundos. Quem esquece o vagão responde 3.',
      gancho: '', planos: plano, retrato: .45,
      rotulos: [{ t: 'Frente do vagão', em: 'frente', d: 4, nota: 'Siga um ponto só: ela percorre 50 m na travessia.' }, { t: 'Traseira', em: 'fim', d: 4, nota: 'Quando ele deixa a ponte, a travessia acabou.' }, { t: 'Ponte de 30 m', em: 'ponte', d: 4, nota: 'Só ela conta quando o corpo é pequeno, como um carro.' }] },
  ],
  fecho: 'No uniforme, a posição é uma reta, a velocidade é um patamar e a área dela é o caminho.',
};
