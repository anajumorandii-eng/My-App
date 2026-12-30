import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { MOLECULA } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { caixa } from '../pecasPlanta';
import { tubo } from '../pecasCalor';
import { AGUA, copo, tinta } from '../pecasIonicas';
import { formaOrganica, mol, realca } from '../pecasOrganica';
import * as THREE from 'three';

const { sin, PI } = Math, VERM = '#ff6a5a';

/** Vanilina: três oxigênios, três funções. */
const baunilha: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a4430', '#1c130a'); const po = poeira(v, 120, '#fff0d8', .018), M = mol(v, 'vanilina', { em: [5.95, -1.15, 0], escala: 1.05 }); realca(v, 'vanilina', [1], '#5ad0ff', M.G, 1.4); realca(v, 'vanilina', [5, 6, 15], '#ffb03a', M.G); realca(v, 'vanilina', [10, 18], VERM, M.G); v.ponto('e', () => M.onde(1, .3)); v.ponto('a', () => M.onde(6, .3)); v.ponto('f', () => M.onde(10, .3)); return t => { po(t); M.G.rotation.y = .3 * sin(t * .35); };
};

/** Massa parecida, fervura muito diferente. */
const fervura: Lugar = v => {
  const Y = -2.95, L = [['propano', '−42 °C', .5], ['etanal', '20 °C', .85], ['etanol', '78 °C', 1.35], ['acido-formico', '101 °C', 1.6]] as const, C = ['#4a90d8', '#5ac08a', '#f0a03a', '#e84a4a'], x = (i: number) => 4.2 + i * 1.22; chao(v, Y, '#4c3434', '#1c0f0f'); const po = poeira(v, 120, '#ffe0d8', .018);
  const M = L.map(([m, s, h], i) => { v.malha(caixa(1.05, h, 1.0, .07, 24), { cor: C[i], luz: .1, contorno: .5, borda: '#ffffff', lustro: 1, relevo: .02 }, { em: [x(i), Y + h / 2, 0] }); letreiros(v, [[s, x(i), Y + h - .16, .54]], .24, '#ffffff', {}, 4); v.ponto(m, () => v3(x(i), Y + h + .8, .3)); return mol(v, m, { em: [x(i), Y + h + .5, .1], escala: .56 }); }); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .6 * sin(t * .4 + i); }); };
};

/** O álcool pequeno se mistura; o de cadeia longa, não. */
const mistura: Lugar = v => {
  const Y = -2.85, H = 2.7, X = [4.75, 7.35]; chao(v, Y, '#24506a', '#0c1c28'); const po = poeira(v, 120, '#d8f2ff', .018), A = copo(v, 'bequer', H, .76, [X[0], Y, 0], AGUA), s = [soltos(v, formaOrganica('etanol', .8, 7), { ...MOLECULA, luz: .14 }, 20, () => A.dentro(), .3, { ordem: 4 }, .07)]; copo(v, 'bequer', H, .5, [X[1], Y, 0], AGUA); v.malha(new THREE.CylinderGeometry(.83, .83, H * .24, 60).translate(X[1], Y + H * .62, 0), { ...tinta('#f0d060', .34), contorno: .8, borda: '#fff4c0' }, { ordem: 6 });
  s.push(soltos(v, formaOrganica('octano', .8, 7), { ...MOLECULA, luz: .14 }, 12, () => { const w = v.entre(0, PI * 2), r = .55 * Math.sqrt(v.sorte()); return v3(X[1] + Math.cos(w) * r, Y + H * v.entre(.54, .7), Math.sin(w) * r); }, .26, { ordem: 7 }, .04)); letreiros(v, [['etanol', X[0], Y + H + .32, 0], ['octano', X[1], Y + H + .32, 0]], .34, '#ffffff', {}, 4); v.ponto('a', () => v3(X[0], Y + 1.2, .85)); v.ponto('b', () => v3(X[1], Y + H * .62, .85)); v.ponto('w', () => v3(X[1], Y + .55, .85)); return t => { po(t); s.forEach(q => q.passo(t)); };
};

/** Teste de Tollens: o aldeído forra o tubo de prata. */
const espelho: Lugar = v => {
  const Y = -2.75, H = 2.6; chao(v, Y - .1, '#3a3e54', '#12141e'); const po = poeira(v, 120, '#eef0ff', .018); tubo(v, .52, H, 1.7, { ...tinta('#c8d4e4', .5) }, { em: [4.95, Y, 0] }); tubo(v, .52, H, 1.7, { ...tinta('#c8e0f0', .3) }, { em: [7.0, Y, 0] });
  const p = Array.from({ length: 15 }, (_, i) => { const w = PI / 2 * i / 14; return new THREE.Vector2(Math.max(.001, .505 * sin(w)), .52 - .505 * Math.cos(w)); }); p.push(new THREE.Vector2(.505, 1.74)); v.malha(new THREE.LatheGeometry(p, 70), { cor: '#c4ccd8', relevo: 0, contorno: .4, borda: '#ffffff', lustro: 3, luz: .02, lado: THREE.DoubleSide, pinta: 'float q = dot(N, normalize(cross(V, vec3(0., 1., 0.)))) + .05 * sin(vP.y * 3.); float w = smoothstep(-.8, -.6, q) * smoothstep(-.2, -.4, q) + .8 * smoothstep(.1, .22, q) * smoothstep(.72, .5, q); cor = mix(vec3(.1, .12, .16), vec3(1.), w); aceso += .55 * w;' }, { em: [4.95, Y, 0] });
  const A = mol(v, 'etanal', { em: [4.95, .42, 0], escala: .5 }), B = mol(v, 'propanona', { em: [7.0, .42, 0], escala: .5 }); v.ponto('p', () => v3(4.95, Y + 1.1, .55)); v.ponto('n', () => v3(7.0, Y + 1.1, .55)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.y = .5 * sin(t * .4 + i); }); };
};

/** Aspirina: um ácido e um éster na mesma molécula. */
const aspirina: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#34506a', '#101c28'); const po = poeira(v, 120, '#e4f2ff', .018), C = v.grupoVazio({ em: [4.75, 0, .5], gira: [Math.PI - 1.05, .3, 0] }), C2 = v.grupoVazio({ em: [6.4, 0, .2], gira: [-1.4, 0, .6] }); for (const g of [C, C2]) { criatura(v, 'comprimido', 1.2, { pai: g }, { contorno: .4, borda: '#ffffff', lustro: .6 }); encosta(g, Y - .02); }
  const M = mol(v, 'aspirina', { em: [6.1, -.65, 0], escala: .92 }); realca(v, 'aspirina', [1, 2, 3], '#ffb03a', M.G); realca(v, 'aspirina', [10, 11, 12, 20], VERM, M.G); v.ponto('e', () => M.meio([1, 2, 3], .4)); v.ponto('a', () => M.meio([10, 11, 12], .4)); v.ponto('c', () => v3(4.75, Y + .3, 1)); return t => { po(t); M.G.rotation.y = .3 * sin(t * .35); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const funcoesOrganicas: Mergulho = {
  id: 'summary-quimica-reconhecimento-de-funcoes-organicas-e-algumas-de-suas-propriedades', materia: 'quimica', orgaos: ['vidraria', 'comprimido'], nome: 'Diga-me quem são seus vizinhos',
  atos: [
    { trilho: 'Três oxigênios', quando: 'Na essência de baunilha', onde: 'Na vanilina', titulo: ['O mesmo átomo.', 'Três papéis.'], tom: 'torax', lugar: baunilha, dura: 12,
      texto: 'A vanilina dá o cheiro da baunilha e tem três oxigênios. Um está entre dois carbonos: éter. Outro faz dupla com um carbono da ponta: aldeído. O terceiro é um OH direto no anel: fenol. Ver oxigênio não basta. O que define a função são os vizinhos dele.',
      gancho: 'E isso muda o comportamento?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Éter', em: 'e', d: 4, nota: 'O entre dois carbonos, sem carbonila e sem H. Em azul.' }, { t: 'Aldeído', em: 'a', d: 4, nota: 'C=O na ponta da cadeia, com um H no mesmo carbono.' }, { t: 'Fenol', em: 'f', d: 4, nota: 'OH preso direto a um carbono do anel aromático.' }],
      previsao: { pergunta: 'Se esse OH estivesse num CH₂ fora do anel, seria…', opcoes: ['fenol', 'álcool'], certa: 1, porque: 'No álcool, o carbono que carrega o OH é saturado.' } },
    { trilho: 'Fervura', quando: 'Com massas quase iguais', onde: 'Em quatro moléculas', titulo: ['Quem se segura mais', 'ferve depois.'], tom: 'sangue', lugar: fervura, dura: 12,
      texto: 'As quatro têm massa entre 44 e 46 g/mol. O propano só tem forças de London e ferve a −42 °C. O etanal é polar: 20 °C. O etanol faz ligação de hidrogênio: 78 °C. O ácido fórmico se prende ao vizinho por dois pontos ao mesmo tempo: 101 °C.',
      gancho: 'E na água, quem entra?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Propano', em: 'propano', d: 4, nota: 'Hidrocarboneto apolar: só forças de London.' }, { t: 'Etanal', em: 'etanal', d: 4, nota: 'Aldeído: tem dipolo, mas nenhum H ligado a O.' }, { t: 'Etanol', em: 'etanol', d: 4, nota: 'Álcool: o OH faz ligação de hidrogênio com o vizinho.' }, { t: 'Ácido fórmico', em: 'acido-formico', d: 4, nota: 'Ácidos formam pares, com duas ligações de hidrogênio.' }] },
    { trilho: 'Na água', quando: 'Depois de mexer', onde: 'Em dois béqueres', titulo: ['Um some na água.', 'O outro boia.'], tom: 'agua', lugar: mistura, dura: 12,
      texto: 'O etanol tem uma cadeia curta e um OH que se liga à água: mistura-se em qualquer proporção. O octano só tem carbono e hidrogênio, é menos denso e fica por cima. Num álcool de cadeia longa, a parte apolar pesa mais, e a solubilidade cai.',
      gancho: 'Como separar aldeído de cetona?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Uma fase só', em: 'a', d: 4, nota: 'O etanol se espalha por toda a água do copo.' }, { t: 'Octano', em: 'b', d: 4, nota: 'Apolar e menos denso, forma uma camada separada.' }, { t: 'Água', em: 'w', d: 4, nota: 'As moléculas de água se atraem mais entre si.' }] },
    { trilho: 'O espelho', quando: 'Ao aquecer de leve', onde: 'Em dois tubos de ensaio', titulo: ['O aldeído vira ácido', 'e deixa prata.'], tom: 'bancada', lugar: espelho, dura: 12,
      texto: 'Os dois tubos receberam a mesma solução de prata, o reagente de Tollens. O aldeído tem um H no carbono da carbonila e se oxida fácil a ácido. Nisso, transforma Ag⁺ em prata metálica, que forra o vidro. A cetona não tem esse H, e nada acontece.',
      gancho: 'E um remédio de verdade?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Espelho de prata', em: 'p', d: 4, nota: 'Teste positivo: havia um aldeído neste tubo.' }, { t: 'Continua claro', em: 'n', d: 4, nota: 'A cetona resiste a esse oxidante brando. Teste negativo.' }],
      previsao: { pergunta: 'O propanal daria positivo nesse teste?', opcoes: ['Sim', 'Não'], certa: 0, porque: 'É aldeído: tem o H no carbono da carbonila e se oxida.' } },
    { trilho: 'A aspirina', quando: 'Na farmácia', onde: 'No ácido acetilsalicílico', titulo: ['Duas funções,', 'dois comportamentos.'], tom: 'nucleo', lugar: aspirina, dura: 12,
      texto: 'Aqui há uma carboxila e um éster no mesmo anel. A carboxila faz dela um ácido, que reage com bases. O éster pode ser quebrado pela água: comprimido velho e úmido cheira a vinagre, porque libera ácido acético. Achou os grupos, você prevê as reações.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Éster', em: 'e', d: 4, nota: 'Com água, volta a ser ácido e fenol: é a hidrólise.' }, { t: 'Ácido carboxílico', em: 'a', d: 4, nota: 'Reage com bicarbonato e solta CO₂, como todo ácido.' }, { t: 'Comprimido', em: 'c', d: 4, nota: 'Guarde em lugar seco: a umidade quebra o éster.' }] },
  ],
  fecho: 'Olhe o átomo e os vizinhos dele. O grupo dá o nome, a fervura, a mistura e a reação.',
};
