import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { pontilhado } from '../pecasQuimica';
import { campo, corpo, rastro, VEL, vetor } from '../pecasMecanica';
import { ACO, CORDA, NORMAL, PESO, TRACAO } from '../pecasForca';

const { sin, cos, PI, max, min, sqrt, atan } = Math, Y = -2.8;

/** Bola de demolição: embaixo o cabo sustenta o peso e ainda faz a curva. */
const pendulo: Lugar = v => {
  chao(v, Y - .2, '#4c5058', '#2e3238'); const po = poeira(v, 140, '#ffe8d0', .018), O = v3(5.85, .85, 0), L = 2.75, a0 = .95, H = v.grupoVazio({ em: [O.x, 0, 0] }); encosta(criatura(v, 'gancho', 1.0, { pai: H }, { contorno: .4, borda: '#ffffff', lustro: 1 }), 1.75, 'topo'); const c = v.fibras(1, { ...CORDA, cor: '#8a94a4' }, .03, 10), B = v.malha(bola(.36, 60), { ...ACO, cor: '#5c6470', mancha: '#3a4048', manchas: .7, relevo: .12, lustro: .9 }), T = vetor(v, TRACAO, .055), P = vetor(v, PESO, .055), arcoP = rastro(v, 34, '#ffffff', u => { const a = -a0 + 2 * a0 * u; return v3(O.x + sin(a) * L, O.y - cos(a) * L, -.1); }, .014), k = .5; let a = 0, p = v3(); v.ponto('t', () => p.clone().add(v3(-sin(a), cos(a), 0).multiplyScalar(k * (3 * cos(a) - 2 * cos(a0)) + .1).add(v3(.1, 0, 0)))); v.ponto('p', () => p.clone().add(v3(.35, -k - .15, .3)));
  return t => { po(t); arcoP(1); a = a0 * cos(t * 1.496); p = v3(O.x + sin(a) * L, O.y - cos(a) * L, 0); B.position.copy(p); B.rotation.z = a; c.por(0, O, p, 0); c.pronto(); T(p.clone().setZ(.4), v3(-sin(a), cos(a), 0).multiplyScalar(k * (3 * cos(a) - 2 * cos(a0)))); P(p.clone().add(v3(.0, 0, .42)), v3(0, -k, 0)); };
};
/** Estrada com lombada ou depressão, em corte: o carro acompanha o perfil. */
const perfil = (s: 1 | -1): Lugar => v => {
  const C = campo(v, Y - .4), base = s > 0 ? -2.55 : -1.75, f = (x: number) => base + s * 1.0 * Math.exp(-(((x - 5.9) / 1.35) ** 2)), pts: THREE.Vector2[] = [new THREE.Vector2(-8, -5)]; for (let i = 0; i <= 160; i++) { const x = -8 + i * .16; pts.push(new THREE.Vector2(x, f(x))); } pts.push(new THREE.Vector2(17.6, -5)); v.malha(new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 1.7, bevelEnabled: false, steps: 6 }).translate(0, 0, -.85), { cor: '#7a6a54', mancha: '#5a4a38', manchas: .7, relevo: .25, grao: 4, contorno: .1 });
  const A = corpo(v, 'carro', 1.25), P = vetor(v, PESO, .055), N = vetor(v, NORMAL, .055), k = .8; let x = 5.9; v.ponto('n', () => v3(x - .15, f(x) + .55 + k * n(x), .7)); v.ponto('p', () => v3(x + .35, f(x) - .35, .9)); const n = (q: number) => 1 - s * .45 * Math.exp(-(((q - 5.9) / 1.0) ** 2)); return t => { C.passo(t); const u = (t % 5) / 5, e = u * 2 - 1; x = 5.95 + 2.35 * (e * .55 + e * e * e * .45); const w = atan((f(x + .05) - f(x - .05)) / .1); A.position.set(x, f(x) + .01, 0); A.rotation.z = w; N(v3(x - .15, f(x) + .5, .7), v3(-sin(w), cos(w), 0).multiplyScalar(k * n(x))); P(v3(x + .15, f(x) + .45, .7), v3(0, -k, 0)); };
};
const trilho = (v: Vivo, O: THREE.Vector3, R: number, larg: number) => { v.malha(new THREE.CylinderGeometry(R + .03, R + .03, larg, 140, 1, true).rotateX(PI / 2), { ...ACO, cor: '#c8553a', lado: THREE.DoubleSide, opaco: .5, lustro: .8 }, { em: [O.x, O.y, 0], ordem: 3 }); for (const z of [-1, 1]) v.malha(new THREE.TorusGeometry(R + .03, .035, 12, 140), { ...ACO, cor: '#e8785a' }, { em: [O.x, O.y, z * larg / 2] }); v.malha(new THREE.BoxGeometry(6.2, .08, larg), { ...ACO, cor: '#a8462e' }, { em: [O.x, O.y - R - .07, 0] }); };
/** φ(t) de quem entra no trilho com v² = q·g·R na base. Sem atrito; para quando o trilho deixa de empurrar. */
function percurso(q: number, w: number) { const L: number[] = [0], d = .004; let a = 0; while (a < 2 * PI) { const v2 = q - 2 * (1 - cos(a)); if (v2 <= 0 || v2 + cos(a) < 0) break; a += sqrt(v2) * w * d; L.push(a); } return { fim: a, T: L.length * d, em: (t: number) => L[min(L.length - 1, max(0, Math.floor(t / d)))] }; }
/** O trilho empurra mais embaixo e menos em cima. */
const looping: Lugar = v => {
  chao(v, Y - .25, '#4a3c4a', '#2c2430'); const po = poeira(v, 140, '#ffd8c8', .018), O = v3(5.85, -1.2, 0), R = 1.5, M = corpo(v, 'moto', 1.05, [0, 0, 0], { luz: .25, contorno: .9 }), N = vetor(v, NORMAL, .05), P = vetor(v, PESO, .05), H = percurso(6.2, 1.25), k = .15; trilho(v, O, R, .7); let a = 0; const em = (r: number, z = 0) => v3(O.x + sin(a) * r, O.y - cos(a) * r, z); v.ponto('n', () => em(R - .4 - k * (6.2 - 2 + 3 * cos(a)), .5).add(v3(-.5, -.1, 0))); v.ponto('p', () => em(R - .3, .5).add(v3(.55, -.55, 0))); return t => { po(t); a = H.em(((t + 1.2) % (H.T + .4))); M.position.copy(em(R)); M.rotation.z = a; const n = v3(-sin(a), cos(a), 0); N(em(R - .3, .5), n.multiplyScalar(k * max(0, 6.2 - 2 + 3 * cos(a)))); P(em(R - .3, .5), v3(0, -k * 3, 0)); };
};
/** Duas bolinhas: uma passa raspando no topo, a outra larga o trilho antes. */
const minimo: Lugar = v => {
  chao(v, Y - .25, '#3a4658', '#242e3e'); const po = poeira(v, 140, '#cfe0ff', .018), O = v3(5.85, -1.2, 0), R = 1.5, r = .13, A = v.malha(bola(r, 40), { ...ACO, cor: '#ffd24a', lustro: 1.4 }), B = v.malha(bola(r, 40), { ...ACO, cor: '#8ab4ff', lustro: 1.4 }), w = 1.25, Ha = percurso(5, w), Hb = percurso(4, w), P = vetor(v, PESO, .05), V = vetor(v, VEL, .045), q = R - r; trilho(v, O, R, .6); const em = (a: number, z: number) => v3(O.x + sin(a) * q, O.y - cos(a) * q, z), g = w * w * q, f = Hb.fim, vb = sqrt(4 - 2 * (1 - cos(f))) * w * q, cai = (s: number) => em(f, .12).add(v3(cos(f) * vb * s, sin(f) * vb * s - g * s * s / 2, 0)); let Tq = 0; while (cai(Tq).distanceTo(O.clone().setZ(.12)) < q + .001 || Tq < .1) Tq += .01; const rb = rastro(v, 60, '#8ab4ff', u => { const s = u * (Hb.T + Tq); return s < Hb.T ? em(Hb.em(s), .12) : cai(s - Hb.T); }, .018), linha = pontilhado(v, 1, 8, .014, { cor: '#ffffff' }); linha(0, O.clone(), O.clone().add(v3(0, R, 0))); const D = Ha.T + 1.2;
  v.ponto('topo', () => em(PI, -.12).add(v3(-.35, .15, 0))); v.ponto('larga', () => em(f, .12).add(v3(.35, .1, 0))); return t => { po(t); const s = ((t + D - 21 % D + Ha.T * .6) % D) * .8, a = Ha.em(s); A.position.copy(em(a, -.12)); const sb = min(s, Hb.T + Tq); B.position.copy(sb < Hb.T ? em(Hb.em(sb), .12) : cai(sb - Hb.T)); rb(sb / (Hb.T + Tq)); const o = em(PI, .1); P(o, v3(0, -.75, 0)); V(o.clone().add(v3(0, 0, .02)), v3(-.75, 0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const planoVertical: Mergulho = {
  id: 'summary-fisica-analisando-movimentos-contidos-em-um-plano-vertical', materia: 'fisica', orgaos: ['gancho', 'carro', 'moto', 'arvore'], nome: 'O peso entra na curva',
  atos: [
    { trilho: 'Embaixo', quando: 'No ponto mais baixo', onde: 'Na bola de demolição', titulo: ['O cabo sofre mais', 'quando ela passa.'], tom: 'tarde', lugar: pendulo, dura: 9,
      texto: 'Parada, a bola pediria ao cabo só o próprio peso. Balançando, no ponto mais baixo, o cabo precisa sustentar o peso e ainda fazer a curva para cima: T − P = m·v²/R. A tração é maior que o peso ali, e menor nas pontas do balanço. Cabo velho arrebenta embaixo.',
      gancho: 'E se a curva for para o outro lado?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Tração', em: 't', d: 4, nota: 'Cresce até o ponto mais baixo e diminui até a ponta.' }, { t: 'Peso', em: 'p', d: 4, nota: 'É o mesmo do começo ao fim do balanço: só a tração varia.' }] },
    { trilho: 'A lombada', quando: 'No alto da pista', onde: 'Num carro em velocidade', titulo: ['Mais leve', 'lá em cima.'], tom: 'ceu', lugar: perfil(1), dura: 10,
      texto: 'No alto da lombada, o centro da curva está embaixo. Quem aponta para lá é o peso, e a normal atrapalha: P − N = m·v²/R. A pista empurra menos que o peso, e você sente o frio na barriga. Se v chegar a √(gR), a normal zera e o carro perde o contato.',
      gancho: 'E no fundo do vale?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Normal menor', em: 'n', d: 4, nota: 'Menos normal é menos atrito: frear ali é pior.' }, { t: 'Peso', em: 'p', d: 4, nota: 'Aponta para o centro da curva: é ele que faz virar.' }],
      previsao: { pergunta: 'No fundo de uma depressão, a normal é…', opcoes: ['maior que o peso', 'menor que o peso'], certa: 0, porque: 'O centro está em cima: a normal precisa vencer o peso e sobrar.' } },
    { trilho: 'A depressão', quando: 'No fundo da pista', onde: 'No mesmo carro', titulo: ['Mais pesado', 'aqui embaixo.'], tom: 'campo', lugar: perfil(-1), dura: 10,
      texto: 'Agora o centro está em cima, e a normal é que aponta para ele: N − P = m·v²/R. A pista empurra mais que o peso, a suspensão afunda e o banco aperta você. O peso não mudou. A regra é sempre a mesma: some as forças na direção do centro e iguale a m·v²/R.',
      gancho: 'E de cabeça para baixo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Normal maior', em: 'n', d: 4, nota: 'Uma balança no banco marcaria mais que o seu peso.' }, { t: 'Peso', em: 'p', d: 4, nota: 'Aponta para longe do centro: entra com sinal negativo.' }] },
    { trilho: 'O looping', quando: 'Numa volta inteira', onde: 'Dentro do trilho', titulo: ['No topo, os dois', 'puxam para baixo.'], tom: 'tempestade', lugar: looping, dura: 9,
      texto: 'Dentro do trilho, a normal aponta sempre para o centro. No fundo, ela briga com o peso: N − P = m·v²/R. No topo, os dois apontam para baixo e se somam: P + N = m·v²/R. A moto perde rapidez ao subir, e a normal encolhe junto, até ficar mínima lá em cima.',
      gancho: 'Quanto é o mínimo para não cair?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'Enquanto existir, a roda está apertada contra o trilho.' }, { t: 'Peso', em: 'p', d: 4, nota: 'No topo ele ajuda a virar, em vez de derrubar.' }],
      previsao: { pergunta: 'Na velocidade mínima para completar a volta, no topo…', opcoes: ['a velocidade é zero', 'a normal é zero'], certa: 1, porque: 'Se a velocidade fosse zero ali, já teria caído antes.' } },
    { trilho: 'O mínimo', quando: 'No limite de cair', onde: 'Com duas bolinhas', titulo: ['Quem solta', 'é o trilho.'], tom: 'noite', lugar: minimo, dura: 9,
      texto: 'No limite, a normal some no topo e o peso faz a curva sozinho: m·g = m·v²/R, e v = √(gR). Com R = 10 m, 10 m/s. A bolinha amarela passa raspando. A azul entrou mais devagar, perdeu o contato antes e caiu numa parábola. A massa não importa.',
      gancho: '', planos: plano, retrato: .6,
      rotulos: [{ t: 'v = √(gR)', em: 'topo', d: 4, nota: 'Com N = 0, o peso sozinho vale m·v²/R. É o mínimo.' }, { t: 'Perdeu o contato', em: 'larga', d: 4, nota: 'Aqui a normal zerou antes do topo. Dali em diante, só peso.' }] },
  ],
  fecho: 'Marque o centro da curva. Força que aponta para ele soma, força que foge dele subtrai.',
};
