import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { labareda } from '../pecasCalor';
import { termometro } from '../pecasQuimica';
import { placar, vetor } from '../pecasMecanica';
import { agua, CALOR, colunas, corrente, tanque } from '../pecasTrabalho';
import { cilindro, diagrama, FRIO, fogareiro, INTERNA, PRESSAO, QUENTE, soltas, TRABALHO, trecho } from '../pecasGas';

const { sin } = Math, PI2 = Math.PI * 2, Y = -2.7;
type Par = readonly [number, number];
const gira = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;

/** Tampa travada: sem êmbolo, não há trabalho. */
const isocorica: Lugar = v => {
  chao(v, Y - .55, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), G = v.grupoVazio({ em: [4.75, Y + .1, 0], gira: [0, 1.15, 0] }); encosta(criatura(v, 'panela-pressao', 2.75, { pai: G }, { contorno: .4, borda: '#ffffff', lustro: 1.1, relevo: .02 }), 0); const L = [-.35, 0, .35].map(x => labareda(v, .15, .55, { em: [4.75 + x, Y - .5, x ? 0 : .3] })), X = 7.05, w = [1.25, 1.35, 1.0] as const; tanque(v, w[0] + .08, w[1] + .06, w[2] + .08, [X, Y + .07, 0]); v.malha(new THREE.BoxGeometry(w[0] + .16, .08, w[2] + .16), { cor: '#9aa4b0', lustro: 1.3, contorno: .4, relevo: .02 }, { em: [X, Y + .1 + w[1] + .06, 0] }); const S = soltas(v, 60, .055, [X, Y + .1, 0], w), F = [-1, 1].map(() => vetor(v, PRESSAO, .045)), T = termometro(v, 1.6, { em: [X + .95, Y + .1, .3] }); v.ponto('p', () => v3(4.65, Y + 1.45, .5)); v.ponto('g', () => v3(X - .1, Y + .8, .6)); v.ponto('f', () => v3(4.75, Y - .3, .5));
  return t => { po(t); const u = trecho(gira(t, 10, .5), .05, .75) - trecho(gira(t, 10, .5), .88, 1); L.forEach((l, i) => { l.scale.y = 1 + .08 * sin(t * 8 + i); }); S(t, .2 + .75 * u); F.forEach((f, i) => { const d = i ? 1 : -1; f(v3(X + d * .12, Y + .5, .62), v3(d * (.2 + .32 * u), 0, 0)); }); T.marca(.25 + .55 * u); };
};
/** Banho grande e subida lenta: o que entra de calor sai como trabalho. */
const isotermica: Lugar = v => {
  chao(v, Y - .2, '#3e4854', '#262e38'); const po = poeira(v, 110, '#dce8ff', .018), X = 5.0, y0 = Y + .15; tanque(v, 2.9, 1.0, 2.0, [X, Y - .05, 0]); agua(v, 2.84, .8, 1.94, [X, Y - .03, 0], { opaco: .26 }); const C = cilindro(v, .78, 1.95, [X, y0, 0], { n: 54, haste: .35 }), w = vetor(v, TRABALHO, .06), Q = [-1, 1].map(d => corrente(v, 16, CALOR, u => v3(X + d * (1.35 - .55 * u), y0 + .3 + .04 * sin(u * 9), .5), .045, .14)), T = termometro(v, 1.7, { em: [X + 1.75, Y + .1, .3] }), K = colunas(v, [CALOR, TRABALHO], [7.45, Y + .05, .1], 1.75, .62, .42); let h = 1; v.ponto('b', () => v3(X - 1.1, Y + .55, .9)); v.ponto('t', () => v3(X + 1.8, Y + .1 + T.y(.5), .4)); v.ponto('q', () => K.topo(0)); v.ponto('w', () => K.topo(1));
  return t => { po(t); const s = gira(t, 12, .5), u = trecho(s, .04, .75) - trecho(s, .88, 1); h = .65 + .85 * u; C.poe(t, h, .5); T.marca(.5); w(v3(X, y0 + h + .55, .2), v3(0, .5, 0)); Q.forEach(q => q(t * .25, s < .77 ? 1 : 0)); K.poe(0, .85 * u); K.poe(1, .85 * u); };
};
/** O peso não muda, a pressão não muda: 1000 J viram 400 e 600. */
const isobarica: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 4.5, y0 = Y + .1, C = cilindro(v, .82, 1.75, [X, y0, 0], { n: 56, haste: .08 }), f = fogareiro(v, .82, [X, Y - .35, 0], .38), W = v.grupoVazio(), K = colunas(v, [CALOR, TRABALHO, INTERNA], [6.15, Y - .1, .1], 2.05, .8, .5), P = [CALOR, TRABALHO, INTERNA].map((c, i) => placar(v, [['0', '500', '1000'], ['0', '200', '400'], ['0', '300', '600']][i], .25, c, 2.4)); encosta(criatura(v, 'caixa', .8, { pai: W }, { contorno: .4, borda: '#ffffff' }), 0); let h = 1; v.ponto('p', () => v3(X, y0 + h + .62, .3)); v.ponto('q', () => K.topo(0).add(v3(0, .2, 0))); v.ponto('t', () => K.topo(1).add(v3(0, .2, 0))); v.ponto('u', () => K.topo(2).add(v3(0, .2, 0)));
  return t => { po(t); const s = gira(t, 10, .6), u = trecho(s, .05, .6) - trecho(s, .9, 1); h = .6 + .7 * u; C.poe(t, h, .25 + .6 * u); W.position.set(X, y0 + h + .13, 0); f(s > .03 && s < .62 ? 1 : 0); [.95, .38, .57].forEach((a, i) => { K.poe(i, a * u); P[i](Math.round(u * 2), v3(6.15 + i * .8, Y - .42, .35)); }); };
};
/** Isolado e rápido: o gás paga o trabalho com a própria temperatura. */
const adiabatica: Lugar = v => {
  chao(v, Y - .3, '#2a4a5a', '#142430'); const po = poeira(v, 130, '#d8f0ff', .018), X = 5.3, y0 = Y + .15, C = cilindro(v, .82, 2.0, [X, y0, 0], { n: 60, haste: .3 }), is = { cor: '#f2efe6', mancha: '#d8d2c2', manchas: .5, relevo: .3, grao: 22, contorno: .3, borda: '#ffffff', lustro: .1, lado: THREE.DoubleSide } as const; v.malha(new THREE.CylinderGeometry(1.12, 1.12, 2.0, 70, 1, true, PI2 * .3, PI2 * .62).translate(0, 1, 0), is, { em: [X, y0, 0] }); v.malha(new THREE.CylinderGeometry(.92, .92, 2.0, 70, 1, true, PI2 * .3, PI2 * .62).translate(0, 1, 0), is, { em: [X, y0, 0] }); v.malha(new THREE.RingGeometry(.92, 1.12, 70, 1, PI2 * .33, PI2 * .62).rotateX(-Math.PI / 2), is, { em: [X, y0 + 2.0, 0] }); v.malha(new THREE.CylinderGeometry(1.12, 1.12, .12, 70), is, { em: [X, y0 - .12, 0] }); const T = termometro(v, 1.9, { em: [7.15, Y + .05, .3] }), w = vetor(v, TRABALHO, .06), P = placar(v, ['Q = 0'], .38, '#ffffff', 5); let h = 1, k = .8; v.ponto('i', () => v3(X - .95, y0 + 1.55, .55)); v.ponto('g', () => v3(X + .05, y0 + h * .4, .85)); v.ponto('t', () => v3(7.2, Y + .05 + T.y(k), .4));
  return t => { po(t); const s = gira(t, 8, .82), u = trecho(s, .1, .4) - trecho(s, .7, .95); h = .6 + 1.05 * u; k = .85 - .62 * u; C.poe(t, h, .95 - .85 * u); T.marca(k); w(v3(X, y0 + h + .5, .2), v3(0, .45, 0)); P(0, v3(7.75, Y + .55, .3)); };
};
/** Do mesmo ponto saem quatro caminhos, e a área diz quanto trabalho cada um fez. */
const mapa: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), D = diagrama(v, [4.15, Y + .3, 0], 3.5, 2.25), V0 = .3, p0 = .6, V1 = .88, cam: ((u: number) => Par)[] = [u => [V0, p0 + (.98 - p0) * u], u => [V0 + (V1 - V0) * u, p0], u => { const V = V0 + (V1 - V0) * u; return [V, p0 * V0 / V]; }, u => { const V = V0 + (V1 - V0) * u; return [V, p0 * (V0 / V) ** (5 / 3)]; }], cor = [INTERNA, PRESSAO, QUENTE, FRIO], A = cam.map((c, i) => (i ? D.area(c, cor[i]) : () => {})); cam.forEach((c, i) => D.linha(c, cor[i], .026)); v.ponto('v', () => D.p(V0, .86, .05)); v.ponto('p', () => D.p(.66, p0 + .01, .05)); v.ponto('t', () => D.p(.84, p0 * V0 / .84 + .01, .05)); v.ponto('a', () => D.p(.52, p0 * (V0 / .52) ** (5 / 3) - .1, .05));
  return t => { po(t); const s = gira(t, 16, .32), i = Math.min(3, Math.floor(s * 4)), u = trecho(s * 4 - i, .05, .7); A.forEach((a, k) => a(k === i ? u : 0)); D.ponto(...cam[i](u)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const primeiraLeiAplicada: Mergulho = {
  id: 'summary-fisica-primeira-lei-da-termodinamica-aplicada-a-algumas-transformacoes-particulares', materia: 'fisica', orgaos: ['panela-pressao', 'termometro', 'caixa'], nome: 'Um termo some de cada vez',
  atos: [
    { trilho: 'Volume parado', quando: 'Antes de a válvula chiar', onde: 'Num recipiente fechado', titulo: ['Não empurra nada.', 'Só esquenta.'], tom: 'torax', lugar: isocorica, dura: 10,
      texto: 'Num recipiente rígido e fechado, o volume não muda. Sem deslocamento, não há trabalho: τ = 0. A primeira lei fica ΔU = Q, e todo o calor vira temperatura. A pressão sobe junto. A panela de pressão é assim até a válvula abrir. É o jeito mais eficiente de aquecer um gás.',
      gancho: 'E se for a temperatura que não muda?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Volume fixo', em: 'p', d: 4, nota: 'Tampa travada: o gás empurra, mas nada sai do lugar.' }, { t: 'Gás preso', em: 'g', d: 4, nota: 'Mais rápido e batendo mais: a pressão sobe com T.' }, { t: 'Calor', em: 'f', d: 4, nota: 'Tudo o que entra de energia fica no gás: ΔU = Q.' }] },
    { trilho: 'Temperatura parada', quando: 'Bem devagar', onde: 'Dentro de um banho', titulo: ['O calor entra', 'e sai como trabalho.'], tom: 'ceu', lugar: isotermica, dura: 12,
      texto: 'O gás se expande devagar, dentro de um banho que mantém a temperatura. Se T não muda, ΔU = 0 e sobra Q = τ. Cada joule que entra pela parede sai pelo êmbolo. Não caia na armadilha: temperatura constante não quer dizer que não houve calor. Houve, e ele foi todo gasto.',
      gancho: 'E com o mesmo peso em cima?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Banho', em: 'b', d: 4, nota: 'Repõe a energia assim que o gás a gasta no êmbolo.' }, { t: 'T constante', em: 't', d: 4, nota: 'É por isso que a energia interna do gás não muda.' }, { t: 'Q', em: 'q', d: 4, nota: 'O calor recebido cresce durante toda a expansão.' }, { t: 'τ', em: 'w', d: 4, nota: 'O trabalho sobe junto, sempre do mesmo tamanho.' }],
      previsao: { pergunta: 'Para esquentar 10 °C, o gás precisa de mais calor…', opcoes: ['com o volume preso', 'podendo se expandir'], certa: 1, porque: 'Parte da energia se perde empurrando o êmbolo.' } },
    { trilho: 'Pressão parada', quando: 'Com o mesmo peso', onde: 'Sob o êmbolo livre', titulo: ['Mil joules.', 'Dois destinos.'], tom: 'bancada', lugar: isobarica, dura: 10,
      texto: 'O peso sobre o êmbolo não muda, e a pressão também não. Aqui nenhum termo some. Num gás monoatômico, de 1000 J recebidos, 400 J viram trabalho e 600 J ficam como energia interna. O trabalho sai direto de τ = p·ΔV, o retângulo no gráfico. O resto é ΔU = Q − τ.',
      gancho: 'E se não entrar calor nenhum?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Mesmo peso', em: 'p', d: 4, nota: 'O êmbolo sobe livre, e a pressão não se altera.' }, { t: 'Q', em: 'q', d: 4, nota: 'Todo o calor que o gás recebeu do fogo: 1000 J.' }, { t: 'τ', em: 't', d: 4, nota: 'Dois quintos do calor, se o gás for monoatômico.' }, { t: 'ΔU', em: 'u', d: 4, nota: 'Os três quintos que aumentaram a temperatura.' }] },
    { trilho: 'Sem calor', quando: 'De repente', onde: 'Num cilindro isolado', titulo: ['Trabalhou de graça?', 'Pagou com frio.'], tom: 'tempestade', lugar: adiabatica, dura: 10,
      texto: 'Isolado, ou rápido demais, o gás não troca calor: Q = 0 e ΔU = −τ. Ao se expandir, ele tira a energia de si mesmo e esfria. É por isso que o desodorante sai gelado da lata e que o ar que sobe a serra esfria e forma nuvem. Ao ser comprimido, acontece o contrário: esquenta.',
      gancho: 'E os quatro no mesmo gráfico?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Isolante', em: 'i', d: 4, nota: 'Nenhum calor passa. Uma expansão muito rápida tem o mesmo efeito.' }, { t: 'Gás', em: 'g', d: 4, nota: 'As moléculas rebatem no êmbolo que foge e perdem velocidade.' }, { t: 'T cai', em: 't', d: 4, nota: 'Adiabática não é isotérmica: sem calor, a temperatura muda.' }],
      previsao: { pergunta: 'Partindo do mesmo ponto, qual curva cai mais depressa no gráfico p–V?', opcoes: ['a isotérmica', 'a adiabática'], certa: 1, porque: 'Além de se espalhar, o gás esfria: a pressão cai por dois motivos.' } },
    { trilho: 'O mapa', quando: 'A partir do mesmo estado', onde: 'No diagrama p–V', titulo: ['Quatro caminhos.', 'Quatro contas.'], tom: 'noite', lugar: mapa, dura: 16,
      texto: 'Reta em pé: volume parado, τ = 0. Reta deitada: pressão parada, τ = p·ΔV. Curva: temperatura parada, Q = τ. Curva mais íngreme: sem calor, ΔU = −τ. Ache primeiro o que não muda; o termo que some vem junto.',
      gancho: '', planos: plano, retrato: .4,
      rotulos: [{ t: 'Isocórica', em: 'v', d: 4, nota: 'Nenhuma área embaixo dela: nenhum trabalho.' }, { t: 'Isobárica', em: 'p', d: 4, nota: 'A maior área das quatro: o maior trabalho.' }, { t: 'Isotérmica', em: 't', d: 4, nota: 'Uma hipérbole: p vezes V dá sempre o mesmo.' }, { t: 'Adiabática', em: 'a', d: 4, nota: 'Fica abaixo da isotérmica, porque o gás esfriou.' }] },
  ],
  fecho: 'Volume parado, τ some. Temperatura parada, ΔU some. Isolado, Q some. Pressão parada, ninguém some.',
};
