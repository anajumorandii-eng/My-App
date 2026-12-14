import React, { useEffect, useRef, useState } from 'react';
import { makeChemistryElectroPainter } from './chemistryElectroModels';
import { makeChemistryEquilibriumPainter } from './chemistryEquilibriumModels';
import {
  CHEMISTRY_ELECTRO_CHAPTERS, CHEMISTRY_Q5_CHAPTERS,
  type ChemistryElectroKey, type ChemistryQ5Key,
} from './chemistryQ5Chapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

export type { ChemistryQ5Key } from './chemistryQ5Chapters';

function isElectroKey(key: ChemistryQ5Key): key is ChemistryElectroKey {
  return key in CHEMISTRY_ELECTRO_CHAPTERS;
}

/**
 * Componente imersivo 3D dos oito capítulos do Bloco Q5 de Química: quatro de
 * eletroquímica (pilhas, Daniell, eletrólise, Faraday) e quatro de equilíbrio
 * (Le Chatelier, iônicos I e II, acidificação). Cada metade tem seu pintor, criado
 * só quando a primeira cena daquela metade aparece.
 */
export default function ChemistryQ5Immersion({
  kind,
  temaInicial,
}: {
  kind: ChemistryQ5Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = CHEMISTRY_Q5_CHAPTERS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'quimica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const electroPainter = useRef<ReturnType<typeof makeChemistryElectroPainter> | null>(null);
  const equilibriumPainter = useRef<ReturnType<typeof makeChemistryEquilibriumPainter> | null>(null);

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
      if (isElectroKey(current.kind)) {
        if (!electroPainter.current) electroPainter.current = makeChemistryElectroPainter();
        electroPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!equilibriumPainter.current) equilibriumPainter.current = makeChemistryEquilibriumPainter();
        equilibriumPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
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
