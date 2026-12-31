import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { cota, placar, RES, vetor, volta } from '../pecasMecanica';
import { ACO, ALTO, caixote, CORDA, MADEIRA, PESO, roldana, TRACAO } from '../pecasForca';

const { min } = Math, Y = -2.6;
const oficina = (v: Vivo, y = Y) => { chao(v, y - .16, '#3e4854', '#262e38'); return poeira(v, 130, '#dce8ff', .018); };
const bancada = (v: Vivo, x: number, y: number, L: number) => v.malha(new THREE.BoxGeometry(L, .14, 1.5, 40, 1, 10), MADEIRA, { em: [x, y - .07, 0] });

/** Dois caixotes, uma corda: para fora é um corpo só de 6 kg. */
const comboio = (frente: 2 | 4): Lugar => v => {
  const po = oficina(v); bancada(v, 6, Y, 5.6); const w = { 4: 1.12, 2: .86 }, tras = frente === 2 ? 4 : 2, A = caixote(v, w[tras]), B = caixote(v, w[frente]), c = v.fibras(2, CORDA, .026, 10), F = vetor(v, TRACAO, .055), T = [vetor(v, TRACAO, .04), vetor(v, TRACAO, .04)], P = placar(v, [`${tras} kg`], .27, '#ffffff', 3), Q = placar(v, [`${frente} kg`], .27, '#ffffff', 3), k = .085, t1 = tras * 2, h = Y + .3; let x = 4; const corda = .95;
  v.ponto('f', () => v3(x + w[tras] / 2 + corda + w[frente] + .55, h, .2)); v.ponto('t', () => v3(x + w[tras] / 2 + corda / 2, h, .2)); v.ponto('todo', () => v3(x + .9, Y + 1.25, 0)); return t => { po(t); const u = volta(t, 8, .12); x = 3.95 + 1.35 * u * u; A.position.set(x, Y, 0); const xb = x + w[tras] / 2 + corda + w[frente] / 2; B.position.set(xb, Y, 0); c.por(0, v3(x + w[tras] / 2, h, 0), v3(xb - w[frente] / 2, h, 0), 0); c.por(1, v3(xb + w[frente] / 2, h, 0), v3(12, h, 0), 0); c.pronto(); F(v3(xb + w[frente] / 2, h, .1), v3(12 * k, 0, 0)); T[0](v3(x + w[tras] / 2, h, .1), v3(min(corda * .5, t1 * k * .6), 0, 0)); T[1](v3(xb - w[frente] / 2, h, .1), v3(-min(corda * .5, t1 * k * .6), 0, 0)); P(0, v3(x, Y + ALTO * w[tras] + .24, .3)); Q(0, v3(xb, Y + ALTO * w[frente] + .24, .3)); };
};
/** Um na bancada, outro pendurado: quem puxa é só o peso do segundo. */
const beirada: Lugar = v => {
  const po = oficina(v, -3.0), y = -1.35; bancada(v, 5.1, y, 4.0); v.muitas(new THREE.BoxGeometry(.16, 1.5, 1.2), { ...MADEIRA, cor: '#8a6038' }, 2, (i, o) => o.position.set(3.4 + i * 3.4, y - .88, 0)); const A = caixote(v, 1.0), B = caixote(v, .87), c = v.fibras(2, CORDA, .026, 10), r = .26, R = roldana(v, r, [7.25, y + .07, 0]), h = y + .07 + r, T = [vetor(v, TRACAO, .045), vetor(v, TRACAO, .045)], W = vetor(v, PESO, .05), k = .045; v.malha(new THREE.BoxGeometry(.4, .06, .2), ACO, { em: [7.08, y + .03, 0] }); let s = 0; const P = placar(v, ['3 kg'], .26, '#ffffff', 3), Q = placar(v, ['2 kg'], .26, '#ffffff', 3);
  v.ponto('t', () => v3(6.0 + s, h, .15)); v.ponto('p', () => v3(7.51, y - .85 - s - ALTO * .87 - .4, .5)); return t => { po(t); const u = volta(t, 8, .12); s = .95 * u * u; A.position.set(4.6 + s, y, 0); const yb = y - .45 - s; B.position.set(7.25 + r, yb - ALTO * .87, 0); c.por(0, v3(5.1 + s, h, 0), v3(7.25, h, 0), 0); c.por(1, v3(7.25 + r, y + .07, 0), v3(7.25 + r, yb, 0), 0); c.pronto(); R.rotation.z = -s / r; T[0](v3(5.1 + s, h, .12), v3(12 * k, 0, 0)); T[1](v3(7.25 + r + .16, yb - .02, .12), v3(0, 12 * k * .7, 0)); W(v3(7.25 + r, yb - ALTO * .45, .5), v3(0, -20 * k, 0)); P(0, v3(4.6 + s, y + .88, .3)); Q(0, v3(8.3, yb - .3, .3)); };
};
/** Máquina de Atwood: 3 kg contra 2. A diferença dos pesos move os cinco quilos. */
const atwood: Lugar = v => {
  const po = oficina(v, -3.1), r = .5, y = -.1, X = 5.9, R = roldana(v, r, [X, y, 0]); v.malha(new THREE.BoxGeometry(.12, .8, .12), ACO, { em: [X, y + .5, -.1] }); v.malha(new THREE.BoxGeometry(3, .12, .5), { ...ACO, cor: '#5c6878' }, { em: [X, y + .92, -.1] }); const A = caixote(v, .98), B = caixote(v, .85), c = v.fibras(2, CORDA, .026, 10), T = [vetor(v, TRACAO, .045), vetor(v, TRACAO, .045)], W = [vetor(v, PESO, .045), vetor(v, PESO, .045)], k = .027, P = placar(v, ['3 kg'], .26, '#ffffff', 3), Q = placar(v, ['2 kg'], .26, '#ffffff', 3); let ya = -1, yb = -2;
  v.ponto('t', () => v3(X + r + .35, yb + .55, .3)); v.ponto('d', () => v3(X - r, ya - ALTO * .98 - .55, .4)); v.ponto('s', () => v3(X + r + .7, yb - .3, .3)); return t => { po(t); const u = volta(t, 8, .12), s = .95 * u * u; ya = -.95 - s; yb = -1.9 + s; A.position.set(X - r - .12, ya - ALTO * .98, 0); B.position.set(X + r + .12, yb - ALTO * .85, 0); c.por(0, v3(X - r, y, 0), v3(X - r, ya, 0), 0); c.por(1, v3(X + r, y, 0), v3(X + r, yb, 0), 0); c.pronto(); R.rotation.z = s / r; T[0](v3(X - r - .2, ya, .12), v3(0, 24 * k, 0)); T[1](v3(X + r + .2, yb, .12), v3(0, 24 * k, 0)); W[0](v3(X - r - .12, ya - .3, .55), v3(0, -30 * k, 0)); W[1](v3(X + r + .12, yb - .28, .5), v3(0, -20 * k, 0)); P(0, v3(X - r - 1.0, ya - .35, .3)); Q(0, v3(X + r + 1.0, yb - .3, .3)); };
};
/** Polia móvel: duas cordas dividem a carga, e a mão anda o dobro. */
const movel: Lugar = v => {
  const po = oficina(v, -3.1), X = 5.5, r = .3, H = v.grupoVazio(); encosta(criatura(v, 'gancho', 1.35, { pai: H }, { contorno: .4, borda: '#ffffff', lustro: 1 }), 0, 'topo'); const g = caixote(v, 1.15), R = roldana(v, r, [X + r + .75, .1, -.05]), c = v.fibras(6, CORDA, .024, 10), M = vetor(v, TRACAO, .05), D = [vetor(v, TRACAO, .04), vetor(v, TRACAO, .04)], W = vetor(v, PESO, .05), q1 = cota(v, RES), q2 = cota(v, RES), k = .0048; v.malha(new THREE.BoxGeometry(4.2, .12, .5), { ...ACO, cor: '#5c6878' }, { em: [6.2, .62, -.1] }); v.malha(new THREE.BoxGeometry(.1, .5, .1), ACO, { em: [X + r + .75, .36, -.1] }); let y = -1; const xm = X + r * 2 + .75;
  v.ponto('mao', () => v3(xm, ym - .5, .2)); v.ponto('w', () => v3(X + .1, y - 1.9, .5)); v.ponto('duas', () => v3(X, y + .28, .2)); let ym = -1; return t => { po(t); const u = volta(t, 9, .15), s = .62 * u; y = -.95 + s * .75; ym = -.75 - s * 1.5; H.position.set(X, y, 0); const topo = y - 1.12; g.position.set(X, topo - ALTO * 1.15 - .28, 0); c.por(0, v3(X - r, .56, 0), v3(X - r, y - .3, 0), 0); c.por(1, v3(X + r, y - .3, 0), v3(X + r + .75 - r, .1, 0), 0); c.por(2, v3(xm, .1, 0), v3(xm, ym, 0), 0); c.por(3, v3(X, topo + .12, 0), v3(X - .48, topo - .28, .2), 0); c.por(4, v3(X, topo + .12, 0), v3(X + .48, topo - .28, .2), 0); c.por(5, v3(xm, ym, 0), v3(xm, ym - .1, 0), 0); c.pronto(); R.rotation.z = -s * 1.5 / r; D[0](v3(X - r - .1, y + .0, .12), v3(0, 100 * k, 0)); D[1](v3(X + r + .1, y + .0, .12), v3(0, 100 * k, 0)); M(v3(xm, ym, .12), v3(0, -100 * k, 0)); W(v3(X, topo - .6, .55), v3(0, -200 * k, 0)); q1(v3(X - 1.2, -2.9, 0), v3(X - 1.2, -2.9 + s * .75 + .001, 0), v3(1, 0, 0)); q2(v3(xm + .4, -.75, 0), v3(xm + .4, ym, 0), v3(1, 0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const corposLigados: Mergulho = {
  id: 'summary-fisica-sistema-de-corpos-interagindo-e-os-elementos-transmissores-de-forca', materia: 'fisica', orgaos: ['caixa', 'gancho'], nome: 'Presos pela mesma corda',
  atos: [
    { trilho: 'Um corpo só', quando: 'Puxando com 12 N', onde: 'Em dois caixotes ligados', titulo: ['Primeiro o conjunto.', 'Depois a corda.'], tom: 'bancada', lugar: comboio(2), dura: 8,
      texto: 'A corda não estica, então os dois caixotes têm a mesma aceleração. Olhe de longe: é um corpo de 6 kg puxado por 12 N, e a = 12 ÷ 6 = 2 m/s². Agora isole o de trás. Ele tem 4 kg, só a corda o puxa: T = 4 × 2 = 8 N. A corda do meio puxa menos que a da frente.',
      gancho: 'E se puxar pela outra ponta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Força externa: 12 N', em: 'f', d: 4, nota: 'A única que conta quando se olha o conjunto inteiro.' }, { t: 'Tração: 8 N', em: 't', d: 4, nota: 'Força interna: some na conta do conjunto.' }] },
    { trilho: 'A outra ponta', quando: 'Com os mesmos 12 N', onde: 'Com a ordem trocada', titulo: ['A aceleração é igual.', 'A corda folga.'], tom: 'aurora', lugar: comboio(4), dura: 8,
      texto: 'Agora o de 4 kg vai na frente. O conjunto é o mesmo: 6 kg, 12 N, 2 m/s². Mas a corda do meio só precisa arrastar o de 2 kg: T = 2 × 2 = 4 N, metade de antes. A tração depende do que vem atrás da corda, e não da força aplicada na frente.',
      gancho: 'E se quem puxa for um peso?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Tração: 4 N', em: 't', d: 4, nota: 'Só leva 2 kg. Dá para usar uma corda mais fraca.' }, { t: 'Força externa: 12 N', em: 'f', d: 4, nota: 'Move os 6 kg, com a mesma aceleração de antes.' }],
      previsao: { pergunta: 'Um caixote de 20 N pendurado puxa outro na bancada. A tração vale…', opcoes: ['20 N', 'menos que 20 N'], certa: 1, porque: 'Se fosse 20, o pendurado ficaria em equilíbrio e não desceria.' } },
    { trilho: 'Na beirada', quando: 'Sem atrito na bancada', onde: 'Na polia da ponta', titulo: ['O peso de um', 'puxa os dois.'], tom: 'tarde', lugar: beirada, dura: 8,
      texto: 'O peso do caixote pendurado, 20 N, move 3 + 2 = 5 kg: a = 20 ÷ 5 = 4 m/s². A corda puxa o da bancada com T = 3 × 4 = 12 N. Confira no outro: 20 − 12 = 8 N, que dá 2 kg × 4. A polia só muda a direção da corda, sem mudar o módulo da tração.',
      gancho: 'E com os dois pendurados?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Tração: 12 N', em: 't', d: 4, nota: 'A mesma nas duas pontas, se a polia for ideal.' }, { t: 'Peso: 20 N', em: 'p', d: 4, nota: 'Maior que a tração: por isso o caixote desce acelerando.' }] },
    { trilho: 'Atwood', quando: 'Com 3 kg contra 2 kg', onde: 'Na máquina de Atwood', titulo: ['A diferença puxa.', 'A soma resiste.'], tom: 'noite', lugar: atwood, dura: 8,
      texto: 'De um lado 30 N, do outro 20. A diferença, 10 N, move os 5 kg: a = 2 m/s². Um desce e o outro sobe, com a mesma aceleração. A tração fica entre os dois pesos: T = 24 N. Mais que 20, por isso o leve sobe. Menos que 30, por isso o pesado desce.',
      gancho: 'E dá para puxar com metade da força?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Tração: 24 N', em: 't', d: 4, nota: 'Igual dos dois lados: é a mesma corda ideal.' }, { t: 'Desce', em: 'd', d: 4, nota: 'Resultante de 30 − 24 = 6 N em 3 kg: 2 m/s².' }],
      previsao: { pergunta: 'Com uma polia móvel, puxo metade da força. A corda que eu puxo anda…', opcoes: ['o mesmo que a carga', 'o dobro da carga'], certa: 1, porque: 'O que se ganha em força se paga em distância.' } },
    { trilho: 'A polia móvel', quando: 'Erguendo 200 N', onde: 'No gancho do guindaste', titulo: ['Metade da força.', 'O dobro da corda.'], tom: 'torax', lugar: movel, dura: 9,
      texto: 'O gancho pende de dois trechos da mesma corda. Cada um segura metade: 100 N. Então basta puxar com 100 N para erguer 200. Em troca, para a carga subir 1 metro é preciso recolher 2 metros de corda. Cada polia móvel a mais divide a força por dois outra vez.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Dois trechos', em: 'duas', d: 4, nota: 'A tração é a mesma ao longo da corda: 100 N em cada.' }, { t: 'Puxada: 100 N', em: 'mao', d: 4, nota: 'A polia fixa só vira a corda para baixo, sem aliviar.' }] },
  ],
  fecho: 'Olhe o conjunto para achar a aceleração. Isole um corpo para achar a tração.',
};
