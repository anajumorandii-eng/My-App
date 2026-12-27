import { useEffect, useId, useRef, useState } from 'react';
import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, ImmersiveShell, useImmersiveCanvas, useImmersiveState, type ImmersivePhase } from './immersiveStage';
import { paintAtlasFocus, type AtlasPoint } from './atlasArtwork';
import { atlasReliefPoint, paintAtlasRelief } from './atlasReliefRenderer';
import { REST_BEAT, type ReliefLayout } from './atlasRelief';
import { useAtlasReliefs } from './useAtlasReliefs';
import { loadAtlasCut, type LoadedCut } from './atlasPieces';
import type { SistemaAnatomico } from './immersivePalette';
import { followPieces, paintAtlasMarks, type AtlasMark } from './atlasMarks';
import { atlasLabels } from './atlasLabels';
import './AnatomyImmersion.css';

export interface AnatomyFrame {
  ctx: CanvasRenderingContext2D;
  image: HTMLImageElement;
  progress: number;
  /** Quantas voltas a etapa já deu; zero em movimento reduzido. */
  loop: number;
  /** Recortes móveis da ilustração, quando ela tem (ver `atlasPieces.ts`). */
  pieces?: LoadedCut;
  still: boolean;
  value: number;
  dark: boolean;
}

export type AnatomyPhase = ImmersivePhase & {
  art: string;
  diagram: string;
  object?: string;
  anchor: AtlasPoint;
  /** Etiquetas sobre a própria ilustração; somem na aproximação. */
  marks?: readonly AtlasMark[];
  /** Devolve as peças móveis do quadro, quando há, para o relevo acompanhá-las. */
  paint: (frame: AnatomyFrame) => ReliefLayout | void;
  duration?: number;
  snapshot?: number;
  control?: {
    label: string;
    min: number;
    max: number;
    step: number;
    initial: number;
    display: (value: number) => string;
    reading: (value: number) => { number: string; unit: string };
  };
};

export interface AnatomyChapter {
  system: SistemaAnatomico;
  title: string;
  indicator: string;
  object: string;
  emphasizeCurrentStep?: boolean;
  phases: readonly AnatomyPhase[];
}

/** Endereço da ilustração: nome curto para o atlas de anatomia, caminho completo para as outras. */
function artUrl(art: string) {
  return art.startsWith('/') ? art : `/visual-assets/anatomy-atlas/${art}.webp`;
}

/** Etiquetas da etapa ou, na falta delas, as que a ilustração já carrega. */
const marksOf = (item: AnatomyPhase) => item.marks ?? atlasLabels(artUrl(item.art));

export function AnatomyImmersion({ chapter }: { chapter: AnatomyChapter }) {
  const state = useImmersiveState(chapter.phases, undefined, 'biologia', chapter.system);
  const phase = chapter.phases[state.phase];
  const [changedValue, setChangedValue] = useState<number>();
  const value = changedValue ?? phase.control?.initial ?? 0;
  const reading = phase.control?.reading(value);
  const labelId = useId();
  const images = useRef(new Map<string, HTMLImageElement>());
  const cuts = useRef(new Map<string, LoadedCut>());
  const reliefs = useAtlasReliefs(chapter.phases.map(item => artUrl(item.art)));
  const hotspot = useRef<HTMLButtonElement>(null);
  const phaseTime = useRef<number | null>(null);
  const previousArt = useRef<{ phase: AnatomyPhase; progress: number; loop: number; value: number } | null>(null);
  const outgoingArt = useRef<typeof previousArt.current>(null);
  const position = useRef<{x: number; y: number} | null>(null);
  const pointerOrigin = useRef<{x: number; y: number} | null>(null);

  useEffect(() => {
    const loaded = new Map<string, HTMLImageElement>();
    for (const art of new Set(chapter.phases.map(item => item.art))) {
      const image = new Image();
      image.src = artUrl(art);
      loaded.set(art, image);
    }
    images.current = loaded;
    const pieces = new Map<string, LoadedCut>();
    for (const art of loaded.keys()) {
      const cut = loadAtlasCut(artUrl(art));
      if (cut) pieces.set(art, cut);
    }
    cuts.current = pieces;
    return () => { images.current = new Map(); cuts.current = new Map(); };
  }, [chapter]);

  const refs = useImmersiveCanvas({
    state,
    // O limite é o mesmo ±0,3 rad do relevo, abaixo; o passo cobre o arco em quatro toques.
    camera: { rotation: .18, tilt: .12, yawLimit: .3, turnStep: .15 },
    variant: phase.art,
    draw: frame => {
      paintBackdrop(frame, PLATE_PARTICLES);
      const shell = refs.shell.current;
      const image = images.current.get(phase.art);
      if (!shell || !image?.complete || !image.naturalWidth) return;
      if (previousArt.current?.phase !== phase || phaseTime.current === null) phaseTime.current = frame.elapsed;
      if (previousArt.current?.phase !== phase) outgoingArt.current = previousArt.current;
      const age = frame.elapsed - phaseTime.current;
      const cycle = age / (phase.duration ?? 5.6);
      const fixed = state.reduced || (frame.still && cycle === 0);
      const progress = fixed ? phase.snapshot ?? .48 : cycle % 1;
      const loop = fixed ? 0 : Math.floor(cycle);
      previousArt.current = { phase, progress, loop, value };

      const focus = Math.min(1, Math.max(0, 4 * (frame.zoom - 1)));
      // Giro do relevo: a deriva lenta da PCR mais o arraste, contido em ±0,3 rad
      // para a ilustração continuar de frente (a pintura só tem frente; ver
      // `atlasRelief.ts`). Aproximada, a peça se endireita: o detalhe que se foi
      // ver fica de frente para quem lê.
      const drag = Math.max(-.3, Math.min(.3, frame.rotation - .18));
      const lift = Math.max(-.16, Math.min(.16, frame.tilt - .12));
      const settle = 1 - .7 * focus;
      const pose = {
        yaw: (drag + .2 * Math.sin(frame.elapsed * .42)) * settle,
        pitch: (lift + .07 * Math.sin(frame.elapsed * .31 + 1.3)) * settle,
      };
      const diagram = measureProjectedDiagram(shell, frame.width, 268 + focus * 126, 396 + focus * 168);
      // Peça etiquetada ocupa também a folga ao lado do número: os nomes já
      // ficam dentro do palco e a ilustração precisa aparecer grande.
      if (marksOf(phase) && !frame.mobile) {
        const gain = frame.width * .05;
        diagram.x -= gain;
        diagram.width += gain + 14;
      }
      // O número pode ser comprido ("n + 1 / n − 1") e chegar até a arte.
      const numberNode = shell.querySelector('.cr-temp');
      const origin = numberNode && shell.getBoundingClientRect();
      const place = numberNode?.getBoundingClientRect();
      const numberBox = origin && place && { x: place.left - origin.left, y: place.top - origin.top, width: place.width, height: place.height };
      const paintArt = (item: AnatomyPhase, art: HTMLImageElement, at: number, turn: number, input: number, opacity: number, entryScale = 1) => {
        const marks = marksOf(item);
        const ratio = art.naturalWidth / art.naturalHeight;
        const availableWidth = (diagram.width - 20) * (frame.mobile ? (marks ? .96 : .84) + (marks ? .04 : .16) * focus : 1);
        const width = Math.min(availableWidth, (diagram.height - 28) * ratio) * entryScale;
        const height = width / ratio;
        const centeredX = (diagram.width - width) / 2;
        const centeredY = (diagram.height - height) / 2;
        const x = diagram.x + centeredX + Math.max(-centeredX + 10, Math.min(centeredX - 10, (.5 - item.anchor[0]) * width * focus));
        const y = diagram.y + centeredY + Math.max(-centeredY + 14, Math.min(centeredY - 14, (.5 - item.anchor[1]) * height * focus));
        let moved: ReliefLayout | null = null;
        const paint = (ctx: CanvasRenderingContext2D, ox: number, oy: number) => {
          ctx.save();
          ctx.translate(x - ox, y - oy);
          ctx.scale(width, height);
          const layout = item.paint({ ctx, image: art, pieces: cuts.current.get(item.art), progress: at, loop: turn, value: input, still: frame.still, dark: frame.tema === 'noite' });
          ctx.restore();
          if (layout) moved = layout;
          return layout;
        };

        const box = { x, y, width, height };
        frame.ctx.save();
        frame.ctx.globalAlpha = opacity;
        const relief = reliefs.current.get(artUrl(item.art));
        paintAtlasRelief(frame.ctx, box, relief, pose, REST_BEAT, surface =>
          focus > .01 ? paintAtlasFocus(surface, box, focus, paint, item.anchor) : paint(surface, 0, 0));
        frame.ctx.restore();
        if (marks) paintAtlasMarks(frame.ctx, marks, {
          box, bounds: diagram, dark: frame.tema === 'noite', opacity: opacity * (1 - focus), mobile: frame.mobile,
          appear: fixed ? 1 : Math.min(1, age / 1.1),
          avoid: numberBox ? [numberBox] : [],
          project: point => atlasReliefPoint(box, relief, pose, REST_BEAT, followPieces(point, moved)),
        });
        return atlasReliefPoint(box, relief, pose, REST_BEAT, item.anchor);
      };

      const outgoing = outgoingArt.current;
      const oldImage = outgoing && images.current.get(outgoing.phase.art);
      let opacity = 1;
      if (!frame.still && age < .48 && outgoing && oldImage?.complete && oldImage.naturalWidth) {
        opacity = 1 - (1 - age / .48) ** 2;
        paintArt(outgoing.phase, oldImage, outgoing.progress, outgoing.loop, outgoing.value, 1 - opacity);
      } else {
        outgoingArt.current = null;
      }
      const anchor = paintArt(phase, image, progress, loop, value, opacity, .88 + .12 * opacity);
      position.current = anchor;
      connectProjectedLabel(frame.ctx, frame.pal, shell, hotspot.current, diagram, anchor, 12, frame, Boolean(marksOf(phase)));
    },
  });

  // A aproximação acompanha a etapa que a abriu. O controle de pressão
  // permanece disponível quando a estudante vai e volta entre as escalas.
  const advance = (step: number) => {
    state.setZoomed(false);
    position.current = null;
    state.goTo(step);
  };
  const predict = (choice: number) => {
    state.setZoomed(false);
    position.current = null;
    state.prever(choice);
  };

  return <ImmersiveShell
    state={{ ...state, goTo: advance, prever: predict }}
    phases={chapter.phases}
    refs={{ ...refs, hotspot }}
    sectionLabel={`Cena imersiva · ${chapter.title}`}
    canvasLabel={phase.diagram}
    canvasPointer={{
      onPointerDown: e => { pointerOrigin.current = { x: e.clientX, y: e.clientY }; },
      onPointerCancel: () => { pointerOrigin.current = null; },
      onPointerUp: e => {
        const start = pointerOrigin.current;
        pointerOrigin.current = null;
        if (!start || !position.current || Math.hypot(start.x - e.clientX, start.y - e.clientY) > 8) return;
        const rect = e.currentTarget.getBoundingClientRect();
        if (Math.hypot(e.clientX - rect.left - position.current.x, e.clientY - rect.top - position.current.y) <= 30) {
          state.setDetail(true);
          state.setZoomed(true);
        }
      },
    }}
    eyebrow={chapter.title}
    indicator={chapter.indicator}
    watermark=""
    objeto={phase.object ?? chapter.object}
    emphasizeCurrentStep={chapter.emphasizeCurrentStep}
    rotationAvailable
    dragOnly
    readingInControls={Boolean(phase.control)}
    footNote="Movimento em escala didática"
    controls={phase.control && reading && <div className="cr-atlas-control">
      <label htmlFor={labelId}>{phase.control.label} <span aria-hidden="true">{phase.control.display(value)}</span></label>
      <input id={labelId} type="range" min={phase.control.min} max={phase.control.max}
        step={phase.control.step} value={value} onChange={event => setChangedValue(Number(event.target.value))}
        aria-valuetext={phase.control.display(value)} />
      <output className="cr-atlas-gradient" htmlFor={labelId}>
        <strong>{reading.number}</strong> {reading.unit}
      </output>
    </div>}
  >
    {state.detail && <button type="button" className="cr-choice" onClick={() => {
      state.setDetail(false);
      state.setZoomed(false);
      hotspot.current?.focus();
    }}>Voltar à vista geral</button>}
  </ImmersiveShell>;
}
