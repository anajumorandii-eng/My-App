import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MathImmersion, { MATH_CHAPTERS, type MathKey } from './MathImmersion';
import { MATH_TRIG_CHAPTERS, type MathTrigKey } from './mathTrigChapters';
import {
  ambiguousCount, circumDiameter, cosDoubleForms, cosFromSin, firstDetermination, halfAngleCos,
  heightFromElevation, hypotenuse, lawOfCosines, mathTrigMetricsAt, quadrant, sinSum, sinePeriod,
  angleKind, sineLawSide, snapRightAngle, temperatureModel, triangleArea,
} from './mathTrigModels';
import { MATH_SPACE_CHAPTERS, type MathSpaceKey } from './mathSpaceChapters';
import {
  boxArea, boxVolume, coneVolumePi, cylinderAreaPi, cylinderVolumePi, faceDiagonal, frustumBySimilarity,
  hexagonArea, mathSpaceMetricsAt, obliqueHeight, pyramidApothem, pyramidVolume, spaceDiagonal, sphereVolumePi,
} from './mathSpaceModels';
import { boxMesh, visibleFaces } from './mathSolids';
import { MATH_ANALYTIC_CHAPTERS, type MathAnalyticKey } from './mathAnalyticChapters';
import {
  __test as analytic, angleBetween, completeSquares, conicKind, distance, ellipseFocus, footOf, hyperbolaFocus,
  lineCircleXs, lineValue, mathAnalyticMetricsAt, meet, pointLineDistance, slope, tangentDelta, triangleAreaPts,
} from './mathAnalyticModels';
import { MATH_PLANE_CHAPTERS, type MathPlaneKey } from './mathPlaneChapters';
import {
  angleAt, apexFromAngles, apexFromSides, arcLength, centroid, complementSolve, diagonals, dist, exteriorTurn, fromProjections,
  heightByShadow, mathPlaneMetricsAt, midpoint, onR, polygonAngleSum, quadAngles, regularInterior, secantVertex,
  sectorArea, sidesFromExterior, triangleExists, CIRCLE,
} from './mathPlaneModels';
import { MATH_AREA_CHAPTERS, type MathAreaKey } from './mathAreaChapters';
import {
  SHOELACE_QUAD, annulusArea, commonAngleRatio, mathAreaMetricsAt, parallelCut, reflectDiag, reflectX, reflectY,
  regularPolygonArea, scaledArea, sectorAreaDeg, segmentArea, shoelaceTerms,
} from './mathAreaModels';
import { MATH_EQUATION_CHAPTERS, type MathEquationKey } from './mathEquationChapters';
import {
  ballHeight, bestInteger, boundedArgmax, mathEquationMetricsAt, quadraticRoots, quotientIneq, revenue,
  satisfiesSqrtEquation, solveLinear, sqrtCandidates, sumProduct, vertexX,
} from './mathEquationModels';
import { MATH_FUNCTION_CHAPTERS, type MathFunctionKey } from './mathFunctionChapters';
import {
  afimInverse, compose, crossing, fC, fInv, fenceArea, gC, gRoot, gRootInv, inDomainIntro, mathFunctionMetricsAt,
  signExpr, squareHits, taxiA, taxiCost, transformRight, transformWrong,
} from './mathFunctionModels';
import { MATH_LOG_CHAPTERS, type MathLogKey } from './mathLogChapters';
import {
  compound, decay, expBeatsLinear, markerLimit, halvings, linearTime, log10, logEquationValid, logIneqHolds, mathLogMetricsAt,
  spuriousCandidates, timeToFraction, timeToReach,
} from './mathLogModels';
import { MATH_COMPLEX_CHAPTERS, type MathComplexKey } from './mathComplexChapters';
import {
  CUBIC, P3, P3_UP, absGeHolds, absLtHolds, cabs, cdiv, cmul, conjugateQuadratic, cpow, cstr, cubicCritical, evalPoly, girard, polyStr,
  mathComplexMetricsAt, nthRoots, realRoots, ruffini, solveAbsEq,
} from './mathComplexModels';
import { MATH_COUNT_CHAPTERS, type MathCountKey } from './mathCountChapters';
import {
  adjacentPairs, arr, atLeastOne, comb, fact, mathCountMetricsAt, notAdjacent, overlapShortcut, permRep, spreadPick, plateCount, womenCases,
} from './mathCountModels';
import { MATH_PROB_CHAPTERS, type MathProbKey } from './mathProbChapters';
import {
  DADOS, EXAME, EXTREMO, atLeastOneIndep, deviations, frac, harmonicSpeed, mathProbMetricsAt, mean, median, mode,
  redAfterBlue, stdev, twoReds, unionProb, variance, weightedMean,
} from './mathProbModels';
import { MATH_MATRIX_CHAPTERS, type MathMatrixKey } from './mathMatrixChapters';
import {
  A_NUL, A_RES, B_NUL, B_RES, DET_B, DET_M, ELIMINACAO, ESTICA, ROT, SIS3, SIS3_B,
  classify2, cramer2, det2, det3, mathMatrixMetricsAt, matMul, solve3,
} from './mathMatrixModels';
import { foldPoints, halfOf, reflectAcross, rotateAbout, shoelace } from './mathPlaneKit';
import { immersiveSceneFor } from './registry';

const ALL = Object.values(MATH_CHAPTERS).map(s => ({
  id: s.id,
  key: s.key as MathKey,
  primaryButton: s.primaryButton,
  alternateButton: s.alternateButton,
}));

describe('Matemática: trigonometria', () => {
  it('prédio: 50 × tg 35° = 35 m e visada ≈ 61,03 m, com 50/61,03 ≈ cos 35°', () => {
    expect(heightFromElevation(50, 35)).toBeCloseTo(35, 0);
    expect(hypotenuse(50, 35)).toBeCloseTo(61.03, 2);
    expect(50 / hypotenuse(50, 35)).toBeCloseTo(Math.cos((35 * Math.PI) / 180), 2);
  });

  it('lei dos cossenos √79 ≈ 8,89; lei dos senos 2R ≈ 18,7 e b ≈ 16,91; área ≈ 98', () => {
    expect(lawOfCosines(7, 10, 60)).toBeCloseTo(Math.sqrt(79), 10);
    expect(lawOfCosines(7, 10, 90)).toBeCloseTo(Math.sqrt(149), 10);
    expect(circumDiameter(12, 40)).toBeCloseTo(18.67, 2);
    expect(sineLawSide(12, 40, 65)).toBeCloseTo(16.92, 1);
    expect(triangleArea(12, sineLawSide(12, 40, 65), 75)).toBeCloseTo(98, 0);
  });

  it('perto de 90° o ângulo encaixa em 90° exatos: "reto" nunca aparece com c² ≠ a² + b²', () => {
    for (let deg = 45; deg <= 135; deg += 0.25) {
      const c = snapRightAngle(deg);
      const kind = angleKind(c);
      const c2 = lawOfCosines(7, 10, c) ** 2;
      if (kind === 'reto') expect(c2).toBeCloseTo(149, 9);
      else if (kind === 'agudo') expect(c2).toBeLessThan(149);
      else expect(c2).toBeGreaterThan(149);
    }
    expect(snapRightAngle(89)).toBe(90);
    expect(angleKind(88.4)).toBe('agudo');
  });

  it('caso ambíguo com b = 10 e A = 30°: a = 6 dá dois, a = 12 dá um, a = 4 nenhum', () => {
    expect(ambiguousCount(6, 10, 30)).toBe(2);
    expect(ambiguousCount(12, 10, 30)).toBe(1);
    expect(ambiguousCount(5, 10, 30)).toBe(1);
    expect(ambiguousCount(4, 10, 30)).toBe(0);
  });

  it('1.000° reduz a 280° no 4º quadrante; −1.000° a 80° no 1º; 200° no 3º', () => {
    expect(firstDetermination(1000)).toBe(280);
    expect(quadrant(1000)).toBe(4);
    expect(firstDetermination(-1000)).toBe(80);
    expect(quadrant(-1000)).toBe(1);
    expect(quadrant(200)).toBe(3);
  });

  it('relação fundamental: sen = 3/5 no 2º quadrante dá cos = −4/5; tg² + 1 = sec² = 25/16', () => {
    expect(cosFromSin(3 / 5, 2)).toBeCloseTo(-0.8, 10);
    expect(cosFromSin(3 / 5, 1)).toBeCloseTo(0.8, 10);
    expect((3 / 4) ** 2 + 1).toBeCloseTo((5 / 4) ** 2, 10);
    expect(1 + (4 / 3) ** 2).toBeCloseTo((5 / 3) ** 2, 10);
    const s = Math.sin((40 * Math.PI) / 180) ** 2;
    expect(s + Math.cos((70 * Math.PI) / 180) ** 2).toBeCloseTo(0.53, 2);
  });

  it('transformações: sen 75° = (√6 + √2)/4; cos 2a = −7/25 nas três formas; cos(a/2) troca de sinal entre 60° e 300°', () => {
    expect(sinSum(45, 30)).toBeCloseTo((Math.sqrt(6) + Math.sqrt(2)) / 4, 10);
    for (const v of cosDoubleForms(3 / 5, 4 / 5)) expect(v).toBeCloseTo(-7 / 25, 10);
    expect(2 * (4 / 5) * (3 / 5)).toBeCloseTo(24 / 25, 10);
    expect(halfAngleCos(60)).toBeCloseTo(0.866, 3);
    expect(halfAngleCos(300)).toBeCloseTo(-0.866, 3);
  });

  it('funções: B = 1/2 dá período 4π; temperatura no dia 90 ≈ 25,2 °C e, com seno, 25 °C no dia 0', () => {
    expect(sinePeriod(0.5)).toBeCloseTo(4 * Math.PI, 10);
    expect(sinePeriod(2)).toBeCloseTo(Math.PI, 10);
    expect(temperatureModel(90)).toBeCloseTo(25.2, 1);
    expect(temperatureModel(0)).toBeCloseTo(35, 10);
    expect(temperatureModel(0, true)).toBeCloseTo(25, 10);
  });
});

describe('Matemática: geometria espacial', () => {
  it('bloco 3 × 4 × 12: V = 144, A = 192, d = 5, D = 13 e 19² = 169 + 192', () => {
    expect(boxVolume(3, 4, 12)).toBe(144);
    expect(boxArea(3, 4, 12)).toBe(192);
    expect(faceDiagonal(3, 4)).toBe(5);
    expect(spaceDiagonal(3, 4, 12)).toBe(13);
    expect(19 ** 2).toBe(spaceDiagonal(3, 4, 12) ** 2 + boxArea(3, 4, 12));
    expect(Math.sqrt(41 + 94)).toBeCloseTo(11.62, 2);
  });

  it('prisma hexagonal de lado 4 e altura 15: base 24√3, V ≈ 623,5, área total ≈ 443,1; oblíquo 30° ≈ 540', () => {
    expect(hexagonArea(4)).toBeCloseTo(24 * Math.sqrt(3), 9);
    expect(hexagonArea(4) * 15).toBeCloseTo(623.5, 1);
    expect(24 * 15 + 2 * hexagonArea(4)).toBeCloseTo(443.1, 1);
    expect(obliqueHeight(15, 30)).toBeCloseTo(12.99, 2);
    expect(hexagonArea(4) * obliqueHeight(15, 30)).toBeCloseTo(540, 0);
  });

  it('pirâmide de base 6 e altura 4: V = 48, apótema 5, tronco 42 a meia altura e 47,25 a 1 cm do topo', () => {
    expect(pyramidVolume(36, 4)).toBe(48);
    expect(pyramidApothem(4, 3)).toBe(5);
    expect(4 * (6 * pyramidApothem(4, 3)) / 2).toBe(60);
    expect(frustumBySimilarity(48, 1 / 2)).toBe(42);
    expect(frustumBySimilarity(48, 1 / 4)).toBe(47.25);
  });

  it('corpos redondos: 300π, 170π, cone 100π e Arquimedes 432 : 288 : 144', () => {
    expect(cylinderVolumePi(5, 12)).toBe(300);
    expect(cylinderAreaPi(5, 12)).toBe(170);
    expect(coneVolumePi(5, 12)).toBe(100);
    expect(cylinderVolumePi(6, 12)).toBe(432);
    expect(sphereVolumePi(6)).toBeCloseTo(288, 9);
    expect(coneVolumePi(6, 12)).toBe(144);
  });

  it('cone de volume 300 cortado a 8 do vértice: ≈ 88,9 em cima, ≈ 211,1 no tronco; razão trocada dá ≈ 288,9', () => {
    expect(300 * (2 / 3) ** 3).toBeCloseTo(88.89, 2);
    expect(frustumBySimilarity(300, 2 / 3)).toBeCloseTo(211.11, 2);
    expect(frustumBySimilarity(300, 1 / 3)).toBeCloseTo(288.89, 2);
  });

  it('aresta escondida: um cubo visto de qualquer lado mostra exatamente três faces quando a câmera está inclinada', () => {
    const cube = boxMesh([0, 0, 0], [10, 10, 10]);
    for (const rotation of [-1.2, -0.35, 0.4, 2.1]) {
      const vis = visibleFaces({ cx: 0, cy: 0, scale: 1, rotation, tilt: -0.38, distance: 860 }, cube);
      expect(vis.filter(Boolean)).toHaveLength(3);
    }
  });
});

describe('Matemática: geometria analítica', () => {
  it('A(1, 2) e B(4, 6) distam 5; (1, 1), (3, 5) e (5, 9) têm área 0 e, com C(5, 6), deixam de estar alinhados', () => {
    expect(distance([1, 2], [4, 6])).toBe(5);
    expect(triangleAreaPts([1, 1], [3, 5], [5, 9])).toBe(0);
    expect(triangleAreaPts([1, 1], [3, 5], [5, 6])).toBeGreaterThan(0);
  });

  it('completar quadrados: −4, 6, −3 dá C(2, −3) e r² = 16; com +13 sobra só o ponto e com +17 o vazio', () => {
    expect(completeSquares(-4, 6, -3)).toEqual({ a: 2, b: -3, k: 16 });
    expect(completeSquares(-6, 4, 13)).toEqual({ a: 3, b: -2, k: 0 });
    expect(completeSquares(-6, 4, 4).k).toBe(9);
    expect(completeSquares(-6, 4, 17).k).toBe(-4);
  });

  it('reta: m = 2 e ≈ 63,4°; a perpendicular a 3x + 4y − 12 = 0 por (2, 5) é 4x − 3y + 7 = 0', () => {
    expect(slope([1, 2], [4, 8])).toBe(2);
    expect(Math.atan(2) * 180 / Math.PI).toBeCloseTo(63.43, 2);
    expect(lineValue([4, -3, 7], [2, 5])).toBe(0);
    expect((-3 / 4) * (4 / 3)).toBeCloseTo(-1, 12);
    expect(lineValue([3, 4, -26], [2, 5])).toBe(0);
  });

  it('duas retas: y = 3x + 1 e y = −x/2 + 4 se cortam em (6/7, 25/7) com tg θ = 7; m₂ = −1/3 dá 90°', () => {
    const [x, y] = meet(3, 1, -0.5, 4);
    expect(x).toBeCloseTo(6 / 7, 12);
    expect(y).toBeCloseTo(25 / 7, 12);
    expect(Math.tan(angleBetween(3, -0.5) * Math.PI / 180)).toBeCloseTo(7, 9);
    expect(angleBetween(3, -0.5)).toBeCloseTo(81.87, 2);
    expect(angleBetween(3, -1 / 3)).toBe(90);
  });

  it('distância de P(2, 3) a 3x + 4y − 12 = 0 é 1,2, com o pé sobre a reta; P(4, 0) está na reta', () => {
    expect(pointLineDistance([2, 3], [3, 4, -12])).toBeCloseTo(1.2, 12);
    const F = footOf([2, 3], [3, 4, -12]);
    expect(lineValue([3, 4, -12], F)).toBeCloseTo(0, 12);
    expect(distance([2, 3], F)).toBeCloseTo(1.2, 12);
    expect(pointLineDistance([4, 0], [3, 4, -12])).toBe(0);
    expect(lineValue([3, 4, -12], [2, 3])).toBe(6);
    expect(lineValue([3, 4, -12], [0, 0])).toBe(-12);
    expect(triangleAreaPts([0, 0], [6, 0], [2, 5])).toBe(15);
  });

  it('3x + 4y = c contra x² + y² = 25: c = 25 tangencia em (3, 4); c = 20 corta em (0, 5) e (4,8; 1,4)', () => {
    expect(tangentDelta(25)).toBe(0);
    expect(lineCircleXs(25)).toEqual([3]);
    expect(tangentDelta(20)).toBeGreaterThan(0);
    const xs = lineCircleXs(20);
    expect(xs[0]).toBeCloseTo(0, 12);
    expect(xs[1]).toBeCloseTo(4.8, 12);
    expect((20 - 3 * 4.8) / 4).toBeCloseTo(1.4, 12);
    expect(lineCircleXs(30)).toEqual([]);
  });

  it('cônicas: focos √5 e √13; o corte do cone de 30° é elipse, parábola em 60° e hipérbole acima', () => {
    expect(ellipseFocus(3, 2)).toBeCloseTo(Math.sqrt(5), 12);
    expect(hyperbolaFocus(3, 2)).toBeCloseTo(Math.sqrt(13), 12);
    expect(conicKind(30, 30)).toBe('elipse');
    expect(conicKind(30, 60)).toBe('parábola');
    expect(conicKind(30, 70)).toBe('hipérbole');
    // Soma das distâncias aos focos é 2a = 6 em qualquer ponto da elipse.
    for (const th of [0.3, 1.2, 2.5]) {
      const Q: [number, number] = [3 * Math.cos(th), 2 * Math.sin(th)];
      expect(distance(Q, [-Math.sqrt(5), 0]) + distance(Q, [Math.sqrt(5), 0])).toBeCloseTo(6, 9);
    }
  });

  it('inequações: a origem dá −4 em 2x + y − 4; o sistema x, y ≥ 0 e x + y ≤ 10 recorta um triângulo de área 50', () => {
    expect(lineValue([2, 1, -4], [0, 0])).toBe(-4);
    let poly = analytic.rect([-2, 13], [-2, 13]);
    for (const L of [[-1, 0, 0], [0, -1, 0], [1, 1, -10]] as const) poly = analytic.clipHalf(poly, [...L]);
    const area = Math.abs(poly.reduce((acc, [x, y], i) => {
      const [x2, y2] = poly[(i + 1) % poly.length];
      return acc + x * y2 - x2 * y;
    }, 0)) / 2;
    expect(area).toBeCloseTo(50, 9);
  });
});

describe('Matemática: geometria plana (ângulos, medidas e proporção)', () => {
  it('complementares x + (3x − 10) = 90 dão 25° e 65°; alterno e colateral de 65° são 65° e 115°', () => {
    expect(complementSolve()).toEqual([25, 65]);
    const L: [number, number] = [0, 0], d = onR(1, 65), U: [number, number] = [d[0] * 3 / d[1], 3];
    expect(angleAt(L, [5, 0], U)).toBeCloseTo(65, 9);
    expect(angleAt(U, [U[0] - 5, 3], L)).toBeCloseTo(65, 9);
    expect(angleAt(U, [U[0] + 5, 3], L)).toBeCloseTo(115, 9);
  });

  it('triângulo 50°, 70°: ápice faz 60°, externo 120°; varetas 3 e 4 fecham com 6 e não com 8', () => {
    const C = apexFromAngles(6, 50, 70);
    expect(angleAt(C, [0, 0], [6, 0])).toBeCloseTo(60, 9);
    expect(180 - angleAt(C, [0, 0], [6, 0])).toBeCloseTo(50 + 70, 9);
    expect(triangleExists(3, 4, 6)).toBe(true);
    expect(triangleExists(3, 4, 8)).toBe(false);
    expect(triangleExists(3, 4, 7)).toBe(false);
    const apex = apexFromSides(3, 4, 6)!;
    expect(dist([0, 0], apex)).toBeCloseTo(3, 9);
    expect(dist([6, 0], apex)).toBeCloseTo(4, 9);
    expect(apexFromSides(3, 4, 8)).toBeNull();
  });

  it('as oito cunhas externas do octógono medem 45° cada, inclusive onde a direção passa de 180° a −135°', () => {
    const V = Array.from({ length: 8 }, (_, i) => onR(4, -90 - 22.5 + 45 * i));
    const turns = V.map((v, i) => exteriorTurn(V[(i + 7) % 8], v, V[(i + 1) % 8]));
    for (const t of turns) expect(t).toBeCloseTo(45, 9);
  });

  it('octógono: 1.080°, 135° e 20 diagonais; externo 24° dá 15 lados e 90 diagonais, 72° dá 5 e 5', () => {
    expect(polygonAngleSum(8)).toBe(1080);
    expect(regularInterior(8)).toBe(135);
    expect(diagonals(8)).toBe(20);
    expect(sidesFromExterior(24)).toBe(15);
    expect(diagonals(15)).toBe(90);
    expect(sidesFromExterior(72)).toBe(5);
    expect(diagonals(5)).toBe(5);
  });

  it('circunferência: cordas dão 80°, secantes 40°; o quadrilátero inscrito tem 75°, 95°, 105° e 85°', () => {
    const { R, chords } = CIRCLE;
    const inscribed = angleAt(onR(R, 90), onR(R, 230), onR(R, 310));
    expect(inscribed).toBeCloseTo(40, 9);
    expect(angleAt(onR(R, 70), onR(R, 180), onR(R, 0))).toBeCloseTo(90, 9);
    const P1 = onR(R, chords.P1), P2 = onR(R, chords.P2), Q1 = onR(R, chords.Q1), Q2 = onR(R, chords.Q2);
    const den = (Q1[0] - P1[0]) * (Q2[1] - P2[1]) - (Q1[1] - P1[1]) * (Q2[0] - P2[0]);
    const k = ((P2[0] - P1[0]) * (Q2[1] - P2[1]) - (P2[1] - P1[1]) * (Q2[0] - P2[0])) / den;
    const X: [number, number] = [P1[0] + (Q1[0] - P1[0]) * k, P1[1] + (Q1[1] - P1[1]) * k];
    expect(angleAt(X, P1, P2)).toBeCloseTo(80, 9);
    const E = secantVertex();
    expect(angleAt(E, onR(R, 120), onR(R, -120))).toBeCloseTo(40, 9);
    const q = quadAngles();
    expect([q.A, q.B, q.C, q.D].map(v => Math.round(v * 1e9) / 1e9)).toEqual([75, 95, 105, 85]);
    const out = quadAngles(1.35);
    expect(out.A + out.C).not.toBeCloseTo(180, 1);
  });

  it('métrica: arco de 60° com raio 6 é 2π e o setor 6π; fatia de 45° com raio 20 é 50π e oito bordas 40π', () => {
    expect(arcLength(6, Math.PI / 3)).toBeCloseTo(2 * Math.PI, 12);
    expect(sectorArea(6, Math.PI / 3)).toBeCloseTo(6 * Math.PI, 12);
    expect(sectorArea(20, Math.PI / 4)).toBeCloseTo(50 * Math.PI, 12);
    expect(8 * arcLength(20, Math.PI / 4)).toBeCloseTo(2 * Math.PI * 20, 12);
  });

  it('projeções 9 e 16: h = 12, a = 25, catetos 20 e 15; o desenho tem V(9, 12)', () => {
    expect(fromProjections(9, 16)).toEqual({ a: 25, h: 12, b: 20, c: 15 });
    expect(dist([0, 0], [9, 12])).toBe(15);
    expect(dist([25, 0], [9, 12])).toBe(20);
    expect(angleAt([9, 12], [0, 0], [25, 0])).toBeCloseTo(90, 9);
    expect(Math.atan(15 / 20) * 180 / Math.PI).toBeCloseTo(36.87, 2);
  });

  it('baricentro de (0, 0), (6, 0), (3, 9) é (3, 3) e divide a mediana de C em 6 e 3', () => {
    const G = centroid([0, 0], [6, 0], [3, 9]);
    expect(G).toEqual([3, 3]);
    const M = midpoint([0, 0], [6, 0]);
    expect(M).toEqual([3, 0]);
    expect(dist([3, 9], G)).toBe(6);
    expect(dist(G, M)).toBe(3);
  });

  it('sombra: 12 · 2 / 1,5 = 16 m; terreno 180 m² na razão 3:5 vai a 500 m²', () => {
    expect(heightByShadow(12, 2, 1.5)).toBe(16);
    expect(180 * (5 / 3) ** 2).toBeCloseTo(500, 9);
  });
});

describe('Matemática: semelhança, áreas e simetrias', () => {
  // Girar o canto 180° no meio da hipotenusa leva o ângulo reto ao centro do losango;
  // refletir no lado (a versão anterior) não ladrilhava.
  it('os cantos do retângulo 6 × 4 giram e viram os quatro quartos do losango', () => {
    const corners: [number, number][][] = [[[0, 2], [0, 0], [3, 0]], [[3, 0], [6, 0], [6, 2]], [[6, 2], [6, 4], [3, 4]], [[3, 4], [0, 4], [0, 2]]];
    for (const tri of corners) {
      const M: [number, number] = [(tri[0][0] + tri[2][0]) / 2, (tri[0][1] + tri[2][1]) / 2];
      const r = rotateAbout(tri[1], M, 180);
      expect(r[0]).toBeCloseTo(3, 9);
      expect(r[1]).toBeCloseTo(2, 9);
    }
    expect(reflectDiag([3, -5])).toEqual([-5, 3]);
  });

  it('DE ∥ BC com AD = 4, AB = 6, DE = 6 dá BC = 9 e áreas na razão 9/4', () => {
    expect(parallelCut(4, 6, 6)).toEqual({ k: 1.5, BC: 9, areaRatio: 2.25 });
  });

  it('27 cm² ampliado 4/3 vai a 48 cm²; ângulo comum 6, 8 e 9, 4 dá 3/4', () => {
    expect(scaledArea(27, 4 / 3)).toBeCloseTo(48, 9);
    expect(commonAngleRatio(6, 8, 9, 4)).toBe(0.75);
  });

  it('setor de raio 8 e 90° é 16π; o segmento é 16π − 32 ≈ 18,27; a coroa 10 e 6 é 64π', () => {
    expect(sectorAreaDeg(8, 90)).toBeCloseTo(16 * Math.PI, 9);
    expect(segmentArea(8, 90)).toBeCloseTo(18.27, 2);
    expect(annulusArea(10, 6)).toBeCloseTo(64 * Math.PI, 9);
    expect(annulusArea(10, 6) / 6).toBeCloseTo(33.51, 2);
  });

  it('parede 15 − 1,8 − 1,68 = 11,52; terreno 300 − 9π ≈ 271,73; cantos 100 − 25π ≈ 21,46', () => {
    expect(15 - 1.5 * 1.2 - 0.8 * 2.1).toBeCloseTo(11.52, 9);
    expect(300 - 9 * Math.PI).toBeCloseTo(271.73, 2);
    expect(100 - 25 * Math.PI).toBeCloseTo(21.46, 2);
  });

  it('cadarço em (0, 0), (4, 0), (5, 3), (1, 4): termos 0, 12, 17, 0 e área 14,5 = 20 − 5,5', () => {
    expect(shoelaceTerms(SHOELACE_QUAD)).toEqual([0, 12, 17, 0]);
    expect(shoelace(SHOELACE_QUAD)).toBe(14.5);
    expect(20 - 1.5 - 2 - 2).toBe(14.5);
    expect(regularPolygonArea(6, 6, 5.2)).toBeCloseTo(93.6, 9);
  });

  it('P(3, −5): (3, 5) no eixo x, (−3, 5) depois no eixo y, (5, 3) depois em y = x', () => {
    expect(reflectX([3, -5])).toEqual([3, 5]);
    expect(reflectY(reflectX([3, -5]))).toEqual([-3, 5]);
    expect(reflectDiag(reflectX([3, -5]))).toEqual([5, 3]);
    // Duas reflexões em retas a 30° compõem um giro de 60°.
    const q = reflectAcross(reflectAcross([4, -1], [0, 0], 0), [0, 0], 30);
    const r = rotateAbout([4, -1], [0, 0], 60);
    expect(q[0]).toBeCloseTo(r[0], 9);
    expect(q[1]).toBeCloseTo(r[1], 9);
  });

  it('a dobra de 180° assenta a metade esquerda espelhada sobre a direita, na lousa', () => {
    const half = halfOf([[-3, 0], [3, 0], [3, 3], [0, 5], [-3, 3]], [0, 0], 90, true);
    expect(half.every(([x]) => x <= 1e-9)).toBe(true);
    const pl = { ox: 0, oy: 0, s: 1 };
    const folded = foldPoints(pl, half, [0, 0], 90, 180, 2);
    folded.forEach(([x, , z], i) => {
      expect(x).toBeCloseTo(-half[i][0], 9);
      expect(z).toBeCloseTo(2, 9);
    });
  });
});

describe('Matemática: equações, inequações e modelagem', () => {
  it('a balança resolve 2x + 3 = 11 e o sistema por adição dá (6, 4)', () => {
    expect(solveLinear(2, 3, 11)).toBe(4);
    expect(12 / 2).toBe(6);
    expect(10 - 6).toBe(4);
  });

  // A raiz espúria é marcada na cena porque a função a recusa, não por rótulo fixo.
  it('elevar ao quadrado gera 1 e 6, e só 6 satisfaz √(x + 3) = x − 3', () => {
    expect(sqrtCandidates()).toEqual([1, 6]);
    expect(sqrtCandidates().filter(satisfiesSqrtEquation)).toEqual([6]);
  });

  it('inequação: −2x + 4 > 10 dá x < −3 e o quociente tem solução x < −2 ou 1 ≤ x < 2', () => {
    expect(solveLinear(-2, 4, 10)).toBe(-3);
    expect(quotientIneq(-3)).toBe(true);
    expect(quotientIneq(-2)).toBe(false);
    expect(quotientIneq(0)).toBe(false);
    expect(quotientIneq(1)).toBe(true);
    expect(quotientIneq(1.9)).toBe(true);
    expect(quotientIneq(2)).toBe(false);
    expect(quotientIneq(3)).toBe(false);
  });

  it('2º grau: Δ, raízes, soma e produto e vértice saem dos coeficientes', () => {
    expect(quadraticRoots(1, -5, 6)).toMatchObject({ delta: 1, roots: [2, 3] });
    expect(quadraticRoots(1, -5, 6.25).roots).toEqual([2.5]);
    expect(quadraticRoots(1, -2, 5)).toMatchObject({ delta: -16, roots: [], re: 1, im: 2 });
    expect(sumProduct(1, -7, 10)).toEqual({ S: 7, P: 10 });
    expect(quadraticRoots(1, -7, 10).roots).toEqual([2, 5]);
    expect(vertexX(1, -5)).toBe(2.5);
  });

  it('modelagem: receita máxima em x = 3 (R$ 11.020), cerca limitada a x = 8 e bola a 20 m em t = 2', () => {
    const xv = vertexX(-120, 700);
    expect(xv).toBeCloseTo(2.9167, 3);
    expect(revenue(2)).toBe(10920);
    expect(revenue(3)).toBe(11020);
    expect(bestInteger(revenue, xv)).toBe(3);
    expect(boundedArgmax(vertexX(-2, 40), 0, 8)).toBe(8);
    expect(8 * (40 - 16)).toBe(192);
    expect(ballHeight(2)).toBe(20);
    expect(ballHeight(4)).toBe(0);
    expect(solveLinear(2, 1, 47)).toBe(23);
    expect(100 * 1.2 * 0.8).toBeCloseTo(96, 9);
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_EQUATION_CHAPTERS) as MathEquationKey[]) {
      const a = mathEquationMetricsAt(key, 4, 'primary', 1, true);
      const b = mathEquationMetricsAt(key, 4, 'alternate', 1, true);
      if (key !== 'modelagemLinear') expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: funções', () => {
  it('domínio de √(x − 2)/(x − 5) é x ≥ 2 sem o 5, e o táxi custa R$ 25 em 8 km', () => {
    expect([1.9, 2, 4, 5, 6].map(inDomainIntro)).toEqual([false, true, true, false, true]);
    expect(taxiCost(0)).toBe(5);
    expect(taxiCost(8)).toBe(25);
  });

  it('as tarifas empatam em 4 km e R$ 14; a quadrática da cerca tem máximo 800 em x = 20', () => {
    expect(crossing(2, 6, 2.5, 4)).toBe(4);
    expect(taxiA(4)).toBe(14);
    expect(fenceArea(20)).toBe(800);
    expect(fenceArea(19)).toBeLessThan(800);
    expect(fenceArea(21)).toBeLessThan(800);
  });

  it('o quadro de sinais: positivo fora de [−1, 5], zero em 2 sem trocar de sinal', () => {
    expect(signExpr(-2)).toBeGreaterThan(0);
    expect(signExpr(0)).toBeLessThan(0);
    expect(Math.abs(signExpr(2))).toBe(0);
    expect(signExpr(3)).toBeLessThan(0);
    expect(signExpr(6)).toBeGreaterThan(0);
  });

  // O gráfico comprimido corta acima de 6,6: o ramo à direita da assíntota precisa ter pontos abaixo disso.
  it('o ramo depois de x = 5 cabe na janela do gráfico comprimido', () => {
    const ys = Array.from({ length: 400 }, (_, i) => Math.log1p(signExpr(5.03 + (4.37 * i) / 399)));
    expect(ys.filter(y => y <= 6.6).length).toBeGreaterThan(200);
  });

  it('bijeção, composição e inversa batem com os números do resumo', () => {
    expect([-1, 0, 4].map(squareHits)).toEqual([0, 1, 2]);
    expect(afimInverse(7)).toBe(3);
    expect(compose(fC, gC)(2)).toBe(9);
    expect(compose(gC, fC)(2)).toBe(48);
    expect(compose(fC, gC)(0)).toBe(1);
    expect(compose(gC, fC)(0)).toBe(8);
    expect(fInv(11)).toBe(2);
    expect(gRoot(13)).toBe(3);
    expect(gRootInv(3)).toBe(13);
  });

  it('−2f(x + 1) − 3 tem vértice (−1, −3); descer antes de refletir leva a (−1, 6)', () => {
    const sq = (x: number) => x * x;
    expect(transformRight(sq)(-1)).toBe(-3);
    expect(transformWrong(sq)(-1)).toBe(6);
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_FUNCTION_CHAPTERS) as MathFunctionKey[]) {
      const a = mathFunctionMetricsAt(key, 4, 'primary', 1, true);
      const b = mathFunctionMetricsAt(key, 4, 'alternate', 1, true);
      expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: exponencial e logaritmo', () => {
  it('juros de 8% levam R$ 2.000 a R$ 2.519,42 em 3 anos; 80 g chegam a 10 g em 3 meias-vidas', () => {
    expect(compound(2000, 0.08, 3)).toBeCloseTo(2519.424, 3);
    expect(halvings(80, 10)).toBe(3);
    expect(decay(80, 10, 30)).toBe(10);
  });

  it('o ponto da curva 100 · 1,5ᵗ não passa do topo do quadro', () => {
    const x = markerLimit(820, 1.5);
    expect(100 * 1.5 ** x).toBeLessThanOrEqual(820);
    expect(x).toBeGreaterThan(5);
  });

  it('2ᵗ alcança 10t perto de 5,9 e não é mais alcançada', () => {
    const tc = expBeatsLinear();
    expect(tc).toBeCloseTo(5.88, 2);
    expect(2 ** (tc + 1)).toBeGreaterThan(10 * (tc + 1));
  });

  it('log 72 = 3 log 2 + 2 log 3, e log 2 + log 3 é log 6, não log 5', () => {
    expect(3 * log10(2) + 2 * log10(3)).toBeCloseTo(log10(72), 12);
    expect(log10(2) + log10(3)).toBeCloseTo(log10(6), 12);
    expect(log10(2) + log10(3)).not.toBeCloseTo(log10(5), 2);
    expect(log10(32) / log10(2)).toBeCloseTo(5, 12);
  });

  it('a raiz −2 é espúria e a inequação de base 1/2 vale só entre 2/3 e 3', () => {
    expect(spuriousCandidates().filter(logEquationValid)).toEqual([5]);
    expect([0.5, 1, 2.9, 3, 5].map(x => logIneqHolds(0.5, x))).toEqual([false, true, true, false, false]);
    expect([1, 2.9, 3.1, 6].map(x => logIneqHolds(2, x))).toEqual([false, false, true, true]);
  });

  it('modelagem: 18,58 anos até 20%, 12,97 h até 10.000 bactérias e 57 h no modelo afim', () => {
    expect(timeToFraction(8, 0.2)).toBeCloseTo(18.58, 2);
    expect(timeToReach(500, 3, 8000)).toBeCloseTo(12, 12);
    expect(timeToReach(500, 3, 10000)).toBeCloseTo(12.97, 2);
    expect(linearTime(500, 500, 3, 10000)).toBe(57);
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_LOG_CHAPTERS) as MathLogKey[]) {
      const a = mathLogMetricsAt(key, 4, 'primary', 1, true);
      const b = mathLogMetricsAt(key, 4, 'alternate', 1, true);
      expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: módulo, complexos e polinômios', () => {
  it('|2x − 3| = 7 em −2 e 5; k negativo não tem solução; ≥ 9 é união e < 9 é interseção', () => {
    expect(solveAbsEq(2, -3, 7)).toEqual([-2, 5]);
    expect(solveAbsEq(1, -1, -2)).toEqual([]);
    expect(solveAbsEq(1, -1, 0)).toEqual([1]);
    expect([-2, -1, 0, 4.9, 5, 7].map(absGeHolds)).toEqual([true, true, false, false, true, true]);
    expect([-1, -0.9, 3, 4.9, 5].map(absLtHolds)).toEqual([false, true, true, true, false]);
  });

  it('produto, divisão pelo conjugado e potências batem com os resumos', () => {
    expect(cmul([3, 2], [1, -4])).toEqual([11, -10]);
    const q = cdiv([5, 3], [2, -1]);
    expect(q[0]).toBeCloseTo(1.4, 12);
    expect(q[1]).toBeCloseTo(2.2, 12);
    expect(cmul([2, -1], [2, 1])).toEqual([5, 0]);
    expect(cpow([1, 1], 4)).toEqual([-4, 0]);
    expect(cpow([0, 1], 2)).toEqual([-1, 0]);
    expect(cabs([3, 4])).toBe(5);
    expect(cstr([4, -2])).toBe('4 − 2i');
    expect(cstr([0, 2])).toBe('2i');
  });

  it('as raízes cúbicas de 8 formam um triângulo de raio 2 e as quartas de 16 um quadrado', () => {
    const r3 = nthRoots(8, 0, 3);
    for (const z of r3) {
      expect(cabs(z)).toBeCloseTo(2, 12);
      const c = cpow(z, 3);
      expect(c[0]).toBeCloseTo(8, 9);
      expect(c[1]).toBeCloseTo(0, 9);
    }
    expect(r3[1][0]).toBeCloseTo(-1, 12);
    expect(r3[1][1]).toBeCloseTo(1.732, 3);
    expect(nthRoots(16, 0, 4)).toHaveLength(4);
  });

  it('Ruffini: resto 0 por (x − 1) e resto −4 = P(2) por (x − 2)', () => {
    expect(ruffini(P3, 1)).toEqual({ row: [1, -1, -6, 0], quotient: [1, -1, -6], rest: 0 });
    expect(ruffini(P3, 2).rest).toBe(-4);
    expect(evalPoly(P3, 2)).toBe(-4);
    expect(realRoots(P3, -5, 5).map(r => Math.round(r * 1e6) / 1e6)).toEqual([-2, 1, 3]);
    const up = realRoots(P3_UP, -5, 5);
    expect(up).toHaveLength(1);
    expect(up[0]).toBeCloseTo(-2.4, 1);
    // O vale de P + 8 é o mínimo local, em x ≈ 2,12, e fica acima do eixo: por isso não há outro corte.
    const xv = cubicCritical(P3_UP)[1];
    expect(xv).toBeCloseTo(2.1196, 4);
    expect(evalPoly(P3_UP, xv)).toBeCloseTo(3.9393, 4);
    expect(evalPoly(P3, xv)).toBeCloseTo(-4.0607, 4);
  });

  it('Girard dá soma 6 e produto 6, e o par conjugado de 3 + 2i dá x² − 6x + 13', () => {
    expect(girard(CUBIC)).toEqual({ S: 6, P: 6 });
    expect(girard([1, -5, 6])).toEqual({ S: 5, P: 6 });
    expect(conjugateQuadratic(3, 2)).toEqual([1, -6, 13]);
    expect(polyStr(ruffini(P3, 1).quotient)).toBe('x² − x − 6');
    expect(polyStr(ruffini(P3, 2).quotient)).toBe('x² − 5');
    expect(realRoots([1, -7, 17, -1, -26], -5, 5).map(r => Math.round(r * 1e6) / 1e6)).toEqual([-1, 2]);
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_COMPLEX_CHAPTERS) as MathComplexKey[]) {
      const a = mathComplexMetricsAt(key, 4, 'primary', 1, true);
      const b = mathComplexMetricsAt(key, 4, 'alternate', 1, true);
      expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: contagem', () => {
  it('placas, fila com A e B separados e o erro do bloco que não gira', () => {
    expect(plateCount()).toBe(175760000);
    expect(adjacentPairs(5)).toBe(48);
    expect(notAdjacent(5)).toBe(72);
    expect(fact(5) - adjacentPairs(5, 1)).toBe(96);
  });

  it('arranjo, permutação e repetição batem com os resumos', () => {
    expect(arr(7, 4)).toBe(840);
    expect(arr(7, 7)).toBe(5040);
    expect(permRep(6, [3, 2])).toBe(60);
    expect(permRep(4, [2])).toBe(12);
  });

  it('combinações: 56, cargos contra grupo, 120 e reservar contra tirar somam o total', () => {
    expect(comb(8, 3)).toBe(56);
    expect(arr(8, 3) / fact(3)).toBe(56);
    expect([arr(8, 2), comb(8, 2)]).toEqual([56, 28]);
    expect(comb(6, 3) * comb(4, 2)).toBe(120);
    expect(comb(7, 2) + comb(7, 3)).toBe(comb(8, 3));
  });

  it('casos disjuntos e complemento dão 121; o atalho da mulher garantida conta 224', () => {
    expect(comb(52, 3)).toBe(22100);
    expect(womenCases(5, 4, 4)).toEqual([40, 60, 20, 1]);
    expect(womenCases(5, 4, 4).reduce((a, b) => a + b, 0)).toBe(atLeastOne(5, 4, 4));
    expect(atLeastOne(5, 4, 4)).toBe(121);
    expect(overlapShortcut(5, 4, 4)).toBe(224);
  });

  it('a mão de cartas e a escolha de letras têm sempre três índices distintos', () => {
    for (let tick = 0; tick < 200; tick++) {
      expect(new Set(spreadPick(52, 3, tick * 7, 17)).size, `tick ${tick}`).toBe(3);
      expect(new Set(spreadPick(7, 3, tick * 2, 3)).size, `tick ${tick}`).toBe(3);
    }
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_COUNT_CHAPTERS) as MathCountKey[]) {
      const a = mathCountMetricsAt(key, 4, 'primary', 1, true);
      const b = mathCountMetricsAt(key, 4, 'alternate', 1, true);
      expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: probabilidade e estatística', () => {
  it('dado, união, urna sem reposição e o exame de 10.000 pessoas', () => {
    expect(frac(3, 6)).toBe('1/2');
    expect(unionProb(3 / 6, 3 / 6, 2 / 6)).toBeCloseTo(4 / 6, 12);
    expect(redAfterBlue(4, 6)).toBeCloseTo(4 / 9, 12);
    expect(EXAME).toMatchObject({ sick: 100, tp: 95, fp: 990, positives: 1085 });
    expect(EXAME.ppv * 100).toBeCloseTo(8.76, 2);
    expect(EXAME.tp / EXAME.sick).toBeCloseTo(0.95, 12);
  });

  it('disjuntos somam, independentes multiplicam e pelo menos um sai do complemento', () => {
    expect(5 / 8 + 3 / 8).toBe(1);
    expect(0.5 * 0.5 + 0.5 * 0.5).toBe(0.5);
    expect(atLeastOneIndep([0.7, 0.6])).toBeCloseTo(0.88, 12);
    expect(0.7 + 0.6 - 0.7 * 0.6).toBeCloseTo(atLeastOneIndep([0.7, 0.6]), 12);
    expect(atLeastOneIndep([0.5, 0.5])).toBeCloseTo(0.75, 12);
  });

  it('duas vermelhas sem reposição dão 5/14, pela árvore e pela contagem; com reposição, 25/64', () => {
    expect(twoReds(5, 3)).toBeCloseTo(5 / 14, 12);
    expect(twoReds(5, 3)).toBeCloseTo(comb(5, 2) / comb(8, 2), 12);
    expect(frac(comb(5, 2), comb(8, 2))).toBe('5/14');
    expect(twoReds(5, 3, true)).toBeCloseTo(25 / 64, 12);
  });

  it('média, mediana, desvios e variância de 4, 8, 6, 5, 3, 7', () => {
    expect(mean(DADOS)).toBe(5.5);
    expect(median(DADOS)).toBe(5.5);
    expect(median([...DADOS.slice(0, 1), 80, ...DADOS.slice(2)])).toBe(5.5);
    expect(deviations(DADOS).reduce((a, b) => a + b, 0)).toBeCloseTo(0, 12);
    expect(variance(DADOS) * 6).toBeCloseTo(17.5, 12);
    expect(variance(DADOS)).toBeCloseTo(2.9167, 4);
    expect(stdev(DADOS)).toBeCloseTo(1.708, 3);
  });

  it('média ponderada 6,8, valor extremo e velocidade média 72 km/h', () => {
    expect(weightedMean([8, 6], [2, 3])).toBeCloseTo(6.8, 12);
    expect(weightedMean([8, 6], [1, 1])).toBe(7);
    expect(mean(EXTREMO)).toBe(8);
    expect([median(EXTREMO), mode(EXTREMO)]).toEqual([3, 3]);
    expect(harmonicSpeed([60, 90])).toBeCloseTo(72, 12);
    expect(360 / (180 / 60 + 180 / 90)).toBe(72);
    expect(mean([60, 90])).toBe(75);
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_PROB_CHAPTERS) as MathProbKey[]) {
      const a = mathProbMetricsAt(key, 4, 'primary', 1, true);
      const b = mathProbMetricsAt(key, 4, 'alternate', 1, true);
      expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: matrizes', () => {
  it('AB e BA dos resumos, produto nulo e a ordem das transformações', () => {
    expect(matMul(A_RES, B_RES)).toEqual([[19, 22], [43, 50]]);
    expect(matMul(B_RES, A_RES)).toEqual([[23, 34], [31, 46]]);
    expect(matMul(A_NUL, B_NUL)).toEqual([[0, 0], [0, 0]]);
    expect(matMul(ESTICA, ROT)).toEqual([[0, -2], [1, 0]]);
    expect(matMul(ROT, ESTICA)).toEqual([[0, -1], [2, 0]]);
  });

  it('determinante, troca de linhas, colapso e Cramer', () => {
    expect(det2(DET_M)).toBe(-2);
    expect(det2([DET_M[1], DET_M[0]])).toBe(2);
    expect(det2([[1, 2], [2, 4]])).toBe(0);
    expect(cramer2(DET_M, DET_B)).toEqual({ D: -2, Dx: -4, Dy: -2, x: 2, y: 1 });
    expect(det3([[2, 0, 0], [5, 3, 0], [1, 4, 7]])).toBe(42);
  });

  it('discussão: determinado, impossível e indeterminado', () => {
    expect(classify2([[1, 1], [1, -1]], [3, 1])).toBe('determinado');
    expect(classify2([[2, 3], [4, 6]], [6, 15])).toBe('impossivel');
    expect(cramer2([[2, 3], [4, 6]], [6, 15]).Dx).toBe(-9);
    expect(classify2([[2, 3], [4, 6]], [6, 12])).toBe('indeterminado');
    // Os três determinantes zeram, mas 0x + 0y = 1 não tem solução.
    expect(classify2([[0, 0], [0, 0]], [1, 0])).toBe('impossivel');
    expect(classify2([[0, 0], [0, 0]], [0, 0])).toBe('indeterminado');
  });

  it('a escada do escalonamento chega a (1, 2, 3) e cada degrau preserva as soluções', () => {
    expect(solve3(SIS3, SIS3_B).map(v => Math.round(v * 1e9) / 1e9)).toEqual([1, 2, 3]);
    for (const M of ELIMINACAO) for (const row of M) expect(row[0] * 1 + row[1] * 2 + row[2] * 3).toBe(row[3]);
  });

  it('a métrica do cenário alternativo muda o que a cena mostra', () => {
    for (const key of Object.keys(MATH_MATRIX_CHAPTERS) as MathMatrixKey[]) {
      const a = mathMatrixMetricsAt(key, 4, 'primary', 1, true);
      const b = mathMatrixMetricsAt(key, 4, 'alternate', 1, true);
      expect(b.tertiaryValue, key).not.toBe(a.tertiaryValue);
    }
  });
});

describe('Matemática: movimento e tipografia', () => {
  it('os capítulos produzem métricas com movimento real entre t=0,4 s e t=2,0 s', () => {
    for (const key of Object.keys(MATH_TRIG_CHAPTERS) as MathTrigKey[]) {
      const a = mathTrigMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathTrigMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_SPACE_CHAPTERS) as MathSpaceKey[]) {
      const a = mathSpaceMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathSpaceMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_ANALYTIC_CHAPTERS) as MathAnalyticKey[]) {
      const a = mathAnalyticMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathAnalyticMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_PLANE_CHAPTERS) as MathPlaneKey[]) {
      const a = mathPlaneMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathPlaneMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_AREA_CHAPTERS) as MathAreaKey[]) {
      const a = mathAreaMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathAreaMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_EQUATION_CHAPTERS) as MathEquationKey[]) {
      const a = mathEquationMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathEquationMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_FUNCTION_CHAPTERS) as MathFunctionKey[]) {
      const a = mathFunctionMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathFunctionMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_LOG_CHAPTERS) as MathLogKey[]) {
      const a = mathLogMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathLogMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_COMPLEX_CHAPTERS) as MathComplexKey[]) {
      const a = mathComplexMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathComplexMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_COUNT_CHAPTERS) as MathCountKey[]) {
      const a = mathCountMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathCountMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_PROB_CHAPTERS) as MathProbKey[]) {
      const a = mathProbMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathProbMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(MATH_MATRIX_CHAPTERS) as MathMatrixKey[]) {
      const a = mathMatrixMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathMatrixMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
  });

  // Limites do trilho e do título no iPad em retrato: acima deles o texto quebra fora da caixa.
  const GREGAS_MINUSCULAS = /[πμθωφηερκλ]/;
  it.each(ALL)('$id respeita título ≤ 11, trilho ≤ 6, rótulo ≤ 20 e sem grega minúscula em kicker/unidade', ({ key }) => {
    const spec = MATH_CHAPTERS[key];
    expect(spec.phases).toHaveLength(5);
    for (const phase of spec.phases) {
      for (const line of phase.title) expect(line.length, line).toBeLessThanOrEqual(11);
      expect(phase.rail.length, phase.rail).toBeLessThanOrEqual(6);
      expect(phase.label.length, phase.label).toBeLessThanOrEqual(20);
      expect(phase.kicker).not.toMatch(GREGAS_MINUSCULAS);
      expect(phase.unit).not.toMatch(GREGAS_MINUSCULAS);
    }
    expect(spec.alternate.label.length).toBeLessThanOrEqual(20);
    expect(spec.alternate.reading.unit).not.toMatch(GREGAS_MINUSCULAS);
  });
});

describe('Matemática: registro e interação', () => {
  // Chave repetida entre famílias some calada no espalhamento de MATH_CHAPTERS: "trianguloRetangulo"
  // da geometria plana sobrescreveu a da trigonometria, e o capítulo de trigonometria ficou sem texto.
  it('nenhuma chave se repete entre as famílias de capítulos', () => {
    const families = [MATH_TRIG_CHAPTERS, MATH_SPACE_CHAPTERS, MATH_ANALYTIC_CHAPTERS, MATH_PLANE_CHAPTERS, MATH_AREA_CHAPTERS, MATH_EQUATION_CHAPTERS, MATH_FUNCTION_CHAPTERS, MATH_LOG_CHAPTERS, MATH_COMPLEX_CHAPTERS, MATH_COUNT_CHAPTERS, MATH_PROB_CHAPTERS, MATH_MATRIX_CHAPTERS];
    const total = families.reduce((n, f) => n + Object.keys(f).length, 0);
    expect(Object.keys(MATH_CHAPTERS)).toHaveLength(total);
  });

  it('registra todos os capítulos em immersiveSceneFor, sem repetir id', () => {
    expect(new Set(ALL.map(c => c.id)).size).toBe(ALL.length);
    for (const item of ALL) expect(immersiveSceneFor(item.id)).not.toBeNull();
  });

  it.each(ALL)('renderiza $id, avança etapas e alterna comparação na etapa 5', ({ key, primaryButton, alternateButton }) => {
    const { container } = render(<MathImmersion kind={key} />);
    const stepButtons = container.querySelectorAll('.cr-rail .cr-step');
    expect(stepButtons).toHaveLength(5);
    fireEvent.click(stepButtons[4]);
    const btnPrimary = screen.getByRole('button', { name: primaryButton });
    const btnAlternate = screen.getByRole('button', { name: alternateButton });
    expect(btnPrimary).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(btnAlternate);
    expect(btnAlternate).toHaveAttribute('aria-pressed', 'true');
    expect(btnPrimary).toHaveAttribute('aria-pressed', 'false');
  });
});
