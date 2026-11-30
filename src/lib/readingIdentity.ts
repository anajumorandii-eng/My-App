/**
 * Identidade da Leitura Crivo por matéria.
 *
 * Até aqui toda leitura abria igual: a mesma vinheta de caderno, a mesma frase
 * "Seu caderno de leitura.", os mesmos verbos "Recordar · Conectar · Aplicar"
 * e a mesma cor vinho. Só Literatura trocava a imagem. A identidade de cada
 * matéria agora diz o que aquele tipo de leitura pede: em Física, grandeza com
 * unidade; em Redação, responder ao recorte.
 *
 * A cor de destaque é escolhida à mão, e não tirada de `SUBJECT_REGISTRY`: as
 * paletas de lá foram desenhadas sobre fundo escuro de cena, e a leitura tem
 * três páginas próprias (marfim, sálvia e noturno). `readingIdentity.test.ts`
 * confere contraste de 4,5:1 contra as três.
 *
 * Módulo puro: sem React, para rodar em `node:test`.
 */
export type ReadingSubjectKey =
  | 'matematica' | 'fisica' | 'quimica' | 'biologia' | 'historia' | 'geografia'
  | 'filosofia' | 'sociologia' | 'literatura' | 'redacao' | 'portugues'
  | 'leitura' | 'ingles' | 'atualidades';

export interface ReadingIdentity {
  key: ReadingSubjectKey | 'geral';
  /** Destaque sobre as páginas Marfim e Sálvia (e na impressão). */
  accent: string;
  /** Destaque sobre a página Noturno. */
  accentNight: string;
  /** Frase sob o título quando o material não traz um propósito próprio. */
  deck: string;
  /** Nota do índice, em duas linhas. */
  note: [string, string];
  /** Os três verbos do rodapé da capa. */
  verbs: [string, string, string];
}

export const GENERAL_READING: ReadingIdentity = {
  key: 'geral', accent: '#7C3544', accentNight: '#E1A1A9',
  deck: 'Seu caderno de leitura.',
  note: ['Ler com atenção.', 'Conectar com intenção.'],
  verbs: ['Recordar', 'Conectar', 'Aplicar'],
};

export const READING_IDENTITIES: Record<ReadingSubjectKey, ReadingIdentity> = {
  matematica: { key: 'matematica', accent: '#2F4F7A', accentNight: '#A9C0E4',
    deck: 'Cada passo justificado, cada resultado conferido.',
    note: ['Primeiro a hipótese.', 'Depois a conta.'], verbs: ['Definir', 'Calcular', 'Conferir'] },
  fisica: { key: 'fisica', accent: '#1F5568', accentNight: '#93CCDC',
    deck: 'Do fenômeno ao modelo, e de volta ao fenômeno.',
    note: ['Grandeza com unidade.', 'Modelo com limite.'], verbs: ['Observar', 'Modelar', 'Prever'] },
  quimica: { key: 'quimica', accent: '#1D6352', accentNight: '#8FD3BF',
    deck: 'Do que se vê ao que reage.',
    note: ['Conservar a massa.', 'Seguir o elétron.'], verbs: ['Identificar', 'Equacionar', 'Proporcionar'] },
  biologia: { key: 'biologia', accent: '#3A622C', accentNight: '#AED394',
    deck: 'Cada forma guarda uma função.',
    note: ['Observar o ser vivo.', 'Perguntar pelo porquê.'], verbs: ['Estrutura', 'Função', 'Evolução'] },
  historia: { key: 'historia', accent: '#74441C', accentNight: '#E4B888',
    deck: 'O passado como processo, não como lista.',
    note: ['Datar o fato.', 'Explicar a mudança.'], verbs: ['Contexto', 'Processo', 'Permanência'] },
  geografia: { key: 'geografia', accent: '#5C5418', accentNight: '#D9CB80',
    deck: 'Ler o espaço em mais de uma escala.',
    note: ['Localizar o fenômeno.', 'Explicar pela escala.'], verbs: ['Escala', 'Fluxo', 'Território'] },
  filosofia: { key: 'filosofia', accent: '#56396A', accentNight: '#CDB2E0',
    deck: 'Pensar com rigor, discordar com razões.',
    note: ['Definir o termo.', 'Testar a objeção.'], verbs: ['Conceito', 'Argumento', 'Objeção'] },
  sociologia: { key: 'sociologia', accent: '#87431F', accentNight: '#EDAE8C',
    deck: 'O que parece escolha individual tem história coletiva.',
    note: ['Desnaturalizar o óbvio.', 'Nomear a estrutura.'], verbs: ['Fato social', 'Estrutura', 'Ação'] },
  literatura: { key: 'literatura', accent: '#7C3544', accentNight: '#E1A1A9',
    deck: 'Ler a forma para chegar ao sentido.',
    note: ['Ler com atenção.', 'Conectar com intenção.'], verbs: ['Contexto', 'Forma', 'Sentido'] },
  redacao: { key: 'redacao', accent: '#86461A', accentNight: '#ECAE7A',
    deck: 'Escrever para responder, não para preencher.',
    note: ['Responder ao recorte.', 'Sustentar a tese.'], verbs: ['Recorte', 'Argumento', 'Proposta'] },
  portugues: { key: 'portugues', accent: '#762B4C', accentNight: '#E7A6C4',
    deck: 'Cada escolha da língua produz um efeito.',
    note: ['Classificar pela função.', 'Explicar pelo efeito.'], verbs: ['Forma', 'Função', 'Sentido'] },
  leitura: { key: 'leitura', accent: '#4F4A86', accentNight: '#BDB7EC',
    deck: 'Ler o que o texto diz e o que ele autoriza.',
    note: ['Voltar ao trecho.', 'Provar a resposta.'], verbs: ['Tese', 'Evidência', 'Inferência'] },
  ingles: { key: 'ingles', accent: '#2E4C7E', accentNight: '#A8BDE8',
    deck: 'Ler pelo contexto, não palavra por palavra.',
    note: ['Achar a pista.', 'Confirmar no texto.'], verbs: ['Contexto', 'Pista', 'Inferência'] },
  atualidades: { key: 'atualidades', accent: '#8E2C22', accentNight: '#F2A497',
    deck: 'Do noticiário ao problema de fundo.',
    note: ['Datar a fonte.', 'Situar os atores.'], verbs: ['Fato', 'Atores', 'Consequência'] },
};

/** Os materiais chamam a mesma matéria por nomes diferentes: o banco grava
 *  "Língua Portuguesa", os resumos "Gramática", a Redação às vezes vem como
 *  "Língua Portuguesa" com tópico "Redação". */
const ALIASES: Record<string, ReadingSubjectKey> = {
  matematica: 'matematica', fisica: 'fisica', quimica: 'quimica', biologia: 'biologia',
  historia: 'historia', geografia: 'geografia', filosofia: 'filosofia', sociologia: 'sociologia',
  literatura: 'literatura', redacao: 'redacao',
  gramatica: 'portugues', portugues: 'portugues', 'lingua portuguesa': 'portugues',
  'entendimento de texto': 'leitura', 'interpretacao de texto': 'leitura',
  ingles: 'ingles', 'lingua inglesa': 'ingles',
  atualidades: 'atualidades', geopolitica: 'atualidades', 'geopolitica e atualidades': 'atualidades',
};

const normalize = (value: string) => value.trim().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function readingSubjectKey(subject?: string, topic?: string): ReadingSubjectKey | undefined {
  const key = ALIASES[normalize(subject ?? '')];
  // O ateliê de Redação grava a matéria como "Língua Portuguesa" e o tema
  // como tópico; sem isto, a redação abriria com a identidade de gramática.
  if (key === 'portugues' && /^reda[cç][aã]o/i.test(topic?.trim() ?? '')) return 'redacao';
  return key;
}

export function readingIdentity(subject?: string, topic?: string): ReadingIdentity {
  const key = readingSubjectKey(subject, topic);
  return key ? READING_IDENTITIES[key] : GENERAL_READING;
}
