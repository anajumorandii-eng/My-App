import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const irPara = vi.fn(), focar = vi.fn(), destruir = vi.fn();
let falha = false;
vi.mock('./palco', () => ({ criarPalco: () => { if (falha) throw new Error('sem WebGL'); return { irPara, destruir, configurar: vi.fn(), girar: vi.fn(), focar, aproximar: vi.fn() }; } }));
import { NarrativaImmersion, tempoDeLeitura } from './NarrativaImmersion';
import { guerraFria } from './narrativas/mundoContemporaneo';

beforeEach(() => { falha = false; vi.useFakeTimers(); irPara.mockClear(); destruir.mockClear(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });
const atual = () => document.querySelector('.nv-linha [aria-current=step] span')?.textContent;

it('o gancho leva ao ato seguinte e a câmera vai junto', () => {
  render(<NarrativaImmersion narrativa={guerraFria} />);
  fireEvent.click(screen.getByRole('button', { name: guerraFria.atos[0].gancho }));
  expect(atual()).toBe('Muro'); expect(irPara).toHaveBeenLastCalledWith(1);
});

it('"Contar a história" passa os atos sozinha, para no último e mostra o fecho', () => {
  render(<NarrativaImmersion narrativa={guerraFria} />);
  fireEvent.click(screen.getByRole('button', { name: 'Contar a história' }));
  guerraFria.atos.forEach((a, i) => { expect(atual()).toBe(guerraFria.atos[i].trilho); act(() => { vi.advanceTimersByTime(tempoDeLeitura(a.texto) + 50); }); });
  expect(atual()).toBe('Não alinhados');
  expect(screen.getByText(guerraFria.fecho)).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Contar de novo' })).toBeTruthy();
});

it('sem WebGL a história continua inteira no texto', () => {
  falha = true; vi.spyOn(console, 'warn').mockImplementation(() => {});
  render(<NarrativaImmersion narrativa={guerraFria} />);
  expect(screen.getByRole('status').textContent).toContain('não abriu a cena em 3D');
  fireEvent.click(screen.getByRole('button', { name: /Mísseis/ }));
  expect(atual()).toBe('Mísseis');
});

it('desmonta o palco ao sair do capítulo', () => {
  render(<NarrativaImmersion narrativa={guerraFria} />).unmount();
  expect(destruir).toHaveBeenCalledOnce();
});
