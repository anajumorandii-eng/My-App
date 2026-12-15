import { beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import Cadernos from './Cadernos';
import { NOTEBOOKS_KEY } from '../hooks/useNotebooks';
import { parseNotebooks } from '../lib/notebooks';
import { imageFileToAsset } from '../lib/notebookMedia';

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: null }) }));
vi.mock('../lib/firestore', () => ({ db: {} }));
vi.mock('../lib/notebookMedia', () => ({
  PDF_PAGE_LIMIT: 60,
  imageFileToAsset: vi.fn(async () => ({ data: 'data:image/webp;base64,AAAA', w: 1600, h: 900 })),
  pdfFileToAssets: vi.fn(async (_f: File, onProgress?: (d: number, t: number) => void) => {
    onProgress?.(1, 2); onProgress?.(2, 2);
    return { pages: [{ data: 'data:image/webp;base64,P1', w: 1240, h: 1754 }, { data: 'data:image/webp;base64,P2', w: 1240, h: 1754 }], total: 2, truncated: false };
  }),
}));

const stored = () => parseNotebooks(JSON.parse(localStorage.getItem(`${NOTEBOOKS_KEY}:local`) ?? '[]'));

beforeEach(() => {
  localStorage.clear();
  // jsdom não faz layout: a folha precisa de um tamanho para converter o
  // ponteiro em coordenada de página.
  vi.spyOn(SVGElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 820, height: 1160, right: 820, bottom: 1160, x: 0, y: 0, toJSON: () => ({}) } as DOMRect);
});

function openNew() {
  fireEvent.click(screen.getByRole('button', { name: 'Novo' }));
  fireEvent.click(screen.getByRole('menuitem', { name: /Novo caderno/ }));
}

function draw(svg: Element, points: [number, number][], pointerType = 'mouse') {
  const [first, ...rest] = points;
  fireEvent.pointerDown(svg, { pointerId: 1, pointerType, button: 0, clientX: first[0], clientY: first[1] });
  for (const [x, y] of rest) fireEvent.pointerMove(svg, { pointerId: 1, pointerType, clientX: x, clientY: y });
  fireEvent.pointerUp(svg, { pointerId: 1, pointerType });
}

it('cria um caderno, escreve, apaga com a borracha, desfaz e guarda no aparelho', () => {
  render(<Cadernos />);
  expect(screen.getByText(/ainda não tem cadernos/)).toBeTruthy();
  openNew();
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Genética' } });
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));

  const page = screen.getByRole('img', { name: /Página 1 de Genética/ });
  draw(page, [[100, 100], [150, 120], [200, 140]]);
  expect(screen.getByRole('img', { name: /1 traços/ })).toBeTruthy();
  expect(stored()[0].pages[0].strokes).toHaveLength(1);

  fireEvent.click(screen.getByRole('button', { name: 'Borracha' }));
  draw(page, [[150, 120]]);
  expect(screen.getByRole('img', { name: /0 traços/ })).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
  expect(screen.getByRole('img', { name: /1 traços/ })).toBeTruthy();
  expect(stored()[0].pages[0].strokes).toHaveLength(1);
});

it('com "Só caneta" o dedo não risca, e a caneta risca', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.click((fireEvent.click(screen.getByRole('button', { name: 'Mais opções' })), screen.getByLabelText('Só caneta')));
  const page = screen.getByRole('img', { name: /Página 1/ });
  draw(page, [[100, 100], [200, 200]], 'touch');
  expect(screen.getByRole('img', { name: /0 traços/ })).toBeTruthy();
  draw(page, [[100, 100], [200, 200]], 'pen');
  expect(screen.getByRole('img', { name: /1 traços/ })).toBeTruthy();
});

it('adiciona página, troca o papel e volta à biblioteca com o caderno listado', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Física' } });
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.click(screen.getByRole('button', { name: 'Nova página' }));
  expect(screen.getByTitle('Página 2 de 2')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Mais opções' }));
  fireEvent.change(screen.getByLabelText('Papel'), { target: { value: 'quadriculado' } });
  expect(stored()[0].pages[1].paper).toBe('quadriculado');
  fireEvent.click(screen.getByRole('button', { name: 'Voltar aos cadernos' }));
  const list = screen.getByRole('list', { name: 'Seus cadernos' });
  expect(within(list).getByRole('button', { name: 'Abrir Física' })).toBeTruthy();
  expect(within(list).getByText(/2 páginas/)).toBeTruthy();
});

it('o diálogo escolhe modelo de papel, cor da folha e caderno sem capa', () => {
  render(<Cadernos />);
  openNew();
  const dialog = screen.getByRole('dialog', { name: 'Novo caderno' });
  fireEvent.click(within(dialog).getByLabelText('Jurídico'));
  fireEvent.click(within(dialog).getByLabelText('Escuro'));
  fireEvent.click(within(dialog).getByRole('switch'));
  fireEvent.change(within(dialog).getByLabelText('Título'), { target: { value: 'Direito Civil' } });
  fireEvent.click(within(dialog).getByRole('button', { name: 'Criar e abrir' }));
  const nb = stored()[0];
  expect(nb).toMatchObject({ title: 'Direito Civil', paper: 'juridico', tone: 'escuro', hasCover: false });
  expect(nb.pages[0]).toMatchObject({ paper: 'juridico', tone: 'escuro' });
});

it('nota rápida abre direto numa folha, sem formulário', () => {
  render(<Cadernos />);
  fireEvent.click(screen.getByRole('button', { name: 'Novo' }));
  fireEvent.click(screen.getByRole('menuitem', { name: /Nota rápida/ }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByRole('img', { name: /Página 1 de Nota rápida/ })).toBeTruthy();
});

it('importa um PDF como caderno, uma folha por página, com a imagem por baixo da tinta', async () => {
  const { container } = render(<Cadernos />);
  fireEvent.click(screen.getByRole('button', { name: 'Novo' }));
  const input = screen.getByLabelText('Escolher PDF') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [new File(['%PDF'], 'Lista de Genética.pdf', { type: 'application/pdf' })] } });
  await waitFor(() => expect(screen.getByRole('img', { name: /Página 1 de Lista de Genética/ })).toBeTruthy());
  const nb = stored()[0];
  expect(nb.pages).toHaveLength(2);
  expect(nb.pages.every((p) => /^as_/.test(p.background ?? ''))).toBe(true);
  // O conteúdo da imagem não vai para o localStorage, só a referência.
  expect(localStorage.getItem(`${NOTEBOOKS_KEY}:local`)).not.toContain('base64');
  await waitFor(() => expect(container.querySelector('.cadernos-sheet image, svg[role="img"] image')).toBeTruthy());
});

it('insere imagem, move com o laço e apaga', async () => {
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.change(screen.getByLabelText('Escolher imagem'), { target: { files: [new File(['x'], 'lousa.jpg', { type: 'image/jpeg' })] } });
  await waitFor(() => expect(stored()[0].pages[0].images).toHaveLength(1));
  const before = stored()[0].pages[0].images[0];
  expect(before.w).toBeLessThanOrEqual(820 * 0.7);
  const page = screen.getByRole('img', { name: /Página 1/ });
  draw(page, [[before.x + 20, before.y + 20], [before.x + 70, before.y + 60]]);
  const after = stored()[0].pages[0].images[0];
  expect([after.x - before.x, after.y - before.y]).toEqual([50, 40]);
  fireEvent.click(screen.getByRole('button', { name: 'Apagar imagem' }));
  expect(stored()[0].pages[0].images).toHaveLength(0);
  fireEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
  expect(stored()[0].pages[0].images).toHaveLength(1);
});

it('o que se escreve enquanto a imagem é preparada não se perde na inserção', async () => {
  let finish: (v: { data: string; w: number; h: number }) => void = () => {};
  vi.mocked(imageFileToAsset).mockImplementationOnce(() => new Promise((r) => { finish = r; }));
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.change(screen.getByLabelText('Escolher imagem'), { target: { files: [new File(['x'], 'lousa.jpg', { type: 'image/jpeg' })] } });
  await waitFor(() => expect(screen.getByRole('status')).toBeTruthy());
  draw(screen.getByRole('img', { name: /Página 1/ }), [[100, 100], [150, 120], [200, 140]]);
  expect(stored()[0].pages[0].strokes).toHaveLength(1);
  finish({ data: 'data:image/webp;base64,AAAA', w: 1600, h: 900 });
  await waitFor(() => expect(stored()[0].pages[0].images).toHaveLength(1));
  expect(stored()[0].pages[0].strokes).toHaveLength(1);
});

it('depois da caneta, o dedo deixa de riscar sem precisar ligar "Só caneta"', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  const page = screen.getByRole('img', { name: /Página 1/ });
  draw(page, [[100, 100], [200, 200]], 'touch');
  expect(screen.getByRole('img', { name: /1 traços/ })).toBeTruthy();
  draw(page, [[100, 300], [200, 400]], 'pen');
  draw(page, [[300, 300], [400, 400]], 'touch');
  expect(screen.getByRole('img', { name: /2 traços/ })).toBeTruthy();
});

it('a ponta escolhida na caixa de canetas fica gravada no traço', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.click((fireEvent.click(screen.getByRole('button', { name: 'Mais ferramentas' })), screen.getByRole('button', { name: 'Caixa de canetas' })));
  fireEvent.click(screen.getByRole('button', { name: 'Usar Linha dupla' }));
  draw(screen.getByRole('img', { name: /Página 1/ }), [[100, 100], [200, 200]]);
  expect(stored()[0].pages[0].strokes[0].style).toBe('double');
});

it('com a caixa de canetas aberta, Ctrl+Z não mexe na página por trás', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  draw(screen.getByRole('img', { name: /Página 1/ }), [[100, 100], [200, 200]]);
  fireEvent.click((fireEvent.click(screen.getByRole('button', { name: 'Mais ferramentas' })), screen.getByRole('button', { name: 'Caixa de canetas' })));
  expect(screen.getByRole('dialog', { name: 'Caixa de canetas' }).contains(document.activeElement)).toBe(true);
  fireEvent.keyDown(window, { key: 'z', ctrlKey: true });
  expect(stored()[0].pages[0].strokes).toHaveLength(1);
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('pinça de dois dedos amplia a folha sem riscar', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Zoom' } });
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  const page = screen.getByRole('img', { name: /Página 1 de Zoom/ });
  fireEvent.pointerDown(page, { pointerId: 11, pointerType: 'touch', clientX: 100, clientY: 100, width: 10, height: 10 });
  fireEvent.pointerDown(page, { pointerId: 12, pointerType: 'touch', clientX: 200, clientY: 100, width: 10, height: 10 });
  fireEvent.pointerMove(page, { pointerId: 12, pointerType: 'touch', clientX: 300, clientY: 100 });
  fireEvent.pointerUp(page, { pointerId: 12, pointerType: 'touch' });
  fireEvent.pointerUp(page, { pointerId: 11, pointerType: 'touch' });
  expect(screen.getByRole('img', { name: /0 traços/ })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Mais opções' }));
  expect(screen.getByText('200%')).toBeTruthy();
});

it('o lugar das ferramentas fica gravado no aparelho', () => {
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.click(screen.getByRole('button', { name: 'Mais opções' }));
  fireEvent.change(screen.getByLabelText('Lugar das ferramentas'), { target: { value: 'left' } });
  expect(JSON.parse(localStorage.getItem('crivo-dock-v1') ?? '{}').pos).toBe('left');
  expect(document.querySelector('.cad-dock-wrap.dock-left')).toBeTruthy();
});

it('ferramentas flutuantes gravadas fora da tela voltam para dentro', () => {
  localStorage.setItem('crivo-dock-v1', JSON.stringify({ pos: 'float', x: 5000, y: 5000 }));
  render(<Cadernos />);
  openNew();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  const wrap = document.querySelector('.cad-dock-wrap.dock-float') as HTMLElement;
  expect(parseFloat(wrap.style.left)).toBeLessThanOrEqual(window.innerWidth - 120);
  expect(parseFloat(wrap.style.top)).toBeLessThanOrEqual(window.innerHeight - 80);
});
