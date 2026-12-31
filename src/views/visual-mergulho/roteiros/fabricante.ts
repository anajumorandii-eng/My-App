import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota, LUZ_A, LUZ_B, paralelos, raios, tanque, vidro } from '../pecasOtica';

const { min, max } = Math;
const foco = (v: Vivo, x: number, y: number, cor: string) => v.malha(new THREE.SphereGeometry(.065, 20, 14), { cor, luz: 1.5, contorno: .5, borda: '#ffffff', relevo: 0 }, { em: [x, y, 0], ordem: 14 });
/** Duas lentes, uma acima da outra, com o mesmo feixe. */
const duas = (o: { X: number; f: [number, number]; e: [number, number]; cores?: [string, string]; t: [string, string]; chao: [string, string] }): Lugar => v => { chao(v, -3.1, ...o.chao); const po = poeira(v, 110, '#ffffff', .016), y = [-.45, -2.0], C = [LUZ_A, LUZ_B], R = C.map(c => raios(v, c, 14, .015)); y.forEach((h, i) => { vidro(v, o.e[i], .025, .68, { em: [o.X, h, 0] }, o.cores?.[i]); foco(v, o.X + o.f[i], h, C[i]); placar(v, [o.t[i]], .24, C[i], 9)(0, v3(o.X + o.f[i], h - .32, .1)); }); v.ponto('a', () => v3(o.X, y[0] + .66, 0)); v.ponto('b', () => v3(o.X, y[1] + .66, 0)); v.ponto('f', () => v3(o.X + o.f[1], y[1], 0)); return t => { po(t); const k = min(1, fase(t, 7, .8) * 1.6); R.forEach((r, i) => r(paralelos(o.X, y[i], o.f[i], 6, .5, 3.7, min(o.f[i] * 1.35, 8.3 - o.X)), k)); }; };

/** Biconvexa de vidro 1,5: o foco é igual ao raio de curvatura. */
const curvatura = duas({ X: 4.9, f: [2.7, 1.35], e: [.1, .2], t: ['R = 20 cm', 'R = 10 cm'], chao: ['#1f3a5a', '#132640'] });
/** Mesma forma, outro vidro: o índice maior encurta o foco. */
const material = duas({ X: 4.9, f: [2.55, 1.72], e: [.15, .15], cores: ['#a8dcff', '#ffd9a0'], t: ['n = 1,50', 'n = 1,74'], chao: ['#4c4038', '#30261f'] });
/** A água sobe, e o foco foge para quatro vezes mais longe. */
const agua: Lugar = v => {
  chao(v, -3.0, '#2a4a5a', '#142430'); const po = poeira(v, 110, '#d8f0ff', .018), X = 4.65, y = -1.25, A = tanque(v, 4.6, 2.2, 1.7, [5.95, -2.75, 0], .9, '#4aa0d8'); vidro(v, .2, .025, .72, { em: [X, y, 0] }); const R = raios(v, LUZ_A, 14, .016), F = foco(v, X, y, LUZ_A), T = placar(v, ['no ar: 10 cm', 'na água: 40 cm'], .28, '#ffffff', 9), H = 2.2 * .9, c = cota(v, [''], LUZ_A); let f = .85; v.ponto('l', () => v3(X, y + .72, 0)); v.ponto('f', () => v3(X + f, y, 0)); v.ponto('t', () => v3(7.7, -2.75 + max(.1, A.scale.y), 0)); 
  return t => { po(t); const u = fase(t, 11, .62), k = trecho(u, .3, .5) - trecho(u, .88, 1); A.scale.y = .02 + H * k; f = .85 / (1 - .75 * k); F.position.x = X + f; R(paralelos(X, y, f, 6, .55, 3.72, min(f * 1.3, 8.2 - X))); c(X, X + f, y - .85); T(k > .5 ? 1 : 0, v3(5.9, -2.95, .95)); };
};
/** No óleo de mesmo índice, a lente some e a luz passa reto. */
const some: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), X = 5.5, y = -1.35, R0 = .95, A = tanque(v, 4.2, 2.2, 1.7, [5.8, -2.75, 0], .61, '#e8c860'), top = A.topo, corte = { value: top }, e = (r: number) => .24 - .2 * (r / R0) ** 2, P: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) P.push(new THREE.Vector2(R0 * i / 24, -e(R0 * i / 24))); for (let i = 24; i >= 0; i--) P.push(new THREE.Vector2(R0 * i / 24, e(R0 * i / 24))); v.malha(new THREE.LatheGeometry(P, 80).rotateZ(Math.PI / 2), { cor: '#a8dcff', opaco: .3, denso: true, contorno: 1.3, borda: '#ffffff', lustro: 1.8, relevo: 0, uniforms: { corte }, cabeca: 'uniform float corte;', pinta: `if (vP.y + ${y.toFixed(3)} < corte) alfa *= .12;` }, { em: [X, y, 0], ordem: 10 }); const S = raios(v, LUZ_A, 6, .017), B = raios(v, LUZ_B, 6, .017), f = 1.7; v.ponto('c', () => v3(X, y + R0, 0)); v.ponto('b', () => v3(X + .2, y - .62, 0)); v.ponto('o', () => v3(7.6, top, .3));
  return t => { po(t); const k = min(1, fase(t, 7, .8) * 1.6); S([.42, .68].map(h => { const a = v3(X, y + h, 0), m = -(h - .1) / f, x1 = X + (h - (top - y) - .02) / -m; return [v3(3.75, y + h, 0), a, v3(min(x1, 7.85), y + h + m * (min(x1, 7.85) - X), 0)]; }), k); B([-.12, -.45, -.78].map(h => [v3(3.75, y + h, 0), v3(X, y + h, 0), v3(7.85, y + h, 0)]), k); };
};
/** Encoste duas lentes: os graus se somam, os focos não. */
const juntas: Lugar = v => {
  chao(v, -3.0, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), X = 4.75, y = -1.15, m = 6.4 ; vidro(v, .12, .02, .75, { em: [X - .13, y, 0] }); const b = vidro(v, .17, .02, .75, { em: [X + .16, y, 0] }, '#ffd0e8'), R = raios(v, LUZ_A, 14, .016), F = foco(v, X, y, LUZ_A), T = placar(v, ['2 di: f = 50 cm', '2 + 3 = 5 di: f = 20 cm'], .28, '#ffffff', 12), c = cota(v, [''], LUZ_A); let f = 1.28; v.ponto('a', () => v3(X - .16, y + .75, 0)); v.ponto('b', () => v3(b.position.x + .1, b.position.y + .55, .3)); v.ponto('f', () => v3(X + f, y, 0));
  return t => { po(t); const u = fase(t, 10, .7), k = trecho(u, .3, .5) - trecho(u, .88, 1); b.position.y = y + 1.9 * (1 - k); f = m / (2 + 3 * k); F.position.x = X + f; R(paralelos(X, y, f, 6, .55, 3.7, min(f * 1.35, 8.3 - X))); c(X, X + f, y - .9); T(k > .5 ? 1 : 0, v3(5.8, -2.6, .6)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const fabricante: Mergulho = {
  id: 'summary-fisica-equacao-do-fabricante-de-lentes-e-associacao-de-lentes', materia: 'fisica', nome: 'Como se faz um foco',
  atos: [
    { trilho: 'A curvatura', quando: 'No torno do fabricante', onde: 'Com o mesmo vidro', titulo: ['Mais barriga,', 'foco mais perto.'], tom: 'ceu', lugar: curvatura, dura: 7,
      texto: 'O fabricante escolhe a curva das duas faces. Para uma biconvexa de faces iguais, no ar, 1/f = (n − 1)·2/R. Com vidro de n = 1,5, a conta fica bonita: f = R. Raio de 20 cm, foco a 20 cm; raio de 10, foco a 10. Mais curva, mais desvio. Uma face plana tem raio infinito e não contribui nada.',
      gancho: 'E se eu trocar o vidro?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Pouco curva', em: 'a', d: 4, nota: 'Raio grande: a luz quase não muda de rumo.' }, { t: 'Muito curva', em: 'b', d: 4, nota: 'Raio pequeno: cada face desvia o dobro da outra.' }, { t: 'Foco', em: 'f', d: 4, nota: 'Metade do raio, metade da distância focal.' }] },
    { trilho: 'O material', quando: 'Com o mesmo molde', onde: 'Em dois vidros', titulo: ['Mesma forma.', 'Outro foco.'], tom: 'bancada', lugar: material, dura: 7,
      texto: 'O outro fator é n − 1: quanto o material freia a luz além do ar. De 1,50 para 1,74, ele passa de 0,50 para 0,74, e o foco encurta um terço. Ou o contrário: para o mesmo grau, a lente pode ser menos curva. É por isso que quem tem grau alto paga por lente de alto índice: ela sai mais fina.',
      gancho: 'E fora do ar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vidro comum', em: 'a', d: 4, nota: 'A luz anda nele a 200 mil quilômetros por segundo.' }, { t: 'Alto índice', em: 'b', d: 4, nota: 'Freia mais a luz, com a mesma curvatura nas faces.' }, { t: 'Foco', em: 'f', d: 4, nota: '0,50 dividido por 0,74: 68% da distância de cima.' }],
      previsao: { pergunta: 'A mesma lente de vidro, dentro da água, fica…', opcoes: ['mais fraca', 'mais forte'], certa: 0, porque: 'O índice da água é mais próximo do índice do vidro: sobra menos desvio.' } },
    { trilho: 'Na água', quando: 'Ao encher o tanque', onde: 'Com a lente parada', titulo: ['O vidro é o mesmo.', 'O foco fugiu.'], tom: 'campo', lugar: agua, dura: 11,
      texto: 'Vale a razão entre os índices: n da lente sobre n do meio. No ar, 1,5 − 1 = 0,5. Na água, 1,5/1,33 − 1 = 0,125: quatro vezes menos. O foco vai de 10 para 40 cm. Foi por isso que você viu tudo borrado de olhos abertos na piscina: a córnea quase deixa de ser lente. A máscara devolve o ar.',
      gancho: 'E se os índices empatarem?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Lente', em: 'l', d: 4, nota: 'Não mudou de forma nem de vidro. Mudou a vizinhança.' }, { t: 'Foco', em: 'f', d: 4, nota: 'Quatro vezes mais longe quando a água cobre a lente.' }, { t: 'Água', em: 't', d: 4, nota: 'Índice 1,33: mais perto do vidro do que o ar.' }] },
    { trilho: 'O sumiço', quando: 'Até a metade', onde: 'Num óleo de índice 1,5', titulo: ['Empatou o índice,', 'sumiu a lente.'], tom: 'noite', lugar: some, dura: 7,
      texto: 'Neste óleo a luz anda tão depressa quanto no vidro. Razão 1, menos 1, zero: nenhum desvio. O foco vai para o infinito, e a parte mergulhada some, porque sem desvio e sem reflexo não há o que ver. Num líquido de índice maior ainda, a conta fica negativa: a lente de meio grosso passa a divergir.',
      gancho: 'E com duas lentes coladas?', planos: plano, retrato: .5,
      rotulos: [{ t: 'No ar', em: 'c', d: 4, nota: 'Aqui a lente ainda desvia, e por isso aparece.' }, { t: 'No óleo', em: 'b', d: 4, nota: 'A luz atravessa em linha reta, como se fosse só óleo.' }, { t: 'Óleo', em: 'o', d: 4, nota: 'O mesmo truque esconde um bastão de vidro no copo.' }] },
    { trilho: 'As juntas', quando: 'Ao encostar a segunda', onde: 'Numa mesma armação', titulo: ['Somam-se os graus.', 'Nunca os focos.'], tom: 'tarde', lugar: juntas, dura: 10,
      texto: 'Encoste uma lente de 2 di numa de 3 di. O conjunto tem 5 di: V = V₁ + V₂. O foco sai de 50 cm e vai para 20. Somar 50 com 33 daria um absurdo. Com sinais vale igual: +5 com −2 dá +3. É o que se faz no consultório, trocando lentes na sua frente até a letra ficar nítida.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: '2 dioptrias', em: 'a', d: 4, nota: 'Sozinha, junta os raios a meio metro dela.' }, { t: '3 dioptrias', em: 'b', d: 4, nota: 'Encostada: a regra só vale sem espaço entre elas.' }, { t: 'Foco', em: 'f', d: 4, nota: '1/5 de metro: 20 cm. Mais curto que o das duas.' }],
      previsao: { pergunta: 'Uma lente de +4 di colada numa de −4 di funciona como…', opcoes: ['um vidro plano', 'uma lente de 8 di'], certa: 0, porque: '4 − 4 = 0 di: o que uma junta, a outra espalha.' } },
  ],
  fecho: 'O foco depende da curva, do material e do meio em volta: 1/f = (n/n₀ − 1)·(1/R₁ + 1/R₂). Encostadas, as lentes somam graus.',
};
