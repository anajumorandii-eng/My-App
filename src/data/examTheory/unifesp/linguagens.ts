// Português e Inglês do 1º dia da Unifesp (15 + 10 objetivas), pelos
// capítulos que mais caem no banco (2022–2026). A Unifesp monta a prova em
// blocos: um texto literário ou crônica sustenta 4 a 6 questões de
// Português, misturando leitura, figura, pronome e formação de palavras; um
// ou dois textos da imprensa de língua inglesa sustentam as 10 de Inglês.
// Os tipos de cobrança citam as questões reais; o teste confere que elas
// existem no banco e são do capítulo. Os exemplos são autorais.

import type { ChapterTheory, ExamPattern } from '../types';

const md = String.raw;

type Base = Omit<ChapterTheory, 'patterns'>;

const base: Record<string, Base> = {
  'por_texto::Figuras de Linguagem': {
    howItFalls: md`É o capítulo que mais cai na Unifesp: **10 questões em 5 anos**, todas a partir de soneto (Camões, Bocage, Marquesa de Alorna, Machado de Assis, poema-luva) ou de meme e crônica. A banca cobra quatro coisas: **paradoxo** ("expressão paradoxal no verso"), **hipérbole**, o **recurso que estrutura o poema** (personificação, antítese) e **expressão expletiva** (o "é que" de realce). Apareceu duas vezes a definição de expletiva dada no próprio enunciado.`,
    explanation: md`### Figuras de oposição
- **Antítese**: aproxima ideias **opostas** sem contradição lógica: "Tu dirás que é a Morte: eu direi que é a Vida."
- **Paradoxo** (oxímoro): une termos opostos numa **afirmação que parece impossível**, mas tem sentido: "a branda guerra", "o mais cruel pesar dos prazeres", "morrer sem acabar". Se as duas ideias se aplicam **à mesma coisa ao mesmo tempo**, é paradoxo; se só se opõem, é antítese.

### Figuras de exagero e atenuação
- **Hipérbole**: exagero expressivo: "mil vezes chora", "morro de rir".
- **Eufemismo**: suaviza: "partiu" por "morreu".

### Figuras de semelhança e troca
- **Metáfora**: comparação implícita ("o folhetinista é uma espécie de colibri" já tem o comparativo "espécie de" e beira a comparação; "monstro de Horácio" é metáfora do folhetim, gênero feito de partes diversas).
- **Personificação** (prosopopeia): dá traços humanos a seres inanimados ou abstratos: a luva que guarda a saudade, a Vida que "sorrindo obedece".
- **Metonímia**: troca por relação de contiguidade (autor pela obra, parte pelo todo).
- **Ironia**: diz o contrário do que pensa, com pista no contexto ("bons vikings salvam objetos de valor de uma casa em chamas" num saque).

### Expletiva (de realce)
Palavra ou expressão **dispensável ao sentido**, usada para ênfase: "**É** nesse destruir **que** as suas forças dobra" = "Nesse destruir as suas forças dobra". Teste: retire "é... que" ou "que" e veja se a frase continua completa. "E que é que você fez?" tem "é que" expletivo.

### Recurso estruturante
Pergunta pelo recurso **que organiza o poema inteiro**, não por um verso: veja o que se repete do título ao último verso (o interlocutor inanimado, a oposição morte/vida).`,
    applications: [
      md`**Leitura de textos cômicos**: ironia e personificação produzem o humor dos memes.`,
      md`**Machado de Assis**: antítese e ironia são marcas do autor.`,
      md`**Redação**: metáfora e antítese com moderação dão força à conclusão.`,
    ],
    strategy: [
      md`Leia a definição que o enunciado der: a Unifesp costuma explicar o termo (expletiva, paradoxal).`,
      md`Para paradoxo, procure os dois termos opostos **no mesmo verso** aplicados ao mesmo ser.`,
      md`Para expletiva, aplique o teste da retirada em cada alternativa.`,
      md`Para "recurso estruturante", pense no poema todo, não em um verso isolado.`,
    ],
    examples: [
      {
        title: 'Antítese ou paradoxo',
        prompt: md`Classifique: (I) "É um contentamento descontente"; (II) "Uns riem, outros choram".`,
        steps: [md`(I) Opostos atribuídos à mesma coisa ao mesmo tempo: paradoxo.`, md`(II) Opostos atribuídos a sujeitos diferentes: antítese.`],
      },
      {
        title: 'Expletiva',
        prompt: md`Em "Eles é que sabem o caminho", há expletiva?`,
        steps: [md`Retire "é que": "Eles sabem o caminho".`, md`O sentido se mantém: "é que" é de realce, expletiva.`],
      },
    ],
    traps: [
      { trap: md`Marcar antítese quando a banca pede "expressão paradoxal".`, fix: md`Paradoxo exige contradição aparente no mesmo referente.` },
      { trap: md`Tomar o "que" relativo como expletivo.`, fix: md`O relativo tem função na oração e retoma um nome; o expletivo pode sair.` },
      { trap: md`Escolher a figura de um verso quando se pede a que estrutura o soneto.`, fix: md`Procure o recurso que atravessa o poema todo.` },
    ],
  },

  'por_norma_culta::Processos de Formação de Palavras': {
    howItFalls: md`Caiu em **todos os anos de 2022 a 2026**: sentido do prefixo ("in-" de indefinível; "a-" de assimetria), prefixo de **repetição** ("re-" de remodelados), sufixo de **afetividade** ("livrinho"), e duas vezes a **derivação imprópria** ou conversão ("o manso caminhar"; "nesse destruir"), sempre com a definição no enunciado.`,
    explanation: md`### Derivação
- **Prefixal**: prefixo antes do radical: *in*definível, *re*modelar, *a*ssimetria.
- **Sufixal**: sufixo depois: livr*inho*, felic*idade*.
- **Parassintética**: prefixo e sufixo **ao mesmo tempo**, sem existir a forma com um só: *en*tard*ecer*.
- **Regressiva**: retira a terminação do verbo e forma substantivo: *combater* → *combate*.
- **Imprópria (conversão)**: muda de **classe gramatical sem mudar a forma**. Verbo no infinitivo vira substantivo com artigo ou determinante: "o **caminhar**", "nesse **destruir**". Adjetivo vira substantivo: "o **belo**".

### Composição
- **Justaposição**: une sem alterar: *guarda-chuva*, *passatempo*.
- **Aglutinação**: une com perda de som: *planalto* (plano + alto).

### Sentido dos prefixos que caem
| Prefixo | Sentido | Exemplos |
|---|---|---|
| in-, i-, des-, a-, an- | negação, privação | indefinível, anormal, assimetria, desleal |
| re- | repetição | remodelado, refazer |
| pre- | anterioridade | prever |
| sub- | inferioridade | subsolo |

Atenção: "a-" de *assimetria* e de *anormal* nega; "in-" de *inalar* indica movimento para dentro, não negação. O sentido do prefixo se decide **na palavra**, não pela forma.

### Sufixos de grau e afeto
O diminutivo nem sempre indica tamanho: pode ser **afetivo** ("tal livrinho devia permanecer aberto"), **pejorativo** ("um filmeco") ou de intensidade ("cedinho").`,
    applications: [
      md`**Inglês**: prefixos e sufixos latinos (un-, re-, -ness) ajudam a deduzir vocabulário.`,
      md`**Leitura**: o diminutivo afetivo revela o ponto de vista do narrador.`,
      md`**Redação**: substantivos abstratos derivados evitam repetição.`,
    ],
    strategy: [
      md`Para "mesmo sentido do prefixo", diga o sentido em uma palavra (negação, repetição) e teste em cada alternativa.`,
      md`Para conversão, procure artigo ou pronome antes de verbo, adjetivo ou advérbio.`,
      md`Para sufixo afetivo, leia o contexto: tamanho ou carinho?`,
    ],
    examples: [
      {
        title: 'Conversão',
        prompt: md`Em "O seu olhar distante me inquietava", que processo formou "olhar"?`,
        steps: [md`"Olhar" é verbo, aqui precedido de "o seu".`, md`Virou substantivo sem mudar a forma: derivação imprópria.`],
      },
      {
        title: 'Prefixo',
        prompt: md`Qual palavra tem prefixo com o mesmo sentido de "ilegal": irreal, imigrar, imergir?`,
        steps: [md`"i-" de ilegal = negação.`, md`"irreal" = não real. Em imigrar e imergir, "i-" é movimento para dentro.`],
      },
    ],
    traps: [
      { trap: md`Achar que todo "in-" é negativo.`, fix: md`Em inalar, introduzir, imergir indica "para dentro".` },
      { trap: md`Tomar todo diminutivo como tamanho.`, fix: md`Leia o contexto: afeto, ironia ou desprezo.` },
      { trap: md`Confundir parassíntese com prefixo + sufixo independentes.`, fix: md`Na parassíntese, a palavra sem um dos afixos não existe.` },
    ],
  },

  'por_texto::Os Dois Níveis da Leitura': {
    howItFalls: md`Seis questões em cinco anos, com textos de ensaio (Marilena Chaui sobre a mutação tecnocientífica, Damásio sobre emoção e razão, Marcelo Gleiser sobre ciência e mito), crônica (Ana Paula Tavares, Humberto Werneck). Pedidos: "de acordo com o autor", "ressalta sobretudo seu caráter", "conferiu aos alunos a seguinte qualidade", "depreende-se que a personagem considerava o pai". O certo é **paráfrase precisa ou inferência apoiada**.`,
    explanation: md`### Explícito e implícito
- **Explícito**: dito com todas as letras. "De acordo com o autor" pede paráfrase de uma passagem.
- **Pressuposto**: marcado na frase por uma palavra (ainda, já, deixar de, continuar, voltar a) e verdadeiro mesmo se a frase for negada.
- **Subentendido**: depende do contexto e pode ser negado pelo autor.
- **Depreende-se**: inferência curta, que o texto sustenta, mas não diz com essas palavras.

### Qualidades e julgamentos
Quando a pergunta pede um **adjetivo** que resume uma ideia ("ponderação", "pedante", "ambivalente"), localize a passagem e traduza o comportamento descrito: alunos que aprenderam a checar o sentido exato das palavras antes de usá-las ganham **ponderação**; um homem que usa pronomes raros fora de propósito é visto como **pedante**; um período com lado bom e lado ruim tem caráter **ambivalente**.

### Ensaios de divulgação
Costumam ter uma tese contra o senso comum (a razão evoluiu do sistema emocional; a ciência atual se aproxima do mito ao buscar explicação total). A alternativa certa repete essa tese; as erradas defendem o senso comum que o autor contesta.

### Como as alternativas erradas são feitas
- **Extrapolação**: verdade do mundo, ausente do texto.
- **Inversão**: o texto diz que A causa B; a alternativa diz que B causa A.
- **Generalização**: "sempre", "todos", "apenas".
- **Atribuição errada**: opinião de uma voz citada atribuída ao autor.`,
    applications: [
      md`**Inglês**: as perguntas "according to the text" seguem a mesma lógica.`,
      md`**Redação**: ler a coletânea pelo que ela pressupõe evita cópia.`,
      md`**Discursivas**: enunciados longos do 2º dia escondem o dado no texto.`,
    ],
    strategy: [
      md`Leia o enunciado e as alternativas antes do texto e sublinhe a palavra-chave de cada uma.`,
      md`Volte à passagem indicada (parágrafo citado) e confira palavra por palavra.`,
      md`Elimine extrapolação, inversão e generalização; fique com a que tem apoio.`,
    ],
    examples: [
      {
        title: 'Caráter ambivalente',
        prompt: md`Um autor diz que a Revolução Industrial trouxe riqueza e também miséria urbana. Que caráter atribui a ela?`,
        steps: [md`Há um lado positivo e um negativo ao mesmo tempo.`, md`Caráter ambivalente (ou contraditório).`],
      },
      {
        title: 'Depreender',
        prompt: md`"Joana voltou a pintar depois do acidente." O que se depreende?`,
        steps: [md`"Voltar a" pressupõe que ela pintava antes.`, md`E que parou por algum tempo (provavelmente pelo acidente).`],
      },
    ],
    traps: [
      { trap: md`Escolher a alternativa que diz algo verdadeiro mas que o autor não afirma.`, fix: md`Exija uma passagem que sustente cada palavra.` },
      { trap: md`Atribuir ao autor a ideia que ele cita para refutar.`, fix: md`Marque quem fala: autor, personagem, voz citada.` },
    ],
  },

  'por_norma_culta::Pronomes': {
    howItFalls: md`Seis questões, quase todas de **referência**: a que ou a quem se refere "lhe", "se", "que", "o" num trecho, às vezes três ou quatro termos de uma vez (Bocage 2024, Werneck 2026). Em 2026 caiu também a reescrita de uma fala com "pronomes descabidos" ("Não lhas dou..."), cobrando **colocação e combinação** de pronomes oblíquos.`,
    explanation: md`### Referência (anáfora)
Pronome retoma um termo anterior. Para descobrir qual, **substitua** o pronome pelo candidato e veja se a frase faz sentido e concorda.
- **Relativo** (que, o qual, cujo, onde): retoma o termo **imediatamente anterior** na maioria dos casos, mas confira o sentido. "Pedido **que** o tio indeferiu" → que = pedido.
- **Oblíquo átono**: o, a, os, as (objeto direto); lhe, lhes (objeto indireto, "a ele"). "Um primo **lhe** pediu" → lhe = ao tio Américo.
- **Se**: pode ser reflexivo ("se embaraça" = embaraça a si mesmo, retomando o sujeito), partícula apassivadora ou índice de indeterminação.

### Combinações
"lhe + o" = **lho**; "lhe + as" = **lhas**: "Não lhas dou" = não dou **as abotoaduras a você**. O tio usava formas raras e por isso pedantes. Pronome que não pode combinar com o verbo da frase (ter as coisas, não "ter-lhas" a alguém) é o "descabido".

### Colocação
- **Próclise** (antes do verbo) com palavra atrativa: negação, pronome relativo, conjunção subordinativa, advérbio: "Não **lhe** dou".
- **Ênclise** (depois) no início de frase e com verbo no imperativo afirmativo: "Dê-**lhe**".
- **Mesóclise** com futuro do presente ou do pretérito sem atrativo: "escrever-**lhe**-ia".

### Demonstrativos
Este/esse/aquele também retomam: "este" (o mais próximo), "aquele" (o mais distante) — "Aquele dorme em paz... Este, no leito precioso..." retoma o vilão e o nobre em ordem invertida.`,
    applications: [
      md`**Inglês**: perguntas "the underlined word refers to" usam a mesma técnica.`,
      md`**Redação**: pronome bem usado é o principal recurso de coesão.`,
      md`**Leitura**: identificar quem fala e de quem se fala.`,
    ],
    strategy: [
      md`Substitua o pronome por cada candidato e leia a frase inteira.`,
      md`Em sequências de três ou quatro pronomes, resolva um por um e só então compare com as alternativas.`,
      md`Para reescrita, cheque colocação (atrativo?) e combinação (lhe + o).`,
    ],
    examples: [
      {
        title: 'Referência múltipla',
        prompt: md`"O médico pediu ao paciente que lhe trouxesse os exames, que ele esquecera em casa." A quem se referem "lhe" e "ele"?`,
        steps: [md`"lhe trouxesse": quem recebe é o médico.`, md`"ele esquecera": o paciente, que tinha os exames.`],
      },
    ],
    traps: [
      { trap: md`Ligar o relativo sempre à palavra imediatamente anterior.`, fix: md`Confira o sentido: às vezes ele retoma o núcleo de um termo maior.` },
      { trap: md`Confundir "o" pronome com artigo.`, fix: md`Pronome acompanha verbo; artigo acompanha substantivo.` },
    ],
  },

  'por_sintaxe::Orações Adverbiais': {
    howItFalls: md`Cinco questões: sentido de oração com "posto que" (**causa**, 2022), "ainda que" (**concessão**, 2024), "se" (**condição**, 2025), "sem que lhe houvessem perguntado" (**concessão**, 2026) e transposição de reduzida de infinitivo para desenvolvida ("para formar" → "para que formassem", 2025).`,
    explanation: md`### Relação de sentido
| Conjunção | Relação |
|---|---|
| porque, já que, visto que, **posto que** (uso corrente), como (no início) | causa |
| embora, ainda que, mesmo que, conquanto, **sem que** (às vezes) | concessão |
| se, caso, desde que, contanto que | condição |
| para que, a fim de que | finalidade |
| de modo que, tanto que | consequência |
| quando, enquanto, assim que | tempo |
| como, conforme, segundo | conformidade |

**"Posto que"** é concessiva na gramática tradicional, mas a Unifesp cobrou com **sentido causal** (uso corrente "já que"): decida pelo contexto. **"Sem que"** pode ser modo ("saiu sem que o vissem") ou concessão ("anunciava, sem que lhe houvessem perguntado" = embora ninguém tivesse perguntado).

### Teste de substituição
Troque a conjunção por uma típica de cada relação e veja qual mantém o sentido: "ainda que seja fácil" = "embora seja fácil" → concessão.

### Reduzidas
Oração com verbo no infinitivo, gerúndio ou particípio, sem conjunção. Para desenvolver, ponha a conjunção e conjugue o verbo concordando com o sujeito e no tempo certo:
- "Interagiram... **para formar** a criatura" → "**para que formassem**" (finalidade; pretérito imperfeito do subjuntivo, porque o verbo principal está no passado e o sujeito é "moléculas").
- "**Chegando** em casa, ligou" → "**Quando chegou**".`,
    applications: [
      md`**Inglês**: as, though, despite, unless traduzem as mesmas relações (2024 e 2026).`,
      md`**Redação**: conectivos certos são metade da nota de coesão.`,
      md`**Leitura**: concessão marca a ressalva do autor.`,
    ],
    strategy: [
      md`Substitua pela conjunção típica de cada relação.`,
      md`Na transposição, ache o sujeito e o tempo do verbo principal antes de conjugar.`,
    ],
    examples: [
      {
        title: 'Concessão ou condição',
        prompt: md`"Mesmo que chova, o jogo acontece." Relação?`,
        steps: [md`A chuva seria um obstáculo que não impede o fato.`, md`Concessão (= embora chova).`],
      },
      {
        title: 'Desenvolver reduzida',
        prompt: md`"Os alunos estudaram muito para passarem na prova." Desenvolva.`,
        steps: [md`Finalidade: "para que".`, md`Passado no principal → "para que passassem".`],
      },
    ],
    traps: [
      { trap: md`Decorar "posto que" só como concessivo.`, fix: md`Decida pelo contexto; a banca já cobrou como causa.` },
      { trap: md`Conjugar a desenvolvida no presente com o principal no passado.`, fix: md`Use o imperfeito do subjuntivo.` },
    ],
  },

  'por_texto::Leitura de Textos Cômicos': {
    howItFalls: md`Cinco questões com cartum (New Yorker, Will Santino, Caco Galhardo, Laerte), quase sempre com texto em **inglês** e pergunta em português: o que está implícito na fala, como caracterizar um personagem (o lobo "calculista"), em que se baseia o humor. A banca exige entender a **quebra de expectativa** e o contexto cultural (os três porquinhos, o inferno com "taxa de rejeição").`,
    explanation: md`### De onde vem o humor
Quase sempre de uma **quebra de expectativa**: o leitor espera um sentido e o texto entrega outro. Mecanismos:
- **Inversão de valores**: no inferno, a rejeição alta é boa; se cai, é "crise". O chefe acha ruim o que seria bom.
- **Ironia**: elogio que é crítica ("guardamos os sentimentos trancados no celeiro" elogia a **insensibilidade**).
- **Personificação** com situação banal: a Morte que veio buscar as plantas.
- **Intertextualidade**: o lobo dos três porquinhos agora é **corretor** vendendo casa de palha — calculista, porque quer a casa frágil.
- **Ambiguidade** e jogo de palavras.

### Linguagem não verbal
Expressão facial, cenário, objetos (o cadeado enorme no celeiro, a pasta do lobo) carregam metade do sentido. Descreva a imagem antes de ler a fala.

### Perguntas típicas
- "Implícito à fala está um elogio a...": qual valor a fala defende sem dizer?
- "O personagem pode ser caracterizado como...": pela ação na cena.
- "O efeito de humor explora...": nome do recurso (ironia, personificação, contraste de discursos).`,
    applications: [
      md`**Inglês**: as falas de cartum são vocabulário cotidiano e expressões idiomáticas.`,
      md`**Figuras de linguagem**: ironia e personificação.`,
      md`**Tipos de discurso**: tirinhas que contrastam fala direta e relato.`,
    ],
    strategy: [
      md`Descreva a cena em uma frase, depois leia a fala.`,
      md`Pergunte: o que o leitor esperava? O que o quadrinho entregou?`,
      md`Use o conhecimento de mundo (contos, política, filmes) que o cartum supõe.`,
    ],
    examples: [
      {
        title: 'Inversão',
        prompt: md`Num cartum, um dentista diz ao paciente: "Ótimo, você tem cinco cáries! Minhas férias estão garantidas." De onde vem o humor?`,
        steps: [md`Esperava-se preocupação com a saúde do paciente.`, md`O dentista comemora o problema porque lucra: inversão de valores e ironia.`],
      },
    ],
    traps: [
      { trap: md`Interpretar a fala ao pé da letra.`, fix: md`Pergunte se o personagem quer dizer o contrário.` },
      { trap: md`Ignorar a imagem.`, fix: md`O objeto em destaque costuma ser a pista do humor.` },
    ],
  },

  'por_norma_culta::Tipos de Discurso': {
    howItFalls: md`Quatro questões: transpor para o **discurso indireto** ("passemos" → "passasse", 2022; quais verbos mudam em "Não lhas dou porque já não as tenho", 2026), identificar **indireto livre** (2023), e o humor de uma tirinha que contrapõe **discurso direto** e **indireto** (o microfone que repete "Lola diz que..." e perde a rima, 2025).`,
    explanation: md`### Os três discursos
- **Direto**: a fala reproduzida com as palavras do personagem, com travessão ou aspas e verbo de elocução: Ele disse: "— Eu vou amanhã."
- **Indireto**: o narrador relata a fala com suas palavras, numa oração subordinada: Ele disse **que iria no dia seguinte**.
- **Indireto livre**: a fala ou pensamento do personagem entra na voz do narrador **sem aviso** (sem verbo de elocução nem aspas): "Aos patrões não adianta ajudar; pois que se danem." — é o garçom pensando dentro da narração.

### Transposição direto → indireto
| Direto | Indireto |
|---|---|
| presente (dou, tenho) | pretérito imperfeito (dava, tinha) |
| pretérito perfeito (fiz) | mais-que-perfeito (fizera, tinha feito) |
| futuro do presente (farei) | futuro do pretérito (faria) |
| imperativo / subjuntivo presente (passemos) | imperfeito do subjuntivo (passasse) |
| eu, nós | ele, eles |
| este, aqui, hoje | aquele, ali, naquele dia |

Verbo que já está no futuro do pretérito ou no imperfeito do subjuntivo **não muda** ("mesmo que as tivesse, não lhas daria" continua igual). Por isso em 2026 só "dou" e "tenho" mudavam.

### Efeito
O direto dá vivacidade e preserva a fala (inclusive a rima, o sotaque); o indireto resume e perde a forma. O indireto livre aproxima narrador e personagem.`,
    applications: [
      md`**Literatura**: indireto livre em Machado, Graciliano e Clarice.`,
      md`**Redação**: citação de especialistas em indireto, sem copiar.`,
      md`**Leitura de textos cômicos**: tirinhas que brincam com quem fala.`,
    ],
    strategy: [
      md`Na transposição, mude tempo, pessoa e dêiticos um por um.`,
      md`Verbo que já está no futuro do pretérito ou no imperfeito do subjuntivo fica.`,
      md`Indireto livre: fala do personagem sem travessão, com exclamação ou xingamento dentro da narração.`,
    ],
    examples: [
      {
        title: 'Transposição',
        prompt: md`Passe para o indireto: A mãe disse: "Amanhã eu levo vocês ao parque."`,
        steps: [md`"levo" → "levaria"; "eu" → "ela"; "vocês" → "os filhos/eles".`, md`"Amanhã" → "no dia seguinte".`, md`A mãe disse que no dia seguinte os levaria ao parque.`],
      },
    ],
    traps: [
      { trap: md`Mudar todos os verbos na transposição.`, fix: md`Futuro do pretérito e imperfeito do subjuntivo permanecem.` },
      { trap: md`Chamar de indireto livre um trecho com "pensou que".`, fix: md`Com verbo de elocução e "que", é indireto.` },
    ],
  },

  'ing_01::Text Comprehension: Taxonomy and Terminology': {
    howItFalls: md`É **todo o Inglês da Unifesp**: 30 das questões do banco, com textos da *BBC*, *The Economist* e *The Conversation* sobre trabalho remoto e troca de casas, extinção e antropocentrismo, demografia da China, produtividade na América Latina, funk brasileiro e queda da leitura nos EUA. As 10 questões se dividem em: **ideia principal/propósito** ("the main purpose of the text is to"), **informação localizada** ("according to the chart", "the survey disclosed that"), **referência** ("the underlined word refers to"), **vocabulário em contexto** (bust, unprecedented, to a great extent, on any given day) e **conectivos** (yet, though, as, despite).`,
    explanation: md`### Ordem de ataque
1. Leia o título e a primeira frase de cada parágrafo: dão o assunto e a tese.
2. Leia as perguntas: as de detalhe seguem **a ordem dos parágrafos** e citam o parágrafo.
3. Volte ao trecho citado para cada pergunta.

### Propósito e ideia principal
O propósito é um verbo: *show, defend, explain, criticize, warn*. O certo cobre **o texto inteiro**; alternativas que descrevem só um parágrafo ou um detalhe estão erradas. Texto de *The Economist* sobre funk: mostra o potencial global do gênero (não só descreve os bailes).

### Conectivos que caem
| Inglês | Português | Relação |
|---|---|---|
| yet, however, nevertheless | no entanto | oposição |
| though, although, even though | embora | concessão |
| despite, in spite of, notwithstanding | apesar de | concessão (antes de nome) |
| as (no sentido de "porque"), since, because | porque, já que | causa |
| whereas, while | enquanto | contraste |
| thus, therefore, hence | portanto | conclusão |
| unless | a menos que | condição negativa |

**As** é ambíguo: "as old people live longer" = **porque** (causa); "as I said" = conforme; "as soon as" = assim que.

### Vocabulário em contexto
Deduza pelo contexto e pela formação: **un**precedented (nunca houve antes); boom × **bust** (alta × queda); to a great extent (em grande parte); on any given day (num dia qualquer); poised for (prestes a). **Falsos cognatos**: *actually* (na verdade), *eventually* (por fim), *pretend* (fingir), *realize* (perceber), *exquisite* (requintado).

### Referência
"That number", "they", "which", "its": volte à frase anterior e substitua. "That number had risen to 124" retoma o número citado antes ("98").

### Gráficos e dados
Compare valores exatos: "might be the same in 2070 as in 1970" exige ler os dois pontos no eixo. Cuidado com *fewer than*, *more than*, *rose*, *fell*.

### Explicações para leitor estrangeiro
Parênteses e apostos ("baile funk (dance parties)") servem para **explicar termos culturais** a quem não conhece o assunto.`,
    applications: [
      md`**Português**: as mesmas armadilhas de extrapolação e generalização.`,
      md`**Redação**: os temas dos textos (trabalho, ambiente, demografia) são repertório.`,
      md`**Orações adverbiais**: os conectivos ingleses mapeiam as mesmas relações.`,
    ],
    strategy: [
      md`Leia as perguntas antes do texto e marque as palavras-chave em inglês.`,
      md`Para propósito, escolha a alternativa que cobre todos os parágrafos.`,
      md`Para vocabulário, substitua no trecho e veja se o sentido se mantém.`,
      md`Não traduza o texto inteiro: busque a frase que responde.`,
    ],
    examples: [
      {
        title: 'Conectivo',
        prompt: md`"Sales grew, though profits fell." "Though" equivale a?`,
        steps: [md`Introduz um fato contrário que não impede o primeiro.`, md`= "embora" (concessão).`],
      },
      {
        title: 'Referência',
        prompt: md`"Researchers studied 200 cities. They found that most had fewer parks." A quem se refere "they"?`,
        steps: [md`Sujeito plural humano da frase anterior.`, md`"Researchers".`],
      },
    ],
    traps: [
      { trap: md`Escolher o propósito que descreve só o primeiro parágrafo.`, fix: md`O propósito cobre o texto inteiro.` },
      { trap: md`Traduzir "actually" por "atualmente".`, fix: md`É "na verdade".` },
      { trap: md`Ler "as" sempre como "como".`, fix: md`Pode ser causa ("porque") ou tempo ("enquanto").` },
    ],
  },

  'por_lit_romantismo_realismo::Machado de Assis': {
    howItFalls: md`Quatro questões, de dois tipos: **crônica** de Machado com a pergunta sobre a posição do cronista (a viúva que receia a solidão, 2022) e **poema** de Machado com o tema e a caracterização da criatura (a Natureza indiferente, "Tu dirás que é a Morte: eu direi que é a Vida", 2026). Também caiu reconhecer Machado pela descrição crítica (Lúcia Miguel Pereira, 2023): o escritor que "abismava-se nas perspectivas inumeráveis da alma humana".`,
    explanation: md`### Duas fases
- **Romântica** (até 1880): *Ressurreição*, *A mão e a luva*, *Helena*, *Iaiá Garcia*. Enredos de casamento e ascensão social, já com análise psicológica.
- **Realista** (a partir de *Memórias póstumas de Brás Cubas*, 1881): *Quincas Borba*, *Dom Casmurro*, *Esaú e Jacó*, *Memorial de Aires*, contos ("O alienista", "A cartomante", "Missa do galo").

### Marcas da fase madura
- **Análise psicológica**: interesse pelas motivações, contradições e vaidades — a "alma humana" que o crítico destaca.
- **Ironia** e **humor** cético; o narrador conversa com o leitor e desconfia de si mesmo.
- **Narrador não confiável** (Bento Santiago em *Dom Casmurro*).
- **Pessimismo**: a natureza e a sociedade são indiferentes ao indivíduo ("Humanitismo" em *Quincas Borba*: "ao vencedor, as batatas").
- **Digressões**, capítulos curtos, metalinguagem.

### Poesia filosófica
Nos poemas tardios, Machado trata a natureza como força **indiferente**: "ama de igual amor o poluto e o impoluto", destrói e recria sem escolher. Temática **filosófica**: vida e morte como faces do mesmo processo, expressas por **antítese** e **personificação**.

### Crônica
Escreveu crônicas semanais em jornais: tom de conversa, assunto do dia, ironia leve. Na crônica sobre o tédio da viúva, o cronista mostra com ironia que ela busca **companhia** (não um companheiro): receio da solidão.`,
    applications: [
      md`**Figuras de linguagem**: antítese, personificação e ironia em Machado.`,
      md`**Redação**: Machado como repertório de crítica às aparências sociais.`,
      md`**Leitura**: a pergunta "para o cronista" exige separar narrador e personagem.`,
    ],
    strategy: [
      md`Diante de um texto de Machado, procure a ironia: o que ele elogia pode ser crítica.`,
      md`Em poema, ache a oposição central (morte × vida, aparência × essência).`,
      md`Em crítica sobre o autor, associe "alma humana", "ironia", "pessimismo" a Machado.`,
    ],
    examples: [
      {
        title: 'Ironia machadiana',
        prompt: md`Brás Cubas diz que não teve filhos e "não transmitiu a nenhuma criatura o legado da nossa miséria". O que revela?`,
        steps: [md`Apresenta como saldo positivo o que seria uma falta.`, md`Visão pessimista da condição humana, com ironia.`],
      },
    ],
    traps: [
      { trap: md`Ler os romances maduros como românticos por terem casamento.`, fix: md`A fase realista usa o enredo para analisar a psicologia e a hipocrisia.` },
      { trap: md`Atribuir ao cronista a opinião da personagem.`, fix: md`Na crônica, o cronista comenta com distância irônica.` },
    ],
  },
};

const patterns: Record<string, ExamPattern[]> = {
  'por_texto::Figuras de Linguagem': [
    {
      title: 'Paradoxo e hipérbole em verso',
      questions: ['2022 q14', '2023 q6', '2024 q9'],
      asks: md`Num soneto clássico, apontar o verso com **expressão paradoxal** ou com **hipérbole**, entre cinco versos transcritos.`,
      solve: [
        md`Paradoxo: dois termos opostos aplicados ao mesmo ser (branda guerra, cruel pesar dos prazeres).`,
        md`Hipérbole: número ou intensidade exagerada (mil vezes).`,
        md`Teste cada verso das alternativas; descarte os que têm só antítese ou metáfora.`,
      ],
      distractors: md`As erradas trazem outros recursos reais do mesmo poema (antítese, apóstrofe, metáfora), para quem marca qualquer figura que encontra.`,
    },
    {
      title: 'Recurso que estrutura o texto',
      questions: ['2022 q3', '2024 q6', '2025 q2', '2025 q12', '2026 q2'],
      asks: md`Qual recurso **constrói o sentido** de um poema, meme ou crônica inteira (personificação, ironia, antítese e prosopopeia), ou o sentido figurado de uma expressão ("náufrago à espera de uma tábua de salvação").`,
      solve: [
        md`Identifique o que se repete do início ao fim (o interlocutor inanimado, a oposição central).`,
        md`No meme, a ironia vem do contraste entre imagem e legenda.`,
        md`Para expressão figurada, troque pelo sentido literal no contexto.`,
      ],
      distractors: md`Alternativas com figuras que aparecem em um único verso, ou pares em que só um dos recursos está certo.`,
    },
    {
      title: 'Expressão expletiva',
      questions: ['2023 q15', '2026 q4'],
      asks: md`Com a definição de expletiva no enunciado, indicar o trecho em que "que" ou "é que" é de realce.`,
      solve: [md`Retire o "é que" ou "que" de cada alternativa.`, md`Se a frase continua completa e com o mesmo sentido, é expletivo.`],
      distractors: md`Alternativas com "que" relativo, integrante ou conjunção, que não podem sair da frase.`,
    },
  ],
  'por_norma_culta::Processos de Formação de Palavras': [
    {
      title: 'Sentido de prefixo e sufixo',
      questions: ['2022 q6', '2023 q14', '2024 q14', '2025 q8'],
      asks: md`Achar outra palavra com prefixo de mesmo sentido (in- negativo, a- privativo), prefixo de repetição ou sufixo com valor afetivo.`,
      solve: [
        md`Diga o sentido em uma palavra (negação, repetição, afeto).`,
        md`Teste em cada alternativa a palavra destacada.`,
        md`Diminutivo: decida pelo contexto entre tamanho e afeto.`,
      ],
      distractors: md`Palavras com a mesma forma e outro sentido ("in-" de movimento) e diminutivos de tamanho.`,
    },
    {
      title: 'Derivação imprópria (conversão)',
      questions: ['2022 q15', '2026 q5'],
      asks: md`Com a definição no enunciado, achar a palavra que mudou de classe sem mudar a forma.`,
      solve: [md`Procure artigo ou determinante antes de verbo no infinitivo ou adjetivo.`, md`"o manso caminhar", "nesse destruir": verbos usados como substantivos.`],
      distractors: md`Palavras derivadas por sufixo ou prefixo, que mudam de forma.`,
    },
  ],
  'por_texto::Os Dois Níveis da Leitura': [
    {
      title: 'Tese do autor em ensaio',
      questions: ['2022 q8', '2023 q8', '2025 q5'],
      asks: md`"De acordo com o autor": paráfrase da tese de um ensaio de divulgação (tecnociência, emoção e razão, ciência e mito).`,
      solve: [md`Localize a frase-tese (geralmente "a proposta é que", "na verdade").`, md`Escolha a paráfrase fiel, sem acrescentar nem inverter.`],
      distractors: md`Inversão de causa, posição do senso comum que o autor contesta e generalizações.`,
    },
    {
      title: 'Qualidade ou caráter atribuído',
      questions: ['2022 q9', '2024 q13', '2026 q8'],
      asks: md`Um adjetivo que resume como o autor vê algo ou alguém: Renascimento ambivalente, alunos ponderados, pai pedante.`,
      solve: [md`Releia o comportamento descrito no trecho indicado.`, md`Traduza-o num adjetivo e compare com as alternativas.`],
      distractors: md`Adjetivos próximos mas exagerados ou de valor oposto.`,
    },
  ],
  'por_norma_culta::Pronomes': [
    {
      title: 'Referente de pronomes',
      questions: ['2022 q5', '2024 q10', '2025 q3', '2025 q15', '2026 q12'],
      asks: md`A que ou a quem se referem "lhe", "se", "que", "o" num trecho, às vezes três ou quatro de uma vez.`,
      solve: [md`Substitua cada pronome pelo candidato.`, md`Confira concordância e sentido.`, md`Só depois compare com as alternativas.`],
      distractors: md`Sequências quase certas com um referente trocado, normalmente o mais próximo na frase em vez do certo.`,
    },
    {
      title: 'Reescrita de pronomes oblíquos',
      questions: ['2026 q9'],
      asks: md`Reescrever uma fala tirando os pronomes combinados que não cabem ("lhas") onde não há objeto indireto.`,
      solve: [md`Identifique onde o "lhe" tem destinatário (dar a alguém) e onde não tem (ter algo).`, md`Mantenha "lhas" com dar e use "as" com ter.`],
      distractors: md`Versões que tiram todos os pronomes ou trocam a colocação.`,
    },
  ],
  'por_sintaxe::Orações Adverbiais': [
    {
      title: 'Relação de sentido da oração',
      questions: ['2022 q11', '2024 q4', '2025 q4', '2026 q11'],
      asks: md`Que ideia expressa a oração destacada (causa, concessão, condição) ou qual trecho estabelece condição.`,
      solve: [md`Substitua pela conjunção típica de cada relação.`, md`Decida pelo contexto, não pela lista decorada.`],
      distractors: md`Relações vizinhas (causa × consequência; concessão × condição) e o sentido de dicionário da conjunção.`,
    },
    {
      title: 'Transposição de reduzida',
      questions: ['2025 q7'],
      asks: md`Transformar oração reduzida de infinitivo em desenvolvida e dizer a forma do verbo.`,
      solve: [md`Ache a conjunção (para que) e o sujeito (moléculas).`, md`Principal no passado → imperfeito do subjuntivo plural: formassem.`],
      distractors: md`Tempos e pessoas trocados: formem, formaria, formasse.`,
    },
  ],
  'por_texto::Leitura de Textos Cômicos': [
    {
      title: 'Implícito e caracterização em cartum',
      questions: ['2022 q1', '2023 q2', '2024 q1'],
      asks: md`O que está implícito na fala, como caracterizar o personagem ou o que ele pensa, a partir de cartum com legenda (muitas vezes em inglês).`,
      solve: [md`Descreva a cena e o contexto cultural.`, md`Ache a quebra de expectativa.`, md`Escolha o valor ou traço que explica a ação.`],
      distractors: md`Leituras literais da fala e traços opostos ao que a cena mostra.`,
    },
    {
      title: 'Recurso do humor e jogo de linguagem',
      questions: ['2022 q7', '2025 q11'],
      asks: md`Quais recursos produzem o humor (personificação e ironia) ou que rima se perdeu na repetição de uma fala.`,
      solve: [md`Nomeie o recurso de cada parte (imagem e fala).`, md`Para rima, compare as palavras finais e suas classes.`],
      distractors: md`Pares com um recurso certo e outro ausente do texto.`,
    },
  ],
  'por_norma_culta::Tipos de Discurso': [
    {
      title: 'Transposição para o indireto',
      questions: ['2022 q4', '2026 q14'],
      asks: md`Que forma o verbo assume no discurso indireto ou quais verbos mudam na transposição.`,
      solve: [md`Presente → imperfeito; subjuntivo presente → imperfeito do subjuntivo.`, md`Futuro do pretérito e imperfeito do subjuntivo não mudam.`],
      distractors: md`Alternativas que mudam todos os verbos ou nenhum.`,
    },
    {
      title: 'Indireto livre e contraste de discursos',
      questions: ['2023 q12', '2025 q10'],
      asks: md`Achar o trecho de indireto livre numa crônica, ou explicar o humor pela contraposição entre direto e indireto.`,
      solve: [md`Indireto livre: pensamento do personagem sem marca, dentro da narração.`, md`Contraste: o direto mantém a forma (rima); o indireto perde.`],
      distractors: md`Trechos com verbo de elocução ou com aspas, que são direto ou indireto.`,
    },
  ],
  'ing_01::Text Comprehension: Taxonomy and Terminology': [
    {
      title: 'Propósito e ideia de um parágrafo',
      questions: ['2023 q20', '2023 q22', '2023 q25', '2024 q23', '2026 q16', '2026 q18', '2026 q21', '2026 q25'],
      asks: md`"The main purpose of the text is to", subtítulo para um parágrafo, por que o texto cita algo, o que comparar texto e cartum mostra, para que servem os apostos.`,
      solve: [md`Resuma cada parágrafo em 3 palavras.`, md`O propósito cobre todos; o subtítulo cobre só o parágrafo pedido.`, md`Em cartum, una a fala e o tema do texto.`],
      distractors: md`Alternativas que descrevem um detalhe como se fosse o todo, ou que contradizem a postura do autor.`,
    },
    {
      title: 'Informação localizada e dados',
      questions: ['2023 q16', '2023 q17', '2023 q24', '2024 q19', '2024 q21', '2024 q22', '2024 q25', '2026 q19', '2026 q23', '2026 q24'],
      asks: md`"According to the text/chart", "the survey disclosed that", "one of the reasons is": localizar a informação, às vezes em gráfico.`,
      solve: [md`Vá ao parágrafo citado.`, md`Confira cada número e cada palavra comparativa (fewer, rose, same).`],
      distractors: md`Números do texto em relação trocada e causas citadas em outro parágrafo.`,
    },
    {
      title: 'Vocabulário, conectivo e referência',
      questions: ['2023 q18', '2023 q19', '2023 q21', '2023 q23', '2024 q16', '2024 q17', '2024 q18', '2024 q20', '2024 q24', '2026 q17', '2026 q20', '2026 q22'],
      asks: md`Sentido de palavra ou expressão no contexto (bust, unprecedented, to a great extent, on any given day, useless pejorativo), equivalente de conectivo (yet, though, as, despite) e referente de termo sublinhado.`,
      solve: [md`Substitua no trecho e leia de novo.`, md`Conectivo: decida a relação (oposição, concessão, causa).`, md`Referência: volte à frase anterior.`],
      distractors: md`Falsos cognatos e traduções literais de conectivos ambíguos (as = como).`,
    },
  ],
  'por_lit_romantismo_realismo::Machado de Assis': [
    {
      title: 'Posição do cronista e tema do poema',
      questions: ['2022 q2', '2026 q1', '2026 q3'],
      asks: md`O que o cronista revela sobre uma personagem, como se caracteriza a criatura do poema e qual a temática.`,
      solve: [md`Separe a voz do cronista da personagem.`, md`No poema, ache a oposição central e o traço da criatura (indiferença).`, md`Tema: filosófico quando trata de vida, morte e natureza.`],
      distractors: md`Leituras sentimentais (amorosa, religiosa) para textos irônicos ou filosóficos.`,
    },
    {
      title: 'Reconhecer o autor pela crítica',
      questions: ['2023 q7'],
      asks: md`Um texto de crítica literária descreve um escritor sem nomeá-lo.`,
      solve: [md`"Alma humana", "reações interiores", "não se contentou com as aparências": análise psicológica = Machado.`],
      distractors: md`Outros realistas e naturalistas (Aluísio Azevedo, Raul Pompeia) e românticos.`,
    },
  ],
};

export const unifespPatterns = patterns;

export const unifespTheory: Record<string, ChapterTheory> = Object.fromEntries(
  Object.entries(base).map(([key, theory]) => [key, { ...theory, patterns: patterns[key] }]),
);
