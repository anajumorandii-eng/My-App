import React, { useEffect, useRef, useState } from 'react';
import {
  CHEMISTRY_STRUCTURE_CHAPTERS,
  type ChemistryQ14Spec,
  type ChemistryStructureKey,
} from './chemistryStructureChapters';
import { makeChemistryStructurePainter } from './chemistryStructureModels';
import {
  CHEMISTRY_PHYSCHEM_CHAPTERS,
  type ChemistryPhysChemKey,
} from './chemistryPhysChemChapters';
import { makeChemistryPhysChemPainter } from './chemistryPhysChemModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

export type ChemistryQ14Key = ChemistryStructureKey | ChemistryPhysChemKey;

const ALL_Q14_SPECS: Record<ChemistryQ14Key, ChemistryQ14Spec> = {
  ...CHEMISTRY_STRUCTURE_CHAPTERS,
  ...CHEMISTRY_PHYSCHEM_CHAPTERS,
};

function isStructureKey(key: ChemistryQ14Key): key is ChemistryStructureKey {
  return key in CHEMISTRY_STRUCTURE_CHAPTERS;
}

/**
 * Componente imersivo 3D reutilizável para os 11 capítulos dos Blocos Q1 e Q4 de Química
 * (Atomística, Tabela, Radioatividade, Ligações/Alotropia, Polaridade, Intermoleculares,
 * Dispersões, Coligativas, Termoquímica I e II e Cinética Química).
 */
export default function ChemistryGeneralQ14Immersion({
  kind,
  temaInicial,
}: {
  kind: ChemistryQ14Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = ALL_Q14_SPECS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'quimica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const structPainter = useRef<ReturnType<typeof makeChemistryStructurePainter> | null>(null);
  const physPainter = useRef<ReturnType<typeof makeChemistryPhysChemPainter> | null>(null);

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
      if (isStructureKey(current.kind)) {
        if (!structPainter.current) structPainter.current = makeChemistryStructurePainter();
        structPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!physPainter.current) physPainter.current = makeChemistryPhysChemPainter();
        physPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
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
