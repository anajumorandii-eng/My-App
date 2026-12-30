import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { atomo, chama, ELETRON, seta } from '../pecasQuimica';
import { letreiros, reacao } from '../pecasMedida';
import { enche, fundoDe, lente, noCilindro, raioDe, soltos, vidraria } from '../pecasLaboratorio';
import { ION, lamina, METAL, prego, SULFATO_CU } from '../pecasEletro';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI } = Math, ciclo = (t: number, s: number) => (t % s) / s;

const mergulha: Lugar = v => {
  const Y = -2.85, X = 5.75, H = 2.9, N = 2; chao(v, Y, '#1e3a6a', '#0c1a38'); const po = poeira(v, 120, '#d0e4ff', .018), R = raioDe('bequer', H, N), f = fundoDe('bequer', H); vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, N, SULFATO_CU, { em: [X, Y, 0] });
  const L = v.grupoVazio({ em: [X, Y + f + .05, 0], gira: [0, .4, -.09] }); lamina(v, 'Zn', .8, 3.1, { pai: L }); const cobre = v.malha(caixa(.86, 1.66, .16, .35, 40).translate(0, .95, 0), METAL.crosta, { pai: L }); v.muitas(bola(1, 14), { ...METAL.crosta, relevo: .3 }, 420, (_, o, c) => { const lado = v.sorte() < .5 ? 1 : -1; o.position.set(v.entre(-.42, .42), v.entre(.12, 1.78), lado * v.entre(.05, .1)); o.scale.setScalar(v.entre(.025, .075)); c.setScalar(v.entre(.75, 1.15)); }, { pai: L });
  const cai = soltos(v, bola(.05, 12), METAL.crosta, 26, () => v3(v.entre(-.5, .5), 0, v.entre(-.3, .35)), i => .4 + .5 * (i % 3) / 2, { em: [X, Y, 0], ordem: 4 }, .02), q = Array.from({ length: 26 }, () => v.sorte()), cu = soltos(v, bola(.055, 16), ION.Cu, 34, () => noCilindro(v, R * .88, f + .1, N - .1), 1, { em: [X, Y, 0], ordem: 7 }, .09), zn = soltos(v, bola(.055, 16), ION.Zn, 16, () => noCilindro(v, R * .7, f + .1, N - .1), 1, { em: [X, Y, 0], ordem: 7 }, .09);
  v.ponto('zn', () => v3(X + .3, Y + 2.7, .25)); v.ponto('cu', () => v3(X + .1, Y + 1.15, .5)); v.ponto('azul', () => v3(X - .75, Y + 1.5, .5)); return t => { po(t); cu.passo(t); zn.passo(t); cai.passo(t, (i, e) => { const u = (q[i] + t * .05) % 1; e.y = f + .06 + (1 - u) * 1.1; return Math.min(1, (1 - u) * 5 + .5); }); cobre.scale.x = 1 + .015 * sin(t); };
};

/** De perto: a parede é o zinco, e cada cobre que chega leva dois elétrons. */
const troca: Lugar = v => {
  const X = 4.95, po = poeira(v, 140, '#a8d0ff', .02), a = .58, P: THREE.Vector3[] = []; for (let x = 0; x < 2; x++) for (let y = -4; y < 4; y++) for (let z = -3; z < 4; z++) P.push(v3(X - x * a * .86, y * a - .8 + (x % 2) * a * .5, z * a + (x % 2) * a * .5)); const fora = v3(X, -.8, 0), dentro = P.filter(q => q.distanceTo(fora) > .1); v.muitas(bola(.33, 26), atomo('Zn'), dentro.length, (i, o) => o.position.copy(dentro[i]));
  v.muitas(bola(.3, 24), atomo('Cu'), 9, (i, o) => o.position.set(X + .55 + .05 * (i % 2), [.8, .3, .55, -2.3, -2.75, -1.95, -2.6, 1.05, -2.2][i], [.2, .4, -.35, .3, -.2, -.3, .75, .7, .8][i])); const soltosCu = soltos(v, bola(.27, 22), ION.Cu, 12, () => v3(v.entre(6.7, 9), v.entre(-3.2, .7), v.entre(-2.2, .4)), 1, {}, .12), Z = v.malha(bola(.33, 40), atomo('Zn')), Zi = v.malha(bola(.25, 40), { ...ION.Zn, luz: .4 }), C = v.malha(bola(.3, 40), ION.Cu), Cm = v.malha(bola(.31, 40), atomo('Cu')), E = [0, 1].map(() => v.malha(bola(.12, 30), ELETRON)), pc = v3(), pz = v3();
  v.ponto('zn', () => pz); v.ponto('cu', () => pc); v.ponto('e', E[0]);
  return t => {
    po(t); soltosCu.passo(t); const u = ciclo(t + 10.7, 13), chega = trecho(u, 0, .3), passa = trecho(u, .34, .58), sai = trecho(u, .62, .95);
    pc.set(8.4 - 2.2 * chega, -.65 + .1 * sin(t), .55); if (sai > 0) pc.lerp(v3(X + .62, -.15, .6), suave(sai)); pz.copy(fora).lerp(v3(7.7, -2.5, .7), sai); Z.position.copy(pz); Zi.position.copy(pz); C.position.copy(pc); Cm.position.copy(pc);
    const p = passa > .5 ? 1 : 0; Z.scale.setScalar(p ? .001 : 1); Zi.scale.setScalar(p ? 1 : .001); C.scale.setScalar(p ? .001 : 1); Cm.scale.setScalar(p ? 1 : .001);
    E.forEach((e, i) => { const w = trecho(passa, i * .18, .8 + i * .2), q = t * 2.4 + i * PI, r = .47; e.position.copy(pz).add(v3(cos(q) * r * .7 + .25, sin(q) * r, .35)).lerp(v3(pc.x + cos(q) * r, pc.y + sin(q) * r, pc.z + .25), w); e.position.y += .5 * sin(PI * w); });
  };
};

/** Régua do Nox: quem perde elétrons sobe, quem ganha desce. */
const regua: Lugar = v => {
  const X = 5.85, y = (n: number) => -1.95 + n * .84, po = poeira(v, 130, '#ffe0c8', .02), T: OpcoesDoTecido = { cor: '#f0e2c4', mancha: '#d2bc90', manchas: .4, relevo: .05, grao: 8, contorno: .4, borda: '#ffffff', lustro: .5 };
  v.malha(caixa(.56, 3.5, .14, .12, 40), T, { em: [X, y(.75), -.1] }); v.muitas(caixa(1, .028, .04, .3, 4), { cor: '#4a3420', contorno: 0, relevo: 0 }, 17, (i, o) => { o.position.set(X - (i % 4 ? .06 : 0), y(-1 + i * .25), .07); o.scale.setX(i % 4 ? .12 : .24); });
  letreiros(v, [-1, 0, 1, 2].map(n => [n > 0 ? `+${n}` : n < 0 ? '−1' : '0', X, y(n) + .2, .09] as const), .3, '#5a2c12', {}, 2); v.muitas(new THREE.PlaneGeometry(1.25, .012), { cor: '#ffffff', luz: .5, opaco: .5, contorno: 0, relevo: 0 }, 8, (i, o) => o.position.set(X + (i % 2 ? 1 : -1) * .98, y(Math.floor(i / 2) - 1), -.05));
  const Z = v.malha(bola(.42, 60), atomo('Zn')), C = v.malha(bola(.42, 60), atomo('Cu')), E = [0, 1].map(() => v.malha(bola(.11, 26), ELETRON)), a = v3(), b = v3(); letreiros(v, [['zinco', X - 1.25, y(2) + .68, 0], ['cobre', X + 1.25, y(2) + .68, 0]], .27, '#ffffff', {}, 4);
  seta(v, v3(X - 1.98, y(.2), 0), v3(X - 1.98, y(1.8), 0), .035, '#ff9a5a'); seta(v, v3(X + 1.98, y(1.8), 0), v3(X + 1.98, y(.2), 0), .035, '#6ad0ff'); v.ponto('zn', () => a); v.ponto('cu', () => b); v.ponto('e', E[0]);
  return t => { po(t); const u = ciclo(t + 1.4, 12), k = trecho(u, .18, .72) * (1 - trecho(u, .94, 1)); a.set(X - 1.25, y(2 * k), 0); b.set(X + 1.25, y(2 - 2 * k), 0); Z.position.copy(a); C.position.copy(b); E.forEach((e, i) => { const w = trecho(k, i * .25, .75 + i * .25), q = t * 2 + i * PI; e.position.copy(a).add(v3(cos(q) * .58, sin(q) * .5, .3)).lerp(v3(b.x + cos(q) * .58, b.y + sin(q) * .5, .3), w); e.position.z += .6 * sin(PI * w); }); };
};

const ferrugem: Lugar = v => {
  const Y = -2.7; chao(v, Y, '#5a3a28', '#2a1810'); const po = poeira(v, 120, '#ffd8b8', .018); prego(v, 4, false, { em: [5.75, Y + .27, -.85], gira: [0, .12, 0] }); prego(v, 4, true, { em: [5.75, Y + .27, .35], gira: [.6, .06, 0] });
  v.muitas(bola(1, 18), { cor: '#d8f0ff', opaco: .3, contorno: 1.3, borda: '#ffffff', lustro: 2.4, relevo: 0 }, 30, (i, o) => { o.position.set(v.entre(4, 7.4), Y + (i < 9 ? .5 : .02), i < 9 ? .35 + v.entre(-.1, .14) : v.entre(-.2, 1.3)); const s = v.entre(.05, .13); o.scale.set(s * 1.3, s * .6, s * 1.3); }, { ordem: 8 });
  const C = v3(6.55, -.35, .1), R = 1.02; lente(v, C, R, v3(5.9, Y + .42, .4)); const fe = [[-.45, -.38, 0], [.12, -.5, .1], [.6, -.3, -.1], [-.2, -.05, -.35]].map(q => v3(...(q as [number, number, number])).add(C)), o = [[-.2, -.22, .4], [.42, -.05, .32], [-.62, .02, .1], [.15, .1, -.1], [.02, -.75, .3], [.78, .12, 0]].map(q => v3(...(q as [number, number, number])).add(C)); v.muitas(bola(.24, 30), atomo('Fe'), 4, (i, x) => x.position.copy(fe[i]), { ordem: 5 }); v.muitas(bola(.19, 30), atomo('O'), 6, (i, x) => x.position.copy(o[i]), { ordem: 5 });
  const e = soltos(v, bola(.05, 16), ELETRON, 9, i => fe[i % 4].clone().lerp(o[i % 6], .5), 1, { ordem: 9 }, .09); v.ponto('aco', () => v3(5, Y + .5, -.8)); v.ponto('fer', () => v3(4.6, Y + .5, .5)); v.ponto('fe', () => fe[0]); v.ponto('o', () => o[1]); return t => { po(t); e.passo(t * 2); };
};

/** O mesmo carbono: −4 no gás de cozinha encanado, +4 na fumaça. */
const queima: Lugar = v => {
  const X = 5.85, po = poeira(v, 120, '#ffd8a8', .02), r = reacao(v, [['CH4', -1.15, .35], ['O2', .95, .85, 0, .5], ['O2', 1.15, -.35, 0, -.4]], [['CO2', -1.0, .75, 0, .3], ['H2O', .85, .85, 0, .4], ['H2O', 1.1, -.45, 0, -.3]], { em: [X, -.3, .3], escala: .9 }); chama(v, .8, 1.9, { em: [X, -3.35, -.7] }); chama(v, .42, 1.2, { em: [X - .75, -3.3, -.8] }, '#ff9a3a'); chama(v, .42, 1.3, { em: [X + .75, -3.3, -.8] }, '#ff9a3a');
  letreiros(v, [['Nox do C: de −4 a +4', X - 1.05, -.5, .5]], .25, '#ffe08a', {}, 9); const C = r.onde.findIndex((_, i) => i === 0); v.ponto('c', () => v3(X + r.onde[C].x, r.onde[C].y * .9 - .3, .75)); v.ponto('o', () => v3(X + r.onde[5].x, r.onde[5].y * .9 - .3, .7)); v.ponto('fogo', () => v3(X, -2.35, 0)); return t => { po(t); const u = ciclo(t + 9, 12); r.move(trecho(u, .3, .55) * (1 - trecho(u, .92, 1)), t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const processosDeOxirreducao: Mergulho = {
  id: 'summary-quimica-processos-de-oxirreducao', materia: 'quimica', orgaos: ['vidraria', 'pregos'], nome: 'Quem perde, quem ganha',
  atos: [
    { trilho: 'O copo azul', quando: 'Alguns minutos depois', onde: 'Num copo de sulfato de cobre', titulo: ['O zinco entrou cinza', 'e está ganhando cobre.'], tom: 'agua', lugar: mergulha, dura: 12,
      texto: 'Uma lâmina de zinco foi mergulhada numa solução azul de sulfato de cobre. Sem ninguém tocar em nada, uma crosta avermelhada cresce sobre o metal e o azul vai clareando. Átomos de zinco estão indo para a água, e íons de cobre estão virando metal.',
      gancho: 'O que passa de um para o outro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Lâmina de zinco', em: 'zn', d: 4, nota: 'Vai afinando: seus átomos entram na solução como Zn²⁺.' }, { t: 'Cobre metálico', em: 'cu', d: 4, nota: 'É a crosta avermelhada. Parte dela se solta e vai ao fundo.' }, { t: 'Íons Cu²⁺', em: 'azul', d: 4, nota: 'Dão o azul. Quanto menos deles, mais clara a solução.' }] },
    { trilho: 'Dois elétrons', quando: 'Num encontro só', onde: 'Na superfície do metal', titulo: ['O zinco entrega,', 'o cobre recebe.'], tom: 'nucleo', lugar: troca, dura: 13,
      texto: 'Um Cu²⁺ encosta na lâmina e recebe dois elétrons de um átomo de zinco. O cobre vira átomo neutro e fica preso ali. O zinco vira Zn²⁺ e sai para a água. Perder elétrons é oxidar. Ganhar é reduzir. Um nunca acontece sem o outro.',
      gancho: 'Como marcar isso na conta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zinco oxida', em: 'zn', d: 4, nota: 'Zn → Zn²⁺ + 2 e⁻. O íon é menor que o átomo.' }, { t: 'Cobre reduz', em: 'cu', d: 4, nota: 'Cu²⁺ + 2 e⁻ → Cu. O íon some da água e vira metal.' }, { t: 'Dois elétrons', em: 'e', d: 4, nota: 'Saem dois, entram dois. Elétron não sobra nem falta.' }],
      previsao: { pergunta: 'O zinco virou Zn²⁺. Ele…', opcoes: ['oxidou', 'reduziu'], certa: 0, porque: 'Perdeu dois elétrons, e perder elétrons é oxidar.' } },
    { trilho: 'A régua do Nox', quando: 'Antes e depois', onde: 'Numa régua de cargas', titulo: ['Um sobe dois,', 'o outro desce dois.'], tom: 'torax', lugar: regua, dura: 12,
      texto: 'O número de oxidação, ou Nox, mostra quem mudou. O zinco sobe de 0 para +2: oxidou. O cobre desce de +2 para 0: reduziu. Quem oxida é o agente redutor, porque faz o outro reduzir. Quem reduz é o agente oxidante. O nome é do efeito no parceiro.',
      gancho: 'E fora do laboratório?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Agente redutor', em: 'zn', d: 4, nota: 'É o zinco: ele oxida e, com isso, reduz o cobre.' }, { t: 'Agente oxidante', em: 'cu', d: 4, nota: 'É o Cu²⁺: ele reduz e, com isso, oxida o zinco.' }, { t: 'Elétrons', em: 'e', d: 4, nota: 'São negativos: ganhar elétrons faz o Nox descer.' }],
      previsao: { pergunta: 'Nessa reação, o zinco é o agente…', opcoes: ['oxidante', 'redutor'], certa: 1, porque: 'Ele sofre oxidação e provoca a redução do cobre: é o redutor.' } },
    { trilho: 'Ferrugem', quando: 'Depois de semanas ao tempo', onde: 'Em dois pregos iguais', titulo: ['O ar úmido', 'leva os elétrons do ferro.'], tom: 'torax', lugar: ferrugem, dura: 12,
      texto: 'Os dois pregos saíram da mesma caixa. O da frente ficou molhado e em contato com o ar. Nele, o ferro passou de Nox 0 a +3, e o oxigênio, de 0 a −2. A ferrugem é óxido de ferro com água: solta em lascas e deixa metal novo exposto para continuar.',
      gancho: 'E quando a troca é bem rápida?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Prego seco', em: 'aco', d: 4, nota: 'Sem água, a troca de elétrons quase não anda.' }, { t: 'Prego molhado', em: 'fer', d: 4, nota: 'Água e oxigênio juntos: a ferrugem precisa dos dois.' }, { t: 'Ferro, +3', em: 'fe', d: 4, nota: 'Perdeu elétrons: oxidou. É o agente redutor.' }, { t: 'Oxigênio, −2', em: 'o', d: 4, nota: 'Ganhou elétrons: reduziu. É o agente oxidante.' }] },
    { trilho: 'Fogo', quando: 'Em frações de segundo', onde: 'Na chama do metano', titulo: ['Queimar também', 'é trocar elétrons.'], tom: 'torax', lugar: queima, dura: 12,
      texto: 'No metano, o carbono tem Nox −4. No gás carbônico, tem +4. Ele oxidou, e o oxigênio, que foi de 0 a −2, reduziu. A combustão é uma oxirredução rápida, com chama. A respiração celular faz a mesma troca com a glicose, aos poucos, sem fogo.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbono', em: 'c', d: 4, nota: 'De −4 no CH₄ a +4 no CO₂: são oito unidades de Nox.' }, { t: 'Oxigênio', em: 'o', d: 4, nota: 'De 0 no O₂ a −2 no CO₂ e na água: é o oxidante.' }, { t: 'Energia', em: 'fogo', d: 4, nota: 'Sai como calor e luz. Na célula, parte vai para o ATP.' }] },
  ],
  fecho: 'Quem perde elétrons oxida e é o redutor. Quem ganha reduz e é o oxidante. Sempre em par.',
};
