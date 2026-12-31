import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { campo, cota, placar, RES, vetor } from '../pecasMecanica';
import { ACO, ALTO, caixote, CORDA, MADEIRA, NORMAL, PESO, TRACAO } from '../pecasForca';

const { sin, cos, PI, max, min } = Math, Y = -2.8;

/** Duas mãos, forças iguais e opostas: soma zero, e o volante gira. */
const binario: Lugar = v => {
  chao(v, Y - .3, '#3e4854', '#262e38'); const po = poeira(v, 140, '#dce8ff', .018), O = v3(5.85, -1.35, 0), G = v.grupoVazio({ em: [O.x, O.y, 0] }); criatura(v, 'volante', 4.0, { pai: G }, { cor: '#59606c', contorno: .7, borda: '#ffffff', lustro: .9 }); const b = new THREE.Box3().setFromObject(G), R = (b.max.x - b.min.x) / 2 * .94, F = [vetor(v, TRACAO, .06), vetor(v, TRACAO, .06)]; let a = 0; const em = (s: number) => v3(O.x + cos(a) * R * s, O.y + sin(a) * R * s, .35); v.ponto('d', () => em(1).add(v3(sin(a), -cos(a), 0).multiplyScalar(.95))); v.ponto('e', () => em(-1).add(v3(-sin(a), cos(a), 0).multiplyScalar(.95))); v.ponto('c', () => O.clone().setZ(.4)); return t => { po(t); a = .55 * sin(t * .55) + .15; G.rotation.z = a; F[0](em(1), v3(sin(a), -cos(a), 0).multiplyScalar(.9)); F[1](em(-1), v3(-sin(a), cos(a), 0).multiplyScalar(.9)); };
};
/** 60 N a 1 m equilibram 30 N a 2 m. */
const gangorra: Lugar = v => {
  const C = campo(v, Y), O = v3(6.0, Y + .75, 0), m = .98, G = v.grupoVazio({ em: [O.x, O.y, 0] }); v.malha(new THREE.BoxGeometry(4.5, .1, .8, 40, 1, 8), MADEIRA, { pai: G, em: [0, .05, 0] }); v.malha(new THREE.CylinderGeometry(.02, .5, .75, 4, 1).rotateY(PI / 4), { ...ACO, cor: '#c8553a' }, { em: [O.x, Y + .375, 0] }); G.add(caixote(v, .95, [-1 * m, .1, 0])); G.add(caixote(v, .72, [2 * m, .1, 0])); const P = [vetor(v, PESO, .055), vetor(v, PESO, .055)], q = [cota(v, RES), cota(v, RES)], k = .0125; letreiros(v, [['1 m', O.x - .5 * m, Y + .3, .6], ['2 m', O.x + 1.15 * m, Y + .3, .6]], .26, RES, {}, 3); let a = 0; const em = (s: number, h: number) => v3(O.x + cos(a) * s * m - sin(a) * h, O.y + sin(a) * s * m + cos(a) * h, .5);
  v.ponto('a', () => em(-1, .85)); v.ponto('b', () => em(2, .7)); v.ponto('o', () => v3(O.x, O.y + .1, .45)); return t => { C.passo(t); a = .025 * sin(t * .8); G.rotation.z = a; P[0](em(-1, .4).setZ(.6), v3(0, -60 * k, 0)); P[1](em(2, .3).setZ(.6), v3(0, -30 * k, 0)); q[0](v3(O.x - m, Y + .55, .6), v3(O.x, Y + .55, .6)); q[1](v3(O.x, Y + .55, .6), v3(O.x + 2 * m, Y + .55, .6)); };
};
/** A carga perto da roda e as mãos longe: 600 N com 200. */
const carrinho: Lugar = v => {
  const C = campo(v, Y), G = v.grupoVazio(), I = v.grupoVazio({ pai: G }); encosta(criatura(v, 'carrinho', 3.7, { pai: I }, { contorno: .4, borda: '#ffffff', lustro: .8 }), 0); const b = new THREE.Box3().setFromObject(I), L = b.max.x - b.min.x, rx = b.max.x - L * .15, rr = L * .125; I.position.set(-rx, -rr, 0); G.position.set(7.55, Y + rr, 0); const hx = -(rx - b.min.x) * .97, cx = hx / 3; const cr = caixote(v, .62, [cx * 1.05, L * .19, 0]); G.add(cr); const F = vetor(v, TRACAO, .055), P = vetor(v, PESO, .055), q = [cota(v, RES), cota(v, RES)], k = .00185; letreiros(v, [['0,5 m', 7.55 + cx / 2, Y - .32, .7], ['1,5 m', 7.55 + hx / 2 - .2, Y - .72, .7]], .25, RES, {}, 4); let a = 0; const em = (x: number, h: number) => v3(7.55 + cos(a) * x + sin(a) * h, Y + rr - sin(a) * x + cos(a) * h, .55);
  v.ponto('f', () => em(hx, L * .22).add(v3(0, 200 * k + .1, 0))); v.ponto('p', () => em(cx, L * .2).add(v3(.35, -600 * k + .35, .2))); v.ponto('o', () => v3(7.75, Y + rr, .4)); return t => { C.passo(t); a = .13 + .04 * sin(t * .8); G.rotation.z = -a; F(em(hx, L * .22), v3(0, 200 * k + .15, 0)); P(em(cx, L * .36).setZ(.75), v3(0, -600 * k, 0)); q[0](v3(7.55 + cx, Y - .12, .7), v3(7.55, Y - .12, .7)); q[1](v3(7.55 + hx, Y - .52, .7), v3(7.55, Y - .52, .7)); };
};
/** O caixote anda sobre a prancha e a carga passa de um apoio para o outro. */
const apoios: Lugar = v => {
  chao(v, Y - .1, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), x0 = 4.0, L = 4.0, y = -1.75; v.malha(new THREE.BoxGeometry(L + .3, .1, .9, 40, 1, 8), MADEIRA, { em: [x0 + L / 2, y - .05, 0] }); v.muitas(new THREE.CylinderGeometry(.03, .26, .85, 4, 1).rotateY(PI / 4), { ...ACO, cor: '#c8553a' }, 2, (i, o) => o.position.set(x0 + i * L, y - .52, 0)); const A = caixote(v, .85), P = vetor(v, PESO, .055), R = [vetor(v, NORMAL, .055), vetor(v, NORMAL, .055)], T = [0, 1, 2, 3, 4], k = .0105, a = [placar(v, T.map(i => `${100 - i * 25} N`), .27, NORMAL, 4), placar(v, T.map(i => `${i * 25} N`), .27, NORMAL, 4)]; let x = 5; v.ponto('a', () => v3(x0, y + .1 + (1 - (x - x0) / L) * 100 * k, .55)); v.ponto('b', () => v3(x0 + L, y + .1 + (x - x0) / L * 100 * k, .55)); v.ponto('p', () => v3(x, y - .85, .6)); return t => { po(t); const u = .5 - .5 * cos(t * .42); x = x0 + L * u; A.position.set(x, y, 0); P(v3(x, y + .3, .5), v3(0, -100 * k, 0)); R[0](v3(x0, y - .02, .55), v3(0, 100 * k * (1 - u) + .001, 0)); R[1](v3(x0 + L, y - .02, .55), v3(0, 100 * k * u + .001, 0)); const i = Math.round(u * 4); a[0](i, v3(x0, Y + .02, .5)); a[1](i, v3(x0 + L, Y + .02, .5)); };
};
/** Grua: a carga longe pede menos peso, e o contrapeso cuida do outro lado. */
const grua: Lugar = v => {
  const C = campo(v, Y), G = v.grupoVazio({ em: [5.0, 0, -.4] }); encosta(criatura(v, 'grua', 5.4, { pai: G, gira: [0, PI / 2, 0] }, { contorno: .4, borda: '#ffffff', lustro: .7 }), Y); const b = new THREE.Box3().setFromObject(G), jy = b.min.y + (b.max.y - b.min.y) * .8; const c = v.fibras(1, CORDA, .018, 8), A = caixote(v, .55), P = vetor(v, PESO, .05), Q = vetor(v, PESO, .05), T = [10, 20, 30], pl = placar(v, T.map(d => `${600 / d} t a ${d} m`), .28, '#ffffff', 6), x0 = 5.0, lim = b.max.x - x0; let x = 6; v.ponto('c', () => v3(b.min.x + .35, jy + .1, 0)); v.ponto('p', () => A.position.clone().add(v3(0, .55, .2))); v.ponto('o', () => v3(x0, Y + .9, 0)); return t => { C.passo(t); const i = Math.floor((t / 3.4) % 3), f = (t / 3.4) % 1, e = min(1, f * 4), ant = [2, 0, 1][i], d = [.3, .6, .9][ant] + ([.3, .6, .9][i] - [.3, .6, .9][ant]) * e * e * (3 - 2 * e); x = x0 + lim * d; const ya = Y + 1.0; A.position.set(x, ya, 0); A.scale.setScalar([1.25, 1, .85][i]); c.por(0, v3(x, jy - .05, -.3), v3(x, ya + ALTO * .55, 0), 0); c.pronto(); P(v3(x, ya + .2, .4), v3(0, -[1.05, .55, .36][i], 0)); Q(v3(b.min.x + .35, jy - .15, .2), v3(0, -.75, 0)); pl(i, v3(6.4, Y + .16, 1.3)); };
};
/** O corpo volta enquanto a vertical do centro de gravidade cair dentro da base. */
const tombo: Lugar = v => {
  chao(v, Y, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), h = 1.95, w = h * ALTO, G = v.grupoVazio(), I = v.grupoVazio({ pai: G, em: [0, 0, 0], gira: [0, 0, PI / 2] }); I.add(caixote(v, h, [h / 2, 0, 0])); const cg = v.malha(bola(.08, 24), { cor: RES, luz: .8, contorno: .4, relevo: 0 }, { ordem: 12 }), P = vetor(v, PESO, .055), L = pontilhado(v, 1, 16, .018, { cor: '#ffffff' }), X = 6.1, lim = Math.atan(w / h), S = placar(v, ['cai dentro da base: volta', 'cai fora da base: tomba'], .28, '#ffffff', 11), M = v.malha(new THREE.BoxGeometry(1, .03, 1), { cor: '#8df0a0', luz: .5, contorno: 0, relevo: 0 }); let a = 0; const c = v3();
  v.ponto('cg', () => c.clone().add(v3(-.05, .05, .1))); v.ponto('pivo', () => v3(X + .1, Y + .05, .6)); return t => { po(t); const s = t % 9, sm = (q: number) => { q = min(1, max(0, q)); return q * q * (3 - 2 * q); }; a = s < 1.6 ? .42 * sm(s / 1.6) : s < 3 ? .42 * (1 - sm((s - 1.6) / 1.0)) : s < 5.6 ? .72 * sm((s - 3.2) / 2.4) : min(PI / 2, .72 + .9 * (s - 5.6) ** 2 * 1.6); G.position.set(X, Y, 0); G.rotation.z = -a; const r = Math.hypot(w, h) / 2, q = PI - Math.atan2(h, w) - a; c.set(X + cos(q) * r, Y + sin(q) * r, .7); cg.position.copy(c); P(c, v3(0, -.8, 0)); L(0, c, v3(c.x, Y + .02, .7)); const dentro = a < lim; S(dentro ? 0 : 1, v3(5.8, .1, 0)); M.position.set(X - w * cos(a) / 2, Y + .02, .25); M.scale.set(max(.001, w * cos(a)), 1, .9); M.visible = dentro; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const estatica: Mergulho = {
  id: 'summary-fisica-estatica', materia: 'fisica', orgaos: ['volante', 'caixa', 'carrinho', 'grua', 'arvore'], nome: 'Parar de girar também conta',
  atos: [
    { trilho: 'Duas condições', quando: 'Com as duas mãos', onde: 'No volante', titulo: ['A soma é zero.', 'E ele gira.'], tom: 'torax', lugar: binario, dura: 11,
      texto: 'Uma mão empurra para baixo e a outra para cima, com a mesma força. A resultante é zero, e o volante não sai do lugar. Mas gira. Um corpo extenso pode girar sem se deslocar. Por isso o equilíbrio exige duas coisas: resultante nula e torque resultante nulo.',
      gancho: 'E o que é torque?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Para baixo', em: 'd', d: 4, nota: 'Faz girar no sentido horário, visto de frente.' }, { t: 'Para cima', em: 'e', d: 4, nota: 'Também faz girar no sentido horário: os torques somam.' }] },
    { trilho: 'O braço', quando: 'Com 60 e 30 newtons', onde: 'Na gangorra', titulo: ['Metade do peso,', 'o dobro da distância.'], tom: 'campo', lugar: gangorra, dura: 12,
      texto: 'Torque é força vezes braço, a distância perpendicular entre o eixo e a linha da força. O caixote de 60 N está a 1 m: 60 N·m para um lado. O de 30 N está a 2 m: 60 N·m para o outro. Os torques se anulam e a prancha fica reta. O apoio empurra 90 N para cima.',
      gancho: 'E numa ferramenta?', planos: plano, retrato: .7,
      rotulos: [{ t: '60 N', em: 'a', d: 4, nota: '60 × 1 = 60 N·m, girando no sentido anti-horário.' }, { t: '30 N', em: 'b', d: 4, nota: '30 × 2 = 60 N·m, girando no sentido horário.' }, { t: 'Eixo', em: 'o', d: 4, nota: 'Força que passa por aqui tem braço zero: não gera torque.' }],
      previsao: { pergunta: 'No carrinho de mão, a carga fica perto da roda porque assim…', opcoes: ['ela pesa menos', 'o braço dela é menor'], certa: 1, porque: 'O peso é o mesmo. O torque é que diminui.' } },
    { trilho: 'A alavanca', quando: 'Levantando 600 N', onde: 'No carrinho de mão', titulo: ['Um terço da força', 'nas mãos.'], tom: 'tarde', lugar: carrinho, dura: 11,
      texto: 'O eixo é a roda. A carga de 600 N está a 0,5 m dela: 300 N·m. As mãos estão a 1,5 m, e 200 N já equilibram: 200 × 1,5 = 300. Quem segura os outros 400 N é o chão, pela roda. Escolher o eixo na roda foi esperto: a força desconhecida do chão some da conta.',
      gancho: 'E com dois apoios?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Mãos: 200 N', em: 'f', d: 4, nota: 'Cabo mais comprido, força ainda menor. Vale para toda alavanca.' }, { t: 'Carga: 600 N', em: 'p', d: 4, nota: 'Perto da roda, tem braço curto. Afaste-a e o cabo pesa mais.' }, { t: 'Eixo', em: 'o', d: 4, nota: 'É a roda: em torno dela a carga e o cabo giram juntos.' }] },
    { trilho: 'Dois apoios', quando: 'Atravessando a prancha', onde: 'Entre dois cavaletes', titulo: ['Quem está mais perto', 'carrega mais.'], tom: 'bancada', lugar: apoios, dura: 15,
      texto: 'O caixote pesa 100 N e anda sobre a prancha, que aqui não pesa. Os dois apoios somam sempre 100. No meio, 50 e 50. A um quarto do caminho, 75 e 25. Tome um apoio como eixo e a força do outro sai direto, pelo torque. É a conta da ponte e da mesa.',
      gancho: 'Por que a grua não tomba?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Apoio A', em: 'a', d: 4, nota: 'Diminui à medida que o caixote se afasta dele.' }, { t: 'Apoio B', em: 'b', d: 4, nota: 'Cresce na mesma medida: a soma dos dois não muda.' }] },
    { trilho: 'A grua', quando: 'Com a carga mais longe', onde: 'Num canteiro de obras', titulo: ['Longe,', 'ela levanta menos.'], tom: 'ceu', lugar: grua, dura: 11,
      texto: 'O limite da grua é um torque, e não um peso. Se ela aguenta 60 t a 10 m, a 20 m são 30, e a 30 m, 20: o produto é sempre o mesmo. Do outro lado, o contrapeso gera torque contrário o tempo todo, para a torre não tombar com a carga nem sem ela.',
      gancho: 'E quando um corpo tomba?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Contrapeso', em: 'c', d: 4, nota: 'Braço curto e peso enorme: blocos de concreto.' }, { t: 'Carga', em: 'p', d: 4, nota: 'Quanto mais longe da torre, menor ela tem de ser.' }],
      previsao: { pergunta: 'Um caixote inclinado volta sozinho se a vertical do centro de gravidade cair…', opcoes: ['dentro da base', 'fora da base'], certa: 0, porque: 'Aí o torque do peso o empurra de volta.' } },
    { trilho: 'O tombo', quando: 'Na hora de virar', onde: 'Num caixote em pé', titulo: ['Tudo depende', 'de uma vertical.'], tom: 'aurora', lugar: tombo, dura: 9,
      texto: 'O peso age no centro de gravidade. Se a vertical dele cai dentro da base, o torque traz o caixote de volta. Passou da quina, o mesmo peso passa a derrubar. Base larga e centro baixo dão mais folga: por isso o carro de corrida é achatado.',
      gancho: '', planos: plano, retrato: .4,
      rotulos: [{ t: 'Centro de gravidade', em: 'cg', d: 4, nota: 'Num corpo homogêneo, coincide com o centro geométrico.' }, { t: 'A quina', em: 'pivo', d: 4, nota: 'O eixo do tombo: o torque do peso muda de lado aqui.' }] },
  ],
  fecho: 'Forças somam zero e torques somam zero. Ponha o eixo onde está o que você não sabe.',
};
