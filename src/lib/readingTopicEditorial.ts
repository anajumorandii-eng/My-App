import type { ReadingSubjectKey } from './readingIdentity';

export type ReadingPrompt = readonly [label: string, question: string];
export type ReadingEditorial = {
  title?: string;
  deck: string;
  art: string;
  mapTitle: string;
  steps: readonly (readonly [label: string, detail: string])[];
  prompt?: ReadingPrompt;
};

type ReadingTopic = ReadingEditorial & { match: RegExp };

const topics: Record<ReadingSubjectKey, ReadingTopic> = {
  matematica: {
    match: /\b(?:funcao constante e funcao afim|funcao afim)\b/,
    art: '/reading/editorial/matematica.webp',
    deck: 'Leia a regra, a reta e o contexto como três formas da mesma relação.',
    mapTitle: 'Da regra à reta',
    steps: [
      ['Valor inicial', 'Em y = ax + b, b é o valor de y quando x = 0.'],
      ['Variação', 'O coeficiente a mostra quanto y muda a cada unidade de x.'],
      ['Leitura do gráfico', 'Cruze o sentido da reta com o significado das grandezas.'],
    ],
    prompt: ['Interprete os coeficientes', 'Se só o valor inicial mudar, como a reta se desloca e o que acontece com sua inclinação?'],
  },
  fisica: {
    match: /\b(?:temperatura calor e seus mecanismos de transferencia|calor temperatura e mudancas de estado)\b/,
    art: '/reading/editorial/termologia.webp',
    deck: 'Separe a transferência de energia do efeito que ela produz.',
    mapTitle: 'O que acontece com a energia',
    steps: [
      ['Diferença de temperatura', 'Identifique a condição que permite a transferência espontânea de calor.'],
      ['Transferência', 'Reconheça se o processo envolve condução, convecção ou radiação.'],
      ['Resposta do sistema', 'Compare a variação de temperatura com a mudança de estado.'],
    ],
    prompt: ['Interprete o patamar', 'Se a temperatura permanece constante durante uma mudança de estado, o que a energia transferida está produzindo?'],
  },
  quimica: {
    match: /\btermoquimica(?: i| ii)?\b/,
    art: '/reading/editorial/termoquimica.webp',
    deck: 'Compare a troca de energia em relação ao sistema químico.',
    mapTitle: 'Da reação ao sinal de ΔH',
    steps: [
      ['Defina o sistema', 'Separe a reação do que está ao seu redor.'],
      ['Identifique a troca', 'Determine se a reação absorve ou libera calor.'],
      ['Leia a entalpia', 'Compare produtos e reagentes para justificar o sinal de ΔH.'],
    ],
    prompt: ['Inverta a transformação', 'O que acontece com o sinal e o módulo de ΔH se você inverter a mesma equação química?'],
  },
  biologia: {
    match: /\b(?:morfofisiologia vegetal caules e folhas|caules e folhas)\b/,
    art: '/reading/editorial/biologia.webp',
    deck: 'Relacione as estruturas da planta às condições em que ela vive.',
    mapTitle: 'Da estrutura à adaptação',
    steps: [
      ['Caule', 'Localize as estruturas associadas a sustentação e transporte.'],
      ['Folha', 'Relacione a superfície foliar à fotossíntese e às trocas gasosas.'],
      ['Ambiente', 'Explique como uma adaptação altera o balanço entre ganho de carbono e perda de água.'],
    ],
    prompt: ['Compare duas folhas', 'Que vantagem uma folha com área menor pode ter num ambiente seco? Qual função ela ainda precisa cumprir?'],
  },
  historia: {
    match: /\brevolucao industrial\b/,
    art: '/reading/editorial/revolucao-industrial.webp',
    deck: 'Acompanhe como a fábrica mudou a produção, o trabalho e a vida urbana.',
    mapTitle: 'Da produção às relações de trabalho',
    steps: [
      ['Condições', 'Identifique o que favoreceu a industrialização e em que contexto.'],
      ['Transformações', 'Compare a organização da manufatura com a disciplina fabril.'],
      ['Conflitos', 'Use uma evidência para ligar novas condições de trabalho às formas de resistência.'],
    ],
    prompt: ['Relacione fábrica e sociedade', 'Qual mudança na organização do trabalho ajuda a explicar uma das resistências apresentadas no texto?'],
  },
  geografia: {
    match: /\bcoordenadas geograficas\b/,
    art: '/reading/editorial/coordenadas.webp',
    deck: 'Localize um ponto cruzando paralelos e meridianos.',
    mapTitle: 'Leia a posição no globo',
    steps: [
      ['Latitude', 'Meça a distância angular ao Equador, para norte ou para sul.'],
      ['Longitude', 'Meça a distância angular a Greenwich, para leste ou para oeste.'],
      ['Cruzamento', 'Encontre a interseção entre o paralelo e o meridiano indicados.'],
    ],
    prompt: ['Compare dois pontos', 'Dois lugares têm a mesma latitude e longitudes diferentes. O que eles compartilham no mapa?'],
  },
  filosofia: {
    match: /\b(?:nascimento da filosofia|do mito ao logos)\b/,
    art: '/reading/editorial/filosofia.webp',
    deck: 'Compare como explicações míticas e argumentos filosóficos sustentam suas respostas.',
    mapTitle: 'Da pergunta à justificativa',
    steps: [
      ['Pergunta', 'Identifique o que se tenta explicar.'],
      ['Justificativa', 'Compare o papel da tradição, das razões e do debate.'],
      ['Continuidade', 'Pergunte quais formas de pensar podem conviver num mesmo período.'],
    ],
    prompt: ['Examine a diferença', 'O que muda no modo de sustentar uma explicação quando ela pode ser discutida e contestada?'],
  },
  sociologia: {
    match: /\b(?:surgimento da sociologia|origens da sociologia)\b/,
    art: '/reading/editorial/sociologia.webp',
    deck: 'Relacione as transformações sociais à formação de um campo de estudo.',
    mapTitle: 'Das mudanças sociais às perguntas sociológicas',
    steps: [
      ['Transformações', 'Situe as mudanças políticas, urbanas e econômicas.'],
      ['Problemas', 'Observe o que elas alteram no trabalho e na vida coletiva.'],
      ['Investigação', 'Identifique como esses problemas viram objeto de pesquisa.'],
    ],
    prompt: ['Transforme um fato em pergunta', 'Que pergunta sociológica você faria sobre uma mudança social citada no capítulo? Que evidência procuraria?'],
  },
  literatura: {
    match: /\ba arte e suas linguagens\b/,
    art: '/reading/literature.png',
    deck: 'Observe como cada linguagem artística constrói sentido com seus próprios recursos.',
    mapTitle: 'Da forma à interpretação',
    steps: [
      ['Linguagem', 'Identifique o meio em que cada obra se realiza.'],
      ['Recurso', 'Compare escolhas como ritmo, imagem, composição ou voz.'],
      ['Efeito', 'Relacione uma escolha formal ao sentido que você atribui à obra.'],
    ],
    prompt: ['Compare os meios', 'O que pode se perder ou se transformar quando uma obra passa de uma linguagem artística para outra?'],
  },
  redacao: {
    match: /\b(?:a dissertacao no vestibular|dissertacao argumentativa)\b/,
    art: '/reading/editorial/redacao.webp',
    deck: 'Acompanhe a relação entre proposta, tese e desenvolvimento.',
    mapTitle: 'Da proposta à revisão do texto',
    steps: [
      ['Recorte', 'Identifique a tarefa e o problema que precisam ser respondidos.'],
      ['Tese', 'Verifique se a posição é clara e responde ao recorte.'],
      ['Argumentação', 'Confira como cada parágrafo contribui para sustentar a tese.'],
    ],
    prompt: ['Teste o argumento', 'Qual trecho sustenta diretamente a tese? Se ele fosse retirado, o que ficaria sem demonstração?'],
  },
  portugues: {
    match: /\blingua um sistema complexo\b/,
    art: '/reading/editorial/portugues.webp',
    deck: 'Veja como as escolhas linguísticas funcionam em situações concretas de uso.',
    mapTitle: 'Da estrutura linguística ao uso',
    steps: [
      ['Sistema', 'Identifique o que permite construir e interpretar enunciados.'],
      ['Contexto', 'Observe como situação e interlocutores influenciam as escolhas.'],
      ['Variação', 'Compare usos e explique o que muda de uma situação para outra.'],
    ],
    prompt: ['Altere a situação', 'Como você ajustaria um enunciado para outro interlocutor? O que mudaria no registro e no efeito de sentido?'],
  },
  leitura: {
    match: /\bfatores de textualidade\b/,
    art: '/reading/editorial/leitura.webp',
    deck: 'Observe como a organização do texto e a situação de leitura se relacionam.',
    mapTitle: 'Como um texto ganha sentido',
    steps: [
      ['Coesão', 'Localize marcas que conectam frases e partes do texto.'],
      ['Coerência', 'Reconstrua as relações que dão unidade ao conjunto.'],
      ['Situação', 'Considere quem produz o texto, para quem e com qual finalidade.'],
    ],
    prompt: ['Teste uma ligação', 'Escolha uma passagem e retire um conectivo. O leitor ainda consegue reconstruir a relação entre as ideias?'],
  },
  ingles: {
    match: /\btext comprehension taxonomy and terminology\b/,
    art: '/reading/editorial/ingles.webp',
    deck: 'Use a pergunta para decidir o que procurar no texto em inglês.',
    mapTitle: 'Da pergunta à evidência no texto',
    steps: [
      ['Comando', 'Identifique se precisa localizar, resumir ou inferir.'],
      ['Estratégia', 'Escolha entre uma leitura rápida do conjunto e uma busca por detalhe.'],
      ['Evidência', 'Marque as palavras que sustentam a resposta.'],
    ],
    prompt: ['Distinga duas tarefas', 'Que pista serve para localizar um fato explícito? Que informação extra você precisa para sustentar uma inferência?'],
  },
  atualidades: {
    match: /\bcop\s*30\b/,
    art: '/reading/editorial/cop30.webp',
    deck: 'Distinga o que a conferência discutiu, decidiu e deixou para implementação.',
    mapTitle: 'Da negociação aos efeitos',
    steps: [
      ['Atores', 'Localize participantes, posições e responsabilidades.'],
      ['Decisões', 'Separe compromissos, propostas e pontos que ficaram em aberto.'],
      ['Implementação', 'Identifique a evidência necessária para avaliar se houve avanço.'],
    ],
    prompt: ['Verifique uma afirmação', 'Escolha um resultado apresentado. Qual fonte ou indicador permitiria acompanhar sua implementação?'],
  },
};

export function readingTopicEditorial(subject: ReadingSubjectKey, scope: string) {
  // Um perfil de um único capítulo pode dar a impressão de cobrir todos os recortes de uma revisão combinada.
  if (/\+|\s·\s|;/.test(scope)) return undefined;
  const normalized = scope.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
  const topic = topics[subject];
  return topic.match.test(normalized) ? topic : undefined;
}
