import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3 } from '../vivo';
import { bola, mitocondrias, vesiculas } from '../pecasCelula';
import { bicamada, Folha, nuvem, passeio } from '../pecasMembrana';
import { cilio, cinesina, cloroplasto, microtubulo, mitocondria } from '../pecasOrganela';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

/** Uma bactéria aberta em vidro, com o DNA em anel dentro: é o passado da mitocôndria. */
function bacteria(v: Parameters<Lugar>[0], L: number, cor: string, p: { pai?: THREE.Object3D; em?: [number, number, number]; gira?: [number, number, number] } = {}) {
  const r = L * .27, g0 = v.grupoVazio(p), corpo = new THREE.CapsuleGeometry(r, L - 2 * r, 18, 44, 20); corpo.rotateZ(Math.PI / 2);
  v.casca(corpo, { cor, relevo: .1, grao: 1.4, opaco: .3, contorno: 1.2, borda: '#ffe8d0', lustro: .7, mole: r * .1, onda: .5 }, { pai: g0, ordem: 4 });
  const anel = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, q = 1 + .35 * Math.sin(a * 5); return v3(Math.cos(a) * L * .2 * q, Math.sin(a) * r * .5 * q, Math.sin(a * 3) * r * .25); }); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(anel, true), 160, r * .05, 8, true), { cor: '#7cc4ff', contorno: 1, borda: '#ffffff', relevo: .1, luz: .4 }, { pai: g0 });
  v.muitas(bola(r * .06, 6), { cor: '#ffe6b0', relevo: .1, contorno: .8, luz: .15 }, 60, (_, o) => { o.position.set(v.entre(-.38, .38) * L, 0, 0).add(v.naEsfera(r * .75 * Math.sqrt(v.sorte())).setX(0)); }, { pai: g0 }); return g0;
}

const usina: Lugar = v => {
  const M = mitocondria(v, 9.6, { em: [4.6, 0, .6], gira: [-.26, .12, -.1] }); mitocondrias(v, 6, i => [v3(-2.4, 5, -7), v3(9.6, 5.4, -6), v3(12.5, -1.5, -7), v3(1.4, -6.4, -6), v3(8, -6.2, -7), v3(-5, -1, -8)][i], 3); v.multidao(['#c98a5a', '#5f9aa0'], 40, 13, 26, .25);
  const n = 90, prot = nuvem(v, bola(.045, 8), '#ff9ad0', n, 1.2), atp = nuvem(v, bola(.09, 8), '#8ff0ff', 16, .8), u0 = Array.from({ length: n }, () => ({ u: v.sorte(), a: v.entre(-.16, -.05), z: v.entre(-.5, 0) })), c0 = Array.from({ length: 16 }, () => { let x = 0, y = 0; do { x = v.entre(-4, 4); y = v.entre(-1.9, 1.9); } while (!M.livre(x, y)); return v3(x, y, v.entre(-.7, 0)); });
  v.ponto('crista', () => M.localToWorld(M.em(.2, -.08, 0))); v.ponto('matriz', () => M.lugar(3.1, -.2, -.4)); v.ponto('externa', () => M.lugar(-1.4, M.R, 0)); v.ponto('dna', () => M.dna.localToWorld(v3(-2.4, .2, 0))); v.ponto('entre', () => M.lugar(1.5, -M.R * .94, 0));
  return t => { M.rotation.y = .12 + Math.sin(t * .2) * .14; prot(t, (i, p) => { p.copy(M.em(u0[i].u + t * .004, u0[i].a * .6, u0[i].z * .4)); M.localToWorld(p); return .8 + .3 * Math.sin(t * 3 + i); }); atp(t, (i, p) => { p.copy(c0[i]).add(passeio(i, t, .12)); p.y -= .0047 * p.x * p.x; M.localToWorld(p); return .7; }); };
};

const folha: Lugar = v => {
  const C = cloroplasto(v, 9.8, { em: [4.6, 0, .7], gira: [.34, -.14, .08] }); v.multidao(['#7fb85c', '#4c8c50'], 46, 12, 26, .3); const luz = v.fibras(7, { cor: '#fff0a0', soma: true, luz: .22, relevo: 0, contorno: 0, opaco: .4 }, .3, 14); luz.malha.renderOrder = 9;
  const n = 70, foton = nuvem(v, bola(.06, 6), '#fffac0', n, 1.6), u0 = Array.from({ length: n }, (_, i) => ({ u: v.sorte(), k: i % C.pilhas.length, x: v.entre(-.3, .3), z: v.entre(-.3, .3) })), o2 = nuvem(v, bola(.09, 8), '#e8fbff', 40, .7), a = v3(), b = v3();
  const topo = (k: number) => { const q = C.pilhas[k]; return C.localToWorld(v3(q.x, q.y + q.n * C.alto / 2, q.z)); }; v.ponto('granum', () => topo(3)); v.ponto('tilacoide', () => { const q = C.pilhas[4]; return C.localToWorld(v3(q.x + q.r, q.y - C.alto, q.z)); }); v.ponto('estroma', () => C.localToWorld(v3(C.A * .13, -C.B * .72, -.3))); v.ponto('envoltorio', () => C.localToWorld(v3(-C.A * .55, C.B * .84, 0)));
  for (let i = 0; i < 7; i++) luz.por(i, v3(-1 + i * 1.5, 9, 2), v3(1 + i * 1.25, .2, .4), 0, 1); luz.pronto();
  return t => { C.rotation.y = -.14 + Math.sin(t * .18) * .16; foton(t, (i, p) => { const x = u0[i], u = (x.u + t * .3) % 1; a.copy(topo(x.k)).add(v3(x.x, 0, x.z)); b.copy(a).add(v3(-2.2, 9, 1.5)); p.lerpVectors(b, a, u); return 1 - trecho(u, .92, 1); }); o2(t, (i, p) => { const x = u0[i], u = (x.u + t * .09) % 1; p.copy(topo(x.k)).add(v3(x.x * 3, u * 4.5, x.z * 3 + .3)); return suave(u * 5) * suave((1 - u) * 4); }); };
};

/** A bactéria é engolida e não é digerida: sai da dobra com a membrana dela e a da célula. */
const engolida: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.raioDaBolsa.value = 2.55; f.u.balanco.value = .1; const pai = v.grupoVazio();
  bicamada(v, f, { raio: 15, passo: .4, frente: .06, fundo: 7, cabeca: '#e58a5a', dentro: '#d9734f' }, { pai }); const B = bacteria(v, 3.1, '#b87ad8'), outras = [[-6, 4, -5], [5.4, 4.4, -6], [8, 2.8, -4]].map((e, i) => bacteria(v, 2.2, i === 1 ? '#6cc47c' : '#b87ad8', { em: e as [number, number, number], gira: [0, i, i * .6] }));
  vesiculas(v, 60, () => v3(v.entre(-9, 9), v.entre(-10, -6.4), v.entre(-7, -1)), ['#7fb8c9', '#d98f70', '#b9e3da'], .16); mitocondrias(v, 4, i => v3([-5.5, 5.6, 8, -8][i], [-6.4, -7.6, -4.4, -4.2][i], -3), 1.6, '#b87ad8'); v.multidao(['#c98a5a', '#5f9aa0'], 40, 12, 24, .3);
  v.ponto('bacteria', B); v.ponto('dela', () => B.localToWorld(v3(-1.2, .62, .3))); v.ponto('hospedeira', () => f.em(9.4, 0, .9)); v.ponto('bolsa', () => f.em(3.4, 0, -.9));
  return t => { const c = ciclo(t, .05, .72), fim = 1 - trecho(c, .95, 1), chega = trecho(c, .02, .2), D = trecho(c, .16, .62) * fim, S = trecho(c, .64, .8) * fim; f.u.bolsa.value = D; f.u.solta.value = S; const rc = 2.55 * 2.86, k = 3.05 * Math.max(D, .02), ro = rc / k, fundo = -ro * (1 - Math.cos(k)); B.position.set(0, mistura(mistura(5, 1.5, chega), fundo + mistura(1.5, 2.55, D), D) - S * 3.2, -.35); B.rotation.set(0, Math.sin(t * .3) * .15, .12 + Math.sin(t * .5) * .06); B.scale.setScalar(mistura(1, 1.06, D)); outras.forEach((o, i) => { o.rotation.y = t * .1 + i; o.position.y += Math.sin(t * .6 + i) * .002; }); };
};

/** O lisossomo encosta, funde e esvazia as enzimas sobre o que foi engolido. */
const digestao: Lugar = v => {
  const V = { cor: '#8cc8f0', relevo: .08, grao: 1, opaco: .18, contorno: 1.25, borda: '#ecf8ff', lustro: .9, mole: .14, onda: .35 }, F = v.casca(bola(1, 40), V, { em: [4, -.2, 0], ordem: 5 }), X = bacteria(v, 2.6, '#8ccf5c'), corpos: THREE.Object3D[] = []; X.traverse(o => { if ((o as THREE.Mesh).isMesh) corpos.push(o); });
  const Lis = v.casca(bola(1, 34), { ...V, cor: '#ff8f5c', opaco: .3, borda: '#fff0dc' }, { ordem: 6 }), n = 120, enz = nuvem(v, v.proteina(.11, 3, 2), '#ffb03c', n, .5), d = Array.from({ length: n }, () => v.naEsfera(Math.cbrt(v.sorte()))), rest = nuvem(v, bola(.07, 6), '#d8ff9c', 90, .7), r0 = Array.from({ length: 90 }, () => ({ d: v.naEsfera(), u: v.sorte() }));
  const LE = v3(8.1, 2.6, .3), outros = [v3(1, 4.4, -5), v3(9.4, -3.8, -4), v3(-1.6, -3.9, -5)].map(p => v.casca(bola(.85, 16), { ...V, cor: '#ff8f5c', opaco: .4 }, { em: p.toArray() })), velha = mitocondrias(v, 5, i => [v3(9.6, .3, -3), v3(-1, 1.6, -5), v3(6.6, 5, -5), v3(2, -5, -4), v3(11.6, 3, -6)][i], 1.8); velha.renderOrder = 0; v.multidao(['#c98a5a', '#5f9aa0', '#b56a72'], 50, 11, 25, .3); const fv = v3(), lv = v3();
  v.ponto('lisossomo', () => lv.clone().add(v3(0, .9, .4))); v.ponto('fagossomo', () => v3(2.4, 1.6, .8)); v.ponto('enzimas', () => lv.clone().add(v3(-.4, -.3, .7))); v.ponto('alvo', X);
  return t => {
    const c = ciclo(t, .05, .39), chega = trecho(c, .04, .3), funde = trecho(c, .3, .5), come = trecho(c, .5, .82), fim = trecho(c, .94, 1), R = mistura(2.35, 2.62, funde); F.scale.set(R, R * .96, R); fv.set(4, -.2, 0); const lado = v3(.78, .56, .1).normalize(); lv.copy(LE).lerp(fv.clone().addScaledVector(lado, 3.35), chega).lerp(fv.clone().addScaledVector(lado, 1.7), funde); lv.lerp(LE, fim); Lis.position.copy(lv); Lis.scale.setScalar(Math.max(.001, 1.05 * (1 - funde * .55) * (1 - trecho(c, .44, .54)) + 1.05 * fim)); Lis.visible = Lis.scale.x > .01;
    X.position.set(4 + Math.sin(t * .4) * .1, -.2 + Math.sin(t * .5) * .1, 0); X.rotation.set(0, .3, .5 + Math.sin(t * .3) * .1); const some = come * (1 - fim); corpos.forEach(m => { unis(m).some.value = some * 1.05; m.visible = some < .99; });
    enz(t, (i, p) => { const dentro = trecho(funde * 1.6 - (i / n) * .6, 0, 1) * (1 - fim); p.copy(lv).addScaledVector(d[i], .85).lerp(v3(4, -.2, 0).addScaledVector(d[i], 2.05).add(passeio(i, t, .14)), dentro); return 1; }); rest(t, (i, p) => { const u = (r0[i].u + t * .07) % 1; p.set(4, -.2, 0).addScaledVector(r0[i].d, mistura(.5, 4.2, u)); return come * (1 - fim) * suave(u * 6) * suave((1 - u) * 5); }); outros.forEach((o, i) => { o.position.y += Math.sin(t * .5 + i) * .0015; });
  };
};

const trilhos: Lugar = v => {
  const T = v.grupoVazio({ em: [4.2, -2.5, 0], gira: [.1, .28, .14] }), r = .72; microtubulo(v, 30, r, { pai: T }); [[-3.4, -5, .5], [3.6, -6.5, -.35], [-6, -9, .1]].forEach(([y, z, g]) => microtubulo(v, 34, r * .9, { em: [4, y, z], gira: [0, .2, g] }, 2)); v.malhaDeFibras('#e87c8c', 20, 11, 19, .05); [[3.4, 6.2], [3.8, 5.1]].forEach(([a, b], k) => v.tubo([v3(-6, a + 3, -4.6 - k), v3(2, a + .6, -4.2 - k), v3(8, b - 2.6, -4 - k), v3(15, b - 6, -4.6 - k)], .11, { cor: '#f07c8c', mancha: '#b03c5c', manchas: .6, relevo: .3, grao: 4, contorno: .9, borda: '#ffdce0' }, undefined, 160, 9)); v.multidao(['#c98a5a', '#5f9aa0'], 50, 11, 24, .25);
  const carga = v.grupoVazio(), K = cinesina(v, r * .62, carga, { pai: T, em: [0, r * 1.05, 0] }); v.casca(bola(1.2, 34), { cor: '#7cb8f8', relevo: .08, grao: 1.2, opaco: .26, contorno: 1.2, borda: '#f0f8ff', lustro: .9, mole: .08, onda: .4 }, { pai: carga, em: [0, 1.1, 0], ordem: 5 }); v.muitas(v.proteina(.15, 7, 2), { cor: '#ffd65a', relevo: .3, grao: 2, contorno: .8, luz: .15 }, 34, (_, o) => { o.position.copy(v.naEsfera(.95 * Math.cbrt(v.sorte()))).add(v3(0, 1.1, 0)); o.scale.setScalar(v.entre(.7, 1.2)); }, { pai: carga });
  const longe = v.grupoVazio(), outra = cinesina(v, r * .5, longe, { em: [4, -3.4 + r, -5], gira: [0, .2, .5] }); v.malha(bola(1.1, 20), { cor: '#e8a05c', relevo: .1, contorno: .9 }, { pai: longe, em: [0, 1, 0] });
  v.ponto('trilho', () => T.localToWorld(v3(3.6, r, .4))); v.ponto('pe', K.pes[0]); v.ponto('carga', () => carga.localToWorld(v3(-.6, 1.8, .7))); v.ponto('actina', () => v3(8, 2.55, -4));
  return t => { K.andar((((t - 21) * .75 + 4.4) % 9 + 9) % 9 - 4.4); outra.andar(((t * .5) % 14) - 7); carga.rotation.z = Math.sin(t * .8) * .06; };
};

const remo: Lugar = v => {
  const A = cilio(v, 1.75, 6.6, { em: [4.7, -4.3, -1], gira: [.72, 0, -.1] }, { corte: .84, amplitude: .26 }), roda = [v3(-2.6, -6, -4.5), v3(.8, -6.4, -7), v3(8.6, -6.4, -5), v3(11.4, -6, -7.5), v3(5, -6.6, -9.5), v3(-5, -6, -8)].map((p, i) => cilio(v, .8, 6.4, { em: p.toArray(), gira: [.3, 0, 0] }, { corte: 1.0 - .02 * i, amplitude: .5 }));
  const n = 90, muco = nuvem(v, v.proteina(.2, 4, 2), '#d8f0b0', n, .15), u0 = Array.from({ length: n }, () => v3(v.entre(-7, 13), v.entre(1, 5), v.entre(-9, -2))); v.multidao(['#9fd0c0', '#c98a5a'], 40, 12, 24, .25); const topo = (r: number, a: number) => { const y = A.L, k = A.amp.value * A.L, d = k * Math.sin(A.fase.value - 2.2); return A.localToWorld(v3(Math.cos(a) * r + d, y - Math.abs(k) * .22, Math.sin(a) * r)); };
  v.ponto('par', () => topo(A.Q, 2.2)); v.ponto('centro', () => topo(0, 0)); v.ponto('dineina', () => topo(A.Q * 1.05, .55)); v.ponto('capa', () => { const y = .55, k = y * y * A.amp.value * A.L; return A.localToWorld(v3(k * Math.sin(A.fase.value - y * 2.2) - A.R * .9, y * A.L, A.R * .4)); });
  return t => { A.fase.value = t * 1.5; roda.forEach((c, i) => { c.fase.value = t * 2.4 - i * .8; }); muco(t, (i, p) => { p.copy(u0[i]); p.x = ((p.x + 7 + t * .5) % 20) - 7; p.add(passeio(i, t, .2)); return 1; }); };
};

export const citoplasmaDois: Mergulho = {
  id: 'summary-biologia-citoplasma-estrutura-e-componentes-ii', materia: 'biologia', nome: 'Hóspedes, limpeza e trilhos',
  atos: [
    { trilho: 'Mitocôndria', quando: 'Aberta ao meio', onde: 'Dentro da usina', titulo: ['Dobrar', 'para caber mais.'], tom: 'citosol', lugar: usina, dura: 12,
      texto: 'Siga a linha clara de dentro com o dedo: ela é uma membrana só, que entra e sai em cada dobra. As dobras são as cristas. Quanto mais dobra, mais espaço para as enzimas douradas que fabricam ATP. É por isso que o músculo do coração, que nunca para, é lotado de mitocôndrias.',
      gancho: 'E a usina das plantas?',
      planos: [{ u: 0, de: [1, 3, 21], para: [3.2, 0, 0] }, { u: .5, de: [3, 1.4, 16], para: [3.8, -.8, 0] }, { u: 1, de: [4.4, .8, 12], para: [4, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Crista', em: 'crista', d: 4, nota: 'Dobra da membrana interna. Nela fica a cadeia respiratória.' }, { t: 'Matriz', em: 'matriz', d: 4, nota: 'O miolo da organela. É onde acontece o ciclo de Krebs.' }, { t: 'Entre as membranas', em: 'entre', d: 4, nota: 'Espaço estreito onde os prótons se acumulam antes de voltar e mover a fábrica de ATP.' }, { t: 'DNA em anel', em: 'dna', d: 3.4, nota: 'Próprio da mitocôndria e circular, como o de uma bactéria.' }] },
    { trilho: 'Cloroplasto', quando: 'Aberto ao meio', onde: 'Dentro de uma folha', titulo: ['Pilhas', 'que bebem luz.'], tom: 'linfa', lugar: folha, dura: 12,
      texto: 'O cloroplasto também tem duas membranas por fora, mas guarda um terceiro sistema: os tilacoides, discos verdes empilhados. É neles que a clorofila capta a luz. No líquido em volta, o estroma, o gás carbônico vira açúcar. E a planta também tem mitocôndrias: ela respira o dia inteiro.',
      gancho: 'Por que elas têm DNA próprio?',
      planos: [{ u: 0, de: [1, 4, 21], para: [3.2, 0, 0] }, { u: .5, de: [3, 2.6, 16], para: [3.8, -.8, 0] }, { u: 1, de: [4.6, 2, 12], para: [4, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Granum', em: 'granum', d: 4, nota: 'Uma pilha de tilacoides. O plural é grana.' }, { t: 'Tilacoide', em: 'tilacoide', d: 3.4, nota: 'Na membrana dele acontece a etapa clara, que quebra a água e solta oxigênio.' }, { t: 'Estroma', em: 'estroma', d: 4, nota: 'Onde ocorre o ciclo de Calvin. Também guarda DNA circular, ribossomos e amido.' }, { t: 'Dupla membrana', em: 'envoltorio', d: 4, nota: 'Igual à da mitocôndria. Os tilacoides são um sistema a mais.' }],
      previsao: { pergunta: 'De onde veio o DNA da mitocôndria?', opcoes: ['Do núcleo', 'De uma bactéria'], certa: 1, porque: 'Ele é circular e parecido com o de bactérias. A organela já foi um ser vivo independente.' } },
    { trilho: 'Endossimbiose', quando: 'Há cerca de 2 bilhões de anos', onde: 'Na superfície de uma célula antiga', titulo: ['Engolida,', 'mas não digerida.'], tom: 'agua', lugar: engolida, dura: 13,
      texto: 'Uma célula grande engole uma bactéria que sabia usar oxigênio. Em vez de virar comida, ela fica: ganha abrigo e paga em energia. Repare nas duas membranas do fim. A de dentro é da bactéria; a de fora veio da célula. Com outra bactéria, a que fazia fotossíntese, surgiu o cloroplasto.',
      gancho: 'E quando é para digerir?',
      planos: [{ u: 0, de: [-4.6, 2.4, 20], para: [-2.6, 0, 0] }, { u: .5, de: [-3.6, 0, 17], para: [-2.8, -3.3, 0] }, { u: 1, de: [-2.8, -2, 16], para: [-2.6, -5, 0] }], retrato: .85,
      rotulos: [{ t: 'Membrana da bactéria', em: 'dela', d: 4, nota: 'Com o tempo, vira a membrana interna da mitocôndria.' }, { t: 'Membrana da célula', em: 'hospedeira', d: 4, nota: 'Envolve a bactéria e vira a membrana externa.' }, { t: 'Futura mitocôndria', em: 'bacteria', d: 4.4, nota: 'Provas da origem: DNA circular próprio, ribossomos de bactéria e divisão independente da célula.' }] },
    { trilho: 'Lisossomo', quando: 'Limpeza', onde: 'No meio do citoplasma', titulo: ['O estômago', 'da célula.'], tom: 'citosol', lugar: digestao, dura: 13,
      texto: 'Aqui a bactéria engolida não teve sorte. O lisossomo, em laranja, encosta na bolsa e se funde com ela. As enzimas que ele carrega só trabalham bem em meio ácido, perto de pH 5, e desmontam tudo. O que serve é reaproveitado. Organelas velhas têm o mesmo fim.',
      gancho: 'Quem leva as coisas de um lugar a outro?',
      planos: [{ u: 0, de: [1, 1.6, 20], para: [3.2, .1, 0] }, { u: .5, de: [3, .8, 16], para: [3.9, -.8, 0] }, { u: 1, de: [4.4, .4, 12.5], para: [4.2, -.9, 0] }], retrato: .85,
      rotulos: [{ t: 'Lisossomo', em: 'lisossomo', d: 4, nota: 'Nasce no complexo golgiense. Não confunda com o peroxissomo, que quebra água oxigenada com a catalase.' }, { t: 'Bolsa digestiva', em: 'fagossomo', d: 5, nota: 'Trouxe para dentro o que a célula engoliu, sem misturar com o citosol.' }, { t: 'Enzimas ácidas', em: 'enzimas', d: 3.4, nota: 'Se poucas vazam, quase não agem no pH 7 do citosol.' }],
      previsao: { pergunta: 'E se muitos lisossomos se romperem de uma vez?', opcoes: ['Nada acontece', 'A célula se digere'], certa: 1, porque: 'É a autólise. Mesmo trabalhando mal no pH 7, tanta enzima destrói a célula. É assim que o girino perde a cauda.' } },
    { trilho: 'Citoesqueleto', quando: 'Transporte', onde: 'Sobre um microtúbulo', titulo: ['Um passo', 'de cada vez.'], tom: 'citosol', lugar: trilhos, dura: 12,
      texto: 'Isto existe dentro de você agora. Uma proteína motora, a cinesina, anda sobre um trilho feito de tubulina e puxa uma vesícula muito maior que ela. Cada passo gasta um ATP. Os trilhos também dão forma à célula e montam o fuso que separa os cromossomos.',
      gancho: 'E para mover a célula inteira?',
      planos: [{ u: 0, de: [0, 2.4, 19], para: [3, .3, 0] }, { u: .5, de: [2.4, 1.4, 15.5], para: [3.6, -.3, 0] }, { u: 1, de: [3.8, .6, 12], para: [4, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Microtúbulo', em: 'trilho', d: 4, nota: 'Tubo oco de tubulina. Forma o fuso mitótico, os centríolos, os cílios e os flagelos.' }, { t: 'Proteína motora', em: 'pe', d: 3.4, nota: 'Um pé segura no trilho enquanto o outro avança.' }, { t: 'Vesícula', em: 'carga', d: 4.4, nota: 'Vai do Golgi para a membrana, ou do corpo do neurônio até a ponta do axônio.' }, { t: 'Actina', em: 'actina', d: 4.4, nota: 'Filamento mais fino. Com a miosina, contrai o músculo e corta a célula ao meio na divisão.' }] },
    { trilho: 'Cílio', quando: 'Movimento', onde: 'Na superfície da traqueia', titulo: ['Nove em volta,', 'dois no centro.'], tom: 'linfa', lugar: remo, dura: 12,
      texto: 'Cortamos um cílio: são nove pares de microtúbulos em volta e dois no meio, o padrão 9+2. Os braços vermelhos puxam um par contra o outro, e o cílio se curva. São centenas batendo juntos.',
      gancho: '',
      planos: [{ u: 0, de: [1, 4, 19], para: [3, -.8, 0] }, { u: .5, de: [2.6, 3.6, 15], para: [3.4, -1.3, 0] }, { u: 1, de: [3.6, 4.4, 11.5], para: [3.6, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Par periférico', em: 'par', d: 3.6, nota: 'O centríolo é diferente: tem nove trincas e nada no centro, o padrão 9+0.' }, { t: 'Par central', em: 'centro', d: 3.4, nota: 'Presente em cílios e flagelos de eucariontes. O flagelo da bactéria é outra coisa: um fio que gira.' }, { t: 'Dineína', em: 'dineina', d: 3.2, nota: 'Motor que gasta ATP e faz um par deslizar sobre o outro.' }, { t: 'Membrana do cílio', em: 'capa', d: 4.4, nota: 'É a própria membrana da célula, esticada. Na traqueia, a batida empurra o muco para fora.' }] },
  ],
  fecho: 'DNA próprio, dupla membrana e divisão independente contam que a mitocôndria já foi bactéria. Lisossomo rompido em massa é autólise.',
};
