import { describe, expect, it } from 'vitest';
import {
  ATLAS_WARP, CIRCULATION_WARP, RELIEF_FIT, RELIEF_REST,
  projectRelief, reliefRotation, sampleDepth, unwarpPoint, warpPoint,
} from './heartRelief';

const systole = { ventricular: 1, atrial: 0 };
const atrialKick = { ventricular: 0, atrial: 1 };

describe('relevo do coração', () => {
  it('desfaz a deformação do batimento para achar a profundidade certa', () => {
    for (const warp of [ATLAS_WARP, CIRCULATION_WARP]) {
      for (const beat of [systole, atrialKick, { ventricular: .4, atrial: .2 }]) {
        for (const point of [[.3, .2], [.7, .48], [.65, .9], [.51, .99]] as const) {
          const [x, y] = unwarpPoint(warpPoint(point, warp, beat), warp, beat);
          expect(x).toBeCloseTo(point[0], 4);
          expect(y).toBeCloseTo(point[1], 4);
        }
      }
    }
  });

  it('sem giro, o plano de repouso cai onde a ilustração plana cairia', () => {
    const p = projectRelief([.8, .25], RELIEF_REST, .875, { yaw: 0, pitch: 0 });
    expect(p.x).toBeCloseTo((.8 - .5) * .875 * RELIEF_FIT, 6);
    expect(p.y).toBeCloseTo(.25 * RELIEF_FIT, 6);
  });

  it('o que está à frente se desloca mais no giro que o que está ao fundo', () => {
    const pose = { yaw: .4, pitch: 0 };
    const front = projectRelief([.5, .5], 1, 1, pose);
    const back = projectRelief([.5, .5], 0, 1, pose);
    // Giro positivo leva o lado direito para trás, como na lâmina antiga.
    expect(projectRelief([1, .5], RELIEF_REST, 1, pose).z).toBeLessThan(0);
    expect(front.x).toBeGreaterThan(0);
    expect(back.x).toBeLessThan(0);
  });

  it('a rotação é ortonormal, para as normais da luz não deformarem', () => {
    const m = reliefRotation({ yaw: .37, pitch: -.12 });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const dot = m[i][0] * m[j][0] + m[i][1] * m[j][1] + m[i][2] * m[j][2];
      expect(dot).toBeCloseTo(i === j ? 1 : 0, 6);
    }
  });

  it('amostra o mapa com interpolação e sem sair da borda', () => {
    const map = new Float32Array([0, 1, 1, 0]);
    expect(sampleDepth(map, 2, 2, [.5, .5])).toBeCloseTo(.5, 6);
    expect(sampleDepth(map, 2, 2, [-1, 2])).toBe(1);
  });
});
