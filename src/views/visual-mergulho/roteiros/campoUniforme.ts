import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { cota, placar, vetor } from '../pecasMecanica';
import { PESO } from '../pecasForca';
import { CINETICA, colunas, POTENCIAL } from '../pecasTrabalho';
import { bola } from '../pecasCelula';
import { CAMPO, carga, fase, FORCA, linhas, placa, POS } from '../pecasCarga';

const { min, max, sin, sqrt } = Math, Y = -2.7, C = v3(5.85, -1.3, 0);
/** Linhas retas de um lado a outro, em duas camadas. */
const retas = (v: Vivo, x0: number, x1: number, H: readonly number[], y: number, r = .013) => linhas(v, [.35, -.35].flatMap(z => H.map(h => [v3(x0, y + h, z), v3((x0 + x1) / 2, y + h, z), v3(x1, y + h, z)])), CAMPO, r, .55);

/** Três pontos, três setas iguais. */
const igual: Lugar = v => {
  chao(v, Y - .5, '#3a4658', '#242e3e'); const po = poeira(v, 120, '#cfe0ff', .018), d = 1.5; placa(v, true, [.09, 2.2, 1.6], [C.x - d, C.y, 0]); placa(v, false, [.09, 2.2, 1.6], [C.x + d, C.y, 0]); const anda = retas(v, C.x - d + .06, C.x + d - .06, [-.8, -.4, 0, .4, .8], C.y), P = [v3(C.x - 1.1, C.y + .6, .75), v3(C.x - .25, C.y, .75), v3(C.x + .55, C.y - .6, .75)], E = P.map(() => vetor(v, FORCA, .045)); P.forEach(p => v.malha(bola(.06, 20), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, { em: [p.x, p.y, p.z] })); v.ponto('m', () => v3(C.x - d, C.y + 1.1, .3)); v.ponto('n', () => v3(C.x + d, C.y + 1.1, .3)); v.ponto('e', () => P[1].clone().add(v3(.35, .05, 0))); return t => { po(t); anda(t); P.forEach((p, i) => E[i](p, v3(.62, 0, 0))); };
};
/** Mesma tensão, placas mais perto: campo mais intenso. */
const tensao: Lugar = v => {
  chao(v, Y - .5, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), A = placa(v, true, [.09, 1.7, 1.3], [0, C.y + .15, 0]), B = placa(v, false, [.09, 1.7, 1.3], [0, C.y + .15, 0]), F = v.fibras(10, { cor: CAMPO, luz: .85, contorno: .2, relevo: 0 }, .014, 7), q = cota(v, '#ffffff'), E = vetor(v, FORCA, .055), T = placar(v, ['4 cm · 3 000 V/m', '3 cm · 4 000 V/m', '2 cm · 6 000 V/m'], .3, CAMPO, 9), U = placar(v, ['U = 120 V'], .3, '#ffffff', 6); v.ponto('d', () => v3(C.x, C.y - .95, .7)); v.ponto('e', () => v3(C.x, C.y + .25, .7)); const D = [1.4, 1.05, .7];
  return t => { po(t); const s = fase(t, 11, .74), k = s < .3 ? 0 : s < .62 ? 1 : 2, u = (a: number) => 1 / (1 + Math.exp(-60 * (s - a))), d = D[0] - (D[0] - D[1]) * u(.3) - (D[1] - D[2]) * u(.62) + (D[0] - D[2]) * u(.97); A.position.x = C.x - d; B.position.x = C.x + d; for (let i = 0; i < 10; i++) { const y = C.y + .15 + (i % 5 - 2) * .34, z = i < 5 ? .3 : -.3; F.por(i, v3(C.x - d + .05, y, z), v3(C.x + d - .05, y, z), 0); } F.pronto(); q(v3(C.x - d, C.y - .95, .7), v3(C.x + d, C.y - .95, .7)); E(v3(C.x - .35 / d, C.y + .15, .7), v3(.7 / d, 0, 0)); T(k, v3(C.x + .1, Y - .1, .5)); U(0, v3(C.x, C.y + 1.35, .2)); };
};
/** Abordagem escalar: qU vira energia cinética. */
const escalar: Lugar = v => {
  chao(v, Y - .5, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), x0 = 3.85, L = 2.3, y = C.y + .05; placa(v, true, [.08, 1.6, 1.2], [x0, y, 0]); placa(v, false, [.08, 1.6, 1.2], [x0 + L, y, 0]); const anda = retas(v, x0 + .05, x0 + L - .05, [-.55, 0, .55], y, .01), q = carga(v, 1, .15), V = vetor(v, CINETICA, .05), b = colunas(v, [POTENCIAL, CINETICA], [7.05, Y + .25, .1], 1.9, .75, .42, { nomes: ['Ep', 'Ec'], letra: .24 }); v.ponto('q', () => q.position.clone().add(v3(0, .16, 0))); v.ponto('p', () => b.topo(0, .1)); v.ponto('c', () => b.topo(1, .1)); return t => { po(t); anda(t); const s = fase(t, 5, .55), u = min(1, (s / .72) ** 2), e = max(.01, min(1, s * 14, (1 - s) * 9)); q.position.set(x0 + .22 + (L - .42) * u, y, .72); q.scale.setScalar(e); V(q.position.clone().add(v3(.17, 0, 0)), v3(.62 * sqrt(u) + .001, 0, 0)); b.poe(0, .92 * (1 - u)); b.poe(1, .92 * u); };
};
/** Abordagem vetorial: reta em x, acelerada em y. */
const desvio: Lugar = v => {
  chao(v, Y - .5, '#2a4a5a', '#142430'); const po = poeira(v, 120, '#d8f0ff', .018), x0 = 4.0, L = 2.7, y0 = C.y + .35, H = 1.15; placa(v, true, [.07, L, 1.1], [x0 + L / 2, C.y + H, 0], true); placa(v, false, [.07, L, 1.1], [x0 + L / 2, C.y - H, 0], true); const anda = linhas(v, [0, 1, 2, 3, 4, 5].map(i => { const x = x0 + .2 + i * (L - .4) / 5; return [v3(x, C.y + H - .05, -.25), v3(x, C.y, -.25), v3(x, C.y - H + .05, -.25)]; }), CAMPO, .01, .55), f = (x: number) => x <= x0 ? y0 : x <= x0 + L ? y0 - 1.2 * ((x - x0) / L) ** 2 : y0 - 1.2 - 2.4 / L * (x - x0 - L), pts = Array.from({ length: 90 }, (_, i) => { const x = 3.55 + i * (7.75 - 3.55) / 89; return v3(x, f(x), .35); }); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, .013, 7), { cor: '#ffffff', luz: .8, opaco: .6, denso: true, contorno: .1, relevo: 0 }); const n = 6, M = v.muitas(bola(.07, 18), { cor: POS, luz: .7, contorno: .5, relevo: 0 }, n, () => {}), o = new THREE.Object3D(), q = carga(v, 1, .15), Vx = vetor(v, CINETICA, .04), Vy = vetor(v, FORCA, .04); v.ponto('x', () => q.position.clone().add(v3(.78, .02, 0))); v.ponto('y', () => q.position.clone().add(v3(-.12, -.52, 0))); v.ponto('d', () => v3(x0 + L, y0 - .75, .35));
  const dv = v.fibras(2, { cor: '#8df0a0', luz: .9, contorno: .2, relevo: 0 }, .016, 6); dv.por(0, v3(x0 + L, y0, .35), v3(x0 + L, y0 - 1.2, .35), 0); dv.por(1, v3(x0, y0, .35), v3(x0 + L, y0, .35), 0, .5); dv.pronto(); return t => { po(t); anda(t); const x = 3.6 + 4.1 * fase(t, 6, .02), e = max(.01, min(1, (x - 3.55) * 6, (7.75 - x) * 5)); q.position.set(x, f(x), .35); q.scale.setScalar(e); Vx(q.position.clone().add(v3(.1, 0, .06)), v3(.6 * e, 0, 0)); Vy(q.position.clone().add(v3(0, -.1, .06)), v3(0, -max(.001, x < x0 ? 0 : min(1, (x - x0) / L) * .62 * e), 0)); for (let i = 0; i < n; i++) { const a = x0 + i * L / (n - 1); o.position.set(a, f(a), .35); o.scale.setScalar(a < x ? 1 : .001); o.updateMatrix(); M.setMatrixAt(i, o.matrix); } M.instanceMatrix.needsUpdate = true; };
};
/** A gota parada: qE para cima, mg para baixo. */
const gota: Lugar = v => {
  chao(v, Y - .5, '#3a3458', '#24203e'); const po = poeira(v, 120, '#e0d8ff', .018), H = .95; placa(v, true, [.08, 3.2, 1.5], [C.x, C.y + H, 0], true); placa(v, false, [.08, 3.2, 1.5], [C.x, C.y - H, 0], true); const anda = linhas(v, [-1.3, -.8, .8, 1.3].map(x => [v3(C.x + x, C.y + H - .05, 0), v3(C.x + x, C.y, 0), v3(C.x + x, C.y - H + .05, 0)]), CAMPO, .012, .55), n = 14, R = Array.from({ length: n }, (_, i) => ({ x: (v.sorte() - .5) * 2.7, z: (v.sorte() - .5) * 1.1 - .1, f: v.sorte(), r: .035 + .025 * v.sorte(), i })), oleo = { cor: '#ffd98a', luz: .2, contorno: .8, borda: '#ffffff', lustro: 1.6, relevo: 0 }, M = v.muitas(bola(1, 18), oleo, n, () => {}), o = new THREE.Object3D(), g = carga(v, -1, .2), F = vetor(v, FORCA, .045), P = vetor(v, PESO, .045); v.ponto('f', () => v3(C.x + .05, g.position.y + .74, .3)); v.ponto('p', () => v3(C.x + .05, g.position.y - .62, .3)); v.ponto('c', () => v3(C.x + 1.3, C.y + .1, 0)); return t => { po(t); anda(t); g.position.set(C.x, C.y + .012 * sin(t * 2), .3); F(g.position.clone().add(v3(0, .2, 0)), v3(0, .5, 0)); P(g.position.clone().add(v3(0, -.2, 0)), v3(0, -.5, 0)); R.forEach(({ x, z, f, r }, i) => { const s = fase(t, 5, f); o.position.set(C.x + x, C.y + H - .1 - (2 * H - .2) * s, z); o.scale.setScalar(max(.001, r * min(1, s * 10, (1 - s) * 10))); o.updateMatrix(); M.setMatrixAt(i, o.matrix); }); M.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const campoUniforme: Mergulho = {
  id: 'summary-fisica-campo-eletrico-uniforme-abordagem-escalar-e-abordagem-vetorial', materia: 'fisica', nome: 'Entre duas placas',
  atos: [
    { trilho: 'As placas', quando: 'Ao carregar as duas', onde: 'Entre + e −', titulo: ['Em todo ponto,', 'a mesma seta.'], tom: 'noite', lugar: igual, dura: 10,
      texto: 'Duas placas paralelas, bem próximas, com cargas opostas. Entre elas, longe das bordas, o campo elétrico tem o mesmo módulo, a mesma direção e o mesmo sentido em qualquer ponto: é uniforme. Perto de uma placa ou no meio, tanto faz. Uma carga ali sente sempre a mesma força.',
      gancho: 'De que depende o tamanho da seta?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Placa positiva', em: 'm', d: 4, nota: 'Potencial maior. O campo sai daqui, perpendicular a ela.' }, { t: 'Placa negativa', em: 'n', d: 4, nota: 'Potencial menor. O campo chega aqui, em ângulo reto.' }, { t: 'Mesmo campo', em: 'e', d: 4, nota: 'Três pontos diferentes, três setas idênticas.' }],
      previsao: { pergunta: 'Com a mesma tensão, aproximar as placas deixa o campo…', opcoes: ['mais fraco', 'mais intenso'], certa: 1, porque: 'E = U/d: a mesma queda de potencial em menos espaço.' } },
    { trilho: 'A tensão', quando: 'Ao aproximar', onde: 'Com 120 V nas placas', titulo: ['Menos espaço.', 'Mais campo.'], tom: 'bancada', lugar: tensao, dura: 11,
      texto: 'A tensão entre as placas é U = E·d. Com 120 V e 4 cm, o campo é 120/0,04 = 3000 V/m. Aproxime para 2 cm, com a mesma tensão, e ele dobra: 6000 V/m. É como uma ladeira: mesma altura em menos chão fica mais íngreme. Volt por metro e newton por coulomb são a mesma unidade.',
      gancho: 'E se eu soltar uma carga lá dentro?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Distância', em: 'd', d: 4, nota: 'Passe para metros antes de dividir: 4 cm = 0,04 m.' }, { t: 'Campo', em: 'e', d: 4, nota: 'Cresce quando d diminui, se a tensão for mantida.' }] },
    { trilho: 'Por energia', quando: 'De uma placa à outra', onde: 'Na conta escalar', titulo: ['Só começo', 'e fim.'], tom: 'tarde', lugar: escalar, dura: 8,
      texto: 'Primeiro jeito de resolver: energia. O trabalho do campo é τ = q·U, e, saindo do repouso, tudo vira energia cinética: q·U = mv²/2. Não é preciso saber a aceleração, nem o tempo, nem o caminho. Se a pergunta é a velocidade na chegada, comece por aqui.',
      gancho: 'E se perguntarem o caminho?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Acelera', em: 'q', d: 4, nota: 'Força constante, aceleração constante: a = q·E/m.' }, { t: 'Potencial', em: 'p', d: 4, nota: 'Diminui à medida que a carga avança pelo campo.' }, { t: 'Cinética', em: 'c', d: 4, nota: 'Ganha exatamente o que a potencial perdeu.' }],
      previsao: { pergunta: 'Uma carga entra de lado entre as placas. A trajetória é…', opcoes: ['uma parábola', 'um círculo'], certa: 0, porque: 'Velocidade constante numa direção e aceleração constante na outra.' } },
    { trilho: 'Por vetores', quando: 'Ao entrar de lado', onde: 'Entre placas deitadas', titulo: ['Em x, nada muda.', 'Em y, ela cai.'], tom: 'ceu', lugar: desvio, dura: 9,
      texto: 'Segundo jeito: separar as direções. Na horizontal não há força, e a velocidade é constante: o tempo lá dentro é t = L/v. Na vertical há a = q·E/m, e o desvio é a·t²/2. O resultado é uma parábola, igual à de uma pedra atirada. Ao sair das placas, ela segue em linha reta.',
      gancho: 'Dá para o campo segurar um peso?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Constante', em: 'x', d: 4, nota: 'A seta horizontal não muda de tamanho no trajeto.' }, { t: 'Crescente', em: 'y', d: 4, nota: 'A velocidade vertical aumenta enquanto há campo.' }, { t: 'Desvio', em: 'd', d: 4, nota: 'Medindo este valor, chega-se à razão carga/massa.' }] },
    { trilho: 'A gota', quando: 'No equilíbrio', onde: 'Entre as placas', titulo: ['As outras caem.', 'Esta flutua.'], tom: 'aurora', lugar: gota, dura: 10,
      texto: 'Gotas neutras caem. A gota negativa sente uma força para cima, contra o campo. Ajuste a tensão até q·E = m·g, e ela para no ar. Assim Millikan mediu a carga do elétron, em 1909. Força ou caminho? Use vetores. Velocidade final? Energia.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Força: q·E', em: 'f', d: 4, nota: 'Para cima, porque a gota é negativa e o campo desce.' }, { t: 'Peso: m·g', em: 'p', d: 4, nota: 'Igual à força elétrica: a resultante é zero.' }, { t: 'Campo', em: 'c', d: 4, nota: 'Aponta da placa positiva para a negativa.' }] },
  ],
  fecho: 'Entre as placas, U = E·d. Pediu velocidade? Energia. Pediu trajetória ou tempo? Vetores.',
};
