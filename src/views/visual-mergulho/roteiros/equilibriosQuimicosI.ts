import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { seta } from '../pecasQuimica';
import { letreiros, monte, reacao } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { corrente, feixes } from '../pecasEcologia';
import { caixaDeVidro, GAS, gasNaCaixa, muda, poe } from '../pecasCalor';

const { exp, min } = Math, ciclo = (t: number, s: number) => (t % s) / s;
const CASTANHO = '#c8602a';

/** De N₂O₄ incolor a uma mistura castanha que para de mudar de cor. */
const frasco: Lugar = v => {
  const Y = -2.75, X = 5.95, W = 4, H = 2.9, D = 1.6, n = 26; chao(v, Y - .06, '#4a3424', '#1a100a'); const po = poeira(v, 110, '#ffe0c0', .018), a = gasNaCaixa(v, muda('N2O4', 8), { ...GAS }, n, [W, H, D], .42, [X, Y, 0]), b = gasNaCaixa(v, muda('NO2', 8), { ...GAS }, n, [W, H, D], .44, [X, Y, 0]); caixaDeVidro(v, W, H, D, [X, Y, 0]); const cor = v.malha(new THREE.BoxGeometry(W * .98, H * .98, D * .98), { cor: CASTANHO, opaco: .4, contorno: .2, relevo: 0, luz: .25 }, { em: [X, Y + H / 2, 0], ordem: 4 }), u = (cor.material as THREE.ShaderMaterial).uniforms;
  const chave = Object.keys(u).find(k => k === 'opaco'), limpa = chave ? (x: number) => { u[chave].value = x; } : (x: number) => { cor.visible = x > .02; }; v.ponto('i', () => v3(X - 1.1, Y + 1.9, .8)); v.ponto('c', () => v3(X + 1.2, Y + .8, .8)); v.ponto('v', () => v3(X + 1.6, Y + H, .8));
  return t => { po(t); const c = ciclo(t, 16), s = min(1, (1 - exp(-c * 7)) * 1.02) * (1 - trecho(c, .95, 1)); limpa(.42 * s); a(t * .8, i => (i / n < 1 - .5 * s ? 1 : 0)); b(t * .9, i => (i / n < s * .95 ? 1 : 0)); };
};

/** Lado a lado, na mesma cadência: uma se quebra enquanto duas se juntam. */
const dois: Lugar = v => {
  const po = poeira(v, 140, '#ffe0c8', .02), X = 5.95, y1 = .25, y2 = -1.95, A = reacao(v, [['N2O4', 0, 0]], [['NO2', -.95, 0], ['NO2', .95, 0]], { em: [X, y1, 0] }), B = reacao(v, [['NO2', -.95, 0], ['NO2', .95, 0]], [['N2O4', 0, 0]], { em: [X, y2, 0] }); seta(v, v3(X - .75, -.76, .2), v3(X + .75, -.76, .2), .05, '#ffd24a'); seta(v, v3(X + .75, -1.02, .2), v3(X - .75, -1.02, .2), .05, '#8ae4ff');
  v.ponto('d', () => v3(X + .55, y1 + .35, .4)); v.ponto('i', () => v3(X + .55, y2 + .35, .4)); v.ponto('v', () => v3(X + .85, -.88, .2)); return t => { po(t); const c = ciclo(t, 8), u = trecho(c, .15, .45) * (1 - trecho(c, .96, 1)); A.move(u, t); B.move(u, t); };
};

const curvas: Lugar = v => {
  const Y = -2.6, x0 = 4.2, L = 3.9, po = poeira(v, 120, '#d8e8ff', .02), d = (u: number) => 1.25 + 1.75 * exp(-u * 6), i = (u: number) => 1.25 * (1 - exp(-u * 6)), p = (f: (u: number) => number, z: number) => Array.from({ length: 40 }, (_, k) => v3(x0 + L * k / 39, Y + f(k / 39), z)); v.tubo(p(d, .05), .06, { cor: '#ffb03a', luz: .35, contorno: .7, borda: '#fff0c8', lustro: 1.2, relevo: 0 }, {}, 120, 16); v.tubo(p(i, 0), .06, { cor: '#4ac0ff', luz: .35, contorno: .7, borda: '#e0f8ff', lustro: 1.2, relevo: 0 }, {}, 120, 16);
  seta(v, v3(x0, Y - .1, 0), v3(x0 + L + .35, Y - .1, 0), .03, '#ffffff'); seta(v, v3(x0, Y - .1, 0), v3(x0, Y + 3.3, 0), .03, '#ffffff'); letreiros(v, [['tempo', x0 + L - .2, Y - .38, 0], ['velocidade', x0 + .95, Y + 3.35, 0]], .27, '#ffffff', {}, 5); const b = [0, 1].map(k => v.malha(bola(.14, 30), { cor: k ? '#a8e8ff' : '#ffe0a0', luz: .7, contorno: .6, relevo: 0 })), te = .62; v.malha(new THREE.BoxGeometry(.02, 1.5, .02), { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0 }, { em: [x0 + L * te, Y + .65, 0] });
  v.ponto('d', () => v3(x0 + L * .14, Y + d(.14), .1)); v.ponto('i', () => v3(x0 + L * .14, Y + i(.14), .1)); v.ponto('e', () => v3(x0 + L * .68, Y + 1.27, .1)); return t => { po(t); const u = min(1, ciclo(t, 10) * 1.15); b[0].position.set(x0 + L * u, Y + d(u), .08); b[1].position.set(x0 + L * u, Y + i(u), .12); };
};

/** 2 N₂, 1 H₂ e 4 NH₃ em 1 litro: Kc = 16 ÷ 2 = 8. */
const conta: Lugar = v => {
  const Y = -2.5, W = 1.15, X = [4.7, 6.0, 7.3], po = poeira(v, 120, '#e4dcff', .02); chao(v, Y - .42, '#3a3464', '#141030'); const col = [['N2', 2, '[N₂] = 2'], ['H2', 1, '[H₂] = 1'], ['NH3', 4, '[NH₃] = 4']] as const, M: THREE.Object3D[] = []; col.forEach(([f, n], i) => { caixaDeVidro(v, W, 2.6, .8, [X[i], Y, 0]); for (let k = 0; k < n; k++) M.push(poe(v, f, .62, { em: [X[i], Y + .36 + k * .62, 0], gira: [0, k, 0] })); });
  letreiros(v, col.map(([, , s], i) => [s, X[i], Y - .08, .95] as const), .24, '#ffffff', {}, 5); letreiros(v, [['Kc = 4² ÷ (2 × 1³) = 8', 6.0, Y + 3.05, .2]], .36, '#ffe08a', {}, 10); v.ponto('r', () => v3(X[1], Y + .5, .45)); v.ponto('n', () => v3(X[0], Y + 1.05, .45)); v.ponto('p', () => v3(X[2], Y + 2.0, .45)); return t => { po(t); M.forEach((m, k) => { m.rotation.y = k + t * .25; }); };
};

/** Calcário no forno fechado: muito ou pouco sólido, o mesmo CO₂. */
const calcario: Lugar = v => {
  const Y = -2.75, W = 1.95, H = 2.6, D = 1.5, X = [4.85, 7.25]; chao(v, Y - .06, '#5a3a2a', '#1e100a'); const po = poeira(v, 110, '#ffe4c8', .018), g = X.map(x => gasNaCaixa(v, muda('CO2', 9), { ...GAS }, 9, [W, H - 1.0, D], .42, [x, Y + .95, 0])), pedra = { cor: '#f0e8dc', mancha: '#b8a890', manchas: .5, relevo: .3, grao: 5, contorno: .4, borda: '#ffffff', lustro: .3 }; X.forEach((x, i) => { caixaDeVidro(v, W, H, D, [x, Y, 0]); monte(v, i ? .045 : .32, new THREE.DodecahedronGeometry(1, 1), i ? .06 : .085, i ? 60 : 150, pedra, { em: [x, Y + .03, 0] }); });
  letreiros(v, [['CaCO₃ ⇌ CaO + CO₂', 6.05, Y + H + .42, 0]], .34, '#ffe0b0', {}, 8); v.ponto('m', () => v3(X[0] - .1, Y + .45, .5)); v.ponto('p', () => v3(X[1] - .05, Y + .2, .4)); v.ponto('g', () => v3(X[1] + .3, Y + 1.7, .6)); return t => { po(t); g.forEach(q => q(t * 1.1)); };
};

/** O CO₂ do ar entra no mar e gasta o carbonato que o coral usaria. */
const mar: Lugar = v => {
  const Y = -2.8; chao(v, Y, '#3a90a0', '#124452'); const po = poeira(v, 220, '#d8fbff', .02); feixes(v, 7, Y, 6); ([['coral', 3.2, 5.0, -.4, .3], ['coral-cerebro', 2.0, 7.35, .3, 1.1], ['coral', 2.0, 8.3, -1.4, 2.1]] as const).forEach(([n, d, x, z, g]) => { const G = v.grupoVazio({ em: [x, 0, z], gira: [0, g, 0] }); criatura(v, n, d, { pai: G }, { contorno: .4, borda: '#ffe0d0', lustro: .4 }); encosta(G, Y - .08); });
  const c = corrente(v, muda('CO2', 9), { ...GAS }, 9, .4, (i, u) => v3(5.2 + (i % 5) * .7 + .2 * Math.sin(i + u * 5), 1.9 - u * 2.5, .3 + .4 * Math.sin(i * 2.1)), .07), h = soltos(v, bola(.07, 18), { cor: '#fff2a0', luz: .8, contorno: .6, relevo: 0 }, 26, () => v3(v.entre(4.6, 8), v.entre(-2, .4), v.entre(-.4, 1)), 1, {}, .22); v.ponto('c', () => v3(6.6, .75, .5)); v.ponto('h', () => v3(6.1, -.75, .9)); v.ponto('r', () => v3(5.0, Y + 1.5, .3)); return t => { po(t); c(t); h.passo(t); };
};

/** Gota a gota: a água entrega CO₂ ao ar da caverna, e a pedra se refaz. */
const caverna: Lugar = v => {
  const po = poeira(v, 120, '#ffe8c8', .02), X = 6.0, T = 1.65, G = v.grupoVazio({ em: [X, 0, -.5], gira: [0, .25, 0] }); criatura(v, 'estalactites', 6.2, { pai: G }, { contorno: .4, borda: '#fff0d8', lustro: .9, relevo: .05 }); encosta(G, T, 'topo'); v.malha(bola(1, 60), { cor: '#1c5a6c', opaco: .8, contorno: .25, borda: '#8ad8e8', lustro: 1.6, relevo: .02 }, { em: [X, -2.85, -.2], escala: [2.7, .07, 1.5], ordem: 5 });
  const g = soltos(v, bola(1, 20), { cor: '#c8f0ff', opaco: .8, contorno: 1.3, borda: '#ffffff', lustro: 2.4, relevo: 0 }, 7, i => v3(X - 1.6 + i * .53, -.95 - .35 * Math.sin(i * 2.3), .15), () => .07, { ordem: 8 }, 0), q = Array.from({ length: 7 }, (_, i) => (i * .37) % 1), c = corrente(v, muda('CO2', 9), { ...GAS }, 7, .3, (i, u) => v3(X - 1.4 + i * .5 + .3 * Math.sin(i + u * 4), -1.3 + u * 1.2, .8 + u * .4), .06);
  v.ponto('p', () => v3(X - .9, .05, .6)); v.ponto('g', () => v3(X + .55, -1.75, .3)); v.ponto('c', () => v3(X + 1.5, -.7, .9)); return t => { po(t); c(t); g.passo(t, (i, e) => { const u = (q[i] + t * .11) % 1, k = u < .55 ? 0 : (u - .55) / .45; e.y -= k * k * 1.85; return u < .55 ? .3 + u * 1.25 : 1; }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const equilibriosQuimicosI: Mergulho = {
  id: 'qui-equilibrio-acidificacao', materia: 'quimica', orgaos: ['coral', 'coral-cerebro', 'estalactites'], nome: 'Parado só por fora',
  atos: [
    { trilho: 'A cor', quando: 'Nos primeiros instantes', onde: 'Numa caixa fechada', titulo: ['Ficou castanho', 'e parou de mudar.'], tom: 'torax', lugar: frasco, dura: 16,
      texto: 'A caixa começa só com N₂O₄, que não tem cor. Ele vai se partindo em NO₂, castanho, e o gás escurece. Depois de um tempo a cor estaciona. Ainda sobra N₂O₄ e as quantidades não mudam mais: o sistema chegou ao equilíbrio.',
      gancho: 'Então a reação terminou?', planos: plano, retrato: .7,
      rotulos: [{ t: 'N₂O₄', em: 'i', d: 4, nota: 'Incolor. Parte dele continua ali no equilíbrio.' }, { t: 'NO₂', em: 'c', d: 4, nota: 'Castanho. É este gás que dá cor à mistura.' }, { t: 'Caixa fechada', em: 'v', d: 4, nota: 'Se o gás escapasse, não haveria equilíbrio.' }],
      previsao: { pergunta: 'Quando a cor estaciona, as reações…', opcoes: ['pararam', 'continuam, no mesmo ritmo'], certa: 1, porque: 'O equilíbrio é dinâmico: a direta e a inversa ocorrem com velocidades iguais.' } },
    { trilho: 'Por dentro', quando: 'No equilíbrio', onde: 'Entre as moléculas', titulo: ['Uma se parte.', 'Outra se forma.'], tom: 'nucleo', lugar: dois, dura: 8,
      texto: 'Em cima, um N₂O₄ se quebra em dois NO₂. Embaixo, no mesmo instante, dois NO₂ se juntam num N₂O₄. As duas reações nunca param. Como ocorrem no mesmo ritmo, uma desfaz o que a outra faz, e o total de cada substância fica igual.',
      gancho: 'Como elas chegaram ao mesmo ritmo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Reação direta', em: 'd', d: 4, nota: 'N₂O₄ → 2 NO₂. É a que forma o gás castanho.' }, { t: 'Reação inversa', em: 'i', d: 4, nota: '2 NO₂ → N₂O₄. É a que refaz a molécula incolor.' }, { t: 'Setas iguais', em: 'v', d: 4, nota: 'Iguais em velocidade, não em quantidade de substância.' }] },
    { trilho: 'O encontro', quando: 'Do começo ao equilíbrio', onde: 'No gráfico das velocidades', titulo: ['Uma desce, outra sobe,', 'até se encontrarem.'], tom: 'agua', lugar: curvas, dura: 10,
      texto: 'No começo só há reagente, e a reação direta é rápida. Ela gasta reagente e desacelera. A inversa parte do zero e acelera conforme surge produto. Quando as curvas se tocam, as velocidades são iguais. Dali em diante, as concentrações ficam constantes.',
      gancho: 'Quanto sobra de cada um?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Direta', em: 'd', d: 4, nota: 'Cai porque o reagente vai sendo consumido.' }, { t: 'Inversa', em: 'i', d: 4, nota: 'Sobe porque o produto vai se acumulando na caixa.' }, { t: 'Equilíbrio', em: 'e', d: 4, nota: 'As velocidades são iguais e diferentes de zero.' }] },
    { trilho: 'Kc', quando: 'Medindo no equilíbrio', onde: 'Num litro de mistura', titulo: ['Produtos em cima,', 'reagentes embaixo.'], tom: 'nervo', lugar: conta, dura: 12,
      texto: 'Em N₂ + 3 H₂ ⇌ 2 NH₃, mediram-se 2, 1 e 4 mol/L. Kc é o produto elevado ao coeficiente, dividido pelos reagentes, também elevados: 4² ÷ (2 × 1³) = 8. Acima de 1, há mais produtos na expressão. Só a temperatura muda o valor de Kc.',
      gancho: 'Entra tudo na conta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Amônia', em: 'p', d: 4, nota: 'Coeficiente 2: entra ao quadrado, em cima.' }, { t: 'Nitrogênio', em: 'n', d: 4, nota: 'Coeficiente 1: entra sem expoente, embaixo.' }, { t: 'Hidrogênio', em: 'r', d: 4, nota: 'Coeficiente 3: entra elevado ao cubo, embaixo.' }],
      previsao: { pergunta: 'Juntar mais N₂ na mesma temperatura muda o Kc?', opcoes: ['Muda', 'Não muda'], certa: 1, porque: 'As concentrações se ajustam até a conta dar 8 outra vez.' } },
    { trilho: 'O sólido', quando: 'Aquecendo calcário', onde: 'Em dois fornos fechados', titulo: ['Muita pedra ou pouca:', 'o mesmo gás.'], tom: 'sangue', lugar: calcario, dura: 12,
      texto: 'À esquerda há muito sólido, e à direita, pouco. Na mesma temperatura, a concentração de CO₂ no equilíbrio é igual. Sólidos e líquidos puros têm concentração fixa e ficam fora da expressão. Por isso, aqui, Kc = [CO₂].',
      gancho: 'E num sistema do tamanho do mar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Muito sólido', em: 'm', d: 4, nota: 'CaCO₃ e CaO juntos. A quantidade não entra em Kc.' }, { t: 'Pouco sólido', em: 'p', d: 4, nota: 'Basta existir um pouco de cada um para haver equilíbrio.' }, { t: 'CO₂', em: 'g', d: 4, nota: 'O único gás da equação, e o único dentro de Kc.' }] },
    { trilho: 'O mar', quando: 'Com mais CO₂ no ar', onde: 'Num recife', titulo: ['O gás entra.', 'O carbonato some.'], tom: 'agua', lugar: mar, dura: 12,
      texto: 'O CO₂ do ar se dissolve e, com a água, forma ácido carbônico, que libera H⁺ e bicarbonato. Quanto mais CO₂ entra, mais H⁺ aparece e menor é o pH. Parte desse H⁺ se liga ao carbonato, CO₃²⁻, e sobra menos dele para corais e conchas formarem CaCO₃.',
      gancho: 'E o caminho de volta existe?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂', em: 'c', d: 4, nota: 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Entrou CO₂, vai para a direita.' }, { t: 'H⁺', em: 'h', d: 4, nota: 'Está ampliado: na água do mar ele é raríssimo.' }, { t: 'Coral', em: 'r', d: 4, nota: 'O esqueleto é de CaCO₃ e depende do carbonato da água.' }] },
    { trilho: 'A rocha', quando: 'Gota a gota', onde: 'Numa caverna', titulo: ['A chuva leva a pedra.', 'A gota a devolve.'], tom: 'torax', lugar: caverna, dura: 12,
      texto: 'CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻. A chuva, com CO₂, dissolve o calcário: é o intemperismo, para a direita. Na caverna, a gota perde CO₂ para o ar, e o calcário volta a ser sólido.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Estalactite', em: 'p', d: 4, nota: 'CaCO₃ depositado aos poucos, ao longo de milhares de anos.' }, { t: 'Gota', em: 'g', d: 4, nota: 'Traz Ca²⁺ e HCO₃⁻ dissolvidos da rocha de cima.' }, { t: 'CO₂ que sai', em: 'c', d: 4, nota: 'Retirar um reagente puxa o equilíbrio para a esquerda.' }],
      previsao: { pergunta: 'Se o ar da caverna tivesse muito mais CO₂, a estalactite cresceria…', opcoes: ['mais devagar', 'mais depressa'], certa: 0, porque: 'A gota perderia menos CO₂, e menos calcário se depositaria.' } },
  ],
  fecho: 'No equilíbrio, as duas reações continuam no mesmo ritmo. Só a temperatura muda Kc.',
};
