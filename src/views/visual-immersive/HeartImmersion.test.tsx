import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MOMENTS, sampleCycle } from './cardiacCycle';
import HeartImmersion from './HeartImmersion';
import {
  boneGroupWeight,
  classifyHeartBone,
  computeHeartFitDistance,
  GLB_POSE_TIMES,
  HEART_POINTS,
} from './heartModel3d';

describe('coração 3D: sincronismo valvular e enquadramento', () => {
  it('mapeia cada osso da malha ao grupo funcional correto e evita inversão das valvas AV', () => {
    expect(classifyHeartBone('left_mitral_valve_jnt.15_15')).toBe('av');
    expect(classifyHeartBone('right_tricuspid_valve_jnt.24_24')).toBe('av');
    expect(classifyHeartBone('right_pulmonary_valve_jnt.9_9')).toBe('outlet');
    expect(classifyHeartBone('aortic_valve_02_jnt.17_17')).toBe('outlet');
    expect(classifyHeartBone('left_atrium_jnt.13_13')).toBe('atrial');
    expect(classifyHeartBone('cardiac_muscle_jnt.7_7')).toBe('ventricular');
    expect(classifyHeartBone('heart_jnt.5_5')).toBeNull();

    // No GLB original, t = 0 tem AV abertas e semilunares fechadas;
    // t = 0,200 fecha AV e t = 0,267 abre semilunares.
    expect(GLB_POSE_TIMES.av).toEqual({ zero: .2, one: 0 });
    expect(GLB_POSE_TIMES.outlet).toEqual({ zero: 0, one: .267 });
    expect(GLB_POSE_TIMES.atrial).toEqual({ zero: .133, one: 0 });
    expect(GLB_POSE_TIMES.ventricular).toEqual({ zero: 0, one: .133 });
  });

  it('alterna valvas AV e semilunares nas quatro fases do ciclo cardíaco', () => {
    const [filling, contraction, ejection, relaxation] = MOMENTS.map(({ sample }) => sampleCycle(sample));
    expect(boneGroupWeight('av', filling)).toBe(1);
    expect(boneGroupWeight('outlet', filling)).toBe(0);
    expect(boneGroupWeight('av', contraction)).toBe(0);
    expect(boneGroupWeight('outlet', contraction)).toBe(0);
    expect(boneGroupWeight('av', ejection)).toBe(0);
    expect(boneGroupWeight('outlet', ejection)).toBe(1);
    expect(boneGroupWeight('av', relaxation)).toBe(0);
    expect(boneGroupWeight('outlet', relaxation)).toBe(0);
  });

  it('recua a câmera quando o palco aberto fica mais estreito ou mais baixo para não cortar o coração', () => {
    const desktop = computeHeartFitDistance(820, 860, { x: 260, y: 110, width: 470, height: 420 });
    const narrow = computeHeartFitDistance(360, 820, { x: 16, y: 170, width: 328, height: 260 });
    expect(desktop).toBeGreaterThan(1.5);
    expect(narrow).toBeGreaterThan(desktop);
  });

  it('expõe pontos 3D para todas as quatro câmaras, quatro valvas e grandes vasos', () => {
    for (const key of [
      'Átrio direito',
      'Ventrículo direito',
      'Átrio esquerdo',
      'Ventrículo esquerdo',
      'Tricúspide',
      'Mitral',
      'Pulmonar',
      'Aórtica',
      'Cordas tendíneas',
      'Tronco pulmonar',
      'Arco da aorta',
      'Miocárdio',
    ] as const) {
      expect(HEART_POINTS[key]).toHaveLength(3);
    }
  });
});

describe('HeartImmersion: interface e inspeção', () => {
  it('permite percorrer as cinco etapas, inspecionar as quatro valvas e voltar à vista geral', () => {
    render(<HeartImmersion />);
    expect(screen.getByText('AV abertas · Semilunares fechadas')).toBeInTheDocument();

    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    fireEvent.click(steps.getByRole('button', { name: /Valvas/i }));

    const valveGroup = screen.getByRole('group', { name: 'Valvas e cordas tendíneas' });
    for (const label of ['Tricúspide', 'Mitral', 'Pulmonar', 'Aórtica', 'Cordas tendíneas']) {
      expect(within(valveGroup).getByRole('button', { name: label })).toBeInTheDocument();
    }

    fireEvent.click(within(valveGroup).getByRole('button', { name: 'Pulmonar' }));
    expect(screen.getByText(/Valva semilunar de saída do ventrículo direito/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Voltar à vista geral' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Voltar à vista geral' }));
    expect(screen.queryByRole('button', { name: 'Voltar à vista geral' })).not.toBeInTheDocument();

    fireEvent.click(steps.getByRole('button', { name: /Capilares/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Área 4×' }));
    expect(screen.getByText('2×')).toBeInTheDocument();
  });
});
