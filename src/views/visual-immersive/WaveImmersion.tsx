import { useRef, useState } from 'react';
import { ImmersiveShell, useImmersiveCanvas, useImmersiveState } from './immersiveStage';
import { WAVE_CHAPTERS, type WaveKey } from './waveChapters';
import { paintWave } from './waveDrawing';

export default function WaveImmersion({ kind }: { kind: WaveKey }) {
  const chapter = WAVE_CHAPTERS[kind];
  const state = useImmersiveState(chapter.phases);
  const [alternate, setAlternate] = useState(false);
  const hotspot = useRef<HTMLButtonElement>(null);
  const comparing = state.phase === chapter.phases.length - 1;
  const phase = chapter.phases[state.phase];
  const active = comparing && alternate ? chapter.comparison : phase;
  const refs = useImmersiveCanvas({
    state,
    variant: String(active.model),
    draw: frame => paintWave(frame, kind, active.model, refs.shell.current, hotspot.current),
  });

  return <ImmersiveShell
    state={state}
    phases={chapter.phases}
    refs={{ ...refs, hotspot }}
    sectionLabel={`Cena imersiva · ${chapter.eyebrow}`}
    canvasLabel={active.diagram}
    eyebrow={chapter.eyebrow}
    indicator="Física · Ondas e som"
    watermark=""
    objeto="modelo"
    reading={active}
    label={active.label}
    text={active.text}
    detailText={active.detail}
    footNote="Desenho esquemático · tempo desacelerado"
  >
    {comparing && <div className="cr-compare" role="group" aria-label="Cenários para comparar">
      <button type="button" className="cr-choice" aria-pressed={!alternate} onClick={() => setAlternate(false)}>{chapter.initialOption}</button>
      <button type="button" className="cr-choice" aria-pressed={alternate} onClick={() => setAlternate(true)}>{chapter.comparison.option}</button>
    </div>}
  </ImmersiveShell>;
}
