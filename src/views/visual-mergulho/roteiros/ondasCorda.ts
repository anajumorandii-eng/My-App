import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { corda, ONDA_A, ONDA_B, ONDA_C, ONDA_D, pontos, sino } from '../pecasOnda';

const { PI, min, sqrt } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), FERRO = { cor: '#8a96a8', lustro: 1.6, contorno: .5, borda: '#ffffff', relevo: 0 } as const, L = .2;
const poste = (v: Vivo, x: number, y: number, h: number, w = .12) => v.malha(new THREE.BoxGeometry(w, h, .5), { cor: '#9a7450', mancha: '#6a4c32', manchas: .6, relevo: .12, grao: 3, contorno: .4 }, { em: [x, y, 0] });
/** Polia e pesos: o quádruplo da tração dá o dobro da velocidade. */
const corrida: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), Y = [-.5, -1.95], M = [1, 4], x0 = 3.85, X = 7.5, C = Y.map((_, i) => corda(v, x0, X, { cor: [ONDA_A, ONDA_D][i], r: .032 })), P = pontos(v, 2, '#ffffff', .08), T = [placar(v, ['1 kg'], .22, '#ffffff', 4), placar(v, ['4 kg'], .22, '#ffffff', 4)]; Y.forEach((y, i) => { poste(v, x0 - .05, y - .1, .7); v.malha(new THREE.TorusGeometry(.16, .05, 14, 40), FERRO, { em: [X, y - .16, 0] }); v.malha(new THREE.CylinderGeometry(.014, .014, .42, 8), { cor: '#e8e4da', contorno: .3, relevo: 0 }, { em: [X + .17, y - .36, 0] }); const r = .12 + .06 * i; v.malha(new THREE.CylinderGeometry(r, r, .3 + .1 * i, 40), FERRO, { em: [X + .17, y - .7 - .03 * i, 0] }); }); let p = [5, 6]; v.ponto('a', () => v3(p[0], Y[0] + .3, 0)); v.ponto('b', () => v3(p[1], Y[1] + .3, 0)); v.ponto('m', () => v3(X + .17, Y[1] - .55, .1));
  return t => { po(t); const s = fase(t, 6, .95) * 3.6; p = M.map(m => min(X + .8, x0 + .1 + s * sqrt(m) * .5 * 1.05)); C.forEach((c, i) => c(x => Y[i] + .3 * sino(x, p[i], L) * min(1, (X - x) * 4))); p.forEach((x, i) => P(i, v3(x, Y[i] + .3, 0), x < X - .2 ? 1 : 0)); T.forEach((q, i) => q(0, v3(X - .35, Y[i] - .72, .2))); };
};
/** Pulso numa corda presa em X, com a imagem que garante o ponto parado (sinal −1) ou livre (+1). */
const volta = (sinal: -1 | 1, c: [string, string], cor: string): Lugar => v => {
  chao(v, -3.0, ...c); const po = poeira(v, 80, '#ffffff', .016), y = -1.35, x0 = 3.75, X = 7.6, C = corda(v, x0, X, { cor, r: .036 }), P = pontos(v, 1, ONDA_C, .1), T = placar(v, ['ida: crista', sinal < 0 ? 'volta: vale' : 'volta: crista'], .28, '#ffffff', 8), A = .5; if (sinal < 0) poste(v, X + .12, y, 1.9, .24); else v.malha(new THREE.CylinderGeometry(.035, .035, 2.5, 24), FERRO, { em: [X, y + .15, 0] }); const anel = sinal > 0 ? v.malha(new THREE.TorusGeometry(.085, .03, 14, 36).rotateX(PI / 2), { cor: '#ffd27a', lustro: 1.8, luz: .3, contorno: .6, relevo: 0 }, { em: [X, y, 0] }) : null; let q = 5, h = 0; v.ponto('p', () => v3(q, y + (h > 0 ? A : -A), 0)); v.ponto('e', () => v3(X, y + (sinal < 0 ? .95 : 1.35), 0));
  return t => { po(t); const s = fase(t, 6, .3) * 7.6, a = x0 + s - .4, f = (x: number) => A * (sino(x, a) + sinal * sino(x, 2 * X - a)); C(x => y + f(x)); const v0 = a > X; q = v0 ? 2 * X - a : a; h = v0 ? sinal : 1; P(0, v3(q, y + f(q), .02), q > x0 && q < X ? 1 : 0); if (anel) anel.position.y = y + f(X); T(v0 ? 1 : 0, v3(5.4, -2.55, .4)); };
};
/** Na emenda, uma parte passa e outra volta. As alturas saem das velocidades. */
const emenda = (v1: number, v2: number, c: [string, string], nomes: [string, string]): Lugar => v => {
  chao(v, -3.0, ...c); const po = poeira(v, 80, '#ffffff', .016), y = -1.25, X = 6, Tr = 2 * v2 / (v1 + v2), raio = (u: number) => .034 / u, A = corda(v, 3.7, X, { cor: ONDA_A, r: raio(v1) }), B = corda(v, X, 8.25, { cor: ONDA_B, r: raio(v2) }), P = pontos(v, 1, ONDA_C, .1), N = nomes.map(n => placar(v, [n], .24, '#ffffff', 7)); let s = 0; const cr = (v2 - v1) / (v1 + v2); v.ponto('e', () => v3(X, y + .05, 0)); v.ponto('r', () => v3(X - Math.max(.5, v1 * s), y + .5 * cr, 0)); v.ponto('t', () => v3(X + Math.max(.4, v2 * s), y + .5 * Tr, 0));
  return t => { po(t); s = fase(t, 7, .7) * 5.2 - 2.4; const l = .24, g = (u: number) => sino(u, 0, l); A(x => y + .5 * (g((x - X) / v1 - s) + cr * g((X - x) / v1 - s))); B(x => y + .5 * Tr * g((x - X) / v2 - s)); P(0, v3(X, y + .5 * Tr * g(-s), .04)); N[0](0, v3(4.7, -2.2, .3)); N[1](0, v3(7.3, -2.2, .3)); };
};

export const ondasCorda: Mergulho = {
  id: 'summary-fisica-fenomenos-ondulatorios-analise-de-refracao-e-reflexao-em-cordas', materia: 'fisica', orgaos: [], nome: 'O pulso na corda',
  atos: [
    { trilho: 'A velocidade', quando: 'Com a mesma sacudida', onde: 'Em duas cordas iguais', titulo: ['Quatro vezes a força.', 'O dobro da pressa.'], tom: 'ceu', lugar: corrida, dura: 6, planos: plano, retrato: .5,
      texto: 'As duas cordas são iguais. A de baixo segura quatro vezes mais peso, e o pulso nela corre duas vezes mais. É v = √(T/μ): T é a tração, em newtons, e μ é a massa de cada metro de corda, em kg/m. Corda esticada responde depressa; corda pesada demora. Sacudir com mais força não acelera nada.',
      gancho: 'E quando a corda acaba?', rotulos: [{ t: 'Pouca tração', em: 'a', d: 4, nota: 'O pulso anda devagar, com a mesma altura do outro.' }, { t: 'Muita tração', em: 'b', d: 4, nota: 'A raiz de quatro é dois: o dobro da velocidade.' }, { t: 'O peso', em: 'm', d: 4, nota: 'É ele que estica a corda e define a tração.' }],
      previsao: { pergunta: 'A crista chega a uma ponta presa na parede. Ela volta como…', opcoes: ['crista', 'vale'], certa: 1, porque: 'A parede não sobe. Ela puxa a corda para baixo, e o pulso volta virado.' } },
    { trilho: 'Ponta presa', quando: 'Ao bater na parede', onde: 'Num nó que não sobe', titulo: ['Foi crista.', 'Voltou vale.'], tom: 'noite', lugar: volta(-1, ['#3a3a5a', '#24243e'], ONDA_A), dura: 6, planos: plano, retrato: .5,
      texto: 'A crista puxa a parede para cima. Pela terceira lei de Newton, a parede puxa a corda para baixo com a mesma força. O resultado é um pulso de cabeça para baixo. Isso se chama inversão de fase. Velocidade, largura e altura são as mesmas, porque a corda é a mesma. Só o lado trocou.',
      gancho: 'E se a ponta puder subir?', rotulos: [{ t: 'O pulso', em: 'p', d: 4, nota: 'Volta com o mesmo tamanho, do lado de baixo.' }, { t: 'Ponta fixa', em: 'e', d: 4, nota: 'Nunca sai do lugar, nem quando o pulso chega.' }] },
    { trilho: 'Ponta solta', quando: 'Com um anel na haste', onde: 'Num fim que desliza', titulo: ['Foi crista.', 'Voltou crista.'], tom: 'campo', lugar: volta(1, ['#2f4a3a', '#1c3024'], ONDA_D), dura: 6, planos: plano, retrato: .5,
      texto: 'Agora a corda termina num anel que desliza sem atrito. Quando o pulso chega, o anel sobe até o dobro da altura e desce, como se alguém sacudisse aquela ponta. Sai daí um pulso igual ao que chegou, do mesmo lado. Ponta livre não inverte a fase. É o par de casos que a prova adora trocar.',
      gancho: 'E se a corda continuar em outra?', rotulos: [{ t: 'O pulso', em: 'p', d: 4, nota: 'Volta em pé: sem inversão, com a mesma altura.' }, { t: 'O anel', em: 'e', d: 4, nota: 'Sobe o dobro, porque ali chegada e volta se somam.' }] },
    { trilho: 'Fina na grossa', quando: 'Ao cruzar o nó', onde: 'Na emenda das cordas', titulo: ['Uma parte passa.', 'Outra volta virada.'], tom: 'bancada', lugar: emenda(1, .5, ['#4c4038', '#30261f'], ['corda fina', 'corda grossa']), dura: 7, planos: plano, retrato: .5,
      texto: 'A grossa pesa quatro vezes mais por metro, e nela a onda anda à metade da velocidade. Para a fina, o nó é quase uma parede: parte do pulso volta invertida. A outra parte passa em pé, mais lenta e mais estreita. O que passa nunca inverte. Quem pode voltar virado é só o que reflete.',
      gancho: 'E no sentido contrário?', rotulos: [{ t: 'O nó', em: 'e', d: 4, nota: 'A tração é igual dos dois lados; o μ é que muda.' }, { t: 'O que volta', em: 'r', d: 4, nota: 'Virado para baixo: o meio à frente é mais pesado.' }, { t: 'O que passa', em: 't', d: 4, nota: 'Sempre em pé, e com metade da velocidade.' }] },
    { trilho: 'Grossa na fina', quando: 'Na mão contrária', onde: 'Na mesma emenda', titulo: ['Agora nada', 'se inverte.'], tom: 'aurora', lugar: emenda(.5, 1, ['#4a3448', '#2c1f2c'], ['corda grossa', 'corda fina']), dura: 7, planos: plano, retrato: .5,
      texto: 'Vindo da grossa, a fina quase não segura o nó: é parecido com a ponta solta. O pulso que volta fica em pé, e o que passa também, mais rápido, mais largo e até mais alto. Mais alto não é mais energia: a corda fina é leve. A frequência é igual dos dois lados, porque o nó é um só.',
      gancho: '', rotulos: [{ t: 'O que volta', em: 'r', d: 4, nota: 'Em pé, sem inverter: o meio à frente é mais leve.' }, { t: 'O que passa', em: 't', d: 4, nota: 'Corre o dobro e se estica no mesmo tanto.' }],
      previsao: { pergunta: 'Quando o pulso refletido se inverte?', opcoes: ['ao encontrar um meio mais pesado', 'ao encontrar um meio mais leve'], certa: 0, porque: 'O mais pesado age como parede; o mais leve, como ponta solta.' } },
  ],
  fecho: 'Na corda, v = √(T/μ). Ponta presa ou corda mais pesada: volta invertido. Ponta solta ou corda mais leve: volta em pé. O que passa nunca inverte.',
};
