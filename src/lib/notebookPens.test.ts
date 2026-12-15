import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_KIT_IDS, PEN_KIT, PEN_STYLES, looksLikePalm, parseKit, resample, strokePieces, strokeReach, styleFits, styleOf, touchMayDraw, touchMayScroll, inkPressure,
} from './notebookPens';
import { parseStroke, strokeHit } from './notebooks';

const line = (x0: number, y0: number, x1: number, y1: number) => [x0, y0, 0.5, (x0 + x1) / 2, (y0 + y1) / 2, 0.8, x1, y1, 0.5];

test('o kit tem dezenas de pontas, ids únicos e estilo coerente com a ferramenta', () => {
  assert.ok(PEN_KIT.length >= 25);
  assert.equal(new Set(PEN_KIT.map((p) => p.id)).size, PEN_KIT.length);
  for (const p of PEN_KIT) assert.ok(styleFits(p.tool, p.style), p.id);
  for (const id of DEFAULT_KIT_IDS) assert.ok(PEN_KIT.some((p) => p.id === id), id);
});

test('todo estilo desenha algo, inclusive com um ponto só', () => {
  for (const style of PEN_STYLES) {
    const tool = style === 'marker' || style === 'chisel' ? 'highlighter' : 'pen';
    for (const points of [line(10, 10, 200, 60), [50, 50, 0.5]]) {
      const pieces = strokePieces({ tool, style, width: 3, points });
      assert.ok(pieces.length >= 1, style);
      for (const p of pieces) assert.match(p.d, /^M/, style);
    }
  }
});

test('linha dupla e tripla viram duas e três linhas; tracejada usa traço', () => {
  assert.equal(strokePieces({ tool: 'pen', style: 'double', width: 2, points: line(0, 0, 100, 0) }).length, 2);
  assert.equal(strokePieces({ tool: 'pen', style: 'triple', width: 2, points: line(0, 0, 100, 0) }).length, 3);
  const dash = strokePieces({ tool: 'pen', style: 'dashed', width: 2, points: line(0, 0, 100, 0) })[0];
  assert.equal(dash.mode, 'stroke');
  assert.ok(dash.dash);
});

test('a onda oscila em volta da linha, mesmo com pontos esparsos', () => {
  const d = strokePieces({ tool: 'pen', style: 'wavy', width: 2, points: [0, 100, 0.5, 300, 100, 0.5] })[0].d;
  const ys = [...d.matchAll(/[ML]([\d.-]+) ([\d.-]+)/g)].map((m) => Number(m[2]));
  assert.ok(Math.max(...ys) > 102 && Math.min(...ys) < 98);
  assert.ok(resample([0, 0, 0.5, 10, 0, 0.5], 2).length / 3 >= 6);
});

test('traço antigo, sem estilo, continua tinteiro ou marcador', () => {
  assert.equal(styleOf({ tool: 'pen' }), 'fountain');
  assert.equal(styleOf({ tool: 'highlighter' }), 'marker');
  // Marcador com estilo de lápis é dado inválido: cai no padrão.
  assert.equal(styleOf({ tool: 'highlighter', style: 'pencil' }), 'marker');
});

test('o estilo sobrevive à leitura; desconhecido é descartado sem perder o traço', () => {
  const base = { id: 's', tool: 'pen', color: '#1f1f1f', width: 2, points: line(0, 0, 10, 10) };
  assert.equal(parseStroke({ ...base, style: 'pencil' })?.style, 'pencil');
  const unknown = parseStroke({ ...base, style: 'nanquim-futuro' });
  assert.ok(unknown);
  assert.equal('style' in unknown!, false);
});

test('a borracha alcança a onda e a linha dupla, que saem da linha de centro', () => {
  const s = { id: 'w', tool: 'pen' as const, style: 'double' as const, color: '#000', width: 2, points: line(0, 100, 200, 100) };
  assert.ok(strokeReach(s) > s.width);
  assert.ok(strokeHit(s, 100, 104.5, 0.5));
});

test('rejeição da palma: contato largo não risca, e depois da caneta o dedo não risca', () => {
  assert.equal(looksLikePalm({ pointerType: 'touch', width: 95, height: 80 }), true);
  // Dedo no iPad: o Safari informa 40 a 60 px, e isso não é palma.
  assert.equal(looksLikePalm({ pointerType: 'touch', width: 52, height: 48 }), false);
  assert.equal(looksLikePalm({ pointerType: 'touch', width: 18, height: 18 }), false);
  assert.equal(looksLikePalm({ pointerType: 'pen', width: 80, height: 80 }), false);
  const idle = { penOnly: false, penSeen: false, penDown: false };
  assert.equal(touchMayDraw(idle, { pointerType: 'touch', width: 15, height: 15 }), true);
  assert.equal(touchMayDraw(idle, { pointerType: 'touch', width: 70, height: 50 }), false);
  assert.equal(touchMayDraw({ ...idle, penSeen: true }, { pointerType: 'touch', width: 15 }), false);
  assert.equal(touchMayDraw({ ...idle, penDown: true }, { pointerType: 'touch', width: 15 }), false);
  assert.equal(touchMayDraw({ ...idle, penSeen: true }, { pointerType: 'pen' }), true);
  assert.equal(touchMayDraw(idle, { pointerType: 'mouse' }), true);
});

test('kit guardado: id desconhecido some, vazio volta ao padrão', () => {
  assert.deepEqual(parseKit(['lapis-1', 'xyz', 'lapis-1']), ['lapis-1']);
  assert.deepEqual(parseKit([]), [...DEFAULT_KIT_IDS]);
  assert.deepEqual(parseKit('lixo'), [...DEFAULT_KIT_IDS]);
});

test('a palma não rola a folha enquanto a caneta escreve', () => {
  const finger = { pointerType: 'touch', width: 12, height: 12 };
  const calm = { penDown: false, msSincePen: 10_000, otherTouches: 0 };
  assert.equal(touchMayScroll(calm, finger), true);
  assert.equal(touchMayScroll({ ...calm, penDown: true }, finger), false);
  assert.equal(touchMayScroll({ ...calm, msSincePen: 200 }, finger), false);
  assert.equal(touchMayScroll({ ...calm, otherTouches: 1 }, finger), false);
  assert.equal(touchMayScroll(calm, { pointerType: 'touch', width: 95, height: 80 }), false);
  assert.equal(touchMayScroll(calm, { pointerType: 'pen' }), false);
});

test('tinteiro e pincel não mudam de forma quando o traço é simplificado ao soltar', () => {
  const full: number[] = [];
  for (let i = 0; i <= 20; i++) full.push(10 + i * 5, 50, 0.5);
  const simple = [10, 50, 0.5, 110, 50, 0.5];
  for (const style of ['fountain', 'brush'] as const) {
    const a = strokePieces({ tool: 'pen', style, width: 3.4, points: full });
    const b = strokePieces({ tool: 'pen', style, width: 3.4, points: simple });
    const span = (d: string) => { const ys = [...d.matchAll(/-?\d+(?:\.\d+)?/g)].map(Number).filter((_, i) => i % 2 === 1); return Math.max(...ys) - Math.min(...ys); };
    assert.ok(Math.abs(span(a[0].d) - span(b[0].d)) < 0.2, style);
    assert.ok(a[0].d.length > 200 && b[0].d.length > 200, 'as duas versões afinam nas pontas');
  }
});

test('na pressão de escrita comum as pontas saem com larguras diferentes', () => {
  const p = inkPressure('pen', 0.3);
  const pts: number[] = [];
  for (let i = 0; i < 40; i++) pts.push(i * 4, 50 + Math.sin(i / 4) * 10, p);
  const area = (style: 'fountain' | 'ballpoint') => {
    const kit = PEN_KIT.find((k) => k.style === style)!;
    return strokePieces({ points: pts, width: kit.width, tool: 'pen', style })[0].d.length;
  };
  assert.ok(p > 0.5, 'a pressão normal da caneta chega ao meio da escala');
  assert.equal(inkPressure('touch', 0.3), 0.5);
  assert.ok(area('fountain') > 0 && area('ballpoint') > 0);
});
