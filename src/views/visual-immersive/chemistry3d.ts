import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, makeSphereSprites, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import {
  hexRgba, project3D, shadeHex, vMix, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';
import { clipBondToSpheres } from './vseprCanvas';

/**
 * Motor 3D molecular e reacional em Canvas 2D para cenas de Química (Blocos Q1–Q5).
 *
 * Evolução direta de `PcrImmersion` e `vseprCanvas.ts`: átomos em esferas 3D
 * sombreadas com paleta consistente por elemento (C, H, O, N, Cl, Br, Na),
 * ligações simples/duplas/triplas/parciais recortadas na superfície das esferas,
 * nuvem π destacada e setas curvas de ataque nucleofílico em 3D.
 */

export type ElementSymbol = 'C' | 'H' | 'O' | 'N' | 'Cl' | 'Br' | 'Na';

export interface Atom3D {
  id: string;
  el: ElementSymbol;
  pos: Vec3;
  /** Fator sobre o raio padrão do elemento (útil para H espectadores menores). */
  radiusScale?: number;
  /** Símbolo explícito; `''` oculta texto em átomos periféricos para manter legibilidade no celular. */
  symbol?: string;
  /** Carga ou polaridade parcial exibida ao lado (ex.: 'δ+', 'δ−', '−', '+'). */
  charge?: string;
  alpha?: number;
  /** Halo luminoso para destacar sítio reativo ou grupo abandonador (ex.: H₂O). */
  glow?: { color: string; intensity: number; radiusScale?: number };
  /** Anel fino colorido para rastrear a origem isotópica de um átomo (ex.: O do álcool). */
  ringColor?: string;
}

export interface Bond3D {
  from: string;
  to: string;
  order: 1 | 2 | 3;
  /** 0..1: 1 = ligação plena, valores intermediários = formando ou rompendo. */
  strength: number;
  kind?: 'normal' | 'forming' | 'breaking' | 'hbond' | 'resonance';
  /** 0..1: destaque luminoso da nuvem π em ligações duplas/triplas. */
  piGlow?: number;
  colorOverride?: string;
}

export interface CurvedArrow3D {
  from: Vec3;
  control: Vec3;
  to: Vec3;
  color: string;
  alpha: number;
  /** Fase 0..1 para pulso de elétrons ao longo da seta curva. */
  pulse?: number;
}

export interface SceneTag3D {
  text: string;
  pos: Vec3;
  color: string;
  alpha?: number;
}

export interface Plane3D {
  verts: readonly Vec3[];
  fill: string;
  stroke?: string;
  alpha?: number;
  zBias?: number;
}

export interface ChemistrySceneSnapshot {
  atoms: readonly Atom3D[];
  bonds: readonly Bond3D[];
  arrows?: readonly CurvedArrow3D[];
  tags?: readonly SceneTag3D[];
  planes?: readonly Plane3D[];
  hotspotAnchor: Vec3;
  /** Pontos de referência fixos para manter a escala da câmera estável durante a reação. */
  boundsPoints?: readonly Vec3[];
}

interface ElementPalette {
  fill: string;
  text: string;
  radius: number;
}

export const ELEMENT_PALETTE: Record<TemaDaCena, Record<ElementSymbol, ElementPalette>> = {
  noite: {
    C: { fill: '#576878', text: '#f6f8fa', radius: 1.0 },
    O: { fill: '#e56858', text: '#fff8f5', radius: 0.94 },
    H: { fill: '#e6ecee', text: '#162026', radius: 0.62 },
    N: { fill: '#5d9be8', text: '#f5faff', radius: 0.96 },
    Cl: { fill: '#52b788', text: '#0b1e16', radius: 1.04 },
    Br: { fill: '#c87447', text: '#fff6f0', radius: 1.08 },
    Na: { fill: '#a98be6', text: '#160f29', radius: 1.06 },
  },
  caderno: {
    C: { fill: '#475461', text: '#fffaf0', radius: 1.0 },
    O: { fill: '#c43e2f', text: '#fffaf0', radius: 0.94 },
    H: { fill: '#d9d2c5', text: '#2a2118', radius: 0.62 },
    N: { fill: '#2c65ad', text: '#fffaf0', radius: 0.96 },
    Cl: { fill: '#2a7d56', text: '#fffaf0', radius: 1.04 },
    Br: { fill: '#96471f', text: '#fffaf0', radius: 1.08 },
    Na: { fill: '#6c49b5', text: '#fffaf0', radius: 1.06 },
  },
};

export function makeChemistryPainter() {
  const particles = makeParticles(20);
  const sphere = makeSphereSprites();

  return (
    frame: ImmersiveFrame,
    snapshot: ChemistrySceneSnapshot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, pal, tema, elapsed, still, mobile, zoom } = frame;
    paintBackdrop(frame, particles);

    const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.34) * 0.14);
    const tilt = frame.tilt + (still || frame.dragging ? 0 : Math.cos(elapsed * 0.27) * 0.04);

    // Enquadramento automático estável usando os pontos de referência da cena.
    const probeCam: Camera3D = { cx: 0, cy: 0, scale: 1, rotation: rot, tilt, distance: 780 };
    const refPoints = snapshot.boundsPoints && snapshot.boundsPoints.length > 0
      ? snapshot.boundsPoints
      : snapshot.atoms.filter(a => (a.alpha ?? 1) > 0.05).map(a => a.pos);
    const probed = refPoints.map(p => project3D(p, probeCam));
    const minPx = Math.min(...probed.map(p => p.x)) - 22;
    const maxPx = Math.max(...probed.map(p => p.x)) + 22;
    const minPy = Math.min(...probed.map(p => p.y)) - 22;
    const maxPy = Math.max(...probed.map(p => p.y)) + 22;
    const spanX = Math.max(100, maxPx - minPx);
    const spanY = Math.max(90, maxPy - minPy);
    const stageW = stage.right - stage.left;
    const stageH = stage.bottom - stage.top;
    const fitScale = Math.min((stageW * 0.92) / spanX, (stageH * 0.9) / spanY) * (0.94 + (zoom - 1) * 0.52);
    const camera: Camera3D = {
      cx: (stage.left + stage.right) / 2 - ((minPx + maxPx) / 2) * fitScale,
      cy: (stage.top + stage.bottom) / 2 - ((minPy + maxPy) / 2) * fitScale,
      scale: fitScale,
      rotation: rot,
      tilt,
      distance: 780,
    };

    const baseAtomR = Math.max(11.5, Math.min(20, 14.5 * Math.sqrt(Math.max(0.55, fitScale))));
    const elemStyles = ELEMENT_PALETTE[tema];

    const projectedAtoms = new Map<string, {
      atom: Atom3D;
      proj: ReturnType<typeof project3D>;
      r: number;
      alpha: number;
      style: ElementPalette;
    }>();

    const canvasObstacles: OverlayBox[] = [];
    for (const atom of snapshot.atoms) {
      const alpha = atom.alpha ?? 1;
      if (alpha <= 0.01) continue;
      const proj = project3D(atom.pos, camera);
      const style = elemStyles[atom.el];
      const r = baseAtomR * style.radius * (atom.radiusScale ?? 1) * proj.scale;
      projectedAtoms.set(atom.id, { atom, proj, r, alpha, style });
      canvasObstacles.push({ x: proj.x - r - 2, y: proj.y - r - 2, width: r * 2 + 4, height: r * 2 + 4 });
    }

    const items: RenderItem3D[] = [];
    const symbols: (() => void)[] = [];

    // 0. Planos translúcidos 3D (plano-espelho óptico, bandejas de destilação, divisores).
    for (const plane of snapshot.planes ?? []) {
      const pAlpha = plane.alpha ?? 0.24;
      if (pAlpha <= 0.01 || plane.verts.length < 3) continue;
      const pts = plane.verts.map(v => project3D(v, camera));
      const zAvg = pts.reduce((acc, q) => acc + q.z, 0) / pts.length + (plane.zBias ?? 0);
      items.push({
        z: zAvg,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = pAlpha;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.closePath();
          ctx.fillStyle = plane.fill;
          ctx.fill();
          if (plane.stroke) {
            ctx.globalAlpha = Math.min(1, pAlpha * 2.1);
            ctx.strokeStyle = plane.stroke;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
          ctx.restore();
        },
      });
    }

    // 1. Ligações 3D (simples, duplas com nuvem π, triplas, formando/rompendo, ponte de H e ressonância).
    const defaultBondColor = tema === 'noite' ? '#cfd8df' : '#6c6254';
    const formingColor = tema === 'noite' ? '#8ce3b6' : '#227a52';
    const breakingColor = tema === 'noite' ? '#f6bd60' : '#b8680a';
    const hbondColor = tema === 'noite' ? '#7fd6e8' : '#186a85';
    const resonanceColor = tema === 'noite' ? '#c8b2ff' : '#5e3ba6';
    const piColor = tema === 'noite' ? '#f4b078' : '#b8501a';

    for (const bond of snapshot.bonds) {
      if (bond.strength <= 0.02) continue;
      const a = projectedAtoms.get(bond.from);
      const b = projectedAtoms.get(bond.to);
      if (!a || !b) continue;
      const alpha = Math.min(a.alpha, b.alpha) * bond.strength;
      if (alpha <= 0.02) continue;

      const avgZ = (a.proj.z + b.proj.z) / 2;
      const avgScale = (a.proj.scale + b.proj.scale) / 2;
      const rodWidth = Math.max(2.6, 4.6 * avgScale);
      const color = bond.colorOverride ?? (
        bond.kind === 'forming' ? formingColor
          : bond.kind === 'breaking' ? breakingColor
            : bond.kind === 'hbond' ? hbondColor
              : bond.kind === 'resonance' ? resonanceColor
                : defaultBondColor
      );
      const dashed = bond.kind === 'forming' || bond.kind === 'breaking' || bond.kind === 'hbond' || bond.kind === 'resonance';

      items.push({
        z: avgZ + 0.4,
        draw: () => {
          ctx.save();
          ctx.lineCap = 'round';
          const drawSingleSegment = (offset: number, w: number, strokeCol: string, segAlpha: number, isDashed: boolean) => {
            const seg = clipBondToSpheres(a.proj, b.proj, a.r * 0.94, b.r * 0.94, offset, w);
            if (!seg) return;
            ctx.globalAlpha = segAlpha;
            if (isDashed) ctx.setLineDash(bond.kind === 'hbond' ? [3, 5] : [4.5, 4.5]);
            else ctx.setLineDash([]);
            ctx.strokeStyle = strokeCol;
            ctx.lineWidth = w;
            ctx.beginPath();
            ctx.moveTo(seg.a.x, seg.a.y);
            ctx.lineTo(seg.b.x, seg.b.y);
            ctx.stroke();

            if (!isDashed) {
              ctx.strokeStyle = pal.fio;
              ctx.lineWidth = Math.max(0.8, w * 0.28);
              ctx.beginPath();
              ctx.moveTo(seg.a.x - 0.8, seg.a.y - 0.8);
              ctx.lineTo(seg.b.x - 0.8, seg.b.y - 0.8);
              ctx.stroke();
            }
          };

          if (bond.order === 2) {
            if (bond.piGlow && bond.piGlow > 0.05) {
              const segPi = clipBondToSpheres(a.proj, b.proj, a.r * 0.9, b.r * 0.9, 0, rodWidth * 2.2);
              if (segPi) {
                ctx.globalAlpha = alpha * bond.piGlow * 0.28;
                ctx.strokeStyle = bond.kind === 'resonance' ? resonanceColor : piColor;
                ctx.lineWidth = rodWidth * 2.4;
                ctx.beginPath();
                ctx.moveTo(segPi.a.x, segPi.a.y);
                ctx.lineTo(segPi.b.x, segPi.b.y);
                ctx.stroke();
              }
            }
            const sep = rodWidth * 0.72;
            drawSingleSegment(-sep, rodWidth * 0.62, bond.kind === 'resonance' ? defaultBondColor : color, alpha, false);
            drawSingleSegment(sep, rodWidth * 0.62, bond.kind === 'resonance' ? resonanceColor : (bond.piGlow ? shadeHex(piColor, 0.12) : color), alpha, dashed);
          } else if (bond.order === 3) {
            const sep = rodWidth * 0.92;
            drawSingleSegment(-sep, rodWidth * 0.52, color, alpha, dashed);
            drawSingleSegment(0, rodWidth * 0.56, color, alpha, false);
            drawSingleSegment(sep, rodWidth * 0.52, color, alpha, dashed);
          } else {
            const wScale = bond.kind === 'hbond' ? 0.65 : dashed ? 0.8 : 1;
            drawSingleSegment(0, rodWidth * wScale, color, alpha, dashed);
          }
          ctx.restore();
        },
      });
    }

    // 2. Átomos em esferas 3D com halo reativo, anel de rastreio e símbolo legível.
    for (const entry of projectedAtoms.values()) {
      const { atom, proj, r, alpha, style } = entry;
      const depthCue = Math.max(0.58, Math.min(1, 1 - (proj.z + 40) / 560));

      // Halo volumétrico atrás do átomo quando destacado.
      if (atom.glow && atom.glow.intensity > 0.02) {
        const gR = r * (atom.glow.radiusScale ?? 1.95);
        items.push({
          z: proj.z + 1.2,
          draw: () => {
            ctx.save();
            ctx.globalAlpha = alpha * atom.glow!.intensity * 0.55;
            const grad = ctx.createRadialGradient(proj.x, proj.y, r * 0.4, proj.x, proj.y, gR);
            grad.addColorStop(0, hexRgba(atom.glow!.color, 0.85));
            grad.addColorStop(0.55, hexRgba(atom.glow!.color, 0.28));
            grad.addColorStop(1, hexRgba(atom.glow!.color, 0));
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, gR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          },
        });
      }

      // Esfera 3D com sprite pré-sombreado (mesma estética da PCR / VSEPR).
      items.push({
        z: proj.z,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = alpha * depthCue;
          const size = r * 2.28;
          ctx.drawImage(sphere(style.fill, tema, pal), proj.x - size / 2, proj.y - size / 2, size, size);
          if (atom.ringColor) {
            ctx.strokeStyle = atom.ringColor;
            ctx.lineWidth = Math.max(1.8, r * 0.14);
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, r * 1.16, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        },
      });

      const text = atom.symbol === undefined ? atom.el : atom.symbol;
      if (text) {
        symbols.push(() => {
          ctx.save();
          ctx.globalAlpha = alpha * Math.max(0.76, depthCue);
          ctx.font = `700 ${Math.max(10.5, Math.round(r * 0.78))}px Inter, Arial, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = style.text;
          ctx.fillText(text, proj.x, proj.y + 0.5);
          if (atom.charge) {
            ctx.font = `700 ${Math.max(9.5, Math.round(r * 0.62))}px Inter, Arial, sans-serif`;
            const cx = proj.x + r * 0.92;
            const cy = proj.y - r * 0.78;
            ctx.lineJoin = 'round';
            ctx.lineWidth = 3.5;
            ctx.strokeStyle = pal.fundo;
            ctx.strokeText(atom.charge, cx, cy);
            ctx.fillStyle = pal.acento;
            ctx.fillText(atom.charge, cx, cy);
          }
          ctx.restore();
        });
      }
    }

    // 3. Setas curvas 3D (ataque nucleofílico / movimentação de par de elétrons).
    for (const arrow of snapshot.arrows ?? []) {
      if (arrow.alpha <= 0.02) continue;
      const p0 = project3D(arrow.from, camera);
      const pc = project3D(arrow.control, camera);
      const p1 = project3D(arrow.to, camera);
      items.push({
        z: Math.min(p0.z, p1.z) - 6,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = arrow.alpha;
          ctx.strokeStyle = arrow.color;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.quadraticCurveTo(pc.x, pc.y, p1.x, p1.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Ponta da seta acompanhando a tangente final da curva quadrática.
          const tx = p1.x - pc.x;
          const ty = p1.y - pc.y;
          const ang = Math.atan2(ty, tx);
          ctx.fillStyle = arrow.color;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p1.x - 9 * Math.cos(ang - 0.44), p1.y - 9 * Math.sin(ang - 0.44));
          ctx.lineTo(p1.x - 9 * Math.cos(ang + 0.44), p1.y - 9 * Math.sin(ang + 0.44));
          ctx.closePath();
          ctx.fill();

          // Pulso luminoso caminhando ao longo do arco eletrônico.
          if (arrow.pulse !== undefined) {
            const t = ((arrow.pulse % 1) + 1) % 1;
            const u = 1 - t;
            const qx = u * u * p0.x + 2 * u * t * pc.x + t * t * p1.x;
            const qy = u * u * p0.y + 2 * u * t * pc.y + t * t * p1.y;
            ctx.fillStyle = pal.reflexo;
            ctx.beginPath();
            ctx.arc(qx, qy, 3.3, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        },
      });
    }

    // Ordenação z-buffer e pintura dos elementos 3D.
    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.draw();

    // Símbolos de elementos sempre nítidos sobre as esferas.
    for (const drawSymbol of symbols) drawSymbol();

    // Legendas curtas de grupos/produtos (com proteção contra colisão).
    for (const tag of snapshot.tags ?? []) {
      const a = tag.alpha ?? 1;
      if (a <= 0.05) continue;
      const p = project3D(tag.pos, camera);
      writeCanvasLabel(ctx, tag.text, p.x, p.y, {
        color: tag.color,
        haloColor: pal.fundo,
        bounds: stage,
        font: mobile ? '700 11.5px Inter, Arial, sans-serif' : '700 12.5px Inter, Arial, sans-serif',
        alpha: a,
        obstacles: canvasObstacles,
      });
    }

    const anchor2D = project3D(snapshot.hotspotAnchor, camera);
    placeHotspot(frame, anchor2D, hotspot, {
      minY: mobile ? stage.bottom + 14 : Math.max(stage.top, 180),
      minX: mobile ? 14 : Math.min(stage.left, frame.width - 264),
      canvasObstacles,
      reserveBelow: mobile,
    });
    if (hotspot) hotspot.style.zIndex = '5';
  };
}

/** Utilitário para interpolar posição 3D de um átomo com suavização cúbica. */
export const lerpPos = (a: Vec3, b: Vec3, t: number): Vec3 => vMix(a, b, Math.max(0, Math.min(1, t)));
