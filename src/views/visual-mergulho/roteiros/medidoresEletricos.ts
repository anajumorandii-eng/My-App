import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { lampada, multimetro, pilhaPalito } from '../pecasEletro';
import { trecho } from '../pecasGas';
import { emSerie, faisca, laco, mesa, resistor } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { PI, sin } = Math, Y = -2.6, y = Y + .1, AZUL = '#58b4dc', H = 1.9;
/** Medidor em pé, com os bornes perto da mesa. */
const emPe = (v: Parameters<Lugar>[0], x: number, z: number, leitura: string, g = -.12) => { const m = multimetro(v, H, leitura, { em: [x, Y + H / 2 - .04, z], gira: [0, g, 0] }); m.G.updateMatrixWorld(true); return { ...m, b: m.bornes.map(p => m.G.localToWorld(p.clone())) }; };

/** O amperímetro entra no caminho: toda a corrente passa por dentro dele. */
const serie: Lugar = v => {
  chao(v, Y - .06, '#2a3a54', '#182338'); const po = poeira(v, 110, '#d4e4ff', .018), m = emPe(v, 7.2, .2, '0,40'), [a, b] = m.b, F = laco(v, [a, v3(a.x, y, a.z + .3), v3(3.9, y, a.z + .3), v3(3.9, y, -1.15), v3(8.0, y, -1.15), v3(8.0, y, b.z + .3), v3(b.x, y, b.z + .3), b], { n: 34, fechado: false }); resistor(v, 1.1, { em: [5.4, y + .02, -1.15] }, AZUL); pilhaPalito(v, 1.3, { em: [5.0, y + .14, a.z + .3], gira: [0, 0, -PI / 2] }); v.ponto('m', () => v3(7.2, Y + H, .2)); v.ponto('r', () => v3(5.4, y + .2, -1.15)); v.ponto('c', () => v3(6.2, y + .05, a.z + .3)); return t => { po(t); F.anda(t * .045); };
};
/** O voltímetro toca dois pontos por fora, e quase nada desvia para ele. */
const paralelo: Lugar = v => {
  chao(v, Y - .06, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), m = emPe(v, 7.35, .1, '4,00'), [a, b] = m.b, A = emSerie(v, { x: [3.85, 6.05], z: [-1.1, .95], y, L: 1.05 }, [AZUL], 26), p = A.em[0], f = { n: 1, fechado: false, r: .026 }; [laco(v, [v3(p.x - .68, y, p.z), v3(p.x - .68, y + .85, p.z), v3(6.6, y + .85, p.z), v3(6.6, y, a.z + .3), v3(a.x, y, a.z + .3), a], { ...f, cor: '#e04848' }), laco(v, [v3(p.x + .68, y, p.z), v3(p.x + .68, y + .5, p.z), v3(8.1, y + .5, p.z), v3(8.1, y, b.z + .3), v3(b.x, y, b.z + .3), b], { ...f, cor: '#30343c' })].forEach(q => q.anda(0, .0001)); v.ponto('m', () => v3(7.35, Y + H, .1)); v.ponto('r', () => v3(p.x, y + .2, p.z)); v.ponto('f', () => v3(6.0, y + .85, p.z)); return t => { po(t); A.fio.anda(t * .05); A.R[0].esquenta(.2); };
};
/** Amperímetro em paralelo é um atalho: a corrente foge da lâmpada e dispara. */
const errado: Lugar = v => {
  chao(v, Y - .06, '#5a3030', '#381c1c'); const po = poeira(v, 110, '#ffd8d0', .018), m = emPe(v, 7.3, .15, 'OL'), [a, b] = m.b, z = a.z + .3, F = laco(v, [a, v3(a.x, y, z), v3(3.85, y, z), v3(3.85, y, -.55), v3(5.9, y, -.55), v3(5.9, y, z + .32), v3(b.x, y, z + .32), b], { n: 44, fechado: false }), B = laco(v, [v3(3.85, y, -.55), v3(3.85, y, -1.25), v3(5.9, y, -1.25), v3(5.9, y, -.55)], { n: 8, fechado: false }), l = lampada(v, 1.35, { em: [4.9, Y, -1.25] }), f = faisca(v, 30); pilhaPalito(v, 1.3, { em: [4.95, y + .14, z], gira: [0, 0, -PI / 2] }); v.ponto('m', () => v3(7.3, Y + H, .15)); v.ponto('l', () => v3(4.9, Y + 1.3, -1.25)); v.ponto('c', () => v3(6.4, y + .05, z)); return t => { po(t); F.anda(t * .22); B.anda(t * .01, .3); l.acende(.03); f(t, a.clone().add(b).multiplyScalar(.5).add(v3(0, 0, .15)), .6 + .4 * sin(t * 9), .42); };
};
/** O ohmímetro traz a própria pilha: a peça sai do circuito antes. */
const ohm: Lugar = v => {
  chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), m = emPe(v, 6.95, -.1, '470'), [a, b] = m.b, R = v3(4.75, Y + .75, .2); resistor(v, 1.7, { em: [R.x, R.y, R.z] }, AZUL); const P = [-.92, .92].map(x => v3(R.x + x, R.y, R.z)), f = { n: 9, fechado: false, r: .03 }, A = laco(v, [P[0], v3(P[0].x - .3, R.y, .2), v3(P[0].x - .3, y, .9), v3(a.x, y, .9), a], { ...f, n: 13, cor: '#e04848' }), B = laco(v, [b, v3(b.x, y, .55), v3(P[1].x + .3, y, .55), v3(P[1].x + .25, R.y, R.z), P[1]], { ...f, cor: '#30343c' }), N = placar(v, ['470 Ω'], .32, '#eafff0', 6); v.ponto('m', () => v3(6.95, Y + H, -.1)); v.ponto('r', () => v3(R.x, R.y + .25, R.z)); v.ponto('p', () => v3(P[1].x + .1, R.y, R.z)); return t => { po(t); const s = fase(t, 8, .5), k = trecho(s, .1, .2) - trecho(s, .9, 1); A.anda(t * .06, k > .5 ? 1 : .0001); B.anda(t * .08, k > .5 ? 1 : .0001); N(0, v3(R.x, R.y - .58, .4)); };
};

const plano = mesa(26, 9.3);
export const medidoresEletricos: Mergulho = {
  id: 'summary-fisica-medidores-eletricos', materia: 'fisica', orgaos: ['multimetro', 'eletronica', 'pilha', 'lampada'], nome: 'Medir sem atrapalhar',
  atos: [
    { trilho: 'Amperímetro', quando: 'Para medir corrente', onde: 'No meio do caminho', titulo: ['Abra o fio.', 'Ponha dentro.'], tom: 'noite', lugar: serie, dura: 10,
      texto: 'O amperímetro conta a carga que passa por ele. Para isso, abre-se o fio e ele entra em série: a corrente inteira o atravessa. Se ele tivesse resistência, a corrente cairia, e ele mediria outro circuito. Por isso, o ideal tem resistência zero e se comporta como um pedaço de fio.',
      gancho: 'E para medir a tensão?', planos: plano, retrato: .55,
      rotulos: [{ t: 'Amperímetro', em: 'm', d: 4, nota: 'Em série. Resistência interna ideal: zero.' }, { t: 'Resistor', em: 'r', d: 4, nota: 'Leva 0,40 A, a mesma corrente que passa no medidor.' }, { t: 'Mesmo fio', em: 'c', d: 4, nota: 'Antes ou depois do resistor, a leitura é igual.' }] },
    { trilho: 'Voltímetro', quando: 'Para medir tensão', onde: 'Por fora do resistor', titulo: ['Toque dois pontos.', 'Não abra nada.'], tom: 'bancada', lugar: paralelo, dura: 10,
      texto: 'Tensão é diferença entre dois pontos. O voltímetro encosta uma ponta de cada lado do resistor, em paralelo, sem abrir o circuito. Se deixasse passar corrente, roubaria parte dela e mudaria o que mede. Por isso, o ideal tem resistência infinita: nada desvia por ele. No circuito, é como um fio cortado.',
      gancho: 'E se trocar os dois?', planos: plano, retrato: .55,
      rotulos: [{ t: 'Voltímetro', em: 'm', d: 4, nota: 'Em paralelo. Resistência interna ideal: infinita.' }, { t: 'Resistor', em: 'r', d: 4, nota: '4 V entre as pontas: 10 Ω percorridos por 0,40 A.' }, { t: 'Quase vazio', em: 'f', d: 4, nota: 'Pelos fios do voltímetro passa corrente desprezível.' }],
      previsao: { pergunta: 'Ligar o amperímetro em paralelo com a lâmpada…', opcoes: ['causa curto-circuito', 'só dá leitura baixa'], certa: 0, porque: 'Ele tem resistência quase zero e vira um atalho.' } },
    { trilho: 'O engano', quando: 'Com o amperímetro errado', onde: 'Em paralelo com a lâmpada', titulo: ['Virou atalho.', 'A lâmpada apagou.'], tom: 'aurora', lugar: errado, dura: 8,
      texto: 'Em paralelo, o amperímetro oferece um caminho quase sem resistência. A corrente larga a lâmpada, passa toda por ele e dispara: é um curto-circuito, que queima o fusível do medidor. O engano contrário é menos violento: voltímetro em série bloqueia o circuito, a lâmpada apaga e ele marca quase a tensão da fonte.',
      gancho: 'E para medir resistência?', planos: plano, retrato: .55,
      rotulos: [{ t: 'Curto', em: 'm', d: 4, nota: 'OL: a corrente passou do limite que o medidor lê.' }, { t: 'Apagada', em: 'l', d: 4, nota: 'Quase nenhuma corrente segue pelo caminho difícil.' }, { t: 'Atalho', em: 'c', d: 4, nota: 'Com R perto de zero, i = U/R fica enorme.' }] },
    { trilho: 'Ohmímetro', quando: 'Com tudo desligado', onde: 'Na peça solta', titulo: ['Ele traz a pilha.', 'A peça vem sozinha.'], tom: 'campo', lugar: ohm, dura: 8,
      texto: 'O ohmímetro tem fonte própria: aplica uma tensão conhecida, mede a corrente e calcula R = U/i. Num circuito ligado, as duas fontes se misturam, e a leitura não vale. Medidores reais também erram um pouco: o amperímetro tem alguma resistência, e o voltímetro deixa passar alguma corrente. Bom medidor é o que quase não aparece.',
      gancho: '', planos: plano, retrato: .55,
      rotulos: [{ t: 'Ohmímetro', em: 'm', d: 4, nota: 'A corrente que passa sai da pilha dele mesmo.' }, { t: 'Peça solta', em: 'r', d: 4, nota: 'Ligada a outras, a leitura seria a da associação.' }, { t: 'Ponta', em: 'p', d: 4, nota: 'Trocar as pontas de lado não muda a resistência lida.' }] },
  ],
  fecho: 'Amperímetro em série, com resistência zero. Voltímetro em paralelo, com resistência infinita. Ohmímetro, só com tudo desligado.',
};
