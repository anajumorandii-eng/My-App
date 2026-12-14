import React, { useEffect, useRef, useState } from 'react';
import { DYNAMICS_CHAPTERS, type DynamicsChapterKey } from './dynamicsChapters';
import { makeDynamicsPainter, type DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

/**
 * Componente imersivo 3D reutilizável para cenas de Dinâmica e Leis de Newton
 * (Lote F1a de Física), compartilhando o motor volumétrico `physics3d.ts`.
 */
export default function PhysicsDynamicsImmersion({
  kind,
  temaInicial,
}: {
  kind: DynamicsChapterKey;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = DYNAMICS_CHAPTERS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'fisica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const painter = useRef<ReturnType<typeof makeDynamicsPainter> | null>(null);
  if (!painter.current) painter.current = makeDynamicsPainter();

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
    // tilt negativo olha de cima para baixo sobre bancada, blocos, molas e elevador 3D.
    camera: { rotation: -0.26, tilt: -0.28, tiltLimit: 0.62 },
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      painter.current!(frame, live.current.kind, live.current.phase, live.current.scenario, stage, hotspot.current);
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
