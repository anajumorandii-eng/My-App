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

it('recolher o texto deixa a cena livre e mantém o título', () => {
  render(<NarrativaImmersion narrativa={guerraFria} />);
  const texto = () => document.querySelector('.nv-texto');
  expect(texto()).toBeTruthy(); fireEvent.click(screen.getByRole('button', { name: 'Recolher o texto' }));
  expect(texto()).toBeNull(); expect(document.querySelector('.nv-cabeca h2')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Abrir o texto' })); expect(texto()).toBeTruthy();
});

it('Esc fecha o menu antes de sair da tela inteira', () => {
  render(<NarrativaImmersion narrativa={guerraFria} />);
  fireEvent.click(screen.getByRole('button', { name: 'Entrar na cena em tela inteira' }));
  fireEvent.click(screen.getByRole('button', { name: 'Mais opções da cena' }));
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('group', { name: 'Opções da cena' })).toBeNull(); expect(screen.getByRole('button', { name: 'Sair da tela inteira' })).toBeTruthy();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Entrar na cena em tela inteira' })).toBeTruthy();
});

it('no celular o texto começa curto, a seta abre inteiro e a narração não corta', () => {
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('620px'), addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  try {
    render(<NarrativaImmersion narrativa={guerraFria} />);
    const curta = () => document.querySelector('.nv-fala')?.hasAttribute('data-curta');
    expect(curta()).toBe(true); expect(document.querySelector('.nv-texto')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Abrir o texto' })); expect(curta()).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Recolher o texto' })); expect(curta()).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Contar a história' })); expect(curta()).toBe(false);
  } finally { vi.unstubAllGlobals(); }
});
