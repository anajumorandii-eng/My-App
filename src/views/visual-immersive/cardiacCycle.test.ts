import { describe, expect, it } from 'vitest';
import { cycleAt, MOMENTS, sampleCycle, seekCycle } from './cardiacCycle';

describe('ciclo cardíaco em corte', () => {
  it('mostra o enchimento, a contração, a ejeção e o relaxamento na ordem do batimento', () => {
    expect(MOMENTS.map(({ sample }) => sampleCycle(sample).moment.id)).toEqual([
      'filling', 'contraction', 'ejection', 'relaxation',
    ]);
    expect(sampleCycle(-.16).moment.id).toBe('relaxation');
    expect(sampleCycle(1).moment.id).toBe('filling');
  });

  it('separa as valvas de entrada e de saída e volta à forma relaxada', () => {
    const [filling, contraction, ejection, relaxation] = MOMENTS.map(({ sample }) => sampleCycle(sample));
    expect(filling.av).toBe(1);
    expect(filling.outlet).toBe(0);
    expect(contraction.av).toBe(0);
    expect(contraction.outlet).toBe(0);
    expect(ejection.av).toBe(0);
    expect(ejection.outlet).toBe(1);
    expect(relaxation.outlet).toBe(0);
    expect(ejection.ventricular).toBeGreaterThan(contraction.ventricular);
    expect(sampleCycle(.995).ventricular).toBe(0);
  });

  it('permite congelar em qualquer fase sem reiniciar o relógio da cena', () => {
    const elapsed = 12.45;
    for (const moment of MOMENTS) {
      expect(cycleAt(elapsed, seekCycle(elapsed, moment.id)).moment.id).toBe(moment.id);
    }
  });
});
