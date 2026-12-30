import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, passagem, realca } from '../pecasOrganica';
import { poe } from '../pecasCalor';
import { seta } from '../pecasQuimica';
import { enche, vidraria } from '../pecasLaboratorio';
import { tinta } from '../pecasIonicas';
import * as THREE from 'three';

const { sin } = Math, OURO = '#ffd24a', VERM = '#ff6a5a', AZUL = '#5ad0ff';

const troca: Lugar = v => {
  const po = poeira(v, 140, '#dcfff4', .02), R = passagem(v, 'transesterificacao', { escala: .8 }); R.luz([14, 15], OURO, false); R.luz([14, 15], OURO, true); R.luz([3, 4, 5], AZUL, false); R.luz([3, 4, 5], AZUL, true); v.ponto('m', () => R.antes(14, .3)); v.ponto('e', () => R.antes(4, .35)); v.ponto('n', () => R.depois(15, .3)); v.ponto('s', () => R.depois(4, .35)); return t => { po(t); R.passo(t); };
};
/** Um triglicerídeo e os três metanóis que vão soltar as caudas. */
const oleo: Lugar = v => {
  const po = poeira(v, 140, '#fff4c8', .02), T = mol(v, 'triglicerideo', { em: [5.95, -1.55, 0], escala: .46 }); realca(v, 'triglicerideo', [10, 11, 22], AZUL, T.G, 1.4); realca(v, 'triglicerideo', [7, 13, 24], VERM, T.G, 1.5); const M = [4.5, 5.95, 7.3].map((x, i) => { const q = mol(v, 'metanol', { em: [x, i === 2 ? -.1 : .25, .2], escala: .6 }); realca(v, 'metanol', [0, 1], OURO, q.G, 1.2); return q; });
  v.ponto('m', () => M[0].onde(1, .3)); v.ponto('g', () => T.onde(11, .35)); v.ponto('c', () => T.onde(7, .3)); return t => { po(t); T.G.rotation.x = .25 * sin(t * .3); M.forEach((q, i) => { q.G.rotation.y = t * .1 + i; }); };
};
/** O funil depois da reação: biodiesel em cima, glicerol embaixo. */
const camadas: Lugar = v => {
  const Y = -2.95, H = 3.0, X = 4.9; chao(v, Y, '#5a4420', '#1e1608'); const po = poeira(v, 120, '#fff0c8', .018); vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, H * .26, tinta('#8a3a12', .8), { em: [X, Y, 0] }); enche(v, 'bequer', H, H * .78, tinta('#f4c030', .5), { em: [X, Y, 0] }, H * .27); const B = mol(v, 'biodiesel', { em: [7.35, -.45, 0], escala: .27 }), G = mol(v, 'glicerol', { em: [7.35, -1.85, 0], escala: .56 }); realca(v, 'biodiesel', [17, 18, 19, 20], OURO, B.G); letreiros(v, [['biodiesel', 7.35, -1.05, .2], ['glicerol', 7.35, -2.72, .2]], .27, '#ffffff', {}, 4);
  v.ponto('b', () => v3(X, Y + H * .55, .95)); v.ponto('g', () => v3(X, Y + H * .14, .95)); return t => { po(t); B.G.rotation.x = .5 * sin(t * .35); G.G.rotation.y = .5 * sin(t * .4); };
};
const campo: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#4a5a24', '#161e0a'); const po = poeira(v, 120, '#f8ffd0', .02), T = v.grupoVazio({ em: [5.3, 0, 0], gira: [0, .95, 0] }); criatura(v, 'trator', 4.0, { pai: T }, { contorno: .35, borda: '#ffe8e0', lustro: .9 }); encosta(T, Y - .02); const B = mol(v, 'biodiesel', { em: [5.6, .3, 0], escala: .28 }); poe(v, 'CO2', .55, { em: [8.05, -.75, .2] }); v.ponto('t', () => v3(5.6, -1.6, 1)); v.ponto('b', () => B.onde(9, .25)); v.ponto('c', () => v3(8.05, -.45, .2)); return t => { po(t); B.G.rotation.x = .6 * sin(t * .35); };
};
/** O carbono sobe no motor e desce na planta. */
const ciclo: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2e5a34', '#0e1e10'); const po = poeira(v, 120, '#e0ffdc', .02), P = v.grupoVazio({ em: [4.65, -1.35, -.2], gira: [0, .45, 0] }), T = v.grupoVazio({ em: [7.45, 0, 0], gira: [0, -.7, 0] }); criatura(v, 'girassol', 3.0, { pai: P }, { contorno: .35, borda: '#fff6c0', lustro: .5 }); criatura(v, 'trator', 2.1, { pai: T }, { contorno: .4, borda: '#ffe8e0', lustro: .9 }); encosta(T, Y - .02);
  const c = new THREE.CatmullRomCurve3([v3(7.5, -1.5, .2), v3(7.3, -.2, .1), v3(6.0, .35, 0), v3(4.9, -.05, .2)]), C = [0, 1, 2].map(() => poe(v, 'CO2', .34, {})); seta(v, v3(5.75, -2.5, .3), v3(6.5, -2.5, .3), .04, OURO); v.ponto('p', () => v3(4.6, -.35, .6)); v.ponto('t', () => v3(7.5, -2.0, .8)); v.ponto('c', () => v3(6.1, .5, .2)); v.ponto('o', () => v3(6.1, -2.4, .3)); return t => { po(t); C.forEach((q, i) => { q.position.copy(c.getPoint((((t * .06 + i / 3) % 1) + 1) % 1)); q.rotation.z = t * .2 + i; }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const transesterificacao: Mergulho = {
  id: 'summary-quimica-transesterificacao-alcoolise', materia: 'quimica', orgaos: ['vidraria', 'trator', 'girassol'], nome: 'Trocar de álcool',
  atos: [
    { trilho: 'A troca', quando: 'Com base como catalisador', onde: 'Num éster pequeno', titulo: ['Entra um álcool.', 'Sai o outro.'], tom: 'agua', lugar: troca, dura: 13,
      texto: 'Um éster guarda dentro de si um álcool, em azul. Chega outro álcool, em dourado, e toma o lugar dele. O resultado é um éster novo e o álcool antigo, livre. Não há água na conta: por isso o nome é transesterificação, e não esterificação.',
      gancho: 'Para que serve essa troca?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metanol', em: 'm', d: 4, nota: 'O álcool que chega. Costuma ir em excesso.' }, { t: 'Álcool antigo', em: 'e', d: 4, nota: 'É o etanol ainda preso, na forma de grupo etila.' }, { t: 'Éster novo', em: 'n', d: 4, nota: 'A parte do ácido não mudou: só trocou de par.' }, { t: 'Etanol livre', em: 's', d: 4, nota: 'Retirá-lo empurra o equilíbrio para os produtos.' }],
      previsao: { pergunta: 'Para formar mais éster novo, convém…', opcoes: ['pôr mais metanol', 'pôr mais etanol'], certa: 0, porque: 'Excesso de reagente desloca o equilíbrio para os produtos.' } },
    { trilho: 'No óleo', quando: 'Um óleo e três álcoois', onde: 'Num triglicerídeo', titulo: ['Três caudas presas.', 'Três álcoois para soltar.'], tom: 'seiva', lugar: oleo, dura: 12,
      texto: 'No óleo vegetal, o álcool que prende as três caudas é o glicerol. Cada metanol ataca uma carbonila e leva uma cauda. A conta é 1 óleo para 3 metanóis, e dá 3 ésteres e 1 glicerol. Esses ésteres de cadeia longa são o biodiesel. As caudas estão encurtadas.',
      gancho: 'O que se vê no tanque?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metanol', em: 'm', d: 4, nota: 'No Brasil também se estuda o etanol, vindo da cana.' }, { t: 'Glicerol', em: 'g', d: 4, nota: 'Em azul. No fim da reação, sai com seus três OH.' }, { t: 'Ponto de ataque', em: 'c', d: 4, nota: 'O carbono da carbonila, positivo, em vermelho.' }] },
    { trilho: 'Duas camadas', quando: 'Deixando descansar', onde: 'No recipiente de reação', titulo: ['O leve sobe.', 'O glicerol afunda.'], tom: 'torax', lugar: camadas, dura: 12,
      texto: 'Terminada a reação, o líquido se separa sozinho. O biodiesel é apolar e menos denso: fica em cima. O glicerol, com três OH, é polar e mais denso: vai para o fundo. Basta escoar a camada de baixo. O glicerol não é lixo: vai para cosméticos e remédios.',
      gancho: 'Ele roda em qualquer motor?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Biodiesel', em: 'b', d: 4, nota: 'Cerca de 0,88 g/mL. Ainda passa por lavagem.' }, { t: 'Glicerol', em: 'g', d: 4, nota: 'Cerca de 1,26 g/mL. Leva junto parte do catalisador.' }] },
    { trilho: 'No motor', quando: 'Misturado ao diesel', onde: 'Num trator', titulo: ['Parecido com o diesel.', 'Quase sem enxofre.'], tom: 'mata', lugar: campo, dura: 12,
      texto: 'A cadeia longa do biodiesel lembra a do diesel, e ele funciona no mesmo motor. No Brasil, já vai misturado ao diesel dos postos. Quase não tem enxofre e solta menos fuligem. Em troca, rende um pouco menos de energia por litro e pode engrossar no frio.',
      gancho: 'Então ele não polui?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Motor a diesel', em: 't', d: 4, nota: 'Funciona por compressão, sem vela de ignição.' }, { t: 'Biodiesel', em: 'b', d: 4, nota: 'Um éster: tem oxigênio na molécula, o que ajuda a queima.' }, { t: 'CO₂', em: 'c', d: 4, nota: 'Queimar biodiesel também libera gás carbônico.' }] },
    { trilho: 'O ciclo', quando: 'De uma safra à outra', onde: 'Entre a planta e o motor', titulo: ['O carbono volta', 'para a planta.'], tom: 'linfa', lugar: ciclo, dura: 13,
      texto: 'O CO₂ que sai do motor foi tirado do ar há pouco tempo, pela planta que deu o óleo. No diesel fóssil, ele estava enterrado havia milhões de anos. O ciclo fica mais perto do equilíbrio, mas não zera: plantar, adubar e transportar também emitem, e a terra tem outros usos.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Girassol', em: 'p', d: 4, nota: 'As sementes dão óleo. No Brasil, a soja é a principal fonte.' }, { t: 'CO₂', em: 'c', d: 4, nota: 'Sobe pelo escapamento e desce pela fotossíntese.' }, { t: 'Óleo', em: 'o', d: 4, nota: 'Vai da colheita à usina e, dela, para o tanque.' }, { t: 'Motor', em: 't', d: 4, nota: 'Usa uma energia que veio do Sol, guardada no óleo.' }],
      previsao: { pergunta: 'O biodiesel é chamado de renovável porque…', opcoes: ['não emite CO₂', 'vem de plantio recente'], certa: 1, porque: 'Ele emite CO₂, mas a matéria-prima se refaz em meses.' } },
  ],
  fecho: 'Éster mais álcool dá outro éster e outro álcool. Com óleo e metanol, o nome disso é biodiesel.',
};
