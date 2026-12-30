import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { type Atomo, atomo, type Elo, molecula, MOLECULA, seta } from '../pecasQuimica';
import { FORMULA, letreiros, monte, reacao } from '../pecasMedida';
import { enche, fundoDe, lente, noCilindro, raioDe, soltos, vidraria } from '../pecasLaboratorio';
import { saleiro } from '../pecasEletro';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI } = Math, AGUA: OpcoesDoTecido = { cor: '#8ad0f0', opaco: .24, contorno: .9, borda: '#f0fcff', lustro: 1.4, relevo: 0 }, ROSA: OpcoesDoTecido = { cor: '#ff3a9a', opaco: .4, contorno: .8, borda: '#ffc0e0', lustro: 1.4, relevo: 0 };
/** Hidrônio e hidróxido, com o ângulo de verdade. */
const H3O: [Atomo[], Elo[]] = [[['O', 0, 0, 0], ...[0, 1, 2].map(i => ['H', cos(i * PI * 2 / 3) * .47, -.2, sin(i * PI * 2 / 3) * .47] as Atomo)], [[0, 1], [0, 2], [0, 3]]], OH: [Atomo[], Elo[]] = [[['O', 0, 0, 0], ['H', .5, .12, 0]], [[0, 1]]];

const acido: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#6a5a1e', '#2e260a'); const po = poeira(v, 120, '#fff4b8', .018), l = v.grupoVazio({ em: [4.75, 0, .3], gira: [0, .5, 0] }); criatura(v, 'limao', 2.35, { pai: l }, { contorno: .4, borda: '#fff8c0', lustro: 1.1, relevo: .02 }); encosta(l, Y); const C = v3(6.95, -.75, 0), R = 1.5; lente(v, C, R, v3(5.3, Y + .85, .5), '#e8d060');
  const L: [keyof typeof FORMULA | 'H3O' | 'Cl', number, number, number, number][] = [['H2O', -.75, .7, 0, .4], ['H2O', .8, -.85, .1, 1.4], ['H2O', -.95, -.45, -.2, 2.4]]; L.forEach(([n, x, y, z, g]) => v.malha(molecula(FORMULA[n as 'H2O'][0], FORMULA[n as 'H2O'][1], .85, 26), MOLECULA, { em: [C.x + x, C.y + y, z], gira: [0, 0, g], escala: .62, ordem: 5 })); const h3 = v.malha(molecula(H3O[0], H3O[1], .9, 34), { ...MOLECULA, luz: .15 }, { em: [C.x + .45, C.y + .55, .45], escala: .95, ordem: 6 }), cl = v.malha(bola(.36, 44), atomo('Cl'), { em: [C.x - .35, C.y - .55, .4], ordem: 6 });
  v.ponto('h', () => h3.position); v.ponto('cl', () => cl.position); v.ponto('li', () => v3(4.75, Y + 1.3, .9)); return t => { po(t); h3.position.set(C.x + .45 + .05 * sin(t), C.y + .55 + .05 * cos(t * .8), .45); h3.rotation.y = t * .4; cl.position.y = C.y - .55 + .05 * sin(t * .9); };
};

const base: Lugar = v => {
  const Y = -2.85, X = 4.85, H = 2.35, N = 1.55; chao(v, Y, '#5a2450', '#260e24'); const po = poeira(v, 120, '#ffd0f0', .018), R = raioDe('bequer', H, N), f = fundoDe('bequer', H); vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, N, ROSA, { em: [X, Y, 0] }); const o = () => noCilindro(v, R * .85, f + .1, N - .1), na = soltos(v, bola(.08, 20), atomo('Na'), 18, o, 1, { em: [X, Y, 0], ordem: 7 }, .09), oh = soltos(v, molecula(OH[0], OH[1], .9, 12), MOLECULA, 18, o, .22, { em: [X, Y, 0], ordem: 7 }, .09);
  monte(v, .06, bola(1, 14), .055, 260, { cor: '#ffffff', mancha: '#dfe8f4', manchas: .4, contorno: .6, borda: '#ffffff', lustro: 1.4, relevo: .03 }, { em: [6.25, Y, .75] }); const C = v3(7.3, -.7, 0), k = 1.3; lente(v, C, k, v3(5.4, Y + 1.1, .3), '#ff9ad0'); const A = v.malha(bola(.4, 44), atomo('Na'), { em: [C.x - .55, C.y + .28, .3], ordem: 6 }), B = v.malha(molecula(OH[0], OH[1], .95, 34), MOLECULA, { em: [C.x + .4, C.y - .25, .35], ordem: 6 });
  v.ponto('oh', () => B.position); v.ponto('na', () => A.position); v.ponto('r', () => v3(X - .3, Y + 1.0, .7)); v.ponto('s', () => v3(6.25, Y + .25, 1.0)); return t => { po(t); na.passo(t); oh.passo(t); B.rotation.set(.2 * sin(t * .6), .3 * sin(t * .5), .15 * sin(t)); A.position.y = C.y + .28 + .04 * sin(t); };
};

const neutraliza: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#24485a', '#0e1e28'); const po = poeira(v, 120, '#d0f0ff', .018), r = reacao(v, [['HCl', -1.15, 0], ['NaOH', 1.05, 0]], [['NaCl', -1.0, 0], ['H2O', 1.2, .15]], { em: [5.75, .05, .2], escala: 1.0 }, 1); saleiro(v, 1.75, { em: [4.95, Y, .1], gira: [0, .3, 0] }); monte(v, .1, caixa(1, 1, 1, .2, 4), .035, 420, { cor: '#ffffff', mancha: '#e4ecf6', manchas: .3, contorno: .5, borda: '#ffffff', lustro: 1.3, relevo: .02 }, { em: [6.35, Y, .5] });
  letreiros(v, [['HCl + NaOH → NaCl + H₂O', 5.85, -.93, .3]], .27, '#ffffff', {}, 12); const i = r.onde; v.ponto('h', () => v3(5.75 + i[0].x, .05 + i[0].y, .5)); v.ponto('cl', () => v3(5.75 + i[1].x, .05 + i[1].y, .6)); v.ponto('sal', () => v3(6.35, Y + .32, .75)); return t => { po(t); const u = (t % 13) / 13; r.move(trecho(u, .15, .5) * (1 - trecho(u, .93, 1)), t); };
};

/** Três óxidos pingados em água com indicador: um fica básico, outro ácido, e o terceiro não se decide. */
const oxidos: Lugar = v => {
  const Y = -2.85, H = 1.6, X = [4.35, 6.0, 7.65], N = 1.02; chao(v, Y, '#40365e', '#1a1430'); const po = poeira(v, 120, '#e4dcff', .018), cor = ['#3a6af0', '#ff4a3a', '#e0d8c8']; X.forEach((x, i) => { vidraria(v, 'bequer', H, { em: [x, Y, 0] }); enche(v, 'bequer', H, N, { ...AGUA, cor: cor[i], opaco: .42 }, { em: [x, Y, 0] }); }); const y = Y + H + .72;
  const rede = (a: Parameters<typeof atomo>[0], b: Parameters<typeof atomo>[0], x: number, ra: number, rb: number) => { const G = v.grupoVazio({ em: [x, y, 0], gira: [.45, .6, 0] }), P: [THREE.Vector3, boolean][] = [], menos = a === 'Al'; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) if (!(menos && k < 0 && (i + j + k) % 2 === 0)) P.push([v3(i, j, k).multiplyScalar(.27), (i + j + k) % 2 === 0]); for (const q of [true, false]) { const l = P.filter(p => p[1] === q); v.muitas(bola(q ? ra : rb, 24), atomo(q ? a : b), l.length, (i, o) => o.position.copy(l[i][0]), { pai: G }); } return G; }; const A = rede('Ca', 'O', X[0], .16, .15), C = rede('Al', 'O', X[2], .13, .16), so = [[-.32, .2, 0], [.36, .28, -.1], [0, -.25, .2]].map(([a, b, c], i) => v.malha(molecula(FORMULA.SO2[0], FORMULA.SO2[1], .9, 26), MOLECULA, { em: [X[1] + a, y + b, c], gira: [0, .4 * i, i * .8], escala: .5 }));
  letreiros(v, [['CaO', X[0], y + .72, 0], ['SO₂', X[1], y + .78, 0], ['Al₂O₃', X[2], y + .72, 0]], .3, '#ffffff', {}, 4); X.forEach(x => seta(v, v3(x, y - .5, .1), v3(x, y - .98, .1), .025, '#ffffff')); v.ponto('ca', () => v3(X[0], Y + .7, .55)); v.ponto('so', () => v3(X[1], Y + .7, .55)); v.ponto('al', () => v3(X[2], Y + .7, .55)); return t => { po(t); A.rotation.y = .6 + t * .15; C.rotation.y = .6 + t * .15; so.forEach((m, i) => { m.position.y = y + [.2, .28, -.25][i] + .05 * sin(t + i * 2); }); };
};

/** O mármore é carbonato: o ácido da chuva o dissolve, gota a gota. */
const chuva: Lugar = v => {
  const Y = -2.95, gasto = { value: .5 }; chao(v, Y, '#3a4450', '#161c24'); v.malha(caixa(1.7, .7, 1.5, .1, 50), { cor: '#c8c8c4', mancha: '#8a8c88', manchas: .7, relevo: .16, grao: 4, contorno: .3, lustro: .3 }, { em: [5.35, Y + .35, -.2] }); const B = v.grupoVazio({ em: [5.35, 0, -.2], gira: [0, .35, 0] }); criatura(v, 'busto', 3.35, { pai: B }, { contorno: .35, borda: '#e8f4ff', lustro: .5, relevo: .22, grao: 7, uniforms: { gasto }, cabeca: 'uniform float gasto;', pinta: 'float e = texture(ruido, vP * vec3(1.6, .22, 1.6)).r * .6 + texture(ruido, vP * vec3(2.6, .4, 2.6) + .4).r * .4; float m = smoothstep(.62 - gasto * .22, .72 - gasto * .1, e); cor = mix(cor, cor * vec3(.42, .43, .4), m * .85);' }); encosta(B, Y + .68);
  const fio = new THREE.CylinderGeometry(.008, .008, .34, 5), g = v.muitas(fio, { cor: '#d8ecff', luz: .5, opaco: .5, contorno: .3, relevo: 0 }, 420, () => {}, { ordem: 9 }), q = Array.from({ length: 420 }, () => [v.entre(-2, 12), v.sorte(), v.entre(-5, 2.4), v.entre(.8, 1.2)]), x = new THREE.Object3D(); g.instanceMatrix.setUsage(THREE.DynamicDrawUsage); v.muitas(bola(1, 20), { cor: '#5a6470', mancha: '#38404a', manchas: .7, soma: false, opaco: .5, contorno: .1, relevo: .5, grao: 1.2, lustro: 0 }, 26, (_, o) => { o.position.set(v.entre(-2, 12), v.entre(2.4, 3.2), v.entre(-6, -3)); const s = v.entre(.7, 1.5); o.scale.set(s * 1.6, s * .6, s); }, { ordem: 2 });
  const r = reacao(v, [['SO3', -.55, .3], ['H2O', .75, 0]], [['H2SO4', 0, 0]], { em: [7.65, -.55, .3], escala: .72 }); letreiros(v, [['SO₃ + H₂O → H₂SO₄', 7.6, -1.5, .3]], .23, '#ffffff', {}, 9); v.ponto('b', () => v3(5.2, Y + 1.02, .5)); v.ponto('s', () => v3(7.65 + r.onde[0].x * .72, -.55 + r.onde[0].y * .72, .7)); v.ponto('e', () => v3(5.85, Y + 2.15, .35));
  return t => { q.forEach(([a, b, c, k], i) => { const u = (b + t * .7 * k) % 1; x.position.set(a - u * .5, 3.2 - u * 6.2, c); x.rotation.z = -.08; x.updateMatrix(); g.setMatrixAt(i, x.matrix); }); g.instanceMatrix.needsUpdate = true; const w = (t % 13) / 13; r.move(trecho(w, .2, .5) * (1 - trecho(w, .94, 1)), t); gasto.value = .35 + .5 * trecho((t % 24) / 24, 0, .85); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const quimicaInorganica: Mergulho = {
  id: 'summary-quimica-quimica-inorganica', materia: 'quimica', orgaos: ['limao', 'vidraria', 'saleiro', 'busto'], nome: 'Quatro famílias',
  atos: [
    { trilho: 'Ácidos', quando: 'Ao encontrar a água', onde: 'No azedo do limão', titulo: ['O azedo é um próton', 'mudando de dono.'], tom: 'torax', lugar: acido, dura: 12,
      texto: 'Ácido é quem entrega H⁺ à água. O HCl se quebra: o hidrogênio passa para uma molécula de água, que vira H₃O⁺, e sobra Cl⁻. O limão faz isso com o ácido cítrico, bem mais fraco. Ter H na fórmula não basta: a amônia, NH₃, tem e não é ácido.',
      gancho: 'E quem faz o contrário?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Limão', em: 'li', d: 4, nota: 'O ácido cítrico é fraco: só parte dele libera H⁺.' }, { t: 'H₃O⁺', em: 'h', d: 4, nota: 'A água com um próton a mais. É ele que deixa azedo.' }, { t: 'Cl⁻', em: 'cl', d: 4, nota: 'Sem oxigênio na fórmula, termina em -ídrico: clorídrico.' }] },
    { trilho: 'Bases', quando: 'Com fenolftaleína', onde: 'Num copo de soda', titulo: ['A soda se solta', 'e tudo fica rosa.'], tom: 'nucleo', lugar: base, dura: 12,
      texto: 'Base é quem deixa OH⁻ na água. As pérolas de soda cáustica, NaOH, já são feitas de íons: ao dissolver, Na⁺ e OH⁻ só se separam. A fenolftaleína denuncia, ficando rosa. O nome é direto: hidróxido de sódio. Se o metal varia, vem a carga: hidróxido de ferro(III).',
      gancho: 'E se os dois se encontrarem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Soda cáustica', em: 's', d: 4, nota: 'Queima a pele e os olhos. É usada para fazer sabão.' }, { t: 'OH⁻', em: 'oh', d: 4, nota: 'O hidróxido: é ele que dá o caráter básico.' }, { t: 'Na⁺', em: 'na', d: 4, nota: 'Só acompanha. Trocar o metal não muda a função.' }, { t: 'Indicador', em: 'r', d: 4, nota: 'Em meio ácido ou neutro, a fenolftaleína é incolor.' }] },
    { trilho: 'Sais', quando: 'Na mistura dos dois', onde: 'Do laboratório à mesa', titulo: ['Ácido com base', 'dá sal e água.'], tom: 'agua', lugar: neutraliza, dura: 13,
      texto: 'O H⁺ do ácido se junta ao OH⁻ da base e forma água. O Na⁺ e o Cl⁻ que sobram formam o sal: HCl + NaOH → NaCl + H₂O. É a neutralização. O sal leva o cátion da base e o ânion do ácido. O nome vem dos dois: cloreto, de clorídrico, de sódio.',
      gancho: 'Falta uma família.', planos: plano, retrato: .7,
      rotulos: [{ t: 'Hidrogênio', em: 'h', d: 4, nota: 'Sai do ácido e termina dentro da molécula de água.' }, { t: 'Cloro', em: 'cl', d: 4, nota: 'Troca o hidrogênio pelo sódio e vira cloreto.' }, { t: 'Sal', em: 'sal', d: 4, nota: 'Cloreto de sódio: o mesmo do saleiro. Nem todo sal é de comer.' }],
      previsao: { pergunta: 'O que HCl e NaOH produzem?', opcoes: ['Sal e água', 'Só água'], certa: 0, porque: 'H⁺ com OH⁻ dá água. Na⁺ com Cl⁻ dá o cloreto de sódio.' } },
    { trilho: 'Óxidos', quando: 'Um em cada copo', onde: 'Em água com indicador', titulo: ['O mesmo oxigênio,', 'três comportamentos.'], tom: 'nucleo', lugar: oxidos, dura: 12,
      texto: 'Óxido tem dois elementos, e um deles é oxigênio. Com metal muito reativo, como o cálcio, é básico: forma hidróxido na água. Com ametal, como o enxofre, é ácido. O de alumínio não se dissolve, mas reage com ácido e com base: é anfótero.',
      gancho: 'E quando o óxido sobe para as nuvens?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Óxido básico', em: 'ca', d: 4, nota: 'CaO + H₂O → Ca(OH)₂. É a cal, usada em solo ácido.' }, { t: 'Óxido ácido', em: 'so', d: 4, nota: 'SO₂ + H₂O → H₂SO₃, que é o ácido sulfuroso.' }, { t: 'Óxido anfótero', em: 'al', d: 4, nota: 'Com HCl age como base. Com NaOH, age como ácido.' }],
      previsao: { pergunta: 'O CO₂ é um óxido…', opcoes: ['básico', 'ácido'], certa: 1, porque: 'Carbono é ametal. Na água, o CO₂ forma ácido carbônico.' } },
    { trilho: 'Chuva ácida', quando: 'Ao longo de décadas', onde: 'Numa praça', titulo: ['A chuva apaga', 'o rosto da estátua.'], tom: 'tempestade', lugar: chuva, dura: 13,
      texto: 'Queimar carvão e diesel com enxofre solta SO₂. Na água ele forma ácido sulfuroso, H₂SO₃. No ar, parte vira SO₃, que com a água dá ácido sulfúrico, H₂SO₄. A chuva cai com esses ácidos e dissolve o mármore, que é carbonato de cálcio.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Mármore', em: 'b', d: 4, nota: 'CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂: vira sal e gás.' }, { t: 'Enxofre', em: 's', d: 4, nota: '-oso é o de menos oxigênio, H₂SO₃. -ico é o de mais, H₂SO₄.' }, { t: 'Relevo gasto', em: 'e', d: 4, nota: 'Também atinge solos, lagos, folhas e metais.' }] },
  ],
  fecho: 'Ácido dá H⁺, base dá OH⁻. Juntos, fazem sal e água. Os óxidos vão para um lado ou para o outro.',
};
