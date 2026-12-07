import { useEffect, useRef, useState } from 'react';
import { ImmersiveShell, useImmersiveCanvas, useImmersiveState } from './immersiveStage';
import { diagramChapter } from './comparisonChapter';
import { paintHeart } from './heartDrawing';
import { chambers, valves } from './heartCutaway';
import { cycleAt, MOMENTS, seekCycle, type MomentId } from './cardiacCycle';
import type { HeartView, HeartVolume } from './heartVolume';
import './HeartImmersion.css';

const chapter = diagramChapter<HeartView>('Coração e vasos sanguíneos', [
  {
    model: 'chambers',
    title: ['O coração', 'em movimento.'],
    rail: 'Câmaras',
    text: 'As coronárias percorrem a superfície do músculo. Inspecione o miocárdio para revelar o espaço dentro dos ventrículos.',
    number: '4', unit: 'Câmaras cardíacas',
    label: 'Miocárdio',
    detail: 'A parede muscular aparece translúcida para revelar as cavidades dos ventrículos. Os átrios recebem o sangue, e os ventrículos o impulsionam para fora do coração.',
    diagram: 'Modelo anatômico tridimensional do coração humano com miocárdio, coronárias e grandes vasos.',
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
    diagram: 'Coração anatômico com o tronco pulmonar em destaque e marcadores saindo do ventrículo direito.',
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
    diagram: 'Coração anatômico com a aorta e a veia cava superior em destaque.',
    predict: { question: 'Quando um ventrículo contrai, o que impede o refluxo para o átrio?', options: ['A valva entre as duas câmaras', 'O septo entre os dois ventrículos'], right: 0, why: 'A pressão ventricular fecha a valva atrioventricular. O septo separa os lados do coração.' },
  },
  {
    model: 'valves',
    title: ['As valvas', 'fecham a volta.'],
    rail: 'Valvas',
    text: 'Na contração dos ventrículos, a tricúspide e a mitral fecham. O sangue segue para as artérias quando as valvas de saída abrem.',
    number: 'AV', unit: 'Valvas atrioventriculares',
    label: 'Saídas dos ventrículos',
    detail: 'A tricúspide e a mitral ficam dentro do coração, entre os átrios e os ventrículos. A malha mostra as saídas para a aorta e o tronco pulmonar.',
    diagram: 'Coração anatômico com marcadores do fluxo nas saídas dos dois ventrículos.',
    predict: { question: 'Com a mesma vazão, o que acontece com a velocidade média se a área total cair à metade?', options: ['Cai à metade', 'Dobra'], right: 1, why: 'Com vazão constante, a velocidade média é a vazão dividida pela área transversal total.' },
  },
  {
    model: 'wideBed',
    title: ['Nos capilares,', 'a área importa.'],
    rail: 'Capilares',
    text: 'Os capilares são estreitos, mas juntos formam uma grande área transversal. Com a mesma vazão, o sangue passa mais devagar pela rede mais ampla.',
    number: '1×', unit: 'Velocidade de referência',
    label: 'Artérias coronárias',
    detail: 'As coronárias acompanham a superfície do coração e levam sangue ao músculo. Na comparação, oito canais de igual calibre têm o dobro da área de quatro.',
    diagram: 'Coração anatômico com as artérias coronárias em destaque. A comparação usa uma rede de oito canais.',
  },
], 'Área 8×', {
  model: 'narrowBed', option: 'Área 4×',
  number: '2×', unit: 'Velocidade relativa',
  text: 'Com quatro canais em vez de oito, a área total cai à metade. Mantida a vazão, a velocidade média dobra.',
  label: 'Artérias coronárias',
  detail: 'Com Q constante, a velocidade média é dada por v = Q/A. O controle compara duas áreas agregadas possíveis para uma rede de capilares.',
  diagram: 'Coração anatômico com as artérias coronárias em destaque. A comparação usa uma rede de quatro canais.',
});

export default function HeartImmersion() {
  const state = useImmersiveState(chapter.phases, undefined, 'biologia', 'circulatorio');
  const [alternate, setAlternate] = useState(false);
  const [presentation, setPresentation] = useState<'cut' | 'volume'>('cut');
  const [chamber, setChamber] = useState<number>();
  const [valve, setValve] = useState<number>();
  const [moment, setMoment] = useState<MomentId>(MOMENTS[0].id);
  const clock = useRef<{ offset: number; seek: MomentId | null; moment: MomentId; elapsed: number; lastFrame: number }>({
    offset: MOMENTS[0].sample, seek: null, moment: MOMENTS[0].id, elapsed: 0, lastFrame: 0,
  });
  const [availability, setAvailability] = useState<'loading' | 'model' | 'unavailable'>('loading');
  const volume = useRef<HeartVolume | null>(null);
  const cutaway = useRef<HTMLImageElement | null>(null);
  const atlas = useRef<HTMLImageElement | null>(null);
  const mitralBounds = useRef<ReturnType<typeof paintHeart>>(undefined);
  const start = useRef<{ x: number; y: number } | null>(null);
  const hotspot = useRef<HTMLButtonElement>(null);
  const comparing = state.phase === chapter.phases.length - 1;
  const active = comparing && alternate ? chapter.comparison : chapter.phases[state.phase];
  const showVolume = presentation === 'volume' && availability === 'model';
  const inspectingVentricles = active.model === 'chambers' && state.detail && showVolume;
  const landmarks = active.model === 'chambers' ? chambers : active.model === 'valves' ? valves : undefined;
  const landmarkIndex = active.model === 'chambers' ? chamber : valve;
  const selected = !showVolume && landmarkIndex !== undefined ? landmarks?.[landmarkIndex] : undefined;
  const showCycle = !showVolume && (active.model === 'chambers' || active.model === 'valves');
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
    state.setZoomed(active.model === 'valves' && valves[index].label === 'Mitral');
  };
  const show = (next: 'cut' | 'volume') => {
    if (next === presentation) return;
    setPresentation(next);
    setAvailability('loading');
    state.setDetail(false);
    state.setZoomed(false);
  };

  useEffect(() => {
    const image = new Image();
    image.src = '/visual-assets/heart-circulation-atlas.webp';
    cutaway.current = image;
    const illustration = new Image();
    illustration.src = '/visual-assets/heart-anatomy/heart-atlas-cutaway.webp';
    atlas.current = illustration;
    return () => {
      cutaway.current = null;
      atlas.current = null;
    };
  }, []);

  useEffect(() => {
    if (presentation !== 'volume') return;
    const controller = new AbortController();
    let fallback = false;
    const showStill = () => {
      if (controller.signal.aborted || fallback) return;
      fallback = true;
      volume.current?.dispose();
      volume.current = null;
      setAvailability('unavailable');
    };
    void import('./heartVolume').then(({ loadHeartVolume }) => {
      controller.signal.throwIfAborted();
      return loadHeartVolume(controller.signal, showStill);
    }).then(result => {
      if (controller.signal.aborted || fallback) {
        result.dispose();
        return;
      }
      volume.current = result;
      setAvailability('model');
    }).catch(showStill);
    return () => {
      controller.abort();
      volume.current?.dispose();
      volume.current = null;
    };
  }, [presentation]);

  const refs = useImmersiveCanvas({
    state,
    camera: { rotation: .14, tilt: .06 },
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
      mitralBounds.current = paintHeart(frame, active.model, inspectingVentricles, refs.shell.current, hotspot.current,
        showVolume ? volume.current : null, cutaway.current, atlas.current, selected, beat);
    },
  });

  const canvasLabel = showVolume
    ? inspectingVentricles ? 'Parede muscular translúcida com as duas cavidades ventriculares visíveis.' : active.diagram
    : 'Coração humano em corte frontal. Os ventrículos se contraem, a mitral abre e fecha e o fluxo muda com o batimento.';

  return <>
    <div className="vs-vista-toggle vs-heart-presentation" role="group" aria-label="Apresentação do coração">
      <button type="button" aria-pressed={presentation === 'cut'} onClick={() => show('cut')}>Corte anatômico</button>
      <button type="button" aria-pressed={presentation === 'volume'} onClick={() => show('volume')}>Modelo 3D</button>
    </div>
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
      text={active.model === 'chambers' && !showVolume
        ? 'Acompanhe o batimento. Toque na mitral para ver os dois folhetos de perto, em câmera lenta.'
        : active.text}
      detailText={selected?.detail ?? (showCycle && active.model === 'chambers'
        ? valves[1].detail
        : active.detail)}
      rotationAvailable={showVolume}
      emphasizeCurrentStep
      footNote="Azul indica menos O₂ · Vermelho indica mais O₂"
    >
      {presentation === 'volume' && availability !== 'model' && <p className="cr-detail" role="status">
        {availability === 'loading' ? 'Carregando o modelo tridimensional…' : 'O modelo 3D está indisponível neste navegador. O corte anatômico continua aberto.'}
      </p>}
      {showCycle && <div className="cr-heart-cycle">
        <div className="cr-heart-moments" role="group" aria-label="Fases do batimento">
          {MOMENTS.map(item => <button type="button" key={item.id} className="cr-choice"
            aria-current={moment === item.id ? 'step' : undefined} onClick={() => seek(item.id)}>{item.label}</button>)}
        </div>
        <p>{currentMoment.description}</p>
      </div>}
      {landmarks && !showVolume && <div className="cr-compare cr-heart-landmarks" role="group" aria-label={active.model === 'chambers' ? 'Câmaras do coração' : 'Valvas e cordas tendíneas'}>
        {landmarks.map((item, index) => <button type="button" key={item.label} className="cr-choice"
          aria-pressed={item === selected} onClick={() => selectLandmark(index)}>{item.label}</button>)}
      </div>}
      {state.detail && !inspectingVentricles && <button type="button" className="cr-choice" onClick={() => {
        setChamber(undefined);
        setValve(undefined);
        state.setDetail(false);
        state.setZoomed(false);
        hotspot.current?.focus();
      }}>Voltar à vista geral</button>}
      {inspectingVentricles && <button type="button" className="cr-choice" onClick={() => { state.setDetail(false); state.setZoomed(false); hotspot.current?.focus(); }}>
        Voltar ao exterior
      </button>}
      {comparing && <div className="cr-compare" role="group" aria-label="Comparar áreas capilares">
        <button type="button" className="cr-choice" aria-pressed={!alternate} onClick={() => setAlternate(false)}>{chapter.initialOption}</button>
        <button type="button" className="cr-choice" aria-pressed={alternate} onClick={() => setAlternate(true)}>{chapter.comparison.option}</button>
        <span className="cr-capillary-bed" data-fast={alternate} data-still={state.paused || state.reduced} role="img" aria-label={alternate ? 'Quatro canais em paralelo' : 'Oito canais em paralelo'}>
          {Array.from({ length: alternate ? 4 : 8 }, (_, index) => <span key={index} />)}
        </span>
      </div>}
    </ImmersiveShell>
    <p className="mt-2 text-xs">
      Modelo 3D <a className="underline" href="/visual-assets/heart-anatomy/ATTRIBUTION.md">BodyParts3D · CC BY 4.0</a>
    </p>
  </>;
}
