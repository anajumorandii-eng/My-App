import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { interactiveSummaries } from '../data/interactiveSummaries';
import { buildVisualMap } from '../lib/visualStudy';
import { VisualArtifact } from './VisualArtifact';

const summary = interactiveSummaries.find(item => item.id === 'summary-biologia-biotecnologia')!;
const props = {
  summary, representation: 'instrument' as const, map: buildVisualMap(summary),
  states: {}, selectedId: null, onSelect: vi.fn(), hiddenEdgeIds: [],
  mode: 'explorar' as const, activeIndex: 0, onSelectStep: vi.fn(),
};

describe('Esquema de Biotecnologia', () => {
  it('oferece uma única passagem para a leitura sem repetir a pergunta do desafio', () => {
    const read = vi.fn();
    render(<VisualArtifact {...props} onReadStep={read} />);
    const bridge = screen.getByRole('region', { name: 'Continuar o estudo' });
    expect(within(bridge).queryByText(props.map.recallPrompt!)).not.toBeInTheDocument();
    expect(within(bridge).getAllByRole('button')).toHaveLength(1);
    fireEvent.click(within(bridge).getByRole('button', { name: 'Continuar na leitura' }));
    expect(read).toHaveBeenCalledOnce();
  });

  // A cena 3D é o fundo da página, montada por `Visual.tsx`: se voltasse para
  // dentro do esquema, o capítulo abriria duas vezes na mesma tela.
  it('mostra só o esquema, sem montar outra cena 3D dentro dele', async () => {
    const { container } = render(<VisualArtifact {...props} />);
    expect(await screen.findByRole('slider', {}, { timeout: 15_000 })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Cena 3D' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: /História em cena/ })).not.toBeInTheDocument();
    expect(container.querySelector('canvas')).toBeNull();
  }, 20_000);
});
