import React, { useEffect, useRef, useState } from 'react';
import {
  CHEMISTRY_MATTER_CHAPTERS,
  type ChemistryMatterKey,
} from './chemistryMatterChapters';
import { makeChemistryMatterPainter } from './chemistryMatterModels';
import {
  CHEMISTRY_STOICH_INORG_CHAPTERS,
  type ChemistryStoichInorgKey,
} from './chemistryStoichInorgChapters';
import { makeChemistryStoichInorgPainter } from './chemistryStoichInorgModels';
import type { ChemistryQ14Spec } from './chemistryStructureChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

export type ChemistryQ2Key = ChemistryMatterKey | ChemistryStoichInorgKey;

const ALL_Q2_SPECS: Record<ChemistryQ2Key, ChemistryQ14Spec> = {
  ...CHEMISTRY_MATTER_CHAPTERS,
  ...CHEMISTRY_STOICH_INORG_CHAPTERS,
};

function isMatterKey(key: ChemistryQ2Key): key is ChemistryMatterKey {
  return key in CHEMISTRY_MATTER_CHAPTERS;
}

/**
 * Componente imersivo 3D reutilizável para todos os 13 capítulos do Bloco Q2 de Química:
 * Estados Físicos, Gases I e II, Separação de Misturas, Transformações/Balanceamento,
 * Mol/Massa Molar, Fórmulas Químicas, Leis Ponderais, Cálculos Estequiométricos,
 * Química Inorgânica, Equações Iônicas/Teorias Ácido-Base, Oxirredução e Química Ambiental.
 */
export default function ChemistryQ2Immersion({
  kind,
  temaInicial,
}: {
  kind: ChemistryQ2Key;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = ALL_Q2_SPECS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'quimica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const matterPainter = useRef<ReturnType<typeof makeChemistryMatterPainter> | null>(null);
  const stoichPainter = useRef<ReturnType<typeof makeChemistryStoichInorgPainter> | null>(null);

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
      if (isMatterKey(current.kind)) {
        if (!matterPainter.current) matterPainter.current = makeChemistryMatterPainter();
        matterPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
      } else {
        if (!stoichPainter.current) stoichPainter.current = makeChemistryStoichInorgPainter();
        stoichPainter.current(frame, current.kind, current.phase, current.scenario, stage, hotspot.current);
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
