// Unifesp 2023, 2º dia (UFSP2201): as 20 discursivas do caderno oficial, com
// respostas-modelo escritas e calculadas do zero.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2023/2dia/unifesp2023_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2023/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2023, sourceUrl: SRC } as const;

export const unifesp2023Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2023_q01', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Fusão de células: bicamada, fluidez e receptores',
    prompt: 'Em um experimento, pesquisadores marcaram radioativamente as proteínas da membrana plasmática de uma célula humana e de uma célula de camundongo com dois radioisótopos diferentes e, em seguida, fundiram as duas células, originando uma célula híbrida. Utilizando um microscópio, observou-se que as proteínas marcadas radioativamente distribuíram-se de forma aleatória na bicamada da membrana plasmática da célula híbrida. (www.innoverensvt.com. Adaptado.)',
    figures: fig(1, 'Célula humana e célula de camundongo com proteínas marcadas, a fusão entre elas e a célula híbrida com as proteínas misturadas'),
    subItems: [
      { letter: 'a', prompt: 'Qual a composição química da bicamada da membrana plasmática em que as proteínas estão localizadas? Cite a principal característica das substâncias químicas presentes na membrana plasmática que permite a retenção de água no interior da célula.' },
      { letter: 'b', prompt: 'Na célula híbrida originada no experimento, que propriedade da membrana plasmática permitiu a distribuição aleatória das proteínas marcadas radioativamente? Cite a função das proteínas colinérgicas encontradas na membrana plasmática de um dendrito neuronal do sistema nervoso parassimpático humano.' },
    ],
    modelAnswer: [
      'Item a: a bicamada é formada por fosfolipídios. As caudas de ácidos graxos são hidrofóbicas (apolares) e formam, no interior da bicamada, uma barreira que dificulta a saída da água e de solutos polares.',
      'Item b: a fluidez: no modelo do mosaico fluido, fosfolipídios e proteínas se deslocam lateralmente, e por isso as proteínas das duas células se misturaram. As proteínas colinérgicas são receptores: ligam-se à acetilcolina liberada na sinapse e desencadeiam a resposta do neurônio, com a passagem do impulso nervoso.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q02', topicId: 'bio_botanica', subject: 'Biologia',
    topic: 'Pneumatóforos do mangue: oxigênio, nitrogênio e osmose',
    prompt: 'Analise a imagem de raízes do tipo pneumatóforos encontradas em plantas do gênero Avicennia sp. (www.floraofqatar.com)',
    figures: fig(2, 'Fotografia de manguezal com muitas raízes finas que saem verticalmente do solo lodoso'),
    subItems: [
      { letter: 'a', prompt: 'Cite a característica do solo que selecionou a sobrevivência de plantas com esse tipo de raiz. Qual a vantagem desse tipo de raiz para as plantas do gênero Avicennia sp?' },
      { letter: 'b', prompt: 'As raízes do tipo pneumatóforos das plantas do gênero Avicennia sp não conseguem fixar o gás nitrogênio do ar como as raízes das leguminosas o fazem. Por que as raízes do tipo pneumatóforos não fixam o gás nitrogênio? Como deve estar a concentração de sais no vacúolo das células radiculares para que a planta Avicennia sp possa absorver água do ambiente em que vive?' },
    ],
    modelAnswer: [
      'Item a: o solo do manguezal é alagado, lodoso e pobre em gás oxigênio. Os pneumatóforos crescem para fora do solo e captam O₂ diretamente do ar, garantindo a respiração celular das raízes.',
      'Item b: quem fixa o N₂ são bactérias (como as do gênero Rhizobium) que vivem em nódulos nas raízes das leguminosas; os pneumatóforos não têm essa associação. A concentração de sais no vacúolo deve ser maior que a do ambiente salobro: com o interior hipertônico, a água entra por osmose.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q03', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Gel anticoncepcional masculino: FSH, LH e transporte hormonal',
    prompt: 'Um estudo liderado por pesquisadores dos Institutos Nacionais de Saúde dos Estados Unidos aponta para a criação de um gel anticoncepcional masculino. O produto é chamado de NES/T e, caso chegue ao mercado, deve ser aplicado na pele das costas e dos ombros do homem. Esse gel contém o composto progestina, derivado do hormônio progesterona, e testosterona. O papel da progestina é suprimir a produção de espermatozoides e o da testosterona é repor o hormônio produzido pelo corpo do homem, evitando a baixa de libido e a perda muscular causada pelo composto feminino. (Natalia Cuminale. “Agora é a vez dele”. Veja, 19.12.2018. Adaptado.) Nos gráficos, X é o valor de referência antes da aplicação do gel. No gráfico 1, o FSH sobe e o LH cai de X até um valor baixo. No gráfico 2, FSH e LH permanecem baixos, bem abaixo de X. No gráfico 3, o FSH cai de X e fica baixo, e o LH sobe até X e se mantém.',
    figures: fig(3, 'Três gráficos da concentração de FSH e LH em seis semanas: no 1, FSH sobe e LH cai; no 2, ambos baixos; no 3, FSH baixo e LH no valor de referência'),
    subItems: [
      { letter: 'a', prompt: 'Após a aplicação do gel anticoncepcional na pele do homem, qual sistema do corpo humano transportará a progestina e a testosterona até o órgão-alvo desses hormônios? Que lipídio esteroide é o precursor da testosterona?' },
      { letter: 'b', prompt: 'Em um experimento médico, 10 homens saudáveis utilizaram corretamente o gel anticoncepcional por 6 semanas. Após esse período, seus hormônios FSH (folículo estimulante) e LH (luteinizante) foram analisados para verificar a eficácia do produto, e os resultados desse experimento geraram um gráfico quantitativo, no qual X representa um valor de referência antes da aplicação do gel. Dos gráficos a seguir, qual representa o efeito anticoncepcional esperado? Justifique sua resposta com base na ação dos hormônios indicados nos gráficos.' },
    ],
    modelAnswer: [
      'Item a: o sistema cardiovascular (circulatório): os hormônios são absorvidos pela pele e levados pelo sangue. O precursor da testosterona é o colesterol.',
      'Item b: o gráfico 2. A progestina e a testosterona do gel inibem, por retroalimentação negativa, a liberação de FSH e LH pela hipófise, e os dois ficam abaixo do valor de referência. O FSH estimula a produção de espermatozoides nos túbulos seminíferos, e o LH estimula as células intersticiais (de Leydig) a produzir testosterona, também necessária à espermatogênese. Com os dois baixos, a produção de espermatozoides cai.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q04', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Parentesco de Leonardo da Vinci: cromossomo Y e DNA mitocondrial',
    prompt: 'Leonardo da Vinci não se casou nem teve filhos. Ele teve 22 meios-irmãos. Os historiadores italianos Alessandro Vezzosi e Agnese Sabato encontraram 14 pessoas vivas que têm parentesco com da Vinci. O objetivo dos historiadores era encontrar parentes do sexo masculino que possuíam o mesmo cromossomo sexual. Esse cromossomo foi passado pelo pai aos filhos e permaneceu praticamente inalterado por 25 gerações. Em 2016, cientistas já haviam identificado 35 parentes vivos de Leonardo da Vinci, mas a maior parte deles estava vinculada à linhagem materna. Os pesquisadores pretendem reconstruir o genoma do artista e explorar as relações entre o genoma da família e algumas características de da Vinci, como o fato de ele ser canhoto. (https://super.abril.com.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Cite o cromossomo sexual que os pesquisadores pretendem identificar nos parentes do sexo masculino de Leonardo da Vinci. Qual a quantidade de cromossomos nucleares que compõem o genoma de Leonardo da Vinci?' },
      { letter: 'b', prompt: 'Que material genético extranuclear deve ser utilizado para a análise de parentesco por meio da linhagem materna? Considere que a habilidade de escrever com a mão esquerda seja determinada por um par de alelos autossômicos recessivos e que os pais de Leonardo da Vinci eram destros. Caso os pais de Leonardo da Vinci viessem a ter mais dois descendentes, qual a probabilidade de eles gerarem uma menina canhota e outra menina destra?' },
    ],
    modelAnswer: [
      'Item a: o cromossomo Y, que passa de pai para filho. São 46 cromossomos nucleares nas células somáticas: 44 autossomos e os sexuais X e Y.',
      'Item b: o DNA mitocondrial, herdado da mãe pelo citoplasma do óvulo. Leonardo era canhoto (aa) e os pais, destros: ambos são Aa. Menina canhota: 1/2 × 1/4 = 1/8. Menina destra: 1/2 × 3/4 = 3/8. Como a canhota pode ser a primeira ou a segunda: 2 × 1/8 × 3/8 = 3/32.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q05', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Paulistinha transgênico: competição, nível trófico e transgene',
    prompt: 'O zebrafish (Danio rerio), espécie de peixe ornamental de água doce originária da Ásia, é conhecido no Brasil como paulistinha. Uma versão transgênica desse peixe é dotada de genes de anêmonas e de medusas que o tornam fluorescente nas cores verde, vermelha, laranja e azul. Embora a importação do peixe paulistinha transgênico esteja proibida no Brasil desde 2008, ele pode ser encontrado em aquários particulares e, segundo um estudo recente, até em riachos nacionais. Pesquisadores encontraram mais de uma centena de exemplares desses peixes transgênicos em afluentes mineiros da bacia do rio Paraíba do Sul, cuja presença é preocupante pois pode afetar os peixes nativos. Na região mineira, os peixes paulistinhas transgênicos alimentam-se de insetos aquáticos e zooplâncton e não possuem predadores naturais. (Meghie Rodrigues. Pesquisa Fapesp, abril 2022. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Que efeito ecológico a alimentação dos peixes paulistinhas transgênicos causará sobre as populações de peixes nativos dos afluentes do rio Paraíba do Sul? Qual será o nível trófico ocupado por um peixe paulistinha transgênico que se alimente de insetos que ingeriram zooplânctons herbívoros?' },
      { letter: 'b', prompt: 'Suponha que, para desenvolver um peixe paulistinha transgênico, os cientistas inseriram um DNA codificante em um zigoto que tenha se desenvolvido sem mutações. Por que o DNA codificante é o material prioritário para se produzir a fluorescência em um organismo transgênico? Qual a porcentagem de células somáticas nucleadas no corpo de um peixe paulistinha transgênico em que seria encontrado o DNA exógeno que gera a fluorescência?' },
    ],
    modelAnswer: [
      'Item a: competição interespecífica por alimento: sem predadores, a população do paulistinha cresce, consome insetos e zooplâncton e pode reduzir as populações nativas que comem o mesmo. Fitoplâncton (1º nível) → zooplâncton herbívoro (2º) → inseto (3º) → paulistinha: 4º nível trófico, consumidor terciário.',
      'Item b: o DNA codificante contém a informação que é transcrita em RNAm e traduzida em proteína: é a proteína fluorescente que dá a cor. Em 100% das células somáticas nucleadas, porque todas descendem do zigoto por mitose e recebem cópias do mesmo DNA.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q06', topicId: 'qui_polaridade_geometria', subject: 'Química',
    topic: 'Atmosfera de Marte: Lewis, geometria e estados do CO₂',
    prompt: 'A atmosfera de Marte é formada por: CO₂ – 95,32%; N₂ – 2,7%; Ar – 1,6%; O₂ – 0,13%; CO – 0,08%. Durante o inverno marciano, os polos entram em um período de escuridão contínua, o que resfria a superfície de tal forma que 25% do CO₂ atmosférico transformam-se em dióxido de carbono sólido (gelo seco), formando uma capa de gelo nos polos. Quando os polos são expostos novamente à luz solar, durante o verão marciano, o CO₂ congelado sublima, voltando à atmosfera. Esse processo leva a uma grande variação da pressão e da composição atmosférica ao redor dos polos marcianos. (Sergio Pilling et al. www1.univap.br. Adaptado.) Números atômicos: C = 6; O = 8.',
    subItems: [
      { letter: 'a', prompt: 'Escreva a estrutura de Lewis (fórmula por pontos) do principal componente da atmosfera de Marte e informe sua geometria molecular.' },
      { letter: 'b', prompt: 'Representando cada molécula de CO₂ pelo símbolo ●, e utilizando 9 moléculas de CO₂, faça dois desenhos que representem a organização dessas moléculas de CO₂ nos polos de Marte em duas situações distintas: uma durante o verão (estado gasoso) e outra durante o inverno (estado sólido). Se responder por texto, descreva os dois desenhos.' },
    ],
    modelAnswer: [
      'Item a: o principal componente é o CO₂. O carbono, no centro, compartilha dois pares de elétrons com cada oxigênio, e cada oxigênio tem ainda dois pares não ligantes: :Ö::C::Ö:. Sem pares não ligantes no carbono, a geometria é linear.',
      'Item b: verão (gás): 9 bolinhas afastadas umas das outras, em posições desordenadas, ocupando todo o espaço. Inverno (sólido): as mesmas 9 bolinhas próximas e em arranjo regular, por exemplo 3 linhas de 3. O número de moléculas não muda: a sublimação é mudança de estado, não reação.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2023_q07', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Etilenoglicol a partir de óxido de etileno: rendimento',
    prompt: 'O monoetilenoglicol (massa molar = 62 g/mol), também conhecido como MEG ou simplesmente etilenoglicol, é amplamente utilizado como anticongelante automotivo e é obtido pela reação entre óxido de etileno (massa molar = 44 g/mol) e água, conforme a equação mostrada na figura, em que 1 mol de óxido de etileno e 1 mol de água formam 1 mol de monoetilenoglicol.',
    figures: fig(7, 'Equação em fórmulas de linha: óxido de etileno mais água forma monoetilenoglicol'),
    subItems: [
      { letter: 'a', prompt: 'Escreva a fórmula estrutural plana do monoetilenoglicol e identifique a sua função orgânica.' },
      { letter: 'b', prompt: 'Calcule a massa de óxido de etileno, em kg, necessária para produzir 620 kg de monoetilenoglicol, considerando que a água está em excesso e que o rendimento da reação é de 90%.' },
    ],
    modelAnswer: [
      'Item a: HO–CH₂–CH₂–OH, com todas as ligações mostradas na fórmula plana (cada carbono ligado a dois H, a um O e ao outro C). Função álcool: um diálcool, com uma hidroxila em cada carbono saturado.',
      'Item b: proporção 1:1, ou 44 g de óxido para 62 g de MEG. Com rendimento total: 620 × 44/62 = 440 kg. Com 90%: 440/0,90 ≈ 489 kg.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2023_q08', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Bário em efluentes: concentração e Kps',
    prompt: 'De acordo com a resolução 430/2011 do Conselho Nacional do Meio Ambiente (CONAMA), o valor máximo (VM) da concentração de íons bário em efluentes é de 5,0 mg/L. Um meio de remover íons Ba²⁺ desses efluentes é precipitá-los sob a forma de sulfato de bário (BaSO₄), cujo produto de solubilidade (Kps) a 25 ºC é igual a 1 × 10⁻¹⁰. Massa molar do Ba = 137 g/mol.',
    subItems: [
      { letter: 'a', prompt: 'Expresse o VM da concentração de íons bário em g/L e em mol/L.' },
      { letter: 'b', prompt: 'Escreva a expressão da constante do produto de solubilidade do sulfato de bário e calcule a concentração, em mol/L, de íons de bário em uma solução aquosa saturada de sulfato de bário.' },
    ],
    modelAnswer: [
      'Item a: 5,0 mg/L = 5,0 × 10⁻³ g/L. Em mol/L: 5,0 × 10⁻³/137 ≈ 3,6 × 10⁻⁵ mol/L.',
      'Item b: BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq); Kps = [Ba²⁺]·[SO₄²⁻]. Na solução saturada as duas concentrações são iguais: x² = 1 × 10⁻¹⁰ e [Ba²⁺] = 1 × 10⁻⁵ mol/L, abaixo do valor máximo.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2023_q09', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Pilha de cobre e prata: polo negativo e novo padrão',
    prompt: 'Considere a célula eletroquímica ilustrada: um eletrodo de Cu(s) em solução de Cu²⁺(aq) 1,0 mol/L e um eletrodo de Ag(s) em solução de Ag⁺(aq) 1,0 mol/L, ligados por uma ponte salina e por um condutor externo, em que se mede 0,46 V. Potenciais-padrão de redução: H⁺(aq) + e⁻ → ½ H₂(g), 0,00 V; Cu²⁺(aq) + 2 e⁻ → Cu(s), 0,34 V; Ag⁺(aq) + e⁻ → Ag(s), 0,80 V.',
    figures: fig(9, 'Célula eletroquímica de cobre e prata com 0,46 V no condutor externo e tabela de potenciais de redução'),
    subItems: [
      { letter: 'a', prompt: 'Escreva a semirreação que ocorre no polo negativo dessa célula eletroquímica e determine o sentido do fluxo de elétrons pelo condutor externo.' },
      { letter: 'b', prompt: 'Suponha que, por alguma razão, a comunidade científica resolvesse estabelecer um novo padrão para a tabela de potenciais-padrão de eletrodo (redução), escolhendo-se como referência a semirreação Ag⁺(aq) + e⁻ → Ag(s) e atribuindo-se a ela o valor de 0,00 V. Nessa nova tabela, qual seria o potencial-padrão associado à semirreação Cu²⁺(aq) + 2 e⁻ → Cu(s)? A tensão elétrica da célula eletroquímica ilustrada seria modificada? Justifique sua resposta por meio de cálculo.' },
    ],
    modelAnswer: [
      'Item a: o cobre tem o menor potencial de redução, então oxida e é o polo negativo (ânodo): Cu(s) → Cu²⁺(aq) + 2 e⁻. Os elétrons vão do eletrodo de cobre para o de prata pelo condutor externo.',
      'Item b: todos os valores baixam 0,80 V: o do cobre passa a 0,34 – 0,80 = –0,46 V. A tensão não muda, porque é uma diferença: antes, 0,80 – 0,34 = 0,46 V; depois, 0,00 – (–0,46) = 0,46 V.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q10', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Curcumina: funções orgânicas e indicador ácido-base',
    prompt: 'A cúrcuma (açafrão-da-terra) é um condimento de cor amarela, que possui propriedades antioxidante, antifúngica e outras. Essas propriedades, inclusive sua cor, estão relacionadas ao seu principal componente, a curcumina, que existe na forma de três estruturas isômeras em equilíbrio (1a, 1b e 1c), com predomínio da estrutura 1a. (Drielly E.T.B. de Oliveira et al. “Curcumina como indicador natural de pH: uma abordagem teórico-experimental para o ensino de Química”. Química Nova, vol. 44, 2021.) A curcumina também funciona como um indicador ácido-base, apresentando cor amarela predominante em meio ácido e em meio neutro, e cor vermelha predominante em meio básico.',
    figures: fig(10, 'Fórmulas estruturais 1a, 1b e 1c da curcumina, com anéis que trazem grupos OH e OCH₃'),
    subItems: [
      { letter: 'a', prompt: 'Identifique as duas funções orgânicas oxigenadas ligadas a anéis benzênicos, presentes nas três estruturas da curcumina (1a, 1b e 1c).' },
      { letter: 'b', prompt: 'Considere soluções aquosas das substâncias: CaO; NaCl; NH₄Cl; Na₂CO₃. A curcumina deverá apresentar cor amarela em duas dessas soluções. Identifique essas soluções.' },
    ],
    modelAnswer: [
      'Item a: fenol (–OH ligado diretamente ao anel benzênico) e éter (o grupo metóxi, –OCH₃, ligado ao anel).',
      'Item b: NaCl e NH₄Cl. NaCl vem de ácido e base fortes: solução neutra. NH₄Cl vem de base fraca e ácido forte: o NH₄⁺ sofre hidrólise e libera H⁺, solução ácida. CaO é óxido básico (forma Ca(OH)₂) e o CO₃²⁻ do Na₂CO₃ sofre hidrólise e produz OH⁻: nessas duas a cor é vermelha.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2023_q11', topicId: 'fis_energia', subject: 'Física',
    topic: 'Bola chutada na encosta: energia e lançamento oblíquo',
    prompt: 'Uma bola de 0,4 kg é chutada com velocidade inicial V₀ = 20 m/s do ponto A, na encosta de um morro, e, depois de descrever um arco de parábola no ar, toca novamente a encosta desse morro no ponto C, que está verticalmente 15 m abaixo do ponto A. No percurso do ponto A ao ponto C, a bola atinge o ponto B, ponto mais alto de sua trajetória, conforme mostra a figura. Sabendo que, no momento do chute, a velocidade inicial da bola está inclinada de 30º com a horizontal, desprezando a resistência do ar e adotando g = 10 m/s², calcule:',
    figures: fig(11, 'Bola lançada do ponto A a 30º com a horizontal, altura máxima em B e queda em C, 15 m abaixo de A'),
    subItems: [
      { letter: 'a', prompt: 'a energia cinética da bola, em joules, imediatamente após o chute e imediatamente antes de tocar o solo, no ponto C.' },
      { letter: 'b', prompt: 'a distância vertical h, em metros, entre o ponto A e o ponto B. Em seguida, calcule o tempo, em segundos, para que a bola vá do ponto A ao ponto C.' },
    ],
    modelAnswer: [
      'Item a: em A: Ec = 0,4 × 20²/2 = 80 J. A energia mecânica se conserva, e a bola desce 15 m: Ec(C) = 80 + 0,4 × 10 × 15 = 80 + 60 = 140 J.',
      'Item b: V₀y = 20·sen 30º = 10 m/s. No ponto mais alto Vy = 0: h = 10²/(2 × 10) = 5 m. Com o eixo para cima e origem em A: –15 = 10t – 5t², ou t² – 2t – 3 = 0. A raiz positiva é t = 3 s.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q12', topicId: 'fis_termodinamica_gases', subject: 'Física',
    topic: 'Ciclo de gás monoatômico: trabalho e pressão',
    prompt: 'Um gás monoatômico ideal está confinado em um recipiente e sofre a transformação cíclica ABCA indicada no diagrama P × V, em que BC é uma transformação isotérmica. No diagrama: A tem volume 3 × 10⁻³ m³ e pressão 2 × 10⁵ N/m²; B tem volume 3 × 10⁻³ m³ e pressão P_B; C tem volume 9 × 10⁻³ m³ e pressão 2 × 10⁵ N/m². Sabendo que a temperatura do gás no estado A é 300 K e adotando, para a constante universal dos gases ideais, o valor 8 J/(mol·K), calcule:',
    figures: fig(12, 'Diagrama P × V do ciclo ABCA: AB a volume constante, BC isotérmica e CA a pressão constante'),
    subItems: [
      { letter: 'a', prompt: 'o trabalho, em joules, realizado pelas forças que o gás exerce sobre as paredes do recipiente na transformação AB e na transformação CA.' },
      { letter: 'b', prompt: 'o número de mols de gás existente dentro do recipiente e a pressão, em N/m², exercida pelo gás no estado B.' },
    ],
    modelAnswer: [
      'Item a: em AB o volume não varia: trabalho 0. Em CA a pressão é constante: W = P·ΔV = 2 × 10⁵ × (3 – 9) × 10⁻³ = –1.200 J (o gás é comprimido).',
      'Item b: em A: n = PV/(RT) = 2 × 10⁵ × 3 × 10⁻³/(8 × 300) = 0,25 mol. BC é isotérmica: P_B × 3 × 10⁻³ = 2 × 10⁵ × 9 × 10⁻³, logo P_B = 6 × 10⁵ N/m².',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q13', topicId: 'fis_estatica', subject: 'Física',
    topic: 'Tábua sobre o tanque: momento, refração e espelho plano',
    prompt: 'Uma pessoa de 70 kg está em repouso na extremidade de uma tábua rígida de massa desprezível, mantida em equilíbrio na direção horizontal e presa na borda de um tanque contendo água. Dessa posição, a pessoa consegue ver a imagem de um peixe parado dentro do tanque. Na figura, está representado um raio de luz proveniente do peixe, que atinge o olho dessa pessoa: ele chega à superfície com ângulo θ com a normal e sai para o ar a 45º com ela. O pino P está a 0,6 m da borda do tanque, e a pessoa, a 1,2 m da borda, do outro lado. A tábua está 0,6 m acima da superfície da água.',
    figures: fig(13, 'Pessoa na ponta de uma tábua sobre um tanque, com pino P, distâncias de 0,6 m e 1,2 m e raio de luz que vem do peixe'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que a tábua é presa à borda do tanque por um único pino P, indicado na figura, e adotando g = 10 m/s², calcule, em newtons, a intensidade da força aplicada pela pessoa sobre a tábua e a intensidade da força aplicada pelo pino sobre a tábua.' },
      { letter: 'b', prompt: 'Considerando o índice de refração relativo da água em relação ao ar igual a √2, obtenha o ângulo θ, indicado na figura. Em seguida, sabendo que os olhos dessa pessoa estão a 1,5 m de altura da tábua, calcule a distância, em metros, entre os olhos da pessoa e a imagem da extremidade E da tábua, formada pela superfície da água do tanque, considerando essa superfície como um espelho plano.' },
    ],
    modelAnswer: [
      'Item a: a pessoa está em repouso: a força sobre a tábua é igual ao peso, 70 × 10 = 700 N. A tábua tende a girar em torno da borda do tanque. Momentos em relação à borda: F × 0,6 = 700 × 1,2, logo F = 1.400 N, para baixo.',
      'Item b: Snell: √2·sen θ = 1·sen 45º, então sen θ = 1/2 e θ = 30º. No espelho plano, a imagem de E fica 0,6 m abaixo da superfície. Os olhos estão a 1,5 + 0,6 = 2,1 m acima dela, na vertical de E: distância = 2,1 + 0,6 = 2,7 m.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2023_q14', topicId: 'fis_ondulatoria', subject: 'Física',
    topic: 'Banhista em onda senoidal: velocidade e MHS',
    prompt: 'Em um dia de mar agitado, um banhista flutua na água e é atingido por uma onda senoidal de amplitude constante, igual a 1 m. Essa onda propaga-se para a direita com velocidade constante, fazendo com que o banhista oscile em movimento harmônico simples na direção vertical. As figuras 1 e 2 mostram o banhista e a configuração da água do mar nos instantes t = 0 e t = 3 s, respectivamente, antes de o banhista efetuar uma oscilação completa. Em t = 0 o banhista está no nível médio; em t = 3 s, em um vale. As linhas verticais tracejadas dividem o comprimento de onda em quatro partes iguais, e três dessas partes medem 6 m.',
    figures: fig(14, 'Perfil da onda em t = 0, com o banhista no nível médio, e em t = 3 s, com ele no vale; três quartos do comprimento de onda medem 6 m'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a velocidade de propagação da onda, em m/s, e a frequência de oscilação do banhista, em Hz.' },
      { letter: 'b', prompt: 'Calcule o módulo da velocidade escalar média, em m/s, do banhista entre t = 0 e t = 3 s. Adotando π = 3, calcule o módulo da máxima velocidade instantânea, em m/s, do banhista, em seu movimento oscilatório.' },
    ],
    modelAnswer: [
      'Item a: entre as figuras, a crista avança 6 m em 3 s: v = 2 m/s. Esses 6 m são 3/4 do comprimento de onda, então λ = 8 m. f = v/λ = 2/8 = 0,25 Hz.',
      'Item b: ele sai do nível médio e está 1 m abaixo dele em t = 3 s: |ΔS/Δt| = 1/3 ≈ 0,33 m/s. No MHS, v(máx) = ω·A = 2πf·A = 2 × 3 × 0,25 × 1 = 1,5 m/s, ao passar pelo nível médio.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2023_q15', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Circuito com chave: carga, potência e resistência',
    prompt: 'O circuito da figura é composto por um gerador de 120 V, um amperímetro e uma chave interruptora C, inicialmente aberta, todos ideais. Também compõem o circuito quatro lâmpadas: uma lâmpada L₁, de resistência elétrica R₁, e três lâmpadas idênticas L₂, de resistência elétrica R₂ cada uma. L₁ está ligada diretamente ao gerador; em paralelo com ela, depois da chave, uma L₂ está em série com as outras duas L₂, que estão em paralelo entre si. O gráfico representa a intensidade da corrente elétrica indicada pelo amperímetro entre os instantes t = 0 e t = 60 s: 0,5 A de 0 a 20 s e 2,5 A de 20 s a 60 s. Desprezando a resistência de todos os fios de ligação e sabendo que a chave C é fechada no instante t = 20 s,',
    figures: fig(15, 'Circuito com gerador de 120 V, amperímetro, chave e quatro lâmpadas, e gráfico da corrente em função do tempo'),
    subItems: [
      { letter: 'a', prompt: 'calcule, em coulombs, a carga elétrica fornecida pelo gerador ao circuito entre t = 0 e t = 60 s. Calcule o valor da resistência R₁, em ohms.' },
      { letter: 'b', prompt: 'calcule a potência dissipada pelo circuito, em watts, entre t = 20 s e t = 60 s. Calcule o valor da resistência R₂, em ohms.' },
    ],
    modelAnswer: [
      'Item a: a carga é a área sob o gráfico: 0,5 × 20 + 2,5 × 40 = 10 + 100 = 110 C. Com a chave aberta, só L₁ conduz: R₁ = 120/0,5 = 240 Ω.',
      'Item b: P = U·i = 120 × 2,5 = 300 W. L₁ continua com 0,5 A, e o ramo das L₂ recebe 2,5 – 0,5 = 2,0 A. Resistência desse ramo: 120/2 = 60 Ω = R₂ + R₂/2 = 1,5R₂, logo R₂ = 40 Ω.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2023_q16', topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática',
    topic: 'Coração do beija-flor: porcentagem e proporção',
    prompt: 'O coração de um beija-flor é considerado relativamente gigante se comparado com o tamanho do corpo de qualquer outra espécie animal. A massa do coração de um beija-flor equivale de 1,9% a 2,5% da sua massa corporal, que varia de 2,4 g a 5 g.',
    subItems: [
      { letter: 'a', prompt: 'Uma veterinária coloca um beija-flor, enrolado em uma toalha, em uma balança de precisão, que acusa 129,6 g. Em seguida, ela retira o beija-flor e deixa apenas a toalha na balança, que acusa 125,9 g. Estime o maior valor possível da massa do coração desse beija-flor, em miligramas.' },
      { letter: 'b', prompt: 'Enquanto o ritmo normal do coração humano é de 70 batimentos por minuto, o de um beija-flor é de 1.015 vezes por minuto. O coração de um beija-flor que tenha vivido 4 anos bateu tantas vezes quanto o número de vezes que já bateu o coração de João, que faz aniversário hoje. Considerando-se que todos os anos tenham o mesmo número de dias, estime a idade de João hoje.' },
    ],
    modelAnswer: [
      'Item a: massa do beija-flor: 129,6 – 125,9 = 3,7 g. O maior valor usa 2,5%: 0,025 × 3,7 = 0,0925 g = 92,5 mg.',
      'Item b: batimentos iguais: 70 × idade = 1.015 × 4 (os minutos por ano se cancelam). Idade = 4.060/70 = 58 anos.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unifesp_2023_q17', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Fio dobrado em ângulos retos: Pitágoras e área',
    prompt: 'Um fio retilíneo de arame de comprimento de 9,25 cm será dobrado, em ângulos retos, em dois pontos, Q e R. Tais dobras produzem três segmentos de retas de medidas: PQ = 4 cm, QR = 3 cm e RS = 2,25 cm = 9/4 cm. Já com as dobras, o fio de arame deverá encaixar-se perfeitamente no quadrado TSUP, de diagonal PS, como mostram as figuras. P e S ficam em lados opostos da reta QR.',
    figures: fig(17, 'Fio dobrado em Q e R em ângulos retos e o mesmo fio encaixado no quadrado TSUP, com P e S em vértices opostos'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a medida do segmento PR, em centímetros, e a medida do segmento QS, em milímetros.' },
      { letter: 'b', prompt: 'Calcule a área do quadrado TSUP, em cm².' },
    ],
    modelAnswer: [
      'Item a: PQR é retângulo em Q: PR = √(4² + 3²) = 5 cm. QRS é retângulo em R: QS = √(3² + 2,25²) = √14,0625 = 3,75 cm = 37,5 mm.',
      'Item b: PQ e RS são paralelos. Prolongando PQ, forma-se um triângulo retângulo de hipotenusa PS e catetos 4 + 2,25 = 6,25 e 3: PS² = 39,0625 + 9 = 48,0625. A área do quadrado é a metade do quadrado da diagonal: 48,0625/2 = 24,03125 cm² ≈ 24,03 cm².',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q18', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Onda marítima modelada por seno',
    prompt: 'Cientistas usam os mesmos termos do gráfico da função seno para descrever as ondas marítimas. O período de uma onda marítima é o intervalo de tempo entre uma crista e a seguinte e a distância entre elas é o comprimento da onda. A figura descreve, no plano cartesiano, uma onda marítima, em que o eixo vertical representa a altura das cristas da onda, e o eixo horizontal representa a distância percorrida pela onda, ambos em metros. O gráfico passa por (0, 1), tem cristas de altura 2 em x = 5 e x = 25 e um vale de altura 0 em x = 15.',
    figures: fig(18, 'Gráfico senoidal da altura pela distância, com cristas em x = 5 e x = 25 e vale em x = 15'),
    subItems: [
      { letter: 'a', prompt: 'Sendo f: ℝ → ℝ, tal que f(x) = m + sen(n·x), a função referente ao gráfico apresentado, determine m e n.' },
      { letter: 'b', prompt: 'Uma onda marítima foi modelada por meio da função g: ℝ → ℝ, tal que g(x) = 3 + sen(πx/2). Determine a altura de suas cristas e o comprimento da onda.' },
    ],
    modelAnswer: [
      'Item a: f(0) = m + sen 0 = 1, logo m = 1. O período é a distância entre cristas: 25 – 5 = 20 = 2π/n, então n = π/10. Conferência: f(5) = 1 + sen(π/2) = 2.',
      'Item b: na crista o seno vale 1: altura 3 + 1 = 4 m. Comprimento de onda: 2π/(π/2) = 4 m.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2023_q19', topicId: 'mat_equacoes', subject: 'Matemática',
    topic: 'Pacotes de figurinhas: sistema e equação do 2º grau',
    prompt: 'Renato foi ao jornaleiro comprar pacotes de figurinhas. Se cada pacote custasse 35 centavos a menos, Renato poderia ter comprado 4 pacotes a mais com os R$ 136,80 que gastou, e lhe sobrariam 30 centavos de troco.',
    subItems: [
      { letter: 'a', prompt: 'Denote por x a quantidade de pacotes de figurinhas comprados por Renato e por y o preço de cada pacote de figurinha. Exiba um sistema de equações com as incógnitas x e y.' },
      { letter: 'b', prompt: 'Sendo x a quantidade de pacotes de figurinhas compradas, exiba a equação polinomial do 2º grau, na forma ax² + bx – c = 0, com coeficientes a, b e c inteiros positivos e máximo divisor comum entre a, b e c igual a 1, que tem x como uma de suas raízes.' },
    ],
    modelAnswer: [
      'Item a: com y em reais: x·y = 136,80 e (x + 4)·(y – 0,35) = 136,50, porque sobram 30 centavos.',
      'Item b: desenvolvendo a segunda: xy – 0,35x + 4y – 1,40 = 136,50. Com xy = 136,80: 4y – 0,35x – 1,10 = 0. Substituindo y = 136,80/x e multiplicando por x: 0,35x² + 1,10x – 547,20 = 0. Multiplicando por 20: 7x² + 22x – 10.944 = 0. Conferência: x = 38 é raiz, com y = R$ 3,60.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2023_q20', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Banda com quatro instrumentos: contagem e porcentagem',
    prompt: 'Alberto, Bruno, Caio e David formaram uma banda com quatro instrumentos: guitarra, baixo, teclado e bateria. No primeiro ano de atividades da banda, Alberto e Bruno sabiam tocar todos os instrumentos, mas Caio e David sabiam tocar, cada um deles, apenas o teclado e a bateria. No segundo ano da banda, os quatro sabiam tocar todos os instrumentos.',
    subItems: [
      { letter: 'a', prompt: 'Quantas combinações diferentes a banda podia fazer no seu primeiro ano de atividade com seus quatro integrantes e os quatro instrumentos diferentes?' },
      { letter: 'b', prompt: 'Qual foi o crescimento percentual do número de combinações que a banda podia fazer no seu segundo ano de atividade em comparação com o número de combinações que podia fazer no primeiro ano?' },
    ],
    modelAnswer: [
      'Item a: Caio e David ocupam teclado e bateria: 2! = 2 modos. Restam guitarra e baixo para Alberto e Bruno: 2! = 2 modos. Total: 2 × 2 = 4 combinações.',
      'Item b: no segundo ano, 4! = 24 combinações. Crescimento: (24 – 4)/4 = 5 = 500%.',
    ],
    suggestedMinutes: 8,
  },
];
