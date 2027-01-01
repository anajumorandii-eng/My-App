import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { objeto } from '../pecasOnda';
import { tanque } from '../pecasOtica';
import { caixa, entre3, facesDoPrisma, palco, solido } from '../pecasEspaco';
import { TA, TB, TC, TD, poligono, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const abreFecha = (t: number, T: number, f: number) => { const u = fase(t, T, f); return trecho(u, .12, .42) - trecho(u, .86, .98); };

const cubinhos: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), { g, fora } = palco(v, [5.9, -2.35, 0]), e = .56, n = [4, 3, 2], K = solido(v, facesDoPrisma(4), '#ffffff', { opaco: .07, fio: .018, pai: g }), q = new THREE.Object3D(), M = v.muitas(new THREE.BoxGeometry(.92 * e, .92 * e, .92 * e), { cor: '#ffffff', luz: .15, contorno: .7, borda: '#ffffff', lustro: .8, relevo: .02 }, 24, (i, _, c) => { c.set([TA, TB, TC][floor(i / 8)]); }, { pai: g }), T = placar(v, ['4 × 2 = 8', '8 × 2 camadas = 16', '8 × 3 camadas = 24'], .32, '#ffffff', 12), C = caixa(n[0] * e, n[1] * e, n[2] * e); K(C); v.ponto('a', () => fora(entre3(C[0], C[1]))); v.ponto('b', () => fora(entre3(C[1], C[2]))); v.ponto('c', () => fora(entre3(C[0], C[4], .8)));
  return t => { po(t); g.rotation.y = -.45 + .12 * sin(t * .3); const u = fase(t, 12, .15), k = min(24, 27 * trecho(u, .02, .8)) * (1 - trecho(u, .97, 1)); for (let i = 0; i < 24; i++) { const s = trecho(k - i, 0, 1); q.position.set((i % 4 - 1.5) * e, (floor(i / 8) + .5) * e + (1 - s) * .9, (.5 - floor(i % 8 / 4)) * e); q.scale.setScalar(Math.max(1e-4, s)); q.updateMatrix(); M.setMatrixAt(i, q.matrix); } M.instanceMatrix.needsUpdate = true; T(Math.max(0, min(2, Math.ceil(k / 8 - .01) - 1)), v3(5.9, -2.85, 1)); };
};
const abre: Lugar = v => {
  chao(v, -3.4, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), { g, fora, G } = palco(v, [5.35, -1.75, 0], .3), a = 1.3, b = .78, c = .98, cores = [TA, TA, TB, TB, TC, TC], F = cores.map(k => solido(v, [[0, 1, 2, 3]], k, { opaco: .68, pai: g, fio: .016 })), T = placar(v, ['três pares de faces iguais'], .28, '#ffffff', 14); let m = v3(), r = v3(), s = v3(); v.ponto('f', () => fora(m)); v.ponto('l', () => fora(r)); v.ponto('t', () => fora(s));
  return t => { po(t); const k = abreFecha(t, 11, .2), h = (1 - k) * PI / 2, [C, S] = [cos(h), sin(h)], x = -a / 2, y = -c / 2, w = b * C, z = -b * S; G.rotation.x = .3 * (1 - k) + .04; g.rotation.y = -.55 * (1 - k); const q = (p: readonly (readonly number[])[]) => p.map(e => v3(e[0], e[1], e[2])), fx = x + a + w + a * cos(2 * h), fz = z - a * sin(2 * h);
    const L = [q([[x, y, 0], [x + a, y, 0], [x + a, y + c, 0], [x, y + c, 0]]), q([[x + a + w, y, z], [fx, y, fz], [fx, y + c, fz], [x + a + w, y + c, z]]), q([[x + a, y, 0], [x + a + w, y, z], [x + a + w, y + c, z], [x + a, y + c, 0]]), q([[x - w, y, z], [x, y, 0], [x, y + c, 0], [x - w, y + c, z]]), q([[x, y + c, 0], [x + a, y + c, 0], [x + a, y + c + w, z], [x, y + c + w, z]]), q([[x, y - w, z], [x + a, y - w, z], [x + a, y, 0], [x, y, 0]])];
    L.forEach((l, i) => F[i](l)); m = entre3(L[0][0], L[0][2]); r = entre3(L[2][0], L[2][2]); s = entre3(L[4][0], L[4][2]); T(0, v3(5.9, -3.02, .5)); };
};
const diagonal: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), { g, fora, leva } = palco(v, [5.95, -1.95, 0]), e = .265, C = caixa(12 * e, 4 * e, 3 * e), K = solido(v, facesDoPrisma(4), '#9fb0ff', { opaco: .12, fio: .013, pai: g }), D = leva(varetas(v, 1, TB, .035)), P = leva(varetas(v, 1, TC, .04)), A = leva(varetas(v, 1, TA, .035)), F = solido(v, [[0, 1, 2]], TC, { opaco: .35, fio: 0, pai: g }), T = placar(v, ['3² + 4² = 5²', '5² + 12² = 13²'], .34, '#ffffff', 9); K(C); const a = C[3], b = C[4], o = C[5]; v.ponto('d', () => fora(entre3(a, b))); v.ponto('c', () => fora(entre3(b, o, .75))); v.ponto('p', () => fora(entre3(a, o, .55)));
  return t => { po(t); g.rotation.y = .5 + .2 * sin(t * .3); const u = fase(t, 10, .1), k = trecho(u, .05, .25), j = trecho(u, .45, .7), z = 1 - trecho(u, .97, 1); D(0, a, entre3(a, b, Math.max(.01, k * z))); A(0, b, o, j > .01 && z > .5 ? 1 : 0); P(0, a, entre3(a, o, Math.max(.01, j)), j > .01 && z > .5 ? 1 : 0); F([a, b, o], j > .97 && z > .5); T(j > .4 && z > .5 ? 1 : 0, v3(5.9, -2.79, 1.6)); };
};
const identidade: Lugar = v => {
  const po = poeira(v, 120, '#ffffff', .014), n = [3, 4, 12], e = 2.6 / 19, x = 4.6, y = -2.5, p = [0, 3, 7], F = n.flatMap((a, i) => n.map((b, j) => { const f = poligono(v, 4, i === j ? TA : [TB, TC, TD][i + j - 1], { opaco: .6, fio: .014 }), X = x + p[i] * e, Y = y + p[j] * e, L: P2[] = [[X, Y], [X + a * e, Y], [X + a * e, Y + b * e], [X, Y + b * e]]; f(L); return { f, z: i === j }; })), T = placar(v, ['quadrados: 9 + 16 + 144 = 169', 'pares: 2 × (12 + 36 + 48) = 192', 'tudo: 361, que é 19²'], .28, '#ffffff', 16); v.ponto('q', () => v3(x + 13 * e, y + 17 * e, .1)); v.ponto('p', () => v3(x + 13 * e, y + 5 * e, .1)); v.ponto('s', () => v3(x, y + 16 * e, .1));
  return t => { po(t); const i = floor(fase(t, 12, .1) * 3); F.forEach(({ f, z }) => { const on = i === 2 || z === (i === 0); f.M.visible = on; }); T(i, v3(5.9, -2.95, .3)); };
};
const aquario: Lugar = v => {
  chao(v, -2.85, '#4a3a2c', '#30261f'); const po = poeira(v, 80, '#dff2ff', .016), x = 5.9, y = -2.8, W = 3.1, H = 2.0, D = 1.5, n = .5, A = tanque(v, W, H, D, [x, y, 0], n), P = objeto(v, 'pedra-musgo', 1.35, [x, 0, 0], .4), yo = P.position.y, L = varetas(v, 2, TA, .018), T = placar(v, ['água parada', 'subiu: esse é o volume da pedra'], .27, '#ffffff', 17); let s = 0; v.ponto('p', () => v3(x, y + .5 + (1 - s) * 2.1, .2)); v.ponto('n', () => v3(x + W / 2 - .3, y + H * (n + .1 * s), D / 2)); v.ponto('b', () => v3(x - W / 2 + .5, y + .1, D / 2));
  return t => { po(t); const u = fase(t, 10, .3); s = trecho(u, .1, .42) - trecho(u, .88, 1); P.position.y = yo + y + (1 - s) * 2.15 + .02; const dentro = trecho(s, .3, .95); A.scale.y = H * (n + .1 * dentro); L(0, v3(x - W / 2, y + .02 + H * n, D / 2 + .02), v3(x + W / 2, y + .02 + H * n, D / 2 + .02)); L(1, v3(x - W / 2, y + .02 + A.scale.y, D / 2 + .02), v3(x + W / 2, y + .02 + A.scale.y, D / 2 + .02), dentro > .05 ? 1 : 0); T(dentro > .9 ? 1 : 0, v3(x, -2.67, 1.6)); };
};

export const cubosBlocos: Mergulho = {
  id: 'summary-matematica-cubos-e-paralelepipedos', materia: 'matematica', orgaos: ['pedra-musgo'], nome: 'Dentro do bloco',
  atos: [
    { trilho: 'Os cubinhos', quando: 'Ao encher a caixa', onde: 'Camada por camada', titulo: ['Uma camada.', 'Quantas camadas?'], tom: 'bancada', lugar: cubinhos, dura: 12, planos: plano, retrato: .5,
      texto: 'Volume é contagem: quantos cubos de lado 1 cabem. No fundo, 4 por 2: oito. São três camadas: 24. Daí V = a·b·c, sem mistério. Se as três medidas são iguais, V = L³, e por isso se diz "ao cubo". Se uma caixa tem medidas diferentes, não use L³: multiplique as três.',
      gancho: 'E para embrulhar?', rotulos: [{ t: 'Comprimento', em: 'a', d: 4, nota: 'Quatro cubinhos enfileirados nesta direção.' }, { t: 'Largura', em: 'b', d: 4, nota: 'Duas fileiras: a primeira camada tem oito cubos.' }, { t: 'Altura', em: 'c', d: 4, nota: 'São três camadas iguais, uma sobre a outra.' }] },
    { trilho: 'A caixa aberta', quando: 'Ao desdobrar o papelão', onde: 'Face por face', titulo: ['Abra a caixa.', 'Conte os pares.'], tom: 'ceu', lugar: abre, dura: 11, planos: plano, retrato: .5,
      texto: 'Desdobrada, a caixa mostra seis retângulos em três pares de mesma cor: frente e fundo, os dois lados, tampa e base. A área total é 2(ab + ac + bc). O 2 vem dos pares; esquecê-lo dá metade do papelão. No cubo, são seis quadrados iguais: 6L². Caixa sem tampa? Tire uma face, e só uma.',
      gancho: 'E a maior vareta que cabe?', rotulos: [{ t: 'Frente', em: 'f', d: 4, nota: 'Igual à face do fundo, que aparece na ponta.' }, { t: 'Lado', em: 'l', d: 4, nota: 'Há outro igual, do lado esquerdo da frente.' }, { t: 'Tampa', em: 't', d: 4, nota: 'Tem o mesmo tamanho da base, logo abaixo.' }],
      previsao: { pergunta: 'Um cubo tem área total de 54 cm². O volume é…', opcoes: ['27 cm³', '9 cm³'], certa: 0, porque: '54/6 = 9 por face, então L = 3 e V = 3³ = 27 cm³.' } },
    { trilho: 'As diagonais', quando: 'De canto a canto', onde: 'Num bloco de 3, 4 e 12', titulo: ['Pitágoras na face.', 'E de novo por dentro.'], tom: 'noite', lugar: diagonal, dura: 10, planos: plano, retrato: .5,
      texto: 'Na face de 3 por 4, a diagonal é 5. Agora ela é cateto de outro triângulo, que atravessa o bloco: com 12 de comprimento, a diagonal principal é 13. Dois Pitágoras seguidos: D = √(a² + b² + c²). No cubo, face dá L√2 e dentro dá L√3. Leia se a vareta está deitada na face ou cruza o interior.',
      gancho: 'E sem saber as medidas?', rotulos: [{ t: 'Diagonal da face', em: 'd', d: 4, nota: 'Usa só duas medidas: raiz de 9 mais 16 dá 5.' }, { t: 'Comprimento', em: 'c', d: 4, nota: 'O outro cateto: 12, em 90 graus com a face.' }, { t: 'Principal', em: 'p', d: 4, nota: 'Usa as três medidas: a maior vareta que cabe.' }] },
    { trilho: 'O atalho', quando: 'Ao juntar as pistas', onde: 'Num quadrado de lado 19', titulo: ['Diagonal e área', 'dão a soma.'], tom: 'aurora', lugar: identidade, dura: 12, planos: plano, retrato: .5,
      texto: 'Um quadrado de lado a + b + c se reparte em nove. Os três dourados somam a² + b² + c², que é D². Os seis restantes, em pares, somam a área total. Então (a + b + c)² = D² + área. Com D = 13 e área 192: 169 + 192 = 361, e a soma é 19. Não foi preciso descobrir 3, 4 e 12.',
      gancho: 'E um objeto sem forma?', rotulos: [{ t: 'Dourados', em: 'q', d: 4, nota: 'O quadrado de cada medida: juntos, valem D².' }, { t: 'Pares', em: 'p', d: 4, nota: 'Cada produto aparece duas vezes, como nas faces.' }, { t: 'Lado 19', em: 's', d: 4, nota: 'É a soma das três medidas do bloco: 3 + 4 + 12.' }] },
    { trilho: 'O aquário', quando: 'Ao mergulhar a pedra', onde: 'Num tanque com água', titulo: ['A água sobe.', 'A pedra se mede.'], tom: 'tarde', lugar: aquario, dura: 10, planos: plano, retrato: .5,
      texto: 'A pedra não tem fórmula, mas empurra a água. O que sobe é um bloco: a base do aquário vezes a subida. Com base de 50 por 40 cm e subida de 3 cm, são 6.000 cm³, ou 6 litros. Guarde a ponte: 1 litro é 1 dm³, mil cm³; 1 m³ são mil litros. Só vale com a pedra toda coberta e sem transbordar.',
      gancho: '', rotulos: [{ t: 'Pedra', em: 'p', d: 4, nota: 'Ocupa o lugar da água, que só pode subir.' }, { t: 'Nível', em: 'n', d: 4, nota: 'A diferença entre as duas linhas é a subida.' }, { t: 'Base', em: 'b', d: 4, nota: 'A área do fundo, que multiplica a subida.' }],
      previsao: { pergunta: 'Base de 2.000 cm². Um objeto faz a água subir 5 cm. Seu volume é…', opcoes: ['10 litros', '1 litro'], certa: 0, porque: '2.000 × 5 = 10.000 cm³ = 10 litros.' } },
  ],
  fecho: 'Volume é a·b·c; área, 2(ab + ac + bc); diagonal, √(a² + b² + c²). Água que sobe mede qualquer forma: base vezes subida.',
};
