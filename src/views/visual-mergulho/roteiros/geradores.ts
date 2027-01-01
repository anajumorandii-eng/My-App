import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { lampada, pilhaPalito, polo } from '../pecasEletro';
import { colunas, corrente } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { chave, CORRENTE, faisca, laco, mesa, resistor, retangulo } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { PI, sin, min } = Math, Y = -2.6, y = Y + .1;

/** Uma pilha de vidro: a parte que empurra e a resistência que ela não consegue tirar de si. */
const dentro: Lugar = v => {
  chao(v, Y - .3, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), c = -1.2, eixo = (g: THREE.BufferGeometry) => g.rotateZ(PI / 2); v.malha(eixo(new THREE.CylinderGeometry(.72, .72, 3.1, 70, 1, true)), { cor: '#e8f2ff', opaco: .1, contorno: 1.5, borda: '#ffffff', lustro: 1.8, relevo: 0 }, { em: [5.8, c, 0], ordem: 10 }); [[-1.58, .74, '#4a5262'], [1.58, .74, '#d2a650'], [1.72, .24, '#d2a650']].forEach(([x, r, cor]) => v.malha(eixo(new THREE.CylinderGeometry(r as number, r as number, .14, 50)), { cor: cor as string, contorno: .6, borda: '#ffffff', lustro: 1.8, relevo: .01 }, { em: [5.8 + (x as number), c, 0] }));
  v.malha(eixo(new THREE.CylinderGeometry(.5, .5, 1.15, 60)), { cor: '#e0a020', luz: .22, contorno: .7, borda: '#fff0c0', lustro: .8, relevo: .03 }, { em: [5.05, c, 0] }); polo(v, false, .16, { em: [4.72, c, .5] }); polo(v, true, .16, { em: [5.4, c, .5] }); const R = resistor(v, 1.0, { em: [6.55, c, .12] }), f = corrente(v, 18, CORRENTE, u => v3(5.7 + 3.0 * u, c + (u < .62 ? .3 * sin(PI * min(1, u / .62)) : 0), .3), .05, .03), A = placar(v, ['12 V'], .34, CORRENTE, 4), B = placar(v, ['−2 V'], .3, '#ff9a7a', 4), C = placar(v, ['10 V'], .34, '#ffffff', 4); v.ponto('e', () => v3(5.05, c + .5, .2)); v.ponto('r', () => v3(6.55, c + .3, .2)); v.ponto('u', () => v3(7.6, c + .2, .1)); return t => { po(t); R.esquenta(.45 + .08 * sin(t * 3)); f(t * .16, 1); A(0, v3(5.05, c - 1.05, .3)); B(0, v3(6.5, c - 1.05, .3)); C(0, v3(7.75, c - 1.05, .3)); };
};
/** Cada lâmpada a mais pede corrente, e todas perdem um pouco de brilho. */
const farois: Lugar = v => {
  chao(v, Y - .06, '#2a3048', '#181d30'); const po = poeira(v, 110, '#d8e0ff', .018), X = [4.75, 5.7, 6.65], L = X.map(x => lampada(v, 1.35, { em: [x, Y, -.75] })), F = X.map(x => laco(v, retangulo(3.95, x + .32, -.75, 1.0, y), { n: 13 })), c = chave(v, .5, { em: [6.0, Y + .02, 1.0] }), U = placar(v, ['U = 10 V', 'U = 8,6 V', 'U = 7,5 V'], .27, '#ffffff', 8), I = placar(v, ['i = 2 A', 'i = 3,4 A', 'i = 4,5 A'], .27, CORRENTE, 8); pilhaPalito(v, 1.3, { em: [4.75, y + .14, 1.0], gira: [0, 0, -PI / 2] }); v.ponto('p', () => v3(4.75, y + .3, 1.0)); v.ponto('l', () => v3(X[1], Y + 1.35, -.75)); return t => { po(t); const s = fase(t, 9, .85), n = s < .34 ? 0 : s < .67 ? 1 : 2, b = [1, .74, .56][n]; c.poe(1); L.forEach((l, i) => l.acende(i <= n ? b : 0)); F.forEach((f, i) => f.anda(t * .05, i <= n ? 1 : .0001)); U(n, v3(7.95, y + .75, .3)); I(n, v3(7.95, y + .35, .3)); };
};
/** Reta que desce: de ε até o curto. */
const reta: Lugar = v => { chao(v, Y - .3, '#2a3a54', '#182338'); const po = poeira(v, 110, '#d4e4ff', .018), g = grafico(v, { em: [4.35, -2.35, 0], w: 3.0, h: 2.0, T: 12, Y: [0, 12], nomes: ['i', 'U'], curvas: [{ f: i => 12 - i, cor: '#5ad0ff' }], marcas: [['12 V', -1.15, 12], ['12 A', 11.6, -1.0], ['6 A', 6, -1.0]] }); v.ponto('e', () => g.em(.25).add(v3(.5, 0, 0))); v.ponto('m', () => g.em(6)); v.ponto('c', () => g.em(11.8)); return t => { po(t); g.poe(6 + 5.6 * sin((t - 21) * .6 - .9)); }; };
/** Um fio grosso entre os polos: tensão zero fora, calor todo dentro. */
const curto: Lugar = v => {
  chao(v, Y - .06, '#5a3030', '#381c1c'); const po = poeira(v, 110, '#ffd8d0', .018), F = laco(v, retangulo(4.3, 7.3, -.55, .95, y), { n: 46, cor: '#e07a4a', r: .07 }), f = faisca(v, 34), A = placar(v, ['U = 0'], .36, '#ffffff', 6), B = placar(v, ['12 A · 144 W'], .3, '#ffb08a', 10), brilho = v.malha(new THREE.CylinderGeometry(.34, .34, 1.85, 40, 1, true).rotateZ(PI / 2), { cor: '#ff5a1e', luz: 1, opaco: .3, soma: true, contorno: 0, relevo: 0 }, { em: [5.8, y + .22, .95], ordem: 9 }); pilhaPalito(v, 2.0, { em: [5.8, y + .22, .95], gira: [0, 0, -PI / 2] }); v.ponto('p', () => v3(5.35, y + .5, .95)); v.ponto('f', () => v3(4.45, y + .06, -.4)); return t => { po(t); F.anda(t * .2); f(t, v3(6.95, y + .22, .98), .7 + .3 * sin(t * 11), .45); brilho.scale.setScalar(1 + .05 * sin(t * 6)); A(0, v3(6.4, y + .75, -.55)); B(0, v3(5.8, y - .1, 1.75)); };
};
/** O que a fonte gera, o que sai e o que fica nela. */
const rendimento: Lugar = v => {
  chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), C = colunas(v, [CORRENTE, '#8df0a0', '#ff7a4a'], [4.75, Y + .35, 0], 2.0, .95, .5, { nomes: ['gerada', 'útil', 'calor'], letra: .22 }), T = ['24 W', '20 W', '4 W', '72 W', '36 W'], N = [0, 1, 2].map(() => placar(v, T, .26, '#ffffff', 5)), Q = placar(v, ['2 A: 83%', '6 A: 50%'], .36, '#eafff0', 9); v.ponto('g', () => v3(4.75, Y + 2.35, 0)); v.ponto('u', () => v3(5.7, Y + 2.35, 0)); v.ponto('c', () => v3(6.65, Y + 2.35, 0)); return t => { po(t); const s = fase(t, 9, .75), k = trecho(s, .42, .52) - trecho(s, .95, 1), h = [24, 20, 4].map((a, i) => (a + ([72, 36, 36][i] - a) * k) / 72 * 1.75); h.forEach((x, i) => C.poe(i, x / 2)); [[0, 3], [1, 4], [2, 4]].forEach((p, i) => N[i](p[k > .5 ? 1 : 0], v3(4.75 + .95 * i, Y + .52 + h[i], .3))); Q(k > .5 ? 1 : 0, v3(7.75, Y + 1.1, .2)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const geradores: Mergulho = {
  id: 'summary-fisica-geradores', materia: 'fisica', orgaos: ['pilha', 'lampada', 'eletronica'], nome: 'O que fica dentro da pilha',
  atos: [
    { trilho: 'Por dentro', quando: 'Ao fornecer corrente', onde: 'Dentro da bateria', titulo: ['Gera doze volts.', 'Entrega dez.'], tom: 'bancada', lugar: dentro, dura: 9,
      texto: 'O gerador transforma outra energia em elétrica: química na pilha, mecânica na usina. A força eletromotriz ε é a energia dada a cada coulomb. Mas a corrente também atravessa o próprio gerador, que tem uma resistência interna r. Ali se perdem r·i volts. Com ε = 12 V, r = 1 Ω e 2 A, sobram U = 12 − 2 = 10 V.',
      gancho: 'E se eu ligar mais coisas?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Força eletromotriz', em: 'e', d: 4, nota: 'Apesar do nome, não é força: é energia por carga, em volts.' }, { t: 'Resistência interna', em: 'r', d: 4, nota: 'Do material da pilha. Aumenta quando ela envelhece.' }, { t: 'Terminal', em: 'u', d: 4, nota: 'Aqui se mede U. Sem corrente, U é igual a ε.' }] },
    { trilho: 'Mais lâmpadas', quando: 'A cada lâmpada ligada', onde: 'Na mesma bateria', titulo: ['Ligou mais uma.', 'Todas perdem brilho.'], tom: 'noite', lugar: farois, dura: 9,
      texto: 'Cada lâmpada em paralelo abre mais um caminho, e a bateria fornece mais corrente. Com mais corrente, a queda interna r·i cresce e a tensão nos terminais cai: 10 V, 8,6 V, 7,5 V. Todas brilham menos. É o farol do carro que enfraquece na hora da partida, quando o motor pede muita corrente.',
      gancho: 'Até onde isso vai?', planos: mesa(28, 9.3), retrato: .5,
      rotulos: [{ t: 'Bateria', em: 'p', d: 4, nota: 'ε continua 12 V. O que muda é a perda interna.' }, { t: 'Lâmpadas iguais', em: 'l', d: 4, nota: 'Em paralelo: a tensão é a mesma para as três.' }],
      previsao: { pergunta: 'Bateria de 12 V e r = 1 Ω: a maior corrente possível é…', opcoes: ['12 A', 'infinita'], certa: 0, porque: 'No curto, só r limita: i = ε/r.' } },
    { trilho: 'A reta', quando: 'De zero ao máximo', onde: 'No gráfico do gerador', titulo: ['Começa em ε.', 'Morre no curto.'], tom: 'ceu', lugar: reta, dura: 10,
      texto: 'U = ε − r·i é uma reta que desce. Onde corta o eixo da tensão, não há corrente: ali se lê ε. Onde corta o eixo da corrente, U = 0: é a corrente de curto-circuito, ε/r. A inclinação é a resistência interna. Uma bateria melhor tem reta quase deitada: fornece muita corrente sem a tensão cair.',
      gancho: 'Como é estar nesse ponto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Circuito aberto', em: 'e', d: 4, nota: 'i = 0: nada se perde dentro, e U = ε = 12 V.' }, { t: 'Metade', em: 'm', d: 4, nota: 'U = ε/2: aqui a potência entregue é a maior possível.' }, { t: 'Curto', em: 'c', d: 4, nota: 'U = 0 e i = ε/r = 12 A. Toda a energia vira calor.' }] },
    { trilho: 'O curto', quando: 'Com um fio nos polos', onde: 'Sem nada no caminho', titulo: ['Nada fora.', 'Tudo queima dentro.'], tom: 'aurora', lugar: curto, dura: 8,
      texto: 'Um fio sem resistência une os polos. A tensão entre eles vai a zero, e a corrente sobe até o limite: ε/r. Toda a potência, ε·i = 12 × 12 = 144 W, vira calor dentro da própria bateria. Ela esquenta, incha e pode explodir. Por isso, não se guardam pilhas soltas junto com chaves e moedas.',
      gancho: 'Então quanto se aproveita?', planos: mesa(28, 9.3), retrato: .5,
      rotulos: [{ t: 'Bateria', em: 'p', d: 4, nota: 'Só a resistência interna limita a corrente: 12 A.' }, { t: 'Fio', em: 'f', d: 4, nota: 'Resistência quase zero: tensão quase zero entre as pontas.' }],
      previsao: { pergunta: 'Quando a corrente aumenta, o rendimento do gerador…', opcoes: ['cai', 'sobe'], certa: 0, porque: 'A perda cresce com i², a energia gerada só com i.' } },
    { trilho: 'O rendimento', quando: 'Ao comparar as potências', onde: 'Na saída da bateria', titulo: ['Mais potência.', 'Menos proveito.'], tom: 'campo', lugar: rendimento, dura: 9,
      texto: 'A potência gerada é ε·i. A útil é U·i. A perdida é r·i². O rendimento é η = U/ε. Com 2 A, saem 20 dos 24 W: 83%. Com 6 A, a potência útil chega ao máximo, 36 W, mas só metade se aproveita. Máxima potência, quando R = r, não é máximo rendimento.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Gerada', em: 'g', d: 4, nota: 'ε·i: tudo o que a reação química pôs no circuito.' }, { t: 'Útil', em: 'u', d: 4, nota: 'U·i: o que chega de fato às lâmpadas, por segundo.' }, { t: 'Calor', em: 'c', d: 4, nota: 'r·i²: triplicar a corrente multiplica a perda por nove.' }] },
  ],
  fecho: 'O gerador perde um pouco do que gera: U = ε − r·i. Quanto mais corrente, menor a tensão e o rendimento.',
};
