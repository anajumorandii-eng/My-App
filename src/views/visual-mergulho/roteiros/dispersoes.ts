import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { AGUINHA } from '../pecasMembrana';
import { atomo, vidro } from '../pecasQuimica';
import { letreiros, monte } from '../pecasMedida';
import { enche, lente, noCilindro, raioDe, riscos, soltos, vidraria } from '../pecasLaboratorio';

const { sin, PI } = Math, AGUA: OpcoesDoTecido = { cor: '#5ac0f0', opaco: .3, contorno: 1, borda: '#e0f8ff', lustro: 1.4, relevo: 0 }, SAL: OpcoesDoTecido = { cor: '#ffffff', mancha: '#dfe8f4', manchas: .3, contorno: .7, borda: '#ffffff', lustro: 1.4, relevo: .02 };
const LEITE: OpcoesDoTecido = { cor: '#fbf6ea', opaco: .97, denso: true, contorno: .5, borda: '#ffffff', lustro: .7, relevo: 0 }, COBRE: OpcoesDoTecido = { ...AGUA, cor: '#2a7cf0', borda: '#b8dcff' };

const tamanhos: Lugar = v => {
  const Y = -2.85, H = 1.75, X = [4.35, 6, 7.65]; chao(v, Y, '#1e4a5a', '#0e2430'); const po = poeira(v, 120, '#d8f4ff', .018), R = raioDe('bequer', H, H * .5) * .9, N = 1.28, cor: OpcoesDoTecido[] = [{ ...AGUA, cor: '#3aa0ff' }, { ...AGUA, cor: '#e8f0ff', opaco: .5 }, { ...AGUA, cor: '#b88a5a', opaco: .34 }];
  X.forEach((x, i) => { vidraria(v, 'bequer', H, { em: [x, Y, 0] }); enche(v, 'bequer', H, N, cor[i], { em: [x, Y, 0] }); riscos(v, H * .366, [.5, .8, 1.1], { em: [x, Y, 0] }); });
  const P = (i: number, o: OpcoesDoTecido, n: number, r: number | ((k: number) => number), a: number, b: number, tremor: number) => soltos(v, bola(1, i === 2 ? 8 : 12), o, n, () => noCilindro(v, R, a, b), r, { em: [X[i], Y, 0], ordem: 7 }, tremor), a = P(0, { cor: '#e8f6ff', luz: .7, contorno: .5, relevo: 0 }, 260, .013, .14, N - .04, .03), b = P(1, { cor: '#ffffff', luz: .25, contorno: .8, relevo: 0 }, 110, k => .03 + .012 * (k % 3), .16, N - .06, .05), c = P(2, { cor: '#8a5a30', mancha: '#5a3818', manchas: .6, relevo: .25, grao: 5, contorno: .4 }, 120, k => .045 + .02 * (k % 3), .14, .42, .004);
  // Alguns grãos ainda caem: é o que separa a suspensão das outras duas.
  const queda = Array.from({ length: 16 }, () => v.sorte()), cai = soltos(v, bola(1, 8), { cor: '#9a6a3a', relevo: .25, grao: 5, contorno: .4 }, 16, () => noCilindro(v, R, 0, 0), .05, { em: [X[2], Y, 0], ordem: 7 }, .01);
  letreiros(v, [['até 1 nm', X[0], Y + H + .28, 0], ['1 a 1000 nm', X[1], Y + H + .28, 0], ['mais de 1000 nm', X[2], Y + H + .28, 0]], .25, '#ffe08a', {}, 6.2); v.ponto('a', () => v3(X[0], Y + .8, .7)); v.ponto('b', () => v3(X[1], Y + .8, .7)); v.ponto('c', () => v3(X[2], Y + .3, .7));
  return t => { po(t); a.passo(t); b.passo(t); c.passo(t); cai.passo(t, (i, e) => { e.y = N - .05 - ((queda[i] + t * .06) % 1) * (N - .3); return undefined; }); };
};

const tyndall: Lugar = v => {
  const Y = -2.75, H = 2.35, X = [5.15, 7.25], YB = Y + 1.05; chao(v, Y, '#141a30', '#060812'); const po = poeira(v, 70, '#a8c0ff', .014), N = 1.75, R = raioDe('bequer', H, H * .5) * .97;
  X.forEach((x, i) => { vidraria(v, 'bequer', H, { em: [x, Y, 0] }); enche(v, 'bequer', H, N, i ? { ...AGUA, cor: '#d8e4ff', opaco: .3 } : { ...AGUA, opaco: .22 }, { em: [x, Y, 0] }); });
  v.malha(new THREE.CapsuleGeometry(.11, .5, 10, 30).rotateZ(PI / 2), { cor: '#2a3040', contorno: .8, borda: '#a8b4d0', lustro: 1.5, relevo: 0 }, { em: [3.72, YB, 0] }); v.malha(bola(.05, 20), { cor: '#8aff9a', luz: 1.4, contorno: 0, relevo: 0 }, { em: [4.08, YB, 0] });
  const raio = (a: number, b: number, r: number, f: number, borra = 0) => v.malha(new THREE.CylinderGeometry(r, r, b - a, 40, 1, true).rotateZ(-PI / 2), { cor: '#3aff6a', luz: 1, soma: true, opaco: f, contorno: 0, relevo: 0, lado: THREE.DoubleSide, pinta: borra ? 'alfa *= pow(nv, 1.5);' : 'alfa *= pow(nv, .7);' }, { em: [(a + b) / 2, YB, 0], ordem: 9 }); raio(4.08, X[0] - R, .012, .09); raio(X[0] + R, X[1] - R, .012, .09); raio(X[1] - R, X[1] + R, .035, .95); raio(X[1] - R, X[1] + R, .2, .55, 1); raio(X[1] + R, 9.4, .012, .07);
  const n = 210, g = soltos(v, bola(1, 10), { cor: '#ffffff', contorno: .4, relevo: 0, opaco: .99, denso: true, cabeca: 'uniform float raioY;', uniforms: { raioY: { value: YB } }, pinta: 'cor = vec3(.55, .62, .8) + 0. * raioY;' }, n, () => noCilindro(v, R * .92, .16, N - .08), .021, { em: [X[1], Y, 0], ordem: 7 }, .05), brilha = soltos(v, bola(1, 12), { cor: '#a8ffb8', luz: 1.5, contorno: 0, relevo: 0 }, 46, () => v3(v.entre(-R, R) * .94, 1.05 + v.entre(-.07, .07), v.entre(-.07, .07)), .028, { em: [X[1], Y, 0], ordem: 10 }, .03), dis = soltos(v, bola(1, 8), { cor: '#e8f6ff', luz: .4, contorno: .4, relevo: 0 }, 200, () => noCilindro(v, R * .92, .16, N - .08), .009, { em: [X[0], Y, 0], ordem: 7 }, .03);
  letreiros(v, [['solução', X[0], Y + H + .2, 0], ['coloide', X[1], Y + H + .2, 0]], .29, '#ffffff', {}, 5); v.ponto('la', () => v3(3.9, YB, .2)); v.ponto('s', () => v3(X[0], YB, .8)); v.ponto('c', () => v3(X[1], YB + .1, .8));
  return t => { po(t); g.passo(t); dis.passo(t); brilha.passo(t, i => .75 + .45 * sin(t * 2.4 + i * 1.7)); };
};

const leite: Lugar = v => {
  const Y = -2.85, H = 2.1, X = 4.55; chao(v, Y, '#4a3a5a', '#221830'); const po = poeira(v, 120, '#fff0e0', .018); vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, 1.5, LEITE, { em: [X, Y, 0] }); riscos(v, H * .366, [.5, .8, 1.1, 1.4], { em: [X, Y, 0] });
  const C = v3(7.05, -.85, 0), R = 1.45; lente(v, C, R, v3(X + .35, Y + 1.1, .5)); const em = () => v.naEsfera(1).multiplyScalar(R * .9 * Math.cbrt(v.sorte())), G = { em: [C.x, C.y, C.z] as [number, number, number] };
  const agua = soltos(v, AGUINHA.g(), { ...AGUINHA.cor, contorno: .9, borda: '#ffffff', relevo: 0, opaco: .75 }, 300, em, .62, G, .06), lugar: THREE.Vector3[] = [], livre = (r: number) => { for (let k = 0; k < 60; k++) { const q = v.naEsfera(1).multiplyScalar((R - r - .06) * Math.cbrt(v.sorte())); if (lugar.every(p => p.distanceTo(q) > r + p.z * 0 + .3)) { lugar.push(q); return q; } } const q = em(); lugar.push(q); return q; };
  const TG = [.31, .24, .27, .19, .22, .17, .15, .18], gord = soltos(v, bola(1, 34), { cor: '#ffd878', mancha: '#ffb84a', manchas: .35, contorno: .9, borda: '#fff8dc', lustro: 1.3, relevo: .02 }, 8, i => livre(TG[i]), i => TG[i], G, .05), cas = soltos(v, bola(1, 16), { cor: '#f6f0ff', mancha: '#c8b0f0', manchas: .7, relevo: .4, grao: 3.4, contorno: .8, borda: '#ffffff', lustro: .5 }, 26, () => livre(.1), i => .07 + .02 * (i % 3), G, .07);
  v.ponto('copo', () => v3(X, Y + 1.0, .7)); v.ponto('gord', () => gord.P[0].em.clone().add(C)); v.ponto('cas', () => cas.P[3].em.clone().add(C)); v.ponto('agua', () => v3(C.x + .7, C.y - 1, .6)); return t => { po(t); agua.passo(t); gord.passo(t); cas.passo(t); };
};

const soro: Lugar = v => {
  const Y = -2.85, H = 2.75, X = 6.7; chao(v, Y, '#1e3a5a', '#0e1c30'); const po = poeira(v, 120, '#d8ecff', .018), N = 2.1, R = raioDe('bequer', H, H * .5) * .9; vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, N, AGUA, { em: [X, Y, 0] }); riscos(v, H * .366, [.4, .7, 1, 1.3, 1.6, 1.9, 2.1], { em: [X, Y, 0] });
  const na = soltos(v, bola(.075, 22), atomo('Na'), 34, () => noCilindro(v, R, .25, N - .12), 1, { em: [X, Y, 0], ordem: 7 }, .06), cl = soltos(v, bola(.11, 22), atomo('Cl'), 34, () => noCilindro(v, R, .25, N - .12), 1, { em: [X, Y, 0], ordem: 7 }, .06); vidro(v, [[.01, .03], [.42, .05], [.6, .16], [.63, .17]], { em: [4.55, Y, .5] }, { opaco: .14 }); monte(v, .035, caixa(1, 1, 1, .2, 4), .035, 420, SAL, { em: [4.55, Y + .06, .5] });
  letreiros(v, [['9 g', 4.55, Y + .95, .5], ['1 L', X - 1.25, Y + N, .3]], .32, '#ffe08a', {}, 3); letreiros(v, [['0,9% = 9 g/L', X, Y + H + .3, 0]], .36, '#ffffff', {}, 6); v.ponto('sal', () => v3(4.55, Y + .3, .8)); v.ponto('na', () => v3(X - .5, Y + .7, .9)); v.ponto('sol', () => v3(X + .5, Y + 1.7, .8)); return t => { po(t); na.passo(t); cl.passo(t); };
};

const diluir: Lugar = v => {
  const Y = -2.85, h = 1.55, H = h * Math.cbrt(4), X = [4.6, 7.0]; chao(v, Y, '#2a2a5a', '#121230'); const po = poeira(v, 120, '#d8e0ff', .018), n = 24, S = [h, H].map((q, i) => { const N = q * .78, R = raioDe('bequer', q, q * .5) * .88; vidraria(v, 'bequer', q, { em: [X[i], Y, 0] }); enche(v, 'bequer', q, N, { ...COBRE, opaco: i ? .17 : .52 }, { em: [X[i], Y, 0] }); riscos(v, q * .366, [.2, .35, .5, .65].map(f => f * q), { em: [X[i], Y, 0] }); return soltos(v, bola(.075, 24), { cor: '#ffb84a', luz: .25, contorno: .9, borda: '#fff4d8', relevo: 0 }, n, () => noCilindro(v, R, q * .1, N - .1), 1, { em: [X[i], Y, 0], ordem: 7 }, .04); });
  letreiros(v, [['250 mL', X[0], Y + h + .62, 0], ['1 L', X[1], Y + H + .62, 0]], .26, '#ffffff', {}, 4); letreiros(v, [['0,4 mol/L', X[0], Y + h + .27, 0], ['0,1 mol/L', X[1], Y + H + .27, 0]], .32, '#ffe08a', {}, 5); v.ponto('a', () => v3(X[0], Y + .7, .7)); v.ponto('b', () => v3(X[1], Y + 1.75, .9)); v.ponto('n', () => S[1].P.reduce((a, q) => (q.em.y < a.em.y ? q : a)).em.clone().add(v3(X[1], Y, 0))); return t => { po(t); S.forEach(s => s.passo(t)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const dispersoes: Mergulho = {
  id: 'summary-quimica-dispersoes', materia: 'quimica', orgaos: ['vidraria'], nome: 'O tamanho do que está espalhado',
  atos: [
    { trilho: 'O tamanho', quando: 'Com três copos cheios', onde: 'Na bancada', titulo: ['Tudo misturado,', 'mas quanto?'], tom: 'agua', lugar: tamanhos, dura: 12,
      texto: 'Espalhar uma coisa em outra dá três resultados, e quem decide é o tamanho da partícula. Até 1 nanômetro, é solução: nada se vê e nada desce. Entre 1 e 1000 nm, é coloide. Acima disso, é suspensão: os grãos aparecem e acabam no fundo.',
      gancho: 'E quando os dois parecem iguais?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Solução', em: 'a', d: 4, nota: 'Água com sal ou açúcar. Nem filtro nem centrífuga separam.' }, { t: 'Coloide', em: 'b', d: 4, nota: 'Leite, gelatina, neblina. Só uma ultracentrífuga separa.' }, { t: 'Suspensão', em: 'c', d: 4, nota: 'Água barrenta. O filtro de papel já segura os grãos.' }] },
    { trilho: 'Tyndall', quando: 'Com a luz apagada', onde: 'No caminho do laser', titulo: ['A luz', 'denuncia.'], tom: 'nucleo', lugar: tyndall, dura: 12,
      texto: 'Passe um laser pelos dois copos. Na solução, as partículas são pequenas demais para desviar a luz, e o feixe some. No coloide, cada partícula espalha um pouco de luz para os lados, e o caminho do feixe aparece aceso. É o efeito Tyndall.',
      gancho: 'O que há dentro do coloide?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Laser', em: 'la', d: 4, nota: 'O feixe só é visto quando algo desvia a luz até o seu olho.' }, { t: 'Feixe invisível', em: 's', d: 4, nota: 'Ele atravessa a solução inteira, sem deixar rastro.' }, { t: 'Feixe aceso', em: 'c', d: 4, nota: 'O mesmo acontece com o farol do carro na neblina.' }],
      previsao: { pergunta: 'Um líquido colorido e transparente é coloide?', opcoes: ['Não: cor não decide', 'Sim: tem cor'], certa: 0, porque: 'Há solução bem colorida, como a de sulfato de cobre. O que decide é o tamanho.' } },
    { trilho: 'O leite', quando: 'No café da manhã', onde: 'Dentro de uma gota de leite', titulo: ['Branco por fora,', 'bolinhas por dentro.'], tom: 'citosol', lugar: leite, dura: 13,
      texto: 'A olho nu o leite parece uma coisa só. De perto há gotas de gordura e novelos de proteína boiando em água. Eles têm o tamanho de coloide, por isso não descem ao fundo, e espalham luz de todas as cores: é daí que vem o branco.',
      gancho: 'E como medir o quanto tem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Leite', em: 'copo', d: 4, nota: 'Parece homogêneo a olho nu, mas o microscópio mostra fases.' }, { t: 'Gordura', em: 'gord', d: 4, nota: 'Gotas de líquido dispersas em outro líquido: uma emulsão.' }, { t: 'Caseína', em: 'cas', d: 4, nota: 'Proteína enrolada em grupos. É ela que coalha e vira queijo.' }] },
    { trilho: 'Concentração', quando: 'No hospital', onde: 'Em 1 litro de soro', titulo: ['Quanto sal', 'em cada litro.'], tom: 'profundo', lugar: soro, dura: 12,
      texto: 'O soro fisiológico é 0,9%: em cada 100 mL há 0,9 g de sal, ou 9 g por litro. Divida pela massa molar do NaCl, 58,5 g/mol, e a mesma solução tem cerca de 0,15 mol/L. São duas formas de dizer uma coisa só: soluto por volume de solução.',
      gancho: 'E se eu puser mais água?', planos: plano, retrato: .7,
      rotulos: [{ t: '9 g de NaCl', em: 'sal', d: 4, nota: 'É o soluto: quem se dissolve, em menor quantidade.' }, { t: 'Na⁺ e Cl⁻', em: 'na', d: 4, nota: 'O sal se separa em íons, cada um cercado de água.' }, { t: '1 L de solução', em: 'sol', d: 4, nota: 'É o volume final, já com o sal, e não o da água colocada.' }] },
    { trilho: 'Diluição', quando: 'Ao completar com água', onde: 'Do copo pequeno ao grande', titulo: ['As mesmas bolinhas,', 'mais espaço.'], tom: 'nucleo', lugar: diluir, dura: 12,
      texto: 'No copo pequeno, 250 mL a 0,4 mol/L guardam 0,1 mol. Complete com água até 1 L. Conte as bolinhas: são as mesmas. O volume ficou quatro vezes maior, então a concentração cai para um quarto: 0,1 mol/L. Por isso C₁V₁ = C₂V₂.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Antes', em: 'a', d: 4, nota: '0,4 mol/L × 0,25 L = 0,1 mol de soluto no copo.' }, { t: 'Depois', em: 'b', d: 4, nota: '0,1 mol ÷ 1 L = 0,1 mol/L. A cor também clareou.' }, { t: 'Soluto', em: 'n', d: 4, nota: 'Diluir só acrescenta solvente: a quantidade não muda.' }],
      previsao: { pergunta: 'Ao diluir, o que fica igual?', opcoes: ['A quantidade de soluto', 'A concentração'], certa: 0, porque: 'Só entrou água. O soluto se espalha mais, e a concentração diminui.' } },
  ],
  fecho: 'O tamanho da partícula dá o nome da mistura; e diluir muda o espaço, nunca o soluto.',
};
