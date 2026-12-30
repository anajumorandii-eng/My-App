import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, numera, trilha } from '../pecasOrganica';

const { sin } = Math, OURO = '#ffd24a', LARANJA = '#ff8a5a', AZUL = '#5ad0ff';

/** 2-metilbutano: cada pedaço do nome tem a cor do pedaço que descreve. */
const frase: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2a5450', '#0e201e'); const po = poeira(v, 120, '#dcfff4', .018), M = mol(v, 'metilbutano', { em: [5.95, -.6, 0], escala: 1.2 }); trilha(v, 'metilbutano', [0, 1, 3, 4], OURO, M.G, .2); trilha(v, 'metilbutano', [1, 2], LARANJA, M.G, .2);
  letreiros(v, [['2-', 4.45, -2.3, .3]], .46, '#8affc8', {}, 2); letreiros(v, [['metil', 5.2, -2.3, .3]], .46, LARANJA, {}, 3); letreiros(v, [['but', 6.15, -2.3, .3]], .46, OURO, {}, 3); letreiros(v, [['ano', 6.9, -2.3, .3]], .46, '#dfe8f4', {}, 3); v.ponto('p', () => M.onde(4, .4)); v.ponto('r', () => M.onde(2, .35)); return t => { po(t); M.G.rotation.y = .3 * sin(t * .4); };
};

/** A mesma molécula com a escolha certa e a errada. */
const principal: Lugar = v => {
  const po = poeira(v, 140, '#dce8ff', .02), A = mol(v, 'dimetilhexano', { em: [4.4, -.75, 0], escala: .66 }), B = mol(v, 'dimetilhexano', { em: [7.35, -.75, 0], escala: .66 }); trilha(v, 'dimetilhexano', [0, 1, 2, 3, 5, 7], OURO, A.G, .24); trilha(v, 'dimetilhexano', [0, 1, 2, 3, 4], '#ff5a5a', B.G, .24);
  letreiros(v, [['6 carbonos', 4.55, -2.4, .3]], .34, OURO, {}, 5); letreiros(v, [['5 carbonos', 7.3, -2.4, .3]], .34, '#ff7a7a', {}, 5); v.ponto('a', () => A.onde(1, .35)); v.ponto('b', () => B.onde(1, .35)); v.ponto('g', () => A.onde(4, .1)); return t => { po(t); [A, B].forEach(q => { q.G.rotation.x = .35 * sin(t * .4); }); };
};

/** Contando pelas duas pontas. */
const numeros: Lugar = v => {
  const po = poeira(v, 140, '#f0dcff', .02), C = [0, 1, 2, 3, 5, 7], A = mol(v, 'dimetilhexano', { em: [4.4, -.75, 0], escala: .66 }), B = mol(v, 'dimetilhexano', { em: [7.35, -.75, 0], escala: .66 }); for (const q of [A, B]) trilha(v, 'dimetilhexano', [3, 4], LARANJA, q.G, .22), trilha(v, 'dimetilhexano', [5, 6], LARANJA, q.G, .22);
  numera(v, A, C.map((i, n) => [String(6 - n), i, 0, 0] as const), .34, OURO); numera(v, B, C.map((i, n) => [String(n + 1), i, 0, 0] as const), .34, '#ff9a9a'); letreiros(v, [['2 e 3', 4.55, -2.4, .3]], .42, OURO, {}, 3); letreiros(v, [['4 e 5', 7.3, -2.4, .3]], .42, '#ff7a7a', {}, 3); v.ponto('a', () => A.onde(4, .35)); v.ponto('b', () => B.onde(4, .35)); return t => { po(t); };
};

/** A dupla tem direito ao menor número. */
const dupla: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#4a3a2c', '#1a120a'); const po = poeira(v, 120, '#fff0d8', .018), A = mol(v, 'but1eno', { em: [4.55, -.8, 0], escala: .82 }), B = mol(v, 'but2eno-trans', { em: [7.45, -.8, 0], escala: .82 }); trilha(v, 'but1eno', [0, 1], AZUL, A.G, .24); trilha(v, 'but2eno-trans', [1, 2], AZUL, B.G, .24); numera(v, A, ['1', '2', '3', '4'].map((s, i) => [s, i, 0, 0] as const), .32, OURO); numera(v, B, ['1', '2', '3', '4'].map((s, i) => [s, i, 0, 0] as const), .32, OURO);
  letreiros(v, [['but-1-eno', 4.55, -2.0, .3], ['but-2-eno', 7.45, -2.0, .3]], .34, '#ffffff', {}, 5); v.ponto('a', () => A.meio([0, 1], .35)); v.ponto('b', () => B.meio([1, 2], .35)); return t => { po(t); };
};

/** O octano da bomba não é uma cadeia reta. */
const gasolina: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#503a30', '#1a100c'); const po = poeira(v, 120, '#ffe4d0', .018), K = v.grupoVazio({ em: [4.35, 0, .3], gira: [0, .45, 0] }); criatura(v, 'galao', 2.9, { pai: K }, { contorno: .4, borda: '#ffd0b0', lustro: .6 }); encosta(K, Y - .02); const M = mol(v, 'isoctano', { em: [6.95, -.35, 0], escala: .8 }), N = mol(v, 'octano', { em: [6.95, -2.15, 0], escala: .6 });
  trilha(v, 'isoctano', [7, 4, 3, 1, 0], OURO, M.G, .22); for (const r of [[4, 5], [4, 6], [1, 2]]) trilha(v, 'isoctano', r, LARANJA, M.G, .22); trilha(v, 'octano', [0, 1, 2, 3, 4, 5, 6, 7], OURO, N.G, .22); v.ponto('i', () => M.onde(3, .55)); v.ponto('o', () => N.onde(4, .25)); v.ponto('g', () => v3(4.2, Y + 1.2, .9)); return t => { po(t); M.G.rotation.y = .4 * sin(t * .4); N.G.rotation.x = .4 * sin(t * .5); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const nomenclaturaOrganica: Mergulho = {
  id: 'summary-quimica-nomenclatura-de-compostos-organicos', materia: 'quimica', orgaos: ['galao'], nome: 'O endereço de cada carbono',
  atos: [
    { trilho: 'A frase', quando: 'Ao ler o nome', onde: 'No 2-metilbutano', titulo: ['O nome é uma frase.', 'Cada parte conta algo.'], tom: 'mata', lugar: frase, dura: 12,
      texto: 'Leia por partes. Metil: há um galho de um carbono. O 2 é o endereço dele. But: a cadeia principal tem quatro. Ano: só ligações simples, e é um hidrocarboneto. A ordem é sempre esta: galhos, tamanho da cadeia, tipo de ligação e função.',
      gancho: 'Como achar a cadeia principal?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cadeia principal', em: 'p', d: 4, nota: 'Quatro carbonos em sequência: but. Em dourado.' }, { t: 'Galho metil', em: 'r', d: 4, nota: 'Um carbono preso ao segundo da cadeia, em laranja.' }] },
    { trilho: 'A principal', quando: 'Antes de numerar', onde: 'Na mesma molécula, duas vezes', titulo: ['A mais longa', 'nem sempre é a reta.'], tom: 'agua', lugar: principal, dura: 12,
      texto: 'À esquerda, o caminho faz uma curva e passa por seis carbonos. À direita, um caminho que parece natural passa só por cinco. Vale o de seis: hexano. Sem outra função na molécula, vence a cadeia mais longa. No empate, a que tiver mais ramificações.',
      gancho: 'E por qual ponta começar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Seis carbonos', em: 'a', d: 4, nota: 'É esta. Siga com o dedo, sem levantar e sem repetir.' }, { t: 'Cinco carbonos', em: 'b', d: 4, nota: 'Curta demais: deixaria um galho maior do que precisa.' }, { t: 'O que sobrou', em: 'g', d: 4, nota: 'O que fica fora da cadeia principal é ramificação.' }],
      previsao: { pergunta: 'Se houver OH na molécula, a cadeia principal é…', opcoes: ['a mais longa', 'a que tem o OH'], certa: 1, porque: 'A função vem primeiro, mesmo que exista outra cadeia maior.' } },
    { trilho: 'Os números', quando: 'Contando pelas pontas', onde: 'No dimetil-hexano', titulo: ['Conte dos dois lados.', 'Fique com o menor.'], tom: 'nucleo', lugar: numeros, dura: 12,
      texto: 'Pela direita, os galhos caem em 2 e 3. Pela esquerda, em 4 e 5. Vale o conjunto menor: 2,3-dimetil-hexano. O prefixo di avisa que há dois galhos iguais, e cada um ganha seu número. Assim, uma molécula tem um só nome correto.',
      gancho: 'E se houver uma dupla?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Galhos em 2 e 3', em: 'a', d: 4, nota: 'O menor conjunto de números é o que entra no nome.' }, { t: 'Galhos em 4 e 5', em: 'b', d: 4, nota: 'A mesma molécula, contada a partir da ponta errada.' }] },
    { trilho: 'A dupla', quando: 'Com uma insaturação', onde: 'Em dois butenos', titulo: ['A dupla passa', 'na frente do galho.'], tom: 'torax', lugar: dupla, dura: 12,
      texto: 'Com uma dupla, o an vira en, e ela recebe o menor número possível. O número é o do primeiro carbono dela: but-1-eno à esquerda, but-2-eno à direita. Com tripla, seria in. Na contagem, a função vem antes, depois a dupla ou tripla e, por fim, os galhos.',
      gancho: 'Isso aparece fora da prova?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Dupla no 1', em: 'a', d: 4, nota: 'Contando da outra ponta daria 3, e por isso não vale.' }, { t: 'Dupla no 2', em: 'b', d: 4, nota: 'Aqui dá 2 pelos dois lados: a molécula é simétrica.' }],
      previsao: { pergunta: 'Qual é o nome de CH₃–C≡CH?', opcoes: ['Propino', 'Propeno'], certa: 0, porque: 'Três carbonos, prop, com uma tripla, in: propino.' } },
    { trilho: 'Na bomba', quando: 'Ao abastecer', onde: 'Ao lado de um galão', titulo: ['O octano da bomba', 'tem galhos.'], tom: 'sangue', lugar: gasolina, dura: 12,
      texto: 'O que a bomba chama de octano é o 2,2,4-trimetilpentano: cinco carbonos na cadeia e três galhos. Ramificado, ele aguenta a compressão do motor sem explodir antes da hora: vale 100 na octanagem. O octano reto aguenta muito mal.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: '2,2,4-trimetilpentano', em: 'i', d: 4, nota: 'O número 2 aparece duas vezes: são dois galhos nele.' }, { t: 'Octano', em: 'o', d: 4, nota: 'Também C₈H₁₈, mas sem galho nenhum. São isômeros.' }, { t: 'Combustível', em: 'g', d: 4, nota: 'A gasolina mistura centenas de hidrocarbonetos.' }] },
  ],
  fecho: 'Ache a cadeia, numere pelo menor, diga os galhos em ordem: o nome vira desenho, e o desenho vira nome.',
};
