import type { Kit } from '../cenario';
import type { Pessoa } from '../kit';
import { barco, executivo, jaleco, operario } from '../pecas';
import { vela } from '../pecasFil';
import { bomba, missil, noMapa, ONU, petroleiro, ruina, soldado, terno } from '../pecasMundo';
import { forum } from '../pecasSoc';
import type { Narrativa } from '../tipos';
import { agasalho, gente, lida } from '../turma';

/* Conflitos e segurança. Civis no centro da cena, sem corpos nem combate como espetáculo; número de vítimas só com data e fonte, e o dossiê não traz total atual. */
const UCRANIA = ['#2f62b0', '#f0cc40'], IRA = ['#3f8a4a', '#f4f0e6', '#c9412c'], LIBANO = ['#c9412c', '#f4f0e6', '#f4f0e6', '#c9412c'];
const manto = (i: number): Pessoa => ({ ...gente(i), pele: ['#b57a50', '#c98f66', '#8a5a3c'][i % 3], cor: ['#e8e0cc', '#6a5a4a', '#2f4a5a', '#7a3a34', '#c8b48a'][i % 5], tunica: i % 3 === 0, chapeu: i % 2 ? 'lenco' : i % 3 ? undefined : 'turbante' });
const sahel = (i: number): Pessoa => ({ pele: ['#5a3a28', '#4a3020', '#6a4530'][i % 3], cor: ['#3f6c94', '#c98a2e', '#e8e0cc', '#a8433a', '#5b8a5c'][i % 5], tunica: i % 2 === 0, saia: i % 2 ? ['#c98a2e', '#3f6c94', '#a8433a'][i % 3] : undefined, chapeu: i % 2 ? 'lenco' : 'turbante' });
const familia = (k: Kit, x: number, z: number, i: number, quem: (i: number) => Pessoa, rot = -1.4) => { k.pessoa([x, 0, z], { ...quem(i), mao: 'mala', andando: true, rot }); k.pessoa([x + .42, 0, z + .16], { ...quem(i + 1), mao: 'saco', andando: true, rot }); k.pessoa([x + .2, 0, z + .4], { ...quem(i + 2), andando: true, esc: .68, rot, mao: undefined }); };
/** Tenda de acolhimento, clara e sem emblema de organização. */
const abrigo = (k: Kit, x: number, z: number, rot = 0) => k.em([x, 0, z], () => { k.com('pano', () => { k.telhado('#f0ece0', [0, .45, 0], 1.3, .5, 1.1); k.bloco('#e6e0d0', [0, 0, -.45], [1.2, .5, .04]); for (const s of [-1, 1]) k.bloco('#e6e0d0', [s * .6, 0, 0], [.04, .5, .94]); }); }, rot);

const LESTE = { oeste: 18, leste: 46, sul: 41, norte: 57, largura: 8.2 };
export const ucrania: Narrativa = {
  id: 'atu-russia-ucrania', nome: 'Rússia e Ucrânia', materia: 'atualidades',
  fecho: 'Antecedente explica interesse, mas não torna uma invasão inevitável nem legal. Guarde a ordem: 1991, 1994, 2013, 2014 e 24 de fevereiro de 2022.',
  atos: [
    {
      trilho: 'Os mísseis', quando: '1991 e 1994', onde: 'Base na Ucrânia', titulo: ['Entrega a arma,', 'recebe a promessa'], luz: 'inverno', chao: 'neve', fundo: 'campos', som: ['vento'],
      texto: 'A Ucrânia fica independente em 1991. Em 1994, o Memorando de Budapeste liga compromissos de segurança à adesão ucraniana ao TNP, o tratado contra a proliferação nuclear. Não foi defesa coletiva, nem um tratado assinado por todos os cinco permanentes do Conselho de Segurança.',
      gancho: 'E o que essa promessa valeu?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O arsenal', em: [2, 3.1, -1], nota: 'A adesão ao TNP veio junto de compromissos de segurança.' }, { t: 'O memorando', em: [-1.8, 1.7, .6], nota: 'Assinado em 1994. Não equivale a um pacto de defesa coletiva.' }],
      cena: k => { missil(k, 1.4, -1.2, '#a8433a', 2); missil(k, 2.8, -1.7, '#a8433a', 2); k.em([2.1, 0, .5], () => k.caminhao('#5a6b4a', 'vazio', 1)); k.mesa([-1.8, 0, .2], 2, .7, { pano: '#2f5a4a', papeis: 4 }); for (let i = 0; i < 4; i++) k.pessoa([-2.55 + i * .5, 0, -.45], { ...terno(i) }); k.haste([-3.2, 0, -.9], UCRANIA, 2.3, .65); for (let i = 0; i < 3; i++) k.pessoa([.6 + i * 1.1, 0, 1.3], { ...agasalho(i), mao: i === 1 ? 'martelo' : undefined, rot: Math.PI }); k.cerca([-4, -2.6], [4, -2.6], true, .8); k.pinheiro([-3.6, 0, -2.2], 1); k.pinheiro([-2.4, 0, -2.8], 1.2); },
    },
    {
      trilho: 'A praça', quando: '2013 e 2014', onde: 'Kiev', titulo: ['O inverno', 'na praça'], luz: 'noite', chao: 'neve', fundo: 'metropole', som: ['multidao', 'fogo'],
      texto: 'O Euromaidan começa em 2013. O presidente Yanukovych cai em 2014, e no mesmo ano a Rússia anexa a Crimeia e começa a guerra no Donbass. São dois anos diferentes, e provas trocam. Falar russo também não significa apoiar a anexação: língua não é voto.',
      gancho: 'E em fevereiro de 2022?', camera: { ang: -6, alt: 20, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Euromaidan', em: [-1, 2, .3], nota: 'Começa em 2013. A queda do presidente é de 2014.' }, { t: 'A barricada', em: [2.4, 1.6, -.2], nota: 'O conflito em Crimeia e Donbass também começa em 2014.' }],
      cena: k => { k.com('marmore', () => { k.cilindro('#e8e2d4', [-2.6, 0, -2.3], .3, 2.6, .24, 28); k.bloco('#d8d2c4', [-2.6, 0, -2.3], [1, .4, 1]); }); k.esfera('#d9ae52', [-2.6, 2.8, -2.3], .22, [1, 1, 1], 3); k.barricada([2.4, 0, -.4], 2.2); k.barris(2, [1, .5]); for (const x of [-1.6, 1]) { k.cilindro('#3a3634', [x, 0, .9], .2, .42, .2, 16); k.fogo([x, .4, .9], .35); } for (let i = 0; i < 18; i++) k.pessoa([-3.2 + (i % 9) * .56, 0, -.7 + Math.floor(i / 9) * .7], { ...agasalho(i), mao: i % 5 === 1 ? 'bandeira' : i % 5 === 3 ? 'cartaz' : undefined, corMao: i % 10 === 1 ? UCRANIA[0] : i % 5 === 1 ? UCRANIA[1] : undefined, rot: (i % 3 - 1) * .4 }); k.tenda([3.3, 0, -1.9], .8, '#6a7a5a'); k.foco = { em: [0, 1.6, 1.8], forca: 14, cor: '#ff9a4a' }; },
    },
    {
      trilho: '24 de fevereiro', quando: '2022', onde: 'Estrada para o oeste', titulo: ['A coluna entra,', 'a família sai'], luz: 'guerra', chao: 'neve', fundo: 'campos', som: ['artilharia', 'vento'],
      texto: 'Em 24 de fevereiro de 2022, a Rússia inicia a invasão em larga escala. A Rússia busca influência e controle estratégico; a Ucrânia defende seu território e suas escolhas. Países da OTAN apoiam a Ucrânia em graus diferentes. Justificativa de governo não é fundamento jurídico.',
      gancho: 'E quem está longe, sente o quê?', camera: { ang: -8, alt: 19, dist: 13.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A coluna', em: [1.8, 1.9, -1.9], nota: 'Invasão em larga escala, depois de oito anos de guerra no Donbass.' }, { t: 'Os deslocados', em: [-1.8, 1.7, .9], nota: 'Mortos, feridos e deslocados são contagens diferentes, sempre com data.' }],
      cena: k => { for (let i = 0; i < 4; i++) k.em([-.4 + i * 1.35, 0, -2.1 - (i % 2) * .25], () => k.tanque(.8, '#5a624c'), Math.PI); for (let i = 0; i < 4; i++) familia(k, -3.2 + i * 1.2, .5 + (i % 2) * .5, i * 2, agasalho); k.em([2.7, 0, .8], () => k.carro('#7a8a94', .9), Math.PI); k.casa([-3.2, 0, -1.4], { esc: 1, parede: '#d8ccb4', teto: '#5a5a58', luz: true, rot: .2 }); for (const [x, z] of [[3.6, -.6], [-1.9, -1], [-4, .2]] as const) k.arvoreSeca([x, 0, z], 1); k.fumaca([3.2, .4, -3.2], '#4a4a4a', .8); },
    },
    {
      trilho: 'O pão distante', quando: 'Efeito global', onde: 'Porto de grãos', titulo: ['O trigo parado', 'pesa longe dali'], luz: 'tarde', chao: 'cidade', fundo: 'mar', som: ['maquinas', 'mar'],
      texto: 'Guerra e sanções reorganizam o comércio de energia, alimentos, fertilizantes e armas. Trocar de fornecedor leva tempo: falta duto, porto e capacidade de produção. A ameaça nuclear pesa como dissuasão e coerção mesmo sem ser usada.',
      gancho: 'Onde ficam Crimeia e Donbass?', camera: { ang: 8, alt: 20, dist: 13.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O grão', em: [-2.4, 2.8, -.9], nota: 'Alimento e fertilizante entram na conta da guerra.' }, { t: 'O navio', em: [.8, 2.3, -2.4], nota: 'Rotas mudam, mas porto e frota limitam a substituição.' }, { t: 'O duto', em: [2.6, 1.5, .4], nota: 'Mudar de comprador não elimina a dependência de um dia para o outro.' }],
      cena: k => { k.agua([1, .03, -3], 11, 2.8, true, '#3a6678'); k.em([.9, .1, -2.5], () => petroleiro(k, 1, '#6a4a3a')); k.com('metal', () => { for (let i = 0; i < 3; i++) { k.cilindro('#d8d4c8', [-3.3 + i * .85, 0, -1.1], .38, 1.7, .38, 32); k.cone('#aeb4b8', [-3.3 + i * .85, 1.7, -1.1], .4, .28, 32); } k.viga('#8a9094', [-1.6, 1.8, -1.1], [.3, .9, -2.1], .05); k.viga('#c98a2e', [1.2, .3, .5], [4.4, .3, .5], .14, 20); for (const x of [1.8, 3]) k.bloco('#5a5e60', [x, 0, .5], [.12, .2, .4]); k.anel('#a8231c', [2.4, .62, .5], .16, .025); k.viga('#8a9094', [2.4, .4, .5], [2.4, .62, .5], .025); }); k.com('terra', () => k.cone('#d9b45a', [-1.2, 0, .4], .8, .55, 28)); k.sacos(8, [-2.8, .7], .55, '#e0d2a8'); for (let i = 0; i < 5; i++) k.pessoa([-3.2 + i * .75, 0, 1.4], { ...operario(i), mao: i % 2 ? 'saco' : undefined, rot: i }); k.em([.7, 0, 1.5], () => k.caminhao('#3f6c94', '#d9b45a', .9), Math.PI); },
    },
    {
      trilho: 'O mapa', quando: 'De 2014 a 2022', onde: 'Leste da Europa', titulo: ['Crimeia, Donbass', 'e depois o país'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'Crimeia ao sul, no mar Negro. Donbass a leste, na divisa com a Rússia. Foram os pontos de 2014, oito anos antes da invasão em larga escala. Este mapa marca lugares, não a linha de frente: mapa de avanço militar envelhece depressa e só vale com data.',
      gancho: '', camera: { ang: 0, alt: 49, dist: 13, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Ucrânia', em: noMapa(LESTE, 30.5, 50), nota: 'Independente desde 1991, defende sua integridade territorial.' }, { t: 'Crimeia', em: noMapa(LESTE, 34.3, 45.2), nota: 'Anexada pela Rússia em 2014, oito anos antes da invasão em larga escala.' }, { t: 'Donbass', em: noMapa(LESTE, 38.4, 48.2), nota: 'Região em guerra desde 2014, no leste, na divisa com a Rússia.' }],
      cena: k => { k.mapa({ ...LESTE, destaque: [{ paises: ['Ukraine'], cor: '#e3c04a', alto: .28 }, { paises: ['Russia'], cor: '#b08a78', alto: .16 }] }); k.alfinete(34.2, 45.2, '#a8231c', .55); k.alfinete(38, 48.2, '#a8231c', .55); k.alfinete(30.5, 50.4, '#2f62b0', .5); },
    },
  ],
};

export const seguranca: Narrativa = {
  id: 'atu-america-latina-seguranca', nome: 'Segurança e Democracia', materia: 'atualidades',
  fecho: 'Um número que cai não responde tudo. Compare homicídio, desaparecimento, prisão e denúncia, e pergunte quanto custou às garantias. Popularidade e respeito à lei são duas medidas.',
  atos: [
    {
      trilho: 'A rota', quando: 'Todo dia', onde: 'Porto', titulo: ['O contêiner legal', 'esconde o ilegal'], luz: 'noite', chao: 'cidade', fundo: 'mar', som: ['maquinas', 'mar'],
      texto: 'O narcotráfico liga produção, transporte, mercado consumidor, armas e lavagem de dinheiro. Para circular, usa portos e estradas que servem ao comércio legal. Quando um país reprime uma rota, ela muda de lugar. Por isso, país de passagem, como o Equador, também sofre com a disputa.',
      gancho: 'E como a violência vira voto?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A inspeção', em: [-1.2, 1.7, .6], nota: 'Portos lícitos podem ser usados por redes ilícitas.' }, { t: 'O navio', em: [.6, 2.6, -2.5], nota: 'A rede só existe porque há mercado consumidor do outro lado.' }],
      cena: k => { k.agua([0, .03, -3], 12, 3, true, '#1f4456'); k.em([.5, .1, -2.7], () => k.conteineiro(1)); k.guindaste([-3, 0, -1.3], 1, '#c98a2e'); k.conteineres([2.6, 0, -.5], 3, 2, 3); k.em([-1.5, 0, -.3], () => { k.com('metal', () => { k.bloco('#a8433a', [0, 0, -.35], [1.6, .75, .04]); k.bloco('#a8433a', [0, .75, 0], [1.6, .04, .74]); k.bloco('#7a2f28', [0, 0, 0], [1.6, .04, .74]); for (const s of [-1, 1]) k.bloco('#a8433a', [s * .8, 0, 0], [.04, .78, .74]); }); }); k.caixas(6, [-1.5, -.3], .4); for (let i = 0; i < 3; i++) k.pessoa([-2.2 + i * .75, 0, .55], { ...gente(i), saia: undefined, cor: '#35506a', calca: '#2f3440', chapeu: 'quepe', mao: i === 1 ? 'livro' : undefined, rot: Math.PI }); k.lampiao([-.4, 0, .5], .9); k.poste([1, 0, .4], 1.8); for (let i = 0; i < 3; i++) k.pessoa([1.7 + i * .7, 0, .8], { ...operario(i), rot: i }); k.foco = { em: [-1.4, 2, 1.6], forca: 13, cor: '#ffe0a8' }; },
    },
    {
      trilho: 'A onda', quando: 'Ciclos eleitorais', onde: 'Seção eleitoral', titulo: ['Rosa, azul', 'e o medo na fila'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Onda rosa e onda azul resumem ciclos de vitórias da esquerda e da direita na região. São sínteses: os países não são iguais. O pedido por segurança pode ampliar apoio a governos fortes. Mas popularidade é uma coisa; respeito às garantias democráticas se avalia à parte.',
      gancho: 'E quando a exceção vira regra?', camera: { ang: 8, alt: 20, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O voto', em: [0, 1.9, .1], nota: 'Governo popular ainda precisa respeitar garantias democráticas.' }, { t: 'As ondas', em: [2.5, 2.3, -.6], nota: 'Síntese de ciclos eleitorais, e não retrato de países idênticos.' }],
      cena: k => { k.mesa([0, 0, -.2], 1.4, .6, { papeis: 3 }); k.urna([.2, .62, -.2], .36); k.pessoa([-.3, 0, -.75], { ...gente(2) }); for (let i = 0; i < 9; i++) k.pessoa([-3.4 + i * .42, 0, .55 + (i % 2) * .14], { ...gente(i), rot: 1.4 }); k.pessoa([.35, 0, .4], { ...gente(4), rot: Math.PI, braco: 'alto' }); for (const [x, c, d] of [[1.8, '#d9708a', 0], [3, '#3f6c94', 1]] as const) { k.palanque([x, 0, -.9], 1.05, '#8a5a34', c); k.pessoa([x, .42, -1], { ...terno(d + 1), braco: 'alto' }); for (let i = 0; i < 3; i++) k.pessoa([x - .3 + i * .32, 0, .2 + (i % 2) * .25], { ...gente(i + d), mao: i % 2 ? 'bandeira' : undefined, corMao: c, rot: Math.PI }); } k.placa('VOTAÇÃO', [-.2, 1.15, -1.1], { w: 1.2, h: .32 }); k.casa([-2.7, 0, -1.4], { esc: 1.1, parede: '#d9a08a' }); },
    },
    {
      trilho: 'A exceção', quando: 'El Salvador, 2022', onde: 'Rua de um bairro', titulo: ['A rua acalma,', 'a defesa some'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['vento', 'maquinas'],
      texto: 'Em 2022, El Salvador adota o estado de exceção e amplia a repressão às gangues. Avaliar a medida exige olhar a segurança e também a proteção contra o arbítrio, como o direito de se defender. Morador de área pobre não é, por isso, suspeito.',
      gancho: 'Quem mede o que aconteceu?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A tropa', em: [-1.8, 1.8, .2], nota: 'O estado de exceção ampliou instrumentos repressivos.' }, { t: 'Os moradores', em: [2.2, 1.8, .4], nota: 'População pobre não pode ser igualada à criminalidade.' }],
      cena: k => { for (const [x, c] of [[-3.3, '#8fb0a0'], [-1.9, '#d9a08a'], [-.5, '#d9c08e'], [.9, '#8fa8c0'], [2.3, '#c98a6a'], [3.6, '#b8c0a0']] as const) k.casa([x, 0, -1.3], { esc: 1, parede: c }); k.em([-2.9, 0, .1], () => k.caminhao('#4f5a48', 'vazio', .9), .1); for (let i = 0; i < 6; i++) k.pessoa([-2 + (i % 3) * .75, 0, .5 + Math.floor(i / 3) * .7], { ...soldado(i, '#4f5a48'), rot: i % 2 ? 1.2 : .3 }); for (let i = 0; i < 6; i++) k.pessoa([1.2 + (i % 3) * .7, 0, -.4 + Math.floor(i / 3) * .7], { ...gente(i), rot: -1.2, esc: i % 4 === 2 ? .7 : 1 }); k.poste([.5, 0, -.5], 1.7); k.poste([-3.7, 0, -.5], 1.7); },
    },
    {
      trilho: 'O outro número', quando: 'Direitos', onde: 'Portão do fórum', titulo: ['O índice caiu.', 'E o filho dela?'], luz: 'tarde', chao: 'cidade', fundo: 'colinas', som: ['multidao'],
      texto: 'Menos homicídios não provam, sozinhos, que não houve violação nem que o resultado dura. É preciso comparar desaparecimentos, prisões, denúncias e o modo de registrar. A medida de emergência pode ter efeito rápido e custo longo para as instituições.',
      gancho: '', camera: { ang: 6, alt: 19, dist: 12.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O Judiciário', em: [0, 2.7, -1.6], nota: 'O acesso à defesa é parte da avaliação da política.' }, { t: 'As famílias', em: [-1.9, 1.8, .7], nota: 'Desaparecimento e prisão sem prova também entram na conta.' }],
      cena: k => { forum(k, 0, -2, 3.4, '#d8d2c4'); for (let i = 0; i < 8; i++) k.pessoa([-3.1 + (i % 4) * .68, 0, .3 + Math.floor(i / 4) * .6], { ...gente(i + 1), mao: i % 2 ? 'cartaz' : undefined, corMao: '#f4f0e6', rot: 2.6 }); k.balanca([2.4, 0, .4], .25, .5); k.pessoa([1.5, 0, .5], { ...executivo(0), mao: 'livro', rot: -1.2 }); k.pessoa([3.2, 0, .6], { ...executivo(2), mao: 'mala', rot: -1.4 }); k.oliveira([-3.6, 0, -1.4], 1.1); k.oliveira([3.6, 0, -1.4], 1.1); },
    },
  ],
};

const AFRICA = { oeste: -18, leste: 44, sul: 0, norte: 32, largura: 9 };
export const sahelSudao: Narrativa = {
  id: 'atu-sahel-sudao', nome: 'Sahel e Sudão', materia: 'atualidades',
  fecho: 'O clima agrava, não dá golpe. Entre a seca e o conflito há Estado, armas, desigualdade e herança colonial. E o Sudão tem uma guerra própria, que pede análise própria.',
  atos: [
    {
      trilho: 'A borda', quando: 'Sahel', onde: 'Ao sul do Saara', titulo: ['O mesmo poço,', 'dois modos de vida'], luz: 'tarde', chao: 'areia', fundo: 'dunas', som: ['vento'],
      texto: 'O Sahel é uma faixa de transição ao sul do Saara, não um país. A chuva vem por estação, e agricultores e pastores dependem da mesma água e da mesma terra. A mudança climática agrava a pressão, mas não causa golpe sozinha: desigualdade, Estado e armas entram no meio.',
      gancho: 'E quem ocupa o palácio?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O pastor', em: [-2, 1.8, .4], nota: 'O gado segue a chuva e a pastagem conforme a estação.' }, { t: 'A roça', em: [2.4, 1.4, .5], nota: 'Desertificação é degradação da terra, não uma linha que avança.' }, { t: 'O poço', em: [.1, 1.7, -.3], nota: 'Terra e água disputadas são mediadas por regras e instituições.' }],
      cena: k => { k.poco([.1, 0, -.2], 1.1); for (const [x, z, r] of [[-3.1, .4, 0], [-2.3, -.7, .4], [-1.3, 1, -.3], [-3.3, -1.2, .2]] as const) k.em([x, 0, z], () => k.boi(), r); for (let i = 0; i < 2; i++) k.pessoa([-2 + i * 1, 0, .3 - i * .5], { ...sahel(i * 2), mao: 'lanca', rot: 1.2 }); k.lavoura('milho', [2.5, .5], 6, 4, .34); for (let i = 0; i < 2; i++) k.pessoa([1.2 + i * .5, 0, .2 + i * 1.1], { ...sahel(i * 2 + 1), mao: 'enxada', rot: -1.2 }); for (const [x, z] of [[2.2, -1.7], [3.4, -1.4]] as const) k.oca([x, 0, z], .8); k.arvoreSeca([-.9, 0, -1.7], 1.1); k.arvoreSeca([3.9, 0, 1.4], .8); },
    },
    {
      trilho: 'O golpe', quando: 'Mali, Burkina, Níger', onde: 'Diante do palácio', titulo: ['A farda sobe', 'a escada'], luz: 'noite', chao: 'areia', fundo: 'oriente', som: ['multidao', 'maquinas'],
      texto: 'Mali, Burkina Faso e Níger passam por golpes militares e formam a Aliança dos Estados do Sahel. França, Rússia e potências regionais disputam influência. Tropa estrangeira é instrumento material de poder, não soft power. Discurso anticolonial não prova, por si, mais segurança.',
      gancho: 'E do outro lado, no Sudão?', camera: { ang: 6, alt: 19, dist: 13, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O novo governo', em: [0, 2.6, -1.4], nota: 'Mali, Burkina Faso e Níger criaram a Aliança dos Estados do Sahel.' }, { t: 'A praça', em: [-2.2, 1.8, .8], nota: 'A população também apoia, contesta e negocia.' }],
      cena: k => { k.palacio([0, 0, -2.4], { w: 3.6, cor: '#d8c49a', teto: '#b8a078' }); for (let i = 0; i < 5; i++) k.pessoa([-1.2 + i * .6, 0, -.8], { ...soldado(i, '#7a7450'), pele: '#4a3020', chapeu: i === 2 ? 'boina' : 'capacete', mao: i === 2 ? undefined : 'fuzil', rot: 0 }); k.microfone([0, 0, -.45], .75); k.em([2.9, 0, -.2], () => k.caminhao('#7a7450', 'vazio', .9), -.4); for (let i = 0; i < 12; i++) k.pessoa([-3.2 + (i % 6) * .72, 0, .7 + Math.floor(i / 6) * .6], { ...sahel(i), braco: i % 3 === 0 ? 'alto' : undefined, mao: i % 5 === 2 ? 'cartaz' : undefined, rot: Math.PI }); k.palmeira([-3.3, 0, -1.2], 1.1); k.foco = { em: [0, 2.6, .4], forca: 13, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'No mapa', quando: 'Duas crises', onde: 'África ao norte', titulo: ['Uma faixa', 'e um país à parte'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'O Sahel corre de oeste a leste abaixo do Saara, por vários países. A África não é o Sahel, e o Sahel não é um país. O Sudão, a leste, vive uma guerra com atores próprios. Juntar tudo como “conflito africano” apaga as causas de cada um.',
      gancho: 'Quem luta no Sudão?', camera: { ang: 0, alt: 49, dist: 13, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Mali, Burkina, Níger', em: noMapa(AFRICA, 2, 16), nota: 'Os três países da Aliança dos Estados do Sahel.' }, { t: 'Sudão', em: noMapa(AFRICA, 30, 15.5), nota: 'Guerra iniciada em abril de 2023, com causas e atores próprios.' }],
      cena: k => { k.mapa({ ...AFRICA, destaque: [{ paises: ['Mali', 'Burkina Faso', 'Niger'], cor: '#c98a2e', alto: .26 }, { paises: ['Sudan'], cor: '#a8433a', alto: .26 }] }); },
    },
    {
      trilho: 'Sudão', quando: 'Desde abril de 2023', onde: 'Saída da cidade', titulo: ['Dois exércitos,', 'e o povo no meio'], luz: 'tarde', chao: 'areia', fundo: 'devastado', som: ['vento', 'artilharia'],
      texto: 'Em abril de 2023 começa a guerra entre as Forças Armadas Sudanesas e as Forças de Apoio Rápido. As duas disputam o Estado e os recursos, com violência contra civis. Quem foge dentro do país é deslocado interno. Quem cruza a fronteira pode ser reconhecido como refugiado.',
      gancho: '', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Quem foge', em: [-1.6, 1.7, .8], nota: 'Deslocado interno e refugiado não são a mesma contagem.' }, { t: 'O abrigo', em: [2.8, 1.8, -.2], nota: 'Número humanitário precisa de data, fonte e definição.' }],
      cena: k => { for (let i = 0; i < 4; i++) familia(k, -3.2 + i * 1.15, .4 + (i % 2) * .5, i * 2, sahel, 1.4); abrigo(k, 2.3, -.9, -.2); abrigo(k, 3.5, -.3, -.3); abrigo(k, 3.2, -2, .1); k.pessoa([2.1, 0, .5], { ...sahel(3), cor: '#6fa0c8', mao: 'saco', rot: -1.3 }); k.jarro([2.7, 0, .7], .7, '#3f6c94'); k.jarro([3, 0, .8], .7, '#e3b83a'); ruina(k, -2.8, -1.9, .9, .2); k.em([-.8, 0, -1.4], () => k.camelo(), .3); k.fumaca([-3.6, .5, -3], '#5a5248', .7); k.pedras(18, [-1, -1.2], 2, '#b09468'); },
    },
  ],
};

export const ira: Narrativa = {
  id: 'atu-ira', nome: 'Irã: Revolução e Átomo', materia: 'atualidades',
  fecho: 'De 1953 a 1979, de 2015 a 2026: cada data muda o tabuleiro. E três frases que a prova separa: ter a técnica, ser suspeito de querer a arma e ter a arma.',
  atos: [
    {
      trilho: '1953', quando: 'O golpe', onde: 'Refinaria no Irã', titulo: ['O petróleo é nosso.', 'O governo cai'], luz: 'tarde', chao: 'areia', fundo: 'oriente', som: ['maquinas', 'vento'],
      texto: 'Mohammad Mossadegh nacionaliza o petróleo. Em 1953, um golpe com intervenção externa o derruba e fortalece o xá, que já estava no trono desde 1941. O golpe não criou a monarquia: deu a ela mais poder. A memória desse ano alimenta a oposição que vem depois.',
      gancho: 'O que explode em 1979?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O petróleo', em: [-2, 2.2, -.6], nota: 'A nacionalização está na origem do confronto de 1953.' }, { t: 'O tanque', em: [2.1, 1.7, .4], nota: 'O golpe fortaleceu o xá, no trono desde 1941.' }],
      cena: k => { bomba(k, -2, -.7, 1); bomba(k, -.4, -2.2, .8, '#c98a2e'); k.com('metal', () => { for (const x of [-3.4, 1.4]) { k.cilindro('#e0dccf', [x, 0, -2.2], .5, .9, .5, 32); k.anel('#3f8a4a', [x, .7, -2.2], .505, .02, [Math.PI / 2, 0, 0]); } }); k.haste([-.7, 0, -.5], IRA, 2.1, .65); k.em([2.1, 0, -.1], () => k.tanque(.95, '#6a7050'), Math.PI + .4); for (let i = 0; i < 4; i++) k.pessoa([1.2 + i * .62, 0, 1.1], { ...soldado(i, '#7a7450'), rot: -1.3 }); for (let i = 0; i < 9; i++) k.pessoa([-3.2 + (i % 5) * .6, 0, .5 + Math.floor(i / 5) * .6], { ...manto(i), chapeu: i % 2 ? 'boina' : undefined, tunica: false, saia: undefined, calca: '#4a4038', mao: i % 4 === 1 ? 'cartaz' : undefined, rot: 1.2 }); },
    },
    {
      trilho: '1979', quando: 'A revolução', onde: 'Avenida de Teerã', titulo: ['Muitos na rua,', 'um projeto no poder'], luz: 'noite', chao: 'cidade', fundo: 'oriente', som: ['multidao'],
      texto: 'Em 1979, a monarquia do xá dá lugar à República Islâmica. Grupos diversos fizeram a revolução; a consolidação do poder religioso não significa que todos queriam o mesmo. O país é teocracia e tem eleições: autoridades religiosas limitam quem compete e o que se decide.',
      gancho: 'E o átomo, quando entra?', camera: { ang: 6, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A multidão', em: [-1.4, 1.9, .4], nota: 'Estudantes, trabalhadores e religiosos: grupos com projetos distintos.' }, { t: 'O novo poder', em: [2.4, 2.4, -1], nota: 'Eleições existem, com limites definidos por autoridade religiosa.' }],
      cena: k => { k.palanque([2.4, 0, -1.2], 2, '#8a5a34', '#2f5a48'); for (let i = 0; i < 3; i++) k.pessoa([1.8 + i * .6, .42, -1.3], { cor: '#3a3430', calca: '#3a3430', tunica: true, barba: true, chapeu: 'turbante', pele: '#c98f66', braco: i === 1 ? 'alto' : undefined }); k.microfone([2.4, .42, -.95], .6); for (let i = 0; i < 24; i++) k.pessoa([-3.3 + (i % 8) * .62, 0, -.7 + Math.floor(i / 8) * .65], { ...(i % 3 === 1 ? { ...manto(1), saia: '#2f2c30', cor: '#2f2c30' } : i % 3 ? executivo(i) : lida(i)), chapeu: i % 3 === 1 ? 'lenco' : undefined, mao: i % 5 === 0 ? 'cartaz' : undefined, braco: i % 2 ? 'alto' : undefined, rot: 2 }); for (const x of [-3.4, 3.6]) k.poste([x, 0, -1.4], 1.8); k.foco = { em: [.6, 2.8, 1.2], forca: 14, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'A centrífuga', quando: '2015 e 2018', onde: 'Instalação nuclear', titulo: ['O fiscal conta', 'cada máquina'], luz: 'dia', chao: 'pedra', fundo: 'galpao', som: ['maquinas'],
      texto: 'O acordo de 2015 troca limites e verificação da AIEA por alívio de sanções. Em 2018, os Estados Unidos saem dele. O enriquecimento serve a usos diferentes, conforme material, nível e fim. Capacidade técnica, suspeita e arma comprovada são três afirmações distintas.',
      gancho: 'E em 2026?', camera: { ang: -6, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'As centrífugas', em: [-1.4, 2.1, -1], nota: 'O uso depende do material, do nível e da finalidade.' }, { t: 'O inspetor', em: [2, 1.8, .7], nota: 'A AIEA verifica limites. Dominar a técnica não prova ter a arma.' }],
      cena: k => { k.com('metal', () => { for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) { const x = -3.2 + i * .5, z = -2 + j * .75; k.cilindro('#c9d0d4', [x, .1, z], .13, 1.15, .13, 20); k.cilindro('#8a9297', [x, 1.25, z], .05, .12, .05, 10); k.cilindro('#5a6266', [x, 0, z], .16, .1, .16, 16); } for (let j = 0; j < 3; j++) k.viga('#a8b0b4', [-3.3, 1.36, -2 + j * .75], [1.4, 1.36, -2 + j * .75], .028); }); k.mesa([2.6, 0, -.3], 1.3, .6, { h: .55, papeis: 3 }); k.pessoa([2, 0, .4], { ...jaleco(1), mao: 'livro', rot: -2.4 }); k.pessoa([2.8, 0, .4], { ...jaleco(0), cor: '#6fa0c8', rot: Math.PI }); for (let i = 0; i < 3; i++) k.pessoa([-2.4 + i * 1.2, 0, .3], { ...jaleco(i + 2), rot: Math.PI }); k.haste([3.4, 0, -1.4], ONU, 1.9, .5); },
    },
    {
      trilho: 'Ormuz', quando: '28 de fevereiro de 2026', onde: 'Estreito de Ormuz', titulo: ['O ataque é lá,', 'o frete sobe aqui'], luz: 'guerra', chao: 'mar', fundo: 'nada', som: ['mar', 'vento'],
      texto: 'Em 28 de fevereiro de 2026, a ONU registra ataques dos Estados Unidos e de Israel ao Irã e ataques iranianos a países da região. Ormuz liga o Golfo ao oceano Índico: ameaça ali mexe com energia, frete e seguro. O efeito depende da duração e de haver outro caminho.',
      gancho: '', camera: { ang: -8, alt: 20, dist: 13.4, alvo: [0, .7, 0] },
      rotulos: [{ t: 'O petroleiro', em: [-.6, 1.7, .9], nota: 'Restrição ao trânsito pode afetar energia, fretes e seguros.' }, { t: 'O estreito', em: [2.8, 2.6, -2.6], nota: 'O documento da ONU tem data: não descreve sozinho a situação de hoje.' }],
      cena: k => { k.com('rocha', () => { for (const [x, z, r, h] of [[-4.6, -3.4, 1.6, 1.8], [-3, -4, 1.4, 1.3], [4.4, -3.4, 1.8, 2.3], [2.8, -4, 1.3, 1.6]] as const) k.montanha([x, -.1, z], r, h, false, '#a88a62'); }); k.em([-.6, .1, .9], () => petroleiro(k, 1.05)); k.em([2.6, .1, -.6], () => petroleiro(k, .7, '#5a3a34'), -.3); k.em([-2.6, .08, -1.2], () => k.encouracado(.6), .15); for (const x of [-3.4, -.8, 1.8]) k.em([x, .02, 2.4], () => { k.cilindro('#e0562e', [0, 0, 0], .11, .26, .08, 14); k.luzinha('#ffd27a', [0, .32, 0], .035); }); k.fumaca([3.9, 1.4, -4.2], '#3a3634', 1); },
    },
  ],
};

const ROTA = { oeste: -22, leste: 78, sul: -40, norte: 48, largura: 6.6 };
export const libanoIemen: Narrativa = {
  id: 'atu-libano-iemen', nome: 'Líbano e Iêmen', materia: 'atualidades',
  fecho: 'Hezbollah e houthis têm aliados em comum e histórias diferentes. Trate cada país por si, separe grupo armado de população civil e olhe o mapa: Mediterrâneo num caso, Bab el-Mandeb no outro.',
  atos: [
    {
      trilho: 'Os cargos', quando: '1975 a 1990 e depois', onde: 'Beirute', titulo: ['Cada fé,', 'uma cadeira'], luz: 'tarde', chao: 'pedra', fundo: 'gabinete', som: ['multidao'],
      texto: 'No Líbano, os cargos públicos são repartidos entre grupos religiosos. A regra busca acomodar todos, mas também mantém as mesmas elites. A guerra civil, de 1975 a 1990, e intervenções estrangeiras marcaram o país. A religião organiza, porém não explica sozinha dinheiro nem violência.',
      gancho: 'E quando o porto explode?', camera: { ang: 0, alt: 21, dist: 12.6, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A partilha', em: [0, 1.9, -.3], nota: 'Repartição confessional: acomoda grupos e reproduz elites.' }, { t: 'Do lado de fora', em: [2.8, 1.8, .8], nota: 'Quem não tem padrinho político também vive a crise.' }],
      cena: k => { k.com('madeira', () => k.bloco('#a87a52', [0, .004, -.1], [8.4, .02, 2.9])); k.mesa([0, 0, -.2], 3.8, .9, { h: .42, pano: '#5a3a34', papeis: 6 }); for (let i = 0; i < 5; i++) { const x = -1.5 + i * .75; k.cadeira([x, 0, -1], 0); k.pessoa([x, .02, -.78], { ...terno(i), esc: 1.15, chapeu: i === 1 ? 'turbante' : undefined, barba: i === 1 || i === 3, cor: ['#2f3440', '#3a3430', '#4a4038', '#2a2628', '#38464a'][i] }); k.bloco('#e8e2d2', [x, .46, .15], [.32, .12, .02]); } k.haste([-2.5, 0, -1.7], LIBANO, 2.1, .6); k.haste([2.5, 0, -1.7], LIBANO, 2.1, .6); for (let i = 0; i < 5; i++) k.pessoa([2 + (i % 3) * .6, 0, .6 + Math.floor(i / 3) * .5], { ...gente(i), rot: -2.3 }); k.foco = { em: [0, 3, .5], forca: 11, cor: '#ffdca8' }; },
    },
    {
      trilho: 'O porto', quando: '2020', onde: 'Porto de Beirute', titulo: ['O silo ficou', 'pela metade'], luz: 'inverno', chao: 'cidade', fundo: 'mar', som: ['vento', 'mar'],
      texto: 'Em 2020, a explosão no porto de Beirute atinge a cidade e agrava uma crise que já existia. Hezbollah é partido e força armada ao mesmo tempo, com vínculo com o Irã. Classificá-lo juridicamente depende do país e da data: não basta uma lista da ONU.',
      gancho: 'E do outro lado da Arábia?', camera: { ang: -8, alt: 19, dist: 13.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Os silos', em: [.8, 2.9, -1.6], nota: 'A explosão de 2020 agravou uma crise anterior a ela.' }, { t: 'A limpeza', em: [-2.2, 1.6, .7], nota: 'Civis não se confundem com grupos armados do território.' }],
      cena: k => { k.agua([0, .03, -3.2], 12, 2.4, true, '#4a6a78'); k.com('reboco', () => { for (let i = 0; i < 7; i++) k.cilindro('#d8d0be', [-1 + i * .56, 0, -1.7], .29, [.5, 1.1, 1.7, 2.3, 2.4, 2.2, 2.3][i], .29, 24); for (let i = 3; i < 7; i++) k.cilindro('#c8bfac', [-1 + i * .56, 0, -2.2], .29, 2.3, .29, 24); }); k.pedras(40, [-1.4, -.9], 1.5, '#a89c88'); k.com('metal', () => { for (let i = 0; i < 7; i++) k.viga('#6a5a50', [-2.6 + i * .4, 0, -1 + (i % 3) * .2], [-2.2 + i * .35, .5 + (i % 3) * .25, -1.3], .022); }); for (let i = 0; i < 8; i++) k.pessoa([-3.1 + i * .85, 0, .5 + (i % 2) * .5], { ...gente(i), mao: i % 3 === 0 ? 'enxada' : i % 3 === 1 ? 'saco' : undefined, rot: Math.PI + (i % 3 - 1) * .5 }); k.sacos(6, [2.8, .3], .45); },
    },
    {
      trilho: 'O Iêmen', quando: 'Guerra e fome', onde: 'Cidade iemenita', titulo: ['A torre de barro', 'e a fila da água'], luz: 'tarde', chao: 'areia', fundo: 'serra', som: ['vento'],
      texto: 'Os houthis vêm do contexto zaidita do norte e disputam o poder com outros atores do país. Apoio externo interfere, mas a guerra não se resume a Irã contra Arábia Saudita. Quando a rede de água e os serviços são destruídos, crescem a fome e as doenças.',
      gancho: 'E o que isso faz com um navio?', camera: { ang: 8, alt: 19, dist: 13, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A cidade', em: [1.6, 3.35, -1.7], nota: 'O conflito tem atores locais, além dos apoios de fora.' }, { t: 'A água', em: [-1.6, 1.6, .6], nota: 'Sem saneamento, a insegurança alimentar e as doenças aumentam.' }],
      cena: k => { for (const [x, z, h, w] of [[.4, -2, 2.1, .9], [1.6, -2.3, 2.6, 1], [2.8, -1.9, 1.9, .9], [-2.6, -2.1, 1.7, .9]] as const) k.em([x, 0, z], () => { k.com('tijolo', () => k.bloco('#b07a4e', [0, 0, 0], [w, h, .8])); for (let j = 0; j < h / .42 - 1; j++) { k.bloco('#f0e8d8', [0, .38 + j * .42, .4], [w + .02, .035, .03]); for (const s of [-.26, 0, .26]) { k.bloco('#f0e8d8', [s, .48 + j * .42, .405], [.17, .24, .02]); k.bloco('#3a3430', [s, .5 + j * .42, .412], [.1, .17, .02]); } } }); k.em([-2, 0, -.5], () => { k.com('metal', () => { k.cilindro('#3f6c94', [0, .3, 0], .42, .7, .42, 28); for (const a of [-.3, .3]) for (const b of [-.25, .25]) k.viga('#5a5e60', [a, 0, b], [a, .32, b], .03); k.viga('#c9ced0', [0, .38, .4], [0, .34, .56], .025); }); }); for (let i = 0; i < 8; i++) { k.pessoa([-1.3 + i * .52, 0, .5 + (i % 2) * .12], { ...manto(i), rot: -1.4, esc: i % 3 === 2 ? .7 : 1 }); if (i % 2 === 0) k.jarro([-1.15 + i * .52, 0, .85], .6, i % 4 ? '#e3b83a' : '#3f6c94'); } k.pedras(14, [-3, .8], 1, '#b8a07a'); },
    },
    {
      trilho: 'O desvio', quando: 'Mar Vermelho', onde: 'De Ásia a Europa', titulo: ['Em vez de Suez,', 'a África inteira'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['mar'],
      texto: 'Bab el-Mandeb liga o mar Vermelho ao golfo de Áden. Ataques a navios fazem as empresas evitarem essa passagem e Suez: a rota contorna a África. São mais dias, mais custo e mais emissões. Não confunda com Ormuz, que fica na saída do Golfo Pérsico.',
      gancho: '', camera: { ang: 0, alt: 52, dist: 14.4, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Bab el-Mandeb', em: noMapa(ROTA, 43.3, 12.6), nota: 'Passagem entre o mar Vermelho e o golfo de Áden, junto ao Iêmen.' }, { t: 'O desvio', em: noMapa(ROTA, 8, -30), nota: 'Contornar a África aumenta distância, custo e emissões.' }, { t: 'Líbano', em: noMapa(ROTA, 35.8, 34), nota: 'Fica no Mediterrâneo, longe desse estreito.' }],
      cena: k => { k.mapa({ ...ROTA, destaque: [{ paises: ['Yemen'], cor: '#c9632e', alto: .26 }, { paises: ['Lebanon'], cor: '#c9412c', alto: .3 }] }); k.fluxo('#d8f0ff', [[74, 10], [58, 11], [48, 12.6], [43.3, 12.6], [38, 20], [33, 29], [31, 33], [16, 36], [0, 37], [-9, 37]].map(([l, t]) => k.geo(l, t, .4)), { n: 5, r: .04, laco: 11, brilho: true }); k.fluxo('#ffc06a', [[74, 8], [58, -8], [44, -28], [28, -37], [16, -36], [6, -20], [-10, 0], [-20, 15], [-17, 30], [-11, 38]].map(([l, t]) => k.geo(l, t, .34)), { n: 11, r: .06, laco: 14, brilho: true }); },
    },
  ],
};

export const palestinaIsrael: Narrativa = {
  id: 'atu-palestina-israel', nome: 'Palestina e Israel', materia: 'atualidades',
  fecho: 'Civil é civil dos dois lados. Dê nome ao ator certo, data ao acontecimento e órgão à decisão: governo não é povo, grupo armado não é povo, e parecer não é condenação.',
  atos: [
    {
      trilho: '1948 e 1967', quando: 'Duas datas', onde: 'Estrada entre aldeias', titulo: ['Uma guerra desloca,', 'outra ocupa'], luz: 'tarde', chao: 'areia', fundo: 'colinas', som: ['vento'],
      texto: 'A criação de Israel e a guerra de 1948 provocam o deslocamento de palestinos, a Nakba. A guerra de 1967 amplia a ocupação israelense de territórios palestinos. Gaza, Cisjordânia e Jerusalém Oriental têm situações diferentes, e um bom mapa mostra essa diferença.',
      gancho: 'E o que aconteceu em 2023?', camera: { ang: -8, alt: 19, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A Nakba', em: [-1.6, 1.7, .8], nota: 'Deslocamento de palestinos ligado à guerra de 1948.' }, { t: 'A ocupação', em: [2.4, 2.4, -.8], nota: 'Ampliada em 1967 sobre territórios palestinos.' }],
      cena: k => { for (const [x, z, r] of [[-2.8, -1.8, .3], [-1.4, -2.3, .1]] as const) k.casa([x, 0, z], { esc: 1.1, parede: '#d9c496', rustica: true, rot: r }); for (let i = 0; i < 3; i++) familia(k, -3 + i * 1.2, .5 + (i % 2) * .4, i * 2 + 1, manto); k.com('reboco', () => { for (let i = 0; i < 6; i++) k.bloco('#b9b4aa', [1.15, 0, -2.6 + i * .42], [.1, 1, .4]); }); k.guarita([2.5, 0, -1.1], 1.7, 0); for (let i = 0; i < 2; i++) k.pessoa([2 + i * 1, 0, -.1], { ...soldado(i, '#7a7a56'), rot: -1.2 }); for (const [x, z] of [[-3.6, -.6], [.2, -2.5], [3.6, .9], [3.5, -2.3]] as const) k.oliveira([x, 0, z], .9); k.pedras(18, [1.8, .6], 1.6, '#b8a07a'); },
    },
    {
      trilho: '7 de outubro', quando: '2023', onde: 'Uma mesa em Israel', titulo: ['As cadeiras', 'que ficaram vazias'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['vento'],
      texto: 'Em 7 de outubro de 2023, o Hamas ataca Israel, mata civis e leva reféns. Nenhuma causa política justifica atacar civis de propósito ou tomar reféns. O Hamas surgiu em 1987, na primeira Intifada, e não representa automaticamente todos os palestinos.',
      gancho: 'E em Gaza, depois disso?', camera: { ang: 0, alt: 20, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Os ausentes', em: [0, 1.9, -.3], nota: 'Ataque deliberado a civis e tomada de reféns não se justificam.' }, { t: 'As famílias', em: [-2.7, 1.8, .7], nota: 'A população civil não é parte armada do conflito.' }],
      cena: k => { k.mesa([0, 0, 0], 4.5, .9, { h: .55, pano: '#f0ece0' }); for (let i = 0; i < 8; i++) { const x = -2.1 + i * .6; k.cadeira([x, 0, -.75], 0); k.cilindro('#e8e4d8', [x, .57, -.2], .13, .015, .13, 20); } for (let i = 0; i < 5; i++) vela(k, -1.8 + i * .9, .57, .15); for (let i = 0; i < 4; i++) k.pessoa([-3.05 + (i % 2) * .45, 0, .3 + Math.floor(i / 2) * .6], { ...gente(i), rot: 1.4 }); for (let i = 0; i < 3; i++) k.pessoa([2.65 + (i % 2) * .4, 0, .3 + i * .3], { ...gente(i + 4), rot: -1.4 }); for (const x of [-3, 3]) k.oliveira([x, 0, -1.7], 1.1); k.foco = { em: [0, 1.8, 1], forca: 10, cor: '#ffc880' }; },
    },
    {
      trilho: 'Gaza', quando: 'Depois de outubro', onde: 'Faixa de Gaza', titulo: ['A casa caiu.', 'A fila é por água'], luz: 'tarde', chao: 'areia', fundo: 'devastado', som: ['vento'],
      texto: 'A ofensiva israelense em Gaza que se segue também tem de respeitar a proteção de civis. Governo de Israel, Hamas, Autoridade Palestina, população e mediadores são atores diferentes, e não dois blocos. Responsabilizar um povo inteiro pelo ato de um governo ou grupo é erro.',
      gancho: 'Quem julga?', camera: { ang: -8, alt: 20, dist: 13.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A destruição', em: [-2.4, 2.5, -1.6], nota: 'A proteção de civis vale também para operações militares.' }, { t: 'Os civis', em: [1.2, 1.7, .7], nota: 'Contagem de vítimas exige data, fonte e método.' }],
      cena: k => { ruina(k, -2.6, -1.8, 1.15, .2); ruina(k, -.2, -2.5, 1, -.2); ruina(k, 3, -2.3, .95, -.4); k.pedras(46, [-1.6, -.7], 2.2, '#a89c88'); abrigo(k, 1.9, -.9, -.1); abrigo(k, 3.3, -.5, -.3); for (let i = 0; i < 8; i++) { k.pessoa([-1 + i * .52, 0, .55 + (i % 2) * .14], { ...manto(i), rot: 1.4, esc: i % 3 === 2 ? .7 : 1 }); if (i % 2) k.jarro([-1.1 + i * .52, 0, .95], .55, i % 4 === 1 ? '#e3b83a' : '#3f6c94'); } k.em([3.3, 0, .8], () => k.com('metal', () => { k.cilindro('#e8e6de', [0, .25, 0], .32, .6, .32, 24); k.viga('#8a9094', [-.3, .32, 0], [-.42, .28, 0], .02); k.bloco('#6a6e70', [0, 0, 0], [.6, .25, .6]); })); k.pessoa([-2.9, 0, .5], { ...manto(1), rot: 2.6 }); k.pessoa([-2.5, 0, .7], { ...manto(5), rot: 2.6, esc: .7 }); },
    },
    {
      trilho: 'Haia', quando: '19 de julho de 2024', onde: 'Corte Internacional', titulo: ['Dois tribunais,', 'duas perguntas'], luz: 'dia', chao: 'pedra', fundo: 'gabinete', som: ['multidao'],
      texto: 'A CIJ trata de Estados e dá pareceres; o de 19 de julho de 2024 examina as práticas de Israel no território ocupado. O TPI apura culpa de indivíduos. Mandado não é condenação. E genocídio exige requisitos próprios, como a intenção específica: não sai só da contagem de mortos.',
      gancho: '', camera: { ang: 0, alt: 20, dist: 12.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A Corte', em: [0, 2.3, -1.4], nota: 'CIJ: controvérsia entre Estados e parecer consultivo.' }, { t: 'O processo', em: [2.5, 1.7, .6], nota: 'TPI: responsabilidade penal de pessoas, dentro da competência dele.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#6a4630', [0, 0, -1.5], [5.6, .3, 1.1]); k.bloco('#7a5236', [0, .3, -1.1], [5.6, .5, .14]); k.bloco('#8a6040', [0, .8, -1.12], [5.7, .05, .3]); }); for (let i = 0; i < 9; i++) k.pessoa([-2.4 + i * .6, .55, -1.5], { ...gente(i), saia: undefined, cor: '#22201f', calca: '#22201f', tunica: true, esc: 1.05 }); for (const s of [-1, 1]) { k.mesa([s * 1.9, 0, .4], 1.6, .55, { papeis: 4 }); for (let i = 0; i < 2; i++) { k.cadeira([s * 1.9 - .35 + i * .7, 0, .95], Math.PI); k.pessoa([s * 1.9 - .35 + i * .7, 0, .95], { ...terno(i + s + 1), sentada: true, rot: Math.PI }); } } k.balanca([0, 0, .1], 0, .5); k.haste([-3.2, 0, -1.6], ONU, 2.2, .55); k.haste([3.2, 0, -1.6], ONU, 2.2, .55); k.foco = { em: [0, 3.2, .2], forca: 12, cor: '#ffeccc' }; },
    },
  ],
};
