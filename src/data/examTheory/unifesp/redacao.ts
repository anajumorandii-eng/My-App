// Redações-modelo para os cinco temas reais da Unifesp (2022–2026), lidos nos
// cadernos de prova (ver src/data/vunespMedicineEssayGuide.ts). Textos
// autorais do CRIVO, pela mesma razão dos modelos da Famerp: redação nota
// máxima publicada é texto de estudante, e a Vunesp zera texto "idêntico ou
// muito semelhante" a modelo. Servem para estudar decisões, não para decorar.

import type { EssayModel } from '../types';

export const unifespEssayModels: EssayModel[] = [
  {
    year: 2026,
    theme: 'Luto contemporâneo: entre a espetacularização da morte e a manutenção da lembrança coletiva',
    shape: 'Dilema “entre X e Y”: a tese diz quando a exposição da morte vira espetáculo e quando sustenta a memória.',
    thesis: 'A exposição pública do luto preserva a memória quando constrói sentido coletivo, mas vira espetáculo quando transforma a dor em conteúdo para consumo rápido.',
    recorteTraps: [
      'Falar de morte em geral ou de religião: o recorte é o luto hoje, entre espetáculo e memória.',
      'Condenar toda exposição: memoriais e homenagens públicas são o outro polo do tema.',
      'Discutir só redes sociais sem dizer o que separa luto de espetáculo.',
    ],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Durante a pandemia de covid-19, enquanto vídeos de valas abertas circulavam como choque instantâneo, projetos como o Inumeráveis registravam em poucas linhas a história de cada vítima. As duas formas tornaram a morte pública, mas com efeitos opostos. A exposição do luto preserva a lembrança coletiva quando dá nome e sentido às perdas; quando apenas transforma a dor em conteúdo, converte-se em espetáculo.',
        doesWhat: ['Fato de abertura que já contém os dois polos.', 'Tese com critério: sentido coletivo × consumo rápido.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Em primeiro lugar, a lógica das plataformas favorece a espetacularização. Algoritmos premiam o que gera reação imediata, e a imagem da tragédia rende mais cliques que a reflexão sobre ela. Assim, a morte de anônimos e de celebridades vira sequência de vídeos e transmissões, consumida e esquecida em horas. Como alertou Guy Debord, na sociedade do espetáculo a experiência real é substituída pela sua representação: chora-se diante da tela, mas não se elabora a perda.',
        doesWhat: ['Mecanismo (algoritmo → reação → esquecimento) antes do repertório.', 'Debord explica, não enfeita.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'Por outro lado, a memória coletiva depende de que o luto seja compartilhado. Memoriais, datas de lembrança e nomes inscritos em espaços públicos transformam a dor privada em responsabilidade comum, como mostram os monumentos às vítimas do Holocausto. Nesses casos, a exposição não banaliza: ela impede o esquecimento e cobra de cada sociedade as causas evitáveis das mortes. Desse modo, o problema não é tornar o luto visível, mas o modo como isso é feito.',
        doesWhat: ['Defende o outro polo e o liga à tese.', 'Fecha com a distinção que a conclusão retoma.'],
      },
      {
        role: 'Conclusão',
        text: 'Portanto, o luto contemporâneo oscila entre dois usos da mesma visibilidade. Quando dá rosto, nome e contexto às perdas, ele sustenta a lembrança e a cobrança coletiva; quando reduz a morte a imagem viral, esvazia o sentido que pretendia mostrar. Cabe a quem publica e a quem consome perguntar se está lembrando alguém ou apenas assistindo à dor alheia.',
        doesWhat: ['Retoma a tese com outras palavras.', 'Termina com consequência, sem proposta obrigatória.'],
      },
    ],
    repertoire: [
      { item: 'Projeto Inumeráveis (memorial das vítimas da covid-19)', proves: 'que a exposição pode dar nome e sentido às perdas' },
      { item: 'Guy Debord, A sociedade do espetáculo', proves: 'a troca da experiência pela representação' },
      { item: 'Memoriais do Holocausto', proves: 'que a memória pública impede o esquecimento' },
    ],
  },
  {
    year: 2025,
    theme: 'Ser imigrante: entre desafios e oportunidades',
    shape: 'Dilema “entre X e Y”: a tese diz o que transforma o desafio em oportunidade.',
    thesis: 'A imigração oferece oportunidades ao imigrante e ao país que o recebe, mas elas só se realizam quando o acolhimento remove as barreiras de documento, língua e preconceito.',
    recorteTraps: [
      'Falar só de refugiados de guerra: o tema é o imigrante em geral.',
      'Listar desafios sem tratar das oportunidades.',
      'Tratar o imigrante só como problema para o país de destino.',
    ],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Desde 2018, a Operação Acolhida interiorizou dezenas de milhares de venezuelanos que chegavam a Roraima, levando-os a cidades com oferta de trabalho. A iniciativa revela que migrar é, ao mesmo tempo, recomeçar com pouco e ganhar uma chance que o país de origem negava. As oportunidades da imigração são reais, mas só se concretizam quando o acolhimento reduz as barreiras de documentação, língua e preconceito.',
        doesWhat: ['Fato brasileiro e recente.', 'Tese condicional: oportunidade depende de acolhimento.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Em primeiro lugar, os desafios do imigrante começam na burocracia e na língua. Sem documento regular, ele fica fora do emprego formal e dos serviços públicos; sem domínio do idioma, mesmo diplomas obtidos no país de origem perdem valor, e médicos ou engenheiros acabam em subempregos. A isso soma-se a xenofobia, que associa o estrangeiro ao crime ou à disputa por vagas. Assim, o recomeço tende a significar perda de status, e não ascensão.',
        doesWhat: ['Mecanismo: documento → emprego; língua → diploma perdido.', 'Termina ligado à tese.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'Por outro lado, quando essas barreiras caem, a imigração beneficia os dois lados. O imigrante encontra segurança e renda, e o país recebe trabalhadores, empreendedores e diversidade cultural, especialmente útil em sociedades que envelhecem. A própria formação do Brasil, com italianos, japoneses, sírios e libaneses, mostra como grupos estrangeiros dinamizaram a agricultura, o comércio e a cultura. Desse modo, a oportunidade não está na migração em si, mas na integração.',
        doesWhat: ['Segundo eixo: benefício mútuo.', 'Repertório histórico amarrado.'],
      },
      {
        role: 'Conclusão',
        text: 'Portanto, ser imigrante significa enfrentar obstáculos que podem anular as oportunidades da mudança. Regularizar documentos com rapidez, oferecer ensino da língua e validar diplomas são condições para que o recomeço se converta em ganho para quem chega e para quem recebe. Sem isso, o país desperdiça talentos e o imigrante troca uma vulnerabilidade por outra.',
        doesWhat: ['Retoma a tese e indica consequência.'],
      },
    ],
    repertoire: [
      { item: 'Operação Acolhida (venezuelanos em Roraima, desde 2018)', proves: 'que o acolhimento organizado gera oportunidade' },
      { item: 'Imigração italiana, japonesa e sírio-libanesa no Brasil', proves: 'o ganho econômico e cultural da integração' },
      { item: 'Revalidação de diplomas estrangeiros', proves: 'a perda de qualificação sem integração' },
    ],
  },
  {
    year: 2024,
    theme: 'O fim do anonimato digital reduziria danos causados pelo discurso de ódio?',
    shape: 'Pergunta com sim ou não: responda e diga por quê, com a condição.',
    thesis: 'O fim do anonimato reduziria pouco o discurso de ódio, porque muitos agressores já se expõem com o próprio nome; o dano diminui mais com responsabilização rápida e moderação das plataformas.',
    recorteTraps: [
      'Discutir liberdade de expressão em geral sem responder à pergunta.',
      'Esquecer o custo do fim do anonimato para denunciantes e vítimas.',
      'Responder “sim” sem mostrar que o anonimato é a causa do dano.',
    ],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Ataques racistas contra atletas e jornalistas nas redes costumam partir tanto de perfis falsos quanto de contas com nome e foto reais. Esse dado enfraquece a ideia de que o anonimato seja a raiz do discurso de ódio. Acabar com ele reduziria pouco os danos, porque o agressor se apoia mais na impunidade e no alcance das plataformas do que no disfarce; a resposta eficaz está na responsabilização.',
        doesWhat: ['Responde à pergunta já na tese.', 'Indica o que funciona em lugar do anonimato.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Em primeiro lugar, a identificação já existe na maioria dos casos. Plataformas registram dados de acesso, e a Justiça pode requisitá-los, como prevê o Marco Civil da Internet. O que falta não é saber quem agride, mas punir com rapidez: processos longos e penas raras ensinam que ofender compensa. Assim, exigir identidade civil de todos os usuários atacaria um problema secundário e deixaria intacto o principal, a impunidade.',
        doesWhat: ['Mecanismo: identificação possível, punição lenta.', 'Marco Civil como prova.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'Além disso, o fim do anonimato teria custo para quem precisa dele. Vítimas de violência doméstica, denunciantes de corrupção e pessoas LGBTQIA+ em ambientes hostis usam pseudônimos para se proteger. Retirar essa proteção exporia justamente os mais vulneráveis, enquanto o agressor organizado encontraria outros meios de se ocultar. Desse modo, a medida poderia aumentar o dano que pretende combater.',
        doesWhat: ['Segundo argumento: efeito colateral.', 'Fecha com inversão do objetivo.'],
      },
      {
        role: 'Conclusão',
        text: 'Portanto, o anonimato não é o motor do discurso de ódio. Reduzir os danos exige que as plataformas removam conteúdo ilegal com agilidade e que a Justiça responsabilize autores já identificáveis. Assim se protege a vítima do ódio sem desproteger quem depende do pseudônimo para falar.',
        doesWhat: ['Retoma a resposta e a condição.'],
      },
    ],
    repertoire: [
      { item: 'Marco Civil da Internet (Lei 12.965/2014)', proves: 'que a identificação judicial já é possível' },
      { item: 'Ataques racistas a atletas com perfis reais', proves: 'que o ódio não depende do anonimato' },
      { item: 'Pseudônimo como proteção de denunciantes', proves: 'o custo do fim do anonimato' },
    ],
  },
  {
    year: 2023,
    theme: 'É possível conciliar mérito e bem comum?',
    shape: 'Pergunta de viabilidade: “é possível, desde que…”.',
    thesis: 'Mérito e bem comum se conciliam desde que o mérito seja medido em condições justas e o talento recompensado seja também posto a serviço da coletividade.',
    recorteTraps: [
      'Tratar só de cotas e vestibular, sem discutir o bem comum.',
      'Rejeitar o mérito por completo: o tema pergunta se é possível conciliar.',
      'Confundir bem comum com caridade individual.',
    ],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Em A tirania do mérito, Michael Sandel argumenta que a crença de que cada um tem exatamente o que merece faz os vencedores desprezarem os perdedores. A crítica não elimina o valor do esforço, mas mostra seu risco. Mérito e bem comum podem se conciliar, desde que as condições de competição sejam justas e o talento premiado retorne, em parte, à coletividade que o tornou possível.',
        doesWhat: ['Repertório que já problematiza o tema.', 'Tese “é possível, desde que” com duas condições.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Em primeiro lugar, só há mérito verdadeiro quando o ponto de partida é comparável. No Brasil, alunos de escolas com melhor estrutura chegam aos vestibulares com vantagem que não resulta apenas do esforço individual. Por isso as ações afirmativas, como a Lei de Cotas, não negam o mérito: corrigem a medida, para que ele avalie capacidade, e não origem social. Assim, a justiça das condições é a primeira ponte entre mérito e bem comum.',
        doesWhat: ['Primeira condição explicada com exemplo nacional.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'Além disso, o mérito serve ao bem comum quando o talento é orientado para o coletivo. Um médico formado em universidade pública, financiada por toda a sociedade, tem sua conquista ligada a investimentos alheios. Programas que valorizam a atuação no SUS ou em regiões carentes mostram como a recompensa individual pode conviver com a retribuição social. Desse modo, o mérito deixa de ser privilégio e torna-se contribuição.',
        doesWhat: ['Segunda condição, próxima do universo do candidato de Medicina.'],
      },
      {
        role: 'Conclusão',
        text: 'Portanto, a conciliação é possível, mas não automática. Exige corrigir as desigualdades que distorcem a competição e lembrar que nenhum êxito é inteiramente individual. Sem essas condições, o mérito vira justificativa da desigualdade; com elas, torna-se motor do bem comum.',
        doesWhat: ['Retoma as duas condições e a consequência.'],
      },
    ],
    repertoire: [
      { item: 'Michael Sandel, A tirania do mérito', proves: 'o risco moral da meritocracia' },
      { item: 'Lei de Cotas (Lei 12.711/2012)', proves: 'a correção das condições de competição' },
      { item: 'Universidade pública financiada pela sociedade', proves: 'a dívida coletiva do mérito individual' },
    ],
  },
  {
    year: 2022,
    theme: 'Derrubar monumentos? Os dilemas entre relembrar e apagar o passado',
    shape: 'Pergunta com dilema: a tese escolhe um destino para os monumentos e diz o critério.',
    thesis: 'Derrubar monumentos tende a apagar o passado que se quer criticar; ressignificá-los, com contexto e novas homenagens, lembra a história sem honrar seus crimes.',
    recorteTraps: [
      'Defender ou atacar uma figura histórica sem discutir o monumento.',
      'Ignorar que manter a homenagem intacta também é escolha política.',
      'Esquecer o “relembrar”: o tema é a memória, não só a destruição.',
    ],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Em 2020, a estátua do traficante de escravizados Edward Colston foi derrubada em Bristol, e em 2021 a de Borba Gato foi incendiada em São Paulo. Os atos expuseram que homenagens de pedra não são neutras: escolhem quem a cidade celebra. Ainda assim, derrubá-las apaga também a chance de discutir o passado; ressignificá-las lembra a história sem honrar seus crimes.',
        doesWhat: ['Dois fatos recentes, um nacional.', 'Tese escolhe a ressignificação e diz por quê.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Em primeiro lugar, manter os monumentos intactos perpetua uma versão parcial da história. Estátuas de bandeirantes e colonizadores foram erguidas para celebrar a expansão, sem mencionar a escravização de indígenas e africanos. Deixá-las sem nenhuma explicação continua a ensinar, a cada geração que passa por elas, que esses homens foram apenas heróis, e silencia os descendentes daqueles que eles violentaram. Assim, a crítica aos monumentos é legítima e nasce de uma demanda por memória mais completa.',
        doesWhat: ['Reconhece o problema da homenagem.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'Por outro lado, a destruição elimina o objeto que permitiria o debate. O museu de Bristol expôs a estátua de Colston deitada, com cartazes do protesto, transformando a homenagem em documento sobre a escravidão e sobre a reação a ela. Placas explicativas e novos monumentos a figuras silenciadas, como Luís Gama, fazem o mesmo nas ruas. Desse modo, ressignificar preserva o passado como objeto de reflexão.',
        doesWhat: ['Alternativa concreta à derrubada.'],
      },
      {
        role: 'Conclusão',
        text: 'Portanto, o dilema entre relembrar e apagar se resolve melhor pela ressignificação. Contextualizar as homenagens existentes e erguer outras às vítimas permite que a cidade lembre sua história inteira, em vez de escolher entre celebrá-la ou esquecê-la. A pedra deixa de ser altar e passa a ser lição.',
        doesWhat: ['Retoma a tese e a consequência.'],
      },
    ],
    repertoire: [
      { item: 'Estátua de Edward Colston (Bristol, 2020) exposta em museu', proves: 'a ressignificação em vez da destruição' },
      { item: 'Estátua de Borba Gato (São Paulo, 2021)', proves: 'o conflito brasileiro sobre os bandeirantes' },
      { item: 'Homenagens a Luís Gama', proves: 'novos monumentos a figuras silenciadas' },
    ],
  },
];
