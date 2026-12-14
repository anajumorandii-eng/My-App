import assert from 'node:assert/strict';
import test from 'node:test';
import { SEED_WORKS, SEED_EDITIONS, SEED_EXAM_REQUIREMENTS, PENDING_MATERIAL_WORKS, ALL_SEED_WORKS } from './seedCatalog';

test('catálogo: 9 Fuvest + 9 Unicamp em cada ciclo de 2027 a 2029', () => {
  assert.equal(SEED_WORKS.length, 18);
  assert.equal(SEED_EXAM_REQUIREMENTS.length, 54);
  for (const cycle of ['2027', '2028', '2029']) {
    for (const board of ['FUVEST', 'UNICAMP'] as const) {
      assert.equal(SEED_EXAM_REQUIREMENTS.filter((r) => r.board === board && r.examCycle === cycle).length, 9, `${board} ${cycle}`);
    }
  }
  const reqIds = SEED_EXAM_REQUIREMENTS.map((r) => r.id);
  assert.equal(new Set(reqIds).size, reqIds.length);
});

test('catálogo Fase 0: sem ids ou slugs duplicados', () => {
  const ids = ALL_SEED_WORKS.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
  const slugs = ALL_SEED_WORKS.map((w) => w.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('catálogo Fase 0: toda ExamRequirement aponta pra uma obra existente e tem fonte oficial', () => {
  const workIds = new Set(ALL_SEED_WORKS.map((w) => w.id));
  for (const req of SEED_EXAM_REQUIREMENTS) {
    assert.ok(workIds.has(req.workId), `ExamRequirement ${req.id} referencia obra inexistente ${req.workId}`);
    assert.ok(req.officialListUrl.startsWith('https://'), `ExamRequirement ${req.id} sem officialListUrl`);
    assert.ok(req.requiredScope.length > 0, `ExamRequirement ${req.id} sem requiredScope`);
  }
});

test('catálogo: as 18 obras de 2027 têm edição auditada; as 11 novas de 2028/2029 aguardam material', () => {
  assert.equal(SEED_EDITIONS.length, 18);
  assert.equal(PENDING_MATERIAL_WORKS.length, 11);
  const pendingIds = new Set(PENDING_MATERIAL_WORKS.map((w) => w.id));
  assert.ok(!SEED_EDITIONS.some((e) => pendingIds.has(e.workId)));
  assert.ok(SEED_EXAM_REQUIREMENTS.filter((r) => pendingIds.has(r.workId)).every((r) => r.examCycle !== '2027'));
  const editionWorkIds = new Set(SEED_EDITIONS.map((e) => e.workId));
  for (const work of SEED_WORKS) {
    assert.ok(editionWorkIds.has(work.id), `${work.id} não tem WorkEdition cadastrada`);
  }
});

test('catálogo Fase 0: toda WorkEdition tem hash real (64 chars hex) e aponta pra obra existente', () => {
  const workIds = new Set(SEED_WORKS.map((w) => w.id));
  for (const edition of SEED_EDITIONS) {
    assert.ok(workIds.has(edition.workId), `WorkEdition ${edition.id} referencia obra inexistente ${edition.workId}`);
    assert.match(edition.fileHash, /^[0-9a-f]{64}$/, `WorkEdition ${edition.id} sem hash sha256 válido`);
  }
});
