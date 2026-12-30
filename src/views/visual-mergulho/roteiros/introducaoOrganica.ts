import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, numera, realca, trilha } from '../pecasOrganica';

const { sin } = Math;

/** Um punhado de café e a molécula que sai dele. */
const cafe: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a3c28', '#1c110a'); const po = poeira(v, 120, '#ffe4c8', .018), G = v.grupoVazio({ em: [5.9, 0, .2], gira: [0, .6, 0] }); criatura(v, 'grao-cafe', 4.2, { pai: G }, { contorno: .3, borda: '#ffd8b0', lustro: .7 }); encosta(G, Y - .02);
  const M = mol(v, 'cafeina', { em: [5.95, -.85, 0], escala: .95 }); letreiros(v, [['C₈H₁₀N₄O₂', 7.75, -1.95, .4]], .3, '#ffe08a', {}, 5); v.ponto('m', () => M.onde(0, .2)); v.ponto('g', () => v3(4.9, Y + .35, 1)); v.ponto('n', () => M.onde(8, .1)); return t => { po(t); M.G.rotation.y = .55 * sin(t * .35); M.G.position.y = -.85 + .05 * sin(t * .8); };
};

/** Simples, dupla e tripla: três formas para o mesmo carbono. */
const quatro: Lugar = v => {
  const Y = -2.85, L = [['metano', 4.35, '109,5°', 'só simples'], ['eteno', 5.95, '120°', 'uma dupla'], ['etino', 7.6, '180°', 'uma tripla']] as const; chao(v, Y, '#2c4a72', '#0f1a30'); const po = poeira(v, 120, '#dce8ff', .018), M = L.map(([m, x]) => mol(v, m, { em: [x, -1.0, 0], escala: .98 }, .72));
  letreiros(v, L.map(([, x, a]) => [a, x, -2.0, .2] as const), .34, '#ffe08a', {}, 3); letreiros(v, L.map(([, x, , b]) => [b, x, -2.42, .2] as const), .24, '#ffffff', {}, 5); L.forEach(([m], i) => v.ponto(m, () => M[i].onde(0, .55))); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = t * .3 + i; }); };
};

/** Quatro jeitos de encadear carbono. */
const cadeias: Lugar = v => {
  const po = poeira(v, 140, '#d8fff0', .02), L = [['pentano', 4.75, -.3, [0, 1, 2, 3, 4], '#ffd24a', .62], ['isopentano', 7.2, -.3, [0, 1, 2, 3], '#ff8a5a', .72], ['ciclohexano', 4.75, -2.0, [0, 1, 2, 3, 4, 5, 0], '#5ad0ff', .72], ['benzeno', 7.2, -2.0, [0, 1, 2, 3, 4, 5, 0], '#c08aff', .74]] as const;
  const M = L.map(([m, x, y, l, c, k]) => { const q = mol(v, m, { em: [x, y, 0], escala: k }); trilha(v, m, l, c, q.G, .24); return q; }); L.forEach(([m, x, y], i) => v.ponto(m, () => v3(x, y + (i < 2 ? .3 : .35), .4))); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .5 * sin(t * .4 + i * 1.3); }); };
};

/** C₂H₆O montado de dois jeitos. */
const mesma: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#4c3560', '#180e22'); const po = poeira(v, 120, '#f0dcff', .018), A = mol(v, 'etanol', { em: [4.6, -.85, 0], escala: .96 }), B = mol(v, 'eter-dimetilico', { em: [7.4, -.85, 0], escala: .96 }); realca(v, 'etanol', [2, 8], '#ff6a5a', A.G); realca(v, 'eter-dimetilico', [1], '#ff6a5a', B.G);
  letreiros(v, [['ferve a 78 °C', 4.75, -2.05, .3], ['ferve a −24 °C', 7.3, -2.05, .3]], .32, '#ffe08a', {}, 5); v.ponto('a', () => A.onde(2, .3)); v.ponto('b', () => B.onde(1, .3)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.y = .5 * sin(t * .4 + i); }); };
};

/** O pedaço que dá nome à família. */
const grupos: Lugar = v => {
  const po = poeira(v, 140, '#ffe8d0', .02), L = [['etanol', 4.75, -.3, [2, 8], '#ff6a5a', .9], ['propanona', 7.2, -.35, [1, 3], '#ffb03a', .82], ['acido-acetico', 4.75, -2.0, [1, 2, 3, 7], '#ff4a8a', .88], ['metilamina', 7.2, -2.0, [1, 5, 6], '#5a9aff', .95]] as const;
  const M = L.map(([m, x, y, l, c, k]) => { const q = mol(v, m, { em: [x, y, 0], escala: k }); realca(v, m, l, c, q.G); v.ponto(m, () => q.meio(l, .35)); return q; }); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .45 * sin(t * .4 + i * 1.3); }); };
};

/** Propan-1-ol: cada pedaço do nome aponta para um pedaço da molécula. */
const nome: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2a5450', '#0e201e'); const po = poeira(v, 120, '#dcfff4', .018), M = mol(v, 'propanol1', { em: [5.95, -.75, 0], escala: 1.5 }); trilha(v, 'propanol1', [0, 1, 2], '#ffd24a', M.G, .2); realca(v, 'propanol1', [3, 11], '#ff6a5a', M.G); numera(v, M, [['3', 0], ['2', 1, 0, .55], ['1', 2]], .3, '#ffffff');
  letreiros(v, [['prop', 4.75, -2.25, .3]], .48, '#ffd24a', {}, 3); letreiros(v, [['an', 5.6, -2.25, .3]], .48, '#d8e4f0', {}, 3); letreiros(v, [['-1-', 6.2, -2.25, .3]], .48, '#8affc8', {}, 3); letreiros(v, [['ol', 6.8, -2.25, .3]], .48, '#ff7a6a', {}, 3); v.ponto('c', () => M.onde(0, .4)); v.ponto('o', () => M.onde(3, .4)); return t => { po(t); M.G.rotation.x = .12 * sin(t * .5); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const introducaoOrganica: Mergulho = {
  id: 'summary-quimica-introducao-a-quimica-organica', materia: 'quimica', orgaos: ['grao-cafe'], nome: 'O que o carbono sabe fazer',
  atos: [
    { trilho: 'O café', quando: 'Antes de virar bebida', onde: 'Num punhado de grãos', titulo: ['O que acorda você', 'é feito de carbono.'], tom: 'torax', lugar: cafe, dura: 12,
      texto: 'A cafeína tem oito carbonos, em cinza, no centro da estrutura. Ela está entre milhões de compostos de carbono conhecidos, mais do que todos os outros somados. A química orgânica estuda essa família: remédio, plástico, gasolina, açúcar e você.',
      gancho: 'Por que justo o carbono?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cafeína', em: 'm', d: 4, nota: 'Cinza é carbono, azul é nitrogênio e vermelho é oxigênio.' }, { t: 'Nitrogênio', em: 'n', d: 4, nota: 'Um dos quatro que ajudam a fechar os dois anéis.' }, { t: 'Grãos torrados', em: 'g', d: 4, nota: 'Cerca de 1 a 2% da massa deles é cafeína.' }] },
    { trilho: 'Quatro ligações', quando: 'Em qualquer molécula', onde: 'Em volta de um carbono', titulo: ['Sempre quatro.', 'Três formas.'], tom: 'agua', lugar: quatro, dura: 12,
      texto: 'O carbono faz sempre quatro ligações. Com quatro simples, elas apontam para os cantos de um tetraedro. Com uma dupla, o carbono fica plano. Com uma tripla, fica reto. Conte em qualquer uma: uma dupla vale duas ligações, e uma tripla vale três.',
      gancho: 'E quando eles se emendam?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metano', em: 'metano', d: 4, nota: 'Tetraédrico: carbono sp³, sem nenhuma ligação π.' }, { t: 'Eteno', em: 'eteno', d: 4, nota: 'Trigonal plano: carbono sp², com uma ligação π.' }, { t: 'Etino', em: 'etino', d: 4, nota: 'Linear: carbono sp, com duas ligações π na tripla.' }],
      previsao: { pergunta: 'Um carbono com uma dupla ainda faz quantas simples?', opcoes: ['Duas', 'Três'], certa: 0, porque: 'A dupla já conta como duas. Faltam duas para chegar a quatro.' } },
    { trilho: 'Cadeias', quando: 'Carbono com carbono', onde: 'Em quatro esqueletos', titulo: ['Reta, com galho', 'ou fechada em anel.'], tom: 'mata', lugar: cadeias, dura: 12,
      texto: 'Os carbonos se ligam uns aos outros quase sem limite. A cadeia pode ser aberta ou fechada, normal ou ramificada, saturada ou insaturada. Se houver outro elemento entre dois carbonos, ela é heterogênea. O anel do benzeno, aromático, é um caso à parte.',
      gancho: 'Mudar a cadeia muda o quê?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Aberta e normal', em: 'pentano', d: 4, nota: 'Pentano: cinco carbonos, um depois do outro.' }, { t: 'Aberta e ramificada', em: 'isopentano', d: 4, nota: 'Também tem cinco carbonos, mas um deles é o galho.' }, { t: 'Fechada, saturada', em: 'ciclohexano', d: 4, nota: 'Cicloexano: seis carbonos em anel, só com simples.' }, { t: 'Aromática', em: 'benzeno', d: 4, nota: 'No benzeno, seis elétrons π circulam pelo anel todo.' }] },
    { trilho: 'Mesma fórmula', quando: 'Trocando a ordem', onde: 'Em duas moléculas C₂H₆O', titulo: ['Os mesmos átomos.', 'Outra substância.'], tom: 'nucleo', lugar: mesma, dura: 12,
      texto: 'As duas têm dois carbonos, seis hidrogênios e um oxigênio. À esquerda, o oxigênio está na ponta, ligado a um H: é o etanol, líquido. À direita, ele está entre os carbonos: é o éter dimetílico, um gás. A estrutura decide a propriedade. São isômeros.',
      gancho: 'Que pedaço faz a diferença?', planos: plano, retrato: .7,
      rotulos: [{ t: 'O–H na ponta', em: 'a', d: 4, nota: 'Faz ligação de hidrogênio, e as moléculas se seguram.' }, { t: 'O no meio', em: 'b', d: 4, nota: 'Sem H no oxigênio, elas se atraem bem menos.' }],
      previsao: { pergunta: 'Qual das duas evapora com mais facilidade?', opcoes: ['Etanol', 'Éter dimetílico'], certa: 1, porque: 'Sem ligação de hidrogênio entre as moléculas, falta o que as segure.' } },
    { trilho: 'Funções', quando: 'Procurando o padrão', onde: 'Em quatro famílias', titulo: ['Um pedaço', 'dá nome à família.'], tom: 'nervo', lugar: grupos, dura: 12,
      texto: 'O grupo funcional é o arranjo de átomos que se repete na família e comanda as reações dela. O OH em carbono saturado faz um álcool. A carbonila entre dois carbonos, uma cetona. A carboxila, um ácido carboxílico. O nitrogênio ligado a carbono, uma amina.',
      gancho: 'E como se escreve isso?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Álcool', em: 'etanol', d: 4, nota: 'Hidroxila, OH, em carbono só com ligações simples.' }, { t: 'Cetona', em: 'propanona', d: 4, nota: 'Carbonila, C=O, com um carbono de cada lado.' }, { t: 'Ácido carboxílico', em: 'acido-acetico', d: 4, nota: 'Carboxila: C=O e OH presos ao mesmo carbono.' }, { t: 'Amina', em: 'metilamina', d: 4, nota: 'Vem da amônia, com carbono no lugar de um H.' }] },
    { trilho: 'O nome', quando: 'Na hora de escrever', onde: 'No propan-1-ol', titulo: ['O nome', 'descreve a molécula.'], tom: 'linfa', lugar: nome, dura: 12,
      texto: 'Prop: três carbonos. An: só ligações simples entre eles. Ol: é um álcool. O número 1 diz em qual carbono está o OH, contando pela ponta mais próxima dele. Para ler um nome ou para criá-lo, a ordem é a mesma: quantos carbonos, que ligação, que função.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cadeia de três', em: 'c', d: 4, nota: 'Met é 1 carbono, et são 2, prop são 3 e but, 4.' }, { t: 'A função', em: 'o', d: 4, nota: 'Se o OH fosse no meio, seria propan-2-ol.' }] },
  ],
  fecho: 'Quatro ligações por carbono, cadeias sem fim, e um grupo de átomos que dá nome e comportamento.',
};
