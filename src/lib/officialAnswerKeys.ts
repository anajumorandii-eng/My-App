import { readComvestAnswerKey, readUfmsAnswerKey, type ReviewedOfficialSource } from './officialExamExpansion';

export interface OfficialBatchSource extends ReviewedOfficialSource {
  answerKeyFormat: 'comvest' | 'fuvest' | 'vunesp' | 'vunesp-transcrito' | 'enem' | 'ufms' | 'ufjf' | 'fcmmg';
  keyMarker: string;
  examSha256: string;
  answerKeySha256: string;
  answerKeyTextSha256: string;
  answerKeyTextFile: string;
  itemsFile: string;
}

/** Columns may be question ranges or different versions: never flatten both. */
export function readOfficialAnswerKey(text: string, source: OfficialBatchSource): Map<number, string> {
  if (!text.includes(String(source.year)) || !text.includes(source.keyMarker)) {
    throw new Error('Gabarito não corresponde à edição/processo declarado.');
  }
  if (source.answerKeyFormat === 'comvest') {
    if (source.board !== 'UNICAMP' || source.optionIds !== 'abcd' || source.firstNumber !== 1 || source.totalQuestions !== 72) {
      throw new Error('Identidade Comvest incompatível.');
    }
    return readComvestAnswerKey(text, source.version);
  }
  if (source.answerKeyFormat === 'ufms') {
    // A "versão" da UFMS é a língua estrangeira: as questões 01 a 05 existem
    // em Inglês e em Espanhol, e o resto do caderno é único.
    if (source.board !== 'UFMS' || source.optionIds !== 'abcde' || source.firstNumber !== 1 || source.totalQuestions !== 60 ||
        (source.version !== 'Inglês' && source.version !== 'Espanhol')) throw new Error('Identidade UFMS incompatível.');
    return readUfmsAnswerKey(text, source.version);
  }
  const answers = new Map<number, string>();
  const add = (number: string, answer: string) => {
    const n = Number(number);
    if (answers.has(n)) throw new Error(`Número repetido no gabarito: ${n}.`);
    answers.set(n, /^anulad/i.test(answer) ? '*' : answer.toLowerCase());
  };
  if (source.optionIds !== (source.answerKeyFormat === 'fcmmg' ? 'abcd' : 'abcde')) throw new Error('Número de alternativas incompatível com a banca.');
  switch (source.answerKeyFormat) {
    case 'fuvest': {
      // As versões e a ordem das colunas saem do cabeçalho do próprio
      // gabarito: a Fuvest 2026 tem V1 a V4; a 2024 tem cinco provas
      // (V, K, Q, X, Z). Supor quatro colunas fixas leria a prova K como V2.
      // A 2020 escreve "Prova V" em caixa mista; a letra da versão continua
      // maiúscula, então só a palavra "prova" ignora caixa.
      const header = text.split('\n').map(line => [...line.matchAll(/\b[Pp][Rr][Oo][Vv][Aa]\s+([A-Z]\d?)\b/g)].map(m => m[1]))
        .find(versions => versions.length >= 2);
      const column = header?.indexOf(source.version) ?? -1;
      if (source.board !== 'FUVEST' || !/^[A-Z]\d?$/.test(source.version) || source.firstNumber !== 1 || source.totalQuestions !== 90 ||
          !header || column < 0 || new Set(header).size !== header.length) throw new Error('Versão Fuvest incompatível.');
      // A 2019 liga número e letra por hífen ("1‐C", com U+2010) em vez de
      // espaço; sem aceitar o hífen a linha inteira era ignorada e o gabarito
      // saía vazio.
      for (const line of text.split('\n')) {
        if (!/^\s*\d{1,2}(?:\s+|\s*[‐-]\s*)[A-E*](?=\s|$)/.test(line)) continue;
        const pairs = [...line.matchAll(/(\d{1,2})(?:\s+|\s*[‐-]\s*)([A-E*])(?=\s|$)/g)];
        if (pairs.length !== header.length * 2) throw new Error('Linha incompleta do gabarito Fuvest.');
        for (const pair of pairs.slice(column * 2, column * 2 + 2)) add(pair[1], pair[2]);
      }
      break;
    }
    case 'vunesp':
    case 'vunesp-transcrito': {
      // Transcrito: o PDF oficial da chave não está acessível (os sites da
      // Unifesp e da Vunesp recusam acesso automatizado). Só vale com duas
      // fontes independentes que concordam letra a letra, listadas no próprio
      // arquivo, e a questão avisa que o gabarito não é o PDF oficial.
      if (source.answerKeyFormat === 'vunesp-transcrito' &&
          (new Set([...text.matchAll(/^Fonte:\s*(https:\/\/\S+)/gm)].map(m => new URL(m[1]).host)).size < 2 ||
           !source.answerKeyNote?.trim())) throw new Error('Gabarito transcrito exige duas fontes independentes e aviso.');
      // A Unifesp tinha 45 objetivas no 1º dia até 2019 (Português, Inglês e
      // Literatura); desde 2020 são 25. Aceitar qualquer total deixaria passar
      // um gabarito truncado.
      // A Unesp aplicou 60 objetivas na 2ª fase de 2021 a 2023; a 1ª tem 90.
      const totals: Record<string,number[]> = { UNESP: [source.phase.startsWith('2ª fase') ? 60 : 90], FAMERP: [80], UNIFESP: [25, 45] };
      if (source.version !== 'V1' || source.firstNumber !== 1 || !totals[source.board]?.includes(source.totalQuestions) ||
          !/VERSÃO\s+1\b/i.test(text)) throw new Error('Versão Vunesp incompatível.');
      for (const pair of text.matchAll(/\b(\d{1,2})\s*-\s*([A-E*])\b/g)) add(pair[1], pair[2]);
      break;
    }
    case 'enem': {
      if (source.board !== 'ENEM' || source.version !== 'CD5 amarelo' || !source.phase.includes('2º dia') ||
          !source.phase.includes('regular') || source.firstNumber !== 91 || source.totalQuestions !== 90 ||
          !/Amarelo/i.test(text) || !/2º\s+DIA\s*-\s*CADERNO\s+5/.test(text)) throw new Error('Dia/caderno ENEM incompatível.');
      for (const line of text.split('\n')) {
        if (!/^\s*\d{2,3}\s+(?:[A-E*]|Anulad[oa])\s+\d{2,3}/i.test(line)) continue;
        const pairs = [...line.matchAll(/\b(\d{2,3})\s+([A-E*]\b|Anulad[oa]\b)/gi)];
        if (pairs.length !== 2) throw new Error('Linha incompleta do gabarito ENEM.');
        for (const pair of pairs) add(pair[1], pair[2]);
      }
      break;
    }
    case 'ufjf': {
      // O PISM recomeça a numeração em 1 a cada dia, então a "versão" é o dia:
      // sem ela as questões do 2º dia passariam por repetidas. Depois dos
      // recursos a banca às vezes aceita duas letras ("B/D", "C ou E"); o banco
      // só guarda uma resposta certa, e a questão é excluída como as anuladas.
      const day = source.version.match(/^Dia ([12])$/)?.[1];
      if (source.board !== 'UFJF' || !day || source.firstNumber !== 1 || source.totalQuestions !== 20 ||
          !new RegExp(`MÓDULO 3 – DIA ${day}\\b`).test(text)) throw new Error('Dia do PISM incompatível.');
      const lines = text.split('\n').filter(line => line.trim());
      lines.forEach((line, i) => {
        const numbers = line.match(/(?:^|\s)((?:\d{2}\s+)*\d{2})\s*$/)?.[1].split(/\s+/);
        if (!numbers || numbers.length < 5) return;
        const letters = [...(lines[i + 1] ?? '').matchAll(/ANULADA|[A-E](?:\s*(?:\/|ou)\s*[A-E])?(?=\s|$)/g)].map(m => m[0]);
        if (letters.length !== numbers.length) throw new Error('Linha incompleta do gabarito UFJF.');
        numbers.forEach((n, k) => add(n, /^[A-E]$/.test(letters[k]) ? letters[k] : 'anulada'));
      });
      break;
    }
    case 'fcmmg': {
      // A Ciências Médicas de MG aplica o vestibular de Medicina duas vezes por
      // ano, com provas diferentes. O semestre fica na etapa, e não na versão,
      // porque a guarda de duplicadas compara ano, etapa e número. As colunas mudam
      // de ordem entre as edições, mas cada letra traz o número da questão ao
      // lado, então a leitura é por par e não por coluna.
      // Até o 1º semestre de 2023 a prova tinha 55 questões; depois, 60.
      const term = source.phase.match(/· ([12])º semestre$/)?.[1];
      if (source.board !== 'FCM-MG' || !term || source.version !== 'Prova objetiva' || source.firstNumber !== 1 ||
          source.totalQuestions !== (source.year < 2023 || (source.year === 2023 && term === '1') ? 55 : 60) ||
          !text.startsWith(`FCM-MG ${source.year} / ${term}º SEMESTRE`)) throw new Error('Semestre da FCM-MG incompatível.');
      for (const pair of text.matchAll(/(?:^|\s)(\d{1,2})\.\s+(ANULADA|[A-D])(?=\s|$)/gim)) add(pair[1], pair[2]);
      break;
    }
    default: throw new Error('Formato de gabarito desconhecido.');
  }
  if (answers.size !== source.totalQuestions || Array.from({length:source.totalQuestions}, (_, i) => source.firstNumber + i).some(n => !answers.has(n))) {
    throw new Error('Gabarito incompleto ou fora da faixa oficial.');
  }
  return answers;
}
