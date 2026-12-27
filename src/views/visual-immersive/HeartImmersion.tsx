import { useEffect, useRef, useState } from 'react';
import { ImmersiveShell, useImmersiveCanvas, useImmersiveState } from './immersiveStage';
import { diagramChapter } from './comparisonChapter';
import { paintHeart } from './heartDrawing';
import { chambers, valves, type HeartView } from './heartCutaway';
import { HEART_WARP } from './atlasRelief';
import { useAtlasReliefs } from './useAtlasReliefs';
import { cycleAt, MOMENTS, seekCycle, type MomentId } from './cardiacCycle';
import { HEART_POINTS, loadHeart3d, type Heart3d, type HeartPointName, type HeartStageBox } from './heartModel3d';
import { paintAtlasMarks } from './atlasMarks';
import { paintSelectionHalo, positionImmersiveLabel } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop } from './immersiveStage';
import './HeartImmersion.css';

const HEART_ART = ['/visual-assets/heart-anatomy/heart-atlas-cutaway.webp'] as const;

const VALVE_STATE_BADGE: Record<MomentId, string> = {
  filling: 'AV abertas · Semilunares fechadas',
  contraction: 'Todas as 4 valvas fechadas',
  ejection: 'AV fechadas · Semilunares abertas',
  relaxation: 'Todas as 4 valvas fechadas',
};

const chapter = diagramChapter<HeartView>('Coração e vasos sanguíneos', [
  {
    model: 'chambers',
    title: ['O coração', 'em movimento.'],
    rail: 'Câmaras',
    text: 'O corte frontal abre as quatro câmaras. Gire o coração para ver a profundidade das cavidades.',
    number: '4', unit: 'Câmaras cardíacas',
    label: 'Miocárdio',
    detail: 'Os átrios recebem o sangue, e os ventrículos o impulsionam para fora do coração. A parede do ventrículo esquerdo é a mais espessa.',
    diagram: 'Coração humano em corte frontal 3D, com as quatro câmaras, grandes vasos e sentido do fluxo sanguíneo.',
    predict: { question: 'Para onde vai o sangue que sai do ventrículo direito?', options: ['Para os pulmões', 'Para os tecidos do corpo'], right: 0, why: 'As artérias pulmonares levam o sangue do ventrículo direito aos pulmões.' },
  },
  {
    model: 'lungs',
    title: ['O caminho', 'até os pulmões.'],
    rail: 'Pulmões',
    text: 'O sangue pobre em O₂ sai do ventrículo direito pelo tronco pulmonar, recebe O₂ nos pulmões e retorna pelas veias pulmonares ao átrio esquerdo.',
    number: 'O₂', unit: 'Entra no sangue',
    label: 'Tronco pulmonar',
    detail: 'O tronco pulmonar sai do ventrículo direito e se divide nas artérias pulmonares direita e esquerda. Após a hematose nos pulmões, o sangue oxigenado volta pelas veias pulmonares ao átrio esquerdo.',
    diagram: 'Coração 3D destacando a pequena circulação: saída venosa pelo tronco pulmonar e retorno oxigenado pelas veias pulmonares.',
    predict: { question: 'Que vaso leva o sangue do ventrículo esquerdo aos tecidos?', options: ['A veia cava', 'A aorta'], right: 1, why: 'A aorta é a primeira artéria da circulação sistêmica. As veias cavas retornam ao átrio direito.' },
  },
  {
    model: 'tissues',
    title: ['Do coração', 'aos tecidos.'],
    rail: 'Tecidos',
    text: 'O ventrículo esquerdo envia sangue rico em O₂ à aorta. Depois de irrigar os tecidos, ele volta pelas veias cavas superior e inferior ao átrio direito.',
    number: 'O₂', unit: 'Passa para os tecidos',
    label: 'Arco da aorta',
    detail: 'A aorta sai do ventrículo esquerdo e forma o arco aórtico, cujos ramos levam sangue oxigenado à cabeça, aos braços e ao restante do corpo; as veias cavas devolvem o sangue venoso ao átrio direito.',
    diagram: 'Coração 3D destacando a grande circulação: saída arterial pelo arco da aorta e retorno venoso pelas veias cavas.',
    predict: { question: 'Quando um ventrículo contrai, o que impede o refluxo para o átrio?', options: ['A valva entre as duas câmaras', 'O septo entre os dois ventrículos'], right: 0, why: 'A pressão ventricular fecha a valva atrioventricular. O septo separa os lados do coração.' },
  },
  {
    model: 'valves',
    title: ['As valvas', 'fecham a volta.'],
    rail: 'Valvas',
    text: 'No enchimento, tricúspide e mitral abrem enquanto pulmonar e aórtica permanecem fechadas. Na ejeção, ocorre o inverso para garantir fluxo em sentido único.',
    number: '4', unit: 'Valvas cardíacas',
    label: 'Valva mitral',
    detail: 'Tricúspide e mitral (atrioventriculares) impedem o refluxo dos ventrículos aos átrios durante a sístole; pulmonar e aórtica (semilunares) impedem o retorno das artérias aos ventrículos na diástole.',
    diagram: 'Coração 3D em corte no plano das quatro valvas (tricúspide, mitral, pulmonar e aórtica) abrindo e fechando em alternância.',
    predict: { question: 'Com a mesma vazão, o que acontece com a velocidade média se a área total cair à metade?', options: ['Cai à metade', 'Dobra'], right: 1, why: 'Com vazão constante, a velocidade média é a vazão dividida pela área transversal total.' },
  },
  {
    model: 'wideBed',
    title: ['Nos capilares,', 'a área importa.'],
    rail: 'Capilares',
    text: 'Os capilares são estreitos, mas juntos formam uma grande área transversal. Com a mesma vazão, o sangue passa mais devagar pela rede mais ampla.',
    number: '1×', unit: 'Velocidade de referência',
    label: 'Miocárdio',
    detail: 'O músculo do coração é irrigado por capilares alimentados pelas coronárias na sua superfície. Na comparação, oito canais de igual calibre têm o dobro da área de quatro, reduzindo a velocidade média à metade.',
    diagram: 'Coração 3D destacando o miocárdio ventricular esquerdo e o fluxo coronariano superficial em duas áreas de rede capilar.',
  },
], 'Área 8×', {
  model: 'narrowBed', option: 'Área 4×',
  number: '2×', unit: 'Velocidade relativa',
  text: 'Com quatro canais em vez de oito, a área total cai à metade. Mantida a vazão, a velocidade média dobra.',
  label: 'Miocárdio',
  detail: 'Com Q constante, a velocidade média é dada por v = Q/A. O controle compara duas áreas agregadas possíveis para uma rede de capilares.',
  diagram: 'Coração 3D destacando o miocárdio e o fluxo coronariano acelerado ao dobro quando a área transversal cai à metade.',
});

/**
 * Mede a área livre do palco 3D sem sobrepor título, leitura numérica,
 * botões de câmera nem o painel inferior, mantendo o coração inteiro visível
 * e centralizado tanto na vista geral quanto na aproximação.
 */
function measureHeartStage(shell: HTMLDivElement, width: number, height: number): HeartStageBox {
  const narrow = width <= 640;
  const origin = shell.getBoundingClientRect();
  const rectOf = (selector: string) => {
    const el = shell.querySelector<HTMLElement>(selector);
    if (!el || !el.getClientRects().length || getComputedStyle(el).display === 'none') return null;
    const r = el.getBoundingClientRect();
    return { left: r.left - origin.left, right: r.right - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top };
  };
  const intro = rectOf('.cr-intro');
  const temp = rectOf('.cr-temp');
  const tools = rectOf('.cr-tools');
  const bottom = rectOf('.cr-bottom');
  const readout = rectOf('.cr-readout');

  const bottomLimit = Math.max(280, Math.min(bottom?.top ?? height, readout?.top ?? height) - 10);

  if (narrow) {
    const topLimit = Math.max(intro?.bottom ?? 84, temp?.bottom ?? 144) + 12;
    const x = 14;
    const rightEdge = Math.min(width - 14, (tools?.left ?? width - 58) - 4);
    // No celular, o coração fica centralizado na largura útil e com folga vertical
    // garantida acima de `.cr-bottom` (em fluxo normal, nunca sobreposto).
    const stageW = Math.max(220, Math.min(width - 28, (rightEdge - x) + 34));
    const stageH = Math.max(240, bottomLimit - topLimit);
    return { x: (width - stageW) * .5, y: topLimit, width: stageW, height: stageH };
  }

  // No desktop, o palco fica totalmente à direita do título `.cr-intro` e à
  // esquerda dos botões de câmera `.cr-tools`, sem nunca tocar uma letra do título.
  const leftEdge = Math.max((intro?.right ?? width * .36) + 16, (temp?.right ?? 190) + 28);
  const rightEdge = Math.min(width - 18, (tools?.left ?? width - 68) - 14);
  const topLimit = 72;
  return {
    x: leftEdge,
    y: topLimit,
    width: Math.max(280, rightEdge - leftEdge),
    height: Math.max(320, bottomLimit - topLimit),
  };
}

/**
 * Posiciona a pílula do ponto de interesse na margem livre mais próxima da
 * estrutura projetada — fora do centro do coração quando ampliado — para
 * manter os folhetos das valvas e as câmaras 100% visíveis.
 */
function connectHeartLabel(
  ctx: CanvasRenderingContext2D,
  ink: { guia: string; ponto: string },
  shell: HTMLDivElement,
  hotspot: HTMLButtonElement | null,
  stage: HeartStageBox,
  anchor: { x: number; y: number },
  focus: number,
  view: HeartView,
  time: { elapsed: number; still: boolean },
) {
  if (!hotspot) return;
  const narrow = shell.getBoundingClientRect().width <= 640;
  const stageMidX = stage.x + stage.width * .5;
  const pillW = hotspot.getBoundingClientRect().width || 180;
  const pillH = hotspot.getBoundingClientRect().height || 52;

  // Em Pulmões, as duas etiquetas de fluxo ficam à direita do coração; a pílula
  // do Tronco pulmonar sai para a esquerda para nunca sobrepor "Dos pulmões · O₂".
  const preferLeft = view === 'lungs' && focus <= .3;

  // Em zoom ou no celular, a pílula fica ancorada na borda livre do palco
  // (nunca cobrindo a valva ampliada no centro).
  const preferred = narrow
    ? { x: Math.max(14, stage.x + 6), y: stage.y + stage.height - pillH * .5 - 4 }
    : focus > .3 || preferLeft
      ? { x: Math.max(24, stage.x - pillW - 10), y: Math.min(stage.y + stage.height - pillH * .5 - 6, Math.max(stage.y + 110, anchor.y + 42)) }
      : anchor.x < stageMidX
        ? { x: Math.max(24, stage.x - pillW * .78), y: Math.min(stage.y + stage.height - pillH * .5 - 4, Math.max(stage.y + 18, anchor.y + 20)) }
        : { x: Math.min(stage.x + stage.width - pillW + 24, anchor.x + 56), y: Math.min(stage.y + stage.height - pillH * .5 - 4, Math.max(stage.y + 24, anchor.y + 42)) };

  // Protege o miolo do coração na ampliação para a pílula nunca cobrir o alvo.
  const heartGuard = focus > .3
    ? [{ x: stage.x + stage.width * .2, y: stage.y + stage.height * .15, width: stage.width * .6, height: stage.height * .7 }]
    : [];
  const placed = positionImmersiveLabel(shell, hotspot, preferred, heartGuard, false);

  const shellRect = shell.getBoundingClientRect();
  const pillRect = hotspot.getBoundingClientRect();
  const pillBox = {
    left: pillRect.left - shellRect.left,
    right: pillRect.right - shellRect.left,
    top: pillRect.top - shellRect.top,
    bottom: pillRect.bottom - shellRect.top,
  };
  const targetX = Math.max(pillBox.left, Math.min(pillBox.right, anchor.x));
  const targetY = Math.max(pillBox.top, Math.min(pillBox.bottom, anchor.y));

  ctx.save();
  ctx.strokeStyle = ink.guia;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(anchor.x, anchor.y);
  ctx.lineTo(targetX || placed.x, targetY || placed.y);
  ctx.stroke();

  ctx.fillStyle = ink.ponto;
  ctx.beginPath();
  ctx.arc(anchor.x, anchor.y, 3.5, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();

  paintSelectionHalo(ctx, ink.ponto, anchor, hotspot, time);
}

/** Nome curto e lado de cada estrutura: a etiqueta fica no canto do palco, fora do coração. */
const HEART_NAMES: Record<HeartView, readonly (readonly [HeartPointName, string, number, number])[]> = {
  chambers: [
    ['Átrio direito', 'Átrio direito', .02, .30], ['Ventrículo direito', 'Ventrículo direito', .04, .80],
    ['Átrio esquerdo', 'Átrio esquerdo', .98, .22], ['Ventrículo esquerdo', 'Ventrículo esquerdo', .98, .84],
  ],
  lungs: [['Ventrículo direito', 'Ventrículo direito', .04, .82], ['Átrio esquerdo', 'Átrio esquerdo', .98, .66]],
  tissues: [['Ventrículo esquerdo', 'Ventrículo esquerdo', .98, .82], ['Átrio direito', 'Átrio direito', .02, .56]],
  valves: [
    ['Tricúspide', 'Tricúspide', .02, .72], ['Pulmonar', 'Pulmonar', .02, .20],
    ['Aórtica', 'Aórtica', .98, .16], ['Mitral', 'Mitral', .98, .42], ['Cordas tendíneas', 'Cordas tendíneas', .98, .80],
  ],
  wideBed: [['Ventrículo esquerdo', 'Ventrículo esquerdo', .04, .86], ['Átrio esquerdo', 'Átrio esquerdo', .98, .18]],
  narrowBed: [['Ventrículo esquerdo', 'Ventrículo esquerdo', .04, .86], ['Átrio esquerdo', 'Átrio esquerdo', .98, .18]],
};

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

  // Ao trocar de etapa, limpa a seleção da etapa anterior e sai do zoom focado.
  useEffect(() => {
    setChamber(undefined);
    setValve(undefined);
    state.setZoomed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  const openMitral = () => {
    setChamber(undefined);
    setValve(active.model === 'valves' ? 1 : undefined);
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

  const refs = useImmersiveCanvas({
    state,
    camera: { rotation: .14, tilt: .06, yawLimit: 1.35, turnStep: .3 },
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
        const stage = measureHeartStage(shell, frame.width, frame.height);
        const named = (label: string | undefined, fallback: HeartPointName) =>
          label && label in HEART_POINTS ? label as HeartPointName : fallback;
        const inspected = named(selected?.label ?? (showCycle ? 'Mitral' : active.label), 'Miocárdio');
        const result = model.paint(frame.ctx, stage, {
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
          tema: frame.tema,
          canvasWidth: frame.width,
          canvasHeight: frame.height,
        });
        if (result) {
          connectHeartLabel(frame.ctx, frame.pal, shell, hotspot.current, stage, result.label, focus, active.model, frame);
          // A etiqueta desvia da pílula e dos botões, que ficam por cima do desenho.
          const origin = shell.getBoundingClientRect();
          const avoid = [hotspot.current, shell.querySelector<HTMLElement>('.cr-tools')].flatMap(element => {
            const rect = element?.getBoundingClientRect();
            return rect?.width ? [{ x: rect.left - origin.left, y: rect.top - origin.top, width: rect.width, height: rect.height }] : [];
          });
          paintAtlasMarks(frame.ctx, HEART_NAMES[active.model].map(([name, text, x, y]) => {
            const point = result.locate(name);
            return { text, at: [(point.x - stage.x) / stage.width, (point.y - stage.y) / stage.height], to: [x, y] };
          }), {
            box: stage, bounds: stage, avoid, dark: frame.tema === 'noite', mobile: frame.mobile, opacity: 1 - focus, appear: 1,
            project: ([x, y]) => ({ x: stage.x + x * stage.width, y: stage.y + y * stage.height }),
          });
          mitralBounds.current = result.mitral;
          return;
        }
      }
      mitralBounds.current = paintHeart(frame, active.model, refs.shell.current, hotspot.current,
        reliefs.current.get(HEART_ART[0]), atlas.current, selected, beat);
    },
  });

  const canvasLabel = showCycle
    ? 'Coração humano em corte frontal 3D. Os ventrículos contraem, as valvas atrioventriculares e semilunares alternam a abertura e o fluxo muda com o batimento.'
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
          const dx = (event.clientX - rect.left - point.x) / Math.max(18, point.width);
          const dy = (event.clientY - rect.top - point.y) / Math.max(16, point.height);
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
        ? 'Acompanhe o batimento. Toque na mitral ou nas câmaras abaixo para inspecionar de perto em câmera lenta.'
        : active.text}
      detailText={selected?.detail ?? (showCycle && active.model === 'chambers'
        ? valves[1].detail
        : active.detail)}
      rotationAvailable
      dragOnly
      emphasizeCurrentStep
      footNote="Azul indica sangue pobre em O₂ · Vermelho indica sangue rico em O₂"
    >
      {showCycle && <div className="cr-heart-cycle">
        <div className="cr-heart-moments" role="group" aria-label="Fases do batimento">
          {MOMENTS.map(item => <button type="button" key={item.id} className="cr-choice"
            aria-current={moment === item.id ? 'step' : undefined} onClick={() => seek(item.id)}>{item.label}</button>)}
        </div>
        <div className="cr-heart-valve-state" aria-live="polite">{VALVE_STATE_BADGE[moment]}</div>
        <p>{currentMoment.description}</p>
      </div>}
      {landmarks && <div className="cr-compare cr-heart-landmarks" role="group" aria-label={active.model === 'chambers' ? 'Câmaras do coração' : 'Valvas e cordas tendíneas'}>
        {landmarks.map((item, index) => <button type="button" key={item.label} className="cr-choice"
          aria-pressed={item === selected} onClick={() => selectLandmark(index)}>{item.label}</button>)}
      </div>}
      {state.detail && <button type="button" className="cr-choice cr-heart-back" onClick={() => {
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
