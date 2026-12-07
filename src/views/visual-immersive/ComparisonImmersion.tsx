import { useRef, useState } from 'react';
import type { DiagramChapter } from './comparisonChapter';
import type { SistemaAnatomico } from './immersivePalette';
import { ImmersiveShell, useImmersiveCanvas, useImmersiveState, type ImmersiveFrame, type MateriaDaCena } from './immersiveStage';

type DiagramPainter<Model> = (
  frame: ImmersiveFrame,
  model: Model,
  shell: HTMLDivElement | null,
  hotspot: HTMLButtonElement | null,
) => void;

interface Props<Model> {
  chapter: DiagramChapter<Model>;
  draw: DiagramPainter<Model>;
  indicator: string;
  /** Define a tinta da cena; o `indicator` é texto livre e não serve para isso. */
  materia: MateriaDaCena;
  /** Atmosfera temática suave no tema noite (ex.: sistemas e frentes de Biologia). */
  sistema?: SistemaAnatomico;
  object: string;
  footNote: string;
}

export default function ComparisonImmersion<Model extends string | number>({ chapter, draw, indicator, materia, sistema, object, footNote }: Props<Model>) {
  const state = useImmersiveState(chapter.phases, undefined, materia, sistema);
  const [alternate, setAlternate] = useState(false);
  const hotspot = useRef<HTMLButtonElement>(null);
  const comparing = state.phase === chapter.phases.length - 1;
  const active = comparing && alternate ? chapter.comparison : chapter.phases[state.phase];
  const refs = useImmersiveCanvas({
    state,
    variant: String(active.model),
    draw: frame => draw(frame, active.model, refs.shell.current, hotspot.current),
  });

  return <ImmersiveShell
    state={state}
    phases={chapter.phases}
    refs={{ ...refs, hotspot }}
    sectionLabel={`Cena imersiva · ${chapter.eyebrow}`}
    canvasLabel={active.diagram}
    eyebrow={chapter.eyebrow}
    indicator={indicator}
    watermark=""
    objeto={object}
    reading={active}
    label={active.label}
    text={active.text}
    detailText={active.detail}
    footNote={footNote}
  >
    {comparing && <div className="cr-compare" role="group" aria-label="Cenários para comparar">
      <button type="button" className="cr-choice" aria-pressed={!alternate} onClick={() => setAlternate(false)}>{chapter.initialOption}</button>
      <button type="button" className="cr-choice" aria-pressed={alternate} onClick={() => setAlternate(true)}>{chapter.comparison.option}</button>
    </div>}
  </ImmersiveShell>;
}
