import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const configurar = vi.fn(), criado = vi.fn();
vi.mock('./palco', () => ({ criarPalco: (...a: unknown[]) => { criado(...a); return { irPara: vi.fn(), destruir: vi.fn(), configurar, girar: vi.fn(), focar: vi.fn(), aproximar: vi.fn() }; } }));
import { NarrativaImmersion } from './NarrativaImmersion';
import { guerraFria } from './narrativas/mundoContemporaneo';
import { letraDaLuz, LugarContext, useVestirLugar, type Lugar } from './lugar';
import { ACENTO, CEU, VEU } from './tinta';
import { TONS } from '../visual-mergulho/tom';
import { temLugar } from '../visual-immersive/registry';

const raiz = document.documentElement;
function Tela({ lugar, id = 'a' }: { lugar: Lugar; id?: string | null }) {
  useVestirLugar(id);
  return <LugarContext.Provider value={lugar}><NarrativaImmersion narrativa={guerraFria} /></LugarContext.Provider>;
}
const rolar = async (y: number) => { Object.defineProperty(window, 'scrollY', { value: y, configurable: true }); await act(async () => { window.dispatchEvent(new Event('scroll')); await new Promise(r => setTimeout(r, 40)); }); };

beforeEach(() => { configurar.mockClear(); criado.mockClear(); Object.defineProperty(window, 'scrollY', { value: 0, configurable: true }); });
afterEach(cleanup);

it('a cena vira o fundo da janela, fora do quadro, e o app veste a cor do ato', () => {
  const { container, unmount } = render(<Tela lugar={{ ativo: true, aoLer: vi.fn() }} />);
  expect(container.querySelector('.nv-tela')).toBeNull();
  expect(document.querySelector('.nv-camada .nv-tela')).toBe(criado.mock.calls[0][0]);
  expect(criado.mock.calls[0][3].area).toBe(container.querySelector('.nv-palco'));
  expect(raiz.hasAttribute('data-lugar')).toBe(true);
  expect(raiz.style.getPropertyValue('--lugar-veu')).toBe(VEU[guerraFria.atos[0].luz]);
  unmount();
  expect(raiz.hasAttribute('data-lugar')).toBe(false); expect(raiz.style.getPropertyValue('--lugar-veu')).toBe('');
});

it('descer para a leitura congela a cena; voltar a retoma', async () => {
  render(<Tela lugar={{ ativo: true, aoLer: vi.fn() }} />);
  await rolar(window.innerHeight);
  expect(configurar).toHaveBeenLastCalledWith(expect.objectContaining({ pausado: true })); expect(raiz.hasAttribute('data-lugar-fundo')).toBe(true);
  await rolar(0);
  expect(configurar).toHaveBeenLastCalledWith(expect.objectContaining({ pausado: false })); expect(raiz.hasAttribute('data-lugar-fundo')).toBe(false);
});

it('em Testar a cena fica atrás, sem texto nem rótulo que entregue a resposta, e não é remontada', () => {
  const { container, rerender } = render(<Tela lugar={{ ativo: true, aoLer: vi.fn() }} />);
  rerender(<Tela lugar={{ ativo: false, aoLer: vi.fn() }} />);
  expect(container.querySelector<HTMLElement>('.nv')!.hidden).toBe(true);
  expect(document.querySelector('.nv-camada')!.textContent).toBe('');
  expect(configurar).toHaveBeenLastCalledWith(expect.objectContaining({ pausado: true }));
  expect(criado).toHaveBeenCalledOnce();
});

it('entrar tira o app da frente e leva à leitura por um toque só', () => {
  const aoLer = vi.fn(); render(<Tela lugar={{ ativo: true, aoLer }} />);
  window.scrollTo = vi.fn() as never;
  fireEvent.click(screen.getByRole('button', { name: 'Entrar na cena em tela inteira' })); expect(raiz.hasAttribute('data-lugar-dentro')).toBe(true);
  fireEvent.keyDown(document, { key: 'Escape' }); expect(raiz.hasAttribute('data-lugar-dentro')).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: 'Continuar na leitura' })); expect(aoLer).toHaveBeenCalledOnce();
});

// A tela cheia é da página inteira: trocar de tela pela busca deixava o app preso nela, sem o botão de sair.
it('sair da cena por outro caminho desfaz a tela cheia', () => {
  const sair = vi.fn(async () => undefined); window.scrollTo = vi.fn() as never; Object.defineProperty(document, 'exitFullscreen', { value: sair, configurable: true }); Object.defineProperty(document, 'fullscreenElement', { value: raiz, configurable: true });
  try {
    render(<Tela lugar={{ ativo: true, aoLer: vi.fn() }} />).unmount(); expect(sair).not.toHaveBeenCalled();
    const { unmount } = render(<Tela lugar={{ ativo: true, aoLer: vi.fn() }} />); fireEvent.click(screen.getByRole('button', { name: 'Entrar na cena em tela inteira' })); expect(sair).not.toHaveBeenCalled();
    unmount(); expect(sair).toHaveBeenCalledOnce();
  } finally { Reflect.deleteProperty(document, 'exitFullscreen'); Reflect.deleteProperty(document, 'fullscreenElement'); }
});

it('só narrativa e mergulho viram a página inteira', () => {
  expect(temLugar('summary-biologia-acidos-nucleicos')).toBe(true); expect(temLugar('bio-ecologia-introducao')).toBe(true);
  expect(temLugar('atu-enso')).toBe(true); expect(temLugar('capitulo-que-nao-existe')).toBe(false);
});

const canais = (h: string) => [1, 3, 5].map(n => parseInt(h.slice(n, n + 2), 16));
const claro = (c: number[]) => { const [r, g, b] = c.map(v => { const s = v / 255; return s <= .03928 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const mistura = (a: number[], b: number[], p: number) => a.map((v, i) => v * p + b[i] * (1 - p));
it('o texto de leitura passa de 4,5:1 sobre o ponto mais claro que a cena pode ter', () => {
  // Pior caso: branco puro sob o leito da leitura (76% no mergulho, 85% nas narrativas; ver Lugar.css).
  const contraste = (veu: string, leito: number, claroDoFundo: number[]) => {
    const breu = mistura(canais(veu), [8, 7, 6], .62), f = mistura(breu, claroDoFundo, leito), t = mistura([255, 250, 240], canais(veu), .78);
    return (claro(t) + .05) / (claro(f) + .05);
  };
  for (const v of Object.values(VEU)) expect(contraste(v, .85, [255, 255, 255])).toBeGreaterThanOrEqual(4.5);
  for (const t of Object.values(TONS)) expect(contraste(t.veu, .76, canais(t.borda))).toBeGreaterThanOrEqual(4.5);
  expect(Object.keys(CEU.caderno)).toEqual(Object.keys(VEU));
  // A cor da matéria em texto pequeno, sobre os mesmos véus com um céu claro atrás.
  for (const v of Object.values(VEU)) for (const a of Object.values(ACENTO)) {
    const f = mistura(mistura(canais(v), [8, 7, 6], .62), [190, 180, 160], .85);
    expect((claro(canais(letraDaLuz(a.noite))) + .05) / (claro(f) + .05)).toBeGreaterThanOrEqual(4.5);
  }
});
