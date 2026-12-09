import React, { useEffect, useRef, useState } from 'react';
import type { ChemistryQ14Spec } from './chemistryStructureChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';
import {
  PHYSICS_ELECTRODYNAMICS_CHAPTERS,
  type PhysicsElectrodynamicsKey,
} from './physicsElectrodynamicsChapters';
import { makePhysicsElectrodynamicsPainter } from './physicsElectrodynamicsModels';
import {
  PHYSICS_ELECTROSTATICS_CHAPTERS,
  type PhysicsElectrostaticsKey,
} from './physicsElectrostaticsChapters';
import { makePhysicsElectrostaticsPainter } from './physicsElectrostaticsModels';

export type PhysicsF4Key = PhysicsElectrostaticsKey | PhysicsElectrodynamicsKey;

const ALL_F4_SPECS: Record<PhysicsF4Key, ChemistryQ14Spec> = {
  ...PHYSICS_ELECTROSTATICS_CHAPTERS,
  ...PHYSICS_ELECTRODYNAMICS_CHAPTERS,
};

function isElectrostaticsKey(key: PhysicsF4Key): key is PhysicsElectrostaticsKey {
  return key in PHYSICS_ELECTROSTATICS_CHAPTERS;
}

/**
 * Componente imersivo 3D reutilizável para todos os 16 capítulos do Bloco F4 de Física:
 * Eletrostática (Eletrização, Coulomb, Campo, Potencial, Equipotenciais, Campo Uniforme, Dinâmica)
 * e Eletrodinâmica (Corrente, Potência, Resistores, Medidores, Geradores, Receptores, Malha Única, Kirchhoff e Capacitores).
 */
export default function PhysicsElectricityImmersion({
  kind,
  temaInicial,
}: {
  kind: PhysicsF4Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = ALL_F4_SPECS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'fisica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const staticsPainter = useRef<ReturnType<typeof makePhysicsElectrostaticsPainter> | null>(null);
  const dynamicsPainter = useRef<ReturnType<typeof makePhysicsElectrodynamicsPainter> | null>(null);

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
    camera: { rotation: -0.22, tilt: -0.24, tiltLimit: 0.65 },
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const current = live.current;
      if (isElectrostaticsKey(current.kind)) {
        if (!staticsPainter.current) staticsPainter.current = makePhysicsElectrostaticsPainter();
        staticsPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!dynamicsPainter.current) dynamicsPainter.current = makePhysicsElectrodynamicsPainter();
        dynamicsPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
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
