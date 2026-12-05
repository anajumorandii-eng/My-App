import {
  CatmullRomCurve3, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, OrthographicCamera, Scene, SphereGeometry, Vector3, WebGLRenderer, type BufferGeometry,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { MomentId } from './cardiacCycle';

export type HeartView = 'chambers' | 'lungs' | 'tissues' | 'valves' | 'wideBed' | 'narrowBed';

const colors: Record<string, string> = {
  'ventricular-wall': '#a74849',
  'right-atrium': '#a85759',
  'left-atrium': '#ad5756',
  'right-ventricle': '#519bb7',
  'left-ventricle': '#ef7069',
  'ascending-aorta': '#be665b',
  'aortic-arch': '#be665b',
  'pulmonary-trunk': '#a96969',
  'superior-vena-cava': '#93616b',
  'left-coronary': '#df9b73',
  'right-coronary': '#df9b73',
};

const anchors = {
  chambers: new Vector3(.49, -.55, .9),
  lungs: new Vector3(.13, .66, .62),
  tissues: new Vector3(-.2, .82, .29),
  valves: new Vector3(.08, .16, .69),
  wideBed: new Vector3(.45, -.40, 1.05),
  narrowBed: new Vector3(.45, -.40, 1.05),
};

const highlights: Record<HeartView, string[]> = {
  chambers: [],
  lungs: ['pulmonary-trunk'],
  tissues: ['ascending-aorta', 'aortic-arch', 'superior-vena-cava'],
  valves: ['pulmonary-trunk', 'ascending-aorta'],
  wideBed: ['left-coronary', 'right-coronary'],
  narrowBed: ['left-coronary', 'right-coronary'],
};

const pulmonary = new CatmullRomCurve3([
  new Vector3(.12, .23, .74), new Vector3(.14, .43, .70),
  new Vector3(.17, .64, .55), new Vector3(.16, .81, .33),
]);
const ascending = new CatmullRomCurve3([
  new Vector3(-.04, -.12, .25), new Vector3(-.13, .25, .24),
  new Vector3(-.26, .63, .18), new Vector3(-.26, .96, .01),
]);
const cava = new CatmullRomCurve3([
  new Vector3(-.74, 1.14, .0), new Vector3(-.73, .85, .06),
  new Vector3(-.75, .56, .2), new Vector3(-.71, .34, .37),
]);
const flows = [
  { curve: pulmonary, color: '#a5e7ff', views: ['lungs', 'valves'] as HeartView[] },
  { curve: ascending, color: '#ffe1a1', views: ['tissues', 'valves'] as HeartView[] },
  { curve: cava, color: '#a5e7ff', views: ['tissues'] as HeartView[] },
];

export interface HeartPose {
  size: number;
  yaw: number;
  tilt: number;
  zoom: number;
  elapsed: number;
  still: boolean;
  view: HeartView;
  inspect: boolean;
  contraction: number;
  moment: MomentId;
}

function disposeMesh(mesh: Mesh) {
  mesh.geometry.dispose();
  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  materials.forEach(material => material.dispose());
}

export async function loadHeartVolume(signal: AbortSignal, onContextLost: () => void) {
  const canvas = document.createElement('canvas');
  const options: WebGLContextAttributes = { alpha: true, antialias: true, preserveDrawingBuffer: true };
  const context = canvas.getContext('webgl2', options);
  if (!context) throw new Error('WebGL 2 indisponível');
  const renderer = new WebGLRenderer({ canvas, context, ...options });
  renderer.setClearColor(0, 0);
  canvas.addEventListener('webglcontextlost', onContextLost);

  const scene = new Scene();
  const camera = new OrthographicCamera(-1.67, 1.67, 1.67, -1.67, .1, 30);
  const anatomy = new Group();
  const shape = new Group();
  anatomy.add(shape);
  scene.add(anatomy, new HemisphereLight('#fff3e8', '#835260', 2.05));

  const key = new DirectionalLight('#ffe0cb', 2.65);
  key.position.set(-3, 4, 5);
  const rim = new DirectionalLight('#ffb7a5', 2);
  rim.position.set(3, 1, -4);
  scene.add(key, rim);

  const tracerGeometry = new SphereGeometry(.027, 12, 8);
  const tracers = flows.map(({ color }) => {
    const material = new MeshBasicMaterial({ color, depthTest: false, depthWrite: false });
    return Array.from({ length: 3 }, () => {
      const dot = new Mesh(tracerGeometry, material);
      dot.renderOrder = 3;
      anatomy.add(dot);
      return dot;
    });
  });

  const dispose = () => {
    canvas.removeEventListener('webglcontextlost', onContextLost);
    shape.traverse(object => { if (object instanceof Mesh) disposeMesh(object); });
    tracerGeometry.dispose();
    tracers.forEach(dots => dots[0].material.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  };

  try {
    const response = await fetch('/visual-assets/heart-anatomy/heart.glb', { signal });
    if (!response.ok) throw new Error('Malha anatômica indisponível');
    const { scene: model } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
    shape.add(model);
    signal.throwIfAborted();
  } catch (error) {
    dispose();
    throw error;
  }

  const meshes = new Map<string, Mesh<BufferGeometry, MeshStandardMaterial>>();
  shape.traverse(object => {
    if (!(object instanceof Mesh)) return;
    const name = object.name;
    object.material.dispose();
    object.material = new MeshStandardMaterial({
      color: colors[name] ?? colors['ventricular-wall'],
      roughness: name.endsWith('coronary') ? .51 : .68,
      metalness: 0,
    });
    meshes.set(name, object);
  });

  let previous: HeartPose | undefined;
  const projected = new Vector3();
  return {
    canvas,
    dispose,
    draw(pose: HeartPose) {
      const { size, yaw, tilt, zoom, elapsed, still, view, inspect, contraction, moment } = pose;
      const viewChanged = !previous || previous.view !== view || previous.inspect !== inspect;
      const movingBlood = !still && flows.some(flow => flow.views.includes(view));
      const changed = viewChanged || !previous || previous.yaw !== yaw || previous.tilt !== tilt
        || previous.zoom !== zoom || previous.size !== size || previous.still !== still
        || previous.contraction !== contraction || previous.moment !== moment
        || (movingBlood && previous.elapsed !== elapsed);

      if (changed) {
        if (size !== previous?.size) renderer.setSize(size, size, false);
        anatomy.scale.set(1 - .07 * contraction, 1 - .105 * contraction, 1 - .04 * contraction);
        anatomy.position.y = .066 * contraction;
        camera.zoom = zoom;
        camera.position.set(7 * Math.sin(yaw), 7 * Math.sin(tilt), 7 * Math.cos(yaw));
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        if (viewChanged) {
          const exposeVentricles = view === 'chambers' && inspect;
          for (const [name, mesh] of meshes) {
            const cavity = name === 'left-ventricle' || name === 'right-ventricle';
            const transparent = exposeVentricles && name === 'ventricular-wall';
            const active = highlights[view].includes(name);
            mesh.visible = !cavity || exposeVentricles;
            mesh.renderOrder = transparent ? 2 : 0;
            mesh.material.transparent = transparent;
            mesh.material.opacity = transparent ? .22 : 1;
            mesh.material.depthWrite = !transparent;
            const blue = name === 'pulmonary-trunk' || name === 'superior-vena-cava';
            mesh.material.color.set(active ? (blue ? '#5bafcd' : '#f98a6d') : colors[name] ?? colors['ventricular-wall']);
            mesh.material.emissive.set(active ? (blue ? '#185369' : '#7b2818') : '#000000');
            mesh.material.emissiveIntensity = .42;
            mesh.material.needsUpdate = true;
          }
        }

        flows.forEach((flow, index) => {
          tracers[index].forEach((dot, step) => {
            dot.visible = flow.views.includes(view) && (flow.curve === cava ? moment === 'filling' : moment === 'ejection');
            if (dot.visible) flow.curve.getPoint(still ? .27 + step * .20 : (elapsed * .67 + step / 3) % 1, dot.position);
          });
        });
        renderer.render(scene, camera);
        previous = pose;
      }
      projected.copy(anchors[view]).applyMatrix4(anatomy.matrixWorld).project(camera);
      return { x: (1 + projected.x) / 2, y: (1 - projected.y) / 2 };
    },
  };
}

export type HeartVolume = Awaited<ReturnType<typeof loadHeartVolume>>;
