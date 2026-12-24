import type { Kit } from '../cenario';
import { esteira, executivo, jaleco, operario, rua, torre } from '../pecas';
import { bomba, CHINA, conselho, EUA, mesaRedonda, noMapa, ONU, petroleiro, soldado, terno, wafer } from '../pecasMundo';
import { monitor } from '../pecasSoc';
import type { Narrativa } from '../tipos';
import { gente, lida } from '../turma';

/* Potências, instituições e recursos. Cada ato usa só o que o dossiê do capítulo afirma, com a data do acontecimento. */
const VENEZUELA = ['#e3b83a', '#2f4a8a', '#c9281c'];
/** Piso de madeira para cena de interior. */
const tabuado = (k: Kit) => k.com('madeira', () => k.bloco('#a87a52', [0, .004, -.1], [8.4, .02, 2.9]));
/** Prateleira de luzes acesas numa encosta à noite. */
const encosta = (k: Kit, n: number, z = -2.4) => { for (let i = 0; i < n; i++) k.casa([-4 + (i % 7) * 1.32, .05 + Math.floor(i / 7) * .55, z - Math.floor(i / 7) * .9], { esc: .8, parede: ['#c98a6a', '#d9c08e', '#8fa8a0', '#c9a0a0'][i % 4], luz: i % 3 !== 1, rot: (i % 3 - 1) * .2 }); };

export const onu: Narrativa = {
  id: 'atu-onu-poder', nome: 'Os Limites da ONU', materia: 'atualidades',
  fecho: 'Na ONU, todos os Estados são iguais no papel e cinco podem vetar. O bloqueio de uma resolução não apaga a instituição: ela segue criando normas e coordenando ajuda.',
  atos: [
    {
      trilho: '1945', quando: 'Criação da ONU', onde: 'Assembleia Geral', titulo: ['Uma cadeira', 'para cada Estado'], luz: 'dia', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'A ONU nasce em 1945 para organizar a cooperação entre Estados soberanos. Na Assembleia Geral, todos os Estados-membros participam, do maior ao menor. É a igualdade jurídica: cada país conta como um. Mas o poder no mundo nunca foi dividido assim.',
      gancho: 'Se a cadeira é igual, o peso também é?', camera: { ang: -6, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A tribuna', em: [0, 2.3, -1.6], nota: 'Todos os Estados-membros participam da Assembleia Geral.' }, { t: 'Igualdade jurídica', em: [-2.4, 1.6, 1], nota: 'No direito, cada Estado soberano vale o mesmo que os outros.' }],
      cena: k => { k.palanque([0, 0, -1.8], 2, '#3f5a48'); k.microfone([.3, .42, -1.4], .6); k.pessoa([0, .42, -1.9], { ...terno(1), esc: 1.15 }); k.plenario([0, 0, .4], { filas: 3, r: 2.2, cores: ['#5f6f7a'], pessoa: { cor: '#3a4048' } }); for (const x of [-3.2, -2.4, 2.4, 3.2]) k.haste([x, 0, -2.2], ONU, 2.2, .55); k.foco = { em: [0, 3.4, -.6], forca: 12, cor: '#fff0d4' }; },
    },
    {
      trilho: 'Três formas', quando: 'Hard, soft e smart', onde: 'Orla de um país', titulo: ['Ameaçar, encantar', 'ou os dois'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: 'Hard power coage: força militar e pressão econômica. Soft power atrai: cultura, valores e diplomacia fazem o outro querer apoiar. Smart power combina os dois conforme o objetivo. Uma ponte paga por outro país pode gerar prestígio, dívida e ganho logístico ao mesmo tempo.',
      gancho: 'E quem decide o uso da força?', camera: { ang: -6, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Hard power', em: [-2.7, 1.7, .2], nota: 'Coerção ou incentivo material, como força e pressão econômica.' }, { t: 'Soft power', em: [2.5, 2.2, .1], nota: 'Atração e legitimidade: cultura, valores e diplomacia.' }, { t: 'A obra', em: [0, 2.5, -1.7], nota: 'O caráter de um investimento não se define só por envolver dinheiro.' }],
      cena: k => { k.em([-2.7, 0, 0], () => k.tanque(1, '#6a7258'), .5); for (let i = 0; i < 3; i++) k.pessoa([-3.2 + i * .7, 0, 1.1], { ...soldado(i), rot: .2 }); k.em([0, 0, -1.9], () => { k.com('reboco', () => { for (const x of [-1.3, -.2, .9]) k.bloco('#b9b4aa', [x, 0, 0], [.26, 1.1, .8]); k.bloco('#c9c4b8', [-.4, 1.1, 0], [2.7, .16, .95]); }); for (let i = 0; i < 4; i++) k.viga('#c98a2e', [.9 + i * .1, 1.2, -.3 + i * .2], [1.7, 1.2, -.3 + i * .2], .018); }); k.guindaste([1.5, 0, -2.5], .8, '#c98a2e'); for (let i = 0; i < 2; i++) k.pessoa([-.5 + i, 1.26, -1.7], { ...operario(i), rot: i }); k.palanque([2.6, 0, -.5], 1.8, '#8a5a34', '#a8433a'); for (let i = 0; i < 3; i++) k.pessoa([2 + i * .6, .42, -.55], { ...gente(i + 1), braco: i === 1 ? 'alto' : undefined, saia: ['#a8433a', '#e3b83a', '#3f6c94'][i] }); k.microfone([2.6, .42, -.3], .62); for (let i = 0; i < 7; i++) k.pessoa([1.5 + (i % 4) * .62, 0, .8 + Math.floor(i / 4) * .5], { ...gente(i), rot: Math.PI, braco: i % 3 === 0 ? 'alto' : undefined }); },
    },
    {
      trilho: 'O veto', quando: 'Conselho de Segurança', onde: 'Mesa de quinze', titulo: ['Catorze a favor,', 'um contra. Caiu'], luz: 'noite', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'O Conselho tem 15 membros. Uma decisão substantiva exige ao menos nove votos a favor e nenhum voto contrário dos permanentes: China, Estados Unidos, França, Reino Unido e Rússia. Abster-se não é vetar. Aqui, um único cartão vermelho derruba o apoio de todos os outros.',
      gancho: 'Então a ONU não serve para nada?', camera: { ang: 0, alt: 24, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O voto contrário', em: [0, 2.3, -1.7], nota: 'De um permanente, é veto. De um dos outros dez, é só um voto.' }, { t: 'Os permanentes', em: [-2, 1.9, -1], nota: 'China, Estados Unidos, França, Reino Unido e Rússia.' }],
      cena: k => { conselho(k, 7, [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14]); k.mesa([0, 0, .5], 1.4, .6, { h: .5, papeis: 4 }); for (const x of [-3.5, 3.5]) k.haste([x, 0, -2.2], ONU, 2.3, .6); k.foco = { em: [0, 3.4, .2], forca: 14, cor: '#ffeccc' }; },
    },
    {
      trilho: 'A reforma', quando: 'Debate aberto', onde: 'Porta do Conselho', titulo: ['O mundo mudou,', 'a mesa é de 1945'], luz: 'dia', chao: 'pedra', fundo: 'moderno', som: ['multidao', 'maquinas'],
      texto: 'Os cinco assentos permanentes refletem o equilíbrio do pós-guerra. Mudar isso divide os países: quem entra, quem veta, qual região ganha voz. Enquanto o Conselho trava, agências humanitárias seguem levando ajuda. A Carta separa proibição da força, legítima defesa e medida autorizada.',
      gancho: '', camera: { ang: -6, alt: 21, dist: 13.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'De fora', em: [-2.4, 1.8, .8], nota: 'A reforma envolve assentos, veto e distribuição regional.' }, { t: 'A mesa antiga', em: [.4, 1.8, -1.2], nota: 'A composição permanente vem do equilíbrio do pós-guerra.' }, { t: 'A ajuda', em: [3, 1.9, .5], nota: 'Agência humanitária não se confunde com o Conselho de Segurança.' }],
      cena: k => { k.mesa([.4, 0, -1.3], 2.8, .8, { pano: '#3f5a48', papeis: 5 }); for (let i = 0; i < 5; i++) { k.cadeira([-.7 + i * .55, 0, -1.95], 0); k.pessoa([-.7 + i * .55, 0, -1.95], { ...terno(i), cor: '#8c3a34', sentada: true }); } for (const x of [-1.25, 2]) { k.cilindro('#c9a24a', [x, 0, -.5], .1, .7, .03, 14); } k.viga('#8c2f3a', [-1.25, .66, -.5], [2, .66, -.5], .025); for (let i = 0; i < 8; i++) k.pessoa([-3.2 + (i % 4) * .62, 0, .3 + Math.floor(i / 4) * .6], { ...gente(i), cor: ['#c98a2e', '#3f6c94', '#5b8a5c', '#a8433a'][i % 4], mao: i % 3 === 0 ? 'cartaz' : undefined, rot: 2.4 }); k.sacos(7, [3, .2], .45, '#efe6d2'); k.caixas(6, [2.7, 1], .45); k.pessoa([1.6, 0, .9], { ...gente(2), cor: '#6fa0c8', mao: 'saco', rot: .9 }); },
    },
  ],
};

const HEM = { oeste: -122, leste: -36, sul: -22, norte: 48, largura: 6.4 };
export const doutrina: Narrativa = {
  id: 'atu-doutrina-trump', nome: 'A Doutrina e o Hemisfério', materia: 'atualidades',
  fecho: 'Monroe em 1823, Roosevelt em 1904, a Venezuela em 2026: não são a mesma política com três nomes. Diga quem age, com que instrumento e que justificativa apresenta. Identificar a justificativa não é aceitá-la.',
  atos: [
    {
      trilho: '1823', quando: 'Doutrina Monroe', onde: 'Costa das Américas', titulo: ['“Europa,', 'não volte”'], luz: 'tarde', chao: 'areia', fundo: 'costa', som: ['mar', 'vento'],
      texto: 'Em 1823, a Doutrina Monroe se opõe à recolonização europeia das Américas. As colônias acabam de virar países, e os Estados Unidos dizem aos impérios que não tentem de novo. O recado mira a Europa. Ainda não é um direito de intervir nos vizinhos.',
      gancho: 'Quando o aviso vira licença?', camera: { ang: -8, alt: 19, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Os impérios', em: [.6, 2.7, -2.4], nota: 'A doutrina se opunha à volta da colonização europeia.' }, { t: 'Os novos países', em: [2.6, 1.7, .6], nota: 'As Américas tinham acabado de se tornar independentes.' }],
      cena: k => { k.agua([0, .03, -2.9], 12, 3.2, true, '#3a7288'); k.em([.4, .08, -2.9], () => k.caravela(.9), .3); k.em([-2.8, .08, -3.6], () => k.caravela(.62), .2); k.com('pedra', () => k.bloco('#8f8674', [-2.6, 0, -.6], [2.4, .5, .8])); for (const x of [-3.2, -2.2]) k.em([x, .5, -.6], () => k.canhao([0, 0, 0]), Math.PI / 2); k.haste([-1.2, 0, -.7], EUA, 2.2, .7); for (let i = 0; i < 3; i++) k.pessoa([-3.1 + i * .7, 0, .4], { ...lida(i), cor: '#2f4a7a', calca: '#e0dccf', chapeu: 'tricornio', rot: Math.PI }); for (let i = 0; i < 7; i++) k.pessoa([1.4 + (i % 4) * .62, 0, .2 + Math.floor(i / 4) * .6], { ...lida(i), rot: Math.PI + .3 }); k.casa([3.2, 0, -.9], { esc: 1, parede: '#e4d3ae', rustica: true, rot: -.3 }); k.palmeira([1.8, 0, -.8], 1); k.palmeira([-3.6, 0, 1], 1); },
    },
    {
      trilho: '1904', quando: 'Corolário Roosevelt', onde: 'Porto do Caribe', titulo: ['O aviso vira', 'licença para intervir'], luz: 'dia', chao: 'cidade', fundo: 'mar', som: ['mar', 'maquinas'],
      texto: 'Em 1904, o Corolário Roosevelt amplia a ideia: agora ela serve de justificativa para intervenções dos próprios Estados Unidos na região. Mudaram o contexto, o instrumento e a posição do país. O navio que antes vigiava a Europa agora encosta no porto do vizinho.',
      gancho: 'E no século XXI, o que se disputa?', camera: { ang: 8, alt: 19, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O encouraçado', em: [-.6, 2.6, -2.4], nota: 'A força naval dava peso à justificativa de intervenção.' }, { t: 'O desembarque', em: [-2.2, 1.7, .5], nota: 'O corolário de 1904 amplia a doutrina de 1823. Não são idênticos.' }, { t: 'O porto', em: [2.8, 2.1, -.2], nota: 'Governos latino-americanos defendiam margem própria de decisão.' }],
      cena: k => { k.agua([0, .03, -3], 12, 3.4, true, '#3a7288'); k.em([-.5, .1, -2.7], () => k.encouracado(1)); k.com('madeira', () => { for (let i = 0; i < 8; i++) k.bloco(i % 2 ? '#8a6040' : '#9a6d4a', [-3 + i * .26, .04, -.9], [.24, .07, 1.1]); }); for (let i = 0; i < 8; i++) k.pessoa([-3.1 + (i % 4) * .58, 0, .2 + Math.floor(i / 4) * .55], { ...soldado(i, '#a8946a'), chapeu: 'quepe', rot: 1.5 }); for (const [x, c] of [[1.9, '#d9a08a'], [3.3, '#8fb0a0']] as const) k.casa([x, 0, -.7], { esc: 1.1, parede: c, rot: -.15 }); for (let i = 0; i < 6; i++) k.pessoa([1.5 + (i % 3) * .7, 0, .5 + Math.floor(i / 3) * .6], { ...lida(i), rot: -1.4 }); k.barris(4, [.6, -.5], .4); k.palmeira([3.5, 0, 1.3], 1); },
    },
    {
      trilho: 'A tarifa', quando: 'America First', onde: 'Alfândega', titulo: ['Encarece o de fora,', 'e o insumo também'], luz: 'dia', chao: 'cidade', fundo: 'galpao', som: ['maquinas'],
      texto: 'America First retoma a pretensão de influência no hemisfério. A tarifa pressiona parceiros e protege setores internos, mas também encarece insumos e provoca retaliação. Infraestrutura, mercados e recursos estão em jogo, e a China disputa espaço. Os países latino-americanos também escolhem.',
      gancho: 'E quando a pressão vira força?', camera: { ang: -6, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A barreira', em: [.1, 2.4, -.6], nota: 'Tarifa pode proteger o setor interno e provocar retaliação.' }, { t: 'O insumo', em: [2.6, 2, .1], nota: 'A fábrica que importa peças paga mais caro por elas.' }, { t: 'A carga', em: [-2.6, 2.2, -.4], nota: 'A China é parte da disputa econômica regional.' }],
      cena: k => { k.conteineres([-2.7, 0, -1.4], 3, 2, 2); k.em([-2.4, 0, .4], () => k.caminhao('#3f6c94', 'vazio', 1.05)); k.em([0, 0, .4], () => { k.com('metal', () => { k.cilindro('#c98a2e', [0, 0, .75], .09, .75, .08, 16); }); for (let i = 0; i < 7; i++) k.bloco(i % 2 ? '#f4f0e6' : '#c9281c', [0, .66, .6 - i * .24], [.07, .08, .24]); }); k.placa('TARIFA', [.1, 1.25, -1], { w: 1.4, h: .4, tinta: '#a8231c' }); k.pessoa([.45, 0, .8], { ...gente(2), cor: '#35506a', calca: '#2f3440', chapeu: 'quepe', braco: 'alto', rot: -1.4 }); k.em([2.6, 0, -.3], () => esteira(k, 0, 2, q => { q.com('metal', () => q.bloco('#8a9297', [0, 0, 0], [.22, .16, .22])); }, 4)); for (let i = 0; i < 3; i++) k.pessoa([1.9 + i * .65, 0, .5], { ...operario(i), rot: Math.PI }); k.pessoa([3.2, 0, 1.1], { ...executivo(1), mao: 'cartaz', corMao: '#e8dcc0', rot: -.4 }); },
    },
    {
      trilho: '3 de janeiro', quando: '2026', onde: 'Caracas, Venezuela', titulo: ['A intervenção', 'na Venezuela'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['maquinas', 'vento'],
      texto: 'Em 3 de janeiro de 2026, os Estados Unidos intervêm na Venezuela. O governo americano fala em defesa, migração e crime. A ONU manifesta preocupação com o respeito à Carta. “Donroe” é apelido político que junta Donald a Monroe: não é regra de direito internacional.',
      gancho: 'Uma palavra explica tudo isso?', camera: { ang: -8, alt: 18, dist: 13.4, alvo: [0, 1.3, 0] },
      rotulos: [{ t: 'Coerção direta', em: [.9, 3.6, -1.2], nota: 'Ação militar é instrumento diferente de tarifa ou de sanção.' }, { t: 'A população', em: [-2.4, 1.7, .8], nota: 'Moradores suportam custos de sanção, instabilidade e violência.' }],
      cena: k => { encosta(k, 14, -1.9); for (const [x, y, z, f] of [[-1.6, 3, -1.6, 0], [1, 3, -1.2, 1.5]] as const) k.vivo(() => k.helicoptero(.85, '#3f4650'), (g, t) => { g.position.set(x + Math.sin(t * .4 + f) * .3, y + Math.sin(t * .9 + f) * .08, z); g.rotation.y = .3; }); for (let i = 0; i < 9; i++) k.pessoa([-3.2 + i * .78, 0, .5 + (i % 2) * .5], { ...gente(i), rot: Math.PI + (i % 3 - 1) * .5, braco: i % 4 === 1 ? 'alto' : undefined, esc: i % 5 === 3 ? .72 : 1 }); k.poste([3, 0, .2], 1.7); k.poste([-3.4, 0, .1], 1.7); k.foco = { em: [0, 2.6, 1.6], forca: 9, cor: '#b8cce8' }; },
    },
    {
      trilho: 'O mapa', quando: '1823, 1904, 2026', onde: 'Hemisfério ocidental', titulo: ['Um hemisfério,', 'muitos governos'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'De Monroe a hoje, os Estados Unidos tratam o hemisfério como área de influência. Mas a América Latina não é tabuleiro vazio: tem governos, empresas e conflitos próprios, e negocia com mais de uma potência. Compare documentos, efeitos e escalas antes de achar uma causa só.',
      gancho: '', camera: { ang: 0, alt: 50, dist: 13.6, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Estados Unidos', em: noMapa(HEM, -98, 39), nota: 'Pretensão de influência com instrumentos que mudaram a cada época.' }, { t: 'Venezuela', em: noMapa(HEM, -66, 8), nota: 'Caso datado: a intervenção de 3 de janeiro de 2026.' }],
      cena: k => { k.mapa({ ...HEM, destaque: [{ paises: ['United States of America'], cor: '#3f6c94', alto: .3 }, { paises: ['Venezuela'], cor: '#c9632e', alto: .3 }, { paises: ['Mexico', 'Brazil', 'Colombia', 'Peru', 'Panama', 'Cuba'], cor: '#c8ad72', alto: .15 }] }); k.alfinete(-66.9, 10.4, '#a8231c', .5); },
    },
  ],
};

const EURASIA = { oeste: -8, leste: 142, sul: -14, norte: 58, largura: 8.6 };
export const chinaEua: Narrativa = {
  id: 'atu-china-eua', nome: 'China e Estados Unidos', materia: 'atualidades',
  fecho: 'A China cresceu por uma combinação: reforma, Estado, trabalho, exportação e OMC. Rival e parceira dos Estados Unidos ao mesmo tempo, ela mostra por que “Guerra Fria 2.0” é comparação, e não cópia.',
  atos: [
    {
      trilho: '1978', quando: 'As reformas', onde: 'Zona econômica especial', titulo: ['O arrozal', 'ganha chaminé'], luz: 'dia', chao: 'grama', fundo: 'fabricas', som: ['maquinas', 'passaros'], limpo: [0, 0, 4.4, 1.9],
      texto: 'Em 1978, a China abre espaço ao mercado e ao capital externo, sem tirar o comando político do Partido Comunista. Nas zonas econômicas especiais, infraestrutura, trabalho industrial e investimento se juntam. Dizer só “mão de obra barata” deixa quase toda a história de fora.',
      gancho: 'Para onde vai tanta mercadoria?', camera: { ang: -8, alt: 21, dist: 13.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O campo', em: [-2.7, 1.5, .5], nota: 'Trabalhadores do campo entram na indústria em expansão.' }, { t: 'A zona especial', em: [2, 2.7, -1.4], nota: 'Área aberta ao capital externo, com regras próprias.' }],
      cena: k => { for (let i = 0; i < 3; i++) k.agua([-2.7, .08, -.9 + i * .85], 2.6, .7, false, '#7fa88a'); for (let i = 0; i < 27; i++) k.cone('#7aa04a', [-3.8 + (i % 9) * .27, .09, -1 + Math.floor(i / 9) * .85], .05, .2, 5); for (let i = 0; i < 3; i++) k.pessoa([-3.4 + i * .8, 0, 1.4], { ...lida(i), pele: '#e0b08a', mao: i ? 'saco' : 'enxada', rot: 1.3, andando: i > 0 }); k.fabrica([2, 0, -1.7], { chamines: 2, esc: 1.2, cor: '#c9c0b0', fumaca: true }); k.placa('ZONA ECONÔMICA ESPECIAL', [2, .5, -.3], { w: 2.3, h: .36, fundo: '#a8231c', tinta: '#f4e0a0' }); k.haste([.4, 0, -.5], CHINA, 2, .6); for (let i = 0; i < 6; i++) k.pessoa([.8 + i * .5, 0, .8 + (i % 2) * .3], { ...operario(i), pele: '#e0b08a', rot: Math.PI }); k.em([-.6, 0, -1.4], () => k.caminhao('#5a6b4a', '#8a6a4a', .8), .4); },
    },
    {
      trilho: '2001', quando: 'Entrada na OMC', onde: 'Porto chinês', titulo: ['O porto', 'não dorme mais'], luz: 'tarde', chao: 'cidade', fundo: 'mar', som: ['maquinas', 'mar'],
      texto: 'Em 2001, a China entra na OMC e aprofunda sua presença nas cadeias globais. Peças chegam, produtos saem. Quando um país compra do outro mais do que vende, tem déficit bilateral. Isso não é o déficit de todas as contas externas nem prova sozinho que alguém perdeu.',
      gancho: 'E por terra, quais são os caminhos?', camera: { ang: 8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O cargueiro', em: [.4, 2.7, -2.5], nota: 'A adesão à OMC, em 2001, aprofundou a inserção comercial.' }, { t: 'O déficit bilateral', em: [2.6, 1.9, .3], nota: 'Importar do parceiro mais do que se exporta para ele.' }],
      cena: k => { k.agua([0, .03, -3], 12, 3, true, '#3a6f88'); k.em([.3, .1, -2.7], () => k.conteineiro(1.1)); for (const x of [-3, 2.2]) k.guindaste([x, 0, -1.2], 1, '#c9412c'); k.conteineres([-1.7, 0, .1], 4, 2, 3); k.conteineres([2.6, 0, 0], 1, 1, 1); k.percurso(() => k.caminhao('#3f6c94', 'vazio', 1), [[-3.6, 0, 1.4], [3.6, 0, 1.4]], { laco: 15 }); for (let i = 0; i < 5; i++) k.pessoa([-3 + i * 1.4, 0, .9 + (i % 2) * 1.1], { ...operario(i), pele: '#e0b08a', rot: i }); },
    },
    {
      trilho: 'A rota', quando: 'Desde 2013', onde: 'Da China à Europa', titulo: ['Trilho, porto', 'e crédito'], luz: 'tarde', chao: 'mapa', fundo: 'nada', som: ['trem'],
      texto: 'Lançada em 2013, a Nova Rota da Seda reúne projetos de transporte, energia e comunicação. A China procura mercado e abastecimento; quem recebe procura obra e crédito. Cada contrato tem condição própria: há influência e há dívida, mas nem todo projeto é perda de soberania.',
      gancho: 'Rivais podem depender um do outro?', camera: { ang: 0, alt: 49, dist: 13, alvo: [0, 0, 0] },
      rotulos: [{ t: 'China', em: noMapa(EURASIA, 104, 34), nota: 'Governo e empresas buscam mercado, abastecimento e conexão.' }, { t: 'Por terra', em: noMapa(EURASIA, 58, 49), nota: 'Ferrovias ligam regiões do interior a outros mercados.' }, { t: 'Por mar', em: noMapa(EURASIA, 73, -1), nota: 'Portos e rotas marítimas fazem parte dos projetos.' }],
      cena: k => { k.mapa({ ...EURASIA, destaque: [{ paises: ['China'], cor: '#c9412c', alto: .26 }] }); k.fluxo('#ffe0a0', [[108, 34], [80, 44], [60, 47], [38, 52], [15, 51]].map(([l, t]) => k.geo(l, t, .36)), { n: 7, r: .06, laco: 8, brilho: true }); k.fluxo('#d8f0ff', [[114, 22], [106, 6], [95, 5], [80, 4], [60, 10], [45, 12], [38, 20], [32, 31], [20, 36]].map(([l, t]) => k.geo(l, t, .3)), { n: 9, r: .055, laco: 10, brilho: true }); },
    },
    {
      trilho: 'Interdependência', quando: 'Hoje', onde: 'Mesa de negociação', titulo: ['Brigam na mesa,', 'ligados pela esteira'], luz: 'noite', chao: 'pedra', fundo: 'moderno', som: ['multidao', 'maquinas'],
      texto: 'A disputa envolve tecnologia, comércio, investimento e força militar. Mas as fábricas dos dois lados dependem uma da outra, o que não acontecia entre Estados Unidos e União Soviética. Restrições tecnológicas tentam refazer essa dependência. E muitos países negociam com os dois.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Os rivais', em: [0, 2, -1.2], nota: 'Concorrência tecnológica, comercial e dissuasão militar.' }, { t: 'A cadeia', em: [-1.9, 1.4, 1], nota: 'Diferença para a Guerra Fria: os rivais são interdependentes.' }, { t: 'Os outros', em: [3, 1.9, -.4], nota: 'Outras potências e países negociam com ambos os lados.' }],
      cena: k => { tabuado(k); k.mesa([0, 0, -1.1], 2.6, .8, { pano: '#2f4a5a', papeis: 4 }); for (const s of [-1, 1]) { k.cadeira([s * .9, 0, -1.75], 0); k.pessoa([s * .9, 0, -1.75], { ...terno(s + 1), sentada: true }); k.pessoa([s * 1.75, 0, -1.8], { ...terno(s + 3) }); } k.haste([-2.4, 0, -1.9], EUA, 2.1, .6); k.haste([2.1, 0, -1.9], CHINA, 2.1, .6); esteira(k, .7, 5.6, (q, i) => { if (i % 2) q.com('metal', () => q.bloco('#6a7a94', [0, 0, 0], [.3, .05, .3])); else { q.bloco('#1c2024', [0, 0, 0], [.18, .03, .32]); q.bloco('#7fc3e0', [0, .03, 0], [.15, .006, .27]); } }, 8); for (let i = 0; i < 3; i++) k.pessoa([2.7 + (i % 2) * .5, 0, -1 + i * .45], { ...gente(i + 1), mao: 'livro', rot: -1.2 }); k.foco = { em: [0, 3.2, .2], forca: 12, cor: '#ffeccc' }; },
    },
  ],
};

const MARSUL = { oeste: 92, leste: 130, sul: -5, norte: 28, largura: 7.6 };
export const tabuleiro: Narrativa = {
  id: 'atu-tabuleiro-global', nome: 'O Tabuleiro Global', materia: 'atualidades',
  fecho: 'Quem controla passagem, porto e aliança tem influência. Mas separe as camadas do mapa: quem opera o terminal, quem administra a via e quem é soberano podem ser três respostas diferentes.',
  atos: [
    {
      trilho: 'O gargalo', quando: 'Todo dia', onde: 'Um estreito', titulo: ['O mundo passa', 'por uma fresta'], luz: 'tarde', chao: 'mar', fundo: 'nada', som: ['mar', 'maquinas'],
      texto: 'Estreitos e canais concentram navios em passagens estreitas. Se um trecho fecha, a frota desvia: a viagem cresce, o seguro sobe e a carga atrasa. Por isso as potências disputam posição, infraestrutura e circulação, e não só território.',
      gancho: 'E quando dizem que o mar tem dono?', camera: { ang: -8, alt: 21, dist: 13.4, alvo: [0, .7, 0] },
      rotulos: [{ t: 'A fila', em: [-1.9, 1.7, 1.4], nota: 'Uma interrupção obriga desvios e aumenta o tempo de viagem.' }, { t: 'A passagem', em: [-.2, 1.9, -1.8], nota: 'Muita circulação concentrada em pouco espaço.' }],
      cena: k => { k.com('rocha', () => { for (const [x, z, r, h] of [[-4.2, -2, 1.6, 2], [-2.7, -3.2, 1.3, 1.4], [3.4, -1.8, 1.7, 2.2], [1.9, -3.4, 1.3, 1.5]] as const) k.montanha([x, -.1, z], r, h, false, '#a08560'); }); k.em([-1.9, .1, 1.5], () => k.conteineiro(.7), .5); k.em([.1, .1, .1], () => petroleiro(k, .62), .9); k.em([-.3, .1, -2], () => k.conteineiro(.4), 1.2); k.em([2.2, .1, 1.5], () => petroleiro(k, .62, '#5a3a34'), 2.5); for (const x of [-3.4, -.4, 2.8]) k.em([x, .02, 2.6 - Math.abs(x) * .2], () => { k.cilindro('#e0562e', [0, 0, 0], .11, .26, .08, 14); k.luzinha('#ffd27a', [0, .32, 0], .035); }); },
    },
    {
      trilho: 'Mar do Sul', quando: 'Disputa atual', onde: 'Mar do Sul da China', titulo: ['Uma ilha', 'não é o mar inteiro'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['mar'],
      texto: 'No Mar do Sul da China, a China e países do Sudeste Asiático reivindicam ilhas e áreas marítimas. Três coisas não se confundem: terra emersa, mar territorial e zona econômica exclusiva. Reivindicar uma ilha não torna ninguém soberano sobre todo o mar ao redor.',
      gancho: 'Quem se junta a quem?', camera: { ang: 0, alt: 50, dist: 13.4, alvo: [0, 0, 0] },
      rotulos: [{ t: 'China', em: noMapa(MARSUL, 110, 26), nota: 'Reivindica ilhas e áreas marítimas da região.' }, { t: 'Sudeste Asiático', em: noMapa(MARSUL, 122, 13), nota: 'Vários países da região também reivindicam ilhas e áreas do mar.' }, { t: 'O mar', em: noMapa(MARSUL, 113.5, 13), nota: 'Terra emersa, mar territorial e zona econômica são coisas distintas.' }],
      cena: k => { k.mapa({ ...MARSUL, destaque: [{ paises: ['China'], cor: '#c9632e', alto: .22 }, { paises: ['Vietnam', 'Philippines', 'Malaysia', 'Brunei'], cor: '#5f8a6a', alto: .18 }] }); for (const [l, t] of [[112, 16.5], [114, 10], [115.5, 9], [112.6, 9.4]] as const) { const [x, , z] = k.geo(l, t); k.esfera('#e8d8a8', [x, .02, z], .07, [1.3, .5, 1], 2); } k.fluxo('#f4f8ff', [[104, 2], [108, 7], [112, 13], [117, 20], [121, 25]].map(([l, t]) => k.geo(l, t, .24)), { n: 6, r: .05, laco: 8, brilho: true }); },
    },
    {
      trilho: 'QUAD e AUKUS', quando: 'Desde 2021', onde: 'Base naval', titulo: ['Diálogo aqui,', 'submarino ali'], luz: 'inverno', chao: 'cidade', fundo: 'mar', som: ['mar', 'maquinas'],
      texto: 'O QUAD reúne Estados Unidos, Índia, Japão e Austrália para cooperar: não é defesa coletiva como a OTAN. O AUKUS, de 2021, junta Austrália, Reino Unido e Estados Unidos em segurança e tecnologia. Submarino de propulsão nuclear tem reator no motor, não necessariamente bomba a bordo.',
      gancho: 'E uma passagem que trocou de mãos?', camera: { ang: -8, alt: 21, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O submarino', em: [1, 1.9, -2], nota: 'Propulsão nuclear não significa armamento nuclear.' }, { t: 'O QUAD', em: [-2, 1.7, .7], nota: 'Diálogo de quatro países, sem tratado de defesa coletiva.' }, { t: 'O AUKUS', em: [2.4, 1.7, .5], nota: 'Austrália, Reino Unido e Estados Unidos, desde 2021.' }],
      cena: k => { k.agua([0, .03, -2.7], 12, 2.8, true, '#34606f'); k.em([1, .1, -2.3], () => k.com('metal', () => { k.esfera('#2c3338', [0, .05, 0], .42, [4.6, .85, 1], 4); k.bloco('#2c3338', [-.3, .3, 0], [.6, .55, .2]); k.bloco('#2c3338', [-.3, .62, 0], [.18, .04, .8]); k.viga('#6a7074', [-.4, .85, 0], [-.4, 1.2, 0], .016); k.bloco('#2c3338', [1.75, .1, 0], [.3, .5, .06]); })); k.mesa([-2, 0, .2], 1.8, .7, { papeis: 4 }); for (let i = 0; i < 4; i++) { const x = -2.7 + i * .47; k.cadeira([x, 0, -.42], 0); k.pessoa([x, 0, -.42], { ...terno(i), sentada: true }); } for (let i = 0; i < 3; i++) k.pessoa([1.8 + i * .6, 0, .3], { ...terno(i), cor: '#2f4a6a', chapeu: 'quepe', rot: Math.PI - .4 }); k.com('metal', () => { for (let i = 0; i < 6; i++) k.cilindro('#5a5e60', [-3.2 + i * 1.3, 0, -1.2], .1, .22, .08, 14); }); k.caixas(4, [3.2, -.7], .35); },
    },
    {
      trilho: 'Panamá', quando: 'Desde 1999', onde: 'Canal do Panamá', titulo: ['A bandeira trocou,', 'o navio continua'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['maquinas', 'passaros'], limpo: [0, -.3, 5.4, 1.5],
      texto: 'Em 1999, os Estados Unidos transferem o Canal do Panamá ao Panamá. Hoje empresas estrangeiras participam de terminais portuários na região. Isso não quer dizer que um Estado estrangeiro controle o canal. O país pequeno também define sua política externa.',
      gancho: '', camera: { ang: -8, alt: 23, dist: 13.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A eclusa', em: [-.4, 2.3, -.5], nota: 'Administrada pelo Panamá desde a transferência de 1999.' }, { t: 'O terminal', em: [2.9, 2, -1.8], nota: 'Empresa num porto não é o mesmo que controle estatal da via.' }],
      cena: k => { k.agua([0, .1, -.4], 10.4, 1.3, false, '#3f7f8a'); k.com('reboco', () => { for (const z of [-1.2, .4]) k.bloco('#c2bdb0', [0, 0, z], [10.4, .42, .3]); }); k.com('metal', () => { for (const x of [-2.6, 2]) for (const s of [-1, 1]) k.bloco('#4a5458', [x + .1, 0, -.4 + s * .33], [.1, .5, .7], [0, s * .28, 0]); }); k.em([-.4, .16, -.4], () => k.conteineiro(.8)); k.com('reboco', () => { k.bloco('#efe8da', [-2.9, 0, -2.1], [1.5, 1.2, .7]); }); k.telhado('#b0553a', [-2.9, 1.2, -2.1], 1.7, .35, .9); k.placa('PANAMÁ', [-2.9, .85, -1.68], { w: 1, h: .28, pes: false }); k.conteineres([2.9, 0, -2.2], 2, 2, 2); k.guindaste([1.6, 0, -2.3], .8); for (let i = 0; i < 6; i++) k.pessoa([-2.8 + i * 1.1, 0, 1.1 + (i % 2) * .4], { ...lida(i), chapeu: i % 2 ? 'capacete' : 'palha', rot: Math.PI }); k.palmeira([3.4, 0, 1.4], 1); },
    },
  ],
};

const ESTREITO = { oeste: 114, leste: 126, sul: 20.5, norte: 28.5, largura: 7.8 };
/** Sala limpa: bancada com wafers e gente de macacão claro. */
const salaLimpa = (k: Kit, x: number, z: number, i: number) => { k.com('metal', () => { k.bloco('#d8dde0', [x, 0, z], [1.2, .5, .6]); k.bloco('#aeb8bd', [x, .5, z - .2], [1.2, .7, .2]); }); wafer(k, x, .52, z + .08, .22); k.bloco('#7fc3e0', [x, .75, z - .09], [.7, .3, .01]); k.pessoa([x + .3, 0, z + .75], { ...jaleco(i), calca: '#eef0ee', chapeu: 'capuz', rot: Math.PI }); };
export const taiwan: Narrativa = {
  id: 'atu-taiwan-chips', nome: 'Taiwan e os Chips', materia: 'atualidades',
  fecho: 'A disputa por Taiwan começou antes dos chips e não se resume a eles. O “escudo de silício” é hipótese: a mesma concentração que encarece um conflito também cria vulnerabilidade.',
  atos: [
    {
      trilho: '1949', quando: 'Fim da guerra civil', onde: 'Porto de Taiwan', titulo: ['Um governo', 'atravessa o estreito'], luz: 'inverno', chao: 'cidade', fundo: 'mar', som: ['mar', 'vento'],
      texto: 'Em 1949, os comunistas vencem no continente e o governo nacionalista se refugia em Taiwan. A República da China já existia antes dessa retirada. A ilha passa a ter governo próprio, e Pequim a reivindica como parte da China. É essa história que vem antes do primeiro chip.',
      gancho: 'E quem fala pela China no mundo?', camera: { ang: 8, alt: 19, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A travessia', em: [-.8, 2.6, -2.4], nota: 'O governo nacionalista se refugiou na ilha em 1949.' }, { t: 'Quem chega', em: [-1.6, 1.6, .8], nota: 'A República da China é anterior a essa retirada.' }],
      cena: k => { k.agua([0, .03, -2.9], 12, 3.2, true, '#3a6272'); k.em([-.8, .1, -2.6], () => k.vapor(1.15, '#4a4f55')); k.com('madeira', () => { for (let i = 0; i < 10; i++) k.bloco(i % 2 ? '#8a6040' : '#9a6d4a', [-2 + i * .26, .04, -.8], [.24, .07, 1.1]); }); for (let i = 0; i < 12; i++) k.pessoa([-3 + (i % 6) * .7, i < 6 ? .1 : 0, i < 6 ? -.5 : .8], { ...gente(i), pele: '#e0b08a', cor: ['#5a5046', '#3f4652', '#6a5a50'][i % 3], mao: i % 2 ? 'mala' : 'saco', rot: 1.3, esc: i % 5 === 4 ? .7 : 1 }); for (const [x, z] of [[2.3, -.6], [3.5, -.9]] as const) k.casa([x, 0, z], { esc: 1.1, parede: '#d8ccb0', teto: '#5a5a58', rot: -.2 }); k.caixas(4, [1.6, .9], .35); },
    },
    {
      trilho: '1971', quando: 'A cadeira na ONU', onde: 'Assembleia Geral', titulo: ['A cadeira muda,', 'a ilha continua lá'], luz: 'noite', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'Em 1971, a República Popular assume a representação da China na ONU. Reconhecimento diplomático é uma coisa; controle do território é outra. Os Estados Unidos reconhecem Pequim, mantêm relações não oficiais com Taiwan e apoiam sua defesa, sem garantia simples de intervenção.',
      gancho: 'E como a ilha entrou no seu celular?', camera: { ang: 0, alt: 20, dist: 12.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O lugar', em: [0, 1.9, .1], nota: 'A República Popular passou a ocupar a representação chinesa.' }, { t: 'A saída', em: [2.7, 1.7, .8], nota: 'Perder a cadeira não mudou quem governava a ilha.' }],
      cena: k => { tabuado(k); for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) { const x = -2.5 + i, z = -1.3 + j * 1.25; k.mesa([x, 0, z], .8, .36, { papeis: 1 }); if (!(j === 1 && (i === 2 || i === 3))) { k.cadeira([x, 0, z - .5], 0); k.pessoa([x, 0, z - .5], { ...terno(i + j), sentada: true }); } } k.placa('CHINA', [0, .42, .22], { w: .9, h: .24, pes: false }); k.cadeira([0, 0, -.55], 0); k.pessoa([-.55, 0, -.45], { ...terno(1), rot: 1.2 }); k.pessoa([2.5, 0, .9], { ...terno(2), mao: 'mala', rot: 1.4, andando: true }); k.pessoa([1.9, 0, 1], { ...terno(3), mao: 'mala', rot: 1.4, andando: true }); for (const x of [-3.3, 3.3]) k.haste([x, 0, -2], ONU, 2.2, .55); k.foco = { em: [0, 3.2, .4], forca: 12, cor: '#ffeccc' }; },
    },
    {
      trilho: 'A fábrica', quando: 'Hoje', onde: 'Sala limpa', titulo: ['Um chip,', 'cinco etapas'], luz: 'dia', chao: 'pedra', fundo: 'moderno', som: ['maquinas'],
      texto: 'Projeto, equipamentos, materiais, fabricação e encapsulamento: o chip passa por várias etapas, em lugares diferentes. Uma empresa projeta, outra fabrica. Abrir uma fábrica pede capital, conhecimento, energia, água e fornecedores. Não basta mudar a máquina de endereço.',
      gancho: 'Isso protege a ilha ou a expõe?', camera: { ang: -6, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O projeto', em: [-3, 1.8, .1], nota: 'Quem projeta o processador pode contratar a fabricação fora.' }, { t: 'A fabricação', em: [.2, 2, -.3], nota: 'Etapa em que Taiwan tem forte relevância.' }, { t: 'O encapsulamento', em: [2.8, 1.8, .3], nota: 'O chip é protegido e ligado ao resto do aparelho.' }],
      cena: k => { k.mesa([-3, 0, -.3], 1, .6, { h: .5 }); monitor(k, -3, .5, -.4, 0, '#7fc3e0'); k.pessoa([-2.8, 0, .4], { ...gente(3), rot: Math.PI }); for (let i = 0; i < 3; i++) salaLimpa(k, -1.2 + i * 1.45, -.8, i); k.em([2.9, 0, .1], () => { k.com('metal', () => k.bloco('#c9ced0', [0, 0, 0], [1, .5, .6])); for (let i = 0; i < 6; i++) { k.bloco('#1f2a26', [-.35 + (i % 3) * .34, .5, -.12 + Math.floor(i / 3) * .26], [.22, .04, .18]); k.bloco('#c9ced0', [-.35 + (i % 3) * .34, .54, -.12 + Math.floor(i / 3) * .26], [.12, .012, .1]); } }); k.pessoa([3.1, 0, .85], { ...jaleco(2), calca: '#eef0ee', chapeu: 'capuz', rot: Math.PI }); wafer(k, 0, .9, 1.1, .5); k.com('metal', () => k.cilindro('#aeb8bd', [0, 0, 1.1], .3, .88, .1, 24)); },
    },
    {
      trilho: 'O escudo', quando: 'Hipótese em debate', onde: 'Estreito de Taiwan', titulo: ['O silício protege', 'ou atrai?'], luz: 'tarde', chao: 'mapa', fundo: 'nada', som: ['mar'],
      texto: 'Escudo de silício é a hipótese de que a produção taiwanesa encarece um conflito para o mundo todo. Não é garantia de paz: a mesma concentração leva outros países a estocar chips e abrir fábricas. Fato produtivo, interpretação e cenário militar são três coisas distintas.',
      gancho: '', camera: { ang: 0, alt: 48, dist: 13, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Taiwan', em: noMapa(ESTREITO, 121, 23.7, 1.2), nota: 'Governo próprio, reconhecimento diplomático limitado.' }, { t: 'China', em: noMapa(ESTREITO, 116.2, 26), nota: 'Pequim reivindica a ilha como parte do seu território.' }, { t: 'O estreito', em: noMapa(ESTREITO, 118.1, 22.5, .3), nota: 'Uma crise aqui afetaria cadeias produtivas do mundo inteiro.' }],
      cena: k => { k.mapa({ ...ESTREITO, destaque: [{ paises: ['Taiwan'], cor: '#e3b83a', alto: .32 }, { paises: ['China'], cor: '#c97a5a', alto: .2 }] }); const [x, , z] = k.geo(120.9, 24.1); wafer(k, x, .42, z, .34); k.em([-.55, .06, .55], () => k.conteineiro(.26), -.85); },
    },
  ],
};

const ESSEQ = { oeste: -75, leste: -54, sul: -2, norte: 14, largura: 7.4 };
export const venezuela: Narrativa = {
  id: 'atu-venezuela', nome: 'Venezuela', materia: 'atualidades',
  fecho: 'A crise não cabe num culpado só: dependência do petróleo, decisões internas, instituições, preços e sanções se somam. E trocar o líder não é o mesmo que trocar o regime nem que virar democracia.',
  atos: [
    {
      trilho: 'Um só produto', quando: 'Economia do petróleo', onde: 'Campo de petróleo', titulo: ['O país inteiro', 'numa bomba'], luz: 'tarde', chao: 'areia', fundo: 'serra', som: ['maquinas', 'vento'],
      texto: 'A receita externa do país se concentra no petróleo. Quando o preço sobe, entra dinheiro para importar e gastar em política pública. Quando cai por muito tempo, falta para as duas coisas. A bomba que financia o país é também o que o deixa exposto.',
      gancho: 'Quem paga quando o preço cai?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A receita', em: [-1.6, 2.1, -.2], nota: 'Concentrar a renda externa num produto expõe ao preço dele.' }, { t: 'O que se importa', em: [2.6, 1.8, .4], nota: 'O dinheiro do petróleo paga importações e políticas públicas.' }],
      cena: k => { bomba(k, -1.6, -.4, 1.15); bomba(k, -3.4, -2.2, .8, '#3f6c94', .3); bomba(k, .8, -2.4, .8, '#c98a2e', -.2); k.em([2.6, 0, -1.2], () => k.com('metal', () => { for (const x of [-.6, .6]) { k.cilindro('#e0dccf', [x, 0, 0], .5, 1, .5, 32); k.anel('#a8433a', [x, .8, 0], .505, .02, [Math.PI / 2, 0, 0]); } })); k.viga('#6a6e70', [-.4, .16, -.1], [2.2, .16, -.7], .06); for (let i = 0; i < 4; i++) k.pessoa([-2.8 + i * .9, 0, .9 + (i % 2) * .4], { ...operario(i), cor: '#a8433a', rot: i }); k.caixas(5, [2.6, .7], .45); k.sacos(4, [3.2, 1.1], .3); k.pessoa([1.8, 0, .9], { ...lida(2), mao: 'saco', rot: 1.2 }); k.haste([.6, 0, -.6], VENEZUELA, 2, .6); },
    },
    {
      trilho: 'O Caracazo', quando: '1989 e 1998', onde: 'Rua de Caracas', titulo: ['A rua explode', 'antes de Chávez'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'fogo'],
      texto: 'Em 1989, o Caracazo mostra conflitos sociais que já existiam. Hugo Chávez só é eleito em 1998. O chavismo junta redistribuição, nacionalismo e centralização política, e seus efeitos mudam conforme o período. A ordem das datas impede de culpar um pelo que veio antes dele.',
      gancho: 'E quem vai embora?', camera: { ang: 8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O protesto', em: [-1, 1.9, .6], nota: 'Caracazo, 1989: nove anos antes da eleição de Chávez.' }, { t: 'A encosta', em: [2.4, 2.6, -2.3], nota: 'As tensões sociais eram anteriores ao chavismo.' }],
      cena: k => { encosta(k, 14, -1.9); k.barricada([1.6, 0, .4], 2, .1); k.fogo([2.2, 0, .5], .6); for (let i = 0; i < 14; i++) k.pessoa([-3.2 + (i % 7) * .62, 0, .1 + Math.floor(i / 7) * .65], { ...gente(i), braco: i % 2 ? 'alto' : undefined, mao: i % 4 === 1 ? 'cartaz' : i % 6 === 2 ? 'bandeira' : undefined, corMao: i % 6 === 2 ? '#e3b83a' : undefined, rot: 1.2 }); k.poste([-3.4, 0, -.6], 1.7); k.poste([3.3, 0, .6], 1.7); k.foco = { em: [2, 1.6, 1.4], forca: 13, cor: '#ff9a4a' }; },
    },
    {
      trilho: 'A fronteira', quando: 'Anos de crise', onde: 'Ponte na divisa', titulo: ['A vida cabe', 'numa mala'], luz: 'tarde', chao: 'areia', fundo: 'serra', som: ['multidao', 'vento'],
      texto: 'Preços, instituições em deterioração, decisões internas e restrições externas se somam, e muita gente parte. Refugiado e migrante são categorias jurídicas diferentes. E todo número sobre esse fluxo precisa de data e fonte: ele não é permanente.',
      gancho: 'E o território vizinho?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Quem parte', em: [-1.4, 2, .3], nota: 'Refugiados e migrantes têm definições jurídicas distintas.' }, { t: 'O país vizinho', em: [2.9, 2, -.4], nota: 'Vizinhos lidam com a chegada de pessoas e efeitos na fronteira.' }],
      cena: k => { k.agua([-.6, .03, -.1], 3.2, 7, true, '#6f8f7a', 0); k.com('reboco', () => { k.bloco('#b9b4aa', [-.6, .42, .1], [4.4, .16, 1.3]); for (const x of [-1.8, .6]) k.bloco('#a5a094', [x, -.1, .1], [.3, .55, 1.1]); for (const s of [-1, 1]) k.bloco('#c9c4b8', [-.6, .58, .1 + s * .62], [4.4, .12, .06]); }); k.percurso(() => { for (let i = 0; i < 9; i++) k.pessoa([-1.6 + i * .42, 0, (i % 3 - 1) * .3], { ...gente(i), mao: i % 2 ? 'mala' : 'saco', rot: Math.PI / 2, andando: true, esc: i % 4 === 3 ? .7 : 1 }); }, [[-.9, .58, .1], [-.1, .58, .1]], { laco: 26 }); k.tenda([2.9, 0, -.9], .85, '#f0ece0'); k.tenda([3.3, 0, .8], .7, '#f0ece0'); k.mesa([2, 0, .5], .9, .5, { papeis: 3 }); k.pessoa([2, 0, -.05], { ...gente(1), cor: '#6fa0c8' }); k.arvoreSeca([-3.4, 0, -1.2], .9); k.pedras(14, [-3, .8], 1.2, '#b8a07a'); },
    },
    {
      trilho: 'Essequibo', quando: 'Reivindicação antiga', onde: 'Venezuela e Guiana', titulo: ['O petróleo aumentou', 'uma briga antiga'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'A Venezuela reivindica o Essequibo, território administrado pela Guiana. A disputa vem da história das fronteiras. A descoberta de petróleo pode ampliar o interesse, mas não é a origem única. No mapa, o destaque mostra quem administra hoje e onde fica a área em disputa.',
      gancho: 'E em 2026?', camera: { ang: 0, alt: 49, dist: 13, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Venezuela', em: noMapa(ESSEQ, -66, 7.5), nota: 'Reivindica a área com base na história das fronteiras.' }, { t: 'Essequibo', em: noMapa(ESSEQ, -59.6, 5.6, 1.1), nota: 'Administrado pela Guiana e reivindicado pela Venezuela.' }],
      cena: k => { k.mapa({ ...ESSEQ, destaque: [{ paises: ['Venezuela'], cor: '#d9a441', alto: .22 }, { paises: ['Guyana'], cor: '#5b8a5c', alto: .22 }] }); k.alfinete(-59.6, 5.6, '#a8231c', .6); },
    },
    {
      trilho: '3 de janeiro', quando: '2026', onde: 'Caracas', titulo: ['A cadeira vazia', 'não diz quem governa'], luz: 'noite', chao: 'pedra', fundo: 'palacio', som: ['multidao'],
      texto: 'Em 3 de janeiro de 2026, os Estados Unidos intervêm no país e capturam Nicolás Maduro, como registra a ONU. Mudança de líder, mudança de regime e democratização não são sinônimos. Cada uma pede prova própria, e governo, oposição, Forças Armadas e população querem coisas diferentes.',
      gancho: '', camera: { ang: 0, alt: 20, dist: 12.6, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A cadeira', em: [0, 2.4, -1], nota: 'Mudar o líder não prova que o regime mudou.' }, { t: 'As Forças Armadas', em: [-2.6, 1.8, .4], nota: 'Um dos atores internos, com interesses próprios.' }, { t: 'A oposição', em: [2.6, 1.8, .4], nota: 'Governo e oposição não têm interesses homogêneos.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#7a5236', [0, 0, -.5], [2.2, .55, .7]); k.bloco('#5a3a28', [0, .55, -.5], [2.3, .05, .8]); k.bloco('#6a3a30', [0, 0, -1.35], [.6, 1.3, .14]); k.bloco('#6a3a30', [0, 0, -1.15], [.6, .45, .5]); }); k.bloco('#8c2f2a', [0, .45, -1.12], [.5, .06, .42]); k.livro([-.4, .6, -.35], .3, '#2f4a7a'); for (const s of [-1, 1]) k.haste([s * 1.5, 0, -1.7], VENEZUELA, 2.2, .6); for (let i = 0; i < 4; i++) k.pessoa([-3.1 + (i % 2) * .62, 0, -.2 + Math.floor(i / 2) * .7], { ...soldado(i), mao: undefined, chapeu: 'boina', rot: 1.2 }); for (let i = 0; i < 4; i++) k.pessoa([2.4 + (i % 2) * .62, 0, -.2 + Math.floor(i / 2) * .7], { ...terno(i), rot: -1.2, mao: i === 1 ? 'livro' : undefined }); for (let i = 0; i < 5; i++) k.pessoa([-1.3 + i * .65, 0, 1.5], { ...gente(i), rot: Math.PI }); k.foco = { em: [0, 3, .2], forca: 12, cor: '#ffdca8' }; },
    },
  ],
};

const MUNDO = { oeste: -170, leste: 178, sul: -52, norte: 74, largura: 9.2 };
export const brics: Narrativa = {
  id: 'atu-sul-global-brics', nome: 'Sul Global e BRICS', materia: 'atualidades',
  fecho: 'Sul Global é posição na economia e na política, não latitude. E BRICS é cooperação, não bloco comercial nem moeda única. Para citar membros, cite também a data.',
  atos: [
    {
      trilho: 'Não é latitude', quando: 'Um termo político', onde: 'O mapa do mundo', titulo: ['A Austrália é sul,', 'mas não é Sul'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'Sul Global fala de desigualdade na economia e na governança internacional. O nome é histórico e político. Austrália e Nova Zelândia ficam no hemisfério sul e não entram na categoria; a Índia fica ao norte do Equador e entra. A linha dourada do mapa não separa nada disso.',
      gancho: 'E de onde veio a sigla BRICS?', camera: { ang: 0, alt: 50, dist: 13.2, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Austrália', em: noMapa(MUNDO, 134, -25), nota: 'No hemisfério sul, mas fora da ideia de Sul Global.' }, { t: 'Índia', em: noMapa(MUNDO, 79, 22), nota: 'Ao norte do Equador e associada ao Sul Global.' }, { t: 'O Equador', em: noMapa(MUNDO, -140, 0, .4), nota: 'Divide hemisférios. Não divide riqueza nem poder.' }],
      cena: k => { k.mapa({ ...MUNDO, destaque: [{ paises: ['Australia', 'New Zealand'], cor: '#5f86b8', alto: .24 }, { paises: ['India', 'Brazil', 'South Africa', 'Indonesia', 'Nigeria'], cor: '#c9632e', alto: .24 }] }); const a = k.geo(-168, 0, .27), b = k.geo(176, 0, .27); k.viga('#e3b83a', a, b, .022); },
    },
    {
      trilho: 'A sigla', quando: '2001, 2009, 2011', onde: 'Sala de cúpula', titulo: ['Nasceu num relatório,', 'virou reunião'], luz: 'noite', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'Em 2001, BRIC era só uma classificação de economias. A cooperação política veio depois: primeira cúpula em 2009, com a África do Sul na mesa em 2011. Convite, adesão efetiva e parceria são situações diferentes. Por isso, uma lista de membros só vale com a data ao lado.',
      gancho: 'Do que essa reunião é capaz?', camera: { ang: -6, alt: 22, dist: 12.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A cúpula', em: [0, 1.7, -.4], nota: 'Brasil, Rússia, Índia e China se reuniram em 2009.' }, { t: 'O relatório', em: [-3, 1.7, .9], nota: 'A sigla de 2001 classificava economias, sem reunir governos.' }, { t: 'Quem chega', em: [2.8, 1.8, .8], nota: 'A África do Sul participou da cúpula de 2011.' }],
      cena: k => { k.em([0, 0, -.5], () => mesaRedonda(k, 0, 1.3, 9)); const B = [['#3f8a4a', '#e3b83a', '#3f8a4a'], ['#f4f0e6', '#2f4a8a', '#c9281c'], ['#e08a3a', '#f4f0e6', '#3f8a4a'], CHINA]; for (let i = 0; i < 4; i++) k.haste([-1.9 + i * 1.25, 0, -2.4], B[i], 2.2, .55); k.mesa([-3, 0, .8], .9, .55, { papeis: 3, h: .5 }); k.livro([-3, .52, .8], .3, '#3f6c94'); k.pessoa([-3, 0, .2], { ...executivo(1) }); k.pessoa([2.7, 0, .8], { ...terno(1), pele: '#5a3a28', mao: 'mala', rot: -1.5, andando: true }); k.pessoa([3.3, 0, .9], { ...terno(2), pele: '#6a4530', rot: -1.5, andando: true }); k.foco = { em: [0, 3.2, .4], forca: 12, cor: '#ffeccc' }; },
    },
    {
      trilho: 'O banco', quando: 'Novo Banco', onde: 'Obra financiada', titulo: ['Banco financia,', 'grupo conversa'], luz: 'dia', chao: 'cidade', fundo: 'colinas', som: ['maquinas'],
      texto: 'O Novo Banco de Desenvolvimento financia infraestrutura e desenvolvimento sustentável. Banco, grupo diplomático e bloco comercial são três coisas. Os BRICS não têm tarifa externa comum, e entrar no grupo não obriga ninguém a largar outros parceiros.',
      gancho: 'E o dólar, acabou?', camera: { ang: 8, alt: 20, dist: 13.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A obra', em: [1.3, 2.9, -1.6], nota: 'O banco financia infraestrutura e desenvolvimento sustentável.' }, { t: 'O contrato', em: [-2.6, 1.8, .4], nota: 'Os sócios do banco não se deduzem da lista política do grupo.' }],
      cena: k => { for (const [x, z] of [[.6, -2.2], [2, -2.6], [3.3, -2.1]] as const) k.eolica([x, 0, z], 2.6); for (let i = 0; i < 6; i++) k.painel([.6 + (i % 3) * 1.15, 0, -1 + Math.floor(i / 3) * .85], .95); for (let i = 0; i < 4; i++) k.pessoa([.4 + i * .9, 0, 1.2], { ...operario(i), rot: Math.PI - .4 }); k.mesa([-2.6, 0, .1], 1.6, .65, { papeis: 4 }); for (const s of [-1, 1]) k.pessoa([-2.6 + s * .5, 0, -.5], { ...terno(s + 2) }); k.placa('NOVO BANCO', [-2.7, 1.15, -.95], { w: 1.7, h: .36 }); k.guindaste([-.9, 0, -2.2], .85, '#c98a2e'); },
    },
    {
      trilho: 'As moedas', quando: 'Hoje', onde: 'Mesa de comércio', titulo: ['Cinco moedas', 'não viram uma'], luz: 'tarde', chao: 'pedra', fundo: 'gabinete', som: ['multidao'],
      texto: 'Usar mais moedas locais no comércio aproxima os países, mas não cria uma moeda única nem prova o fim do dólar. Rivalidades, regimes diferentes e tamanhos desiguais limitam o acordo. PIB nominal e PIB por poder de compra também não se misturam no mesmo ranking.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 12.6, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Moedas locais', em: [-1.6, 1.8, .2], nota: 'Pagar em moeda nacional não é adotar moeda comum.' }, { t: 'As diferenças', em: [2, 1.9, .2], nota: 'Rivalidade e assimetria econômica limitam a convergência.' }],
      cena: k => { tabuado(k); k.mesa([0, 0, .2], 5.4, .9, { h: .4, pano: '#3a4a52' }); const C = ['#c9a24a', '#b8bcc0', '#b87a4a', '#d9b85a', '#9aa0a4']; for (let i = 0; i < 5; i++) { k.moedas([-1.85 + i * 1.05, .42, .3], [9, 5, 7, 14, 4][i], C[i], .13); k.pessoa([-2.1 + i * 1.05, .02, -.55], { ...terno(i), pele: ['#c98f66', '#e0b08a', '#8a5a3c', '#e0b08a', '#5a3a28'][i], esc: 1.2, braco: i === 2 ? 'alto' : undefined }); } k.estante([-3, 0, -2], 1.4, 1.8); k.globo([3, .02, -1.6], .5); k.foco = { em: [0, 3, .6], forca: 11, cor: '#ffdca8' }; },
    },
  ],
};

/** Gramado com linhas, traves e bola. */
const campo = (k: Kit) => { k.com('relva', () => { for (let i = 0; i < 8; i++) k.bloco(i % 2 ? '#5a9a4a' : '#69aa55', [-3.5 + i, .005, .1], [1, .02, 2.8]); }); for (const z of [-1.28, 1.48]) k.bloco('#f4f4ee', [0, .026, z], [8, .006, .04]); k.bloco('#f4f4ee', [0, .026, .1], [.04, .006, 2.76]); k.anel('#f4f4ee', [0, .03, .1], .6, .014, [Math.PI / 2, 0, 0]); for (const s of [-1, 1]) { for (const z of [-.45, .65]) k.viga('#f4f4ee', [s * 3.3, 0, z], [s * 3.3, .8, z], .03); k.viga('#f4f4ee', [s * 3.3, .8, -.45], [s * 3.3, .8, .65], .03); } };
export const copa: Narrativa = {
  id: 'atu-copa-geopolitica', nome: 'A Copa e as Fronteiras', materia: 'atualidades',
  fecho: 'O megaevento é vitrine, mas vitrine não garante aplauso. Pergunte quem organiza, quem lucra, quem paga e quem consegue entrar. A bola é a mesma; a fronteira, não.',
  atos: [
    {
      trilho: 'Três países', quando: 'Copa de 2026', onde: 'Estádio', titulo: ['48 seleções,', 'um torneio só'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'A Copa de 2026 reuniu 48 seleções em 104 partidas no Canadá, no México e nos Estados Unidos. O formato está documentado pela FIFA. Que o torneio melhore a imagem de um governo já é outra coisa: interpretação, que precisa de indicadores.',
      gancho: 'O torcedor também cruza sem parar?', camera: { ang: -6, alt: 24, dist: 13.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O jogo', em: [0, 1.5, .3], nota: '104 partidas divididas entre três países-sede.' }, { t: 'A arquibancada', em: [-2.4, 2.2, -2], nota: 'Interpretar o efeito político exige medir a recepção do público.' }],
      cena: k => { campo(k); k.com('reboco', () => { for (let j = 0; j < 4; j++) k.bloco('#b9bcc0', [0, 0, -1.9 - j * .45], [7.6, .3 + j * .3, .45]); }); for (let j = 0; j < 4; j++) for (let i = 0; i < 15; i++) k.pessoa([-3.4 + i * .49 + (j % 2) * .1, .3 + j * .3, -1.9 - j * .45], { ...gente(i + j * 3), braco: (i + j) % 4 === 0 ? 'alto' : undefined }); const P = [[-2.2, .5], [-1.2, -.5], [-.6, .9], [.5, .2], [1.3, -.7], [2.1, .7]] as const; P.forEach(([x, z], i) => k.pessoa([x, .02, z], { pele: ['#c98f66', '#5a3a28', '#e0b08a'][i % 3], cor: i % 2 ? '#e8e4d8' : '#c9412c', calca: i % 2 ? '#2f3a5a' : '#f0ece0', andando: true, rot: i % 2 ? -1.4 : 1.4 })); k.vivo(() => k.esfera('#f8f6f0', [0, .08, 0], .08, [1, 1, 1], 3), (g, t) => g.position.set(Math.sin(t * .6) * 1.3, Math.abs(Math.sin(t * 2.2)) * .4, .35 + Math.cos(t * .5) * .4)); },
    },
    {
      trilho: 'O visto', quando: 'Antes do jogo', onde: 'Controle de entrada', titulo: ['O ingresso', 'não é passaporte'], luz: 'noite', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'Três países dividem o torneio, mas não a fronteira nem a regra de entrada. Cooperação esportiva e restrição migratória cabem no mesmo lugar: a circulação é seletiva. As distâncias entre sedes ainda aumentam gasto e emissões de quem viaja.',
      gancho: 'E quem ganha com a festa?', camera: { ang: -6, alt: 20, dist: 12.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Quem passa', em: [2.6, 1.7, .4], nota: 'As regras de entrada continuam sendo de cada país.' }, { t: 'Quem espera', em: [-2.2, 1.8, .8], nota: 'A circulação é livre para uns e restrita para outros.' }],
      cena: k => { for (const x of [-.9, .7]) { k.com('metal', () => k.bloco('#8a9aa4', [x, 0, -.4], [.9, .62, .55])); k.bloco('#e8e2d2', [x - .2, .62, -.4], [.24, .015, .18]); k.pessoa([x, .1, -.85], { ...gente(x > 0 ? 2 : 1), cor: '#35506a', saia: undefined, calca: '#2f3440' }); } k.placa('ENTRADA', [-.1, 1.75, -.8], { w: 1.4, h: .34, fundo: '#2f4a6a', tinta: '#f4f0e6' }); for (let i = 0; i < 10; i++) k.pessoa([-3.2 + (i % 5) * .55, 0, .5 + Math.floor(i / 5) * .6], { ...gente(i), cor: ['#3f8a4a', '#e3b83a', '#c9412c', '#3f6c94', '#e8e4d8'][i % 5], mao: i % 3 === 0 ? 'mala' : i % 4 === 1 ? 'bandeira' : undefined, corMao: '#e3b83a', rot: 1.4 }); for (let i = 0; i < 3; i++) k.pessoa([1.8 + i * .7, 0, .3 + (i % 2) * .3], { ...gente(i + 3), mao: 'mala', rot: 1.4, andando: true }); for (const x of [-3.3, -2.1, -.9]) k.cilindro('#c9a24a', [x, 0, 0], .09, .62, .025, 14); k.viga('#8c2f3a', [-3.3, .58, 0], [-.9, .58, 0], .022); },
    },
    {
      trilho: 'A conta', quando: 'Obra e receita', onde: 'Em volta do estádio', titulo: ['A receita é da FIFA,', 'a obra fica'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['maquinas', 'multidao'],
      texto: 'A receita da organizadora não é o lucro do país anfitrião. Governos querem prestígio, empresas querem audiência, e moradores podem ganhar ou arcar com custo e deslocamento. Uma obra usada poucas semanas se avalia pelo uso depois e pelo que o dinheiro deixou de pagar.',
      gancho: 'E o prestígio, vem?', camera: { ang: 8, alt: 20, dist: 13.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O estádio', em: [.6, 2.7, -2.2], nota: 'Avalia-se pelo uso posterior e pelo custo de oportunidade.' }, { t: 'O bairro', em: [-2.7, 2, -.4], nota: 'Morador pode receber benefício ou arcar com deslocamento.' }, { t: 'O patrocínio', em: [2.9, 1.9, .3], nota: 'Empresas buscam audiência e associação de marca.' }],
      cena: k => { k.em([.7, 0, -2.4], () => k.com('reboco', () => { k.cilindro('#d8d4ca', [0, 0, 0], 1.9, 1, 1.6, 44); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; k.viga('#aeb4b8', [Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65], [Math.cos(a) * 2, 1.5, Math.sin(a) * 2], .035); } k.anel('#e8e6de', [0, 1.5, 0], 2, .07, [Math.PI / 2, 0, 0]); })); for (const [x, c] of [[-3.3, '#c98a6a'], [-2.2, '#d9c08e']] as const) k.casa([x, 0, -.9], { esc: 1, parede: c, rot: .2 }); for (let i = 0; i < 4; i++) k.pessoa([-3.2 + i * .6, 0, .5 + (i % 2) * .3], { ...gente(i), mao: i === 1 ? 'mala' : undefined, rot: .9 }); for (let i = 0; i < 3; i++) k.pessoa([-.4 + i * .8, 0, .3], { ...operario(i), cor: '#e0862e', mao: i === 1 ? 'martelo' : undefined, rot: i }); k.barraca([2.8, 0, -.2], { cor: '#3f6c94', carga: 'pano', dono: gente(1) }); k.placa('PATROCINADOR', [2.8, 1.65, -.6], { w: 1.5, h: .3, pes: false }); for (let i = 0; i < 3; i++) k.pessoa([2.2 + i * .6, 0, .8], { ...gente(i + 2), rot: Math.PI }); k.passantes(5, [-3.6, 1.6], [3.6, 1.6]); },
    },
    {
      trilho: 'A vitrine', quando: 'Diante das câmeras', onde: 'Portão do estádio', titulo: ['A câmera mostra', 'a taça e o cartaz'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O esporte gera soft power quando cria atração e legitimidade. Propaganda sozinha não basta: problema de acesso, de direitos ou de organização vira crítica diante da mesma câmera. E organizar partidas não torna uma instituição politicamente neutra.',
      gancho: '', camera: { ang: -6, alt: 19, dist: 13, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A taça', em: [-1.4, 2.4, -.7], nota: 'Atração só vira influência se o público reconhece legitimidade.' }, { t: 'A crítica', em: [2.4, 2, .5], nota: 'Direitos, acesso e organização entram na mesma transmissão.' }],
      cena: k => { k.palanque([-1.5, 0, -1], 2.6, '#3a4a5a', '#2f3a48'); k.com('metal', () => { k.cilindro('#d9ae42', [-1.4, .76, -.7], .06, .3, .1, 20); k.esfera('#d9ae42', [-1.4, 1.14, -.7], .13, [1, 1, 1], 3); }); for (let i = 0; i < 4; i++) k.pessoa([-2.5 + i * .62 + (i > 1 ? .25 : 0), .42, -1.15], { ...(i % 2 ? terno(i) : gente(i)), braco: i % 2 ? undefined : 'alto' }); k.em([.1, 0, .7], () => { for (const [a, b] of [[-.22, .16], [.22, .16], [0, -.22]] as const) k.viga('#2a2c2e', [a, 0, b], [0, .8, 0], .02); k.bloco('#22262a', [0, .8, 0], [.22, .22, .4]); k.cilindro('#5a6a74', [0, .91, -.2], .08, .12, .08, 16, [-Math.PI / 2, 0, 0]); }); k.pessoa([.15, 0, 1.2], { ...gente(3), rot: Math.PI }); for (let i = 0; i < 9; i++) k.pessoa([1.5 + (i % 5) * .45, 0, -.3 + Math.floor(i / 5) * .7], { ...gente(i), mao: i % 2 ? 'cartaz' : undefined, braco: 'alto', rot: -1 }); for (let i = 0; i < 6; i++) k.pessoa([-3.1 + i * .5, 0, .5], { ...gente(i + 2), rot: Math.PI }); k.poste([3.3, 0, -.9], 1.8); rua(k, 2.3); torre(k, 3.4, -2.8, 3, .9); k.foco = { em: [-1, 2.8, 1], forca: 12, cor: '#ffeccc' }; },
    },
  ],
};
