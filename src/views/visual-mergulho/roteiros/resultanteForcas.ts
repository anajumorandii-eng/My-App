import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { corpo, placar, RES, vetor, volta } from '../pecasMecanica';
import { ALTO, caixote, CORDA, MADEIRA, PESO, TRACAO, ATRITO, NORMAL } from '../pecasForca';

const { sin, min, max } = Math, Y = -2.7;

/** Uma força de 10 ou duas que somam 10: os dois caixotes andam lado a lado. */
const gemeos: Lugar = v => {
  chao(v, Y, '#5a4a3e', '#382c24'); const po = poeira(v, 120, '#ffe8c8', .018), y = [Y + 1.55, Y], z = -.2, w = .95; v.malha(new THREE.BoxGeometry(5.4, .09, 1.2, 30, 1, 8), MADEIRA, { em: [6.0, y[0] - .045, z] }); v.muitas(new THREE.BoxGeometry(.12, 1.46, 1.0), { ...MADEIRA, cor: '#8a6038' }, 2, (i, o) => o.position.set(3.5 + i * 5, Y + .73, z)); const A = y.map(q => caixote(v, w, [0, q, z])), a = vetor(v, TRACAO, .045), b = vetor(v, TRACAO, .045), c = vetor(v, TRACAO, .045), R = [vetor(v, RES, .055), vetor(v, RES, .055)], L = pontilhado(v, 1, 16, .016, { cor: '#ffffff' }); let x = 4;
  letreiros(v, [['30 N', 7.5, y[1] + .8, .75], ['20 N', 4.15, y[1] + .8, .75]], .22, TRACAO, {}, 3); v.ponto('um', () => v3(x + .95, y[0] + .32, .5)); v.ponto('dois', () => v3(x, y[1] + .55, .5)); return t => { po(t); const u = volta(t, 8, .12); x = 4.55 + 2.3 * u * u; A.forEach((g, i) => { g.position.x = x; R[i](v3(x - .24, y[i] + ALTO * w + .2, .3), v3(.48, 0, 0)); }); a(v3(x + w / 2, y[0] + .32, .3), v3(.48, 0, 0)); b(v3(x + w / 2, y[1] + .32, .3), v3(1.0, 0, 0)); c(v3(x - w / 2, y[1] + .32, .3), v3(-.67, 0, 0)); L(0, v3(x + w / 2, y[0], .42), v3(x + w / 2, y[1], .42)); };
};
/** Três forças viram duas somas, e as duas somas viram uma seta. */
const componentes: Lugar = v => {
  chao(v, Y, '#3a4658', '#242e3e'); const po = poeira(v, 140, '#cfe0ff', .018), O = v3(5.7, -1.55, 0), k = .036; v.malha(bola(.17, 40), { cor: '#d8dee8', contorno: .5, lustro: 1.4, relevo: .02 }, { em: [O.x, O.y, 0] }); const F = [[40, 30], [-20, 0], [0, -15]] as const, V = F.map(() => vetor(v, TRACAO, .045)), X = vetor(v, ATRITO, .035), Z = vetor(v, ATRITO, .035), S = vetor(v, RES, .06), L = pontilhado(v, 2, 10, .02, { cor: '#ffffff' }), eixo = pontilhado(v, 2, 30, .01, { cor: '#8aa4c8' }), P = placar(v, ['50 N, 20 N e 15 N', 'em x: 40 − 20 = 20 N', 'em y: 30 − 15 = 15 N', 'R = √(20² + 15²) = 25 N'], .27, '#ffffff', 10); eixo(0, v3(3.7, O.y, -.02), v3(8.2, O.y, -.02)); eixo(1, v3(O.x, -2.65, -.02), v3(O.x, -.1, -.02)); let e = 0;
  v.ponto('f1', () => O.clone().add(v3(1.5, 1.05, 0))); v.ponto('r', () => O.clone().add(v3(20 * k + .55, 15 * k - .5, 0))); v.ponto('f2', () => O.clone().add(v3(-.75, 0, 0))); return t => { po(t); const u = volta(t, 11, .25) * 4; e = min(3, Math.floor(u)); const s = (i: number) => min(1, max(0, u - i) * 2); V.forEach((f, i) => f(O.clone().setZ(.03 * i), v3(F[i][0] * k, F[i][1] * k, 0))); X(O.clone().setZ(.12), v3(20 * k * s(1), 0, 0)); Z(O.clone().setZ(.12), v3(0, 15 * k * s(2), 0)); S(O.clone().setZ(.16), v3(20 * k, 15 * k, 0).multiplyScalar(s(3))); const q = O.clone().add(v3(20 * k, 15 * k, .12)); L(0, O.clone().add(v3(20 * k, 0, .12)), q, s(3)); L(1, O.clone().add(v3(0, 15 * k, .12)), q, s(3)); P(e, v3(6.0, .22, 0)); };
};
/** Duas cordas e o peso: postas em fila, as três setas fecham um triângulo. */
const suspenso: Lugar = v => {
  chao(v, Y - .2, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), g = v.grupoVazio(); g.add(caixote(v, 1.0, [0, -ALTO - .3, 0])); v.malha(new THREE.BoxGeometry(3.2, .16, .5, 30, 1, 4), MADEIRA, { em: [5.05, .3, 0] }); const c = v.fibras(5, CORDA, .024, 10), N = v3(5.05, -1.1, 0), a = v3(5.05 - 1.33, .22, 0), b = v3(5.05 + 1.33, .22, 0), T = [vetor(v, TRACAO, .045), vetor(v, TRACAO, .045), vetor(v, PESO, .045)], Q = [vetor(v, TRACAO, .045), vetor(v, TRACAO, .045), vetor(v, PESO, .045)], k = .95; letreiros(v, [['P', 7.25, -1.55, 0], ['T₁', 7.9, -1.0, 0], ['T₂', 7.95, -2.0, 0]], .25, '#ffffff', {}, 2);
  v.ponto('no', () => N.clone()); v.ponto('t1', () => N.clone().lerp(a, .62)); v.ponto('tri', () => v3(7.45, -.75, 0)); return t => { po(t); const s = .015 * sin(t * 1.1), n = N.clone().add(v3(s, 0, 0)); g.position.copy(n); c.por(0, n, a, 0); c.por(1, n, b, 0); c.por(2, n, n.clone().add(v3(0, -.3, 0)), 0); c.por(3, n.clone().add(v3(0, -.3, 0)), n.clone().add(v3(-.42, -.32, .2)), 0); c.por(4, n.clone().add(v3(0, -.3, 0)), n.clone().add(v3(.42, -.32, .2)), 0); c.pronto(); const h = k / 2, l = h, e1 = v3(-l, h, 0), e2 = v3(l, h, 0); T[0](n.clone().setZ(.1), e1); T[1](n.clone().setZ(.1), e2); T[2](v3(n.x, n.y - .55, .55), v3(0, -k, 0)); const o = v3(7.45, -1.05, 0); Q[2](o, v3(0, -k, 0)); Q[1](o.clone().add(v3(0, -k, 0)), e2); Q[0](o.clone().add(v3(l, -k + h, 0)), e1); };
};
/** Quatro forças em pares: velocidade constante também é equilíbrio. */
const cruzeiro: Lugar = v => {
  const po = poeira(v, 200, '#ffffff', .03), A = corpo(v, 'aviao', 3.1, [5.75, -1.75, 0], {}, .2), V = [NORMAL, PESO, TRACAO, ATRITO].map(c => vetor(v, c, .05)), n = 16, f = v.fibras(n, { cor: '#ffffff', luz: .6, contorno: 0, relevo: 0, opaco: .4 }, .012, 6), q = Array.from({ length: n }, () => v3(v.entre(0, 6), v.entre(-3.2, .6), v.entre(-2.5, -.5))); v.ponto('s', () => v3(5.75, A.position.y + 1.35, .3)); v.ponto('p', () => v3(5.95, A.position.y - .85, .3)); v.ponto('e', () => v3(7.75, A.position.y + .4, .3)); v.ponto('r', () => v3(3.95, A.position.y + .4, .3));
  return t => { po(t); const y = -1.75 + .04 * sin(t * .7); A.position.y = y; const m = y + .42; V[0](v3(5.75, m + .2, .3), v3(0, .85, 0)); V[1](v3(5.75, m - .3, .3), v3(0, -.85, 0)); V[2](v3(7.1, m, .3), v3(.75, 0, 0)); V[3](v3(4.6, m, .3), v3(-.75, 0, 0)); q.forEach((p, i) => { const x = 9.5 - ((p.x + t * 2.2) % 7); f.por(i, v3(x, p.y, p.z), v3(x + .7, p.y, p.z), 0); }); f.pronto(); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const resultanteForcas: Mergulho = {
  id: 'summary-fisica-resultante-de-um-sistema-de-forcas', materia: 'fisica', orgaos: ['caixa', 'aviao'], nome: 'Muitas forças, uma resposta',
  atos: [
    { trilho: 'O efeito líquido', quando: 'Com 10 N de resultante', onde: 'Em duas bancadas', titulo: ['Forças diferentes.', 'O mesmo movimento.'], tom: 'bancada', lugar: gemeos, dura: 9,
      texto: 'Em cima, uma única força de 10 N. Embaixo, 30 N para um lado e 20 para o outro. Os dois caixotes são iguais e andam juntos, sem que um passe o outro. O corpo não responde a cada força em separado: responde à soma vetorial de todas, a força resultante.',
      gancho: 'E quando elas não estão na mesma reta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Só 10 N', em: 'um', d: 4, nota: 'Uma força sozinha já é a própria resultante.' }, { t: '30 N contra 20 N', em: 'dois', d: 4, nota: 'A resultante também é 10 N, no sentido da maior.' }] },
    { trilho: 'O método', quando: 'Em quatro passos', onde: 'Num corpo com três forças', titulo: ['Separe em x e y.', 'Depois junte.'], tom: 'noite', lugar: componentes, dura: 12,
      texto: 'Decomponha cada força nos dois eixos. A de 50 N, a 37°, vale 40 em x e 30 em y. Em x sobram 40 − 20 = 20 N. Em y, 30 − 15 = 15 N. Agora são só duas setas em ângulo reto, e Pitágoras dá a resultante: √(20² + 15²) = 25 N. Funciona com três forças ou com trinta.',
      gancho: 'E se a soma der zero?', planos: plano, retrato: .8,
      rotulos: [{ t: '50 N a 37°', em: 'f1', d: 4, nota: 'A única inclinada: é a única que precisa ser decomposta.' }, { t: '20 N', em: 'f2', d: 4, nota: 'Já está no eixo x, então entra direto, com sinal negativo.' }, { t: 'Resultante', em: 'r', d: 4, nota: 'Substitui as três. Não é uma quarta força no corpo.' }],
      previsao: { pergunta: 'Um avião em linha reta, sempre a 800 km/h, tem resultante…', opcoes: ['para a frente', 'zero'], certa: 1, porque: 'Velocidade constante em linha reta é equilíbrio.' } },
    { trilho: 'Em repouso', quando: 'Com tudo parado', onde: 'Num caixote pendurado', titulo: ['As setas dão a volta', 'e se fecham.'], tom: 'aurora', lugar: suspenso, dura: 11,
      texto: 'O nó está parado, então as forças nele se anulam. Ponha as três setas em fila, a ponta de uma na origem da outra: elas fecham um triângulo e não sobra nada. Com as cordas a 45°, cada tração vale cerca de 70% do peso. Quanto mais deitada a corda, maior a tração.',
      gancho: 'E quem está em movimento?', planos: plano, retrato: .7,
      rotulos: [{ t: 'O nó', em: 'no', d: 4, nota: 'É dele que se faz o diagrama: três forças, soma zero.' }, { t: 'Triângulo fechado', em: 'tri', d: 4, nota: 'Se sobrasse um vão, ele seria a resultante.' }] },
    { trilho: 'Em cruzeiro', quando: 'A 800 km/h, sem mudar', onde: 'No meio de um voo', titulo: ['Veloz', 'e em equilíbrio.'], tom: 'ceu', lugar: cruzeiro, dura: 12,
      texto: 'Equilíbrio não é estar parado. É ter resultante nula. No voo de cruzeiro, a sustentação anula o peso e o empuxo do motor anula o arrasto do ar. Sem sobra de força, a velocidade não muda. O motor não serve para manter o movimento, e sim para compensar o ar.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sustentação', em: 's', d: 4, nota: 'O ar empurra as asas para cima, com módulo igual ao do peso.' }, { t: 'Peso', em: 'p', d: 4, nota: 'Continua agindo: equilíbrio não é ausência de força.' }, { t: 'Empuxo', em: 'e', d: 4, nota: 'Se passar do arrasto, o avião ganha velocidade.' }, { t: 'Arrasto', em: 'r', d: 4, nota: 'A resistência do ar, contrária ao movimento.' }] },
  ],
  fecho: 'Some as setas antes de tudo. Sobrou, acelera. Não sobrou, fica como está.',
};
