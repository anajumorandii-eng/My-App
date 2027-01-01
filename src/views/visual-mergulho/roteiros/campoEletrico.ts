import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar, vetor } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { CAMPO, campoDe, carga, casca, espalha, fase, FORCA, linhas, type Fonte } from '../pecasCarga';

const { sin, cos, min, max } = Math, Y = -2.7, C = v3(5.85, -1.3, 0);

/** A carga deixa uma seta em cada ponto do espaço, com ou sem alguém ali. */
const espaco: Lugar = v => {
  chao(v, Y - .6, '#3a4658', '#242e3e'); const po = poeira(v, 120, '#cfe0ff', .018), F: Fonte[] = [[C.x, C.y, C.z, 1]]; carga(v, 1, .36, [C.x, C.y, C.z]); const P: THREE.Vector3[] = []; for (let i = -4; i <= 4; i++) for (let j = -2; j <= 2; j++) for (let k = -1; k <= 1; k++) { const p = v3(C.x + i * .52, C.y + j * .56, C.z + k * .75); if (p.distanceTo(C) > .52) P.push(p); } const o = new THREE.Object3D(), X = v3(0, 1, 0), e = v3(), H = v.muitas(new THREE.CylinderGeometry(.016, .016, 1, 10).translate(0, .5, 0), { cor: CAMPO, luz: .8, contorno: .2, relevo: 0 }, P.length, () => {}), T = v.muitas(new THREE.ConeGeometry(.055, .13, 14).translate(0, .065, 0), { cor: CAMPO, luz: .8, contorno: .2, relevo: 0 }, P.length, () => {}); v.ponto('q', () => C.clone().add(v3(.1, .36, .3))); v.ponto('p', () => v3(C.x + .52, C.y + .56, .8)); v.ponto('l', () => v3(C.x + 1.9, C.y + 1.12, .2));
  return t => { po(t); const onda = fase(t, 7, .45) * 4.2; P.forEach((p, i) => { campoDe(F, p, e); const d = p.distanceTo(C), k = min(1, max(0, (onda - d) * 2.5)), L = min(.46, .17 / (d * d) + .09) * k; e.normalize(); o.position.copy(p); o.quaternion.setFromUnitVectors(X, e); o.scale.set(1, max(.001, L), 1); o.updateMatrix(); H.setMatrixAt(i, o.matrix); o.position.addScaledVector(e, L); o.scale.setScalar(max(.001, k * min(1, .45 + L * 1.6))); o.updateMatrix(); T.setMatrixAt(i, o.matrix); }); H.instanceMatrix.needsUpdate = T.instanceMatrix.needsUpdate = true; };
};
/** Prova dobrada, força dobrada: a divisão dá o mesmo campo. */
const prova: Lugar = v => {
  chao(v, Y - .4, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), Q = v3(4.2, C.y, 0), p = v3(5.75, C.y, 0); carga(v, 1, .42, [Q.x, Q.y, 0]); const T = [carga(v, 1, .13, [p.x, p.y, 0]), carga(v, 1, .2, [p.x, p.y, 0])], F = vetor(v, FORCA, .055), E = vetor(v, CAMPO, .055), L = placar(v, ['q: 6 N', '2q: 12 N', 'sem q: 0 N'], .33, '#ffffff', 6), K = placar(v, ['E = 6 N por q'], .33, CAMPO, 8); v.ponto('Q', () => Q.clone().add(v3(-.1, .42, .2))); v.ponto('e', () => p.clone().add(v3(.65, -.42, .2))); v.ponto('f', () => p.clone().add(v3(.45, .12, .2)));
  return t => { po(t); const s = fase(t, 12, .72), i = s < .33 ? 0 : s < .75 ? 1 : 2; T.forEach((g, k) => { g.visible = k === i; }); F(p.clone().add(v3(i ? .22 : .15, 0, .05)), v3(i === 2 ? .001 : i ? 1.5 : .75, 0, 0)); E(p.clone().add(v3(0, -.42, .1)), v3(1.0, 0, 0)); L(i, v3(6.3, C.y + .95, .2)); K(0, v3(6.3, C.y - 1.0, .2)); };
};
/** Quanto mais longe, mais espalhado: um quarto no dobro da distância, também no tamanho das setas (.72 e .18). */
const puntiforme: Lugar = v => {
  chao(v, Y - .8, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), D = espalha(34), anda = linhas(v, D.map(d => [d.clone().multiplyScalar(.36).add(C), d.clone().multiplyScalar(1.0).add(C), d.clone().multiplyScalar(1.75).add(C)]), CAMPO, .013, .62); carga(v, 1, .34, [C.x, C.y, C.z]); casca(v, .78, [C.x, C.y, C.z], '#ffffff', .07); casca(v, 1.56, [C.x, C.y, C.z], '#ffffff', .045); const E = [vetor(v, FORCA, .05), vetor(v, FORCA, .05)], d = v3(cos(.32), sin(.32), .35).normalize(); v.ponto('a', () => C.clone().addScaledVector(d, .82).add(v3(.1, .1, .1))); v.ponto('b', () => C.clone().addScaledVector(d, 1.6).add(v3(.1, .02, .1))); v.ponto('q', () => C.clone().add(v3(-.1, .32, .3))); return t => { po(t); anda(t); E[0](C.clone().addScaledVector(d, .78), d.clone().multiplyScalar(.72)); E[1](C.clone().addScaledVector(d, 1.56), d.clone().multiplyScalar(.18)); };
};
/** O campo é o mesmo; o sinal da carga decide para que lado ela vai. */
const sentido: Lugar = v => {
  chao(v, Y - .5, '#2a4a5a', '#142430'); const po = poeira(v, 120, '#d8f0ff', .018), y = [0, 1, 2, 3, 4].map(i => C.y - 1.0 + i * .5), L = [0, -.8].flatMap(z => y.map(h => [v3(3.75, h, z), v3(5.8, h, z), v3(7.95, h, z)])), anda = linhas(v, L, CAMPO, .014, .9), A = carga(v, 1, .25), B = carga(v, -1, .25), F = [vetor(v, FORCA, .055), vetor(v, FORCA, .055)]; v.ponto('p', () => A.position.clone().add(v3(0, .25, .1))); v.ponto('n', () => B.position.clone().add(v3(0, .25, .1))); v.ponto('e', () => v3(7.55, y[4], 0)); return t => { po(t); anda(t); const s = fase(t, 6, .92), d = s * s * 2.1, k = min(1, s * 12, (1 - s) * 10); A.position.set(4.75 + d, C.y + .5, .35); B.position.set(6.75 - d, C.y - .5, .35); A.scale.setScalar(max(.01, k)); B.scale.setScalar(max(.01, k)); F[0](A.position.clone().add(v3(.27, 0, 0)), v3(.7 * k, 0, 0)); F[1](B.position.clone().add(v3(-.27, 0, 0)), v3(-.7 * k, 0, 0)); };
};
/** No meio de duas cargas iguais, as setas se cancelam; com sinais opostos, se somam. */
const duas: Lugar = v => {
  chao(v, Y - .4, '#3a4658', '#242e3e'); const po = poeira(v, 120, '#cfe0ff', .018), y = [C.y + .75, C.y - .8], X = 5.85, d = 1.55; y.forEach((h, i) => { carga(v, 1, .3, [X - d, h, 0]); carga(v, i ? -1 : 1, .3, [X + d, h, 0]); }); v.malha(new THREE.SphereGeometry(.07, 24, 18), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, { em: [X, y[0], .1] }); v.malha(new THREE.SphereGeometry(.07, 24, 18), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, { em: [X, y[1], .1] }); const E = [0, 1, 2, 3].map(i => vetor(v, i % 2 ? '#8df0a0' : CAMPO, .045)), P = placar(v, ['E = 0'], .32, '#ffffff', 4), Q = placar(v, ['E dobra'], .32, '#ffffff', 5); v.ponto('z', () => v3(X, y[0] + .06, .1)); v.ponto('s', () => v3(X, y[1] + .16, .1)); return t => { po(t); const k = trecho(fase(t, 7, .4), .05, .35); E[0](v3(X, y[0], .1), v3(.8 * k, 0, 0)); E[1](v3(X, y[0], .1), v3(-.8 * k, 0, 0)); E[2](v3(X, y[1] + .06, .1), v3(.8 * k, 0, 0)); E[3](v3(X, y[1] - .06, .1), v3(.8 * k, 0, 0)); P(0, v3(X, y[0] - .38, .1)); Q(0, v3(X, y[1] - .42, .1)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const campoEletrico: Mergulho = {
  id: 'summary-fisica-campo-eletrico', materia: 'fisica', nome: 'O espaço marcado pela carga',
  atos: [
    { trilho: 'O espaço', quando: 'Antes de chegar alguém', onde: 'Em volta de uma carga', titulo: ['Ninguém está ali.', 'O campo, sim.'], tom: 'noite', lugar: espaco, dura: 9,
      texto: 'Uma carga altera o espaço em volta dela. Em cada ponto existe uma seta, o campo elétrico, mesmo que ali não haja nada. Em volta de uma carga positiva, as setas apontam para fora; de uma negativa, para dentro. Quem chegar depois não sente a carga distante: sente o campo do lugar onde está.',
      gancho: 'Como se mede uma coisa invisível?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Quem cria', em: 'q', d: 4, nota: 'A carga-fonte. O campo é dela, e não de quem o sente.' }, { t: 'Perto: forte', em: 'p', d: 4, nota: 'Setas compridas, porque o campo aqui é intenso.' }, { t: 'Longe: fraco', em: 'l', d: 4, nota: 'Nunca chega a zero, só fica cada vez menor.' }] },
    { trilho: 'A prova', quando: 'Ao trocar a carga', onde: 'No mesmo ponto', titulo: ['Muda a força.', 'Não muda o campo.'], tom: 'tarde', lugar: prova, dura: 12,
      texto: 'Ponha no lugar uma carga de prova q e meça a força. Com o dobro da carga, a força dobra. Mas a divisão dá sempre o mesmo: E = F/q, em newtons por coulomb. Tire a carga, e a força some; o campo continua lá. É essa a diferença que as provas mais cobram.',
      gancho: 'E como ele muda com a distância?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Fonte', em: 'Q', d: 4, nota: 'Parada, sempre igual: por isso o campo não muda.' }, { t: 'Força', em: 'f', d: 4, nota: 'Só existe quando há uma carga ali para senti-la.' }, { t: 'Campo', em: 'e', d: 4, nota: 'O mesmo com q, com 2q e sem nada. Ele é do lugar.' }],
      previsao: { pergunta: 'A 1 m de uma carga, E = 900 N/C. A 3 m…', opcoes: ['300 N/C', '100 N/C'], certa: 1, porque: 'Três vezes mais longe, nove vezes mais fraco.' } },
    { trilho: 'O alcance', quando: 'Ao se afastar', onde: 'Em cascas ao redor', titulo: ['As mesmas linhas.', 'Mais espaço.'], tom: 'bancada', lugar: puntiforme, dura: 12,
      texto: 'O campo de uma carga pontual vale E = k·|Q|/r². Repare nas duas cascas: as mesmas linhas atravessam a de dentro e a de fora. Mas a de fora, com o dobro do raio, tem quatro vezes mais área. As linhas ficam quatro vezes mais espalhadas, e o campo é um quarto. Só Q e r entram na conta.',
      gancho: 'E se eu soltar uma carga nele?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Q', em: 'q', d: 4, nota: 'A carga que cria o campo é a que entra na fórmula.' }, { t: 'E', em: 'a', d: 4, nota: 'À distância r da carga, sobre a casca de dentro.' }, { t: 'E/4', em: 'b', d: 4, nota: 'À distância 2r da carga, sobre a casca de fora.' }] },
    { trilho: 'O sentido', quando: 'Ao soltar as cargas', onde: 'Num campo para a direita', titulo: ['Uma vai com ele.', 'A outra, contra.'], tom: 'ceu', lugar: sentido, dura: 9,
      texto: 'Com o campo conhecido, a força sobre qualquer carga sai de F = q·E. A positiva é empurrada no sentido do campo. A negativa, no sentido contrário. O campo não mudou: quem mudou foi o sinal de q. Por isso, num fio, os elétrons andam no sentido oposto ao do campo.',
      gancho: 'E onde dois campos se encontram?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Positiva', em: 'p', d: 4, nota: 'Força no mesmo sentido das linhas de campo.' }, { t: 'Negativa', em: 'n', d: 4, nota: 'Força contrária às linhas, com o mesmo tamanho.' }, { t: 'Campo', em: 'e', d: 4, nota: 'Aponta para a direita em todos os pontos.' }],
      previsao: { pergunta: 'No meio de duas cargas positivas iguais, o campo é…', opcoes: ['zero', 'o dobro'], certa: 0, porque: 'As duas setas têm o mesmo tamanho e sentidos opostos.' } },
    { trilho: 'A soma', quando: 'No ponto do meio', onde: 'Entre duas cargas', titulo: ['Ali se anulam.', 'Aqui se somam.'], tom: 'aurora', lugar: duas, dura: 9,
      texto: 'Campos se somam como vetores. No meio de duas cargas iguais, um empurra para cada lado, e o total é zero. Troque o sinal de uma: agora os dois apontam para a negativa, e o campo dobra. Desenhe as setas antes de fazer a conta.',
      gancho: '', planos: plano, retrato: .6,
      rotulos: [{ t: 'Iguais', em: 'z', d: 4, nota: 'Uma carga posta aqui ficaria sem força nenhuma.' }, { t: 'Opostas', em: 's', d: 4, nota: 'As duas setas apontam da positiva para a negativa.' }] },
  ],
  fecho: 'A fonte cria o campo. O campo age sobre quem chega. E = F/q para medir, E = k·Q/r² para prever.',
};
