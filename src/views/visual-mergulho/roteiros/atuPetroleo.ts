import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { lamina } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, varetas } from '../pecasPlana';
import { camada, frente, sopro } from '../pecasAtual';

const { sin, exp } = Math;

const jazida: Lugar = v => {
  const y = -1.05, X = [3.2, 8.5] as const, Z = [-2.2, .6] as const, d = (x: number) => .5 * exp(-(((x - 5.9) / 1.15) ** 2)), pe = -3.05; chao(v, pe - .3, '#4a3a28', '#2c2218'); const po = poeira(v, 60, '#ffe8c8', .016);
  camada(v, X, Z, '#a07c4c', { mancha: '#7c5c34', manchas: .7, relevo: .6 })(x => y + .03 * sin(x * 4), () => y - .3); camada(v, X, Z, '#7c848c', { mancha: '#5a6068', manchas: .6 })(() => y - .3, x => y - 1.02 + d(x)); camada(v, X, Z, '#d8bc80', { mancha: '#b89458', manchas: .8, relevo: .7, grao: 3 })(x => y - 1.02 + d(x), x => y - 1.6 + .35 * d(x)); camada(v, X, Z, '#54463c', { mancha: '#3a302a', manchas: .7 })(x => y - 1.6 + .35 * d(x), () => pe);
  const B = criatura(v, 'bomba-petroleo', 2, { em: [6.35, 0, -.5], gira: [0, 0, 0] }, { contorno: .4, lustro: .5 }); encosta(B, y); const poco = 5.75, T = varetas(v, 1, '#e8eef4', .035), oleo = pontos(v, 90, '#1c1410', .05, { borda: '#ffb84a', contorno: 1, lustro: 1.2, luz: .1 }, 8), agua = pontos(v, 60, '#58b8f0', .042, {}, 6), S = sopro(v, 9, '#ffb84a', .2, .045); T(0, v3(poco, y + .1, .64), v3(poco, y - .95, .64));
  for (let i = 0; i < 90; i++) { const x = 5.9 + (v.sorte() - .5) * 1.9, t = y - 1.05 + d(x), f = y - .96; oleo(i, v3(x, mistura(f, t, .1 + .9 * v.sorte()), .6), t > f + .03 ? v.entre(.7, 1.2) : 0); } for (let i = 0; i < 60; i++) { const x = v.entre(3.4, 8.3), t = Math.min(y - 1.02 + d(x) - .05, y - .99), f = y - 1.54 + .35 * d(x); agua(i, v3(x, v.entre(f, t), .6)); }
  v.ponto('bomba', () => v3(6.7, y + 1.1, .2)); v.ponto('capa', () => v3(7.5, y - .55, .6)); v.ponto('poros', () => v3(5.35, y - .75, .7)); v.ponto('agua', () => v3(4.1, y - 1.25, .7)); return t => { po(t); S(t, (i, u) => v3(poco, mistura(y - .9, y + .15, u), .72), .22); };
};

const medidas: Lugar = v => {
  const y = -2.45, X = [4.3, 5.85, 7.4], H = [2.3, 1.35, .28]; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), C = [TB, TD, TA].map(c => colunas(v, 1, c, .9)), T = placar(v, ['estimado: pode haver', 'provado: dá para tirar', 'produzido: saiu no ano'], .36, '#ffffff', 11); letreiros(v, [['recurso', X[0], y + H[0] + .3, .1], ['reserva', X[1], y + H[1] + .3, .1], ['produção', X[2], y + H[2] + .34, .1]], .26, '#ffffff', {}, 5);
  v.ponto('r', () => v3(X[0], y + 1.3, .5)); v.ponto('p', () => v3(X[1], y + .55, .5)); v.ponto('s', () => v3(X[2], y + .55, .5)); return t => { po(t); const { i } = passos(t, 12, .6, 3); C.forEach((c, n) => c(0, X[n], y, H[n] * (n === i ? 1.03 : 1))); T(i, v3(5.8, y + .22, 1.9)); };
};

/** Oferta e demanda lado a lado. A seta do preço sobe quando falta óleo e desce quando sobra. */
const mercado = (v: Vivo, P: readonly (readonly [oferta: number, demanda: number, legenda: string])[], T: number, f: number) => {
  const y = -2.35, e = .2, A = colunas(v, 1, TA, .8), B = colunas(v, 1, TB, .8), E = varetas(v, 1, '#ffffff', .03), M = pontos(v, 1, TC, .17), L = placar(v, P.map(p => p[2]), .36, '#ffffff', 11), N = placar(v, P.map(p => `${p[0]}`), .3, '#3a2a10', 2), D = placar(v, P.map(p => `${p[1]}`), .3, '#10303c', 2); letreiros(v, [['oferta', 4.4, y + .2, .5], ['demanda', 5.75, y + .2, .5], ['preço', 7.45, .2, .1]], .22, '#ffffff', {}, 5); E(0, v3(7.45, y + .2, 0), v3(7.45, -.1, 0));
  const S = varetas(v, 2, '#ffffff', .02); let o = 0, d = 0, q = 0; v.ponto('oferta', () => v3(4.4, y + o * e + .1, .2)); v.ponto('demanda', () => v3(5.75, y + d * e + .1, .2)); v.ponto('preco', () => v3(7.5, q + .05, .2));
  return (t: number) => { const { i, j, k, q: s } = passos(t, T, f, P.length, .3); o = mistura(P[i][0], P[j][0], k); d = mistura(P[i][1], P[j][1], k); q = -1.2 + (d - o) * .26; A(0, 4.4, y, o * e); B(0, 5.75, y, d * e); M(0, v3(7.45, q, .06)); S(0, v3(7.3, -1.2, 0), v3(7.6, -1.2, 0)); S(1, v3(7.45, -1.2, .03), v3(7.45, q, .03), 2); N(s, v3(4.4, y + .58, .5)); D(s, v3(5.75, y + .58, .5)); L(s, v3(5.9, y + .1, 2)); };
};
const cortes: Lugar = v => { chao(v, -2.4, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), m = mercado(v, [[10, 10, 'oferta igual: preço parado'], [8, 10, 'corte: o preço sobe']], 12, .85); return t => { po(t); m(t); }; };
const recessao: Lugar = v => { chao(v, -2.4, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), m = mercado(v, [[10, 10, 'antes do corte'], [8, 10, 'cortou: devia subir'], [8, 6, 'consumo caiu mais: desce']], 15, .32); return t => { po(t); m(t); }; };

const estreito: Lugar = v => {
  const y = -2.1; chao(v, y - .8, '#123048', '#0a1c2c'); lamina(v, y, '#1c5a7c', { opaco: .92, onda: .03 }); const po = poeira(v, 60, '#e4f4ff', .016);
  ([[3.9, -4.6, 6.4, .3], [8.6, -5.2, 7.4, 2.2], [10.7, 1.4, 4.6, 1]] as const).forEach(([x, z, D, g]) => { const m = criatura(v, 'montanha', D, { em: [x, 0, z], gira: [0, g, 0] }, { relevo: .2, grao: 2, contorno: .15, cor: '#e0b890' }); encosta(m, y - .35); });
  const N = Array.from({ length: 3 }, (_, i) => { const g = criatura(v, 'petroleiro', 2.3, { gira: [0, 0, 0] }, { contorno: .4, lustro: .5, pinta: `cor = mix(vec3(.62, .16, .1), vec3(.2, .24, .3), smoothstep(-.06, -.02, vP.y)); cor = mix(cor, vec3(.86, .84, .78), smoothstep(.1, .14, vP.y));` }); encosta(g, y - .12); return { g, f: i / 3 }; });
  v.ponto('navio', () => N[0].g.position.clone().add(v3(0, .5, 0))); v.ponto('passa', () => v3(6.3, y + .15, -.2)); v.ponto('margem', () => v3(8.2, y + .9, -2)); const T = placar(v, ['uma passagem, muitos navios'], .34, '#ffffff', 12);
  return t => { po(t); T(0, v3(5.8, y - .1, 2.4)); N.forEach(({ g, f }) => { const u = ((f + t * .02 + .06) % 1 + 1) % 1, s = u * 2 - 1; g.position.x = 6 + s * 6; g.position.z = -.9 - 1.3 * s; g.rotation.y = -1.35; }); };
};

const bomba: Lugar = v => {
  const y = -2.4, e = .0042, w = .95; chao(v, y, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), A = colunas(v, 1, TB, w), B = colunas(v, 1, TA, w), D = [TA, TC, TD, TB].map(c => colunas(v, 1, c, w)), T = placar(v, ['dólar a R$ 5: barril a R$ 400', 'dólar a R$ 6: barril a R$ 480'], .33, '#ffffff', 12), N = placar(v, ['R$ 400', 'R$ 480'], .26, '#3a2a10', 4);
  letreiros(v, [['US$ 80', 4.3, y + .95, .5]], .26, '#10303c', {}, 4); letreiros(v, [['barril', 7.45, y + .3, .5], ['refino', 7.45, y + .85, .5], ['tributos', 7.45, y + 1.25, .5], ['frete', 7.45, y + 1.63, .5]], .2, '#1c2a24', {}, 4); [[0, .65], [.65, .4], [1.05, .4], [1.45, .35]].forEach(([b, h], i) => D[i](0, 7.45, y + b, h)); let r = 400;
  v.ponto('d', () => v3(4.3, y + 1.5, .1)); v.ponto('r', () => v3(5.75, y + r * e + .1, .1)); v.ponto('b', () => v3(7.45, y + 1.9, .1)); return t => { po(t); const { i, j, k, q } = passos(t, 12, .8, 2, .3), R = [400, 480]; r = mistura(R[i], R[j], k); A(0, 4.3, y, 1.4); B(0, 5.75, y, r * e - .28); N(q, v3(5.75, y + .95, .5)); T(q, v3(5.9, y + .18, 1.9)); };
};

export const petroleo: Mergulho = {
  id: 'atu-petroleo-opep', materia: 'atualidades', orgaos: ['bomba-petroleo', 'montanha', 'petroleiro'], nome: 'O caminho do barril',
  atos: [
    { trilho: 'A jazida', quando: 'Há milhões de anos', onde: 'Dentro da rocha', titulo: ['O petróleo mora', 'nos poros da pedra.'], tom: 'tarde', lugar: jazida, dura: 12, planos: frente, retrato: .5,
      texto: 'Não existe lago de petróleo. O óleo fica nos furinhos de uma rocha porosa, como água em esponja. Por cima há uma rocha fechada, que não o deixa subir. Por baixo, água. O poço atravessa a tampa e chega à esponja. Levou milhões de anos para se formar: por isso não se renova.',
      gancho: 'Quanto existe de verdade?', rotulos: [{ t: 'O poço', em: 'bomba', d: 4, nota: 'Fura a tampa e puxa o óleo para a superfície.' }, { t: 'A tampa', em: 'capa', d: 4, nota: 'Rocha fechada: sem ela, o óleo teria escapado.' }, { t: 'O óleo', em: 'poros', d: 4, nota: 'Fica no alto da rocha porosa, acima da água.' }, { t: 'A água', em: 'agua', d: 4, nota: 'Mais densa que o óleo, fica logo abaixo dele.' }] },
    { trilho: 'Três medidas', quando: 'Ao ler a notícia', onde: 'Em três colunas', titulo: ['Estimar, provar', 'e produzir.'], tom: 'noite', lugar: medidas, dura: 12, planos: frente, retrato: .5,
      texto: 'Recurso estimado é o que talvez exista. Reserva provada é a parte que já se confirmou e que compensa tirar. Produção é o que saiu do chão no período. São três números diferentes. Um país pode ter reserva enorme e produzir pouco, por falta de dinheiro, técnica ou paz.',
      gancho: 'Quem decide quanto sai?', rotulos: [{ t: 'Talvez exista', em: 'r', d: 4, nota: 'Estimativa: ainda depende de furar e medir.' }, { t: 'Confirmada', em: 'p', d: 4, nota: 'Parte medida que dá para extrair com lucro.' }, { t: 'Saiu do chão', em: 's', d: 4, nota: 'O que foi produzido, em geral contado por dia.' }] },
    { trilho: 'O corte', quando: 'Numa reunião', onde: 'Entre oferta e procura', titulo: ['Menos barris,', 'preço maior.'], tom: 'bancada', lugar: cortes, dura: 12, planos: frente, retrato: .4,
      texto: 'A OPEP reúne países que exportam petróleo e combinam quanto vão produzir. A OPEP+ soma parceiros, como a Rússia. Se o mundo quer 10 e eles oferecem 8, os compradores disputam, e o preço sobe. Mas anunciar corte não é cumprir, e quem está fora do acordo pode produzir mais.',
      gancho: 'E se fecharem o caminho?', rotulos: [{ t: 'Oferta', em: 'oferta', d: 4, nota: 'O que os produtores colocam à venda no mercado.' }, { t: 'Demanda', em: 'demanda', d: 4, nota: 'O que os países compradores querem consumir.' }, { t: 'Preço', em: 'preco', d: 4, nota: 'Sobe quando a procura passa do que é oferecido.' }] },
    { trilho: 'O estreito', quando: 'A caminho do porto', onde: 'Numa passagem de mar', titulo: ['O preço sobe', 'antes de faltar.'], tom: 'ceu', lugar: estreito, dura: 16, planos: frente, retrato: .5,
      texto: 'Boa parte do petróleo viaja de navio, e algumas rotas passam por um estreito entre duas costas. Uma guerra perto dali nem precisa parar os navios. Basta o risco: o seguro encarece, as empresas se protegem, e o preço sobe antes de faltar um só barril.',
      gancho: 'E na bomba do posto?', rotulos: [{ t: 'Petroleiro', em: 'navio', d: 4.4, nota: 'Um só navio destes leva uma carga enorme de óleo.' }, { t: 'O gargalo', em: 'passa', d: 4.4, nota: 'Passagem estreita: um bloqueio aqui atinge a todos.' }, { t: 'A costa', em: 'margem', d: 4.4, nota: 'Quem controla a margem ganha poder de pressão.' }],
      previsao: { pergunta: 'O barril segue em 80 dólares, mas o dólar sobe. Importar fica…', opcoes: ['Igual', 'Mais caro'], certa: 1, porque: 'Paga-se em dólar: cada um custa mais reais.' } },
    { trilho: 'A bomba', quando: 'Ao encher o tanque', onde: 'No posto', titulo: ['Do dólar', 'ao litro.'], tom: 'campo', lugar: bomba, dura: 12, planos: frente, retrato: .4,
      texto: 'O barril continua em 80 dólares. Com o dólar a 5 reais, ele custa 400 reais. Com o dólar a 6, custa 480. Nada mudou no poço, só no câmbio. E o litro do posto ainda soma refino, tributos, mistura e frete. Por isso o barril sobe 10% e a gasolina não sobe 10%.',
      gancho: 'Corte sempre aumenta o preço?', rotulos: [{ t: 'Em dólar', em: 'd', d: 4, nota: 'O preço de referência não saiu do lugar: US$ 80.' }, { t: 'Em real', em: 'r', d: 4, nota: 'São 80 × 5 = 400 reais. Depois, 80 × 6 = 480.' }, { t: 'O litro', em: 'b', d: 4, nota: 'O barril é só uma parte do que se paga no posto.' }] },
    { trilho: 'A surpresa', quando: 'Durante a recessão', onde: 'De volta ao mercado', titulo: ['Cortaram a oferta,', 'e o preço caiu.'], tom: 'aurora', lugar: recessao, dura: 15, planos: frente, retrato: .5,
      texto: 'Parece contradição. A oferta caiu de 10 para 8 e o preço também desceu. O motivo está na outra coluna: na recessão, fábricas e carros param, e o mundo passou a querer só 6. Sobrou petróleo. Antes de explicar um preço, olhe sempre os dois lados, e os estoques.',
      gancho: '', rotulos: [{ t: 'Oferta cortada', em: 'oferta', d: 4, nota: 'De 10 para 8: sozinha, empurraria o preço para cima.' }, { t: 'Demanda menor', em: 'demanda', d: 4, nota: 'De 10 para 6: caiu mais que a oferta, e venceu.' }, { t: 'O resultado', em: 'preco', d: 4, nota: 'Sobra óleo no mercado, e o preço acaba descendo.' }] },
  ],
  fecho: 'O preço sai da disputa entre oferta e procura. Risco, câmbio e tributo fazem o resto do caminho.',
};
