import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, v3, type Peca, type Vivo } from '../vivo';
import { bola, vesiculas } from '../pecasCelula';
import { ACUCAR, comGenes, criatura, DELA, DELE, gramado, poeira, raio3, vista } from '../pecasGenetica';
import { anticorpos, apontar, discoBiconcavo, espalhar, HEMACIA } from '../pecasSangue';

const { sin, cos, PI } = Math, NULO = '#cfd6e4';
const DISCO = (r: number) => .5 * Math.sqrt(Math.max(0, 1 - r * r)) * (.207 + 2.003 * r * r - 1.123 * r ** 4);

/**
 * Hemácia com os açúcares da superfície. A haste clara é a substância H; a
 * ponta colorida é o que a enzima do alelo acrescentou. `tipos` vazio é o O.
 */
function hemacia(v: Vivo, r: number, tipos: readonly ('A' | 'B')[], n: number, p: Peca) {
  const g = v.grupoVazio(p); v.malha(discoBiconcavo(r), { ...HEMACIA, mole: .03 }, { pai: g }); const onde = Array.from({ length: n }, (_, i) => { const d = raio3(i, n), h = Math.hypot(d.x, d.z), q = Math.min(.995, Math.sqrt(1 - Math.abs(d.y)) * .96 + .02), y = DISCO(q) * Math.sign(d.y) * r, x = d.x / h * q * r, z = d.z / h * q * r, e = .01, k = (DISCO(Math.min(.999, q + e)) - DISCO(q - e)) / (2 * e); return { p: v3(x, y, z), d: q > .97 ? v3(x, y * .6, z).normalize() : v3(-d.x / h * k * Math.sign(1), Math.sign(d.y), -d.z / h * k).normalize() }; });
  const haste = new THREE.CylinderGeometry(.018, .026, .2, 5); haste.translate(0, .1, 0); v.muitas(haste, { cor: ACUCAR.H, relevo: .1, contorno: .7, luz: .1 }, n, (i, o) => { o.position.copy(onde[i].p); apontar(o, onde[i].d); }, { pai: g });
  const h = v.muitas(bola(.05, 5), { cor: ACUCAR.H, relevo: .1, contorno: .7, luz: .12 }, n, (i, o) => { o.position.copy(onde[i].p).addScaledVector(onde[i].d, .2); }, { pai: g }); h.name = 'H';
  if (tipos.length) v.muitas(bola(.088, 6), { cor: '#ffffff', relevo: .12, contorno: .8, lustro: .7, luz: .28 }, n, (i, o, c) => { o.position.copy(onde[i].p).addScaledVector(onde[i].d, .29); c.set(ACUCAR[tipos[i % tipos.length]]); }, { pai: g });
  return Object.assign(g, { ponta: (i: number) => () => g.localToWorld(onde[i].p.clone().addScaledVector(onde[i].d, .3)) });
}

/** Quatro alelos na população, dois em cada coelho. */
const PELO = [
  'cor = mix(vec3(.17, .09, .04), vec3(.42, .26, .13), g.r * .7 + .3 * g.g) * (.7 + .6 * branco);',
  'cor = mix(vec3(.07, .075, .09), vec3(.3, .32, .36), g.r * .8 + .2 * g.g) * (.7 + .5 * branco);',
  'float frio = max(max(smoothstep(.1, .2, m.y), smoothstep(.24, .32, m.z)), max(smoothstep(-.2, -.27, m.y), smoothstep(-.28, -.34, m.z))); cor = mix(cor * 1.05, vec3(.06, .04, .035) * (.6 + g.r), frio);', ''];
const coelhos: Lugar = v => {
  const y = -2.6, D = 4.1; gramado(v, y);
  const A = [[1.5, .5, .75], [3.8, -1.1, .4], [5.9, .5, -.35], [8, -1, -.6]].map(([x, z, giro], i) => criatura(v, 'coelho', D, { em: [x, y + D * .345, z], gira: [0, giro, 0] }, { relevo: .28, grao: 9, contorno: .35, lustro: .06, pinta: `vec3 m = vP / ${D.toFixed(2)}; float branco = dot(cor, vec3(.333)); ${PELO[i]}` }, i === 3 ? '#a01820' : '#1c1008')), po = poeira(v, 50, '#f4f0c0', .035);
  A.forEach((a, i) => v.ponto(['selvagem', 'chinchila', 'himalaia', 'albino'][i], () => a.localToWorld(v3(0, .75, .7)))); return t => { po(t); A.forEach((a, i) => { a.rotation.y = [.75, .4, -.35, -.6][i] + sin(t * .35 + i * 2) * .06; a.position.y = y + D * .345 + Math.max(0, sin(t * .7 + i * 1.7)) ** 12 * .12; }); };
};

/** As quatro superfícies possíveis, lado a lado. */
const superficies: Lugar = v => {
  const P: [number, number, ('A' | 'B')[]][] = [[2.7, .85, ['A']], [6.3, .85, ['B']], [3, -1.85, ['A', 'B']], [6.6, -1.85, []]], H = P.map(([x, y, tp], i) => hemacia(v, 1.28, tp, 100, { em: [x, y, i % 2 ? -.2 : .2], gira: [.95, 0, i % 2 ? -.25 : .25] })); v.multidao(['#c4211f', '#e8b060'], 40, 10, 22, .2); const ves = vesiculas(v, 60, () => v3(v.entre(-4, 13), v.entre(-5, 5), v.entre(-6, 0)), ['#ffdf9a', '#f0b890'], .05);
  v.ponto('A', H[0].ponta(6)); v.ponto('B', H[1].ponta(6)); v.ponto('AB', H[2].ponta(6)); v.ponto('O', H[3].ponta(6));
  return t => { H.forEach((h, i) => { h.rotation.set(.95 + sin(t * .3 + i) * .12, t * .12 * (i % 2 ? 1 : -1), (i % 2 ? -.25 : .25) + sin(t * .24 + i) * .06); h.position.y = P[i][1] + sin(t * .4 + i * 1.7) * .07; }); ves.position.y = sin(t * .2) * .3; };
};

/** Plasma com anti-A: quem expõe o açúcar A gruda, quem é O passa. */
const transfusao: Lugar = v => {
  const J = [[3.4, .9, 0], [5, 1.35, -.5], [4.5, -.25, .35], [6.2, .1, -.2], [3, -.6, -.5]].map(([x, y, z], i) => hemacia(v, .92, ['A'], 54, { em: [x, y, z], gira: [i * 1.3 + .7, 0, i * .9] })), livres = Array.from({ length: 6 }, (_, i) => hemacia(v, .92, [], 54, { em: [0, 0, 0], gira: [i, i * 2, 0] })), l0 = livres.map((_, i) => ({ u: i / 6, y: [-2.5, 2.7, -1.9, 2.3, -2.8, 1.9][i], z: [.6, -1.8, -1.6, -2.6, 1, -.9][i] }));
  const ab = anticorpos(v, 74), c = v3(), pares = [[0, 1], [0, 2], [1, 3], [2, 3], [0, 4], [2, 4], [1, 2]].flatMap(([a, b]) => [0, 1, 2].map(k => ({ a, b, k }))), solto = Array.from({ length: 74 }, () => v3(v.entre(-4, 12), v.entre(-4, 4), v.entre(-4, 2))), gira = Array.from({ length: 74 }, () => v3(v.entre(0, 6), v.entre(0, 6), v.entre(0, 6))), cima = v3(0, 1, 0), d = v3(), pa = v3(), pb = v3();
  v.ponto('grude', () => J[1].position.clone().lerp(J[3].position, .5).add(v3(0, 0, .5))); v.ponto('anti', () => c); v.ponto('livre', livres[0]); v.ponto('ponta', J[2].ponta(5));
  return t => {
    const junta = .82 + .18 * sin(t * .25); J.forEach((h, i) => { h.position.set(...([[3.4, .9, 0], [5, 1.35, -.5], [4.5, -.25, .35], [6.2, .1, -.2], [3, -.6, -.5]][i] as [number, number, number])).sub(v3(4.5, .2, 0)).multiplyScalar(1 + (1 - junta) * .3).add(v3(4.6, .1 + sin(t * .3) * .08, 0)); h.rotation.y = sin(t * .2 + i) * .2; });
    livres.forEach((h, i) => { const u = (l0[i].u + t * .016) % 1; h.position.set(mistura(-5, 13, u), l0[i].y + sin(t * .5 + i) * .15, l0[i].z); h.rotation.set(t * .2 + i, t * .15 + i, .3); });
    ab.mover((i, o) => { if (i < pares.length) { const { a, b, k } = pares[i]; pa.copy(J[a].position); pb.copy(J[b].position); d.copy(pb).sub(pa).normalize(); o.position.copy(pa).lerp(pb, .5).add(v3(-d.y, d.x, 0).multiplyScalar((k - 1) * .42)).add(v3(0, 0, .2 + (k % 2) * .25)); o.quaternion.setFromUnitVectors(cima, v3(-d.y, d.x, .2).normalize()); o.scale.setScalar(1.05); } else { o.position.copy(solto[i]).add(v3(sin(t * .3 + i) * .4, cos(t * .27 + i) * .4, 0)); o.rotation.set(gira[i].x + t * .2, gira[i].y + t * .15, gira[i].z); o.scale.setScalar(.95); if (i === 40) { o.position.set(7.4 + sin(t * .4) * .2, 1, .9); c.copy(o.position); } } });
  };
};

/** A parede da placenta: em cima, o sangue da mãe; embaixo, o do feto. Só IgG atravessa. */
const placenta: Lugar = v => {
  const g = new THREE.PlaneGeometry(30, 12, 150, 60); g.rotateX(-PI / 2); const FORMA = 'vec3 forma(vec3 p) { return p + vec3(0., .16 * sin(p.x * 1.1) + .1 * sin(p.x * 2.3 + p.z) + .1 * sin(p.z * 1.7), 0.); }', pele = { cor: '#e88a92', mancha: '#b04a68', manchas: .6, relevo: .35, grao: 1.1, contorno: 1, borda: '#ffd4d0', lustro: .6, forma: FORMA, lado: THREE.DoubleSide };
  v.malha(g, { ...pele, opaco: .62 }, { em: [4, .72, -2], ordem: 3 }); v.malha(g.clone(), { ...pele, cor: '#c8607c', opaco: .62 }, { em: [4, -.02, -2], ordem: 2 }); v.muitas(bola(1, 10), { cor: '#7a3a78', relevo: .4, contorno: .8, borda: '#e8b8e0' }, 40, (i, o) => { const x = -6 + (i % 20) * 1.05, z = i < 20 ? .9 : -2.6; o.position.set(x + v.entre(-.2, .2), .34 + .16 * sin((x - 4) * 1.1), z); o.scale.set(.3, .17, .26); });
  const mae = Array.from({ length: 7 }, (_, i) => v.malha(discoBiconcavo(.8), HEMACIA, { em: [-3 + i * 2.4, 2.6 + (i % 3) * .5, -1.6 - (i % 2) * 1.6], gira: [i, i * .7, 0] })), D = '#6ff0d0', feto = Array.from({ length: 6 }, (_, i) => { const h = v.grupoVazio({ em: [1.6 + i * 1.5, -1.9 - (i % 2) * 1.1, (i % 3) * .5 - .6] }); const m = v.malha(discoBiconcavo(.82), { ...HEMACIA, cor: '#d8403a' }, { pai: h }); v.muitas(bola(.075, 5), { cor: D, luz: .4, relevo: .1, contorno: .8 }, 40, (k, o) => { const d = raio3(k, 40), hh = Math.hypot(d.x, d.z), q = Math.sqrt(1 - Math.abs(d.y)) * .95; o.position.set(d.x / hh * q * .82, (DISCO(q) + .03) * Math.sign(d.y) * .82, d.z / hh * q * .82); }, { pai: h }); return { h, m }; });
  const ab = anticorpos(v, 46), onde = espalhar(24), igg = v3(), cima = v3(0, 1, 0), alvo = [1, 3, 4], u0 = Array.from({ length: 22 }, (_, i) => ({ x: 1 + (i * 2.7) % 8, u: v.sorte(), z: v.entre(.2, 1.4) })); v.ponto('igg', () => igg); v.ponto('barreira', () => v3(6.9, .5, 1)); v.ponto('ataque', feto[3].h); v.ponto('rh', () => feto[0].h.localToWorld(v3(0, .3, .5))); v.ponto('mae', mae[3]);
  return t => {
    mae.forEach((m, i) => { m.position.x = ((-3 + i * 2.4 + t * .25 + 5) % 17) - 5; m.rotation.x = t * .2 + i; }); feto.forEach(({ h, m }, i) => { h.position.y = -1.9 - (i % 2) * 1.1 + sin(t * .4 + i) * .08; h.rotation.set(1 + sin(t * .2 + i) * .2, t * .1 + i, .2); (m.material as THREE.ShaderMaterial).uniforms.some.value = i === 4 ? .28 + .14 * sin(t * .5) : 0; });
    ab.mover((i, o) => { if (i < 24) { const k = alvo[Math.floor(i / 8)], d = onde[i]; o.position.copy(feto[k].h.position).addScaledVector(v3(d.x, d.y * .5, d.z).normalize(), 1.12); o.quaternion.setFromUnitVectors(cima, o.position.clone().sub(feto[k].h.position).normalize().negate()); o.scale.setScalar(.75); } else { const q = u0[i - 24], u = (q.u + t * .05) % 1; o.position.set(q.x + sin(t * .4 + i) * .2, mistura(3.2, -2.2, u), q.z); o.rotation.set(PI + sin(t * .5 + i) * .4, t * .3 + i, 0); o.scale.setScalar(.85 * suave(u * 6) * suave((1 - u) * 6)); if (i === 25) igg.copy(o.position); } });
  };
};

/** I^A i com I^B i: o único casal que pode ter os quatro tipos. */
const filhos: Lugar = v => {
  const T: { x: number; tp: ('A' | 'B')[]; g: [string, string] }[] = [{ x: 1.55, tp: ['A', 'B'], g: [ACUCAR.A, ACUCAR.B] }, { x: 3.75, tp: ['A'], g: [ACUCAR.A, NULO] }, { x: 5.95, tp: ['B'], g: [NULO, ACUCAR.B] }, { x: 8.15, tp: [], g: [NULO, NULO] }], par = (p: THREE.Object3D, g: [string, string], y: number, k: number) => [0, 1].map(q => comGenes(v, .42, .55, 1, q ? DELA : DELE, [[.72, g[q]]], { pai: p, em: [(q - .5) * .62 * k, y, 0], escala: k }, .13, .085));
  const pais = [[3, 'A'], [6.7, 'B']].map(([x, tp], i) => { const g = v.grupoVazio({ em: [x as number, 1.4, 0] }), h = hemacia(v, .98, [tp as 'A' | 'B'], 70, { pai: g, em: [-.85, 0, 0], gira: [1, 0, .2] }); return { g, h, c: par(g, i ? [ACUCAR.B, NULO] : [ACUCAR.A, NULO], 0, 1.05).map(m => { m.position.x += .95; return m; }) }; });
  const F = T.map(({ x, tp, g }) => { const c = v.grupoVazio({ em: [x, -1.1, .2] }); return { c, h: hemacia(v, .86, tp, 60, { pai: c, gira: [1, 0, .15] }), m: par(c, g, -1.55, .85) }; }), via = v.fibras(8, { cor: '#ffe0c8', luz: .4, opaco: .45, relevo: 0, contorno: .5 }, .018); let n = 0; pais.forEach(({ g }) => T.forEach(({ x }) => via.por(n++, v3(g.position.x, .5, -.4), v3(x, -.2, -.2), 0, 1))); via.pronto(); v.multidao(['#c4211f', '#e8b060'], 36, 11, 22, .2);
  v.ponto('mae', pais[0].c[1]); v.ponto('pai', pais[1].c[1]); v.ponto('ii', F[3].m[0]); v.ponto('O', F[3].h.ponta(5));
  return t => { pais.forEach(({ h, c }, i) => { h.rotation.set(1 + sin(t * .3 + i) * .1, t * .12, .2); c.forEach((m, q) => { m.rotation.y = t * .3 + q; }); }); F.forEach(({ c, h, m }, i) => { c.position.y = -1.1 + sin(t * .5 + i) * .06; h.rotation.set(1 + sin(t * .3 + i) * .12, t * .14 + i, .15); m.forEach((x, q) => { x.rotation.y = t * .3 + q + i; }); }); };
};

export const gruposSanguineos: Mergulho = {
  id: 'summary-biologia-alelos-multiplos-e-heranca-dos-grupos-sanguineos', materia: 'biologia', nome: 'O açúcar na superfície', orgaos: ['coelho'],
  atos: [
    { trilho: 'Alelos múltiplos', quando: 'Um gene, quatro versões', onde: 'Num gramado de coelhos', titulo: ['Quatro alelos,', 'dois por coelho.'], tom: 'linfa', lugar: coelhos, dura: 13,
      texto: 'Um único gene decide a pelagem destes quatro coelhos, e ele tem quatro versões na população. Mas cada coelho só leva duas, uma em cada cromossomo do par. Existe uma fila: o selvagem domina o chinchila, que domina o himalaia, que domina o albino.',
      gancho: 'E no sangue humano?',
      planos: vista(19, 15.5, 13.5, [4.6, -.9, 0]), retrato: .8,
      rotulos: [{ t: 'Selvagem, C', em: 'selvagem', d: 5, nota: 'Primeiro da fila: basta um alelo destes para a pelagem ser selvagem.' }, { t: 'Chinchila, cᶜʰ', em: 'chinchila', d: 5, nota: 'Domina o himalaia e o albino, mas é recessivo diante do selvagem.' }, { t: 'Himalaia, cʰ', em: 'himalaia', d: 5, nota: 'A enzima só funciona no frio. Por isso só orelhas, focinho, patas e cauda são escuros.' }, { t: 'Albino, cᵃ', em: 'albino', d: 5, nota: 'Último da fila: precisa de dois alelos iguais. Com quatro alelos, há dez genótipos possíveis.' }] },
    { trilho: 'Sistema ABO', quando: 'Três alelos', onde: 'Na superfície das hemácias', titulo: ['O tipo de sangue', 'é um açúcar.'], tom: 'sangue', lugar: superficies, dura: 13,
      texto: 'Toda hemácia aqui tem as mesmas hastes claras, a substância H. O alelo Iᴬ faz uma enzima que põe um açúcar na ponta; o Iᴮ põe outro. Quem tem os dois mostra os dois: é codominância. O alelo i não põe nada, e a haste fica nua. Esse é o tipo O.',
      gancho: 'Por que isso importa numa transfusão?',
      planos: vista(19, 16, 14.4, [4.4, -.4, 0]), retrato: .8,
      rotulos: [{ t: 'Tipo A', em: 'A', d: 4, nota: 'Genótipo IᴬIᴬ ou Iᴬi. O açúcar é a N-acetilgalactosamina.' }, { t: 'Tipo B', em: 'B', d: 4, nota: 'Genótipo IᴮIᴮ ou Iᴮi. O açúcar da ponta é a galactose.' }, { t: 'Tipo AB', em: 'AB', d: 4, nota: 'Só pode ser IᴬIᴮ. Os dois alelos aparecem por inteiro, sem meio-termo.' }, { t: 'Tipo O', em: 'O', d: 4, nota: 'Só pode ser ii. Sem antígeno A nem B, a hemácia passa sem ser reconhecida.' }],
      previsao: { pergunta: 'Sangue A entra numa pessoa do tipo B. O que acontece?', opcoes: ['As hemácias grudam', 'Nada muda'], certa: 0, porque: 'Quem é B tem anti-A no plasma desde sempre. Esses anticorpos ligam uma hemácia A à outra.' } },
    { trilho: 'Transfusão', quando: 'Nos primeiros minutos', onde: 'No plasma de quem é do tipo B', titulo: ['As que grudam', 'e as que passam.'], tom: 'sangue', lugar: transfusao, dura: 13,
      texto: 'As peças azuis são anticorpos anti-A. Eles agarram o açúcar amarelo e prendem uma hemácia na outra, até formar um grumo que entope o vaso. As hemácias sem açúcar na ponta, do tipo O, atravessam a cena soltas. Por isso o O doa hemácias para todos.',
      gancho: 'E o sinal de mais ou de menos?',
      planos: vista(19, 14.5, 12, [4.5, -.4, 0]), retrato: .8,
      rotulos: [{ t: 'Aglutinação', em: 'grude', d: 4, nota: 'O antígeno está na hemácia doada, e o anticorpo, no plasma de quem recebe.' }, { t: 'Anti-A', em: 'anti', d: 3.6, nota: 'Existe sem contato anterior com sangue A. Quem é AB não tem anti-A nem anti-B.' }, { t: 'Hemácia O', em: 'livre', d: 4.4, nota: 'Doa hemácias a todos, mas só recebe de O, porque seu plasma tem anti-A e anti-B.' }] },
    { trilho: 'Fator Rh', quando: 'Na segunda gestação', onde: 'Entre o sangue da mãe e o do feto', titulo: ['O anticorpo', 'que atravessa.'], tom: 'torax', lugar: placenta, dura: 13,
      texto: 'Em cima, o sangue de uma mãe Rh negativa; embaixo, o do feto Rh positivo. No parto do primeiro filho, ela entrou em contato com o fator Rh e guardou memória. Agora seus anticorpos, do tipo IgG, cruzam a placenta e destroem as hemácias do segundo.',
      gancho: 'E os filhos de um casal A e B?',
      planos: vista(19, 15, 13, [4.4, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'IgG', em: 'igg', d: 4, nota: 'Só esta classe atravessa a placenta. Anti-A e anti-B são, na maioria, IgM e ficam do lado da mãe.' }, { t: 'Fator Rh', em: 'rh', d: 4, nota: 'O antígeno D, em verde. O gene fica em outro cromossomo e é independente do ABO.' }, { t: 'Hemácia destruída', em: 'ataque', d: 4, nota: 'Causa anemia e icterícia. A vacina anti-Rh, dada após cada parto de filho Rh+, evita a memória.' }],
      previsao: { pergunta: 'Um casal A e B pode ter um filho O?', opcoes: ['Nunca', 'Sim, se os dois tiverem i'], certa: 1, porque: 'Iᴬi × Iᴮi: cada um pode dar o alelo i, e o filho ii tem sangue O.' } },
    { trilho: 'Os quatro filhos', quando: 'Um quarto para cada tipo', onde: 'Na família de um casal A e B', titulo: ['Dos dois', 'saem os quatro.'], tom: 'sangue', lugar: filhos, dura: 12,
      texto: 'Os pais são Iᴬi e Iᴮi. Cada um pode passar o alelo do açúcar ou o alelo i. Saem quatro filhos possíveis, com a mesma chance: AB, A, B e O. O último recebeu um i de cada lado e nasceu com as hastes nuas.',
      gancho: '',
      planos: vista(19, 16, 14, [4.5, -.35, 0]), retrato: .8,
      rotulos: [{ t: 'Mãe, Iᴬi', em: 'mae', d: 4, nota: 'A faixa clara é o alelo i. Se ela fosse IᴬIᴬ, nenhum filho seria O.' }, { t: 'Pai, Iᴮi', em: 'pai', d: 4, nota: 'Também precisa ser heterozigoto. A chance de cada tipo é de 25%.' }, { t: 'Genótipo ii', em: 'ii', d: 4, nota: 'Já um casal AB com O só tem filhos A ou B: nunca AB, nunca O.' }] },
  ],
  fecho: 'Casal A e B tem filho O se os dois forem heterozigotos: o filho é ii. Sem antígenos A nem B, a hemácia O pode ser doada a todos.',
};
