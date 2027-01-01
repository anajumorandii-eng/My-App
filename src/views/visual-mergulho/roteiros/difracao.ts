import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { raios } from '../pecasOtica';
import { corda, frentes, mar, ONDA_A, ONDA_B, ONDA_C, ONDA_D, objeto } from '../pecasOnda';

const { PI, sin, cos, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;

/** Sete fontinhas dentro da abertura, somadas ponto a ponto: a onda se abre sozinha. */
const fenda: Lugar = v => {
  const po = poeira(v, 60, '#d8f4ff', .016), y = -1.9, X = 5.0, a = { value: 1.8 }, k = 2 * PI / .42; mar(v, { w: 4.7, d: 3.4, em: [5.95, y, 0], amp: .075, uniforms: { vao: a }, cabeca: 'uniform float vao;', altura: `float altura(vec2 p) { float x = p.x - ${(X - 5.95).toFixed(3)}; if (x < 0.) return .06 * sin(${k.toFixed(3)} * x - 4. * tempo); float s = 0.; for (int i = 0; i < 9; i++) { float z = (float(i) / 8. - .5) * vao, r = length(vec2(x, p.y - z)); s += sin(${k.toFixed(3)} * r - 4. * tempo) / sqrt(r + .12); } return .06 * s / 9. * (.75 + .5 * vao / 1.8) * 1.15; }` }); const P = [-1, 1].map(() => v.malha(new THREE.BoxGeometry(.12, .5, 1), { cor: '#d8c8a8', relevo: .1, grao: 3, contorno: .4 }, { em: [X, y + .05, 0] })), T = placar(v, ['fenda larga', 'fenda estreita'], .28, '#ffffff', 7, 44); v.ponto('b', () => v3(X, y + .3, -1.3)); v.ponto('d', () => v3(7.1, y + .12, -.9)); v.ponto('f', () => v3(4.1, y + .12, .6));
  return t => { po(t); const u = fase(t, 10, .6), q = trecho(u, .4, .52) - trecho(u, .92, 1); a.value = 1.8 - 1.42 * q; P.forEach((p, i) => { const l = 1.7 - a.value / 2; p.scale.z = l; p.position.z = (i ? 1 : -1) * (a.value / 2 + l / 2); }); T(q > .5 ? 1 : 0, v3(6.2, y + .1, 1.95)); };
};
/** O som passa por cima do muro. A luz, não. */
const muro: Lugar = v => {
  chao(v, -2.72, '#4c4038', '#30261f'); const po = poeira(v, 60, '#ffe8c8', .016), W = 6.0, topo = -1.0, S = v3(4.6, -2.0, 0); objeto(v, 'megafone', 1.1, [4.35, -2.55, 0], PI); objeto(v, 'orelha', .95, [7.6, -2.65, .1], -.7); v.malha(new THREE.BoxGeometry(.24, topo + 2.72, 1.8), { cor: '#b0583c', mancha: '#7a3a28', manchas: .7, relevo: .25, grao: 5, contorno: .4 }, { em: [W, (topo - 2.72) / 2, -.3] });
  const F = frentes(v, 2.2, 2.9, [W - 1.2, -1.3, .05], ONDA_A, 6), Q = frentes(v, 2.4, 2.9, [W + 1.32, -1.3, .05], ONDA_A, 6, false, 500), R = raios(v, ONDA_B, 6, .013), d = Math.hypot(W - S.x, topo - S.y); v.ponto('s', () => v3(7.0, -.75, .1)); v.ponto('l', () => v3(5.45, -2.2, .2)); v.ponto('m', () => v3(W, topo + .02, 0));
  return t => { po(t); const s = t * .9; F.forEach((f, i) => { const r = (s + i * .55) % 3.3; f.set(S.x - (W - 1.2), S.y + 1.3, r, .75 * (1 - r / 3.3)); }); Q.forEach((f, i) => { const r = (s + i * .55) % 3.3 - d; const e = r < 0 ? r + 3.3 : r; f.set(W - (W + 1.32), topo + 1.3, e, .7 * (1 - e / 3.3)); }); R([[S, v3(W - .13, -2.3, .1)], [S, v3(W - .13, -1.75, .1)]], min(1, fase(t, 4, .7) * 1.6), .5); };
};
/** Duas grades: a segunda deixa passar só a parte que combina com ela. */
const filtros: Lugar = v => {
  chao(v, -2.9, '#3a3a5a', '#24243e'); const po = poeira(v, 100, '#e4e0ff', .016), y = -1.15, X = [5.15, 6.7], k = 2 * PI / .62, A = .42, C = [corda(v, 3.7, X[0], { cor: '#ffffff', r: .028 }), corda(v, X[0], X[1], { cor: ONDA_A, r: .032 }), corda(v, X[1], 8.2, { cor: ONDA_D, r: .032 })], H = X.map(x => { const g = v.grupoVazio({ em: [x, y, 0] }); v.malha(new THREE.TorusGeometry(.72, .05, 14, 70).rotateY(PI / 2), { cor: '#c8d4e4', lustro: 1.6, contorno: .5, borda: '#ffffff', relevo: 0 }, { pai: g }); for (let i = -4; i <= 4; i++) { const h = Math.sqrt(.7 ** 2 - (i * .155) ** 2); v.malha(new THREE.CylinderGeometry(.013, .013, 2 * h, 8), { cor: '#c8d4e4', lustro: 1.2, contorno: .3, relevo: 0 }, { pai: g, em: [0, 0, i * .155] }); } return g; }), T = placar(v, ['0°: passa tudo', '45°: passa metade', '90°: não passa nada'], .27, '#ffffff', 11); v.ponto('n', () => v3(4.35, y + .42, 0)); v.ponto('a', () => v3(X[0], y + .74, 0)); v.ponto('b', () => v3(X[1], y + .74, 0));
  return t => { po(t); const u = fase(t, 12, .7), q = (trecho(u, .26, .36) * 45 + trecho(u, .6, .7) * 45 - trecho(u, .94, 1) * 90) * G, w = 3, f = (x: number) => sin(k * x - w * t); H[1].rotation.x = q; const g = (x: number) => 1.1 * sin(1.3 * x - .5 * t) + 2.1 * sin(.7 * t + .6 * x); C[0](x => y + A * cos(g(x)) * f(x), x => A * sin(g(x)) * f(x)); C[1](x => y + A * .8 * f(x)); const c = cos(q); C[2](x => y + A * .8 * c * c * f(x), x => A * .8 * c * sin(q) * f(x)); T(q < 20 * G ? 0 : q < 70 * G ? 1 : 2, v3(5.95, -2.45, .6)); };
};
/** A taça só responde quando a nota é a dela. */
const taca: Lugar = v => {
  chao(v, -2.72, '#4a3448', '#2c1f2c'); const po = poeira(v, 90, '#ffe0f4', .016), X = 5.55, b = { value: 0 }; objeto(v, 'caixa-som', 1.7, [4.15, -2.7, 0], PI / 2 - .55); const g = v.grupoVazio({ em: [X, 0, .1] }); criatura(v, 'taca', 1.75, { pai: g }, { cor: '#dff2ff', opaco: .14, denso: true, contorno: 1.2, borda: '#ffffff', lustro: 2.2, relevo: 0, lado: THREE.DoubleSide, uniforms: { treme: b }, cabeca: 'uniform float treme;', forma: 'vec3 forma(vec3 p) { float h = smoothstep(.0, .75, p.y) * treme * sin(tempo * 11.); p.x *= 1. + h; p.z *= 1. - h; return p; }' }); encosta(g, -2.68); const F = frentes(v, 1.9, 2, [5.0, -1.75, -.1], ONDA_A, 6), R = (f: number) => 1 / (1 + ((f - 660) / 14) ** 2), Q = grafico(v, { em: [6.55, -2.35, 0], w: 1.55, h: 1.5, T: 200, Y: [0, 1.15], nomes: ['f (Hz)', 'tremor'], curvas: [{ f: x => R(560 + x), cor: ONDA_C, area: true }], marcas: [['660', 100, -.13]], letra: .16 }); v.ponto('t', () => v3(X + .3, -1.1, .1)); v.ponto('p', () => Q.em(100)); v.ponto('c', () => v3(4.15, -1.2, 0));
  return t => { po(t); const u = fase(t, 10, .4), x = min(200, u < .4 ? u / .4 * 100 : u < .72 ? 100 : 100 + (u - .72) / .28 * 100), r = R(560 + x); b.value = .17 * r; Q.poe(x); F.forEach((f, i) => { const e = (t * .8 + i * .3) % 1.8; f.set(-.75, 0, .15 + e, .6 * (1 - e / 1.8)); }); };
};

export const difracao: Mergulho = {
  id: 'summary-fisica-fenomenos-ondulatorios-difracao-polarizacao-e-ressonancia', materia: 'fisica', orgaos: ['megafone', 'orelha', 'caixa-som', 'taca'], nome: 'Contornar, filtrar, responder',
  atos: [
    { trilho: 'A fenda', quando: 'Ao apertar a passagem', onde: 'Numa cuba de água', titulo: ['Quanto mais estreita,', 'mais ela se abre.'], tom: 'ceu', lugar: fenda, dura: 10, planos: mesa(44, 9.6), retrato: .5,
      texto: 'Ondas retas chegam a uma abertura. Se ela é bem maior que o comprimento de onda, passa um feixe quase reto. Se tem o tamanho de λ, a onda se espalha para todos os lados, em semicírculos. É a difração. Cada ponto da abertura vira uma fontezinha, e poucos pontos não bastam para manter a frente reta.',
      gancho: 'Por que ouço atrás do muro?', rotulos: [{ t: 'Onda reta', em: 'f', d: 4, nota: 'Chega igual nos dois casos, com o mesmo λ.' }, { t: 'Barreira', em: 'b', d: 4, nota: 'O que conta é a abertura comparada com λ.' }, { t: 'Zona lateral', em: 'd', d: 4, nota: 'Só fica agitada quando a abertura é estreita.' }] },
    { trilho: 'O muro', quando: 'Sem ver quem fala', onde: 'Do outro lado do tijolo', titulo: ['O som contorna.', 'A luz fica.'], tom: 'bancada', lugar: muro, dura: 7, planos: plano, retrato: .5,
      texto: 'A voz tem ondas de meio metro a alguns metros, do tamanho do muro. Ela dobra na borda e chega ao outro lado. A luz tem ondas de meio milésimo de milímetro: para ela o muro é imenso, e a sombra sai nítida. Pela mesma razão o rádio AM, de ondas longas, contorna morros melhor que o FM.',
      gancho: 'E o que só a onda transversal faz?', rotulos: [{ t: 'Som', em: 's', d: 4, nota: 'Usa a borda do muro como se fosse outra fonte.' }, { t: 'Borda', em: 'm', d: 4, nota: 'É bem aqui que a onda se dobra e começa a descer.' }, { t: 'Luz', em: 'l', d: 4, nota: 'Também difrata, mas pouco demais para se notar.' }],
      previsao: { pergunta: 'Qual destas ondas não pode ser polarizada?', opcoes: ['a luz', 'o som no ar'], certa: 1, porque: 'O som no ar é longitudinal: não há direção lateral para escolher.' } },
    { trilho: 'Os filtros', quando: 'Ao girar o segundo', onde: 'Entre duas grades', titulo: ['A grade escolhe', 'uma direção.'], tom: 'noite', lugar: filtros, dura: 12, planos: plano, retrato: .5,
      texto: 'A onda branca vibra em todas as direções de lado. A primeira grade só deixa passar a vibração em pé: a onda sai polarizada. A segunda, se estiver igual, não atrapalha. A 45°, passa metade da intensidade. Cruzada, a 90°, não passa nada. É assim o óculos polarizado, que corta o reflexo deitado do asfalto.',
      gancho: 'E quando o ritmo combina?', rotulos: [{ t: 'Não polarizada', em: 'n', d: 4, nota: 'Como a luz do Sol: vibra para todos os lados.' }, { t: 'Primeiro filtro', em: 'a', d: 4, nota: 'Daqui em diante, só existe vibração vertical.' }, { t: 'Segundo filtro', em: 'b', d: 4, nota: 'Quanto mais cruzado, menos ele deixa passar.' }] },
    { trilho: 'A taça', quando: 'Na nota exata', onde: 'Diante da caixa de som', titulo: ['Uma nota só', 'faz o cristal tremer.'], tom: 'tarde', lugar: taca, dura: 10, planos: plano, retrato: .5,
      texto: 'Todo corpo tem frequências próprias em que gosta de vibrar. A caixa varre as notas, e a taça quase não liga, até chegar à dela. Aí cada empurrão chega na hora certa e se soma ao anterior: a vibração cresce muito. É a ressonância. O balanço, o rádio sintonizado e a ressonância magnética usam isso.',
      gancho: '', rotulos: [{ t: 'Caixa de som', em: 'c', d: 4, nota: 'Toca todas as notas com o mesmo volume, sem parar.' }, { t: 'Taça', em: 't', d: 4, nota: 'O tremor está exagerado. De verdade, é mínimo.' }, { t: 'Pico', em: 'p', d: 4, nota: 'Frequência da fonte igual à natural da taça.' }],
      previsao: { pergunta: 'Para a taça vibrar muito, importa mais…', opcoes: ['acertar a frequência', 'só aumentar o volume'], certa: 0, porque: 'Fora da frequência natural, os empurrões se atrapalham.' } },
  ],
  fecho: 'Difração aparece quando a abertura ou o obstáculo tem o tamanho de λ. Só onda transversal se polariza. Na frequência natural, a vibração cresce: ressonância.',
};
