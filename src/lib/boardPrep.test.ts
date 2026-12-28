import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { Question } from '../types.ts';
import {
  boardPriorities, buildExam, countdownPlan, examEditions, examPracticeEditions, formatClock, parseSimuladoState,
  restorePracticeQuestions, scoreSimulado, secondsRemaining,
} from './boardPrep.ts';

const bank = JSON.parse(readFileSync(new URL('../../public/questions.json', import.meta.url), 'utf8')) as Question[];

const q = (id: string, subject: string, correct: string, extra: Partial<Question> = {}): Question => ({
  id, topicId: 't', subject, prompt: '', options: [], correctOptionId: correct, explanation: '', difficulty: 'medium', ...extra,
});

describe('provas do banco', () => {
  it('cada ano da Famerp vira um simulado de 80 questões na ordem do caderno', () => {
    const editions = examEditions(bank, 'Famerp');
    assert.ok(editions.length >= 5, 'as provas 2022–2026 estão no banco');
    for (const edition of editions) {
      const exam = buildExam(bank, 'Famerp', edition.year, edition.version);
      assert.equal(exam.length, 80, `Famerp ${edition.year}`);
      assert.deepEqual(exam.map((x) => x.examSource!.questionNumber), Array.from({ length: 80 }, (_, i) => i + 1));
    }
  });

  it('a grafia da banca não importa: Famerp e FAMERP são a mesma prova', () => {
    assert.deepEqual(examEditions(bank, 'Famerp'), examEditions(bank, 'FAMERP'));
  });

  it('cadernos diferentes do mesmo ano não se misturam e recorte curto não vira simulado', () => {
    const enem = examEditions(bank, 'ENEM');
    for (const edition of enem) assert.ok(edition.count >= 40);
    assert.ok(new Set(enem.map((e) => `${e.year}-${e.version}`)).size === enem.length);
    assert.equal(examEditions(bank, 'Unifesp').length, 0, 'as 25 questões da Unifesp não são prova completa');
  });

  it('a 2ª fase objetiva da Unesp é um caderno à parte e não entra na trilha', () => {
    for (const year of [2021, 2022, 2023]) {
      const editions = examEditions(bank, 'Unesp').filter((e) => e.year === year);
      assert.equal(editions.length, 2);
      const second = buildExam(bank, 'Unesp', year, '2ª fase');
      assert.deepEqual(second.map((x) => x.examSource!.questionNumber), Array.from({ length: 60 }, (_, i) => i + 1));
      assert.ok(second.every((x) => x.examSource!.phase!.startsWith('2ª fase')));
      assert.ok(buildExam(bank, 'Unesp', year, 'V1').every((x) => !x.examSource!.phase!.startsWith('2ª fase')));
    }
    const semSegunda = bank.filter((x) => !x.examSource?.phase?.startsWith('2ª fase'));
    assert.deepEqual(boardPriorities(bank, 'Unesp'), boardPriorities(semSegunda, 'Unesp'));
  });

  it('abre as objetivas identificadas da Unifesp como bloco, sem simular as demais etapas', () => {
    assert.deepEqual(examPracticeEditions(bank, 'Unifesp'), [{ year: 2026, version: 'V1', count: 25, isComplete: false }, { year: 2025, version: 'V1', count: 25, isComplete: false }, { year: 2024, version: 'V1', count: 25, isComplete: false }, { year: 2023, version: 'V1', count: 25, isComplete: false }, { year: 2022, version: 'V1', count: 25, isComplete: false }, { year: 2021, version: 'V1', count: 25, isComplete: false }, { year: 2020, version: 'V1', count: 25, isComplete: false }, { year: 2019, version: 'V1', count: 45, isComplete: false }]);
    const items = buildExam(bank, 'Unifesp', 2025, 'V1');
    assert.deepEqual(items.map((item) => item.examSource!.questionNumber), Array.from({ length: 25 }, (_, i) => i + 1));
    assert.deepEqual([...new Set(items.map((item) => item.subject))], ['Português', 'Inglês']);
  });

  it('registra uma edição incompleta da Famerp como bloco, mesmo acima de 40 questões', () => {
    const incomplete = buildExam(bank, 'Famerp', 2025, 'V1').slice(0, 79);
    assert.deepEqual(examEditions(incomplete, 'Famerp'), []);
    assert.deepEqual(examPracticeEditions(incomplete, 'Famerp'), [{ year: 2025, version: 'V1', count: 79, isComplete: false }]);
  });

  it('a trilha da Famerp olha só as cinco provas mais recentes, sem tirar as antigas do treino', () => {
    const { years } = boardPriorities(bank, 'Famerp');
    assert.deepEqual(years, [2026, 2025, 2024, 2023, 2022]);
    assert.ok(examPracticeEditions(bank, 'Famerp').some((e) => e.year === 2021));
  });

  it('a trilha da Famerp só traz o que se repete, com os mais repetidos primeiro', () => {
    const { years, oneStar, twoStars, chapters } = boardPriorities(bank, 'Famerp');
    assert.equal(years.length, 5);
    assert.equal(oneStar, 3);
    assert.equal(twoStars, 4);
    for (const p of chapters) {
      assert.ok(p.years.length >= 3);
      assert.equal(p.stars, p.years.length >= 4 ? 2 : 1);
    }
    for (let i = 1; i < chapters.length; i += 1) assert.ok(chapters[i - 1].years.length >= chapters[i].years.length);
    assert.ok(chapters.some((p) => p.chapter === 'Porcentagem' && p.years.length === 5));
  });

  it('com 4 anos os cortes ficam em 3 e 4, e com menos de 3 anos não há trilha', () => {
    // As Unesp 2019 a 2022 completas dariam oito anos; sem elas restam 2023-2026.
    const semUnesp1920 = bank.filter((q) => !(q.examSource?.board === 'UNESP' && [2019, 2020, 2021, 2022].includes(q.examSource.year)));
    const unesp = boardPriorities(semUnesp1920, 'UNESP');
    assert.equal(unesp.years.length, 4);
    assert.equal(unesp.oneStar, 3);
    assert.equal(unesp.twoStars, 4);
    // Unicamp tem 2021 a 2026; sem a 2021, a 2022, a 2023 e a 2024 restam dois anos e não há trilha.
    const semUnicamp2024 = bank.filter((q) => !(q.examSource?.board === 'UNICAMP' && [2019, 2020, 2021, 2022, 2023, 2024].includes(q.examSource.year)));
    assert.deepEqual(boardPriorities(semUnicamp2024, 'Unicamp').chapters, []);
    assert.ok(boardPriorities(bank, 'Unicamp').chapters.length > 0);
  });

  it('conta as Unesp 2019 e 2020, provas inteiras importadas', () => {
    const years = boardPriorities(bank, 'UNESP').years;
    assert.ok(years.includes(2019));
    assert.ok(years.includes(2020));
  });
});

describe('correção do simulado', () => {
  const exam = [
    q('a', 'Biologia', 'A'), q('b', 'Biologia', 'B'), q('c', 'Física', 'C'),
    q('d', 'Física', 'D', { status: 'annulled' } as Partial<Question>),
  ];

  it('separa acerto, erro e branco, e tira a anulada do denominador', () => {
    const r = scoreSimulado(exam, { a: 'A', b: 'C', d: 'A' });
    assert.equal(r.correct, 1);
    assert.equal(r.answered, 2);
    assert.equal(r.total, 3);
    assert.equal(r.annulled, 1);
    assert.deepEqual(r.wrongIds, ['b']);
    assert.deepEqual(r.blankIds, ['c']);
  });

  it('ordena as matérias da pior para a melhor', () => {
    const r = scoreSimulado(exam, { a: 'A', b: 'B' });
    assert.deepEqual(r.bySubject.map((s) => s.subject), ['Física', 'Biologia']);
  });
});

describe('estado salvo', () => {
  const base = { board: 'Famerp', year: 2025, version: 'V1', minutes: 60, startedAt: '2026-01-01T00:00:00Z' };

  it('recusa estado corrompido em vez de abrir prova quebrada', () => {
    assert.equal(parseSimuladoState(null), null);
    assert.equal(parseSimuladoState('{'), null);
    assert.equal(parseSimuladoState(JSON.stringify({ ...base, minutes: 0 })), null);
    assert.equal(parseSimuladoState(JSON.stringify({ ...base, startedAt: 'ontem' })), null);
    assert.equal(parseSimuladoState(JSON.stringify({ ...base, board: undefined })), null);
  });

  it('descarta respostas que não são texto e mantém as válidas', () => {
    const s = parseSimuladoState(JSON.stringify({ ...base, answers: { a: 'A', b: 3 } }));
    assert.deepEqual(s?.answers, { a: 'A' });
  });

  it('restaura somente as questões do bloco na ordem em que foram escolhidas', () => {
    const edition = buildExam(bank, 'Unifesp', 2025, 'V1');
    const picked = [edition[1], edition[4]];
    const questionIds = picked.map((item) => item.id);
    const saved = parseSimuladoState(JSON.stringify({ ...base, questionIds, recordedAt: base.startedAt }));
    assert.deepEqual(restorePracticeQuestions(edition, saved?.questionIds), picked);
    assert.deepEqual(restorePracticeQuestions(edition.slice(0, 3), questionIds), []);
    assert.equal(saved?.recordedAt, base.startedAt);
    assert.equal(parseSimuladoState(JSON.stringify({ ...base, questionIds: [] })), null);
    assert.equal(parseSimuladoState(JSON.stringify({ ...base, questionIds: [questionIds[0], questionIds[0]] })), null);
  });

  it('conta o tempo restante pelo início, inclusive depois de estourar', () => {
    const s = { ...base, answers: {} };
    assert.equal(secondsRemaining(s, new Date('2026-01-01T00:30:00Z')), 1800);
    assert.equal(secondsRemaining(s, new Date('2026-01-01T01:00:05Z')), -5);
    assert.equal(formatClock(3725), '1:02:05');
    assert.equal(formatClock(-5), '−0:00:05');
  });
});

describe('plano até a prova', () => {
  it('com tempo, divide em conteúdo, simulados nas duas últimas semanas e revisão', () => {
    const plan = countdownPlan(30);
    assert.deepEqual(plan.map((p) => [p.fromDay, p.toDay]), [[30, 15], [14, 3], [2, 0]]);
  });

  it('com menos de duas semanas, começa pelos simulados', () => {
    assert.deepEqual(countdownPlan(10).map((p) => p.title), ['Simulados', 'Revisão final']);
    assert.equal(countdownPlan(10)[0].fromDay, 10);
  });

  it('na véspera é só revisão, e depois da prova não há plano', () => {
    assert.deepEqual(countdownPlan(1).map((p) => p.title), ['Revisão final']);
    assert.deepEqual(countdownPlan(-1), []);
  });
});
