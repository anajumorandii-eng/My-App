import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { bosque, cardume, lamina, novelo } from '../pecasEcologia';
import { balanca, letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { varetas } from '../pecasPlana';
import { camada, degraus, frente, sopro } from '../pecasAtual';

const { sin, cos, PI } = Math;
const TORRE = { contorno: .4, lustro: .5, pinta: 'cor = mix(cor, cor * vec3(1.15, .82, .32), .75 * step(cor.b * .8, cor.r));' };

const mapa: Lugar = v => {
  const y = -2.2; chao(v, y - .7, '#12344c', '#0a1e2e'); lamina(v, y, '#2c86a4', { opaco: .92, onda: .03 }); const po = poeira(v, 60, '#e4f4ff', .016);
  camada(v, [1, 4.5], [-6, 1], '#6a5a34', { mancha: '#4a6a2c', manchas: .9 })(x => y + .16 - .3 * Math.max(0, (x - 3.7) / .8), () => y - .8); const A = bosque(v, 'arvore', 1.7, [[2.2, -3.4, 1, 0], [3.1, -2.6, .9, 1], [3.6, -4, 1, 2], [2.4, -1.4, 1, 3], [3.5, -1, .85, 4], [2.8, .2, .9, 5]], y + .12, {}, .08), M = bosque(v, 'raiz-mangue', .9, [[4.2, -1.9, 1, 0], [4.25, -.4, .9, 2], [4.2, .5, .8, 4]], y, {}, .04);
  const P = criatura(v, 'plataforma-petroleo', 2.5, { em: [7.3, 0, -1.2], gira: [0, .5, 0] }, TORRE); encosta(P, y - .5); const S = sopro(v, 12, '#d8c8a0', .24, .045), F = varetas(v, 1, '#ffffff', .014); letreiros(v, [['costa', 3.4, y + .1, 1.35], ['mar aberto', 6.4, y + .05, 1.6]], .24, '#ffffff', {}, 6); F(0, v3(4.55, y + .1, 1), v3(7.1, y + .1, 1));
  v.ponto('rio', () => v3(4.6, y + .15, -3)); v.ponto('mangue', () => v3(4.2, y + .5, .2)); v.ponto('torre', () => v3(7.3, y + 1.9, -1)); return t => { po(t); A.passo(t); M.passo(t); S(t, (i, u) => v3(3.4 + 2.2 * u, y + .1, -3.2 + (i * .37 % 1) * .6 + .3 * sin(u * 4)), .08); };
};

const etapas: Lugar = v => {
  const y = -2.4; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), D = degraus(v, 4, 4.15, y, .98, .5), T = placar(v, ['1. licença para furar um poço', '2. furar e medir', '3. avaliar se compensa', '4. produzir: outra licença'], .34, '#ffffff', 12); letreiros(v, ['1', '2', '3', '4'].map((s, i) => [s, 4.15 + i * .98, y + .24, .52] as [string, number, number, number]), .3, '#14202c', {}, 2);
  const P = criatura(v, 'plataforma-petroleo', 1.05, { gira: [0, .5, 0] }, TORRE), h = encosta(P, 0), y0 = P.position.y; v.ponto('um', () => v3(4.15, y + .55, .3)); v.ponto('dois', () => v3(5.13, y + 1.05, .3)); v.ponto('quatro', () => v3(7.1, y + 2.05, .3));
  return t => { po(t); const { i } = passos(t, 20, .2, 4); D(i); P.position.set(4.15 + i * .98, y0 + y + (i + 1) * .5, .02); P.scale.setScalar(h ? 1 : 1); T(i, v3(5.8, y + .2, 2)); };
};

const poco: Lugar = v => {
  const y = -.75, leito = -1.75, X = [3.3, 8.5] as const, Z = [-2.4, .6] as const; chao(v, -3.4, '#1c2c3c', '#101c28'); const po = poeira(v, 60, '#cfe8ff', .016);
  camada(v, X, Z, '#2f86b4', { opaco: .5, denso: false, contorno: .7, borda: '#c8f0ff', lustro: 1 })(x => y + .02 * sin(x * 3), x => leito + .05 * sin(x * 2)); camada(v, X, Z, '#b09a6a', { mancha: '#8a7448', manchas: .7, relevo: .6 })(x => leito + .05 * sin(x * 2), x => -2.15 + .08 * sin(x)); camada(v, X, Z, '#6a727c', { mancha: '#4a525c', manchas: .6 })(x => -2.15 + .08 * sin(x), x => -2.6 + .15 * sin(x * 1.3)); camada(v, X, Z, '#cfb078', { mancha: '#a88850', manchas: .8, grao: 3 })(x => -2.6 + .15 * sin(x * 1.3), () => -3.1);
  const P = criatura(v, 'plataforma-petroleo', 1.9, { em: [5.9, 0, -.4], gira: [0, .5, 0] }, TORRE); encosta(P, y - .55); const B = varetas(v, 1, '#f4f8ff', .03), C = cardume(v, .34, 9, (i, t, q) => { const a = t * .25 + i * .7; q.position.set(7.4 + cos(a) * .8, -1.25 + .12 * sin(i * 2), .2 + sin(a) * .5); q.rotation.y = -a; }), T = placar(v, ['o poço desce', 'chegou: agora é medir', 'pode ter óleo. Pode não ter.'], .32, '#ffffff', 12); let f = -2.9;
  v.ponto('broca', () => v3(5.9, f + .05, .7)); v.ponto('leito', () => v3(4.3, leito, .7)); v.ponto('duvida', () => v3(7.5, -2.75, .7)); return t => { po(t); C(t); const { i, u } = passos(t, 15, .32, 3); f = i === 0 ? mistura(leito, -2.85, u) : -2.85; B(0, v3(5.9, y + .1, .64), v3(5.9, f, .64)); T(i, v3(5.9, -3.2, 1.3)); };
};

const corrente: Lugar = v => {
  const y = -2.3; chao(v, y - .7, '#123a4c', '#0a222e'); lamina(v, y, '#2a8c9c', { opaco: .85, onda: .035 }); const po = poeira(v, 60, '#dcfff4', .016), P = criatura(v, 'plataforma-petroleo', 1.9, { em: [8, 0, -2.4], gira: [0, .5, 0] }, TORRE); encosta(P, y - .4);
  const M = bosque(v, 'raiz-mangue', 1.5, [[3.9, -1.2, 1, 0], [3.4, .1, .95, 2], [4.4, -2.2, .9, 4]], y - .05, {}, .04), A = bosque(v, 'arvore', 1.5, [[3.2, -2.4, 1, 0], [4, -3.2, 1, 2]], y, {}, .08), tart = criatura(v, 'tartaruga', .95, { em: [5.7, y + .06, .6], gira: [0, -1.2, 0] }), g = criatura(v, 'garca', .9, { em: [4.7, 0, .4], gira: [0, .8, 0] }); encosta(g, y); const S = sopro(v, 26, '#ffe27a', .28, .05), T = placar(v, ['a corrente leva o que vaza', 'quanto tempo até a base?'], .34, '#ffffff', 12);
  v.ponto('corrente', () => v3(6.5, y + .15, -1)); v.ponto('mangue', () => v3(3.9, y + .8, -.6)); v.ponto('bicho', () => v3(tart.position.x, y + .3, .6)); return t => { po(t); M.passo(t); A.passo(t); tart.position.x = 5.8 + .25 * sin(t * .3); tart.position.y = y + .05 + .03 * sin(t); S(t, (i, u) => v3(7.7 - 3.2 * u, y + .12, -2 + 2 * u * (.5 + i * .37 % 1) + .2 * sin(u * 5 + i)), .07); T(passos(t, 12, .5, 2).i, v3(5.9, y - .02, 2.2)); };
};

const pesar: Lugar = v => {
  const y = -2.6; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), B = balanca(v, 3.1, { em: [5.85, y, 0] }), a = criatura(v, 'barris', 1.1, { pai: B.prato[0] }), b = criatura(v, 'tartaruga', 1.15, { pai: B.prato[1], gira: [0, .9, 0] }); [a, b].forEach(g => { g.updateWorldMatrix(true, true); }); a.position.y = .2; b.position.y = .12;
  letreiros(v, [['energia e receita', 4.35, y + .22, 1.5], ['vida e território', 7.3, y + .22, 1.5]], .23, '#ffffff', {}, 8); v.ponto('um', () => B.prato[0].getWorldPosition(v3()).add(v3(0, .5, 0))); v.ponto('dois', () => B.prato[1].getWorldPosition(v3()).add(v3(0, .45, 0))); v.ponto('fiel', () => v3(5.85, y + 2.75, .2)); return t => { po(t); B.pesa(.14 * sin((t - 21) * .5)); };
};

const queima: Lugar = v => {
  const y = -2.5; chao(v, y, '#3a3836', '#242220'); const po = poeira(v, 60, '#ffe0c0', .016), P = criatura(v, 'plataforma-petroleo', 1.8, { em: [4.3, 0, -1.2], gira: [0, .5, 0] }, TORRE); encosta(P, y); const C = [[5.9, .2], [7.1, -.7], [8.2, .3]].map(([x, z]) => { const g = criatura(v, 'carro', 1.15, { em: [x, 0, z], gira: [0, -PI / 2, 0] }, { contorno: .35, lustro: .8 }); encosta(g, y); return g; });
  const a = novelo(v, [[4.3, y + 1.6, -1.2]], 14, '#b8b4b0', { sobe: .9, incha: .22, vento: .4, denso: .3 }), b = novelo(v, [[6.5, y + .12, .2], [7.7, y + .12, -.7], [8.75, y + .12, .3]], 26, '#a09488', { sobe: 2.3, incha: .6, vento: .3, denso: .5 }), T = placar(v, ['tirar do fundo emite um pouco', 'queimar emite muito mais'], .34, '#ffffff', 12);
  v.ponto('tira', () => v3(4.3, y + 1.9, -1)); v.ponto('queima', () => v3(7.1, y + 1.3, 0)); return t => { po(t); a.passo(t); b.passo(t); C.forEach((g, i) => { g.rotation.z = .004 * sin(t * 20 + i); }); T(passos(t, 12, .6, 2).i, v3(5.9, y + .2, 2.1)); };
};

export const foz: Mergulho = {
  id: 'atu-foz-amazonas', materia: 'atualidades', orgaos: ['arvore', 'raiz-mangue', 'plataforma-petroleo', 'peixe', 'tartaruga', 'garca', 'barris', 'balanca', 'carro'], nome: 'Um poço no mar do Amapá',
  atos: [
    { trilho: 'O lugar', quando: 'Em outubro de 2025', onde: 'Na Margem Equatorial', titulo: ['O nome é Foz.', 'O poço é no mar.'], tom: 'ceu', lugar: mapa, dura: 12, planos: frente, retrato: .5,
      texto: 'Foz do Amazonas é o nome de uma bacia sedimentar, um pedaço do fundo do mar. Não é perfuração dentro do rio. Em 20 de outubro de 2025 saiu a licença para furar um poço de pesquisa no bloco FZA-M-59, em mar aberto. Ler o mapa antes da manchete evita o primeiro erro.',
      gancho: 'A licença libera o quê?', rotulos: [{ t: 'O rio', em: 'rio', d: 5, nota: 'O Amazonas deságua aqui. O poço não fica nele.' }, { t: 'O mangue', em: 'mangue', d: 4, nota: 'Berçário de peixes na costa, sensível a óleo.' }, { t: 'O bloco', em: 'torre', d: 5, nota: 'Área de pesquisa no mar. Este desenho é esquema.' }],
      previsao: { pergunta: 'Licença para o poço de pesquisa já permite vender petróleo?', opcoes: ['Permite', 'Não permite'], certa: 1, porque: 'Produzir é outra etapa, com outra autorização.' } },
    { trilho: 'As etapas', quando: 'Depois do anúncio', onde: 'Numa escada', titulo: ['Pesquisar', 'não é produzir.'], tom: 'noite', lugar: etapas, dura: 16, planos: frente, retrato: .5,
      texto: 'A licença de 2025 vale para o primeiro degrau: um poço exploratório. Depois vem furar e medir. Depois, avaliar se a quantidade compensa. Só então se pede para produzir, com nova análise. A notícia que salta do primeiro para o último degrau apaga três etapas e muitas dúvidas.',
      gancho: 'O que o poço procura?', rotulos: [{ t: 'Foi aqui', em: 'um', d: 4, nota: 'A licença de outubro de 2025 é a deste degrau.' }, { t: 'Furar', em: 'dois', d: 4, nota: 'Serve para conhecer a rocha, não para vender óleo.' }, { t: 'Produzir', em: 'quatro', d: 4, nota: 'Exige outro pedido e outra análise ambiental.' }] },
    { trilho: 'O fundo', quando: 'Durante a perfuração', onde: 'Abaixo do leito do mar', titulo: ['Potencial', 'não é reserva.'], tom: 'agua', lugar: poco, dura: 15, planos: frente, retrato: .5,
      texto: 'A broca atravessa a água, a areia do fundo e a rocha fechada até chegar à camada que pode guardar óleo. Pode. Antes do poço só havia estimativa, feita de longe. Se houver petróleo, ainda será preciso medir quanto. Só vira reserva provada o que foi confirmado e compensa tirar.',
      gancho: 'E se algo vazar?', rotulos: [{ t: 'A broca', em: 'broca', d: 4, nota: 'Traz amostras: é a prova que a estimativa não dá.' }, { t: 'O leito', em: 'leito', d: 4, nota: 'Fundo do mar, onde o poço de fato começa.' }, { t: 'Talvez aqui', em: 'duvida', d: 4, nota: 'Rocha porosa: só furando se sabe o que guarda.' }] },
    { trilho: 'O risco', quando: 'Num acidente', onde: 'Na corrente marinha', titulo: ['O mar', 'não fica parado.'], tom: 'aurora', lugar: corrente, dura: 12, planos: frente, retrato: .5,
      texto: 'Avaliar risco é fazer perguntas ao mar. Para onde vai a corrente? O que há no caminho: mangue, tartaruga, pesca? A base de socorro está a que distância? Quanto mais longe a ajuda e mais sensível a costa, maior o dano possível. E um vazamento só é notícia com substância, volume, local e data.',
      gancho: 'Quem decide?', rotulos: [{ t: 'A corrente', em: 'corrente', d: 4, nota: 'Leva o óleo para longe de onde ele vazou.' }, { t: 'O mangue', em: 'mangue', d: 4, nota: 'Raízes no lodo: é muito difícil limpar óleo daqui.' }, { t: 'A tartaruga', em: 'bicho', d: 4, nota: 'Sobe para respirar: é na superfície que o óleo fica.' }] },
    { trilho: 'A balança', quando: 'No debate público', onde: 'Entre dois pratos', titulo: ['Cada lado', 'tem um interesse.'], tom: 'bancada', lugar: pesar, dura: 12, planos: frente, retrato: .5,
      texto: 'De um lado, receita, emprego e energia: é o que defendem a Petrobras e parte dos governos. Do outro, vida marinha, pesca e direitos de quem mora na costa. O Ibama avalia se as exigências ambientais foram cumpridas. A fala de um ministério a favor mostra uma posição, não prova que não há risco.',
      gancho: 'E o clima?', rotulos: [{ t: 'Energia e receita', em: 'um', d: 4, nota: 'Argumento de segurança energética e de dinheiro.' }, { t: 'Vida e território', em: 'dois', d: 4, nota: 'Argumento de precaução: evitar dano sem volta.' }, { t: 'Quem avalia', em: 'fiel', d: 4, nota: 'O órgão ambiental examina condições verificáveis.' }] },
    { trilho: 'A queima', quando: 'Depois da venda', onde: 'No escapamento', titulo: ['O grosso da fumaça', 'vem depois.'], tom: 'tempestade', lugar: queima, dura: 12, planos: frente, retrato: .5,
      texto: 'Uma plataforma moderna pode emitir pouco. Mas o petróleo foi tirado para ser queimado, e é na queima que sai a maior parte do gás carbônico. Operação limpa não limpa o produto. Por isso o poço entra no debate da transição energética: abrir nova fronteira prende o país a mais anos de óleo.',
      gancho: '', rotulos: [{ t: 'Tirar', em: 'tira', d: 4, nota: 'Emissão da operação: dá para reduzir com técnica.' }, { t: 'Queimar', em: 'queima', d: 4, nota: 'Emissão do produto: acontece longe da plataforma.' }] },
  ],
  fecho: 'Pergunte sempre em que degrau a notícia está: pesquisa, avaliação ou produção. Cada um tem a sua licença.',
};
