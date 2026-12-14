import React, { useEffect, useRef, useState } from 'react';
import type { ChemistryQ14Spec } from './chemistryStructureChapters';
import { MATH_TRIG_CHAPTERS, type MathTrigKey } from './mathTrigChapters';
import { makeMathTrigPainter } from './mathTrigModels';
import { MATH_SPACE_CHAPTERS, type MathSpaceKey } from './mathSpaceChapters';
import { makeMathSpacePainter } from './mathSpaceModels';
import { MATH_ANALYTIC_CHAPTERS, type MathAnalyticKey } from './mathAnalyticChapters';
import { makeMathAnalyticPainter } from './mathAnalyticModels';
import { MATH_PLANE_CHAPTERS, type MathPlaneKey } from './mathPlaneChapters';
import { makeMathPlanePainter } from './mathPlaneModels';
import { MATH_AREA_CHAPTERS, type MathAreaKey } from './mathAreaChapters';
import { makeMathAreaPainter } from './mathAreaModels';
import { MATH_EQUATION_CHAPTERS, type MathEquationKey } from './mathEquationChapters';
import { makeMathEquationPainter } from './mathEquationModels';
import { MATH_FUNCTION_CHAPTERS, type MathFunctionKey } from './mathFunctionChapters';
import { makeMathFunctionPainter } from './mathFunctionModels';
import { MATH_LOG_CHAPTERS, type MathLogKey } from './mathLogChapters';
import { makeMathLogPainter } from './mathLogModels';
import { MATH_COMPLEX_CHAPTERS, type MathComplexKey } from './mathComplexChapters';
import { makeMathComplexPainter } from './mathComplexModels';
import { MATH_COUNT_CHAPTERS, type MathCountKey } from './mathCountChapters';
import { makeMathCountPainter } from './mathCountModels';
import { MATH_PROB_CHAPTERS, type MathProbKey } from './mathProbChapters';
import { makeMathProbPainter } from './mathProbModels';
import { MATH_MATRIX_CHAPTERS, type MathMatrixKey } from './mathMatrixChapters';
import { makeMathMatrixPainter } from './mathMatrixModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage, type StageRect } from './physics3d';

export type MathKey = MathTrigKey | MathSpaceKey | MathAnalyticKey | MathPlaneKey | MathAreaKey | MathEquationKey | MathFunctionKey | MathLogKey | MathComplexKey | MathCountKey | MathProbKey | MathMatrixKey;

export const MATH_CHAPTERS: Record<MathKey, ChemistryQ14Spec> = {
  ...MATH_TRIG_CHAPTERS,
  ...MATH_SPACE_CHAPTERS,
  ...MATH_ANALYTIC_CHAPTERS,
  ...MATH_PLANE_CHAPTERS,
  ...MATH_AREA_CHAPTERS,
  ...MATH_EQUATION_CHAPTERS,
  ...MATH_FUNCTION_CHAPTERS,
  ...MATH_LOG_CHAPTERS,
  ...MATH_COMPLEX_CHAPTERS,
  ...MATH_COUNT_CHAPTERS,
  ...MATH_PROB_CHAPTERS,
  ...MATH_MATRIX_CHAPTERS,
};

type Painter = (frame: ImmersiveFrame, kind: never, phase: number, scenario: DynamicsScenarioSlot, stage: StageRect, hotspot: HTMLButtonElement | null) => void;

/**
 * Cada família de capítulos tem o próprio pintor, criado só quando a primeira
 * cena dela aparece. A família de um capítulo é decidida pelo registro de
 * especificações em que a chave está, e não por prefixo de nome.
 */
/**
 * Gráfico e figura plana são lidos de frente (inclinação −0,2); sólido
 * precisa mostrar o topo, senão o cubo vira um quadrado com uma faixa e a
 * aresta escondida não se distingue da visível.
 */
const FLAT_CAMERA = { rotation: -0.3, tilt: -0.2, tiltLimit: 0.65 };
const SOLID_CAMERA = { rotation: -0.35, tilt: -0.38, tiltLimit: 0.7 };

const FAMILIES: { chapters: Record<string, ChemistryQ14Spec>; make: () => Painter; camera: typeof FLAT_CAMERA }[] = [
  { chapters: MATH_TRIG_CHAPTERS, make: makeMathTrigPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_SPACE_CHAPTERS, make: makeMathSpacePainter as () => Painter, camera: SOLID_CAMERA },
  { chapters: MATH_ANALYTIC_CHAPTERS, make: makeMathAnalyticPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_PLANE_CHAPTERS, make: makeMathPlanePainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_AREA_CHAPTERS, make: makeMathAreaPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_EQUATION_CHAPTERS, make: makeMathEquationPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_FUNCTION_CHAPTERS, make: makeMathFunctionPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_LOG_CHAPTERS, make: makeMathLogPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_COMPLEX_CHAPTERS, make: makeMathComplexPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_COUNT_CHAPTERS, make: makeMathCountPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_PROB_CHAPTERS, make: makeMathProbPainter as () => Painter, camera: FLAT_CAMERA },
  { chapters: MATH_MATRIX_CHAPTERS, make: makeMathMatrixPainter as () => Painter, camera: FLAT_CAMERA },
];

const familyOf = (key: MathKey) => FAMILIES.findIndex(f => key in f.chapters);

/**
 * Componente imersivo 3D dos capítulos de Matemática sem cena própria: o
 * mesmo casco das cenas de Física e Química, com a câmera quase frontal,
 * porque gráfico e figura plana são lidos de frente e a profundidade entra
 * pela espessura das peças e pelas camadas em z.
 */
export default function MathImmersion({
  kind,
  temaInicial,
}: {
  kind: MathKey;
  temaInicial?: TemaDaCena;
  onPractice?: () => void;
}) {
  const spec = MATH_CHAPTERS[kind];
  const state = useImmersiveState(spec.phases, temaInicial, 'matematica');
  const [scenario, setScenario] = useState<DynamicsScenarioSlot>('primary');
  const hotspot = useRef<HTMLButtonElement>(null);
  const painters = useRef<(Painter | null)[]>([]);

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
    camera: FAMILIES[familyOf(kind)].camera,
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const current = live.current;
      const family = familyOf(current.kind);
      if (!painters.current[family]) painters.current[family] = FAMILIES[family].make();
      painters.current[family]!(frame, current.kind as never, current.phase, current.scenario, stage, hotspot.current);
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
