import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MembraneImmersion from './MembraneImmersion';
import { immersiveSceneFor } from './registry';

describe('transporte pela membrana', () => {
  it('monta apenas no capítulo de Membranas Celulares', () => {
    expect(immersiveSceneFor('summary-biologia-membranas-celulares')).not.toBeNull();
    expect(immersiveSceneFor('summary-biologia-citoplasma-i')).toBeNull();
  });

  it('explica a previsão incorreta e compara a mesma bomba com e sem ATP', () => {
    render(<MembraneImmersion />);
    fireEvent.click(screen.getByRole('button', { name: 'Na⁺' }));
    expect(screen.getByRole('status')).toHaveTextContent(/O₂ é pequeno e apolar/);
    const steps = screen.getByRole('navigation', { name: 'Etapas da experiência' });
    fireEvent.click(within(steps).getByRole('button', { name: /ATP$/ }));
    expect(screen.getByRole('img')).toHaveAccessibleName(/três íons sódio e importa dois íons potássio/);
    fireEvent.click(screen.getByRole('button', { name: 'Sem ATP' }));
    expect(screen.getByRole('button', { name: 'Sem ATP' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('img')).toHaveAccessibleName(/gradientes iniciais continuam presentes/);
    fireEvent.click(screen.getByRole('button', { name: 'Com ATP' }));
    expect(screen.getByRole('img')).toHaveAccessibleName(/três íons sódio/);
  });
});
