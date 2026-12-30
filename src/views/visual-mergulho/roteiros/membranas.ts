import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola, vesiculas } from '../pecasCelula';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { bicamada, bolinhas, canal, Folha, glicocalix, passeio, soltos } from '../pecasMembrana';

const NA = { cor: '#ffb340', raio: .14, luz: .5 }, K = { cor: '#9b7bff', raio: .17, luz: .5 }, FORA = '#e58a5a', DENTRO = '#d9734f';

/** Atos 1 a 4: um pedaço da superfície, cortado para se ver a espessura. */
const superficie: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; const CAN: [number, number] = [-2.5, .1], BOM: [number, number] = [2.5, .1], AQ: [number, number] = [0, .1];
  bicamada(v, f, { raio: 10.5, fundo: 7.5, frente: .55, cabeca: FORA, dentro: DENTRO, vagas: [[...CAN, .85], [...BOM, 1.02], [...AQ, .7], [-5.4, -2.6, .8], [4.6, -3.4, .8], [.6, -4.6, .8]] });
  const potassio = canal(v, f, { cor: '#4f9fd0', mancha: '#2b5f9a', x: CAN[0], z: CAN[1], n: 5, raio: .5 }), agua = canal(v, f, { cor: '#5fc0a8', mancha: '#2f8478', x: AQ[0], z: AQ[1], n: 4, raio: .4, alto: 1.05 }), bomba = canal(v, f, { cor: '#c2609a', mancha: '#7d2f6c', x: BOM[0], z: BOM[1], n: 6, raio: .64, alto: 1.5 });
  canal(v, f, { cor: '#4f9fd0', mancha: '#2b5f9a', x: -5.4, z: -2.6 }); canal(v, f, { cor: '#c2609a', mancha: '#7d2f6c', x: 4.6, z: -3.4, n: 6, raio: .6 }); canal(v, f, { cor: '#8f8fd8', mancha: '#5a4fa0', x: .6, z: -4.6 });
  const longe = (x: number, z: number) => z < -.9 && Math.hypot(x + 5.4, z + 2.6) > 1; glicocalix(v, f, 95, 9.5, '#93d3a2', longe);
  const n = 46, canto = (cima: number) => Array.from({ length: n }, () => v3(v.entre(-7, 7), cima * v.entre(1.5, 5.4), v.entre(-5, 2.4))), naF = canto(1), kF = canto(1), naD = canto(-1), kD = canto(-1);
  // Fora sobra sódio, dentro sobra potássio: a diferença que a célula paga para manter.
  const na = soltos(v, n + 10, NA), k = soltos(v, n + 10, K), gas = soltos(v, 16, { cor: '#dff4ff', raio: .1, luz: .25, forma2: bolinhas([[-.09, 0, 0, .11], [.09, 0, 0, .11]]) }), h2o = soltos(v, 60, { cor: '#ffffff', raio: .1, luz: .1, forma2: bolinhas([[0, 0, 0, .1], [.09, .07, 0, .06], [-.09, .07, 0, .06]]), pinta: 'cor = mix(vec3(.93, .97, 1.), vec3(.95, .3, .25), step(length(vP), .104));' });
  const atp = v.malha(bolinhas([[0, 0, 0, .19], [.22, .06, 0, .1], [.37, .02, 0, .1], [.52, .07, 0, .1]]), { cor: '#ffe27a', luz: .7, relevo: .1, contorno: 1 }), pontas = Array.from({ length: 60 }, () => [v.entre(0, 1), v.entre(-6, 6), v.entre(-4, 1.6), v.entre(-1, 1)] as const);
  const gente = v.multidao(['#c98a5a', '#5f9aa0', '#b56a72'], 48, 11, 23, .3);
  v.ponto('cabeca', () => f.em(-1.15, .5, .85)); v.ponto('cauda', () => f.em(-1.2, .55, .12)); v.ponto('acucar', () => f.em(1.4, -1.6, 1.7)); v.ponto('gas', () => pega); v.ponto('canal', () => potassio.lugar(1.25)); v.ponto('aquaporina', () => agua.lugar(1.1)); v.ponto('bomba', () => bomba.lugar(1.6)); v.ponto('atp', atp); v.ponto('sodio', () => pegaNa); v.ponto('potassio', () => pegaK); v.ponto('proteina', () => f.em(-5.4, -2.6, 1.3)); v.ponto('barrado', () => pegaB);
  const pega = v3(), pegaNa = v3(), pegaK = v3(), pegaB = v3(), alvo = v3();
  return (t, fase) => {
    gente(t); const passa = trecho(fase, .9, 1.1), facil = trecho(fase, 1.9, 2.15), ativo = trecho(fase, 2.92, 3.05), c = (t * .16) % 1, sobe = trecho(c, .3, .52) - trecho(c, .82, .98);
    bomba.vai.value = ativo ? mistura(-.9, .9, sobe) : -.9; potassio.abre.value = facil * .3 * (1 - ativo); agua.abre.value = facil * .25;
    na.mover((i, q) => {
      if (i < n) { q.position.copy(i < n * .78 ? naF[i] : naD[i]).add(passeio(i, t)); if (i < 6 && passa > 0 && facil < 1) { const u = (t * .22 + i / 6) % 1, h = Math.abs(u * 2 - 1); alvo.set(-4.4 + i * 1.7, 1.12 + h * 2.4, .35); q.position.lerp(alvo, passa * (1 - facil)); if (i === 2) pegaB.copy(q.position); } return; }
      // Três sódios entram por baixo na bomba e saem por cima.
      const j = i - n; if (j > 2 || !ativo) { q.scale.setScalar(.001); return; } const b = bomba.lugar(0), a = j * 2.09, ent = trecho(c, 0, .26), sai = trecho(c, .5, .8); q.position.set(b.x + Math.cos(a) * mistura(mistura(1.1, .2, ent), 1.2, sai), b.y + mistura(mistura(-3.4, -.55, ent), .4, trecho(c, .3, .5)) + sai * 3, b.z + Math.sin(a) * .2 + .1); q.scale.setScalar(1.15 * suave(c * 14) * (1 - trecho(c, .8, .9))); if (j === 0) pegaNa.copy(q.position);
    });
    k.mover((i, q) => {
      if (i < n) { q.position.copy(i < n * .8 ? kD[i] : kF[i]).add(passeio(i + 50, t)); if (i < 7 && facil > 0) { const u = (t * .17 + i / 7) % 1, p = potassio.lugar(0); alvo.set(p.x + Math.sin(i * 3) * .9 * Math.pow(Math.abs(u * 2 - 1), 3), p.y + mistura(-3.6, 3.6, u), p.z + .1); q.position.lerp(alvo, facil * (1 - ativo)); } return; }
      const j = i - n; if (j > 1 || !ativo) { q.scale.setScalar(.001); return; } const b = bomba.lugar(0), s = (c + .5) % 1, a = j * 3.14, ent = trecho(s, 0, .26), sai = trecho(s, .5, .8); q.position.set(b.x + Math.cos(a) * mistura(mistura(1.1, .18, ent), 1.2, sai), b.y - mistura(mistura(-3.4, -.55, ent), .4, trecho(s, .32, .5)) - sai * 3, b.z + Math.sin(a) * .2 + .1); q.scale.setScalar(1.1 * suave(s * 14) * (1 - trecho(s, .8, .9))); if (j === 0) pegaK.copy(q.position);
    });
    gas.mover((i, q) => { const u = (t * .07 * (1 + (i % 3) * .3) + i / 16) % 1; q.position.set(-6 + (i * 5.3) % 12, mistura(4.6, -4.6, u), .95 - (i % 5) * .9).add(passeio(i, t, .16)); q.rotation.set(t + i, t * .7, i); q.scale.setScalar(1.05 * suave(u * 8) * suave((1 - u) * 8)); if (i === 5) pega.copy(q.position); });
    h2o.mover((i, q) => { const [u0, x, z, s] = pontas[i]; if (i < 9) { const u = (u0 + t * .25 + i / 9) % 1, p = agua.lugar(0); q.position.set(p.x + Math.sin(i * 2) * Math.pow(Math.abs(u * 2 - 1), 3), p.y + mistura(3, -3, u), p.z + .12); q.scale.setScalar(facil * 1.2 + .001); } else { q.position.set(x, s * 1.6 + Math.sign(s) * 1.7, z).add(passeio(i, t, .3)); q.scale.setScalar(1.05); } q.rotation.set(t * .6 + i, i, t * .4); });
    const b = bomba.lugar(-1.5), chega = trecho(c, .1, .3); atp.visible = ativo > .1 && c < .62; atp.position.set(b.x + mistura(2.6, .55, chega), b.y - mistura(1.5, .1, chega), b.z + .5); atp.rotation.z = t * .3; atp.scale.setScalar(1 - trecho(c, .5, .62) * .9);
  };
};

/** Ato 5: a folha se dobra para dentro, fecha e se solta. */
const engolir: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.raioDaBolsa.value = 1.85; f.u.balanco.value = .1;
  // Corte na frente: metade do lipídio fica fora para se ver a bolsa por dentro.
  bicamada(v, f, { raio: 12.5, passo: .4, frente: .06, fundo: 6.5, cabeca: FORA, dentro: DENTRO }); glicocalix(v, f, 60, 11, '#93d3a2', (x, z) => z < -.4 && Math.hypot(x, z) > 6);
  const carga = v.malha(v.proteina(.78, 12, 4), { cor: '#f0c24f', mancha: '#c9782f', relevo: .5, grao: 1.1, contorno: .9, borda: '#fff0b8', luz: .06 }), rec = [-1.9, -1.2, -.55, .15, .8, 1.45, 2.05].map((x, i) => canal(v, f, { cor: '#5f8fe0', mancha: '#334fa8', x: x * 1.9, z: -.35 - (i % 2) * .9, n: 3, raio: .2, alto: 1.2 })); void rec;
  const outras = [[-5.5, 3.2, -5], [4.8, 3.9, -6.5], [7, 2.2, -3.6]].map((e, i) => v.malha(v.proteina(.5, 20 + i, 3), { cor: '#f0c24f', mancha: '#c9782f', relevo: .5, grao: 1.1 }, { em: e as [number, number, number] })), dentro = vesiculas(v, 70, () => v3(v.entre(-9, 9), v.entre(-9, -4.4), v.entre(-8, 1)), ['#7fb8c9', '#d98f70', '#b9e3da'], .16), gente = v.multidao(['#c98a5a', '#5f9aa0'], 40, 12, 23, .3);
  v.ponto('carga', carga); v.ponto('receptor', () => f.em(-2.28, -1.25, 1.2)); v.ponto('bolsa', () => f.em(3.2, 0, -.9)); v.ponto('gargalo', () => f.em(f.u.raioDaBolsa.value * 2.86, 0, .8));
  return (t, fase) => {
    gente(t); const chega = trecho(fase, 0, .25), B = trecho(fase, .18, .8), S = trecho(fase, .82, 1); f.u.bolsa.value = B; f.u.solta.value = S; dentro.position.y = Math.sin(t * .2) * .1;
    const rc = f.u.raioDaBolsa.value * 2.86, fim = 3.05 * Math.max(B, .02), ro = rc / fim, fundo = -ro * (1 - Math.cos(fim)); carga.position.set(Math.sin(t * .4) * .04, mistura(mistura(4.8, 1.55, chega), fundo + mistura(1.7, 1.85, B), B) - S * 3.2, -.35); carga.rotation.set(t * .1, t * .14, 0); outras.forEach((o, i) => o.rotation.set(t * .1, t * .12 + i, 0));
  };
};

/** Ato 6: três hemácias em três banhos. */
const banho: Lugar = v => {
  const g = discoBiconcavo(1.25), xs = [-3.3, 0, 3.3]; const cels = xs.map((x, i) => {
    const u = { incha: { value: 0 }, murcha: { value: 0 } }; const m = v.malha(g, { ...HEMACIA, uniforms: u, forma: `uniform float incha, murcha; vec3 forma(vec3 p) { vec3 d = normalize(p + vec3(0., 1e-3, 0.)); p = mix(p, d * 1.02, incha); vec3 k = d * 7.; float e = smoothstep(-.15, 1., (sin(k.x) * cos(k.y) + sin(k.y) * cos(k.z) + sin(k.z) * cos(k.x)) * .8); p = mix(p, d * .74, murcha * .55); return p + d * (e * .34 - .08) * murcha; }` }, { em: [x, 0, 0], gira: [.95, 0, .25 - i * .2] }); m.frustumCulled = false; return { m, u };
  });
  const N = 150, gota = soltos(v, N, { cor: '#bfeaff', raio: .07, luz: .3 }), sal = soltos(v, 130, { cor: '#ffd98a', raio: .085, luz: .35 }), d = Array.from({ length: N }, () => v.naEsfera()), onde = Array.from({ length: 130 }, (_, i) => { const c = i < 12 ? 0 : i < 46 ? 1 : 2; return v3(xs[c] + v.entre(-1.75, 1.75), v.entre(-2.9, 2.9), v.entre(-2.6, 1.4)); }), gente = v.multidao(['#d9b27a', '#5f9aa0'], 36, 11, 22, .2);
  v.ponto('hipo', () => v3(-3.3, 1.25, .5)); v.ponto('iso', () => v3(0, 1.05, .5)); v.ponto('hiper', () => v3(3.3, 1.05, .5)); v.ponto('soluto', () => onde[100]);
  return (t, fase) => {
    gente(t); const k = trecho(fase, .1, .8); cels[0].u.incha.value = k; cels[2].u.murcha.value = k; cels.forEach((c, i) => { c.m.rotation.y = t * .1 + i; c.m.position.y = Math.sin(t * .5 + i * 2) * .06; c.m.scale.setScalar(i ? 1 : 1 + k * .16); });
    gota.mover((i, q) => { const c = i % 5 < 2 ? 0 : i % 5 < 4 ? 2 : 1, u = (t * .22 + i * .137) % 1, r = c === 0 ? mistura(2.7, 1.1, u) : c === 2 ? mistura(.9, 2.7, u) : (i % 2 ? mistura(2.6, 1.2, u) : mistura(1.2, 2.6, u)); q.position.set(xs[c], 0, 0).addScaledVector(d[i], r); q.scale.setScalar(suave(u * 6) * suave((1 - u) * 6)); });
    sal.mover((i, q) => { q.position.copy(onde[i]).add(passeio(i, t, .12)); const c = i < 12 ? 0 : i < 46 ? 1 : 2, x = q.position.clone().sub(v3(xs[c], 0, 0)); if (x.length() < 1.45) q.position.set(xs[c], 0, 0).addScaledVector(x.normalize(), 1.45 + (i % 5) * .12); });
  };
};

export const membranas: Mergulho = {
  id: 'summary-biologia-membranas-celulares', materia: 'biologia', nome: 'A fronteira que escolhe',
  atos: [
    { trilho: 'Fronteira', quando: 'Superfície da célula', onde: 'Do lado de fora', titulo: ['A pele', 'que escolhe.'], tom: 'citosol', lugar: superficie, dura: 11,
      texto: 'Esta é a membrana de uma célula animal, vista de fora. Ela é fluida: os lipídios deslizam, e as proteínas boiam entre eles como peças de um mosaico em movimento. Os fios verdes são açúcares, que servem para uma célula reconhecer a outra.',
      gancho: 'Ver do que ela é feita',
      planos: [{ u: 0, de: [-6, 3.4, 9.5], para: [0, .3, -3] }, { u: 1, de: [-1.6, 2.7, 7.4], para: [-.2, .3, -1.4] }],
      rotulos: [{ t: 'Glicocálix', em: 'acucar', d: 3.6, nota: 'Açúcares presos a lipídios e proteínas da face externa. Dão identidade à célula e definem, por exemplo, o tipo sanguíneo.' }, { t: 'Proteína integral', em: 'proteina', d: 4, nota: 'Atravessa a membrana de um lado ao outro. Pode ser canal, bomba ou receptor.' }] },
    { trilho: 'Bicamada', quando: 'Dentro da espessura', onde: 'Entre as duas camadas', titulo: ['Quem passa', 'e quem fica.'], tom: 'citosol', lugar: superficie, dura: 11,
      texto: 'Cada fosfolipídio tem uma cabeça que gosta de água e duas caudas que fogem dela. Por isso eles se arrumam sozinhos em duas camadas, com as caudas escondidas no meio. Gases como O₂ e CO₂ atravessam direto. Íons batem e voltam.',
      gancho: 'Achar uma porta para os íons',
      planos: [{ u: 0, de: [-1.6, 2.7, 7.4], para: [-.2, .3, -1.4] }, { u: .5, de: [-1.4, .5, 3.6], para: [-1, .1, 0] }, { u: 1, de: [-.8, .9, 5.6], para: [-.6, .1, 0] }],
      rotulos: [{ t: 'Cabeça polar', em: 'cabeca', d: 2.2, nota: 'Tem um grupo fosfato e atrai a água, por isso fica virada para fora e para o citoplasma.' }, { t: 'Caudas apolares', em: 'cauda', d: 2, nota: 'São ácidos graxos. Repelem a água, e é essa faixa oleosa que barra íons e açúcares.' }, { t: 'Sódio barrado', em: 'barrado', d: 2.6, nota: 'Íons têm carga e não atravessam a faixa oleosa. Precisam de uma proteína que abra caminho.' }],
      previsao: { pergunta: 'Para o potássio sair da célula por um canal, é preciso gastar ATP?', opcoes: ['Sim, todo transporte gasta', 'Não, ele vai a favor do gradiente'], certa: 1, porque: 'Há mais potássio dentro do que fora. Descer essa diferença não custa energia: é transporte passivo.' } },
    { trilho: 'Passivo', quando: 'Sem gastar ATP', onde: 'Canais da membrana', titulo: ['Portas', 'sem catraca.'], tom: 'citosol', lugar: superficie, dura: 11,
      texto: 'O potássio, mais concentrado dentro, sai pelo canal azul. É a difusão facilitada: usa proteína, mas não usa ATP. A água atravessa a aquaporina verde, e a passagem dela tem nome próprio: osmose. Nos dois casos, tudo vai a favor do gradiente.',
      gancho: 'E para ir contra?',
      planos: [{ u: 0, de: [-.8, .9, 5.6], para: [-.6, .1, 0] }, { u: .5, de: [-3, 1.3, 4.6], para: [-2, .1, 0] }, { u: 1, de: [0, 1.3, 5.6], para: [-.4, .1, 0] }],
      rotulos: [{ t: 'Canal de potássio', em: 'canal', d: 3, nota: 'O poro só aceita o potássio. Se o canal fecha, o fluxo para, mesmo com a diferença de concentração.' }, { t: 'Aquaporina', em: 'aquaporina', d: 2.8, nota: 'Canal da água. O rim depende dele para concentrar a urina.' }],
      previsao: { pergunta: 'O que aconteceria com as diferenças de Na⁺ e K⁺ se só houvesse canais?', opcoes: ['Continuariam para sempre', 'Acabariam se igualando'], certa: 1, porque: 'Transporte passivo desfaz gradientes. Para mantê-los, alguém precisa remar contra: a bomba.' } },
    { trilho: 'Ativo', quando: 'Gastando ATP', onde: 'Bomba de sódio e potássio', titulo: ['Três saem,', 'dois entram.'], tom: 'citosol', lugar: superficie, dura: 14,
      texto: 'A bomba muda de forma a cada ATP. Aberta para dentro, prende três sódios. O ATP entrega energia, ela vira e os solta lá fora. Então prende dois potássios e volta. Os dois vão contra o gradiente, e isso custa boa parte da energia da célula.',
      gancho: 'E o que não cabe na porta?',
      planos: [{ u: 0, de: [0, 1.3, 5.6], para: [-.4, .1, 0] }, { u: .4, de: [2.3, .9, 5], para: [2.5, 0, 0] }, { u: 1, de: [3.6, .4, 5.2], para: [2.4, 0, 0] }],
      rotulos: [{ t: 'Bomba de Na⁺/K⁺', em: 'bomba', d: 3.4, nota: 'Nunca fica aberta dos dois lados ao mesmo tempo. É isso que impede os íons de voltarem.' }, { t: 'Sódio', em: 'sodio', d: 3, nota: 'Saem três cargas positivas e entram duas. O interior fica negativo: é a base do potencial de membrana.' }, { t: 'Potássio', em: 'potassio', d: 3, nota: 'Mais concentrado dentro da célula. No neurônio, a saída dele encerra cada impulso.' }] },
    { trilho: 'Endocitose', quando: 'Partículas grandes', onde: 'A membrana se dobra', titulo: ['A porta', 'vira bolsa.'], tom: 'citosol', lugar: engolir, dura: 13,
      texto: 'Uma partícula grande não passa por canal nenhum. Ela se prende a receptores, e a membrana afunda em volta, estreita o gargalo e se fecha. A bolsa se solta para dentro como vesícula, feita dos mesmos lipídios. No sentido contrário, é exocitose.',
      gancho: 'Mudar o banho da célula',
      planos: [{ u: 0, de: [1.6, 2.8, 8.4], para: [0, .6, 0] }, { u: .55, de: [.7, .4, 8.2], para: [0, -1.6, 0] }, { u: 1, de: [-1.8, -.6, 11.4], para: [0, -3.2, 0] }],
      rotulos: [{ t: 'Partícula', em: 'carga', d: 3.2, nota: 'Grande demais para qualquer canal. Sólido engolido é fagocitose; gotas de líquido, pinocitose.' }, { t: 'Receptor', em: 'receptor', d: 3, nota: 'Proteína que só reconhece uma partícula. Por isso a célula não engole qualquer coisa.' }, { t: 'Lipídios da bolsa', em: 'bolsa', d: 3.4, nota: 'A face que estava fora fica virada para o interior da vesícula. A membrana não se rompe em momento nenhum.' }] },
    { trilho: 'Tonicidade', quando: 'Três banhos', onde: 'Hemácias em soluções diferentes', titulo: ['Para onde', 'vai a água?'], tom: 'agua', lugar: banho, dura: 11,
      texto: 'À esquerda, o meio tem menos soluto que a célula: a água entra, e a hemácia incha até poder estourar. No centro, os dois estão iguais. À direita, o meio tem mais soluto: a água sai e a célula murcha. Quem se move é a água, não o sal.',
      gancho: '',
      planos: [{ u: 0, de: [0, 1.6, 13.5], para: [0, 0, 0] }, { u: .5, de: [-1.6, .8, 11], para: [0, 0, 0] }, { u: 1, de: [.8, 1, 11.8], para: [0, 0, 0] }],
      rotulos: [{ t: 'Meio hipotônico', em: 'hipo', d: 4.4, nota: 'Entra água até a hemólise. Na célula vegetal a parede segura, e ela só fica túrgida.' }, { t: 'Meio isotônico', em: 'iso', d: 4.2, nota: 'A água entra e sai na mesma medida. O soro fisiológico, a 0,9%, é isotônico com o sangue.' }, { t: 'Meio hipertônico', em: 'hiper', d: 4.2, nota: 'A água sai e a hemácia crena. Na célula vegetal acontece a plasmólise: o conteúdo descola da parede.' }] },
  ],
  fecho: 'A membrana deixa passar gases, abre portas para água e íons, paga ATP para remar contra e se dobra para o que é grande. Selecionar é o trabalho que mantém a célula viva.',
};
