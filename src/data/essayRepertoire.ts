// Banco de repertórios da aba Redação.
//
// Pedido da Ana Júlia (15/12/2026): nada de "repertório de bolso" — Utopia,
// modernidade líquida, "o homem é um animal político" —, que cabe em qualquer
// tema porque não prova nada em nenhum. Cada repertório aqui traz o fato
// preciso (data, número, autor, o que aconteceu), o que ele demonstra, e os
// temas REAIS em que ele entra, com a frase de uso. O coringa se distingue do
// de bolso pela mesma régua: ele serve a vários temas, mas em cada um prova
// uma coisa diferente e verificável, e a tela mostra qual.
//
// Os modelos coringa são redações autorais em temas inéditos plausíveis de
// cada banca, construídas sobre esses repertórios. Como os modelos de
// examTheory, servem para estudar decisão, não para decorar: a Vunesp zera
// texto muito semelhante a modelo.

import type { EssayModel } from './examTheory/types';

export type RepertoireBoard = 'Unifesp' | 'Famerp' | 'Fuvest' | 'Unicamp' | 'Unesp' | 'UFMS' | 'ENEM';
export const REPERTOIRE_BOARDS: RepertoireBoard[] = ['Unifesp', 'Famerp', 'Fuvest', 'Unicamp', 'Unesp', 'UFMS', 'ENEM'];

export type RepertoireArea = 'História' | 'Ciência e saúde' | 'Lei e dados' | 'Pensamento' | 'Literatura';

export interface RepertoireFit {
  board: RepertoireBoard;
  /** Ano do tema real; ausente quando o encaixe é num modelo coringa. */
  year?: number;
  theme: string;
  /** A frase que mostra a função do repertório nesse tema. */
  use: string;
}

export interface Repertoire {
  id: string;
  title: string;
  kind: 'pertinente' | 'coringa';
  area: RepertoireArea;
  /** O fato, com data, número ou autor. */
  what: string;
  /** O que ele demonstra num argumento. */
  proves: string;
  fits: RepertoireFit[];
  /** Trecho de desenvolvimento com o repertório amarrado à tese. */
  excerpt: string;
  /** Como esse repertório vira "de bolso" quando mal usado. */
  misuse: string;
}

const U26 = 'Luto contemporâneo: entre a espetacularização da morte e a manutenção da lembrança coletiva';
const U25 = 'Ser imigrante: entre desafios e oportunidades';
const U24 = 'O fim do anonimato digital reduziria danos causados pelo discurso de ódio?';
const U23 = 'É possível conciliar mérito e bem comum?';
const U22 = 'Derrubar monumentos? Os dilemas entre relembrar e apagar o passado';
const U21 = 'A engenharia genética ameaça a dignidade humana?';
const F26 = 'Indústria da moda: entre os benefícios do fast fashion e a responsabilidade socioambiental';
const F25 = 'Proibição de livros na escola: censura ou proteção da infância e da juventude?';
const F24 = 'Racismo ambiental no Brasil: é possível proteger as populações mais vulneráveis?';
const F23 = 'Sobrepeso e obesidade infantil: entre as responsabilidades da família e do Estado';
const F22 = 'Os impactos da inteligência artificial nas relações de trabalho contemporâneas';

// Temas dos modelos coringa (inéditos), citados nos encaixes.
export const JOKER_THEMES = {
  unifespSaude: 'É legítimo limitar a liberdade individual em nome da saúde coletiva?',
  unifespLongevidade: 'Viver mais significa viver melhor?',
  unifespSolidao: 'Solidão em tempos de hiperconexão: um problema individual ou coletivo?',
  famerp: 'Saúde mental de adolescentes: entre a medicalização e o cuidado',
  fuvest: 'O valor do trabalho que ninguém vê',
  unicamp: 'Carta aberta: o calor extremo e as escolas públicas',
  unesp: 'Desinformação em saúde: de quem é a responsabilidade?',
  ufms: 'Incêndios no Pantanal: o desenvolvimento pode conviver com a preservação?',
  enem: 'Desafios para garantir um envelhecimento digno no Brasil',
} as const;

export const repertoires: Repertoire[] = [
  // ---------- Pertinentes: um tema real, encaixe forte ----------
  {
    id: 'aries-morte-interdita',
    title: 'Philippe Ariès, História da morte no Ocidente (1975)',
    kind: 'pertinente',
    area: 'Pensamento',
    what: 'Na obra de 1975, o historiador mostra que, até o século XIX, morria-se em casa, cercado pela família, e o luto tinha ritos públicos (roupa preta, visitas, missas). No século XX, a morte foi para o hospital e virou assunto interdito: esconde-se do doente, abrevia-se o velório, espera-se que o enlutado “supere” rápido.',
    proves: 'que o luto mudou de forma historicamente, e que a exposição atual nas redes reage a um século de silêncio sobre a morte.',
    fits: [
      { board: 'Unifesp', year: 2026, theme: U26, use: 'Explica por que a morte voltou ao público pelas redes: depois da “morte interdita” descrita por Ariès, a tela virou o rito que a sociedade havia retirado.' },
      { board: 'ENEM', theme: JOKER_THEMES.enem, use: 'Mostra que a velhice e a morte saíram da casa para a instituição, e com elas o cuidado familiar.' },
    ],
    excerpt: 'Segundo o historiador Philippe Ariès, o século XX transformou a morte em tabu: retirada de casa para o hospital, ela deixou de ter ritos coletivos. As homenagens nas redes sociais podem ser lidas como resposta a esse silêncio, mas uma resposta ambígua, porque devolvem a morte ao público sem devolver o tempo do luto.',
    misuse: 'Citar “Ariès estudou a morte” sem dizer o que mudou (casa → hospital, rito → silêncio) não prova nada.',
  },
  {
    id: 'inumeraveis',
    title: 'Projeto Inumeráveis (2020)',
    kind: 'pertinente',
    area: 'História',
    what: 'Memorial on-line criado durante a pandemia de covid-19, no qual voluntários escreviam, com a família, uma frase sobre cada vítima: profissão, mania, o que ela amava. O Brasil passou de 700 mil mortes pela doença.',
    proves: 'que a exposição pública da morte pode construir memória coletiva quando dá nome e história a quem morreu, em vez de número.',
    fits: [
      { board: 'Unifesp', year: 2026, theme: U26, use: 'É o polo da “lembrança coletiva”: o contrário da espetacularização, porque individualiza.' },
      { board: 'Unifesp', year: 2022, theme: U22, use: 'Exemplo de monumento novo, sem pedra, que lembra quem a história oficial apagaria.' },
    ],
    excerpt: 'Projetos como o Inumeráveis, que registrou em uma frase a história de cada vítima da covid-19, mostram que tornar a morte pública não é, em si, espetáculo: ao trocar o número pelo nome, a exposição sustenta a memória.',
    misuse: 'Usar só como “houve muitas mortes na pandemia”: o argumento está na troca do número pelo nome.',
  },
  {
    id: 'colston-bristol',
    title: 'Estátua de Edward Colston, Bristol (2020)',
    kind: 'pertinente',
    area: 'História',
    what: 'Colston enriqueceu na Real Companhia Africana, que traficou dezenas de milhares de africanos escravizados. Sua estátua, de 1895, foi derrubada e jogada no porto por manifestantes em 2020; depois foi resgatada e exposta deitada, com os cartazes do protesto, no museu M Shed.',
    proves: 'que existe uma terceira via entre manter a homenagem e destruí-la: ressignificar o monumento como documento.',
    fits: [
      { board: 'Unifesp', year: 2022, theme: U22, use: 'Prova central da tese de ressignificação.' },
      { board: 'Unifesp', year: 2026, theme: U26, use: 'Memória coletiva também é decidir o que a cidade deixa de celebrar.' },
    ],
    excerpt: 'Em Bristol, a estátua do traficante de escravizados Edward Colston, derrubada em 2020, foi exposta deitada num museu, ao lado dos cartazes do protesto. A peça deixou de homenagear e passou a ensinar, o que mostra que a escolha não precisa ser entre preservar e apagar.',
    misuse: 'Citar só a derrubada, sem o destino no museu, e usar como prova de que derrubar é bom.',
  },
  {
    id: 'memorial-resistencia',
    title: 'Memorial da Resistência de São Paulo (antigo DOPS)',
    kind: 'pertinente',
    area: 'História',
    what: 'O prédio onde funcionou o Departamento de Ordem Política e Social, órgão de repressão da ditadura militar, tornou-se em 2009 um memorial: as celas foram preservadas e contam a história de presos políticos.',
    proves: 'que lugares de violência podem virar lugares de memória crítica sem serem apagados nem celebrados.',
    fits: [
      { board: 'Unifesp', year: 2022, theme: U22, use: 'Exemplo brasileiro de ressignificação de um espaço do passado violento.' },
      { board: 'Fuvest', theme: JOKER_THEMES.fuvest, use: 'Mostra quem a memória oficial costuma deixar de fora.' },
    ],
    excerpt: 'O antigo prédio do DOPS, em São Paulo, onde opositores da ditadura foram presos, é hoje o Memorial da Resistência. A transformação preservou as celas não para honrar a repressão, mas para que ela não fosse esquecida.',
    misuse: 'Mencionar a ditadura em geral sem o exemplo do lugar transformado.',
  },
  {
    id: 'sandel-merito',
    title: 'Michael Sandel, A tirania do mérito (2020)',
    kind: 'pertinente',
    area: 'Pensamento',
    what: 'No livro de 2020, o filósofo de Harvard argumenta que a meritocracia produz dois efeitos morais: os vencedores acham que merecem tudo o que têm (arrogância) e os perdedores passam a se ver como culpados pela própria situação (humilhação). Propõe a “dignidade do trabalho”, que valoriza contribuições que não passam pelo diploma.',
    proves: 'que o mérito, sem correção, deixa de servir ao bem comum e corrói a solidariedade.',
    fits: [
      { board: 'Unifesp', year: 2023, theme: U23, use: 'Repertório que já formula o problema do tema: mérito × bem comum.' },
      { board: 'Fuvest', theme: JOKER_THEMES.fuvest, use: 'A “dignidade do trabalho” prova o valor do trabalho que não dá prestígio.' },
    ],
    excerpt: 'Para Michael Sandel, a crença de que cada um tem o que merece faz os vencedores esquecerem a sorte e o apoio que receberam. Quando o mérito vira justificativa da desigualdade, ele deixa de ser virtude e passa a dividir a sociedade.',
    misuse: 'Dizer “Sandel critica a meritocracia” sem os dois efeitos (arrogância e humilhação).',
  },
  {
    id: 'lei-cotas',
    title: 'Lei de Cotas (12.711/2012) e sua revisão (14.723/2023)',
    kind: 'pertinente',
    area: 'Lei e dados',
    what: 'Reserva 50% das vagas das universidades e institutos federais a egressos de escola pública, com subcotas por renda e para pretos, pardos, indígenas e pessoas com deficiência. A revisão de 2023 manteve a política e incluiu quilombolas.',
    proves: 'que medir mérito exige corrigir o ponto de partida: a cota não elimina a seleção, muda quem concorre com quem.',
    fits: [
      { board: 'Unifesp', year: 2023, theme: U23, use: 'Mostra como mérito e bem comum se conciliam por uma regra concreta.' },
      { board: 'Famerp', year: 2024, theme: F24, use: 'Exemplo de política que reconhece desigualdade por cor e renda, a mesma lógica pedida contra o racismo ambiental.' },
    ],
    excerpt: 'A Lei de Cotas, de 2012, não aboliu o vestibular: passou a comparar estudantes de origem semelhante. É assim que o mérito continua sendo medido, mas sem premiar a vantagem de quem largou na frente.',
    misuse: 'Citar a lei sem dizer o que ela faz (reserva de vagas por escola pública, renda e cor).',
  },
  {
    id: 'lei-migracao',
    title: 'Lei de Migração (13.445/2017)',
    kind: 'pertinente',
    area: 'Lei e dados',
    what: 'Substituiu o Estatuto do Estrangeiro de 1980, feito na ditadura, que tratava o estrangeiro como ameaça à segurança nacional. A nova lei define a migração como direito, proíbe a criminalização por situação migratória e garante acesso a saúde, educação e trabalho.',
    proves: 'que o Brasil mudou a lei do “estrangeiro perigoso” para o “migrante com direitos”, mas a prática (documentos, xenofobia) ainda não acompanhou.',
    fits: [
      { board: 'Unifesp', year: 2025, theme: U25, use: 'Mostra que o desafio do imigrante não está mais na lei, e sim na efetivação dela.' },
    ],
    excerpt: 'Desde 2017, a Lei de Migração trata a mobilidade como direito e proíbe criminalizar o migrante por estar irregular, superando o Estatuto do Estrangeiro da ditadura. A distância entre essa lei e a fila por documentos mostra que o obstáculo hoje é de execução, não de princípio.',
    misuse: 'Citar a lei como prova de que “o Brasil acolhe bem”, ignorando a distância entre a norma e a prática.',
  },
  {
    id: 'operacao-acolhida',
    title: 'Operação Acolhida (2018)',
    kind: 'pertinente',
    area: 'Lei e dados',
    what: 'Resposta federal à chegada de venezuelanos por Roraima: ordenamento da fronteira, abrigos e interiorização, isto é, o deslocamento voluntário para cidades com vaga de emprego em outros estados. Mais de 100 mil pessoas foram interiorizadas.',
    proves: 'que a oportunidade da imigração depende de política pública que leve o migrante para onde há trabalho.',
    fits: [
      { board: 'Unifesp', year: 2025, theme: U25, use: 'Exemplo de desafio (fronteira sobrecarregada) convertido em oportunidade (emprego).' },
    ],
    excerpt: 'A Operação Acolhida, ao interiorizar venezuelanos que chegavam a Roraima, transformou uma crise de fronteira em inserção no mercado de trabalho. O caso mostra que o mesmo fluxo migratório pode ser problema ou oportunidade, conforme o Estado o organize.',
    misuse: 'Citar só como “o Brasil recebe venezuelanos”: o argumento é a interiorização.',
  },
  {
    id: 'marco-civil-art19',
    title: 'Marco Civil da Internet (12.965/2014), art. 19, e a decisão do STF (2025)',
    kind: 'pertinente',
    area: 'Lei e dados',
    what: 'O artigo 19 dizia que a plataforma só responde por conteúdo de terceiros se descumprir ordem judicial de remoção. Em 2025, o STF considerou a regra insuficiente e ampliou a responsabilidade das plataformas por conteúdos ilícitos graves, como discurso de ódio, mesmo sem ordem judicial.',
    proves: 'que o caminho escolhido no Brasil para reduzir danos foi responsabilizar quem lucra com a circulação, e não acabar com o anonimato.',
    fits: [
      { board: 'Unifesp', year: 2024, theme: U24, use: 'Mostra a alternativa ao fim do anonimato: dever das plataformas.' },
      { board: 'Unesp', theme: JOKER_THEMES.unesp, use: 'Responsabilidade das plataformas pela desinformação que circula nelas.' },
    ],
    excerpt: 'Ao ampliar, em 2025, a responsabilidade das plataformas por conteúdos de ódio, o STF indicou que o dano depende menos de quem escreve escondido e mais de quem amplifica a mensagem para milhões.',
    misuse: 'Citar o Marco Civil como “a lei da internet” sem o artigo 19 e o que mudou.',
  },
  {
    id: 'he-jiankui',
    title: 'Bebês editados por He Jiankui (2018)',
    kind: 'pertinente',
    area: 'Ciência e saúde',
    what: 'O pesquisador chinês anunciou o nascimento de gêmeas cujo gene CCR5 ele editara com CRISPR em embriões, para torná-las resistentes ao HIV. Não havia necessidade médica (o pai era soropositivo, mas há métodos seguros), o consentimento foi falho e a alteração passa às próximas gerações. Foi condenado a três anos de prisão em 2019.',
    proves: 'que a ameaça à dignidade não está na técnica, mas no uso sem necessidade, sem consentimento e com efeito hereditário.',
    fits: [
      { board: 'Unifesp', year: 2021, theme: U21, use: 'Caso-limite que separa terapia de manipulação.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespSaude, use: 'Mostra que a ciência também precisa de limite coletivo, não só o indivíduo.' },
    ],
    excerpt: 'O caso de He Jiankui, que editou embriões humanos sem necessidade terapêutica e com consentimento falho, foi condenado pela própria comunidade científica. Isso mostra que a dignidade é ameaçada pelo uso sem limite, e não pela técnica em si, que já cura doenças como a anemia falciforme.',
    misuse: 'Citar como prova de que “a engenharia genética é perigosa”, sem o detalhe (germinativa, sem necessidade).',
  },

  // ---------- Coringas: vários temas, prova diferente em cada ----------
  {
    id: 'revolta-vacina',
    title: 'Revolta da Vacina (Rio de Janeiro, 1904)',
    kind: 'coringa',
    area: 'História',
    what: 'Em novembro de 1904, a lei de vacinação obrigatória contra a varíola, conduzida por Oswaldo Cruz, permitia que agentes entrassem nas casas para vacinar à força, em meio às demolições de cortiços da reforma urbana de Pereira Passos. A população reagiu com uma semana de revolta; a obrigatoriedade foi suspensa.',
    proves: 'que uma medida sanitária correta pode fracassar quando é imposta sem explicação a uma população já desalojada pelo Estado: confiança é condição da saúde pública.',
    fits: [
      { board: 'Unifesp', theme: JOKER_THEMES.unifespSaude, use: 'Limitar liberdade em nome da saúde exige legitimidade, não só autoridade.' },
      { board: 'Unesp', theme: JOKER_THEMES.unesp, use: 'Desconfiança no Estado alimenta resistência a vacinas há mais de um século.' },
      { board: 'Famerp', year: 2024, theme: F24, use: 'A reforma que demoliu cortiços empurrou os pobres para os morros: o risco urbano foi distribuído por classe.' },
      { board: 'Unifesp', year: 2025, theme: U25, use: 'Políticas impostas a grupos vulneráveis sem diálogo geram rejeição.' },
    ],
    excerpt: 'Em 1904, a vacinação obrigatória contra a varíola provocou uma revolta no Rio não porque a vacina fosse errada, mas porque chegou com agentes invadindo casas de quem acabara de ter o cortiço demolido. A saúde coletiva depende, antes da lei, da confiança de quem deve cumpri-la.',
    misuse: 'Usar como “o povo era ignorante e rejeitou a vacina”: o ponto é o modo autoritário e o contexto de despejo.',
  },
  {
    id: 'henrietta-lacks',
    title: 'Henrietta Lacks e as células HeLa (1951)',
    kind: 'coringa',
    area: 'Ciência e saúde',
    what: 'Em 1951, Henrietta, mulher negra tratada de câncer de colo do útero no Hospital Johns Hopkins, cujas células foram retiradas e cultivadas sem seu conhecimento. As células HeLa foram as primeiras humanas a se multiplicar indefinidamente e sustentaram a vacina da pólio e milhares de pesquisas; a família só soube décadas depois e não recebeu nada.',
    proves: 'que o avanço científico pode ser construído sobre corpos de grupos vulneráveis sem consentimento, e que reconhecimento e memória são reparações.',
    fits: [
      { board: 'Unifesp', year: 2021, theme: U21, use: 'Dignidade na pesquisa: o corpo não é matéria-prima.' },
      { board: 'Unifesp', year: 2026, theme: U26, use: 'Memória coletiva como reconhecimento tardio de quem foi apagado.' },
      { board: 'Famerp', year: 2024, theme: F24, use: 'Desigualdade racial na distribuição de riscos e benefícios da ciência.' },
      { board: 'Unifesp', year: 2023, theme: U23, use: 'O “mérito” de uma descoberta pode depender de contribuições não reconhecidas.' },
    ],
    excerpt: 'As células de Henrietta Lacks, retiradas sem consentimento em 1951, tornaram possível a vacina contra a pólio, mas sua família, negra e pobre, só soube décadas depois. O caso mostra que o benefício coletivo da ciência não autoriza dispor do corpo de quem tem menos poder.',
    misuse: 'Citar só a descoberta científica, sem consentimento e raça, que são o argumento.',
  },
  {
    id: 'mariana-brumadinho',
    title: 'Rompimentos de barragens em Mariana (2015) e Brumadinho (2019)',
    kind: 'coringa',
    area: 'História',
    what: 'Em Mariana, a barragem da Samarco (Vale e BHP) liberou lama que matou 19 pessoas e percorreu o rio Doce até o mar. Em Brumadinho, a barragem da Vale matou 272 pessoas, a maioria trabalhadores da própria empresa. Laudos apontavam riscos antes dos desastres.',
    proves: 'que o custo da atividade econômica recai sobre trabalhadores e comunidades próximas, enquanto o lucro se concentra; e que a lembrança das vítimas é disputada.',
    fits: [
      { board: 'Famerp', year: 2024, theme: F24, use: 'Comunidades ribeirinhas e pobres absorvem o risco ambiental.' },
      { board: 'Famerp', year: 2026, theme: F26, use: 'Responsabilidade socioambiental de grandes empresas.' },
      { board: 'Unifesp', year: 2026, theme: U26, use: 'Famílias de Brumadinho chamam as vítimas de “joias” e lutam por memorial: luto coletivo contra o esquecimento.' },
      { board: 'UFMS', theme: JOKER_THEMES.ufms, use: 'Desenvolvimento que ignora alerta técnico produz desastre.' },
    ],
    excerpt: 'Em Brumadinho, a maior parte dos 272 mortos trabalhava para a própria mineradora, que já conhecia os riscos da barragem. O desastre mostra que o custo do lucro mal regulado não é distribuído ao acaso: recai sobre quem está mais perto e tem menos poder de escolha.',
    misuse: 'Dizer “houve desastres ambientais” sem números, empresa ou quem morreu.',
  },
  {
    id: 'facebook-files',
    title: 'Facebook Files: pesquisa interna sobre o Instagram (2021)',
    kind: 'coringa',
    area: 'Ciência e saúde',
    what: 'Documentos internos vazados ao Wall Street Journal mostraram que pesquisadores da própria empresa encontraram que 32% das adolescentes que se sentiam mal com o corpo diziam que o Instagram as fazia se sentir pior. A empresa conhecia o efeito e manteve o modelo de engajamento.',
    proves: 'que o dano das plataformas não é acidente: é conhecido e tolerado porque o engajamento é lucrativo.',
    fits: [
      { board: 'Famerp', theme: JOKER_THEMES.famerp, use: 'Causa ambiental do sofrimento adolescente, que a medicalização sozinha não trata.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespSolidao, use: 'O isolamento é produzido por um modelo de negócio que a empresa conhece: causa coletiva, não falha individual.' },
      { board: 'Unifesp', year: 2024, theme: U24, use: 'Quem amplifica o ódio lucra com ele: responsabilidade é da plataforma.' },
      { board: 'Unifesp', year: 2026, theme: U26, use: 'A lógica do engajamento favorece a morte como espetáculo.' },
      { board: 'Famerp', year: 2023, theme: F23, use: 'Imagem corporal e publicidade digital para crianças e adolescentes.' },
    ],
    excerpt: 'Documentos internos revelados em 2021 mostraram que a própria Meta sabia que o Instagram piorava a imagem corporal de parte das adolescentes, e manteve o modelo. Quando o dano é conhecido e lucrativo, cobrar apenas o usuário é deslocar a responsabilidade.',
    misuse: 'Usar como “as redes sociais fazem mal”: o argumento é que a empresa sabia.',
  },
  {
    id: 'alienista',
    title: 'Machado de Assis, O alienista (1882)',
    kind: 'coringa',
    area: 'Literatura',
    what: 'Na novela de 1882, o médico Simão Bacamarte funda a Casa Verde em Itaguaí e, em nome da ciência, interna quem foge de sua definição de normalidade, até internar quase toda a cidade e, por fim, a si mesmo.',
    proves: 'que o poder de definir o que é normal ou doente, quando não tem limite nem controle social, vira autoritarismo com aparência de ciência.',
    fits: [
      { board: 'Famerp', theme: JOKER_THEMES.famerp, use: 'Risco da medicalização: transformar sofrimento comum em diagnóstico.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespSaude, use: 'Autoridade sanitária sem limite vira tutela da vida alheia.' },
      { board: 'Unifesp', year: 2021, theme: U21, use: 'Quem decide o que é “defeito” a ser corrigido nos genes?' },
      { board: 'Famerp', year: 2025, theme: F25, use: 'Quem decide o que é “inadequado” para os jovens tem o poder de Bacamarte.' },
    ],
    excerpt: 'Em O alienista, Simão Bacamarte interna quase toda Itaguaí em nome da ciência, até concluir que o anormal é ele. A sátira de Machado mostra o risco de entregar a uma autoridade, por mais técnica que seja, o poder ilimitado de dizer o que é saudável.',
    misuse: 'Citar o título sem o enredo: “como mostra O alienista, a loucura é relativa” não prova nada.',
  },
  {
    id: 'vidas-secas',
    title: 'Graciliano Ramos, Vidas secas (1938)',
    kind: 'coringa',
    area: 'Literatura',
    what: 'No romance de 1938, Fabiano, retirante da seca, quase não domina as palavras: diante do soldado amarelo, que o prende e humilha, não consegue se defender, e admira seu Tomás da bolandeira, que “falava bem”. A família migra de novo ao fim, sem destino certo.',
    proves: 'que a falta de linguagem e de documentos (de cidadania) mantém o migrante vulnerável ao abuso de autoridade, mesmo dentro do próprio país.',
    fits: [
      { board: 'Unifesp', year: 2025, theme: U25, use: 'O idioma como barreira do imigrante: quem não fala não se defende.' },
      { board: 'Unifesp', year: 2023, theme: U23, use: 'O mérito pressupõe condições, como a linguagem, que Fabiano nunca teve.' },
      { board: 'Famerp', year: 2024, theme: F24, use: 'A seca expulsa primeiro os mais pobres: vulnerabilidade ambiental e social juntas.' },
    ],
    excerpt: 'Em Vidas secas, Fabiano é preso pelo soldado amarelo e não encontra palavras para se defender. Graciliano mostra que a exclusão do migrante começa pela linguagem: sem dominar o idioma do poder, ele não consegue reclamar nem os direitos que tem.',
    misuse: 'Usar só como “retrato da seca”: o argumento está na linguagem e na autoridade.',
  },
  {
    id: 'carolina-quarto',
    title: 'Carolina Maria de Jesus, Quarto de despejo (1960)',
    kind: 'coringa',
    area: 'Literatura',
    what: 'Diário de uma catadora de papel da favela do Canindé, em São Paulo, que descreve a fome dia a dia (“a fome é amarela”) e chama a favela de “quarto de despejo” da cidade. Vendeu mais de 100 mil exemplares no primeiro ano e foi traduzido em mais de 10 línguas.',
    proves: 'que quem vive a exclusão pode ser autor da própria história, e que a cidade empurra os pobres para os espaços de descarte.',
    fits: [
      { board: 'Unifesp', year: 2022, theme: U22, use: 'Quem tem direito à memória pública: Carolina como voz que a história oficial não registrava.' },
      { board: 'Famerp', year: 2023, theme: F23, use: 'Fome e acesso a alimento como questão de renda, não de escolha da família.' },
      { board: 'Famerp', year: 2024, theme: F24, use: 'A favela como “quarto de despejo”: periferia como depósito do risco urbano.' },
      { board: 'Unifesp', year: 2023, theme: U23, use: 'O talento de Carolina não a tirou da pobreza: mérito sem condições não basta.' },
    ],
    excerpt: 'Carolina Maria de Jesus chamou a favela do Canindé de “quarto de despejo” da cidade: o lugar para onde se empurra o que não se quer ver. A imagem, escrita por quem vivia ali, mostra que o risco urbano não é distribuído ao acaso.',
    misuse: 'Citar Carolina só como “exemplo de superação”: ela morreu pobre, e isso é parte do argumento.',
  },
  {
    id: 'pni-sus',
    title: 'Programa Nacional de Imunizações (1973) e o Zé Gotinha',
    kind: 'coringa',
    area: 'Ciência e saúde',
    what: 'Criado em 1973 na esteira da erradicação da varíola no país (último caso em 1971), o PNI eliminou a poliomielite (último caso em 1989) e chegou a ter coberturas acima de 95%. A queda da cobertura a partir de 2016, com o sarampo voltando em 2018 e o país perdendo em 2019 o certificado de eliminação (só recuperado em 2024), mostra como desinformação e descuido desfazem conquistas.',
    proves: 'que a saúde coletiva é uma conquista frágil, que depende de confiança e comunicação contínuas.',
    fits: [
      { board: 'Unesp', theme: JOKER_THEMES.unesp, use: 'O retorno do sarampo como custo mensurável da desinformação.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespSaude, use: 'Vacina protege o coletivo: a recusa individual tem efeito sobre os outros.' },
      { board: 'ENEM', theme: JOKER_THEMES.enem, use: 'Política pública contínua (vacinação de idosos) como base do envelhecimento saudável.' },
      { board: 'Unicamp', theme: JOKER_THEMES.unicamp, use: 'Na carta, sustenta o pedido de participação: política pública dá certo quando é explicada à comunidade.' },
    ],
    excerpt: 'O Brasil, que eliminara o sarampo, perdeu esse certificado em 2019, depois de anos de queda na vacinação. O retrocesso mostra que a saúde coletiva não é uma conquista definitiva: ela depende da confiança que a desinformação corrói.',
    misuse: '“O Brasil tem um ótimo programa de vacinação” sem dado e sem a queda recente.',
  },
  {
    id: 'cuidado-ibge',
    title: 'Trabalho de cuidado não pago (IBGE, PNAD Contínua)',
    kind: 'coringa',
    area: 'Lei e dados',
    what: 'Segundo o IBGE, as mulheres dedicam cerca de 21 horas semanais a afazeres domésticos e cuidado de pessoas, quase o dobro dos homens (cerca de 11 horas). Esse trabalho não entra no PIB nem gera aposentadoria.',
    proves: 'que há uma economia invisível sustentando a outra, concentrada nas mulheres, e que ela pesa mais quando a população envelhece.',
    fits: [
      { board: 'Fuvest', theme: JOKER_THEMES.fuvest, use: 'O dado central do trabalho que ninguém vê.' },
      { board: 'ENEM', theme: JOKER_THEMES.enem, use: 'Quem cuida dos idosos hoje, e sem apoio.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespLongevidade, use: 'Viver mais exige cuidado, que hoje recai sobre filhas e esposas.' },
      { board: 'Unifesp', year: 2023, theme: U23, use: 'Contribuição ao bem comum que o mérito não reconhece.' },
    ],
    excerpt: 'Segundo o IBGE, as mulheres dedicam quase o dobro das horas dos homens aos afazeres domésticos e ao cuidado de pessoas, um trabalho que não entra no PIB nem conta para a aposentadoria. Ignorá-lo é tratar como natural uma desigualdade que é organizada.',
    misuse: 'Citar “as mulheres trabalham mais” sem o dado e sem o efeito (sem salário, sem aposentadoria).',
  },
  {
    id: 'envelhecimento-censo',
    title: 'Censo 2022: envelhecimento da população',
    kind: 'coringa',
    area: 'Lei e dados',
    what: 'O Censo 2022 registrou 32 milhões de pessoas com 60 anos ou mais (15,6% da população), contra 10,8% em 2010. Contando só quem tem 65 anos ou mais, o índice de envelhecimento passou de 30,7 para 55,2 idosos para cada 100 crianças de até 14 anos.',
    proves: 'que a velhice deixou de ser exceção e virou questão de política pública: saúde, previdência e cuidado.',
    fits: [
      { board: 'ENEM', theme: JOKER_THEMES.enem, use: 'Dado de abertura: mostra a escala do problema que a proposta precisa enfrentar.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespLongevidade, use: 'Viver mais é fato; viver melhor é o desafio.' },
      { board: 'Unifesp', year: 2025, theme: U25, use: 'Sociedades que envelhecem precisam de trabalhadores: oportunidade da imigração.' },
      { board: 'Fuvest', theme: JOKER_THEMES.fuvest, use: 'O envelhecimento aumenta o cuidado não pago e o torna impossível de esconder.' },
      { board: 'Unicamp', theme: JOKER_THEMES.unicamp, use: 'Na carta, mostra que as escolas noturnas atendem também adultos e idosos, mais sensíveis ao calor.' },
    ],
    excerpt: 'O Censo de 2022 mostrou que os brasileiros com 60 anos ou mais já são 15,6% da população, contra 10,8% em 2010. O país envelheceu em pouco mais de uma década sem que a rede de cuidado acompanhasse esse ritmo.',
    misuse: '“A população está envelhecendo” sem número nem consequência.',
  },
  {
    id: 'krenak',
    title: 'Ailton Krenak, Ideias para adiar o fim do mundo (2019)',
    kind: 'coringa',
    area: 'Pensamento',
    what: 'No livro de 2019, o líder indígena critica a ideia de “humanidade” como um clube que se separa da Terra e trata rios e montanhas como recurso. Lembra que o rio Doce, morto pela lama de Mariana, era para os Krenak o avô Watu.',
    proves: 'que a separação entre sociedade e natureza autoriza a destruição, e que os povos indígenas pagam primeiro por ela.',
    fits: [
      { board: 'UFMS', theme: JOKER_THEMES.ufms, use: 'O Pantanal visto como recurso, e não como território de quem vive nele.' },
      { board: 'Famerp', year: 2026, theme: F26, use: 'A cadeia do fast fashion trata o ambiente como depósito.' },
      { board: 'Famerp', year: 2024, theme: F24, use: 'Povos indígenas e ribeirinhos como os mais expostos ao dano ambiental.' },
    ],
    excerpt: 'Ailton Krenak lembra que o rio Doce, morto pela lama de Mariana, era para seu povo o avô Watu. A imagem mostra que tratar a natureza como recurso não é neutro: para alguns, o que se destrói é parente e território.',
    misuse: 'Citar “Krenak critica o capitalismo”, sem o rio Doce e sem a ideia de humanidade-clube.',
  },
  {
    id: 'solidao-uk',
    title: 'Ministério da Solidão do Reino Unido (2018)',
    kind: 'coringa',
    area: 'Lei e dados',
    what: 'O Reino Unido criou uma pasta ministerial para a solidão depois que uma comissão estimou que mais de 9 milhões de britânicos se sentiam sempre ou frequentemente sós. Estudos associam isolamento social a risco de mortalidade comparável ao do tabagismo.',
    proves: 'que a solidão deixou de ser vista como problema íntimo e passou a ser tratada como questão de saúde pública.',
    fits: [
      { board: 'Unifesp', theme: JOKER_THEMES.unifespSolidao, use: 'Prova de que o problema é coletivo, a ponto de ter ministério.' },
      { board: 'Unifesp', theme: JOKER_THEMES.unifespLongevidade, use: 'Idosos isolados vivem mais anos, mas pior.' },
      { board: 'Famerp', theme: JOKER_THEMES.famerp, use: 'Isolamento como causa social do sofrimento psíquico.' },
      { board: 'Unifesp', year: 2026, theme: U26, use: 'O luto vivido sozinho, sem rede, pesa mais.' },
      { board: 'ENEM', theme: JOKER_THEMES.enem, use: 'Prova que o isolamento do idoso é questão de saúde pública, base para a proposta de convivência.' },
    ],
    excerpt: 'Em 2018, o Reino Unido criou um ministério para a solidão, depois de estimar que milhões de britânicos se sentiam frequentemente sós. Quando um governo trata o isolamento como questão de Estado, fica claro que ele não é falha de caráter, mas efeito do modo como se vive.',
    misuse: 'Citar o ministério como curiosidade, sem o dado e a associação com mortalidade.',
  },
];

/**
 * O que não entra, e por quê. A tela mostra esta lista para que a estudante
 * reconheça o repertório de bolso, e o teste impede que ele apareça no banco.
 */
export const pocketRepertoire: { item: string; why: string }[] = [
  { item: 'Thomas More, Utopia', why: 'Cabe em qualquer tema (“a sociedade ideal”) justamente porque não prova nada sobre nenhum.' },
  { item: 'Bauman, modernidade líquida', why: 'Vira rótulo para tudo o que é “rápido”; o corretor lê a palavra “líquido” e reconhece a fórmula.' },
  { item: 'Aristóteles: “o homem é um animal político”', why: 'Uma frase verdadeira e vaga, que não acrescenta dado ao tema.' },
  { item: 'Constituição, art. 5º ou 6º, sem fato', why: 'Dizer que algo é direito não mostra por que ele não se cumpre; a lei vale quando acompanhada de dado sobre a distância entre a norma e a prática.' },
  { item: 'Kant: “o homem é aquilo que a educação faz dele”', why: 'Usado como abertura em qualquer tema de educação, sem relação com o recorte.' },
  { item: 'Episódio genérico de Black Mirror', why: 'Ficção sobre “tecnologia ruim” que serve a qualquer tema digital e não prova mecanismo.' },
  { item: 'Durkheim: fato social', why: 'Conceito citado como enfeite, sem dizer qual regra coletiva está em jogo.' },
];

export interface JokerEssay extends Omit<EssayModel, 'year'> {
  board: RepertoireBoard;
  /** Por que esse tema é plausível para a banca. */
  why: string;
  /** Ids de `repertoires` usados no texto. */
  repertoireIds: string[];
  /** Como o mesmo raciocínio se transpõe para temas reais. */
  transpose: string[];
}

export const jokerEssays: JokerEssay[] = [
  {
    board: 'Unifesp',
    theme: JOKER_THEMES.unifespSaude,
    why: 'A Unifesp prefere pergunta ética abstrata (2021, 2023, 2024) e é uma escola de saúde: liberdade individual × saúde coletiva junta as duas coisas.',
    shape: 'Pergunta de legitimidade: responda “sim, desde que…”, com a condição.',
    thesis: 'Limitar a liberdade individual em nome da saúde coletiva é legítimo quando a medida é proporcional ao risco e conquista a confiança da população; imposta sem explicação, ela fracassa e perde legitimidade.',
    recorteTraps: [
      'Falar só de vacina: o tema é o princípio, e a vacina é um exemplo.',
      'Responder “a liberdade é absoluta” ou “a saúde vem sempre antes”: a banca premia a condição.',
      'Esquecer o “coletiva”: o argumento é o efeito sobre os outros.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'Em 1904, a vacinação obrigatória contra a varíola levou o Rio de Janeiro a uma semana de revolta: agentes entravam nas casas para vacinar à força quem acabara de ter o cortiço demolido. A medida era correta do ponto de vista médico e, ainda assim, fracassou. O episódio mostra que restringir a liberdade em nome da saúde coletiva é legítimo, mas só quando a restrição é proporcional ao risco e acompanhada de confiança.', doesWhat: ['Abre com fato que já contém o dilema.', 'Tese condicional com dois critérios.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, a escolha individual em saúde tem efeito sobre terceiros. Quem não se vacina não corre risco sozinho: mantém o vírus circulando entre bebês, idosos e imunossuprimidos, que não podem se proteger. Foi isso que permitiu ao sarampo, eliminado no Brasil, voltar em 2018, depois de anos de queda na cobertura vacinal. Assim, quando o risco é coletivo, a liberdade de recusar deixa de ser assunto privado.', doesWhat: ['Mecanismo antes do dado.', 'PNI usado como prova, não como enfeite.'] },
      { role: 'Desenvolvimento 2', text: 'Por outro lado, a autoridade sanitária sem limite também ameaça. Em O alienista, Machado de Assis mostra um médico que, em nome da ciência, interna quase toda a cidade. A sátira lembra que a restrição precisa ser proporcional, temporária e justificada publicamente; do contrário, a saúde vira pretexto para tutelar a vida alheia e alimenta a desconfiança que a própria saúde pública depende de vencer.', doesWhat: ['Segundo critério: proporcionalidade.', 'Literatura com enredo, não título solto.'] },
      { role: 'Conclusão', text: 'Portanto, limitar a liberdade em nome da saúde coletiva é legítimo quando o dano de uma escolha alcança os outros e quando a medida é explicada e proporcional. Sem esses critérios, a restrição repete 1904: correta no papel e rejeitada na rua.', doesWhat: ['Retoma a tese e fecha com a imagem da abertura.'] },
    ],
    repertoire: [
      { item: 'Revolta da Vacina (1904)', proves: 'que a medida correta fracassa sem confiança' },
      { item: 'Volta do sarampo (2018)', proves: 'o efeito coletivo da recusa individual' },
      { item: 'O alienista', proves: 'o risco da autoridade sanitária sem limite' },
    ],
    repertoireIds: ['revolta-vacina', 'pni-sus', 'alienista'],
    transpose: [
      '2024 (anonimato): o mesmo raciocínio de “efeito sobre terceiros” justifica responsabilizar quem amplifica o ódio.',
      '2021 (engenharia genética): proporcionalidade e consentimento separam terapia de manipulação.',
    ],
  },
  {
    board: 'Unifesp',
    theme: JOKER_THEMES.unifespLongevidade,
    why: 'Dilema humano, ligado à medicina e aos dados do Censo 2022: o perfil dos temas de 2023 e 2026.',
    shape: 'Pergunta com sim ou não: a tese responde e diz o que falta.',
    thesis: 'Viver mais não significa, por si só, viver melhor: a medicina acrescentou anos, mas a qualidade deles depende de cuidado, renda e vínculo, que hoje são distribuídos de modo desigual.',
    recorteTraps: [
      'Falar só de avanço da medicina: o tema pergunta sobre qualidade.',
      'Responder só “não”: reconheça o ganho real da longevidade.',
      'Esquecer quem cuida do idoso.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'O Censo de 2022 mostrou que os brasileiros com 60 anos ou mais já são 15,6% da população, contra 10,8% em 2010. Vacinas, antibióticos e saneamento acrescentaram décadas à vida média, uma conquista inegável. Viver mais, porém, não significa automaticamente viver melhor: a qualidade desses anos depende de cuidado, renda e vínculos que o país ainda distribui de forma desigual.', doesWhat: ['Dado preciso na abertura.', 'Tese reconhece o ganho e aponta o limite.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, o cuidado que a velhice exige recai sobre quem não é pago para isso. Segundo o IBGE, as mulheres dedicam quase o dobro das horas dos homens aos afazeres domésticos e ao cuidado de pessoas, sem salário nem aposentadoria. Assim, a longevidade de uns se apoia na sobrecarga de filhas e esposas, e a falta de uma rede pública de cuidado transforma anos ganhos em anos de dependência mal assistida.', doesWhat: ['Primeira razão: cuidado.', 'Dado do IBGE com consequência.'] },
      { role: 'Desenvolvimento 2', text: 'Além disso, viver mais pode significar viver mais tempo só. Em 2018, o Reino Unido criou um ministério dedicado à solidão, depois de estimar que milhões de britânicos se sentiam frequentemente sós, e estudos associam o isolamento a risco de morte comparável ao do tabagismo. Desse modo, a medicina que prolonga a vida não resolve sozinha o que a torna digna de ser vivida: a presença dos outros.', doesWhat: ['Segunda razão: vínculo.', 'Repertório que prova saúde pública.'] },
      { role: 'Conclusão', text: 'Portanto, a longevidade é uma conquista, mas incompleta. Para que os anos ganhos sejam anos bem vividos, o cuidado precisa deixar de ser tarefa invisível das famílias e a convivência precisa ser tratada como parte da saúde. Sem isso, o país terá idosos que vivem mais e sofrem por mais tempo.', doesWhat: ['Retoma a tese com consequência.'] },
    ],
    repertoire: [
      { item: 'Censo 2022', proves: 'o tamanho do envelhecimento' },
      { item: 'IBGE: cuidado não pago', proves: 'quem sustenta a longevidade' },
      { item: 'Ministério da Solidão (2018)', proves: 'o isolamento como questão de saúde' },
    ],
    repertoireIds: ['envelhecimento-censo', 'cuidado-ibge', 'solidao-uk'],
    transpose: [
      '2025 (imigração): sociedades que envelhecem precisam de trabalhadores, e o Censo prova isso.',
      '2026 (luto): o luto vivido sozinho repete o problema da solidão.',
    ],
  },
  {
    board: 'Unifesp',
    theme: JOKER_THEMES.unifespSolidao,
    why: 'Tema “entre o individual e o coletivo”, no molde de mérito × bem comum (2023) e luto (2026).',
    shape: 'Pergunta com duas respostas: a tese escolhe e explica por que a outra não basta.',
    thesis: 'A solidão contemporânea é um problema coletivo: é produzida por plataformas que lucram com o engajamento e por cidades que reduziram os espaços de convívio, e não se resolve com esforço individual.',
    recorteTraps: [
      'Tratar como problema psicológico individual apenas.',
      'Condenar a tecnologia em geral: o recorte é a hiperconexão que não gera vínculo.',
      'Esquecer de responder à pergunta (individual ou coletivo).',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'Em 2018, o Reino Unido criou um ministério para a solidão, depois de estimar que milhões de britânicos se sentiam frequentemente sós, num país em que quase todos estão conectados. O paradoxo mostra que estar em contato não é o mesmo que ter vínculo. A solidão contemporânea é um problema coletivo, porque é produzida por escolhas econômicas e urbanas que nenhum indivíduo controla sozinho.', doesWhat: ['Fato que contém o paradoxo do tema.', 'Responde à pergunta: coletivo.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, as plataformas digitais são desenhadas para reter atenção, não para criar laços. Documentos internos revelados em 2021 mostraram que a própria Meta sabia que o Instagram piorava a imagem corporal de parte das adolescentes, e manteve o modelo. Quando a comparação constante é lucrativa, o sentimento de inadequação, que afasta as pessoas, deixa de ser efeito colateral e vira parte do negócio.', doesWhat: ['Primeira causa coletiva.', 'Repertório com o “a empresa sabia”.'] },
      { role: 'Desenvolvimento 2', text: 'Além disso, a cidade perdeu espaços de encontro gratuitos. Praças, bibliotecas e clubes de bairro deram lugar a deslocamentos longos e a lazer pago, e quem mora na periferia gasta horas no transporte que poderiam ser de convívio. Desse modo, pedir ao indivíduo que “se conecte mais” ignora que o tempo e o lugar para isso foram retirados por decisões que não foram dele.', doesWhat: ['Segunda causa: urbana.', 'Fecha desmontando a resposta individual.'] },
      { role: 'Conclusão', text: 'Portanto, a solidão em tempos de hiperconexão não é fraqueza pessoal, mas efeito de um modelo que lucra com a atenção e de cidades que reduziram o convívio. Tratá-la como questão de saúde pública, como fez o Reino Unido, é reconhecer que ninguém sai sozinho de um isolamento que é produzido coletivamente.', doesWhat: ['Retoma a resposta e a imagem da abertura.'] },
    ],
    repertoire: [
      { item: 'Ministério da Solidão (2018)', proves: 'a solidão como questão pública' },
      { item: 'Facebook Files (2021)', proves: 'que o dano das plataformas é conhecido e lucrativo' },
    ],
    repertoireIds: ['solidao-uk', 'facebook-files'],
    transpose: [
      '2024 (anonimato): a mesma lógica de engajamento explica por que o ódio circula.',
      '2023 (mérito): problema produzido coletivamente não se resolve só com esforço individual.',
    ],
  },
  {
    board: 'Famerp',
    theme: JOKER_THEMES.famerp,
    why: 'A Famerp usa “entre X e Y” com saúde (2023, 2026). Saúde mental jovem é pauta de medicina e de escola.',
    shape: 'Dilema “entre X e Y”: a tese diz quando o remédio ajuda e o que ele não resolve.',
    thesis: 'O tratamento medicamentoso é necessário em casos diagnosticados, mas a medicalização do sofrimento comum ignora causas sociais, como o uso das redes e o isolamento, que só o cuidado coletivo enfrenta.',
    recorteTraps: [
      'Ser contra todo remédio: o tema diz “entre”.',
      'Falar de saúde mental em adultos: o recorte é adolescente.',
      'Esquecer de dizer o que é o cuidado (escola, família, serviço público).',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'Em O alienista, Machado de Assis narra um médico que, em nome da ciência, interna quase toda a cidade por desvios de comportamento. A sátira ajuda a pensar o sofrimento dos adolescentes hoje: o remédio é indispensável para quem tem um transtorno diagnosticado, mas transformar toda tristeza em doença esconde causas sociais que nenhuma prescrição resolve.', doesWhat: ['Literatura com enredo na abertura.', 'Tese reconhece os dois lados.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, parte do sofrimento juvenil é produzida pelo ambiente digital. Documentos internos revelados em 2021 mostraram que a própria Meta sabia que o Instagram fazia parte das adolescentes se sentirem pior com o próprio corpo. Tratar apenas o sintoma, com medicação, deixa intacta a causa, que continua agindo todos os dias na tela do celular.', doesWhat: ['Primeira razão: causa ambiental.'] },
      { role: 'Desenvolvimento 2', text: 'Além disso, o cuidado depende de vínculo, e não só de consulta. Escolas com psicólogos, famílias orientadas e serviços como os Centros de Atenção Psicossocial infantojuvenis permitem acompanhar o adolescente ao longo do tempo, identificando quem precisa de remédio e quem precisa de escuta. Desse modo, o tratamento deixa de ser uma receita isolada e vira uma rede.', doesWhat: ['Segunda razão: o que é cuidado.', 'Nomeia o serviço (CAPSi).'] },
      { role: 'Conclusão', text: 'Portanto, entre a medicalização e o cuidado, a resposta não é escolher um lado, mas ordenar os dois: o remédio para quem tem diagnóstico, e a rede de cuidado para todos. Sem enfrentar as causas sociais, a medicina corre o risco de repetir Bacamarte, tratando como doença individual o que é sofrimento coletivo.', doesWhat: ['Retoma a tese e a imagem inicial.'] },
    ],
    repertoire: [
      { item: 'O alienista', proves: 'o risco de patologizar o comportamento' },
      { item: 'Facebook Files (2021)', proves: 'a causa ambiental do sofrimento' },
      { item: 'CAPS infantojuvenil', proves: 'o cuidado em rede' },
    ],
    repertoireIds: ['alienista', 'facebook-files'],
    transpose: [
      'Famerp 2023 (obesidade infantil): família × Estado tem a mesma estrutura de indivíduo × ambiente.',
      'Famerp 2025 (proibição de livros): mediação em vez de proibição, como cuidado em vez de remédio.',
    ],
  },
  {
    board: 'Fuvest',
    theme: JOKER_THEMES.fuvest,
    why: 'A Fuvest propõe temas abstratos a partir de coletânea (o “trabalho”, a “memória”), e premia autoria.',
    shape: 'Tema aberto: a tese define o recorte (cuidado não pago) e argumenta.',
    thesis: 'O trabalho invisível, sobretudo o cuidado doméstico feito por mulheres, sustenta a economia visível, e sua desvalorização é uma escolha social que pode ser revista.',
    recorteTraps: [
      'Falar de qualquer trabalho mal pago: defina qual trabalho é “invisível”.',
      'Escrever só sobre desigualdade de gênero em geral, sem o trabalho.',
      'Esquecer a autoria: a Fuvest valoriza ponto de vista próprio sobre a coletânea.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'Segundo o IBGE, as mulheres brasileiras dedicam cerca de 21 horas semanais a afazeres domésticos e ao cuidado de pessoas, quase o dobro dos homens. Esse trabalho não aparece no PIB nem conta para a aposentadoria, embora sem ele nenhum outro fosse possível. O que ninguém vê, portanto, não é o que tem menos valor, mas o que a sociedade escolheu não contabilizar.', doesWhat: ['Dado preciso e recorte definido.', 'Tese com autoria: “escolheu não contabilizar”.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, a invisibilidade é construída. O filósofo Michael Sandel observa que as sociedades meritocráticas passaram a medir o valor de alguém pelo diploma e pelo salário, e não pela contribuição ao bem comum. Cuidar de uma criança ou de um idoso não gera título nem renda; por isso é tratado como extensão natural do papel feminino, e não como trabalho.', doesWhat: ['Explica o mecanismo da invisibilidade.'] },
      { role: 'Desenvolvimento 2', text: 'Além disso, o envelhecimento da população torna essa conta impossível de esconder. O Censo de 2022 mostrou que os idosos já são 15,6% dos brasileiros, e o cuidado de que precisam recai, em geral, sobre filhas que reduzem a própria jornada remunerada. Desse modo, o trabalho que ninguém vê passa a limitar o trabalho que todos veem.', doesWhat: ['Segunda razão, com consequência econômica.'] },
      { role: 'Conclusão', text: 'Portanto, o trabalho invisível não é invisível por natureza, mas por convenção. Reconhecê-lo em políticas de cuidado e na previdência é corrigir uma conta que a sociedade sempre fez pela metade.', doesWhat: ['Retoma a tese com fecho autoral.'] },
    ],
    repertoire: [
      { item: 'IBGE: cuidado não pago', proves: 'o tamanho do trabalho invisível' },
      { item: 'Michael Sandel', proves: 'a medida do valor pelo diploma' },
      { item: 'Censo 2022', proves: 'o peso crescente do cuidado' },
    ],
    repertoireIds: ['cuidado-ibge', 'sandel-merito', 'envelhecimento-censo'],
    transpose: [
      'Unifesp 2023 (mérito e bem comum): contribuição ao bem comum que o mérito não mede.',
      'ENEM (envelhecimento): quem cuida dos idosos.',
    ],
  },
  {
    board: 'Unicamp',
    theme: JOKER_THEMES.unicamp,
    why: 'A Unicamp pede gênero e interlocutor definidos (carta, artigo, discurso). Este modelo mostra como o repertório entra num gênero que não é a dissertação escolar.',
    shape: 'Carta aberta: interlocutor (Secretaria de Educação), objetivo (pedir medidas) e tom (formal e persuasivo).',
    thesis: 'O calor extremo nas salas de aula é um problema de saúde e de aprendizagem, e a Secretaria precisa adaptar as escolas antes do próximo verão.',
    recorteTraps: [
      'Escrever dissertação sem interlocutor: a Unicamp zera o gênero errado.',
      'Falar de aquecimento global em geral, sem a escola.',
      'Esquecer o pedido concreto da carta.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'Senhora Secretária de Educação, escrevemos, como estudantes da rede pública, para relatar o que o último verão fez com nossas aulas. Em dias acima de 35 graus, salas sem ventilação adequada se tornaram lugares onde é impossível prestar atenção, e houve colegas que passaram mal. Pedimos que a adaptação das escolas ao calor seja tratada como prioridade de saúde e de aprendizagem.', doesWhat: ['Vocativo e identificação do autor (gênero).', 'Objetivo da carta já explícito.'] },
      { role: 'Desenvolvimento 1', text: 'O calor não é apenas desconforto. Temperaturas altas reduzem a concentração e a memória, e atingem mais quem já tem menos: escolas de periferia, com prédios antigos e poucas árvores ao redor, esquentam mais que as do centro. Como mostrou o Censo de 2022, nossa população está envelhecendo, e muitas dessas escolas atendem também à noite adultos e idosos, ainda mais sensíveis ao calor.', doesWhat: ['Argumento com efeito na aprendizagem e na saúde.', 'Distribuição desigual do risco.'] },
      { role: 'Desenvolvimento 2', text: 'Sabemos que medidas simples funcionam. Toldos, arborização dos pátios, troca de telhas e bebedouros com água fresca custam menos que uma reforma completa e podem ser feitos em etapas. A experiência da vacinação no Brasil mostra que políticas públicas dão certo quando são explicadas à comunidade: pedimos, por isso, que as escolas e os estudantes participem do plano.', doesWhat: ['Proposta concreta, adequada ao gênero.', 'Repertório adaptado ao pedido.'] },
      { role: 'Conclusão', text: 'Esperamos que esta carta seja recebida como contribuição de quem vive o problema todos os dias. Adaptar as escolas ao calor é garantir que o direito de aprender não dependa da temperatura do dia. Atenciosamente, estudantes da rede estadual.', doesWhat: ['Fecho e despedida do gênero.'] },
    ],
    repertoire: [
      { item: 'Censo 2022', proves: 'o público mais sensível ao calor' },
      { item: 'Programa Nacional de Imunizações', proves: 'política pública que depende de participação' },
    ],
    repertoireIds: ['envelhecimento-censo', 'pni-sus'],
    transpose: [
      'Qualquer carta da Unicamp: repertório entra como dado a serviço do pedido, nunca como citação de abertura.',
    ],
  },
  {
    board: 'Unesp',
    theme: JOKER_THEMES.unesp,
    why: 'A Unesp (Vunesp) cobra pergunta sobre responsabilidade, com coletânea de notícias; desinformação em saúde é tema atual.',
    shape: 'Pergunta de responsabilidade: a tese distribui e hierarquiza.',
    thesis: 'A responsabilidade pela desinformação em saúde é sobretudo das plataformas que lucram com sua circulação; o indivíduo tem parte, mas não controla o alcance do que lê.',
    recorteTraps: [
      'Falar de fake news em política: o recorte é saúde.',
      'Culpar só o usuário (“falta de senso crítico”).',
      'Não responder à pergunta “de quem”.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'O Brasil, que eliminara o sarampo, perdeu o certificado de eliminação em 2019, depois de anos de queda na vacinação, alimentada também por boatos sobre vacinas. O retrocesso mostra que a desinformação em saúde tem custo medido em doentes. A responsabilidade por ela é sobretudo de quem lucra com sua circulação: o usuário compartilha, mas é a plataforma que decide quantos milhões vão ver.', doesWhat: ['Dado de consequência.', 'Tese hierarquiza responsáveis.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, o alcance da mentira depende do algoritmo. Plataformas priorizam o que gera reação, e o conteúdo alarmista gera mais reação que a explicação técnica. Por isso o STF, em 2025, ampliou a responsabilidade das plataformas por conteúdos ilícitos graves, entendendo que quem amplifica não é mero intermediário. Assim, cobrar só o indivíduo seria ignorar onde está o poder de difundir.', doesWhat: ['Mecanismo + decisão do STF.'] },
      { role: 'Desenvolvimento 2', text: 'Por outro lado, a desinformação prospera onde há desconfiança antiga. Em 1904, a Revolta da Vacina mostrou que medidas sanitárias impostas sem diálogo geram resistência. Desse modo, o Estado também responde pela confiança que constrói, e campanhas de comunicação claras, como as que tornaram o Zé Gotinha conhecido, são parte da solução.', doesWhat: ['Segundo responsável: Estado.', 'Coringa com função específica.'] },
      { role: 'Conclusão', text: 'Portanto, a desinformação em saúde é responsabilidade compartilhada, mas não igual: pesa mais sobre as plataformas, que lucram com o alcance, e sobre o Estado, que precisa conquistar confiança. Ao indivíduo cabe checar, mas não se pode exigir dele que vença sozinho um sistema desenhado para espalhar o que alarma.', doesWhat: ['Retoma a hierarquia.'] },
    ],
    repertoire: [
      { item: 'Perda do certificado de eliminação do sarampo (2019)', proves: 'o custo da desinformação' },
      { item: 'Decisão do STF sobre o art. 19 (2025)', proves: 'a responsabilidade de quem amplifica' },
      { item: 'Revolta da Vacina (1904)', proves: 'a raiz da desconfiança' },
    ],
    repertoireIds: ['pni-sus', 'marco-civil-art19', 'revolta-vacina'],
    transpose: [
      'Unifesp 2024 (anonimato): a mesma responsabilidade de quem amplifica.',
      'Unifesp (liberdade × saúde): confiança como condição.',
    ],
  },
  {
    board: 'UFMS',
    theme: JOKER_THEMES.ufms,
    why: 'A UFMS costuma trazer temas ligados ao Mato Grosso do Sul; o Pantanal teve incêndios recordes em 2020 e 2024.',
    shape: 'Pergunta de viabilidade: “pode, desde que…”.',
    thesis: 'O desenvolvimento econômico pode conviver com a preservação do Pantanal, desde que respeite o ciclo das águas e os povos que vivem dele, em vez de tratar o bioma como recurso a ser esgotado.',
    recorteTraps: [
      'Falar da Amazônia ou do desmatamento em geral.',
      'Ser contra toda atividade econômica: a pecuária pantaneira tradicional existe há séculos.',
      'Esquecer o fogo, que é o recorte.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'Em 2020, cerca de um quarto do Pantanal foi queimado, e os incêndios voltaram com força em 2024. O fogo, ampliado pela seca e pelo uso do manejo para abrir pasto, revelou o limite de um modelo que trata a maior planície alagável do mundo como reserva de terra. O desenvolvimento pode conviver com a preservação, desde que respeite o ciclo das águas e os povos que dependem dele.', doesWhat: ['Fato regional preciso.', 'Tese condicional.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, a pecuária extensiva tradicional mostra que a convivência é possível. Durante séculos, fazendas pantaneiras criaram gado nos campos naturais, acompanhando a cheia e a seca. O problema surge quando a lógica muda para substituir a vegetação nativa e drenar áreas úmidas, o que torna o bioma mais seco e mais inflamável.', doesWhat: ['Primeira razão: exemplo de convivência.'] },
      { role: 'Desenvolvimento 2', text: 'Além disso, os primeiros a perder são os que menos destroem. Comunidades ribeirinhas e indígenas veem a pesca e o território queimarem. Ailton Krenak lembra que, para muitos povos, o rio não é recurso, mas parente; e o rompimento da barragem de Mariana, que matou o rio Doce, mostrou o que acontece quando alertas técnicos são ignorados em nome da produção.', doesWhat: ['Segunda razão: quem paga.', 'Coringas com função regional.'] },
      { role: 'Conclusão', text: 'Portanto, o Pantanal não precisa escolher entre economia e preservação, mas entre dois modelos de economia: um que acompanha o ciclo das águas e outro que o destrói. Escolher o primeiro é garantir que o desenvolvimento de hoje não seja a cinza de amanhã.', doesWhat: ['Retoma a tese com fecho.'] },
    ],
    repertoire: [
      { item: 'Incêndios no Pantanal (2020 e 2024)', proves: 'o limite do modelo atual' },
      { item: 'Ailton Krenak', proves: 'o rio como território' },
      { item: 'Mariana (2015)', proves: 'o custo de ignorar alertas' },
    ],
    repertoireIds: ['krenak', 'mariana-brumadinho'],
    transpose: [
      'Famerp 2024 (racismo ambiental): ribeirinhos e indígenas como os mais expostos.',
      'Famerp 2026 (fast fashion): dois modelos de produção, um que esgota e outro que convive.',
    ],
  },
  {
    board: 'ENEM',
    theme: JOKER_THEMES.enem,
    why: 'O ENEM escolhe temas de política social brasileira (“desafios para…”), e o Censo 2022 tornou o envelhecimento pauta.',
    shape: '“Desafios para…”: dois desafios, cada um com causa, e proposta de intervenção completa.',
    thesis: 'O envelhecimento digno no Brasil é dificultado pela sobrecarga do cuidado familiar e pelo isolamento dos idosos, o que exige efetivar uma rede pública de cuidado.',
    recorteTraps: [
      'Não fazer proposta de intervenção: no ENEM ela vale a competência V.',
      'Falar só de previdência: o tema é dignidade.',
      'Proposta sem agente, ação, meio, finalidade e detalhamento.',
    ],
    paragraphs: [
      { role: 'Introdução', text: 'O Censo de 2022 registrou que as pessoas com 60 anos ou mais já são 15,6% da população brasileira, contra 10,8% em 2010. Esse envelhecimento rápido não foi acompanhado de uma estrutura de cuidado: a sobrecarga das famílias e o isolamento dos idosos são hoje os principais desafios para que viver mais signifique viver com dignidade.', doesWhat: ['Dado e dois desafios anunciados.'] },
      { role: 'Desenvolvimento 1', text: 'Em primeiro lugar, o cuidado recai quase inteiro sobre as famílias, sobretudo sobre as mulheres. Segundo o IBGE, elas dedicam quase o dobro das horas dos homens aos afazeres domésticos e ao cuidado de pessoas, sem remuneração. Assim, filhas reduzem a jornada ou deixam o emprego, e o idoso depende da disponibilidade de alguém, e não de um direito.', doesWhat: ['Primeiro desafio com causa e dado.'] },
      { role: 'Desenvolvimento 2', text: 'Além disso, o isolamento adoece. Em 2018, o Reino Unido criou um ministério para a solidão, reconhecendo que o isolamento social tem efeitos sobre a mortalidade comparáveis aos do tabagismo. No Brasil, idosos que moram sozinhos ou perderam a mobilidade ficam sem convivência, o que agrava depressão e doenças crônicas.', doesWhat: ['Segundo desafio com repertório.'] },
      { role: 'Conclusão', text: 'Portanto, cabe ao Ministério do Desenvolvimento Social, em parceria com os municípios, efetivar a Política Nacional de Cuidados (Lei 15.069/2024), por meio de centros-dia e de visitas regulares de cuidadores formados, a fim de dividir com o Estado a tarefa hoje imposta às famílias. Além disso, as prefeituras devem criar programas de convivência nos bairros, para que envelhecer deixe de significar ficar só.', doesWhat: ['Proposta com agente, ação, meio, finalidade e detalhamento.'] },
    ],
    repertoire: [
      { item: 'Censo 2022', proves: 'a escala do envelhecimento' },
      { item: 'IBGE: cuidado não pago', proves: 'a sobrecarga familiar' },
      { item: 'Ministério da Solidão', proves: 'o isolamento como problema de saúde' },
    ],
    repertoireIds: ['envelhecimento-censo', 'cuidado-ibge', 'solidao-uk'],
    transpose: [
      'Unifesp (longevidade): o mesmo par cuidado + solidão, sem proposta obrigatória.',
    ],
  },
];

/** Repertórios que encaixam num tema real da banca, por ano. */
export function repertoireForTheme(board: RepertoireBoard, year: number): Repertoire[] {
  return repertoires.filter((r) => r.fits.some((f) => f.board === board && f.year === year));
}
