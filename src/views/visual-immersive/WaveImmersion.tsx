import ComparisonImmersion from './ComparisonImmersion';
import { WAVE_CHAPTERS, type WaveKey } from './waveChapters';
import { paintWave } from './waveDrawing';

export default function WaveImmersion({ kind }: { kind: WaveKey }) {
  return <ComparisonImmersion
    chapter={WAVE_CHAPTERS[kind]}
    draw={(frame, model, shell, hotspot) => paintWave(frame, kind, model, shell, hotspot)}
    indicator="Física · Ondas e som"
    materia="fisica"
    object="modelo"
    footNote="Desenho esquemático · tempo desacelerado"
  />;
}
