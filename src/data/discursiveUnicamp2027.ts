// Unicamp 2027, 2ª fase: o 1º dia (comum a todas as carreiras) e o 2º dia de
// Ciências Biológicas / Saúde, a prova de Medicina. São os cadernos da Comvest,
// que também publica as respostas esperadas; as respostas daqui foram escritas
// para o CRIVO e conferidas com elas, item por item, sem copiar o texto.
//
// Canções, postagens e cartuns protegidos entram descritos, só com os trechos
// de que a pergunta depende; o link leva ao caderno.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2027/F2/provas';
const fig = (nome: string, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unicamp-2027/${nome}.webp`), alt }];
const dia1 = { board: 'Unicamp / Comvest', year: 2027, sourceUrl: `${PROVAS}/2027F2redporingcn.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2027, sourceUrl: `${PROVAS}/2027F2CB.pdf` } as const;

export const unicamp2027Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q01', topicId: 'por_norma_culta', subject: 'Português',
    topic: '“Farmar aura”: empréstimo linguístico e expressões cristalizadas',
    prompt: 'Texto 1: “A expressão farmar aura nasceu nos videogames. Em jogos como o Minecraft e League of Legends, o verbo em língua inglesa to farm (que designa ‘cultivar’ e, nas telas, é associado a ações repetitivas para acumular recursos, itens, pontos) ganhou uma versão aclimatada ao português: farmar. Mais tarde, juntou-se a aura, substantivo que, no linguajar das redes, assumiu a conotação de ‘carisma’ ou ‘capacidade de impressionar’.” Um influenciador de 13 anos resume: farmar aura é construir uma reputação boa. (Adaptado de G. Cunha, O Globo, 11/7/2026.)\n\nTexto 2: “O português sempre conviveu com empréstimos. Vieram do árabe, do francês, do italiano, do inglês e de tantos outros idiomas, desembarcando no vocabulário. Farmar apenas repete um mecanismo recorrente: uma palavra estrangeira é adaptada à fonética e à gramática local.” Para a linguista Jana Viscardi, as pessoas atribuem um purismo à língua: se ouvem farmar aura e não entendem o sentido, já concluem que “estão acabando com o português”. Não se trata disso, diz ela: há usos mais comuns a certas comunidades, e a inovação continuada é característica de qualquer língua. (Idem.)\n\nTexto 3: “As expressões cristalizadas verbais são construções em que o verbo e pelo menos outro elemento sempre ocorrem juntos. O sujeito dessas expressões pode ser fixo (ou seja, sempre o mesmo) ou livre (ou seja, variável). Como exemplos do primeiro tipo, podemos citar A cobra vai fumar e O sucesso subiu à cabeça de Fulano. Como exemplos do segundo, temos Fulano mudou da água para o vinho, Fulano choveu no molhado e Fulano chutou o balde. O significado da expressão cristalizada muitas vezes não resulta do significado literal dos elementos que a compõem.” (Adaptado de R. Rodrigues et al., Revista do GELNE, 2019.)',
    subItems: [
      { letter: 'a', prompt: 'Explique por que, segundo o texto 1, o verbo do inglês to farm ganhou uma versão “aclimatada ao português”. Que relação é estabelecida no texto 2 entre o resultado dessa aclimatação e a resistência à entrada de novas expressões na língua?' },
      { letter: 'b', prompt: 'Que características o termo farmar aura apresenta em comum com as expressões cristalizadas verbais exemplificadas no texto 3? Indique o exemplo apresentado no texto 3 cuja organização sintática é a mesma que observamos em farmar aura. Justifique.' },
    ],
    modelAnswer: [
      'Item a: porque to farm recebeu a forma dos verbos do português: a terminação -ar do infinitivo e a flexão da 1ª conjugação (eu farmo, eles farmaram). No texto 2, quem estranha o resultado por não conhecer o sentido ou não fazer parte do grupo que o usa conclui que ele estraga a língua. A resistência vem de uma ideia de pureza: “farmar” segue o mesmo caminho de muitos empréstimos já aceitos, e inovar é próprio de toda língua.',
      'Item b: o verbo ocorre sempre com o mesmo elemento (“aura”) e o sentido não é literal: ninguém cultiva uma aura; trata-se de ganhar carisma. A mesma organização está em “Fulano chutou o balde”: nos dois casos o sujeito é livre e o verbo se liga a um objeto direto, sem preposição (“aura”, “o balde”). Em “mudou da água para o vinho” e “choveu no molhado”, os complementos têm preposição.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q02', topicId: 'por_texto', subject: 'Português',
    topic: 'Luiz Antonio Simas: Carnaval, brasilidade e mercado',
    prompt: 'O texto 1 é uma postagem do historiador Luiz Antonio Simas no Instagram (23/1/2026), com trecho de uma entrevista de 2020. O texto 2 é um comentário dele sobre a postagem. O texto integral está no caderno oficial, no link da fonte; aqui vão a descrição e os trechos de que a questão depende.\n\nTexto 1: “O Carnaval é o Brasil que deu errado. Porque o Brasil como Estado-nação foi projetado para excluir, foi projetado para concentrar renda, desarticular sentidos de vida e aniquilar as culturas não brancas. Esse Brasil como Estado-nação deu certo, mas a brasilidade é o que pode fazer esse Brasil dar errado, e o Carnaval é a vitória da brasilidade sobre o Brasil”. Ele o define ainda como construção do sentido coletivo de vida e vitória do corpo sobre a morte.\n\nTexto 2: Simas fala da “ameaça cada vez maior que o carnaval como evento da cultura sofre com o advento da cultura do evento”. Pergunta como pensar a força dos folguedos diante da captura da vida pelos ditames do mercado e até que ponto uma festa fundamentada na inclusão criou mecanismos que hoje excluem os seus criadores.',
    subItems: [
      { letter: 'a', prompt: 'No texto 1, o Carnaval é visto pelo autor como algo positivo ou negativo? Justifique sua resposta, explicando como as orações introduzidas pelos itens “porque” e “mas” contribuem, no texto 1, para construir essa visão.' },
      { letter: 'b', prompt: 'Qual é a diferença de significado entre os termos “evento da cultura” e “cultura do evento”, que ocorrem no texto 2? Indique com qual desses dois conceitos a ideia de “brasilidade”, apresentada no texto 1, se relaciona. Justifique.' },
    ],
    modelAnswer: [
      'Item a: positivo. A oração com “porque” explica a frase de abertura, que parece negativa: o projeto de Brasil como Estado-nação é que é ruim, pois foi feito para excluir e concentrar renda. “Dar errado”, para esse projeto, é bom. A oração com “mas” opõe a ele a brasilidade, capaz de derrotar esse Brasil excludente, e o Carnaval é apresentado como a vitória dela.',
      'Item b: “evento da cultura” põe a cultura no centro: a festa nasce de práticas e valores coletivos e inclui seus criadores. “Cultura do evento” põe o evento no centro: a festa vira produto, regido pelo mercado, e pode excluir quem a criou. A brasilidade se relaciona ao “evento da cultura”, porque no texto 1 ela é inclusão e sentido coletivo de vida, contra um projeto que exclui.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q03', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: '“Pesadelo”: imagens contrastantes e resistência à ditadura',
    prompt: 'Considere a letra da canção “Pesadelo”, de Paulo César Pinheiro e Maurício Tapajós, composta em 1972, com referência direta à repressão da ditadura militar brasileira. A letra está no caderno oficial, no link da fonte; aqui vão a descrição e os versos de que a questão depende.\n\nEla abre com “Quando um muro separa, / uma ponte une” e segue em pares opostos: alguém agarra o eu-lírico, e outro alguém o solta; vai-se à força, e um dia se volta; “E se a força é tua, / ela um dia é nossa”; “Você corta um verso, eu escrevo outro / Você me prende vivo, eu escapo morto”. O eu-lírico repete ao opressor: “Que medo você tem de nós”.\n\nA última estrofe diz: “O muro caiu, olha a ponte / Da liberdade guardiã / O braço do Cristo-horizonte / Abraça o dia de amanhã”.',
    subItems: [
      { letter: 'a', prompt: 'Esse poema é construído a partir de imagens contrastantes. Como o uso dessas imagens representa as relações do eu-lírico com a realidade vivida no período? Fundamente sua resposta com dois exemplos de imagens usadas no texto.' },
      { letter: 'b', prompt: 'A última estrofe do poema retoma as imagens presentes no início do texto, o muro e a ponte. De que maneira essa estrofe cria um novo sentido para a conclusão do poema?' },
    ],
    modelAnswer: [
      'Item a: os contrastes representam o confronto entre quem oprime e quem resiste: a cada ação do regime corresponde uma reação do eu-lírico. Exemplos: em “Você corta um verso, eu escrevo outro”, o corte é a censura, e escrever de novo é resistir a ela; em “se a força é tua, / ela um dia é nossa”, o poder que hoje é do Estado deve passar ao povo. Também servem muro/ponte, vivo/morto e agarra/solta. O medo, por isso, é do opressor.',
      'Item b: no início, muro e ponte coexistem em tensão: um separa, a outra une. Na última estrofe, o muro caiu e só a ponte fica, como guardiã da liberdade. O muro é a repressão; a ponte, a união e a resistência. O poema passa do confronto à esperança: imagina o fim da ditadura e um “dia de amanhã” livre, abraçado pelo Cristo.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q04', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Memórias póstumas de Brás Cubas: Marcela e Eugênia',
    prompt: 'No excerto abaixo, o narrador Brás Cubas apresenta ao leitor um paralelo dos destinos que aproximam duas personagens presentes na narrativa de sua juventude e que, anos mais tarde, ele reencontra no mesmo dia, ambas já empobrecidas.\n\n“Não acabarei, porém, o capítulo sem dizer que vi morrer no hospital da Ordem, adivinhem quem?... A linda Marcela; e vi-a morrer no mesmo dia em que, visitando um cortiço, para distribuir esmolas, achei... Agora é que não são capazes de adivinhar... achei a flor da moita, Eugênia, a filha de D. Eusébia e do Vilaça, tão coxa como a deixara, e ainda mais triste.” (Machado de Assis. Memórias Póstumas de Brás Cubas.)',
    subItems: [
      { letter: 'a', prompt: 'Descreva os papéis que Marcela e Eugênia desempenham na narrativa de Brás quando jovem.' },
      { letter: 'b', prompt: 'Explique os sentidos metafóricos que o narrador atribui às expressões “flor da moita” e “coxa de nascença”, com que Eugênia é designada na obra.' },
    ],
    modelAnswer: [
      'Item a: as duas têm ligações amorosas com Brás. Marcela, cortesã, é a paixão da adolescência: explora o rapaz, que gasta com ela em joias e presentes caros, até o pai enviá-lo à Europa. Eugênia vem depois da volta: moça pobre, digna e sincera, apaixona-se por ele sem tirar proveito. Brás a beija e se envolve por pouco tempo, mas a abandona por preconceito, pela condição social e pelo defeito na perna.',
      'Item b: as duas remetem ao nascimento ilegítimo. “Flor da moita” lembra o beijo de D. Eusébia e do Vilaça, homem casado, atrás de uma moita na chácara dos Cubas, denunciado por Brás menino: a filha é o fruto desse amor escondido. “Coxa de nascença” é literal, mas também aponta para a posição social: nascida pobre e fora do casamento, ela entra na vida em desvantagem, sem chance de um bom casamento, e acaba na miséria.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'Ditados populares e releitura humorística',
    prompt: 'Os ditados populares expressam, em linguagem figurada, pontos de vista e tradições culturais, por meio de afirmações, conselhos ou advertências. O perfil do Instagram @humanostm publicou uma série de postagens humorísticas com imagens legendadas. Cada texto (imagem e legenda) dialoga com um ditado popular. Os desenhos estão no caderno oficial, no link da fonte; aqui vão descritos.\n\nTexto 1: um gato em pé, com arco e flechas. Legenda: “meu gato? caçando comigo”.\n\nTexto 2: um camarão de olhos abertos, com uma lata de energético. Legenda: “meu camarão? acordado”.\n\nTexto 3: um cavalo em pé, sob uma marquise, com guarda-chuva fechado, enquanto chove. Legenda: “meu cavalinho? na marquise”.\n\nPara o item b, há duas imagens: (1) um pássaro pousado em uma mão aberta; (2) bois à frente de um carro.',
    subItems: [
      { letter: 'a', prompt: 'Cada texto faz uma releitura de um ditado popular em que se baseia. Escolha um dos três textos e mencione uma semelhança e uma diferença entre esse texto e o ditado a que se refere.' },
      { letter: 'b', prompt: 'Imagine que você continuará essa série humorística, a partir de imagens já publicadas no perfil. Escolha uma das duas imagens. Escreva o ditado popular que inspirou a postagem. Redija a legenda, empregando a mesma estratégia usada nos exemplos 1, 2 e 3.' },
    ],
    modelAnswer: [
      'Item a (com o texto 2): o ditado é “Camarão que dorme a onda leva”. Semelhança: os dois tratam de um camarão e da ideia de não dormir. Diferença: no ditado, o sentido é figurado, um conselho para ficar atento; na postagem, é literal, com um camarão que não dorme e toma energético. Para o texto 1, o ditado é “Quem não tem cão caça com gato”; para o 3, “Tire o cavalinho da chuva”. Outra diferença aceita: o ditado é impessoal, e a legenda usa a 1ª pessoa (“meu”).',
      'Item b: imagem 1: “Mais vale um pássaro na mão do que dois voando”; legenda: “meu pássaro? na mão”. Ou imagem 2: “Não coloque o carro na frente dos bois”; legenda: “meu carro? atrás dos bois”. A estratégia é a pergunta com possessivo, seguida de resposta curta que toma o ditado ao pé da letra.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q06', topicId: 'por_texto', subject: 'Português',
    topic: '“Uok phlau”: sentido, gradação e tempo',
    prompt: 'O texto é um fragmento do conto “Uok phlau”, de Olavo Amaral (Dicionário de línguas imaginárias, 2017). O narrador relata como a língua do povo Yualapeng exprime a extensão do significado da palavra uok, que significa volta. O trecho completo está no caderno oficial, no link da fonte.\n\nO princípio é que nenhuma trajetória no espaço é uma reta perfeita: prolongada o bastante, a linha “necessariamente acabará por curvar-se o bastante para andar na direção contrária”. Daí três usos: “as chamadas voltas de curva fechada (uok kah)”, que equivalem ao francês revenir ou retourner “e que em minutos ou horas chegam ao seu ponto de partida; as voltas de curva um pouco mais aberta (uok lay), que levam dias, meses ou mesmo anos até virarem na direção contrária; e as voltas de curva muito aberta (uok phlau), que podem levar séculos até iniciarem seu movimento de retorno.”\n\nNenhum de nós viveria os séculos necessários para completar uma uok phlau. A isso os Yualapeng respondem apenas que “a volta não tem culpa”: “se a duração da vida não permite que uma volta se complete, não é por isso que ela deixará de ser uma volta.”',
    subItems: [
      { letter: 'a', prompt: 'No texto, uok kah, uok lay e uok phlau indicam tipos diferentes de volta e sua respectiva duração. Qual é a diferença semântica entre essas três expressões? Explique também o que as palavras kah, lay e phlau acrescentam ao sentido de uok.' },
      { letter: 'b', prompt: 'Por que, de acordo com o texto, uma uok phlau continua sendo uma volta mesmo que uma pessoa não viva o bastante para completá-la? Na resposta, compare o tempo da vida humana com o tempo dessa volta.' },
    ],
    modelAnswer: [
      'Item a: a diferença está na abertura da curva e no tempo que ela leva para se inverter. Uok kah: curva fechada, minutos ou horas. Uok lay: curva um pouco mais aberta, dias, meses ou anos. Uok phlau: curva muito aberta, séculos. Kah, lay e phlau funcionam como modificadores: mantêm o núcleo “volta” e especificam o grau de abertura e, com ele, a duração. Uok é o termo geral; as três expressões são seus tipos.',
      'Item b: porque o que define a volta é a trajetória, que se curva e acaba tomando a direção contrária, e não a presença de alguém que a veja terminar. A vida humana dura algumas décadas; a uok phlau pode levar séculos só para começar a retornar. O limite é nosso, não dela: “a volta não tem culpa”.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q07', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Blood-brain barrier: exercício, inflamação e transporte',
    prompt: 'Leia o texto a seguir e responda, em português, às perguntas.\n\n“The blood-brain barrier is the brain’s built-in defense system. It is a tightly sealed layer of blood vessels that shields the brain from harmful substances in the blood. As we age, that barrier weakens. When it breaks down, harmful molecules can slip into the brain. This increases inflammation, which is linked to a gradual loss of neurocognitive function, and which raises the risk of memory loss.\n\nScientists discovered that exercise signals the liver to release a protein, which improves memory in aging mice, into the bloodstream. Even though this protein cannot cross into the brain, it reaches the brain’s barrier and repairs it from the outside. This suggests the body, not just the brain, may hold new targets for slowing cognitive decline.” (Adaptado do Instagram da Universidade da Califórnia em São Francisco e de Science Daily, 2026.)',
    subItems: [
      { letter: 'a', prompt: 'Nomeie a estrutura do encéfalo abordada no texto e indique a sua função. Quais são as duas consequências do aumento da inflamação dessa estrutura?' },
      { letter: 'b', prompt: 'Cientistas descobriram que o exercício físico estimula a liberação de uma proteína que age no cérebro. Com base no texto, descreva o contraste relacionado a esse processo. Considerando seus conhecimentos, como cada uma dessas substâncias − o oxigênio e a glicose − atravessa a membrana plasmática nas células neurais?' },
    ],
    modelAnswer: [
      'Item a: a barreira hematoencefálica, camada de vasos sanguíneos bem vedada que protege o encéfalo de substâncias nocivas do sangue. Consequências do aumento da inflamação: a perda gradual da função neurocognitiva e o aumento do risco de perda de memória.',
      'Item b: o contraste é que a proteína, liberada pelo fígado, não consegue entrar no cérebro e, mesmo assim, o beneficia: chega à barreira e a repara pelo lado de fora. O oxigênio, molécula pequena e apolar, atravessa a membrana por difusão simples, pela bicamada lipídica. A glicose, polar, atravessa por difusão facilitada, com proteínas transportadoras. Os dois passam a favor do gradiente, sem gasto de ATP.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q08', topicId: 'ing_01', subject: 'Inglês',
    topic: 'El Niño: chuvas, África e justiça climática',
    prompt: 'Leia o texto a seguir e responda, em português, às perguntas.\n\n“During El Niño, trade winds across the equatorial Pacific weaken, allowing warm surface waters to shift eastwards. This shift moves areas of rising air and heavy rainfall, reorganizing atmospheric circulation beyond the Pacific. In 2026, in Oceania, hotter and drier conditions are expected. In some regions of Africa, droughts may worsen food insecurity. These impacts, which may be intensified by human-driven climate change, reveal not only a climate event, but a global system in which environmental shocks are disproportionately burdening the poor in the global south.” (Adaptado de N. May et al. The Guardian, 2026.)\n\nO mapa “El Niño and Rainfall” marca áreas mais secas (Dry, em amarelo) e mais chuvosas (Wet, em verde). Na África, há uma faixa seca ao sul do Saara, uma área seca no extremo sul e uma área chuvosa no leste, perto do Equador. (International Research Institute for Climate and Society, 2023.)',
    figures: fig('d1-q08', 'Mapa-múndi com áreas secas em amarelo e chuvosas em verde durante o El Niño; na África, seca ao sul do Saara e no extremo sul, e chuva no leste'),
    subItems: [
      { letter: 'a', prompt: 'Segundo o texto, acontecerá uma alteração climática em um continente, a qual provocará um impacto socioeconômico. Qual é essa alteração e qual é esse impacto? Em seguida, com base no mapa, identifique, nesse mesmo continente e sem citar países, uma área com precipitação acima do padrão habitual e uma área com precipitação abaixo do padrão habitual durante o El Niño.' },
      { letter: 'b', prompt: 'Explique como o enfraquecimento dos ventos alísios altera a distribuição das chuvas durante o El Niño. Justifique, com base no texto, por que esse fenômeno está relacionado à justiça climática.' },
    ],
    modelAnswer: [
      'Item a: no continente africano, a alteração são as secas, e o impacto é o agravamento da insegurança alimentar. Acima do padrão: a África Oriental, na região do Chifre da África. Abaixo do padrão (basta uma): o Sahel ou a África Austral.',
      'Item b: com os alísios mais fracos, as águas quentes do Pacífico equatorial se deslocam para o leste. As áreas de evaporação, ar ascendente e chuva intensa vão junto, o que reorganiza a circulação da atmosfera e muda as chuvas em várias regiões: seca em umas, excesso em outras. Relaciona-se à justiça climática porque os danos, que a ação humana pode intensificar, pesam mais sobre os pobres do Sul global, que têm menos recursos para enfrentá-los.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q09', topicId: 'fis_eletrostatica', subject: 'Física',
    topic: 'Precipitador eletrostático: campo elétrico e química da cal',
    prompt: 'Na indústria de cal (óxido de cálcio), o controle da poluição aérea é um grande desafio. O material particulado (MP), formado majoritariamente por cal, pode estar contaminado por partículas do material de partida: o calcário (carbonato de cálcio). Como esses materiais possuem diferentes resistividades elétricas, a sua remoção por precipitação eletrostática torna-se dificultada.\n\nDados: constante eletrostática do meio K = 9,0 × 10⁹ N·m²/C²; Kps do carbonato de cálcio = 4,0 × 10⁻⁹; o óxido de cálcio reage vigorosamente com a água.',
    subItems: [
      { letter: 'a', prompt: 'Em um precipitador eletrostático, as partículas de poeira adquirem cargas negativas e são atraídas para uma placa de captura com potencial elétrico positivo. (i) Considere uma partícula de poeira como uma carga pontual negativa e desenhe (ou descreva) as linhas de campo elétrico decorrentes dessa carga no espaço, indicando sua direção e sentido. (ii) Calcule o módulo do campo elétrico gerado pela carga de poeira com q = −2,0 × 10⁻¹⁵ C para um ponto a uma distância d = 2,0 mm da carga.' },
      { letter: 'b', prompt: 'Para contornar a diferença de resistividade elétrica entre o MP de cal e o do calcário, pode-se aspergir água sobre a poeira antes da precipitação eletrostática, o que diminui a resistividade elétrica da cal e facilita a coleta. (i) Considerando os aspectos de solubilidade e reatividade desses dois sólidos em contato com a água, como é possível descrever esses dois fenômenos do ponto de vista químico? (ii) Escreva as equações químicas pertinentes a esses dois fenômenos.' },
    ],
    modelAnswer: [
      'Item a: (i) retas radiais, igualmente distribuídas ao redor da carga, com as setas apontando para ela, porque a carga é negativa. (ii) E = K|q|/d² = 9,0 × 10⁹ × 2,0 × 10⁻¹⁵ / (2,0 × 10⁻³)² = 1,8 × 10⁻⁵ / 4,0 × 10⁻⁶ = 4,5 N/C.',
      'Item b: (i) o CaCO₃ é muito pouco solúvel, como mostra o Kps baixo: só uma parte mínima se dissolve, em Ca²⁺ e CO₃²⁻, e o carbonato sofre pequena hidrólise. O CaO reage: é um óxido básico que forma hidróxido de cálcio, em reação rápida e exotérmica; parte do Ca(OH)₂ se dissolve e libera íons, que conduzem corrente. (ii) CaCO₃(s) ⇌ Ca²⁺(aq) + CO₃²⁻(aq); CO₃²⁻(aq) + H₂O(l) ⇌ HCO₃⁻(aq) + OH⁻(aq). CaO(s) + H₂O(l) → Ca(OH)₂(s); Ca(OH)₂(s) ⇌ Ca²⁺(aq) + 2 OH⁻(aq).',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2027_d1_q10', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Eritrulose no espaço: síntese, isomeria e anos-luz',
    prompt: 'Vinte e dois pesquisadores de diversas áreas do conhecimento assinam um artigo da Nature Astronomy, de junho de 2026, relatando a descoberta inédita de um açúcar verdadeiro no Meio Interestelar (MI), a eritrulose: uma cetose quiral de quatro carbonos, 16 átomos em sua estrutura, a maior espécie molecular não cíclica identificada até agora no meio interestelar, e a primeira molécula detectada contendo quatro átomos de oxigênio. A importância do achado deve-se, em parte, ao fato de os açúcares serem componentes da estrutura básica dos ácidos nucleicos, o que pode ajudar a responder uma questão central da Ciência sobre a origem da vida.\n\nReagentes: etilenoglicol, HOCH₂−CH₂OH, e glicolaldeído, HOCH₂−CHO.\n\nDados: 1 kpc ≈ 3 200 anos-luz e 1 ano ≈ 3,0 × 10⁷ s.',
    figures: fig('d1-q10', 'Fórmulas estruturais planas do etilenoglicol e do glicolaldeído somadas, com uma seta para o produto a completar'),
    subItems: [
      { letter: 'a', prompt: 'Os pesquisadores chegaram à conclusão de que, naquele local, a síntese da eritrulose é feita por uma reação entre o glicolaldeído e o etilenoglicol. (i) Complete a equação química da síntese, com a fórmula estrutural plana da eritrulose. (ii) Explique resumidamente o tipo de isomeria que a eritrulose exibe e como ela é identificada nesse caso.' },
      { letter: 'b', prompt: 'Considere uma galáxia no MI que se encontra a uma distância d = 8 kpc (quiloparsec) da Terra. Quanto tempo em segundos a luz leva para chegar desta galáxia até a Terra?' },
    ],
    modelAnswer: [
      'Item a: (i) HOCH₂−CH₂OH + HOCH₂−CHO → HOCH₂−CO−CHOH−CH₂OH + H₂. A eritrulose é C₄H₈O₄ (16 átomos); os reagentes somam C₄H₁₀O₄, então sai também H₂. (ii) Isomeria óptica: o carbono do grupo CHOH é quiral, ligado a quatro grupos diferentes (−H, −OH, −CH₂OH e −CO−CH₂OH). A molécula existe como dois enantiômeros, que desviam o plano da luz polarizada em sentidos opostos.',
      'Item b: 8 kpc = 8 × 3 200 = 25 600 anos-luz. A luz leva 25 600 anos: t = 25 600 × 3,0 × 10⁷ s = 7,68 × 10¹¹ s, cerca de 7,7 × 10¹¹ s.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q01', topicId: 'his_imperialismo_guerras', subject: 'História',
    topic: 'Auschwitz, barbárie e memória do Holocausto',
    prompt: 'Texto 1: “A exigência de que Auschwitz não se repita é a primeira de todas para a educação. (...) Auschwitz foi a regressão; a barbárie continuará existindo enquanto persistirem as condições que geram esta regressão.” (Theodor Adorno. Educação e emancipação, 1995.)\n\nTexto 2: “O antissemitismo (não apenas o ódio aos judeus), o imperialismo (não apenas a conquista) e o totalitarismo (não apenas a ditadura) – um após o outro, um mais brutalmente que o outro – demonstraram que a dignidade humana precisa de nova garantia, somente encontrável em novos princípios políticos.” (Hannah Arendt. Origens do totalitarismo, 1989.)\n\nTexto 3: “O arcabouço argumentativo – de instrumentalização do antissemitismo e da memória do Holocausto – é empregado hoje para justificar o pior momento do longo processo de eliminação do palestino de suas terras. (...) Em última instância, a instrumentalização da memória do Holocausto para justificar o que se reconhece como um novo genocídio corre o sério risco de prejudicar essa memória.” (Arlene Clemesha. “Pensar a Palestina após Gaza”. Debater a Europa, 28.)\n\nResponda com base nos textos 1, 2 e 3.',
    subItems: [
      { letter: 'a', prompt: 'Por que Auschwitz significou a “regressão à barbárie”? Quais as condições para a sua superação?' },
      { letter: 'b', prompt: 'Explique por que a memória do Holocausto pode ser afetada no presente por causa dos episódios ocorridos recentemente na faixa de Gaza.' },
    ],
    modelAnswer: [
      'Item a: Auschwitz foi o maior símbolo dos campos de concentração e extermínio nazistas: um Estado moderno usou técnica, ciência e burocracia para matar milhões de pessoas em escala industrial, sobretudo judeus, e negou-lhes a própria humanidade. A superação exige eliminar as condições que geraram isso: uma educação crítica e emancipadora (texto 1), novos princípios políticos que garantam a dignidade humana (texto 2), democracia, direitos humanos e combate ao antissemitismo e a todo preconceito.',
      'Item b: a memória não é só lembrança: é construção histórica, disputada no presente. A do Holocausto virou um marco ético universal contra o genocídio. Segundo o texto 3, usá-la para justificar a ofensiva em Gaza, com mortes, destruição e deslocamento de palestinos, a transforma em instrumento político. O risco é esvaziar seu sentido e enfraquecer sua função de alerta contra a desumanização de qualquer povo.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q02', topicId: 'his_brasil_imperio', subject: 'História',
    topic: 'Civilização, branqueamento e racismo estrutural',
    prompt: 'Texto 1: postagem de 18/07/2026 no Instagram, que pergunta por que o gesto de macaco feito por argentinos enfurece e mobiliza os brasileiros brancos mais do que o racismo estrutural. A postagem está no caderno oficial, no link da fonte. O argumento: para o brasileiro branco, o macaco não representa apenas o animal ou o incivilizado; representa “tudo aquilo que a sociedade brasileira aprendeu a associar à negritude”. Ao ver o gesto, ele se sente “rebaixado à categoria racial da qual sua posição social lhe permitiu passar a vida inteira se distinguindo”. Seu incômodo não seria só ouvir que não é civilizado, e sim: “Estão dizendo que eu sou negro”.\n\nTexto 2: “O racismo faz parte da estrutura social brasileira, e se configura quando pessoas negras são excluídas da maioria das estruturas sociais e políticas, e as instituições agem na perspectiva que privilegia os/as brancos/as e mantém suas vantagens em detrimento das vidas negras.” (W. F. Chagas. “Racismo estrutural no Brasil”. Portal Geledés, 25/06/2020.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique o ideário civilizatório do século XIX compartilhado por Brasil e Argentina. Em seguida, com base no Texto 1, explique por que a equiparação à negritude mobiliza a indignação dos brasileiros brancos.' },
      { letter: 'b', prompt: 'Com base no Texto 2, conceitue racismo estrutural. Em seguida, cite e explique dois exemplos de sua manifestação no Brasil contemporâneo, sendo um na esfera política e/ou social e outro na esfera econômica.' },
    ],
    modelAnswer: [
      'Item a: o ideário de civilização contra barbárie, com a Europa branca como modelo. Apoiado no racismo científico, ele inspirou políticas de branqueamento, como o incentivo à imigração europeia. Segundo o texto 1, a indignação não vem da rejeição ao racismo: ao ser associado à negritude, que a sociedade ensinou a inferiorizar, o brasileiro branco sente ameaçadas a distinção e o privilégio de que sempre desfrutou.',
      'Item b: racismo estrutural é o conjunto de práticas, normas e valores que faz parte do funcionamento normal da sociedade e das instituições e reproduz a desigualdade racial, para além de atitudes individuais. Esfera política ou social: a baixa presença de pessoas negras no Congresso, no Judiciário e em cargos de chefia, ou a maior letalidade policial contra jovens negros. Esfera econômica: salários médios menores e concentração em trabalhos informais e precários, herança da abolição sem reparação nem acesso a terra e escola.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q03', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Jogo dos copos: permutações, duplas e partidas',
    prompt: 'O jogo das cores e copos é disputado por dois jogadores, na presença de um juiz. Cada jogador recebe um kit com 5 copos nas cores vermelho, amarelo, preto, azul e verde.\n\nO conjunto de cartas é composto por cartas que exibem uma figura com 5 copos de cores distintas (conforme indicado acima) e numa certa ordem (indicada por uma seta, que sempre aponta para o juiz).\n\nO juiz sorteia uma carta e cada um dos jogadores deve ordenar seus 5 copos coloridos na sequência de cores apresentada na carta sorteada. Ganha a partida quem conseguir ordenar corretamente os copos e tocar a campainha primeiro.',
    subItems: [
      { letter: 'a', prompt: 'Considerando que o conjunto de cartas representa todas as possibilidades de agrupamento de cores dos 5 copos, quantas cartas tem este conjunto? Justifique.' },
      { letter: 'b', prompt: 'Dezesseis crianças decidiram criar um campeonato. Na primeira rodada, sorteiam-se oito duplas. Os vencedores de cada partida seguem para a rodada seguinte, em que há novo sorteio de duplas. Quando sobrarem apenas dois jogadores, eles disputam a partida final. Quantas maneiras distintas existem para formar as duplas na primeira rodada? Quantas partidas são realizadas no campeonato? Justifique.' },
    ],
    modelAnswer: [
      'Item a: cada carta é uma ordem das 5 cores distintas, com sentido dado pela seta: 5! = 5 × 4 × 3 × 2 × 1 = 120 cartas.',
      'Item b: escolhem-se as duplas em sequência, C(16,2) × C(14,2) × ... × C(2,2) = 16!/2⁸, e divide-se por 8!, porque a ordem das duplas não importa: 16!/(2⁸ × 8!) = 15 × 13 × 11 × 9 × 7 × 5 × 3 × 1 = 2 027 025 maneiras. Partidas: 8 + 4 + 2 + 1 = 15. Outra forma: cada partida elimina uma criança, e 15 precisam sair.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q04', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Função afim, seu quadrado e a reta tangente',
    prompt: 'Considere f(x) uma função afim cujo gráfico passa pelos pontos (–1, 2) e (1, 0).\n\nNo caderno, o item a traz um plano cartesiano com x de −2,0 a 2,5 e y de −1,0 a 3,0. Faça os gráficos no papel e registre aqui os pontos e a forma das curvas.',
    subItems: [
      { letter: 'a', prompt: 'Determine as coordenadas dos pontos de interseção dos gráficos de y = f(x) e y = (f(x))² com os eixos coordenados. Represente, no plano cartesiano, os gráficos de y = f(x) e y = (f(x))².' },
      { letter: 'b', prompt: 'Determine a equação da reta perpendicular ao gráfico de y = f(x) que intercepta o gráfico de y = (f(x))² em somente um ponto P. Determine as coordenadas do ponto P. Justifique.' },
    ],
    modelAnswer: [
      'Item a: f(x) = ax + b, com −a + b = 2 e a + b = 0: a = −1, b = 1. Então f(x) = 1 − x e (f(x))² = (1 − x)². Os dois gráficos cortam os eixos nos mesmos pontos: (0, 1) e (1, 0). O de f é a reta decrescente por esses pontos. O de (f(x))² é uma parábola com concavidade para cima e vértice em (1, 0), que passa também por (2, 1) e (−1/2, 9/4).',
      'Item b: f tem inclinação −1; a perpendicular tem inclinação 1: y = x + n. Um só ponto comum: (1 − x)² = x + n, ou x² − 3x + 1 − n = 0, com Δ = 9 − 4(1 − n) = 0, logo n = −5/4. A reta é y = x − 5/4. A raiz dupla é x = 3/2, e y = 3/2 − 5/4 = 1/4. P = (3/2, 1/4).',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q05', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Troféu: caixa, cilindro e troncos de cone',
    prompt: 'Em celebração à Copa do Mundo de futebol masculino da FIFA 2026, uma fábrica de brinquedos lançou uma edição especial do Troféu da Copa do Mundo, feito em madeira entalhada à mão. Primeiro, um cilindro reto de madeira passa por uma máquina que realiza o corte inicial do troféu, o qual é chamado de molde. Em seguida, um artesão entalha os detalhes no molde e dá a forma final ao troféu.\n\nO molde é a união de três sólidos de revolução alinhados ao longo do mesmo eixo central:\n• um tronco de cone reto na base, com raio inferior medindo R cm, raio superior de 2 cm e altura de 3 cm;\n• um tronco de cone reto intermediário, com raio inferior de 2 cm, raio superior de 5 cm e altura de 14 cm;\n• uma semiesfera no topo, com raio de 5 cm.\n\nO cilindro e o molde possuem a mesma altura, 22 cm, e o raio do cilindro é igual a 5 cm.',
    figures: fig('bio-q05', 'Cilindro de raio 5 cm e altura 22 cm ao lado do molde: tronco de base R e altura 3 cm, tronco de raios 2 e 5 cm e altura 14 cm, e semiesfera de raio 5 cm'),
    subItems: [
      { letter: 'a', prompt: 'O troféu será embalado em uma caixa de papelão no formato de um paralelepípedo reto retângulo. A altura da caixa é igual à do cilindro, enquanto sua base é um quadrado circunscrito à circunferência da base do cilindro. Para poder adesivar a caixa por fora, é necessário calcular a área total do paralelepípedo. Qual é o valor dessa área? Justifique.' },
      { letter: 'b', prompt: 'Sabendo que a razão entre o volume do cilindro e o volume do molde é igual a 15/8, calcule o raio R da base do tronco de cone inferior do molde.' },
    ],
    modelAnswer: [
      'Item a: o quadrado circunscrito tem lado igual ao diâmetro, 10 cm. Área total = 2 × (10 × 10) + 4 × (10 × 22) = 200 + 880 = 1 080 cm².',
      'Item b: V(cilindro) = π × 5² × 22 = 550π. V(molde) = (2/3)π × 5³ + (π × 14/3)(5² + 5 × 2 + 2²) + (π × 3/3)(R² + 2R + 4) = 250π/3 + 182π + π(R² + 2R + 4). Da razão, V(molde) = 550π × 8/15 = 880π/3. Então 250/3 + 182 + R² + 2R + 4 = 880/3, ou R² + 2R − 24 = 0, com raízes 4 e −6. Como R > 0, R = 4 cm.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q06', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Mediana igual à metade do lado: triângulo retângulo',
    prompt: 'Seja ABC um triângulo e seja M o ponto médio do lado AC. Suponha que AC mede 4 cm e BM mede 2 cm.',
    subItems: [
      { letter: 'a', prompt: 'Um triângulo com essas características pode ter área igual a 5 cm²? Justifique.' },
      { letter: 'b', prompt: 'Considere que o ângulo CÂB mede 30 graus. Qual é a área do triângulo ABC?' },
    ],
    modelAnswer: [
      'Item a: não. MA = MC = MB = 2 cm, então B está na circunferência de centro M e raio 2 cm. A altura relativa a AC é no máximo 2 cm, quando BM é perpendicular a AC. A área máxima é 4 × 2/2 = 4 cm², menor que 5 cm².',
      'Item b: AC é diâmetro dessa circunferência, logo o ângulo em B é reto. BC = 4 sen 30º = 2 cm e AB = 4 cos 30º = 2√3 cm. Área = 2 × 2√3/2 = 2√3 cm².',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q07', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Cerrado: fogo, adensamento e lobo-guará',
    prompt: 'Quase sempre apresentado como inimigo dos ecossistemas, o fogo é, no entanto, indispensável para a preservação das savanas. Pesquisadores brasileiros afirmam que está ocorrendo um processo de adensamento da vegetação nas savanas de todo o mundo, com perda de biodiversidade. No Brasil, a supressão do manejo com o fogo faz com que o Cerrado apresente uma densidade maior de árvores, com características de uma formação vegetal de floresta. O manejo por meio do fogo é um método criterioso: há zoneamento da área total, cronograma de queima e não provoca perda de fauna, sendo bastante distinto do uso de queimadas indiscriminadas. (Adaptado de M. Pivetta. Revista Fapesp, maio de 2020.)\n\nO item b traz a imagem da nota de duzentos reais, que estampa um lobo-guará.',
    subItems: [
      { letter: 'a', prompt: 'Considerando a formação vegetal desse bioma brasileiro, explique por que a formação de uma floresta tem impacto negativo na biodiversidade das plantas endêmicas.' },
      { letter: 'b', prompt: 'O animal estampado nas notas de duzentos reais é símbolo do Cerrado. Cite e explique o principal papel ecológico desse animal para a regeneração do bioma.' },
    ],
    modelAnswer: [
      'Item a: a maior parte da diversidade de plantas do Cerrado está nos estratos herbáceo e arbustivo, ricos em gramíneas e adaptados a muita luz. Quando as árvores se adensam, as copas formam um dossel que sombreia o solo. Com menos luz, essas plantas fazem menos fotossíntese, crescem e se reproduzem menos e perdem a competição, e espécies endêmicas podem desaparecer.',
      'Item b: dispersor de sementes. O lobo-guará é onívoro e come muitos frutos nativos, como a lobeira. As sementes passam intactas pelo tubo digestivo e são eliminadas nas fezes, longe da planta-mãe, porque ele percorre grandes distâncias. Isso leva sementes a áreas degradadas, favorece a germinação e ajuda a recompor a vegetação.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q08', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Temperatura corporal do T. rex: endotermia',
    prompt: 'Com base na termodinâmica e utilizando isótopo de oxigênio (¹⁸O) presente no esmalte dentário, um estudo determinou a temperatura corporal de três amostras de Tyrannosaurus rex (círculos) provenientes do período Cretáceo Superior e comparou com quatro amostras de crocodilianos (quadrados) do mesmo período, conforme mostra a figura. A variação anual da temperatura ambiente estimada para o Cretáceo Superior também é apresentada, assim como as variações da temperatura corporal de animais modernos.\n\nLeitura aproximada da figura: T. rex, amostras entre 35 ºC e 37 ºC, média próxima de 36 ºC; crocodilianos, amostras entre 28 ºC e 33 ºC, média de 30 ºC; ambiente, de menos de 17 ºC a 33 ºC, média de 20,7 ºC. Animais modernos: aves, de 36 ºC a 45 ºC; mamíferos, de 30 ºC a 41 ºC; répteis, de menos de 17 ºC a 37 ºC. (Adaptado de R. J. Flores et al. Science Advances, 2026.)',
    figures: fig('bio-q08', 'Gráfico de temperatura com três amostras de T. rex perto de 36 ºC, quatro de crocodilianos perto de 30 ºC, e barras com as faixas do ambiente, de aves, mamíferos e répteis'),
    subItems: [
      { letter: 'a', prompt: 'Considerando as informações apresentadas, classifique o tipo de termorregulação do T. rex. Justifique a sua resposta utilizando três evidências do estudo.' },
      { letter: 'b', prompt: 'Os animais podem combinar diferentes estratégias para regular a temperatura corporal. Explique uma estratégia comportamental de regulação térmica em répteis e uma estratégia anatômica ou fisiológica de regulação térmica em aves.' },
    ],
    modelAnswer: [
      'Item a: endotérmico: produzia e mantinha calor pelo próprio metabolismo. Evidências: (1) sua temperatura média, perto de 36 ºC, era bem maior que a média do ambiente, 20,7 ºC, e superava até o máximo ambiental; (2) está na faixa de aves e mamíferos modernos, que são endotérmicos; (3) era maior e variava menos que a dos crocodilianos do mesmo período, ectotérmicos, cuja média era de 30 ºC.',
      'Item b: répteis: expor-se ao sol para absorver calor e procurar sombra, água ou toca para não superaquecer. Aves (basta uma): as penas prendem uma camada de ar junto ao corpo, que isola e reduz a perda de calor; o metabolismo alto e os tremores musculares produzem calor; a ofegação, com evaporação de água nas vias respiratórias, resfria.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q09', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Tipos celulares: evolução e expressão gênica',
    prompt: 'Durante muito tempo, os tipos celulares foram definidos principalmente com base em características fenotípicas, como a morfologia e a função. Assim, as células passaram a ser classificadas com base em aspectos estruturais evidentes, tais como células musculares, neurônios e células epiteliais. Porém, estudos recentes sugerem a integração entre aspectos morfológicos, bioquímicos e evolutivos.\n\nNa Figura I, o círculo aparece uma única vez, no ramo ancestral de A, B e C. Na Figura II, o quadrado aparece duas vezes, em ramos separados, um que leva a D e outro que leva a E. (D. Arendt et al. Nature Reviews Genetics, 2016.)',
    figures: fig('bio-q09', 'Duas árvores evolutivas: na Figura I, um círculo no ancestral comum de A, B e C; na Figura II, um quadrado no ramo de D e outro no ramo de E'),
    subItems: [
      { letter: 'a', prompt: 'A Figura I ilustra os tipos celulares A, B e C com fenótipo semelhante (círculo), enquanto a Figura II ilustra os tipos celulares D e E com fenótipo semelhante (quadrado). Identifique e explique o processo evolutivo representado em cada figura.' },
      { letter: 'b', prompt: 'Todas as células somáticas de um organismo possuem, essencialmente, o mesmo material genético. Entretanto, células musculares, neurônios e células epiteliais apresentam estruturas e funções distintas. Defina o que é expressão gênica e descreva como esse processo contribui para a geração e manutenção de diferentes tipos celulares.' },
    ],
    modelAnswer: [
      'Item a: Figura I: evolução divergente a partir de um ancestral comum. O fenótipo surgiu uma vez, no ancestral, e foi herdado por A, B e C (homologia). Figura II: evolução convergente. O fenótipo surgiu de forma independente nos ramos de D e de E; a semelhança não vem do ancestral comum e pode resultar de pressões seletivas parecidas (analogia).',
      'Item b: expressão gênica é o processo pelo qual a informação de um gene é usada para produzir RNA e, em geral, proteína. As células têm os mesmos genes, mas cada tipo ativa uns e silencia outros: a muscular expressa muita actina e miosina; o neurônio, canais iônicos e enzimas de neurotransmissores. Essa expressão diferencial produz proteínas próprias, que dão forma e função à célula. Fatores de transcrição e marcas epigenéticas mantêm o padrão e o passam às células-filhas.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q10', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Encefalização e transplante de coração',
    prompt: 'Considere a letra de “Admirável Chip Novo”, de Pitty (2003). A letra está no caderno oficial, no link da fonte. Nela, alguém que se acreditava vivo descobre que é um robô: “Nada é orgânico, é tudo programado”. Ao reinstalarem o sistema, ele recebe uma lista de ordens, como “Pense, fale, compre, beba / Leia, vote, não se esqueça”.\n\nInspirada no livro Admirável Mundo Novo, de Aldous Huxley, a música continua atual. O livro retrata uma sociedade futurista, totalmente manipulada pela tecnologia, em que as pessoas têm seu comportamento programado para cumprir seu papel na sociedade.',
    subItems: [
      { letter: 'a', prompt: 'A partir da letra de Admirável Chip Novo, indique duas funções cognitivas relacionadas ao sistema nervoso central. Explique uma vantagem evolutiva da encefalização dos animais.' },
      { letter: 'b', prompt: 'Os primeiros transplantes bem-sucedidos de órgãos e tecidos ocorreram no século XX, graças aos avanços da medicina e da tecnologia. Explique as consequências do transplante de um coração para a pessoa receptora, tanto do ponto de vista funcional quanto imunológico.' },
    ],
    modelAnswer: [
      'Item a: duas entre: pensamento (“Pense”), memória (“não se esqueça”) e linguagem (“fale”, “leia”). Encefalização é a concentração de tecido nervoso e de órgãos dos sentidos na região anterior do corpo. Vantagem: o animal que se desloca para a frente percebe e processa primeiro os estímulos do ambiente e coordena respostas mais rápidas e complexas, como achar alimento e fugir de predadores.',
      'Item b: funcional: o novo coração restabelece o bombeamento do sangue; os tecidos voltam a receber oxigênio e nutrientes, e a pessoa ganha sobrevida e qualidade de vida. Imunológica: os antígenos das células do doador (proteínas MHC/HLA) podem ser reconhecidos como estranhos, e os linfócitos T do receptor atacam o órgão, o que causa rejeição. Por isso se busca compatibilidade e se usam imunossupressores, que em troca aumentam o risco de infecções.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q11', topicId: 'bio_botanica', subject: 'Biologia',
    topic: 'Anatomia foliar: folha com paliçádico nas duas faces',
    prompt: 'As folhas são órgãos especializados em fotossíntese e têm uma estrutura que favorece a assimilação de dióxido de carbono (CO₂) pelas plantas. A organização dos tecidos nas folhas nos permite chegar a conclusões sobre o ambiente em que as plantas estão se desenvolvendo e sobre a orientação das folhas em relação à disponibilidade de luz. A figura é uma representação esquemática da organização das células e dos tecidos de uma folha com simetria bilateral.\n\nDe fora para dentro, nas duas faces: 5, camada fina de células, com aberturas formadas pelas células 6; 1, células alongadas e bem juntas. No meio: 2 (quadrados), células soltas, com espaços entre elas; no centro, um feixe com 3 (círculos cinzas) e 4 (círculos brancos).',
    figures: fig('bio-q11', 'Corte de folha com epiderme e células alongadas nas duas faces, células quadradas espaçadas no meio e um feixe central; números de 1 a 6 indicam cada parte'),
    subItems: [
      { letter: 'a', prompt: 'Nomeie os conjuntos de células indicados pelos números 2 e 5, e classifique os tipos de tecidos de cada um desses conjuntos de células.' },
      { letter: 'b', prompt: 'Considerando a representação esquemática, qual seria a posição mais provável da folha em relação à superfície do solo? Justifique a sua resposta. A fotossíntese é um processo essencial para a vida oxigênica em nosso planeta. Qual(is) o(s) número(s) do esquema que indica(m) as células onde é produzido o oxigênio que respiramos?' },
    ],
    modelAnswer: [
      'Item a: 2: parênquima clorofiliano lacunoso (esponjoso), tecido fundamental, de preenchimento. 5: epiderme, tecido de revestimento (dérmico).',
      'Item b: perpendicular ao solo, isto é, vertical. O parênquima paliçádico (1), tecido que mais capta luz, aparece nas duas faces, sinal de que ambas recebem luz de modo parecido. Em uma folha horizontal, ele costuma ficar só na face de cima. O oxigênio é produzido nas células com cloroplastos: 1 (paliçádico), 2 (lacunoso) e 6 (células-guarda dos estômatos).',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q12', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Álcool na adolescência, homeostase e hormônios sexuais',
    prompt: 'A Organização Mundial de Saúde afirma que não existe uma quantidade segura de bebida alcoólica que não faça mal à saúde, sendo o consumo de álcool por adolescentes um grave problema de saúde pública. Quanto mais cedo se inicia o consumo, maior é a probabilidade de o jovem desenvolver dependência química e alcoólica na vida adulta. (Adaptado de WHO. Alcohol, 2024.)\n\nPorcentagem de consumo de álcool por adolescentes de 14 a 17 anos, no Levantamento Nacional de Álcool e Drogas (LENAD), em 2006, 2012 e 2023:\nTotal: 39,1%; 32,7%; 27,6%\nMasculino: 42,3%; 31,3%; 25,8%\nFeminino: 35,7%; 34,2%; 29,5%\n(Unifesp, LENAD III, 2025.)',
    figures: fig('bio-q12', 'Gráfico de barras do consumo de álcool por adolescentes em 2006, 2012 e 2023, no total e por sexo, com queda nos três grupos'),
    subItems: [
      { letter: 'a', prompt: 'Explique o que podemos concluir a partir dos dados em relação ao consumo de álcool total e quando segmentado por sexo ao longo dos levantamentos.' },
      { letter: 'b', prompt: 'O consumo de bebidas alcoólicas altera a regulação da homeostase, influenciando significativamente o eixo hipotálamo-hipófise-gonadal em homens e mulheres. Defina o que é homeostase corporal. Cite um hormônio gonadal masculino e um feminino e indique uma função primária para cada.' },
    ],
    modelAnswer: [
      'Item a: o consumo total caiu em cada levantamento, de 39,1% para 27,6%. Caiu nos dois sexos, mas muito mais no masculino (de 42,3% para 25,8%, 16,5 pontos percentuais) que no feminino (de 35,7% para 29,5%, 6,2 pontos). Com isso houve inversão: em 2006, os meninos bebiam mais; desde 2012, a porcentagem é maior entre as meninas.',
      'Item b: homeostase é a capacidade do corpo de manter o meio interno em equilíbrio, dentro de faixas estáveis (temperatura, glicemia, pH, hormônios), apesar das mudanças externas e internas. Masculino: testosterona, que estimula a espermatogênese e o desenvolvimento dos órgãos genitais e dos caracteres sexuais secundários. Feminino (basta um): estrógeno, que desenvolve útero e caracteres sexuais secundários e atua no ciclo menstrual; ou progesterona, que prepara e mantém o endométrio para a gestação.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q13', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Reprodução assexuada e frequência do alelo de resistência',
    prompt: 'A reprodução assexuada é uma modalidade reprodutiva que permite aos organismos gerar descendentes sem recorrer à cópula. Esse tipo de reprodução é encontrado em bactérias, fungos, plantas e alguns animais.',
    subItems: [
      { letter: 'a', prompt: 'Cite um método de reprodução assexuada que pode ocorrer em esponjas-do-mar e um em planárias. Indique uma vantagem e uma desvantagem da reprodução assexuada.' },
      { letter: 'b', prompt: 'Uma população de insetos se reproduz sexuadamente e apresenta um gene relacionado à resistência a um determinado inseticida, com dois alelos, R e r, sendo R o alelo associado à resistência. Antes da aplicação do produto, a população era composta por 30 indivíduos RR, 50 Rr e 20 rr. Após a aplicação, sobreviveram 30 indivíduos RR, 40 Rr e 5 rr. O alelo R tornou-se mais ou menos frequente entre os indivíduos sobreviventes? Elabore sua resposta numericamente. Explique uma possível consequência dessa alteração de frequência alélica para a geração seguinte dos insetos.' },
    ],
    modelAnswer: [
      'Item a: esponjas: brotamento (ou formação de gêmulas). Planárias: fragmentação, com regeneração de cada pedaço. Vantagem: dispensa parceiro e gera muitos descendentes em pouco tempo. Desvantagem: baixa variabilidade genética, o que deixa a população mais vulnerável a mudanças do ambiente.',
      'Item b: mais frequente. Antes: (2 × 30 + 50)/200 = 110/200 = 55%. Depois, com 75 sobreviventes e 150 alelos: (2 × 30 + 40)/150 = 100/150 ≈ 66,7%. O inseticida selecionou os portadores de R. A geração seguinte deve ter maior proporção de insetos resistentes, e o produto perde eficácia no controle da população.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q14', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Hidrogênio verde: eletrólise da água e rendimento de 55%',
    prompt: 'Notícia: “A primeira instalação permanente de produção, armazenamento e reabastecimento de hidrogênio de nível comercial da Toyota utiliza um eletrolisador de água de 200 kW de potência com capacidade para produzir até 80 kg de hidrogênio por dia. A energia para o eletrolisador é extraída da combinação de um painel solar de 87 kW, um sistema de armazenamento de energia em baterias de 100 kW e da rede elétrica, dependendo da disponibilidade de cada fonte no momento.” (Adaptado de Toyota Australia, 2021.)\n\nDepois de ler a notícia, um especialista no assunto fez o seguinte comentário: “a notícia informa uma produção de hidrogênio de 80 kg/dia, com o eletrolisador funcionando numa potência de 200 kW. Portanto, uma eficiência de cerca de 55%, o que é bom, embora não seja brilhante.”\n\nDado: massa molar do H₂ = 2 g/mol.',
    subItems: [
      { letter: 'a', prompt: 'Com base na notícia acima, cite e comente dois aspectos ambientais positivos do referido projeto.' },
      { letter: 'b', prompt: 'Conforme descrito, o processo de produção de hidrogênio se baseia na eletrólise da água. Considerando que a entalpia padrão de formação da água é de −237 kJ/mol, explique como o especialista elaborou suas considerações quantitativas a respeito da eficiência energética (55%) do processo.' },
    ],
    modelAnswer: [
      'Item a: (1) o hidrogênio, ao queimar ou alimentar uma célula a combustível, produz água, sem emitir CO₂ nem os óxidos de enxofre dos combustíveis fósseis. (2) Parte da energia vem do sol, fonte renovável; as baterias guardam essa energia e reduzem o uso da rede.',
      'Item b: se formar 1 mol de água libera 237 kJ, decompô-la consome 237 kJ por mol de H₂. Energia útil: 80 000 g / 2 g/mol = 4,0 × 10⁴ mol; 4,0 × 10⁴ × 237 = 9,48 × 10⁶ kJ por dia. Energia fornecida: 200 kJ/s × 86 400 s = 1,73 × 10⁷ kJ por dia. Rendimento: 9,48 × 10⁶ / 1,73 × 10⁷ ≈ 0,55, ou 55%. (O valor −237 kJ/mol é o do enunciado; nas tabelas, ele corresponde à energia de Gibbs de formação da água líquida.)',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q15', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Gelo em água pura e salgada: variáveis e convecção',
    prompt: 'Os personagens Rango e Dina, químicos, resolveram mostrar um experimento para seu neto. Eles sabiam que o sal muda a temperatura de fusão do gelo, conhecimento utilizado em países em que neva para minimizar os problemas do gelo em estradas e ruas.\n\nDina propôs que o neto previsse em que condição o gelo derreteria mais rapidamente: em água pura ou em água com sal (NaCl). Antes, os dois testaram. Usaram 200 mL de água salgada e 200 mL de água pura, ambas a 20 ºC, e colocaram em cada líquido um cubo de gelo de mesmo tamanho e formato. Enquanto derretiam, ambos os cubos flutuavam. O cubo de gelo derreteu mais rapidamente em água pura.\n\nRango e Dina: “Como assim?”, exclamaram os dois ao mesmo tempo, intrigados com o resultado.\n\nNa figura, o gelo contém corante azul. Na água pura, a cor desce em correntes por todo o copo. Na água salgada, ela fica em uma camada na superfície.',
    figures: fig('bio-q15', 'Dois copos antes e depois: na água pura, o corante do gelo desce em correntes; na água salgada, fica em uma camada azul na superfície'),
    subItems: [
      { letter: 'a', prompt: 'Em experimentos, denomina-se variável independente a causa ou o fator que se altera de forma intencional; variável dependente, o resultado ou a resposta obtida; e variável independente controlada, aquela que é fixada. No experimento de Rango e Dina, selecione a variável independente e a dependente que eles escolheram e justifique cada uma dessas escolhas.' },
      { letter: 'b', prompt: 'Por que Rango e Dina se surpreenderam, considerando o que ocorre com a fusão do gelo na presença de sal? Observe a imagem e considere o que ocorre a partir da adição do gelo nos líquidos. Explique o resultado final quanto ao tempo de derretimento do gelo nos dois líquidos.' },
    ],
    modelAnswer: [
      'Item a: independente: a presença ou não de sal na água, único fator que eles mudaram de propósito. Dependente: o tempo de derretimento do gelo, o resultado observado, que depende do líquido. Volume, temperatura inicial, tamanho e formato do cubo foram controlados.',
      'Item b: o sal abaixa a temperatura de fusão do gelo (efeito crioscópico), então eles esperavam que o gelo derretesse antes na água salgada. O que decidiu foi a transferência de calor. Na água pura, a água fria do degelo é mais densa que a água a 20 ºC e afunda: formam-se correntes de convecção que trazem água mais quente ao cubo. Na água salgada, mais densa, a água doce do degelo fica na superfície, como uma camada fria em volta do gelo, que freia a convecção. Além disso, o cubo flutua mais alto, com menos área submersa. Recebe calor mais devagar e demora mais a derreter.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q16', topicId: 'qui_radioatividade', subject: 'Química',
    topic: 'Fusão DT e fissão do urânio: combustível, resíduos e energia',
    prompt: 'A demanda energética tem sido cada vez mais elevada, o que reacende as discussões sobre a produção de energia elétrica por meio de reatores nucleares.\n\nFissão: a energia nuclear comercial é gerada, principalmente, a partir de ²³⁵U, cuja fissão de um núcleo gera 200 MeV. Os reatores usam esse isótopo enriquecido a ~4%, enquanto, no minério natural, apenas 0,72% é de ²³⁵U; o restante é, basicamente, ²³⁸U. Formam-se elementos radioativos mais leves, como ¹³⁷Cs (t½ de 30 anos), e mais pesados, como ²³⁹Pu (t½ de 24 110 anos), além do ²³⁸U restante.\n\nFusão: a mais investigada hoje se baseia na reação dos dois isótopos mais pesados do hidrogênio, deutério (²H) e trítio (³H), denominada DT. Cada evento DT gera 17,6 MeV. O ²H é obtido da água natural, que contém cerca de 150 ppm desse isótopo, enquanto o ³H é obtido sinteticamente em reatores. Essa fusão gera um átomo de ⁴He e um nêutron; este se direciona a um manto contendo ⁶Li, dando origem a um átomo de ⁴He e um de ³H, que reabastece o reator. A energia liberada é coletada por um fluido refrigerante que circula pelo reator.\n\nNúmeros atômicos: H, 1; He, 2; Li, 3.',
    subItems: [
      { letter: 'a', prompt: 'Descreva como a energia gerada no processo pode ser convertida em energia elétrica. Escreva as duas equações nucleares correspondentes aos processos que ocorrem no evento DT descritos no texto.' },
      { letter: 'b', prompt: 'Do ponto de vista da obtenção do combustível, do gerenciamento dos resíduos e da energia produzida, justifique por que o processo de fusão nuclear é o mais investigado nos dias de hoje como alternativa para a produção de energia nuclear.' },
    ],
    modelAnswer: [
      'Item a: o fluido refrigerante retira o calor do reator e aquece água, que vira vapor. O vapor gira uma turbina ligada a um gerador, que transforma a energia mecânica em elétrica por indução eletromagnética. Equações: ²₁H + ³₁H → ⁴₂He + ¹₀n; ⁶₃Li + ¹₀n → ⁴₂He + ³₁H.',
      'Item b: combustível: o deutério vem da água, abundante, e o trítio é reposto no próprio reator, a partir do lítio; o ²³⁵U é só 0,72% do urânio e exige mineração e enriquecimento. Resíduos: a reação DT forma hélio, estável, e o trítio é reaproveitado; a fissão deixa ¹³⁷Cs e ²³⁹Pu, que exigem guarda segura por centenas ou milhares de anos. (Os nêutrons podem tornar radioativas partes do reator de fusão, mas sem esses resíduos do combustível.) Energia por massa: fusão, 17,6/5 ≈ 3,5 MeV/u; fissão, 200/235 ≈ 0,85 MeV/u, cerca de 4 vezes menos.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q17', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Diagrama de fases da água e proporção dos reagentes',
    prompt: 'MacGyver foi um seriado televisivo famoso entre 1985 e 1992. Num dos episódios, o agente secreto consegue sair de uma câmara frigorífica (abaixo de 0 ºC) conduzindo água líquida para o interior da fechadura, buscando romper o mecanismo de travamento.\n\nO diagrama de estados da água, incompleto, tem pressão (atm) no eixo vertical e temperatura (ºC) no horizontal. Três linhas partem do ponto triplo: a 1 sobe, levemente inclinada para a esquerda; a 2 sobe para a direita; a 3 desce para a esquerda. Há três retângulos vazios para os estados físicos: um à esquerda, entre as linhas 1 e 3; um acima, entre 1 e 2; e um abaixo da linha 2.\n\nDados do item b (equações do enunciado, entre nitrato de amônio e éter etílico):\n(A) 24 NH₄NO₃(s) + 1 C₄H₁₀O(l) → 21 N₂(g) + 4 CO₂(g) + 53 H₂O(g) + 6 NO₂(g)\n(B) 24 NH₄NO₃(s) + 2 C₄H₁₀O(l) → 24 N₂(g) + 8 CO₂(g) + 58 H₂O(g)\n(C) 24 NH₄NO₃(s) + 4 C₄H₁₀O(l) → 24 N₂(g) + 2 CO₂(g) + 68 H₂O(g) + 4 CO(g) + 10 C(s)',
    figures: fig('bio-q17', 'Diagrama de fases da água com três linhas numeradas que saem do ponto triplo e três retângulos vazios para os estados físicos'),
    subItems: [
      { letter: 'a', prompt: 'MacGyver concluiu, com base no diagrama de fases da água, que a introdução de água líquida na fechadura poderia levar ao seu rompimento. Mostre como ele raciocinou: (i) complete o diagrama, indicando o estado físico de cada retângulo; (ii) escolha a linha de equilíbrio que se aplica à resolução do caso; (iii) informe se ela tem inclinação positiva ou negativa; (iv) associe essa inclinação à variação de volume da água quando ocorre a transição de fase.' },
      { letter: 'b', prompt: 'Em outro momento, uma explosão produz uma fumaça branca. O resultado visual depende da proporção entre os reagentes. Considerando as três possibilidades dadas: (i) identifique qual foi a proporção estequiométrica utilizada. Justifique. (ii) Se não tivesse sido utilizada essa estequiometria, quais seriam os possíveis resultados visuais? Justifique.' },
    ],
    modelAnswer: [
      'Item a: (i) à esquerda, sólido; acima, entre as linhas 1 e 2, líquido; abaixo da linha 2, gasoso (vapor). (ii) Linha 1, do equilíbrio entre sólido e líquido. (iii) Negativa. (iv) A inclinação negativa mostra que aumentar a pressão favorece o líquido, ou seja, o líquido ocupa menos volume que o gelo. Logo, ao congelar, a água se expande: dentro da fechadura fria, o gelo pressiona as peças e pode rompê-las.',
      'Item b: (i) a proporção B, 24 : 2: seus produtos são N₂, CO₂ e H₂O, gases incolores. O vapor de água se condensa em gotículas ao se expandir e esfriar, e a névoa parece uma fumaça branca. (ii) Na proporção A, a cor seria castanho-avermelhada, por causa do NO₂. Na proporção C, com excesso de éter, seria preta, pela fuligem, o C(s) da combustão incompleta.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2027_bio_q18', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Biomassa: processos de conversão e etanol de cana e milho',
    prompt: 'A crescente demanda por fontes de energia renováveis tem estimulado o desenvolvimento de diferentes processos de conversão da biomassa. Resíduos e matérias-primas de origem vegetal, animal ou agroindustrial podem ser transformados em combustíveis, energia térmica e outros produtos de interesse, contribuindo para a redução do consumo de combustíveis fósseis. Dentre os diversos produtos, o etanol ocupa posição de destaque por sua ampla utilização como biocombustível.\n\nProcessos: 1, combustão; 2, digestão anaeróbia; 3, fermentação; 4, transesterificação; 5, gaseificação.\nProdutos: etanol (C₂H₅OH); biodiesel (RCOOR’); biogás (CH₄ + CO₂); calor/vapor; gás de síntese (CO + H₂).\n\nComposição percentual aproximada:\nMilho: proteínas 10; lipídios 5; carboidratos 2; amido 71; água, não informada.\nCana-de-açúcar: proteínas 1; lipídios, não informados; carboidratos 12; amido, não informado; água 71.',
    figures: fig('bio-q18', 'Duas colunas para relacionar: processos de conversão numerados de 1 a 5 e produtos gerados, com quadradinhos vazios'),
    subItems: [
      { letter: 'a', prompt: 'Correlacione cada processo de conversão da biomassa com o principal produto gerado, escrevendo o número correspondente a cada produto.' },
      { letter: 'b', prompt: 'Considere que, no Brasil, a produtividade média por hectare cultivado de cana-de-açúcar é de 73 toneladas e a de milho é de 5,5 toneladas. Assuma também que a produção de etanol a partir da cana é de 9% m/m e a partir do milho é de 40% m/m. Qual cultura seria mais rentável em termos da produção de etanol por hectare cultivado? Justifique mostrando seus cálculos. Considerando, exclusivamente, as composições químicas da tabela, explique por que o milho apresenta maior produção de etanol por massa em relação à cana-de-açúcar.' },
    ],
    modelAnswer: [
      'Item a: etanol, 3 (fermentação); biodiesel, 4 (transesterificação); biogás, 2 (digestão anaeróbia); calor/vapor, 1 (combustão); gás de síntese, 5 (gaseificação).',
      'Item b: cana: 73 × 0,09 = 6,57 t de etanol por hectare. Milho: 5,5 × 0,40 = 2,2 t por hectare. A cana é mais rentável por hectare, cerca de 3 vezes. Por massa, o milho rende mais porque tem 71% de amido, que é hidrolisado em glicose e depois fermentado, além de 2% de outros carboidratos: 73% fermentáveis. A cana tem só 12% de carboidratos e 71% de água.',
    ],
    suggestedMinutes: 13,
  },
];
