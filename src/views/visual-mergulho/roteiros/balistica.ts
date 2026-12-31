import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { ACE, campo, corpo, cota, DES, placar, rastro, RES, VEL, vetor, volta } from '../pecasMecanica';
import { ACO_BOLA, MADEIRA } from '../pecasForca';

const { sin, PI, min, tan } = Math, Y = -2.85;
/** Chute a 25 m/s e 53°: 15 na horizontal, 20 na vertical. 4 s no ar, 60 m de alcance, 20 m de altura. */
const E = .072, X0 = 3.75, em = (s: number, vx = 15, vy = 20, z = 0) => v3(X0 + vx * s * E, Y + .16 + (vy * s - 5 * s * s) * E * 1.35, z);

/** As duas sombras do chute: a do chão anda igual, a da parede freia e volta. */
const sombras: Lugar = v => {
  const C = campo(v, Y, 9), B = corpo(v, 'futebol', .5), n = 9, x = new THREE.Object3D(), chaoS = v.muitas(bola(.055, 16), { cor: VEL, luz: .8, contorno: .4, relevo: 0 }, n, () => {}), ladoS = v.muitas(bola(.055, 16), { cor: ACE, luz: .8, contorno: .4, relevo: 0 }, n, () => {}), r = rastro(v, 60, '#ffffff', u => em(4 * u), .016), l = pontilhado(v, 2, 24, .012, { cor: '#ffffff' }), xl = X0 - .28; v.malha(new THREE.BoxGeometry(.02, 2.2, .02), { cor: ACE, luz: .6, contorno: 0, relevo: 0 }, { em: [xl, Y + 1.15, 0] });
  v.ponto('b', () => B.position.clone().add(v3(0, .35, 0))); v.ponto('c', () => v3(X0 + 60 * E * .8, Y + .02, .5)); v.ponto('l', () => v3(xl, Y + 1.9, 0)); return t => { C.passo(t); const u = volta(t + 1.6, 9, .18), s = 4 * u, p = em(s); B.position.copy(p).add(v3(0, -.14, 0)); B.rotation.z = -t * 2; r(u); for (let i = 0; i < n; i++) { const q = em(i * .5), k = i * .5 <= s + .001 ? 1 : .0001; x.scale.setScalar(k); x.position.set(q.x, Y + .04, .5); x.updateMatrix(); chaoS.setMatrixAt(i, x.matrix); x.position.set(xl, q.y, 0); x.updateMatrix(); ladoS.setMatrixAt(i, x.matrix); } chaoS.instanceMatrix.needsUpdate = ladoS.instanceMatrix.needsUpdate = true; l(0, p, v3(p.x, Y + .04, .5)); l(1, p, v3(xl, p.y, 0)); };
};
/** Uma cai, a outra é lançada: chegam juntas. */
const juntas: Lugar = v => {
  chao(v, Y, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), top = -.35, H = top + .13 - (Y + .13); v.malha(new THREE.BoxGeometry(1.1, .1, 1.0, 12, 1, 8), MADEIRA, { em: [4.15, top - .05, 0] }); v.muitas(new THREE.BoxGeometry(.1, top - Y, .1), MADEIRA, 4, (i, o) => o.position.set(3.7 + (i % 2) * .9, (top + Y) / 2 - .05, i < 2 ? -.42 : .42)); const A = v.malha(bola(.13, 40), { ...ACO_BOLA, cor: '#ffd24a' }), B = v.malha(bola(.13, 40), { ...ACO_BOLA, cor: '#8ab4ff' }), n = 6, x = new THREE.Object3D(), f = [0, 1].map(k => v.muitas(bola(.13, 24), { cor: k ? '#8ab4ff' : '#ffd24a', opaco: .28, contorno: .8, relevo: 0, luz: .2 }, n, () => {})), l = pontilhado(v, n, 22, .012, { cor: '#ffffff' }), xa = 4.95, pa = (s: number) => v3(xa, top + .13 - H * s * s, .1), pb = (s: number) => v3(xa + 3.0 * s, top + .13 - H * s * s, .1);
  v.ponto('a', () => pa(.75).add(v3(-.05, .1, 0))); v.ponto('b', () => pb(.75).add(v3(.05, .1, 0))); return t => { po(t); const s = volta(t + .6, 6, .25); A.position.copy(pa(s)); B.position.copy(pb(s)); for (let i = 0; i < n; i++) { const q = i / (n - 1), k = q <= s ? 1 : .0001; [pa(q), pb(q)].forEach((p, j) => { x.position.copy(p); x.scale.setScalar(k); x.updateMatrix(); f[j].setMatrixAt(i, x.matrix); }); l(i, pa(q), pb(q), k); } f.forEach(m => { m.instanceMatrix.needsUpdate = true; }); };
};
/** A horizontal nunca muda; a vertical encurta, zera e cresce para baixo. */
const setas: Lugar = v => {
  const C = campo(v, Y, 9), r = rastro(v, 60, '#ffffff', u => em(4 * u), .014), k = .034, T = [0, 1, 2, 3, 4], H = T.map(() => vetor(v, VEL, .036)), V = T.map(() => vetor(v, ACE, .036)), B = corpo(v, 'futebol', .42), G = vetor(v, RES, .045); letreiros(v, [['g', 8.42, -1.25, 0]], .28, RES, {}, 2); v.ponto('topo', () => em(2).add(v3(.1, .1, 0))); v.ponto('sobe', () => em(1).add(v3(-.12, .55, 0))); v.ponto('desce', () => em(3).add(v3(.1, .05, 0)));
  return t => { C.passo(t); r(1); const s = 4 * volta(t + 3.2, 9, .1); B.position.copy(em(s)).add(v3(0, -.12, .05)); B.rotation.z = -t * 2; T.forEach(q => { const p = em(q, 15, 20, .12); H[q](p, v3(15 * k, 0, 0)); V[q](p, v3(0, (20 - 10 * q) * k, 0)); }); G(v3(8.15, -.95, 0), v3(0, -.75, 0)); };
};
/** Subida de 2 s, voo de 4 s, 20 m de altura, 60 m de alcance. */
const numeros: Lugar = v => {
  const C = campo(v, Y, 9), r = rastro(v, 60, '#ffffff', u => em(4 * u), .018), B = corpo(v, 'futebol', .5), a = cota(v, DES), h = cota(v, RES), P = placar(v, ['t = 0', 't = 1 s', 't = 2 s', 't = 3 s', 't = 4 s'], .28, '#ffffff', 5), fim = em(4), t0 = em(2), z = .35; letreiros(v, [['A = 60 m', (X0 + fim.x) / 2 + .75, Y - .14, z + .3], ['H = 20 m', t0.x + .58, (t0.y + Y) / 2 - .15, 0]], .27, '#ffffff', {}, 5); v.ponto('topo', () => em(2).add(v3(0, .12, 0))); v.ponto('fim', () => em(4).add(v3(0, .2, 0))); v.ponto('ini', () => em(0).add(v3(.12, .3, 0)));
  return t => { C.passo(t); const u = volta(t + 7.6, 9, .16), s = 4 * u; r(u); B.position.copy(em(s)).add(v3(0, -.14, 0)); B.rotation.z = -t * 2; a(v3(X0, Y + .05, z), v3(fim.x, Y + .05, z)); h(v3(t0.x, Y + .05, 0), v3(t0.x, t0.y, 0), v3(1, 0, 0)); P(Math.round(s), v3(5.0, -.25, 0)); };
};
/** O mesmo canhão em 30°, 45° e 60°. */
const angulos: Lugar = v => {
  const C = campo(v, Y, 9), A = [30, 45, 60, 75], cor = ['#7ac8ff', '#ffd24a', '#ff9a6a', '#c9a6ff'], M = v.grupoVazio({ em: [3.7, 0, 0] }); encosta(criatura(v, 'canhao', 1.35, { pai: M, gira: [0, PI / 2, 0] }, { contorno: .4, borda: '#ffffff' }), Y); const x0 = 4.15, alc = 3.75, pos = (g: number, u: number) => { const w = g * PI / 180, R = alc * sin(2 * w); return v3(x0 + R * u, Y + .3 + R * tan(w) * u * (1 - u) - .22 * u, 0); }, L = A.map((g, i) => rastro(v, 54, cor[i], u => pos(g, u), .019)), B = v.malha(bola(.09, 30), { cor: '#3a4048', contorno: .8, borda: '#ffffff', lustro: 1.2, relevo: .02 }), P = placar(v, A.map(g => `${g}°`), .36, '#ffffff', 3); v.ponto('m', () => pos(45, .88).add(v3(0, .12, 0))); v.ponto('i', () => pos(30, .55).add(v3(0, .08, 0))); v.ponto('j', () => pos(60, .4).add(v3(0, .08, 0)));
  return t => { C.passo(t); const s = ((t + 9.4) % 12) / 12 * 4, i = min(3, Math.floor(s)), u = min(1, (s - i) / .8); L.forEach((l, j) => l(j < i ? 1 : j === i ? u : -1)); B.position.copy(pos(A[i], u)); P(i, v3(7.9, -.6, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const balistica: Mergulho = {
  id: 'summary-fisica-balistica', materia: 'fisica', orgaos: ['futebol', 'canhao', 'arvore'], nome: 'Dois movimentos num chute',
  atos: [
    { trilho: 'As sombras', quando: 'Do chute ao chão', onde: 'Na sombra da bola', titulo: ['Uma curva,', 'duas histórias retas.'], tom: 'campo', lugar: sombras, dura: 10,
      texto: 'Ilumine o chute por cima: a sombra no chão anda sempre no mesmo passo, porque nada empurra a bola para o lado. Ilumine de lado: a sombra sobe freando, para e desce acelerando, como numa bola jogada para cima. O lançamento é a soma dessas duas, no mesmo relógio.',
      gancho: 'E uma não atrapalha a outra?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sombra no chão', em: 'c', d: 4, nota: 'Espaços iguais em tempos iguais: movimento uniforme.' }, { t: 'Sombra na vertical', em: 'l', d: 4, nota: 'Apertada em cima, larga embaixo: aceleração g.' }],
      previsao: { pergunta: 'Uma bolinha é largada e outra é lançada na horizontal. Quem chega antes?', opcoes: ['a largada', 'chegam juntas'], certa: 1, porque: 'A queda é a mesma: a velocidade de lado não segura ninguém no ar.' } },
    { trilho: 'Juntas', quando: 'Na mesma queda', onde: 'Na beira da mesa', titulo: ['Uma só cai.', 'A outra também.'], tom: 'bancada', lugar: juntas, dura: 8,
      texto: 'A amarela é largada. A azul sai rolando da mesa. A cada instante as duas estão na mesma altura, e tocam o chão juntas. A velocidade horizontal leva a azul mais longe, mas não muda o tempo de queda. Quem decide o tempo é a altura: h = gt²/2.',
      gancho: 'Como fica a velocidade no caminho?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Largada', em: 'a', d: 4, nota: 'Velocidade inicial zero: queda livre comum.' }, { t: 'Lançada', em: 'b', d: 4, nota: 'A mesma queda, com um movimento uniforme somado.' }] },
    { trilho: 'As componentes', quando: 'De segundo em segundo', onde: 'Ao longo da curva', titulo: ['No topo ela para', 'só de subir.'], tom: 'ceu', lugar: setas, dura: 10,
      texto: 'A seta azul, horizontal, é igual em todos os pontos. A laranja, vertical, perde 10 m/s por segundo: 20, 10, 0, −10, −20. No topo sobra só a horizontal, então a velocidade é mínima, mas não é zero. E a aceleração ali continua sendo g, para baixo.',
      gancho: 'E os números do voo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'No topo', em: 'topo', d: 4, nota: 'Velocidade de 15 m/s, toda na horizontal.' }, { t: 'Subindo', em: 'sobe', d: 4, nota: 'A vertical ainda aponta para cima e encurta.' }, { t: 'Descendo', em: 'desce', d: 4, nota: 'Na mesma altura, a mesma rapidez da subida.' }] },
    { trilho: 'Os números', quando: 'Num chute a 25 m/s', onde: 'Com 53° de inclinação', titulo: ['O tempo sai', 'da vertical.'], tom: 'tarde', lugar: numeros, dura: 10,
      texto: 'Decomponha: 25 × 0,6 = 15 m/s na horizontal, 25 × 0,8 = 20 na vertical. Perdendo 10 por segundo, a bola sobe 2 s e desce outros 2: fica 4 s no ar. Altura: 20² ÷ 20 = 20 m. Só agora entra a horizontal: 15 m/s durante 4 s dá 60 m de alcance.',
      gancho: 'E qual ângulo leva mais longe?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Saída: 53°', em: 'ini', d: 4, nota: 'Cosseno 0,6 e seno 0,8. Trocar os dois é o erro comum.' }, { t: 'Altura máxima', em: 'topo', d: 4, nota: 'H = v²·sen²θ ÷ 2g. Só usa a componente vertical.' }, { t: 'Alcance', em: 'fim', d: 4, nota: 'Velocidade horizontal vezes o tempo total de voo.' }],
      previsao: { pergunta: 'Com a mesma velocidade, 30° e 60° alcançam…', opcoes: ['a mesma distância', 'distâncias diferentes'], certa: 0, porque: 'São complementares: um tem mais tempo, o outro mais velocidade para a frente.' } },
    { trilho: 'Os ângulos', quando: 'Com a mesma pólvora', onde: 'No mesmo canhão', titulo: ['45° vai mais longe.', 'Os outros empatam.'], tom: 'aurora', lugar: angulos, dura: 12,
      texto: 'Muito deitado, sobra velocidade e falta tempo. Muito em pé, sobra tempo e falta velocidade. O melhor acordo, em terreno plano e sem ar, é 45°. Ângulos que somam 90°, como 30° e 60°, empatam no alcance. Está na fórmula: A = v²·sen(2θ)/g.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: '45°', em: 'm', d: 4, nota: 'sen 90° = 1, o maior valor possível para o seno.' }, { t: '30°', em: 'i', d: 4, nota: 'Voa baixo e chega rápido ao mesmo lugar do 60°.' }, { t: '60°', em: 'j', d: 4, nota: 'Sobe três vezes mais que o de 30° e demora mais.' }] },
  ],
  fecho: 'Separe. A vertical dá o tempo, a horizontal usa esse tempo. Elas nunca conversam.',
};
