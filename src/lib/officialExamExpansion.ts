import type { Question, Topic } from '../types';

export interface ReviewedExamItem {
  number: number;
  topicId: string;
  subject: string;
  chapter: string;
  title: string;
  concept: string;
  steps: string[];
  trap: string;
  retrieval: string[];
  transfer: string;
  criteria: string[];
  difficulty: Question['difficulty'];
  options: Question['options'];
  pages: number[];
  /** Enunciado transcrito da prova, conferido contra a página. Sem ele a
   * questão só remetia à imagem da página, que saiu da tela a pedido da Ana
   * Júlia; figura que o texto não carrega vira descrição entre colchetes. */
  statement?: string;
  statementComplete?: boolean;
}

export interface OfficialExamSource {
  board: string;
  year: number;
  phase: string;
  version: string;
  excludedNumbers?: number[];
  examUrl: string;
  answerKeyUrl: string;
  /** Presente quando a chave não é o PDF oficial; aparece no comentário da questão. */
  answerKeyNote?: string;
  /** Unicamp 2021 aplicou duas provas diferentes, uma por dia; o sufixo separa os ids
   * da segunda (`unicamp_2021_dia1_q01`), que colidiriam com os da outra versão. */
  idSuffix?: string;
  /** 90 até 2020; ausente vale 72. */
  totalQuestions?: number;
  media: { page: number; url: string; sha256: string }[];
}

export interface ReviewedOfficialSource extends OfficialExamSource {
  idPrefix: string;
  sourceFile: string;
  totalQuestions: number;
  firstNumber: number;
  optionIds: 'abcd' | 'abcde';
  selectedNumbers: number[];
}

/** Comvest's numbered column pairs belong to one version, not four versions. */
/** Até 2020 a 1ª fase tinha 90 questões, e o gabarito vinha em cinco colunas;
 * de 2021 em diante são 72 em quatro. */
export function readComvestAnswerKey(text: string, version: string, total = 72): Map<number, string> {
  if (total !== 72 && total !== 90) throw new Error('Total de questões Comvest inválido.');
  if (!/^[A-Z]\/[A-Z]$/.test(version)) throw new Error('Versão da prova inválida.');
  const [first, second] = version.split('/');
  if (!new RegExp(`PROVAS\\s+${first}\\s+(?:e|E)\\s+${second}\\b`).test(text)) {
    throw new Error(`Gabarito não corresponde às provas ${version}.`);
  }
  const answers = new Map<number, string>();
  for (const line of text.split('\n')) {
    if (!/^\s*\d{2}\s+[A-D*](?:\s+\d{2}\s+[A-D*]){3,4}\s*$/.test(line)) continue;
    for (const pair of line.matchAll(/(\d{2})\s+([A-D*])/g)) {
      const number = Number(pair[1]);
      if (answers.has(number)) throw new Error(`Número repetido no gabarito: ${number}.`);
      answers.set(number, pair[2].toLowerCase());
    }
  }
  if (answers.size !== total || Array.from({ length: total }, (_, i) => i + 1).some(n => !answers.has(n))) {
    throw new Error(`Gabarito ${version} incompleto: esperadas as ${total} questões numeradas.`);
  }
  return answers;
}
export function readComvestQXAnswerKey(text: string): Map<number, string> {
  return readComvestAnswerKey(text, 'Q/X');
}

/**
 * Gabarito definitivo da prova presencial da UFMS (anexo do edital da
 * Prograd). As questões 01 a 05 existem duas vezes, uma em cada língua
 * estrangeira, na ordem em que o cabeçalho as declara: de 2019 a 2026 o
 * Espanhol vem primeiro, mas em 2018 o Inglês ("Língua Inglesa") abre a
 * tabela, e por isso a ordem é lida do texto e não presumida. A língua
 * escolhida ocupa as posições 1 a 5 do mapa. Anulada aparece como
 * "ANULADA" (2025-2026) ou "*" (2018-2024); as duas viram "*". Até 2021 as
 * linhas da tabela vêm recuadas.
 */
export function readUfmsAnswerKey(text: string, language: 'Inglês' | 'Espanhol'): Map<number, string> {
  const spanish = text.search(/espanhol/i);
  const english = text.search(/ingl[eê]s|inglesa/i);
  if (spanish < 0 || english < 0) throw new Error('Gabarito UFMS sem as duas línguas estrangeiras no cabeçalho.');
  const numbers: number[] = [];
  const letters: string[] = [];
  for (const line of text.split('\n')) {
    const question = line.match(/^\s*QUESTÃO\s+(.+)$/);
    if (question) numbers.push(...question[1].trim().split(/\s+/).map(Number));
    const key = line.match(/^\s*GABARITO\s+(.+)$/);
    if (key) {
      for (const token of key[1].trim().split(/\s+/)) {
        if (token === 'ANULADA' || token === '*') letters.push('*');
        else if (/^[A-E]$/.test(token)) letters.push(token.toLowerCase());
        else throw new Error(`Marca desconhecida no gabarito UFMS: ${token}.`);
      }
    }
  }
  if (numbers.length !== 65 || letters.length !== 65) throw new Error('Gabarito UFMS incompleto: esperadas 65 posições (60 questões, com 01 a 05 nas duas línguas).');
  const spanishFirst = spanish < english;
  const first = (language === 'Espanhol') === spanishFirst ? 0 : 5;
  if (numbers.slice(0, 10).join() !== '1,2,3,4,5,1,2,3,4,5') throw new Error('Língua estrangeira fora da posição esperada.');
  const answers = new Map<number, string>();
  for (let i = 0; i < 5; i += 1) answers.set(i + 1, letters[first + i]);
  for (let i = 10; i < 65; i += 1) {
    if (numbers[i] !== i - 4 || answers.has(numbers[i])) throw new Error(`Numeração inesperada no gabarito UFMS: ${numbers[i]}.`);
    answers.set(numbers[i], letters[i]);
  }
  return answers;
}

export function buildReviewedExamQuestions(
  items: ReviewedExamItem[], answers: Map<number, string>, source: OfficialExamSource, topics: Topic[],
): Question[] {
  if (!Number.isInteger(source.year) || !/^[A-Z]\/[A-Z]$/.test(source.version) ||
      !['UNICAMP','COMVEST'].includes(source.board.toUpperCase())) throw new Error('Identidade da fonte Unicamp inválida.');
  const total = source.totalQuestions ?? 72;
  if (total !== 72 && total !== 90) throw new Error('Total de questões Unicamp inválido.');
  const excluded = new Set(source.excludedNumbers ?? []);
  if (items.length !== total - excluded.size) throw new Error(`A expansão deve conter ${total - excluded.size} fichas revisadas.`);
  return buildReviewedOfficialQuestions(items, answers, {
    ...source, idPrefix: `unicamp_${source.year}${source.idSuffix ? `_${source.idSuffix}` : ''}`, sourceFile: `UNICAMP_${source.year}_1a_fase_${source.version.replace('/', '_')}.pdf`,
    totalQuestions: total, firstNumber: 1, optionIds: 'abcd',
    selectedNumbers: Array.from({length:total}, (_, i) => i + 1).filter(n => !excluded.has(n)),
  }, topics);
}

export function buildReviewedOfficialQuestions(
  items: ReviewedExamItem[], answers: Map<number, string>, source: ReviewedOfficialSource, topics: Topic[],
): Question[] {
  const catalog = new Map(topics.map(topic => [topic.id, topic]));
  const numbers = new Set<number>();
  const labels = ['Identificar dados', 'Escolher a estratégia', 'Aplicar o conceito', 'Justificar', 'Conferir'];
  const lastNumber = source.firstNumber + source.totalQuestions - 1;
  const inRange = (n: number) => Number.isInteger(n) && n >= source.firstNumber && n <= lastNumber;
  if (!Number.isInteger(source.year) || !Number.isInteger(source.totalQuestions) || source.totalQuestions < 1 ||
      !Number.isInteger(source.firstNumber) || source.firstNumber < 1 || !/^[a-z0-9_]+$/.test(source.idPrefix) ||
      !source.sourceFile.endsWith('.pdf') || !source.board.trim() || !source.phase.trim() || !source.version.trim() ||
      !['abcd', 'abcde'].includes(source.optionIds)) throw new Error('Identidade da fonte oficial inválida.');
  if (answers.size !== source.totalQuestions || [...answers].some(([n, a]) => !inRange(n) ||
      (a !== '*' && (a.length !== 1 || !source.optionIds.includes(a))))) throw new Error('Gabarito incompleto ou fora da faixa oficial.');
  if (new Set(source.media.map(media => media.page)).size !== source.media.length || source.media.some(media =>
      !Number.isInteger(media.page) || media.page < 1 || !media.url.trim() || !/^[a-f0-9]{64}$/.test(media.sha256))) {
    throw new Error('Catálogo de páginas inválido.');
  }
  const excluded = new Set(source.excludedNumbers ?? []);
  if (excluded.size !== (source.excludedNumbers ?? []).length || [...excluded].some(number =>
      !inRange(number) || answers.get(number) !== '*')) {
    throw new Error('Exclusão exige questão anulada no gabarito oficial.');
  }
  const selected = new Set(source.selectedNumbers);
  if (!selected.size || selected.size !== source.selectedNumbers.length || items.length !== selected.size ||
      [...selected].some(n => !inRange(n) || excluded.has(n) || answers.get(n) === '*') ||
      [...answers].some(([n,a]) => a === '*' && !excluded.has(n))) throw new Error('Seleção inválida: item anulado ou anulação não registrada.');
  return items.map(item => {
    if (item.statementComplete && !item.statement?.trim()) throw new Error(`Enunciado completo ausente: questão ${item.number}.`);
    const topic = catalog.get(item.topicId);
    if (!inRange(item.number) || !selected.has(item.number) || numbers.has(item.number) || excluded.has(item.number)) {
      throw new Error(`Número inválido ou duplicado: ${item.number}.`);
    }
    numbers.add(item.number);
    if (!topic || topic.subject !== item.subject || !topic.chapters.includes(item.chapter)) {
      throw new Error(`Classificação fora do currículo: questão ${item.number}.`);
    }
    const answer = answers.get(item.number);
    if (!answer || answer === '*' || !item.options.some(option => option.id === answer)) {
      throw new Error(`Gabarito ausente, anulado ou inválido: questão ${item.number}.`);
    }
    if (item.options.map(option => option.id).join('') !== source.optionIds || item.options.some(option => !option.text.trim())) {
      throw new Error(`Alternativas incompletas: questão ${item.number}.`);
    }
    if (item.steps.length !== 5 || item.steps.some(step => !step.trim()) || item.retrieval.length !== 2 ||
        item.retrieval.some(question => !question.trim()) || item.criteria.length < 2 ||
        item.criteria.some(criterion => !criterion.trim()) || !item.transfer.trim() || !item.trap.trim() ||
        !item.title.trim() || !item.concept.trim() || !['easy', 'medium', 'hard'].includes(item.difficulty)) {
      throw new Error(`Comentário ou revisão incompletos: questão ${item.number}.`);
    }
    if (!item.pages.length || new Set(item.pages).size !== item.pages.length || item.pages.some(page => !Number.isInteger(page) || page < 1)) {
      throw new Error(`Páginas ausentes ou repetidas: questão ${item.number}.`);
    }
    const originalPages = item.pages.map(page => {
      const media = source.media.find(candidate => candidate.page === page);
      if (!media) throw new Error(`Página ${page} não preservada: questão ${item.number}.`);
      return { page, url: media.url };
    });
    return {
      id: `${source.idPrefix}_q${String(item.number).padStart(2, '0')}`,
      topicId: item.topicId, subject: item.subject, chapter: item.chapter,
      prompt: item.statement?.trim() ||
        `${['UNICAMP','COMVEST'].includes(source.board.toUpperCase()) ? 'UNICAMP' : source.board} ${source.year} · ${source.phase} · prova ${source.version} · questão ${item.number}.\nTema de estudo: ${item.title}.\nLeia o enunciado original, os textos e as figuras nas páginas abaixo. Responda apenas à questão ${item.number}.`,
      options: item.options, correctOptionId: answer, difficulty: item.difficulty, originalPages,
      ...(item.statementComplete ? { statementComplete: true } : {}),
      sourceMaterial: { file: source.sourceFile, page: item.pages[0], questionNumber: item.number },
      examSource: {
        board: source.board, year: source.year, sourceUrl: source.examUrl,
        answerKeyUrl: source.answerKeyUrl, phase: source.phase, version: source.version, questionNumber: item.number,
      },
      explanation: [
        source.answerKeyNote
          ? `Gabarito: ${answer.toUpperCase()} · ${source.board} ${source.year} · ${source.version} · questão ${item.number} (${source.answerKeyNote}).`
          : `Gabarito oficial: ${answer.toUpperCase()} · ${source.board} ${source.year} · ${source.version} · questão ${item.number}.`,
        `Conceito e pré-requisitos\n${item.concept}`,
        `Resolução por etapas\n${item.steps.map((step, index) => `${index + 1}. ${labels[index]}: ${step}`).join('\n')}`,
        `Padrão de cobrança e pegadinha\n${item.trap}`,
        `Revisão ativa — responda sem consultar\n${item.retrieval.map((question, index) => `${index + 1}. ${question}`).join('\n')}`,
        `Transferência — ${item.transfer}\nCritérios de resposta:\n${item.criteria.map(criterion => `• ${criterion}`).join('\n')}`,
      ].join('\n\n'),
    };
  });
}
