import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { labareda } from '../pecasCalor';
import { letreiros } from '../pecasMedida';
import { termometro, vidro } from '../pecasQuimica';
import { vetor } from '../pecasMecanica';
import { ACO } from '../pecasForca';
import { astro, estrelas, solAceso } from '../pecasOrbita';
import { agua, corrente, tanque } from '../pecasTrabalho';
import { FRIO, QUENTE, rede, soltas, trecho } from '../pecasGas';

const { sin, cos, PI, min, max } = Math, Y = -2.7;
const gira = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;

/** Quente é a pressa de cada uma; energia é a soma de todas. */
const agitacao: Lugar = v => {
  chao(v, Y - .15, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), a = soltas(v, 14, .058, [4.45, Y, .3], [.72, .8, .6]), b = soltas(v, 170, .058, [6.75, Y, 0], [2.5, 1.35, 1.4]); tanque(v, .84, 1.05, .74, [4.45, Y - .03, .3]); agua(v, .78, .84, .66, [4.45, Y, .3], { opaco: .16 }); tanque(v, 2.64, 1.65, 1.54, [6.75, Y - .03, 0]); agua(v, 2.58, 1.4, 1.48, [6.75, Y, 0], { opaco: .16 }); const A = termometro(v, 1.35, { em: [4.72, Y + .35, .2] }), B = termometro(v, 1.35, { em: [7.75, Y + .65, .2] });
  v.ponto('a', () => v3(4.4, Y + 1.15, .4)); v.ponto('b', () => v3(6.5, Y + 1.72, .3)); return t => { po(t); a(t, 1); b(t, .38); A.marca(.9); B.marca(.4); };
};
/** Encostados, trocam energia até tremerem igual. */
const encontro: Lugar = v => {
  chao(v, Y - .2, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), d = .27, A = rede(v, [7, 6, 4], .105, [4.75, Y + .1, 0]), B = rede(v, [7, 6, 4], .105, [4.75 + 7 * d, Y + .1, 0]), x = 4.75 + 3.5 * d, C = corrente(v, 26, '#ffe08a', u => v3(x - .75 + 1.5 * u, Y + .9, .75), .05, .5), T = [termometro(v, 1.5, { em: [4.55, Y + 1.95, 0] }), termometro(v, 1.5, { em: [6.9, Y + 1.95, 0] })]; v.ponto('q', () => v3(4.2, Y + 1.65, .6)); v.ponto('f', () => v3(7.35, Y + 1.65, .6)); v.ponto('c', () => v3(x, Y + 1.15, .8));
  return t => { po(t); const u = gira(t, 11, .47), k = trecho(u, .1, .8), a = .95 - .45 * k, b = .05 + .45 * k; A(t, d, s => a - (a - .5) * .4 * s); B(t, d, s => b + (.5 - b) * .4 * (1 - s)); C(t * .45, max(0, 1 - k * 1.05)); T[0].marca(.15 + .75 * a); T[1].marca(.15 + .75 * b); };
};
/** O mesmo gelo e a mesma fervura, com três numerações. */
const escalas: Lugar = v => {
  chao(v, Y - .5, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), H = 2.25, X = [4.35, 5.95, 7.55], T = X.map(x => termometro(v, H, { em: [x, Y + .05, 0] }, QUENTE, .11)), g = .28, f = .84, y = (k: number) => Y + .05 + T[0].y(k); letreiros(v, [['°C', X[0], Y + 2.55, 0], ['°F', X[1], Y + 2.55, 0], ['K', X[2], Y + 2.55, 0]], .3, '#ffffff', {}, 3); letreiros(v, [['0', X[0] + .5, y(g), .1], ['32', X[1] + .5, y(g), .1], ['273', X[2] + .55, y(g), .1]], .27, FRIO, {}, 3); letreiros(v, [['100', X[0] + .55, y(f), .1], ['212', X[1] + .55, y(f), .1], ['373', X[2] + .55, y(f), .1]], .27, QUENTE, {}, 3); v.ponto('g', () => v3(5.1, y(g) - .75, .2)); v.ponto('f', () => v3(6.75, y(f) + .06, .2)); return t => { po(t); const k = .56 + .28 * sin((t - 21) * .45 + 1.1); T.forEach(q => q.marca(k)); };
};
/** O tremor passa de vizinho em vizinho; ninguém sai do lugar. */
const conducao: Lugar = v => {
  chao(v, Y - .2, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), d = .25, R = rede(v, [17, 4, 4], .1, [5.95, Y + 1.05, 0]), L = labareda(v, .26, 1.0, { em: [4.1, Y - .15, 0] }); v.muitas(new THREE.CylinderGeometry(.035, .05, 1.1, 16), ACO, 2, (i, o) => o.position.set(5.2 + i * 2.2, Y + .4, 0)); let f = 0; v.ponto('q', () => v3(4.15, Y + 2.0, .4)); v.ponto('m', () => v3(3.95 + 4.0 * min(.85, max(.35, f)), Y + 1.98, .4)); v.ponto('z', () => v3(7.75, Y + .75, .4)); return t => { po(t); const u = gira(t, 13, .87); f = .05 + .95 * trecho(u, .02, .85); L.scale.y = 1 + .06 * sin(t * 7); R(t, d, s => 1 / (1 + Math.exp((s - f) * 11)) * (1 - .25 * s) + .04); };
};
/** A água quente sobe levando o calor; a fria desce e toma o lugar. */
const conveccao: Lugar = v => {
  chao(v, Y - .35, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), X = 5.75, B = Y + .55, R = 1.45, H = 1.75, n = 150, frio = new THREE.Color(FRIO), quente = new THREE.Color(QUENTE), c = new THREE.Color(), q = new THREE.Object3D(); vidro(v, [[.01, 0], [R, 0], [R + .05, .06], [R + .05, H + .25], [R + .1, H + .3]], { em: [X, B, 0] }); v.malha(new THREE.CylinderGeometry(R, R, H, 70).translate(0, H / 2, 0), { cor: '#4ab0e8', opaco: .16, contorno: .9, borda: '#e0f8ff', lustro: 1.2, relevo: 0 }, { em: [X, B + .02, 0], ordem: 5 }); v.malha(new THREE.TorusGeometry(R * .85, .035, 12, 70).rotateX(PI / 2), ACO, { em: [X, B - .05, 0] }); v.muitas(new THREE.CylinderGeometry(.035, .045, .9, 14), ACO, 3, (i, o) => { const a = i * PI * 2 / 3 + .5; o.position.set(X + cos(a) * R * .85, Y + .08, sin(a) * R * .85); }); const L = labareda(v, .24, .72, { em: [X, Y - .3, 0] });
  const D = Array.from({ length: n }, () => [v.entre(0, 1), v.entre(0, PI * 2), v.entre(.35, 1), v.entre(.85, 1.15)]), M = v.muitas(bola(.052, 16), { cor: '#ffffff', luz: .4, contorno: .7, borda: '#ffffff', relevo: 0, lustro: .8 }, n, (_, o, cor) => { o.position.set(0, 0, 0); cor.set('#ffffff'); }), S = [vetor(v, QUENTE, .05), vetor(v, FRIO, .045), vetor(v, FRIO, .045)]; v.ponto('s', () => v3(X + .15, B + 1.3, .9)); v.ponto('d', () => v3(X + 1.35, B + .75, .9)); v.ponto('f', () => v3(X - .55, B - .5, .6));
  return t => { po(t); L.scale.y = 1 + .06 * sin(t * 7); D.forEach(([f, w, k, p], i) => { const a = (f + t * .09 * p) * PI * 2, r = R * (.5 - .42 * k * cos(a)), y = H * (.5 + .43 * k * sin(a)); q.position.set(X + cos(w) * r, B + .02 + y, sin(w) * r); q.updateMatrix(); M.setMatrixAt(i, q.matrix); M.setColorAt(i, c.copy(frio).lerp(quente, .5 + .5 * cos(a - .5))); }); M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; S[0](v3(X, B + .4, 1.0), v3(0, .85, 0)); [-1, 1].forEach((s, i) => S[i + 1](v3(X + s * R * .84, B + 1.35, .65), v3(0, -.75, 0))); };
};
/** Sem matéria no caminho, a energia atravessa como onda. */
const irradiacao: Lugar = v => {
  const po = estrelas(v), A = v3(4.1, -.75, -.4), B = v3(7.55, -1.75, .1), S = solAceso(v, 2.1, [A.x, A.y, A.z]), T = astro(v, 'terra', .95, [B.x, B.y, B.z], {}, .4), n = 5, m = 90, d = B.clone().sub(A).normalize(), p = v3(-d.y, d.x, 0), o = new THREE.Object3D(), O = v.muitas(bola(.024, 10), { cor: '#ffcf7a', luz: 1, contorno: .3, relevo: 0 }, n * m, () => {}); v.ponto('s', () => A.clone().add(v3(.1, 1.12, .3))); v.ponto('v', () => v3(5.95, -.75, .2)); v.ponto('t', () => B.clone().add(v3(0, .55, .2)));
  return t => { po(t); S.rotation.y = t * .06; T.rotation.y = t * .25; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const u = j / (m - 1), s = 1.15 + u * 1.95, l = (i - 2) * .2 * (1 + .25 * (1 - u)); o.position.copy(A).addScaledVector(d, s).addScaledVector(p, l + .06 * sin(u * 46 - t * 6 + i)); o.scale.setScalar(max(.001, min(1, u * 9, (1 - u) * 14))); o.updateMatrix(); O.setMatrixAt(i * m + j, o.matrix); } O.instanceMatrix.needsUpdate = true; };
};
/** Na fusão, a energia solta as moléculas; a pressa média não muda. */
const fusao: Lugar = v => {
  chao(v, Y - .2, '#2a4a5a', '#142430'); const po = poeira(v, 130, '#d8f0ff', .018), nx = 13, ny = 6, nz = 4, d = .27, n = nx * ny * nz, o = new THREE.Object3D(), M = v.muitas(bola(.1, 20), { cor: '#8fd0ff', luz: .15, contorno: .8, borda: '#ffffff', lustro: 1, relevo: 0 }, n, () => {}), F = Array.from({ length: n }, () => [v.entre(0, 6), v.entre(0, 6), v.entre(0, 6), v.entre(-.08, .08)]), T = termometro(v, 2.1, { em: [7.95, Y + .2, .3] }), x0 = 3.95; let k = .5; v.ponto('s', () => v3(x0 + nx * d * k * .45, Y + 1.72, .4)); v.ponto('l', () => v3(x0 + nx * d * (k + (1 - k) * .55), Y + 1.55, .4)); v.ponto('t', () => v3(8.0, Y + .2 + T.y(.4), .4));
  return t => { po(t); k = .5 + .3 * cos((t - 21) * .28 + 1.4); T.marca(.4); for (let i = 0; i < n; i++) { const x = i % nx, y = Math.floor(i / nx) % ny, z = Math.floor(i / nx / ny), [a, b, c, e] = F[i], s = trecho(x / nx + e, k - .02, k + .12), g = .025 + .2 * s; o.position.set(x0 + x * d + g * sin(t * (s > .5 ? 1.1 : 9) + a), Y + y * d * (1 - .1 * s) + .06 + g * .7 * sin(t * (s > .5 ? .9 : 10) + b), (z - 1.5) * d + g * sin(t * (s > .5 ? 1.3 : 8) + c)); o.updateMatrix(); M.setMatrixAt(i, o.matrix); } M.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const temperaturaECalor: Mergulho = {
  id: 'fis-termologia-calor', materia: 'fisica', orgaos: ['termometro', 'sol', 'terra'], nome: 'A pressa e a passagem',
  atos: [
    { trilho: 'Temperatura', quando: 'No mesmo instante', onde: 'Num copo e numa banheira', titulo: ['Mais quente não é', 'mais energia.'], tom: 'torax', lugar: agitacao, dura: 10,
      texto: 'Temperatura mede a agitação média das moléculas. No copo a 90 °C, cada uma se mexe mais depressa que na banheira a 40 °C. Mesmo assim, a banheira guarda mais energia no total, porque tem muito mais água. Temperatura não depende da quantidade; a energia interna depende.',
      gancho: 'E o que acontece quando se encostam?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Copo a 90 °C', em: 'a', d: 4, nota: 'Poucas moléculas, mas todas muito agitadas.' }, { t: 'Banheira a 40 °C', em: 'b', d: 4, nota: 'Mais lentas, mas são milhares de vezes mais moléculas.' }] },
    { trilho: 'O calor', quando: 'Até empatar', onde: 'Entre dois blocos', titulo: ['Calor é viagem,', 'não é bagagem.'], tom: 'bancada', lugar: encontro, dura: 11,
      texto: 'O bloco quente treme mais e empurra os átomos do vizinho. A energia passa do mais quente para o mais frio: só essa energia em trânsito se chama calor. Quando os dois tremem igual, a passagem para. É o equilíbrio térmico. Nenhum deles "tem calor": os dois têm temperatura e energia interna.',
      gancho: 'Como se dá número a essa agitação?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Esfria', em: 'q', d: 4, nota: 'Cede energia, e a agitação dos átomos dele diminui.' }, { t: 'Calor', em: 'c', d: 4, nota: 'Só existe enquanto há diferença de temperatura.' }, { t: 'Esquenta', em: 'f', d: 4, nota: 'Recebe energia até os dois tremerem igual.' }],
      previsao: { pergunta: 'Uma variação de 10 °C equivale a…', opcoes: ['10 K', '283 K'], certa: 0, porque: 'O grau tem o mesmo tamanho. Só o zero está em outro lugar.' } },
    { trilho: 'As escalas', quando: 'Do gelo à fervura', onde: 'Em três termômetros', titulo: ['O mesmo líquido.', 'Três números.'], tom: 'aurora', lugar: escalas, dura: 11,
      texto: 'O gelo derrete em 0 °C, 32 °F ou 273 K. A água ferve em 100 °C, 212 °F ou 373 K. São 100 divisões em Celsius e em Kelvin, e 180 em Fahrenheit. Por isso K = °C + 273 e °F = 1,8 × °C + 32. O zero do Kelvin é o absoluto: agitação mínima. Nas leis dos gases, só ele serve.',
      gancho: 'Por onde o calor viaja?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Gelo derretendo', em: 'g', d: 4, nota: 'Um dos dois pontos que fixam a escala Celsius.' }, { t: 'Água fervendo', em: 'f', d: 4, nota: 'Ao nível do mar. Na serra, ferve antes dos 100 °C.' }] },
    { trilho: 'Condução', quando: 'De vizinho em vizinho', onde: 'Ao longo de uma barra', titulo: ['O tremor anda.', 'Os átomos, não.'], tom: 'torax', lugar: conducao, dura: 13,
      texto: 'A chama agita os átomos da ponta. Eles batem nos vizinhos, que batem nos próximos, e o calor avança pela barra sem que nenhum átomo viaje. Nos metais, elétrons livres ajudam a levar a energia, e por isso eles conduzem tão bem. Madeira, isopor e ar parado conduzem mal: são isolantes.',
      gancho: 'E se a matéria puder andar?', planos: plano, retrato: .4,
      rotulos: [{ t: 'Muito agitados', em: 'q', d: 4, nota: 'Recebem energia direto da chama e tremem mais.' }, { t: 'Passa adiante', em: 'm', d: 4, nota: 'Colisão por colisão, o tremor chega ao vizinho.' }, { t: 'Ainda fria', em: 'z', d: 4, nota: 'Com o tempo, o tremor chega e esta ponta também esquenta.' }],
      previsao: { pergunta: 'Num banheiro, o azulejo parece mais frio que o tapete porque…', opcoes: ['está a uma temperatura menor', 'tira calor do pé mais depressa'], certa: 1, porque: 'Os dois estão à temperatura do ambiente. O azulejo conduz melhor.' } },
    { trilho: 'Convecção', quando: 'Enquanto aquece', onde: 'Numa panela de água', titulo: ['Quem esquenta sobe', 'e leva o calor junto.'], tom: 'tarde', lugar: conveccao, dura: 12,
      texto: 'A água do fundo esquenta, dilata, fica menos densa e sobe. A de cima, mais fria e densa, desce pelas bordas e toma o lugar dela. Aqui a própria matéria viaja, e só fluidos fazem isso. É por essa razão que o ar-condicionado fica no alto e o congelador antigo ficava em cima.',
      gancho: 'E onde não há matéria nenhuma?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Quente sobe', em: 's', d: 4, nota: 'A mesma massa ocupa mais espaço: menos densa.' }, { t: 'Fria desce', em: 'd', d: 4, nota: 'Mais densa, afunda e será a próxima a esquentar.' }, { t: 'Condução aqui', em: 'f', d: 4, nota: 'Da chama para o vidro e do vidro para a água.' }] },
    { trilho: 'Irradiação', quando: 'Em oito minutos', onde: 'Do Sol à Terra', titulo: ['Nada no caminho.', 'E chega.'], tom: 'noite', lugar: irradiacao, dura: 12,
      texto: 'Entre o Sol e a Terra há 150 milhões de quilômetros de vácuo. Sem átomos, não há condução nem convecção. A energia vem em ondas eletromagnéticas: luz visível e infravermelho. Todo corpo irradia, inclusive você. A garrafa térmica tem vácuo contra os dois primeiros e parede espelhada contra este.',
      gancho: 'Receber calor sempre esquenta?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Irradia', em: 's', d: 4, nota: 'Quanto mais quente o corpo, muito mais ele emite.' }, { t: 'Vácuo', em: 'v', d: 4, nota: 'A onda eletromagnética não precisa de meio.' }, { t: 'Absorve', em: 't', d: 4, nota: 'A energia da onda vira agitação no chão e no mar.' }],
      previsao: { pergunta: 'Enquanto o gelo derrete, a temperatura dele…', opcoes: ['sobe devagar', 'não muda'], certa: 1, porque: 'A energia vai para soltar as moléculas, não para agitá-las.' } },
    { trilho: 'A fusão', quando: 'Durante a troca', onde: 'Na borda do gelo', titulo: ['A energia entra.', 'O número não sobe.'], tom: 'ceu', lugar: fusao, dura: 11,
      texto: 'O calor que chega ao gelo a 0 °C afrouxa as ligações entre as moléculas, que deixam o lugar fixo e passam a deslizar. As moléculas não se quebram. Enquanto houver gelo e água juntos, a temperatura fica parada. É o calor latente: Q = m·L.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Presas', em: 's', d: 4, nota: 'Tremem em torno de posições fixas, na rede do gelo.' }, { t: 'Soltas', em: 'l', d: 4, nota: 'Deslizam umas pelas outras, com a mesma agitação média.' }, { t: '0 °C', em: 't', d: 4, nota: 'Só volta a subir quando o último gelo derreter.' }] },
  ],
  fecho: 'Temperatura é a pressa. Calor é a passagem. Uma se mede no corpo; a outra, no caminho.',
};
