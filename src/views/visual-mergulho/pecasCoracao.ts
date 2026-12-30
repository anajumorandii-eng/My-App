import * as THREE from 'three';
import { mistura, suave, trecho, v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { discoBiconcavo, HEMACIA } from './pecasSangue';
import { malhasDoOrgao, orgao, type Orgao } from './orgaos';

/** Compasso do coração em repouso: os átrios apertam antes, os ventrículos depois, e metade do tempo é descanso. */
export const CICLO = 1.15;
export function compasso(t: number) {
  const u = ((t / CICLO) % 1 + 1) % 1, n = Math.floor(t / CICLO), pulso = (a: number, b: number, c: number, d: number) => trecho(u, a, b) * (1 - trecho(u, c, d));
  return { u, n, atrio: pulso(0, .1, .13, .24), ventr: pulso(.2, .33, .42, .58), av: 1 - trecho(u, .19, .23) * (1 - trecho(u, .53, .6)), semi: trecho(u, .24, .29) * (1 - trecho(u, .46, .51)), enche: u < .22 ? .78 + trecho(u, 0, .2) * .22 : trecho(u, .55, 1) * .78, ejeta: trecho(u, .24, .5) };
}

/** Tamanho dos dois corações na cena. Os pontos abaixo estão na medida do modelo (diagonal 1) e passam por `noFechado` ou `noAberto`. */
const FECHADO = 8.7, ABERTO = 8.4;
type P3 = readonly [number, number, number];
export const noFechado = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(FECHADO), noAberto = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(ABERTO);
const PELE = { cor: '#ffffff', relevo: .03, grao: 1.4, contorno: .5, borda: '#ffb79c', lustro: .6 } as const;

/** O coração por fora. Aperta de baixo para cima com uma torção leve, como o músculo em espiral faz. */
export function coracaoFechado(v: Vivo) {
  const uniforms = { atrio: { value: 0 }, ventr: { value: 0 } }, forma = `uniform float atrio, ventr; vec3 forma(vec3 p) {
    float a = smoothstep(.1, 1., p.y) * smoothstep(2.4, 1.3, p.y), b = smoothstep(.7, -1.4, p.y), k = 1. - .075 * ventr * b - .035 * atrio * a, g = .09 * ventr * b, c = cos(g), s = sin(g);
    p.xz = mat2(c, s, -s, c) * p.xz * k; p.y += ventr * .2 * smoothstep(.2, -3., p.y); return p; }`;
  for (const { g, m } of malhasDoOrgao('coracao', FECHADO)) v.malha(g, { ...PELE, mapa: m.map, mapaRelevo: m.normalMap, uniforms, forma }).name = 'coracao';
  return (atrio: number, ventr: number) => { uniforms.atrio.value = atrio; uniforms.ventr.value = ventr; };
}

type Grupo = 'av' | 'semi' | 'atrio' | 'ventr';
const JUNTAS: readonly (readonly [RegExp, Grupo])[] = [[/mitral|tricuspid/, 'av'], [/aortic|pulmonary/, 'semi'], [/atrium/, 'atrio'], [/cardiac_muscle/, 'ventr']];
/**
 * Em que instante da animação do modelo cada grupo está solto (0) e no
 * extremo (1). Medido no arquivo: tocar a animação inteira fecharia as valvas
 * fora do compasso do texto, então cada grupo segue o `compasso` daqui.
 */
const POSES: Record<Grupo, readonly [number, number]> = { av: [.2, 0], semi: [0, .267], atrio: [.133, 0], ventr: [0, .133] };
function lerPoses({ cena, poses }: Orgao) {
  const juntas: { o: THREE.Object3D; k: Grupo; a: THREE.Object3D; b: THREE.Object3D }[] = [], ossos: THREE.Object3D[] = []; cena.traverse(o => { if ((o as THREE.Bone).isBone) ossos.push(o); });
  const m = new THREE.AnimationMixer(cena); m.clipAction(poses[0]).play(); const em = (t: number) => { m.setTime(t); return ossos.map(o => new THREE.Object3D().copy(o, false)); }, lidas = new Map([...new Set(Object.values(POSES).flat())].map(t => [t, em(t)]));
  m.stopAllAction(); ossos.forEach((o, i) => { const k = JUNTAS.find(([r]) => r.test(o.name))?.[1]; if (k) juntas.push({ o, k, a: lidas.get(POSES[k][0])![i], b: lidas.get(POSES[k][1])![i] }); });
  return (c: Record<Grupo, number>) => { for (const { o, k, a, b } of juntas) { o.position.lerpVectors(a.position, b.position, c[k]); o.quaternion.slerpQuaternions(a.quaternion, b.quaternion, c[k]); o.scale.lerpVectors(a.scale, b.scale, c[k]); } };
}

/** O coração aberto de frente: câmaras, valvas, cordas e papilares são do próprio modelo. */
export function coracaoAberto(v: Vivo) {
  const o = orgao('coracao-aberto', ABERTO), mexe = lerPoses(o), grupo = v.grupoVazio(); grupo.add(o.cena);
  o.cena.traverse(x => { const m = x as THREE.SkinnedMesh; if (!m.isMesh) return; const p = m.material as THREE.MeshStandardMaterial; m.material = v.tecido({ ...PELE, relevo: 0, lustro: .7, mapa: p.map, mapaRelevo: p.normalMap, lado: THREE.DoubleSide }); m.frustumCulled = false; m.name = 'coracao'; });
  return Object.assign(grupo, { bate: (c: Record<Grupo, number>) => { mexe(c); grupo.scale.set(1 - .02 * c.ventr, 1 - .014 * c.ventr, 1 + .012 * c.ventr); } });
}

/** Pulmões e traqueia atrás do coração, respirando. */
export function pulmoes(v: Vivo) {
  const ar = { value: 0 }, forma = 'uniform float ar; vec3 forma(vec3 p) { float k = smoothstep(1.8, -1., p.y); p.x *= 1. + .02 * ar * k; p.z += ar * .22 * k; p.y -= ar * .16 * k; return p; }';
  for (const { g, m } of malhasDoOrgao('pulmoes', 17)) v.malha(g, { cor: '#dba6a0', relevo: .05, grao: 1, contorno: .3, borda: '#e08a78', lustro: .3, mapa: m.map, mapaRelevo: m.normalMap, uniforms: { ar }, forma }, { em: [0, 2.9, -4.2] });
  return (t: number) => { ar.value = Math.sin(t * .9) * .5 + .5; };
}

/** Caminho do sangue: lugar, folga da câmara ali e, em `valva`, em que altura da linha está a valva de entrada. */
type Via = { p: readonly (readonly [number, number, number, number])[]; valva: number };
const VIA_D: Via = { p: [[-.143, .37, .06, .02], [-.15, .2, .04, .02], [-.165, .03, .03, .05], [-.13, -.1, .09, .024], [-.085, -.2, .075, .042], [-.07, -.25, .06, .036], [-.064, -.14, .09, .03], [-.046, -.04, .11, .02], [-.01, .1, .1, .022], [.06, .18, .09, .02], [.16, .2, .08, .02], [.32, .2, .07, .018]], valva: 3 / 11 };
const VIA_E: Via = { p: [[.33, .075, .04, .014], [.22, .068, .035, .014], [.142, .055, .03, .038], [.125, -.05, .1, .022], [.115, -.16, .08, .036], [.108, -.24, .06, .03], [.085, -.16, .09, .026], [.05, -.06, .1, .018], [-.02, .06, .04, .022], [-.05, .2, .06, .024], [.0, .3, .07, .024], [.06, .29, .03, .022], [.08, .18, -.06, .02]], valva: 3 / 12 };
export function correnteDoCoracao(v: Vivo, pai: THREE.Object3D, n = 190) {
  const lado = (via: Via, cor: string) => {
    const curva = new THREE.CatmullRomCurve3(via.p.map(q => noAberto(q[0], q[1], q[2]))), folga = (u: number) => { const k = Math.min(via.p.length - 2, Math.floor(u * (via.p.length - 1))), f = u * (via.p.length - 1) - k; return mistura(via.p[k][3], via.p[k + 1][3], suave(f)) * ABERTO; };
    const m = v.muitas(discoBiconcavo(1), { ...HEMACIA, cor, mancha: cor, mole: 0, luz: .1 }, n, () => {}, { pai }), o = new THREE.Object3D(), d = Array.from({ length: n }, (_, i) => ({ u: i / n, e: v.naEsfera(Math.cbrt(v.sorte())), g: v.naEsfera(), w: v.entre(.4, 1.4), s: v.entre(.05, .07) })), PASSO = .085;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    return (t: number) => {
      const c = compasso(t); d.forEach((x, i) => {
        // Antes do ventrículo a célula anda no descanso; depois dele, só quando ele aperta.
        const b = (x.u + c.n * PASSO) % 1, u = Math.min(.9999, b + PASSO * (b < via.valva ? c.enche : c.ejeta)); curva.getPoint(u, o.position); o.position.addScaledVector(x.e, folga(u) * (1 - (u > .3 && u < .6 ? c.ventr * .3 : 0)));
        o.quaternion.setFromAxisAngle(x.g, t * x.w + i); o.scale.setScalar(x.s * suave(u * 20) * suave((1 - u) * 20)); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      }); m.instanceMatrix.needsUpdate = true;
    };
  };
  const D = lado(VIA_D, '#5a1f4e'), E = lado(VIA_E, '#e0312a'); return (t: number) => { D(t); E(t); };
}

/** O sistema elétrico, traçado logo à frente do plano do corte: dentro da parede ele não apareceria. */
export function marcaPasso(v: Vivo, pai: THREE.Object3D) {
  const rede = v.grupoVazio({ pai }), corre = { value: 0 }, acende = { value: 0 };
  const fio = (pts: readonly (readonly [number, number, number])[], r: number, a: number, b: number) => v.tubo(pts.map(p => v3(...p)), r, { cor: '#c99a45', luz: .05, contorno: .5, borda: '#fff2c0', relevo: .1, uniforms: { corre, acende, faixa: { value: new THREE.Vector2(a, b) } }, cabeca: 'uniform float corre, acende; uniform vec2 faixa;', pinta: 'float u = mix(faixa.x, faixa.y, vUv.x), q = corre - u; aceso += acende * (3.2 * exp(-pow(q / .045, 2.)) + .5 * smoothstep(0., .02, q) * smoothstep(.5, .1, q));' }, { pai: rede }, 90, 7);
  const Z = .182, SA: P3 = [-.194, .116, Z], AV: P3 = [-.106, -.045, Z], HIS: P3 = [.004, -.085, Z], no3 = (p: P3): P3 => noAberto(...p).toArray() as unknown as P3, liga = (pts: readonly P3[], r: number, a: number, b: number) => fio(pts.map(no3), r, a, b);
  liga([SA, [-.24, .06, Z], [-.25, -.03, Z], [-.2, -.075, Z], AV], .014, .02, .3); liga([SA, [-.14, .11, Z], [-.1, .06, Z], AV], .014, .02, .3); liga([SA, [-.12, .13, Z], [-.02, .15, Z], [.1, .145, Z], [.185, .1, Z]], .014, .02, .3);
  liga([AV, [-.05, -.052, Z], HIS], .022, .5, .6);
  liga([HIS, [.05, -.15, Z], [.115, -.235, Z], [.18, -.295, Z], [.245, -.25, Z], [.258, -.13, Z]], .017, .6, .82); liga([HIS, [.02, -.17, Z], [.064, -.28, Z], [.05, -.34, Z], [-.03, -.325, Z], [-.15, -.25, Z], [-.215, -.16, Z]], .017, .6, .82);
  liga([[.115, -.235, Z], [.12, -.3, Z], [.16, -.36, Z]], .012, .7, .8); liga([[.245, -.25, Z], [.22, -.33, Z]], .012, .76, .84);
  const no = (em: readonly [number, number, number], r: number) => v.malha(bola(r, 8), { cor: '#ffcf5a', luz: .4, contorno: 1, borda: '#fff6d0', relevo: .4, grao: 3 }, { pai: rede, em }); const sa = no(no3(SA), .1), av = no(no3(AV), .075);
  return { rede, no: { sa, av }, mover: (t: number, forca: number) => {
    // O aperto do músculo vem um pouco depois da ordem: por isso a frente de luz anda adiantada no compasso.
    const u = ((t / CICLO + .1) % 1 + 1) % 1; corre.value = u < .1 ? u * 3 : u < .22 ? .3 + (u - .1) * 1.83 : .52 + (u - .22) * 2.4; acende.value = forca; const s = Math.exp(-(((u - .03) / .05) ** 2)), a = Math.exp(-(((u - .2) / .06) ** 2)); sa.scale.setScalar(1 + s * .5 * forca); av.scale.setScalar(1 + a * .4 * forca);
    (sa.material as THREE.ShaderMaterial).uniforms.luz.value = .3 + s * 2.4 * forca; (av.material as THREE.ShaderMaterial).uniforms.luz.value = .3 + a * 1.8 * forca; rede.visible = forca > .01;
  } };
}

/** Camada de parede em tubo, com uma janela aberta na frente. Cinco faces separadas, para as quinas do corte ficarem vivas. */
export function camadaAberta(a: number, b: number, janela: number, de: number, ate: number) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], topo = (an: number) => ate + Math.sin(an * 3 + a * 9) * .06;
  const face = (n: number, m: number, p: (u: number, w: number) => readonly [number, number, number], vira: boolean) => { const o = pos.length / 3; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { pos.push(...p(i / n, j / m)); uv.push(i / n, j / m); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const q = o + j * (n + 1) + i, c = q + n + 1; if (vira) idx.push(q, c, q + 1, q + 1, c, c + 1); else idx.push(q, q + 1, c, q + 1, c + 1, c); } };
  const an = (u: number) => janela + u * (Math.PI * 2 - janela * 2), em = (r: number, x: number, w: number) => [Math.sin(x) * r, mistura(de, topo(x), w), Math.cos(x) * r] as const;
  face(60, 60, (u, w) => em(b, an(u), w), false); face(60, 60, (u, w) => em(a, an(u), w), true); face(60, 2, (u, w) => em(mistura(b, a, w), an(u), 1), false); face(3, 60, (u, w) => em(mistura(a, b, u), an(0), w), false); face(3, 60, (u, w) => em(mistura(a, b, u), an(1), w), true);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/** Um músculo inteiro: ventre cheio, fascículos marcados no sentido do comprimento e tendão claro nas pontas. */
export function ventreMuscular(v: Vivo, p: Peca, raio: number, meio: number) {
  const n = 120, m = 110, g = new THREE.CylinderGeometry(1, 1, 1, n, m, true), q = g.attributes.position as THREE.BufferAttribute, k = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < q.count; i++) {
    const a = k.getX(i) * Math.PI * 2, y = k.getY(i) * 2 - 1, cheio = Math.pow(Math.max(0, 1 - y * y), 1.35), torce = a + y * .35, sulco = Math.pow(Math.abs(Math.sin(torce * 5.5 + Math.sin(torce * 2) * .9)), .55);
    const r = (.2 + cheio * raio) * (1 - .035 * (1 - sulco) * cheio); q.setXYZ(i, Math.cos(a) * r, y * meio, Math.sin(a) * r * .9);
  }
  g.computeVertexNormals();
  return v.malha(g, { cor: '#b23a34', contorno: .45, borda: '#ffab92', lustro: .55, relevo: .1, grao: 1.2, uniforms: { meio: { value: meio } }, cabeca: 'uniform float meio;',
    pinta: `float a = vUv.x * 6.2832 + (vUv.y - .5) * .7, y = abs(vP.y) / meio; vec3 c = vec3(cos(a), sin(a), vP.y * .012);
      float fio = texture(ruido, c * vec3(2.6, 2.6, 1.)).r, fino = texture(ruido, c * vec3(9., 9., 3.) + .4).g, faixa = pow(abs(sin(a * 5.5 + sin(a * 2.) * .9)), .5);
      cor = mix(vec3(.17, .012, .014), vec3(.62, .085, .06), smoothstep(.3, .72, fio * .6 + fino * .4)) * mix(.72, 1., faixa); cor = mix(cor, vec3(.74, .5, .42), smoothstep(.62, .74, fino) * .35);
      cor = mix(cor, vec3(.78, .66, .55) * (.7 + .5 * fino), smoothstep(.5, .86, y + (fio - .5) * .35));` }, p);
}
