import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { cota, placar, RES, roda, VEL, vetor } from '../pecasMecanica';
import { ACO, ACO_BOLA, ALTO, caixote, CORDA, MADEIRA, mola, TRACAO } from '../pecasForca';

const { sin, cos, PI, max, abs } = Math, Y = -2.6;
/** Parede, trilho e mola na horizontal. `poe(d)` leva o caixote a `d` do ponto de equilíbrio. */
function oscilador(v: Vivo, y: number, eq: number, w: number, x0 = 3.55, L = 5) {
  v.malha(new THREE.BoxGeometry(.14, 1.0, 1.0), { ...ACO, cor: '#6c7684' }, { em: [x0, y + .45, 0] }); v.malha(new THREE.BoxGeometry(L, .08, 1.0, 30, 1, 6), { ...MADEIRA, cor: '#8a94a4', mancha: '#5c6878', pinta: '', lustro: .9 }, { em: [x0 + L / 2, y - .04, 0] }); const M = mola(v, .15, 13, .02), A = caixote(v, w), h = Math.min(.32, ALTO * w * .55); return { A, poe: (d: number) => { A.position.set(eq + d, y, 0); M(v3(x0 + .07, y + h, 0), v3(eq + d - w / 2, y + h, 0)); return eq + d; } };
}
/** A força sempre aponta para o meio, e cresce com a distância. */
const restaura: Lugar = v => {
  chao(v, Y - .4, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), eq = 6.0, O = oscilador(v, Y, eq, .95), F = vetor(v, TRACAO, .055), l = pontilhado(v, 1, 20, .016, { cor: '#ffffff' }), q = cota(v, RES); letreiros(v, [['−A', eq - 1.2, Y - .32, .55], ['0', eq, Y - .32, .55], ['+A', eq + 1.2, Y - .32, .55]], .25, '#ffffff', {}, 3); let x = eq, d = 1; v.ponto('f', () => v3(x - d * .55, Y + .95, .3)); v.ponto('eq', () => v3(eq, Y + 1.3, 0)); return t => { po(t); d = 1.2 * cos((t - 21) * PI * 2 / 5.5); x = O.poe(d); F(v3(x, Y + .84, .2), v3(-d * .85, 0, 0)); l(0, v3(eq, Y, .55), v3(eq, Y + 1.25, .55)); q(v3(eq, Y - .08, .56), v3(abs(d) > .03 ? x : eq + .03, Y - .08, .56)); };
};
/** Quatro vezes a massa, o dobro do período. */
const periodo: Lugar = v => {
  chao(v, Y - .45, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), y = [-1.0, Y], w = [.6, .95], O = y.map((q, i) => oscilador(v, q, 6.0, w[i])), T = [2.75, 5.5], P = [placar(v, ['1 kg'], .26, '#ffffff', 3), placar(v, ['4 kg'], .26, '#ffffff', 3)], X = [6, 6]; v.muitas(new THREE.BoxGeometry(.12, 1.5, .8), ACO, 1, (_, o) => o.position.set(8.4, -1.9, -.1)); v.ponto('a', () => v3(X[0] + .1, y[0] + .85, .1)); v.ponto('b', () => v3(X[1] + .1, y[1] + 1.05, .1)); return t => { po(t); O.forEach((o, i) => { X[i] = o.poe(1.0 * cos((t - 21) * PI * 2 / T[i])); P[i](0, v3(X[i], y[i] + ALTO * w[i] * .5, w[i] * .5 + .12)); }); };
};
/** Puxe pouco ou puxe muito: voltam juntos. */
const isocrono: Lugar = v => {
  chao(v, Y - .45, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), y = [-1.0, Y], A = [.5, 1.25], O = y.map(q => oscilador(v, q, 6.0, .8)), q = [cota(v, RES), cota(v, RES)], l = pontilhado(v, 1, 26, .014, { cor: '#ffffff' }), X = [6, 6]; v.muitas(new THREE.BoxGeometry(.12, 1.5, .8), ACO, 1, (_, o) => o.position.set(8.4, -1.9, -.1)); v.ponto('a', () => v3(X[0] + .1, y[0] + .85, .1)); v.ponto('b', () => v3(X[1] + .1, y[1] + .85, .1)); return t => { po(t); O.forEach((o, i) => { X[i] = o.poe(A[i] * cos((t - 21) * PI * 2 / 3.6667)); q[i](v3(6 - A[i], y[i] - .16, .52), v3(6 + A[i], y[i] - .16, .52)); }); l(0, v3(6, y[1], .52), v3(6, y[0] + .8, .52)); };
};
/** Nas pontas, tudo guardado na mola; no meio, tudo em movimento. */
const energia: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), eq = 5.55, O = oscilador(v, Y, eq, .85, 3.5, 4), V = vetor(v, VEL, .05), H = 1.65, bx = [7.75, 8.3], yb = Y - .02, B = [TRACAO, VEL].map((cor, i) => v.malha(new THREE.BoxGeometry(.36, 1, .3).translate(0, .5, 0), { cor, luz: .45, contorno: .5, borda: '#ffffff', relevo: 0, lustro: .5 }, { em: [bx[i], yb, .1] })); v.muitas(new THREE.BoxGeometry(.4, H, .34), { cor: '#ffffff', opaco: .09, contorno: .8, relevo: 0, lustro: .4 }, 2, (i, o) => o.position.set(bx[i], yb + H / 2, .1), { ordem: 6 }); let x = eq, d = 1, e = 1; v.ponto('p', () => v3(bx[0], yb + max(.1, H * e), .3)); v.ponto('c', () => v3(bx[1], yb + max(.1, H * (1 - e)), .3)); v.ponto('x', () => v3(x, Y + .75, .2));
  return t => { po(t); const a = (t - 21) * PI * 2 / 5.5 + .9; d = cos(a); e = d * d; x = O.poe(d * 1.05); V(v3(x, Y + .78, .2), v3(-sin(a) * .85, 0, 0)); B[0].scale.y = max(.004, H * e); B[1].scale.y = max(.004, H * (1 - e)); };
};
/** A sombra de um giro uniforme é o MHS, e no papel que corre ela desenha a senoide. */
const giro: Lugar = v => {
  const po = poeira(v, 150, '#cfe0ff', .018); chao(v, Y - .55, '#3a4658', '#242e3e'); const O = v3(4.35, -1.3, 0), R = .85, T = 5.5; roda(v, R, [O.x, O.y, 0], '#bcd4ff', .02, false); const B = v.malha(bola(.13, 40), { ...ACO_BOLA, cor: '#ffd24a' }), S = v.malha(bola(.1, 30), { cor: '#8ab4ff', luz: .7, contorno: .5, relevo: 0 }), l = pontilhado(v, 1, 26, .012, { cor: '#ffffff' }), r = v.fibras(1, { cor: '#bcd4ff', luz: .5, contorno: 0, relevo: 0 }, .014, 8), n = 90, x0 = 5.65, W = 2.7, m = v.muitas(bola(.028, 8), { cor: '#8ab4ff', luz: .9, contorno: 0, relevo: 0 }, n, () => {}), o = new THREE.Object3D(), y = (a: number) => O.y + sin(a) * R; v.malha(new THREE.BoxGeometry(.02, R * 2 + .5, .02), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0 }, { em: [x0, O.y, 0] }); v.ponto('g', () => B.position.clone().add(v3(0, .16, 0))); v.ponto('s', () => v3(x0 + W * .8, O.y + R + .1, 0)); v.ponto('o', () => S.position.clone().add(v3(.02, .12, 0)));
  return t => { po(t); const a = t * PI * 2 / T + .7; B.position.set(O.x + cos(a) * R, y(a), 0); S.position.set(x0, y(a), 0); l(0, B.position, S.position); r.por(0, O, B.position, 0); r.pronto(); for (let i = 0; i < n; i++) { const u = i / (n - 1); o.position.set(x0 + u * W, y(a - u * PI * 3), 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
};
/** Dois pêndulos: quatro vezes o fio, o dobro do tempo. */
const pendulos: Lugar = v => {
  chao(v, Y - .55, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), y0 = .28, X = [4.9, 7.2], L = [.68, 2.72], T = [2.75, 5.5], c = v.fibras(2, CORDA, .018, 10), B = X.map((_, i) => v.malha(bola(.19, 44), { ...ACO_BOLA, cor: i ? '#8ab4ff' : '#ffd24a' })), p = [v3(), v3()]; v.malha(new THREE.BoxGeometry(4.6, .13, .5, 30, 1, 4), MADEIRA, { em: [6.05, y0 + .06, 0] }); letreiros(v, [['1 m', X[0] + .55, y0 - .45, 0], ['4 m', X[1] + .55, y0 - 1.3, 0]], .26, '#ffffff', {}, 3); v.ponto('a', () => p[0].clone().add(v3(0, -.8, .1))); v.ponto('b', () => p[1].clone().add(v3(0, .22, .1))); return t => { po(t); X.forEach((x, i) => { const w = (i ? .2 : .3) * cos((t - 21) * PI * 2 / T[i]); p[i].set(x + sin(w) * L[i], y0 - cos(w) * L[i], 0); B[i].position.copy(p[i]); c.por(i, v3(x, y0, 0), p[i], 0); }); c.pronto(); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const harmonicoSimples: Mergulho = {
  id: 'summary-fisica-movimento-harmonico-simples-mhs', materia: 'fisica', orgaos: ['caixa'], nome: 'Vai, volta e nunca se atrasa',
  atos: [
    { trilho: 'A volta', quando: 'Ao soltar o caixote', onde: 'Numa mola na horizontal', titulo: ['Quanto mais longe,', 'mais ela chama.'], tom: 'bancada', lugar: restaura, dura: 11,
      texto: 'Puxado para a direita, a mola puxa para a esquerda. Empurrado para a esquerda, ela empurra para a direita. A força é proporcional à distância do meio e sempre aponta para ele: F = −kx. O sinal de menos diz isso. No meio a força é zero, mas ele já vem embalado e passa direto.',
      gancho: 'Quanto tempo leva um vaivém?', planos: plano, retrato: .8,
      rotulos: [{ t: 'Força da mola', em: 'f', d: 4, nota: 'Máxima nas pontas, zero no meio, sempre contra x.' }, { t: 'Equilíbrio', em: 'eq', d: 4, nota: 'Força zero e velocidade máxima, ao mesmo tempo.' }],
      previsao: { pergunta: 'Com quatro vezes a massa, o período fica…', opcoes: ['duas vezes maior', 'quatro vezes maior'], certa: 0, porque: 'A massa está dentro da raiz: √4 = 2.' } },
    { trilho: 'O período', quando: 'Com 1 kg e com 4 kg', onde: 'Em duas molas iguais', titulo: ['Quatro vezes a massa.', 'O dobro do tempo.'], tom: 'noite', lugar: periodo, dura: 11,
      texto: 'O período é o tempo de um vaivém completo: T = 2π√(m/k). Mais massa, mais inércia, mais demora. Mola mais dura, volta mais rápida. Com 4 kg em vez de 1, o de baixo faz um vaivém enquanto o de cima faz dois. Quadruplicar a massa só dobra o período.',
      gancho: 'E se eu puxar mais longe?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Período T', em: 'a', d: 4, nota: 'Menos inércia: a mesma mola o traz de volta mais cedo.' }, { t: 'Período 2T', em: 'b', d: 4, nota: 'Mesma força para a mesma distância, um quarto da aceleração.' }] },
    { trilho: 'A amplitude', quando: 'Soltando juntos', onde: 'De distâncias diferentes', titulo: ['Um vai mais longe.', 'Chegam empatados.'], tom: 'aurora', lugar: isocrono, dura: 11,
      texto: 'Puxe um pouco ou puxe bastante: o período não muda. Quem sai de mais longe tem mais caminho, mas também mais força desde o começo, e anda mais rápido na mesma proporção. Os dois passam pelo meio no mesmo instante. Isso se chama isocronismo, e é o que faz um relógio funcionar.',
      gancho: 'E a energia, onde fica?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Amplitude pequena', em: 'a', d: 4, nota: 'Menos caminho, menos velocidade, mesmo tempo.' }, { t: 'Amplitude grande', em: 'b', d: 4, nota: 'A fórmula do período não tem A em lugar nenhum.' }] },
    { trilho: 'A energia', quando: 'Ao longo do vaivém', onde: 'Entre a mola e o corpo', titulo: ['Uma enche', 'quando a outra esvazia.'], tom: 'tarde', lugar: energia, dura: 11,
      texto: 'Nas pontas, o caixote para: a energia está toda na mola, kA²/2. No meio, a mola está frouxa: tudo virou movimento, mv²/2. Entre os dois, as colunas trocam, e a soma não muda. Igualando as pontas ao meio, sai a velocidade máxima. Dobrar a amplitude quadruplica a energia.',
      gancho: 'De onde sai esse ritmo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Elástica', em: 'p', d: 4, nota: 'Vale kx²/2: cheia nas pontas, vazia no meio.' }, { t: 'Cinética', em: 'c', d: 4, nota: 'Vale mv²/2: vazia nas pontas, cheia no meio.' }],
      previsao: { pergunta: 'Vista de lado, uma bolinha que gira sempre igual parece…', opcoes: ['andar sempre igual', 'oscilar como na mola'], certa: 1, porque: 'A sombra dela é exatamente um movimento harmônico simples.' } },
    { trilho: 'A sombra', quando: 'A cada volta', onde: 'Num círculo visto de lado', titulo: ['O vaivém é um giro', 'visto de lado.'], tom: 'noite', lugar: giro, dura: 11,
      texto: 'A bolinha amarela gira sempre igual. A azul é a sombra dela: sobe e desce, rápida no meio e lenta nas pontas. É um MHS. Se o papel correr para o lado, o vaivém desenha uma senoide. Por isso as fórmulas têm seno, cosseno e o ω do movimento circular.',
      gancho: 'E num pêndulo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Giro uniforme', em: 'g', d: 4, nota: 'O raio do círculo é a amplitude do vaivém.' }, { t: 'A senoide', em: 's', d: 4, nota: 'A posição em cada instante, desenhada no tempo.' }, { t: 'A sombra', em: 'o', d: 4, nota: 'Só a altura da bolinha: x = A·cos(ωt + φ).' }] },
    { trilho: 'O pêndulo', quando: 'Com 1 e 4 metros de fio', onde: 'Em dois pêndulos', titulo: ['Só o fio', 'manda no tempo.'], tom: 'bancada', lugar: pendulos, dura: 11,
      texto: 'Para balanços pequenos, T = 2π√(L/g). Com 1 metro de fio, um vaivém leva cerca de 2 segundos. Com 4 metros, 4 segundos. A massa pendurada não entra na conta, nem a amplitude, se for pequena. Na Lua, com g menor, o mesmo pêndulo ficaria mais lento.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: '2 segundos', em: 'a', d: 4, nota: 'Fio curto: vai e volta duas vezes no tempo do outro.' }, { t: '4 segundos', em: 'b', d: 4, nota: 'Quatro vezes o fio, o dobro do período: √4 = 2.' }] },
  ],
  fecho: 'Força que puxa para o meio faz vaivém. O ritmo é do sistema, não de quem soltou.',
};
