import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { grafico, placar, RES, vetor, volta } from '../pecasMecanica';
import { ALTO, ATRITO, caixote, CORDA, MADEIRA, NORMAL, PESO, tabua, TRACAO } from '../pecasForca';

const { sin, cos, PI, max, min, floor } = Math, Y = -2.6;
const piso = (v: Parameters<Lugar>[0], y = Y) => { chao(v, y - .16, '#4c4038', '#30261f'); v.malha(new THREE.BoxGeometry(5.6, .14, 1.7, 40, 1, 10), MADEIRA, { em: [6.0, y - .07, 0] }); return poeira(v, 120, '#ffe8c8', .018); };

const duasPartes: Lugar = v => {
  const po = piso(v), A = caixote(v, 1.7, [5.6, Y, 0]), c = v.fibras(1, CORDA, .028, 10), T = vetor(v, TRACAO, .05), N = vetor(v, NORMAL, .05), f = vetor(v, ATRITO, .05), R = vetor(v, RES, .055), L = pontilhado(v, 2, 9, .02, { cor: '#ffffff' }); let x = 5.6; v.ponto('n', () => v3(x, Y + 1.35, .9)); v.ponto('f', () => v3(x - .85, Y + .06, .9)); v.ponto('r', () => v3(x - 1.0, Y + 1.35, .9));
  return t => { po(t); x = 5.5 + .5 * volta(t, 11, .1); A.position.x = x; const h = Y + ALTO * .85; c.por(0, v3(x + .85, h, 0), v3(12, h, 0), 0); c.pronto(); T(v3(x + .85, h, .1), v3(.9, 0, 0)); const o = v3(x, Y + .03, .9), n = v3(0, 1.3, 0), a = v3(-.75, 0, 0); N(o, n); f(o, a); R(o, n.clone().add(a)); L(0, o.clone().add(n), o.clone().add(n).add(a)); L(1, o.clone().add(a), o.clone().add(n).add(a)); };
};
/** O atrito estático acompanha a puxada até onde consegue. Depois o caixote desliza. */
const ajuste: Lugar = v => {
  const po = piso(v), A = caixote(v, 1.35), c = v.fibras(1, CORDA, .026, 10), T = vetor(v, TRACAO, .055), f = vetor(v, ATRITO, .055), k = .026, P = placar(v, ['puxa 10 N, atrito 10 N', 'puxa 20 N, atrito 20 N', 'puxa 30 N, atrito 30 N', 'puxa 40 N, atrito 40 N', 'puxa 45 N, atrito 30 N'], .27, '#ffffff', 11); let x = 5.5; v.ponto('t', () => v3(x + 1.25, Y + .55, .2)); v.ponto('f', () => v3(x - 1.2, Y + .12, .75));
  return t => { po(t); const s = (t % 11) / 11 * 6, i = min(4, floor(s)), F = [10, 20, 30, 40, 45][i], q = max(0, s - 4) / 2; x = 5.4 + (i === 4 ? 1.35 * q * q : 0); const treme = i < 4 ? .004 * sin(t * 40) * (i / 3) : 0; A.position.set(x + treme, Y, 0); const h = Y + ALTO * .65; c.por(0, v3(x + .67, h, 0), v3(12, h, 0), 0); c.pronto(); T(v3(x + .69, h, .1), v3(F * k, 0, 0)); f(v3(x - .5, Y + .06, .75), v3(-(i === 4 ? 30 : F) * k, 0, 0)); P(i, v3(5.8, -.55, 0)); };
};
const degrau: Lugar = v => {
  const C = piso(v, Y - .35), fa = (F: number) => F <= 40 ? F : 30, G = grafico(v, { em: [4.35, -2.35, 0], w: 3.1, h: 1.95, T: 80, Y: [0, 50], nomes: ['F (N)', 'atrito (N)'], curvas: [{ f: fa, cor: ATRITO }], marcas: [['40', -5, 40], ['30', -5, 30], ['40', 40, -4]] }); v.ponto('sobe', () => v3(G.px(18), G.py(20), .05)); v.ponto('pico', () => v3(G.px(40), G.py(40), .05)); v.ponto('cin', () => v3(G.px(64), G.py(29), .05)); return t => { C(t); G.poe(80 * volta(t, 11, .25)); };
};
/** O mesmo caixote em duas tábuas que se inclinam juntas: cada par escorrega no seu ângulo. */
const pares: Lugar = v => {
  const po = piso(v, Y - .3), X = [3.6, 6.15], W = [tabua(v, 2.15, 1.0, .09, { cor: '#bfe4f4', mancha: '#8cc4e0', lustro: 1.6, pinta: '' }), tabua(v, 2.15, 1.0, .09)], A = [caixote(v, .55), caixote(v, .55)], mu = [.1, .4], S = [1.55, 1.55], P = placar(v, Array.from({ length: 13 }, (_, i) => `${i * 2}°`), .34, '#ffffff', 3), y = Y + .1; W.forEach((g, i) => { g.position.set(X[i], y, 0); }); v.muitas(bola(.09, 24), { cor: '#aab4c2', contorno: .4, lustro: 1.4, relevo: 0 }, 2, (i, o) => o.position.set(X[i], y - .1, .45));
  v.ponto('gelo', () => v3(X[0] + .95, y + .75, .2)); v.ponto('mad', () => v3(X[1] + 1.5, y + 1.15, .2)); return t => { po(t); const u = volta(t + 6.8, 11, .12), g = 24 * min(1, u * 1.08), w = g * PI / 180; W.forEach((q, i) => { q.rotation.z = w; const lim = Math.atan(mu[i]) * 180 / PI, passou = max(0, u - lim / 24 / 1.08), s = max(.3, S[i] - passou * passou * 60); A[i].position.set(X[i] + cos(w) * s, y + sin(w) * s, 0); A[i].rotation.z = w; }); P(floor(g / 2 + .3), v3(5.95, .15, 0)); };
};
/** Puxar inclinado para cima alivia o chão; empurrar para baixo aperta. Todas as setas usam a mesma escala, `k` por newton. */
const alivio: Lugar = v => {
  const po = piso(v), F = vetor(v, TRACAO, .055), N = vetor(v, NORMAL, .055), p = vetor(v, PESO, .055), f = vetor(v, ATRITO, .045), P = placar(v, ['puxando: N = 340 N', 'empurrando: N = 460 N'], .28, '#ffffff', 10), k = .004, L = 100 * k; caixote(v, 1.35, [5.7, Y, 0]); let i = 0; v.ponto('n', () => v3(5.45, Y + .05 + (i ? 460 : 340) * k, .8)); v.ponto('p', () => v3(5.95, Y + .15, .9)); v.ponto('f', () => i ? v3(4.8, Y + ALTO * .75 + .3, .1) : v3(6.65, Y + ALTO * .75 + .3, .1));
  return t => { po(t); const s = (t % 12) / 12; i = s < .5 ? 0 : 1; const e = min(1, (s % .5) * 12), w = 37 * PI / 180; if (!i) F(v3(6.4, Y + ALTO * .75, .1), v3(cos(w), sin(w), 0).multiplyScalar(L * e)); else F(v3(5.0 - L * cos(w), Y + ALTO * .75 + L * sin(w), .1), v3(cos(w), -sin(w), 0).multiplyScalar(L * e)); const n = 400 + (i ? 60 : -60) * e; N(v3(5.45, Y + .04, .8), v3(0, n * k, 0)); p(v3(5.95, Y + 400 * k + .06, .8), v3(0, -400 * k, 0)); f(v3(5.2, Y + .06, .8), v3(-min(.2 * n, 80 * e) * k, 0, 0)); P(i, v3(5.9, .0, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const forcaDeContato: Mergulho = {
  id: 'summary-fisica-a-forca-de-contato', materia: 'fisica', orgaos: ['caixa'], nome: 'O chão segura e empurra',
  atos: [
    { trilho: 'Duas partes', quando: 'Ao puxar o caixote', onde: 'Embaixo dele', titulo: ['Uma força do chão.', 'Dois nomes.'], tom: 'bancada', lugar: duasPartes, dura: 10,
      texto: 'O chão faz uma força só no caixote, e ela sai inclinada. Para fazer conta, separamos em duas. A perpendicular ao chão é a normal, que impede o caixote de afundar. A paralela é o atrito, que se opõe ao deslizamento. As duas nascem do mesmo contato.',
      gancho: 'E o atrito, quanto vale?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'Perpendicular à superfície. Sem contato, ela some.' }, { t: 'Atrito', em: 'f', d: 4, nota: 'Paralelo à superfície, contra o deslizamento.' }, { t: 'Força de contato', em: 'r', d: 4, nota: 'A soma das duas: o que o chão realmente faz.' }] },
    { trilho: 'O que se ajusta', quando: 'Puxando cada vez mais', onde: 'No caixote que não sai', titulo: ['Ele responde', 'na medida.'], tom: 'aurora', lugar: ajuste, dura: 11,
      texto: 'Puxe com 10 N: o atrito responde com 10, e nada anda. Com 20, responde 20. O atrito estático vale o que for preciso para segurar, até um máximo. Aqui, 40 N. Passou disso, o caixote escorrega e o atrito cai para 30. Fazer atrito igual a μN antes do limite é erro clássico.',
      gancho: 'Como fica isso num gráfico?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Puxada', em: 't', d: 4, nota: 'Enquanto for menor que 40 N, o caixote não sai do lugar.' }, { t: 'Atrito', em: 'f', d: 4, nota: 'Mesmo módulo da puxada enquanto não há movimento.' }],
      previsao: { pergunta: 'O caixote já desliza e você puxa com mais força. O atrito…', opcoes: ['aumenta', 'fica igual'], certa: 1, porque: 'Deslizando, ele vale μN, sem depender da puxada.' } },
    { trilho: 'O pico', quando: 'De 0 a 80 N', onde: 'No gráfico do atrito', titulo: ['Arrancar custa mais', 'que manter.'], tom: 'noite', lugar: degrau, dura: 10,
      texto: 'Primeiro, uma rampa a 45°: o atrito copia a puxada. No topo, o máximo estático: 40 N. Dali em diante, o caixote desliza e vale o atrito cinético, 30 N, sempre igual. É por isso que o móvel pesado "dá um tranco" ao sair e depois fica mais fácil de levar.',
      gancho: 'De onde vêm esses números?', planos: plano, retrato: .8,
      rotulos: [{ t: 'Estático', em: 'sobe', d: 4, nota: 'Igual à força que tenta mover. É uma faixa, não um valor.' }, { t: 'Máximo: μₑN', em: 'pico', d: 4, nota: 'Só aqui, na iminência de deslizar, vale a fórmula.' }, { t: 'Cinético: μcN', em: 'cin', d: 4, nota: 'Constante, e menor que o máximo estático.' }] },
    { trilho: 'O coeficiente', quando: 'Levantando a tábua', onde: 'No gelo e na madeira', titulo: ['Não é do caixote.', 'É do par.'], tom: 'agua', lugar: pares, dura: 11,
      texto: 'O mesmo caixote nas duas tábuas. No gelo ele escorrega já a 6°. Na madeira, só perto de 22°. O coeficiente de atrito pertence ao par de superfícies, não tem unidade e se mede assim: na hora de escorregar, μ é a tangente do ângulo. Peso maior não muda esse ângulo.',
      gancho: 'E dá para mudar a normal?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Gelo: μ = 0,1', em: 'gelo', d: 4, nota: 'A tangente de 6° é cerca de 0,1. Quase não segura.' }, { t: 'Madeira: μ = 0,4', em: 'mad', d: 4, nota: 'A tangente de 22° é cerca de 0,4. Segura quatro vezes mais.' }],
      previsao: { pergunta: 'Para arrastar com menos atrito, é melhor…', opcoes: ['puxar para cima e para a frente', 'empurrar para baixo e para a frente'], certa: 0, porque: 'Puxar para cima alivia a normal, e o atrito cai junto.' } },
    { trilho: 'A normal muda', quando: 'Com os mesmos 100 N', onde: 'Puxando e empurrando', titulo: ['Puxar alivia.', 'Empurrar aperta.'], tom: 'tarde', lugar: alivio, dura: 12,
      texto: 'O caixote pesa 400 N. Puxando com 100 N a 37° para cima, 60 N ajudam a sustentá-lo: N = 340. Empurrando para baixo no mesmo ângulo, os 60 N somam: N = 460. O atrito acompanha a normal, e não o peso. Normal igual ao peso é só um caso particular.',
      gancho: '', planos: plano, retrato: .3,
      rotulos: [{ t: 'Normal', em: 'n', d: 4, nota: 'Ajusta-se ao que sobra na vertical depois das outras forças.' }, { t: 'Força de 100 N', em: 'f', d: 4, nota: 'Na horizontal, 80 N nos dois casos. O que muda é a vertical.' }] },
  ],
  fecho: 'A normal se ajusta. O atrito estático também, até μN. Depois disso, desliza.',
};
