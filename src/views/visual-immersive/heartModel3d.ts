import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MOMENTS, type CycleSample } from './cardiacCycle';
import { bloodPhaseProfile, createBloodFluidMaterial } from './bloodFluid';
import type { HeartView } from './heartCutaway';

export const HEART_MODEL_URL = '/visual-assets/heart-anatomy/heart-3d.glb';

type Vec = readonly [number, number, number];

export type HeartBoneGroup = 'av' | 'outlet' | 'atrial' | 'ventricular';

/**
 * Pontos anatômicos do coração em corte, medidos diretamente nos vértices e
 * articulações de `heart-3d.glb` (espaço normalizado: centro na origem e
 * diagonal da caixa = 1).
 */
export const HEART_POINTS = {
  'Átrio direito': [-.168, .016, .072],
  'Ventrículo direito': [-.078, -.204, .092],
  'Átrio esquerdo': [.142, .062, .084],
  'Ventrículo esquerdo': [.114, -.194, .098],
  'Tricúspide': [-.124, -.118, .108],
  'Mitral': [.125, -.039, .120],
  'Pulmonar': [-.044, -.034, .142],
  'Aórtica': [.050, -.064, .134],
  'Cordas tendíneas': [.118, -.144, .098],
  'Tronco pulmonar': [.012, .128, .136],
  'Arco da aorta': [.018, .282, .105],
  'Saídas dos ventrículos': [.003, -.048, .138],
  'Miocárdio': [.192, -.228, .108],
} as const satisfies Record<string, Vec>;

export type HeartPointName = keyof typeof HEART_POINTS;

/** Enquadramento relativo à distância de encaixe (`fitDistance`) do palco aberto. */
export interface HeartShot {
  target: Vec;
  /** Multiplicador sobre `fitDistance` (1 = coração inteiro com folga para setas). */
  distanceScale: number;
  /** Multiplicador ao aproximar numa estrutura desta etapa. */
  closeScale: number;
  yaw: number;
  pitch: number;
}

/**
 * Cada etapa leva a câmera suavemente à região que explica:
 * - Câmaras: vista frontal equilibrada do coração inteiro.
 * - Pulmões: destaca o lado direito, o tronco pulmonar e o retorno pelas veias pulmonares.
 * - Tecidos: destaca o ventrículo esquerdo, o arco da aorta e o retorno pelas cavas.
 * - Valvas: aproxima no plano das quatro valvas para observar a alternância AV × semilunares.
 * - Capilares: evidencia a parede espessa do miocárdio e a irrigação coronariana.
 */
export const HEART_SHOTS: Record<HeartView, HeartShot> = {
  chambers: { target: [0, -.01, .04], distanceScale: .94, closeScale: .56, yaw: 0, pitch: .04 },
  lungs: { target: [.0, .03, .06], distanceScale: .94, closeScale: .58, yaw: -.22, pitch: .05 },
  tissues: { target: [.0, .05, .06], distanceScale: .94, closeScale: .58, yaw: .20, pitch: .12 },
  valves: { target: [.0, -.065, .11], distanceScale: .84, closeScale: .58, yaw: .04, pitch: .03 },
  wideBed: { target: [.06, -.10, .08], distanceScale: .90, closeScale: .58, yaw: .44, pitch: .02 },
  narrowBed: { target: [.06, -.10, .08], distanceScale: .90, closeScale: .58, yaw: .44, pitch: .02 },
};

/**
 * Mapeia o nome do osso da malha ao grupo funcional do ciclo cardíaco.
 */
export function classifyHeartBone(name: string): HeartBoneGroup | null {
  if (/mitral|tricuspid/.test(name)) return 'av';
  if (/aortic|pulmonary/.test(name)) return 'outlet';
  if (/atrium/.test(name)) return 'atrial';
  if (/cardiac_muscle/.test(name)) return 'ventricular';
  return null;
}

/**
 * Tempos reais de pico da animação original do `heart-3d.glb`:
 * - Em t = 0,000: valvas AV (mitral e tricúspide) estão ABERTAS, semilunares
 *   FECHADAS, ventrículos RELAXADOS e átrios CONTRAÍDOS.
 * - Em t = 0,133: ventrículos atingem o pico de contração e átrios relaxam/enchem.
 * - Em t = 0,200: valvas AV (mitral e tricúspide) estão completamente FECHADAS.
 * - Em t = 0,267: valvas semilunares (pulmonar e aórtica) estão completamente ABERTAS.
 *
 * A versão anterior usava t = 0 como "fechado" e t = 0,25 como "aberto" para
 * todos os ossos, invertendo mitral e tricúspide (fechavam no enchimento e
 * abriam na ejeção).
 */
export const GLB_POSE_TIMES: Record<HeartBoneGroup, { zero: number; one: number }> = {
  av: { zero: .200, one: 0 },
  outlet: { zero: 0, one: .267 },
  atrial: { zero: .133, one: 0 },
  ventricular: { zero: 0, one: .133 },
};

/** Fração de interpolação (0..1) aplicada a cada grupo a partir do ciclo cardíaco. */
export function boneGroupWeight(group: HeartBoneGroup, beat: CycleSample): number {
  return Number(beat[group]);
}

/**
 * Jatos internos que atravessam as valvas. Ficam recolhidos dentro das
 * cavidades e das saídas valvares para não atravessar a parede externa.
 */
const FLOWS = {
  rightIn: [[-.158, .022, .052], [-.145, -.042, .080], [-.124, -.112, .096], [-.095, -.185, .078], [-.076, -.228, .062]],
  rightOut: [[-.076, -.222, .064], [-.064, -.138, .096], [-.050, -.058, .126], [-.040, -.005, .130], [-.018, .062, .118]],
  leftIn: [[.138, .066, .064], [.132, .016, .092], [.124, -.042, .110], [.116, -.126, .088], [.110, -.212, .066]],
  leftOut: [[.102, -.206, .076], [.076, -.134, .112], [.052, -.068, .134], [.038, -.022, .132], [.020, .034, .114]],
} as const satisfies Record<string, readonly Vec[]>;

const BLOOD_RADIUS = .017;

/**
 * Volumes internos de sangue em cada câmara, dimensionados a partir da parede
 * posterior real da malha (`z_med` medido nos vértices internos) para preencher
 * cada cavidade de forma natural sem vazar pela cava superior, pelo teto atrial
 * ou pelo ápice, e permanecendo atrás do plano das valvas e cordas tendíneas.
 */
const CHAMBERS = [
  { name: 'right', kind: 'atrium', center: [-.162, .004, -.024], radii: [.068, .070, .042], roll: -.18 },
  { name: 'right', kind: 'ventricle', center: [-.078, -.208, .028], radii: [.072, .110, .038], roll: .36 },
  { name: 'left', kind: 'atrium', center: [.142, .054, .018], radii: [.052, .048, .034], roll: 0 },
  { name: 'left', kind: 'ventricle', center: [.112, -.198, .036], radii: [.062, .102, .034], roll: -.26 },
] as const;

type CircuitKind = 'pulmonary' | 'systemic' | 'both';
type ArrowPhase = 'venousReturn' | 'av' | 'outlet' | 'pulmonaryReturn';

interface FlowArrowSpec {
  id: string;
  blood: 'venous' | 'arterial';
  circuit: CircuitKind;
  phase: ArrowPhase;
  from: Vec;
  to: Vec;
  scale?: number;
}

/**
 * Setas direcionais 3D posicionadas nas aberturas reais dos grandes vasos e
 * nas passagens valvares, inspiradas nas animações médicas de referência.
 */
const FLOW_ARROWS: readonly FlowArrowSpec[] = [
  // Retorno venoso sistêmico (cavas -> átrio direito)
  { id: 'svc', blood: 'venous', circuit: 'systemic', phase: 'venousReturn', from: [-.143, .365, .087], to: [-.144, .272, .087], scale: 1.05 },
  { id: 'ivc', blood: 'venous', circuit: 'systemic', phase: 'venousReturn', from: [-.148, -.415, .037], to: [-.148, -.328, .037], scale: .98 },
  // Passagem intracardíaca direita (AD -> VD pela tricúspide aberta)
  { id: 'rightAv', blood: 'venous', circuit: 'both', phase: 'av', from: [-.150, -.030, .098], to: [-.108, -.162, .112], scale: .88 },
  // Ejeção direita (VD -> tronco pulmonar -> artérias pulmonares)
  { id: 'rightOut', blood: 'venous', circuit: 'pulmonary', phase: 'outlet', from: [-.062, -.126, .122], to: [-.022, .032, .148], scale: .86 },
  { id: 'lpa', blood: 'venous', circuit: 'pulmonary', phase: 'outlet', from: [.142, .192, .086], to: [.256, .208, .081], scale: 1.08 },
  // Retorno pulmonar oxigenado (veias pulmonares -> átrio esquerdo)
  { id: 'lpvTop', blood: 'arterial', circuit: 'pulmonary', phase: 'pulmonaryReturn', from: [.304, .086, .042], to: [.220, .076, .042], scale: .95 },
  { id: 'lpvBot', blood: 'arterial', circuit: 'pulmonary', phase: 'pulmonaryReturn', from: [.304, .042, .038], to: [.222, .048, .038], scale: .95 },
  { id: 'rpv', blood: 'arterial', circuit: 'pulmonary', phase: 'pulmonaryReturn', from: [-.300, .002, -.050], to: [-.222, .002, -.050], scale: .92 },
  // Passagem intracardíaca esquerda (AE -> VE pela mitral aberta)
  { id: 'leftAv', blood: 'arterial', circuit: 'both', phase: 'av', from: [.134, .026, .112], to: [.116, -.126, .118], scale: .88 },
  // Ejeção esquerda (VE -> valva aórtica -> arco da aorta -> ramos superiores)
  { id: 'leftOut', blood: 'arterial', circuit: 'systemic', phase: 'outlet', from: [.082, -.136, .116], to: [.034, -.018, .142], scale: .82 },
  { id: 'aorta1', blood: 'arterial', circuit: 'systemic', phase: 'outlet', from: [-.012, .372, .098], to: [-.012, .452, .098], scale: .92 },
  { id: 'aorta2', blood: 'arterial', circuit: 'systemic', phase: 'outlet', from: [.027, .372, .097], to: [.027, .456, .097], scale: .96 },
  { id: 'aorta3', blood: 'arterial', circuit: 'systemic', phase: 'outlet', from: [.064, .365, .090], to: [.064, .444, .090], scale: .92 },
];

/** Caminhos superficiais das coronárias sobre o miocárdio esquerdo (etapa Capilares). */
const CORONARY_PATHS: readonly (readonly Vec[])[] = [
  [[.175, -.055, .150], [.215, -.138, .142], [.228, -.228, .130], [.192, -.322, .122]],
  [[.142, -.022, .158], [.176, -.108, .162], [.188, -.212, .156], [.158, -.328, .142]],
];

/** Etiquetas curtas de fluxo posicionadas fora da silhueta do coração nas etapas de circulação. */
interface FlowTag {
  text: string;
  anchor: Vec;
  blood: 'venous' | 'arterial';
  side: 'left' | 'right' | 'top';
}

const VIEW_FLOW_TAGS: Partial<Record<HeartView, readonly FlowTag[]>> = {
  lungs: [
    { text: 'Para os pulmões', anchor: [.256, .208, .081], blood: 'venous', side: 'right' },
    { text: 'Dos pulmões · O₂', anchor: [.304, .064, .040], blood: 'arterial', side: 'right' },
  ],
  tissues: [
    { text: 'Para o corpo · O₂', anchor: [.064, .444, .090], blood: 'arterial', side: 'right' },
    { text: 'Retorno pelas cavas', anchor: [-.143, .348, .087], blood: 'venous', side: 'left' },
  ],
};

function chamberFill(kind: 'atrium' | 'ventricle', time: number) {
  if (kind === 'ventricle') return .58 + .42 * smooth(time / .37) * (1 - smooth((time - .49) / .29));
  return time < .37 ? .64 + .36 * (1 - smooth(time / .32)) : .64 + .36 * smooth((time - .37) / .55);
}

const INFLOW = [0, .26, .16] as const;
const OUTFLOW = [.49, .17, .14] as const;

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function cycleTime(beat: CycleSample) {
  const index = MOMENTS.findIndex(moment => moment.id === beat.moment.id);
  const end = MOMENTS[index + 1]?.start ?? 1;
  return beat.moment.start + beat.progress * (end - beat.moment.start);
}

type Pose = { yaw: number; pitch: number; distance: number; target: THREE.Vector3 };

export interface HeartStageBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HeartPaintInput {
  view: HeartView;
  /** 0 na vista geral, 1 aproximado na estrutura escolhida. */
  focus: number;
  focusPoint: HeartPointName;
  labelPoint: HeartPointName;
  beat: CycleSample;
  /** Arraste da estudante, em radianos, somado ao enquadramento da etapa. */
  dragYaw: number;
  dragPitch: number;
  elapsed: number;
  /** Segundos desde o quadro anterior. */
  delta: number;
  ease: number;
  still: boolean;
  tema: 'caderno' | 'noite';
  /** Dimensões totais do canvas 2D da cena. */
  canvasWidth: number;
  canvasHeight: number;
}

export interface Heart3d {
  paint: (ctx: CanvasRenderingContext2D, stage: HeartStageBox, input: HeartPaintInput) => {
    label: { x: number; y: number };
    /** Onde uma estrutura está na tela agora, já com o giro e a câmera. */
    locate: (name: HeartPointName) => { x: number; y: number };
    mitral: { x: number; y: number; width: number; height: number };
  } | null;
  dispose: () => void;
}

interface JointTrack {
  bone: THREE.Bone;
  group: HeartBoneGroup;
  zero: { position: THREE.Vector3; quaternion: THREE.Quaternion; scale: THREE.Vector3 };
  one: { position: THREE.Vector3; quaternion: THREE.Quaternion; scale: THREE.Vector3 };
}

/**
 * Lê as poses exatas de cada articulação no `heart-3d.glb` usando os tempos
 * reais de pico de cada grupo (`GLB_POSE_TIMES`) para que:
 * - mitral e tricúspide abram no enchimento e fechem na contração e ejeção;
 * - pulmonar e aórtica abram na ejeção e fechem no enchimento, contração e relaxamento;
 * - átrios e ventrículos contraiam em fase com `cardiacCycle.ts`.
 */
function buildJointPoses(root: THREE.Object3D, clip: THREE.AnimationClip) {
  const mixer = new THREE.AnimationMixer(root);
  mixer.clipAction(clip).play();
  const bones: THREE.Bone[] = [];
  root.traverse(node => { if ((node as THREE.Bone).isBone) bones.push(node as THREE.Bone); });

  const sampleAt = (time: number) => {
    mixer.setTime(time);
    return bones.map(bone => ({
      position: bone.position.clone(),
      quaternion: bone.quaternion.clone(),
      scale: bone.scale.clone(),
    }));
  };

  const uniqueTimes = Array.from(new Set(Object.values(GLB_POSE_TIMES).flatMap(pair => [pair.zero, pair.one])));
  const cache = new Map<number, ReturnType<typeof sampleAt>>();
  for (const time of uniqueTimes) cache.set(time, sampleAt(time));
  mixer.stopAllAction();

  const tracks: JointTrack[] = [];
  bones.forEach((bone, index) => {
    const group = classifyHeartBone(bone.name);
    if (!group) return;
    const { zero, one } = GLB_POSE_TIMES[group];
    tracks.push({
      bone,
      group,
      zero: cache.get(zero)![index],
      one: cache.get(one)![index],
    });
  });

  return (beat: CycleSample) => {
    for (const track of tracks) {
      const amount = boneGroupWeight(track.group, beat);
      track.bone.position.lerpVectors(track.zero.position, track.one.position, amount);
      track.bone.quaternion.slerpQuaternions(track.zero.quaternion, track.one.quaternion, amount);
      track.bone.scale.lerpVectors(track.zero.scale, track.one.scale, amount);
    }
  };
}

/** Constrói uma seta 3D anatômica limpa (haste + ponta cônica) ao longo do eixo +Y. */
function createArrowMesh(blood: 'venous' | 'arterial') {
  const group = new THREE.Group();
  const color = blood === 'venous' ? '#2563eb' : '#ef233c';
  const emissive = blood === 'venous' ? '#133b96' : '#8f0d18';
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: .48,
    roughness: .28,
    metalness: .06,
    transparent: true,
    opacity: .95,
  });
  const shaftGeo = new THREE.CylinderGeometry(.0068, .0052, .034, 14);
  const shaft = new THREE.Mesh(shaftGeo, material);
  shaft.position.y = -.017;
  const headGeo = new THREE.ConeGeometry(.0155, .028, 16);
  const head = new THREE.Mesh(headGeo, material);
  head.position.y = .014;
  group.add(shaft, head);
  group.renderOrder = 4;
  return {
    group,
    material,
    dispose: () => {
      shaftGeo.dispose();
      headGeo.dispose();
      material.dispose();
    },
  };
}

/** Calcula a distância ideal para o coração inteiro + setas caberem no palco aberto. */
export function computeHeartFitDistance(
  canvasWidth: number,
  canvasHeight: number,
  stage: HeartStageBox,
  fovDegrees = 30,
): number {
  const halfTan = Math.tan(THREE.MathUtils.degToRad(fovDegrees * .5));
  const aspect = Math.max(.4, canvasWidth / Math.max(1, canvasHeight));
  // Altura total com setas superiores da aorta e cava inferior ≈ 0,94; largura com veias pulmonares ≈ 0,68.
  const heightFraction = Math.max(.28, (stage.height * .92) / Math.max(1, canvasHeight));
  const widthFraction = Math.max(.28, (stage.width * .90) / Math.max(1, canvasWidth));
  const distForHeight = (.94 * .5) / (halfTan * heightFraction);
  const distForWidth = (.68 * .5) / (halfTan * aspect * widthFraction);
  return Math.max(distForHeight, distForWidth);
}

function drawFlowTag(
  ctx: CanvasRenderingContext2D,
  text: string,
  anchor: { x: number; y: number },
  blood: 'venous' | 'arterial',
  side: 'left' | 'right' | 'top',
  stage: HeartStageBox,
  canvasWidth: number,
  tema: 'caderno' | 'noite',
  placedBoxes: Array<{ x: number; y: number; w: number; h: number }>,
) {
  ctx.save();
  ctx.font = '600 11px Inter, system-ui, sans-serif';
  const metrics = ctx.measureText(text);
  const padX = 9;
  const dotSpace = 11;
  const pillW = Math.ceil(metrics.width + padX * 2 + dotSpace);
  const pillH = 24;

  // Posiciona fora da silhueta do coração, evitando colisão com outras etiquetas.
  const rawX = side === 'left'
    ? anchor.x - pillW - 14
    : side === 'right'
      ? anchor.x + 14
      : anchor.x - pillW * .5;
  let x = Math.max(14, Math.min(canvasWidth - pillW - 64, rawX));
  let y = Math.max(stage.y + 4, Math.min(stage.y + stage.height - pillH - 4, anchor.y - pillH * .5));
  for (const prev of placedBoxes) {
    const overlapX = x < prev.x + prev.w + 8 && x + pillW + 8 > prev.x;
    const overlapY = y < prev.y + prev.h + 6 && y + pillH + 6 > prev.y;
    if (overlapX && overlapY) {
      y = Math.min(stage.y + stage.height - pillH - 4, prev.y + prev.h + 8);
    }
  }
  placedBoxes.push({ x, y, w: pillW, h: pillH });

  const accent = blood === 'venous'
    ? (tema === 'noite' ? '#79adff' : '#2258bf')
    : (tema === 'noite' ? '#ff7d82' : '#b81d26');
  const bg = tema === 'noite' ? 'rgba(22, 13, 18, 0.86)' : 'rgba(255, 250, 240, 0.94)';
  const border = tema === 'noite' ? 'rgba(237, 233, 231, 0.22)' : 'rgba(42, 33, 24, 0.16)';
  const fg = tema === 'noite' ? '#f2ece9' : '#2a2118';

  // Pequeno traço ligando o vaso à etiqueta externa.
  const edgeX = side === 'left' ? x + pillW : x;
  ctx.strokeStyle = accent;
  ctx.globalAlpha = .55;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(anchor.x, anchor.y);
  ctx.lineTo(edgeX, y + pillH * .5);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, pillW, pillH, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(x + padX + 3, y + pillH * .5, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX + dotSpace, y + pillH * .5 + .5);
  ctx.restore();
}

export async function loadHeart3d(signal: AbortSignal): Promise<Heart3d> {
  const glCanvas = document.createElement('canvas');
  const probe = glCanvas.getContext('webgl2') || glCanvas.getContext('webgl');
  if (!probe || typeof probe.getExtension !== 'function') {
    throw new Error('WebGL indisponível neste ambiente.');
  }
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, context: probe as WebGLRenderingContext, alpha: true, antialias: true, premultipliedAlpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.setClearColor(0x000000, 0);

  const environment = new THREE.PMREMGenerator(renderer);
  const scene = new THREE.Scene();
  scene.environment = environment.fromScene(new RoomEnvironment(), .04).texture;
  environment.dispose();

  // Iluminação de estúdio anatômico: chave quente à frente-esquerda, preenchimento suave
  // frontal para clarear as valvas internas e contorno frio atrás.
  const key = new THREE.DirectionalLight('#fff2e4', 2.0);
  key.position.set(-2.2, 3.2, 4.2);
  const frontFill = new THREE.DirectionalLight('#ffeae0', .68);
  frontFill.position.set(1.4, -.8, 4.5);
  const rim = new THREE.DirectionalLight('#dce7ff', 1.15);
  rim.position.set(2.8, 1.4, -3.2);
  scene.add(key, frontFill, rim, new THREE.HemisphereLight('#fff7ee', '#5b3c34', .45));

  const gltf = await new GLTFLoader().loadAsync(HEART_MODEL_URL);
  if (signal.aborted) {
    renderer.dispose();
    throw new DOMException('cancelado', 'AbortError');
  }

  const model = gltf.scene;
  // Acabamento orgânico acetinado no tecido cardíaco e nos vasos pintados.
  model.traverse(node => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of materials) {
      if (mat && 'roughness' in mat) {
        const std = mat as THREE.MeshStandardMaterial;
        std.roughness = .48;
        std.envMapIntensity = .78;
      }
    }
  });

  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3()).length();
  const heartRoot = new THREE.Group();
  const pivot = new THREE.Group();
  model.position.sub(bounds.getCenter(new THREE.Vector3()));
  pivot.add(model);
  pivot.scale.setScalar(1 / size);
  heartRoot.add(pivot);
  scene.add(heartRoot);

  const pose = gltf.animations[0] ? buildJointPoses(model, gltf.animations[0]) : () => undefined;

  // Jatos internos que atravessam as valvas.
  const flows = Object.entries(FLOWS).map(([name, points]) => {
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
    const geometry = new THREE.TubeGeometry(curve, 96, BLOOD_RADIUS, 20, false);
    const material = createBloodFluidMaterial(name.startsWith('right') ? 'venous' : 'arterial', 'stream', BLOOD_RADIUS * .24, .12);
    material.uniforms.uRadius.value = BLOOD_RADIUS;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;
    mesh.renderOrder = 2;
    heartRoot.add(mesh);
    return { name, geometry, material, mesh, uniforms: material.uniforms };
  });

  // Volumes internos contidos nas quatro cavidades (sem vazar das paredes nem cobrir as valvas).
  const volumes = CHAMBERS.map(chamber => {
    const geometry = new THREE.IcosahedronGeometry(1, 4);
    const material = createBloodFluidMaterial(chamber.name === 'right' ? 'venous' : 'arterial', 'chamber', .045, .16);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(chamber.center[0], chamber.center[1], chamber.center[2]);
    mesh.rotation.z = chamber.roll;
    mesh.renderOrder = 1;
    heartRoot.add(mesh);
    return { ...chamber, geometry, material, mesh, uniforms: material.uniforms, heading: new THREE.Vector3(0, -1, 0) };
  });

  // Setas direcionais 3D nos grandes vasos e nas passagens valvares.
  const upAxis = new THREE.Vector3(0, 1, 0);
  const arrows = FLOW_ARROWS.map((spec, index) => {
    const from = new THREE.Vector3(...spec.from);
    const to = new THREE.Vector3(...spec.to);
    const dir = to.clone().sub(from).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(upAxis, dir);
    const created = createArrowMesh(spec.blood);
    created.group.quaternion.copy(quat);
    heartRoot.add(created.group);
    return { ...spec, from, to, index, ...created };
  });

  // Micro-vasos e pulsos nas coronárias superficiais para a etapa Capilares (Área 8× vs 4×).
  const coronaryCurves = CORONARY_PATHS.map(pts => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))));
  const coronaryVessels = coronaryCurves.map(curve => {
    const geometry = new THREE.TubeGeometry(curve, 48, .0042, 10, false);
    const material = new THREE.MeshStandardMaterial({
      color: '#c81d25',
      emissive: '#6e0e14',
      emissiveIntensity: .45,
      roughness: .32,
      transparent: true,
      opacity: .78,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;
    mesh.renderOrder = 3;
    heartRoot.add(mesh);
    return { geometry, material, mesh };
  });
  const coronaryBeadGeo = new THREE.SphereGeometry(.0095, 14, 14);
  const coronaryBeads = coronaryCurves.flatMap((curve, curveIdx) =>
    Array.from({ length: 5 }, (_, slot) => {
      const material = new THREE.MeshStandardMaterial({
        color: '#ff3b47',
        emissive: '#b91c1c',
        emissiveIntensity: .68,
        roughness: .24,
        transparent: true,
        opacity: .96,
      });
      const mesh = new THREE.Mesh(coronaryBeadGeo, material);
      mesh.visible = false;
      mesh.renderOrder = 4;
      heartRoot.add(mesh);
      return { curve, curveIdx, slot, mesh, material };
    }),
  );

  const camera = new THREE.PerspectiveCamera(30, 1, .01, 20);
  const current: Pose = { target: new THREE.Vector3(...HEART_SHOTS.chambers.target), distance: 2.2, yaw: 0, pitch: .05 };
  let placed = false;
  let coronaryPhase = 0;

  const paint: Heart3d['paint'] = (ctx, stage, input) => {
    if (renderer.getContext().isContextLost()) return null;

    const fullW = Math.max(1, input.canvasWidth);
    const fullH = Math.max(1, input.canvasHeight);
    const ratio = ctx.getTransform().a;
    const scale = Math.min(ratio, 1440 / Math.max(fullW, fullH));
    const pixelW = Math.max(1, Math.round(fullW * scale));
    const pixelH = Math.max(1, Math.round(fullH * scale));
    if (glCanvas.width !== pixelW || glCanvas.height !== pixelH) {
      renderer.setSize(pixelW, pixelH, false);
    }

    const shot = HEART_SHOTS[input.view];
    const closePoint = HEART_POINTS[input.focusPoint];
    const focus = Math.max(0, Math.min(1, input.focus));
    const fitDistance = computeHeartFitDistance(fullW, fullH, stage, 30);

    const baseDistance = fitDistance * shot.distanceScale;
    const closeDistance = fitDistance * shot.closeScale;

    const goal: Pose = {
      target: new THREE.Vector3(...shot.target).lerp(new THREE.Vector3(...closePoint), focus),
      distance: baseDistance + (closeDistance - baseDistance) * focus,
      yaw: (shot.yaw + input.dragYaw) * (1 - .72 * focus) + (input.still ? 0 : .05 * Math.sin(input.elapsed * .32)),
      pitch: (shot.pitch + input.dragPitch) * (1 - .6 * focus) + (input.still ? 0 : .02 * Math.sin(input.elapsed * .25 + 1.1)),
    };

    const follow = !placed || input.still ? 1 : Math.min(1, input.ease * .55);
    placed = true;
    current.target.lerp(goal.target, follow);
    current.distance += (goal.distance - current.distance) * follow;
    current.yaw += (goal.yaw - current.yaw) * follow;
    current.pitch += (goal.pitch - current.pitch) * follow;

    // Alinha o eixo óptico da câmera exatamente ao centro do palco aberto:
    // tanto na vista geral quanto na aproximação, a estrutura alvo cai no meio do palco,
    // sem corte lateral nem faixa de fade cortando o coração.
    const stageCenterX = stage.x + stage.width * .5;
    const stageCenterY = stage.y + stage.height * .5;
    const offsetX = Math.round(pixelW * .5 - stageCenterX * scale);
    const offsetY = Math.round(pixelH * .5 - stageCenterY * scale);
    camera.fov = 30;
    camera.aspect = fullW / fullH;
    camera.setViewOffset(pixelW, pixelH, offsetX, offsetY, pixelW, pixelH);
    camera.updateProjectionMatrix();

    camera.position.set(
      current.target.x + Math.sin(current.yaw) * Math.cos(current.pitch) * current.distance,
      current.target.y + Math.sin(current.pitch) * current.distance,
      current.target.z + Math.cos(current.yaw) * Math.cos(current.pitch) * current.distance,
    );
    camera.lookAt(current.target);
    camera.updateMatrixWorld();

    // Aplica o ciclo cardíaco corrigido nos ossos (AV e semilunares alternados)
    // e acrescenta contração fisiológica perceptível da massa ventricular.
    pose(input.beat);
    const squeeze = input.beat.ventricular;
    heartRoot.scale.set(1 - .026 * squeeze, 1 - .014 * squeeze, 1 + .018 * squeeze);
    heartRoot.position.set(0, .009 * squeeze, 0);
    heartRoot.updateMatrixWorld(true);

    const time = cycleTime(input.beat);
    const step = input.still ? 0 : Math.min(.1, input.delta);
    const profile = bloodPhaseProfile(input.beat.moment.id, input.beat.progress);
    const isValves = input.view === 'valves';
    const isCapillary = input.view === 'wideBed' || input.view === 'narrowBed';

    const sideOpacity = (side: 'right' | 'left', kind: 'atrium' | 'ventricle') => {
      if (isValves) return .36;
      if (isCapillary) return .46;
      if (input.view === 'lungs') {
        // Pequena circulação: lado direito + átrio esquerdo (retorno pulmonar).
        return side === 'right' || kind === 'atrium' ? .88 : .26;
      }
      if (input.view === 'tissues') {
        // Grande circulação: lado esquerdo + átrio direito (retorno pelas cavas).
        return side === 'left' || kind === 'atrium' ? .88 : .26;
      }
      return .84;
    };

    const pulse = (uniforms: { [uniform: string]: THREE.IUniform }) => {
      uniforms.uTime.value += step * profile.speed;
      uniforms.uPulse.value += (profile.pulse - uniforms.uPulse.value) * (input.still ? 1 : .14);
    };

    // Jatos que atravessam as valvas (abertas no enchimento ou na ejeção).
    for (const flow of flows) {
      const side = flow.name.startsWith('right') ? 'right' : 'left';
      const isIn = flow.name.endsWith('In');
      const [start, pour, drain] = isIn ? INFLOW : OUTFLOW;
      const open = (time - start) / (pour + drain);
      const rate = open > 0 && open < 1 ? Math.pow(Math.sin(Math.PI * open), .65) : 0;
      const opacity = isCapillary ? 0
        : isValves ? .62
          : input.view === 'lungs' ? (side === 'right' || isIn ? .92 : .24)
            : input.view === 'tissues' ? (side === 'left' || isIn ? .92 : .24)
              : .90;
      flow.uniforms.uHead.value = smooth((time - start) / (pour * .45)) * 1.05;
      flow.uniforms.uRate.value = rate;
      flow.uniforms.uOpacity.value = opacity;
      pulse(flow.uniforms);
      flow.mesh.visible = opacity > .05 && rate > .02;
    }

    // Volumes internos das câmaras.
    const filling = time < .41;
    const ejecting = time > .49 && time < .68;
    for (const volume of volumes) {
      const fill = chamberFill(volume.kind, time);
      const [rx, ry, rz] = volume.radii;
      const recess = isValves ? .84 : 1;
      const sizeFactor = (.76 + .24 * fill) * recess;
      volume.mesh.scale.set(rx * sizeFactor, ry * (.66 + .34 * fill) * recess, rz * sizeFactor);
      const path = FLOWS[`${volume.name}${volume.kind === 'ventricle' && ejecting ? 'Out' : 'In'}` as keyof typeof FLOWS];
      const [from, to] = volume.kind === 'atrium' && !filling ? [path[0], path[2]]
        : volume.kind === 'ventricle' && ejecting ? [path[0], path[3]] : [path[2], path[4]];
      volume.heading.lerp(new THREE.Vector3(to[0] - from[0], to[1] - from[1], to[2] - from[2]).normalize(), Math.min(1, step * 4)).normalize();
      const speed = volume.kind === 'atrium' ? (filling ? 1.5 : .85) : filling || ejecting ? 1.9 : .35;
      volume.uniforms.uDrift.value.addScaledVector(volume.heading, step * speed * .16);
      volume.uniforms.uOpacity.value = sideOpacity(volume.name, volume.kind);
      pulse(volume.uniforms);
      volume.mesh.visible = volume.uniforms.uOpacity.value > .05;
    }

    // Setas direcionais 3D sincronizadas com as fases do ciclo e com o circuito da etapa.
    for (const arrow of arrows) {
      if (isCapillary) {
        arrow.group.visible = false;
        continue;
      }
      const circuitWeight = input.view === 'lungs'
        ? (arrow.circuit === 'pulmonary' ? 1 : arrow.circuit === 'both' ? .35 : .14)
        : input.view === 'tissues'
          ? (arrow.circuit === 'systemic' ? 1 : arrow.circuit === 'both' ? .35 : .14)
          : isValves
            ? (arrow.phase === 'av' || arrow.phase === 'outlet' ? .95 : .16)
            : .88;

      let activity = 0;
      if (arrow.phase === 'av') activity = input.beat.av;
      else if (arrow.phase === 'outlet') activity = input.beat.outlet;
      else if (arrow.phase === 'venousReturn') activity = .45 + .55 * (1 - input.beat.atrial);
      else activity = .45 + .55 * (1 - input.beat.atrial);

      // Em Pulmões e Tecidos, as setas externas dos grandes vasos ficam sempre legíveis
      // mesmo em pausa, para mostrar imediatamente o sentido do circuito.
      const isExternalVessel = arrow.phase === 'venousReturn' || arrow.phase === 'pulmonaryReturn'
        || arrow.id === 'lpa' || arrow.id.startsWith('aorta');
      if (isExternalVessel && (input.view === 'lungs' || input.view === 'tissues')) {
        activity = Math.max(activity, .72);
      }

      const opacity = circuitWeight * activity;
      arrow.group.visible = opacity > .12;
      if (!arrow.group.visible) continue;

      const travel = input.still ? .55 : ((input.elapsed * .75 + arrow.index * .17) % 1);
      arrow.group.position.lerpVectors(arrow.from, arrow.to, .15 + travel * .72);
      const s = (arrow.scale ?? 1) * (.82 + .24 * Math.sin(travel * Math.PI));
      arrow.group.scale.setScalar(s);
      arrow.material.opacity = Math.min(.95, opacity * (input.still ? 1 : Math.sin(travel * Math.PI) * .65 + .35));
    }

    // Fluxo coronariano superficial na etapa Capilares (Área 8× = 1×; Área 4× = 2×).
    const capillarySpeed = input.view === 'narrowBed' ? .64 : .32;
    if (!input.still && isCapillary) coronaryPhase = (coronaryPhase + step * capillarySpeed) % 1;
    for (const vessel of coronaryVessels) vessel.mesh.visible = isCapillary;
    const arterialColor = new THREE.Color('#ff3b47');
    const capillaryColor = new THREE.Color('#8f3469');
    for (const bead of coronaryBeads) {
      bead.mesh.visible = isCapillary;
      if (!isCapillary) continue;
      const t = input.still ? .12 + bead.slot * .19 : (coronaryPhase + bead.slot / 5 + bead.curveIdx * .1) % 1;
      bead.curve.getPointAt(t, bead.mesh.position);
      bead.material.color.lerpColors(arterialColor, capillaryColor, smooth(t));
      const pulseScale = .88 + .35 * Math.sin(t * Math.PI);
      bead.mesh.scale.setScalar(pulseScale);
      bead.material.opacity = Math.sin(t * Math.PI) * .96;
    }

    renderer.render(scene, camera);
    ctx.drawImage(glCanvas, 0, 0, fullW, fullH);

    const project = (point: Vec) => {
      const worldPt = new THREE.Vector3(...point).applyMatrix4(heartRoot.matrixWorld);
      worldPt.project(camera);
      return {
        x: (worldPt.x + 1) * .5 * fullW,
        y: (1 - worldPt.y) * .5 * fullH,
      };
    };

    // Etiquetas curtas fora da silhueta do coração nas etapas de circulação (apenas em larguras confortáveis).
    const tags = focus < .25 && fullW >= 540 ? VIEW_FLOW_TAGS[input.view] : undefined;
    if (tags) {
      const placedBoxes: Array<{ x: number; y: number; w: number; h: number }> = [];
      for (const tag of tags) {
        const pt = project(tag.anchor);
        drawFlowTag(ctx, tag.text, pt, tag.blood, tag.side, stage, fullW, input.tema, placedBoxes);
      }
    }

    const mitral = project(HEART_POINTS.Mitral);
    const reach = stage.height * .055 / Math.max(.45, current.distance);
    return {
      label: project(HEART_POINTS[input.labelPoint]),
      locate: (name: HeartPointName) => project(HEART_POINTS[name]),
      mitral: { ...mitral, width: reach * 1.65, height: reach * 1.1 },
    };
  };

  return {
    paint,
    dispose: () => {
      for (const item of [...flows, ...volumes]) { item.geometry.dispose(); item.material.dispose(); }
      for (const arrow of arrows) arrow.dispose();
      for (const vessel of coronaryVessels) { vessel.geometry.dispose(); vessel.material.dispose(); }
      coronaryBeadGeo.dispose();
      for (const bead of coronaryBeads) bead.material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
