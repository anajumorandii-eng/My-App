import type { OverlayBox } from './immersiveLayout';
import { atlasTurn, paintAtlasTurned, type AtlasPoint } from './atlasArtwork';
import {
  RELIEF_DEPTH, RELIEF_DISTANCE, RELIEF_FIT, RELIEF_MARGIN, RELIEF_REST,
  composeDepth, projectRelief, reliefRotation, sampleDepth, unwarpPoint,
  type DepthGrid, type ReliefBeat, type ReliefLayout, type ReliefPose, type ReliefWarp,
} from './atlasRelief';

export const RELIEF_VERTEX_SHADER = `
attribute vec2 source;
attribute float depth;
uniform vec4 bands;
uniform vec2 atriumEnd;
uniform vec3 narrow;
uniform vec2 shift;
uniform vec2 beat;
uniform float aspect;
uniform mat3 rotation;
uniform vec2 extent;
varying vec2 vUv;
varying vec2 vSource;
float ease(float x, float a, float b) { float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
void main() {
  float y = source.y;
  float ventricle = ease(y, bands.x, bands.y);
  float atrium = ease(y, bands.z, bands.w) * (1. - ease(y, atriumEnd.x, atriumEnd.y));
  float width = 1. - (narrow.x * ventricle + narrow.y * atrium) * beat.x - narrow.z * atrium * beat.y;
  vec2 shown = vec2(.51 + (source.x - .51) * width, y - shift.x * ventricle * beat.x + shift.y * atrium * beat.y);
  vUv = shown;
  vSource = source;
  vec3 q = rotation * vec3((shown.x - .5) * aspect, .5 - shown.y, (depth - ${RELIEF_REST.toFixed(3)}) * ${RELIEF_DEPTH.toFixed(3)});
  float w = ${RELIEF_DISTANCE.toFixed(3)} - q.z;
  gl_Position = vec4(q.x * ${(RELIEF_DISTANCE * RELIEF_FIT).toFixed(4)} / extent.x, q.y * ${(RELIEF_DISTANCE * RELIEF_FIT).toFixed(4)} / extent.y, -q.z * .5 * w, w);
}`;

// A pintura já traz luz e sombra; a luz da cena só acrescenta o que muda com o
// giro. Sem o brilho móvel o relevo gira mas lê como foto recortada, e com luz
// forte demais a tinta do desenho deixa de ser a do desenho.
export const RELIEF_FRAGMENT_SHADER = `
precision mediump float;
uniform sampler2D art;
uniform sampler2D normals;
// Nome próprio, e não o \`rotation\` do vértice: o mesmo uniforme declarado com
// precisão alta no vértice e média no fragmento faz o programa não ligar, e a
// cena caía calada na lâmina plana.
uniform mat3 lightRotation;
varying vec2 vUv;
varying vec2 vSource;
void main() {
  vec4 color = texture2D(art, vUv);
  if (color.a < .02) discard;
  vec3 albedo = color.rgb / color.a;
  vec3 local = texture2D(normals, vSource).xyz * 2. - 1.;
  vec3 n = normalize(lightRotation * local);
  vec3 light = normalize(vec3(-.45, .6, .68));
  float diffuse = max(dot(n, light), 0.);
  vec3 lit = albedo * (.8 + .32 * diffuse);
  float luminance = dot(albedo, vec3(.3, .59, .11));
  lit += vec3(1., .93, .88) * pow(max(dot(n, normalize(light + vec3(0., 0., 1.))), 0.), 48.) * .2 * smoothstep(.15, .6, luminance);
  lit *= mix(1., .64, smoothstep(.42, .18, local.z));
  lit *= 1. - .22 * pow(1. - max(n.z, 0.), 3.);
  gl_FragColor = vec4(lit * color.a, color.a);
}`;

export type AtlasRelief = {
  /**
   * Pinta `draw` (a ilustração plana, com os sobrepostos) em relevo; `false` se
   * o WebGL falhar. Se `draw` devolve as peças móveis do quadro, o relevo
   * acompanha as peças (ver `composeDepth`).
   */
  paint: (ctx: CanvasRenderingContext2D, box: OverlayBox, pose: ReliefPose, beat: ReliefBeat,
    draw: ReliefDraw) => boolean;
  /** Onde um ponto já deformado da ilustração cai na tela. */
  point: (box: OverlayBox, pose: ReliefPose, beat: ReliefBeat, point: AtlasPoint) => { x: number; y: number };
};

export type ReliefDraw = (surface: CanvasRenderingContext2D) => ReliefLayout | void;

export type ReliefRenderer = {
  /** `plateUrl`: o mapa do fundo sem as peças móveis, quando a ilustração as tem. */
  load: (url: string, warp: ReliefWarp, signal: AbortSignal, plateUrl?: string) => Promise<AtlasRelief>;
  dispose: () => void;
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
  return shader;
}

async function readDepth(url: string, signal: AbortSignal): Promise<DepthGrid> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`relevo ${response.status}`);
  const bitmap = await createImageBitmap(await response.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('relevo sem canvas');
  ctx.drawImage(bitmap, 0, 0);
  const pixels = ctx.getImageData(0, 0, bitmap.width, bitmap.height).data;
  bitmap.close();
  // O mapa guarda 16 bits em dois canais: com 8 bits a parede do ventrículo
  // virava degraus visíveis sob a luz rasante.
  const depth = new Float32Array(canvas.width * canvas.height);
  for (let index = 0; index < depth.length; index++) {
    depth[index] = (pixels[index * 4] * 256 + pixels[index * 4 + 1]) / 65535;
  }
  return { depth, width: canvas.width, height: canvas.height };
}

/** Normais do relevo em espaço da ilustração, uma vez só: o mapa não muda. */
function normalMap(depth: Float32Array, width: number, height: number, aspect: number) {
  const data = new Uint8Array(width * height * 4);
  const at = (x: number, y: number) => depth[Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) / 2 * (width - 1) * RELIEF_DEPTH / aspect;
      const dy = -(at(x, y + 1) - at(x, y - 1)) / 2 * (height - 1) * RELIEF_DEPTH;
      const length = Math.hypot(dx, dy, 1);
      const index = (y * width + x) * 4;
      data[index] = Math.round((-dx / length * .5 + .5) * 255);
      data[index + 1] = Math.round((-dy / length * .5 + .5) * 255);
      data[index + 2] = Math.round((1 / length * .5 + .5) * 255);
      data[index + 3] = 255;
    }
  }
  return data;
}

let flatCanvas: HTMLCanvasElement | undefined;

/**
 * Um contexto WebGL por cena, com todas as ilustrações dela. Um contexto por
 * ilustração esgotaria o limite do navegador (16 no Chrome) nas cenas que
 * trocam de prancha a cada etapa, e o navegador descarta o mais antigo sem
 * aviso.
 */
export function createReliefRenderer(): ReliefRenderer | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true });
  } catch {
    gl = null;
  }
  if (!gl) return null;
  const context = gl;
  let program: WebGLProgram;
  try {
    program = context.createProgram()!;
    context.attachShader(program, compile(context, context.VERTEX_SHADER, RELIEF_VERTEX_SHADER));
    context.attachShader(program, compile(context, context.FRAGMENT_SHADER, RELIEF_FRAGMENT_SHADER));
    context.linkProgram(program);
    if (!context.getProgramParameter(program, context.LINK_STATUS)) throw new Error(context.getProgramInfoLog(program) ?? 'programa');
  } catch {
    // Também cobre o canvas de mentira dos testes, que responde a
    // `getContext` com um objeto incompleto.
    context.getExtension?.('WEBGL_lose_context')?.loseContext();
    return null;
  }
  context.useProgram(program);
  const uniform = (name: string) => context.getUniformLocation(program, name);
  const at = {
    bands: uniform('bands'), atriumEnd: uniform('atriumEnd'), narrow: uniform('narrow'), shift: uniform('shift'),
    aspect: uniform('aspect'), beat: uniform('beat'), rotation: uniform('rotation'), lightRotation: uniform('lightRotation'),
    extent: uniform('extent'),
  };
  const sourceAt = context.getAttribLocation(program, 'source');
  const depthAt = context.getAttribLocation(program, 'depth');
  context.enableVertexAttribArray(sourceAt);
  context.enableVertexAttribArray(depthAt);
  context.uniform1i(uniform('art'), 0);
  context.uniform1i(uniform('normals'), 1);
  context.enable(context.DEPTH_TEST);
  context.enable(context.BLEND);
  context.blendFunc(context.ONE, context.ONE_MINUS_SRC_ALPHA);
  context.clearColor(0, 0, 0, 0);

  const texture = (unit: number) => {
    const handle = context.createTexture();
    context.activeTexture(context.TEXTURE0 + unit);
    context.bindTexture(context.TEXTURE_2D, handle);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
    return handle;
  };
  const art = texture(0);
  let disposed = false;

  const load: ReliefRenderer['load'] = async (url, warp, signal, plateUrl) => {
    const [map, plate] = await Promise.all([readDepth(url, signal), plateUrl ? readDepth(plateUrl, signal) : null]);
    signal.throwIfAborted();
    if (disposed) throw new Error('relevo descartado');
    const aspect = map.width / map.height;

    // Malha no espaço da ilustração em repouso: a profundidade de cada vértice
    // é fixa e a deformação (o batimento, no coração) só desloca a posição, no
    // shader. O lado maior tem 180 divisões: basta para o contorno das cordas
    // tendíneas e cabe em índice de 16 bits.
    const columns = Math.round(aspect >= 1 ? 180 : 180 * aspect);
    const rows = Math.round(aspect >= 1 ? 180 / aspect : 180);
    const sources = new Float32Array((columns + 1) * (rows + 1) * 2);
    const depths = new Float32Array((columns + 1) * (rows + 1));
    for (let row = 0; row <= rows; row++) {
      for (let column = 0; column <= columns; column++) {
        const index = row * (columns + 1) + column;
        const u = column / columns, v = row / rows;
        sources[index * 2] = u;
        sources[index * 2 + 1] = v;
        depths[index] = sampleDepth(map.depth, map.width, map.height, [u, v]);
      }
    }
    const indices = new Uint16Array(columns * rows * 6);
    let cursor = 0;
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const a = row * (columns + 1) + column, b = a + 1, c = a + columns + 1, d = c + 1;
        indices.set([a, c, b, b, c, d], cursor);
        cursor += 6;
      }
    }
    const buffer = (target: number, data: ArrayBufferView) => {
      const handle = context.createBuffer();
      context.bindBuffer(target, handle);
      context.bufferData(target, data, context.STATIC_DRAW);
      return handle;
    };
    const sourceBuffer = buffer(context.ARRAY_BUFFER, sources);
    const depthBuffer = buffer(context.ARRAY_BUFFER, depths);
    const indexBuffer = buffer(context.ELEMENT_ARRAY_BUFFER, indices);
    const normals = texture(1);
    const uploadNormals = (grid: DepthGrid) => {
      context.activeTexture(context.TEXTURE1);
      context.bindTexture(context.TEXTURE_2D, normals);
      context.pixelStorei(context.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, grid.width, grid.height, 0, context.RGBA, context.UNSIGNED_BYTE,
        normalMap(grid.depth, grid.width, grid.height, aspect));
    };
    uploadNormals(map);

    // Relevo do quadro: o mapa original, ou o fundo com as peças onde elas estão.
    // Recompor custa uns milissegundos; por isso só acontece quando alguma peça
    // muda de lugar, e na metade da resolução do mapa.
    let current: DepthGrid = map;
    let currentKey = '';
    const reshape = (layout: ReliefLayout | null) => {
      const key = layout && plate ? layout.key : '';
      if (key === currentKey) return;
      currentKey = key;
      current = layout && plate
        ? composeDepth(map, plate, layout, Math.max(64, Math.round(map.width / 2)), Math.max(64, Math.round(map.height / 2)))
        : map;
      for (let index = 0; index < depths.length; index++) {
        depths[index] = sampleDepth(current.depth, current.width, current.height, [sources[index * 2], sources[index * 2 + 1]]);
      }
      context.bindBuffer(context.ARRAY_BUFFER, depthBuffer);
      context.bufferData(context.ARRAY_BUFFER, depths, context.DYNAMIC_DRAW);
      uploadNormals(current);
    };

    const point: AtlasRelief['point'] = (box, pose, beat, shown) => {
      const depth = sampleDepth(current.depth, current.width, current.height, unwarpPoint(shown, warp, beat));
      const p = projectRelief(shown, depth, aspect, pose);
      return { x: box.x + box.width / 2 + p.x * box.height, y: box.y + box.height / 2 - p.y * box.height };
    };

    const paint: AtlasRelief['paint'] = (ctx, box, pose, beat, draw) => {
      if (disposed || context.isContextLost()) return false;
      const ratio = ctx.getTransform().a;
      const margin = box.height * RELIEF_MARGIN;
      flatCanvas ??= document.createElement('canvas');
      const flatWidth = Math.min(2048, Math.max(1, Math.ceil(box.width * ratio)));
      const flatHeight = Math.min(2048, Math.max(1, Math.ceil(box.height * ratio)));
      if (flatCanvas.width !== flatWidth) flatCanvas.width = flatWidth;
      if (flatCanvas.height !== flatHeight) flatCanvas.height = flatHeight;
      const flat = flatCanvas.getContext('2d');
      if (!flat) return false;
      flat.setTransform(flatWidth / box.width, 0, 0, flatHeight / box.height, -box.x * flatWidth / box.width, -box.y * flatHeight / box.height);
      flat.clearRect(box.x, box.y, box.width, box.height);
      reshape(draw(flat) || null);

      const outWidth = box.width + margin * 2, outHeight = box.height + margin * 2;
      const pixelWidth = Math.min(2048, Math.ceil(outWidth * ratio)), pixelHeight = Math.min(2048, Math.ceil(outHeight * ratio));
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      context.viewport(0, 0, pixelWidth, pixelHeight);
      context.clear(context.COLOR_BUFFER_BIT | context.DEPTH_BUFFER_BIT);
      context.bindBuffer(context.ARRAY_BUFFER, sourceBuffer);
      context.vertexAttribPointer(sourceAt, 2, context.FLOAT, false, 0, 0);
      context.bindBuffer(context.ARRAY_BUFFER, depthBuffer);
      context.vertexAttribPointer(depthAt, 1, context.FLOAT, false, 0, 0);
      context.bindBuffer(context.ELEMENT_ARRAY_BUFFER, indexBuffer);
      context.activeTexture(context.TEXTURE1);
      context.bindTexture(context.TEXTURE_2D, normals);
      context.activeTexture(context.TEXTURE0);
      context.bindTexture(context.TEXTURE_2D, art);
      context.pixelStorei(context.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, context.RGBA, context.UNSIGNED_BYTE, flatCanvas);
      context.uniform4f(at.bands, ...warp.ventricle, ...warp.atrium);
      context.uniform2f(at.atriumEnd, ...warp.atriumEnd);
      context.uniform3f(at.narrow, ...warp.narrow);
      context.uniform2f(at.shift, ...warp.shift);
      context.uniform1f(at.aspect, aspect);
      context.uniform2f(at.beat, beat.ventricular, beat.atrial);
      // A matriz vai transposta porque o GLSL lê por colunas.
      const [a, b, c] = reliefRotation(pose);
      const matrix = [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]];
      context.uniformMatrix3fv(at.rotation, false, matrix);
      context.uniformMatrix3fv(at.lightRotation, false, matrix);
      context.uniform2f(at.extent, outWidth / 2 / box.height, outHeight / 2 / box.height);
      context.drawElements(context.TRIANGLES, indices.length, context.UNSIGNED_SHORT, 0);
      ctx.drawImage(canvas, box.x - margin, box.y - margin, outWidth, outHeight);
      return true;
    };
    return { paint, point };
  };

  return {
    load,
    dispose: () => {
      disposed = true;
      context.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/**
 * O relevo quando carregado; enquanto o mapa chega, ou se o navegador não tem
 * WebGL, a lâmina em perspectiva de antes. A cena nunca fica sem ilustração.
 */
export function paintAtlasRelief(
  ctx: CanvasRenderingContext2D, box: OverlayBox, relief: AtlasRelief | null | undefined,
  pose: ReliefPose, beat: ReliefBeat, draw: ReliefDraw,
) {
  if (relief?.paint(ctx, box, pose, beat, draw)) return;
  paintAtlasTurned(ctx, box, pose.yaw, draw);
}

export function atlasReliefPoint(
  box: OverlayBox, relief: AtlasRelief | null | undefined, pose: ReliefPose, beat: ReliefBeat, point: AtlasPoint,
) {
  return relief ? relief.point(box, pose, beat, point) : atlasTurn(pose.yaw, box).point(point);
}
