import React, { useEffect, useRef, useState } from 'react';
import { makeChemistryPainter } from './chemistry3d';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import {
  ORGANIC_FOUNDATIONS_CHAPTERS,
  type OrganicChapterSpec,
  type OrganicFoundationsKey,
} from './organicFoundationsChapters';
import { organicFoundationSceneAt } from './organicFoundationsModels';
import {
  ORGANIC_REACTIONS_B_CHAPTERS,
  type OrganicReactionsBKey,
} from './organicReactionsBChapters';
import { organicReactionsBSceneAt } from './organicReactionsBModels';
import type { ReactionScenarioSlot } from './organicReactionModels';
import { measureVolumetricStage } from './physics3d';

export type OrganicFullKey = OrganicFoundationsKey | OrganicReactionsBKey;

function isFoundationsKey(kind: OrganicFullKey): kind is OrganicFoundationsKey {
  return Object.hasOwn(ORGANIC_FOUNDATIONS_CHAPTERS, kind);
}

function specFor(kind: OrganicFullKey): OrganicChapterSpec {
  return isFoundationsKey(kind)
    ? ORGANIC_FOUNDATIONS_CHAPTERS[kind]
    : ORGANIC_REACTIONS_B_CHAPTERS[kind];
}

export function organicFullSceneAt(
  kind: OrganicFullKey,
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
) {
  return isFoundationsKey(kind)
    ? organicFoundationSceneAt(kind, phase, scenario, elapsed, still, tema)
    : organicReactionsBSceneAt(kind, phase, scenario, elapsed, still, tema);
}

/**
 * Componente imersivo 3D reutilizável para os 10 capítulos que fecham 100% do
 * Bloco Q3 de Química Orgânica (Fundamentos, Funções, Isomeria, Combustíveis,
 * Interpretação de Reações, Álcoois, Transesterificação e Acidez/pKa).
 */
export default function ChemistryOrganicImmersion({
  kind,
  temaInicial,
}: {
  kind: OrganicFullKey;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = specFor(kind);
  const state = useImmersiveState(spec.phases, temaInicial, 'quimica');
  const [scenario, setScenario] = useState<ReactionScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const painter = useRef<ReturnType<typeof makeChemistryPainter> | null>(null);
  if (!painter.current) painter.current = makeChemistryPainter();
  const clockRef = useRef({ phaseStart: 0 });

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
    camera: { rotation: 0.22, tilt: 0.16, tiltLimit: 0.72 },
    draw: frame => {
      if (frame.changed) clockRef.current.phaseStart = frame.elapsed;
      const localElapsed = Math.max(0, frame.elapsed - clockRef.current.phaseStart);
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const snapshot = organicFullSceneAt(
        live.current.kind,
        live.current.phase,
        live.current.scenario,
        localElapsed,
        frame.still,
        frame.tema,
      );
      painter.current!(frame, snapshot, stage, hotspot.current);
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
      indicator="Exploração molecular 3D"
      watermark={spec.watermark}
      objeto="molécula"
      reading={isAlt ? spec.alternate.reading : undefined}
      label={isAlt ? spec.alternate.label : undefined}
      text={isAlt ? spec.alternate.text : undefined}
      detailText={isAlt ? spec.alternate.detail : undefined}
      hotspotHint={fase === spec.phases.length - 1 ? 'Compare as estruturas' : 'Toque para explorar'}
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
