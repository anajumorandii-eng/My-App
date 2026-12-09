import React, { useEffect, useRef, useState } from 'react';
import {
  MECHANICS_MOMENTUM_CHAPTERS,
  type MechanicsF2Spec,
  type MechanicsMomentumKey,
} from './mechanicsMomentumChapters';
import { makeMechanicsMomentumPainter } from './mechanicsMomentumModels';
import {
  MECHANICS_ENERGY_CHAPTERS,
  type MechanicsEnergyKey,
} from './mechanicsEnergyChapters';
import { makeMechanicsEnergyPainter } from './mechanicsEnergyModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

export type MechanicsF2Key = MechanicsMomentumKey | MechanicsEnergyKey;

const ALL_F2_SPECS: Record<MechanicsF2Key, MechanicsF2Spec> = {
  ...MECHANICS_MOMENTUM_CHAPTERS,
  ...MECHANICS_ENERGY_CHAPTERS,
};

function isMomentumKey(key: MechanicsF2Key): key is MechanicsMomentumKey {
  return key in MECHANICS_MOMENTUM_CHAPTERS;
}

/**
 * Componente imersivo 3D reutilizável para os 11 capítulos de Impulso, Conservação de Q,
 * Colisões, Trabalho, Energia, Potência, Usinas, Massa-Energia e Estática (Bloco F2).
 */
export default function PhysicsMechanicsF2Immersion({
  kind,
  temaInicial,
}: {
  kind: MechanicsF2Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = ALL_F2_SPECS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'fisica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const momentumPainter = useRef<ReturnType<typeof makeMechanicsMomentumPainter> | null>(null);
  const energyPainter = useRef<ReturnType<typeof makeMechanicsEnergyPainter> | null>(null);

  const fase = state.phase;
  useEffect(() => {
    if (fase !== spec.phases.length - 1) setScenario('primary');
  }, [fase, spec.phases.length]);

  const isAlt = fase === spec.phases.length - 1 && scenario === 'alternate';
  const live = useRef({ kind, phase: fase, scenario });
  live.current.kind = kind;
  live.current.phase = fase;
  live.current.scenario = scenario;

  const refs = useImmersiveCanvas({
    state,
    variant: `${kind}:${fase}:${scenario}`,
    camera: { rotation: -0.22, tilt: -0.28, tiltLimit: 0.65 },
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const current = live.current;
      if (isMomentumKey(current.kind)) {
        if (!momentumPainter.current) momentumPainter.current = makeMechanicsMomentumPainter();
        momentumPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!energyPainter.current) energyPainter.current = makeMechanicsEnergyPainter();
        energyPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      }
    },
  });

  return (
    <ImmersiveShell
      state={state}
      phases={spec.phases}
      refs={{ ...refs, hotspot }}
      sectionLabel={spec.sectionLabel}
      canvasLabel={isAlt ? spec.canvasDescription.alternate : spec.canvasDescription.primary}
      eyebrow={spec.eyebrow}
      indicator={spec.indicator}
      watermark={spec.watermark}
      objeto={spec.objeto}
      reading={isAlt ? spec.alternate.reading : undefined}
      label={isAlt ? spec.alternate.label : undefined}
      text={isAlt ? spec.alternate.text : undefined}
      detailText={isAlt ? spec.alternate.detail : undefined}
      hotspotHint={fase === spec.phases.length - 1 ? 'Compare os cenários' : 'Toque para explorar'}
      footNote={spec.footNote}
    >
      {fase === spec.phases.length - 1 && (
        <div className="cr-compare" role="group" aria-label={spec.compareLabel}>
          <button
            type="button"
            className="cr-choice"
            aria-pressed={scenario === 'primary'}
            onClick={() => setScenario('primary')}
          >
            {spec.primaryButton}
          </button>
          <button
            type="button"
            className="cr-choice"
            aria-pressed={scenario === 'alternate'}
            onClick={() => setScenario('alternate')}
          >
            {spec.alternateButton}
          </button>
        </div>
      )}
    </ImmersiveShell>
  );
}
