import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, passagem, realca } from '../pecasOrganica';
import { parLivre, seta } from '../pecasQuimica';
import { labareda } from '../pecasCalor';

const { sin } = Math, OURO = '#ffd24a', VERM = '#ff6a5a', AZUL = '#5ad0ff';

/** O método: comparar antes e depois. */
const comparar: Lugar = v => {
  const po = poeira(v, 140, '#dcfff4', .02), R = passagem(v, 'halogenacao'); R.luz([0, 1], AZUL, false); R.luz([6, 7], OURO, true); v.ponto('d', () => R.antes(0, .3)); v.ponto('c', () => R.antes(7, .3)); v.ponto('p', () => R.depois(7, .32)); return t => { po(t); R.passo(t); };
};
/** Três famílias, lado a lado. */
const tipos: Lugar = v => {
  const po = poeira(v, 140, '#ffe8d0', .02), A = passagem(v, 'hidrogenacao', { de: 4.7, ate: 7.2, y: -.25, escala: .56 }), B = passagem(v, 'cloracao', { de: 4.7, ate: 7.2, y: -2.05, escala: .56 }); B.luz([6], OURO, true); A.luz([0, 1], AZUL, false); letreiros(v, [['adição', 5.95, .12, .3], ['substituição', 5.95, -1.68, .3]], .27, '#ffe08a', {}, 6); v.ponto('a', () => A.antes(0, .3)); v.ponto('s', () => B.antes(0, .3)); v.ponto('h', () => B.depois(6, .3)); return t => { po(t); A.passo(t); B.passo(t); };
};
/** Eliminação: a hidratação lida de trás para a frente. */
const eliminar: Lugar = v => {
  const po = poeira(v, 140, '#f0dcff', .02), A = mol(v, 'etanol', { em: [4.5, -1, 0], escala: .95 }), B = mol(v, 'eteno', { em: [7.4, -1.7, 0], escala: .95 }), C = mol(v, 'H2O', { em: [7.4, -.15, 0], escala: .8 }); realca(v, 'etanol', [2, 8], VERM, A.G); realca(v, 'etanol', [3], OURO, A.G); realca(v, 'eteno', [0, 1], AZUL, B.G); seta(v, v3(5.6, -1, .1), v3(6.25, -1, .1), .035, '#ffffff'); letreiros(v, [['H₂SO₄', 5.93, -.65, .1]], .28, '#ffe08a', {}, 4); labareda(v, .2, .7, { em: [5.93, -2.1, .1] });
  v.ponto('o', () => A.onde(2, .35)); v.ponto('d', () => B.meio([0, 1], .35)); v.ponto('w', () => C.onde(0, .4)); return t => { po(t); [A, B, C].forEach((q, i) => { q.G.rotation.y = .3 * sin(t * .4 + i); }); };
};
/** Eletrófilo e nucleófilo: quem tem par e quem falta. */
const papeis: Lugar = v => {
  const po = poeira(v, 140, '#dce8ff', .02), O = mol(v, 'H2O', { em: [4.6, -1.2, 0], escala: 1.35 }), C = mol(v, 'propanona', { em: [7.2, -1.2, 0], escala: 1.1, gira: [0, 0, .35] }); parLivre(v, .8, { em: [4.75, -1.0, .2], gira: [0, 0, -1.1] }); parLivre(v, .8, { em: [4.6, -1.0, .2], gira: [0, 0, .5] }); realca(v, 'propanona', [1], VERM, C.G, 1.6);
  letreiros(v, [['tem par sobrando', 4.6, -2.45, .3], ['falta elétron', 7.2, -2.45, .3]], .27, '#ffffff', {}, 7); v.ponto('n', () => O.onde(0, .75)); v.ponto('e', () => C.onde(1, .45)); return t => { po(t); O.G.position.y = -1.2 + .05 * sin(t); };
};
/** Carbocátions: 1, 2 ou 3 vizinhos. */
const cations: Lugar = v => {
  const Y = -2.85, L = [['propanol1', 4.2, 2, 3, 'primário', -2.2], ['propanol2', 5.95, 1, 3, 'secundário', -1.85], ['terc-butanol', 7.75, 1, 4, 'terciário', -1.5]] as const; chao(v, Y, '#3c4a2c', '#141a0c'); const po = poeira(v, 120, '#f0ffd8', .018);
  const M = L.map(([m, x, c, , n]) => { const q = mol(v, m, { em: [x, -.75, 0], escala: .7 }); realca(v, m, [c], OURO, q.G, 1.7); v.ponto(n, () => q.onde(c, .4)); return q; }); letreiros(v, L.map(q => [q[4], q[1], -1.75, .3] as const), .27, '#ffffff', {}, 5); letreiros(v, L.map((q, i) => [`${i + 1} C`, q[1], -2.15, .3] as const), .36, OURO, {}, 2); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const lerReacoes: Mergulho = {
  id: 'summary-quimica-interpretando-reacoes-organicas', materia: 'quimica', orgaos: [], nome: 'Compare antes e depois',
  atos: [
    { trilho: 'O método', quando: 'Antes de dar nome', onde: 'No eteno com cloro', titulo: ['O que entrou?', 'O que saiu?'], tom: 'agua', lugar: comparar, dura: 13,
      texto: 'À esquerda, os reagentes. À direita, os mesmos átomos, já como produto. Compare: a ligação dupla sumiu, entraram dois cloros e não saiu nada. Então é uma adição. Faça essa comparação primeiro e só depois procure o nome. É o contrário de tentar adivinhar.',
      gancho: 'Quais são os tipos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Dupla', em: 'd', d: 4, nota: 'Dois pares de elétrons entre os mesmos carbonos.' }, { t: 'Cl₂', em: 'c', d: 4, nota: 'Os dois átomos de cloro vão parar no produto.' }, { t: 'Entrou cloro', em: 'p', d: 4, nota: 'Um cloro em cada carbono da antiga dupla.' }] },
    { trilho: 'Dois tipos', quando: 'Uma sobre a outra', onde: 'Em duas reações', titulo: ['Somar', 'não é trocar.'], tom: 'torax', lugar: tipos, dura: 13,
      texto: 'Em cima, o eteno recebe H₂ e fica saturado: dois reagentes, um produto. É adição. Embaixo, o metano já era saturado: para o cloro entrar, um H tem de sair. Dois reagentes, dois produtos. É substituição. Contar os produtos já separa as duas.',
      gancho: 'E quando a molécula perde um pedaço?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Havia dupla', em: 'a', d: 4, nota: 'A dupla abre e cria lugar para os dois hidrogênios.' }, { t: 'Já saturado', em: 's', d: 4, nota: 'O carbono faz no máximo quatro ligações: não há vaga.' }, { t: 'Saiu HCl', em: 'h', d: 4, nota: 'O H trocado sai da molécula junto com o outro cloro.' }],
      previsao: { pergunta: 'Benzeno + Br₂ → bromobenzeno + HBr é…', opcoes: ['adição', 'substituição'], certa: 1, porque: 'Entrou um Br e saiu um H: houve troca.' } },
    { trilho: 'Eliminação', quando: 'Com ácido e calor', onde: 'No etanol', titulo: ['Sai água.', 'Nasce uma dupla.'], tom: 'nucleo', lugar: eliminar, dura: 12,
      texto: 'Aqui o caminho é o contrário da adição. O etanol, aquecido com ácido sulfúrico, perde o OH de um carbono e um H do vizinho. Os dois saem juntos, como água, e os carbonos ficam ligados por uma dupla. É a desidratação do álcool, uma eliminação.',
      gancho: 'Quem ataca quem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sai o OH', em: 'o', d: 4, nota: 'Com um H do carbono vizinho, forma a água.' }, { t: 'Dupla nova', em: 'd', d: 4, nota: 'O produto é o eteno: a cadeia ficou insaturada.' }, { t: 'Água', em: 'w', d: 4, nota: 'A molécula pequena que saiu. Sinal de eliminação.' }] },
    { trilho: 'Papéis', quando: 'Olhando os elétrons', onde: 'Entre duas moléculas', titulo: ['Um oferece o par.', 'O outro aceita.'], tom: 'profundo', lugar: papeis, dura: 12,
      texto: 'O oxigênio da água tem pares de elétrons sobrando: ele é nucleófilo, procura um lugar positivo. O carbono da carbonila teve os elétrons puxados pelo oxigênio: é eletrófilo, aceita um par. Quase toda reação orgânica começa com esse encontro.',
      gancho: 'E no meio do caminho?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Nucleófilo', em: 'n', d: 4, nota: 'Rico em elétrons: água, OH⁻, amônia, haletos.' }, { t: 'Eletrófilo', em: 'e', d: 4, nota: 'Pobre em elétrons: H⁺, carbocátion, carbono da carbonila.' }] },
    { trilho: 'O intermediário', quando: 'Por um instante', onde: 'Em três carbocátions possíveis', titulo: ['Quanto mais vizinhos,', 'mais estável.'], tom: 'seiva', lugar: cations, dura: 12,
      texto: 'Se o OH destes álcoois sair como água, o carbono destacado fica positivo: é um carbocátion. Os carbonos vizinhos empurram elétrons para ele e aliviam a carga. Com três vizinhos, terciário, é mais estável que com dois ou com um. A reação prefere o caminho mais estável.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Um vizinho', em: 'primário', d: 4, nota: 'O menos estável dos três, e o mais difícil de formar.' }, { t: 'Dois vizinhos', em: 'secundário', d: 4, nota: 'Fica entre os dois em estabilidade: é o secundário.' }, { t: 'Três vizinhos', em: 'terciário', d: 4, nota: 'O mais estável: os três vizinhos aliviam a carga.' }],
      previsao: { pergunta: 'Qual carbocátion se forma com mais facilidade?', opcoes: ['Primário', 'Terciário'], certa: 1, porque: 'Três grupos vizinhos doam elétrons e estabilizam a carga.' } },
  ],
  fecho: 'Compare os dois lados: somou, trocou ou perdeu? Depois veja quem tinha elétrons e quem precisava deles.',
};
