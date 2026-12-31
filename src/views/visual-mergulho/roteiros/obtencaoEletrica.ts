import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { chama } from '../pecasQuimica';
import { campo, cota, RES } from '../pecasMecanica';
import { ACO } from '../pecasForca';
import { agua, CINETICA, corrente, LUZ_E } from '../pecasTrabalho';

const { sin, cos, PI, min } = Math, Y = -2.7;
const CONCRETO = { cor: '#b4b0a6', mancha: '#8a867c', manchas: .6, relevo: .18, grao: 5, contorno: .25, borda: '#ffffff', lustro: .1 };

/** Turbina: cubo de aço com pás tortas. Gira em torno do eixo x, ou em pé. */
function turbina(v: Vivo, R: number, em: readonly [number, number, number], pas = 14, larg = .24) {
  const G = v.grupoVazio({ em: [...em] }), p = new THREE.BoxGeometry(larg, R * .72, .035, 6, 8, 1).translate(0, R * .62, 0); { const a = p.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i), x = a.getX(i), w = .75 - .5 * y / R; a.setXYZ(i, x * cos(w) - a.getZ(i) * sin(w), y, x * sin(w) + a.getZ(i) * cos(w)); } p.computeVertexNormals(); }
  v.muitas(p, { ...ACO, lado: THREE.DoubleSide }, pas, (i, o) => { o.rotation.x = i / pas * PI * 2; }, { pai: G }); v.malha(new THREE.CylinderGeometry(R * .3, R * .3, larg * 1.25, 40).rotateZ(PI / 2), ACO, { pai: G }); v.malha(bola(R * .3, 30).scale(.8, 1, 1), ACO, { pai: G, em: [-larg * .6, 0, 0] }); return G;
}
/** Eixo de aço com uma faixa pintada, para o giro aparecer. */
const eixo = (v: Vivo, L: number, r: number, em: readonly [number, number, number]) => { const G = v.grupoVazio({ em: [...em] }); v.malha(new THREE.CylinderGeometry(r, r, L, 30).rotateZ(PI / 2), { ...ACO, pinta: 'cor = mix(cor, vec3(.95, .75, .2), step(.0, vP.y) * step(.0, vP.z));' }, { pai: G }); return G; };
/** O gerador de uma hidrelétrica de verdade, com o eixo ao longo de x. */
const gerador = (v: Vivo, L: number, em: readonly [number, number, number]) => { const G = v.grupoVazio({ em: [em[0], 0, em[2]] }); encosta(criatura(v, 'gerador', L, { pai: G, gira: [0, PI / 2, 0] }, { relevo: .03, contorno: .35, borda: '#ffffff', lustro: .9 }), em[1]); return G; };

/** O miolo comum a quase toda usina: algo gira, e do outro lado sai corrente. */
const miolo: Lugar = v => {
  chao(v, Y - .15, '#4c5058', '#2e3238'); const po = poeira(v, 120, '#ffe8d0', .018), cy = Y + .95, T = turbina(v, .62, [4.3, cy, 0]), E = eixo(v, 1.6, .06, [5.1, cy, 0]); gerador(v, 2.9, [6.55, Y - .1, 0]); const e = corrente(v, 46, LUZ_E, u => v3(7.2 + u * 1.5, cy + .55 + sin(u * PI) * .3, .3), .04, .05), s = corrente(v, 46, CINETICA, u => v3(3.3 + u * 1.5, cy + .1, .1), .045, .32); v.ponto('t', () => v3(4.3, cy + .66, .1)); v.ponto('g', () => v3(6.3, cy + .75, .3)); v.ponto('e', () => v3(8.0, cy + .85, .3)); return t => { po(t); T.rotation.x = E.rotation.x = t * 3; e(t * .45); s(t * .5); };
};
/** Corte da barragem: a altura da água empurra a turbina lá embaixo. */
const hidro: Lugar = v => {
  const C = campo(v, Y - .55, 9), yb = Y - .55, topo = .05, perfil = new THREE.Shape([[5.05, yb], [5.05, .3], [5.45, .3], [6.35, yb]].map(([a, b]) => new THREE.Vector2(a, b))); v.malha(new THREE.ExtrudeGeometry(perfil, { depth: 1.7, bevelEnabled: false, steps: 4 }).translate(0, 0, -1.9), CONCRETO); agua(v, 2.6, topo - yb, 1.7, [3.75, yb, -1.05], { cor: '#2a86c8', opaco: .5 }); agua(v, 2.4, .42, 1.7, [7.95, yb, -1.05], { cor: '#2a86c8', opaco: .45 });
  const P = [v3(4.7, -.75, .12), v3(5.15, -.85, .12), v3(5.75, -1.75, .12), v3(6.3, yb + .52, .12), v3(6.95, yb + .5, .12)], curva = new THREE.CatmullRomCurve3(P); v.tubo(P, .2, { cor: '#dff0ff', opaco: .16, contorno: 1.3, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { ordem: 8 }, 120, 30); const T = turbina(v, .3, [6.8, yb + .5, .12], 10, .14), f = corrente(v, 90, '#8ad8ff', u => curva.getPoint(u), .05, .12), G = v.grupoVazio({ em: [7.75, 0, .35] }); encosta(criatura(v, 'gerador', 1.55, { pai: G, gira: [0, PI / 2, 0] }, { relevo: .03, contorno: .5, borda: '#ffffff', lustro: .9 }), yb + .46); const q = cota(v, RES), e = corrente(v, 26, LUZ_E, u => v3(7.9 + u * .9, yb + 1.35 + u * .9, .35), .035, .04);
  v.ponto('a', () => v3(4.1, topo + .02, -.3)); v.ponto('t', () => v3(6.8, yb + .85, .2)); v.ponto('h', () => v3(3.75, (topo + yb) / 2 + .2, .3)); v.ponto('g', () => v3(7.8, yb + 1.3, .4)); return t => { C.passo(t); T.rotation.x = t * 5; f(t * .32); e(t * .4); q(v3(3.75, yb + .5, .3), v3(3.75, topo, .3), v3(1, 0, 0)); };
};
/** Fogo ferve a água, o vapor gira a turbina, e a torre devolve o calor que sobrou. */
const termica: Lugar = v => {
  chao(v, Y - .1, '#4c4038', '#30261f'); const po = poeira(v, 100, '#ffe8c8', .018), cx = 4.35, y0 = Y + .55; v.malha(new THREE.CapsuleGeometry(.5, .75, 20, 60).rotateZ(PI / 2), { cor: '#cfe4f4', opaco: .18, contorno: 1.3, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [cx, y0 + .5, 0], ordem: 8 }); v.malha(new THREE.CapsuleGeometry(.44, .75, 16, 50, 1).rotateZ(PI / 2).scale(1, .5, 1), { cor: '#3a9ad8', opaco: .5, contorno: .5, lustro: 1.2, relevo: .05 }, { em: [cx, y0 + .3, 0], ordem: 7 }); criatura(v, 'brasas', 1.5, { em: [cx, Y + .05, 0] }, { relevo: .1, contorno: .2 });
  [-.45, -.1, .25, .5].forEach((d, i) => { chama(v, .1 + .02 * (i % 2), .55 + .1 * (i % 3), { em: [cx + d, Y + .15, .1 - (i % 2) * .2] }, '#ff8a2a'); }); const P = [v3(cx, y0 + .95, 0), v3(cx + .1, y0 + 1.35, 0), v3(5.3, y0 + 1.45, 0), v3(5.75, y0 + 1.0, 0), v3(5.95, y0 + .62, 0)], cu = new THREE.CatmullRomCurve3(P); v.tubo(P, .11, { cor: '#e8f2ff', opaco: .2, contorno: 1.2, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { ordem: 8 }, 100, 24); const s = corrente(v, 60, '#ffffff', u => cu.getPoint(u), .04, .06), T = turbina(v, .42, [6.05, y0 + .5, 0], 12, .2), E = eixo(v, .8, .045, [6.4, y0 + .5, 0]); const G = v.grupoVazio({ em: [7.25, 0, 0] }); encosta(criatura(v, 'gerador', 1.55, { pai: G, gira: [0, PI / 2, 0] }, { relevo: .03, contorno: .4, borda: '#ffffff', lustro: .9 }), Y - .08);
  const W = v.grupoVazio({ em: [7.3, 0, -4.2] }); encosta(criatura(v, 'torre-usina', 4.0, { pai: W }, { relevo: .05, contorno: .3, borda: '#ffffff', lustro: .15 }), Y - .1); const nu = v.muitas(bola(.34, 18), { cor: '#ffffff', opaco: .3, luz: .3, contorno: 0, relevo: .1 }, 22, () => {}, { ordem: 3 }), o = new THREE.Object3D(); v.ponto('c', () => v3(cx, y0 + .95, .3)); v.ponto('t', () => v3(6.05, y0 + .95, .2)); v.ponto('f', () => v3(cx + .5, Y + .45, .4)); v.ponto('w', () => v3(7.35, Y + 2.35, -3.8));
  return t => { po(t); s(t * .35); T.rotation.x = E.rotation.x = t * 5; for (let i = 0; i < 22; i++) { const u = ((i / 22 + t * .06) % 1), w = i * 2.4; o.position.set(7.3 + cos(w) * .5 * (.6 + u) + u * .5, Y + 3.0 + u * 1.7, -4.2 + sin(w) * .4); o.scale.setScalar((.6 + u * 1.3) * min(1, (1 - u) * 3)); o.updateMatrix(); nu.setMatrixAt(i, o.matrix); } nu.instanceMatrix.needsUpdate = true; };
};
/** Aerogerador: o vento gira as pás e o gerador está logo atrás delas. */
const eolica: Lugar = v => {
  const C = campo(v, Y, 0), torres = [[5.7, 0, 4.7, 0], [7.9, -4.5, 5.6, 1.1], [3.4, -9, 6.6, 2.3]].map(([x, z, D, f]) => { const G = v.grupoVazio({ em: [x, 0, z], gira: [0, -.45, 0] }), M = malhasDoOrgao('eolica', D), b = new THREE.Box3(); M.forEach(({ g }) => { g.computeBoundingBox(); b.union(g.boundingBox!); }); const rot = M.find(q => q.m.name === 'rotor') ?? M[0], mas = M.find(q => q !== rot)!, mb = mas.g.boundingBox!, cx = (mb.min.x + mb.max.x) / 2, cy = mb.max.y - (mb.max.y - mb.min.y) * .046; const o = { cor: '#f4f6fa', mapa: rot.m.map ?? undefined, relevo: .02, contorno: .4, borda: '#ffffff', lustro: .7 }; mas.g.translate(0, -mb.min.y, 0); v.malha(mas.g, { ...o, mapa: mas.m.map ?? undefined }, { pai: G }); rot.g.translate(-cx, -cy, 0); const R = v.grupoVazio({ pai: G, em: [cx, cy - mb.min.y, 0] }); v.malha(rot.g, o, { pai: R }); G.position.y = Y - .05; return { G, R, f, alto: cy - mb.min.y }; }); const A = torres[0], n = 12, w = v.fibras(n, { cor: '#ffffff', opaco: .5, luz: .5, contorno: 0, relevo: 0 }, .01, 5), D = Array.from({ length: n }, () => [v.entre(0, 1), v.entre(-1.3, 1.3), v.entre(-1.1, 1.1)]);
  v.ponto('p', () => v3(5.0, Y + A.alto + .55, .5)); v.ponto('n', () => v3(5.75, Y + A.alto + .06, .1)); v.ponto('v', () => v3(4.1, Y + A.alto - .85, 1.2)); return t => { C.passo(t); torres.forEach(q => { q.R.rotation.z = -t * 1.1 + q.f; }); D.forEach((d, i) => { const s = (d[0] + t * .28) % 1, p = v3(3.4 + s * 5, Y + A.alto + d[1], 2.6 - s * 4.5 + d[2]); w.por(i, p, p.clone().add(v3(.42, 0, -.38)), 0, min(1, s * 6, (1 - s) * 6)); }); w.pronto(); };
};
/** Fissão no lugar do fogo; do vapor para a frente, a mesma usina. */
const nuclear: Lugar = v => {
  chao(v, Y - .1, '#3a4658', '#242e3e'); const po = poeira(v, 110, '#cfe0ff', .018), cx = 4.6; agua(v, 1.75, 2.0, 1.3, [cx, Y - .05, 0], { cor: '#2ab4ff', opaco: .3, luz: .25 }); const F = v.grupoVazio({ em: [cx, Y + .85, 0], gira: [0, .4, 0] }); criatura(v, 'combustivel-nuclear', 1.75, { pai: F, gira: [-PI / 2, 0, 0] }, { relevo: .02, contorno: .7, borda: '#a8e8ff', lustro: 1, luz: .12 }); const b = corrente(v, 46, '#bff0ff', u => v3(cx + sin(u * 9) * .5, Y + .2 + u * 1.7, .45), .03, .3), W = [[6.5, -2.4, 3.6], [8.3, -4.0, 4.0]].map(([x, z, D]) => { const G = v.grupoVazio({ em: [x, 0, z] }); encosta(criatura(v, 'torre-usina', D, { pai: G }, { relevo: .05, contorno: .3, borda: '#ffffff', lustro: .15 }), Y - .1); const B = new THREE.Box3().setFromObject(G); return { x, z, y: B.max.y, r: (B.max.x - B.min.x) * .3 }; }), nu = v.muitas(bola(.34, 18), { cor: '#ffffff', opaco: .28, luz: .3, contorno: 0, relevo: .1 }, 40, () => {}, { ordem: 3 }), o = new THREE.Object3D(); v.ponto('c', () => v3(cx, Y + 1.7, .3)); v.ponto('a', () => v3(cx + .75, Y + .9, .6)); v.ponto('w', () => v3(W[0].x, W[0].y - .5, W[0].z + .5));
  return t => { po(t); b(t * .22); for (let i = 0; i < 40; i++) { const q = W[i % 2], u = ((i / 40 + t * .05) % 1), w = i * 2.4; o.position.set(q.x + cos(w) * q.r * (.7 + u) + u * .5, q.y - .1 + u * 1.7, q.z + sin(w) * q.r); o.scale.setScalar((.7 + u * 1.3) * min(1, (1 - u) * 3)); o.updateMatrix(); nu.setMatrixAt(i, o.matrix); } nu.instanceMatrix.needsUpdate = true; };
};
/** No painel ninguém gira: a luz arranca elétrons direto. */
const solar: Lugar = v => {
  const C = campo(v, Y, 9); [[5.0, .3], [7.1, .3], [4.6, -2.3], [6.8, -2.3], [9.0, -2.3]].forEach(([x, z]) => { const G = v.grupoVazio({ em: [x, 0, z] }); encosta(criatura(v, 'painel', 2.2, { pai: G }, { relevo: .01, contorno: .4, borda: '#ffffff', lustro: 1.6 }), Y); }); const r = v.fibras(9, { cor: '#ffe9a0', opaco: .55, luz: .9, contorno: 0, relevo: 0 }, .014, 6), f = corrente(v, 40, LUZ_E, u => v3(3.4 + (Math.floor(u * 40 * 7) % 9) * .5 - (1 - u) * -1.6, .9 - u * 2.6, .5), .035, .1), e = corrente(v, 46, CINETICA, u => v3(4.2 + u * 4.3, Y + .12, 1.0), .045, .05); for (let i = 0; i < 9; i++) { const x = 4.2 + i * .45; r.por(i, v3(x + 1.7, 1.2, .2), v3(x, Y + .75, .5), 0); } r.pronto(); v.ponto('l', () => v3(6.9, -.2, .4)); v.ponto('p', () => v3(5.0, Y + .95, .5)); v.ponto('e', () => v3(7.5, Y + .15, 1.0)); return t => { C.passo(t); f(t * .4); e(t * .3); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const obtencaoEletrica: Mergulho = {
  id: 'summary-fisica-a-fisica-por-tras-da-obtencao-de-energia-eletrica-das-quedas-d-agua-aos-reatores-nucleares', materia: 'fisica', orgaos: ['gerador', 'brasas', 'torre-usina', 'eolica', 'combustivel-nuclear', 'painel', 'arvore'], nome: 'Quem gira a turbina?',
  atos: [
    { trilho: 'O miolo', quando: 'Em quase toda usina', onde: 'Da turbina ao gerador', titulo: ['Alguma coisa gira.', 'Sai corrente.'], tom: 'bancada', lugar: miolo, dura: 9,
      texto: 'Algo empurra as pás, o eixo gira e, no gerador, o movimento muda o fluxo magnético nas bobinas: surge corrente. É a indução de Faraday. Hidrelétrica, térmica, eólica e nuclear terminam nesse mesmo par. O que muda de uma para outra é só a resposta para uma pergunta: quem gira a turbina?',
      gancho: 'E se for a água?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Turbina', em: 't', d: 4, nota: 'Recebe o empurrão e o transforma em rotação.' }, { t: 'Gerador', em: 'g', d: 4, nota: 'Transforma energia mecânica em elétrica, por indução.' }, { t: 'Energia elétrica', em: 'e', d: 4, nota: 'Sai como corrente alternada, para a rede.' }] },
    { trilho: 'A queda', quando: 'Da represa ao rio', onde: 'No corte da barragem', titulo: ['A altura da água', 'vira luz.'], tom: 'ceu', lugar: hidro, dura: 10,
      texto: 'A represa guarda água no alto: energia potencial. No duto ela desce e ganha velocidade, bate na turbina e sai devagar pelo rio. A potência depende da altura e da vazão: P = ρ·Q·g·h. Com 100 metros e 100 m³ por segundo, são 100 milhões de watts, menos as perdas. Ninguém queima nada.',
      gancho: 'E onde não há rio?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Represa', em: 'a', d: 4, nota: 'Potencial gravitacional, reposta pela chuva e pelo Sol.' }, { t: 'Desnível h', em: 'h', d: 4, nota: 'Dobrar a altura dobra a potência, com a mesma vazão.' }, { t: 'Turbina', em: 't', d: 4, nota: 'Rende muito: perto de 90% da energia da água.' }],
      previsao: { pergunta: 'Numa térmica, o que empurra a turbina?', opcoes: ['o fogo', 'o vapor'], certa: 1, porque: 'O fogo só ferve a água. Quem passa pelas pás é o vapor.' } },
    { trilho: 'O vapor', quando: 'Queimando combustível', onde: 'Numa termelétrica', titulo: ['O fogo ferve.', 'O vapor empurra.'], tom: 'torax', lugar: termica, dura: 10,
      texto: 'Carvão, gás, óleo ou bagaço de cana: queimar aquece a água até virar vapor sob alta pressão. O vapor gira a turbina, é resfriado, volta a ser água e recomeça. É uma máquina térmica, e a segunda lei cobra: boa parte do calor vai embora no resfriamento. Rende perto de 40%.',
      gancho: 'Dá para girar sem ferver nada?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Caldeira', em: 'c', d: 4, nota: 'A água não é gasta: circula em circuito fechado.' }, { t: 'Combustível', em: 'f', d: 4, nota: 'Energia química. O fóssil emite CO₂ guardado há milhões de anos.' }, { t: 'Turbina a vapor', em: 't', d: 4, nota: 'O vapor se expande, perde pressão e gira o eixo.' }, { t: 'Torre', em: 'w', d: 4, nota: 'Joga fora o calor que não virou trabalho. Sai vapor de água.' }] },
    { trilho: 'O vento', quando: 'Com vento constante', onde: 'Num parque eólico', titulo: ['Sem água.', 'Sem fogo.'], tom: 'tarde', lugar: eolica, dura: 10,
      texto: 'Aqui o ar em movimento empurra as pás direto: energia cinética vira rotação, sem etapa de calor. O gerador fica na caixa atrás do rotor. A potência do vento cresce com o cubo da velocidade: o dobro de vento carrega oito vezes mais. Por isso a escolha do lugar decide tudo.',
      gancho: 'E a usina nuclear, é outra física?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Pás', em: 'p', d: 4, nota: 'Nem no caso ideal tiram mais que 59% da energia do vento.' }, { t: 'Gerador', em: 'n', d: 4, nota: 'Fica no alto da torre, ligado ao eixo das pás.' }, { t: 'Vento', em: 'v', d: 4, nota: 'Vem do aquecimento desigual da Terra pelo Sol.' }],
      previsao: { pergunta: 'Numa usina nuclear, o urânio serve para…', opcoes: ['ferver água', 'gerar corrente direto'], certa: 0, porque: 'A fissão aquece. Depois é vapor, turbina e gerador.' } },
    { trilho: 'O núcleo', quando: 'Partindo átomos', onde: 'Numa usina nuclear', titulo: ['É uma chaleira', 'movida a urânio.'], tom: 'noite', lugar: nuclear, dura: 10,
      texto: 'Nas varetas, núcleos de urânio se partem e soltam muito calor. A água o leva e gera vapor. Dali em diante é igual à térmica: turbina, gerador, torre. A fumaça branca das torres é vapor de água, sem CO₂. O problema é outro: os rejeitos seguem radioativos por milhares de anos.',
      gancho: 'Alguma dispensa a turbina?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Combustível', em: 'c', d: 4, nota: 'Um quilo de urânio enriquecido vale dezenas de toneladas de carvão.' }, { t: 'Água', em: 'a', d: 4, nota: 'Leva o calor embora e ainda freia os nêutrons.' }, { t: 'Vapor de água', em: 'w', d: 4, nota: 'A torre só resfria. Não é ali que está o reator.' }] },
    { trilho: 'A exceção', quando: 'Enquanto há Sol', onde: 'Num painel solar', titulo: ['Nada gira.', 'A luz faz direto.'], tom: 'campo', lugar: solar, dura: 9,
      texto: 'No painel fotovoltaico não há turbina nem gerador. A luz arranca elétrons do silício, e a célula os empurra para um lado só: corrente contínua, direto. É parente do efeito fotoelétrico. Um inversor a transforma em alternada, para a casa. Rende perto de 20% da luz que recebe.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Luz', em: 'l', d: 4, nota: 'Cerca de 1000 W por metro quadrado ao meio-dia.' }, { t: 'Silício', em: 'p', d: 4, nota: 'Um semicondutor: a luz solta elétrons nele.' }, { t: 'Corrente contínua', em: 'e', d: 4, nota: 'Precisa do inversor para virar alternada.' }] },
  ],
  fecho: 'Procure quem gira o eixo. Só o painel solar não tem resposta: ali nada gira.',
};
