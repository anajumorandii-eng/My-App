import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLiveReducedMotion } from '../../hooks/useLiveReducedMotion';
import { paintSelectionHalo, positionImmersiveLabel, type OverlayBox } from './immersiveLayout';
import { TINTAS, tintaDaCena, variaveisDaCasca, type MateriaDaCena, type SistemaAnatomico, type TemaDaCena, type Tinta } from './immersivePalette';
import './PcrImmersion.css';

/**
 * O que toda cena imersiva tem em comum: etapas com previsão, as duas tintas,
 * a casca com trilho e rodapé, e o laço de desenho com câmera.
 *
 * A cena da PCR foi feita com tudo isso dentro do próprio componente, o que
 * estava certo para uma cena. A especificação dela já registrava que seria
 * errado para duas: a de Lenz teria de copiar umas duzentas linhas que não
 * falam de DNA nem de ímã. Este módulo é essa parte comum, escrita para a
 * segunda cena.
 *
 * A PCR ainda não foi migrada para cá de propósito. Outras sessões estavam
 * mexendo nela (PRs #442, #445 e #446) quando este arquivo nasceu, e mover o
 * componente inteiro no meio disso trocaria um ganho de organização por
 * conflito certo. A folha de estilo é a mesma (`PcrImmersion.css`, que apesar
 * do nome só fala de `.crivo-immersion` e `.cr-*`); a migração é o passo seguinte.
 */
export interface ImmersivePhase {
  /** Título em duas partes; a segunda sai em itálico serifado. */
  title: [string, string];
  kicker: string;
  /** Nome curto no trilho de etapas. */
  rail: string;
  text: string;
  /** Leitura grande à esquerda e a legenda dela. */
  number: string;
  unit: string;
  /** Texto do botão de avançar. */
  action: string;
  /** Nome do ponto de interesse e o detalhe que ele abre. */
  label: string;
  detail: string;
  /** Pergunta sobre o que a PRÓXIMA etapa vai mostrar; a última não tem próxima. */
  predict?: { question: string; options: [string, string]; right: 0 | 1; why: string };
}

export type { MateriaDaCena, TemaDaCena } from './immersivePalette';

/**
 * A tinta da Biologia, que era a única antes de cada matéria ter a sua. Fica
 * exportada com o nome antigo porque a PCR e os testes ainda a leem direto.
 */
export const TINTA_BASE = { noite: TINTAS.biologia.noite.canvas, caderno: TINTAS.biologia.caderno.canvas } as const;
export type TintaBase = Tinta;

export const seed = (i: number) => { const value = Math.sin(i * 127.1 + 311.7) * 43758.5453; return value - Math.floor(value); };
const rgba = (hex: string, alpha: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${alpha})`; };

/** O tema escuro do aplicativo marca `<html class="dark">`; a cena acompanha. */
function useAppEscuro(): boolean {
  const ler = () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const [escuro, setEscuro] = useState(ler);
  useEffect(() => {
    const observer = new MutationObserver(() => setEscuro(ler()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return escuro;
}

/**
 * Estado que a casca mostra e o laço lê: etapa, previsão, detalhe, aproximação,
 * pausa, movimento reduzido e tinta. As regras são as que a PCR fixou.
 */
export function useImmersiveState(phases: readonly ImmersivePhase[], temaInicial?: TemaDaCena, materia: MateriaDaCena = 'biologia', sistema?: SistemaAnatomico) {
  const [phase, setPhase] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [detail, setDetail] = useState(false);
  // O que a estudante previu ao sair da etapa anterior. Vale só nesta visita:
  // a cena não é avaliação, e evidência continua vindo de Testar e Reconstruir.
  const [previsao, setPrevisao] = useState<{ acertou: boolean; porque: string } | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useLiveReducedMotion();
  // Sem escolha, a tinta segue o tema do aplicativo; quem troca pelo botão fica
  // com a escolha enquanto a cena estiver aberta.
  const appEscuro = useAppEscuro();
  const [escolhida, setEscolhida] = useState<TemaDaCena | null>(temaInicial ?? null);
  const tema: TemaDaCena = escolhida ?? (appEscuro ? 'noite' : 'caderno');
  const turn = useRef(0);

  const goTo = (value: number) => { setPhase(value); setDetail(false); setPrevisao(null); };
  const prever = (escolha: number) => {
    const pergunta = phases[phase].predict;
    if (!pergunta) return;
    setPhase(phase + 1); setDetail(false);
    setPrevisao({ acertou: escolha === pergunta.right, porque: pergunta.why });
  };
  return {
    phase, goTo, prever, previsao, detail, setDetail, zoomed, setZoomed, paused, setPaused, reduced, tema, materia, sistema,
    alternarTinta: () => setEscolhida(tema === 'noite' ? 'caderno' : 'noite'),
    turn,
  };
}
export type ImmersiveState = ReturnType<typeof useImmersiveState>;

export interface ImmersiveFrame {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  mobile: boolean;
  /** Segundos desde o quadro anterior, limitados a 0,05. */
  delta: number;
  /** Tempo de cena: não anda com a cena pausada nem com movimento reduzido. */
  elapsed: number;
  rotation: number;
  tilt: number;
  zoom: number;
  /** Fração do caminho que uma grandeza anda até o alvo neste quadro. */
  ease: number;
  /** Parada: pausa manual ou movimento reduzido. */
  still: boolean;
  /** A etapa ou o cenário mudaram desde o quadro anterior. */
  changed: boolean;
  pal: TintaBase;
  tema: TemaDaCena;
  dragging: boolean;
}

/**
 * Canvas, câmera e laço. A cena entrega `draw` e recebe um quadro pronto.
 *
 * As três regras que custaram correção na PCR moram aqui, para a cena seguinte
 * não ter de reaprendê-las:
 * - o laço só desenha com a cena na tela E a aba à frente, guardadas em
 *   separado (com uma variável só, voltar à aba religava o desenho fora da tela);
 * - a pausa manual conserva o estado (`ease` vira 0), e trocar de etapa
 *   durante a pausa mostra direto o resultado (`ease` vira 1 nesse quadro);
 * - movimento reduzido é independente da pausa e apresenta sempre o estado final.
 */
export function useImmersiveCanvas(options: {
  state: ImmersiveState;
  /** Muda quando o cenário da cena muda sem trocar de etapa (ex.: com e sem primers). */
  variant?: string;
  /** Deriva da câmera em rad/s; 0 para cenas que não devem girar sozinhas. */
  autoSpin?: number;
  /**
   * `yawLimit` prende o giro a ± esse valor em torno da rotação inicial, e
   * `turnStep` é quanto cada toque nos botões de giro soma (padrão: 60°).
   */
  camera?: { rotation: number; tilt: number; tiltLimit?: number; yawLimit?: number; turnStep?: number };
  draw: (frame: ImmersiveFrame) => void;
}) {
  const shell = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const { state } = options;
  // O laço lê tudo por aqui: recriá-lo a cada clique reiniciaria a animação.
  const live = useRef(options); live.current = options;

  useEffect(() => {
    const shellEl = shell.current, canvasEl = canvas.current;
    // jsdom não implementa Canvas 2D: sem contexto, a cena fica só com o texto,
    // que é o que os testes de componente verificam.
    const ctx = canvasEl?.getContext?.('2d', { alpha: false });
    if (!shellEl || !canvasEl || !ctx) return;
    const inicio = live.current.camera ?? { rotation: .18, tilt: .12 };
    const limite = inicio.tiltLimit ?? .4;
    const passo = inicio.turnStep ?? Math.PI / 3;
    // Sem o limite, arrastar além do que a cena mostra acumulava giro invisível:
    // era preciso arrastar tudo de volta antes de a peça voltar a se mexer.
    const preso = (value: number) => inicio.yawLimit === undefined ? value
      : Math.max(inicio.rotation - inicio.yawLimit, Math.min(inicio.rotation + inicio.yawLimit, value));
    let width = 960, height = 720, frameId = 0, previousTime = 0, visible = true, naTela = true, needsResize = false;
    let elapsed = 0, rotation = inicio.rotation, rotationTarget = inicio.rotation, tilt = inicio.tilt, tiltTarget = inicio.tilt, zoom = 1;
    let dragging = false, lastX = 0, lastY = 0;
    let lastPhase = live.current.state.phase, lastVariant = live.current.variant, lastPaused = false, lastTurn = live.current.state.turn.current;

    const resize = () => {
      const rect = shellEl.getBoundingClientRect(); width = rect.width; height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      canvasEl.width = Math.round(width * ratio); canvasEl.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    // Mudar o bitmap depois de desenhar o apaga antes da pintura da página.
    // O próximo quadro redimensiona e desenha junto, sem um clarão no intervalo.
    const observer = new ResizeObserver(() => { needsResize = true; }); observer.observe(shellEl); resize();

    const frame = (timestamp: number) => {
      frameId = requestAnimationFrame(frame);
      if (!visible) return;
      if (needsResize) { resize(); needsResize = false; }
      const { state: now, variant, autoSpin = 0, draw } = live.current;
      const delta = previousTime ? Math.min((timestamp - previousTime) / 1000, .05) : .016; previousTime = timestamp;
      const changed = now.phase !== lastPhase || variant !== lastVariant; lastPhase = now.phase; lastVariant = variant;
      if (now.paused && !lastPaused) { rotationTarget = rotation; tiltTarget = tilt; }
      lastPaused = now.paused;
      if (now.turn.current !== lastTurn) { rotationTarget = preso(rotationTarget + passo * (now.turn.current - lastTurn)); lastTurn = now.turn.current; }
      const instant = now.reduced || (now.paused && changed);
      const ease = instant ? 1 : now.paused ? 0 : 1 - Math.exp(-delta * 3);
      const still = now.paused || now.reduced;
      if (!still) { elapsed += delta; if (!dragging) rotationTarget += delta * autoSpin; }
      const cameraEase = still ? 1 : Math.min(1, delta * 5);
      rotation += (rotationTarget - rotation) * cameraEase;
      tilt += (tiltTarget - tilt) * cameraEase;
      // Taxa 4: a aproximação leva cerca de meio segundo, tempo de ser vista
      // como movimento. Com 8 ela terminava num salto e parecia troca de quadro.
      zoom += ((now.zoomed ? 1.25 : 1) - zoom) * (still ? 1 : 1 - Math.exp(-delta * 4));
      draw({ ctx, width, height, mobile: width < 641, delta, elapsed, rotation, tilt, zoom, ease, still, changed, pal: tintaDaCena(now.materia, now.tema, now.sistema).canvas, tema: now.tema, dragging });
    };
    frameId = requestAnimationFrame(frame);

    const down = (event: PointerEvent) => { dragging = true; lastX = event.clientX; lastY = event.clientY; canvasEl.setPointerCapture?.(event.pointerId); };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      rotationTarget = preso(rotationTarget + (event.clientX - lastX) * .008); tiltTarget = Math.max(-limite, Math.min(limite, tiltTarget + (event.clientY - lastY) * .002));
      lastX = event.clientX; lastY = event.clientY;
    };
    const up = () => { dragging = false; };
    canvasEl.addEventListener('pointerdown', down); canvasEl.addEventListener('pointermove', move);
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) canvasEl.addEventListener(name, up);
    const atualizar = () => { visible = naTela && !document.hidden; previousTime = 0; };
    document.addEventListener('visibilitychange', atualizar);
    const onScreen = new IntersectionObserver(entries => { naTela = entries[entries.length - 1].isIntersecting; atualizar(); });
    onScreen.observe(shellEl);
    return () => {
      cancelAnimationFrame(frameId); observer.disconnect(); onScreen.disconnect();
      document.removeEventListener('visibilitychange', atualizar);
      canvasEl.removeEventListener('pointerdown', down); canvasEl.removeEventListener('pointermove', move);
      for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) canvasEl.removeEventListener(name, up);
    };
  }, []);
  // `state` só entra aqui para o tipo de retorno ficar junto do resto.
  void state;
  return { shell, canvas };
}

/** Fundo comum: base suave, degradê amplo que se mistura às bordas e poeira determinística. */
export function paintBackdrop(frame: ImmersiveFrame, particles: readonly { x: number; y: number; z: number; size: number; speed: number }[], centro?: string) {
  const { ctx, width, height, pal, elapsed, tema } = frame;
  const base = ctx.createLinearGradient(0, 0, 0, height);
  if (tema === 'noite') {
    base.addColorStop(0, pal.fundo);
    base.addColorStop(.42, pal.brilho[1]);
    base.addColorStop(1, pal.fundo);
  } else {
    base.addColorStop(0, pal.fundo);
    base.addColorStop(1, pal.fundo);
  }
  ctx.fillStyle = base; ctx.fillRect(0, 0, width, height);
  const radius = tema === 'noite' ? Math.max(width, height) * .78 : width * .65;
  const glow = ctx.createRadialGradient(width * .62, height * .38, 0, width * .6, height * .38, radius);
  glow.addColorStop(0, centro ?? pal.brilho[0]); glow.addColorStop(.52, pal.brilho[1]); glow.addColorStop(1, pal.brilho[2]);
  ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
  const light = ctx.createLinearGradient(width * .7, 0, width * .2, height * .7); light.addColorStop(0, pal.luz); light.addColorStop(.6, pal.fundo + '00');
  ctx.fillStyle = light; ctx.fillRect(0, 0, width, height);
  paintMotif(frame);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    // Paralaxe: a poeira mais próxima (z alto) corre mais quando a câmera gira,
    // que é o que dá fundo à cena da PCR.
    const x = (p.x * .5 + .5) * width + Math.sin(elapsed * p.speed * .15 + i) * 12 + Math.sin(frame.rotation) * (p.z - .5) * 70;
    const y = (((p.y * .5 + .5) * height - elapsed * p.speed * 3) % height + height) % height;
    ctx.globalAlpha = .05 + p.z * .2;
    if (p.size > 3) { const g = ctx.createRadialGradient(x, y, 0, x, y, p.size * 3); g.addColorStop(0, pal.poeiraGrande); g.addColorStop(1, pal.poeiraGrande + '00'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.size * 3, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = pal.poeira; ctx.beginPath(); ctx.arc(x, y, p.size * .45, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
}

/** A mesma poeira para todas as cenas planas: determinística, criada uma vez. */
export const PLATE_PARTICLES = Array.from({ length: 70 }, (_, i) => ({ x: seed(i) * 2 - 1, y: seed(i + 95) * 2 - 1, z: seed(i + 190), size: 1 + seed(i + 285) * 3.5, speed: .18 + seed(i + 380) * .4 }));
/**
 * Textura da matéria, parada e quase transparente. Parada porque o movimento
 * da cena é do fenômeno; um fundo que anda competiria com ele, e com movimento
 * reduzido teria de ser desligado à parte. A opacidade é a menor em que a
 * textura ainda aparece na captura a 390 px; acima disso ela disputa leitura
 * com as linhas finas do desenho (setas tracejadas, guias de rótulo).
 */
function paintMotif(frame: ImmersiveFrame) {
  const { ctx, width, height, pal, tema } = frame;
  if (pal.motivo === 'nenhum') return;
  ctx.save();
  ctx.strokeStyle = pal.motivoCor; ctx.fillStyle = pal.motivoCor; ctx.lineWidth = 1;
  // A rede tem três vezes mais traço por área que a grade; com a mesma
  // opacidade, no iPad em retrato ela competia com a molécula.
  const densidade = pal.motivo === 'rede' ? .55 : 1;
  ctx.globalAlpha = (tema === 'noite' ? .055 : .07) * densidade;
  const cx = width * .66, cy = height * .4;
  if (pal.motivo === 'grade') {
    const passo = 28;
    ctx.beginPath();
    for (let x = (cx % passo); x < width; x += passo) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = (cy % passo); y < height; y += passo) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();
    // Uma linha mais forte a cada cinco, como no papel milimetrado.
    ctx.globalAlpha *= 1.8; ctx.beginPath();
    for (let x = (cx % (passo * 5)); x < width; x += passo * 5) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = (cy % (passo * 5)); y < height; y += passo * 5) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();
  } else if (pal.motivo === 'campo') {
    for (let r = 46; r < Math.max(width, height) * 1.1; r += 46) {
      ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .62, 0, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (pal.motivo === 'rede') {
    // Um único caminho: as arestas compartilhadas não somam opacidade.
    const lado = 26, h = lado * Math.sqrt(3) / 2;
    const x0 = cx % (lado * 3) - lado * 3, y0 = cy % (h * 2) - h * 2;
    ctx.beginPath();
    for (let col = 0, x = x0; x < width + lado; col++, x += lado * 1.5) {
      for (let y = y0 + (col % 2) * h; y < height + h; y += h * 2) {
        for (let v = 0; v <= 6; v++) {
          const a = v * Math.PI / 3, px = x + lado * Math.cos(a), py = y + lado * Math.sin(a);
          if (v === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
      }
    }
    ctx.stroke();
  } else if (pal.motivo === 'carta') {
    const raio = Math.max(width, height) * .62;
    for (let k = -4; k <= 4; k++) {
      ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(k) / 4 * raio || .5, raio, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (let k = -4; k <= 4; k++) {
      const y = cy + k / 4 * raio * .92;
      ctx.beginPath(); ctx.moveTo(cx - raio * 1.4, y); ctx.lineTo(cx + raio * 1.4, y); ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Câmera dos desenhos planos (células, ondas, movimento, aritmética,
 * atualidades, membrana), tirada da molécula da PCR.
 *
 * Esses desenhos já se projetavam com giro e inclinação, mas o giro só
 * cisalhava a figura uns 10% e nada se movia até a estudante arrastar: lado a
 * lado com a PCR, pareciam ilustração chapada. Três coisas da PCR vêm para cá,
 * sem mexer no traço de nenhum desenho:
 * - o giro oscila sozinho, devagar, como a deriva da molécula. Oscila em vez
 *   de girar sem fim porque o desenho tem frente; de costas ele deixaria de ser
 *   lido. A oscilação anda com o tempo da cena, então para com a pausa e com
 *   movimento reduzido;
 * - perspectiva: o lado que gira para longe encolhe e o que vem para perto
 *   cresce, com a mesma distância de câmera da PCR (800);
 * - `fit` desconta o que a perspectiva acrescentaria na borda que se aproxima,
 *   para o desenho não sair do palco medido.
 *
 * `reach` é a meia largura do desenho, em pixels da tela.
 */
export function plateCamera(frame: ImmersiveFrame, reach: number) {
  const rotation = frame.rotation + .26 * Math.sin(frame.elapsed * .42);
  const tilt = frame.tilt + .1 * Math.sin(frame.elapsed * .31 + 1.3);
  const yaw = Math.sin(rotation);
  const distance = 800;
  const fit = 1 + Math.abs(yaw) * reach / distance;
  /** Aplica a perspectiva a um ponto já projetado; `x` é a coordenada horizontal do desenho em pixels. */
  const depth = (centerX: number, centerY: number, p: { x: number; y: number }, x: number) => {
    const k = distance / (distance + x * yaw) / fit;
    return { x: centerX + (p.x - centerX) * k, y: centerY + (p.y - centerY) * k };
  };
  return { rotation, tilt, yaw, depth };
}

export const makeParticles =(count = 95) => Array.from({ length: count }, (_, i) => ({ x: seed(i) * 2 - 1, y: seed(i + 95) * 2 - 1, z: seed(i + 190), size: 1 + seed(i + 285) * 3.5, speed: .18 + seed(i + 380) * .4 }));

/** Esferas com volume, geradas uma vez por cor e por tinta e desenhadas com `drawImage`. */
export function makeSphereSprites() {
  const sprites = new Map<string, HTMLCanvasElement>();
  return (color: string, tema: TemaDaCena, pal: Tinta = TINTA_BASE[tema]) => {
    const key = tema + pal.fundo + color, cached = sprites.get(key);
    if (cached) return cached;
    const sprite = document.createElement('canvas'); sprite.width = 80; sprite.height = 80;
    const c = sprite.getContext('2d')!;
    const g = c.createRadialGradient(28, 23, 1, 39, 39, 35);
    g.addColorStop(0, pal.esfera[0]); g.addColorStop(.15, color); g.addColorStop(.53, color); g.addColorStop(.84, pal.esfera[1]); g.addColorStop(1, pal.esfera[2]);
    c.fillStyle = g; c.beginPath(); c.arc(40, 40, 35, 0, Math.PI * 2); c.fill();
    c.strokeStyle = rgba(color, .7); c.lineWidth = 1; c.stroke();
    const shine = c.createRadialGradient(28, 22, 0, 28, 22, 15); shine.addColorStop(0, pal.reflexo + 'c9'); shine.addColorStop(1, pal.reflexo + '00');
    c.fillStyle = shine; c.beginPath(); c.arc(28, 22, 15, 0, Math.PI * 2); c.fill();
    sprites.set(key, sprite); return sprite;
  };
}

/**
 * Onde fica o botão do ponto de interesse, dado o ponto da cena que ele comenta.
 * Os limites são os medidos na PCR: a largura reservada inclui a folga das duas
 * ferramentas à direita, senão a etiqueta para debaixo do botão de aproximar.
 */
export function placeHotspot(frame: ImmersiveFrame, anchor: { x: number; y: number }, hotspot: HTMLButtonElement | null, limits?: { minY?: number; minX?: number; canvasObstacles?: readonly OverlayBox[]; reserveBelow?: boolean }) {
  const { ctx, width, mobile, pal } = frame;
  const labelWidth = mobile ? 236 : 250;
  const x = Math.max(limits?.minX ?? 0, Math.min(width - labelWidth - 14, Math.max(mobile ? 18 : width * .47, anchor.x + 24)));
  const y = Math.max(limits?.minY ?? (mobile ? 236 : 240), Math.min(mobile ? 292 : 400, anchor.y - 20));
  const shell = hotspot?.closest<HTMLDivElement>('.cr-shell');
  const placed = shell ? positionImmersiveLabel(shell, hotspot, { x, y }, limits?.canvasObstacles, limits?.reserveBelow) : { x, y };
  ctx.strokeStyle = pal.guia; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(anchor.x, anchor.y); ctx.lineTo(placed.x, placed.y); ctx.stroke();
  ctx.fillStyle = pal.ponto; ctx.beginPath(); ctx.arc(anchor.x, anchor.y, 2.4, 0, Math.PI * 2); ctx.fill();
  paintSelectionHalo(ctx, pal.ponto, anchor, hotspot, frame);
}

/**
 * A casca: tudo o que fica por cima do canvas. A cena entrega as etapas e o
 * que varia com o cenário (leitura, etiqueta, texto); o resto é igual em todas.
 */
export function ImmersiveControls({ phases, state, emphasizeCurrentStep, children }: {
  phases: readonly Pick<ImmersivePhase, 'rail'>[];
  state: Pick<ImmersiveState, 'phase' | 'goTo' | 'paused' | 'setPaused' | 'reduced' | 'tema' | 'alternarTinta'>;
  emphasizeCurrentStep?: boolean;
  children?: React.ReactNode;
}) {
  const { phase, goTo, paused, reduced, tema, alternarTinta, setPaused } = state;
  return <div className="cr-scene-controls">
    <nav className="cr-rail" data-emphasize-current={emphasizeCurrentStep || undefined} aria-label="Etapas da experiência"
      style={{ gridTemplateColumns: `repeat(${phases.length}, minmax(0, 1fr))` }}>
      {phases.map((item, index) => <button key={item.rail} type="button" className="cr-step" aria-current={index === phase ? 'step' : undefined} onClick={() => goTo(index)}>
        <motion.span initial={false}
          animate={{ scale: index === phase ? 1.12 : 1 }}
          transition={{ duration: reduced || paused ? 0 : .22 }}
        >{String(index + 1).padStart(2, '0')}</motion.span>{item.rail}
      </button>)}
    </nav>
    <div className="cr-scene-actions" role="group" aria-label="Aparência e movimento da cena">
      <button type="button" className="cr-motion cr-tema" aria-pressed={tema === 'noite'} onClick={alternarTinta}>
        <span aria-hidden="true">◐</span> {tema === 'noite' ? 'Ver em caderno' : 'Ver em noite'}
      </button>
      <button type="button" className="cr-motion" disabled={reduced} aria-pressed={paused || reduced} onClick={() => setPaused(value => !value)}>
        <span aria-hidden="true">{paused || reduced ? '▷' : 'Ⅱ'}</span> {reduced ? 'Movimento reduzido' : paused ? 'Retomar movimento' : 'Pausar movimento'}
      </button>
    </div>
    {children}
  </div>;
}

export function ImmersiveShell(props: {
  state: ImmersiveState;
  phases: readonly ImmersivePhase[];
  refs: { shell: React.RefObject<HTMLDivElement | null>; canvas: React.RefObject<HTMLCanvasElement | null>; hotspot: React.RefObject<HTMLButtonElement | null> };
  sectionLabel: string;
  canvasLabel: string;
  canvasPointer?: Pick<React.ComponentProps<'canvas'>, 'onPointerDown' | 'onPointerUp' | 'onPointerCancel'>;
  eyebrow: string;
  indicator: string;
  watermark: string;
  /** Nome do objeto nos botões de câmera: "Girar molécula", "Girar cena". */
  objeto: string;
  rotationAvailable?: boolean;
  /**
   * Giro contido, sem o botão ↻. O relevo das ilustrações gira até ±0,3 rad a
   * partir da frente; o ↻ soma 60° a cada toque, então o primeiro toque já
   * batia no limite e os seguintes não faziam nada. No lugar dele ficam dois
   * botões de passo curto, para esquerda e direita: sem eles o giro seria só
   * de arraste, fora do alcance de quem usa teclado.
   */
  dragOnly?: boolean;
  /** O que a etapa atual mostra, quando difere do que está em `phases` (cenário alternativo). */
  reading?: { number: string; unit: string };
  readingInControls?: boolean;
  emphasizeCurrentStep?: boolean;
  label?: string;
  text?: string;
  detailText?: string;
  hotspotHint?: string;
  controls?: React.ReactNode;
  /** Controles próprios da cena, abaixo do texto (ex.: os dois cenários da última etapa). */
  children?: React.ReactNode;
  footNote?: string;
}) {
  const { state, phases, refs } = props;
  const data = phases[state.phase];
  const label = props.label ?? data.label;
  const reading = props.reading ?? { number: data.number, unit: data.unit };
  const { tema, materia, sistema, zoomed, previsao } = state;
  return <section className="crivo-immersion" data-tema={tema} data-materia={materia} data-sistema={sistema}
    style={variaveisDaCasca(materia, tema, sistema) as React.CSSProperties} aria-label={props.sectionLabel}>
    <ImmersiveControls state={state} phases={phases} emphasizeCurrentStep={props.emphasizeCurrentStep}>{props.controls}</ImmersiveControls>
    <div className="cr-shell" ref={refs.shell}>
      <canvas ref={refs.canvas} className="cr-canvas" role="img" aria-label={props.canvasLabel} {...props.canvasPointer} />
      <div className="cr-indicator"><span className="cr-dot" /><span>{props.indicator}</span></div>
      <div className="cr-intro">
        <div className="cr-eyebrow">{props.eyebrow}</div>
        <h2>{data.title[0]}<br /><em>{data.title[1]}</em></h2>
      </div>
      <div className="cr-watermark" aria-hidden="true">{props.watermark}</div>
      {!props.readingInControls && <div className="cr-temp"><span className="cr-temp-number">{reading.number}</span><span className="cr-temp-caption">{reading.unit}</span></div>}
      <div className="cr-tools">
        {props.rotationAvailable !== false && props.dragOnly && <>
          <button type="button" className="cr-tool" aria-label={`Girar ${props.objeto} para a esquerda`} onClick={() => { state.turn.current -= 1; }}>‹</button>
          <button type="button" className="cr-tool" aria-label={`Girar ${props.objeto} para a direita`} onClick={() => { state.turn.current += 1; }}>›</button>
        </>}
        {props.rotationAvailable !== false && !props.dragOnly && <button type="button" className="cr-tool" aria-label={`Girar ${props.objeto}`} onClick={() => { state.turn.current += 1; }}>↻</button>}
        <button type="button" className="cr-tool" aria-label={`${zoomed ? 'Afastar' : 'Aproximar'} ${props.objeto}`} aria-pressed={zoomed} onClick={() => state.setZoomed(value => !value)}>{zoomed ? '−' : '＋'}</button>
      </div>
      <button type="button" ref={refs.hotspot} className="cr-label" aria-label={`Inspecionar ${label.toLowerCase()}`} aria-expanded={state.detail} onClick={() => { state.setDetail(true); state.setZoomed(true); }}>
        <span className="cr-label-dot" /><span className="cr-label-copy">{label}<small>{props.hotspotHint ?? 'Toque para explorar'}</small></span>
      </button>
      <div className="cr-view-note">{props.rotationAvailable === false ? 'Toque para explorar' : props.dragOnly ? 'Arraste ou use ‹ › para girar · Toque para explorar' : 'Arraste para girar · Toque para explorar'}</div>
      <div className="cr-bottom">
        <div className="cr-readout">
          <div className="cr-copy">
            <div className="cr-stage-kicker">{data.kicker}</div>
            {previsao && <p className="cr-feedback" data-acertou={previsao.acertou} role="status">
              {/* No acerto, a explicação é o próprio texto da etapa logo abaixo. */}
              <strong>{previsao.acertou ? 'Você previu certo.' : 'Não foi isso.'}</strong>{!previsao.acertou && <> {previsao.porque}</>}
            </p>}
            <p className="cr-description" aria-live="polite">{props.text ?? data.text}</p>
            {state.detail && <p className="cr-detail">{props.detailText ?? data.detail}</p>}
            {props.children}
          </div>
          {data.predict && <div className="cr-predict" role="group" aria-label="Antes de avançar, preveja">
            <p><span>Antes de avançar</span>{data.predict.question}</p>
            <div>{data.predict.options.map((option, index) => <button key={option} type="button" className="cr-choice" onClick={() => state.prever(index)}>{option}</button>)}</div>
          </div>}
          <div className="cr-actions">
            <button type="button" className="cr-next" onClick={() => state.goTo((state.phase + 1) % phases.length)}><span>{data.action}</span><span aria-hidden="true">→</span></button>
          </div>
        </div>
        <div className="cr-foot">
          <span className="cr-foot-text">{props.footNote ?? 'Geometria e tempo simplificados'}</span>
        </div>
      </div>
    </div>
  </section>;
}
