import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { banco, cota, LUZ_A, LUZ_B, LUZ_C, paralelos, raios, vidro } from '../pecasOtica';

const { min } = Math, Y = -1.05;

/** f = 10 cm, p = 30 cm: a imagem cai a 15 cm, com metade do tamanho. */
const gauss: Lugar = v => { chao(v, -2.95, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), X = 6.35, k = .083, B = banco(v, { tipo: 'lente', f: 10 * k, em: [X, Y], h: .85, quais: [0, 1] }), a = cota(v, ['p = 30 cm'], '#ffffff'), b = cota(v, ["p' = 15 cm"], LUZ_C), c = cota(v, ['f = 10 cm'], LUZ_A); v.ponto('o', () => B.objeto()); v.ponto('i', () => v3(X + 15 * k, Y + .02, 0)); v.ponto('l', () => v3(X, Y + .95, 0)); return t => { po(t); B.poe(30 * k, min(1, fase(t, 8, .8) * 1.6)); a(X - 30 * k, X, Y - 1.25); b(X, X + 15 * k, Y - 1.25); c(X, X + 10 * k, Y - .72); }; };
/** p = 5 cm, antes do foco: p' sai negativo, do mesmo lado do objeto. */
const virtual: Lugar = v => { chao(v, -2.95, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 6.35, k = .15, B = banco(v, { tipo: 'lente', f: 10 * k, em: [X, Y], h: .52, abre: 1, quais: [0, 1], sai: 1.8 }), a = cota(v, ['p = 5 cm'], '#ffffff'), b = cota(v, ["p' = −10 cm"], LUZ_C); v.ponto('o', () => B.objeto()); v.ponto('i', () => B.imagem()); v.ponto('l', () => v3(X, Y + 1.0, 0)); return t => { po(t); B.poe(5 * k, min(1, fase(t, 8, .85) * 1.6)); a(X - 5 * k, X, Y - .72); b(X - 10 * k, X, Y - 1.25); }; };
/** f = −10 cm, p = 10 cm: a imagem fica no meio do caminho e tem metade do tamanho. */
const negativa: Lugar = v => { chao(v, -2.95, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), X = 6.3, k = .21, B = banco(v, { tipo: 'lente', f: -10 * k, em: [X, Y], h: .95, abre: 1.05, quais: [0, 1], sai: 1.8 }), a = cota(v, ['p = 10 cm'], '#ffffff'), b = cota(v, ["p' = −5 cm"], LUZ_C); v.ponto('o', () => B.objeto()); v.ponto('i', () => B.imagem()); v.ponto('l', () => v3(X, Y + 1.05, 0)); return t => { po(t); B.poe(10 * k, min(1, fase(t, 8, .85) * 1.6)); a(X - 10 * k, X, Y - 1.25); b(X - 5 * k, X, Y - .72); }; };
/** Quanto mais curto o foco, mais dioptrias. */
const dioptria: Lugar = v => {
  chao(v, -3.15, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), X = 4.45, m = 3.4, L = [[1, '1 di', LUZ_A, .09], [.5, '2 di', LUZ_B, .15], [.25, '4 di', LUZ_C, .26]] as const, R = L.map(([, , c]) => raios(v, c, 10, .014)), y = (i: number) => -.35 - i * 1.08; L.forEach(([f, n, c, e], i) => { vidro(v, e, .02, .46, { em: [X, y(i), 0] }); v.malha(new THREE.SphereGeometry(.06, 20, 14), { cor: c, luz: 1.5, contorno: .5, borda: '#ffffff', relevo: 0 }, { em: [X + f * m, y(i), 0], ordem: 11 }); placar(v, [n], .26, c, 4)(0, v3(X + f * m, y(i) - .3, .1)); }); v.ponto('a', () => v3(X + m, y(0), 0)); v.ponto('b', () => v3(X + m * .5, y(1), 0)); v.ponto('c', () => v3(X + m * .25, y(2), 0));
  return t => { po(t); const k = min(1, fase(t, 7, .8) * 1.6); R.forEach((r, i) => r(paralelos(X, y(i), L[i][0] * m, 4, .34, 3.65, min(L[i][0] * m * 1.25, 8.3 - X)), k)); };
};
/** p' contra p: perto do foco a imagem dispara; longe, encosta em f. */
const curva: Lugar = v => { chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), g = grafico(v, { em: [4.4, -2.5, 0], w: 3.1, h: 2.35, T: 60, Y: [0, 60], nomes: ['p', "p'"], curvas: [{ f: p => min(60, 10 * p / (p - 10)), cor: LUZ_A, de: 12 }, { f: () => 10, cor: '#ffffff' }], marcas: [['10', 10, -5], ['20', 20, -5], ['30', 30, -5], ['60', 60, -5], ['10', -4, 10], ['20', -4, 20], ['60', -4, 60]] }); v.ponto('d', () => g.em(20, 0)); v.ponto('q', () => g.em(30, 0)); v.ponto('s', () => g.em(12.6, 0)); return t => { po(t); const u = fase(t, 11, .5); g.poe(12 + 48 * trecho(u, .02, .9)); }; };

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const lentesAnalitico: Mergulho = {
  id: 'summary-fisica-estudo-analitico-das-lentes-esfericas', materia: 'fisica', orgaos: ['vela'], nome: 'A conta e o desenho',
  atos: [
    { trilho: 'A conta', quando: 'Com a vela a 30 cm', onde: 'Lente de foco 10 cm', titulo: ['Duas equações.', 'Toda imagem.'], tom: 'ceu', lugar: gauss, dura: 8,
      texto: "Gauss: 1/f = 1/p + 1/p'. Com f = 10 e p = 30, 1/p' = 3/30 − 1/30 = 2/30, e p' = 15 cm. O tamanho vem do aumento: A = −p'/p = −15/30 = −½. O sinal de menos diz que ela está invertida; o ½, que tem metade da altura. O desenho dos raios chega ao mesmo lugar. Um confere o outro.",
      gancho: 'E se a conta der negativo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objeto', em: 'o', d: 4, nota: 'p é a distância dele até a lente. É sempre positiva aqui.' }, { t: 'Lente', em: 'l', d: 4, nota: 'Convergente: f positivo. É dela que se medem p e p′.' }, { t: 'Imagem', em: 'i', d: 4, nota: "p' positivo: do outro lado, real, projetável." }],
      previsao: { pergunta: "f = 10 cm e p = 20 cm. Então p' vale…", opcoes: ['20 cm', '10 cm'], certa: 0, porque: '1/10 − 1/20 = 1/20. Em 2f, a imagem sai em 2f, do mesmo tamanho.' } },
    { trilho: 'O negativo', quando: 'Com a vela a 5 cm', onde: 'Dentro do foco', titulo: ['O menos', 'também informa.'], tom: 'bancada', lugar: virtual, dura: 8,
      texto: "Agora p = 5, menor que f. 1/p' = 1/10 − 1/5 = −1/10, e p' = −10 cm. Não é erro de conta. O sinal avisa que a imagem é virtual, do mesmo lado da vela. O aumento é A = −(−10)/5 = +2: direita e com o dobro da altura. É a lupa. Nunca apague um menos: ele é metade da resposta.",
      gancho: 'E na lente que espalha?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objeto', em: 'o', d: 4, nota: 'Está a meio caminho entre o foco e a lente.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'A positivo: direita. Módulo 2: o dobro do tamanho.' }, { t: 'Lente', em: 'l', d: 4, nota: 'É a mesma de antes. Só a vela mudou de lugar.' }] },
    { trilho: 'O f negativo', quando: 'Com a vela a 10 cm', onde: 'Lente de foco −10 cm', titulo: ['Na divergente,', 'o menos entra antes.'], tom: 'tarde', lugar: negativa, dura: 8,
      texto: "Na divergente, f já entra negativo: −10 cm. Com p = 10, 1/p' = −1/10 − 1/10 = −2/10, e p' = −5 cm. O aumento é +½: direita e menor. Com f < 0 e p > 0, a conta sempre dá p' negativo. É a prova, em uma linha, de que essa lente nunca projeta imagem na parede.",
      gancho: 'Como o óptico diz isso?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objeto', em: 'o', d: 4, nota: 'A 10 cm, bem em cima do foco virtual da lente.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Mais perto da lente que o objeto, e sempre menor.' }, { t: 'Lente', em: 'l', d: 4, nota: 'Esqueceu o sinal do f? A resposta toda sai errada.' }] },
    { trilho: 'O grau', quando: 'Na receita do óculos', onde: 'Em três lentes', titulo: ['Foco curto,', 'grau alto.'], tom: 'campo', lugar: dioptria, dura: 7,
      texto: 'Vergência é o inverso do foco em metros: V = 1/f, em dioptrias, o grau da receita. Foco de 1 m, 1 di. De 50 cm, 2 di. De 25 cm, 4 di. Converta para metros antes: 1/50 não é o grau de nada. Positivo é convergente, negativo é divergente. Uma receita de −2,00 é uma lente de f = −50 cm.',
      gancho: 'E a imagem, para onde corre?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Foco a 1 m', em: 'a', d: 4, nota: 'Quase plana: desvia pouco, e o foco fica longe.' }, { t: 'A 50 cm', em: 'b', d: 4, nota: 'Metade da distância, o dobro da vergência.' }, { t: 'A 25 cm', em: 'c', d: 4, nota: 'Bem curva. Os raios se cruzam logo depois dela.' }],
      previsao: { pergunta: 'Uma lente de 5 di tem distância focal de…', opcoes: ['5 cm', '20 cm'], certa: 1, porque: '1/5 = 0,2 m, ou 20 cm.' } },
    { trilho: 'A curva', quando: 'De 12 a 60 cm', onde: 'No gráfico da lente', titulo: ['Perto de f, dispara.', 'Longe, encosta.'], tom: 'noite', lugar: curva, dura: 11,
      texto: "Para f = 10 cm, cada p dá um p'. Objeto a 12 cm: imagem a 60. A 20, também a 20. A 30, a 15. A 60, a 12. Quanto mais longe o objeto, mais perto de f a imagem fica, mas nunca chega antes dele. É por isso que a câmera, para focar uma montanha, quase não mexe a lente; para uma flor, mexe bastante.",
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Perto de f', em: 's', d: 4, nota: 'Um centímetro no objeto muda muito a imagem.' }, { t: 'Em 2f', em: 'd', d: 4, nota: "p = p' = 20 cm: é o único ponto de tamanho igual." }, { t: '30 e 15', em: 'q', d: 4, nota: 'A conta do primeiro ato. Trocar 30 por 15 também vale.' }] },
  ],
  fecho: "1/f = 1/p + 1/p' e A = −p'/p. O sinal conta metade da história: p' negativo é virtual, A negativo é invertida.",
};
