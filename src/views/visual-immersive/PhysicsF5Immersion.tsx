import React, { useEffect, useRef, useState } from 'react';
import type { ChemistryQ14Spec } from './chemistryStructureChapters';
import { PHYSICS_MAGNETISM_CHAPTERS, type PhysicsMagnetismKey } from './physicsMagnetismChapters';
import { makePhysicsMagnetismPainter } from './physicsMagnetismModels';
import { PHYSICS_OPTICS_CHAPTERS, type PhysicsOpticsKey } from './physicsOpticsChapters';
import { makePhysicsOpticsPainter } from './physicsOpticsModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

export type PhysicsF5Key = PhysicsMagnetismKey | PhysicsOpticsKey;

export const PHYSICS_F5_CHAPTERS: Record<PhysicsF5Key, ChemistryQ14Spec> = {
  ...PHYSICS_MAGNETISM_CHAPTERS,
  ...PHYSICS_OPTICS_CHAPTERS,
};

function isMagnetismKey(key: PhysicsF5Key): key is PhysicsMagnetismKey {
  return key in PHYSICS_MAGNETISM_CHAPTERS;
}

/**
 * Componente imersivo 3D dos 14 capítulos do Bloco F5 de Física: cinco de
 * eletromagnetismo e nove de óptica geométrica, lentes e visão. Cada metade tem
 * seu pintor, criado só quando a primeira cena daquela metade aparece.
 */
export default function PhysicsF5Immersion({
  kind,
  temaInicial,
}: {
  kind: PhysicsF5Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = PHYSICS_F5_CHAPTERS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'fisica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const magnetismPainter = useRef<ReturnType<typeof makePhysicsMagnetismPainter> | null>(null);
  const opticsPainter = useRef<ReturnType<typeof makePhysicsOpticsPainter> | null>(null);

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
    // Campos e forças magnéticas apontam muito ao longo de z: com a câmera quase
    // frontal das outras cenas, esses vetores somem em escorço. A óptica fica no
    // plano xy e pede a vista mais frontal.
    camera: isMagnetismKey(kind) ? { rotation: -0.62, tilt: -0.3, tiltLimit: 0.65 } : { rotation: -0.3, tilt: -0.22, tiltLimit: 0.65 },
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const current = live.current;
      if (isMagnetismKey(current.kind)) {
        if (!magnetismPainter.current) magnetismPainter.current = makePhysicsMagnetismPainter();
        magnetismPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!opticsPainter.current) opticsPainter.current = makePhysicsOpticsPainter();
        opticsPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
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
