import React, { useEffect, useRef, useState } from 'react';
import {
  PHYSICS_THERMO_CHAPTERS,
  type PhysicsF36Spec,
  type PhysicsThermoKey,
} from './physicsThermoChapters';
import { makePhysicsThermoPainter } from './physicsThermoModels';
import {
  PHYSICS_WAVES_QUANTUM_CHAPTERS,
  type PhysicsWavesQuantumKey,
} from './physicsWavesQuantumChapters';
import { makePhysicsWavesQuantumPainter } from './physicsWavesQuantumModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

export type PhysicsF36Key = PhysicsThermoKey | PhysicsWavesQuantumKey;

const ALL_F36_SPECS: Record<PhysicsF36Key, PhysicsF36Spec> = {
  ...PHYSICS_THERMO_CHAPTERS,
  ...PHYSICS_WAVES_QUANTUM_CHAPTERS,
};

function isThermoKey(key: PhysicsF36Key): key is PhysicsThermoKey {
  return key in PHYSICS_THERMO_CHAPTERS;
}

/**
 * Componente imersivo 3D reutilizável para os 14 capítulos dos Blocos F3 e F6 de Física
 * (Termologia, Gases, Termodinâmica, Carnot, Ondulatória Complementar e Física Quântica).
 */
export default function PhysicsThermoQuantumImmersion({
  kind,
  temaInicial,
}: {
  kind: PhysicsF36Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = ALL_F36_SPECS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'fisica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const thermoPainter = useRef<ReturnType<typeof makePhysicsThermoPainter> | null>(null);
  const wqPainter = useRef<ReturnType<typeof makePhysicsWavesQuantumPainter> | null>(null);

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
    camera: { rotation: -0.24, tilt: -0.26, tiltLimit: 0.65 },
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const current = live.current;
      if (isThermoKey(current.kind)) {
        if (!thermoPainter.current) thermoPainter.current = makePhysicsThermoPainter();
        thermoPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!wqPainter.current) wqPainter.current = makePhysicsWavesQuantumPainter();
        wqPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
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
