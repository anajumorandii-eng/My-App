import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assetsInUse, createNotebook, decodePoints, encodePage, encodePoints, eraseAt, lassoSelect, parseNotebook, parseNotebooks,
  simplifyPoints, strokeHit, strokeOutline, translateStrokes, type Stroke,
} from './notebooks';

const line = (id: string, x0: number, y0: number, x1: number, y1: number, n = 10): Stroke => {
  const points: number[] = [];
  for (let i = 0; i <= n; i++) points.push(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 0.5);
  return { id, tool: 'pen', color: '#222222', width: 3, points };
};

test('caderno novo nasce com uma página no papel escolhido e título padrão quando vazio', () => {
  const nb = createNotebook({ title: '  ', paper: 'quadriculado' });
  assert.equal(nb.title, 'Caderno sem título');
  assert.equal(nb.pages.length, 1);
  assert.equal(nb.pages[0].paper, 'quadriculado');
});

test('simplificação mantém extremos, descarta pontos colineares e preserva mudança de pressão', () => {
  const s = line('a', 0, 0, 100, 0, 50);
  const out = simplifyPoints(s.points);
  assert.deepEqual([out[0], out[1], out.at(-3), out.at(-2)], [0, 0, 100, 0]);
  assert.equal(out.length, 6);
  const pressured = s.points.slice();
  pressured[25 * 3 + 2] = 1;
  assert.ok(simplifyPoints(pressured).length > 6, 'pico de pressão some se só a geometria contasse');
});

test('contorno do traço é um caminho fechado e o ponto único vira um círculo', () => {
  assert.match(strokeOutline(line('a', 0, 0, 50, 50)), /^M.*Z$/);
  assert.match(strokeOutline({ tool: 'pen', width: 4, points: [10, 10, 0.5] }), /a/);
  assert.equal(strokeOutline({ tool: 'pen', width: 4, points: [] }), '');
});

test('borracha apaga só o traço tocado, inteiro', () => {
  const a = line('a', 0, 0, 100, 0), b = line('b', 0, 200, 100, 200);
  assert.equal(strokeHit(a, 50, 4, 3), true);
  assert.equal(strokeHit(b, 50, 4, 3), false);
  assert.deepEqual(eraseAt([a, b], 50, 2, 4).map((s) => s.id), ['b']);
  const same = [a, b];
  assert.equal(eraseAt(same, 500, 500, 4), same, 'sem acerto, devolve o mesmo array e não suja o histórico');
});

test('laço seleciona traço com a maioria dos pontos dentro, e mover desloca só os selecionados', () => {
  const inside = line('in', 10, 10, 90, 10), outside = line('out', 200, 200, 300, 200);
  const square = [0, 0, 100, 0, 100, 100, 0, 100];
  assert.deepEqual(lassoSelect([inside, outside], square), ['in']);
  const moved = translateStrokes([inside, outside], new Set(['in']), 5, -2);
  assert.deepEqual(moved[0].points.slice(0, 3), [15, 8, 0.5]);
  assert.equal(moved[1], outside);
});

test('codificação compacta ida e volta, inclusive coordenada negativa', () => {
  const pts = [12.3, 45.6, 0.42, -3.1, 1000, 1];
  assert.deepEqual(decodePoints(encodePoints(pts)), pts);
  assert.equal(decodePoints('a,b'), null);
  assert.ok(encodePoints(line('a', 0, 0, 800, 1100, 200).points).length < JSON.stringify(line('a', 0, 0, 800, 1100, 200).points).length);
});

test('leitura tolerante descarta item inválido sem derrubar o caderno', () => {
  const nb = createNotebook({ title: 'Bio' });
  const encoded = encodePage({ ...nb.pages[0], strokes: [line('ok', 0, 0, 10, 10), { ...line('cor', 0, 0, 1, 1), color: 'red; }' }] });
  const page = { ...encoded, strokes: [...encoded.strokes, { id: 'x', tool: 'spray' }] };
  const parsed = parseNotebook(JSON.parse(JSON.stringify({ ...nb, pages: [page, { nada: 1 }] })));
  assert.ok(parsed);
  assert.equal(parsed.pages.length, 1);
  assert.deepEqual(parsed.pages[0].strokes.map((s) => s.id), ['ok']);
  assert.equal(parseNotebooks({}).length, 0);
  assert.equal(parseNotebook({ id: 'nb', title: 'Vazio', pages: [] })?.pages.length, 1, 'sem página, ganha uma em branco');
});

test('caderno antigo, sem cor da folha nem opção de capa, abre com creme e capa', () => {
  const nb = parseNotebook({ id: 'nb1', title: 'Antigo', pages: [{ id: 'p1', paper: 'pautado' }] });
  assert.equal(nb?.tone, 'creme');
  assert.equal(nb?.hasCover, true);
  assert.equal(nb?.pages[0].tone, 'creme');
  assert.equal(parseNotebook({ id: 'n', title: 't', tone: 'neon', paper: 'papiro' })?.paper, 'pautado');
});

test('imagem: leitura tolerante, encaixe sem ampliar e acerto pelo ponto', async () => {
  const { parseImage, fitInto, imageHit, assetsInUse, parseNotebook: pn } = await import('./notebooks');
  assert.equal(parseImage({ id: 'i', asset: 'https://x/y.png', x: 0, y: 0, w: 10, h: 10 }), null);
  assert.equal(parseImage({ id: 'i', asset: 'as_1', x: 0, y: 0, w: 0, h: 10 }), null);
  assert.deepEqual(fitInto(1600, 900, 574, 580), { w: 574, h: 323 });
  assert.deepEqual(fitInto(200, 100, 574, 580), { w: 200, h: 100 });
  const imgs = [{ id: 'a', asset: 'as_1', x: 0, y: 0, w: 100, h: 100 }, { id: 'b', asset: 'as_2', x: 50, y: 50, w: 100, h: 100 }];
  assert.equal(imageHit(imgs, 60, 60)?.id, 'b');
  assert.equal(imageHit(imgs, 300, 300), null);
  const nb = pn({ id: 'n', title: 't', pages: [{ id: 'p', background: 'as_9', images: imgs }] })!;
  assert.deepEqual([...assetsInUse(nb)].sort(), ['as_1', 'as_2', 'as_9']);
});

test('a ilustração da capa é guardada como asset e sobrevive à leitura', () => {
  const nb = { ...createNotebook({ title: 'Genética', subject: 'Biologia' }), coverArt: 'as_capa1' };
  assert.equal(parseNotebook(JSON.parse(JSON.stringify(nb)))?.coverArt, 'as_capa1');
  assert.ok(assetsInUse(nb).has('as_capa1'), 'sem isso a capa não sobe para a nuvem e é apagada com o caderno');
  // Valor que não é id de asset não pode virar caminho de leitura.
  assert.equal(parseNotebook({ ...nb, coverArt: '../x' })?.coverArt, undefined);
});

test('cartões do caderno sobrevivem à leitura; id fora do padrão e verso vazio caem', () => {
  const nb = parseNotebook({ id: 'nb_1', title: 'T', cards: [
    { id: 'nbc_a1', front: 'F', back: 'V', pageId: 'pg_1', createdAt: '2026-12-14T00:00:00Z' },
    { id: 'x', front: 'F', back: 'V' },
    { id: 'nbc_b2', front: 'F', back: '  ' },
  ] });
  assert.deepEqual(nb?.cards?.map((c) => c.id), ['nbc_a1']);
});
