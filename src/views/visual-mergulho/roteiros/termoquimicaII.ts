import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, encosta, poeira, vista } from '../pecasGenetica';
import { seta, termometro } from '../pecasQuimica';
import { escritos, letreiros, reacao } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { caixaDeVidro, calor, GAS, gasNaCaixa, gelos, muda, nivel, poe } from '../pecasCalor';

const { sin, cos, max, min } = Math, ciclo = (t: number, s: number) => (t % s) / s;

const ligacoes: Lugar = v => {
  const po = poeira(v, 140, '#ffe0c8', .02), X = 5.9, R = reacao(v, [['H2', -.9, .1], ['Cl2', .75, .1]], [['HCl', -.85, .75], ['HCl', .75, -.7]], { em: [X, -.95, 0], escala: 1.15 }), entra = calor(v, 10, .9, 2.3, 0, [X, -.95, 0], '#5ad0ff', false), sai = calor(v, 12, .9, 2.6, 0, [X, -.95, 0], '#ffa04a', true);
  const e = escritos(v, ['quebrar: +678 kJ', 'formar: −862 kJ'], .34, '#ffffff', {}, 6); v.ponto('a', () => v3(X - .85, -.5, .4)); v.ponto('b', () => v3(X + .85, -.2, .5)); 
  return t => { po(t); const c = ciclo(t + .5, 14), u = trecho(c, .12, .3) * .5 + trecho(c, .42, .62) * .5; R.move(u, t); entra(t); sai(t); e(0, v3(X, c < .42 ? -2.75 : 99, .2)); e(1, v3(X, c < .42 ? 99 : -2.75, .2)); };
};

/** Prateleira das entalpias de formação: os elementos ficam no zero. */
const formacao: Lugar = v => {
  const po = poeira(v, 130, '#ffe8c0', .02), y = (h: number) => .35 + h * .0083, X = 5.95, L = [['CH4', -75, 1.35], ['H2O', -286, -1.2], ['CO2', -394, 1.0]] as const; nivel(v, X, y(0), 4.3, '#e8c05a'); (['H2', 'O2', 'C'] as const).forEach((f, i) => poe(v, f, .5, { em: [X - 1.4 + i * .85, y(0) + .24, 0] }));
  L.forEach(([f, h, x], i) => { nivel(v, X + x, y(h), 1.55, ['#8ac85a', '#4a9ae8', '#e0603a'][i]); poe(v, f, .5, { em: [X + x - .25, y(h) + .27, 0] }); }); letreiros(v, [['0', X + 1.75, y(0) + .26, .1], ['−75', X + 1.95, y(-75) + .24, .1], ['−286', X - .65, y(-286) + .26, .1], ['−394', X + 1.62, y(-394) + .26, .1]], .27, '#ffffff', {}, 4);
  v.ponto('z', () => v3(X - 1.85, y(0) + .06, .36)); v.ponto('w', () => v3(X - 1.25, y(-286) - .62, .36)); v.ponto('m', () => v3(X + 1.35, y(-75) - .62, .36)); v.ponto('c', () => v3(X + 1.0, y(-394) - .62, .36)); const b = v.malha(bola(.09, 24), { cor: '#ffffff', luz: .8, contorno: .5, relevo: 0 }); return t => { po(t); const k = Math.floor(t / 4) % 3, u = suave(ciclo(t, 4) * 1.3); b.position.set(X + L[k][2] + .62, y(L[k][1] * u) + .14, .3); };
};

/** O gás abre a porta: de meia caixa para a caixa inteira. */
const espalha: Lugar = v => {
  const Y = -2.75, X = 5.95, W = 4.1, H = 2.9, D = 1.6; chao(v, Y - .06, '#2c4a78', '#101c38'); const po = poeira(v, 110, '#d8ecff', .018); caixaDeVidro(v, W, H, D, [X, Y, 0]); const g = gasNaCaixa(v, muda('N2', 8), { ...GAS }, 46, [W, H, D], .42, [X, Y, 0]), P = v.malha(new THREE.BoxGeometry(.06, H, D), { cor: '#ffcf6a', opaco: .5, contorno: 1, borda: '#fff4d0', relevo: 0, lustro: 1 }, { em: [X, Y + H / 2, 0], ordem: 10 });
  v.ponto('g', () => v3(X - 1.2, Y + 1.7, .8)); v.ponto('p', () => v3(X, max(Y + .4, Y + H - .1), .8)); v.ponto('v', () => v3(X + 1.35, Y + .8, .8)); return t => { po(t); const c = ciclo(t, 14), s = trecho(c, .22, .5) * (1 - trecho(c, .94, 1)); P.scale.y = max(.001, 1 - s); P.position.y = Y + H * (.5 + .5 * s); g(t * .9, (_, p) => { p.x = -W / 2 + (p.x + W / 2) * (.5 + .5 * s); return 1; }); };
};

/** ΔH = +40 kJ contra TΔS, que cresce com o termômetro. Empatam em 400 K. */
const disputa: Lugar = v => {
  const Y = -2.75, X = 5.5; chao(v, Y, '#4a3a5a', '#1a1226'); const po = poeira(v, 120, '#ffe0f0', .018), k = .055, col = (x: number, cor: string) => { const g = new THREE.CylinderGeometry(.42, .42, 1, 60); g.translate(0, .5, 0); return v.malha(g, { cor, luz: .12, contorno: .9, borda: '#ffffff', lustro: 1.4, relevo: .02 }, { em: [x, Y, 0] }); }, A = col(X - .75, '#ff7a4a'), B = col(X + .55, '#4ab4ff'), T = termometro(v, 2.5, { em: [X + 2.0, Y + .45, 0] }); A.scale.y = 40 * k; v.malha(new THREE.BoxGeometry(2.7, .02, .02), { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0 }, { em: [X - .1, Y + 40 * k, .45] });
  const e = escritos(v, ['200 K', '300 K', '400 K', '500 K', 'ΔG > 0', 'ΔG = 0', 'ΔG < 0'], .32, '#ffffff', {}, 4); letreiros(v, [['ΔH', X - .75, Y - .2, .6], ['TΔS', X + .55, Y - .2, .6]], .3, '#ffffff', {}, 3); v.ponto('h', () => v3(X - .75, Y + 1.2, .45)); v.ponto('s', () => v3(X + .55, Y + .75, .45)); v.ponto('t', () => v3(X + 2.05, Y + 1.6, .15));
  return t => { po(t); const c = ciclo(t, 16), q = min(3, Math.floor(c * 4)), K = 200 + 100 * (q + (q ? trecho(c * 4 - q, 0, .3) - 1 : 0)), h = K * .1 * k; B.scale.y = max(.01, h); T.marca((K - 150) / 400); for (let i = 0; i < 4; i++) e(i, v3(X + 2.05, i === q ? Y - .2 : 99, .6)); [4, 5, 6].forEach((i, n) => e(i, v3(X - .1, (q < 2 ? 0 : q - 1) === n ? Y + 3.0 : 99, .2))); };
};

/** O mesmo gelo em dois ambientes: abaixo e acima de zero. */
const doisGelos: Lugar = v => {
  const Y = -2.6, XA = 4.75, XB = 7.25; chao(v, Y, '#3a6a94', '#16304a'); const po = poeira(v, 140, '#eaf6ff', .02), A = gelos(v, 2.1, { em: [XA, 0, 0], gira: [0, .3, 0] }), B = gelos(v, 2.1, { em: [XB, 0, 0], gira: [0, .3, 0] }); encosta(A, Y - .04); encosta(B, Y - .08); v.malha(bola(1, 50), { cor: '#4a9ac0', opaco: .5, contorno: .35, borda: '#c8ecff', lustro: 1.6, relevo: 0 }, { em: [XB, Y, .1], escala: [1.3, .06, 1.1], ordem: 6 });
  const TA = termometro(v, 1.9, { em: [XA + 1.05, Y + .5, -.2] }), TB = termometro(v, 1.9, { em: [XB + 1.05, Y + .5, -.2] }); TA.marca(.25); TB.marca(.72); letreiros(v, [['−10 °C', XA, Y - .25, 1.3], ['+10 °C', XB, Y - .25, 1.3]], .3, '#ffffff', {}, 4); const g = soltos(v, bola(1, 14), { cor: '#cdeeff', opaco: .7, contorno: 1.2, borda: '#ffffff', lustro: 2, relevo: 0 }, 10, i => v3(XB + cos(i * 2.4) * .62, Y + .7, sin(i * 2.4) * .5), () => .035, { ordem: 8 }, 0), q = Array.from({ length: 10 }, () => v.sorte());
  v.ponto('a', () => v3(XA - .2, Y + .8, .5)); v.ponto('b', () => v3(XB - .2, Y + .8, .5)); v.ponto('w', () => v3(XB + .5, Y + .06, .9)); return t => { po(t); g.passo(t, (i, e) => { const u = (q[i] + t * .3) % 1; e.y = Y + .05 + (e.y - Y) * (1 - u * u); return min(1, u * 6); }); A.rotation.y = .3 + .02 * sin(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const termoquimicaII: Mergulho = {
  id: 'summary-quimica-termoquimica-ii', materia: 'quimica', orgaos: ['gelos', 'termometro'], nome: 'O que decide se acontece',
  atos: [
    { trilho: 'Ligações', quando: 'Na hora da troca', onde: 'Entre H₂ e Cl₂', titulo: ['Quebrar custa.', 'Formar devolve.'], tom: 'sangue', lugar: ligacoes, dura: 14,
      texto: 'Para separar H₂ e Cl₂ é preciso pagar 436 + 242 = 678 kJ. Quando os átomos se juntam em duas moléculas de HCl, voltam 2 × 431 = 862 kJ. A conta fecha em 678 − 862 = −184 kJ. Sobrou energia, e a reação é exotérmica.',
      gancho: 'Precisa medir cada ligação?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ligação que quebra', em: 'a', d: 4, nota: 'Quebrar sempre absorve energia, em qualquer reação.' }, { t: 'Ligação que forma', em: 'b', d: 4, nota: 'Formar sempre libera energia, em qualquer reação.' }],
      previsao: { pergunta: 'Romper uma ligação química…', opcoes: ['libera energia', 'absorve energia'], certa: 1, porque: 'Separar átomos que se atraem exige energia. A liberação vem das ligações novas.' } },
    { trilho: 'Formação', quando: 'Partindo dos elementos', onde: 'Na régua das entalpias', titulo: ['Os elementos ficam', 'no zero da régua.'], tom: 'torax', lugar: formacao, dura: 12,
      texto: 'Por convenção, H₂, O₂ e grafite valem zero. Cada substância fica na altura da energia trocada ao ser formada. Para queimar metano, some os produtos e tire os reagentes: −394 + 2 × (−286) − (−75) = −891 kJ por mol, bem perto do valor medido.',
      gancho: 'Então descer é sempre o que acontece?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Elementos', em: 'z', d: 4, nota: 'Forma mais estável a 25 °C e 1 atm: entalpia zero.' }, { t: 'Metano', em: 'm', d: 4, nota: '−75 kJ/mol. Como é reagente, entra subtraindo.' }, { t: 'Água líquida', em: 'w', d: 4, nota: '−286 kJ/mol, multiplicada por 2 na equação.' }, { t: 'Gás carbônico', em: 'c', d: 4, nota: '−394 kJ/mol: é o ponto mais baixo desta régua.' }] },
    { trilho: 'Entropia', quando: 'Depois que a parede sobe', onde: 'Numa caixa de gás', titulo: ['Ninguém empurrou.', 'Mesmo assim, espalhou.'], tom: 'nucleo', lugar: espalha, dura: 14,
      texto: 'A parede sobe e o gás ocupa a caixa inteira sem trocar calor. Há muito mais maneiras de as moléculas se distribuírem no espaço todo do que apertadas em metade dele. A entropia, S, mede essa dispersão. Sólido tem pouca, líquido tem mais e gás tem muita.',
      gancho: 'Quem vence: a energia ou a dispersão?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gás', em: 'g', d: 4, nota: 'Cada molécula anda ao acaso. Voltar todas juntas é improvável.' }, { t: 'Espaço novo', em: 'v', d: 4, nota: 'Mais posições possíveis significam mais entropia: ΔS > 0.' }] },
    { trilho: 'Gibbs', quando: 'Esquentando aos poucos', onde: 'Entre ΔH e TΔS', titulo: ['A temperatura', 'desempata.'], tom: 'nervo', lugar: disputa, dura: 16,
      texto: 'Nesta reação, ΔH é +40 kJ e ΔS é +0,1 kJ/K. A coluna laranja não muda, e a azul cresce com a temperatura. A 300 K, ΔG = 40 − 30 = +10: não é espontânea. Em 400 K empata. Acima disso, TΔS passa ΔH, ΔG fica negativo e ela ocorre.',
      gancho: 'Isso acontece na sua cozinha?', planos: plano, retrato: .7,
      rotulos: [{ t: 'ΔH = +40 kJ', em: 'h', d: 4, nota: 'O custo em energia. Por ser positivo, atrapalha.' }, { t: 'TΔS', em: 's', d: 4, nota: 'O ganho por dispersar. Passe J para kJ antes da conta.' }, { t: 'Temperatura', em: 't', d: 4, nota: 'Sempre em kelvin na equação ΔG = ΔH − TΔS.' }],
      previsao: { pergunta: 'Com ΔH < 0 e ΔS > 0, a reação é espontânea…', opcoes: ['em qualquer temperatura', 'só em temperatura alta'], certa: 0, porque: 'Os dois termos ajudam: ΔG = ΔH − TΔS é sempre negativo.' } },
    { trilho: 'O gelo', quando: 'Num dia frio e num ameno', onde: 'Sobre duas mesas', titulo: ['O mesmo gelo,', 'dois destinos.'], tom: 'agua', lugar: doisGelos, dura: 12,
      texto: 'Derreter absorve calor (ΔH > 0) e espalha as moléculas (ΔS > 0). A −10 °C, o custo de energia vence e o gelo fica. A +10 °C, TΔS vence e ele derrete sozinho. A 0 °C, ΔG é zero, e gelo e água convivem. Espontâneo não quer dizer rápido.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Continua gelo', em: 'a', d: 4, nota: 'Abaixo de 0 °C, o ΔG da fusão é positivo.' }, { t: 'Derrete sozinho', em: 'b', d: 4, nota: 'Acima de 0 °C, o ΔG da fusão fica negativo.' }, { t: 'Água', em: 'w', d: 4, nota: 'Mais dispersa que o gelo: a entropia aumentou.' }] },
  ],
  fecho: 'ΔG = ΔH − TΔS. Negativo, acontece sozinho; e a temperatura pode mudar a resposta.',
};
