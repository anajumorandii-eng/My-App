import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnatomyImmersion } from './AnatomyImmersion';
import { hasAnatomyImmersion, immersiveSceneFor } from './registry';
import { respiratoryAnatomy } from './respiratoryAnatomy';

describe('visuais de anatomia humana', () => {
  it('registra a cena anatômica no capítulo exato', () => {
    const id = 'summary-biologia-fisiologia-da-respiracao';
    expect(hasAnatomyImmersion(id)).toBe(true);
    expect(immersiveSceneFor(id)).not.toBeNull();
    expect(hasAnatomyImmersion('summary-biologia-bioenergetica-fermentacao-e-respiracao')).toBe(false);
    expect(hasAnatomyImmersion('summary-fisica-ondulatoria-som-e-suas-propriedades')).toBe(false);
    expect(hasAnatomyImmersion('summary-biologia-coracao-e-vasos-sanguineos')).toBe(false);
  });

  it('identifica a ampliação do alvéolo e a etapa aberta', () => {
    render(<AnatomyImmersion chapter={respiratoryAnatomy} />);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    const expiration = steps.getByRole('button', { name: /Expiração/ });
    fireEvent.click(expiration);
    expect(expiration).toHaveAttribute('aria-current', 'step');
    fireEvent.click(screen.getByRole('button', { name: 'Ampliar o alvéolo' }));
    expect(expiration).not.toHaveAttribute('aria-current');
    expect(steps.getByRole('button', { name: /Alvéolo/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('button', { name: 'Aproximar alvéolo' })).toBeInTheDocument();
  });

  it('mantém a leitura do gradiente ao alternar entre o tórax e o alvéolo', () => {
    render(<AnatomyImmersion chapter={respiratoryAnatomy} />);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    fireEvent.click(steps.getByRole('button', { name: /Gradiente/ }));
    const input = screen.getByRole('slider', { name: /PO₂ do alvéolo/ });
    expect(input).toHaveValue('100');
    fireEvent.change(input, { target: { value: '40' } });
    expect(input).toHaveAttribute('aria-valuetext', '40 mmHg');
    expect(screen.getByText('0', { exact: true })).toBeInTheDocument();
    fireEvent.click(steps.getByRole('button', { name: /Ventilação/ }));
    expect(screen.getByRole('img')).toHaveAccessibleName(/Pulmões inteiros/);
    fireEvent.click(steps.getByRole('button', { name: /Gradiente/ }));
    expect(screen.getByRole('slider')).toHaveValue('40');
  });
});
