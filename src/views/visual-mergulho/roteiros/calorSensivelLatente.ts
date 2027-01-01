import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { gelos } from '../pecasCalor';
import { bico } from '../pecasMedida';
import { termometro, vidro } from '../pecasQuimica';
import { grafico, placar, RES, volta } from '../pecasMecanica';
import { ACO } from '../pecasForca';
import { agua, CALOR, corrente, tanque } from '../pecasTrabalho';
import { FRIO, QUENTE, soltas, trecho } from '../pecasGas';

const { sin, cos, PI, max } = Math, Y = -2.7;
const gira = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;
const ferro = (w: number) => new THREE.BoxGeometry(w, w, w, 10, 10, 10);

/** O bloco em brasa entra na água: a energia sai dele, nunca o contrário. */
const mergulha: Lugar = v => {
  chao(v, Y - .15, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 5.5, brasa = { value: 1 }, w = .95; tanque(v, 3.3, 2.1, 1.7, [X, Y, 0]); agua(v, 3.24, 1.7, 1.64, [X, Y + .02, 0], { opaco: .26 }); const B = v.malha(ferro(w), { ...ACO, cor: '#59606c', lustro: .25, contorno: .2, luz: .1, uniforms: { brasa }, cabeca: 'uniform float brasa;', pinta: 'cor = mix(cor, vec3(1., .22, .02), brasa * .95); cor += vec3(.7, .12, .0) * brasa;' }), R = [0, 1, 2, 3, 4, 5].map(i => corrente(v, 12, CALOR, u => { const a = i * PI / 3 + .3; return v3(X - .35 + cos(a) * (.45 + .95 * u), Y + .62 + sin(a) * (.4 + .5 * u) * .9, .35 + .3 * u); }, .045, .08)), T = termometro(v, 1.7, { em: [X + 1.25, Y + .75, .45] });
  v.ponto('b', () => B.position.clone().add(v3(0, .5, .5))); v.ponto('q', () => v3(X + .75, Y + 1.05, .7)); v.ponto('a', () => v3(X + 1.0, Y + 1.72, .5)); return t => { po(t); const s = gira(t, 12, .53), cai = trecho(s, .04, .16) - trecho(s, .93, 1), k = trecho(s, .16, .85) * (1 - trecho(s, .93, 1)); B.position.set(X - .35, Y + .52 + 2.3 * (1 - cai), .1); B.rotation.y = .5; brasa.value = 1 - .96 * k; R.forEach(c => c(t * .4, cai > .98 ? max(0, 1 - k * 1.08) : 0)); T.marca(.2 + .25 * k); };
};
/** As mesmas 1100 calorias em 100 g de água e em 100 g de ferro. */
const sensivel: Lugar = v => {
  chao(v, Y - .15, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), X = [4.35, 6.35], b = Y + .95; X.forEach(x => { bico(v, .62, { em: [x, Y - .1, 0] }, .4); v.malha(new THREE.TorusGeometry(.55, .03, 12, 60).rotateX(PI / 2), ACO, { em: [x, b - .03, 0] }); v.muitas(new THREE.CylinderGeometry(.026, .034, 1.0, 12), ACO, 3, (i, o) => { const a = i * PI * 2 / 3 + .5; o.position.set(x + cos(a) * .55, Y + .4, sin(a) * .55); }); }); vidro(v, [[.01, 0], [.56, 0], [.6, .05], [.6, 1.05], [.64, 1.1]], { em: [X[0], b, 0] }); v.malha(new THREE.CylinderGeometry(.56, .56, .62, 60).translate(0, .31, 0), { cor: '#4ab8f0', opaco: .34, contorno: .9, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, { em: [X[0], b + .03, 0], ordem: 5 });
  const brasa = { value: 0 }; v.malha(ferro(.5), { ...ACO, cor: '#666e7a', uniforms: { brasa }, cabeca: 'uniform float brasa;', pinta: 'cor = mix(cor, vec3(.75, .45, .35), brasa * .14);' }, { em: [X[1], b + .27, 0], gira: [0, .5, 0] }); const T = X.map(x => termometro(v, 1.75, { em: [x + .82, Y + .75, .2] })), P = [placar(v, ['+0 °C', '+3 °C', '+6 °C', '+8 °C', '+11 °C'], .28, FRIO, 4), placar(v, ['+0 °C', '+25 °C', '+50 °C', '+75 °C', '+100 °C'], .28, QUENTE, 5)]; let u = 0; v.ponto('a', () => v3(X[0] - .1, b + .72, .5)); v.ponto('f', () => v3(X[1], b + .58, .4)); v.ponto('q', () => v3(5.35, Y + .1, .6));
  return t => { po(t); const s = gira(t, 10, .62); u = trecho(s, .05, .62) - trecho(s, .93, 1); brasa.value = u; T[0].marca(.16 + .085 * u); T[1].marca(.16 + .77 * u); const i = Math.round(u * 4); P[0](i, v3(X[0] + .15, b + 1.55, .3)); P[1](i, v3(X[1] + .1, b + 1.55, .3)); };
};
/** O fogo não para e o termômetro não sobe: o gelo está derretendo. */
const patamar: Lugar = v => {
  chao(v, Y - .3, '#4a3428', '#241812'); const po = poeira(v, 110, '#ffe8c0', .018), X = 5.4, B = Y + .75, R = 1.15; bico(v, .72, { em: [X, Y - .25, 0] }, .45); v.malha(new THREE.TorusGeometry(R * .9, .035, 12, 80).rotateX(PI / 2), ACO, { em: [X, B - .03, 0] }); v.muitas(new THREE.CylinderGeometry(.034, .045, 1.05, 14), ACO, 3, (i, o) => { const a = i * PI * 2 / 3 + .5; o.position.set(X + cos(a) * R * .9, Y + .18, sin(a) * R * .9); }); vidro(v, [[.01, 0], [R, 0], [R + .05, .06], [R + .05, 1.55], [R + .1, 1.6]], { em: [X, B, 0] }); const A = v.malha(new THREE.CylinderGeometry(R, R, 1, 70).translate(0, .5, 0), { cor: '#4ab8f0', opaco: .3, contorno: .9, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, { em: [X, B + .02, 0], ordem: 5 }), G = [0, 1, 2].map(i => gelos(v, 1.25, { em: [X, B, 0], gira: [0, i * 2.1, 0] })), T = termometro(v, 2.15, { em: [X + 1.75, Y + .55, .3] }), P = placar(v, ['0 °C', '20 °C'], .34, '#ffffff', 3); let k = .4; v.ponto('g', () => v3(X - .3, B + 1.05, .7)); v.ponto('t', () => v3(X + 1.85, Y + .55 + T.y(.3), .4)); v.ponto('f', () => v3(X + .15, Y + .4, .4));
  return t => { po(t); const s = gira(t, 14, .87); k = trecho(s, .02, .78); const n = .5 + .4 * k; A.scale.y = n; G.forEach((g, i) => { const e = max(.001, (1 - k * (1 + .1 * i))) ** .5, a = i * 2.1; g.position.set(X + cos(a) * .42, B + n - .08 + .02 * sin(t + i), sin(a) * .4); g.scale.setScalar(e); g.rotation.y = a + t * .05; }); const q = trecho(s, .8, .96); T.marca(.3 + .2 * q); P(q > .5 ? 1 : 0, v3(X + 1.95, Y + .1, .5)); };
};
/** Cem gramas, de gelo a −10 °C até água a 20 °C: 500, 8000 e 2000 calorias. */
const etapas: Lugar = v => {
  chao(v, Y - .4, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), f = (q: number) => (q < 500 ? -10 + q / 50 : q < 8500 ? 0 : (q - 8500) / 100), G = grafico(v, { em: [4.15, Y + .15, 0], w: 3.4, h: 2.15, T: 10500, Y: [-12, 24], nomes: ['Q', '°C'], curvas: [{ f, cor: CALOR }], marcas: [['−10', -500, -10], ['20', 9350, 20]] }), P = placar(v, ['500 cal', '8 500 cal', '10 500 cal'], .3, RES, 6); v.ponto('g', () => v3(G.px(420), G.py(-6), .1)); v.ponto('l', () => v3(G.px(4400), G.py(1), .1)); v.ponto('a', () => v3(G.px(9700), G.py(10), .1)); return t => { po(t); const q = 10500 * volta(t + 5.0, 11, .15); G.poe(q); P(q < 4000 ? 0 : q < 9400 ? 1 : 2, v3(G.px(5200), G.py(18), .1)); };
};
/** Cede um, recebe o outro: 200 g a 80 °C e 300 g a 20 °C param em 44 °C. */
const mistura: Lugar = v => {
  chao(v, Y - .15, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), X = 5.6, W = 3.6, H = 1.45, D = 1.3, c = X - W / 2 + W * .4; tanque(v, W + .06, H + .3, D + .06, [X, Y - .02, 0]); agua(v, W, H, D, [X, Y, 0], { opaco: .16 }); const A = soltas(v, 52, .062, [X, Y, 0], [W, H, D]), B = soltas(v, 78, .062, [X, Y, 0], [W, H, D]), L = v.malha(new THREE.BoxGeometry(.05, H + .35, D), { cor: '#dfe8f2', opaco: .45, denso: true, contorno: 1.2, borda: '#ffffff', lustro: 1.2, relevo: 0 }, { ordem: 8 }), T = [termometro(v, 1.6, { em: [X - 1.45, Y + .65, .4] }), termometro(v, 1.6, { em: [X + 1.3, Y + .65, .4] })], P = placar(v, ['80 °C e 20 °C', '60 °C e 31 °C', '44 °C'], .3, '#ffffff', 7);
  v.ponto('a', () => v3(X - 1.0, Y + 1.0, .7)); v.ponto('b', () => v3(X + .55, Y + 1.0, .7)); return t => { po(t); const s = gira(t, 13, .95), abre = trecho(s, .14, .24) * (1 - trecho(s, .95, 1)), k = trecho(s, .2, .55) * (1 - trecho(s, .95, 1)), a = 80 - 36 * k, b = 20 + 24 * k; L.position.set(c, Y + H / 2 + .1 + abre * 2.2, 0); L.visible = abre < .98; A(t, a / 80, [0, .4 + .6 * k]); B(t, b / 80 * .9, [.4 - .4 * k, 1]); T[0].marca(a / 100); T[1].marca(b / 100); P(k < .2 ? 0 : k < .92 ? 1 : 2, v3(X, Y + H + .75, .3)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const calorSensivelLatente: Mergulho = {
  id: 'summary-fisica-calor-sensivel-e-calor-latente', materia: 'fisica', orgaos: ['termometro', 'bunsen', 'gelos'], nome: 'Para onde foi a energia',
  atos: [
    { trilho: 'Em trânsito', quando: 'Assim que se tocam', onde: 'Do ferro para a água', titulo: ['Sai do quente.', 'Entra no frio.'], tom: 'torax', lugar: mergulha, dura: 11,
      texto: 'O ferro em brasa cede energia, a água recebe. Essa energia que passa por causa da diferença de temperatura é o calor, e o sentido é sempre este: do mais quente para o mais frio. Uma geladeira faz o contrário, mas gasta trabalho para isso. Quando as temperaturas empatam, o calor para.',
      gancho: 'Quanto cada um esquenta?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Cede', em: 'b', d: 4, nota: 'Perde a brasa à medida que a energia vai embora.' }, { t: 'Calor', em: 'q', d: 4, nota: 'Uma caloria vale 4,2 joules. As duas unidades caem.' }, { t: 'Recebe', em: 'a', d: 4, nota: 'A água esquenta pouco: há muita, e ela resiste a esquentar.' }] },
    { trilho: 'Calor sensível', quando: 'Com 1100 calorias', onde: 'Em 100 g de cada', titulo: ['O mesmo calor.', 'Onze graus ou cem.'], tom: 'bancada', lugar: sensivel, dura: 10,
      texto: 'Os dois recebem 1100 calorias. A água sobe 11 °C, o ferro sobe 100 °C. A diferença está no calor específico: 1 caloria esquenta 1 grama de água em 1 °C, e o ferro pede só 0,11. A conta é Q = m·c·ΔT. Por isso a areia queima o pé e o mar, ao lado, continua fresco.',
      gancho: 'E se a temperatura não subir?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Água: c = 1', em: 'a', d: 4, nota: '1100 = 100 × 1 × 11. Precisa de muita energia por grau.' }, { t: 'Ferro: c = 0,11', em: 'f', d: 4, nota: '1100 = 100 × 0,11 × 100. Esquenta e esfria depressa.' }, { t: 'Fogo igual', em: 'q', d: 4, nota: 'A mesma chama, pelo mesmo tempo, nos dois casos.' }],
      previsao: { pergunta: 'Com o fogo aceso sob gelo derretendo, o termômetro…', opcoes: ['sobe', 'fica em 0 °C'], certa: 1, porque: 'Toda a energia vai para a mudança de estado.' } },
    { trilho: 'Calor latente', quando: 'Até o último gelo', onde: 'Num copo no fogo', titulo: ['O fogo não para.', 'O termômetro, sim.'], tom: 'ceu', lugar: patamar, dura: 13,
      texto: 'Enquanto houver gelo, a temperatura fica em 0 °C. A energia do fogo solta as moléculas umas das outras: são 80 calorias para cada grama. Como ΔT é zero, Q = m·c·ΔT daria zero, e estaria errado. Aqui a conta é Q = m·L. Para ferver é muito mais: 540 calorias por grama.',
      gancho: 'E quando há as duas coisas?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Gelo e água', em: 'g', d: 4, nota: 'Juntos e em equilíbrio, só podem estar a 0 °C.' }, { t: 'Parado', em: 't', d: 4, nota: 'Volta a subir só depois que o gelo acaba.' }, { t: 'Energia entrando', em: 'f', d: 4, nota: 'A energia não some: fica guardada na água líquida.' }] },
    { trilho: 'As etapas', quando: 'De −10 °C a 20 °C', onde: 'No gráfico', titulo: ['Três trechos.', 'Três contas.'], tom: 'noite', lugar: etapas, dura: 12,
      texto: 'Cem gramas de gelo a −10 °C. Primeiro o gelo esquenta: 100 × 0,5 × 10 = 500 cal. Depois derrete: 100 × 80 = 8000 cal. Por fim a água esquenta: 100 × 1 × 20 = 2000 cal. Total: 10 500 cal. O derretimento sozinho leva mais de três quartos. Nunca pule o trecho plano.',
      gancho: 'E sem fogo, só misturando?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gelo: 500', em: 'g', d: 4, nota: 'O gelo tem c = 0,5: metade do da água líquida.' }, { t: 'Fusão: 8000', em: 'l', d: 4, nota: 'Trecho plano: energia entra, temperatura não muda.' }, { t: 'Água: 2000', em: 'a', d: 4, nota: 'Agora a conta usa o c da água líquida, que vale 1.' }],
      previsao: { pergunta: 'Misturar 200 g a 80 °C com 300 g a 20 °C dá…', opcoes: ['50 °C', '44 °C'], certa: 1, porque: 'Há mais água fria, e ela puxa o resultado para o lado dela.' } },
    { trilho: 'A mistura', quando: 'Ao tirar a divisória', onde: 'Num tanque isolado', titulo: ['O que um perde,', 'o outro ganha.'], tom: 'tarde', lugar: mistura, dura: 12,
      texto: 'Sem perdas, os calores somam zero: 200 × (T − 80) + 300 × (T − 20) = 0. Dá T = 44 °C, e não a média 50. Se houver gelo, confira primeiro se a energia basta para derreter tudo.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: '200 g a 80 °C', em: 'a', d: 4, nota: 'Perde 200 × 36 = 7200 calorias até o empate.' }, { t: '300 g a 20 °C', em: 'b', d: 4, nota: 'Ganha 300 × 24 = 7200 calorias. A conta fecha.' }] },
  ],
  fecho: 'Mudou a temperatura? Use m·c·ΔT. Mudou o estado? Use m·L. Mudaram as duas coisas? Some por trechos.',
};
