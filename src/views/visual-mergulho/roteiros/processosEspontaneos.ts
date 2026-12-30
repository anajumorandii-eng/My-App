import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { atomo, ELETRON, seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { daniell, fio, ION, lingote, METAL, type Metal, multimetro, polo, prego } from '../pecasEletro';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI } = Math, ciclo = (t: number, s: number) => (t % s) / s;

const daniel: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#24406a', '#0e1a34'); const po = poeira(v, 120, '#d0e4ff', .018), D = daniell(v, Y, [4.7, 7.2], 1.7), M = multimetro(v, 1.75, '1,10', { em: [5.95, Y + 3.2, -.3] }), [a, b] = D.topo, p = M.bornes.map(q => q.clone().add(v3(5.95, Y + 3.2, -.3)));
  const F = fio(v, [a, v3(a.x, a.y + .3, 0), v3(5.1, Y + 2.35, .15), p[0]], 8, {}, '#3a4250'), G = fio(v, [p[1], v3(6.8, Y + 2.35, .15), v3(b.x, b.y + .3, 0), b], 8); polo(v, false, .19, { em: [a.x - .42, a.y, .1] }); polo(v, true, .19, { em: [b.x + .42, b.y, .1] });
  v.ponto('zn', () => v3(a.x, Y + .95, .4)); v.ponto('cu', () => v3(b.x, Y + .95, .4)); v.ponto('ponte', () => v3(5.95, Y + 1.98, .15)); v.ponto('m', () => v3(6.35, Y + 3.7, 0)); return t => { po(t); D.passo(t); F.anda(t * .16); G.anda(t * .16); };
};

/** Os dois eletrodos lado a lado, em átomos: o do zinco perde camada, o do cobre ganha. */
const paredes: Lugar = v => {
  const po = poeira(v, 140, '#b8d4ff', .02), a = .5, monta = (x: number, s: 'Zn' | 'Cu') => { const P: THREE.Vector3[] = []; for (let i = 0; i < 2; i++) for (let y = 0; y < 8; y++) for (let z = -2; z < 3; z++) if (!(i === (s === 'Zn' ? 1 : 0) && s === 'Zn' && z > 0 && y % 3 === 1)) P.push(v3(x + (i - .5) * a * .9, -3 + y * a + (i % 2) * a * .5, z * a + (i % 2) * a * .5)); v.muitas(bola(.28, 24), atomo(s), P.length, (i, o) => o.position.copy(P[i])); };
  monta(4.35, 'Zn'); monta(8.0, 'Cu'); v.muitas(bola(.275, 22), atomo('Cu'), 8, (i, o) => o.position.set(7.42 - .06 * (i % 2), -2.8 + i * .47, .2 + .35 * ((i % 3) - 1))); v.malha(new THREE.PlaneGeometry(.05, 4.4), { cor: '#fff0c0', opaco: .3, soma: true, contorno: 0, relevo: 0 }, { em: [6.12, -1.2, -.6] });
  const Z = v.malha(bola(.28, 34), atomo('Zn')), Zi = v.malha(bola(.21, 34), { ...ION.Zn, luz: .4 }), C = v.malha(bola(.25, 34), ION.Cu), Cm = v.malha(bola(.275, 34), atomo('Cu')), zs = soltos(v, bola(.2, 22), ION.Zn, 8, () => v3(v.entre(5.05, 5.9), v.entre(-3, .5), v.entre(-1, .5)), 1, {}, .1), cs = soltos(v, bola(.24, 22), ION.Cu, 5, () => v3(v.entre(6.4, 7), v.entre(-3, .5), v.entre(-1, .5)), 1, {}, .1), F = fio(v, [v3(4.35, .85, 0), v3(4.6, 1.5, 0), v3(6.1, 1.72, 0), v3(7.75, 1.5, 0), v3(8.0, .85, 0)], 12), E = [0, 1].map(() => v.malha(bola(.09, 24), ELETRON)), pz = v3(), pc = v3();
  v.ponto('zn', () => pz); v.ponto('cu', () => pc); v.ponto('e', () => F.c.getPointAt(.3)); v.ponto('li', () => v3(5.5, -2.3, .4));
  return t => { po(t); zs.passo(t); cs.passo(t); F.anda(t * .13); const u = ciclo(t + 1, 12), s = trecho(u, .15, .65), k = trecho(u, .1, .5), vira = s > .25, vz = k > .85; pz.set(4.86, -.75, .7).lerp(v3(5.65, -1.25, .75), suave(s)); pc.set(6.4, -.3, .7).lerp(v3(7.45, -.75, .75), suave(k)); Z.position.copy(pz); Zi.position.copy(pz); Z.scale.setScalar(vira ? .001 : 1); Zi.scale.setScalar(vira ? 1 : .001); C.position.copy(pc); Cm.position.copy(pc); C.scale.setScalar(vz ? .001 : 1); Cm.scale.setScalar(vz ? 1 : .001); E.forEach((e, i) => { const w = trecho(u, .2 + i * .05, .55 + i * .05); e.position.copy(pz).add(v3(cos(t * 3 + i * PI) * .34, sin(t * 3 + i * PI) * .34, .2)).lerp(v3(4.3, .75, .4), w); e.scale.setScalar(w > .97 ? .001 : 1); }); };
};

/** Prateleira dos potenciais: a altura de cada lingote é o E° de redução. */
const escada: Lugar = v => {
  const X = 5.9, y = (e: number) => -.95 + e * .98, po = poeira(v, 130, '#ffe8c8', .02), L: [Metal, string, number, string][] = [['Ag', 'Ag', .8, '+0,80 V'], ['Cu', 'Cu', .34, '+0,34 V'], ['Fe', 'Fe', -.44, '−0,44 V'], ['Zn', 'Zn', -.76, '−0,76 V'], ['Al', 'Al', -1.66, '−1,66 V'], ['Mg', 'Mg', -2.37, '−2,37 V']];
  L.forEach(([m, , e], i) => { const x = X + (i % 2 ? .56 : -.56); lingote(v, m, .92, { em: [x, y(e), 0], gira: [.18, .3, 0] }); }); v.malha(caixa(.07, 3.75, .07, .2, 24), { cor: '#e8d8b0', contorno: .5, borda: '#ffffff', lustro: .8, relevo: .02 }, { em: [X, y(-.8), -.25] }); v.muitas(new THREE.PlaneGeometry(2.6, .012), { cor: '#ffffff', luz: .6, opaco: .55, contorno: 0, relevo: 0 }, 1, (_, o) => o.position.set(X, y(0), -.2));
  letreiros(v, [...L.map(([, s, e, t], i) => [`${s}  ${t}`, X + (i % 2 ? 1.66 : -1.6), y(e), .1] as const), ['0 V: hidrogênio', X + 1.95, y(0) - .02, 0]], .235, '#ffffff', {}, 6.4); seta(v, v3(8.75, y(-.76), 0), v3(8.75, y(.34), 0), .035, '#6ad8ff'); letreiros(v, [['1,10 V', 8.75, y(.34) + .28, .1]], .32, '#8ae4ff', {}, 4);
  v.ponto('cu', () => v3(X + .62, y(.34) + .1, .35)); v.ponto('zn', () => v3(X + .62, y(-.76) + .1, .35)); v.ponto('mg', () => v3(X + .62, y(-2.37) + .1, .35)); return t => po(t);
};

const gota: Lugar = v => {
  const Y = -2.55; chao(v, Y, '#5a4030', '#2a1a12'); const po = poeira(v, 120, '#ffe0c0', .018); v.malha(caixa(5.2, .5, 2.4, .1, 60), { ...METAL.Fe, cor: '#8a909a', relevo: .035, grao: 5, luz: .04 }, { em: [5.85, Y + .25, 0] }); const X = 5.85, T = Y + .5; v.malha(new THREE.SphereGeometry(1.75, 80, 40, 0, PI * 2, 0, PI / 2), { cor: '#8ad4f8', opaco: .2, contorno: 1.3, borda: '#ffffff', lustro: 2.4, relevo: 0 }, { em: [X, T, 0], escala: [1, .62, .62], ordem: 10 });
  v.muitas(bola(1, 22), { cor: '#b85020', mancha: '#6a2408', manchas: .8, relevo: .5, grao: 8, contorno: .3, borda: '#ffb880', lustro: .2 }, 60, (_, o) => { const w = v.entre(0, PI * 2), r = v.entre(1.42, 1.85); o.position.set(X + cos(w) * r, T + .01, sin(w) * r * .62); const s = v.entre(.08, .2); o.scale.set(s * 1.4, s * .5, s); }); v.malha(new THREE.CircleGeometry(.42, 50).rotateX(-PI / 2), { cor: '#2a2c32', mancha: '#101216', manchas: .8, relevo: .6, grao: 6, contorno: .2, lustro: .4 }, { em: [X, T + .012, .1], escala: [1, 1, .6] });
  const fe = soltos(v, bola(.1, 22), { ...atomo('Fe'), luz: .2 }, 9, () => v3(0, 0, 0), 1, { ordem: 6 }, .03), o2 = soltos(v, bola(.1, 22), atomo('O'), 10, i => v3(X + (i % 2 ? 1 : -1) * v.entre(.75, 1.4), T + v.entre(.15, .45), v.entre(-.2, .5)), 1, { ordem: 6 }, .06), q = Array.from({ length: 9 }, () => [v.sorte(), v.entre(-1, 1)]), F = [1, -1].map(s => fio(v, [v3(X + s * .12, T - .06, .95), v3(X + s * .6, T - .3, 1.22), v3(X + s * 1.2, T - .3, 1.22), v3(X + s * 1.62, T - .04, .98)], 6, {}, '#8ad8ff', .028));
  letreiros(v, [['−', X, T + .42, .7], ['+', X - 1.62, T + .42, .7], ['+', X + 1.62, T + .42, .7]], .5, '#ffffff', {}, 1.5); v.ponto('a', () => v3(X, T + .06, .35)); v.ponto('c', () => v3(X + 1.5, T + .1, .55)); v.ponto('e', () => v3(X - .8, T - .26, 1.25)); v.ponto('g', () => v3(X - .5, T + 1, .3));
  return t => { po(t); o2.passo(t); F.forEach(f => f.anda(t * .14)); fe.passo(t, (i, e) => { const u = (q[i][0] + t * .06) % 1; e.set(X + q[i][1] * u * 1.25, T + .1 + .55 * sin(PI * u) * .8, .2 + .25 * u * cos(i)); return sin(PI * Math.min(1, u * 1.1)) + .1; }); };
};

/** A âncora no mar, com o bloco de zinco que se gasta no lugar dela. */
const ancora: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#2a6a80', '#123848'); const po = poeira(v, 220, '#d0f4ff', .02), A = v.grupoVazio({ em: [5.55, 0, -.2], gira: [-.12, -.3, -.22] }); criatura(v, 'ancora', 5.1, { pai: A }, { contorno: .4, borda: '#c8f0ff', lustro: .5 }); encosta(A, Y - .12);
  v.malha(caixa(.95, .5, .5, .2, 40), { ...METAL.Zn, relevo: .5, grao: 5, luz: .08 }, { em: [7.35, Y + .32, .65], gira: [0, .4, .06] }); const F = fio(v, [v3(7.05, Y + .55, .65), v3(6.75, Y + 1.0, .6), v3(6.2, Y + 1.05, .45), v3(5.72, Y + .85, .15)], 8, {}, '#3a4a58', .05), zi = soltos(v, bola(.085, 20), { ...ION.Zn, luz: .4 }, 16, () => v3(7.35, Y + .5, .75), 1, { ordem: 7 }, .04), q = Array.from({ length: 16 }, () => [v.sorte(), v.entre(-.5, .7), v.entre(-.2, .5)]);
  v.muitas(bola(1, 18), { cor: '#4a7a70', mancha: '#24483e', manchas: .7, relevo: .4, grao: 4, contorno: .3, lustro: .2 }, 26, (_, o) => { o.position.set(v.entre(0, 12), Y, v.entre(-5, 2)); const s = v.entre(.06, .3); o.scale.set(s * 1.4, s * .7, s); }); v.ponto('fe', () => v3(5.35, Y + 2.0, .1)); v.ponto('zn', () => v3(7.35, Y + .58, .9)); v.ponto('e', () => F.c.getPointAt(.55)); return t => { po(t); F.anda(t * .15); zi.passo(t, (i, e) => { const u = (q[i][0] + t * .05) % 1; e.x += q[i][1] * u; e.y += u * 1.2; e.z += q[i][2] * u; return Math.min(1, u * 8, (1 - u) * 4); }); };
};

/** Dois pregos riscados: com zinco por cima e com cromo por cima. */
const riscado: Lugar = v => {
  const Y = -2.7; chao(v, Y, '#33405a', '#141a2a'); const po = poeira(v, 120, '#d8e4ff', .018), X = 5.8, yA = -.45, yB = -2.0, casca = (y: number, zn: boolean) => { prego(v, 4, false, { em: [X, y, 0], gira: [0, .1, 0] }, { cor: zn ? '#b8c4dc' : '#ffffff', lustro: zn ? 1.1 : 2.2 }); v.malha(new THREE.CylinderGeometry(.152, .152, .62, 50).rotateZ(PI / 2), zn ? { ...METAL.Fe, luz: .05 } : { cor: '#c05a24', mancha: '#6a2408', manchas: .9, relevo: .5, grao: 9, contorno: .3, borda: '#ffb880', lustro: .2 }, { em: [X + .1, y, 0], gira: [0, .1, 0] }); }; casca(yA, true); casca(yB, false);
  v.muitas(bola(1, 20), { cor: '#b85020', mancha: '#6a2408', manchas: .8, relevo: .5, grao: 8, contorno: .3, borda: '#ffb880', lustro: .2 }, 34, (_, o) => { const w = v.entre(0, PI * 2); o.position.set(X + .1 + v.entre(-.42, .42), yB + cos(w) * .16, sin(w) * .16); const s = v.entre(.03, .08); o.scale.set(s * 1.4, s, s); }); const E = [[yA, 1], [yB, -1]].map(([y, s]) => ({ s, m: soltos(v, bola(.05, 18), ELETRON, 10, () => v3(0, y, .26), 1, { ordem: 7 }, .015) })), q = Array.from({ length: 10 }, () => v.sorte());
  letreiros(v, [['zinco por cima', X, yA - .42, 0], ['cromo por cima', X, yB - .42, 0]], .27, '#ffffff', {}, 7); v.ponto('z', () => v3(X - 1.1, yA + .1, .2)); v.ponto('r1', () => v3(X + .1, yA, .2)); v.ponto('r2', () => v3(X + .1, yB, .22)); return t => { po(t); E.forEach(({ s, m }) => m.passo(t, (i, e) => { const u = (q[i] + t * .1) % 1, w = s > 0 ? 1 - u : u, l = i % 2 ? 1 : -1; e.x = X + .1 + l * (.28 + w * 1.1); return Math.min(1, u * 8, (1 - u) * 8); })); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const processosEspontaneos: Mergulho = {
  id: 'summary-quimica-eletroquimica-de-processos-espontaneos', materia: 'quimica', orgaos: ['vidraria', 'multimetro', 'lingote', 'ancora', 'pregos'], nome: 'Quem se sacrifica pelo ferro',
  atos: [
    { trilho: 'Daniell', quando: 'Com os fios ligados', onde: 'Na pilha de zinco e cobre', titulo: ['O visor marca', '1,10 volt.'], tom: 'agua', lugar: daniel, dura: 12,
      texto: 'A pilha de Daniell tem zinco em solução de Zn²⁺ e cobre em solução de Cu²⁺. O zinco oxida e o cobre reduz. Os elétrons vão pelo fio, e a ponte salina fecha o circuito com íons: negativos para o lado do zinco, positivos para o lado do cobre.',
      gancho: 'O que se vê bem de perto?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zinco: ânodo (−)', em: 'zn', d: 4, nota: 'Oxida: Zn → Zn²⁺ + 2 e⁻. A lâmina perde massa.' }, { t: 'Cobre: cátodo (+)', em: 'cu', d: 4, nota: 'Reduz: Cu²⁺ + 2 e⁻ → Cu. A lâmina ganha massa.' }, { t: 'Ponte salina', em: 'ponte', d: 4, nota: 'Só íons passam por ela. Sem a ponte, a pilha para.' }, { t: '1,10 V', em: 'm', d: 4, nota: 'Diferença entre os potenciais: 0,34 − (−0,76).' }] },
    { trilho: 'Nas lâminas', quando: 'Átomo por átomo', onde: 'Nos dois eletrodos', titulo: ['Uma parede se desfaz,', 'a outra engrossa.'], tom: 'nucleo', lugar: paredes, dura: 12,
      texto: 'À esquerda, um átomo de zinco solta dois elétrons no metal e sai para a água como Zn²⁺. À direita, um Cu²⁺ encosta na lâmina, recebe dois elétrons que chegaram pelo fio e vira átomo de cobre. É o mesmo par de elétrons, em dois lugares.',
      gancho: 'Quem decide quem oxida?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zinco saindo', em: 'zn', d: 4, nota: 'Vira íon e deixa os elétrons para trás, no metal.' }, { t: 'Cobre chegando', em: 'cu', d: 4, nota: 'Recebe os elétrons e passa a fazer parte da lâmina.' }, { t: 'Pelo fio', em: 'e', d: 4, nota: 'Elétrons não nadam na solução: só andam no metal.' }] },
    { trilho: 'Potenciais', quando: 'Na mesma régua', onde: 'Na tabela de redução', titulo: ['Quem está mais alto', 'ganha os elétrons.'], tom: 'torax', lugar: escada, dura: 12,
      texto: 'O potencial de redução mede a tendência a ganhar elétrons. Entre dois metais, o mais alto reduz e é o cátodo. O mais baixo oxida e é o ânodo. A tensão da pilha é cátodo menos ânodo: 0,34 − (−0,76) = 1,10 V. Se der positivo, é espontânea.',
      gancho: 'E o ferro, no meio da régua?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cobre', em: 'cu', d: 4, nota: 'Mais alto que o zinco: nesta dupla, ele é o cátodo.' }, { t: 'Zinco', em: 'zn', d: 4, nota: 'Mais baixo que o ferro e o cobre: oxida antes dos dois.' }, { t: 'Magnésio', em: 'mg', d: 4, nota: 'Lá embaixo: perde elétrons com muita facilidade.' }],
      previsao: { pergunta: 'Numa pilha de prata e cobre, quem é o ânodo?', opcoes: ['A prata', 'O cobre'], certa: 1, porque: 'O cobre tem o menor potencial (+0,34 V contra +0,80 V): ele oxida.' } },
    { trilho: 'Corrosão', quando: 'Com uma gota parada', onde: 'Numa chapa de ferro', titulo: ['A ferrugem é uma pilha', 'que ninguém montou.'], tom: 'torax', lugar: gota, dura: 12,
      texto: 'Embaixo da gota, onde falta oxigênio, o ferro oxida e abre um buraco: é o ânodo. Os elétrons andam pela chapa até a borda, onde o oxigênio do ar entra na água e reduz: é o cátodo. No caminho, os íons de ferro viram ferrugem. Sal na água acelera tudo.',
      gancho: 'Dá para enganar essa pilha?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ânodo', em: 'a', d: 4, nota: 'Fe → Fe²⁺ + 2 e⁻. É no meio que o metal some.' }, { t: 'Cátodo', em: 'c', d: 4, nota: 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻, onde há mais ar.' }, { t: 'Elétrons', em: 'e', d: 4, nota: 'O fio desta pilha é a própria chapa de ferro.' }, { t: 'Gota', em: 'g', d: 4, nota: 'A água com íons faz o papel da ponte salina.' }] },
    { trilho: 'Sacrifício', quando: 'Meses debaixo d’água', onde: 'No fundo do mar', titulo: ['O zinco se gasta', 'para o ferro ficar.'], tom: 'profundo', lugar: ancora, dura: 12,
      texto: 'Um bloco de zinco foi ligado à peça de ferro. Como tem potencial menor, é o zinco que oxida, e seus elétrons chegam ao ferro. O ferro vira cátodo e não perde átomos. É o ânodo de sacrifício, usado em cascos, plataformas e tubulações: gasta e é trocado.',
      gancho: 'E numa peça pequena?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ferro: cátodo', em: 'fe', d: 4, nota: 'A ferrugem antiga fica, mas a corrosão quase para.' }, { t: 'Bloco de zinco', em: 'zn', d: 4, nota: 'Ânodo de sacrifício. Em dutos enterrados usa-se magnésio.' }, { t: 'Elétrons', em: 'e', d: 4, nota: 'Vão do zinco para o ferro. Sem contato, não há proteção.' }] },
    { trilho: 'O risco', quando: 'Depois do arranhão', onde: 'Em dois pregos revestidos', titulo: ['Arranhou os dois.', 'Só um enferruja.'], tom: 'bancada', lugar: riscado, dura: 12,
      texto: 'No prego de cima, galvanizado, o ferro apareceu no risco, mas o zinco em volta oxida primeiro e continua protegendo. No de baixo, cromado, a camada resiste mais que o ferro. Quando ela abre, é o ferro que vira ânodo, e a ferrugem anda mais depressa ali.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Camada de zinco', em: 'z', d: 4, nota: 'Galvanizar é cobrir o ferro com uma camada de zinco.' }, { t: 'Risco protegido', em: 'r1', d: 4, nota: 'Os elétrons do zinco chegam ao ferro exposto.' }, { t: 'Risco enferrujado', em: 'r2', d: 4, nota: 'O ferro entrega elétrons à camada: ele é que se gasta.' }],
      previsao: { pergunta: 'Mesmo riscado, o ferro fica protegido se a camada for de…', opcoes: ['cromo', 'zinco'], certa: 1, porque: 'O zinco tem potencial menor que o do ferro e oxida no lugar dele.' } },
  ],
  fecho: 'O menor potencial de redução oxida. Por isso o zinco se gasta no lugar do ferro.',
};
