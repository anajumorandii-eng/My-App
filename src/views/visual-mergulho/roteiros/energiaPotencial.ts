import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { pontilhado } from '../pecasQuimica';
import { campo, corpo, cota, DES, placar, rastro, RES, VEL, vetor, volta } from '../pecasMecanica';
import { ACO, ALTO, ATRITO, caixote, CORDA, MADEIRA, mola, tabua, TRACAO } from '../pecasForca';
import { CALOR, CINETICA, colunas, ELASTICA, POTENCIAL } from '../pecasTrabalho';

const { sin, PI, min, max } = Math, Y = -2.6;

/** Erguer guarda; a coluna conta quanto. */
const altura: Lugar = v => {
  const C = campo(v, Y, 9), w = .95, X = 5.4, K = caixote(v, w), G = v.grupoVazio({ em: [X, 0, 0] }), c = v.fibras(3, CORDA, .02, 8), q = cota(v, RES), B = colunas(v, [POTENCIAL], [7.7, Y + .1, .1], 2.0, .6, .42), F = vetor(v, TRACAO, .055), P = placar(v, ['0 J', '100 J', '200 J', '300 J'], .3, '#ffffff', 4); criatura(v, 'gancho', .85, { pai: G }, { contorno: .4, borda: '#ffffff' }); let h = 0; v.ponto('e', () => B.topo(0, .3)); v.ponto('h', () => v3(X - .85, Y + h * .5, .3)); v.ponto('k', () => v3(X + .25, Y + h + ALTO * w * .6, .5));
  return t => { C.passo(t); const u = volta(t + 5.8, 8, .22); h = 1.55 * u; K.position.set(X, Y + h, 0); const topo = Y + h + ALTO * w, g = topo + .95; G.position.y = g; c.por(0, v3(X - w * .42, topo - .04, 0), v3(X, g - .28, 0), 0); c.por(1, v3(X + w * .42, topo - .04, 0), v3(X, g - .28, 0), 0); c.por(2, v3(X, g + .25, 0), v3(X, 4, 0), 0); c.pronto(); q(v3(X - .8, Y + .02, .2), v3(X - .8, Y + max(.04, h), .2), v3(1, 0, 0)); B.poe(0, u * .96); F(v3(X, topo - .2, .5), v3(0, .75, 0)); P(Math.round(u * 3), v3(7.7, Y + .1 + 1.95 * u + .2, .3)); };
};
/** O zero é você quem escolhe; a diferença, não. */
const zero: Lugar = v => {
  chao(v, Y - .2, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), top = -1.45, y0 = Y - .18; v.malha(new THREE.BoxGeometry(3.0, .1, 1.1, 20, 1, 8), MADEIRA, { em: [5.7, top - .05, 0] }); v.muitas(new THREE.BoxGeometry(.11, top - y0, .11), MADEIRA, 4, (i, o) => o.position.set(4.35 + (i % 2) * 2.7, (top + y0) / 2 - .05, i < 2 ? -.45 : .45)); const B = corpo(v, 'basquete', .5), q = [cota(v, POTENCIAL), cota(v, DES)], l = pontilhado(v, 2, 34, .014, { cor: '#ffffff' }), P = [placar(v, ['2 J', '4 J', '6 J'], .3, POTENCIAL, 3), placar(v, ['10 J', '12 J', '14 J'], .3, DES, 3)]; let y = 0; v.ponto('mesa', () => v3(6.55, (top + y) / 2 + .1, .3)); v.ponto('chao', () => v3(7.55, (y0 + y) / 2, .3)); v.ponto('b', () => v3(5.0, y + .22, .2));
  return t => { po(t); const u = volta(t + 5.8, 8, .22); y = top + .34 + .68 * u; B.position.set(5.0, y - .14, 0); l(0, v3(4.2, top + .012, .6), v3(8.2, top + .012, .6)); l(1, v3(4.2, y0 + .03, .7), v3(8.2, y0 + .03, .7)); q[0](v3(6.3, top + .02, .3), v3(6.3, y, .3), v3(1, 0, 0)); q[1](v3(7.35, y0 + .03, .3), v3(7.35, y, .3), v3(1, 0, 0)); const i = Math.round(u * 2); P[0](i, v3(5.9, (top + y) / 2 + .05, .35)); P[1](i, v3(6.92, y0 + .5, .7)); };
};
/** O dobro da deformação guarda quatro vezes mais. */
const elastica: Lugar = v => {
  chao(v, -3.0, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), y = [-1.1, -2.6], X0 = 5.35, D = [.55, 1.1], M = y.map(() => mola(v, .16, 13, .022)), K = y.map(() => caixote(v, .62)), q = y.map(() => cota(v, RES)), l = pontilhado(v, 1, 30, .012, { cor: '#ffffff' }), C = colunas(v, [ELASTICA, ELASTICA], [7.55, -2.55, .1], 1.9, .6, .4), P = [placar(v, ['x'], .26, RES, 2), placar(v, ['2x'], .26, RES, 2)]; y.forEach(a => { v.malha(new THREE.BoxGeometry(3.35, .08, 1.0, 20, 1, 6), { ...ACO, cor: '#8a94a4', lustro: .8 }, { em: [5.1, a - .04, 0] }); v.malha(new THREE.BoxGeometry(.13, .8, 1.0), { ...ACO, cor: '#6c7684' }, { em: [3.5, a + .36, 0] }); }); v.ponto('a', () => C.topo(0)); v.ponto('b', () => C.topo(1)); v.ponto('m', () => v3(4.75, y[1] - .62, .5));
  return t => { po(t); const u = volta(t + 5.8, 8, .22); y.forEach((a, i) => { const x = X0 - D[i] * u; K[i].position.set(x, a, 0); M[i](v3(3.57, a + .21, 0), v3(x - .31, a + .21, 0)); q[i](v3(x - .31, a + .64, .35), v3(X0 - .31 + .015, a + .64, .35)); P[i](0, v3(X0 - .31 - D[i] * u / 2, a + .82, .35), u > .3 ? 1 : 0); }); l(0, v3(X0 - .31, y[1], .5), v3(X0 - .31, y[0] + .7, .5)); C.poe(0, .24 * u * u); C.poe(1, .96 * u * u); };
};
/** O que a posição perde, o movimento ganha. */
const desconto: Lugar = v => {
  const C = campo(v, Y, 9), B = corpo(v, 'futebol', .55), top = .3, H = top - Y - .32, X = 5.0, r = rastro(v, 26, '#ffffff', u => v3(X, top - H * u, 0), .012), q = cota(v, RES), V = vetor(v, VEL, .05), K = colunas(v, [POTENCIAL, CINETICA], [7.1, Y + .1, .1], 2.0, .66, .42); let y = top; v.ponto('p', () => K.topo(0)); v.ponto('c', () => K.topo(1)); v.ponto('b', () => v3(X, y + .2, .1));
  return t => { C.passo(t); const s = min(1, ((t + .4) % 4) / 1.9), u = s * s; y = top - H * u; B.position.set(X, y - .16, 0); B.rotation.z = -t; r(u); V(v3(X + .32, y, .1), v3(0, -1.0 * s, 0)); q(v3(X - .5, Y + .02, .1), v3(X - .5, max(Y + .05, y - .16), .1), v3(1, 0, 0)); K.poe(0, .96 * (1 - u)); K.poe(1, .96 * u); };
};
/** O atrito cobra por metro andado: não dá para guardar. */
const pedagio: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), G = v.grupoVazio({ em: [5.1, Y + .1, 0], gira: [.62, 0, 0] }); { const T = tabua(v, 3.1, 2.4, .12); T.position.x = -1.55; G.add(T); } const a = v3(-1.15, 0, .0), b = v3(1.15, 0, .0), curva = (u: number) => v3(a.x + (b.x - a.x) * u, .012, -.85 * sin(u * PI)), reta = (u: number) => v3(a.x + (b.x - a.x) * u, .012, .55), mundo = (p: THREE.Vector3, h = .02) => { G.updateMatrixWorld(); return G.localToWorld(p.clone().setY(h)); }, D = [reta, curva].map((f, i) => ({ f, r: rastro(v, 40, i ? '#8ab4ff' : '#ffd24a', u => mundo(f(u)), .02), K: caixote(v, .42) })), C = colunas(v, [CALOR, CALOR], [7.45, Y + .1, .1], 1.9, .62, .4); D.forEach(d => G.add(d.K)); const F = [vetor(v, ATRITO, .035), vetor(v, ATRITO, .035)]; v.ponto('r', () => mundo(D[0].K.position, .34)); v.ponto('c', () => mundo(D[1].K.position, .34)); v.ponto('q', () => C.topo(1));
  return t => { po(t); const u = volta(t + 5.8, 8, .22); D.forEach((d, i) => { const p = d.f(u), e = d.f(min(1, u + .01)).sub(d.f(max(0, u - .01))).normalize(); d.K.position.copy(p); d.K.rotation.y = -Math.atan2(e.z, e.x); d.r(u); const o = mundo(p, .1), w = mundo(p.clone().addScaledVector(e, -.5), .1).sub(o); F[i](o.addScaledVector(w, .5), w); }); C.poe(0, .55 * u); C.poe(1, .55 * 1.68 * u); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const energiaPotencial: Mergulho = {
  id: 'summary-fisica-trabalho-e-energia-o-teorema-da-energia-potencial', materia: 'fisica', orgaos: ['gancho', 'caixa', 'basquete', 'futebol', 'arvore'], nome: 'Energia guardada no lugar',
  atos: [
    { trilho: 'A altura', quando: 'Enquanto ele sobe', onde: 'No guindaste', titulo: ['Subiu, guardou.', 'Está tudo ali.'], tom: 'tarde', lugar: altura, dura: 10,
      texto: 'O guindaste faz trabalho, e o caixote para lá em cima, sem velocidade. Para onde foi a energia? Ficou guardada na posição. É a energia potencial gravitacional: Ep = m·g·h. Com 10 kg a 3 metros, 10 × 10 × 3 = 300 J, prontos para virar movimento.',
      gancho: 'Altura contada a partir de onde?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Guardados', em: 'e', d: 4, nota: 'Sobe em linha reta com a altura: o dobro de h, o dobro de Ep.' }, { t: 'Altura h', em: 'h', d: 4, nota: 'Só a vertical conta, qualquer que tenha sido o caminho.' }, { t: '10 kg', em: 'k', d: 4, nota: 'A energia é do par caixote e Terra, não só dele.' }] },
    { trilho: 'O zero', quando: 'Na mesma subida', onde: 'Na mesa e no chão', titulo: ['O zero muda.', 'A diferença, não.'], tom: 'bancada', lugar: zero, dura: 10,
      texto: 'Contando da mesa, a bola vai de 2 a 6 J. Contando do chão, de 10 a 14. Quem está certo? Os dois: a variação é 4 J nas duas contas, e só ela tem efeito. Escolha o nível que facilita e não troque no meio. Abaixo dele, a energia potencial fica negativa, e está tudo bem.',
      gancho: 'Só a altura guarda energia?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zero na mesa', em: 'mesa', d: 4, nota: 'Altura pequena, número pequeno. Mesma física.' }, { t: 'Zero no chão', em: 'chao', d: 4, nota: 'Os 8 J a mais aparecem no começo e no fim, e se cancelam.' }],
      previsao: { pergunta: 'Comprimir a mola o dobro guarda…', opcoes: ['o dobro de energia', 'quatro vezes mais'], certa: 1, porque: 'A deformação entra ao quadrado: kx²/2.' } },
    { trilho: 'A mola', quando: 'Comprimindo x e 2x', onde: 'Em duas molas iguais', titulo: ['O dobro do aperto.', 'Quatro vezes mais.'], tom: 'aurora', lugar: elastica, dura: 10,
      texto: 'Mola comprimida também guarda: Ep = k·x²/2. O x é a deformação, medida do tamanho natural, e não o comprimento da mola. Como está ao quadrado, 2x guarda quatro vezes mais. E tanto faz esticar ou comprimir: o quadrado apaga o sinal.',
      gancho: 'E quando ela é liberada?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Com x', em: 'a', d: 4, nota: 'Guarda só um quarto da energia da outra mola.' }, { t: 'Com 2x', em: 'b', d: 4, nota: 'Mesma mola, mesmo k. Só a deformação dobrou.' }, { t: 'Deformação', em: 'm', d: 4, nota: 'Conte a partir da linha pontilhada, onde ela relaxa.' }] },
    { trilho: 'O desconto', quando: 'Durante a queda', onde: 'Do alto até o gramado', titulo: ['Uma conta desce.', 'A outra sobe.'], tom: 'campo', lugar: desconto, dura: 8,
      texto: 'Na queda, o peso faz trabalho positivo, e a energia potencial diminui a mesma quantia. Por isso o sinal: τ = −ΔEp. O que saiu da posição entrou no movimento. Largada de 5 metros, sem ar, a bola chega com m·g·h inteiro em mv²/2: v = √(2·10·5) = 10 m/s, qualquer que seja a massa.',
      gancho: 'E o atrito, guarda onde?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Potencial', em: 'p', d: 4, nota: 'Desce devagar no começo e depressa no fim.' }, { t: 'Cinética', em: 'c', d: 4, nota: 'Cresce exatamente o que a potencial perdeu.' }],
      previsao: { pergunta: 'Entre os mesmos dois pontos, o atrito gasta mais energia…', opcoes: ['no caminho mais longo', 'igual nos dois'], certa: 0, porque: 'Ele cobra por metro andado, e não só pelo começo e o fim.' } },
    { trilho: 'O pedágio', quando: 'Do mesmo ponto ao mesmo ponto', onde: 'Por dois caminhos', titulo: ['O atrito cobra', 'por metro.'], tom: 'torax', lugar: pedagio, dura: 10,
      texto: 'Os dois caixotes saem e chegam juntos, mas um faz a curva. O atrito gasta mais nele, porque o caminho é maior. Se o trabalho depende da rota, não há como dar um valor de energia para cada lugar. Por isso não existe energia potencial do atrito: ela vira calor e não volta sozinha.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Reto', em: 'r', d: 4, nota: 'O menor caminho possível, e o menor gasto.' }, { t: 'Pela curva', em: 'c', d: 4, nota: 'O atrito acompanha o caminho, sempre contra.' }, { t: 'Virou calor', em: 'q', d: 4, nota: 'Peso e mola devolvem a energia. O atrito, não.' }] },
  ],
  fecho: 'Peso e mola guardam e devolvem. O atrito cobra e não dá troco.',
};
