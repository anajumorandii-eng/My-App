import type { OverlayBox } from './immersiveLayout';
import { atlasTurn, paintAtlasTurned, type AtlasPoint } from './atlasArtwork';
import {
  RELIEF_DEPTH, RELIEF_DISTANCE, RELIEF_FIT, RELIEF_MARGIN, RELIEF_REST,
  projectRelief, reliefRotation, sampleDepth, unwarpPoint,
  type ReliefBeat, type ReliefPose, type ReliefWarp,
} from './heartRelief';

const VERTEX = `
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
const FRAGMENT = `
precision mediump float;
uniform sampler2D art;
uniform sampler2D normals;
uniform mat3 rotation;
varying vec2 vUv;
varying vec2 vSource;
void main() {
  vec4 color = texture2D(art, vUv);
  if (color.a < .02) discard;
  vec3 albedo = color.rgb / color.a;
  vec3 local = texture2D(normals, vSource).xyz * 2. - 1.;
  vec3 n = normalize(rotation * local);
  vec3 light = normalize(vec3(-.45, .6, .68));
  float diffuse = max(dot(n, light), 0.);
  vec3 lit = albedo * (.8 + .32 * diffuse);
  float luminance = dot(albedo, vec3(.3, .59, .11));
  lit += vec3(1., .93, .88) * pow(max(dot(n, normalize(light + vec3(0., 0., 1.))), 0.), 48.) * .2 * smoothstep(.15, .6, luminance);
  lit *= mix(1., .64, smoothstep(.42, .18, local.z));
  lit *= 1. - .22 * pow(1. - max(n.z, 0.), 3.);
  gl_FragColor = vec4(lit * color.a, color.a);
}`;

export type HeartRelief = {
  /** Pinta `draw` (a ilustração plana, com os sobrepostos) em relevo; `false` se o WebGL falhar. */
  paint: (ctx: CanvasRenderingContext2D, box: OverlayBox, pose: ReliefPose, beat: ReliefBeat,
    draw: (surface: CanvasRenderingContext2D) => void) => boolean;
  /** Onde um ponto já deformado da ilustração cai na tela. */
  point: (box: OverlayBox, pose: ReliefPose, beat: ReliefBeat, point: AtlasPoint) => { x: number; y: number };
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

async function readDepth(url: string, signal: AbortSignal) {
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

export async function loadHeartRelief(url: string, warp: ReliefWarp, signal: AbortSignal): Promise<HeartRelief> {
  const map = await readDepth(url, signal);
  signal.throwIfAborted();
  const aspect = map.width / map.height;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true });
  if (!gl) throw new Error('webgl indisponível');

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'programa');
  gl.useProgram(program);

  // Malha no espaço da ilustração em repouso: a profundidade de cada vértice é
  // fixa e o batimento só desloca a posição, no shader. 180 colunas bastam
  // para o contorno das cordas tendíneas e cabem em índice de 16 bits.
  const columns = 180, rows = Math.round(columns / aspect);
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
  const attribute = (name: string, data: Float32Array, size: number) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  };
  attribute('source', sources, 2);
  attribute('depth', depths, 1);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  const texture = (unit: number) => {
    const handle = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, handle);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return handle;
  };
  texture(1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, map.width, map.height, 0, gl.RGBA, gl.UNSIGNED_BYTE,
    normalMap(map.depth, map.width, map.height, aspect));
  const art = texture(0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1i(uniform('art'), 0);
  gl.uniform1i(uniform('normals'), 1);
  gl.uniform4f(uniform('bands'), ...warp.ventricle, ...warp.atrium);
  gl.uniform2f(uniform('atriumEnd'), ...warp.atriumEnd);
  gl.uniform3f(uniform('narrow'), ...warp.narrow);
  gl.uniform2f(uniform('shift'), ...warp.shift);
  gl.uniform1f(uniform('aspect'), aspect);
  const beatAt = uniform('beat'), rotationAt = uniform('rotation'), extentAt = uniform('extent');
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const point: HeartRelief['point'] = (box, pose, beat, shown) => {
    const depth = sampleDepth(map.depth, map.width, map.height, unwarpPoint(shown, warp, beat));
    const p = projectRelief(shown, depth, aspect, pose);
    return { x: box.x + box.width / 2 + p.x * box.height, y: box.y + box.height / 2 - p.y * box.height };
  };

  const paint: HeartRelief['paint'] = (ctx, box, pose, beat, draw) => {
    if (gl.isContextLost()) return false;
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
    draw(flat);

    const outWidth = box.width + margin * 2, outHeight = box.height + margin * 2;
    const pixelWidth = Math.min(2048, Math.ceil(outWidth * ratio)), pixelHeight = Math.min(2048, Math.ceil(outHeight * ratio));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    gl.viewport(0, 0, pixelWidth, pixelHeight);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, art);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, flatCanvas);
    gl.uniform2f(beatAt, beat.ventricular, beat.atrial);
    // A matriz vai transposta porque o GLSL lê por colunas.
    const [a, b, c] = reliefRotation(pose);
    gl.uniformMatrix3fv(rotationAt, false, [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]]);
    gl.uniform2f(extentAt, outWidth / 2 / box.height, outHeight / 2 / box.height);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    ctx.drawImage(canvas, box.x - margin, box.y - margin, outWidth, outHeight);
    return true;
  };

  return {
    paint, point,
    dispose: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  };
}

/**
 * O relevo quando carregado; enquanto o mapa chega, ou se o navegador não tem
 * WebGL, a lâmina em perspectiva de antes. A cena nunca fica sem coração.
 */
export function paintHeartRelief(
  ctx: CanvasRenderingContext2D, box: OverlayBox, relief: HeartRelief | null,
  pose: ReliefPose, beat: ReliefBeat, draw: (surface: CanvasRenderingContext2D) => void,
) {
  if (relief?.paint(ctx, box, pose, beat, draw)) return;
  paintAtlasTurned(ctx, box, pose.yaw, draw);
}

export function heartReliefPoint(
  box: OverlayBox, relief: HeartRelief | null, pose: ReliefPose, beat: ReliefBeat, point: AtlasPoint,
) {
  return relief ? relief.point(box, pose, beat, point) : atlasTurn(pose.yaw, box).point(point);
}
