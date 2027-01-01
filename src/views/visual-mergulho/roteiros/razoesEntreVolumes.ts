import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { fantasmas, placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { aro, caixa, facesDoPrisma, palco, solido, torno } from '../pecasEspaco';
import { TA, TB, TC, varetas } from '../pecasPlana';
import { abreFecha } from './cubosBlocos';

const { PI, sin, floor, sqrt } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const LUZ = { luz: .2, contorno: .7, borda: '#ffffff', lustro: .9, relevo: 0 };

const ovos: Lugar = v => {
  chao(v, -2.9, '#8a7040', '#6a5228'); const po = poeira(v, 80, '#fff0d0', .016), L = .78, G = v.grupoVazio({ em: [4.55, 0, 0], gira: [0, .4, 0] }); criatura(v, 'ovo-inteiro', L * 3, { pai: G }, { contorno: .4, lustro: .7 }); encosta(G, -2.88); const b = new THREE.Box3().setFromObject(G), a = b.max.y - b.min.y, w = b.max.x - b.min.x, F = fantasmas(v, 'ovo-inteiro', L, 27, '#e8c8a0', .96), T = placar(v, ['3 vezes o comprimento: 27 vezes o volume'], .27, '#ffffff', 22), dx = w / 3 * 1.06, dy = a / 3 * .98; v.ponto('g', () => v3(4.55, -2.88 + a, 0)); v.ponto('p', () => v3(7.15, -2.88 + a, 0));
  return t => { po(t); const k = fase(t, 9, .6) * 36; for (let i = 0; i < 27; i++) { const s = trecho(k - i, 0, 1); F(i, v3(7.1 + (i % 3 - 1) * dx, -2.88 + floor(i / 9) * dy + (1 - s) * .5, (floor(i % 9 / 3) - 1) * -dx), s); } T(0, v3(5.7, -2.75, 2)); };
};
const taca: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), { g, fora } = palco(v, [5.9, -2.45, 0], .2), R = 1.25, H = 2.2, C = torno(v, [[0, 0], [R, H]], '#dff2ff', { opaco: .12, pai: g }), W = v.malha(new THREE.ConeGeometry(R * .97, H * .97, 90).rotateX(PI).translate(0, H * .485, 0), { cor: '#ff9a5a', opaco: .68, denso: true, luz: .3, contorno: .5, borda: '#ffe8d0', lustro: 1.2, relevo: 0 }, { pai: g, ordem: 3 }), X = [.5, .63, .794, 1], T = placar(v, ['altura 50%: volume 12,5%', 'altura 63%: volume 25%', 'altura 79%: volume 50%', 'altura 100%: cheia'], .32, '#ffffff', 13); C(1); aro(v, R, '#ffffff', g, [0, H, 0]); aro(v, R / 2, TA, g, [0, H / 2, 0], .012); let k = .5; v.ponto('m', () => fora(v3(-R / 2, H / 2, 0))); v.ponto('n', () => fora(v3(R * k * .6, H * k, .2))); v.ponto('b', () => fora(v3(0, H, 0)));
  return t => { po(t); const u = fase(t, 16, .7) * 4, i = floor(u), e = trecho(u % 1, .78, 1); k = mistura(X[i], X[(i + 1) % 4], e); W.scale.setScalar(k); T(e > .5 ? (i + 1) % 4 : i, v3(5.9, -2.8, 1.6)); };
};
const fatias: Lugar = v => {
  chao(v, -3.45, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), { g, fora } = palco(v, [5.7, -2.3, 0], .3), R = 1.2, h = .68, K = [TC, TB, TA], P = [0, 1, 2].map(i => { const p = v.grupoVazio({ pai: g }), a = R * (3 - i) / 3, b = R * (2 - i) / 3; torno(v, i === 2 ? [[0, 0], [a, 0], [0, h]] : [[0, 0], [a, 0], [b, h], [0, h]], K[i], { opaco: .58, pai: p })(1); aro(v, a, '#ffffff', p, [0, 0, 0], .014); if (i < 2) aro(v, b, '#ffffff', p, [0, h, 0], .012); return p; }), T = ['19', '7', '1'].map((s, i) => { const p = placar(v, [s], .42, K[i], 2); return () => p(0, fora(v3(0, P[i].position.y + h / 2, 0)).add(v3(1.75, 0, 0))); }), U = placar(v, ['1 + 7 + 19 = 27'], .32, '#ffffff', 9); 'abc'.split('').forEach((c, i) => v.ponto(c, () => fora(v3(-R * (2.5 - i) / 3 * .8, P[i].position.y + h * .6, .3))));
  return t => { po(t); const k = abreFecha(t, 10, .3); P.forEach((p, i) => { p.position.y = i * (h + .17 * k); }); T.forEach(f => f()); U(0, v3(5.9, -3.12, .9)); };
};
const esferas: Lugar = v => {
  chao(v, -3.1, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), { g, fora, leva } = palco(v, [5.9, -1.35, 0], .32), l = 1.6, C = caixa(l, l, l, [0, -l / 2, 0]), K = solido(v, facesDoPrisma(4), TB, { opaco: .1, fio: .022, pai: g }), D = leva(varetas(v, 2, TC, .03)), E = [l / 2, l / 2 * sqrt(3)].map((r, i) => v.malha(new THREE.SphereGeometry(r, 80, 60), { cor: [TA, '#b8a8ff'][i], opaco: [.75, .14][i], denso: !i, ...LUZ, contorno: i ? 1.2 : .6 }, { pai: g, ordem: i ? 12 : 3 })), T = placar(v, ['dentro: raio l/2', 'fora: raio l√3/2', 'volumes: 1 para 5,2'], .32, '#ffffff', 11); K(C); v.ponto('d', () => fora(v3(0, 0, l / 2))); v.ponto('f', () => fora(v3(-l * .6, l * .62, 0))); v.ponto('v', () => fora(C[5]));
  return t => { po(t); g.rotation.y = .55 + .15 * sin(t * .3); const i = floor(fase(t, 12, .0) * 3); E[0].visible = i !== 1; E[1].visible = i !== 0; D(0, v3(), v3(0, 0, l / 2), i === 0 ? 1 : 0); D(1, v3(), C[5], i === 1 ? 1 : 0); T(i, v3(5.9, -2.9, 1.6)); };
};
const casca: Lugar = v => {
  chao(v, -3.4, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), e = .42, X = [3.95, 5.05, 7.1], n = [1, 2, 4], S = n.map((k, i) => { const { g, fora } = palco(v, [X[i], -2.1, 0], .3); v.muitas(new THREE.BoxGeometry(e * .94, e * .94, e * .94), { cor: [TA, TB, TC][i], ...LUZ }, k ** 3, (j, o) => o.position.set((j % k - (k - 1) / 2) * e, (floor(j / k) % k + .5) * e, (floor(j / k / k) - (k - 1) / 2) * e), { pai: g }); return { g, fora }; }), T = ['6', '3', '1,5'].map((s, i) => { const p = placar(v, [s], .36, [TA, TB, TC][i], 3); return () => p(0, v3(X[i], -2.82, .9)); }), U = placar(v, ['área/volume'], .28, '#ffffff', 8); S.forEach((s, i) => v.ponto('abc'[i], () => s.fora(v3(0, n[i] * e, 0))));
  return t => { po(t); S.forEach(s => { s.g.rotation.y = .5 + .2 * sin(t * .35); }); T.forEach(f => f()); U(0, v3(5.5, -3.1, 1.4)); };
};

export const razoesEntreVolumes: Mergulho = {
  id: 'summary-matematica-razoes-entre-volumes-de-solidos', materia: 'matematica', orgaos: ['ovo-inteiro'], nome: 'Crescer ao cubo',
  atos: [
    { trilho: 'Os ovos', quando: 'Ao triplicar o tamanho', onde: 'Num ninho', titulo: ['Três vezes maior.', 'Vinte e sete ovos.'], tom: 'tarde', lugar: ovos, dura: 9, planos: plano, retrato: .5,
      texto: 'O ovo grande tem o triplo do comprimento, da largura e da altura. Três por três por três: 27 pequenos no lugar de um. Volume cresce com k³. O ovo de avestruz, com quase o triplo do de galinha em comprimento, pesa mais de vinte deles. Quem responde "três vezes" olhou só uma das três direções.',
      gancho: 'E um copo pela metade?', rotulos: [{ t: 'Grande', em: 'g', d: 4, nota: 'Mesma forma, com todas as medidas vezes três.' }, { t: 'Os pequenos', em: 'p', d: 4, nota: 'Três camadas de nove: juntos, o mesmo volume.' }] },
    { trilho: 'A taça', quando: 'Ao servir o suco', onde: 'Numa taça em cone', titulo: ['Metade da altura.', 'Um oitavo do suco.'], tom: 'ceu', lugar: taca, dura: 16, planos: plano, retrato: .5,
      texto: 'O suco forma um cone igual à taça, só que menor. Na metade da altura, a razão é 1/2, e o volume, 1/8: 12,5%. Para ter metade do suco, ele precisa chegar a 79% da altura, porque 0,79³ dá perto de 0,5. Numa taça em cone, o que falta em cima é quase tudo. Num copo reto, a metade é metade.',
      gancho: 'E se eu cortar em fatias?', rotulos: [{ t: 'Meia altura', em: 'm', d: 4, nota: 'Abaixo desta linha cabe só um oitavo da taça.' }, { t: 'Nível', em: 'n', d: 4, nota: 'O suco é sempre semelhante à taça inteira.' }, { t: 'Boca', em: 'b', d: 4, nota: 'A parte larga: perto dela, cada dedo conta muito.' }],
      previsao: { pergunta: 'Um cone de 64 cm³ tem água até 1/4 da altura, a partir da ponta. Há…', opcoes: ['16 cm³', '1 cm³'], certa: 1, porque: '(1/4)³ = 1/64. De 64 cm³, resta 1 cm³.' } },
    { trilho: 'As fatias', quando: 'Ao cortar em três', onde: 'Com alturas iguais', titulo: ['Alturas iguais.', 'Volumes, não.'], tom: 'noite', lugar: fatias, dura: 10, planos: plano, retrato: .5,
      texto: 'Divida a altura do cone em três partes iguais. Até o primeiro corte, 1³ = 1. Até o segundo, 2³ = 8. Até a base, 27. Agora desconte: 1, depois 8 − 1 = 7, depois 27 − 8 = 19. A fatia de baixo tem mais que as outras duas somadas. Compare sempre desde a ponta, e só no fim subtraia.',
      gancho: 'E com esferas?', rotulos: [{ t: 'De baixo', em: 'a', d: 4, nota: 'Vale 27 menos 8: dezenove partes do volume.' }, { t: 'Do meio', em: 'b', d: 4, nota: 'É 8 menos 1: sete partes. Um tronco de cone.' }, { t: 'Ponta', em: 'c', d: 4, nota: 'A única que é um cone inteiro: vale uma parte.' }] },
    { trilho: 'As esferas', quando: 'Por dentro e por fora', onde: 'No mesmo cubo', titulo: ['Uma toca as faces.', 'Outra, os cantos.'], tom: 'campo', lugar: esferas, dura: 12, planos: plano, retrato: .5,
      texto: 'A esfera de dentro encosta no meio das faces: raio l/2. A de fora passa pelos cantos: raio igual à metade da diagonal, l√3/2. A razão entre os raios é √3. Entre os volumes, (√3)³ = 3√3, perto de 5,2. Todas as esferas são semelhantes: basta comparar os raios e elevar ao cubo.',
      gancho: 'E para que serve na vida?', rotulos: [{ t: 'Inscrita', em: 'd', d: 4, nota: 'Diâmetro igual à aresta: toca as seis faces.' }, { t: 'Circunscrita', em: 'f', d: 4, nota: 'Diâmetro igual à diagonal do cubo: toca oito cantos.' }, { t: 'Canto', em: 'v', d: 4, nota: 'É um ponto comum ao cubo e à esfera de fora.' }] },
    { trilho: 'A pele', quando: 'Ao crescer', onde: 'Do pequeno ao grande', titulo: ['O volume dispara.', 'A pele não alcança.'], tom: 'aurora', lugar: casca, dura: 14, planos: plano, retrato: .5,
      texto: 'Cubos de aresta 1, 2 e 4. A área vai de 6 a 24 e a 96; o volume, de 1 a 8 e a 64. Divida: 6, 3 e 1,5. Quem cresce fica com menos pele para cada pedaço de dentro. Por isso o camundongo perde calor depressa e o elefante, devagar; e a célula se divide antes de ficar grande. Área é k²; volume, k³.',
      gancho: '', rotulos: [{ t: 'Aresta 1', em: 'a', d: 4, nota: 'São seis faces para um só cubinho de volume.' }, { t: 'Aresta 2', em: 'b', d: 4, nota: 'Área 24 e volume 8: a razão caiu pela metade.' }, { t: 'Aresta 4', em: 'c', d: 4, nota: 'Área 96 e volume 64: muitos cubinhos sem contato.' }],
      previsao: { pergunta: 'A área de uma esfera foi multiplicada por 4. O volume foi por…', opcoes: ['4', '8'], certa: 1, porque: 'k² = 4, então k = 2 e k³ = 8.' } },
  ],
  fecho: 'Em sólidos semelhantes, área cresce com k² e volume com k³. Meia altura num cone é um oitavo. Nas fatias, compare desde a ponta e subtraia.',
};
