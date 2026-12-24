import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

export const mundoGrego: Narrativa = {
  id: 'summary-historia-antiguidade-classica-o-mundo-grego', materia: 'historia', nome: 'Os gregos e suas cidades rivais',
  fecho: 'Os gregos tinham uma cultura em comum e muitos Estados. Atenas e Esparta responderam de formas opostas à mesma pergunta: quem manda na cidade, e sobre quem?',
  atos: [
    {
      trilho: 'Montanhas', quando: 'Grécia Antiga', onde: 'Entre o mar e a serra', titulo: ['Muitas cidades,', 'nenhum país'], luz: 'dia', chao: 'mar', fundo: 'costa', som: ['mar', 'vento'],
      texto: 'Olhe o relevo antes das pessoas. Montanhas cortam a terra e dificultam a comunicação entre um vale e outro. Em parte por isso, a Grécia nunca foi um Estado único: era um mosaico de poleis, cada uma com governo, leis, moeda e exército próprios. E rivais, muitas vezes em guerra.',
      gancho: 'Então o que fazia deles gregos?', camera: { ang: 14, alt: 32, dist: 19 },
      rotulos: [{ t: 'Uma pólis', nota: 'Cada pólis cuida de si: templo, casas, porto e governo próprios. Não existe um rei de todos os gregos.', em: [-3.6, 1.6, 1.6] }, { t: 'Outra pólis', nota: 'Do outro lado da água, outra cidade-Estado, com outras leis. Vizinhas na língua, separadas na política.', em: [3.7, 1.6, 1.2] }, { t: 'Serra', nota: 'O relevo montanhoso isola os vales. Ir por mar era mais fácil do que atravessar a serra.', em: [0, 3.5, -1.4] }],
      cena: k => {
        for (const [x, z, r] of [[-3.4, 1, 2.4], [3.5, .7, 2.3], [0, -2, 3]] as const) { k.morro(TINTA.areia, [x, -.25, z], r, .55); k.morro('#8fa863', [x, -.12, z - .1], r * .86, .5); }
        k.montanha([0, .1, -1.2], 1.5, 3, false, '#9a8f7e'); k.montanha([-1.4, .1, -2.2], 1.2, 2.2, false, '#8c8172'); k.montanha([1.5, .1, -2.1], 1.25, 2.4, false, '#948a78');
        for (const [x, c] of [[-3.6, '#3f6c94'], [3.7, '#a8332c']] as const) k.em([x, .32, .9], () => { k.templo([0, 0, -.4], { esc: .55, colunas: 4 }); k.casario(6, [0, .6], 1.1, { parede: '#f3ead6', esc: .55 }); k.haste([.9, 0, .1], [c], 1.2, .42); });
        k.percurso(() => k.canoa(.8, TINTA.madeira, 3), [[-1.6, .05, 3.4], [0, .05, 4], [1.8, .05, 3.2]], { ate: .9, balanco: .04 });
      },
    },
    {
      trilho: 'Olimpíadas', quando: 'De tempos em tempos', onde: 'Olímpia', titulo: ['Rivais que', 'falam a mesma língua'], luz: 'tarde', som: ['multidao', 'vento'], chao: 'areia', fundo: 'antiga',
      texto: 'Atletas de cidades diferentes correm na mesma pista, diante do mesmo templo. O que os une não é um rei: é a língua grega, com seus dialetos, os mesmos deuses e festas como os Jogos Olímpicos. Unidade na cultura, fragmentação na política. Guarde essa dupla, porque o Egito e a Pérsia eram o contrário: um império, um centro.',
      gancho: 'Vamos à cidade que inventou o voto', camera: { ang: -24, alt: 25, dist: 16.5, alvo: [0, .8, .4] },
      rotulos: [{ t: 'Templo dos deuses comuns', nota: 'As poleis disputavam entre si, mas adoravam os mesmos deuses. A religião era parte do que as unia.', em: [0, 3.1, -3.2] }, { t: 'Atletas de várias poleis', nota: 'Cada cor é uma cidade. Nos jogos, a rivalidade virava disputa esportiva entre quem se reconhecia como grego.', em: [0, 1.5, 1.7] }],
      cena: k => {
        k.templo([0, 0, -3.2], { esc: 1.25, colunas: 7 }); k.bloco('#c89d63', [0, .005, 1.6], [10, .02, 2.2]); for (const z of [.95, 1.6, 2.25]) k.bloco('#efe2c2', [0, .03, z], [10, .012, .04]);
        ['#3f6c94', '#a8332c', '#5f8a4a', '#d9a441'].forEach((c, i) => k.percurso(() => k.pessoa([0, 0, 0], { cor: c, tunica: true, rot: Math.PI / 2, braco: 'alto' }), [[-4.6, .04, .7 + i * .55], [4.2 - i * .5, .04, .7 + i * .55]], { laco: 6.4 + i * .5, fase: i * .07, balanco: .05 }));
        k.multidao(16, [-3.6, -.9], [3, .9], { tunica: true, cores: ['#f0e6d0', '#d7c6a2', '#c98f5f'], olhar: [0, 1.6] }); k.multidao(16, [3.6, -.9], [3, .9], { tunica: true, cores: ['#f0e6d0', '#d7c6a2', '#8ba06b'], olhar: [0, 1.6] });
        k.fogo([0, .62, -1.1], .2); k.cilindro(TINTA.marmore, [0, 0, -1.1], .28, .62, .2); k.bosque(7, [-5.4, -3.2], 1.2); k.bosque(7, [5.4, -3.2], 1.2);
      },
    },
    {
      trilho: 'Assembleia', quando: 'Século V a.C.', onde: 'Atenas', titulo: ['O povo decide', 'de viva voz'], luz: 'dia', som: ['multidao', 'passaros'], chao: 'areia', fundo: 'antiga',
      texto: 'Aqui ninguém elege deputado. O cidadão sobe à pedra, fala, e a assembleia decide ali mesmo as leis e a política da cidade. É a democracia direta: participação pessoal, sem representantes. Parece o povo inteiro reunido. Conte de novo quem está dentro do círculo.',
      gancho: 'Quem ficou do lado de fora?', camera: { ang: 28, alt: 30, dist: 15.5, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Quem fala', nota: 'Na assembleia, o cidadão fala em seu próprio nome. Ninguém o representa: a democracia ateniense é direta.', em: [0, 1.9, -1.6] }, { t: 'Cidadãos', nota: 'Só homens adultos, livres e filhos de atenienses. Repare em como o grupo é pequeno perto da cidade inteira.', em: [0, 1.2, 2.2] }, { t: 'Acrópole', nota: 'A parte alta da cidade, com os templos. Lá embaixo, no espaço público, é que a política acontecia.', em: [-3.7, 3.6, -3.5] }],
      cena: k => {
        k.morro('#b3a183', [-3.7, -.2, -3.6], 2.3, 1.9); k.templo([-3.7, 1.55, -3.6], { esc: .72, colunas: 6 });
        for (let i = 0; i < 3; i++) k.anel('#d8caa8', [0, .04 + i * .1, .2], 2.1 + i * .7, .16, [Math.PI / 2, 0, 0], Math.PI);
        k.bloco(TINTA.marmore, [0, 0, -1.6], [1, .5, .7]); k.pessoa([0, .5, -1.6], { tunica: true, cor: '#f5eedd', braco: 'alto', esc: 1.15 });
        for (let r = 0; r < 3; r++) for (let i = 0; i < 9 + r * 2; i++) { const a = Math.PI * (i + .5) / (9 + r * 2), d = 2.1 + r * .7; k.pessoa([Math.cos(a) * d, .16 + r * .1, .2 + Math.sin(a) * d], { tunica: true, cor: ['#f0e6d0', '#e0cda4', '#cfdbe0'][(i + r) % 3], rot: a + Math.PI / 2 + Math.PI, braco: (i * 7 + r) % 4 === 0 ? 'alto' : 'baixo' }); }
        k.bosque(6, [4.6, -3], 1.4); k.casario(5, [4.7, .6], 1.2, { parede: '#f3ead6', esc: .8 });
      },
    },
    {
      trilho: 'Os de fora', quando: '451 a.C.', onde: 'Atenas, fora do círculo', titulo: ['A democracia', 'de uma minoria'], luz: 'tarde', chao: 'areia', fundo: 'antiga',
      texto: 'O círculo encolhe. Só vota o homem adulto, livre e filho de pai ateniense; com a reforma de Péricles, em 451 a.C., a mãe também precisa ser ateniense. Ficam fora as mulheres, os escravizados e os metecos, estrangeiros que podiam viver ali há gerações. A palavra é democracia, mas quem participa é minoria.',
      gancho: 'E em Esparta, quem mandava?', camera: { ang: -14, alt: 38, dist: 16.5, alvo: [0, .3, .2] },
      rotulos: [{ t: 'Cidadãos', nota: 'Só homens adultos, livres e filhos de atenienses. Repare em como o grupo é pequeno perto da cidade inteira.', em: [0, 1.7, 0] }, { t: 'Mulheres', nota: 'Atenienses de nascimento, mas sem voto e sem voz na assembleia.', em: [-4, 1.2, -.6] }, { t: 'Metecos', nota: 'Estrangeiros que viviam em Atenas. Trabalhavam na cidade, mas não participavam das decisões.', em: [4, 1.2, -.6] }, { t: 'Escravizados', nota: 'O trabalho deles liberava tempo para o cidadão ir à assembleia. A democracia se apoiava nessa exclusão.', em: [0, 1.1, 4.2] }],
      cena: k => {
        k.vivo(() => k.anel(TINTA.ouro, [0, 0, 0], 2, .06), (g, _t, p) => { g.position.y = .08; const s = 2 - trecho(p, .1, .55); g.scale.set(s, 1, s); });
        k.multidao(10, [0, 0], [2.2, 2], { tunica: true, cor: '#f7f0df', olhar: [0, 0] }); k.bloco(TINTA.marmore, [0, 0, 0], [.5, .3, .5]);
        k.multidao(13, [-4, -.6], [2, 3], { tunica: true, cores: ['#c98f5f', '#b77a63', '#d7b27a'], chapeu: 'lenco', olhar: [0, 0] });
        k.multidao(11, [4, -.6], [1.9, 2.8], { tunica: true, cores: ['#7d95a0', '#6f8b75', '#a58a68'], olhar: [0, 0] });
        k.multidao(17, [0, 4.2], [6, 1.3], { cores: ['#8a6f55', '#77604b', '#97795a'], olhar: [0, 0], mao: 'saco' });
        k.templo([0, 0, -4.4], { esc: .95, colunas: 8 });
      },
    },
    {
      trilho: 'Esparta', quando: 'Mesma época', onde: 'Esparta', titulo: ['A cidade que', 'vigia os seus'], luz: 'guerra', som: ['tambor', 'vento'], chao: 'areia', fundo: 'antiga',
      texto: 'Aqui o menino vai para o treino militar ainda na infância: é a agogé. Os espartanos só se dedicam à guerra; os periecos, livres e sem direitos políticos, cuidam do comércio e do artesanato; os hilotas, escravizados e mais numerosos, trabalham a terra sob terror, inclusive o da críptia. Tanto escudo serve para o inimigo de fora e para manter submissa a maioria de dentro.',
      gancho: '', camera: { ang: 22, alt: 26, dist: 17, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Espartanos em treino', nota: 'A formação militar começava cedo e organizava a vida inteira. A disciplina também servia para conter os hilotas.', em: [-1.4, 1.7, -.8] }, { t: 'Periecos', nota: 'Homens livres dos arredores, ligados ao comércio e ao artesanato, sem os direitos políticos dos espartanos.', em: [4.4, 1.5, -1.8] }, { t: 'Hilotas', nota: 'Cultivavam a terra para os espartanos e eram maioria. É o medo da revolta deles que explica o quartel.', em: [.6, 1, 3.6] }],
      cena: k => {
        k.marcha(18, [-4.6, 0, -1.2], [.6, 0, -1.2], { cor: '#a8332c', chapeu: 'elmo', mao: 'lanca', colunas: 3, ate: .7 });
        k.marcha(6, [-4.8, 0, .7], [-1, 0, .7], { cor: '#c2574a', mao: 'lanca', esc: .72, colunas: 2, ate: .8, passo: .36 });
        k.lavoura('trigo', [.8, 3.7], 20, 5, .33); k.multidao(12, [.8, 3.6], [6, 1.5], { cores: ['#7d6650', '#8a7059'], mao: 'enxada' });
        k.em([4.4, 0, -2], () => { k.casa([-.6, 0, -.8], { rustica: true, parede: '#e2d2b0' }); k.casa([.7, 0, -.5], { rustica: true, parede: '#d8c39c' }); k.multidao(4, [0, .5], [1.6, .5], { tunica: true, cores: ['#7d95a0', '#8ba06b'], mao: 'martelo' }); });
        for (const x of [-3.6, .8, 4.6]) k.pessoa([x, 0, 2.3], { cor: '#8c2222', chapeu: 'elmo', mao: 'lanca' });
        k.montanha([-3.4, 0, -4.6], 2.2, 3, true, '#8a7f70'); k.montanha([.2, 0, -5], 2, 2.4, true, '#93887a'); k.haste([-5, 0, -.2], ['#a8332c'], 1.7);
      },
    },
  ],
};
