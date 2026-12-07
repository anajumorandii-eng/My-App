import { PLATE_PARTICLES, paintBackdrop, plateCamera, type ImmersiveFrame } from './immersiveStage';
import { paintSelectionHalo, positionImmersiveLabel, zoomFocus } from './immersiveLayout';

export type Transport = 'barreira' | 'oxigenio' | 'glicose' | 'bomba';
type Point = { x: number; y: number };

function arrow(ctx: CanvasRenderingContext2D, x: number, from: number, to: number, ink: string, secondary = false) {
  const tip = Math.sign(to - from) * 6;
  ctx.strokeStyle = ink;
  ctx.lineWidth = secondary ? 1.3 : 2.4;
  if (secondary) ctx.setLineDash([3, 4]);
  ctx.beginPath();
  ctx.moveTo(x, from);
  ctx.lineTo(x, to);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x - 5, to - tip);
  ctx.lineTo(x, to);
  ctx.lineTo(x + 5, to - tip);
  ctx.stroke();
}

function bead(ctx: CanvasRenderingContext2D, point: Point, radius: number, color: string, rim: string) {
  const shine = ctx.createRadialGradient(point.x - radius * .3, point.y - radius * .4, 0, point.x, point.y, radius);
  shine.addColorStop(0, rim);
  shine.addColorStop(.55, color);
  shine.addColorStop(1, color + 'D0');
  ctx.fillStyle = shine;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

export function paintMembrane(frame: ImmersiveFrame, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null, transport: Transport, stopped: boolean) {
  if (!shell) return;
  const { ctx, pal, width, tema, zoom, elapsed, still } = frame;
  paintBackdrop(frame, PLATE_PARTICLES);
  const narrow = window.matchMedia('(max-width: 640px)').matches;
  const origin = shell.getBoundingClientRect();
  const bottom = (selector: string) => (shell.querySelector(selector)?.getBoundingClientRect().bottom ?? origin.top) - origin.top;
  const top = Math.ceil(narrow ? Math.max(bottom('.cr-tools'), bottom('.cr-temp'), bottom('.cr-intro')) + 17 : bottom('.cr-intro') + 25);
  const left = narrow ? 16 : Math.max(206, width * .32);
  const right = width - (narrow ? 16 : 30);
  // O palco cresce com a aproximação, pela mesma razão de `focusedDiagram`.
  const focus = zoomFocus(zoom);
  const drawingHeight = (narrow ? 155 : 200) * (1 + .32 * focus);
  const centerX = (left + right) / 2;
  const centerY = top + drawingHeight * .51;
  const scale = Math.min((right - left) / 284, drawingHeight / 172) * (.84 + .08 * focus);
  // O giro muda o ângulo do corte e mantém exterior e citoplasma na vertical.
  const camera = plateCamera(frame, 142 * scale);
  const project = (x: number, y: number, z = 0): Point => camera.depth(centerX, centerY, {
    x: centerX + (x * (.86 + .11 * Math.cos(camera.rotation)) + z * Math.sin(camera.rotation)) * scale,
    y: centerY + (y + z * (.35 + .20 * Math.cos(camera.tilt))) * scale,
  }, x * scale);
  const night = tema === 'noite';
  const head = night ? '#D8AC66' : '#A2662E';
  const tail = night ? '#B08158' : '#91603B';
  const protein = night ? '#498C85' : '#457A77';
  const solute = night ? '#FFA881' : '#975038';
  const sodium = night ? '#FBA88D' : '#9E3929';
  const potassium = night ? '#8EDBDD' : '#265F70';
  const pathX = transport === 'oxigenio' ? -32 : 18;
  const hasProtein = transport === 'glicose' || transport === 'bomba';
  const progress = (elapsed * (transport === 'bomba' ? .34 : .52)) % 1;

  // Três fileiras fazem o corte ter profundidade e deixam ver as duas folhas.
  for (const z of [26, 0, -26]) {
    for (let x = -131; x <= 131; x += 16) {
      if (hasProtein && Math.abs(x - pathX) < 29) continue;
      for (const side of [-1, 1]) {
        const h = project(x, side * 23, z);
        ctx.lineWidth = Math.max(1, 1.35 * scale);
        ctx.strokeStyle = tail;
        for (const branch of [-1, 1]) {
          const start = project(x + branch * 2.5, side * 18, z);
          const bend = project(x + branch * 5, side * 9, z);
          const end = project(x + branch * 4, side * 2, z);
          ctx.beginPath();
          ctx.moveTo(start.x, start.y);
          ctx.lineTo(bend.x, bend.y);
          ctx.lineTo(end.x, end.y);
          ctx.stroke();
        }
        bead(ctx, h, 5.7 * scale, head, night ? '#FFE3A1' : '#F8D696');
      }
    }
  }

  if (hasProtein) {
    const openToOutside = still || stopped || (transport === 'bomba' ? progress >= .25 && progress < .75 : progress < .5);
    const p = project(pathX, 0, -16);
    const shading = ctx.createLinearGradient(p.x - 24 * scale, p.y - 35 * scale, p.x + 24 * scale, p.y + 35 * scale);
    shading.addColorStop(0, night ? '#8BCDAB' : '#83AAA0');
    shading.addColorStop(1, protein);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(scale, openToOutside ? scale : -scale);
    ctx.fillStyle = shading;
    // O sítio abre para um lado por vez. O contorno nunca forma um poro contínuo.
    ctx.beginPath();
    ctx.moveTo(-24, -28);
    ctx.quadraticCurveTo(-11, -43, -8, -26);
    ctx.quadraticCurveTo(0, 10, 9, -26);
    ctx.quadraticCurveTo(14, -42, 26, -28);
    ctx.bezierCurveTo(32, -9, 29, 27, 10, 33);
    ctx.bezierCurveTo(-9, 41, -36, 23, -24, -28);
    ctx.fill();
    ctx.restore();
  }

  const note = (label: string, x: number, y: number, color: string = pal.texto) => {
    const p = project(x, y);
    ctx.fillStyle = color;
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, p.x, p.y);
  };
  const particle = (x: number, y: number, color: string) => bead(ctx, project(x, y, -3), 5 * scale, color, '#FFF1D5');
  const external = -60, internal = 60;
  note('Exterior', -134, -77);
  note('Citoplasma', -134, 77);

  if (transport === 'oxigenio' || transport === 'glicose') {
    const layout = [[-118, -48], [-95, -61], [-75, -52], [59, -61], [86, -47], [108, -62], [102, 52], [-84, 50]];
    for (const [x, y] of layout) particle(x, y, solute);
    // A seta de glicose indica o saldo pelo transportador. Fora da proteína
    // ela pareceria outra via de difusão simples pela bicamada.
    const routeDepth = hasProtein ? -16 : 0;
    const down = project(pathX - 5, external, routeDepth);
    const up = project(pathX + 10, internal, routeDepth);
    arrow(ctx, down.x, down.y, project(pathX, internal, routeDepth).y, solute);
    arrow(ctx, up.x, up.y, project(pathX, external, routeDepth).y, solute, true);
    if (!still) {
      particle(pathX - 5, external + 120 * progress, solute);
      if (transport === 'oxigenio') particle(pathX + 11, internal - 120 * ((progress + .45) % 1), solute);
    }
  }

  if (transport === 'bomba') {
    for (const x of [-69, -54, -39, 86]) particle(x, -51, sodium);
    for (const x of [-69, -54, -39, 96]) particle(x, 53, potassium);
    note('3 Na⁺', -119, -55, sodium);
    note('2 K⁺', 49, 58, potassium);
    if (!stopped) {
      for (const [x, color, from, to] of [[pathX - 7, sodium, internal, external], [pathX + 10, potassium, external, internal]] as const) {
        const p = project(x, from);
        arrow(ctx, p.x, p.y, project(x, to).y, color);
      }
      if (!still) {
        const partners = progress < .5 ? { x: pathX - 7, color: sodium, count: 3, from: internal, direction: -1 }
          : { x: pathX + 10, color: potassium, count: 2, from: external, direction: 1 };
        for (let i = 0; i < partners.count; i++) {
          const traveled = Math.min(1, Math.max(0, (progress % .5) * 2.3 - i * .08));
          particle(partners.x, partners.from + 120 * partners.direction * traveled, partners.color);
        }
      }
    }
    note(stopped ? 'Sem ATP' : 'ATP → ADP + Pᵢ', 45, -75, pal.acento);
  }

  const anchor = project(transport === 'barreira' ? 30 : pathX, 24, -26);
  const placed = positionImmersiveLabel(shell, hotspot, { x: centerX - 70, y: top + drawingHeight + 29 }, [
    { x: left - 6, y: top - 6, width: right - left + 12, height: drawingHeight + 12 },
  ], true);
  ctx.strokeStyle = pal.guia;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(anchor.x, anchor.y);
  ctx.lineTo(placed.x, placed.y);
  ctx.stroke();
  ctx.fillStyle = pal.ponto;
  ctx.beginPath();
  ctx.arc(anchor.x, anchor.y, 3, 0, 2 * Math.PI);
  ctx.fill();
  paintSelectionHalo(ctx, pal.ponto, anchor, hotspot, frame);
}
