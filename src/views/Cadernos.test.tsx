import { beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import Cadernos from './Cadernos';
import { NOTEBOOKS_KEY } from '../hooks/useNotebooks';
import { parseNotebooks } from '../lib/notebooks';

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: null }) }));
vi.mock('../lib/firestore', () => ({ db: {} }));

const stored = () => parseNotebooks(JSON.parse(localStorage.getItem(`${NOTEBOOKS_KEY}:local`) ?? '[]'));

beforeEach(() => {
  localStorage.clear();
  // jsdom não faz layout: a folha precisa de um tamanho para converter o
  // ponteiro em coordenada de página.
  vi.spyOn(SVGElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 820, height: 1160, right: 820, bottom: 1160, x: 0, y: 0, toJSON: () => ({}) } as DOMRect);
});

function draw(svg: Element, points: [number, number][], pointerType = 'mouse') {
  const [first, ...rest] = points;
  fireEvent.pointerDown(svg, { pointerId: 1, pointerType, button: 0, clientX: first[0], clientY: first[1] });
  for (const [x, y] of rest) fireEvent.pointerMove(svg, { pointerId: 1, pointerType, clientX: x, clientY: y });
  fireEvent.pointerUp(svg, { pointerId: 1, pointerType });
}

it('cria um caderno, escreve, apaga com a borracha, desfaz e guarda no aparelho', () => {
  render(<Cadernos />);
  expect(screen.getByText(/ainda não tem cadernos/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /Novo caderno/ }));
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
  fireEvent.click(screen.getByRole('button', { name: /Novo caderno/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.click(screen.getByLabelText('Só caneta'));
  const page = screen.getByRole('img', { name: /Página 1/ });
  draw(page, [[100, 100], [200, 200]], 'touch');
  expect(screen.getByRole('img', { name: /0 traços/ })).toBeTruthy();
  draw(page, [[100, 100], [200, 200]], 'pen');
  expect(screen.getByRole('img', { name: /1 traços/ })).toBeTruthy();
});

it('adiciona página, troca o papel e volta à biblioteca com o caderno listado', () => {
  render(<Cadernos />);
  fireEvent.click(screen.getByRole('button', { name: /Novo caderno/ }));
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Física' } });
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  fireEvent.click(screen.getByRole('button', { name: /Página$/ }));
  expect(screen.getByText('Página 2 de 2')).toBeTruthy();
  fireEvent.change(screen.getByLabelText('Papel'), { target: { value: 'quadriculado' } });
  expect(stored()[0].pages[1].paper).toBe('quadriculado');
  fireEvent.click(screen.getByRole('button', { name: /Cadernos/ }));
  const list = screen.getByRole('list', { name: 'Seus cadernos' });
  expect(within(list).getByRole('button', { name: 'Abrir Física' })).toBeTruthy();
  expect(within(list).getByText(/2 páginas/)).toBeTruthy();
});
