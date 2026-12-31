import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { criatura, encosta, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { cota, deCima, placar, rastro, RES, roda, VEL, vetor, volta } from '../pecasMecanica';
import { PESO } from '../pecasForca';
import { astro, estrelas, trajetoria } from '../pecasOrbita';
import { bola } from '../pecasCelula';

const { sin, cos, PI, min, floor } = Math;

/** O desenho de Newton: um canhão no alto de uma montanha, cada tiro mais forte. */
const canhao: Lugar = v => {
  const po = estrelas(v), O = v3(5.9, -1.65, 0), R = 1.1, r0 = 1.42, T = astro(v, 'terra', R * 2, [O.x, O.y, 0], {}, .3); const m = v.grupoVazio({ em: [O.x - .05, 0, 0] }); encosta(criatura(v, 'montanha', .95, { pai: m }, { contorno: .3, relevo: .03 }), O.y + R - .1); const c = v.grupoVazio({ em: [O.x - .1, 0, .12] }); encosta(criatura(v, 'canhao', .5, { pai: c, gira: [0, PI / 2, 0] }, { contorno: .5, borda: '#ffffff' }), O.y + r0 - .1);
  const V = [.63, .82, 1, 1.5], P = V.map(q => trajetoria(r0, q, R, 2.6)), cor = ['#ff9a6a', '#ffd24a', '#8df0a0', '#7ac8ff'], L = P.map((p, i) => rastro(v, 46, cor[i], u => p[floor(u * (p.length - 1))].clone().add(O), .02)), B = v.malha(bola(.06, 20), { cor: '#ffffff', luz: .7, contorno: .5, relevo: 0 }), S = placar(v, ['5 km/s: cai', '6,5 km/s: cai mais longe', '8 km/s: entra em órbita', '12 km/s: vai embora'], .27, '#ffffff', 11), fim = (i: number) => P[i][P[i].length - 1].clone().add(O); v.ponto('cai', () => fim(1).add(v3(.05, 0, .1))); v.ponto('orb', () => P[2][floor(P[2].length * .75)].clone().add(O)); v.ponto('vai', () => P[3][floor(P[3].length * .8)].clone().add(O));
  return t => { po(t); T.rotation.y = t * .05; const s = ((t + 5.6) % 14) / 14 * 4, i = min(3, floor(s)), u = min(1, (s - i) / .85); L.forEach((l, j) => l(j < i ? 1 : j === i ? u : -1)); B.position.copy(P[i][floor(u * (P[i].length - 1))]).add(O); S(i, v3(5.9, -3.12, 0.6)); };
};
/** Em um segundo: 8 km para a frente, 5 m para baixo. O chão foge os mesmos 5 m. */
const queda: Lugar = v => {
  const po = estrelas(v), R = 6.2, O = v3(5.9, -2.3 - R, 0), T = astro(v, 'terra', R * 2, [O.x, O.y, O.z], { contorno: .5 }, .3), r = R + .95, a0 = -.27, a1 = .27, p = (a: number) => v3(O.x + sin(a) * r, O.y + cos(a) * r, 0), S = v.grupoVazio(); criatura(v, 'satelite', 1.15, { pai: S, gira: [0, PI / 2, 0] }, { contorno: .5, borda: '#ffffff', lustro: .8 }); const l = pontilhado(v, 1, 30, .018, { cor: '#ffffff' }), arcoR = rastro(v, 40, '#8df0a0', u => p(a0 + (a1 - a0) * u), .018), q = cota(v, RES), A = p(a0), d = v3(cos(a0), -sin(a0), 0), L = r * Math.tan(a1 - a0), E = A.clone().addScaledVector(d, L), V = vetor(v, VEL, .045), F = vetor(v, PESO, .045); l(0, A, E); letreiros(v, [['5 m', E.x + .36, (E.y + p(a1).y) / 2 - .1, .1]], .27, RES, {}, 3); q(E, p(a1), v3(1, 0, 0)); let a = 0;
  v.ponto('reta', () => A.clone().addScaledVector(d, L * .62)); v.ponto('cai', () => p(a1 * .55)); v.ponto('chao', () => v3(O.x - .6, O.y + R * cos(.1), 1.1)); return t => { po(t); T.rotation.y = t * .02; const u = volta(t + 4.2, 11, .15); a = a0 + (a1 - a0) * u; S.position.copy(p(a)); S.rotation.z = -a; arcoR(u); V(p(a).setZ(.35), v3(cos(a), -sin(a), 0).multiplyScalar(.75)); F(p(a).setZ(.35), v3(-sin(a), -cos(a), 0).multiplyScalar(.62)); };
};
/** A estação e o astronauta caem juntos: por isso um parece flutuar ao lado da outra. */
const flutua: Lugar = v => {
  const po = estrelas(v), T = astro(v, 'terra', 15, [6.2, -10.6, -3], { contorno: .5 }, .3), G = v.grupoVazio(), A = v.grupoVazio({ pai: G, em: [-1.75, -.55, .9] }), E = v.grupoVazio({ pai: G, em: [.55, .35, 0], gira: [.75, .35, .1] }); criatura(v, 'estacao', 3.6, { pai: E }, { contorno: .4, borda: '#ffffff', lustro: .8 }); criatura(v, 'astronauta', 1.15, { pai: A, gira: [.2, .5, .5] }, { contorno: .5, borda: '#ffffff', lustro: .7 }); const F = [vetor(v, PESO, .05), vetor(v, PESO, .05)], m = v3(); v.ponto('a', () => A.getWorldPosition(m).clone().add(v3(0, .42, 0))); v.ponto('e', () => E.getWorldPosition(m).clone().add(v3(.35, .3, .2)));
  return t => { po(t); T.rotation.y = t * .06; G.position.set(5.75, -1.05 + .05 * sin(t * .4), 0); A.rotation.set(.12 * sin(t * .3), .2 * sin(t * .21), .1 * sin(t * .27)); F[0](A.getWorldPosition(v3()).add(v3(0, -.42, .2)), v3(0, -.72, 0)); F[1](E.getWorldPosition(v3()).add(v3(.1, -.35, .4)), v3(0, -.72, 0)); };
};
/** Mesma órbita, mesma velocidade, seja qual for a massa. Mais longe, mais devagar. */
const alturas: Lugar = v => {
  const po = estrelas(v), y = -1.6, O = v3(5.8, y, .1), T = astro(v, 'terra', .72, [O.x, O.y, O.z], {}, .3), r = .62, S = [.62, .36, .5].map(L => { const g = v.grupoVazio(); criatura(v, 'satelite', L, { pai: g, gira: [0, PI / 2, 0] }, { contorno: .6, borda: '#ffffff', lustro: .8 }); return g; }), k = [1, 1, 3.2], V = S.map(() => vetor(v, VEL, .035)); roda(v, r, [O.x, y, O.z], '#8df0a0', .009); roda(v, r * k[2], [O.x, y, O.z], '#7ac8ff', .009); v.ponto('g', () => S[0].position.clone().add(v3(0, .15, 0))); v.ponto('p', () => S[1].position.clone().add(v3(0, .12, 0))); v.ponto('l', () => S[2].position.clone().add(v3(0, .15, 0)));
  return t => { po(t); T.rotation.y = t * .3; S.forEach((g, i) => { const w = [0, PI, 0][i] + .5 + (t - 21) * .8 / k[i] ** 1.5, R = r * k[i]; g.position.set(O.x + cos(w) * R, y, O.z - sin(w) * R); g.rotation.y = w; V[i](g.position.clone().setY(y + .15), v3(-sin(w), 0, -cos(w)).multiplyScalar(.75 / Math.sqrt(k[i]))); }); };
};
/** Um dia de período, sobre o equador: a antena não precisa se mexer. */
const parado: Lugar = v => {
  const po = estrelas(v), y = -1.6, O = v3(5.8, y, .1), R = .55, r = 1.95, T = astro(v, 'terra', R * 2, [O.x, O.y, O.z]), S = v.grupoVazio(), I = v.grupoVazio(), l = pontilhado(v, 1, 22, .016, { cor: RES }), P = v.malha(bola(.05, 16), { cor: RES, luz: .9, contorno: .5, relevo: 0 }), H = placar(v, Array.from({ length: 9 }, (_, i) => `${i * 3} h`), .3, '#ffffff', 4, 56); criatura(v, 'satelite', .8, { pai: S, gira: [0, PI / 2, 0] }, { contorno: .6, borda: '#ffffff', lustro: .8 }); criatura(v, 'estacao', .42, { pai: I, gira: [.6, 0, 0] }, { contorno: .6, borda: '#ffffff', lustro: .8 }); roda(v, r, [O.x, y, O.z], '#ffd24a', .01); roda(v, R + .14, [O.x, y, O.z], '#7ac8ff', .008); v.ponto('s', () => S.position.clone().add(v3(0, .2, 0))); v.ponto('a', () => P.position.clone()); v.ponto('i', () => I.position.clone().add(v3(0, .1, 0)));
  return t => { po(t); const f = (t / 16) % 1, w = PI * .35 + f * PI * 2, q = f * 16 * PI * 2 / 1.0; T.rotation.y = f * PI * 2; S.position.set(O.x + cos(w) * r, y, O.z - sin(w) * r); S.rotation.y = w; P.position.set(O.x + cos(w) * R, y, O.z - sin(w) * R); l(0, P.position, S.position); I.position.set(O.x + cos(q) * (R + .14), y + .02, O.z - sin(q) * (R + .14)); H(floor(f * 8 + .02), v3(O.x, y, O.z + 1.15)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const orbitas: Mergulho = {
  id: 'summary-fisica-orbitas', materia: 'fisica', orgaos: ['terra', 'montanha', 'canhao', 'satelite', 'estacao', 'astronauta'], nome: 'Cair sem nunca chegar',
  atos: [
    { trilho: 'O canhão', quando: 'A cada tiro mais forte', onde: 'No alto de uma montanha', titulo: ['Forte o bastante,', 'ele não cai mais.'], tom: 'noite', lugar: canhao, dura: 14,
      texto: 'O desenho é de Newton. Um canhão no alto atira na horizontal. A 5 km/s, a bala cai perto. A 6,5, cai mais longe. A 8 km/s, a queda acompanha a curva da Terra e a bala nunca encontra o chão: entrou em órbita. Acima de 11 km/s, ela escapa de vez.',
      gancho: 'O que quer dizer acompanhar a curva?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Alcança o chão', em: 'cai', d: 4, nota: 'A velocidade não bastou: a curva da queda é mais fechada.' }, { t: 'Órbita circular', em: 'orb', d: 4, nota: 'Volta ao canhão com a mesma velocidade da saída, sem ar.' }, { t: 'Escapa', em: 'vai', d: 4, nota: 'Com 11,2 km/s ou mais, a Terra não o traz de volta.' }] },
    { trilho: 'A queda', quando: 'Em um segundo', onde: 'Logo acima da Terra', titulo: ['Cai cinco metros.', 'O chão desce cinco.'], tom: 'noite', lugar: queda, dura: 12,
      texto: 'Em 1 segundo, qualquer corpo largado cai uns 5 metros. A Terra é redonda: a cada 8 km de linha reta, a superfície fica 5 metros mais baixa. A 8 km/s, o satélite cai exatamente o que o chão se afasta. Ele está sempre caindo, e a altura não muda.',
      gancho: 'E quem está lá dentro, sente o quê?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sem gravidade', em: 'reta', d: 4, nota: 'Em linha reta, ele se afastaria da Terra.' }, { t: 'Caminho real', em: 'cai', d: 4, nota: 'A gravidade puxa para dentro na medida exata da curva.' }],
      previsao: { pergunta: 'A 400 km de altura, onde fica a estação espacial, a gravidade é…', opcoes: ['quase zero', 'cerca de 90% da do chão'], certa: 1, porque: '400 km é pouco perto dos 6.400 km do raio da Terra.' } },
    { trilho: 'Flutuar', quando: 'A 400 km de altura', onde: 'Do lado da estação', titulo: ['Há gravidade.', 'O que falta é apoio.'], tom: 'noite', lugar: flutua, dura: 12,
      texto: 'Na estação, g vale uns 8,7 m/s². Se fosse zero, ela nem faria a curva. O astronauta flutua porque ele e a estação caem juntos, com a mesma aceleração. Nada o empurra de volta, a normal é zero, e uma balança marcaria zero. Chama-se imponderabilidade.',
      gancho: 'Um satélite mais pesado precisa correr mais?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cai a 8,7 m/s²', em: 'a', d: 4, nota: 'O peso dele existe: uns 87% do que era no chão.' }, { t: 'Cai igual', em: 'e', d: 4, nota: 'Mesma aceleração, por isso não se afastam um do outro.' }] },
    { trilho: 'A velocidade', quando: 'Em duas alturas', onde: 'Em volta da Terra', titulo: ['A massa não conta.', 'A distância, sim.'], tom: 'noite', lugar: alturas, dura: 14,
      texto: 'A gravidade faz o papel de centrípeta: GMm/r² = mv²/r. A massa m do satélite some, e v = √(GM/r). Grande ou pequeno, na mesma órbita a velocidade é a mesma. Mais longe, ela diminui e o caminho aumenta. Por isso o período cresce tanto.',
      gancho: 'E se ele demorar exatamente um dia?', planos: alto, retrato: .6,
      rotulos: [{ t: 'Satélite grande', em: 'g', d: 4, nota: 'Mais força puxando e mais massa para desviar.' }, { t: 'Satélite pequeno', em: 'p', d: 4, nota: 'Mesma órbita, mesma velocidade: nunca alcança o outro.' }, { t: 'Mais longe', em: 'l', d: 4, nota: 'A quatro vezes o raio, metade da velocidade.' }],
      previsao: { pergunta: 'Um satélite que parece parado no céu…', opcoes: ['gira junto com a Terra', 'está mesmo parado'], certa: 0, porque: 'Se parasse, cairia. Ele dá uma volta por dia, como o chão.' } },
    { trilho: 'Geoestacionária', quando: 'Durante 24 horas', onde: 'Sobre o equador', titulo: ['Parado,', 'visto daqui.'], tom: 'noite', lugar: parado, dura: 16,
      texto: 'A 36 mil km de altura, sobre o equador, uma volta leva 24 horas, o mesmo tempo da rotação da Terra. Visto do chão, o satélite não sai do lugar, e a antena pode ficar fixa. A estação espacial, bem mais baixa, dá quase 16 voltas nesse mesmo dia.',
      gancho: '', planos: alto, retrato: .6,
      rotulos: [{ t: 'Satélite de TV', em: 's', d: 4, nota: 'Só existe uma altura que dá 24 horas, e só no equador.' }, { t: 'A antena', em: 'a', d: 4, nota: 'Gira com o chão e aponta sempre para o mesmo lado.' }, { t: 'Estação espacial', em: 'i', d: 4, nota: 'Uma volta a cada 92 minutos, a 7,7 km por segundo.' }] },
  ],
  fecho: 'Órbita é queda com velocidade de lado. A altura escolhe a velocidade, e a massa não opina.',
};
