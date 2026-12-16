import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { KNOWN_EXAM_CYCLES } from './examCycle';
import { LITERARY_WORKS_BY_CYCLE, literaryWorks, literaryWorksByCycle } from '../data/literaryWorks';
import { ALL_SEED_WORKS, SEED_EXAM_REQUIREMENTS } from '../../server/literary/seedCatalog';

describe('literaryWorks por ciclo (2027 a 2029)', () => {
  const seedWorkById = new Map(ALL_SEED_WORKS.map((w) => [w.id, w]));

  it('mantém paridade exata com SEED_EXAM_REQUIREMENTS em Fuvest e Unicamp para 2027, 2028 e 2029', () => {
    for (const cycle of KNOWN_EXAM_CYCLES) {
      const lists = literaryWorksByCycle(cycle);
      assert.equal(lists.length, 2, `Ciclo ${cycle} deve ter Fuvest e Unicamp`);

      for (const board of ['Fuvest', 'Unicamp'] as const) {
        const list = lists.find((entry) => entry.board === board);
        assert.ok(list, `Ciclo ${cycle} precisa da banca ${board}`);
        assert.equal(list.works.length, 9, `${board} ${cycle} deve listar 9 obras`);

        const expectedIds = SEED_EXAM_REQUIREMENTS
          .filter((req) => req.active && req.examCycle === cycle && req.board === board.toUpperCase())
          .map((req) => req.workId)
          .sort();
        const actualIds = list.works.map((w) => w.workId).sort();
        assert.deepEqual(
          actualIds,
          expectedIds,
          `Divergência entre literaryWorks.ts e seedCatalog.ts em ${board} ${cycle}`,
        );

        for (const work of list.works) {
          const seed = seedWorkById.get(work.workId);
          assert.ok(seed, `Obra ${work.workId} precisa existir em ALL_SEED_WORKS`);
          assert.ok(work.title.trim().length > 0, `Título vazio para ${work.workId}`);
          assert.ok(work.author.trim().length > 0, `Autor vazio para ${work.workId}`);
          assert.ok(work.movement.trim().length > 0, `Movimento vazio para ${work.workId}`);
          assert.ok(work.examAngle.trim().length >= 80, `Ângulo de prova curto demais para ${work.workId}`);
        }
      }
    }
  });

  it('preserva literaryWorks apontando para o ciclo 2027', () => {
    assert.deepEqual(literaryWorks, LITERARY_WORKS_BY_CYCLE['2027']);
  });
});
