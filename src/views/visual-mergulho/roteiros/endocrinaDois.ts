import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { via } from '../pecasEncefalo';
import { bolinhas, nuvem, passeio } from '../pecasMembrana';
import { adrenais, comando, noUtero, sumir, utero, veia } from '../pecasGlandulas';

const molecula = (k = 1) => bolinhas([[0, 0, 0, .16], [.2, .06, 0, .13], [-.18, .08, 0, .12]]).scale(k, k, k);
/** Quatro anéis colados: o esqueleto que cortisol, estrógeno e progesterona herdam do colesterol. */
const esteroide = (k = 1) => bolinhas([[-.3, -.1, 0, .15], [-.1, 0, 0, .15], [.1, -.02, 0, .15], [.28, .1, 0, .13], [.42, .2, 0, .08]]).scale(k, k, k);

/** Fase 0–1: o nervo dispara a medula, em segundos. 1–2: o córtex solta cortisol, por horas. */
const estresse: Lugar = v => {
  const C = v3(3.6, .9, 0), A = adrenais(v, 33, C), vaso = veia(v, [v3(-9, -6, 0), v3(-1.5, -3.4, 3.2), v3(3.2, -2.2, 4.4), v3(8, -.4, 3.4), v3(16, 2.4, -1)], .8, { n: 40, anda: 2.4 });
  const nervo = [0, 1].map(i => via(v, [v3(-8 - i, 8, -3), v3(-2.5, 5.2 + i * .5, 0), v3(.8, 3.2 + i * .5, 1.2), v3(C.x - .6 + i * .5, C.y + .4, .6)], .09, '#f0d890'));
  const feixe = (g: THREE.BufferGeometry, cor: string, n: number, dentro: boolean) => { const m = nuvem(v, g, cor, n, .8), d = Array.from({ length: n }, () => ({ de: A.tira(dentro), u: v.sorte(), s: v.entre(.42, .62), j: v.naEsfera(.45) })), q = v3(); return (t: number, ritmo: number, forca: (u: number, i: number) => number) => m(t, (i, p) => { const x = d[i], u = (x.u + t * ritmo) % 1; vaso.curva.getPoint(Math.min(.97, x.s + Math.max(0, u - .4) * .55), q).add(x.j); p.copy(x.de).lerp(q, suave(u * 2.4)); return suave(u * 10) * suave((1 - u) * 6) * forca(u, i / n); }); };
  const adr = feixe(molecula(.75), '#ff5a9a', 170, true), cort = feixe(esteroide(.66), '#ffd45a', 150, false);
  v.ponto('medula', () => C.clone().add(v3(-.2, .1, .9))); v.ponto('cortex', () => C.clone().add(v3(1.3, .9, .9))); v.ponto('nervo', () => v3(-.4, 4, .8)); v.ponto('rim', () => C.clone().add(v3(1, -4.6, 1))); v.ponto('sangue', () => v3(6.4, -.8, 4.4));
  return (t, f) => {
    const lento = trecho(f, 1, 1.16), bate = ((t - 21) * .28 + .42) % 1, onda = (bate + 1) % 1, forte = trecho(onda, .12, .3) * (1 - trecho(onda, .7, 1)); vaso.mover(t);
    nervo.forEach((n, i) => { n.corre(((onda * 3.2 - i * .12) % 1.4 + 1.4) % 1.4 * (onda < .75 ? 1 : 0)); n.malha.visible = lento < .98; });
    A.medula.value = forte * (1 - lento); A.cortex.value = lento; adr(t, .22, (_, k) => (k < mistura(.12, 1, forte) ? 1 : 0) * (1 - lento)); cort(t, .06, (_, k) => (k < mistura(.12, 1, lento) ? 1 : 0));
  };
};

/** Hipotálamo, hipófise e adrenal num circuito. Fase 0–1: o cortisol volta e freia. 1–2: o remédio faz isso por fora. */
const circuito: Lugar = v => {
  const H = v3(1.2, 4.3, 0), C = v3(5.6, -1.7, 0), c = comando(v, 62, { em: H.toArray() }), A = adrenais(v, 21, C); sumir(c.cerebro, 1);
  const pit = H.clone().add(v3(1, -2, .8)), hipo = H.clone().add(v3(.2, 2, 1)), desce = new THREE.CatmullRomCurve3([pit, v3(2.6, .8, 2), v3(3.6, -1, 2.2), C.clone().add(v3(-.8, .4, 1.4))]), volta = new THREE.CatmullRomCurve3([C.clone().add(v3(1, .6, 1)), v3(8.6, .4, 2), v3(7.4, 4.6, 1.6), v3(3.6, 5.4, 1.8), pit.clone().add(v3(.9, .6, .4))]);
  const linha = (g: THREE.BufferGeometry, cor: string, n: number, onde: THREE.Curve<THREE.Vector3>, solto: number) => { const m = nuvem(v, g, cor, n, .8), d = Array.from({ length: n }, () => ({ u: v.sorte(), j: v.naEsfera(solto) })); return (t: number, k: number, ritmo = .08) => m(t, (i, p) => { const u = (d[i].u + t * ritmo) % 1; onde.getPoint(u, p).addScaledVector(d[i].j, Math.sin(u * Math.PI) * .8 + .3); return i / n < k ? suave(u * 10) * suave((1 - u) * 10) : 0; }); };
  const crh = linha(bola(.1, 6), '#ffe27a', 34, new THREE.LineCurve3(hipo.clone().setZ(1.6), pit.clone().setZ(1.5)), .3), acth = linha(molecula(1.05), '#6fe08a', 80, desce, .55), cort = linha(esteroide(.95), '#ffc24a', 90, volta, .6);
  const R = 90, rem = nuvem(v, esteroide(.72), '#ffffff', R, .7), r0 = Array.from({ length: R }, () => ({ u: v.sorte(), de: v3(v.entre(11, 14), v.entre(-1, 7), v.entre(-2, 3)), para: v.sorte() < .5 ? pit.clone().add(v.naEsfera(1.1)) : v3(v.entre(0, 9), v.entre(-3, 6), v.entre(-2, 3)) }));
  const capsula = v.grupoVazio({ em: [8.2, 1, 1.8], gira: [.3, .4, .9] }), metade = (s: number, cor: string) => { const g = new THREE.CapsuleGeometry(.52, 1.1, 12, 36, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) * s < 0) p.setY(i, 0); g.computeVertexNormals(); v.malha(g, { cor, relevo: 0, contorno: .9, borda: '#ffffff', lustro: .9, luz: .12 }, { pai: capsula }); }; metade(1, '#f4f6fb'); metade(-1, '#e8a03c');
  v.multidao(['#a8554a', '#c97a62'], 50, 12, 26, .28);
  v.ponto('hipotalamo', () => hipo); v.ponto('hipofise', () => pit.clone().add(v3(.2, -.2, .4))); v.ponto('acth', () => desce.getPoint(.5)); v.ponto('cortisol', () => volta.getPoint(.36)); v.ponto('adrenal', () => C.clone().add(v3(.3, .3, 1.2))); v.ponto('remedio', capsula);
  return (t, f) => {
    // O cortisol segue o ACTH com atraso: é o atraso que faz o nível oscilar em vez de parar.
    const w = (t - 21) * .7, a = .5 + .5 * Math.sin(w + .4), k = .5 + .5 * Math.sin(w - 1.1), fora = trecho(f, 1, 1.14), usa = suave(.5 + 1.1 * Math.sin((t - 21) * .42 + .9)), at = mistura(mistura(.15, 1, a), .02, fora), co = mistura(mistura(.2, 1, k), .03, fora);
    crh(t, at, .14); acth(t, at); cort(t, co); c.acendeH.value = 2.4 * at; c.acende.value = 2.4 * at; A.cortex.value = mistura(at, 0, fora); A.encolhe.value = fora;
    rem(t, (i, p) => { const x = r0[i], u = (x.u + t * .09) % 1; p.copy(x.de).lerp(x.para, suave(u * 1.5)).add(passeio(i, t, .15)); return fora * (i / R < usa ? 1 : 0) * suave(u * 8) * suave((1 - u) * 6); });
    capsula.visible = fora > .01; capsula.scale.setScalar(Math.max(.001, fora * mistura(.5, 1, usa))); capsula.rotation.y = .4 + t * .4;
  };
};

/** Fase 0–1: do primeiro dia à ovulação. 1–2: corpo lúteo, queda dos hormônios e menstruação. */
const EM = v3(1, -4.4, -2), em = (x: number, y: number, z = .1) => noUtero(x, y, z).add(EM);
const ciclo: Lugar = v => {
  const U = utero(v, { em: EM.toArray() }), O = em(.254, .25, .06), fol = v.grupoVazio({ em: O.toArray() });
  v.casca(bola(1, 26), { cor: '#ffc4b4', mancha: '#e88a90', manchas: .4, relevo: .08, grao: 1.6, opaco: .26, contorno: 1.1, borda: '#fff4ec', lustro: .8, mole: .04, onda: .6 }, { pai: fol }); v.muitas(bola(.1, 8), { cor: '#e87a8c', relevo: .1, contorno: .8, borda: '#ffe0e4', lustro: .5 }, 150, (i, o) => { o.position.copy(v.naEsfera(.93)); o.scale.setScalar(v.entre(.7, 1.2)); }, { pai: fol });
  const ovo = v.grupoVazio(); v.casca(bola(.27, 16), { cor: '#ffe6b0', opaco: .35, contorno: 1.2, borda: '#ffffff', lustro: .7, relevo: .04 }, { pai: ovo }); v.malha(bola(.1, 10), { cor: '#e8874a', luz: .3, contorno: .6, borda: '#ffe0c0', relevo: 0 }, { pai: ovo });
  const luteo = v.malha(v.proteina(1, 7, 5), { cor: '#f0b428', mancha: '#d8842a', manchas: .6, relevo: .3, grao: 1.6, contorno: .8, borda: '#fff2b4', lustro: .5, luz: .12 }, { em: O.toArray() });
  const tuba = new THREE.CatmullRomCurve3([O.clone(), em(.264, .3, .06), em(.262, .345, .075), em(.236, .362, .11), em(.216, .33, .14), em(.186, .275, .14), em(.158, .235, .13), em(.125, .202, .125), em(.07, .186, .14), em(.01, .172, .11)]), cav = () => em(v.entre(-.05, .05), v.entre(.14, .19), .1);
  const envia = (g: THREE.BufferGeometry, cor: string, n: number, de: () => THREE.Vector3, para: () => THREE.Vector3) => { const m = nuvem(v, g, cor, n, .8), d = Array.from({ length: n }, () => ({ u: v.sorte(), a: de(), b: para(), h: v.entre(1, 2.6), j: v.naEsfera(.5) })); return (t: number, k: number) => m(t, (i, p) => { const x = d[i], u = (x.u + t * .1) % 1; p.copy(x.a).lerp(x.b, suave(u)); p.z += Math.sin(u * Math.PI) * x.h; p.y -= Math.sin(u * Math.PI) * x.h * .5; p.addScaledVector(x.j, Math.sin(u * Math.PI)); return i / n < k ? suave(u * 8) * suave((1 - u) * 8) : 0; }); };
  const daGlandula = () => O.clone().add(v.naEsfera(.6)), est = envia(esteroide(.62), '#ff8ab8', 80, daGlandula, cav), pro = envia(esteroide(.62), '#ffd23e', 90, daGlandula, cav), lh = envia(molecula(.72), '#6fe08a', 70, () => v3(v.entre(8, 14), v.entre(6, 10), v.entre(0, 3)), daGlandula);
  const G = 150, sangue = nuvem(v, new THREE.SphereGeometry(.13, 12, 10), '#c21626', G, .2), g0 = Array.from({ length: G }, () => ({ u: v.sorte(), x: v.entre(-.045, .045), y: v.entre(.12, .18), w: v.entre(.8, 1.3), s: v.entre(.7, 1.5) }));
  v.ponto('foliculo', () => O.clone().add(v3(.2, .3, .9))); v.ponto('ovulo', ovo); v.ponto('endometrio', () => em(-.03, .185, .14)); v.ponto('tuba', () => em(.205, .31, .14)); v.ponto('luteo', () => O.clone().add(v3(.1, .3, .8))); v.ponto('colo', () => em(.03, .06, -.08));
  return (t, f) => {
    const dois = f > 1, a = (((t - 21) * .06 + .87) % 1 + 1) % 1, b = (((t - 21) * .06 + .3) % 1 + 1) % 1; let raio = 0, est0 = 0, lh0 = 0, pro0 = 0, lut = 0, cai = 0, vai = -1, fundo = .3;
    if (!dois) { raio = mistura(.22, .95, trecho(a, .02, .7)) * (1 - trecho(a, .8, .86)); est0 = trecho(a, .1, .65) * (1 - trecho(a, .84, .95) * .6); lh0 = trecho(a, .64, .74) * (1 - trecho(a, .82, .92)); vai = trecho(a, .79, 1.1) * .62; fundo = mistura(.32, .85, trecho(a, .08, .7)); if (a > .82) lut = trecho(a, .84, .96) * .5; }
    else { lut = mistura(.5, .85, trecho(b, 0, .12)) * (1 - trecho(b, .52, .72) * .75); pro0 = trecho(b, .02, .15) * (1 - trecho(b, .5, .66)); est0 = pro0 * .4; cai = trecho(b, .66, .74) * (1 - trecho(b, .94, 1)); fundo = mistura(.9, 1.1, trecho(b, 0, .3)) - .78 * trecho(b, .66, .94); vai = b < .45 ? mistura(.62, 1, trecho(b, 0, .3)) : -1; }
    U.grosso.value = fundo; fol.scale.setScalar(Math.max(.001, raio)); fol.visible = raio > .01; luteo.scale.setScalar(Math.max(.001, lut)); luteo.visible = lut > .01; luteo.rotation.y = t * .1;
    if (vai <= 0 && !dois) ovo.position.copy(O).add(v3(.1, .15, .3).multiplyScalar(raio)); else if (vai > 0) tuba.getPoint(vai, ovo.position).add(v3(0, 0, .5)); ovo.visible = vai >= 0 || !dois; ovo.scale.setScalar(dois ? Math.max(.001, 1 - trecho(b, .28, .45)) : mistura(.45, 1, trecho(raio, .2, .8) || (vai > 0 ? 1 : 0)));
    est(t, est0); pro(t, pro0); lh(t, lh0);
    sangue(t, (i, p) => { const x = g0[i], u = (x.u + t * .16 * x.w) % 1, y = mistura(x.y, -.2, u * u * .7 + u * .3), k = trecho(x.y - y, 0, .07); p.copy(em(x.x * (1 - k * .8), y, mistura(-.105, .08, trecho(y, .07, .175)))); return cai * x.s * suave(u * 8) * suave((1 - u) * 6); });
  };
};

export const endocrinaDois: Mergulho = {
  id: 'summary-biologia-coordenacao-endocrina-ii', materia: 'biologia', nome: 'O freio dos hormônios', orgaos: ['adrenal-corte', 'hipofise', 'utero'],
  atos: [
    { trilho: 'Adrenalina', quando: 'Em segundos', onde: 'No miolo da adrenal', titulo: ['O susto', 'chega por um fio.'], tom: 'tempestade', lugar: estresse, dura: 12,
      texto: 'Sobre cada rim há uma glândula com duas partes. O miolo, a medula, recebe fibras do sistema nervoso simpático. No susto, solta adrenalina em segundos: o coração acelera, os brônquios se abrem, o sangue vai para os músculos e o fígado libera glicose.',
      gancho: 'E se o estresse durar dias?',
      planos: [{ u: 0, de: [-2, 5, 22], para: [1.6, -.4, 0] }, { u: .5, de: [3, 2, 17], para: [2.4, .3, 0] }, { u: 1, de: [6, 1, 15.5], para: [2.8, .2, 0] }], retrato: .85,
      rotulos: [{ t: 'Medula', em: 'medula', d: 5, nota: 'Tem a mesma origem do tecido nervoso. Produz adrenalina e noradrenalina.' }, { t: 'Nervo simpático', em: 'nervo', d: 5, nota: 'Por isso é tão rápido: a ordem vem por impulso nervoso, e não por outro hormônio.' }, { t: 'Córtex', em: 'cortex', d: 5, nota: 'A casca da glândula. Fabrica outros hormônios, a partir do colesterol.' }, { t: 'Rim', em: 'rim', d: 6, nota: 'Vizinho, não dono: a adrenal apenas se apoia sobre ele.' }] },
    { trilho: 'Cortisol', quando: 'Em horas', onde: 'Na casca da adrenal', titulo: ['O estresse', 'que se estende.'], tom: 'torax', lugar: estresse, dura: 12,
      texto: 'Agora quem trabalha é o córtex. O cortisol sai devagar e age por horas: faz o fígado fabricar glicose, usa proteína e gordura como fonte e reduz a inflamação e a defesa. O córtex também produz a aldosterona, que faz o rim reter sódio e água e eleva a pressão.',
      gancho: 'Quem diz a hora de parar?',
      planos: [{ u: 0, de: [6, 1, 15.5], para: [2.8, .2, 0] }, { u: .5, de: [1, 1.4, 16.5], para: [2.4, .2, 0] }, { u: 1, de: [0, 2, 18], para: [2.3, .1, 0] }], retrato: .85,
      rotulos: [{ t: 'Córtex', em: 'cortex', d: 5, nota: 'Cortisol e aldosterona são esteroides: todos partem da molécula do colesterol.' }, { t: 'Cortisol no sangue', em: 'sangue', d: 5, nota: 'O efeito anti-inflamatório explica o uso dos corticoides como remédio.' }],
      previsao: { pergunta: 'Quando o cortisol sobe, o hipotálamo…', opcoes: ['Freia', 'Acelera'], certa: 0, porque: 'O produto final inibe quem o mandou produzir. É o feedback negativo, que mantém o nível estável.' } },
    { trilho: 'Feedback', quando: 'O dia inteiro', onde: 'Do cérebro à adrenal', titulo: ['O produto', 'freia a fábrica.'], tom: 'nervo', lugar: circuito, dura: 13,
      texto: 'O hipotálamo chama a hipófise, a hipófise manda ACTH, em verde, e a adrenal solta cortisol. O cortisol volta pelo sangue e inibe os dois de cima: o ACTH cai, e então o cortisol também. Com menos freio, tudo recomeça. O nível oscila em torno de um valor.',
      gancho: 'E se o cortisol vier de fora?',
      planos: [{ u: 0, de: [-2, 3, 24], para: [2.4, .6, 0] }, { u: .5, de: [3, 1, 21], para: [3.2, .4, 0] }, { u: 1, de: [5, 1, 20], para: [3.4, .3, 0] }], retrato: .85,
      rotulos: [{ t: 'Hipófise', em: 'hipofise', d: 6, nota: 'O mesmo circuito vale para o TSH com a tireoide e para FSH e LH com ovários e testículos.' }, { t: 'ACTH', em: 'acth', d: 6, nota: 'Estimula o córtex da adrenal a produzir cortisol e o mantém do tamanho normal.' }, { t: 'Cortisol', em: 'cortisol', d: 6, nota: 'Feedback negativo não desliga: regula. O positivo é raro, como a ocitocina no parto, que aumenta até o nascimento.' }, { t: 'Adrenal', em: 'adrenal', d: 6, nota: 'Última da fila. Sem ordem da hipófise, para de produzir cortisol.' }] },
    { trilho: 'Corticoide', quando: 'Meses de remédio', onde: 'No mesmo circuito', titulo: ['A fábrica', 'desaprende.'], tom: 'nervo', lugar: circuito, dura: 13,
      texto: 'O remédio age como cortisol, e o cérebro entende que há de sobra. O ACTH some e, sem ordem por meses, o córtex da adrenal encolhe. Se o remédio para de repente, não há cortisol de nenhuma fonte. Por isso a dose é retirada aos poucos, com o médico.',
      gancho: 'O mesmo freio nos ovários',
      planos: [{ u: 0, de: [5, 1, 20], para: [3.4, .3, 0] }, { u: .5, de: [3, 1, 21], para: [3.4, .3, 0] }, { u: 1, de: [1, 2, 22], para: [3.2, .4, 0] }], retrato: .85,
      rotulos: [{ t: 'Remédio', em: 'remedio', d: 6, nota: 'Corticoides como a prednisona imitam o cortisol no corpo todo, inclusive no freio.' }, { t: 'Adrenal encolhida', em: 'adrenal', d: 6, nota: 'O eixo leva semanas ou meses para voltar. A falta súbita de cortisol é uma emergência.' }, { t: 'Hipófise', em: 'hipofise', d: 6, nota: 'Silenciosa enquanto houver remédio. É ela que precisa voltar a mandar ACTH.' }],
      previsao: { pergunta: 'A pílula anticoncepcional evita a gravidez porque…', opcoes: ['Mata o óvulo', 'Freia FSH e LH'], certa: 1, porque: 'É o mesmo feedback negativo: sem o pico de LH, não há ovulação.' } },
    { trilho: 'Ovulação', quando: 'Dias 1 a 14', onde: 'No ovário e no útero', titulo: ['Quatorze dias', 'para soltar um.'], tom: 'torax', lugar: ciclo, dura: 14,
      texto: 'O FSH faz um folículo crescer no ovário. Ele produz estrógeno, em rosa, que engrossa o endométrio. Quando o estrógeno fica alto, o efeito se inverte: em vez de frear, provoca um pico de LH, em verde. O folículo se rompe e o óvulo sai para a tuba.',
      gancho: 'E o folículo vazio?',
      planos: [{ u: 0, de: [0, 1, 25], para: [2.4, .4, 0] }, { u: .5, de: [3, 0, 20], para: [3, .9, 0] }, { u: 1, de: [5, 0, 19], para: [3.4, 1, 0] }], retrato: .85,
      rotulos: [{ t: 'Folículo', em: 'foliculo', d: 5, nota: 'Bolsa de células em volta do óvulo. É ela que fabrica o estrógeno. O tamanho aqui está ampliado.' }, { t: 'Endométrio', em: 'endometrio', d: 6, nota: 'O revestimento interno do útero, que engrossa à espera de um embrião.' }, { t: 'Tuba uterina', em: 'tuba', d: 6, nota: 'É aqui que ocorre a fecundação, quando ocorre. O dia 14 vale para um ciclo de 28 dias.' }] },
    { trilho: 'Fase lútea', quando: 'Dias 15 a 28', onde: 'No ovário e no útero', titulo: ['Sem embrião,', 'a queda.'], tom: 'torax', lugar: ciclo, dura: 14,
      texto: 'O folículo rompido vira corpo lúteo, amarelo, e produz progesterona, que mantém o endométrio. Sem embrião, ele regride, os hormônios caem e o endométrio descama: é a menstruação. Com embrião, o HCG o mantém.',
      gancho: '',
      planos: [{ u: 0, de: [5, 0, 19], para: [3.4, 1, 0] }, { u: .5, de: [2, -.4, 19.5], para: [3, .6, 0] }, { u: 1, de: [1, -.4, 20], para: [2.8, .2, 0] }], retrato: .85,
      rotulos: [{ t: 'Corpo lúteo', em: 'luteo', d: 5, nota: 'A progesterona só sobe depois da ovulação. Antes dela, quem predomina é o estrógeno.' }, { t: 'Endométrio', em: 'endometrio', d: 6, nota: 'A menstruação é a descamação dele, não a saída do óvulo, que se desfaz antes.' }, { t: 'Colo do útero', em: 'colo', d: 6, nota: 'Nos testículos os mesmos comandos servem a outra tarefa: FSH nos espermatozoides, LH na testosterona.' }] },
  ],
  fecho: 'O produto final freia o comando: por isso a pílula impede a ovulação e o corticoide não se corta de uma vez.',
};
