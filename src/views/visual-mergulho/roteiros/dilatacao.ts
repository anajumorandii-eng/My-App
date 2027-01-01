import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { labareda } from '../pecasCalor';
import { letreiros } from '../pecasMedida';
import { vidro } from '../pecasQuimica';
import { campo, cota, placar, RES } from '../pecasMecanica';
import { ACO, ACO_BOLA } from '../pecasForca';
import { agua, colunas } from '../pecasTrabalho';
import { FRIO, QUENTE, rede, trecho } from '../pecasGas';

const { sin, cos, PI, max } = Math, Y = -2.7;
const gira = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;

/** O vizinho empurra mais do que puxa: tremendo mais, a distância média cresce. */
const afastar: Lugar = v => {
  chao(v, Y - .2, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), A = rede(v, [5, 5, 4], .125, [4.6, Y + .15, 0]), B = rede(v, [5, 5, 4], .125, [7.05, Y + .15, 0]), q = [cota(v, RES), cota(v, RES)]; v.ponto('f', () => v3(4.6, Y + 1.7, .5)); v.ponto('q', () => v3(7.05, Y + 1.95, .5)); v.ponto('d', () => v3(7.05, Y - .55, .9)); return t => { po(t); A(t, .34, () => .06); B(t, .41, () => .95); q[0](v3(4.6 - .68, Y - .08, .75), v3(4.6 + .68, Y - .08, .75)); q[1](v3(7.05 - .82, Y - .08, .85), v3(7.05 + .82, Y - .08, .85)); };
};
/** A fresta entre os trilhos é a folga do verão. */
const trilho: Lugar = v => {
  const C = campo(v, Y - .35, 9), L = 3.0, g0 = malhasDoOrgao('trilho', Math.hypot(4, 2.82, .38) * L / 4)[0], g = g0.g; g.computeBoundingBox(); g.translate(0, -g.boundingBox!.min.y, 0); const o = { cor: '#ffffff', mapa: g0.m.map ?? undefined, mapaRelevo: g0.m.normalMap ?? undefined, relevo: .04, contorno: .3, borda: '#ffffff', lustro: .7 }, T = [0, 1].map(() => v.malha(g, o, { gira: [0, 0, 0] })), q = cota(v, RES), P = placar(v, ['20 °C', '30 °C', '40 °C', '50 °C', '60 °C'], .34, QUENTE, 4), M = placar(v, ['0 mm', '2,4 mm', '4,8 mm', '7,2 mm', '9,6 mm'], .3, RES, 5), X = 5.75; v.malha(new THREE.BoxGeometry(9, .12, 3.0, 40, 1, 14), { cor: '#8a8478', mancha: '#5c574e', manchas: .9, relevo: .6, grao: 9, contorno: .1, lustro: .05 }, { em: [X, Y - .33, -.3] }); v.ponto('f', () => v3(X, Y + .15, 1.1)); v.ponto('t', () => v3(X + 1.55, Y + .3, .9)); return t => { C.passo(t); const u = trecho(gira(t, 11, .5), .04, .6) - trecho(gira(t, 11, .5), .85, 1), f = .34 - .27 * u; T.forEach((m, i) => m.position.set(X + (i ? 1 : -1) * (f / 2 + L / 2), Y - .27, -.3)); q(v3(X - f / 2, Y + .28, .82), v3(X + f / 2, Y + .28, .82)); const k = Math.round(u * 4); P(k, v3(4.5, Y + 1.65, 0)); M(k, v3(6.75, Y + 1.65, 0)); };
};
/** Uma direção, duas, três: 1%, 2% e 3%. */
const contas: Lugar = v => {
  chao(v, Y - .4, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), X = [4.15, 5.8, 7.6], w = .95, y = Y + .75, S: [number, number, number][] = [[w, .1, .1], [w, w, .07], [w, w, w]], brasa = { value: 0 }, M = S.map((s, i) => v.malha(new THREE.BoxGeometry(...s, 12, 12, 12), { ...ACO, uniforms: { brasa }, cabeca: 'uniform float brasa;', lustro: .3, contorno: .3, pinta: 'cor = mix(cor, vec3(1., .3, .08), brasa * .85); cor += vec3(.25, .04, .0) * brasa;' }, { em: [X[i], y, 0], gira: [0, i === 2 ? .5 : .15, 0] })); S.forEach((s, i) => v.malha(new THREE.BoxGeometry(...s).scale(1.01, 1.01, 1.01), { cor: '#8fd0ff', opaco: .1, contorno: 1.4, borda: '#dff2ff', relevo: 0, lustro: 0 }, { em: [X[i], y, 0], gira: [0, i === 2 ? .5 : .15, 0], ordem: 6 })); letreiros(v, [['+1%', X[0], Y - .15, .4], ['+2%', X[1], Y - .15, .4], ['+3%', X[2], Y - .15, .4]], .32, RES, {}, 4); v.ponto('l', () => v3(X[0], y + .12, .1)); v.ponto('a', () => v3(X[1], y + .55, .1)); v.ponto('v', () => v3(X[2], y + .72, .1)); return t => { po(t); const s = gira(t, 9, .15), u = trecho(s, .05, .45) - trecho(s, .7, .98), k = 1 + .22 * u; brasa.value = u; M[0].scale.set(k, 1, 1); M[1].scale.set(k, k, 1); M[2].scale.set(k, k, k); };
};
/** O furo cresce como se fosse cheio do mesmo metal. */
const furo: Lugar = v => {
  chao(v, Y - .2, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 5.7, y0 = Y + 1.35, R = .56, brasa = { value: 0 }, A = v.malha(new THREE.TorusGeometry(R + .13, .13, 40, 120).rotateX(PI / 2), { ...ACO, cor: '#c8a050', uniforms: { brasa }, cabeca: 'uniform float brasa;', pinta: 'cor = mix(cor, vec3(1., .34, .1), brasa * .85); cor += vec3(.3, .08, .0) * brasa;' }, { em: [X, y0, 0] }); v.malha(new THREE.CylinderGeometry(.045, .045, 1.35, 20).rotateZ(PI / 2), ACO, { em: [X + 1.45, y0, 0] }); v.malha(new THREE.CylinderGeometry(.05, .06, 2.0, 20), ACO, { em: [X + 2.1, Y + .8, 0] }); v.malha(new THREE.CylinderGeometry(.5, .55, .08, 50), ACO, { em: [X + 2.1, Y - .14, 0] }); const B = v.malha(bola(.585, 60), ACO_BOLA), L = [0, 1, 2].map(i => labareda(v, .13, .62, { em: [X + (i - 1) * .62, Y + .35, i === 1 ? .55 : .1] })); let y = y0; v.ponto('a', () => v3(X - .72, y0 + .05, .3)); v.ponto('b', () => v3(X + .1, y + .6, .2));
  v.ponto('c', () => v3(X + .75, Y + .55, .6)); return t => { po(t); const s = gira(t, 11, .74), k = trecho(s, .1, .5) - trecho(s, .82, .98), cai = trecho(s, .5, .6) - trecho(s, .9, 1); brasa.value = k; A.scale.set(1 + .1 * k, 1, 1 + .1 * k); y = y0 + .2 * (1 - cai) + (Y + .39 - y0) * cai * cai; B.position.set(X, y, 0); L.forEach(l => { l.visible = s > .08 && s < .84; l.scale.y = 1 + .08 * sin(t * 8); }); };
};
/** O vidro também cresce e esconde parte do que o líquido subiu. */
const aparente: Lugar = v => {
  chao(v, Y - .3, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), X = 4.75, B = Y + .3, R = .72, r = .1, bojo = new THREE.CatmullRomCurve3([[.01, 0], [.38, .02], [.64, .22], [R, .6], [.62, 1.0], [.34, 1.24], [.17, 1.36], [r + .02, 1.5]].map(([x, y]) => v3(x, y, 0))).getPoints(48).map(p => [p.x, p.y] as const), perfil = [...bojo, [r + .02, 2.75] as const]; vidro(v, perfil, { em: [X, B, 0] }); const liq = { cor: '#ff5a8a', opaco: .62, denso: true, contorno: .8, borda: '#ffd8e4', lustro: 1.3, relevo: 0 }; v.malha(new THREE.LatheGeometry([...bojo.map(([x, y]) => new THREE.Vector2(max(.001, x - .03), y + .02)), new THREE.Vector2(.001, 1.52)], 70), liq, { em: [X, B, 0], ordem: 5 }); const F = v.malha(new THREE.CylinderGeometry(r, r, 1, 30).translate(0, .5, 0), liq, { em: [X, B + 1.41, 0], ordem: 5 }), L = labareda(v, .2, .5, { em: [X, Y - .28, 0] }), q = cota(v, RES), K = colunas(v, ['#ff5a8a', '#cfe8ff', RES], [6.35, Y + .1, .1], 1.9, .72, .44); v.ponto('n', () => v3(X + .1, B + 1.45 + F.scale.y, .2)); v.ponto('l', () => K.topo(0)); v.ponto('v', () => K.topo(1)); v.ponto('a', () => K.topo(2));
  return t => { po(t); const s = gira(t, 10, .5), u = trecho(s, .05, .6) - trecho(s, .85, 1); F.scale.y = .2 + .9 * u; L.visible = s > .03 && s < .62; L.scale.y = 1 + .08 * sin(t * 8); q(v3(X + .32, B + 1.61, .1), v3(X + .32, B + 1.63 + .9 * u, .1), v3(1, 0, 0)); K.poe(0, .92 * u); K.poe(1, .16 * u); K.poe(2, .76 * u); };
};
/** A 4 °C a água é mais densa: ela fica no fundo, e o gelo, em cima. */
const lago: Lugar = v => {
  chao(v, Y - .35, '#24404e', '#12242e'); const po = poeira(v, 170, '#ffffff', .024), X = 5.8, W = 4.4, H = 2.35, y0 = Y - .25; agua(v, W, H, 1.8, [X, y0, -.3], { cor: '#1f78b8', opaco: .34 }); v.malha(new THREE.BoxGeometry(W + .02, .34, 1.84, 60, 6, 20), { cor: '#dff2ff', mancha: '#ffffff', manchas: .5, relevo: .25, grao: 3, opaco: .82, denso: true, contorno: .9, borda: '#ffffff', lustro: 1.6 }, { em: [X, y0 + H + .15, -.3], ordem: 8 }); v.malha(new THREE.BoxGeometry(W, .16, 1.8, 60, 2, 20), { cor: '#8a7a5c', mancha: '#5c5040', manchas: .8, relevo: .5, grao: 5, contorno: .1 }, { em: [X, y0 - .06, -.3] }); const K = [[5.1, .72, .3, 1.45, 0], [6.5, 1.25, -.3, 1.15, 2.4]].map(([x, y, z, d, f]) => { const G = v.grupoVazio(); criatura(v, 'carpa', d, { pai: G }, { relevo: .03, contorno: .6, borda: '#ffe8d0', lustro: .9 }); return { G, x, y, z, f }; });
  letreiros(v, [['0 °C', X + 1.75, y0 + H - .22, .65], ['2 °C', X + 1.75, y0 + H * .52, .65], ['4 °C', X + 1.75, y0 + .52, .65]], .25, FRIO, {}, 4); v.ponto('g', () => v3(X - 1.0, y0 + H + .3, .4)); v.ponto('p', () => K[0].G.position.clone().add(v3(0, .2, .2))); v.ponto('f', () => v3(X + 1.1, y0 + .12, .6)); return t => { po(t); K.forEach(k => { const a = t * .22 + k.f; k.G.position.set(k.x + sin(a) * .55, y0 + k.y + .05 * sin(t * .7 + k.f), k.z); k.G.rotation.y = cos(a) > 0 ? .12 * sin(t * 3) : PI + .12 * sin(t * 3); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const dilatacao: Mergulho = {
  id: 'summary-fisica-dilatacao-ou-contracao-termica-dos-solidos-e-liquidos', materia: 'fisica', orgaos: ['trilho', 'arvore', 'carpa'], nome: 'O espaço que o calor pede',
  atos: [
    { trilho: 'Afastar', quando: 'Ao esquentar', onde: 'Entre os átomos', titulo: ['Tremem mais.', 'Moram mais longe.'], tom: 'bancada', lugar: afastar, dura: 9,
      texto: 'Átomos vizinhos se repelem com muita força quando se aproximam e se atraem com menos força quando se afastam. Por isso o tremor não é simétrico: quanto mais agitados, maior a distância média entre eles. Os átomos não incham e não surge matéria nova. Só o espaço entre eles cresce.',
      gancho: 'Quanto isso dá num trilho?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Frio', em: 'f', d: 4, nota: 'Tremem pouco em torno do lugar de cada um.' }, { t: 'Quente', em: 'q', d: 4, nota: 'O afastamento aqui está exagerado: na vida real é de milésimos.' }, { t: 'Distância média', em: 'd', d: 4, nota: 'Cada par cresce um pouquinho, e o corpo soma todos.' }] },
    { trilho: 'O trilho', quando: 'Do inverno ao verão', onde: 'Num trilho de 20 metros', titulo: ['Quarenta graus.', 'Quase um centímetro.'], tom: 'campo', lugar: trilho, dura: 11,
      texto: 'O aço cresce 12 milionésimos do comprimento a cada grau. Num trilho de 20 metros que esquenta 40 °C: ΔL = L₀·α·ΔT = 20 × 0,000012 × 40 = 0,0096 m, ou 9,6 mm. Parece pouco, mas sem a fresta os trilhos se empurram e entortam. Pontes e viadutos têm a mesma folga.',
      gancho: 'E a área? E o volume?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Fresta', em: 'f', d: 4, nota: 'Quase fecha no calor. Aqui ela está ampliada.' }, { t: 'Aço', em: 't', d: 4, nota: 'O dobro do comprimento cresceria o dobro.' }],
      previsao: { pergunta: 'Se cada lado de uma placa cresce 1%, a área cresce…', opcoes: ['1%', 'cerca de 2%'], certa: 1, porque: '1,01 × 1,01 = 1,0201. São duas direções crescendo.' } },
    { trilho: 'Três contas', quando: 'Com o mesmo aquecimento', onde: 'Num fio, numa placa e num cubo', titulo: ['Uma direção,', 'duas, três.'], tom: 'noite', lugar: contas, dura: 9,
      texto: 'Todo sólido cresce em todas as direções. No fio interessa o comprimento, e usa-se α. Na placa são duas direções: β = 2α. No cubo, três: γ = 3α. Se o lado cresce 1%, a área cresce 2% e o volume, 3%. A fórmula é sempre a mesma: tamanho inicial × coeficiente × ΔT.',
      gancho: 'E se a placa tiver um furo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Linear: α', em: 'l', d: 4, nota: 'Fios, trilhos, vigas: quando só o comprimento conta.' }, { t: 'Superficial: 2α', em: 'a', d: 4, nota: 'Placas, chapas e furos: o dobro do linear.' }, { t: 'Volumétrica: 3α', em: 'v', d: 4, nota: 'Blocos, esferas e também recipientes, por dentro.' }],
      previsao: { pergunta: 'Ao aquecer uma placa, o furo no meio dela…', opcoes: ['diminui', 'aumenta'], certa: 1, porque: 'Ele cresce como cresceria o pedaço de metal que falta ali.' } },
    { trilho: 'O furo', quando: 'Quando o anel esquenta', onde: 'Num anel de latão', titulo: ['A bola não passava.', 'Agora passa.'], tom: 'torax', lugar: furo, dura: 11,
      texto: 'Frio, o anel segura a bola. Aquecido, ele cresce por igual, e o furo cresce junto, como se fosse feito do mesmo metal. Os átomos da borda se afastam uns dos outros, e a volta inteira fica maior. É por isso que se põe água quente na tampa de metal que não quer abrir.',
      gancho: 'E com líquidos?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Anel', em: 'a', d: 4, nota: 'Dilata para fora em todos os pontos, inclusive na borda do furo.' }, { t: 'Bola fria', em: 'b', d: 4, nota: 'Não foi aquecida: continua do mesmo tamanho.' }, { t: 'Chama', em: 'c', d: 4, nota: 'Se aquecesse os dois por igual, a bola não passaria.' }] },
    { trilho: 'O aparente', quando: 'Aquecendo os dois', onde: 'Num balão de vidro', titulo: ['O líquido subiu.', 'O vidro disfarçou.'], tom: 'tarde', lugar: aparente, dura: 11,
      texto: 'Líquido não tem forma própria, então só se fala em volume. Ele dilata bem mais que o vidro, mas o vidro também cresce e abre espaço. O que se vê subir é a diferença: γ aparente = γ do líquido − γ do recipiente. Se o frasco estava cheio, o que transborda também é só essa parte.',
      gancho: 'Todo líquido faz assim?', planos: plano, retrato: .4,
      rotulos: [{ t: 'O que se vê', em: 'n', d: 4, nota: 'A subida do líquido no tubo é a dilatação aparente.' }, { t: 'Líquido', em: 'l', d: 4, nota: 'A dilatação real, maior do que a que aparece.' }, { t: 'Vidro', em: 'v', d: 4, nota: 'O espaço de dentro do frasco cresceu também.' }, { t: 'Aparente', em: 'a', d: 4, nota: 'A coluna rosa menos a azul-clara dá a amarela.' }],
      previsao: { pergunta: 'Entre 0 °C e 4 °C, ao ser aquecida, a água…', opcoes: ['se contrai', 'se dilata'], certa: 0, porque: 'É a exceção: nesse trecho ela encolhe e fica mais densa.' } },
    { trilho: 'O lago', quando: 'No inverno', onde: 'Num lago congelado', titulo: ['O gelo em cima.', 'A vida embaixo.'], tom: 'ceu', lugar: lago, dura: 11,
      texto: 'A água é mais densa a 4 °C. Ao esfriar abaixo disso, ela volta a se dilatar, porque as moléculas começam a se arrumar na rede aberta do gelo. A água a 4 °C fica no fundo, a mais fria sobe e congela em cima. O gelo isola o resto, e os peixes sobrevivem.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Gelo', em: 'g', d: 4, nota: 'Menos denso que a água, boia e protege do frio.' }, { t: 'Carpa', em: 'p', d: 4, nota: 'Passa o inverno na água líquida do fundo.' }, { t: 'A mais densa', em: 'f', d: 4, nota: 'Se ela se comportasse como os outros líquidos, o lago congelaria de baixo para cima.' }] },
  ],
  fecho: 'Tamanho inicial, coeficiente, variação de temperatura. Só a água, perto de zero, foge da regra.',
};
