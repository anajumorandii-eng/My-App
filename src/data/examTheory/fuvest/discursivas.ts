// Temas da 2ª fase da Fuvest no caderno de Direito: as 10 questões de
// Português do 1º dia e as quatro primeiras de Geografia, História e
// Matemática do 2º, de 2023 a 2026 (88 questões, todas no Treino de 2ª Fase).
// Os tipos de cobrança citam as questões no formato "2026 p05" (Português,
// questão 05) e "2025 g03" (Geografia, G03); o teste confere que as 88
// aparecem e que cada código existe no banco. Exemplos e treinos são autorais.
//
// O que organiza tudo: a Fuvest dá um material (texto, imagem, mapa, tabela)
// e escalona os itens — o primeiro pede leitura ou identificação, os seguintes
// pedem o conhecimento que explica o material. Resposta que ignora o material,
// ou que só o parafraseia, perde nos dois lados.

import type { DiscursiveTheme } from '../types';

const md = String.raw;

export const fuvestDiscursiveThemes: DiscursiveTheme[] = [
  // ───────────────────────── Português ─────────────────────────
  {
    id: 'por-obra-da-lista',
    subject: 'Português',
    title: 'Obra da lista em diálogo com outro texto',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Quase metade das questões de Português parte de uma obra da lista obrigatória, e quase nunca sozinha: o trecho vem ao lado de outro texto (Carl Sagan com *Nebulosas*, Antonio Candido com *Memórias de Martha*, Quintana e Marx com *Quincas Borba*), de outra obra (*As meninas* com *Canção para ninar menino grande*) ou de uma imagem (a foto da missa da Abolição, a capa de Bertina Lopes, as escolas do século XIX com o *Opúsculo humanitário*). O item (a) costuma pedir o que está no trecho; o (b), o que só sabe quem leu o livro inteiro.`,
    explanation: md`### O que a banca mede
A pergunta não é "o que acontece no livro", e sim **como a obra conversa com o outro texto**. O texto de apoio dá uma chave de leitura (o cortiço como "centro de convergência", a farsa e a tragédia de Marx, o expressionismo de Van Gogh) e a questão pergunta se ela serve ou não para a obra. Às vezes a resposta certa é **não**: em *Memórias de Martha* o cortiço é lugar de passagem, ao contrário do que Candido diz de *O cortiço*; em *Os ratos* o expressionismo **afasta** o romance do regionalismo de 1930.

### As três operações que se repetem
1. **Aplicar o conceito do texto de apoio à obra** — e dizer onde ele funciona e onde não.
2. **Comparar duas obras** pelo mesmo eixo (a memória, a violência, o amor), apontando semelhança **e** diferença.
3. **Ler um elemento do trecho à luz do enredo inteiro**: a miopia de Miguilim que só se explica no fim de "Campo Geral", a loucura de Rubião que termina em Barbacena, a velhice de Celestino que repete o porão do navio.

### As listas dos ciclos 2027 a 2029
**Ciclo 2027:** *Opúsculo Humanitário* (Nísia Floresta), *Nebulosas* (Narcisa Amália), *Memórias de Martha* (Júlia Lopes de Almeida), *Caminho de Pedras* (Rachel de Queiroz), *A Paixão Segundo G.H.* (Clarice Lispector), *Geografia* (Sophia de Mello Breyner Andresen), *Balada de Amor ao Vento* (Paulina Chiziane), *Canção para Ninar Menino Grande* (Conceição Evaristo) e *A Visão das Plantas* (Djaimilia Pereira de Almeida). A prova de 2026 já usou cinco delas. **Ciclo 2028:** saem *Opúsculo Humanitário* e *Caminho de Pedras*; entram *Conselhos à Minha Filha* (Nísia Floresta) e *João Miguel* (Rachel de Queiroz). **Ciclo 2029:** saem *Memórias de Martha*, *A Paixão Segundo G.H.* e *Balada de Amor ao Vento*; entram *Dom Casmurro* (Machado de Assis), *Nós Matamos o Cão Tinhoso!* (Luís Bernardo Honwana) e *Incidente em Antares* (Erico Verissimo).

### Como escrever
Uma tese curta que responde à pergunta ("Não: em *Memórias de Martha* o cortiço é passagem"), a prova no trecho (com aspas) e um dado da obra que o trecho não mostra. Quem só parafraseia o trecho fica no meio da nota.`,
    applications: [
      md`**Todas as obras da lista**: o mesmo roteiro serve para qualquer uma, inclusive as que ainda não caíram (*Caminho de pedras*, *A paixão segundo G. H.*, *Geografia*, *Balada de amor ao vento*).`,
      md`**Redação**: a coletânea da Fuvest traz trechos literários (Machado, Carla Madeira, Sophia, Graciliano); ler literatura como argumento é a mesma habilidade.`,
      md`**História**: obras como o *Opúsculo* e o *Romanceiro* pedem o contexto histórico (educação da mulher no século XIX, Inconfidência).`,
    ],
    strategy: [
      md`Comece respondendo **sim ou não** quando a pergunta permitir; depois justifique.`,
      md`Use pelo menos um trecho entre aspas e um fato do enredo que não está no trecho.`,
      md`Na comparação, escreva explicitamente "nos dois…" (semelhança) e "mas em X… enquanto em Y…" (diferença).`,
      md`Revise as obras da lista pelos eixos que a banca usa: memória, violência, condição da mulher, raça, colonização.`,
    ],
    examples: [
      {
        title: 'Conceito do texto de apoio que não serve',
        prompt: md`Um crítico diz que, num romance, "o espaço determina o destino das personagens". Em *Memórias de Martha*, isso vale para o cortiço?`,
        steps: [md`Tese: não.`, md`Prova: Martha e a mãe saem do cortiço quando ela se torna professora.`, md`Fecho: o que muda o destino é a educação, não o meio.`],
      },
    ],
    discursive: {
      prompt: md`Um crítico afirma que a literatura de Conceição Evaristo transforma a memória individual em memória coletiva. (a) Explique essa afirmação a partir de *Canção para ninar menino grande*. (b) Compare o papel da memória nesse romance com o de outra obra da lista à sua escolha.`,
      modelAnswer: [
        md`(a) A narradora se apresenta como testemunha que recolhe as histórias de várias mulheres ligadas ao mesmo homem; ao escrevê-las ("escrevivência"), faz da experiência de cada uma — mulheres negras, de cidades do interior — um retrato comum, uma irmandade.`,
        md`(b) Exemplo com *A visão das plantas*: lá a memória é tormento individual — o velho Celestino é perseguido pelos crimes do navio negreiro e não a transforma em nada coletivo. Em Evaristo, lembrar é missão e construção de comunidade; em Djaimilia, é castigo e isolamento.`,
      ],
      scoring: [md`Ideia de testemunho e escrevivência com dado do romance.`, md`Passagem do individual ao coletivo.`, md`Comparação com outra obra, com semelhança ou diferença explícita.`],
    },
    patterns: [
      {
        title: 'Conceito de um texto de apoio aplicado à obra',
        questions: ['2026 p01', '2026 p07', '2024 p08', '2025 p04', '2023 p10'],
        asks: md`Elementos do cosmos de Sagan em *Nebulosas*; o cortiço de Candido em *Memórias de Martha*; tragédia e farsa de Marx em Rubião; expressionismo em *Os ratos*; o nacionalismo de Mário de Andrade e o título de Drummond.`,
        solve: [md`Diga se o conceito serve e em que medida.`, md`Prove com o trecho e com um fato da obra.`],
        distractors: md`Perde ponto quem repete o conceito sem testá-lo na obra, ou quem concorda com ele quando a obra o contradiz.`,
      },
      {
        title: 'Duas obras (ou dois momentos) pelo mesmo eixo',
        questions: ['2026 p03', '2026 p04', '2025 p02', '2024 p07', '2024 p10'],
        asks: md`Memória em *As meninas* e em *Canção…*; Celestino jovem e velho; o engenho que vira usina e Sinhá que vira Choca; Drummond e Caetano; a Lira X e a tela de Watteau.`,
        solve: [md`Nomeie o eixo da comparação.`, md`Dê uma semelhança e uma diferença, cada uma com prova.`],
        distractors: md`A resposta que descreve cada obra separadamente, sem pôr as duas em relação, não compara.`,
      },
      {
        title: 'Obra e imagem ou contexto histórico',
        questions: ['2026 p08', '2025 p03', '2025 p05', '2025 p01', '2024 p09', '2023 p08'],
        asks: md`Imagens de escola e o *Opúsculo*; a foto de Machado na missa da Abolição e Rubião; a capa de Bertina Lopes e os contos de Honwana; o anti-locus amoenus e o Arcadismo no *Romanceiro*; a Inconfidência no "Romance LIX".`,
        solve: [md`Leia o que a imagem ou o fato mostra.`, md`Ligue a um traço da obra (tema, personagem, crítica social).`],
        distractors: md`Descrever a imagem sem a obra, ou contar o enredo sem a imagem, vale metade.`,
      },
      {
        title: 'Detalhe do trecho que só o livro inteiro explica',
        questions: ['2026 p05', '2023 p07', '2023 p09'],
        asks: md`A pedra que "açula a atenção" em "Catar feijão"; o silogismo do pecador em Gregório de Matos; a miopia de Miguilim, revelada no fim de "Campo Geral".`,
        solve: [md`Identifique o recurso ou o traço no trecho.`, md`Explique-o pelo projeto do autor ou pelo desfecho da obra.`],
        distractors: md`Quem não leu a obra responde só com o trecho e perde a parte que pede o desfecho ou o projeto poético.`,
      },
    ],
    traps: [
      { trap: 'Estudar a obra pelo resumo.', fix: 'As questões pegam cenas e detalhes (o óculos de Miguilim, a coroa de Rubião, o porão de Celestino). Leia as obras curtas inteiras e as cenas centrais das longas.' },
      { trap: 'Concordar sempre com o texto de apoio.', fix: 'Metade das vezes a resposta é "não" ou "em parte". Teste o conceito na obra antes de concordar.' },
      { trap: 'Responder com paráfrase do trecho.', fix: 'Paráfrase não é interpretação: diga o sentido e por que ele importa.' },
    ],
  },
  {
    id: 'por-imagem-e-palavra',
    subject: 'Português',
    title: 'Imagem e palavra: charge, anúncio, tirinha e foto',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Todo ano há pelo menos uma questão sobre texto multimodal: o anúncio do Greenpeace e a charge do "infográfico" da desigualdade (2023), os tuítes sobre o "rooftop" e a charge da execução policial (2024), a tirinha da inteligência artificial e a campanha do coco e do canudo (2025), a foto de Serra Pelada e a charge do boi que come a floresta (2026). O item (a) pede a relação entre imagem e texto verbal; o (b), um recurso de linguagem e o efeito dele.`,
    explanation: md`### Como ler
1. **O que se vê**: personagens, objetos, tamanhos, posições, cores. A charge exagera de propósito (o boi maior que as árvores, a pilha de dinheiro).
2. **O que se lê**: título, legenda, balões, rótulos. Na Fuvest o verbal quase sempre cria uma expectativa ("infográfico", "crise climática", "separados pelo destino").
3. **A relação**: o humor e a crítica nascem do encontro — a imagem confirma, contradiz ou completa o texto. O "infográfico" que mostra pessoas em vez de barras; a gradação jurídica que termina em tiro.

### Os recursos que a banca pede pelo nome
- **Metáfora**: transferência por semelhança (a pecuária "come" a floresta).
- **Metonímia**: a parte pelo todo, o exemplar pelo conjunto (um boi pela atividade pecuária).
- **Hipérbole**: exagero expressivo (o boi gigante).
- **Personificação**: traço humano em ser não humano (o coco e o canudo apaixonados; a bola que "beija" a trave).
- **Ironia**: dizer uma coisa para significar outra, ou quebrar a expectativa (a IA que dá o diploma e toma a vaga).
- **Polissemia e ambiguidade**: uma palavra com dois sentidos ativos ("execução", "destino", "suas raízes").
- **Gradação**: sequência crescente (acusação, julgamento, condenação, execução).

### Como escrever
Nomeie o recurso, aponte **onde** ele está (o elemento da imagem ou a palavra) e diga **o efeito**: que crítica ele constrói, que sentido ele soma. Nome sem efeito vale metade.`,
    applications: [
      md`**Redação**: a coletânea da Fuvest mistura texto verbal e imagem (foto de Gaza, Sebastião Salgado, infográficos); ler a imagem como argumento ajuda a usar a coletânea sem copiá-la.`,
      md`**História e Geografia**: a mesma leitura (o que se vê, o que se lê, a relação) vale para pinturas, propagandas e mapas do 2º dia.`,
      md`**Gramática**: polissemia e ambiguidade caem também em questões de reescrita e de sentido de palavra.`,
    ],
    strategy: [
      md`Descreva em uma frase o que a imagem mostra antes de interpretar.`,
      md`Ache a palavra-chave do verbal e pergunte que expectativa ela cria.`,
      md`Para cada recurso pedido: nome, localização, efeito.`,
    ],
    examples: [
      {
        title: 'Hipérbole e metonímia numa charge',
        prompt: md`Uma charge mostra um carro do tamanho de um prédio passando por cima de bicicletas pequenas. Título: "Mobilidade urbana". Que recursos há, e que crítica produzem?`,
        steps: [md`Metonímia: um carro representa o transporte individual; as bicicletas, o transporte ativo.`, md`Hipérbole: o tamanho desproporcional do carro.`, md`Efeito: crítica à prioridade dada ao carro nas cidades, que esmaga os outros modos.`],
      },
    ],
    discursive: {
      prompt: md`Um anúncio mostra um copo plástico com olhos chorando numa praia, e o texto: "Ele também não queria estar aqui." (a) Como imagem e texto se combinam para persuadir? (b) Que figura de linguagem sustenta a peça e qual o efeito dela?`,
      modelAnswer: [md`(a) A imagem mostra o lixo plástico onde não deveria estar; o texto dá ao copo uma vontade ("não queria"), transferindo a culpa do descarte para quem o deixou ali e pedindo que o leitor mude o hábito.`, md`(b) Personificação: o copo chora e "quer". O efeito é criar empatia e culpa, tornando concreta uma questão ambiental abstrata.`],
      scoring: [md`Relação entre o que se vê e o que se lê.`, md`Objetivo persuasivo (mudança de hábito).`, md`Personificação nomeada e efeito explicado.`],
    },
    patterns: [
      {
        title: 'Relação entre imagem e enunciado verbal',
        questions: ['2026 p10', '2025 p09', '2023 p01', '2023 p04', '2024 p01'],
        asks: md`Como a charge do boi se liga a "crise climática"; como imagem e texto persuadem a fazer coleta seletiva; raízes e futuro no anúncio do Greenpeace; a ironia do "infográfico"; a postura dos usuários diante do "rooftop".`,
        solve: [md`Descreva o elemento visual decisivo.`, md`Mostre como o verbal o completa ou contradiz.`],
        distractors: md`Descrever a imagem sem relacioná-la ao texto, ou interpretar o texto sem a imagem.`,
      },
      {
        title: 'Recurso de linguagem e efeito crítico',
        questions: ['2024 p06', '2025 p07', '2026 p06'],
        asks: md`A polissemia de "execução" na gradação da charge; humor e crítica na tirinha da IA (e a transformação em concessiva); a foto como "memória da sociedade" e o sentido de "artistismo".`,
        solve: [md`Nomeie o recurso e o lugar dele.`, md`Diga o efeito: que crítica ou sentido ele constrói.`],
        distractors: md`Só nomear o recurso, ou só descrever a cena, sem o efeito.`,
      },
    ],
    traps: [
      { trap: 'Confundir metáfora com metonímia.', fix: 'Metáfora é semelhança (a pecuária "come"); metonímia é contiguidade, parte pelo todo (um boi pela pecuária).' },
      { trap: 'Achar que a charge "só critica".', fix: 'Diga o que ela critica, com o elemento que mostra isso.' },
      { trap: 'Ignorar o título da peça.', fix: 'Na Fuvest, o título costuma ser a chave da ironia ("infográfico", "crise climática").' },
    ],
  },
  {
    id: 'por-sentido-e-gramatica',
    subject: 'Português',
    title: 'Sentido, argumento e gramática no texto não literário',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Em artigos, crônicas, entrevistas, verbetes e canções, a banca pede o sentido de uma expressão no contexto ("olhos de ver", "educação bancária", "jogo de dominó", "todo mundo" como figura de retórica, "pérolas aos porcos"), as estratégias do autor (divulgação científica, inversão sintática, repetição de "já não") e operações gramaticais a serviço do sentido: formação de palavras ("sub-humanidade", "necropolítica", "volância", "fluviante"), troca de conectivos (adversativa por concessiva), correlação verbal, função sintática e pontuação, sinônimos.`,
    explanation: md`### Sentido no contexto
A pergunta "qual o sentido de X no texto" quer o sentido **daquele uso**, não o do dicionário. Procure no texto o que a expressão retoma ou explica: "olhos de ver" é olhar crítico *porque* o texto fala de imagens falsas; "bancária" é depósito *porque* Freire fala em "depósitos".

### Formação de palavras
- **Derivação**: prefixo (*sub*-humanidade: inferioridade) ou sufixo (-*idade*: qualidade; -*ância*: estado, qualidade duradoura; -*nte*: agente).
- **Composição**: *necro* ("morte") + *política*.
- **Neologismo por troca de sufixo**: "fluviante" e "flutual" trocam os finais de *fluvial* e *flutuante*.
Responda: processo + elementos + sentido no texto.

### Conectivos e reescrita
- **Adversativa** ("mas") e **concessiva** ("embora", "ainda que", "mesmo que", "apesar de") exprimem oposição; na concessiva, o conectivo vai na oração do argumento **vencido**, com verbo no subjuntivo: "Embora suas notas sejam boas, não temos vagas."
- **Correlação verbal**: ao passar para o passado, presente → pretérito imperfeito; "se cortarem" → "se cortassem"; consequência no futuro do pretérito ("morreria").
- **Aditivas correlativas**: "não apenas… mas também" soma, com ênfase no segundo termo.

### Pontuação pela função
Adjunto adverbial deslocado ou intercalado vai entre vírgulas ("a princípio", "quando um dos sócios falecia"). A justificativa pede a **função sintática**, não "pausa".

### Estratégias do autor
Inversão sintática destaca o termo que vem primeiro; anáfora ("já não…") dá ênfase e ritmo; na divulgação científica, analogia, segunda pessoa e definição em linguagem comum aproximam o leigo.`,
    applications: [
      md`**Redação**: concessão bem construída ("embora…") é o movimento argumentativo mais valorizado no critério de coesão.`,
      md`**Todas as questões de Português**: o item (b) de muitas questões de literatura também pede um recurso gramatical.`,
      md`**Interpretação na 1ª fase**: sentido no contexto e valor de conectivos caem também nas objetivas.`,
    ],
    strategy: [
      md`Para "sentido no texto": cite o trecho do próprio texto que fixa o sentido.`,
      md`Para formação de palavras: processo, elementos, sentido.`,
      md`Para reescrita: confira tempo, modo, conectivo e relação lógica antes de entregar.`,
    ],
    examples: [
      {
        title: 'Adversativa em concessiva',
        prompt: md`Transforme em período concessivo, mantendo o sentido: "O projeto é caro, mas trará retorno."`,
        steps: [md`O argumento vencido é "é caro"; o vencedor, "trará retorno".`, md`"Embora o projeto seja caro, trará retorno."`],
      },
      {
        title: 'Correlação verbal',
        prompt: md`Reescreva começando por "Sabíamos": "Sabemos que, se chover, o rio transborda."`,
        steps: [md`"Sabíamos que, se chovesse, o rio transbordaria."`],
      },
    ],
    discursive: {
      prompt: md`"A desinformação não é apenas um erro: é um negócio." (a) Explique a relação que "não é apenas… é" estabelece. (b) Reescreva a frase com estrutura concessiva, mantendo o sentido.`,
      modelAnswer: [md`(a) Correlação que soma e corrige: admite que a desinformação é erro, mas acrescenta, com ênfase, que é também negócio (gera lucro).`, md`(b) "Embora seja um erro, a desinformação é também um negócio."`],
      scoring: [md`Valor de adição com ênfase/retificação.`, md`Concessiva com conectivo na oração certa e verbo no subjuntivo.`],
    },
    patterns: [
      {
        title: 'Sentido de expressão no contexto',
        questions: ['2026 p09', '2025 p10', '2024 p02', '2024 p05', '2023 p03', '2023 p06'],
        asks: md`"Todo mundo" como figura de retórica e "cumprir tabela"; "necropolítica" e "pérolas aos porcos"; "olhos de ver" e sinônimos; o "ainda" do manto e "os objetos não são simplesmente objetos"; "educação bancária" e a repetição de "já não"; "jogo de dominó" e as vírgulas.`,
        solve: [md`Ache no texto o que fixa o sentido.`, md`Explique com as palavras do contexto.`],
        distractors: md`Dar o sentido de dicionário, sem o contexto, ou repetir a expressão em vez de explicá-la.`,
      },
      {
        title: 'Formação de palavras e operações gramaticais',
        questions: ['2025 p08', '2024 p03', '2023 p02'],
        asks: md`"Volância" e "centroavância" (troca de -nte por -ância) e as personificações do futebol; "humanidade" e "sub-humanidade" e a correlação verbal; a ironia do artista e os conectivos "não apenas… mas também".`,
        solve: [md`Nomeie o processo ou a relação.`, md`Faça a operação pedida conferindo tempo, modo e sentido.`],
        distractors: md`Nome do processo sem o sentido; reescrita que muda a relação lógica.`,
      },
      {
        title: 'Posição e estratégia do autor',
        questions: ['2026 p02', '2025 p06', '2024 p04', '2023 p05'],
        asks: md`Estratégias de divulgação científica e por que somos vendidos como produto; os dois posicionamentos sobre o português e a inversão; o tratamento de "traveco" no dicionário e no glossário e a atualização do verbete; versos de esperança e antíteses em Criolo.`,
        solve: [md`Identifique as posições ou estratégias com excertos.`, md`Explique o efeito no leitor ou no argumento.`],
        distractors: md`Listar estratégias sem exemplificar, ou confundir a posição do autor com a que ele critica.`,
      },
    ],
    traps: [
      { trap: 'Pôr o "embora" na oração errada.', fix: 'O conectivo concessivo vai no argumento que perde; caso contrário, o sentido se inverte.' },
      { trap: 'Justificar vírgula como "pausa".', fix: 'Dê a função: adjunto adverbial intercalado, aposto, vocativo, oração deslocada.' },
      { trap: 'Esquecer o sentido na formação de palavras.', fix: 'Processo e elementos valem só parte: diga o que a palavra significa no texto.' },
    ],
  },

  // ───────────────────────── Geografia ─────────────────────────
  {
    id: 'geo-ambiente-clima',
    subject: 'Geografia',
    title: 'Ambiente, clima e mitigação',
    years: [2023, 2024, 2026],
    howItFalls: md`Três dos quatro anos trouxeram questões ambientais a partir de um caso: microplásticos e a enchente das monções no Paquistão (2023), a escala do Antropoceno (2024), a elevação do mar em Tuvalu, os manguezais e a energia dos centros de dados (2026). A escada se repete: (a) identificar o fenômeno ou o ambiente; (b) explicar causas ou impactos; (c) propor uma medida de mitigação, muitas vezes separando a da população e a do governo.`,
    explanation: md`### Os mecanismos que mais aparecem
- **Elevação do nível do mar**: dilatação térmica da água e degelo de geleiras e mantos de gelo, pelo aquecimento global. Atinge primeiro ilhas e litorais baixos: perda de território, **salinização** do lençol de água doce, erosão, refugiados climáticos.
- **Monções**: inversão sazonal dos ventos no sul da Ásia; no verão, o continente aquecido atrai ar úmido do oceano Índico e chove torrencialmente. Somadas ao degelo do Himalaia, enchem as planícies fluviais.
- **Planície fluvial**: terreno plano, rios meandrantes, meandros abandonados — área naturalmente inundável, que a imagem de satélite denuncia.
- **Manguezal**: ecossistema de transição sujeito à maré; berçário, proteção costeira, filtro de sedimentos, estoque de "carbono azul". Ameaçado por aterro, urbanização, carcinicultura, poluição.
- **Microplásticos**: vêm de pneus, roupas sintéticas, embalagens fragmentadas, cosméticos; acumulam-se nos ambientes aquáticos porque não se decompõem.
- **Antropoceno**: proposta de época em que a ação humana altera os sistemas da Terra, dentro do período Quaternário; acelera com a Revolução Industrial (máquina a vapor, combustíveis fósseis).
- **Energia e tecnologia digital**: data centers e IA elevam o consumo de eletricidade; impactos: emissões, água para resfriamento, mineração, lixo eletrônico.

### Mitigação com agente
A banca separa **quem faz**: população (reduzir consumo, reciclar, descartar corretamente, preferir fibras naturais) e governo (metas de emissão, legislação, fiscalização, adaptação costeira, acordos internacionais, financiamento de perdas e danos). Medida sem agente fica genérica.`,
    applications: [
      md`**Redação**: refugiados climáticos foram tema em 2023; mudanças climáticas aparecem na coletânea com frequência.`,
      md`**1ª fase**: Geografia, Biologia (ecologia) e Química (efeito estufa) cobram os mesmos mecanismos.`,
      md`**Atualidades**: COP, Acordo de Paris, Amazônia e eventos extremos no Brasil.`,
    ],
    strategy: [
      md`(a) Nome exato do fenômeno ou ambiente.`,
      md`(b) Causa → processo → consequência, com um dado do material.`,
      md`(c) Medida com agente e com o efeito que ela produz.`,
    ],
    examples: [
      {
        title: 'Da imagem ao fenômeno',
        prompt: md`Duas imagens de satélite da mesma costa, com dez anos de diferença, mostram a linha de praia recuando e casas atingidas pela água. Que fenômeno pode explicar isso, e que medida o poder público pode adotar?`,
        steps: [md`Erosão costeira, intensificada pela elevação do nível do mar e pela ocupação da faixa de praia.`, md`Medida: plano de adaptação — recuperar restinga e dunas, restringir construção na orla e, onde necessário, obras de contenção.`],
      },
    ],
    discursive: {
      prompt: md`Ondas de calor têm sido mais frequentes nas grandes cidades brasileiras. (a) Explique o fenômeno das ilhas de calor urbanas. (b) Indique uma medida do poder público e uma da população para reduzi-las.`,
      modelAnswer: [md`(a) Asfalto, concreto e telhados absorvem e reemitem calor; há pouca vegetação e água para evapotranspirar; prédios bloqueiam a ventilação e a atividade humana gera calor. O centro fica mais quente que a periferia arborizada.`, md`(b) Poder público: arborização e parques, telhados verdes ou claros, corredores de ventilação no planejamento. População: plantar árvores, usar cores claras em telhados, preferir transporte coletivo.`],
      scoring: [md`Causas do aquecimento urbano (materiais, pouca vegetação, ventilação).`, md`Medida do poder público.`, md`Medida da população.`],
    },
    patterns: [
      {
        title: 'Identificar o fenômeno ou ambiente e explicar o impacto',
        questions: ['2026 g01', '2026 g03', '2023 g03', '2024 g03'],
        asks: md`Elevação do mar em Tuvalu e seus impactos; manguezal e suas fragilidades; monções e degelo na enchente do Paquistão; o Antropoceno no Quaternário e as causas industriais.`,
        solve: [md`Nomeie o fenômeno com precisão.`, md`Explique causa e consequência com o material.`],
        distractors: md`Termo genérico ("mudança climática") quando a pergunta quer o mecanismo ("monções", "dilatação térmica").`,
      },
      {
        title: 'Fonte do problema e medidas de redução',
        questions: ['2023 g01', '2026 g04'],
        asks: md`Fontes de microplásticos, onde se acumulam e como a população pode reduzi-los; por que cresce o consumo de energia dos centros de dados, seus impactos e medidas de eficiência.`,
        solve: [md`Liste fontes ou causas concretas.`, md`Proponha medidas que atacam a causa pedida (consumo, não fonte de energia).`],
        distractors: md`Medida que não responde ao que o item pede (energia renovável quando o item quer reduzir a demanda).`,
      },
    ],
    traps: [
      { trap: 'Dizer "aquecimento global" como explicação completa.', fix: 'Diga o mecanismo: dilatação térmica e degelo, monções, ilha de calor.' },
      { trap: 'Medida sem agente.', fix: '"Diminuir a poluição" não pontua; "o governo fixar metas de emissão" pontua.' },
      { trap: 'Confundir mitigação com adaptação.', fix: 'Mitigar reduz a causa (emissões); adaptar reduz o dano (diques, realocação). Leia qual o item pede.' },
    ],
  },
  {
    id: 'geo-territorio-geopolitica',
    subject: 'Geografia',
    title: 'Território, população e geopolítica, lendo o material',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`A outra metade da Geografia parte de mapa, gráfico, tabela ou infográfico sobre território e poder: segurança alimentar e a projeção de Mercator (2023), quilombolas no Censo, BRICS e o crescimento da população (2024), a Calçada do Lorena, a rodovia Rio–Santos, os minérios do Congo e o acordo China–Irã (2025), o saneamento em São Paulo (2026). O item (a) costuma ser um conceito ("conceitue BRICS", "segurança alimentar", "taxa geométrica"); os outros pedem causas, consequências e o contexto histórico.`,
    explanation: md`### Conceitos que a banca pediu
- **Segurança alimentar**: acesso regular e permanente a alimentos suficientes e de qualidade, sem comprometer outras necessidades.
- **BRICS**: grupo de cooperação entre emergentes (Brasil, Rússia, Índia, China, África do Sul), ampliado em 2024; não é bloco de livre comércio.
- **Taxa geométrica de crescimento**: percentual médio anual, composto, entre dois censos.
- **Projeção cartográfica**: Mercator é cilíndrica conforme (ângulos certos, áreas exageradas nas altas latitudes); Peters é equivalente (áreas certas, formas deformadas).

### Leitura de mapa, gráfico e tabela
Diga o padrão **com o dado**: "a segurança alimentar sobe até 77,1% em 2013 e cai para 41,3% em 2021/22"; "três estações acima de 900 mil habitantes, todas na capital". A tendência sem o número parece chute.

### Território e formação histórica
- **Escarpa da Serra do Mar**: o obstáculo entre o planalto e o porto; a Calçada do Lorena (1792) e as ferrovias do café a venceram.
- **Integração nacional na ditadura**: grandes obras (rodovias, usinas, portos) com crédito externo, sob a geopolítica da Escola Superior de Guerra; impactos sobre povos tradicionais (quilombolas, caiçaras, indígenas).
- **Quilombolas**: concentrados no Nordeste por herança da escravidão no açúcar; perdem território para o agronegócio e pela demora na titulação.

### Geopolítica de recursos
Economia primário-exportadora (Congo) fica vulnerável aos preços e concentra renda; minérios financiam conflitos. China busca energia, rotas (Ormuz, Rota da Seda) e influência; sanções ocidentais empurram países como o Irã para o comércio com ela e para fora do dólar.`,
    applications: [
      md`**Redação e atualidades**: fome, desigualdade, povos tradicionais e ordem multipolar aparecem em coletâneas.`,
      md`**História**: integração nacional, escravidão e café cruzam com a História do Brasil do 2º dia.`,
      md`**1ª fase**: cartografia, demografia e geopolítica são frequentes nas objetivas.`,
    ],
    strategy: [
      md`Conceito em uma frase técnica antes de exemplificar.`,
      md`Cite o dado do material na resposta.`,
      md`Para causas e consequências, uma frase por item pedido, cada uma com processo.`,
    ],
    examples: [
      {
        title: 'Ler uma tabela de demografia',
        prompt: md`A taxa de fecundidade no Brasil caiu de 6,3 filhos por mulher (1960) para cerca de 1,6 (2022). Cite uma causa e uma consequência.`,
        steps: [md`Causa: urbanização, inserção da mulher no mercado de trabalho e acesso a contraceptivos.`, md`Consequência: envelhecimento da população, com pressão sobre a previdência e a saúde.`],
      },
    ],
    discursive: {
      prompt: md`Um mapa mostra a soja avançando do Centro-Oeste para o Matopiba (Maranhão, Tocantins, Piauí e Bahia) entre 2000 e 2020. (a) Cite dois fatores que explicam esse avanço. (b) Explique um impacto socioambiental dele.`,
      modelAnswer: [md`(a) Terras mais baratas e planas no cerrado; correção do solo e sementes adaptadas (Embrapa); demanda externa, sobretudo chinesa; investimento em logística de exportação pelos portos do Norte e Nordeste.`, md`(b) Desmatamento do cerrado, com perda de biodiversidade e de recarga de aquíferos, e conflitos com comunidades tradicionais pela terra e pela água.`],
      scoring: [md`Dois fatores distintos.`, md`Impacto explicado com processo.`],
    },
    patterns: [
      {
        title: 'Conceituar e ler o material',
        questions: ['2023 g02', '2023 g04', '2024 g02', '2024 g04', '2026 g02'],
        asks: md`Segurança alimentar no gráfico 2004–2022; distorções de Mercator; BRICS e a tabela dos candidatos; taxa geométrica de crescimento no gráfico; função das estações de esgoto e o mapa de São Paulo.`,
        solve: [md`Conceito técnico curto.`, md`Leitura do padrão com o dado.`],
        distractors: md`Conceito vago ("quando todos comem") ou leitura do gráfico sem números.`,
      },
      {
        title: 'Território, povos tradicionais e formação histórica',
        questions: ['2024 g01', '2025 g01', '2025 g02'],
        asks: md`Quilombolas no Nordeste e a perda de território; a escarpa da Serra do Mar e a Calçada do Lorena; a Rio–Santos, a ditadura e os quilombos do litoral.`,
        solve: [md`Ligue o fato geográfico ao processo histórico.`, md`Explique o impacto sobre quem vive no território.`],
        distractors: md`Contar a história sem o espaço, ou o espaço sem o processo.`,
      },
      {
        title: 'Geopolítica de recursos',
        questions: ['2025 g03', '2025 g04'],
        asks: md`Minérios e conflitos no Congo e por que a riqueza mineral não vira desenvolvimento; o acordo China–Irã, as sanções e os interesses chineses.`,
        solve: [md`Nomeie o recurso ou o interesse.`, md`Explique a lógica econômica ou estratégica.`],
        distractors: md`Respostas morais ("ganância") no lugar do mecanismo (dependência de commodities, rotas, sanções).`,
      },
    ],
    traps: [
      { trap: 'Mercator "errada".', fix: 'Ela é conforme: serve à navegação e exagera áreas. Diga a distorção, não um julgamento.' },
      { trap: 'BRICS como bloco econômico com tarifa comum.', fix: 'É grupo de cooperação e articulação política, com banco próprio.' },
      { trap: 'Ler o gráfico sem o dado.', fix: 'Cite o valor ou o padrão exato; é o que mostra que a leitura foi feita.' },
    ],
  },

  // ───────────────────────── História ─────────────────────────
  {
    id: 'his-fonte-primaria',
    subject: 'História',
    title: 'Imagem e fonte primária como documento',
    years: [2023, 2024, 2025],
    howItFalls: md`A Fuvest trata a imagem como documento histórico: as telas de Pedro Américo e Blanes e a gravura do rei do Congo (2023), a iluminura do castelo de Derval e a capa de Fela Kuti (2024), as pinturas de Eckhout e a propaganda vitoriana do sabão Pears (2025). O item (a) pede a leitura de um elemento; os outros, o contexto e o que a imagem revela sobre quem a produziu.`,
    explanation: md`### Imagem é ponto de vista
Pintura, gravura e propaganda não registram a realidade: representam o que o autor e o público queriam ver. A pergunta implícita é sempre **quem fez, para quem, com que intenção**.
- Pedro Américo pintou a independência **em 1888**, para a monarquia: pompa, hierarquia, luz do céu. Blanes pintou os 33 orientais para a república uruguaia: homens a pé, iguais, luz da terra.
- Eckhout pintou para Nassau e os holandeses: a tupi "civilizada", com tecido e bananeira; a tapuia "selvagem", nua, com membros humanos. O selvagem é uma construção do olhar colonial.
- A propaganda do sabão Pears "lava" o menino negro até ficar branco: o racismo científico e a "missão civilizadora" do imperialismo vendidos como higiene.
- A gravura do Congo põe o rei acima dos portugueses: no início da Idade Moderna, os reinos africanos eram tratados como soberanos.

### Como ler em três passos
1. **Descreva** o elemento pedido (posição, roupa, luz, objeto, palavra).
2. **Contextualize**: data, autor, encomendante, momento histórico.
3. **Interprete**: o que o elemento afirma sobre poder, hierarquia, raça, nação.

### Elementos que a banca pediu
Coroa, cetro, trono, castelo (realeza europeia); muralha, fosso, arqueiros (função militar do castelo); uniformes e cavalos (pompa); roupas comuns e terreno plano (igualdade); nudez e canibalismo (selvageria construída); palavras de ordem na capa de Fela Kuti (pan-africanismo, consciência negra, emancipação).`,
    applications: [
      md`**Português**: a leitura de imagem do 1º dia segue o mesmo roteiro (o que se vê, o que se lê, a relação).`,
      md`**Redação**: imagens da coletânea podem ser usadas como argumento quando lidas como ponto de vista.`,
      md`**Todos os conteúdos de História**: colonização, independências, imperialismo e descolonização aparecem por meio de fontes.`,
    ],
    strategy: [
      md`Descreva antes de interpretar: um elemento concreto por item.`,
      md`Situe a fonte: autor, data, para quem.`,
      md`Termine dizendo o que a imagem revela, não só o que mostra.`,
    ],
    examples: [
      {
        title: 'Ler uma propaganda',
        prompt: md`Um cartaz do Estado Novo mostra Vargas sorrindo para crianças e trabalhadores, com o lema "O Brasil é um só". O que ele revela sobre o regime?`,
        steps: [md`Descrição: o líder ao centro, cercado do povo.`, md`Contexto: ditadura de 1937–1945, com o DIP controlando a propaganda.`, md`Interpretação: culto à personalidade e ideia de nação unida sob o chefe, apagando conflitos e oposição.`],
      },
    ],
    discursive: {
      prompt: md`Uma fotografia oficial de 1888 mostra a princesa Isabel cercada de autoridades no palanque da missa da Abolição, com a multidão abaixo. (a) Que elemento da imagem indica hierarquia? (b) O que a imagem silencia sobre o processo da abolição?`,
      modelAnswer: [md`(a) O palanque elevado, com a família imperial e as autoridades acima da multidão.`, md`(b) Apresenta a abolição como dádiva da monarquia e silencia a luta dos escravizados (fugas, quilombos, revoltas) e dos abolicionistas, além da ausência de políticas de inclusão para os libertos.`],
      scoring: [md`Elemento visual concreto de hierarquia.`, md`O que é silenciado, com dado histórico.`],
    },
    patterns: [
      {
        title: 'Elemento da imagem e contexto de produção',
        questions: ['2023 h01', '2023 h03', '2024 h01', '2025 h02'],
        asks: md`Pompa em Pedro Américo e despojamento em Blanes; hierarquia e símbolos de realeza no Congo; elementos que fazem da edificação um castelo; padrões europeus na tupi e "selvageria" na tapuia de Eckhout.`,
        solve: [md`Um elemento visual por item pedido.`, md`Ligue ao contexto (monarquia, república, feudalismo, colonização holandesa).`],
        distractors: md`Descrever a imagem toda sem escolher o elemento, ou interpretar sem apontar o elemento.`,
      },
      {
        title: 'Imagem como discurso de poder e de resistência',
        questions: ['2024 h04', '2025 h04'],
        asks: md`Pan-africanismo, consciência negra e "No agreement" na capa de Fela Kuti; racismo científico, "metamorfose imperial" e tensões coloniais na propaganda do sabão Pears.`,
        solve: [md`Explique o conceito presente na imagem.`, md`Ligue ao processo histórico (imperialismo, descolonização).`],
        distractors: md`Tratar a propaganda como registro neutro, sem a ideologia que ela vende.`,
      },
    ],
    traps: [
      { trap: 'Tomar a pintura como fotografia do fato.', fix: 'Diga quando e para quem foi feita: Pedro Américo pintou 66 anos depois do Grito.' },
      { trap: 'Anacronismo.', fix: 'Explique a fonte no seu tempo antes de julgá-la.' },
      { trap: 'Esquecer o elemento visual.', fix: 'Todo item que diz "na imagem" pede um elemento concreto, nomeado.' },
    ],
  },
  {
    id: 'his-brasil',
    subject: 'História',
    title: 'Brasil: cidadania, república e ditadura',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Todo ano cai uma questão de Brasil centrada em quem participa da política: o analfabetismo e o voto no Império, em crônica de Machado (2026); os "bestializados" da proclamação da República (2024); a canção "Pesadelo" do MPB4 contra a ditadura (2025); a Tropicália diante da canção de protesto e da Jovem Guarda (2023). A fonte é texto ou canção, e a resposta precisa de conceito e data.`,
    explanation: md`### Cidadania e voto
- **Império**: voto **censitário** (renda mínima) e indireto pela Constituição de 1824; mulheres e escravizados excluídos. A **Lei Saraiva (1881)** cria o voto direto e exige alfabetização, reduzindo o eleitorado num país de 70% de analfabetos.
- **Primeira República**: a Constituição de 1891 acaba com o censo, mas mantém a exclusão de analfabetos e mulheres; o voto é aberto, e o coronelismo controla os "currais eleitorais" (voto de cabresto, política dos governadores).
- O analfabeto só vota com a Constituição de **1988** (facultativo).

### A República sem povo
A proclamação de 1889 foi um golpe militar de Deodoro, com apoio de cafeicultores e positivistas: o povo assistiu "bestializado", como a uma parada. As duas primeiras décadas expõem a tensão social: **Canudos** (1896–1897), **Revolta da Armada** (1891–1894), **Revolta da Vacina** (1904).

### Ditadura (1964–1985)
Censura, prisões, tortura e exílio, sobretudo depois do **AI-5** (1968). A música respondeu: a **canção de protesto** (engajada, nacionalista, de denúncia direta), a **Tropicália** (crítica alegórica e experimental, antropofágica, com guitarra elétrica e cultura pop) e a **Jovem Guarda** (rock comercial, alheia à política). Canções como "Pesadelo" (1972) driblavam a censura com metáforas: o "você" é o regime.

### Como escrever
Conceito com nome e data ("Lei Saraiva, 1881"); relação explícita entre a fonte e o processo ("a frase de Machado se liga à exigência de alfabetização…").`,
    applications: [
      md`**Redação**: cidadania, participação política e direitos são temas frequentes da Fuvest.`,
      md`**Literatura**: Machado, Lima Barreto e o *Romanceiro* pedem esse contexto.`,
      md`**Geografia**: a integração nacional da ditadura (rodovias, usinas) cai também no 2º dia.`,
    ],
    strategy: [
      md`Identifique o período da fonte antes de tudo.`,
      md`Dê o conceito com nome próprio e data.`,
      md`Na comparação (Tropicália × protesto × Jovem Guarda), uma diferença para cada par.`,
    ],
    examples: [
      {
        title: 'Voto e exclusão',
        prompt: md`Por que a Lei Saraiva, apresentada como moralização das eleições, reduziu o número de eleitores?`,
        steps: [md`Instituiu o voto direto, mas exigiu alfabetização.`, md`Com cerca de 70% de analfabetos, a maior parte da população ficou de fora.`],
      },
    ],
    discursive: {
      prompt: md`"Apesar de você / amanhã há de ser outro dia" (Chico Buarque, 1970). (a) A quem se dirige o "você"? (b) Que recurso a canção usa para driblar a censura, e por que ele era necessário?`,
      modelAnswer: [md`(a) Ao regime militar, e em especial ao presidente Médici.`, md`(b) A ambiguidade de uma canção que parece de amor; depois do AI-5, a censura prévia vetava críticas diretas, e a metáfora permitia denunciar sem nomear.`],
      scoring: [md`Destinatário: a ditadura.`, md`Recurso (metáfora/ambiguidade) e contexto da censura.`],
    },
    patterns: [
      {
        title: 'Participação política e cidadania',
        questions: ['2026 h02', '2024 h02'],
        asks: md`O analfabetismo denunciado por Machado, seus efeitos e as exigências do voto; o sentido de "bestializados", a "parada militar" e revoltas das duas primeiras décadas da República.`,
        solve: [md`Identifique o fato social na fonte.`, md`Ligue a uma lei ou evento com data.`],
        distractors: md`Exemplo fora do período pedido (Contestado ou Chibata para "as duas primeiras décadas").`,
      },
      {
        title: 'Cultura e resistência na ditadura',
        questions: ['2025 h03', '2023 h04'],
        asks: md`O "você" de "Pesadelo", as reivindicações e os títulos "Pesadelo" e "Cicatrizes"; artistas, características e diferenças da Tropicália.`,
        solve: [md`Situe na ditadura (AI-5, censura).`, md`Ligue cada verso ou característica a uma prática do regime ou do movimento.`],
        distractors: md`Reivindicação sem o verso que a sustenta; diferença que vale para os dois lados.`,
      },
    ],
    traps: [
      { trap: 'Confundir voto censitário e exigência de alfabetização.', fix: 'Censo (renda): 1824. Alfabetização: Lei Saraiva, 1881, mantida até 1988.' },
      { trap: 'Exemplo fora do recorte de tempo.', fix: 'Confira as datas que o item impõe antes de escolher o exemplo.' },
      { trap: 'Tratar Tropicália como canção de protesto.', fix: 'A Tropicália criticava por alegoria e também ironizava a esquerda nacionalista.' },
    ],
  },
  {
    id: 'his-mundo',
    subject: 'História',
    title: 'Mundo: mentalidades, trabalho e poder da Idade Média ao presente',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`As questões de História Geral partem de um texto de historiador, romance ou ensaio e perguntam por processos: os operários de *Germinal* e a promessa da Revolução Francesa (2023), Hiroshima e a Guerra Fria (2024), a caça às bruxas depois da Peste Negra (2025), a expansão marítima entre o cálculo e o maravilhoso, Tiananmen e as universidades medievais (2026).`,
    explanation: md`### Os processos que caíram
- **Crise do século XIV**: Peste Negra (1347–1352), um terço da Europa morto; escassez de mão de obra; para Silvia Federici, a perseguição às mulheres (heresia, depois bruxaria) foi forma de controlar a reprodução. A **Inquisição** julgava; o poder secular executava.
- **Baixa Idade Média e saber**: escolas urbanas em torno de mestres (Abelardo), escolástica (lectio e disputatio), latim; as **universidades** como corporações com privilégios de papas e reis, autonomia relativa.
- **Expansão marítima**: astrolábio, cartografia, latitude — razão e cálculo — convivendo com magia e maravilhoso na cultura popular (Gil Vicente).
- **Século XIX industrial**: proletariado nas minas e fábricas, jornadas exaustivas; consciência de classe, sindicatos, greves, socialismo; a igualdade jurídica da Revolução Francesa contrastando com a desigualdade econômica.
- **Hiroshima (1945)**: bomba planejada (Projeto Manhattan) para forçar a rendição do Japão e demonstrar poder à URSS; início da era nuclear e da corrida armamentista.
- **China**: Tiananmen (1989) reprimida pela velha guarda do PCCh (Deng Xiaoping); depois, abertura econômica sem abertura política, crescimento acelerado.

### Como escrever
O item costuma ter três camadas: **identificar** (o que foi, quem eram), **explicar** (por quê, como) e **relacionar** (com outro processo ou com a frase do texto). Relacionar exige a ponte explícita: "isso se liga a… porque…".`,
    applications: [
      md`**Literatura**: *Germinal*, o *Romanceiro*, Machado e Paulina Chiziane pedem o contexto histórico.`,
      md`**Redação**: guerra, refugiados, ciência e ética, perseguição de minorias aparecem em coletâneas.`,
      md`**Geografia**: Guerra Fria, China e geopolítica atual conversam com o 2º dia de Geografia.`,
    ],
    strategy: [
      md`Grife no texto a frase que a pergunta retoma.`,
      md`Conceito + data + agente em cada item.`,
      md`Em "analise a afirmação", diga o que ela mostra e o que ela esconde.`,
    ],
    examples: [
      {
        title: 'Relacionar um fato a um processo',
        prompt: md`Relacione a Revolução Industrial ao surgimento dos sindicatos na Inglaterra.`,
        steps: [md`A indústria concentrou trabalhadores em fábricas, com jornadas longas e salários baixos.`, md`A concentração favoreceu a organização coletiva: associações e sindicatos (trade unions) para negociar salários e condições, depois legalizados.`],
      },
    ],
    discursive: {
      prompt: md`"A queda do Muro de Berlim (1989) foi vista como o fim da história." (a) O que representou a queda do Muro? (b) Por que a afirmação foi contestada nas décadas seguintes?`,
      modelAnswer: [md`(a) O colapso dos regimes socialistas do Leste Europeu e o fim da divisão da Alemanha, prenúncio do fim da URSS (1991) e da Guerra Fria.`, md`(b) Porque a vitória do liberalismo não encerrou os conflitos: ascensão da China com regime de partido único, guerras étnicas, terrorismo, crises do capitalismo e retorno da disputa entre potências.`],
      scoring: [md`Significado histórico da queda do Muro.`, md`Contestação com exemplos posteriores.`],
    },
    patterns: [
      {
        title: 'Mentalidade e poder na Idade Média e na Moderna',
        questions: ['2025 h01', '2026 h01', '2026 h04'],
        asks: md`Por que as mulheres viraram alvo, a crise do século XIV e a Inquisição; o cálculo e o maravilhoso na expansão marítima; transmissão do saber e autonomia das universidades medievais.`,
        solve: [md`Identifique o processo e a instituição.`, md`Explique com o texto e relativize quando pedido.`],
        distractors: md`Resposta de manual que ignora o argumento do autor do excerto.`,
      },
      {
        title: 'Trabalho, guerra e regimes contemporâneos',
        questions: ['2023 h02', '2024 h03', '2026 h03'],
        asks: md`Temas e mudanças na condição operária em *Germinal* e a Revolução Francesa; Pompeia e Hiroshima e a Guerra Fria; Tiananmen, os Anciãos e o socialismo de mercado.`,
        solve: [md`Situe o processo com data.`, md`Faça a ponte com o processo maior (industrialização, Guerra Fria, reformas chinesas).`],
        distractors: md`Citar o processo sem a relação pedida ("associe", "por que é mencionada").`,
      },
    ],
    traps: [
      { trap: 'Tratar a caça às bruxas como fato só medieval.', fix: 'O auge foi entre os séculos XV e XVII, já na Idade Moderna.' },
      { trap: 'Ver Hiroshima só como fim da Segunda Guerra.', fix: 'A banca quer também o recado à URSS e o início da era nuclear.' },
      { trap: 'Abertura econômica chinesa igual a democratização.', fix: 'O PCCh manteve o monopólio do poder; a abertura foi só econômica.' },
    ],
  },

  // ───────────────────────── Matemática ─────────────────────────
  {
    id: 'mat-probabilidade',
    subject: 'Matemática',
    title: 'Probabilidade e contagem',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Caiu nos quatro anos, sempre com um item de probabilidade condicional ou de contagem cuidadosa: funções com e sem ponto fixo (2023), preferências atendidas nos kits da padaria (2024), risco relativo de doença por exposição química (2025), letras de ARARA sorteadas sem reposição (2026).`,
    explanation: md`### Ferramentas
- **Probabilidade clássica**: casos favoráveis sobre casos possíveis, quando são equiprováveis.
- **Sem reposição em sequência**: multiplique as probabilidades a cada retirada, atualizando os totais. ARARA: $P(\text{A depois R}) = \frac{3}{5}\cdot\frac{2}{4} = \frac{3}{10}$.
- **Condicional**: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ — o espaço encolhe para os casos em que B ocorreu. Numa tabela, divida pela linha ou coluna da condição.
- **Probabilidade total e Bayes**: se o cliente pede A, B ou C, $P(\text{atendido}) = \sum P(\text{pede } X)\,P(\text{atendido} \mid X)$; e $P(\text{pediu B} \mid \text{atendido})$ é a parcela de B dividida pela soma.
- **Contagem**: princípio multiplicativo ($n^k$ funções de um conjunto de $k$ em um de $n$ elementos), permutações ($n!$), combinações $\binom{n}{p}$, anagramas com repetição ($\frac{5!}{3!\,2!}$ para ARARA).
- **Desarranjos** (permutações sem ponto fixo): $D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \cdots + \frac{(-1)^n}{n!}\right)$; $D_6 = 265$.

### Ler o dado com desconfiança
Em 2024, as preferências somavam 110%: a banca aceitou quem apontou a inconsistência. Antes de calcular, confira se as probabilidades de eventos exclusivos somam 1.`,
    formulas: [
      { tex: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}', meaning: 'Probabilidade de A sabendo que B ocorreu.' },
      { tex: 'P(B_i \\mid E) = \\dfrac{P(B_i)\\,P(E \\mid B_i)}{\\sum_j P(B_j)\\,P(E \\mid B_j)}', meaning: 'Bayes: qual causa, dado que o efeito E ocorreu.' },
      { tex: 'RR = \\dfrac{P(\\text{doença} \\mid \\text{exposto})}{P(\\text{doença} \\mid \\text{não exposto})}', meaning: 'Risco relativo: quantas vezes o exposto tem mais risco.' },
    ],
    applications: [
      md`**Biologia e saúde**: risco relativo, testes diagnósticos e genética usam probabilidade condicional.`,
      md`**Redação e atualidades**: dados de pesquisas e estatísticas pedem leitura crítica.`,
      md`**1ª fase**: contagem e probabilidade são frequentes nas objetivas.`,
    ],
    strategy: [
      md`Escreva o espaço amostral ou a árvore antes de calcular.`,
      md`Na condicional, pergunte: "dado o quê?" — e divida por isso.`,
      md`Confira o resultado entre 0 e 1 e, se puder, por outro caminho.`,
    ],
    examples: [
      {
        title: 'Condicional numa tabela',
        prompt: md`Num grupo de 200 pessoas, 80 fumam; 30 fumantes e 10 não fumantes têm bronquite. Qual a probabilidade de um bronquítico ser fumante?`,
        steps: [md`Condição: ter bronquite: $30 + 10 = 40$ pessoas.`, md`Fumantes entre elas: 30. Probabilidade $\frac{30}{40} = 0{,}75$.`],
      },
    ],
    discursive: {
      prompt: md`Uma urna tem as letras da palavra BANANA. (a) Qual a probabilidade de, sem reposição, sortear N e depois A? (b) Qual a probabilidade de, sorteando as seis letras, formar BANANA?`,
      modelAnswer: [md`(a) Há 2 N e 3 A em 6 letras: $\frac{2}{6}\cdot\frac{3}{5} = \frac{1}{5}$.`, md`(b) Anagramas de BANANA: $\frac{6!}{3!\,2!} = 60$, todos equiprováveis; só um forma BANANA: $\frac{1}{60}$.`],
      scoring: [md`Produto das probabilidades atualizadas.`, md`Contagem dos anagramas com repetição.`],
    },
    patterns: [
      {
        title: 'Sem reposição e anagramas',
        questions: ['2026 m01'],
        asks: md`Sortear A e depois R de ARARA; formar ARARA de novo; formar ARARA com as cores originais.`,
        solve: [md`Produto das probabilidades atualizadas ou contagem de anagramas.`],
        distractors: md`Esquecer de atualizar o total ou tratar letras iguais como distintas no item sem cores.`,
      },
      {
        title: 'Condicional, total e risco relativo',
        questions: ['2024 m02', '2025 m02'],
        asks: md`Preferência atendida, dois amigos com preferências distintas e Bayes nos kits; probabilidade de doença, de exposição dado doença e risco relativo.`,
        solve: [md`Identifique a condição e divida por ela.`, md`Na probabilidade total, some as parcelas por tipo.`],
        distractors: md`Dividir pelo total quando o item condiciona; não notar dado inconsistente.`,
      },
      {
        title: 'Contagem de funções',
        questions: ['2023 m03'],
        asks: md`Número de funções de A em A; funções com $f(f(n)) = n$; probabilidade de uma bijeção ter ponto fixo.`,
        solve: [md`Princípio multiplicativo; casos por número de pares trocados; complemento com desarranjos.`],
        distractors: md`Contar só as bijeções no item (a); esquecer a identidade nas involuções.`,
      },
    ],
    traps: [
      { trap: 'Somar quando deveria multiplicar.', fix: '"E depois" em sequência multiplica; "ou" entre exclusivos soma.' },
      { trap: 'Condicional calculada sobre o total.', fix: 'Dado que algo ocorreu, o denominador é só esse grupo.' },
      { trap: 'Aceitar dado impossível.', fix: 'Probabilidades de eventos exclusivos e exaustivos somam 1; se não somam, diga.' },
    ],
  },
  {
    id: 'mat-funcoes-modelos',
    subject: 'Matemática',
    title: 'Funções, sistemas e modelos do cotidiano',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Metade da Matemática do caderno de Direito modela uma situação concreta: tarifas de transportadoras por partes e função quadrática (2023), parábola e retas e a corda $y = 2^x + 2^{-x}$ (2024), promoções de papelaria e o financiamento Price (2025), frascos de álcool e reajuste seguido de desconto (2026).`,
    explanation: md`### Modelar
1. **Nomeie as variáveis** ("seja $x$ o peso enviado por B").
2. **Escreva as equações** a partir do texto, uma frase de cada vez.
3. **Resolva** e **interprete**: o resultado responde à pergunta? É coerente com o contexto (peso positivo, número inteiro de frascos)?

### Ferramentas que caíram
- **Função afim por partes**: compare trecho a trecho; o intervalo final junta as soluções de cada trecho.
- **Sistemas lineares**: substituição ou eliminação; reconheça **sistema impossível** (as equações se contradizem) e **indeterminado**.
- **Quadrática**: vértice em $x_V = -\frac{b}{2a}$; raízes pela fórmula; sinal e posição das raízes pelo produto $\frac{c}{a}$.
- **Composição com cosseno**: $f(\cos t) = 0$ tem solução se, e só se, $f$ tem raiz em $[-1, 1]$.
- **Exponencial e logaritmo**: $2^x + 2^{-x} = k$ vira $t + \frac{1}{t} = k$ com $t = 2^x$; o logaritmo isola o expoente.
- **Percentuais sucessivos**: fatores se multiplicam: $(1 + x)(1 - y) = 1 \Rightarrow y = \frac{x}{1 + x}$.
- **Sistema Price**: soma de PG: $V = P\cdot\frac{1 - (1 + j)^{-n}}{j}$.
- **Geometria analítica**: interseção de reta e parábola (substitua), ponto da reta mais próximo da origem (pé da perpendicular), paralelismo (mesmo coeficiente angular).`,
    formulas: [
      { tex: 'x_V = -\\dfrac{b}{2a}, \\quad y_V = -\\dfrac{\\Delta}{4a}', meaning: 'Vértice da parábola $y = ax^2 + bx + c$.' },
      { tex: 'V = P\\cdot\\dfrac{1 - (1 + j)^{-n}}{j}', meaning: 'Valor financiado no sistema Price: $n$ parcelas $P$ à taxa $j$.' },
      { tex: '(1 + x)(1 - y) = 1 \\;\\Rightarrow\\; y = \\dfrac{x}{1 + x}', meaning: 'Desconto $y$ que anula um reajuste $x$ (em forma decimal).' },
    ],
    applications: [
      md`**Direito e cotidiano**: juros, financiamentos, reajustes e tarifas são contas da vida civil e do consumidor.`,
      md`**Física e Química**: modelos exponenciais (decaimento, crescimento) e lineares aparecem nas ciências.`,
      md`**1ª fase**: funções, porcentagem e sistemas são os assuntos mais frequentes das objetivas.`,
    ],
    strategy: [
      md`Defina as variáveis por escrito antes da primeira equação.`,
      md`Mostre a resolução: o Guia de Provas exige o desenvolvimento.`,
      md`Termine com a frase da resposta e confira no enunciado.`,
    ],
    examples: [
      {
        title: 'Percentuais sucessivos',
        prompt: md`Um preço sobe 25% e depois cai $y\%$, voltando ao valor inicial. Quanto vale $y$?`,
        steps: [md`$(1{,}25)(1 - y) = 1$, então $1 - y = 0{,}8$.`, md`$y = 0{,}2$, ou seja, 20%.`],
      },
      {
        title: 'Equação exponencial com troca de variável',
        prompt: md`Resolva $3^x + 3^{-x} = \frac{10}{3}$.`,
        steps: [md`Com $t = 3^x$: $t + \frac{1}{t} = \frac{10}{3}$, logo $3t^2 - 10t + 3 = 0$.`, md`$t = 3$ ou $t = \frac{1}{3}$: $x = 1$ ou $x = -1$.`],
      },
    ],
    discursive: {
      prompt: md`Um plano de celular A custa 40 reais fixos mais 0,50 real por GB; o plano B custa 1,50 real por GB, sem fixo. (a) Escreva as funções de custo. (b) A partir de quantos GB o plano A é mais barato?`,
      modelAnswer: [md`(a) $C_A(x) = 40 + 0{,}5x$ e $C_B(x) = 1{,}5x$, com $x$ em GB.`, md`(b) $40 + 0{,}5x < 1{,}5x \iff x > 40$: a partir de mais de 40 GB (em 40 GB empatam, a 60 reais).`],
      scoring: [md`Funções corretas com a variável definida.`, md`Inequação resolvida e interpretada.`],
    },
    patterns: [
      {
        title: 'Modelar com sistema ou função por partes',
        questions: ['2023 m01', '2025 m01', '2026 m02'],
        asks: md`Tarifas das transportadoras A e B e a divisão de 200 kg; o sistema das promoções e as promoções com o mesmo preço de caderno; os frascos de 1 L e 2 L e o sistema impossível da promoção.`,
        solve: [md`Variáveis nomeadas, equações do texto.`, md`Resolver, checar coerência e interpretar (inclusive "impossível").`],
        distractors: md`Esquecer um trecho da função por partes; não perceber que o sistema não tem solução.`,
      },
      {
        title: 'Quadrática, exponencial e geometria analítica',
        questions: ['2023 m02', '2024 m03', '2024 m04'],
        asks: md`Coeficientes da quadrática, área do triângulo com o vértice e $f(\cos t) = 0$; interseção da parábola com a reta, ponto mais próximo e paralelismo; o mínimo da corda e a altura das hastes.`,
        solve: [md`Use vértice, raízes e sinais; substitua para intersectar.`, md`Troca de variável na exponencial.`],
        distractors: md`Ignorar o intervalo $[-1, 1]$ do cosseno; esquecer que $2^x > 0$.`,
      },
      {
        title: 'Juros e percentuais',
        questions: ['2025 m04', '2026 m04'],
        asks: md`Parcelas sem juros, valor financiado e número de parcelas com logaritmo no sistema Price; desconto que anula um reajuste, fórmula geral e menor reajuste inteiro com desconto inteiro.`,
        solve: [md`Multiplique fatores; some a PG; isole o expoente com logaritmo.`],
        distractors: md`Subtrair percentuais em vez de multiplicar fatores; arredondar $n$ antes de terminar.`,
      },
    ],
    traps: [
      { trap: 'Resposta sem desenvolvimento.', fix: 'O Guia de Provas diz que só o resultado não basta em questão de cálculo.' },
      { trap: 'Desigualdade estrita × não estrita.', fix: 'Nos extremos, teste: em $b = \\pm 5$, a raiz vale $\\pm 1$ e $\\cos t = \\pm 1$ existe.' },
      { trap: 'Percentuais que "se anulam".', fix: '+50% e −50% dão 0,75 do original: fatores se multiplicam.' },
    ],
  },
  {
    id: 'mat-geometria-padroes',
    subject: 'Matemática',
    title: 'Geometria, trigonometria e padrões',
    years: [2023, 2024, 2025, 2026],
    howItFalls: md`Uma questão por ano pede geometria com trigonometria ou a descoberta de um padrão: circunferências tangentes em progressão geométrica (2023), móbiles em equilíbrio (2024), somas e diagonais numa tabela numérica (2025), o sonar esférico do submarino (2026). O item (c) costuma generalizar.`,
    explanation: md`### Triângulo retângulo e trigonometria
$\sin\theta = \frac{\text{oposto}}{\text{hipotenusa}}$, $\cos\theta = \frac{\text{adjacente}}{\text{hipotenusa}}$. No sonar, a distância ao objeto é a hipotenusa e o desnível vertical, o cateto oposto ao ângulo com a horizontal. Valores notáveis: $\sin 30^\circ = \frac{1}{2}$, $\sin 45^\circ = \frac{\sqrt{2}}{2}$, $\cos 60^\circ = \frac{1}{2}$.

### Tangência
O raio no ponto de tangência é perpendicular à reta tangente: forma triângulo retângulo com o centro e o ponto onde a reta corta o eixo. Circunferências tangentes externas: distância entre centros = soma dos raios.

### Progressão geométrica
Razão constante entre termos; soma infinita $S = \frac{a_1}{1 - q}$ para $|q| < 1$. Se os raios formam PG de razão $q$, as **áreas** formam PG de razão $q^2$.

### Padrões e generalização
Teste casos pequenos, escreva o termo geral com uma variável e **prove** algebricamente: no retângulo $k, k+1, k+n, k+n+1$ de uma tabela de $n$ colunas, $(k+1)(k+n) - k(k+n+1) = n$. No móbile, cada barra divide o peso conforme os braços ($ac = bd$) e o valor de um ramo inclui tudo o que pende dele.`,
    formulas: [
      { tex: 'S_\\infty = \\dfrac{a_1}{1 - q}, \\quad |q| < 1', meaning: 'Soma de PG infinita convergente.' },
      { tex: 'ac = bd, \\quad x = ac + bd', meaning: 'Equilíbrio de um móbile básico: braços $a$ e $b$, pesos $c$ e $d$.' },
    ],
    applications: [
      md`**Física**: equilíbrio de momentos (móbile, alavanca) e decomposição de vetores usam a mesma trigonometria.`,
      md`**Geografia**: escala e distâncias em mapas e imagens.`,
      md`**1ª fase**: geometria plana, trigonometria e sequências caem nas objetivas.`,
    ],
    strategy: [
      md`Desenhe a figura com os dados, mesmo quando a prova já traz uma.`,
      md`Marque ângulo retos de tangência e os triângulos semelhantes.`,
      md`No item que generaliza, escreva a expressão com a variável e simplifique.`,
    ],
    examples: [
      {
        title: 'Altura por trigonometria',
        prompt: md`De um ponto no chão, vê-se o topo de uma torre sob ângulo de 30°, a 60 m da base. Qual a altura?`,
        steps: [md`$\tan 30^\circ = \frac{h}{60}$, com $\tan 30^\circ = \frac{\sqrt{3}}{3}$.`, md`$h = 60\cdot\frac{\sqrt{3}}{3} = 20\sqrt{3} \approx 34{,}6$ m.`],
      },
    ],
    discursive: {
      prompt: md`Quadrados são desenhados um dentro do outro, cada um com vértices nos pontos médios dos lados do anterior; o primeiro tem lado 8. (a) Qual a razão entre as áreas de dois quadrados consecutivos? (b) Qual a soma das áreas de todos os quadrados?`,
      modelAnswer: [md`(a) O lado do seguinte é $\frac{\sqrt{2}}{2}$ do anterior, então a área é $\frac{1}{2}$ da anterior.`, md`(b) PG de primeiro termo 64 e razão $\frac{1}{2}$: $S = \frac{64}{1 - \frac{1}{2}} = 128$.`],
      scoring: [md`Razão das áreas como quadrado da razão dos lados.`, md`Soma da PG infinita.`],
    },
    patterns: [
      {
        title: 'Triângulo retângulo e tangência',
        questions: ['2026 m03', '2023 m04'],
        asks: md`Distância mínima, profundidade e distância do objeto no sonar; raio de C, razão entre raios consecutivos e área sombreada nas circunferências tangentes.`,
        solve: [md`Monte o triângulo retângulo e use seno ou cosseno.`, md`Na sequência, ache a razão e some a PG das áreas.`],
        distractors: md`Somar o desnível em vez de subtrair (objeto acima do centro); usar a razão dos raios para as áreas.`,
      },
      {
        title: 'Padrão e generalização',
        questions: ['2024 m01', '2025 m03'],
        asks: md`Completar móbiles em equilíbrio e achar $n$; soma e diferença das diagonais de um retângulo na tabela, inclusive com $n$ colunas.`,
        solve: [md`Teste casos, escreva o termo geral e prove.`],
        distractors: md`Generalizar a partir de um caso só, sem a conta com a variável.`,
      },
    ],
    traps: [
      { trap: 'Área com a razão dos lados.', fix: 'Se os comprimentos estão na razão $q$, as áreas estão na razão $q^2$.' },
      { trap: 'Esquecer o peso do próprio círculo no móbile.', fix: 'O valor de um ramo é o círculo mais tudo o que pende dele.' },
      { trap: 'Padrão "visto" sem prova.', fix: 'No item (c), a banca quer a expressão geral simplificada.' },
    ],
  },
];
