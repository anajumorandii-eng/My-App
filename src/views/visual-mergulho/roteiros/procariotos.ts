import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { poeira, raio3, vista } from '../pecasGenetica';
import { bastonetes, corrente, corte, feixes, lamina } from '../pecasEcologia';
import { filamentoAzul } from '../pecasAlgas';
import { feixeDeTubos } from '../pecasFungos';
import { anelzinho, bacteria, DNA, envoltorio, fago, PLASMIDEO, rabos } from '../pecasBacteria';

const { sin, cos, PI } = Math;
const VERDE = { cor: '#5ac89a', mancha: '#2a8a6a' }, LILAS = { cor: '#a88af0', mancha: '#6a4ac8' }, ROSA = { cor: '#f08aa8', mancha: '#c84a78' };
const ao = (v: Vivo) => v.multidao(['#6ab89a', '#8a7ad8', '#e09a6a'], 40, 9, 22, .45);
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const dentro: Lugar = v => {
  const po = poeira(v, 180, '#fff4d8', .022); ao(v); const B = bacteria(v, 5.2, 1.22, { ...VERDE, plasmideos: 3, flagelos: 4, fimbrias: 260 }, { em: [6.5, -.95, 0], gira: [.15, -.12, .16] }); bastonetes(v, 26, '#5ac89a', '#2a8a6a', (i, o) => { const a = i * 2.39996; o.position.set(5 + cos(a) * (4 + i * .25), 1 + 3.4 * sin(i * 1.7), -7 - (i % 5) * 1.6); o.rotation.set(i, i * 2, i * 3); o.scale.setScalar(2.6); });
  v.ponto('nucleoide', () => B.localToWorld(v3(-.6, .35, .6))); v.ponto('plasmideo', () => B.localToWorld(v3(1.65, .5, .5))); v.ponto('ribo', () => B.localToWorld(v3(.9, -.65, .6))); v.ponto('parede', () => B.localToWorld(v3(-1.6, 1.15, .3))); return t => { po(t); B.rotation.y = -.12 + .1 * sin(t * .3); B.position.y = -.95 + .08 * sin(t * .7); };
};

const gram: Lugar = v => {
  const po = poeira(v, 150, '#f0e0ff', .022); ao(v); const P = envoltorio(v, 2.4, 1.7, 9, false, '#8a5af0', { em: [4.7, -2.2, .1], gira: [.3, .32, 0] }), N = envoltorio(v, 2.4, 1.7, 1, true, '#f0709a', { em: [7.7, -2.2, .1], gira: [.3, .12, 0] }); const cr = v.proteina(.1, 5, 2);
  v.muitas(cr, { cor: '#7a2af0', luz: .55, contorno: .9, borda: '#f0d8ff', lustro: .8 }, 46, (i, o) => { o.position.set(v.entre(-1.15, 1.15), v.entre(.45, 2.2), .9 + .06 * sin(i)); o.rotation.set(i, i, 0); }, { pai: P.G }); const sai = corrente(v, cr, { cor: '#7a2af0', luz: .5, contorno: .9, borda: '#f0d8ff', lustro: .8 }, 24, .8, (i, u) => N.G.localToWorld(v3(((i * .618) % 1 - .5) * 2.4, .6 + 2.6 * u, 1 + .3 * sin(i * 2 + u * 4))), .06);
  v.ponto('pos', () => P.G.localToWorld(v3(-.6, P.topo + .3, .4))); v.ponto('neg', () => N.G.localToWorld(v3(.2, N.externa + .4, .3))); v.ponto('rede', () => P.G.localToWorld(v3(.75, 1.3, .9))); v.ponto('fina', () => N.G.localToWorld(v3(.4, .5, .95))); return t => { po(t); sai(t); P.G.rotation.y = .32 + .06 * sin(t * .4); N.G.rotation.y = .12 + .06 * sin(t * .4 + 1); };
};

const lago: Lugar = v => {
  const topo = .75, F = -2.05; lamina(v, topo, '#9ae0e8', { opaco: .5 }); feixes(v, 7, 4, topo, '#e8ffe0'); const po = poeira(v, 170, '#d8fff0', .022); corte(v, F, .9, 'cor = mix(vec3(.42, .3, .2), vec3(.09, .06, .07), smoothstep(.1, 1.5, fundo)); cor *= .75 + .6 * texture(ruido, vP * .7).r;', { cor: '#5a4a34', mancha: '#2a2016' }); const lugar = Array.from({ length: 70 }, () => [v.entre(3, 9.6), v.sorte(), v.sorte()] as const);
  for (let k = 0; k < 6; k++) { const x0 = 3.6 + k * 1.05, y0 = .15 - .32 * (k % 3); filamentoAzul(v, Array.from({ length: 16 }, (_, i) => { const u = i / 15; return v3(x0 + 2.1 * (u - .5) + .1 * sin(u * 8 + k), y0 + .3 * sin(u * 5 + k * 2), .6 - .7 * (k % 2) + .3 * cos(u * 4 + k)); }), .085, 26); }
  const bo = corrente(v, bola(1, 14), { cor: '#d8f8ff', opaco: .35, contorno: 1.6, borda: '#ffffff', lustro: 2, relevo: 0 }, 40, .07, (i, u) => v3(3.4 + 5.6 * ((i * .618) % 1) + .1 * sin(u * 9 + i), mistura(-.4, topo, u), .7 - 1.2 * ((i * .377) % 1)), .12), qa = bastonetes(v, 60, '#f0a860', '#c8702a', () => {}, { luz: .16 }); bastonetes(v, 70, '#c87af0', '#7a3ac8', (i, o) => { o.position.set(lugar[i][0], F - .18 - lugar[i][1], 1.14); o.rotation.set(.2 * sin(i), .3 * cos(i), i * 2.4); o.scale.setScalar(.95); }, { luz: .3 }); const o = new THREE.Object3D();
  v.ponto('ciano', () => v3(5.2, .35, .7)); v.ponto('aero', () => v3(7.9, -1.05, .8)); v.ponto('anae', () => v3(5.6, -2.45, 1.2)); return t => { po(t); bo(t); for (let i = 0; i < 60; i++) { o.position.set(lugar[i][0] + .15 * sin(t * .6 + i), -.8 - .95 * lugar[i][1] + .08 * sin(t * .8 + i * 2), 1 - 2 * lugar[i][2]); o.rotation.set(sin(i), 0, i * 1.7 + .3 * sin(t * .5 + i)); o.scale.setScalar(.95); o.updateMatrix(); qa.setMatrixAt(i, o.matrix); } qa.instanceMatrix.needsUpdate = true; };
};

const divide: Lugar = v => {
  const po = poeira(v, 170, '#fff0d8', .022); v.multidao(['#6ab89a', '#8a7ad8', '#e09a6a'], 34, 13, 26, .45); const aperta = { value: .6 }, G = v.grupoVazio({ em: [6.4, -.75, .3], gira: [.1, -.1, .12] }), c = new THREE.CapsuleGeometry(1.02, 2.7, 26, 60, 60); c.rotateZ(PI / 2); v.malha(c, { ...VERDE, manchas: .4, opaco: .26, contorno: 1.2, borda: '#f0fff8', lustro: .9, relevo: .1, uniforms: { aperta }, cabeca: 'uniform float aperta;', forma: 'vec3 forma(vec3 p) { float k = 1. - aperta * exp(-p.x * p.x * 5.); return vec3(p.x + .28 * aperta * sign(p.x) * smoothstep(0., .6, abs(p.x)), p.yz * k); }' }, { pai: G, ordem: 8 });
  const N = [-1, 1].map(s => { const g = v.grupoVazio({ pai: G }); v.malha(anelDeDnaMenor(), DNA, { pai: g }); v.malha(anelzinho(.17), PLASMIDEO, { pai: g, em: [s * .55, -.3, .3] }); return g; }); const cel = new THREE.CapsuleGeometry(.2, .5, 12, 26); cel.rotateZ(PI / 2); const m = v.muitas(cel, { ...VERDE, manchas: .5, contorno: .9, borda: '#f0fff8', lustro: .7, relevo: .15, luz: .08 }, 128, () => {}), o = new THREE.Object3D();
  v.ponto('dna', () => N[0].localToWorld(v3(-.2, .5, .4))); v.ponto('septo', () => G.localToWorld(v3(0, .45, .3))); v.ponto('colonia', () => v3(8.7, -2.35, -.9)); return t => {
    po(t); const u = ciclo(t, 12, .55), k = suave(trecho(u, .15, .85)); aperta.value = .12 + .8 * k; N.forEach((g, i) => g.position.setX((i ? 1 : -1) * mistura(.12, 1.05, suave(trecho(u, .05, .55))))); G.rotation.x = .1 + .06 * sin(t * .5);
    const n = 2 ** (1 + 6 * trecho(u, 0, .95)); for (let i = 0; i < 128; i++) { const a = i * 2.39996, r = .36 * Math.sqrt(i + .3); o.position.set(7.2 + cos(a) * r * 1.2, -2.75 + .1 * sin(i * 3), -2.6 + sin(a) * r * .75); o.rotation.set(0, a * 1.7, 0); o.scale.setScalar(Math.max(.0001, Math.min(1, n - i))); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
};
function anelDeDnaMenor() { const p = Array.from({ length: 70 }, (_, i) => { const a = i / 70 * PI * 2, q = .65 + .35 * sin(a * 4); return v3(cos(a) * .72 * q, sin(a) * .58 * q + .1 * cos(a * 7), .28 * sin(a * 6)); }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, true), 300, .045, 7, true); }

const conjuga: Lugar = v => {
  const po = poeira(v, 170, '#fff4d8', .022); ao(v); const A = bacteria(v, 3.5, .92, { ...VERDE, plasmideos: 0, fimbrias: 160 }, { em: [5.2, .1, 0], gira: [.12, -.1, -.35] }), B = bacteria(v, 3.5, .92, { ...LILAS, plasmideos: 0, fimbrias: 0 }, { em: [7.5, -2.15, .2], gira: [.1, -.15, -.3] }), a = A.localToWorld(v3(1.05, -.55, .5)), b = B.localToWorld(v3(-.75, .6, .5)), meio = a.clone().lerp(b, .5).add(v3(.35, .12, .25)), curva = new THREE.CatmullRomCurve3([a, meio, b]);
  feixeDeTubos(v, [curva.getPoints(20)], () => .15, { cor: '#ffe8c0', mancha: '#e0b070', manchas: .4, opaco: .38, contorno: 1.1, borda: '#ffffff', lustro: 1, relevo: .1 }, { ordem: 7 }, 60, 22); const P = [0, 1, 2].map(() => v.malha(anelzinho(.24), PLASMIDEO)), casa = A.localToWorld(v3(.55, .1, .6)), nova = B.localToWorld(v3(-.2, -.1, .6));
  v.ponto('doa', () => A.localToWorld(v3(-1, .8, .3))); v.ponto('pilus', () => meio.clone().add(v3(.15, .1, 0))); v.ponto('recebe', () => B.localToWorld(v3(.8, .85, .2))); v.ponto('pl', () => P[0].position.clone().add(v3(-.2, 0, .1))); return t => { po(t); const u = ciclo(t, 9, .5); P[0].position.copy(casa); P[2].position.copy(nova); const k = trecho(u, .15, .85); if (k < .18) P[1].position.lerpVectors(casa, a, k / .18); else if (k < .82) P[1].position.copy(curva.getPoint((k - .18) / .64)); else P[1].position.lerpVectors(b, nova, (k - .82) / .18); P[1].scale.setScalar(k > .15 && k < .85 ? .62 : .85); P[2].scale.setScalar(Math.max(.001, .85 * trecho(u, .85, .92))); P.forEach((m, i) => { m.rotation.set(.4, t * .6 + i, t * .4); }); };
};

const fragmentos: Lugar = v => {
  const po = poeira(v, 170, '#fff0d8', .022); ao(v); const B = bacteria(v, 4.8, 1.1, { ...ROSA, plasmideos: 1 }, { em: [6.4, -1.75, 0], gira: [.12, -.08, .06] }), F = fago(v, 1.75, { em: [7.55, -.72, .2], gira: [0, .3, -.12] }), F2 = fago(v, 1.2, { em: [9.7, .1, -2.4], gira: [.2, 0, .7] }); fago(v, 1, { em: [3, 1, -4], gira: [0, 0, -.6] }); const inj = v3(7.55, -.72, .2), fim = v3(7.1, -1.6, .7);
  v.tubo([inj.clone().add(v3(-.12, .95, .15)), inj, v3(7.4, -1.15, .5), fim, v3(6.7, -1.45, .75), v3(6.85, -1.9, .7)], .045, { ...DNA, cor: '#ff8a3a', mancha: '#ffd86a', luz: .45 }, undefined, 80, 8); const helice = (n: number) => { const L = (f: number) => Array.from({ length: 30 }, (_, i) => { const u = i / 29; return v3((u - .5) * n, .13 * cos(u * n * 7 + f), .13 * sin(u * n * 7 + f)); }); return [L(0), L(2.4)]; };
  const D = [0, 1, 2, 3].map(i => { const g = v.grupoVazio(); feixeDeTubos(v, helice(1.1), () => .035, { ...DNA, cor: '#6af0b0', mancha: '#2ab88a', luz: .4 }, { pai: g }, 60, 7); return { g, f: i / 4 }; });
  v.ponto('livre', () => v3(4, .05, .7)); v.ponto('fago', () => v3(7.6, .55, .4)); v.ponto('bac', () => B.localToWorld(v3(-1.4, -.6, .8))); return t => { po(t); D.forEach(({ g, f }, i) => { const u = (f + t * .035 + .1) % 1, k = suave(u); g.position.set(mistura(2.9 + .5 * i, 5.3, k) + .1 * sin(t + i), mistura(.55 - .35 * (i % 2), -1.7, k * k), mistura(1.2, .45, k)); g.rotation.set(t * .3 + i, .3 * sin(t * .5 + i), -.5 - .5 * k); g.scale.setScalar(Math.max(.001, Math.min(1, u * 8) * (1 - trecho(u, .85, 1)))); }); F.position.y = -.72 + .02 * sin(t * 2); F2.position.y = .1 + .2 * sin(t * .6); };
};

const remedio: Lugar = v => {
  const po = poeira(v, 170, '#ffe8d8', .022); const H = v.grupoVazio({ em: [9.4, -.2, -4.6] }); v.malha(bola(2.5, 50), { cor: '#f0b89a', mancha: '#d88a7a', manchas: .4, opaco: .4, contorno: 1.1, borda: '#fff0e0', lustro: .6, relevo: .12, mole: .06, onda: .3 }, { pai: H, ordem: 3 }); v.malha(bola(.95, 36), { cor: '#8a5ac8', mancha: '#5a2a9a', manchas: .5, contorno: .8, borda: '#ecd8ff', relevo: .2, luz: .1 }, { pai: H, em: [.2, .1, .4], ordem: 2 });
  const S = [[4.3, -.15, .3, .5], [6.9, .35, -.6, -.4], [3.2, -2.3, -.8, .1], [7.9, -2.6, .2, .4]] as const, cap = new THREE.CapsuleGeometry(.42, 1.05, 18, 40, 20); cap.rotateZ(PI / 2); const rompe = { value: .5 }; S.forEach(([x, y, z, a]) => v.malha(cap, { ...LILAS, manchas: .5, contorno: .8, borda: '#fff', lustro: .5, relevo: .3, grao: 5, opaco: .96, denso: true, lado: THREE.DoubleSide, uniforms: { rompe }, cabeca: 'uniform float rompe;', forma: 'vec3 forma(vec3 p) { return p * (1. + .28 * rompe * sin(p.x * 5.) * sin(p.y * 7. + 1.)); }', pinta: 'float q = texture(ruido, vG * 1.1 + .3).r; if (q < .2 + .33 * rompe) discard; cor = mix(cor, vec3(1., .9, .7), smoothstep(.1, 0., q - .2 - .33 * rompe));' }, { em: [x, y, z], gira: [.2, a, a] })); const vaza = corrente(v, bola(1, 9), { cor: '#ffb87a', luz: .25, contorno: .8, relevo: .1 }, 90, .05, (i, u) => { const [x, y, z] = S[i % 4], d = raio3(i % 90, 90); return v3(x, y, z).addScaledVector(d, .3 + 1.1 * u); }, .1);
  const R = bacteria(v, 3, .78, { ...VERDE, plasmideos: 3 }, { em: [6, -1.4, .9], gira: [.12, -.1, .12] }); rabos(v, 3, .78, 3, R); const mol = v.proteina(.1, 21, 2), rem = corrente(v, mol, { cor: '#ffe04a', luz: .45, contorno: .9, borda: '#ffffff', lustro: .9 }, 120, 1, (i, u) => { const [x, y, z] = S[i % 4], d = raio3(i % 60, 60); return i % 5 ? v3(x, y, z).addScaledVector(d, .5 + 2.2 * (1 - u)) : v3(6, -1.4, .9).add(v3(d.x * 1.75, d.y * .95, Math.abs(d.z) * .9)).addScaledVector(d, 1.8 * Math.abs(u - .5)); }, .08);
  v.ponto('resiste', () => R.localToWorld(v3(-.2, .75, .4))); v.ponto('morre', () => v3(4.2, .35, .5)); v.ponto('remedio', () => v3(7.6, -.6, .8)); v.ponto('nossa', () => v3(8.2, .75, -2.5)); return t => { po(t); vaza(t); rem(t); rompe.value = .55 + .25 * sin(t * .6); R.position.y = -1.4 + .07 * sin(t * .8); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const procariotos: Mergulho = {
  id: 'summary-biologia-procariotos', materia: 'biologia', nome: 'A célula sem núcleo que troca genes',
  atos: [
    { trilho: 'Por dentro', quando: 'Há 3,5 bilhões de anos', onde: 'Numa bactéria aberta', titulo: ['Tudo solto', 'no mesmo salão.'], tom: 'citosol', lugar: dentro, dura: 14,
      texto: 'Bactérias e arqueias são procariotos: uma célula só, sem núcleo e sem organelas de membrana. O DNA é um anel dobrado numa região chamada nucleoide. Ao lado podem existir plasmídeos, anéis pequenos que se copiam por conta própria.',
      gancho: 'E essa casca, do que é feita?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Nucleoide', em: 'nucleoide', d: 4, nota: 'Região do cromossomo circular. Não tem carioteca em volta.' }, { t: 'Plasmídeo', em: 'plasmideo', d: 4, nota: 'DNA extra. Costuma levar genes de resistência.' }, { t: 'Ribossomos', em: 'ribo', d: 4, nota: 'Fabricam proteína. São menores que os nossos: 70S contra 80S.' }, { t: 'Parede', em: 'parede', d: 4, nota: 'De peptideoglicano nas bactérias. As arqueias usam outro material.' }],
      previsao: { pergunta: 'Bactéria e procarioto são a mesma coisa?', opcoes: ['Não', 'Sim'], certa: 0, porque: 'Arqueias também são procariotos, e são mais próximas de nós do que das bactérias.' } },
    { trilho: 'Gram', quando: 'Na lâmina do laboratório', onde: 'Na parede, em corte', titulo: ['A roxa segura,', 'a rosa solta.'], tom: 'nucleo', lugar: gram, dura: 14,
      texto: 'A coloração de Gram separa as bactérias pela parede. Na Gram-positiva, a camada de peptideoglicano é grossa e prende o corante violeta. Na Gram-negativa, é fina e fica sob uma segunda membrana. O violeta sai, e ela aparece rosa.',
      gancho: 'E do que elas vivem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gram-positiva', em: 'pos', d: 4, nota: 'Parede espessa. Não quer dizer mais forte nem mais perigosa.' }, { t: 'Gram-negativa', em: 'neg', d: 4, nota: 'A membrana externa barra a entrada de vários antibióticos.' }, { t: 'Peptideoglicano', em: 'rede', d: 4, nota: 'Rede de açúcares presa por pontes de aminoácidos.' }, { t: 'Uma camada só', em: 'fina', d: 4, nota: 'Fina demais para segurar o corante na lavagem.' }] },
    { trilho: 'Modos de viver', quando: 'O dia todo', onde: 'Da superfície ao lodo', titulo: ['Luz, amônia,', 'lixo: tudo serve.'], tom: 'agua', lugar: lago, dura: 14,
      texto: 'Nenhum grupo tem tantos jeitos de viver. Cianobactérias usam luz e soltam oxigênio. Nitrificantes tiram energia da amônia. A maioria come matéria pronta. As aeróbias precisam de O₂. Para as anaeróbias estritas, ele é veneno, e por isso o tétano prefere ferida funda.',
      gancho: 'Como viram tantas?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cianobactérias', em: 'ciano', d: 4, nota: 'Fotoautótrofas. Fazem fotossíntese como as plantas.' }, { t: 'Aeróbias', em: 'aero', d: 4, nota: 'Decompõem restos usando o oxigênio da água.' }, { t: 'Anaeróbias', em: 'anae', d: 4, nota: 'Vivem no lodo sem O₂. É onde se forma o metano.' }] },
    { trilho: 'Bipartição', quando: 'A cada 20 minutos', onde: 'Num meio rico', titulo: ['Uma vira duas,', 'iguais.'], tom: 'bancada', lugar: divide, dura: 14,
      texto: 'A célula copia o cromossomo, estica e se parte ao meio. É a bipartição, reprodução assexuada. Em boas condições leva uns vinte minutos, e em sete horas uma célula passa de dois milhões. Só que todas são clones: dividir não cria variedade.',
      gancho: 'De onde vem a novidade?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cópias do DNA', em: 'dna', d: 4, nota: 'Uma para cada lado. Não há fuso nem mitose.' }, { t: 'Septo', em: 'septo', d: 4, nota: 'Membrana e parede crescem para dentro até separar.' }, { t: 'Colônia', em: 'colonia', d: 4, nota: 'Dobra a cada rodada: 2, 4, 8, 16... É crescimento exponencial.' }] },
    { trilho: 'Conjugação', quando: 'Quando se encostam', onde: 'Entre duas bactérias', titulo: ['Um gene passa', 'pela ponte.'], tom: 'citosol', lugar: conjuga, dura: 14,
      texto: 'Na conjugação, uma bactéria se liga a outra por um pilus e entrega a cópia de um plasmídeo. A doadora fica com o dela. Pode acontecer até entre espécies diferentes. Não é reprodução sexuada: não há gameta, fusão nem filho. No fim, ainda são duas.',
      gancho: 'Há outros caminhos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Doadora', em: 'doa', d: 4, nota: 'Copia o plasmídeo enquanto o transfere. Não perde nada.' }, { t: 'Pilus', em: 'pilus', d: 4, nota: 'Filamento de proteína que aproxima as duas células.' }, { t: 'Receptora', em: 'recebe', d: 4, nota: 'Se o gene é de resistência, ela fica resistente na hora.' }, { t: 'Plasmídeo', em: 'pl', d: 4, nota: 'A biotecnologia usa o mesmo anel para carregar genes.' }] },
    { trilho: 'Outros atalhos', quando: 'Depois que uma morre', onde: 'Na superfície da célula', titulo: ['DNA achado,', 'DNA trazido.'], tom: 'bancada', lugar: fragmentos, dura: 14,
      texto: 'Existem mais dois caminhos. Na transformação, a bactéria capta DNA livre, deixado por outra que morreu. Na transdução, quem traz é um vírus, o bacteriófago, que carregou por engano um pedaço da vítima anterior. A mutação completa a lista.',
      gancho: 'E quando chega o antibiótico?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Transformação', em: 'livre', d: 4, nota: 'Fragmento solto no meio, que entra e é incorporado.' }, { t: 'Transdução', em: 'fago', d: 4, nota: 'O fago pousa, injeta e às vezes entrega DNA de bactéria.' }, { t: 'Receptora', em: 'bac', d: 4, nota: 'O pedaço novo pode ser costurado ao cromossomo dela.' }] },
    { trilho: 'Antibiótico', quando: 'No terceiro dia', onde: 'Num tecido infectado', titulo: ['O remédio', 'escolhe quem fica.'], tom: 'torax', lugar: remedio, dura: 14,
      texto: 'O antibiótico mira no que só a bactéria tem: a parede e o ribossomo 70S. Nossa célula escapa. Mas quem já carregava o gene de resistência sobra, multiplica e passa o plasmídeo adiante.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sensível', em: 'morre', d: 4, nota: 'Sem parede firme, a água entra e a célula estoura.' }, { t: 'Resistente', em: 'resiste', d: 4, nota: 'O remédio não criou o gene. Só eliminou a concorrência.' }, { t: 'Antibiótico', em: 'remedio', d: 4, nota: 'Não age em vírus, que não têm parede nem ribossomo.' }, { t: 'Célula humana', em: 'nossa', d: 4, nota: 'Sem peptideoglicano e com ribossomo 80S: não é alvo.' }] },
  ],
  fecho: 'Bipartição faz clones. Mutação e plasmídeos espalham a resistência, e o antibiótico mira o que a nossa célula não tem.',
};
