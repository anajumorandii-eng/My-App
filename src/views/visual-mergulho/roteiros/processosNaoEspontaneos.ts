import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { atomo, seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { enche, fundoDe, noCilindro, raioDe, soltos, vidraria } from '../pecasLaboratorio';
import { bolhas, daniell, fio, fonte, lamina, lampada, lingote, METAL, polo } from '../pecasEletro';
import { caixa } from '../pecasPlanta';

const { sin, PI } = Math, FUNDIDO: OpcoesDoTecido = { cor: '#ff8a2a', mancha: '#ffc860', manchas: .6, luz: .35, opaco: .5, contorno: .8, borda: '#ffe8a0', lustro: 1, relevo: .04 }, SALMOURA: OpcoesDoTecido = { cor: '#9ad8f0', opaco: .24, contorno: .9, borda: '#f0fcff', lustro: 1.4, relevo: 0 };

/** Cuba de eletrólise: dois eletrodos num béquer e a fonte em cima, empurrando. */
const cuba = (v: Parameters<Lugar>[0], Y: number, X: number, H: number, liq: OpcoesDoTecido, m: 'Fe' | 'C' = 'C') => {
  const N = H * .66, R = raioDe('bequer', H, N), f = fundoDe('bequer', H), d = R * .56; vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, N, liq, { em: [X, Y, 0] }); lamina(v, m, .3, H * 1.0, { em: [X - d, Y + f + .18, 0] }); lamina(v, 'C', .3, H * 1.0, { em: [X + d, Y + f + .18, 0] });
  const top = Y + f + .18 + H, F = fonte(v, 1.3, [X, top + .72, -.1]), a = fio(v, [F.borne[0], v3(X - d - .12, top + .3, .1), v3(X - d, top - .02, 0)], 5, {}, '#3a4250'), b = fio(v, [v3(X + d, top - .02, 0), v3(X + d + .12, top + .3, .1), F.borne[1]], 5); return { N, R, f, d, top, F, anda: (t: number) => { a.anda(t * .2); b.anda(t * .2); } };
};

const ignea: Lugar = v => {
  const Y = -2.95, X = 5.75, H = 2.35; chao(v, Y, '#4a2416', '#200e08'); const po = poeira(v, 120, '#ffd8a8', .018), C = cuba(v, Y, X, H, FUNDIDO, 'Fe'), c = (r: number) => () => { const q = noCilindro(v, C.R * r, C.f + .15, C.N - .15); return q; }; const na = soltos(v, bola(.1, 24), { ...atomo('Na'), luz: .15 }, 16, c(.86), 1, { em: [X, Y, 0], ordem: 7 }, .1), cl = soltos(v, bola(.14, 24), { ...atomo('Cl'), luz: .1 }, 16, c(.86), 1, { em: [X, Y, 0], ordem: 7 }, .1);
  v.muitas(bola(1, 26), { cor: '#f0f4fa', mancha: '#c0c8d4', manchas: .4, contorno: .5, borda: '#ffffff', lustro: 2.2, relevo: .02 }, 7, (i, o) => { o.position.set(X - C.d + [-.16, .16, 0, -.26, .25, -.08, .1][i], Y + C.N + .015, [.1, .06, .2, -.05, -.08, -.18, .3][i]); const s = [.12, .1, .13, .09, .09, .1, .08][i]; o.scale.set(s, s * .55, s); }, { ordem: 8 }); const B = bolhas(v, 26, '#d8f06a', () => v3(C.d + v.entre(-.17, .17), v.entre(C.f + .2, C.N - .4), v.entre(.04, .16)), C.N, { em: [X, Y, 0] }, .055);
  v.ponto('na', () => v3(X - C.d - .1, Y + C.N + .06, .25)); v.ponto('cl', () => v3(X + C.d, Y + 1.0, .3)); v.ponto('f', () => v3(X + .2, C.top + 1.0, .2)); v.ponto('ion', () => v3(X, Y + .6, .7)); return t => { po(t); na.passo(t, (_, e) => { e.x -= .12 * (1 + sin(t * .4)); return undefined; }); cl.passo(t, (_, e) => { e.x += .12 * (1 + sin(t * .4)); return undefined; }); B(t); C.anda(t); };
};

const lado: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2a3056', '#101428'); const po = poeira(v, 120, '#d8dcff', .018), D = daniell(v, Y, [4.15, 5.55], 1.12), l = lampada(v, .95, { em: [4.85, Y + 1.95, 0] }), [a, b] = D.topo, y = Y + 2.08, F = fio(v, [a, v3(a.x + .05, a.y + .42, 0), v3(4.72, y, 0)], 5), G = fio(v, [v3(4.98, y, 0), v3(b.x - .05, b.y + .42, 0), b], 5); const X = 7.55, C = cuba(v, Y, X, 1.5, SALMOURA);
  v.malha(caixa(.6, .07, .5, .2, 16), { cor: '#8a5a38', relevo: .1, contorno: .4 }, { em: [4.85, Y + 1.93, 0] }); polo(v, false, .17, { em: [a.x - .3, a.y + .1, .1] }); polo(v, true, .17, { em: [b.x + .3, b.y + .1, .1] }); polo(v, false, .17, { em: [X - C.d - .36, C.top - .05, .1] }); polo(v, true, .17, { em: [X + C.d + .36, C.top - .05, .1] }); letreiros(v, [['pilha', 4.85, Y + 3.15, 0], ['eletrólise', X, C.top + 1.35, 0]], .3, '#ffffff', {}, 5);
  const B = bolhas(v, 14, '#ffffff', () => v3(-C.d + v.entre(-.14, .14), v.entre(C.f + .2, C.N - .3), .1), C.N, { em: [X, Y, 0] }, .035); v.ponto('pa', () => v3(a.x, Y + .75, .3)); v.ponto('pc', () => v3(b.x, Y + .75, .3)); v.ponto('ec', () => v3(X - C.d, Y + .85, .3)); v.ponto('ea', () => v3(X + C.d, Y + .6, .3)); return t => { po(t); D.passo(t); F.anda(t * .2); G.anda(t * .2); l.acende(.85 + .08 * sin(t * 5)); C.anda(t); B(t); };
};

const salmoura: Lugar = v => {
  const Y = -2.95, X = 5.75, H = 2.35; chao(v, Y, '#1c4a5c', '#0a2028'); const po = poeira(v, 120, '#d0f4ff', .018), C = cuba(v, Y, X, H, SALMOURA), c = () => noCilindro(v, C.R * .86, C.f + .15, C.N - .15), na = soltos(v, bola(.085, 22), atomo('Na'), 14, c, 1, { em: [X, Y, 0], ordem: 7 }, .09), cl = soltos(v, bola(.12, 22), atomo('Cl'), 8, c, 1, { em: [X, Y, 0], ordem: 7 }, .09);
  const rosa = v.malha(bola(1, 40), { cor: '#ff4aa8', opaco: .34, soma: false, contorno: .1, relevo: 0, luz: .9, pinta: 'alfa = .75 * pow(nv, 1.1);' }, { em: [X - C.d + .04, Y + .95, 0], escala: [.36, .72, .42], ordem: 6 }), h = bolhas(v, 44, '#ffffff', () => v3(-C.d + v.entre(-.18, .18), v.entre(C.f + .2, C.N - .3), v.entre(.04, .2)), C.N, { em: [X, Y, 0] }, .04), k = bolhas(v, 22, '#d8f06a', () => v3(C.d + v.entre(-.17, .17), v.entre(C.f + .2, C.N - .4), v.entre(.04, .16)), C.N, { em: [X, Y, 0] }, .055);
  v.ponto('h', () => v3(X - C.d, Y + 1.4, .3)); v.ponto('cl', () => v3(X + C.d, Y + 1.15, .3)); v.ponto('oh', () => v3(X - C.d + .1, Y + .72, .4)); v.ponto('na', () => v3(X + .1, Y + .5, .7)); return t => { po(t); na.passo(t); cl.passo(t); h(t); k(t); C.anda(t); rosa.scale.y = .72 + .04 * sin(t * .8); };
};

/** Cuba de alumínio em corte: ânodos de carbono em cima, metal líquido no fundo. */
const aluminio: Lugar = v => {
  const Y = -2.95, X = 5.75; chao(v, Y, '#3a2a24', '#160e0c'); const po = poeira(v, 140, '#ffd0a0', .02), W = 4, D = 1.7; v.malha(caixa(W + .5, .5, D + .4, .1, 60), { ...METAL.Fe, relevo: .025 }, { em: [X, Y + .25, -.3] }); v.malha(caixa(W + .1, .3, D, .1, 50), { ...METAL.C, relevo: .12 }, { em: [X, Y + .56, -.3] }); for (const s of [-1, 1]) v.malha(caixa(.3, 1.6, D + .4, .1, 50), { ...METAL.Fe, relevo: .025 }, { em: [X + s * (W / 2 + .2), Y + .95, -.3] }); v.malha(caixa(W + .5, 1.6, .2, .1, 60), { ...METAL.Fe, relevo: .025 }, { em: [X, Y + .95, -1.25] });
  v.malha(caixa(W - .02, .28, D - .2, .08, 50), { cor: '#f4f6fa', mancha: '#ffd8b0', manchas: .5, luz: .12, contorno: .6, borda: '#ffffff', lustro: 2.4, relevo: .03, grao: 2 }, { em: [X, Y + .84, -.32] }); v.malha(caixa(W - .02, .62, D - .2, .08, 50), { ...FUNDIDO, opaco: .5 }, { em: [X, Y + 1.28, -.32], ordem: 5 }); const luz = v.malha(new THREE.PlaneGeometry(W * 1.3, 2.2), { cor: '#ff8a3a', soma: true, opaco: .3, contorno: 0, relevo: 0, lustro: 0, pinta: 'vec2 q = vUv - .5; alfa *= smoothstep(.5, .0, length(q));' }, { em: [X, Y + 1.7, -1.1], ordem: 3 });
  const xs = [-1.3, 0, 1.3]; xs.forEach(x => { v.malha(caixa(.95, .8, 1, .12, 40), METAL.C, { em: [X + x, Y + 1.55, -.3] }); v.malha(new THREE.CylinderGeometry(.07, .07, 1, 24), { cor: '#d9a040', contorno: .5, borda: '#fff0c0', lustro: 1.6, relevo: .01 }, { em: [X + x, Y + 2.4, -.3] }); }); v.malha(caixa(W + .2, .16, .3, .1, 40), { cor: '#d9a040', contorno: .5, borda: '#fff0c0', lustro: 1.6, relevo: .02 }, { em: [X, Y + 2.9, -.3] }); polo(v, true, .2, { em: [X - W / 2 - .3, Y + 2.9, 0] }); polo(v, false, .2, { em: [X - W / 2 - .2, Y + .42, .75] });
  const B = bolhas(v, 40, '#ffe0b0', () => v3(xs[Math.floor(v.sorte() * 3)] + v.entre(-.45, .45), 1.12, v.entre(-.1, .3)), 1.62, { em: [X, Y, 0] }, .05), al = soltos(v, bola(.075, 20), { ...atomo('Al'), luz: .3 }, 22, () => v3(v.entre(-1.85, 1.85), 0, v.entre(.1, .42)), 1, { em: [X, Y, 0], ordem: 7 }, .03), q = Array.from({ length: 22 }, () => v.sorte()); lingote(v, 'Al', 1.0, { em: [X + 1.55, Y + .16, 1.15], gira: [0, .3, 0] }); lingote(v, 'Al', 1.0, { em: [X + .55, Y + .16, 1.2], gira: [0, -.1, 0] });
  v.ponto('c', () => v3(X, Y + 1.75, .25)); v.ponto('b', () => v3(X + 1.2, Y + 1.2, .5)); v.ponto('al', () => v3(X - 1.2, Y + .84, .52)); v.ponto('l', () => v3(X + 1.55, Y + .3, 1.35)); return t => { po(t); B(t); al.passo(t, (i, e) => { const u = (q[i] + t * .08) % 1; e.y = 1.5 - .6 * u; return Math.min(1, u * 8, (1 - u) * 8); }); luz.scale.y = 1 + .03 * sin(t * 2); };
};

/** A colher faz de cátodo: a prata do ânodo atravessa o banho e cobre a colher. */
const banho: Lugar = v => {
  const Y = -2.95, X = 5.75, W = 3.7, A = 2.1; chao(v, Y, '#2e2a52', '#12102a'); const po = poeira(v, 120, '#e0dcff', .018), V: OpcoesDoTecido = { cor: '#d8ecff', opaco: .06, contorno: 1.2, borda: '#eef8ff', lustro: 1.8, relevo: 0 }; v.malha(new THREE.BoxGeometry(W, A, 1.5), V, { em: [X, Y + A / 2, 0], ordem: 14 }); v.malha(new THREE.BoxGeometry(W - .08, A * .82, 1.42), { cor: '#a8c0f0', opaco: .16, contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: 0 }, { em: [X, Y + A * .43, 0], ordem: 5 }); for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) v.malha(new THREE.CylinderGeometry(.025, .025, A, 10), { ...V, opaco: .4 }, { em: [X + x * W / 2, Y + A / 2, z * .75], ordem: 14 });
  const nivel = { value: .7 }, C = v.grupoVazio({ em: [X - 1.0, Y + 1.42, .1], gira: [PI / 2, 0, 0] }); criatura(v, 'colher', 2.75, { pai: C }, { contorno: .6, borda: '#ffffff', lustro: 1.6, luz: .04, uniforms: { banhada: nivel }, cabeca: 'uniform float banhada;', pinta: 'float k = smoothstep(banhada + .12, banhada - .12, -vP.z * .3 + .35 + .06 * sin(vP.x * 9.)); float l = dot(cor, vec3(.33)); cor = mix(cor * vec3(1.25, .95, .7), vec3(.93, .96, 1.05) * (.42 + 1.5 * l), 1. - k);' });
  lamina(v, 'Ag', .75, 1.9, { em: [X + 1.15, Y + .4, .05], gira: [0, -.35, 0] }); const y = Y + 3.05, F = fonte(v, 1.2, [X, y + .1, -.2]), a = fio(v, [F.borne[0], v3(X - .8, y - .35, .1), v3(X - 1.0, Y + 2.72, .1)], 5, {}, '#3a4250'), b = fio(v, [v3(X + 1.15, Y + 2.28, .05), v3(X + 1.0, y - .3, .1), F.borne[1]], 5), ag = soltos(v, bola(.09, 24), { ...atomo('Ag'), luz: .25 }, 20, () => v3(0, v.entre(Y + .45, Y + 1.55), v.entre(-.3, .45)), 1, { ordem: 7 }, .04), q = Array.from({ length: 20 }, () => v.sorte());
  seta(v, v3(X + .55, Y + .3, .6), v3(X - .35, Y + .3, .6), .03, '#e8f0ff'); v.ponto('col', () => v3(X - 1.0, Y + .85, .35)); v.ponto('ag', () => v3(X + 1.2, Y + 1.5, .2)); v.ponto('ion', () => v3(X + .1, Y + 1.1, .45)); return t => { po(t); a.anda(t * .2); b.anda(t * .2); nivel.value = .15 + .75 * trecho((t % 16) / 16, .05, .85); ag.passo(t, (i, e) => { const u = (q[i] + t * .07) % 1; e.x = X + 1.05 - 1.95 * u; return Math.min(1, u * 10, (1 - u) * 10); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const processosNaoEspontaneos: Mergulho = {
  id: 'summary-quimica-eletroquimica-de-processos-nao-espontaneos', materia: 'quimica', orgaos: ['vidraria', 'lampada', 'lingote', 'colher'], nome: 'Empurrar a reação ao contrário',
  atos: [
    { trilho: 'Sal derretido', quando: 'Acima de 800 °C', onde: 'Num banho de NaCl fundido', titulo: ['Sódio e cloro', 'se separam à força.'], tom: 'torax', lugar: ignea, dura: 12,
      texto: 'O sal de cozinha não se desmancha sozinho em sódio e cloro. Derretido e ligado a uma fonte, sim. A fonte empurra elétrons para um eletrodo, onde o Na⁺ reduz a sódio metálico, e puxa do outro, onde o Cl⁻ oxida a gás cloro. É a eletrólise ígnea, sem água.',
      gancho: 'Muda alguma coisa em relação à pilha?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sódio líquido', em: 'na', d: 4, nota: 'Na⁺ + e⁻ → Na. Menos denso que o sal, ele boia.' }, { t: 'Gás cloro', em: 'cl', d: 4, nota: '2 Cl⁻ → Cl₂ + 2 e⁻. É a oxidação, no ânodo.' }, { t: 'Fonte', em: 'f', d: 4, nota: 'Gasta energia elétrica o tempo todo. Desligou, parou.' }, { t: 'Íons livres', em: 'ion', d: 4, nota: 'No sal sólido eles não andam: por isso é preciso derreter.' }] },
    { trilho: 'Polos trocados', quando: 'Lado a lado', onde: 'Numa pilha e numa eletrólise', titulo: ['O nome fica.', 'O sinal inverte.'], tom: 'nucleo', lugar: lado, dura: 12,
      texto: 'Nos dois casos, o ânodo oxida e o cátodo reduz. O que muda é o sinal. Na pilha, o cátodo é o polo positivo. Na eletrólise, a fonte despeja elétrons no cátodo, e ele é o negativo. Guarde pelo processo, que nunca muda, e não pelo sinal.',
      gancho: 'E se o sal estiver dissolvido?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ânodo (−)', em: 'pa', d: 4, nota: 'Na pilha: oxida e é o polo que solta elétrons.' }, { t: 'Cátodo (+)', em: 'pc', d: 4, nota: 'Na pilha: reduz e recebe os elétrons do fio.' }, { t: 'Cátodo (−)', em: 'ec', d: 4, nota: 'Na eletrólise: reduz, e é negativo por causa da fonte.' }, { t: 'Ânodo (+)', em: 'ea', d: 4, nota: 'Na eletrólise: oxida, e a fonte puxa elétrons dele.' }],
      previsao: { pergunta: 'Na eletrólise, o cátodo é o polo…', opcoes: ['negativo', 'positivo'], certa: 0, porque: 'A fonte manda elétrons para ele. É ali que acontece a redução.' } },
    { trilho: 'Com água', quando: 'Na mesma fonte', onde: 'Num copo de salmoura', titulo: ['O sódio não sai.', 'Quem reduz é a água.'], tom: 'agua', lugar: salmoura, dura: 12,
      texto: 'Com o sal dissolvido, a água entra na disputa. O Na⁺ é muito difícil de reduzir, então quem reduz é a água, que solta gás hidrogênio e deixa OH⁻ na solução. No outro eletrodo sai cloro. Sobram Na⁺ e OH⁻: é assim que se fabrica soda cáustica.',
      gancho: 'E os metais que não se rendem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gás hidrogênio', em: 'h', d: 4, nota: '2 H₂O + 2 e⁻ → H₂ + 2 OH⁻. É a redução, no cátodo.' }, { t: 'Gás cloro', em: 'cl', d: 4, nota: 'O cloreto concentrado oxida antes da água, no ânodo.' }, { t: 'OH⁻', em: 'oh', d: 4, nota: 'Deixa o meio básico: a fenolftaleína fica rosa ali.' }, { t: 'Na⁺', em: 'na', d: 4, nota: 'Fica na solução. Com o OH⁻, forma a soda cáustica.' }],
      previsao: { pergunta: 'Eletrólise de NaCl em água: o que sai no cátodo?', opcoes: ['Sódio metálico', 'Hidrogênio'], certa: 1, porque: 'A água reduz antes do Na⁺. Para obter sódio, o sal precisa estar fundido.' } },
    { trilho: 'Alumínio', quando: 'A quase 1.000 °C', onde: 'Numa cuba de fundição', titulo: ['Um metal que só sai', 'com muita eletricidade.'], tom: 'torax', lugar: aluminio, dura: 12,
      texto: 'O alumínio tem potencial de redução muito baixo (−1,66 V), e carvão não dá conta de reduzi-lo de forma viável. O óxido, a alumina, é dissolvido em criolita fundida, que baixa a temperatura do processo. A corrente leva elétrons ao Al³⁺, e o metal líquido se junta no fundo.',
      gancho: 'E para cobrir uma peça?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ânodo de carbono', em: 'c', d: 4, nota: 'O oxigênio formado o queima: sai CO₂, e o bloco é trocado.' }, { t: 'Criolita fundida', em: 'b', d: 4, nota: 'A alumina pura só derrete acima de 2.000 °C.' }, { t: 'Alumínio líquido', em: 'al', d: 4, nota: 'Al³⁺ + 3 e⁻ → Al. Mais denso que o banho, vai ao fundo.' }, { t: 'Lingotes', em: 'l', d: 4, nota: 'São cerca de 14 kWh por quilo de metal produzido.' }] },
    { trilho: 'Banho de prata', quando: 'Com a fonte ligada', onde: 'Numa cuba de prateação', titulo: ['A colher recebe', 'uma pele de prata.'], tom: 'nucleo', lugar: banho, dura: 16,
      texto: 'Na galvanoplastia, a peça é o cátodo. O Ag⁺ do banho chega à colher, recebe um elétron e vira prata metálica, camada sobre camada. O ânodo também é de prata: ele se dissolve e repõe os íons. Trocando o banho, cobre-se com ouro, níquel ou cromo.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Colher: cátodo (−)', em: 'col', d: 4, nota: 'Ag⁺ + e⁻ → Ag. O que se quer cobrir vai no cátodo.' }, { t: 'Prata: ânodo (+)', em: 'ag', d: 4, nota: 'Ag → Ag⁺ + e⁻. A barra vai ficando mais fina.' }, { t: 'Íons Ag⁺', em: 'ion', d: 4, nota: 'Saem de um lado e chegam ao outro: o banho não muda.' }] },
  ],
  fecho: 'Eletrólise gasta energia para forçar a reação. Cátodo negativo, mas ainda é nele que se reduz.',
};
