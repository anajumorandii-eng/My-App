import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { campo, corpo, cota, estrada, placar, RES, VEL, vetor } from '../pecasMecanica';
import { ACO, ALTO, ATRITO, caixote, CORDA, roldana, TRACAO } from '../pecasForca';
import { CALOR, CINETICA, colunas, corrente, LUZ_E } from '../pecasTrabalho';

const { sin, PI, min } = Math, Y = -2.6;

/** O mesmo trabalho em metade do tempo é o dobro da potência. */
const tempo: Lugar = v => {
  const C = campo(v, Y, 9), w = .85, X = [4.45, 6.35], H = 1.55, K = X.map(() => caixote(v, w)), G = X.map(x => { const g = v.grupoVazio({ em: [x, 0, 0] }); criatura(v, 'gancho', .8, { pai: g }, { contorno: .4, borda: '#ffffff' }); return g; }), c = v.fibras(6, CORDA, .02, 8), q = cota(v, RES), B = colunas(v, [TRACAO, TRACAO], [7.75, Y + .1, .1], 1.9, .56, .38), y = [0, 0], P = [placar(v, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `${n} s`), .28, '#ffffff', 3), placar(v, [0, 1, 2, 3, 4, 5].map(n => `${n} s`), .28, '#ffffff', 3)]; v.ponto('a', () => v3(X[0] + .2, Y + y[0] + .5, .45)); v.ponto('b', () => v3(X[1] + .2, Y + y[1] + .5, .45)); v.ponto('p', () => B.topo(1));
  return t => { C.passo(t); const s = min(10, ((t + 3.4) % 6.4) * 2); X.forEach((x, i) => { const u = min(1, s / (i ? 5 : 10)); y[i] = H * u; K[i].position.set(x, Y + y[i], 0); const topo = Y + y[i] + ALTO * w, g = topo + .9; G[i].position.y = g; c.por(i * 3, v3(x - w * .42, topo - .04, 0), v3(x, g - .26, 0), 0); c.por(i * 3 + 1, v3(x + w * .42, topo - .04, 0), v3(x, g - .26, 0), 0); c.por(i * 3 + 2, v3(x, g + .25, 0), v3(x, 4, 0), 0); P[i](Math.floor(min(s, i ? 5 : 10) + .001), v3(x, Y + .2, .95)); }); c.pronto(); q(v3(5.42, Y + .02, 0), v3(5.42, Y + H, 0), v3(1, 0, 0)); B.poe(0, .475); B.poe(1, .95); };
};
/** Em velocidade constante, o motor paga a resistência metro por metro. */
const velocidade: Lugar = v => {
  const C = campo(v, -2.75, 13), y = -2.75, S = estrada(v, y, 0), K = corpo(v, 'carro', 2.4, [5.6, y, 0]), F = vetor(v, TRACAO, .06), R = vetor(v, ATRITO, .06), V = vetor(v, VEL, .05), ar = v.fibras(9, { cor: '#dff2ff', opaco: .35, luz: .5, contorno: 0, relevo: 0 }, .008, 5); v.ponto('f', () => v3(7.15, y + .42, .5)); v.ponto('r', () => v3(3.95, y + .42, .5)); v.ponto('v', () => v3(5.9, y + 1.12, .1)); return t => { C.passo(t); S.value = t * 1.6; C.arvores.position.x = -(t * 1.6) % 3; K.position.y = y + .006 * sin(t * 21); F(v3(6.65, y + .32, .5), v3(.85, 0, 0)); R(v3(4.55, y + .32, .5), v3(-.85, 0, 0)); V(v3(5.2, y + 1.05, .1), v3(1.2, 0, 0)); for (let i = 0; i < 9; i++) { const s = ((t * .9 + i * .37) % 1), x = 7.9 - s * 4.6, h = y + .25 + (i % 5) * .22; ar.por(i, v3(x, h, -.5 + (i % 3) * .5), v3(x - .45, h, -.5 + (i % 3) * .5), 0); } ar.pronto(); };
};
/** O motor recebe 1000, entrega 800 e aquece com o resto. */
const rendimento: Lugar = v => {
  chao(v, Y - .2, '#3e4854', '#262e38'); const po = poeira(v, 120, '#dce8ff', .018), M = v.grupoVazio({ em: [5.7, 0, 0] }); encosta(criatura(v, 'motor', 2.3, { pai: M, gira: [0, PI / 2, 0] }, { contorno: .4, borda: '#ffffff', lustro: 1 }), Y - .15); const cy = Y + .52, e = corrente(v, 60, LUZ_E, u => v3(3.4 + u * 1.7, cy, .1), .045, .07), s = corrente(v, 48, CINETICA, u => v3(6.45 + u * 1.9, cy, .1), .045, .07), q = corrente(v, 22, CALOR, u => v3(5.7 + sin(u * 7 + 1) * .18, cy + .55 + u * 1.35, .1), .045, .32); v.malha(new THREE.CylinderGeometry(.085, .085, 1.0, 30).rotateZ(PI / 2), { ...ACO, lustro: 1.6 }, { em: [6.75, cy, 0] }); const P = [placar(v, ['1000 W'], .3, LUZ_E, 5), placar(v, ['800 W'], .3, CINETICA, 5), placar(v, ['200 W'], .3, CALOR, 5)]; v.ponto('e', () => v3(4.1, cy + .1, .2)); v.ponto('s', () => v3(7.5, cy + .1, .2)); v.ponto('q', () => v3(5.95, cy + 1.35, .2)); return t => { po(t); e(t * .3); s(t * .3); q(t * .16); P[0](0, v3(4.1, cy - .42, .3)); P[1](0, v3(7.55, cy - .42, .3)); P[2](0, v3(4.95, cy + 1.35, .2)); };
};
/** Um watt, um cavalo e um quilowatt, lado a lado. */
const unidades: Lugar = v => {
  chao(v, Y - .5, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), H = 2.25, C = colunas(v, ['#ffd24a', '#ff9a6a', '#8ab4ff'], [4.7, Y, 0], H, 1.15, .62, { nomes: ['1 cv', '1 hp', '1 kW'], letra: .28 }), k = [.7355, .7457, 1]; v.ponto('cv', () => C.topo(0)); v.ponto('hp', () => C.topo(1)); v.ponto('kw', () => C.topo(2)); return t => { po(t); const u = min(1, ((t + 4.6) % 6) / 1.4), e = 1 - (1 - u) ** 3; k.forEach((q, i) => C.poe(i, q * e * .97)); };
};
/** Duas máquinas em fila: a segunda só recebe o que a primeira entregou. */
const fila: Lugar = v => {
  chao(v, Y - .2, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), M = v.grupoVazio({ em: [4.85, 0, 0] }); encosta(criatura(v, 'motor', 1.6, { pai: M, gira: [0, PI / 2, 0] }, { contorno: .4, borda: '#ffffff', lustro: 1 }), Y - .1); const cy = Y + .34, R = [roldana(v, .3, [6.15, cy, .1]), roldana(v, .62, [7.25, cy, .1])]; v.malha(new THREE.CylinderGeometry(.06, .06, .9, 24).rotateZ(PI / 2), { ...ACO, lustro: 1.6 }, { em: [5.75, cy, -.05] }); const c = v.fibras(2, { ...CORDA, cor: '#3a3f48' }, .035, 8), a = v3(6.15, cy, .1), b = v3(7.25, cy, .1), s = (.62 - .3) / 1.1, n = v3(-s, sqrt1(s), 0), m = v3(-s, -sqrt1(s), 0); c.por(0, a.clone().addScaledVector(n, .33), b.clone().addScaledVector(n, .65), 0); c.por(1, a.clone().addScaledVector(m, .33), b.clone().addScaledVector(m, .65), 0); c.pronto();
  const C = colunas(v, [LUZ_E, CINETICA, CINETICA], [4.5, Y + 1.35, -.2], 1.25, 1.45, .4), q = [corrente(v, 10, CALOR, u => v3(4.9, cy + .5 + u * .9, .1), .035, .2), corrente(v, 16, CALOR, u => v3(6.75, cy + .6 + u * .7, .1), .035, .25)]; v.ponto('e', () => C.topo(0)); v.ponto('m', () => C.topo(1)); v.ponto('u', () => C.topo(2)); return t => { po(t); R[0].rotation.z = -t * 2.2; R[1].rotation.z = -t * 2.2 * .3 / .62; C.poe(0, .97); C.poe(1, .87); C.poe(2, .7); q.forEach(f => f(t * .2)); };
};
const sqrt1 = (s: number) => Math.sqrt(1 - s * s);

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const potenciaRendimento: Mergulho = {
  id: 'summary-fisica-potencia-maquina-e-rendimento', materia: 'fisica', orgaos: ['caixa', 'gancho', 'carro', 'motor', 'arvore'], nome: 'Quão depressa, e quanto sobra',
  atos: [
    { trilho: 'O tempo', quando: 'Erguendo 100 kg', onde: 'Em dois guindastes', titulo: ['O mesmo trabalho.', 'Metade do tempo.'], tom: 'tarde', lugar: tempo, dura: 9,
      texto: 'Os dois erguem 100 kg a 10 metros: 100 × 10 × 10 = 10 mil joules cada um. O da esquerda leva 10 segundos, o da direita, 5. Potência é trabalho dividido por tempo: 1000 W contra 2000 W. Um watt é um joule por segundo. Mais potente não gasta mais aqui: entrega mais depressa.',
      gancho: 'E num carro que já está andando?', planos: plano, retrato: .5,
      rotulos: [{ t: '10 segundos', em: 'a', d: 4, nota: '10 mil joules em 10 segundos: 1000 watts.' }, { t: '5 segundos', em: 'b', d: 4, nota: 'O mesmo trabalho, feito na metade do tempo.' }, { t: '2000 W', em: 'p', d: 4, nota: 'O dobro da potência, com a mesma energia total.' }],
      previsao: { pergunta: 'Um carro em velocidade constante gasta potência?', opcoes: ['não, a resultante é zero', 'sim'], certa: 1, porque: 'O motor compensa o ar e o atrito a cada metro.' } },
    { trilho: 'F vezes v', quando: 'A 72 km/h constantes', onde: 'Numa estrada plana', titulo: ['Empata a força.', 'E continua pagando.'], tom: 'ceu', lugar: velocidade, dura: 9,
      texto: 'O ar e o atrito seguram com 500 N, e o motor empurra com 500 N: resultante zero, velocidade constante. Mas a força do motor anda 20 metros por segundo, e faz 500 × 20 = 10 mil joules a cada um. Potência é força vezes velocidade: P = F·v. São 10 kW só para manter.',
      gancho: 'E tudo que entra no motor sai útil?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Motor: 500 N', em: 'f', d: 4, nota: 'Trabalho positivo, que repõe o que se perde.' }, { t: 'Resistência: 500 N', em: 'r', d: 4, nota: 'Trabalho negativo, que vira calor no ar e no chão.' }, { t: '20 m/s', em: 'v', d: 4, nota: 'Use sempre metros por segundo: 72 ÷ 3,6 = 20.' }] },
    { trilho: 'O rendimento', quando: 'A cada segundo', onde: 'Num motor elétrico', titulo: ['Entram mil.', 'Aproveitam-se 800.'], tom: 'bancada', lugar: rendimento, dura: 9,
      texto: 'O motor puxa 1000 W da tomada e entrega 800 no eixo. Os outros 200 aquecem o fio e os mancais. Rendimento é útil dividido por total: 800 ÷ 1000 = 0,8, ou 80%. Não tem unidade e nunca passa de 1. Se a sua conta deu 1,25, você dividiu ao contrário.',
      gancho: 'E o tal do cavalo-vapor?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Total: 1000 W', em: 'e', d: 4, nota: 'É esta potência que se paga na conta de luz.' }, { t: 'Útil: 800 W', em: 's', d: 4, nota: 'O que chega ao eixo para fazer o serviço.' }, { t: 'Perdido: 200 W', em: 'q', d: 4, nota: 'Não some: vira calor. Total = útil + perdido.' }] },
    { trilho: 'As unidades', quando: 'Antes de fazer a conta', onde: 'Na mesma escala', titulo: ['Cavalo-vapor é watt', 'com outro nome.'], tom: 'aurora', lugar: unidades, dura: 7,
      texto: 'O watt é a unidade do SI. O quilowatt são mil deles. O cavalo-vapor vale 735,5 W, e o horsepower, 745,7 W. Um motor de 100 cv tem 73,5 kW. Passe tudo para watt antes de comparar. E cuidado: kW é potência, mas kWh é energia, a potência vezes as horas de uso.',
      gancho: 'E com duas máquinas em fila?', planos: plano, retrato: .7,
      rotulos: [{ t: '735,5 W', em: 'cv', d: 4, nota: 'O cavalo-vapor dos motores de carro no Brasil.' }, { t: '745,7 W', em: 'hp', d: 4, nota: 'O horsepower inglês: quase igual, mas não igual.' }, { t: '1000 W', em: 'kw', d: 4, nota: 'Cerca de 1,36 cavalo-vapor em cada quilowatt.' }],
      previsao: { pergunta: 'Um motor de 90% ligado a uma correia de 80% rende, no total…', opcoes: ['85%', '72%'], certa: 1, porque: 'Os rendimentos se multiplicam: 0,9 × 0,8 = 0,72.' } },
    { trilho: 'Em fila', quando: 'Do fio à polia', onde: 'Num motor com correia', titulo: ['Rendimento em fila', 'multiplica.'], tom: 'torax', lugar: fila, dura: 9,
      texto: 'O motor aproveita 90% do que recebe. A correia aproveita 80% do que o motor entregou. De 1000 W saem 900 do motor e 900 × 0,8 = 720 da polia. O conjunto rende 72%, menos que a pior das duas. Tirar a média daria 85%, e estaria errado: a segunda só recebe as sobras.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: '1000 W', em: 'e', d: 4, nota: 'O que entra pelo fio, antes de qualquer perda.' }, { t: '900 W', em: 'm', d: 4, nota: 'O que o motor passa adiante: 90% de 1000.' }, { t: '720 W', em: 'u', d: 4, nota: 'O que chega de fato até a polia: 80% de 900.' }] },
  ],
  fecho: 'Potência diz quão depressa. Rendimento diz quanto do que entrou serviu.',
};
