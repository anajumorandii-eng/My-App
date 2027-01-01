import { SphereGeometry } from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { bosque, chuva, nuvem3 } from '../pecasEcologia';
import { escritos, letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { no3, TA, TB, TC, type P2 } from '../pecasPlana';
import { camada, frente, sopro } from '../pecasAtual';

const { sin, floor } = Math, OESTE = 3.3, LESTE = 8.3, L = LESTE - OESTE;
type Fase = 'normal' | 'nino' | 'nina';
/** Espessura da água quente em cada ponta, força do vento e da subida de água fria, e onde fica a chuva. */
const FASE = { normal: { o: .95, l: .22, vento: .55, sobe: .6, chuva: 0 }, nino: { o: .66, l: .6, vento: .18, sobe: .1, chuva: 1 }, nina: { o: 1.15, l: .06, vento: 1, sobe: 1, chuva: 0 } } as const;

/** O Pacífico equatorial cortado de oeste a leste. Parte do padrão usual e chega à fase do ato. */
const oceano = (qual: Fase): Lugar => v => {
  const A = FASE.normal, B = FASE[qual], y = -1.15, pe = -2.95; chao(v, pe - .35, '#22405c', '#142a40');
  const Q = camada(v, [OESTE, LESTE], [-2.4, .6], '#ff8a4e', { mancha: '#ffb46a', manchas: .6, contorno: .3, borda: '#ffe0b0', lustro: .8, luz: .2 }), F = camada(v, [OESTE, LESTE], [-2.4, .6], '#2f78d8', { mancha: '#1c4fa6', manchas: .7, contorno: .3, borda: '#a8d8ff', lustro: .8, luz: .12 });
  const m = criatura(v, 'montanha', 4.6, { em: [10.2, 0, -1.8] }, { relevo: .15, grao: 2, contorno: .15 }); encosta(m, pe - .3); const P = bosque(v, 'butia', 2.1, [[2.5, -.6, 1, 0], [1.9, -1.6, 1.1, 2]], y + .05, {}, .05), terra = camada(v, [.8, OESTE], [-2.4, .6], '#8a7448', { mancha: '#5c6a34', manchas: .8 }); terra(x => y + .12 - .5 * trecho(x, 2.7, OESTE), () => pe);
  const perto = nuvem3(v, [[4, .55, -.9, .62], [4.9, .7, -1.2, .6]], 18), meio = nuvem3(v, [[6, .6, -.9, .62], [6.9, .75, -1.2, .6]], 18), R = chuva(v, 130, [3.5, 5.2], [-1.6, .3], .35, () => y), S = chuva(v, 130, [5.5, 7.3], [-1.6, .3], .35, () => y), W = sopro(v, 26, '#ffffff', .36, .05), U = sopro(v, 16, '#bfe4ff', .3, .05), po = poeira(v, 60, '#e4f4ff', .016);
  perto.cheia.value = meio.cheia.value = .5; letreiros(v, [['oeste: Ásia', 4.05, pe + .2, .68], ['leste: América', 7.45, pe + .2, .68]], .2, '#ffffff', {}, 8);
  let o: number = A.o, l: number = A.l; const termo = (x: number) => y - mistura(o, l, (x - OESTE) / L) - .03 * sin(x * 3);
  v.ponto('quente', () => v3(4.6, y - .42, .7)); v.ponto('fria', () => v3(7.75, -2.05, .7)); v.ponto('vento', () => v3(7, y + .42, .5)); v.ponto('chuva', () => v3(B.chuva ? 6.4 : 4.4, .55, -.3)); v.ponto('frente', () => v3(7.5, y - .18, .7));
  return t => {
    po(t); P.passo(t); const k = trecho(t, .5, 7), g = (a: number, b: number) => mistura(a, b, k); o = g(A.o, B.o); l = g(A.l, B.l); const sup = (x: number) => y + .02 * sin(x * 2.4 + t * .9); Q(sup, termo); F(termo, () => pe);
    W(t, (i, u) => v3(LESTE - .1 - (L + .2) * u, y + .32 + (i * .37 % 1) * .5, .3 - (i * .53 % 1) * 1.4), g(.08, .05 + .09 * B.vento), g(A.vento, B.vento)); U(t, (i, u) => v3(7.5 + (i * .37 % 1) * .7 - .5 * u * u, mistura(pe + .35, y - l + .02, u), .66), .09, g(A.sobe, B.sobe));
    const c = B.chuva * k; perto.passo(t, 1 - .92 * c); meio.passo(t, c); R.passo(t, 1 - c); S.passo(t, c);
  };
};

/** Duas regiões do Brasil no mesmo episódio. */
const brasil: Lugar = v => {
  const y = -2.55; chao(v, y - .5, '#4a4632', '#2c2a1e'); camada(v, [3.3, 5.6], [-3, .9], '#b8824e', { mancha: '#8a5a32', manchas: .7, relevo: .8 })(x => y + .03 * sin(x * 5), () => y - .5); camada(v, [5.85, 8.5], [-3, .9], '#5f8a3a', { mancha: '#3c6226', manchas: .7, relevo: .7 })(x => y + .03 * sin(x * 4), () => y - .5);
  const S = bosque(v, 'arvore-seca', 1.9, [[3.8, -1, 1, 0], [4.9, -1.7, .9, 2]], y, {}, .05), A = bosque(v, 'arvore', 2, [[6.3, -1.6, 1, 0], [8.1, -1.2, .95, 2]], y, {}, .08), c = criatura(v, 'cacto', .8, { em: [5.1, 0, .2] }); encosta(c, y); const h = criatura(v, 'casa-branca', 1.15, { em: [7.2, 0, -.1], gira: [0, .4, 0] }); encosta(h, y);
  const N = nuvem3(v, [[6.5, .5, -1, .6], [7.6, .65, -1.2, .65]], 20), R = chuva(v, 260, [5.9, 8.4], [-2, .8], .35, () => y), sol = v.malha(new SphereGeometry(.24, 24, 18), { cor: '#ffe08a', luz: 1.2, relevo: 0, contorno: .8, borda: '#fff6d0' }, { em: [4.3, .25, -1] }), po = poeira(v, 60, '#fff0d0', .016); N.cheia.value = .9;
  v.ponto('seco', () => v3(4.4, y + .95, .2)); v.ponto('chove', () => v3(7.3, .5, -.2)); v.ponto('casa', () => v3(7.2, y + .6, .5)); return t => { po(t); S.passo(t); A.passo(t); N.passo(t); R.passo(t); sol.scale.setScalar(1 + .04 * sin(t * 1.5)); };
};

const chance: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), X = (i: number) => 4 + (i % 5) * .82, Y = (i: number) => -.55 - floor(i / 5) * .9, A = pontos(v, 7, TA, .28), B = pontos(v, 3, TB, .28), M = pontos(v, 1, '#ffffff', .36, { opaco: .25 }), N = escritos(v, Array.from({ length: 10 }, (_, i) => i < 7 ? 'sim' : 'não'), .2, '#1c1c30', {}, 2.4), T = placar(v, ['7 em 10: é provável', '3 em 10: também acontece', '70% não é certeza'], .36, '#ffffff', 11);
  v.ponto('sete', () => v3(X(1), Y(1) + .25, .1)); v.ponto('tres', () => v3(X(8), Y(8) - .95, .1));
  return t => { po(t); const { i } = passos(t, 20, .32, 10); for (let n = 0; n < 10; n++) { const k = n === i ? 1.16 : 1; n < 7 ? A(n, v3(X(n), Y(n), 0), k) : B(n - 7, v3(X(n), Y(n), 0), k); N(n, v3(X(n), Y(n), .36)); } M(0, v3(X(i), Y(i), 0)); T(i < 7 ? (i % 2 ? 2 : 0) : 1, v3(5.7, -2.8, .6)); };
};

const tendencia: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), K = { em: [3.9, -2.2] as P2, e: .45, X: [0, 10] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), f = (x: number) => .6 + .32 * x + .62 * sin(x * 1.9), G = grafico(v, 120, TB, p, K.X, K.Y, .042), R = grafico(v, 30, TC, p, K.X, K.Y, .03), P = pontos(v, 1, TA, .12), T = placar(v, ['as fases sobem e descem', 'a linha de fundo sobe', 'fase fria não cancela a subida'], .34, '#ffffff', 12); letreiros(v, [['temperatura', 4.3, .32, .1], ['tempo', 8.15, -2.45, .1]], .2, '#ffffff', {}, 6); G(f); R(x => .6 + .32 * x);
  v.ponto('quente', () => no3(p(4.3, f(4.3)), .1)); v.ponto('fria', () => no3(p(5.8, f(5.8) - 1.9), .1)); v.ponto('linha', () => no3(p(9.4, 3.9), .1)); return t => { po(t); const x = ((t * .7 + 1.1) % 10 + 10) % 10; P(0, no3(p(x, f(x)), .12)); T(passos(t, 13, .9, 3).i, v3(5.9, -2.95, .6)); };
};

export const enso: Mergulho = {
  id: 'atu-enso', materia: 'atualidades', orgaos: ['montanha', 'butia', 'arvore-seca', 'arvore', 'cacto', 'casa-branca'], nome: 'O Pacífico que mexe no clima',
  atos: [
    { trilho: 'O normal', quando: 'Num ano comum', onde: 'No Pacífico equatorial', titulo: ['O vento empurra', 'a água quente.'], tom: 'ceu', lugar: oceano('normal'), dura: 12, planos: frente, retrato: .6,
      texto: 'Corte o Pacífico de ponta a ponta. Os ventos alísios sopram de leste para oeste e empilham a água quente do lado da Ásia. Lá o ar sobe e chove. Do lado da América falta água na superfície, e a fria sobe do fundo para repor: é a ressurgência. Vento e mar trabalham juntos.',
      gancho: 'E se o vento afrouxar?', rotulos: [{ t: 'Água quente', em: 'quente', d: 4, nota: 'Camada mais grossa no oeste: o vento a empilhou ali.' }, { t: 'Água fria sobe', em: 'fria', d: 4, nota: 'Repõe a água que o vento levou. Traz nutrientes.' }, { t: 'Alísios', em: 'vento', d: 4, nota: 'Ventos que sopram de leste para oeste no equador.' }],
      previsao: { pergunta: 'Se os alísios enfraquecem, onde a água esquenta?', opcoes: ['No centro e no leste', 'Só no oeste'], certa: 0, porque: 'Sem o empurrão, a água quente se espalha para o leste.' } },
    { trilho: 'El Niño', quando: 'Com vento fraco', onde: 'No centro do Pacífico', titulo: ['A água quente', 'vai para o leste.'], tom: 'tarde', lugar: oceano('nino'), dura: 12, planos: frente, retrato: .6,
      texto: 'Os alísios enfraquecem. A água quente, que estava empilhada no oeste, se espalha para o centro e o leste. A fria quase não sobe mais. As nuvens vão atrás do calor, e a chuva muda de lugar. Por isso El Niño não é só água quente: é oceano e ar mudando juntos.',
      gancho: 'E se o vento apertar?', rotulos: [{ t: 'Vento fraco', em: 'vento', d: 4, nota: 'Poucas setas, e mais lentas: falta o empurrão.' }, { t: 'A chuva andou', em: 'chuva', d: 4, nota: 'O ar sobe onde a água está quente. Ela mudou de lugar.' }, { t: 'Camada funda', em: 'frente', d: 4, nota: 'A água quente agora tem espessura também no leste.' }] },
    { trilho: 'La Niña', quando: 'Com vento forte', onde: 'No leste do Pacífico', titulo: ['O normal,', 'só que exagerado.'], tom: 'aurora', lugar: oceano('nina'), dura: 12, planos: frente, retrato: .6,
      texto: 'Agora os alísios sopram mais forte que o comum. Empilham ainda mais água quente no oeste, e a fria sobe com força no leste, quase até a superfície. O contraste entre os dois lados aumenta. É a fase fria do mesmo sistema. A sigla ENOS junta as duas fases.',
      gancho: 'E o que chega ao Brasil?', rotulos: [{ t: 'Vento forte', em: 'vento', d: 4, nota: 'Mais setas e mais rápidas: o empurrão aumentou.' }, { t: 'Fria na superfície', em: 'frente', d: 4, nota: 'A água quente ficou bem fina perto da América.' }, { t: 'Chuva no oeste', em: 'chuva', d: 4, nota: 'Fica do lado asiático, onde o calor se concentrou.' }] },
    { trilho: 'O Brasil', quando: 'Num ano de El Niño', onde: 'Em duas regiões', titulo: ['Chove mais no Sul,', 'seca mais no Norte.'], tom: 'campo', lugar: brasil, dura: 12, planos: frente, retrato: .5,
      texto: 'Em muitos episódios de El Niño chove mais no Sul, e partes do Norte e do Nordeste ficam mais secas. Isso mexe com a roça, com as represas e com a saúde. Mas é tendência, não regra para cada cidade: região, estação do ano e força do episódio mudam o resultado.',
      gancho: 'Dá para prever?', rotulos: [{ t: 'Mais seco', em: 'seco', d: 4, nota: 'Partes do Norte e do Nordeste, em muitos episódios.' }, { t: 'Mais chuva', em: 'chove', d: 4, nota: 'No Sul, a frequência de chuva forte costuma subir.' }, { t: 'Quem mora ali', em: 'casa', d: 4, nota: 'O dano depende também de onde e como se mora.' }] },
    { trilho: 'A previsão', quando: 'Ao ler o boletim', onde: 'Em dez chances', titulo: ['70% de chance', 'não é certeza.'], tom: 'noite', lugar: chance, dura: 14, planos: frente, retrato: .5,
      texto: 'O boletim diz: 70% de chance de El Niño. Imagine dez situações iguais a esta. Em sete ele vem, em três não vem. Se não vier, a previsão não errou: os 30% estavam lá desde o começo. Previsão do tempo de uma estação inteira fala de chance, nunca de garantia.',
      gancho: 'E o aquecimento global?', rotulos: [{ t: 'Sete vezes vem', em: 'sete', d: 4, nota: 'É o resultado mais provável, e nada além disso.' }, { t: 'Três não vem', em: 'tres', d: 4, nota: 'Outros resultados possíveis, e não um erro da conta.' }] },
    { trilho: 'O fundo', quando: 'Ao longo das décadas', onde: 'Na linha que sobe', titulo: ['Esfriou um ano.', 'O planeta, não.'], tom: 'bancada', lugar: tendencia, dura: 14, planos: frente, retrato: .5,
      texto: 'El Niño e La Niña são balanço natural: sobe, desce, sobe. O aquecimento global é a linha de fundo, que sobe devagar. Os dois agem ao mesmo tempo. Um ano frio de La Niña não desmente a subida. E uma enchente nunca tem uma causa só: olhe também a bacia e quem mora nela.',
      gancho: '', rotulos: [{ t: 'Fase quente', em: 'quente', d: 4, nota: 'O balanço natural para cima, como num El Niño.' }, { t: 'Fase fria', em: 'fria', d: 4, nota: 'Mais baixa que a vizinha, mas acima das antigas.' }, { t: 'A tendência', em: 'linha', d: 4, nota: 'O aquecimento de longo prazo, por trás do balanço.' }] },
  ],
  fecho: 'Vento fraco espalha o calor, vento forte o empilha. O resto do clima corre atrás da água quente.',
};
