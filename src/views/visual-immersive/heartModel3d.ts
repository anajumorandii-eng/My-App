import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MOMENTS, type CycleSample } from './cardiacCycle';
import type { HeartView } from './heartCutaway';

export const HEART_MODEL_URL = '/visual-assets/heart-anatomy/heart-3d.glb';

type Vec = readonly [number, number, number];

/**
 * Pontos do coração em corte, em unidades do modelo: origem no centro da caixa
 * e 1 = diagonal da caixa. As valvas e os átrios saíram das articulações da
 * malha; ventrículos, vasos e miocárdio foram marcados na captura de frente e
 * conferidos com os pontos projetados sobre a imagem.
 */
export const HEART_POINTS = {
  'Átrio direito': [-.2, .04, .12],
  'Ventrículo direito': [-.07, -.22, .08],
  'Átrio esquerdo': [.13, .1, .1],
  'Ventrículo esquerdo': [.1, -.22, .08],
  'Tricúspide': [-.128, -.115, .095],
  'Mitral': [.117, -.037, .11],
  'Cordas tendíneas': [.13, -.15, .08],
  'Tronco pulmonar': [-.04, .1, .13],
  'Arco da aorta': [.02, .33, .06],
  'Saídas dos ventrículos': [.032, -.05, .12],
  'Miocárdio': [.22, -.24, .06],
} as const satisfies Record<string, Vec>;

export type HeartPointName = keyof typeof HEART_POINTS;

/** Enquadramento: para onde a câmera olha, de que distância e de que lado. */
export interface HeartShot { target: Vec; distance: number; yaw: number; pitch: number }

/**
 * Cada etapa leva a câmera à estrutura de que fala, como nas animações médicas
 * que a Ana Júlia trouxe de referência: Pulmões gira para o lado direito e
 * sobe ao tronco pulmonar, Tecidos olha o arco da aorta de cima, Valvas desce
 * ao plano das valvas. A troca de etapa é o próprio movimento de câmera.
 */
export const HEART_SHOTS: Record<HeartView, HeartShot> = {
  chambers: { target: [0, 0, 0], distance: 1.9, yaw: 0, pitch: .08 },
  lungs: { target: [-.04, .08, .1], distance: 1.5, yaw: -.42, pitch: .1 },
  tissues: { target: [.02, .22, .06], distance: 1.55, yaw: .38, pitch: .32 },
  valves: { target: [.0, -.08, .1], distance: 1.2, yaw: .08, pitch: .05 },
  wideBed: { target: [.15, -.18, .06], distance: 1.6, yaw: .5, pitch: 0 },
  narrowBed: { target: [.15, -.18, .06], distance: 1.6, yaw: .5, pitch: 0 },
};

/** Aproximado numa estrutura, o coração fica a esta distância dela. */
const CLOSE_DISTANCE = .78;
const FOCUS_LIFT = .2;

/**
 * Caminhos do sangue. Entrada: da veia ao ventrículo, passando pela valva
 * atrioventricular, e só corre com ela aberta. Saída: do ventrículo à artéria,
 * passando pela valva de saída, e só corre na ejeção.
 */
const FLOWS = {
  // Começa dentro da veia cava superior, já escondido pela parede do vaso.
  rightIn: [[-.15, .2, .06], [-.16, .12, .1], [-.165, .03, .125], [-.13, -.1, .12], [-.08, -.25, .1]],
  // Termina logo depois da valva pulmonar, dentro do tronco: daí para cima a
  // parede do vaso esconde o sangue. A primeira versão subia por fora dos
  // vasos, e a Ana Júlia viu o sangue "extravasando".
  rightOut: [[-.08, -.25, .1], [-.07, -.13, .11], [-.058, -.03, .105], [-.03, .01, .085], [0, .05, .06]],
  leftIn: [[.22, .1, .03], [.14, .1, .09], [.12, -.03, .11], [.1, -.14, .09], [.1, -.25, .08]],
  // Termina dentro da raiz da aorta, logo depois da valva aórtica.
  leftOut: [[.1, -.25, .08], [.06, -.14, .1], [.033, -.05, .12], [.015, -.01, .09], [0, .01, .06]],
} as const satisfies Record<string, readonly Vec[]>;

/**
 * Azul royal para o sangue com menos O₂ e carmim para o com mais, medidos na
 * referência que a Ana Júlia escolheu (≈ #385DA4 e #901D1F), como diz a
 * legenda da cena.
 */
const VENOUS = new THREE.Color('#183680');
const ARTERIAL = new THREE.Color('#8c1519');
const BLOOD_RADIUS = .024;

/**
 * O sangue que ocupa cada câmara: centro, semieixos e giro em torno do eixo
 * de frente (os ventrículos descem inclinados para a ponta). Os semieixos
 * passam um pouco da cavidade de propósito: a parede esconde o excesso, e o
 * que aparece pelo corte é a câmara cheia.
 */
const CHAMBERS = [
  { name: 'right', kind: 'atrium', center: [-.163, .04, .108], radii: [.048, .075, .048], roll: 0 },
  { name: 'right', kind: 'ventricle', center: [-.06, -.19, .08], radii: [.07, .13, .06], roll: .35 },
  { name: 'left', kind: 'atrium', center: [.125, .085, .09], radii: [.055, .048, .045], roll: 0 },
  { name: 'left', kind: 'ventricle', center: [.11, -.2, .07], radii: [.065, .13, .06], roll: -.3 },
] as const;

/**
 * Quanto cada câmara está cheia ao longo do ciclo. O ventrículo enche com as
 * atrioventriculares abertas, fica cheio na contração isovolumétrica e
 * esvazia na ejeção, sem chegar a zero (sobra o volume residual). O átrio
 * esvazia no enchimento e volta a encher com o retorno venoso enquanto o
 * ventrículo contrai.
 */
function chamberFill(kind: 'atrium' | 'ventricle', time: number) {
  if (kind === 'ventricle') return .4 + .6 * smooth(time / .37) * (1 - smooth((time - .49) / .29));
  return time < .37 ? .45 + .55 * (1 - smooth(time / .32)) : .45 + .55 * smooth((time - .37) / .55);
}

/**
 * Janelas do ciclo (fração de 0 a 1) em que cada trecho corre: começo, tempo
 * da frente até o fim do caminho e tempo da cauda. A entrada acompanha as
 * atrioventriculares abertas (enchimento, até 0,41); a saída, a ejeção.
 */
const INFLOW = [0, .26, .16] as const;
const OUTFLOW = [.49, .17, .14] as const;

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

/** Posição no ciclo, de 0 a 1, a partir da fase e do progresso nela. */
function cycleTime(beat: CycleSample) {
  const index = MOMENTS.findIndex(moment => moment.id === beat.moment.id);
  const end = MOMENTS[index + 1]?.start ?? 1;
  return beat.moment.start + beat.progress * (end - beat.moment.start);
}

type Pose = { yaw: number; pitch: number; distance: number; target: THREE.Vector3 };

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
}

export interface Heart3d {
  paint: (ctx: CanvasRenderingContext2D, box: { x: number; y: number; width: number; height: number }, input: HeartPaintInput) => {
    label: { x: number; y: number };
    mitral: { x: number; y: number; width: number; height: number };
  } | null;
  dispose: () => void;
}

/**
 * Pose aberta de cada articulação, lida na animação que veio com o modelo. A
 * animação abre as quatro valvas juntas, o que o ciclo cardíaco não faz: as
 * atrioventriculares fecham antes de as de saída abrirem. Por isso a cena não
 * toca a animação; mistura a pose de repouso com a aberta, articulação por
 * articulação, com a fração que `cardiacCycle.ts` dá a cada grupo.
 */
function jointPoses(root: THREE.Object3D, clip: THREE.AnimationClip) {
  const mixer = new THREE.AnimationMixer(root);
  mixer.clipAction(clip).play();
  const bones: THREE.Bone[] = [];
  root.traverse(node => { if ((node as THREE.Bone).isBone) bones.push(node as THREE.Bone); });
  const snapshot = (time: number) => {
    mixer.setTime(time);
    return bones.map(bone => ({ position: bone.position.clone(), quaternion: bone.quaternion.clone(), scale: bone.scale.clone() }));
  };
  // O pico da animação fica perto de 0,25 s para todas as articulações.
  const rest = snapshot(0);
  const open = snapshot(.25);
  mixer.stopAllAction();
  const group = (name: string): keyof CycleSample | null =>
    /mitral|tricuspid/.test(name) ? 'av'
      : /aortic|pulmonary/.test(name) ? 'outlet'
        : /atrium/.test(name) ? 'atrial'
          : /cardiac_muscle/.test(name) ? 'ventricular' : null;
  return (beat: CycleSample) => {
    bones.forEach((bone, index) => {
      const key = group(bone.name);
      const amount = key ? Number(beat[key]) : 0;
      bone.position.lerpVectors(rest[index].position, open[index].position, amount);
      bone.quaternion.slerpQuaternions(rest[index].quaternion, open[index].quaternion, amount);
      bone.scale.lerpVectors(rest[index].scale, open[index].scale, amount);
    });
  };
}

export async function loadHeart3d(signal: AbortSignal): Promise<Heart3d> {
  const glCanvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, alpha: true, antialias: true, premultipliedAlpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  const environment = new THREE.PMREMGenerator(renderer);
  const scene = new THREE.Scene();
  scene.environment = environment.fromScene(new RoomEnvironment(), .04).texture;
  environment.dispose();
  // Luz quente de cima à esquerda, como a da pintura, e um contorno frio atrás.
  const key = new THREE.DirectionalLight('#fff1e2', 2.1);
  key.position.set(-2, 3, 4);
  const rim = new THREE.DirectionalLight('#dfe8ff', 1.1);
  rim.position.set(3, 1, -3);
  scene.add(key, rim, new THREE.HemisphereLight('#fff6ec', '#6b4a40', .35));

  const gltf = await new GLTFLoader().loadAsync(HEART_MODEL_URL);
  if (signal.aborted) {
    renderer.dispose();
    throw new DOMException('cancelado', 'AbortError');
  }
  const model = gltf.scene;
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3()).length();
  const pivot = new THREE.Group();
  model.position.sub(bounds.getCenter(new THREE.Vector3()));
  pivot.add(model);
  pivot.scale.setScalar(1 / size);
  scene.add(pivot);
  const pose = gltf.animations[0] ? jointPoses(model, gltf.animations[0]) : () => undefined;

  // O sangue é um líquido escuro e brilhante, como nas animações de
  // referência que a Ana Júlia trouxe: uma coluna viscosa cuja frente avança
  // pela valva quando ela abre e cuja cauda escoa para o ventrículo ou a
  // artéria. A primeira versão, uma corrente translúcida com pulsos de luz,
  // parecia fibra óptica, não sangue.
  const flows = Object.entries(FLOWS).map(([name, points]) => {
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
    const geometry = new THREE.TubeGeometry(curve, 140, BLOOD_RADIUS, 14, false);
    const uniforms = { uHead: { value: 0 }, uTail: { value: 0 }, uTime: { value: 0 } };
    const material = new THREE.MeshPhysicalMaterial({
      color: name.startsWith('right') ? VENOUS : ARTERIAL,
      roughness: .26, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: .9,
    });
    material.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          uniform float uHead;
          uniform float uTail;
          uniform float uTime;
          varying float vAlong;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vAlong = uv.x;
          // Pontas arredondadas e gotas que correm com o líquido: o raio do
          // tubo cresce e encolhe em torno do eixo do caminho.
          float body = smoothstep(0.0, 0.05, uHead - uv.x) * smoothstep(0.0, 0.05, uv.x - uTail);
          // Mais volume no meio do caminho, dentro das câmaras, e mais fino nos vasos.
          float swell = (0.7 + 0.65 * sin(3.1416 * uv.x)) * (0.86 + 0.24 * pow(abs(sin(uv.x * 22.0 - uTime * 4.5)), 0.6) + 0.05 * sin(uv.x * 97.0 - uTime * 9.0 + uv.y * 6.283));
          vec3 axis = position - normal * ${BLOOD_RADIUS.toFixed(4)};
          transformed = axis + normal * ${BLOOD_RADIUS.toFixed(4)} * max(0.0, body * swell);`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uHead;
          uniform float uTail;
          varying float vAlong;`)
        .replace('void main() {', `void main() {
          if (vAlong > uHead || vAlong < uTail) discard;`);
    };
    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;
    scene.add(mesh);
    return { name, geometry, material, mesh, uniforms };
  });

  const volumes = CHAMBERS.map(chamber => {
    const geometry = new THREE.IcosahedronGeometry(1, 5);
    const uniforms = { uTime: { value: 0 } };
    const material = new THREE.MeshPhysicalMaterial({
      color: chamber.name === 'right' ? VENOUS : ARTERIAL,
      roughness: .24, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: .9,
    });
    // Superfície irregular que se mexe devagar: líquido, não bola de gude.
    material.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\n          uniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float lump = sin(position.x * 7.0 + uTime * 1.3) * sin(position.y * 6.0 - uTime * 1.1) * sin(position.z * 8.0 + uTime * .9)
            + .5 * sin(position.x * 15.0 - position.y * 11.0 + uTime * 2.1);
          transformed *= 1.0 + .16 * lump;`);
    };
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(chamber.center[0], chamber.center[1], chamber.center[2]);
    mesh.rotation.z = chamber.roll;
    scene.add(mesh);
    return { ...chamber, geometry, material, mesh, uniforms };
  });

  const camera = new THREE.PerspectiveCamera(30, 1, .01, 20);
  const current: Pose = { ...HEART_SHOTS.chambers, target: new THREE.Vector3(...HEART_SHOTS.chambers.target) };
  let placed = false;

  const project = (point: Vec, box: { x: number; y: number; width: number; height: number }) => {
    const v = new THREE.Vector3(...point).project(camera);
    return { x: box.x + (v.x + 1) / 2 * box.width, y: box.y + (1 - v.y) / 2 * box.height };
  };

  const faded = document.createElement('canvas');
  const paint: Heart3d['paint'] = (ctx, diagram, input) => {
    if (renderer.getContext().isContextLost()) return null;
    // Aproximado, o coração passa da caixa do diagrama. A pintura ocupa uma
    // área maior, mais para a direita (à esquerda fica o título), e a borda se
    // dissolve no fundo: o primeiro teste cortava o coração seco na caixa.
    const box = {
      x: diagram.x, y: diagram.y - diagram.height * .04,
      width: diagram.width * 1.28, height: diagram.height * 1.18,
    };
    const ratio = ctx.getTransform().a;
    const scale = Math.min(ratio, 1600 / Math.max(box.width, box.height));
    const pixelWidth = Math.max(1, Math.round(box.width * scale));
    const pixelHeight = Math.max(1, Math.round(box.height * scale));
    if (glCanvas.width !== pixelWidth || glCanvas.height !== pixelHeight) renderer.setSize(pixelWidth, pixelHeight, false);

    const shot = HEART_SHOTS[input.view];
    const close = HEART_POINTS[input.focusPoint];
    const focus = Math.max(0, Math.min(1, input.focus));
    const goal: Pose = {
      target: new THREE.Vector3(...shot.target).lerp(new THREE.Vector3(...close), focus),
      distance: shot.distance + (CLOSE_DISTANCE - shot.distance) * focus,
      // Aproximado, o corte fica de frente: a estrutura que se foi ver não
      // pode ficar de perfil.
      yaw: (shot.yaw + input.dragYaw) * (1 - .75 * focus) + (input.still ? 0 : .06 * Math.sin(input.elapsed * .35)),
      pitch: (shot.pitch + input.dragPitch) * (1 - .6 * focus) + (input.still ? 0 : .025 * Math.sin(input.elapsed * .27 + 1.1)),
    };
    // Primeiro quadro ou movimento reduzido: a câmera já está no lugar. Nos
    // outros, ela persegue o enquadramento com a suavização da cena, e é esse
    // percurso que faz a troca de etapa virar um movimento de câmera.
    const follow = !placed || input.still ? 1 : Math.min(1, input.ease * .55);
    placed = true;
    current.target.lerp(goal.target, follow);
    current.distance += (goal.distance - current.distance) * follow;
    current.yaw += (goal.yaw - current.yaw) * follow;
    current.pitch += (goal.pitch - current.pitch) * follow;

    camera.aspect = box.width / box.height;
    // Em palco estreito a câmera recua para o coração inteiro caber de lado.
    camera.fov = camera.aspect < .9 ? 30 / Math.max(.6, camera.aspect) * .9 : 30;
    // Ampliada, a estrutura ficava no centro da caixa de pintura, que começa
    // abaixo do título: o arco da aorta caía na metade de baixo da tela, com
    // fundo vazio em cima. O deslocamento da vista sobe o alvo na ampliação.
    const lift = Math.round(pixelHeight * FOCUS_LIFT * focus);
    if (lift > 0) camera.setViewOffset(pixelWidth, pixelHeight, 0, lift, pixelWidth, pixelHeight);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    camera.position.set(
      current.target.x + Math.sin(current.yaw) * Math.cos(current.pitch) * current.distance,
      current.target.y + Math.sin(current.pitch) * current.distance,
      current.target.z + Math.cos(current.yaw) * Math.cos(current.pitch) * current.distance,
    );
    camera.lookAt(current.target);

    pose(input.beat);
    const emphasis = (side: string) => input.view === 'lungs' ? (side === 'right' ? 1 : .2)
      : input.view === 'tissues' ? (side === 'left' ? 1 : .2)
        : input.view === 'wideBed' || input.view === 'narrowBed' ? 0 : 1;
    const time = cycleTime(input.beat);
    for (const flow of flows) {
      const side = flow.name.startsWith('right') ? 'right' : 'left';
      const [start, pour, drain] = flow.name.endsWith('In') ? INFLOW : OUTFLOW;
      const head = smooth((time - start) / pour);
      const tail = smooth((time - start - pour) / drain);
      flow.uniforms.uHead.value = head * 1.04;
      flow.uniforms.uTail.value = tail * 1.04;
      flow.uniforms.uTime.value = input.still ? 0 : input.elapsed;
      flow.mesh.visible = emphasis(side) > 0 && head > tail;
    }
    for (const volume of volumes) {
      const fill = chamberFill(volume.kind, time);
      const [rx, ry, rz] = volume.radii;
      const size = .55 + .45 * fill;
      volume.mesh.scale.set(rx * size, ry * (.4 + .6 * fill), rz * size);
      volume.uniforms.uTime.value = input.still ? 0 : input.elapsed;
      volume.mesh.visible = emphasis(volume.name) > 0;
    }

    renderer.render(scene, camera);
    if (faded.width !== pixelWidth || faded.height !== pixelHeight) { faded.width = pixelWidth; faded.height = pixelHeight; }
    const layer = faded.getContext('2d');
    if (layer) {
      layer.globalCompositeOperation = 'copy';
      layer.drawImage(glCanvas, 0, 0);
      layer.globalCompositeOperation = 'destination-in';
      const edge = Math.min(pixelWidth, pixelHeight) * .12;
      const across = layer.createLinearGradient(0, 0, pixelWidth, 0);
      across.addColorStop(0, 'rgba(0,0,0,0)');
      across.addColorStop(edge / pixelWidth, '#000');
      across.addColorStop(1 - edge / pixelWidth, '#000');
      across.addColorStop(1, 'rgba(0,0,0,0)');
      layer.fillStyle = across;
      layer.fillRect(0, 0, pixelWidth, pixelHeight);
      const down = layer.createLinearGradient(0, 0, 0, pixelHeight);
      down.addColorStop(0, 'rgba(0,0,0,0)');
      down.addColorStop(edge / pixelHeight, '#000');
      down.addColorStop(1 - edge / pixelHeight, '#000');
      down.addColorStop(1, 'rgba(0,0,0,0)');
      layer.fillStyle = down;
      layer.fillRect(0, 0, pixelWidth, pixelHeight);
      ctx.drawImage(faded, box.x, box.y, box.width, box.height);
    } else {
      ctx.drawImage(glCanvas, box.x, box.y, box.width, box.height);
    }
    const mitral = project(HEART_POINTS.Mitral, box);
    // A área de toque encolhe com a distância: longe, a valva é menor.
    const reach = box.height * .05 / Math.max(.4, current.distance);
    return { label: project(HEART_POINTS[input.labelPoint], box), mitral: { ...mitral, width: reach * 1.6, height: reach } };
  };

  return {
    paint,
    dispose: () => {
      for (const item of [...flows, ...volumes]) { item.geometry.dispose(); item.material.dispose(); }
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
