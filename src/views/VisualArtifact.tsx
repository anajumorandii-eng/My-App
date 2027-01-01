import React from 'react';
import { HumanitiesConcepts } from './HumanitiesConcepts';
import { ChapterSceneFrame } from './ChapterSceneFrame';
import type { NodeState, VisualMap } from '../lib/visualStudy';
import type { InteractiveSummary } from '../types/summary';
import { TopicFallbackVisual } from './TopicFallbackVisual';
import { TopicExperiment } from './topic-experiments/TopicExperiment';
import { TopicScene } from './topic-scenes/TopicScene';
import { findBoard } from './visual-boards/registry';
import { findInstrument } from './visual-instruments/registry';
import type { VisualRepresentation } from './visualRepresentation';

type StudyMode = 'explorar' | 'testar' | 'reconstruir';

interface VisualArtifactProps {
  summary: InteractiveSummary;
  representation: VisualRepresentation;
  map: VisualMap;
  states: Record<string, NodeState>;
  selectedId: string | null;
  onSelect: (id: string) => void;
  hiddenEdgeIds: string[];
  mode: StudyMode;
  activeIndex: number;
  onSelectStep: (index: number) => void;
  onReadStep?: () => void;
}

/**
 * The chapter's single visual artifact, separated from the guided reading.
 *
 * This adapter is deliberately the only place that chooses among a board,
 * instrument, experiment, scene, or honest fallback. It lets Explore and
 * Rebuild work on the same object without making a recall answer visible in
 * Test mode.
 */
export function VisualArtifact({
  summary, representation, map, states, selectedId, onSelect, hiddenEdgeIds,
  mode, activeIndex, onSelectStep, onReadStep,
}: VisualArtifactProps) {
  const Board = representation === 'board'
    ? findBoard(summary)?.Component ?? null
    : representation === 'instrument'
      ? findInstrument(summary)?.Component ?? null
      : null;

  // A cena 3D é o fundo da página inteira (ver `visual-narrativa/Lugar`), e este
  // artefato é só o esquema: a operação que só ele tem, como o quadro de Punnett
  // ou o gráfico manipulável.
  return (
    <div data-visual-representation={representation} data-study-artifact-mode={mode}
      data-humanities-workspace={summary.subject === 'Geografia' ? 'geography' : summary.subject === 'História' ? 'history' : undefined}>
      <ChapterSceneFrame chapterId={summary.id} subject={summary.subject} title={summary.title} topic={summary.topic} showComparison>
      {closeFocus => <>
      {Board && <Board map={map} states={states} selectedId={selectedId} onSelect={id => { closeFocus(); onSelect(id); }} hiddenEdgeIds={hiddenEdgeIds} mode={mode}
        activeStep={activeIndex} onStepChange={onSelectStep} challengeActive={mode !== 'explorar'} focusTarget={selectedId} />}
      {representation === 'experiment' && <TopicExperiment key={summary.id} summaryId={summary.id}
        stage={{ map, sections: summary.sections, activeStep: activeIndex, onStepChange: onSelectStep, selectedId, onSelect, mode, hiddenEdgeIds }} />}
      {representation === 'scene' && <TopicScene key={`cena-${summary.id}`} summaryId={summary.id}
        stage={{ map, sections: summary.sections, activeStep: activeIndex, onStepChange: onSelectStep, selectedId, onSelect, mode, hiddenEdgeIds }} />}
      {representation === 'fallback' && <TopicFallbackVisual summary={summary} activeIndex={activeIndex} onSelectStep={onSelectStep} />}
      {mode === 'explorar' &&
        <HumanitiesConcepts map={map} states={states} selectedId={selectedId} onSelect={id => { closeFocus(); onSelect(id); }} />}
      </>}
      </ChapterSceneFrame>
      {mode === 'explorar' && <section className="vs-reading-handoff" aria-label="Continuar o estudo">
        <div><small>PRÓXIMO PASSO</small><h3>{summary.sections[activeIndex]?.title ?? summary.title}</h3></div>
        {onReadStep && <button type="button" onClick={onReadStep}>Continuar na leitura <span aria-hidden="true">↓</span></button>}
      </section>}


    </div>
  );
}
