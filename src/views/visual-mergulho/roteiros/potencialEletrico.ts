import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar, vetor } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { CAMPO, carga, casca, contorno, EQUI, fase, FORCA, NEG, POS, relevo } from '../pecasCarga';
import * as THREE from 'three';

const { sin, cos, PI, min, max, sqrt } = Math, Y = -2.7;

/** O potencial desenhado como altura: monte na positiva, poço na negativa. */
const monte: Lugar = v => {
  const po = poeira(v, 140, '#cfe0ff', .018), em = [5.85, -1.45, -.2] as const, d = 1.0, f = (x: number, z: number) => .46 / sqrt((x + d) ** 2 + z * z + .15) - .46 / sqrt((x - d) ** 2 + z * z + .15); relevo(v, f, [4.3, 3.0], em, .2); const b = carga(v, 1, .16); v.ponto('m', () => v3(em[0] - d, em[1] + f(-d, 0), em[2])); v.ponto('p', () => v3(em[0] + d, em[1] + .15, em[2] + .45)); v.ponto('z', () => v3(em[0], em[1] + .02, em[2] + 1.35));
  return t => { po(t); const s = fase(t, 8, .92), u = trecho(s, .1, .6), x = -.72 + 1.72 * u * u, k = min(1, s * 14, (1 - s) * 8), z = .22 * (1 - u); b.position.set(em[0] + x, em[1] + f(x, z) + .17, em[2] + z); b.scale.setScalar(max(.01, k)); };
};
/** Três números com sinal somados num ponto. */
const numero: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), P = v3(5.75, -1.45, 0), Q = ([[1, 1.2, 205, '+30 V'], [-1, 1.8, 14, '−10 V'], [1, .9, 98, '+20 V']] as const).map(([q, r, g, txt]) => { const a = g * PI / 180, em = v3(P.x + r * cos(a), P.y + r * sin(a), 0); carga(v, q, .24, [em.x, em.y, 0]); return { em, L: placar(v, [txt], .27, q > 0 ? POS : NEG, 5), a }; }), F = v.fibras(3, { cor: '#ffffff', luz: .5, opaco: .5, contorno: 0, relevo: 0 }, .012, 6), T = placar(v, ['0 V', '+30 V', '+20 V', '+40 V'], .42, '#ffffff', 5); v.malha(new THREE.SphereGeometry(.085, 24, 18), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, { em: [P.x, P.y, 0] }); v.ponto('q', () => Q[1].em.clone().add(v3(0, .24, .1))); v.ponto('p', () => P.clone().add(v3(.12, .06, .1)));
  return t => { po(t); const s = fase(t, 10, .72); let n = 0; Q.forEach(({ em, L }, i) => { const u = trecho(s, .06 + i * .18, .2 + i * .18), m = em.clone().lerp(P, u); if (u > .98) n++; F.por(i, em, P, 0); L(0, m.add(v3(i === 0 ? -.1 : 0, i === 2 ? .1 : .3, .25)), u > .98 ? .001 : 1); }); F.pronto(); T(n, v3(P.x + .1, P.y - .55, .2)); };
};
/** Dois caminhos entre as mesmas curvas: o trabalho só acontece ao mudar de raio. */
const caminhos: Lugar = v => {
  chao(v, Y - .5, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), Q = v3(4.55, -1.4, 0), g = PI / 180, em = (r: number, a: number) => v3(Q.x + r * cos(a * g), Q.y + r * sin(a * g), 0), arco = (r: number, a: number, b: number) => new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => em(r, a + (b - a) * i / 39))); carga(v, 1, .34, [Q.x, Q.y, 0]); [[.8, -75, 100], [2, -32, 50]].forEach(([r, a, b]) => contorno(v, arco(r, a, b), .02, false)); const A = 42, B = -18, um = (u: number) => u < .5 ? em(.8, A + (B - A) * u * 2) : em(.8 + 1.2 * (u * 2 - 1), B), dois = (u: number) => u < .5 ? em(.8 + 1.2 * u * 2, A) : em(2, A + (B - A) * (u * 2 - 1)); [um, dois].forEach((f, i) => v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, k) => f(k / 79))), 160, .014, 7), { cor: i ? '#ffb35a' : '#ff8ad0', luz: .8, contorno: .2, relevo: 0 }, { em: [0, 0, .05] })); const c = [carga(v, 1, .13), carga(v, 1, .13)], T = [placar(v, ['0', '30 µJ', '60 µJ', '90 µJ', '120 µJ'], .28, '#ff8ad0', 5), placar(v, ['0', '30 µJ', '60 µJ', '90 µJ', '120 µJ'], .28, '#ffb35a', 5)]; v.ponto('a', () => em(.8, A)); v.ponto('b', () => em(2, B)); v.ponto('q', () => Q.clone().add(v3(-.12, .3, .2)));
  return t => { po(t); const u = trecho(fase(t, 9, .22), .08, .7); [um, dois].forEach((f, i) => { const p = f(u), r = p.distanceTo(Q); c[i].position.set(p.x, p.y, .12); T[i](Math.round(2 * (100 - 80 / r) / 30), v3(7.45, i ? -.75 : -2.15, .2)); }); };
};
/** A positiva desce o potencial; a negativa sobe. As duas perdem energia. */
const paraOnde: Lugar = v => {
  const po = poeira(v, 140, '#d8f0ff', .018), em = [5.85, -1.6, -.1] as const, f = (x: number) => -.36 * x; relevo(v, f, [4.2, 2.4], em, .18); const p = carga(v, 1, .18), n = carga(v, -1, .18), E = vetor(v, CAMPO, .04); v.ponto('p', () => p.position.clone().add(v3(0, .2, .05))); v.ponto('n', () => n.position.clone().add(v3(0, .2, .05))); v.ponto('a', () => v3(em[0] - 1.95, em[1] + f(-1.95), em[2] - .5)); return t => { po(t); const s = fase(t, 6, .92), d = s * s * 2.6, k = max(.01, min(1, s * 12, (1 - s) * 10)), a = -1.5 + d, b = 1.5 - d; p.position.set(em[0] + a, em[1] + f(a) + .19, em[2] + .75); n.position.set(em[0] + b, em[1] + f(b) + .19, em[2] - .05); p.scale.setScalar(k); n.scale.setScalar(k); E(v3(em[0] - .5, em[1] + f(-.5) + .85, em[2] - .6), v3(1.1, f(1.1), 0)); };
};
/** Andar sobre a mesma superfície não custa nada. */
const mesma: Lugar = v => {
  chao(v, Y - .5, '#2f4a3a', '#1c3024'); const po = poeira(v, 120, '#dcffe8', .018), C = v3(5.85, -1.35, 0), R = 1.25; carga(v, 1, .3, [C.x, C.y, 0]); casca(v, R, [C.x, C.y, 0], EQUI, .16); contorno(v, new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => v3(C.x + R * cos(i * PI / 30), C.y + R * sin(i * PI / 30), 0)), true), .014); const q = carga(v, 1, .15), F = vetor(v, FORCA, .045), M = vetor(v, EQUI, .045), d = v3(); v.ponto('f', () => C.clone().addScaledVector(d, R + .72)); v.ponto('m', () => q.position.clone().add(v3(-d.y * .7, d.x * .7, .05))); v.ponto('e', () => v3(C.x - R * .8, C.y - R * .6, .1)); return t => { po(t); const a = .5 + .45 * sin((t - 21) * .5); d.set(cos(a), sin(a), 0); q.position.copy(C).addScaledVector(d, R); F(q.position.clone().addScaledVector(d, .17), d.clone().multiplyScalar(.6)); const s = cos((t - 21) * .5) >= 0 ? 1 : -1; M(q.position.clone().add(v3(-d.y * .17, d.x * .17, 0).multiplyScalar(s)), v3(-d.y * .55 * s, d.x * .55 * s, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = vista(15, 27, 10.2, [5.5, -1.1, 0]);
export const potencialEletrico: Mergulho = {
  id: 'summary-fisica-energia-potencial-e-potencial-eletrico', materia: 'fisica', nome: 'O relevo invisível',
  atos: [
    { trilho: 'O relevo', quando: 'Ao olhar em volta', onde: 'Perto de duas cargas', titulo: ['Aqui é um monte.', 'Ali é um poço.'], tom: 'noite', lugar: monte, dura: 8,
      texto: 'Imagine um mapa em que a altura é o potencial elétrico. A carga positiva levanta um monte; a negativa cava um poço; bem longe, tudo é plano e vale zero. O potencial é um número com sinal, em volts, um para cada ponto do espaço. Uma carga positiva solta ali rola do monte para o poço.',
      gancho: 'Por que trocar a seta por um número?', planos: alto, retrato: .5,
      rotulos: [{ t: 'Carga positiva', em: 'm', d: 4, nota: 'V = k·Q/r com Q positivo: potencial alto perto dela.' }, { t: 'Carga negativa', em: 'p', d: 4, nota: 'O sinal de Q entra na conta: potencial abaixo de zero.' }, { t: 'Zero', em: 'z', d: 4, nota: 'A referência é o infinito; no meio das duas também dá zero.' }] },
    { trilho: 'Só somar', quando: 'Com três cargas', onde: 'Num único ponto', titulo: ['Sem setas.', 'Só uma soma.'], tom: 'bancada', lugar: numero, dura: 10,
      texto: 'O campo é vetor: para somar, é preciso desenhar setas. O potencial é número: some e pronto, respeitando o sinal. Uma carga dá +30 V, outra dá −10 V, a terceira dá +20 V, e o ponto fica com 40 V. Cuidado com a fórmula: no potencial a distância é r; no campo, r ao quadrado.',
      gancho: 'E para que serve esse número?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Entra negativa', em: 'q', d: 4, nota: 'Q negativo gera V negativo. Não apague esse sinal.' }, { t: 'O ponto', em: 'p', d: 4, nota: 'Nada precisa estar aqui: o potencial é do lugar.' }],
      previsao: { pergunta: 'Para ir de A até B, o trabalho da força elétrica depende…', opcoes: ['do caminho', 'só de A e B'], certa: 1, porque: 'A força elétrica é conservativa, como o peso.' } },
    { trilho: 'O trabalho', quando: 'De A até B', onde: 'Por dois caminhos', titulo: ['Voltas diferentes.', 'Conta igual.'], tom: 'tarde', lugar: caminhos, dura: 9,
      texto: 'A curva de dentro está a 100 V, a de fora, a 40 V. Uma carga de 2 µC vai de A até B por dois caminhos, e o trabalho é o mesmo: τ = q·(V_A − V_B) = 2 × 60 = 120 µJ. Repare: enquanto ela anda sobre a curva, a conta fica parada. Só muda quando ela muda de potencial.',
      gancho: 'Solta, para que lado ela vai?', planos: plano, retrato: .7,
      rotulos: [{ t: 'A: 100 V', em: 'a', d: 4, nota: 'Ponto de partida. A conta é o inicial menos o final.' }, { t: 'B: 40 V', em: 'b', d: 4, nota: 'Ponto de chegada, 60 V abaixo da partida.' }, { t: 'Fonte', em: 'q', d: 4, nota: 'Energia da dupla: Ep = k·Q·q/r, com os sinais.' }] },
    { trilho: 'Para onde', quando: 'Ao soltar as duas', onde: 'Na ladeira do potencial', titulo: ['Uma desce.', 'A outra sobe.'], tom: 'ceu', lugar: paraOnde, dura: 6,
      texto: 'Solta, a carga positiva vai do potencial maior para o menor. A negativa faz o contrário: sobe a ladeira do potencial. Mesmo assim, as duas perdem energia potencial, porque Ep = q·V e, com q negativo, subir em V é descer em energia. O campo aponta sempre ladeira abaixo.',
      gancho: 'E se ela andar sem subir nem descer?', planos: alto, retrato: .5,
      rotulos: [{ t: 'Positiva', em: 'p', d: 4, nota: 'Vai a favor do campo, para o potencial menor.' }, { t: 'Negativa', em: 'n', d: 4, nota: 'Vai contra o campo, para o potencial maior.' }, { t: 'Potencial alto', em: 'a', d: 4, nota: 'O campo parte daqui e aponta para o lado mais baixo.' }],
      previsao: { pergunta: 'Mover uma carga sobre uma equipotencial custa…', opcoes: ['trabalho zero', 'mais que em linha reta'], certa: 0, porque: 'Mesmo potencial no início e no fim: a diferença é zero.' } },
    { trilho: 'Sem custo', quando: 'Dando a volta', onde: 'Numa equipotencial', titulo: ['Anda muito.', 'Não gasta nada.'], tom: 'campo', lugar: mesma, dura: 12,
      texto: 'Todos os pontos desta casca têm o mesmo potencial: é uma equipotencial. A força aponta para fora, e o movimento segue a casca, a 90° dela. Força perpendicular ao deslocamento não realiza trabalho. Por isso o campo cruza as equipotenciais sempre em ângulo reto.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Força', em: 'f', d: 4, nota: 'Na direção do campo, para longe da carga positiva.' }, { t: 'Movimento', em: 'm', d: 4, nota: 'Rente à casca, sempre perpendicular à força.' }, { t: 'Mesmo V', em: 'e', d: 4, nota: 'Para uma carga pontual, a casca é uma esfera.' }] },
  ],
  fecho: 'Potencial é altura: some com sinal, faça inicial menos final e multiplique pela carga.',
};
