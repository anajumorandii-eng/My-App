// Listas de leitura obrigatória — Fuvest e Comvest/Unicamp, ciclos 2027, 2028 e 2029.
// Fontes oficiais:
// - Fuvest: fuvest.br/fuvest-renova-sua-lista-de-leituras-obrigatorias-para-o-vestibular-2026-2029/
// - Comvest/Unicamp: unicamp.br/noticias/2025/03/25/comvest-divulga-listas-de-livros-para-os-vestibulares-2027-2028-e-2029/

import type { ExamCycle } from '../lib/examCycle';

export interface LiteraryWork {
  workId: string;
  title: string;
  author: string;
  movement: string;
  examAngle: string;
}

export interface ExamLiteraryList {
  board: 'Fuvest' | 'Unicamp';
  cycle: string;
  note?: string;
  works: LiteraryWork[];
}

const WORKS_BY_ID: Record<string, LiteraryWork> = {
  // --- Obras presentes no ciclo 2027 (e mantidas em parte dos ciclos seguintes) ---
  'opusculo-humanitario': {
    workId: 'opusculo-humanitario',
    title: 'Opúsculo Humanitário',
    author: 'Nísia Floresta',
    movement: 'Romantismo (ensaio/manifesto)',
    examAngle: 'Uma das primeiras defesas públicas dos direitos das mulheres e da educação feminina no Brasil (1853). Questões tendem a cobrar a tese central — educação como caminho de emancipação — e o contexto histórico do Brasil oitocentista.',
  },
  nebulosas: {
    workId: 'nebulosas',
    title: 'Nebulosas',
    author: 'Narcisa Amália',
    movement: 'Romantismo tardio (antecipa traços do Simbolismo)',
    examAngle: 'Coletânea de 44 poemas (1872) marcados por subjetivismo e melancolia, com crítica à condição feminina numa sociedade patriarcal, sem a idealização romântica clássica da mulher. Esse contraste costuma ser o ângulo de prova.',
  },
  'memorias-de-martha': {
    workId: 'memorias-de-martha',
    title: 'Memórias de Martha',
    author: 'Júlia Lopes de Almeida',
    movement: 'Transição Realismo/Naturalismo',
    examAngle: 'Narrativa em 1ª pessoa (1899) sobre duas Marthas (mãe e filha) num cortiço. Eixo temático é opressão de gênero, classe e cor na virada do século; foco de prova costuma ser a construção da identidade feminina e a educação como saída do meio.',
  },
  'caminho-de-pedras': {
    workId: 'caminho-de-pedras',
    title: 'Caminho de Pedras',
    author: 'Rachel de Queiroz',
    movement: 'Modernismo — 2ª fase ("Romance de 30"), regionalismo social',
    examAngle: 'A protagonista Noemi, casada, envolve-se com um militante socialista (1937). Tema central é a jornada de emancipação política e pessoal contra normas conservadoras — ângulo recorrente: luta de classes e autonomia feminina.',
  },
  'paixao-segundo-gh': {
    workId: 'paixao-segundo-gh',
    title: 'A Paixão Segundo G.H.',
    author: 'Clarice Lispector',
    movement: 'Prosa introspectiva de matiz existencialista',
    examAngle: 'Narrativa de fluxo de consciência (1964): a protagonista G.H., após esmagar uma barata, mergulha numa crise existencial de identidade. Ângulo clássico de prova: crise de individuação, despersonalização e linguagem filosófica.',
  },
  geografia: {
    workId: 'geografia',
    title: 'Geografia',
    author: 'Sophia de Mello Breyner Andresen',
    movement: 'Poesia portuguesa contemporânea',
    examAngle: 'Coletânea (1967) que explora natureza e cidade, infância, memória e a viagem da autora à Grécia (helenismo), em diálogo indireto com a ditadura salazarista. Ângulo de prova: linguagem clara e rítmica no contraponto natureza-civilização.',
  },
  'balada-de-amor-ao-vento': {
    workId: 'balada-de-amor-ao-vento',
    title: 'Balada de Amor ao Vento',
    author: 'Paulina Chiziane',
    movement: 'Literatura moçambicana contemporânea',
    examAngle: 'Primeiro romance de autoria feminina publicado em Moçambique (1990); história de Sarnau e Mwando, abordando tradições como o lobolo e a poligamia que restringem a autonomia da mulher. Ângulo de prova: indivíduo, tradição e voz feminina africana.',
  },
  'cancao-para-ninar-menino-grande': {
    workId: 'cancao-para-ninar-menino-grande',
    title: 'Canção para Ninar Menino Grande',
    author: 'Conceição Evaristo',
    movement: 'Literatura afro-brasileira contemporânea ("escrevivência")',
    examAngle: 'Narrativa polifônica (2018) centrada em Fio Jasmim, homem negro ferroviário, e nas mulheres que o cercam. Ângulo de prova: escrevivência como método narrativo, masculinidade negra e memória coletiva.',
  },
  'visao-das-plantas': {
    workId: 'visao-das-plantas',
    title: 'A Visão das Plantas',
    author: 'Djaimilia Pereira de Almeida',
    movement: 'Literatura portuguesa contemporânea',
    examAngle: 'Celestino, ex-capitão de navio negreiro (2019), volta-se ao cuidado do jardim na velhice; a natureza funciona como metáfora do bem e do mal. Ângulo de prova: memória do colonialismo, violência escravista e culpa histórica.',
  },
  'a-vida-nao-e-util': {
    workId: 'a-vida-nao-e-util',
    title: 'A Vida Não É Útil',
    author: 'Ailton Krenak',
    movement: 'Ensaio/crônica filosófico-poética, literatura indígena contemporânea',
    examAngle: 'Coletânea de textos adaptados de palestras (2020), criticando a lógica capitalista/utilitarista e a devastação ambiental, propondo saberes ancestrais indígenas como alternativa. Ângulo de prova: crítica ao "progresso" e ao antropocentrismo.',
  },
  'prosas-seguidas-de-odes-minimas': {
    workId: 'prosas-seguidas-de-odes-minimas',
    title: 'Prosas Seguidas de Odes Mínimas',
    author: 'José Paulo Paes',
    movement: 'Poesia/prosa poética contemporânea',
    examAngle: 'Textos em prosa e "odes mínimas" (1992) sobre memória autobiográfica, passagem do tempo e crítica social com humor, concisão e ironia epigramática.',
  },
  'morangos-mofados': {
    workId: 'morangos-mofados',
    title: 'Morangos Mofados (seis contos selecionados)',
    author: 'Caio Fernando Abreu',
    movement: 'Literatura Marginal/Contracultura',
    examAngle: 'Seis contos selecionados pela Comvest (1982) sobre solidão, marginalização e melancolia numa geração marcada pela ditadura militar. Ângulo de prova: contexto dos anos de chumbo e prosa fragmentária/existencial.',
  },
  'gonzaga-de-sa': {
    workId: 'gonzaga-de-sa',
    title: 'Vida e Morte de M.J. Gonzaga de Sá',
    author: 'Lima Barreto',
    movement: 'Pré-modernismo brasileiro',
    examAngle: 'Narrado em 1ª pessoa por um funcionário humilde sobre o amigo Gonzaga de Sá (1919), satirizando a burocracia e a aristocracia carioca. Ângulo de prova: crítica social ao início do século XX e ruptura com convenções realistas.',
  },
  'no-seu-pescoco': {
    workId: 'no-seu-pescoco',
    title: 'No Seu Pescoço',
    author: 'Chimamanda Ngozi Adichie',
    movement: 'Literatura africana/pós-colonial contemporânea (12 contos)',
    examAngle: 'Contos (2009) que exploram migração, diáspora negra e choque cultural Nigéria-EUA. Ângulo de prova: desconstrução do "sonho americano", racismo cotidiano e identidade da mulher negra migrante.',
  },
  'olhos-dagua': {
    workId: 'olhos-dagua',
    title: "Olhos d'Água",
    author: 'Conceição Evaristo',
    movement: 'Literatura afro-brasileira contemporânea ("escrevivência")',
    examAngle: 'Contos (2014) sobre mulheres negras brasileiras, racismo, violência e resistência, na perspectiva "de baixo". Compará-la com Canção para Ninar Menino Grande (Fuvest) rende ótimo eixo intertextual.',
  },
  'bras-cubas': {
    workId: 'bras-cubas',
    title: 'Memórias Póstumas de Brás Cubas',
    author: 'Machado de Assis',
    movement: 'Inaugura o Realismo brasileiro',
    examAngle: 'Narrado por um "defunto-autor" (1881), com ironia, digressões e crítica à elite escravista brasileira. Ângulo clássico de prova: foco narrativo não confiável, metalinguagem e volubilidade de classe.',
  },
  'funerais-da-mamae-grande': {
    workId: 'funerais-da-mamae-grande',
    title: 'Os Funerais da Mamãe Grande (8 contos)',
    author: 'Gabriel García Márquez',
    movement: 'Realismo mágico',
    examAngle: 'Oito contos (1962) ambientados no universo de Macondo, mesclando o trivial, o autoritarismo local e o fantástico. Ângulo de prova: realismo mágico, poder oligárquico e comparação com o regionalismo latino-americano.',
  },
  'cancoes-escolhidas-14-letras': {
    workId: 'cancoes-escolhidas-14-letras',
    title: 'Canções Escolhidas (14 letras)',
    author: 'Paulo César Pinheiro',
    movement: 'MPB — poesia musicada',
    examAngle: 'Seleção oficial de 14 letras de música marcada por lirismo político-social, memória do samba e denúncia da censura. Ângulo de prova: análise da letra como texto poético (metáfora, ritmo, interlocução).',
  },

  // --- Obras que entram nos ciclos 2028 e 2029 ---
  'conselhos-a-minha-filha': {
    workId: 'conselhos-a-minha-filha',
    title: 'Conselhos à Minha Filha',
    author: 'Nísia Floresta',
    movement: 'Romantismo (ensaio/conselhos morais)',
    examAngle: 'Escrito em 1842 para os doze anos da filha Lívia: dedicatória, prefação e dez capítulos curtos em 2ª pessoa. Ângulo de prova: educação feminina, papel moral da maternidade e formação da mulher no Brasil do século XIX.',
  },
  'joao-miguel': {
    workId: 'joao-miguel',
    title: 'João Miguel',
    author: 'Rachel de Queiroz',
    movement: 'Modernismo — 2ª fase ("Romance de 30")',
    examAngle: 'Segundo romance da autora (1932): após matar um homem numa festa sob efeito de cachaça, João Miguel passa quase toda a narrativa na cadeia do interior. Ângulo de prova: crítica social aliada à análise psicológica da espera e da culpa.',
  },
  'dom-casmurro': {
    workId: 'dom-casmurro',
    title: 'Dom Casmurro',
    author: 'Machado de Assis',
    movement: 'Realismo brasileiro',
    examAngle: 'Bento Santiago narra de memória, em 1ª pessoa (1899), para "atar as duas pontas da vida" e convencer o leitor da culpa de Capitu. Ângulo central de prova: narrador parcial/não confiável, ciúme, patriarcado e ironia machadiana.',
  },
  'nos-matamos-o-cao-tinhoso': {
    workId: 'nos-matamos-o-cao-tinhoso',
    title: 'Nós Matamos o Cão Tinhoso!',
    author: 'Luís Bernardo Honwana',
    movement: 'Literatura moçambicana (contos anticoloniais)',
    examAngle: 'Contos publicados em 1964, ano do início da luta armada em Moçambique. No conto-título, o menino Ginho expõe, pelo olhar infantil, a violência social e racial do colonialismo português.',
  },
  'incidente-em-antares': {
    workId: 'incidente-em-antares',
    title: 'Incidente em Antares',
    author: 'Erico Verissimo',
    movement: 'Prosa contemporânea / realismo fantástico político',
    examAngle: 'Publicado em 1971 sob a ditadura militar: em 13 de dezembro de 1963 (alusão ao AI-5), uma greve de coveiros deixa sete mortos insepultos, que vão à praça denunciar a hipocrisia das elites locais.',
  },
  'direito-a-literatura': {
    workId: 'direito-a-literatura',
    title: 'O Direito à Literatura',
    author: 'Antonio Candido',
    movement: 'Ensaio crítico / teoria literária',
    examAngle: 'Conferência de 1988 (do livro Vários Escritos; a Comvest cobra apenas o ensaio). Tese central: a literatura é um bem incompressível — necessidade humana básica — e seu acesso é um direito humano.',
  },
  'o-quinze': {
    workId: 'o-quinze',
    title: 'O Quinze',
    author: 'Rachel de Queiroz',
    movement: 'Modernismo — 2ª fase ("Romance de 30"), regionalismo nordestino',
    examAngle: 'Romance de estreia (1930) sobre a grande seca de 1915 no Ceará. Alterna a retirada dramática de Chico Bento e sua família com o arco de Conceição, professora independente e engajada.',
  },
  'quarenta-dias': {
    workId: 'quarenta-dias',
    title: 'Quarenta Dias',
    author: 'Maria Valéria Rezende',
    movement: 'Romance brasileiro contemporâneo',
    examAngle: 'Narrado em 1ª pessoa (2014) num caderno com capa da Barbie: Alice, professora aposentada que deixa João Pessoa por Porto Alegre a pedido da filha, vaga pela cidade após ser deixada só. Ângulo de prova: velhice, deslocamento e escuta social.',
  },
  broqueis: {
    workId: 'broqueis',
    title: 'Broquéis',
    author: 'Cruz e Sousa',
    movement: 'Simbolismo brasileiro',
    examAngle: 'Marco inaugural do Simbolismo no Brasil (1893), aberto pelo poema-manifesto "Antífona". Ângulo de prova: musicalidade, sinestesia, imagens de brancura/transcendência e a poesia como escudo ("broquel") diante de um mundo hostil.',
  },
  lesbia: {
    workId: 'lesbia',
    title: 'Lésbia',
    author: 'Maria Benedita Bormann (Délia)',
    movement: 'Transição Romantismo/Realismo (autoria feminina oitocentista)',
    examAngle: 'Romance de 1890 sobre Arabela, mulher culta que rompe um casamento opressor e adota o pseudônimo Lésbia como escritora. Ângulo de prova: autonomia intelectual feminina e crítica à moral patriarcal (não confundir com o poema homônimo de Broquéis).',
  },
  'cha-do-principe': {
    workId: 'cha-do-principe',
    title: 'Chá do Príncipe',
    author: 'Olinda Beja',
    movement: 'Literatura africana de língua portuguesa (São Tomé e Príncipe)',
    examAngle: 'Coletânea de 22 contos abertos por provérbios em santomé traduzidos, misturando português e léxico das ilhas. Ângulo de prova: oralidade, identidade cultural santomense e valorização da variedade linguística.',
  },
};

function pickWorks(ids: string[]): LiteraryWork[] {
  return ids.map((id) => {
    const work = WORKS_BY_ID[id];
    if (!work) throw new Error(`Obra não encontrada em WORKS_BY_ID: ${id}`);
    return work;
  });
}

export const LITERARY_WORKS_BY_CYCLE: Record<ExamCycle, ExamLiteraryList[]> = {
  '2027': [
    {
      board: 'Fuvest',
      cycle: 'Vestibular 2027 (lista só de autoras mulheres)',
      note: 'Lista oficial das 9 obras para o ciclo 2027. Em 2028 entram Conselhos à Minha Filha e João Miguel; em 2029 entram Dom Casmurro, Nós Matamos o Cão Tinhoso! e Incidente em Antares.',
      works: pickWorks([
        'opusculo-humanitario',
        'nebulosas',
        'memorias-de-martha',
        'caminho-de-pedras',
        'paixao-segundo-gh',
        'geografia',
        'balada-de-amor-ao-vento',
        'cancao-para-ninar-menino-grande',
        'visao-das-plantas',
      ]),
    },
    {
      board: 'Unicamp',
      cycle: 'Vestibular 2027 (divulgada pela Comvest)',
      works: pickWorks([
        'a-vida-nao-e-util',
        'prosas-seguidas-de-odes-minimas',
        'morangos-mofados',
        'gonzaga-de-sa',
        'no-seu-pescoco',
        'olhos-dagua',
        'bras-cubas',
        'funerais-da-mamae-grande',
        'cancoes-escolhidas-14-letras',
      ]),
    },
  ],
  '2028': [
    {
      board: 'Fuvest',
      cycle: 'Vestibular 2028 (lista só de autoras mulheres)',
      note: 'Renovação oficial de 2028: saem Opúsculo Humanitário e Caminho de Pedras; entram Conselhos à Minha Filha (Nísia Floresta) e João Miguel (Rachel de Queiroz).',
      works: pickWorks([
        'conselhos-a-minha-filha',
        'nebulosas',
        'memorias-de-martha',
        'joao-miguel',
        'paixao-segundo-gh',
        'geografia',
        'balada-de-amor-ao-vento',
        'cancao-para-ninar-menino-grande',
        'visao-das-plantas',
      ]),
    },
    {
      board: 'Unicamp',
      cycle: 'Vestibular 2028 (divulgada pela Comvest)',
      note: 'Renovação oficial de 2028: saem A Vida Não É Útil, Morangos Mofados e Olhos d\'Água; entram O Direito à Literatura, O Quinze e Quarenta Dias.',
      works: pickWorks([
        'prosas-seguidas-de-odes-minimas',
        'gonzaga-de-sa',
        'no-seu-pescoco',
        'bras-cubas',
        'cancoes-escolhidas-14-letras',
        'funerais-da-mamae-grande',
        'direito-a-literatura',
        'o-quinze',
        'quarenta-dias',
      ]),
    },
  ],
  '2029': [
    {
      board: 'Fuvest',
      cycle: 'Vestibular 2029 (lista oficial anunciada pela Fuvest)',
      note: 'Renovação oficial de 2029: saem Memórias de Martha, A Paixão Segundo G.H. e Balada de Amor ao Vento; entram Dom Casmurro, Nós Matamos o Cão Tinhoso! e Incidente em Antares.',
      works: pickWorks([
        'conselhos-a-minha-filha',
        'nebulosas',
        'dom-casmurro',
        'joao-miguel',
        'nos-matamos-o-cao-tinhoso',
        'geografia',
        'incidente-em-antares',
        'cancao-para-ninar-menino-grande',
        'visao-das-plantas',
      ]),
    },
    {
      board: 'Unicamp',
      cycle: 'Vestibular 2029 (divulgada pela Comvest)',
      note: 'Renovação oficial de 2029: saem Prosas Seguidas de Odes Mínimas, Vida e Morte de M.J. Gonzaga de Sá e No Seu Pescoço; entram Broquéis, Lésbia e Chá do Príncipe.',
      works: pickWorks([
        'bras-cubas',
        'cancoes-escolhidas-14-letras',
        'funerais-da-mamae-grande',
        'direito-a-literatura',
        'o-quinze',
        'quarenta-dias',
        'broqueis',
        'lesbia',
        'cha-do-principe',
      ]),
    },
  ],
};

export function literaryWorksByCycle(cycle: ExamCycle): ExamLiteraryList[] {
  return LITERARY_WORKS_BY_CYCLE[cycle];
}

// Mantém a exportação padrão no ciclo 2027 para compatibilidade.
export const literaryWorks: ExamLiteraryList[] = LITERARY_WORKS_BY_CYCLE['2027'];

