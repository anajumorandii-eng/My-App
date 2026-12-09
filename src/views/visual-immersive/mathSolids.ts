import {
  hexRgba, pushPolyline3D, pushShadedFace, rotateToCamera, vCross, vDot, vSub,
  type Camera3D, type RenderItem3D, type Vec3,
} from './physics3d';

/**
 * Sólidos da geometria espacial como malhas (vértices + faces), desenhados
 * face a face pela mesma ordenação de profundidade das outras cenas.
 *
 * As arestas escondidas saem tracejadas porque é assim que o capítulo pede o
 * desenho em perspectiva, e porque é o tracejado que deixa ler a reversa e a
 * diagonal interna através do sólido. A visibilidade de cada aresta é decidida
 * a cada quadro pela câmera: uma aresta só é escondida quando todas as faces
 * que a tocam estão de costas. Fixar o tracejado no código mentiria assim que
 * a estudante girasse o sólido.
 */

export interface Mesh { verts: Vec3[]; faces: number[][] }

/** Gira um ponto em torno do eixo vertical que passa por `c`. */
export function yawAbout(v: Vec3, c: Vec3, ang: number): Vec3 {
  const dx = v[0] - c[0], dz = v[2] - c[2];
  const co = Math.cos(ang), si = Math.sin(ang);
  return [c[0] + dx * co - dz * si, v[1], c[2] + dx * si + dz * co];
}

export const spin = (m: Mesh, c: Vec3, ang: number): Mesh => ({ verts: m.verts.map(v => yawAbout(v, c, ang)), faces: m.faces });
export const shift = (m: Mesh, d: Vec3): Mesh => ({ verts: m.verts.map(v => [v[0] + d[0], v[1] + d[1], v[2] + d[2]] as Vec3), faces: m.faces });

/** Prisma de base `base` (pontos em x, z) no nível y0, altura h e topo deslocado por `lean` (prisma oblíquo). */
export function prismMesh(base: readonly [number, number][], y0: number, h: number, lean: [number, number] = [0, 0]): Mesh {
  const n = base.length;
  const verts: Vec3[] = [
    ...base.map(([x, z]) => [x, y0, z] as Vec3),
    ...base.map(([x, z]) => [x + lean[0], y0 + h, z + lean[1]] as Vec3),
  ];
  const faces: number[][] = [base.map((_, i) => i), base.map((_, i) => n + i)];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    faces.push([i, j, n + j, n + i]);
  }
  return { verts, faces };
}

/** Sólido entre dois polígonos de mesmo número de vértices (tronco de pirâmide, pirâmide separada da base). */
export function loftMesh(bottom: readonly Vec3[], top: readonly Vec3[]): Mesh {
  const n = bottom.length;
  const faces: number[][] = [bottom.map((_, i) => i), top.map((_, i) => n + i)];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    faces.push([i, j, n + j, n + i]);
  }
  return { verts: [...bottom, ...top], faces };
}

/** Pirâmide de base qualquer (pontos 3D) e ápice: usada nas três pirâmides que montam o cubo. */
export function coneOver(base: readonly Vec3[], apex: Vec3): Mesh {
  const n = base.length;
  const faces: number[][] = [base.map((_, i) => i)];
  for (let i = 0; i < n; i++) faces.push([i, (i + 1) % n, n]);
  return { verts: [...base, apex], faces };
}

/** Caixa alinhada aos eixos, de centro `c` e medidas `[w, h, d]`. */
export function boxMesh(c: Vec3, [w, h, d]: [number, number, number]): Mesh {
  const base: [number, number][] = [[c[0] - w / 2, c[2] - d / 2], [c[0] + w / 2, c[2] - d / 2], [c[0] + w / 2, c[2] + d / 2], [c[0] - w / 2, c[2] + d / 2]];
  return prismMesh(base, c[1] - h / 2, h);
}

/** Pirâmide de base `base` no nível y0 e ápice dado. */
export function pyramidMesh(base: readonly [number, number][], y0: number, apex: Vec3): Mesh {
  const n = base.length;
  const verts: Vec3[] = [...base.map(([x, z]) => [x, y0, z] as Vec3), apex];
  const faces: number[][] = [base.map((_, i) => i)];
  for (let i = 0; i < n; i++) faces.push([i, (i + 1) % n, n]);
  return { verts, faces };
}

/** Polígono regular de n lados no plano xz. */
export function regularPolygon(cx: number, cz: number, r: number, n: number, phase = 0): [number, number][] {
  return Array.from({ length: n }, (_, i) => {
    const a = phase + (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * r, cz + Math.sin(a) * r] as [number, number];
  });
}

/**
 * Tronco de cone de eixo vertical: raio r0 em y0, raio r1 em y0 + h. Com
 * r1 = 0 vira cone, com r0 = r1 vira cilindro. As laterais são faixas finas,
 * e as arestas entre elas não são desenhadas (`smooth`), senão a superfície
 * curva viraria um prisma de 28 lados.
 */
export function frustumMesh(c: Vec3, r0: number, r1: number, h: number, n = 28): Mesh & { smooth: true } {
  const ring = (r: number, y: number) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [c[0] + Math.cos(a) * r, y, c[2] + Math.sin(a) * r] as Vec3;
  });
  if (r1 <= 0) {
    const verts = [...ring(r0, c[1]), [c[0], c[1] + h, c[2]] as Vec3];
    const faces: number[][] = [Array.from({ length: n }, (_, i) => i)];
    for (let i = 0; i < n; i++) faces.push([i, (i + 1) % n, n]);
    return { verts, faces, smooth: true };
  }
  const verts = [...ring(r0, c[1]), ...ring(r1, c[1] + h)];
  const faces: number[][] = [Array.from({ length: n }, (_, i) => i), Array.from({ length: n }, (_, i) => n + i)];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    faces.push([i, j, n + j, n + i]);
  }
  return { verts, faces, smooth: true };
}

function centroid(pts: readonly Vec3[]): Vec3 {
  const s = pts.reduce<Vec3>((a, q) => [a[0] + q[0], a[1] + q[1], a[2] + q[2]], [0, 0, 0]);
  return [s[0] / pts.length, s[1] / pts.length, s[2] / pts.length];
}

/** Quais faces estão voltadas para quem olha, com a normal orientada para fora do sólido. */
export function visibleFaces(camera: Camera3D, m: Mesh): boolean[] {
  const cam = m.verts.map(v => rotateToCamera(v, camera.rotation, camera.tilt));
  const center = centroid(cam);
  return m.faces.map(f => {
    const pts = f.map(i => cam[i]);
    let nrm = vCross(vSub(pts[1], pts[0]), vSub(pts[2], pts[0]));
    const fc = centroid(pts);
    if (vDot(nrm, vSub(fc, center)) < 0) nrm = [-nrm[0], -nrm[1], -nrm[2]];
    // +z da câmera entra na tela: face visível tem normal para −z.
    return nrm[2] < 0;
  });
}

export interface SolidStyle {
  alpha?: number;
  edge?: string;
  edgeWidth?: number;
  /** Desenha as arestas escondidas tracejadas (padrão) ou omite. */
  hidden?: 'dashed' | 'none';
  faceColors?: (string | undefined)[];
  zBias?: number;
  /** Superfície curva: arestas só nas bordas (anéis), não nas faixas laterais. */
  smooth?: boolean;
}

/** Desenha a malha: faces translúcidas e arestas com as escondidas tracejadas. */
export function pushSolid(items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D, m: Mesh & { smooth?: boolean }, color: string, style: SolidStyle = {}) {
  const alpha = style.alpha ?? 0.34;
  const zb = style.zBias ?? 0;
  // Sem contorno próprio nas faces: o contorno padrão desenhava toda aresta, inclusive as escondidas e as
  // costuras da superfície curva, por baixo da classificação visível/tracejada feita abaixo.
  m.faces.forEach((f, k) => {
    pushShadedFace(items, ctx, camera, f.map(i => m.verts[i]), style.faceColors?.[k] ?? color, { alpha, zBias: zb + 2, strokeWidth: 0 });
  });
  const edge = style.edge ?? color;
  const width = style.edgeWidth ?? 1.7;
  const vis = visibleFaces(camera, m);
  const smooth = style.smooth ?? m.smooth ?? false;
  const adj = new Map<string, number[]>();
  m.faces.forEach((f, k) => {
    for (let i = 0; i < f.length; i++) {
      const a = f[i], b = f[(i + 1) % f.length];
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const list = adj.get(key) ?? [];
      list.push(k);
      adj.set(key, list);
    }
  });
  for (const [key, faces] of adj) {
    const [a, b] = key.split('-').map(Number);
    if (smooth) {
      // Na superfície curva, só as arestas dos anéis (que tocam a face de base ou de topo) e o contorno aparente contam.
      const touchesCap = faces.some(k => m.faces[k].length > 4);
      const silhouette = faces.length === 2 && vis[faces[0]] !== vis[faces[1]];
      if (!touchesCap && !silhouette) continue;
    }
    const shown = faces.some(k => vis[k]);
    if (!shown && style.hidden === 'none') continue;
    pushPolyline3D(items, ctx, camera, [m.verts[a], m.verts[b]], shown ? edge : hexRgba(edge, 0.55), {
      width: shown ? width : width * 0.8, dashed: !shown, zBias: zb - 4,
    });
  }
}
