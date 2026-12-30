import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { MOLECULA } from '../pecasQuimica';
import { escritos, letreiros } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { apontar, discoBiconcavo, HEMACIA } from '../pecasSangue';
import { caixa } from '../pecasPlanta';
import { AGUA, copo, forma, IONS, nada } from '../pecasIonicas';

const { sin, cos, PI, min } = Math, ciclo = (t: number, s: number) => (t % s) / s;

/** Medidor de pH de bancada com o sensor em água pura. */
const visor: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#3a4a68', '#131b2e'); const po = poeira(v, 120, '#e0eaff', .018), G = v.grupoVazio({ em: [5.7, 0, -.2], gira: [0, -.75, 0] }); criatura(v, 'phmetro', 5.2, { pai: G }, { contorno: .3, borda: '#ffffff', lustro: .7 }); encosta(G, Y - .02);
  v.ponto('v', () => v3(5.55, Y + 1.25, .9)); v.ponto('s', () => v3(4.75, Y + 1.9, .6)); return t => po(t);
};

/** Mesma concentração: o ácido forte se parte todo, o fraco quase nada. */
const forteFraco: Lugar = v => {
  const Y = -2.85, H = 2.6, X = [4.75, 7.35]; chao(v, Y, '#2a4a6a', '#0f1c30'); const po = poeira(v, 120, '#dcecff', .018), A = copo(v, 'bequer', H, .74, [X[0], Y, 0]), B = copo(v, 'bequer', H, .74, [X[1], Y, 0]), n = 24;
  const s = [nada(v, 'H', n, A.dentro, .085), nada(v, 'Cl', n, A.dentro, .12), soltos(v, forma('acetico', 7), { ...MOLECULA, luz: .1 }, n - 1, () => B.dentro(), .3, { ordem: 4 }, .08), nada(v, 'H', 1, B.dentro, .085), soltos(v, forma('acetato', 7), { ...MOLECULA, luz: .1 }, 1, () => B.dentro(), .3, { ordem: 4 }, .08)];
  letreiros(v, [['HCl', X[0], Y + H + .3, 0], ['ácido acético', X[1], Y + H + .3, 0]], .32, '#ffffff', {}, 6); v.ponto('f', () => v3(X[0], Y + 1.1, .8)); v.ponto('w', () => v3(X[1], Y + 1.1, .8)); return t => { po(t); s.forEach(q => q.passo(t)); };
};

/** Cada degrau vale dez vezes mais H⁺ que o seguinte. */
const escala: Lugar = v => {
  const Y = -2.85, po = poeira(v, 120, '#fff0d0', .018), C = ['#e83a3a', '#f0823a', '#f0c83a', '#b8d84a', '#5ac85a', '#3ab890', '#3a8ad8'], x = (i: number) => 4.15 + i * .68, h = (i: number) => .3 + (6 - i) * .36; chao(v, Y, '#40364c', '#150f1c');
  C.forEach((c, i) => v.malha(caixa(.64, h(i), 1.0, .06, 24), { cor: c, luz: .12, contorno: .6, borda: '#ffffff', lustro: 1.1, relevo: .02 }, { em: [x(i), Y + h(i) / 2, 0] })); letreiros(v, C.map((_, i) => [String(i + 2), x(i), Y + h(i) - .22, .56] as const), .3, '#ffffff', {}, 2);
  const L = criatura(v, 'limao', .85, { em: [x(0), Y + h(0) + .3, 0], gira: [0, .4, .3] }, { contorno: .4, borda: '#fff8c0' }), T = criatura(v, 'maca', .85, { em: [x(1) + .34, Y + h(1) + .3, 0] }, { contorno: .4, borda: '#ffe0d8' }), g = v.malha(bola(.24, 40), { cor: '#8ad4f8', opaco: .55, contorno: 1.4, borda: '#ffffff', lustro: 2.4, relevo: 0 }, { em: [x(5), Y + h(5) + .3, 0], ordem: 8 }), M = v.grupoVazio({ em: [x(6), 0, 0] }); criatura(v, 'coral-galho', .95, { pai: M }, { contorno: .4 }); encosta(M, Y + h(6) - .02);
  v.ponto('l', () => v3(x(0), Y + h(0) + .5, .3)); v.ponto('m', () => v3(x(1) + .34, Y + h(1) + .5, .3)); v.ponto('a', () => v3(x(5), Y + h(5) + .45, .2)); v.ponto('c', () => v3(x(6), Y + h(6) + .8, .2)); return t => { po(t); L.rotation.y = .4 + t * .12; T.rotation.y = t * .1; g.position.y = Y + h(5) + .3 + .03 * sin(t * 1.4); };
};

/** O mesmo HCl antes e depois de diluir dez vezes. */
const diluir: Lugar = v => {
  const Y = -2.85, H = 2.6, X = [4.75, 7.35]; chao(v, Y, '#3a5a50', '#12201c'); const po = poeira(v, 120, '#e0fff0', .018), A = copo(v, 'bequer', H, .74, [X[0], Y, 0]), B = copo(v, 'bequer', H, .74, [X[1], Y, 0]), s = [nada(v, 'H', 40, A.dentro, .09), nada(v, 'H', 4, B.dentro, .09)], e = escritos(v, ['pH 2', 'pH 3'], .42, '#ffe08a', {}, 4); e(0, v3(X[0], Y + H + .32, 0)); e(1, v3(X[1], Y + H + .32, 0));
  const D = v.malha(bola(1, 24), { ...AGUA, cor: '#c8f0ff', opaco: .75 }, {}); v.ponto('a', () => v3(X[0], Y + 1.1, .85)); v.ponto('b', () => v3(X[1], Y + 1.1, .85)); return t => { po(t); s.forEach(q => q.passo(t)); const u = ciclo(t, 2.2); D.position.set(X[1], Y + H + .1 - u * u * .8, .1); D.scale.setScalar(.07 * min(1, u * 5) * (u > .96 ? .01 : 1)); };
};

/** Tampão: o acetato segura o H⁺ que cai, e o pH quase não anda. */
const tampao: Lugar = v => {
  const Y = -2.85, H = 3, X = 5.95; chao(v, Y, '#4a3a60', '#181026'); const po = poeira(v, 120, '#f0e0ff', .018), A = copo(v, 'bequer', H, .76, [X, Y, 0], { ...AGUA, cor: '#c0a8f0' }), ac = soltos(v, forma('acetico', 8), { ...MOLECULA, luz: .1 }, 13, () => A.dentro(), .4, { ordem: 4 }, .06), n = 9, at = Array.from({ length: n }, (_, i) => v3(X + cos(i * 2.4) * .55 * (1 + (i % 2) * .25), Y + .55 + (i % 5) * .32, sin(i * 2.4) * .5)), ba = soltos(v, forma('acetato', 8), { ...MOLECULA, luz: .22 }, n, i => at[i].clone(), .44, { ordem: 4 }, .05), h = soltos(v, bola(.1, 22), IONS.H, 5, () => v3(X, Y + H + .6, .2), 1, { ordem: 6 }, .01);
  letreiros(v, [['pH 4,76', X - .95, Y + H + .32, 0], ['pH 4,75', X + .95, Y + H + .32, 0]], .32, '#ffe08a', {}, 5); v.ponto('b', () => at[4].clone().add(v3(.1, .1, .3))); v.ponto('a', () => v3(X - .7, Y + .5, .7)); v.ponto('h', () => v3(X + .05, Y + H + .05, .3));
  return t => { po(t); ac.passo(t); ba.passo(t); h.passo(t, (i, e) => { const u = (ciclo(t, 10) + i / 5) % 1, k = trecho(u, .3, .62); e.y -= trecho(u, 0, .3) * .9; e.lerp(at[i].clone().add(v3(.22, .12, .1)), k); return min(1, u * 12) * (1 - trecho(u, .9, 1)); }); };
};

/** No sangue, bicarbonato e ácido carbônico fazem o papel do tampão. */
const sangue: Lugar = v => {
  const po = poeira(v, 150, '#ffd0c0', .02), D = discoBiconcavo(1), q = Array.from({ length: 13 }, (_, i) => ({ p: v3(v.entre(4, 8.6), v.entre(-3, 1.2), v.entre(-3.2, -.6)), n: v.naEsfera(1), f: i })), m = v.muitas(D, HEMACIA, q.length, () => {}), x = new THREE.Object3D(), b = soltos(v, forma('hco3', 10), { ...MOLECULA, luz: .2 }, 12, () => v3(v.entre(4.2, 8), v.entre(-2.7, .5), v.entre(-.3, .9)), .46, { ordem: 6 }, .12), h = soltos(v, bola(.095, 20), IONS.H, 7, i => b.P[i].em.clone().add(v3(1.1, .7, .1)), 1, { ordem: 7 }, .03);
  letreiros(v, [['pH 7,35 a 7,45', 6, .85, .8]], .38, '#ffe08a', {}, 7); v.ponto('b', () => b.P[2].em.clone().add(v3(0, .1, .2))); v.ponto('h', () => v3(6.9, -.2, .8)); v.ponto('g', () => q[3].p.clone().add(v3(0, .3, .8)));
  return t => { po(t); b.passo(t); q.forEach((e, i) => { x.position.copy(e.p); x.position.x += .25 * sin(t * .3 + e.f); x.position.y += .12 * cos(t * .4 + e.f); apontar(x, e.n); x.rotateY(t * .2); x.scale.setScalar(.8); x.updateMatrix(); m.setMatrixAt(i, x.matrix); }); m.instanceMatrix.needsUpdate = true; h.passo(t, (i, e) => { const u = (ciclo(t, 8) + i / 7) % 1; e.lerp(b.P[i].em.clone().add(v3(-.36, .1, .12)), trecho(u, .1, .6)); return min(1, u * 10) * (1 - trecho(u, .88, 1)); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const equilibriosIonicos: Mergulho = {
  id: 'summary-quimica-equilibrios-ionicos', materia: 'quimica', orgaos: ['phmetro', 'vidraria', 'limao', 'maca', 'coral-galho'], nome: 'O que o pH está contando',
  atos: [
    { trilho: 'O visor', quando: 'Com o sensor na água', onde: 'Numa bancada, a 25 °C', titulo: ['Um número só', 'para contar o H⁺.'], tom: 'bancada', lugar: visor, dura: 12,
      texto: 'O visor marca 7,01, quase o 7 da água pura. Nela há 10⁻⁷ mol de H⁺ por litro: cerca de uma molécula partida em cada 550 milhões. O pH é esse expoente com o sinal trocado: pH = −log[H⁺]. Em HCl a 10⁻² mol/L, o visor marcaria 2.',
      gancho: 'Todo ácido a 10⁻² dá pH 2?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Medidor de pH', em: 'v', d: 4, nota: 'Converte em número a tensão que o sensor mede.' }, { t: 'Sensor', em: 's', d: 4, nota: 'O bulbo de vidro da ponta responde à quantidade de H⁺.' }] },
    { trilho: 'Forte e fraco', quando: 'Na mesma concentração', onde: 'Em dois béqueres', titulo: ['Um se parte todo.', 'O outro, quase nada.'], tom: 'agua', lugar: forteFraco, dura: 12,
      texto: 'Os copos receberam a mesma quantidade de ácido por litro. O HCl virou só íons. No de ácido acético, a maior parte continua inteira, e poucas moléculas soltaram H⁺. Ka mede isso: para o acético, 1,8 × 10⁻⁵. Quanto maior o Ka, mais forte o ácido.',
      gancho: 'Quanto pesa um ponto de pH?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Só íons', em: 'f', d: 4, nota: 'H⁺ em amarelo, Cl⁻ em verde. Grau de ionização perto de 100%.' }, { t: 'Quase tudo inteiro', em: 'w', d: 4, nota: 'A 0,01 mol/L, só uns 4% das moléculas se ionizam.' }],
      previsao: { pergunta: 'Na mesma concentração, quem tem o pH menor?', opcoes: ['O ácido forte', 'O ácido fraco'], certa: 0, porque: 'Ele libera mais H⁺, e mais H⁺ significa pH menor.' } },
    { trilho: 'A escala', quando: 'De dois a oito', onde: 'Na escada do pH', titulo: ['Cada degrau', 'vale dez vezes.'], tom: 'nervo', lugar: escala, dura: 12,
      texto: 'O pH é logarítmico. Descer um degrau multiplica o H⁺ por dez; descer dois, por cem. Entre o limão, perto de 2, e a água pura, 7 a 25 °C, há cerca de cem mil vezes de diferença. Acima de 7, a solução é básica, com mais OH⁻ que H⁺.',
      gancho: 'E se eu puser mais água no ácido?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Limão', em: 'l', d: 4, nota: 'Perto de 2: é o ácido cítrico que solta H⁺.' }, { t: 'Maçã', em: 'm', d: 4, nota: 'Entre 3 e 4: aqui o principal é o ácido málico.' }, { t: 'Água pura', em: 'a', d: 4, nota: 'A 25 °C, [H⁺] = [OH⁻] = 10⁻⁷ mol/L: neutra.' }, { t: 'Água do mar', em: 'c', d: 4, nota: 'Perto de 8,1: levemente básica, boa para os corais.' }] },
    { trilho: 'Diluir', quando: 'Dez vezes mais água', onde: 'No mesmo HCl', titulo: ['Dez vezes menos H⁺.', 'Um ponto a mais.'], tom: 'mata', lugar: diluir, dura: 12,
      texto: 'De 10⁻² para 10⁻³ mol/L, o pH do HCl vai de 2 para 3. Num ácido fraco, diluir também sobe o pH, mas menos: a fração ionizada aumenta e compensa uma parte. O grau de ionização cresce, e a concentração de H⁺ cai. São duas coisas diferentes.',
      gancho: 'Dá para impedir o pH de andar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Antes', em: 'a', d: 4, nota: 'Com 0,01 mol/L de H⁺, o pH desta solução é 2.' }, { t: 'Depois', em: 'b', d: 4, nota: 'O volume é dez vezes maior; o desenho mostra a mesma porção.' }],
      previsao: { pergunta: 'Diluindo HCl sem parar, o pH passa de 7?', opcoes: ['Passa', 'Não passa'], certa: 1, porque: 'A água também fornece H⁺. O pH se aproxima de 7 e fica ali.' } },
    { trilho: 'Tampão', quando: 'Pingando ácido forte', onde: 'Num copo preparado', titulo: ['Cai H⁺,', 'e o pH mal se mexe.'], tom: 'nucleo', lugar: tampao, dura: 10,
      texto: 'O copo tem ácido acético e acetato em quantidades parecidas. O H⁺ que cai é capturado pelo acetato e vira ácido acético, que quase não se ioniza. Se cair OH⁻, é o ácido acético que o consome. É a ação do par conjugado: uma solução-tampão.',
      gancho: 'Seu corpo faz isso agora?', planos: plano, retrato: .7,
      rotulos: [{ t: 'H⁺ que cai', em: 'h', d: 4, nota: 'Vem de um ácido forte, em pequena quantidade.' }, { t: 'Acetato', em: 'b', d: 4, nota: 'A base conjugada: recebe o H⁺ e vira ácido acético.' }, { t: 'Ácido acético', em: 'a', d: 4, nota: 'A reserva que neutraliza OH⁻, se ele aparecer.' }] },
    { trilho: 'No sangue', quando: 'A cada respiração', onde: 'Entre as hemácias', titulo: ['O sangue também', 'é um tampão.'], tom: 'sangue', lugar: sangue, dura: 8,
      texto: 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. O bicarbonato segura o H⁺ produzido pelas células e forma ácido carbônico, que vira CO₂ e sai pelos pulmões. Prender a respiração acumula CO₂ e acidifica o sangue. Respirar depressa demais faz o contrário.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Bicarbonato', em: 'b', d: 4, nota: 'A base do tampão. Os rins controlam a quantidade dela.' }, { t: 'H⁺', em: 'h', d: 4, nota: 'Vem do metabolismo o tempo todo, e é capturado.' }, { t: 'Hemácia', em: 'g', d: 4, nota: 'A hemoglobina também segura H⁺ e ajuda o tampão.' }] },
  ],
  fecho: 'pH = −log[H⁺]. Um ponto vale dez vezes, e o tampão segura o H⁺ que chega.',
};
