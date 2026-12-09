import { useEffect, useRef, useState } from 'react';
import { ImmersiveShell, useImmersiveCanvas, useImmersiveState } from './immersiveStage';
import { diagramChapter } from './comparisonChapter';
import { paintHeart } from './heartDrawing';
import { chambers, valves, type HeartView } from './heartCutaway';
import { HEART_WARP } from './atlasRelief';
import { useAtlasReliefs } from './useAtlasReliefs';
import { cycleAt, MOMENTS, seekCycle, type MomentId } from './cardiacCycle';
import { HEART_POINTS, loadHeart3d, type Heart3d, type HeartPointName } from './heartModel3d';
import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop } from './immersiveStage';
import './HeartImmersion.css';

const HEART_ART = ['/visual-assets/heart-anatomy/heart-atlas-cutaway.webp'] as const;

const chapter = diagramChapter<HeartView>('Coração e vasos sanguíneos', [
  {
    model: 'chambers',
    title: ['O coração', 'em movimento.'],
    rail: 'Câmaras',
    text: 'O corte frontal abre as quatro câmaras. Gire o coração para ver a profundidade das cavidades.',
    number: '4', unit: 'Câmaras cardíacas',
    label: 'Miocárdio',
    detail: 'Os átrios recebem o sangue, e os ventrículos o impulsionam para fora do coração. A parede do ventrículo esquerdo é a mais espessa.',
    diagram: 'Coração humano em corte frontal, em relevo, com as quatro câmaras e os grandes vasos.',
    predict: { question: 'Para onde vai o sangue que sai do ventrículo direito?', options: ['Para os pulmões', 'Para os tecidos do corpo'], right: 0, why: 'As artérias pulmonares levam o sangue do ventrículo direito aos pulmões.' },
  },
  {
    model: 'lungs',
    title: ['O caminho', 'até os pulmões.'],
    rail: 'Pulmões',
    text: 'O sangue sai do ventrículo direito, ganha O₂ nos capilares pulmonares e volta pelas veias pulmonares ao átrio esquerdo.',
    number: 'O₂', unit: 'Entra no sangue',
    label: 'Tronco pulmonar',
    detail: 'O tronco pulmonar sai do ventrículo direito e se divide em duas artérias pulmonares. Nos pulmões, o sangue recebe O₂ antes de voltar ao átrio esquerdo.',
    diagram: 'Coração em corte frontal, em relevo, com o tronco pulmonar indicado e o fluxo saindo do ventrículo direito.',
    predict: { question: 'Que vaso leva o sangue do ventrículo esquerdo aos tecidos?', options: ['A veia cava', 'A aorta'], right: 1, why: 'A aorta é a primeira artéria da circulação sistêmica. As veias cavas retornam ao átrio direito.' },
  },
  {
    model: 'tissues',
    title: ['Do coração', 'aos tecidos.'],
    rail: 'Tecidos',
    text: 'O ventrículo esquerdo envia sangue à aorta. Depois de entregar O₂ aos tecidos, ele volta pelas veias cavas ao átrio direito.',
    number: 'O₂', unit: 'Passa para os tecidos',
    label: 'Arco da aorta',
    detail: 'A aorta sai do ventrículo esquerdo. No modelo, o arco se curva por cima do coração e a veia cava superior chega ao átrio direito.',
    diagram: 'Coração em corte frontal, em relevo, com o arco da aorta indicado e o fluxo saindo do ventrículo esquerdo.',
    predict: { question: 'Quando um ventrículo contrai, o que impede o refluxo para o átrio?', options: ['A valva entre as duas câmaras', 'O septo entre os dois ventrículos'], right: 0, why: 'A pressão ventricular fecha a valva atrioventricular. O septo separa os lados do coração.' },
  },
  {
    model: 'valves',
    title: ['As valvas', 'fecham a volta.'],
    rail: 'Valvas',
    text: 'Na contração dos ventrículos, a tricúspide e a mitral fecham. O sangue segue para as artérias quando as valvas de saída abrem.',
    number: 'AV', unit: 'Valvas atrioventriculares',
    label: 'Saídas dos ventrículos',
    detail: 'A tricúspide e a mitral ficam dentro do coração, entre os átrios e os ventrículos. O corte mostra as saídas para a aorta e o tronco pulmonar.',
    diagram: 'Coração em corte frontal, em relevo, com o fluxo nas saídas dos dois ventrículos.',
    predict: { question: 'Com a mesma vazão, o que acontece com a velocidade média se a área total cair à metade?', options: ['Cai à metade', 'Dobra'], right: 1, why: 'Com vazão constante, a velocidade média é a vazão dividida pela área transversal total.' },
  },
  {
    model: 'wideBed',
    title: ['Nos capilares,', 'a área importa.'],
    rail: 'Capilares',
    text: 'Os capilares são estreitos, mas juntos formam uma grande área transversal. Com a mesma vazão, o sangue passa mais devagar pela rede mais ampla.',
    number: '1×', unit: 'Velocidade de referência',
    label: 'Miocárdio',
    detail: 'O músculo do coração é irrigado por capilares, alimentados pelas coronárias que correm na sua superfície. Na comparação, oito canais de igual calibre têm o dobro da área de quatro.',
    diagram: 'Coração em corte frontal, em relevo, com o miocárdio indicado. A comparação usa uma rede de oito canais.',
  },
], 'Área 8×', {
  model: 'narrowBed', option: 'Área 4×',
  number: '2×', unit: 'Velocidade relativa',
  text: 'Com quatro canais em vez de oito, a área total cai à metade. Mantida a vazão, a velocidade média dobra.',
  label: 'Miocárdio',
  detail: 'Com Q constante, a velocidade média é dada por v = Q/A. O controle compara duas áreas agregadas possíveis para uma rede de capilares.',
  diagram: 'Coração em corte frontal, em relevo, com o miocárdio indicado. A comparação usa uma rede de quatro canais.',
});

export default function HeartImmersion() {
  const state = useImmersiveState(chapter.phases, undefined, 'biologia', 'circulatorio');
  const [alternate, setAlternate] = useState(false);
  const [chamber, setChamber] = useState<number>();
  const [valve, setValve] = useState<number>();
  const [moment, setMoment] = useState<MomentId>(MOMENTS[0].id);
  const clock = useRef<{ offset: number; seek: MomentId | null; moment: MomentId; elapsed: number; lastFrame: number }>({
    offset: MOMENTS[0].sample, seek: null, moment: MOMENTS[0].id, elapsed: 0, lastFrame: 0,
  });
  const reliefs = useAtlasReliefs(HEART_ART, HEART_WARP);
  const atlas = useRef<HTMLImageElement | null>(null);
  const mitralBounds = useRef<ReturnType<typeof paintHeart>>(undefined);
  const start = useRef<{ x: number; y: number } | null>(null);
  const hotspot = useRef<HTMLButtonElement>(null);
  const comparing = state.phase === chapter.phases.length - 1;
  const active = comparing && alternate ? chapter.comparison : chapter.phases[state.phase];
  const landmarks = active.model === 'chambers' ? chambers : active.model === 'valves' ? valves : undefined;
  const landmarkIndex = active.model === 'chambers' ? chamber : valve;
  const selected = landmarkIndex !== undefined ? landmarks?.[landmarkIndex] : undefined;
  const showCycle = (active.model === 'chambers' || active.model === 'valves');
  const inspectingMitral = showCycle && state.detail && (!selected || selected.label === 'Mitral');
  const openMitral = () => {
    setChamber(undefined);
    setValve(undefined);
    state.setDetail(true);
    state.setZoomed(true);
  };
  const currentMoment = MOMENTS.find(item => item.id === moment)!;
  const seek = (next: MomentId) => {
    clock.current.seek = next;
    state.setPaused(true);
  };
  const selectLandmark = (index: number) => {
    if (active.model === 'chambers') setChamber(index);
    else setValve(index);
    state.setDetail(true);
    state.setZoomed(true);
  };

  // O coração em 3D. Enquanto o modelo carrega, e em navegador sem WebGL, a
  // cena mostra a ilustração em relevo, com os mesmos rótulos e etapas.
  const heart3d = useRef<Heart3d | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    loadHeart3d(controller.signal).then(model => {
      if (controller.signal.aborted) model.dispose();
      else heart3d.current = model;
    }).catch(() => undefined);
    return () => {
      controller.abort();
      heart3d.current?.dispose();
      heart3d.current = null;
    };
  }, []);

  useEffect(() => {
    const illustration = new Image();
    illustration.src = HEART_ART[0];
    atlas.current = illustration;
    return () => { atlas.current = null; };
  }, []);

  // O relevo chega depois da pintura: até lá, e em navegador sem WebGL, a cena
  // mostra a lâmina em perspectiva de antes, com os mesmos rótulos.

  const refs = useImmersiveCanvas({
    state,
    // Em 3D o coração gira até mostrar o lado de fora, sem o corte; a
    // ilustração em relevo, usada enquanto o modelo carrega, limita o próprio
    // giro a ±0,3 rad em `heartDrawing.ts`.
    camera: { rotation: .14, tilt: .06, yawLimit: 1.2, turnStep: .3 },
    variant: active.model,
    draw: frame => {
      const timing = clock.current;
      timing.elapsed += (frame.elapsed - timing.lastFrame) * (inspectingMitral ? .52 : 1);
      timing.lastFrame = frame.elapsed;
      if (timing.seek) {
        timing.offset = seekCycle(timing.elapsed, timing.seek);
        timing.seek = null;
      }
      const beat = cycleAt(timing.elapsed, timing.offset);
      if (beat.moment.id !== timing.moment) {
        timing.moment = beat.moment.id;
        setMoment(timing.moment);
      }
      const model = heart3d.current;
      const shell = refs.shell.current;
      if (model && shell) {
        paintBackdrop(frame, PLATE_PARTICLES);
        const focus = Math.min(1, Math.max(0, (frame.zoom - 1) * 4));
        const diagram = measureProjectedDiagram(shell, frame.width, 340 + focus * 120, 520 + focus * 150);
        const named = (label: string | undefined, fallback: HeartPointName) =>
          label && label in HEART_POINTS ? label as HeartPointName : fallback;
        // A ampliação mira a estrutura que o rótulo nomeia. Mirar sempre a
        // mitral levava o arco da aorta para fora da tela em Tecidos enquanto
        // o texto continuava falando dele.
        const inspected = named(selected?.label ?? (showCycle ? 'Mitral' : active.label), 'Miocárdio');
        const result = model.paint(frame.ctx, diagram, {
          view: active.model,
          focus,
          focusPoint: inspected,
          labelPoint: inspected,
          beat,
          dragYaw: frame.rotation - .14,
          dragPitch: frame.tilt - .06,
          elapsed: frame.elapsed,
          delta: frame.delta,
          ease: frame.ease,
          still: frame.still,
        });
        if (result) {
          connectProjectedLabel(frame.ctx, frame.pal, shell, hotspot.current, diagram, result.label, 12, frame);
          mitralBounds.current = result.mitral;
          return;
        }
      }
      mitralBounds.current = paintHeart(frame, active.model, refs.shell.current, hotspot.current,
        reliefs.current.get(HEART_ART[0]), atlas.current, selected, beat);
    },
  });

  const canvasLabel = showCycle
    ? 'Coração humano em corte frontal, em relevo. Os ventrículos se contraem, a mitral abre e fecha e o fluxo muda com o batimento.'
    : active.diagram;

  return <>
    <ImmersiveShell
      state={state}
      phases={chapter.phases}
      refs={{ ...refs, hotspot }}
      sectionLabel="Cena imersiva · Coração e vasos sanguíneos"
      canvasLabel={canvasLabel}
      canvasPointer={{
        onPointerDown: event => { start.current = { x: event.clientX, y: event.clientY }; },
        onPointerCancel: () => { start.current = null; },
        onPointerUp: event => {
          const origin = start.current;
          start.current = null;
          const point = mitralBounds.current;
          if (!point || !origin || Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 8) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const dx = (event.clientX - rect.left - point.x) / Math.max(16, point.width);
          const dy = (event.clientY - rect.top - point.y) / Math.max(14, point.height);
          if (dx * dx + dy * dy <= 1) openMitral();
        },
      }}
      eyebrow={chapter.eyebrow}
      indicator="Sistema circulatório"
      watermark=""
      objeto="coração"
      reading={showCycle ? { number: String(MOMENTS.indexOf(currentMoment) + 1).padStart(2, '0'), unit: currentMoment.label } : active}
      label={selected?.label ?? (showCycle ? 'Valva mitral' : active.label)}
      text={active.model === 'chambers'
        ? 'Acompanhe o batimento. Toque na mitral para ver os dois folhetos de perto, em câmera lenta.'
        : active.text}
      detailText={selected?.detail ?? (showCycle && active.model === 'chambers'
        ? valves[1].detail
        : active.detail)}
      rotationAvailable
      dragOnly
      emphasizeCurrentStep
      footNote="Azul indica menos O₂ · Vermelho indica mais O₂"
    >
      {showCycle && <div className="cr-heart-cycle">
        <div className="cr-heart-moments" role="group" aria-label="Fases do batimento">
          {MOMENTS.map(item => <button type="button" key={item.id} className="cr-choice"
            aria-current={moment === item.id ? 'step' : undefined} onClick={() => seek(item.id)}>{item.label}</button>)}
        </div>
        <p>{currentMoment.description}</p>
      </div>}
      {landmarks && <div className="cr-compare cr-heart-landmarks" role="group" aria-label={active.model === 'chambers' ? 'Câmaras do coração' : 'Valvas e cordas tendíneas'}>
        {landmarks.map((item, index) => <button type="button" key={item.label} className="cr-choice"
          aria-pressed={item === selected} onClick={() => selectLandmark(index)}>{item.label}</button>)}
      </div>}
      {state.detail && <button type="button" className="cr-choice" onClick={() => {
        setChamber(undefined);
        setValve(undefined);
        state.setDetail(false);
        state.setZoomed(false);
        hotspot.current?.focus();
      }}>Voltar à vista geral</button>}
      {comparing && <div className="cr-compare" role="group" aria-label="Comparar áreas capilares">
        <button type="button" className="cr-choice" aria-pressed={!alternate} onClick={() => setAlternate(false)}>{chapter.initialOption}</button>
        <button type="button" className="cr-choice" aria-pressed={alternate} onClick={() => setAlternate(true)}>{chapter.comparison.option}</button>
        <span className="cr-capillary-bed" data-fast={alternate} data-still={state.paused || state.reduced} role="img" aria-label={alternate ? 'Quatro canais em paralelo' : 'Oito canais em paralelo'}>
          {Array.from({ length: alternate ? 4 : 8 }, (_, index) => <span key={index} />)}
        </span>
      </div>}
    </ImmersiveShell>
    <p className="mt-2 text-xs">
      Modelo 3D “Beating Heart”, de Dreamwasabducted (CC BY 4.0), repintado · <a className="underline" href="/visual-assets/heart-anatomy/ATTRIBUTION.md">créditos</a>
    </p>
  </>;
}
