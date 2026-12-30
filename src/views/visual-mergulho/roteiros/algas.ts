import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { bosque, cardume, corrente, feixes, lamina, O2, type Pe } from '../pecasEcologia';
import { clamidomonas, diatomacea, DINO, dinoflagelado, espirogira, filamentoAzul, volvox } from '../pecasAlgas';

const { sin, cos, PI } = Math;
/** O modelo vem quase preto; a cor de cada grupo entra aqui, e a base fica presa enquanto a ponta balança. */
const fronde = (D: number, a: string, b: string): Partial<OpcoesDoTecido> => ({ contorno: .55, borda: '#ffe8a8', lustro: .8, luz: .08, relevo: .08, lado: THREE.DoubleSide, pinta: `float n = texture(ruido, vP * 1.2).r; cor = mix(${a}, ${b}, smoothstep(.3, .7, n) * .7 + .3 * smoothstep(${(-D * .4).toFixed(2)}, ${(D * .45).toFixed(2)}, vP.y));`, forma: `vec3 forma(vec3 p) { float k = smoothstep(${(-D * .5).toFixed(2)}, ${(D * .5).toFixed(2)}, p.y); p.x += ${(D * .07).toFixed(3)} * k * sin(tempo * .8 + p.y * ${(5 / D).toFixed(2)}); p.z += ${(D * .05).toFixed(3)} * k * cos(tempo * .6 + p.y * ${(4 / D).toFixed(2)}); return p; }` });
const PARDA = ['vec3(.2, .12, .02)', 'vec3(.78, .52, .1)'] as const;
const kelp = (v: Vivo, D: number, pes: readonly Pe[], y: number) => bosque(v, 'alga-parda', D, pes, y, fronde(D, ...PARDA));
/** O escaneamento traz um disco de areia em volta da pedra; aqui só a pedra e as algas ficam. */
const pedraVerde = (v: Vivo, D: number) => criatura(v, 'pedra-alga', D, {}, { contorno: .4, borda: '#e8ffd0', lustro: .5, pinta: `if (length(vG.xz) > ${(D * .2).toFixed(2)} + ${(D * .02).toFixed(2)} * sin(atan(vG.z, vG.x) * 7.)) discard; float g = cor.g - max(cor.r, cor.b); cor = mix(cor * 1.1, vec3(.24, .66, .14) * (.5 + 1.4 * cor.g), smoothstep(.0, .05, g));` });

const floresta: Lugar = v => {
  const Y = -3.1; chao(v, Y, '#8a8458', '#3a4a38'); feixes(v, 10, 4, 7.5, '#f4ffd0'); const po = poeira(v, 150, '#f0ffd8', .022), F = cardume(v, .5, 26, (i, t, q) => { const u = (i * .618 + t * .02) % 1; q.position.set(12 - u * 13, 1.2 + .7 * sin(i * 2.1) + .15 * sin(t + i), -3.6 + 1.6 * cos(i * 1.7)); q.rotation.y = -PI / 2 + .2 * sin(t * .4 + i); });
  kelp(v, 9, [[1, -5], [3, -7], [8.6, -5], [10.6, -4], [12, -7], [5.6, -8], [-1.5, -7]], Y - .1); const P = criatura(v, 'pedra-musgo', 3.4, { em: [6, 0, .2], gira: [0, 1.1, 0] }, { contorno: .3 }); encosta(P, Y - .5); const K = v.grupoVazio({ em: [5.8, -.05, .3] }); K.add(criatura(v, 'alga-parda', 5.4, {}, fronde(5.4, ...PARDA))); encosta(K, Y + .55); const B = v.grupoVazio({ em: [7.9, 0, -.5], gira: [0, 1, 0] }); B.add(criatura(v, 'alga-parda-baixa', 4, {}, fronde(4, ...PARDA))); encosta(B, Y);
  v.ponto('lamina', () => v3(6.2, 1.1, .5)); v.ponto('estipe', () => v3(5.8, -1, .5)); v.ponto('base', () => v3(5.8, -2.3, .9)); return t => { po(t); F(t); };
};

const gota: Lugar = v => {
  const po = poeira(v, 160, '#e8ffe0', .022); v.multidao(['#4a9a5a', '#7ac06a', '#3a8a8a'], 46, 9, 22, .24); const V = volvox(v, 1.35, { em: [6.2, -.75, 0] }), C = clamidomonas(v, .5, { em: [8.4, -.05, .3], gira: [0, .3, -.6] }), c2 = clamidomonas(v, .42, { em: [3.4, 1.6, -1.6], gira: [0, 0, .5] }), E = espirogira(v, 5.6, .3, { em: [6.6, -2.75, .2], gira: [.2, .1, .1] }); espirogira(v, 9, .32, { em: [9, 2.6, -4], gira: [0, .3, -.4] }, 7); filamentoAzul(v, [v3(3.2, .9, .3), v3(4.1, .55, .5), v3(4.7, .9, .4), v3(5.4, 1.25, .1), v3(6.4, .95, -.2)], .115, 26);
  v.ponto('volvox', () => v3(6.2, .6, .4)); v.ponto('clamido', () => v3(8.4, .75, .3)); v.ponto('spiro', () => v3(6.6, -2.45, .5)); v.ponto('ciano', () => v3(4.3, .85, .5)); return t => { po(t); V.rotation.set(t * .1, t * .16, 0); C.position.set(8.2 + .3 * sin(t * .5), -.05 + .2 * sin(t * .7), .3); C.rotation.z = -.6 + .3 * sin(t * .4); c2.position.x = 3.4 + .4 * sin(t * .3); E.rotation.x = .2 + .2 * sin(t * .3); };
};

const luz: Lugar = v => {
  const S = 2.3, fundo = (x: number) => mistura(.35, -3.05, THREE.MathUtils.smoothstep(x, 3.2, 8)), t0 = new THREE.PlaneGeometry(40, 18, 200, 80); t0.rotateX(-PI / 2); v.malha(t0, { cor: '#b89a68', mancha: '#5a5238', manchas: .7, relevo: .8, grao: .9, contorno: .1, lustro: .1, forma: 'vec3 forma(vec3 p) { float x = p.x + 6.; return vec3(p.x, mix(.35, -3.05, smoothstep(3.2, 8., x)) - .12 + .12 * sin(x * 1.9 + p.z) * sin(p.z * 1.3), p.z); }' }, { em: [6, 0, -7] }); lamina(v, S, '#bfeaff', { em: [5, -7], opaco: .4 }); const po = poeira(v, 120, '#e8f8ff', .02);
  const cores = [['#ff2010', 4.2, 2.1], ['#ffa010', 5.2, 3], ['#30ff50', 6.3, 4.4], ['#3a70ff', 7.7, 6.4]] as const; for (const [cor, x, L] of cores) for (const [dz, k] of [[.7, 1], [.3, .7]]) { const g = new THREE.PlaneGeometry(.95 * k, L, 1, 40); g.translate(0, -L / 2, 0); v.malha(g, { cor, relevo: 0, contorno: 0, lustro: 0, luz: 1, opaco: .5, soma: true, lado: THREE.DoubleSide, pinta: 'float b = sin(vUv.x * 3.14159); alfa = b * b * smoothstep(0., .45, vUv.y) * (.85 + .15 * sin(tempo * 1.3 + vUv.y * 9.));' }, { em: [x, S, dz], ordem: 6 }); }
  const A = v.grupoVazio({ em: [4.1, 0, 0] }); A.add(pedraVerde(v, 4.4)); A.position.y = fundo(4.1) + .1; bosque(v, 'alga-parda-baixa', 2.1, [[6, -.3, 1, 0], [6.6, -1.1, .9, 2], [5.6, -1.3, 1, 4]], -1.75, fronde(2.1, ...PARDA)); const R = v.grupoVazio({ em: [7.8, 0, .1], gira: [0, .5, 0] }); R.add(criatura(v, 'alga-calcaria', 1.6, {}, { contorno: .5, borda: '#ffd8e0', lustro: .5 })); encosta(R, -3.15); const R2 = v.grupoVazio({ em: [9.1, 0, -.9], gira: [0, 2.3, 0] }); R2.add(criatura(v, 'alga-calcaria', 1.9, {}, { contorno: .5, borda: '#ffd8e0' })); encosta(R2, -3.2);
  v.ponto('verde', () => v3(4.3, 1, .4)); v.ponto('parda', () => v3(6.2, -.6, .3)); v.ponto('verm', () => v3(7.6, -1.9, .4)); return t => { po(t); };
};

const funda: Lugar = v => {
  const Y = -3; chao(v, Y, '#3a4a5a', '#1a2434'); const po = poeira(v, 170, '#a8d0ff', .02), R = v.grupoVazio({ em: [5.8, 0, 0], gira: [0, .35, 0] }); R.add(criatura(v, 'alga-calcaria', 3.9, {}, { contorno: .6, borda: '#ffc8d8', lustro: .6, luz: .12 })); encosta(R, Y - .15); for (const [x, z, D, a] of [[8.4, -1.4, 2.6, 2], [2.4, -2.6, 2.6, 4], [10.4, -4, 3.6, 1]] as const) { const G = v.grupoVazio({ em: [x, 0, z], gira: [0, a, 0] }); G.add(criatura(v, 'alga-calcaria', D, {}, { contorno: .5, borda: '#ffc8d8' })); encosta(G, Y - .1); } const pg = v.grupoVazio({ em: [8.3, .3, -1], gira: [0, .3, 0] }); pg.add(criatura(v, 'pargo', 1.8, {}, { contorno: .5 }));
  const f = corrente(v, bola(1, 14), { cor: '#4a8aff', luz: 1, contorno: .9, borda: '#d8e8ff', relevo: 0 }, 60, .055, (i, u) => { const a = i * 2.39996, r = 1.15 * Math.sqrt((i % 20 + .5) / 20); return v3(5.8 + cos(a) * r + (1 - u) * 1.1, mistura(3.4, -1.9 + 1.5 * (1 - r / 1.2), u), .3 + sin(a) * .7); }, .16), o2 = corrente(v, O2.g, O2.o, 22, .7, (i, u) => { const a = i * 2.39996; return v3(5.8 + cos(a) * (.8 + u * .7), mistura(-1.4, 1.4, u), .9 + .4 * sin(a)); }, .09);
  v.ponto('foton', () => v3(6.6, .85, .6)); v.ponto('alga', () => v3(4.9, -.95, .7)); v.ponto('o2', () => v3(7.2, -.2, .9)); return t => { po(t); f(t); o2(t); pg.position.set(8.3 + .4 * sin(t * .3), .3 + .1 * sin(t * .6), -1); };
};

const plancton: Lugar = v => {
  feixes(v, 9, 4, 8, '#f4ffe8'); const po = poeira(v, 190, '#e8ffe8', .022), ds = ([['redonda', 5.4, -.55, .4, 1.05, [.3, .5, 0]], ['naveta', 7.8, -.1, .1, 1.05, [.4, .2, .5]], ['redonda', 8.2, -2.4, -.8, .75, [-.5, -.6, 0]], ['naveta', 4.7, -2.65, .4, .95, [.2, .3, -.3]], ['redonda', 3.4, 1.4, -2.2, .7, [.4, .9, 0]], ['naveta', 10.2, 1.6, -3, 1.1, [0, .5, -.7]], ['redonda', 1.5, -1, -4, .9, [.2, -.6, 0]], ['naveta', 6.6, 2.2, -3.4, 1, [.3, 0, .2]]] as const).map(([k, x, y, z, r, g], i) => ({ G: diatomacea(v, r, k, { em: [x, y, z], gira: g }), y, i, g }));
  const D = [[6.7, -1.85, .6, .3], [3.8, .35, .2, .24], [9.4, .6, -2, .34], [6.2, 1.1, -1, .22]].map(([x, y, z, r], i) => ({ m: v.malha(dinoflagelado(r), DINO, { em: [x, y, z], gira: [.2, i, .4 - i * .3] }), y })), Co = v.grupoVazio({ em: [8.2, 1, -2.2], gira: [0, .4, 0] }); Co.add(criatura(v, 'copepode', 1.8, {}, { contorno: .8 })); const o2 = corrente(v, O2.g, O2.o, 46, .8, (i, u) => { const c = [[5.4, -.55], [7.8, -.1], [8.2, -2.4], [4.7, -2.65]][i % 4], a = i * 2.39996; return v3(c[0] + cos(a) * (.5 + .5 * u) + .15 * sin(u * 6 + i), c[1] + u * 3, .9 + .4 * sin(a)); }, .09);
  v.ponto('diat', () => v3(5.4, .55, .5)); v.ponto('nav', () => v3(7.8, .45, .3)); v.ponto('dino', () => v3(6.7, -1.35, .7)); return t => { po(t); o2(t); ds.forEach(({ G, y, i, g }) => { G.position.y = y + .1 * sin(t * .5 + i); G.rotation.set(g[0] + .15 * sin(t * .3 + i), g[1] + .25 * sin(t * .22 + i), g[2]); }); D.forEach(({ m, y }, i) => { m.position.y = y + .15 * sin(t * .8 + i * 2); m.rotation.y = i + t * .8; }); };
};

const mare: Lugar = v => {
  const Y = -3.1; chao(v, Y, '#6a5a48', '#2a2a28'); const po = poeira(v, 120, '#ffc8a8', .022); lamina(v, 2, '#c85a3a', { em: [5, -7], opaco: .55 }); const N = 520, g = v.muitas(dinoflagelado(.085), DINO, N, () => {}), o = new THREE.Object3D(), anda = (t: number) => { for (let i = 0; i < N; i++) { const a = (i * .618) % 1, b = (i * .377) % 1, c = (i * .737) % 1; o.position.set(-2 + 15 * ((a + t * .004) % 1), 1.8 - 3.1 * c * c + .08 * sin(t + i), -7 + 8.2 * b); o.rotation.set(i, t * .7 + i, i * 2); o.scale.setScalar(.7 + .7 * b); o.updateMatrix(); g.setMatrixAt(i, o.matrix); } g.instanceMatrix.needsUpdate = true; }; anda(0);
  const gr = v.malha(dinoflagelado(.42), DINO, { em: [4.4, .35, .8], gira: [.2, .4, .3] }), M = v.grupoVazio({ em: [6.4, 0, .1], gira: [0, .4, 0] }); M.add(criatura(v, 'mexilhoes', 8.6, {}, { contorno: .4, lustro: .9, borda: '#e0f0ff', opaco: .99, denso: true, pinta: 'float r = length(vP.xz) + .5 * (texture(ruido, vP * .22).r - .5); if (r > 1.65) discard; alfa = smoothstep(1.65, 1.5, r);' })); encosta(M, Y - .1); const tx = corrente(v, bola(1, 12), { cor: '#c86aff', luz: .7, contorno: .9, borda: '#f4e0ff', relevo: 0 }, 70, .05, (i, u) => { const a = i * 2.39996; return v3(6.4 + cos(a) * mistura(1.9, .6, u), mistura(.6, -1.95, u), .8 + sin(a) * .6 + .1 * sin(u * 8 + i)); }, .1);
  v.ponto('dino', () => v3(4.4, 1.15, .8)); v.ponto('tox', () => v3(7.7, -.5, .9)); v.ponto('mex', () => v3(6.4, -1.75, .9)); return t => { po(t); anda(t); tx(t); gr.rotation.y = .4 + t * .5; gr.position.y = .35 + .1 * sin(t * .7); };
};

const margem: Lugar = v => {
  const Y = -2.7; gramado(v, Y - .55); lamina(v, Y, '#4a9a8a', { em: [-7.5, -5], tam: [30, 30], opaco: .8, onda: .03, o: { pinta: 'float beira = vP.x - 13.3 - .45 * sin(vP.z * .8 + 1.) - 1.1 * (texture(ruido, vec3(vP.xz * .22, .3)).r - .5); if (beira > 0.) discard; cor = mix(cor, vec3(.86, .96, .9), smoothstep(-.22, 0., beira) * .6);' } }); const po = poeira(v, 110, '#f4ffd8', .022); const A = v.grupoVazio({ em: [4.7, 0, .5], gira: [0, .6, 0] }); A.add(pedraVerde(v, 6.4)); encosta(A, Y - .3); const M = criatura(v, 'pedra-musgo', 2.8, { em: [6.9, 0, .3], gira: [0, 2, 0] }, { contorno: .3 }); encosta(M, Y - .5); bosque(v, 'samambaia', 2.4, [[8.4, -1], [9.8, -2.2], [7.4, -2.6]], Y - .5); bosque(v, 'arvore', 7, [[9, -7], [12.6, -9], [6.4, -11]], Y - .5);
  v.ponto('alga', () => v3(4.6, -1.65, .8)); v.ponto('musgo', () => v3(6.9, -1.4, .5)); v.ponto('samam', () => v3(8.2, -1.1, -.8)); return t => { po(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const algas: Mergulho = {
  id: 'summary-biologia-algas', materia: 'biologia', nome: 'Verde, parda e vermelha', orgaos: ['alga-parda', 'alga-parda-baixa', 'alga-calcaria', 'pedra-alga', 'pedra-musgo', 'peixe', 'pargo', 'copepode', 'mexilhoes', 'samambaia', 'arvore', 'capim-seco'],
  atos: [
    { trilho: 'Talo', quando: 'Na maré cheia', onde: 'Numa floresta submersa', titulo: ['Parece planta.', 'Não é.'], tom: 'agua', lugar: floresta, dura: 14,
      texto: 'Esta alga parda pode passar de trinta metros. Faz fotossíntese, mas não tem raiz, caule nem folha: o corpo inteiro é um talo. A água encosta em cada parte dele, e cada parte absorve o que precisa.',
      gancho: 'E as que ninguém vê?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Lâmina', em: 'lamina', d: 4, nota: 'Lembra folha, mas não tem vasos. Dela sai o alginato, que engrossa sorvetes.' }, { t: 'Estipe', em: 'estipe', d: 4, nota: 'Lembra caule. É flexível e deixa a alga dobrar com a onda.' }, { t: 'Apressório', em: 'base', d: 4, nota: 'Lembra raiz, mas só prende na rocha. Não puxa água nem sais.' }],
      previsao: { pergunta: 'O que falta à alga para ser planta?', opcoes: ['Tecidos condutores', 'Clorofila'], certa: 0, porque: 'Clorofila ela tem. Faltam vasos, órgãos verdadeiros e o embrião protegido pela planta-mãe.' } },
    { trilho: 'Numa gota', quando: 'Mil vezes mais perto', onde: 'Na água de um lago', titulo: ['Um nome,', 'muitos grupos.'], tom: 'gota', lugar: gota, dura: 14,
      texto: '"Alga" não é um grupo de parentes: é um apelido para seres aquáticos que fazem fotossíntese. Há a célula solta, a colônia e o filamento. A antiga "alga azul" nem alga é: a cianobactéria é procarionte, sem núcleo e sem cloroplasto.',
      gancho: 'Por que cores diferentes?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Volvox', em: 'volvox', d: 4, nota: 'Colônia oca com centenas de células. As bolas de dentro são colônias-filhas.' }, { t: 'Chlamydomonas', em: 'clamido', d: 4, nota: 'Uma célula só, com cloroplasto em taça e dois flagelos.' }, { t: 'Spirogyra', em: 'spiro', d: 4, nota: 'Células em fila. O cloroplasto é uma fita enrolada em hélice.' }, { t: 'Cianobactéria', em: 'ciano', d: 4, nota: 'Do domínio Bacteria. A fotossíntese ocorre em lamelas no citoplasma.' }] },
    { trilho: 'Luz na água', quando: 'Ao meio-dia', onde: 'Da superfície ao fundo', titulo: ['O mar come', 'as cores.'], tom: 'agua', lugar: luz, dura: 14,
      texto: 'A água absorve primeiro a luz vermelha, que some em poucos metros. A azul é a que vai mais fundo. Por isso as verdes ocupam o raso, as pardas descem um pouco mais, e as vermelhas alcançam onde só resta luz azul-verde.',
      gancho: 'Como a vermelha consegue?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Verdes', em: 'verde', d: 4, nota: 'Clorofilas a e b, boas para a luz vermelha. Reserva: amido.' }, { t: 'Pardas', em: 'parda', d: 4, nota: 'A fucoxantina aproveita o verde-azulado. Reserva: laminarina.' }, { t: 'Vermelhas', em: 'verm', d: 4, nota: 'A ficoeritrina capta o azul-verde. Reserva: amido das florídeas.' }],
      previsao: { pergunta: 'Que cor de luz chega mais fundo no mar?', opcoes: ['Vermelha', 'Azul'], certa: 1, porque: 'A água absorve os comprimentos de onda longos. Sobra o azul, e é por isso que o fundo é azul.' } },
    { trilho: 'Vermelha', quando: 'No mesmo instante', onde: 'Bem mais fundo', titulo: ['Feita para', 'a luz azul.'], tom: 'profundo', lugar: funda, dura: 14,
      texto: 'A alga vermelha não precisa de menos luz: precisa de outra. A ficoeritrina absorve a luz azul-verde, a única que chega até aqui, e passa a energia para a clorofila a. Como o pigmento reflete o vermelho, é essa a cor que vemos quando a alga sai da água.',
      gancho: 'E em mar aberto?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Luz azul', em: 'foton', d: 4, nota: 'Curta e energética, atravessa muita água antes de ser absorvida.' }, { t: 'Alga vermelha', em: 'alga', d: 4, nota: 'Esta guarda calcário. De outras vêm o ágar e a carragenina.' }, { t: 'Oxigênio', em: 'o2', d: 4, nota: 'Toda alga faz fotossíntese, seja qual for a cor.' }] },
    { trilho: 'Fitoplâncton', quando: 'A cada respiração', onde: 'Em mar aberto', titulo: ['Metade do ar', 'vem daqui.'], tom: 'agua', lugar: plancton, dura: 14,
      texto: 'Algas de uma célula só respondem por cerca de metade da fotossíntese do planeta. Elas soltam oxigênio e sustentam quase toda a cadeia alimentar do oceano. Quando morrem, afundam e levam carbono para o fundo: é a bomba biológica.',
      gancho: 'E quando elas são demais?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Diatomácea', em: 'diat', d: 4, nota: 'Mora numa caixa de sílica, a frústula. Acumuladas, formam o diatomito.' }, { t: 'Diatomácea alongada', em: 'nav', d: 4, nota: 'Os riscos são poros: por eles passam gases e nutrientes.' }, { t: 'Dinoflagelado', em: 'dino', d: 4, nota: 'Tem placas de celulose e gira com dois flagelos.' }] },
    { trilho: 'Maré vermelha', quando: 'Depois do esgoto', onde: 'Perto da costa', titulo: ['O mar fica', 'cor de ferrugem.'], tom: 'agua', lugar: mare, dura: 14,
      texto: 'Esgoto e fertilizante são comida demais, e as algas explodem em número. A maré vermelha não vem de alga vermelha: vem de dinoflagelados que soltam neurotoxinas. O mexilhão filtra a água e guarda o veneno. Na água doce, cianobactérias fazem o mesmo com toxinas do fígado.',
      gancho: 'Quem delas saiu da água?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Dinoflagelado', em: 'dino', d: 4, nota: 'Um só não se vê. Milhões por litro mudam a cor do mar.' }, { t: 'Toxina', em: 'tox', d: 4, nota: 'Atinge os nervos. Cozinhar o molusco não a destrói.' }, { t: 'Mexilhão', em: 'mex', d: 4, nota: 'Filtra litros por hora e concentra a toxina sem adoecer.' }] },
    { trilho: 'Rumo à terra', quando: 'Há 470 milhões de anos', onde: 'Na margem', titulo: ['O jardim', 'começou aqui.'], tom: 'campo', lugar: margem, dura: 14,
      texto: 'As plantas descendem de algas verdes. Três heranças provam: clorofilas a e b, amido como reserva e parede de celulose. O que elas criaram depois foi o embrião protegido e, mais tarde, os vasos.',
      gancho: '', planos: plano, retrato: .74,
      rotulos: [{ t: 'Alga verde', em: 'alga', d: 4, nota: 'Sem embrião e sem cutícula: fora da água, seca depressa.' }, { t: 'Musgo', em: 'musgo', d: 4, nota: 'Já é planta: o embrião cresce protegido. Ainda não tem vasos.' }, { t: 'Samambaia', em: 'samam', d: 4, nota: 'Com vasos condutores, a planta enfim ganha altura.' }] },
  ],
  fecho: 'A luz azul vai mais fundo, e a ficoeritrina a absorve. E é o fitoplâncton que sustenta o mar e metade do oxigênio.',
};
