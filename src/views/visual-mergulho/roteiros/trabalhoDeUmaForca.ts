import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { pontilhado } from '../pecasQuimica';
import { campo, cota, DES, grafico, placar, RES, vetor, volta } from '../pecasMecanica';
import { ACO, ALTO, ATRITO, caixote, CORDA, mola, NORMAL, PESO, rampa, tabua, TRACAO } from '../pecasForca';
import { colunas } from '../pecasTrabalho';

const { cos, sin, PI, min, max } = Math, Y = -2.55, A = 37 * PI / 180;

/** Só a parte da força que acompanha o caminho entra na conta. */
const conta: Lugar = v => {
  chao(v, Y - .5, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), T = tabua(v, 5.0, 1.3, .12), K = caixote(v, 1.0), F = vetor(v, TRACAO, .055), X = vetor(v, DES, .05), q = cota(v, RES), c = v.fibras(1, CORDA, .018, 8), l = pontilhado(v, 1, 14, .016, { cor: '#ffffff' }), P = placar(v, ['0 J', '80 J', '160 J', '240 J', '320 J', '400 J'], .34, '#ffffff', 4); T.position.set(3.6, Y, 0); let x = 4.3; v.ponto('f', () => v3(x + .5 + cos(A) * .75, Y + .45 + sin(A) * .75, .1)); v.ponto('x', () => v3(x + .5 + .8, Y + .42, .2)); v.ponto('d', () => v3((4.25 + x) / 2, Y + .05, .8));
  return t => { po(t); const u = volta(t + 6, 8, .2); x = 4.25 + 2.0 * u; K.position.set(x, Y, 0); const p = v3(x + .5, Y + .45, .1), L = 1.25; F(p, v3(cos(A) * L, sin(A) * L, 0)); X(p, v3(cos(A) * L, 0, 0)); l(0, p.clone().add(v3(cos(A) * L, 0, 0)), p.clone().add(v3(cos(A) * L, sin(A) * L, 0))); c.por(0, p, p.clone().add(v3(cos(A) * 3, sin(A) * 3, 0)), 0); c.pronto(); q(v3(4.25, Y + .03, .8), v3(max(4.28, x), Y + .03, .8)); P(Math.round(u * 5), v3(4.8, -.35, 0)); };
};
/** A mesma caminhada, três sinais. */
const sinais: Lugar = v => {
  chao(v, Y - .5, '#4c5058', '#2e3238'); const po = poeira(v, 120, '#ffe8d0', .018), T = tabua(v, 3.35, 1.3, .12), K = caixote(v, .85), V = [TRACAO, ATRITO, NORMAL, PESO].map(c => vetor(v, c, .05)), C = colunas(v, [TRACAO, ATRITO, NORMAL], [7.25, Y + .95, .1], 1.35, .52, .34, { vidro: false }); T.position.set(3.55, Y, 0); v.malha(new THREE.BoxGeometry(1.7, .03, .3), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0 }, { em: [7.77, Y + .95, .1] }); let x = 4.1; v.ponto('mais', () => C.topo(0)); v.ponto('menos', () => v3(7.77, Y + .95, .25)); v.ponto('zero', () => v3(x - .06, Y + 1.15, .3));
  return t => { po(t); const u = volta(t + 6, 8, .2), h = ALTO * .85; x = 4.1 + 1.6 * u; K.position.set(x, Y, 0); V[0](v3(x + .42, Y + h * .5, .1), v3(.95, 0, 0)); V[1](v3(x - .4, Y + .05, .5), v3(-.45, 0, 0)); V[2](v3(x - .1, Y + h * .3, .5), v3(0, .85, 0)); V[3](v3(x + .12, Y + h * .6, .5), v3(0, -.85, 0)); C.poe(0, u); C.poe(1, -.45 * u); C.poe(2, 0); };
};
/** Segurar cansa, mas não faz trabalho: falta o deslocamento. */
const segurar: Lugar = v => {
  chao(v, Y - .5, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), X = [4.55, 7.05], w = .95, c = v.fibras(6, CORDA, .02, 8), G = X.map(x => { const g = v.grupoVazio({ em: [x, 0, 0] }); criatura(v, 'gancho', .85, { pai: g }, { contorno: .4, borda: '#ffffff' }); return g; }), K = X.map(() => caixote(v, w)), F = X.map(() => vetor(v, TRACAO, .055)), q = cota(v, RES), P = [placar(v, ['τ = 0'], .3, '#ffffff', 5), placar(v, ['0 J', '100 J', '200 J', '300 J'], .3, '#ffffff', 5)], y = [Y + .55, Y + .1]; v.ponto('p', () => v3(X[0] + .15, y[0] + .6, .4)); v.ponto('s', () => v3(X[1] + .15, y[1] + .6, .4));
  return t => { po(t); const u = volta(t + 6, 8, .22); y[1] = Y + .1 + 1.15 * u; X.forEach((x, i) => { K[i].position.set(x, y[i], 0); const topo = y[i] + ALTO * w, g = topo + .95; G[i].position.y = g; c.por(i * 3, v3(x - w * .42, topo - .04, 0), v3(x, g - .28, 0), 0); c.por(i * 3 + 1, v3(x + w * .42, topo - .04, 0), v3(x, g - .28, 0), 0); c.por(i * 3 + 2, v3(x, g + .25, 0), v3(x, 4, 0), 0); F[i](v3(x, topo - .25, .55), v3(0, .8, 0)); }); c.pronto(); q(v3(X[1] - .72, Y + .1, .3), v3(X[1] - .72, max(Y + .13, y[1]), .3), v3(1, 0, 0)); P[0](0, v3(X[0], Y - .05, .5)); P[1](Math.round(u * 3), v3(X[1], Y - .1, .7)); };
};
/** Subir pela rampa, pela escada ou reto: para o peso é a mesma conta. */
const caminhos: Lugar = v => {
  const C = campo(v, Y - .3, 9), y0 = Y - .28, H = 1.75, x0 = 4.0, x1 = 6.6, R = rampa(v, Math.atan2(H, x1 - x0) * 180 / PI, Math.hypot(H, x1 - x0), x0, y0, .7), n = 7; v.muitas(new THREE.BoxGeometry(1, 1, .7), { cor: '#a89880', mancha: '#8a7a64', manchas: .5, relevo: .12, grao: 5, contorno: .3, borda: '#ffffff' }, n, (i, o) => { const h = H * (i + 1) / n, w = (x1 - x0) / n; o.position.set(x0 + w * (i + .5), y0 + h / 2, -.9); o.scale.set(w, h, 1); }); v.malha(new THREE.BoxGeometry(1.7, .1, 2.0), { cor: '#b88a54', mancha: '#8a6038', manchas: .5, relevo: .1, contorno: .3 }, { em: [x1 + .85, y0 + H - .05, -.35] });
  const B = [0, 1, 2].map(i => v.malha(bola(.17, 40), { cor: ['#ffd24a', '#8ab4ff', '#ff9a6a'][i], contorno: .7, borda: '#ffffff', lustro: 1.2, relevo: 0 })), P = vetor(v, PESO, .05), q = cota(v, RES), c = v.fibras(1, CORDA, .016, 6); let k = [v3(), v3(), v3()]; v.ponto('r', () => k[0].clone().add(v3(0, .16, 0))); v.ponto('e', () => k[1].clone().add(v3(0, .16, 0))); v.ponto('v', () => k[2].clone().add(v3(.05, .16, 0)));
  return t => { C.passo(t); const u = volta(t + 5.5, 8, .2), s = u * n, i = Math.floor(min(n - .001, s)), f = s - i, w = (x1 - x0) / n, X = x1 + 1.35; k = [R.em(u * Math.hypot(H, x1 - x0), .17, 0), v3(x0 + w * (i - .5 + f) , y0 + H * min(1, (i + min(1, f * 1.6)) / n) + .17 + .12 * sin(f * PI), -.9), v3(X, y0 + .17 + H * u, .85)]; B.forEach((b, j) => b.position.copy(k[j])); c.por(0, k[2], v3(X, 3, .85), 0); c.pronto(); P(k[2], v3(0, -.6, 0)); q(v3(X + .35, y0, .85), v3(X + .35, y0 + H, .85), v3(1, 0, 0)); };
};
/** Força que muda no caminho: o trabalho é a área embaixo dela. */
const area: Lugar = v => {
  chao(v, Y - .35, '#3a4658', '#242e3e'); const po = poeira(v, 120, '#cfe0ff', .018), G = grafico(v, { em: [4.7, -1.35, -.2], w: 2.9, h: 1.35, T: .3, Y: [0, 60], nomes: ['x (m)', 'F (N)'], curvas: [{ f: x => 200 * x, cor: TRACAO, area: true }], marcas: [['0,3', .3, -7], ['60', -.022, 60]] }), y = Y, w = .6; v.malha(new THREE.BoxGeometry(5.0, .08, .9, 30, 1, 6), { ...ACO, cor: '#8a94a4', lustro: .8 }, { em: [6.1, y - .04, .3] }); v.malha(new THREE.BoxGeometry(.14, .8, .9), { ...ACO, cor: '#6c7684' }, { em: [3.72, y + .36, .3] }); const M = mola(v, .13, 13, .02), K = caixote(v, w), F = vetor(v, TRACAO, .05); let x = 0; v.ponto('a', () => v3(G.px(.2), G.py(14), -.1)); v.ponto('m', () => v3(5.6 + x, y + .42, .5));
  return t => { po(t); const u = volta(t + 6, 8, .2); x = 1.35 * u; G.poe(.3 * u); K.position.set(5.6 + x, y, .3); M(v3(3.79, y + .2, .3), v3(5.6 + x - w / 2, y + .2, .3)); F(v3(5.6 + x + w / 2, y + .2, .3), v3(.12 + 1.0 * u, 0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const trabalhoDeUmaForca: Mergulho = {
  id: 'summary-fisica-trabalho-e-energia-trabalho-de-uma-forca', materia: 'fisica', orgaos: ['caixa', 'gancho', 'arvore'], nome: 'Força que anda',
  atos: [
    { trilho: 'O que conta', quando: 'Ao puxar por 5 metros', onde: 'Numa corda a 37°', titulo: ['Só vale a parte', 'que vai junto.'], tom: 'bancada', lugar: conta, dura: 10,
      texto: 'Trabalho é energia que uma força entrega ao longo de um caminho: τ = F·d·cos θ. A corda puxa com 100 N, mas inclinada. Para a frente vão 100 × 0,8 = 80 N. Em 5 metros, 80 × 5 = 400 J. A parte que aponta para cima não anda com o caixote, e não faz trabalho.',
      gancho: 'E a força que puxa ao contrário?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Força de 100 N', em: 'f', d: 4, nota: 'O ângulo da fórmula é entre a força e o deslocamento.' }, { t: 'A parte útil: 80 N', em: 'x', d: 4, nota: 'F·cos 37°, na direção em que o caixote anda.' }, { t: 'Deslocamento', em: 'd', d: 4, nota: 'São 5 metros. Um joule é um newton vezes um metro.' }] },
    { trilho: 'Os sinais', quando: 'No mesmo trecho', onde: 'Em cada uma das forças', titulo: ['Uma dá.', 'Outra tira.'], tom: 'aurora', lugar: sinais, dura: 10,
      texto: 'A tração vai a favor do movimento: trabalho positivo, entrega energia. O atrito vai contra: cos 180° = −1, trabalho negativo, tira energia. Peso e normal são perpendiculares ao caminho: cos 90° = 0. Trabalho não é vetor. O sinal só diz se a energia entra ou sai.',
      gancho: 'E se o corpo nem sair do lugar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Tração: positivo', em: 'mais', d: 4, nota: 'A coluna só sobe enquanto o caixote anda.' }, { t: 'Atrito: negativo', em: 'menos', d: 4, nota: 'A coluna desce: é energia que saiu do caixote.' }, { t: 'Normal e peso: zero', em: 'zero', d: 4, nota: 'A 90° do caminho, não entregam nem tiram nada.' }],
      previsao: { pergunta: 'Segurar um caixote parado no alto por uma hora faz…', opcoes: ['muito trabalho', 'trabalho zero'], certa: 1, porque: 'Sem deslocamento, o trabalho sobre ele é nulo. O cansaço é do seu músculo.' } },
    { trilho: 'Parado', quando: 'Com a mesma força', onde: 'Em dois guindastes', titulo: ['Segurar não conta.', 'Erguer conta.'], tom: 'tarde', lugar: segurar, dura: 10,
      texto: 'Os dois cabos puxam com 100 N. O da esquerda só segura: a força existe, o deslocamento não, e o trabalho é zero. O da direita ergue o caixote 3 metros: 100 × 3 = 300 J. Em Física, esforço sem deslocamento não é trabalho.',
      gancho: 'E se eu subir pela rampa?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Só segura', em: 'p', d: 4, nota: 'Pode ficar o dia todo: nenhum joule entregue.' }, { t: 'Ergue 3 m', em: 's', d: 4, nota: 'Força para cima e caminho para cima: positivo.' }] },
    { trilho: 'O caminho', quando: 'Subindo os mesmos 3 m', onde: 'Por três rotas', titulo: ['O peso só olha', 'para a altura.'], tom: 'campo', lugar: caminhos, dura: 10,
      texto: 'Reto, pela rampa ou pela escada, a bola de 10 kg sobe 3 metros. O trabalho do peso é o mesmo nos três: −100 × 3 = −300 J. Na descida, +300 J. Quem ignora a rota e só olha o começo e o fim se chama força conservativa. O atrito não é assim: cobra por metro andado.',
      gancho: 'E se a força mudar no meio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pela rampa', em: 'r', d: 4, nota: 'Caminho maior, componente do peso menor. Empata.' }, { t: 'Pela escada', em: 'e', d: 4, nota: 'Só os trechos verticais contam para o peso.' }, { t: 'Reto', em: 'v', d: 4, nota: 'Peso e caminho na mesma linha: −m·g·h direto.' }],
      previsao: { pergunta: 'A mola puxa mais quanto mais estica. Esticar o dobro pede…', opcoes: ['o dobro de trabalho', 'quatro vezes mais'], certa: 1, porque: 'Dobram a base e a altura do triângulo do gráfico. A área quadruplica.' } },
    { trilho: 'A área', quando: 'De 0 a 30 cm', onde: 'Esticando uma mola', titulo: ['Quando a força muda,', 'olhe a área.'], tom: 'noite', lugar: area, dura: 10,
      texto: 'A mola puxa mais a cada centímetro: F = kx. Não dá para multiplicar por uma força só. No gráfico de F por x, o trabalho é a área. Aqui é um triângulo: base 0,3 m, altura 60 N, área 0,3 × 60 ÷ 2 = 9 J. Esticar o dobro quadruplica a área: 36 J.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Área: 9 J', em: 'a', d: 4, nota: 'Vale para qualquer curva de força por posição.' }, { t: 'k = 200 N/m', em: 'm', d: 4, nota: 'Cada centímetro a mais pede outros 2 newtons.' }] },
  ],
  fecho: 'Força, caminho e o ângulo entre os dois. Faltou um, não houve trabalho.',
};
