import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { mockTopics } from '../data/mockData';
import type { Question } from '../types';
import { buildReviewedOfficialQuestions, type ReviewedExamItem } from './officialExamExpansion';
import { readOfficialAnswerKey, type OfficialBatchSource } from './officialAnswerKeys';
import { appendReviewedQuestions } from './officialExamImport';

const batches = [
  ['ufms-2026',59], ['ufms-2025',59], ['ufms-2024',55], ['ufms-2023',55], ['ufms-2022',57], ['ufms-2021',58], ['ufms-2020',55], ['ufms-2019',55], ['unicamp-2025-qz',71], ['fuvest-2026-v1',49], ['unesp-2025-v1',89],
  ['famerp-2025-v1',80], ['unifesp-2025-v1',25], ['famerp-2026-v1',80], ['enem-2022-d2-cd5',12], ['unesp-2026-v1',89], ['famerp-2024-v1',80], ['unesp-2023-v1',90], ['unesp-2024-v1',90], ['famerp-2023-v1',80], ['famerp-2022-v1',80], ['unesp-2019-v1',83], ['unesp-2020-v1',88], ['unifesp-2022-v1',25], ['unifesp-2023-v1',25], ['unifesp-2024-v1',25], ['unifesp-2026-v1',25], ['fuvest-2024-v',90], ['fuvest-2023-v',89], ['fuvest-2022-v',87], ['fuvest-2021-v',90], ['fuvest-2020-v',90], ['fuvest-2019-v',90], ['famerp-2021-v1',80], ['famerp-2020-v1',80], ['famerp-2019-v1',80], ['unifesp-2021-v1',25], ['unifesp-2020-v1',25], ['unifesp-2019-v1',45], ['ufjf-2027-d1',20], ['ufjf-2027-d2',20], ['ufjf-2026-d1',20], ['ufjf-2026-d2',19], ['ufjf-2025-d1',18], ['ufjf-2025-d2',20], ['ufjf-2024-d1',20], ['ufjf-2024-d2',20], ['ufjf-2023-d1',20], ['ufjf-2023-d2',17], ['ufjf-2022-d1',20], ['ufjf-2022-d2',18], ['ufjf-2021-d1',18], ['ufjf-2021-d2',20],
  ['unesp-2021-2f-v1',60], ['unesp-2022-2f-v1',60], ['unesp-2023-2f-v1',60],
  ['fcmmg-2027-1',59], ['fcmmg-2026-2',60], ['fcmmg-2026-1',58], ['fcmmg-2025-2',58], ['fcmmg-2025-1',57], ['fcmmg-2024-2',58], ['fcmmg-2024-1',58], ['fcmmg-2023-2',57], ['fcmmg-2023-1',53], ['fcmmg-2022-1',54], ['fcmmg-2021-2',52],
] as const;
const hash = (bytes: Uint8Array | string) => createHash('sha256').update(bytes).digest('hex');

/** Páginas da apostila que cada questão religada à prova oficial usava antes. */
const UNESP_RELINKED: Record<string, number[]> = {
  ap_hisbra_unesp_032: [24, 25], ap_hisbra_unesp_044: [], ap_hisbra_unesp_075: [53, 54, 55],
  ap_hisbra_unesp_090: [63, 64], ap_hisger_unesp_001: [4, 5], ap_hisger_unesp_002: [6],
  ap_hisger_unesp_004: [6, 7], ap_hisger_unesp_050: [], ap_hisger_unesp_051: [40],
};
// `figures` é gravado depois, por scripts/extrair-figuras.py, a partir da
// página; não faz parte do que a revisão das provas gera nem do hash histórico.
const bank: Question[] = (JSON.parse(readFileSync('public/questions.json','utf8')) as Question[])
  .map(({ figures: _figures, ...q }) => q);
function load(slug: string) {
  const source: OfficialBatchSource = JSON.parse(readFileSync(`scripts/data/${slug}-source.json`,'utf8'));
  const items: ReviewedExamItem[] = JSON.parse(readFileSync(source.itemsFile,'utf8'));
  const text = readFileSync(source.answerKeyTextFile,'utf8');
  const answers = readOfficialAnswerKey(text, source);
  return {source,items,text,answers};
}

for (const [slug,count] of batches) {
  test(`${slug}: respostas por número, currículo, páginas íntegras e conteúdo publicado`, () => {
    const {source,items,text,answers} = load(slug);
    assert.equal(hash(text),source.answerKeyTextSha256);
    assert.equal(answers.size,source.totalQuestions);
    assert.equal(items.length,count);
    for (const n of source.excludedNumbers ?? []) assert.equal(answers.get(n),'*');
    for (const media of source.media) assert.equal(hash(readFileSync(`public${media.url}`)),media.sha256);
    const questions = buildReviewedOfficialQuestions(items,answers,source,mockTopics);
    for (const question of questions) {
      assert.deepEqual(bank.find(q=>q.id===question.id), question);
      assert.equal(question.correctOptionId,answers.get(question.examSource!.questionNumber!));
      assert.equal(question.options.length,source.optionIds.length);
      assert.equal(question.originalPages?.length,items.find(i=>i.number===question.examSource!.questionNumber)!.pages.length);
    }
    assert.throws(()=>readOfficialAnswerKey(text,{...source,year:2040}),/edição/);
    assert.throws(()=>readOfficialAnswerKey(text,{...source,version:'versão inexistente'}),/corresponde|incompatível|Versão da prova inválida/);
  });
}

test('gabarito transcrito só vale com duas fontes de hosts distintos e aviso na questão', () => {
  const {source,text} = load('unifesp-2026-v1');
  const fontes = text.split('\n').filter(l=>l.startsWith('Fonte:'));
  assert.throws(()=>readOfficialAnswerKey(text.replace(fontes[1]!,''),source),/duas fontes/);
  assert.throws(()=>readOfficialAnswerKey(text.replace(fontes[1]!,fontes[0]!.replace('#','')+'#outra'),source),/duas fontes/);
  assert.throws(()=>readOfficialAnswerKey(text,{...source,answerKeyNote:' '}),/aviso/);
  for (const q of bank.filter(q=>q.id.startsWith('unifesp_2026_v1')))
    assert.match(q.explanation ?? '', /^Gabarito: [A-E] · UNIFESP 2026 · V1 · questão \d+ \(gabarito transcrito/);
});

test('preserva os registros anteriores fora da correção conferida de G6PD, sem reaplicar conteúdo', () => {
  // Hash refeito quando os 72 enunciados da Unicamp 2026 foram transcritos
  // (prompt dessas questões, e o texto das alternativas gráficas da 13, que
  // apontava para a página; o resto foi conferido igual). O sinalizador de
  // migração statementComplete é aditivo e não integra esse hash de conteúdo.
  // G6PD foi corrigida contra prova/gabarito oficiais; a regressão detalhada
  // está em questionBankContent.test.ts. Os outros 2.958 registros mantêm
  // exatamente o conteúdo anterior, não um novo baseline indiscriminado.
  const preserved = bank.slice(0, 2959).filter(q => q.id !== 'q_real_fuvest_2022_bio');
  assert.equal(preserved.length, 2958);
  assert.equal(bank.filter(q => q.id === 'q_real_fuvest_2022_bio').length, 1);
  // A diagramação do poema mudou apenas espaços para quebras de verso.
  // Normalizar só esse enunciado mantém o hash histórico protegendo o conteúdo.
  // Nove questões da apostila foram ligadas à prova oficial da Unesp: só a
  // fonte e as páginas trocaram (de recorte da apostila para página do
  // caderno oficial). Voltar esses dois campos ao que eram antes prova que o
  // enunciado, as alternativas e o gabarito ficaram intactos.
  const relinked = preserved.filter(q => q.id in UNESP_RELINKED);
  assert.equal(relinked.length, 9);
  for (const q of relinked) assert.match(q.originalPages?.[0]?.url ?? '', /^\/question-media\/oficiais\/unesp-20(19|20)-v1\//);
  const beforeRelink = (q: Question): Question => {
    if (!(q.id in UNESP_RELINKED)) return q;
    const { originalPages: _pages, ...rest } = q;
    const pages = UNESP_RELINKED[q.id];
    return { ...rest, examSource: { board: 'UNESP' }, ...(pages.length ? { originalPages: pages.map(page => ({ url: `/question-media/apostilas/${q.id.replace(/_\d+$/, '')}/${q.id}-p${page}.webp`, page })) } : {}) } as Question;
  };
  assert.equal(hash(JSON.stringify(preserved.map(beforeRelink).map(({ statementComplete: _complete, ...q }) =>
    q.id === 'ap_hisbra_unesp_003' ? { ...q, prompt: q.prompt.replace(/\s+/g, ' ') } : q))), '7dca5c26bac9342c1b33fb72ad47c375d67ad813e96ebb84cb457e010fc75d1e');
  // Questões autorais (crivo_*) têm teste próprio; aqui só conta o que veio de prova.
  assert.equal(bank.filter(q=>!q.id.startsWith('crivo_')).length,8685);
  const additions = batches.flatMap(([slug])=>{
    const {source,items,answers}=load(slug);
    return buildReviewedOfficialQuestions(items,answers,source,mockTopics);
  });
  assert.deepEqual(appendReviewedQuestions(bank,additions),bank);
  assert.throws(()=>appendReviewedQuestions(bank,[{...additions[0],explanation:'conflito'}]),/Conflito/);
  assert.throws(()=>appendReviewedQuestions(bank,[{...additions[0],id:'outra_versao'}]),/duplicada/);
});

test('Unesp tem 60 objetivas só na 2ª fase; a 1ª continua exigindo 90', () => {
  const segunda = load('unesp-2023-2f-v1');
  const primeira = load('unesp-2023-v1');
  assert.throws(()=>readOfficialAnswerKey(segunda.text,{...segunda.source,phase:'1ª fase'}),/incompatível/);
  assert.throws(()=>readOfficialAnswerKey(primeira.text,{...primeira.source,phase:'2ª fase'}),/incompatível/);
});

test('ENEM mantém números 91–180, identidade de dia/cor e rejeita seleção fora da faixa ou anulada', () => {
  const {source,items,text,answers} = load('enem-2022-d2-cd5');
  assert.equal(answers.get(175),'*');
  assert.throws(()=>readOfficialAnswerKey(text,{...source,version:'CD7 azul'}),/incompatível/);
  assert.throws(()=>readOfficialAnswerKey(text,{...source,phase:'1º dia · aplicação regular'}),/incompatível/);
  assert.throws(()=>readOfficialAnswerKey(text.replace(/91\s+E/,'90 E'),source),/incompleto/);
  assert.throws(()=>readOfficialAnswerKey(text.replace(/92\s+A/,'91 A'),source),/repetido/);
  assert.throws(()=>buildReviewedOfficialQuestions(items,answers,{...source,selectedNumbers:[1,...source.selectedNumbers.slice(1)]},mockTopics),/Seleção/);
  assert.throws(()=>buildReviewedOfficialQuestions(items,answers,{...source,excludedNumbers:[]},mockTopics),/anulado/);
  assert.throws(()=>buildReviewedOfficialQuestions(items.slice(1),answers,source,mockTopics),/Seleção/);
  const questions=buildReviewedOfficialQuestions(items,answers,source,mockTopics);
  assert.equal(questions[0].id,'enem_2022_d2_cd5_q92');
  assert.equal(questions[0].examSource?.questionNumber,92);
  assert.equal(questions[0].sourceMaterial?.questionNumber,92);
});

test('Fuvest 2024 lê a prova V entre as cinco versões do cabeçalho', () => {
  const {source,text,answers} = load('fuvest-2024-v');
  assert.equal(answers.get(1),'c');
  assert.equal(answers.get(46),'e');
  assert.equal(answers.get(90),'d');
  // A prova K é a segunda coluna; com quatro colunas fixas ela viraria "V2".
  assert.equal(readOfficialAnswerKey(text,{...source,version:'K'}).get(1),'d');
  assert.throws(()=>readOfficialAnswerKey(text,{...source,version:'V1'}),/incompatível/);
  assert.throws(()=>readOfficialAnswerKey(text.replace(/^( 1\s+C\s+46\s+E)\s+1\s+D/m,'$1'),source),/incompleta/);
});

test('Fuvest 2020 lê o cabeçalho "Prova V" em caixa mista', () => {
  const {source,answers} = load('fuvest-2020-v');
  assert.equal(answers.get(1),'d');
  assert.equal(answers.get(13),'e');
  assert.equal(answers.get(90),'d');
  assert.equal(answers.size,90);
});

test('Fuvest 2019 lê pares ligados por hífen ("1‐C")', () => {
  const {source,text,answers} = load('fuvest-2019-v');
  assert.equal(answers.get(1),'c');
  assert.equal(answers.get(46),'c');
  assert.equal(answers.get(90),'d');
  assert.equal(answers.size,90);
  // A prova K tem outra ordem; ler a coluna errada trocaria a letra da 1.
  assert.equal(readOfficialAnswerKey(text,{...source,version:'K'}).get(1),'d');
});

test('UFJF lê o gabarito do dia certo e trata resposta dupla ou anulada como excluída', () => {
  const {source,text,answers} = load('ufjf-2027-d1');
  assert.equal([...answers.values()].join(''),'edbbaabddebdebbcdeeb');
  assert.throws(()=>readOfficialAnswerKey(text,{...source,version:'Dia 2'}),/incompatível/);
  // Formatos das edições anteriores: linha de números sem rótulo, "D/E", "C ou E" e ANULADA.
  const antigo = '2027 MÓDULO 3 – DIA 1\n Física  Química\n01 02 03 04 05 06 07 08 09 10\nD D/E D E B ANULADA B D C D\nBiologia 11 12 13 14 15\n C ou E A D A B ou C\nMatemática 16 17 18 19 20\n A B C E C';
  const lido = readOfficialAnswerKey(antigo,source);
  assert.equal([...lido.values()].join(''),'d*deb*bdcd*ada*abcec');
  assert.throws(()=>readOfficialAnswerKey(antigo.replace('A B C E C','A B C E'),source),/incompleta/);
});

test('Fuvest não mistura V1–V4 e importação recusa alternativas ou contexto incompletos', () => {
  const {source,items,text,answers} = load('fuvest-2026-v1');
  assert.equal(answers.get(18),'e');
  assert.equal(answers.get(3),'*');
  assert.notEqual(readOfficialAnswerKey(text,{...source,version:'V2'}).get(18),answers.get(18));
  const first=items[0];
  assert.throws(()=>buildReviewedOfficialQuestions([{...first,options:first.options.slice(0,-1)},...items.slice(1)],answers,source,mockTopics),/Alternativas/);
  assert.throws(()=>buildReviewedOfficialQuestions(items,answers,{...source,media:[]},mockTopics),/preservada/);
  assert.throws(()=>readOfficialAnswerKey(text + '\n' + text.split('\n').find(line=>/^\s*18\s/.test(line)),source),/repetido/);
});


test('reaplicar lote no banco publicado preserva as figuras derivadas', () => {
  const published = JSON.parse(readFileSync('public/questions.json', 'utf8')) as Question[];
  const { source, items, answers } = load('unicamp-2025-qz');
  const additions = buildReviewedOfficialQuestions(items, answers, source, mockTopics);
  assert.ok(published.some(q => q.id.startsWith('unicamp_2025_') && q.figures?.length));
  assert.deepEqual(appendReviewedQuestions(published, additions), published);
  assert.throws(() => appendReviewedQuestions(published, [{ ...additions[0], correctOptionId: 'z' }]), /Conflito/);
});

test('todas as novas questões possuem enunciado e contexto em texto antes da tentativa', () => {
  for (const [slug] of batches) {
    const { source, items } = load(slug);
    for (const item of items) {
      const id = `${source.idPrefix}_q${String(item.number).padStart(2, '0')}`;
      const published = bank.find(q => q.id === id)!;
      // O piso de 60 caracteres pega enunciado de marcação ("ver página").
      // Estes três são o texto impresso inteiro: na 2 da Fuvest a frase é
      // completada pelas alternativas, na 53 a equação basta, e na 40 da
      // FCM-MG o conteúdo está todo nas opções. Esticá-los seria inventar.
      const curtosNaProva = new Set(['fuvest_2019_v_q02', 'fuvest_2019_v_q53', 'fcmmg_2022_1_q40']);
      assert.ok(item.statement && item.statement.trim().length > (curtosNaProva.has(id) ? 40 : 60), id);
      assert.doesNotMatch(published.prompt, /Leia o enunciado original|nas páginas abaixo/, id);
    }
  }
  const topic = (id: string) => bank.find(q => q.id === id)!.prompt;
  assert.match(topic('unifesp_2025_v1_q03'), /escrever-lhe-ia/);
  assert.match(topic('unifesp_2025_v1_q07'), /Da sopa primordial/);
  assert.match(topic('famerp_2025_v1_q72'), /4 \| −1 \| 3,5/);
  assert.match(topic('enem_2022_d2_cd5_q99'), /2 \| 608 \| 4/);
  assert.match(topic('enem_2022_d2_cd5_q130'), /8 \| 6,0/);
});

test('gráficos, estruturas e contextos visuais decisivos permanecem disponíveis sem a página inteira', () => {
  const published: Question[] = JSON.parse(readFileSync('public/questions.json', 'utf8'));
  for (const id of ['unicamp_2025_q01', 'unicamp_2025_q08', 'unicamp_2025_q12',
    'fuvest_2026_q23', 'fuvest_2026_q24', 'fuvest_2026_q34', 'fuvest_2026_q67', 'fuvest_2026_q84', 'fuvest_2026_q85',
    'unesp_2025_v1_q78', 'famerp_2025_v1_q55', 'unifesp_2025_v1_q10',
    'unifesp_2025_v1_q16', 'unifesp_2025_v1_q19', 'unifesp_2025_v1_q23', 'unifesp_2025_v1_q25']) {
    const question = published.find(q => q.id === id)!;
    assert.ok(question.figures?.length, `Figura ausente: ${id}`);
    for (const figure of question.figures!) assert.ok(readFileSync(`public${figure.url}`).length > 1000, id);
  }
});

// O caderno do PISM emenda o cabeçalho da seção seguinte na última
// alternativa; quatro de 2026 entraram com "Matemática - Objetivas" e com as
// constantes da prova de Física dentro da letra E.
test('alternativa da UFJF não carrega cabeçalho da seção seguinte', () => {
  const sujas = bank.filter(q => q.id.startsWith('ufjf_'))
    .flatMap(q => q.options.filter(o => /- (Objetivas|Discursivas)\b|OBJETIVAS|DISSERTATIVAS|Pism 20\d\d|QUESTÃO \d/.test(o.text)).map(o => `${q.id}:${o.id}`));
  assert.deepEqual(sujas, []);
});
