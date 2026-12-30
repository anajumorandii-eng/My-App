import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, passagem, realca } from '../pecasOrganica';
import { AGUA, copo, tinta } from '../pecasIonicas';

const { sin } = Math, OURO = '#ffd24a', AZUL = '#5ad0ff', VERM = '#ff6a5a';

const abre: Lugar = v => {
  const po = poeira(v, 140, '#ffe8d0', .02), R = passagem(v, 'hidrogenacao', { escala: 1 }); R.luz([0, 1], AZUL, false); R.luz([6, 7], OURO, true); v.ponto('d', () => R.antes(0, .32)); v.ponto('h', () => R.antes(7, .3)); v.ponto('p', () => R.depois(0, .35)); return t => { po(t); R.passo(t); };
};
/** Água de bromo com alcano e com alceno. */
const bromo: Lugar = v => {
  const Y = -2.85, H = 2.5; chao(v, Y, '#5a3a24', '#1c0f08'); const po = poeira(v, 120, '#ffe8d0', .018); copo(v, 'bequer', H, .55, [4.75, Y, 0], tinta('#c8601a', .62)); copo(v, 'bequer', H, .55, [7.35, Y, 0], AGUA); const A = mol(v, 'pentano', { em: [4.75, .35, 0], escala: .55 }), B = mol(v, 'but1eno', { em: [7.35, .35, 0], escala: .6 }); realca(v, 'but1eno', [0, 1], AZUL, B.G);
  v.ponto('a', () => v3(4.75, Y + .8, .85)); v.ponto('b', () => v3(7.35, Y + .8, .85)); v.ponto('d', () => B.meio([0, 1], .25)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.x = .4 * sin(t * .4 + i); }); };
};
const markov: Lugar = v => {
  const po = poeira(v, 140, '#dcffe0', .02), R = passagem(v, 'markovnikov'); R.luz([10], OURO, true); R.luz([9], '#5aff8a', true); v.ponto('m', () => R.antes(2, .3)); v.ponto('h', () => R.depois(10, .25)); v.ponto('c', () => R.depois(9, .3)); return t => { po(t); R.passo(t); };
};
/** Os dois produtos possíveis: quanto se forma de cada um. */
const porque: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#2a4a68', '#0e1a28'); const po = poeira(v, 120, '#d8ecff', .018), A = mol(v, 'cloropropano2', { em: [4.65, -.7, 0], escala: .84 }), B = mol(v, 'cloropropano1', { em: [7.4, -.7, 0], escala: .76 }); realca(v, 'cloropropano2', [1], OURO, A.G, 1.6); realca(v, 'cloropropano1', [2], VERM, B.G, 1.6); letreiros(v, [['quase tudo', 4.7, -2.1, .3], ['quase nada', 7.35, -2.1, .3]], .34, '#ffffff', {}, 5);
  v.ponto('a', () => A.onde(1, .4)); v.ponto('b', () => B.onde(2, .4)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};
const agua: Lugar = v => {
  const po = poeira(v, 140, '#d8f0ff', .02), R = passagem(v, 'hidratacao', { escala: 1 }); R.luz([6], VERM, true); letreiros(v, [['H⁺', 5.97, -.6, .1]], .36, OURO, {}, 2); v.ponto('e', () => R.antes(0, .32)); v.ponto('w', () => R.antes(6, .32)); v.ponto('p', () => R.depois(6, .35)); return t => { po(t); R.passo(t); };
};
const carbonila: Lugar = v => {
  const po = poeira(v, 140, '#f0dcff', .02), R = passagem(v, 'hemiacetal'); R.luz([1], VERM, false, 1.5); R.luz([2, 8], OURO, true); v.ponto('c', () => R.antes(1, .35)); v.ponto('o', () => R.antes(8, .3)); v.ponto('p', () => R.depois(1, .4)); return t => { po(t); R.passo(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const reacoesDeAdicao: Mergulho = {
  id: 'summary-quimica-reacoes-de-adicao', materia: 'quimica', orgaos: ['vidraria'], nome: 'A dupla abre e recebe',
  atos: [
    { trilho: 'Abrir a dupla', quando: 'Com níquel e calor', onde: 'No eteno', titulo: ['Uma ligação se rompe.', 'Duas se formam.'], tom: 'torax', lugar: abre, dura: 13,
      texto: 'A dupla tem uma ligação sigma, forte, e uma pi, mais fraca. Na adição, só a pi se rompe. Cada carbono fica com uma vaga e recebe um hidrogênio. O eteno, C₂H₄, vira etano, C₂H₆. A cadeia continua inteira: ninguém saiu, só entrou.',
      gancho: 'Dá para ver isso no tubo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ligação dupla', em: 'd', d: 4, nota: 'Os elétrons da ligação pi são os mais expostos.' }, { t: 'H₂', em: 'h', d: 4, nota: 'Precisa de um metal, como níquel ou platina, para quebrar.' }, { t: 'Etano', em: 'p', d: 4, nota: 'Saturado: cada carbono fez suas quatro ligações.' }] },
    { trilho: 'Água de bromo', quando: 'Ao pingar bromo', onde: 'Em dois copos', titulo: ['A cor some', 'onde havia dupla.'], tom: 'sangue', lugar: bromo, dura: 12,
      texto: 'Nos dois copos havia bromo, castanho. No da esquerda, com um alcano, a cor continua: não há onde o bromo entrar. No da direita, com um alceno, ele se somou à dupla e a cor sumiu. É o teste clássico para saber se há insaturação.',
      gancho: 'E se entrarem dois átomos diferentes?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Alcano: castanho', em: 'a', d: 4, nota: 'Sem dupla e sem luz forte, o bromo não reage aqui.' }, { t: 'Alceno: incolor', em: 'b', d: 4, nota: 'O bromo foi consumido e agora está preso na cadeia.' }, { t: 'A dupla', em: 'd', d: 4, nota: 'É ela que reage: cada carbono recebe um bromo.' }],
      previsao: { pergunta: 'O etino (tripla) descora a água de bromo?', opcoes: ['Sim', 'Não'], certa: 0, porque: 'A tripla tem duas ligações pi e pode somar duas vezes.' } },
    { trilho: 'Markovnikov', quando: 'Com HCl', onde: 'No propeno', titulo: ['O H vai para quem', 'já tem mais H.'], tom: 'mata', lugar: markov, dura: 13,
      texto: 'O propeno tem um CH₂ e um CH na dupla. Quando o HCl se soma, o hidrogênio vai para o CH₂, que já tinha mais, e o cloro fica no carbono do meio. O produto principal é o 2-cloropropano. Essa é a regra de Markovnikov.',
      gancho: 'Por que essa preferência?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CH₂', em: 'm', d: 4, nota: 'É o carbono da dupla que tem mais hidrogênios.' }, { t: 'O H entrou aqui', em: 'h', d: 4, nota: 'Com ele, o CH₂ da ponta virou CH₃. Em dourado.' }, { t: 'O Cl ficou aqui', em: 'c', d: 4, nota: 'No carbono mais ligado a outros carbonos.' }] },
    { trilho: 'O porquê', quando: 'Um instante antes', onde: 'Nos dois produtos possíveis', titulo: ['O melhor caminho', 'passa pelo mais estável.'], tom: 'agua', lugar: porque, dura: 12,
      texto: 'Primeiro entra o H⁺, e sobra carga positiva no outro carbono. Se ela fica no meio, há dois vizinhos para aliviá-la: carbocátion secundário. Na ponta, só um: primário, bem menos estável. O cloro se liga onde a carga ficou, e por isso quase tudo vira 2-cloropropano.',
      gancho: 'Vale para a água também?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carga no meio', em: 'a', d: 4, nota: 'Passou por um carbocátion secundário, mais estável.' }, { t: 'Carga na ponta', em: 'b', d: 4, nota: 'Exigiria um carbocátion primário, muito instável.' }] },
    { trilho: 'Hidratação', quando: 'Com ácido', onde: 'Na indústria do etanol', titulo: ['Água na dupla', 'dá álcool.'], tom: 'profundo', lugar: agua, dura: 13,
      texto: 'Com um ácido para dar a partida, a água também se soma: um H vai para um carbono e o OH para o outro. O eteno vira etanol. É assim que muitos países, que não têm cana, fabricam álcool a partir do petróleo. Lida ao contrário, é a desidratação.',
      gancho: 'Só vale para C=C?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Eteno', em: 'e', d: 4, nota: 'Vem do craqueamento de frações do petróleo.' }, { t: 'Água', em: 'w', d: 4, nota: 'Sem o ácido, ela é um reagente fraco demais.' }, { t: 'Etanol', em: 'p', d: 4, nota: 'O mesmo etanol da fermentação: a molécula é igual.' }],
      previsao: { pergunta: 'Propeno + água, em meio ácido, dá mais…', opcoes: ['propan-1-ol', 'propan-2-ol'], certa: 1, porque: 'Markovnikov: o H vai para o CH₂, e o OH, para o meio.' } },
    { trilho: 'Na carbonila', quando: 'Num aldeído', onde: 'No etanal com metanol', titulo: ['O C=O', 'também se abre.'], tom: 'nucleo', lugar: carbonila, dura: 13,
      texto: 'A carbonila também tem uma ligação pi. O oxigênio puxa os elétrons, e o carbono fica positivo. O oxigênio do álcool, com par sobrando, se liga a ele. Nasce um hemiacetal: OH e O–C no mesmo carbono. É assim, dentro dela mesma, que a glicose fecha seu anel.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbono positivo', em: 'c', d: 4, nota: 'Aqui quem ataca é o nucleófilo, e não o H⁺.' }, { t: 'Oxigênio do álcool', em: 'o', d: 4, nota: 'Usa um de seus pares livres para formar a ligação.' }, { t: 'Hemiacetal', em: 'p', d: 4, nota: 'Com mais álcool e ácido, ele chega a acetal.' }] },
  ],
  fecho: 'Adição pede ligação pi. Ela se abre, dois grupos entram e nada sai. O H vai para quem tem mais H.',
};
