import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { espalhar } from '../pecasSangue';
import { nuvem, passeio } from '../pecasMembrana';
import { embriao } from '../pecasReproducao';
import { malhasDoOrgao } from '../orgaos';
import { embriaoHumano, FOLHETO, gastrula, ovo, sangueMaterno, vilosidade } from '../pecasEmbriao';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

const divisao: Lugar = v => {
  const E = embriao(v, 3); E.position.set(4.9, .3, 0); v.multidao(['#d8707c', '#e8a090'], 60, 12, 26, .3); const soltos = nuvem(v, bola(1, 8), '#ffe0b0', 70, .5), s0 = Array.from({ length: 70 }, () => ({ p: v3(v.entre(-6, 15), v.entre(-6, 7), v.entre(-9, 3)), r: v.entre(.03, .1) }));
  v.ponto('blastomero', () => E.localToWorld(v3(.4, 1, 2.4))); v.ponto('zona', () => E.localToWorld(v3(2.4, 2.3, .4)));
  return t => { const c = ciclo(t, .05, .52); E.divide(mistura(0, 3.9, trecho(c, .02, .92))); E.rotation.set(Math.sin(t * .1) * .3, t * .12, 0); E.scale.setScalar(1 - .02 * (1 - Math.cos(c * Math.PI * 2)) * 0 + .008 * Math.sin(t)); soltos(t, (i, p) => { p.copy(s0[i].p).add(passeio(i, t, .2)); return s0[i].r; }); };
};

/** 0–1: a bola oca se dobra. 1–2: parada, com os três folhetos acendendo um de cada vez. */
const dobra: Lugar = v => {
  const G = gastrula(v, 3.15, { em: [4.7, .3, 0], gira: [.1, -.1, -.1] }); v.multidao(['#5a78b0', '#8c6cb0'], 50, 12, 26, .25);
  const em = (x: number, y: number, z: number) => () => G.localToWorld(v3(x, y, z).multiplyScalar(G.R));
  v.ponto('cavidade', em(-.68, .1, .05)); v.ponto('poro', em(.92, .05, .1)); v.ponto('intestino', em(.1, .05, .05)); v.ponto('ecto', em(-.5, .86, .05)); v.ponto('meso', em(.2, .74, .05)); v.ponto('endo', em(-.05, -.5, .05));
  return (t, f) => {
    const c = ciclo(t, .055, .62), s = f < 1.02 ? suave(trecho(c, .12, .6)) * (1 - trecho(c, .93, 1)) : 1, fim = trecho(f, .94, 1.08); G.mover(Math.max(s, fim), Math.max(fim, 0), t); G.rotation.y = -.12 + Math.sin(t * .2) * .2;
    const q = (t * .22) % 3, luz = (k: number) => fim * Math.max(0, 1 - Math.abs(((q - k + 4.5) % 3) - 1.5) * 1.4); G.brilho.value.set(luz(0), luz(1), luz(2));
  };
};

const destinos: Lugar = v => {
  const onde = [v3(3, 2, 0), v3(6.9, -.1, .2), v3(3.9, -2.2, .4)], cores = [FOLHETO.ecto, FOLHETO.meso, FOLHETO.endo], g = onde.map(p => v.grupoVazio({ em: p.toArray() }));
  for (const { g: q, m } of malhasDoOrgao('cerebro', 5)) { q.rotateY(Math.PI); v.malha(q, { cor: '#eab8ae', relevo: .05, grao: 1.3, contorno: .7, borda: '#bcd8ff', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap }, { pai: g[0] }); }
  for (const { g: q, m } of malhasDoOrgao('coracao', 4.8)) v.malha(q, { cor: '#ffffff', relevo: .04, grao: 1.2, contorno: .6, borda: '#ffb0a8', lustro: .6, mapa: m.map, mapaRelevo: m.normalMap }, { pai: g[1] });
  for (const { g: q } of malhasDoOrgao('figado', 5)) v.malha(q, { cor: '#9c3a30', mancha: '#6c1e20', manchas: .5, relevo: .07, grao: 2.2, contorno: .7, borda: '#ffdc98', lustro: .85 }, { pai: g[2] });
  const D = espalhar(46), nuvens = cores.map((c, k) => nuvem(v, bola(1, 12), c, 46, .22, g[k])), acaso = D.map(() => v.sorte()); v.ponto('ecto', () => onde[0].clone().add(v3(-.6, 1.6, 1))); v.ponto('meso', () => onde[1].clone().add(v3(.3, 1.6, .8))); v.ponto('endo', () => onde[2].clone().add(v3(-.4, 1.1, .9)));
  return t => { g.forEach((x, k) => { x.rotation.y = (k === 0 ? -1.1 : 0) + Math.sin(t * .22 + k) * .3; x.scale.setScalar(k === 1 ? 1 + .035 * Math.max(0, Math.sin(t * 5)) ** 3 : 1); });
    nuvens.forEach((m, k) => m(t, (i, p) => { const c = (acaso[i] + t * .06) % 1, r = mistura(3.3, 1.5, suave(c)); p.copy(D[i]).multiplyScalar(r); p.applyAxisAngle(v3(0, 1, 0), t * .2 + k); return .095 * suave(c * 5) * suave((1 - c) * 4); })); };
};

const bolsa: Lugar = v => {
  const E = embriaoHumano(v, 5, { em: [3.9, .4, 0] }); v.malhaDeFibras('#a84858', 36, 9, 20, .07);
  const amnio = v.casca(bola(2.75, 40), { cor: '#7cc8ff', relevo: .06, grao: .7, opaco: .15, contorno: 1.2, borda: '#ecf8ff', lustro: 1, mole: .12, onda: .3 }, { em: [3.95, .4, 0], ordem: 5 });
  const corio = v.casca(bola(4.35, 44), { cor: '#f08c94', relevo: .1, grao: .9, opaco: .1, contorno: 1.3, borda: '#ffe4e0', lustro: .8, mole: .14, onda: .25 }, { em: [4.9, .2, -.4], ordem: 8 }), D = espalhar(240);
  v.muitas(new THREE.CapsuleGeometry(.09, .5, 6, 10), { cor: '#e87c88', mancha: '#b84460', manchas: .5, relevo: .1, contorno: 1, borda: '#ffe4e0', lustro: .6 }, 240, (i, o) => { o.position.copy(D[i]).multiplyScalar(4.55).add(v3(4.9, .2, -.4)); o.quaternion.setFromUnitVectors(v3(0, 1, 0), D[i]); o.scale.setScalar(D[i].z > .25 ? .001 : v.entre(.7, 1.4)); });
  const saco = v.malha(bola(.98, 28), { cor: '#ffc83c', mancha: '#f09a1c', manchas: .5, relevo: .1, grao: 1.2, contorno: 1, borda: '#fff4c4', lustro: .8, luz: .08 }, { em: [7.5, .8, .2] }), cordao = { cor: '#f0b0a0', relevo: .06, contorno: .9, borda: '#fff0e8', lustro: .7 };
  v.tubo([v3(4.5, -.1, 0), v3(5.6, -.3, .1), v3(6.5, .2, .2), v3(7.1, .6, .2)], .2, cordao, undefined, 60, 16); const alan = v.malha(bola(.55, 22), { cor: '#a878e0', mancha: '#7048b0', manchas: .4, relevo: .08, contorno: 1, borda: '#ecdcff', lustro: .7, luz: .06 }, { em: [7.3, -1.7, .2], escala: [1.5, .8, .8] }); v.tubo([v3(5, -.9, 0), v3(5.8, -1.35, .1), v3(6.8, -1.6, .2)], .16, cordao, undefined, 50, 14);
  v.ponto('amnio', () => v3(2.3, 2.6, .8)); v.ponto('corio', () => v3(6.7, 3.9, .3)); v.ponto('saco', saco); v.ponto('alantoide', alan);
  return t => { E.position.y = .4 + .1 * Math.sin(t * .6); E.rotation.set(0, Math.sin(t * .25) * .22, Math.sin(t * .4) * .05); saco.position.y = .8 + .06 * Math.sin(t * .7 + 1); amnio.rotation.y = t * .03; corio.rotation.y = -t * .02; };
};

const troca: Lugar = v => {
  const P = vilosidade(v, { em: [4.6, .3, 0] }), livre = (p: THREE.Vector3) => p.z < -2.1 || p.z < .4 && P.meios.every(m => p.distanceTo(m.clone().add(v3(4.6, .3, 0))) > 2.1) && Math.abs(p.x - 4.7) > 2.6, mae = sangueMaterno(v, 150, p => livre(p) && !(p.z > .5 && p.x < 2));
  const o2 = nuvem(v, bola(.085, 8), '#bff4ff', 130, 1), u0 = Array.from({ length: 130 }, (_, i) => ({ k: i % 6, u: v.sorte(), d: v.naEsfera(), l: v.entre(1.6, 2.8), volta: i % 3 === 0 })), feto = nuvem(v, bola(.11, 8), '#ff5a48', 72, .4), f0 = Array.from({ length: 72 }, (_, i) => ({ k: i % 6, u: v.sorte() }));
  v.ponto('mae', () => v3(8.7, 3.1, -2)); v.ponto('feto', () => P.localToWorld(P.meios[1].clone().add(v3(0, .2, .5)))); v.ponto('barreira', () => P.localToWorld(P.meios[3].clone().add(v3(.2, .5, .5)))); v.ponto('oxigenio', () => P.localToWorld(P.meios[0].clone().add(v3(-.7, .3, .7))));
  return t => { mae(t); o2(t, (i, p) => { const x = u0[i], u = (x.u + t * .12) % 1, w = x.volta ? u : 1 - u; p.copy(P.meios[x.k]).addScaledVector(x.d, .15 + x.l * suave(w)); P.localToWorld(p); return (x.volta ? .75 : 1.1) * suave(u * 6) * suave((1 - u) * 6); }); feto(t, (i, p) => { const x = f0[i], u = (x.u + t * .1) % 1; P.voltas[x.k].getPoint(u, p); p.z += .16; P.localToWorld(p); return suave(u * 8) * suave((1 - u) * 8); }); };
};

const casca: Lugar = v => {
  const E = ovo(v, 8.6, { em: [4.5, -.1, 0], gira: [.42, -.16, .05] }); v.multidao(['#c89468', '#e8c090'], 40, 13, 26, .22);
  const ar = nuvem(v, bola(.07, 8), '#e8fbff', 60, .9), a0 = Array.from({ length: 60 }, () => ({ d: v3(v.entre(-.8, .8), v.entre(.3, 1), v.entre(-.8, .1)).normalize(), u: v.sorte() }));
  v.ponto('disco', () => E.gema.localToWorld(v3(0, E.G * 1.05, .3))); v.ponto('gema', () => E.gema.localToWorld(v3(-.7, -.4, E.G * .95))); v.ponto('casca', () => E.localToWorld(v3(-2.7, 1.8, -1))); v.ponto('ar', () => E.localToWorld(v3(E.C * .43, .6, .8)));
  return t => { const c = ciclo(t, .06, .66); E.dividir(mistura(0, 6, trecho(c, .05, .85))); E.gema.rotation.z = Math.sin(t * .3) * .06; E.rotation.y = -.16 + Math.sin(t * .2) * .12; ar(t, (i, p) => { const x = a0[i], u = (x.u + t * .1) % 1, r = mistura(1.35, .8, i % 2 ? u : 1 - u); p.set(x.d.x * 4.3 * r, x.d.y * 3 * r, x.d.z * 3 * r); E.localToWorld(p); return suave(u * 6) * suave((1 - u) * 6); }); };
};

export const embriologia: Mergulho = {
  id: 'summary-biologia-embriologia-animal', materia: 'biologia', nome: 'De uma célula a um corpo', orgaos: ['embriao', 'cerebro', 'coracao', 'figado'],
  atos: [
    { trilho: 'Segmentação', quando: 'Primeiros dias', onde: 'O zigoto se divide', titulo: ['Muitas células,', 'o mesmo tamanho.'], tom: 'citosol', lugar: divisao, dura: 12,
      texto: 'Uma célula vira duas, depois quatro, oito, dezesseis. Repare que o embrião não cresce: as mitoses são tão rápidas que não dá tempo, e cada célula nasce menor que a anterior. A bolinha maciça de umas dezesseis células se chama mórula.',
      gancho: 'E como ela deixa de ser uma bola?',
      planos: [{ u: 0, de: [0, 2, 21], para: [3, .2, 0] }, { u: .5, de: [3, 1, 17.5], para: [4, -.6, 0] }, { u: 1, de: [5, .8, 14], para: [4.4, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Blastômero', em: 'blastomero', d: 5, nota: 'Cada célula da segmentação. As primeiras ainda podem formar um corpo inteiro: é o caso dos gêmeos idênticos.' }, { t: 'Envoltório do ovo', em: 'zona', d: 5, nota: 'Mantém as células juntas e deixa ver que o volume total quase não muda.' }],
      previsao: { pergunta: 'De 2 para 16 células, o embrião fica quantas vezes maior?', opcoes: ['Oito vezes', 'Continua igual'], certa: 1, porque: 'Na segmentação há divisão sem crescimento. O número de células sobe e o tamanho de cada uma cai.' } },
    { trilho: 'Gastrulação', quando: 'A bola se dobra', onde: 'O embrião cortado ao meio', titulo: ['Um lado', 'afunda.'], tom: 'nucleo', lugar: dobra, dura: 13,
      texto: 'As células se afastam e a bola fica oca: é a blástula, com a blastocele no centro. Depois um dos lados afunda, como um dedo empurrando um balão murcho. O túnel que se forma é o arquêntero, o futuro intestino. A abertura dele se chama blastóporo.',
      gancho: 'O que essas camadas vão virar?',
      planos: [{ u: 0, de: [1, 2, 21], para: [3, .2, 0] }, { u: .5, de: [3.6, 1.2, 17], para: [4, -.7, 0] }, { u: 1, de: [5, 1, 14.5], para: [4.4, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Blastocele', em: 'cavidade', d: 5, nota: 'A cavidade da blástula. Encolhe conforme o outro lado afunda.' }, { t: 'Arquêntero', em: 'intestino', d: 5, nota: 'Intestino primitivo. Vai formar o tubo digestório.' }, { t: 'Blastóporo', em: 'poro', d: 5, nota: 'Vira boca nos protostômios, como insetos e moluscos, e ânus nos deuterostômios, como nós e a estrela-do-mar.' }] },
    { trilho: 'Folhetos', quando: 'Três camadas', onde: 'A gástrula pronta', titulo: ['Fora, meio', 'e dentro.'], tom: 'nucleo', lugar: dobra, dura: 12,
      texto: 'Agora há três camadas, os folhetos. Em azul, a ectoderme, por fora. Em amarelo, a endoderme, forrando o túnel. Em vermelho, no meio, a mesoderme. Todo o corpo sai delas. Pense na posição: o que toca o mundo de fora, o que forra por dentro e o que fica entre os dois.',
      gancho: 'De qual delas vem o cérebro?',
      planos: [{ u: 0, de: [5, 1, 14.5], para: [4.4, -.6, 0] }, { u: .5, de: [3.8, 1.2, 16.5], para: [4, -.7, 0] }, { u: 1, de: [5.4, .8, 13], para: [4.6, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Ectoderme', em: 'ecto', d: 5, nota: 'Epiderme, pelos, unhas, esmalte dos dentes e todo o sistema nervoso.' }, { t: 'Mesoderme', em: 'meso', d: 5, nota: 'Músculos, ossos, derme, sangue, coração, rins e gônadas.' }, { t: 'Endoderme', em: 'endo', d: 5, nota: 'Forro do tubo digestório e das vias respiratórias, fígado, pâncreas e tireoide.' }],
      previsao: { pergunta: 'O cérebro vem do mesmo folheto que…', opcoes: ['a pele', 'o músculo'], certa: 0, porque: 'Os dois vêm da ectoderme. Um pedaço da camada de fora se dobra para dentro e forma o tubo neural.' } },
    { trilho: 'Destinos', quando: 'Semanas depois', onde: 'Três órgãos, três origens', titulo: ['Cada órgão', 'tem um berço.'], tom: 'citosol', lugar: destinos, dura: 12,
      texto: 'O cérebro vem da ectoderme, a mesma camada da pele: os dois lidam com o que está fora. O coração vem da mesoderme, como todo músculo e vaso. O fígado brota da endoderme, direto da parede do intestino primitivo. São os três exemplos que mais aparecem em prova.',
      gancho: 'E o que protege o embrião?',
      planos: [{ u: 0, de: [2, 2, 22], para: [3.4, .4, 0] }, { u: .5, de: [3.4, .8, 18.5], para: [4.2, -.4, 0] }, { u: 1, de: [5, .8, 15.5], para: [4.6, -.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Cérebro: ectoderme', em: 'ecto', d: 5, nota: 'Encéfalo, medula e retina. Atribuir o sistema nervoso à mesoderme é o erro clássico.' }, { t: 'Coração: mesoderme', em: 'meso', d: 5, nota: 'É o primeiro órgão a funcionar: bate por volta da quarta semana.' }, { t: 'Fígado: endoderme', em: 'endo', d: 5, nota: 'Assim como o pâncreas e a tireoide, nasce como um broto do tubo digestório.' }] },
    { trilho: 'Anexos', quando: 'Por volta da 4ª semana', onde: 'Em torno do embrião', titulo: ['Quatro bolsas', 'de apoio.'], tom: 'torax', lugar: bolsa, dura: 13,
      texto: 'O embrião humano de quatro semanas já tem cauda, cabeça e brotos dos braços. Em volta, estruturas que não fazem parte do corpo dele. O âmnio guarda o líquido que amortece; o saco vitelínico guarda vitelo; o alantoide, excretas; e o córion envolve tudo.',
      gancho: 'Como ele respira ali dentro?',
      planos: [{ u: 0, de: [1, 2, 22], para: [3.4, .4, 0] }, { u: .5, de: [3.6, .8, 18], para: [4.2, -.5, 0] }, { u: 1, de: [4.4, .8, 14.5], para: [4.2, -.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Âmnio', em: 'amnio', d: 5, nota: 'Protege contra choque e ressecamento. Ele não alimenta o embrião.' }, { t: 'Córion', em: 'corio', d: 5, nota: 'O mais externo. Junto com a parede do útero, forma a placenta.' }, { t: 'Saco vitelínico', em: 'saco', d: 5, nota: 'Enorme nas aves e nos répteis; pequeno em nós, porque o alimento vem da mãe.' }, { t: 'Alantoide', em: 'alantoide', d: 5, nota: 'No ovo, guarda ácido úrico. Nos mamíferos, participa do cordão umbilical.' }] },
    { trilho: 'Placenta', quando: 'Durante a gestação', onde: 'Uma vilosidade da placenta', titulo: ['Perto,', 'mas sem misturar.'], tom: 'sangue', lugar: troca, dura: 13,
      texto: 'Os dedos rosados são do feto, com vasos finos por dentro. Em volta corre o sangue da mãe. Oxigênio e nutrientes atravessam a parede para lá; gás carbônico e ureia voltam para cá. As hemácias ficam cada uma do seu lado: os dois sangues não se misturam.',
      gancho: 'E quem nasce de um ovo?',
      planos: [{ u: 0, de: [1, 1.6, 21], para: [3.4, .4, 0] }, { u: .5, de: [3.6, .8, 17.5], para: [4.2, -.5, 0] }, { u: 1, de: [4.6, .8, 14], para: [4.4, -.1, 0] }], retrato: .85,
      rotulos: [{ t: 'Sangue da mãe', em: 'mae', d: 5, nota: 'Preenche o espaço em volta das vilosidades e se renova o tempo todo.' }, { t: 'Capilar do feto', em: 'feto', d: 5, nota: 'Em azul chega o sangue pobre em oxigênio; em vermelho ele volta oxigenado.' }, { t: 'Parede da vilosidade', em: 'barreira', d: 5, nota: 'Passam gases, glicose, anticorpos, álcool e alguns vírus. Células do sangue, não.' }, { t: 'Oxigênio', em: 'oxigenio', d: 5, nota: 'Atravessa por difusão, de onde há mais para onde há menos.' }] },
    { trilho: 'Ovo com casca', quando: 'Fora da água', onde: 'Um ovo de galinha aberto', titulo: ['Um lago', 'dentro da casca.'], tom: 'bancada', lugar: casca, dura: 13,
      texto: 'Com tanto vitelo, só o disco claro sobre a gema se divide. O âmnio dá ao embrião a sua própria água e a casca deixa o ar passar. Foi assim que répteis e aves deixaram a água para trás.',
      gancho: '',
      planos: [{ u: 0, de: [1, 5, 20], para: [3.4, .2, 0] }, { u: .5, de: [3.4, 4, 16.5], para: [4, -.8, 0] }, { u: 1, de: [4.4, 4.6, 14], para: [4.2, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Disco germinativo', em: 'disco', d: 5, nota: 'Segmentação meroblástica discoidal: os sulcos não atravessam o vitelo. No ovo humano, quase sem vitelo, a célula inteira se divide.' }, { t: 'Vitelo', em: 'gema', d: 5, nota: 'A gema é a reserva de alimento. O saco vitelínico cresce em volta dela.' }, { t: 'Casca porosa', em: 'casca', d: 5, nota: 'O córion e o alantoide encostam nela e fazem a troca de gases.' }, { t: 'Câmara de ar', em: 'ar', d: 5, nota: 'Na ponta larga. É a primeira respirada do pintinho antes de quebrar a casca.' }] },
  ],
  fecho: 'Cérebro vem da ectoderme, coração da mesoderme e fígado da endoderme. O âmnio protege em meio líquido.',
};
