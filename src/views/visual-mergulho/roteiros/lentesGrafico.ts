import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { banco, LUZ_A, LUZ_B, olhar, paralelos, raios, tracos, vidro } from '../pecasOtica';

const { PI, min } = Math, Y = -1.3;

/** Meio grosso junta. Borda grossa espalha. */
const tipos: Lugar = v => {
  chao(v, -3.1, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), X = 5.5, f = 1.35, y1 = -.5, y2 = -2.05; vidro(v, .19, .03, .72, { em: [X, y1, 0] }); vidro(v, .035, .19, .72, { em: [X, y2, 0] }); const A = raios(v, LUZ_A, 12, .016), B = raios(v, LUZ_B, 12, .016), T = tracos(v), a = paralelos(X, y1, f, 5, .52, 3.7, 2.45), b = paralelos(X, y2, -f, 5, .42, 3.7, 1.9), F = v3(X - f, y2, 0); [[X + f, y1], [X - f, y2]].forEach(([x, y]) => v.malha(new THREE.SphereGeometry(.05, 18, 14), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, { em: [x, y, 0], ordem: 11 })); v.ponto('f', () => v3(X + f, y1, 0)); v.ponto('c', () => v3(X, y1 + .6, 0)); v.ponto('d', () => v3(X + .1, y2 + .6, 0)); v.ponto('g', () => F.clone().add(v3(0, -.6, 0)));
  return t => { po(t); const k = min(1, fase(t, 7, .8) * 1.6); A(a, k); B(b, k); T(k > .55 ? b.map(p => [p[1], F] as const) : []); };
};
/** Paralelo passa por F, centro passa reto, F sai paralelo. */
const notaveis: Lugar = v => { chao(v, -2.95, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), B = banco(v, { tipo: 'lente', f: .8, em: [5.95, Y], h: .85, sai: 2.1 }); v.ponto('o', () => B.objeto()); v.ponto('c', () => v3(5.95, Y + .95, 0)); v.ponto('i', () => B.imagem().add(v3(0, -.35, 0))); return t => { po(t); B.poe(2.05, min(1, fase(t, 8, .8) * 1.6)); }; };
/** O objeto chega perto, e a imagem cresce, foge e muda de lado. */
const posicoes: Lugar = v => {
  chao(v, -2.95, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), f = .78, X = 5.85, B = banco(v, { tipo: 'lente', f, em: [X, Y], h: .55, quais: [0, 1] }), T = placar(v, ['além de 2F: menor', 'em 2F: igual', 'entre F e 2F: maior', 'antes de F: virtual'], .25, '#ffffff', 12), S = [2.3, 1.56, 1.14, .45]; let p = 1.14; v.ponto('o', () => B.objeto()); v.ponto('i', () => { const i = B.imagem(); return p < f ? i : i.add(v3(0, -.35, 0)); });
  return t => { po(t); const u = fase(t, 18, .62) * 4, i = Math.floor(u), k = trecho(u - i, .78, 1); p = S[i] + (S[(i + 1) % 4] - S[i]) * k; B.poe(p); T(p > 1.7 ? 0 : p > 1.4 ? 1 : p > .8 ? 2 : 3, v3(5.75, -2.75, .8)); };
};
/** A lupa: o besouro fica antes do foco, e a imagem cresce do mesmo lado. */
const lupa: Lugar = v => {
  chao(v, -3.25, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 5.7, yl = -.75, p = .5, f = .8, q = 1 / (1 / f - 1 / p), A = -q / p, yo = yl - p, yi = yl + q, L = v.grupoVazio({ em: [X, yl, 0] }), g = criatura(v, 'lupa', 3.1, { pai: L }, { contorno: .6, lustro: 1.2 }), c = new THREE.Box3().setFromObject(g), s = c.getSize(v3()); if (s.y > s.x || s.z < s.y) g.rotation.x = PI / 2; const c2 = new THREE.Box3().setFromObject(g), m = c2.getCenter(v3()); g.position.x += X - m.x + (c2.max.x - c2.min.x) * .16; g.position.y += yl - m.y; g.position.z -= m.z; v.malha(new THREE.SphereGeometry(.72, 60, 24).scale(1, .13, 1), { cor: '#c8ecff', opaco: .16, denso: true, contorno: 1.1, borda: '#ffffff', lustro: 2, relevo: 0 }, { em: [X, yl, 0], ordem: 12 });
  const h = .24, O = criatura(v, 'besouro', h * 2.4, { em: [X, yo, 0] }, { contorno: .5, lustro: 1 }), I = criatura(v, 'besouro', h * 2.4 * A, { em: [X, yi, 0], ordem: 4 }, { contorno: 1, borda: '#ffffff', opaco: .5, denso: true, luz: .3 }); void O; void I; const E = v3(X, .35, 0); olhar(v, [E.x, E.y + .1, 0], .7, 0).rotation.set(PI / 2, 0, 0); const R = raios(v, LUZ_A, 6, .014), T = tracos(v), l = [-1, 1].map(k => { const o = v3(X + k * h, yo, 0), i = v3(X + k * h * A, yi, 0), u = (yl - i.y) / (E.y - i.y), P = i.clone().lerp(E, u); return { o, i, P }; }); v.ponto('b', () => v3(X + .12, yo + .05, .1)); v.ponto('i', () => v3(X + h * A * .9, yi + .1, 0)); v.ponto('l', () => v3(X - .72, yl + .05, 0));
  return t => { po(t); const k = min(1, fase(t, 7, .85) * 1.5); R(l.map(x => [x.o, x.P, E]), k); T(k > .8 ? l.map(x => [x.P, x.i] as const) : []); };
};
/** A divergente só sabe fazer uma coisa: diminuir. */
const divergente: Lugar = v => { chao(v, -2.95, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), B = banco(v, { tipo: 'lente', f: -.95, em: [6.3, Y], h: .85, quais: [0, 1], sai: 1.8 }); v.ponto('o', () => B.objeto()); v.ponto('i', () => B.imagem()); v.ponto('l', () => v3(6.3, Y + .95, 0)); return t => { po(t); const u = fase(t, 10, .2); B.poe(2.2 - 1.1 * (trecho(u, .4, .6) - trecho(u, .85, 1))); }; };

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const lentesGrafico: Mergulho = {
  id: 'summary-fisica-lentes-esfericas-estudo-grafico', materia: 'fisica', orgaos: ['vela', 'lupa', 'besouro', 'olho'], nome: 'O caminho pela lente',
  atos: [
    { trilho: 'As duas lentes', quando: 'Com raios paralelos', onde: 'No ar', titulo: ['Uma junta.', 'A outra espalha.'], tom: 'ceu', lugar: tipos, dura: 7,
      texto: 'De um lado e do outro, a luz refrata, e a forma decide o rumo. Lente de meio grosso, no ar, converge: os raios paralelos se cruzam no foco. Lente de borda grossa diverge: eles se abrem, como se viessem de um foco do lado de cá. Isso vale para vidro no ar. Num líquido de índice maior que o do vidro, inverte.',
      gancho: 'Como achar a imagem de uma vela?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Convergente', em: 'c', d: 4, nota: 'Grossa no meio, fina na borda, como a lupa.' }, { t: 'Foco', em: 'f', d: 4, nota: 'A luz passa por aqui de verdade: foco real.' }, { t: 'Divergente', em: 'd', d: 4, nota: 'Fina no meio, grossa na borda, como a do míope.' }, { t: 'Foco virtual', em: 'g', d: 4, nota: 'Só os prolongamentos dos raios passam por aqui.' }] },
    { trilho: 'Os três raios', quando: 'Ao traçar a imagem', onde: 'Da ponta da chama', titulo: ['Paralelo, centro', 'e foco.'], tom: 'noite', lugar: notaveis, dura: 8,
      texto: 'O raio paralelo ao eixo, em amarelo, sai passando pelo foco do outro lado. O que passa pelo centro da lente, em azul, segue reto: ali as duas faces são paralelas. O que passa pelo foco antes da lente, em rosa, sai paralelo ao eixo. Onde os três se cruzam está a ponta da imagem. Dois já bastam.',
      gancho: 'E se a vela mudar de lugar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objeto', em: 'o', d: 4, nota: 'Está além de 2F, o dobro da distância focal.' }, { t: 'Centro óptico', em: 'c', d: 4, nota: 'Quem passa pelo meio da lente não desvia.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Real, invertida e menor, no trecho entre F e 2F.' }],
      previsao: { pergunta: 'Para projetar um slide bem grande, ponha-o…', opcoes: ['entre F e 2F', 'além de 2F'], certa: 0, porque: 'Aí a imagem é real e maior. E invertida: o slide entra de ponta-cabeça.' } },
    { trilho: 'O passeio', quando: 'Ao chegar perto', onde: 'De 2F até a lente', titulo: ['Cada distância,', 'uma imagem.'], tom: 'campo', lugar: posicoes, dura: 18,
      texto: 'Além de 2F, a imagem é real, invertida e menor: é a câmera e é o olho. Em 2F, sai do mesmo tamanho: a copiadora. Entre F e 2F, real, invertida e maior: o projetor. Em F, os raios saem paralelos e não há imagem. Antes de F, ela fica virtual, direita e maior, do mesmo lado do objeto.',
      gancho: 'Para que serve essa última?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vela', em: 'o', d: 4, nota: 'Chegando perto de F, a imagem corre para longe.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Do outro lado é real. Do mesmo lado, virtual.' }] },
    { trilho: 'A lupa', quando: 'Bem perto do inseto', onde: 'Antes do foco', titulo: ['O inseto é o mesmo.', 'O ângulo cresceu.'], tom: 'bancada', lugar: lupa, dura: 7,
      texto: 'Com o besouro entre o foco e a lente, os raios saem abertos e não se cruzam. O olho os prolonga para trás e vê um besouro maior e mais longe. É uma imagem virtual e direita. Afaste a lupa além do foco e a mágica acaba: a imagem embaralha e reaparece invertida. Por isso se chega perto.',
      gancho: 'E a lente que espalha?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Lente', em: 'l', d: 4, nota: 'Convergente: a mesma que projeta também amplia.' }, { t: 'Besouro', em: 'b', d: 4, nota: 'Fica no espaço entre a lente e o foco dela.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Maior e atrás dele. Só o tracejado chega aqui.' }] },
    { trilho: 'A divergente', quando: 'Perto ou longe', onde: 'Na lente do míope', titulo: ['Sempre direita.', 'Sempre menor.'], tom: 'tarde', lugar: divergente, dura: 10,
      texto: 'Na lente divergente não há casos. Onde quer que a vela esteja, a imagem é virtual, direita e menor, entre o foco e a lente. É o olho mágico da porta, que põe o corredor inteiro num disquinho. E é o óculos de quem não vê longe: ele traz o mundo distante para perto, em tamanho menor.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vela', em: 'o', d: 4, nota: 'Vai e volta, e o tipo de imagem não muda.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Presa entre o foco e a lente, do lado do objeto.' }, { t: 'Lente', em: 'l', d: 4, nota: 'Olhe através dela: tudo o que está atrás encolhe.' }],
      previsao: { pergunta: 'Uma lente divergente sozinha projeta imagem numa tela?', opcoes: ['não', 'sim, se estiver longe'], certa: 0, porque: 'A imagem dela é sempre virtual: os raios nunca se cruzam.' } },
  ],
  fecho: 'Paralelo vai ao foco, centro segue reto. Na convergente, tudo depende da distância. Na divergente, a imagem é sempre virtual e menor.',
};
