// Roda no navegador: posa cada bicho, junta as malhas, reduz e devolve os quadros.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptSimplifier } from '/mo/meshopt_simplifier.js';

const X = new THREE.Vector3(1, 0, 0), volta = Math.PI * 2, sin = Math.sin, cos = Math.cos;
/** Gira o osso em torno do eixo lateral do mundo, sem mexer no resto da pose. */
function dobra(osso, ang, eixo = X) {
  osso.updateWorldMatrix(true, false);
  const m = osso.getWorldQuaternion(new THREE.Quaternion()), p = osso.parent.getWorldQuaternion(new THREE.Quaternion());
  osso.quaternion.copy(p.invert().multiply(new THREE.Quaternion().setFromAxisAngle(eixo, ang)).multiply(m)); osso.updateMatrixWorld(true);
}
const QUADROS = 8;
/** Passo de quadrúpede: cada pé fica 62% do ciclo no chão e só dobra quando está no ar. */
function passo(achar, pernas, o) {
  for (const [nomes, atras, fase] of pernas) {
    const f = (o.f + fase) % 1, chao = .62;
    const alcance = f < chao ? 1 - 2 * f / chao : -cos((f - chao) / (1 - chao) * Math.PI), ar = f < chao ? 0 : sin((f - chao) / (1 - chao) * Math.PI);
    const [a, b, c] = nomes.map(achar), s = o.sinal ?? 1;
    dobra(a, s * (-o.amp * alcance - (atras ? .12 : .28) * ar)); dobra(b, s * (atras ? .62 : .75) * ar * o.dobra); if (c) dobra(c, s * (atras ? -.35 : .55) * ar * o.dobra - s * (atras ? .0 : 0));
  }
}
/** Joaninha de sete pontos, montada aqui: o escaneamento achado tinha a casca dupla e a pintura não sobrevivia à redução. */
function montaJoaninha() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d'), g = c.createRadialGradient(256, 230, 30, 256, 256, 300); g.addColorStop(0, '#e8402a'); g.addColorStop(.6, '#cf2618'); g.addColorStop(1, '#7d120c'); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  c.fillStyle = '#16100f'; for (const [x, y, r] of [[256, 96, 42], [150, 190, 40], [362, 190, 40], [112, 330, 36], [400, 330, 36], [196, 372, 40], [316, 372, 40]]) { c.beginPath(); c.ellipse(x, y, r, r * 1.12, 0, 0, 7); c.fill(); }
  c.strokeStyle = '#3a0a08'; c.lineWidth = 4; c.beginPath(); c.moveTo(256, 60); c.lineTo(256, 512); c.stroke(); c.fillStyle = '#f0e8da'; for (const x of [212, 300]) { c.beginPath(); c.ellipse(x, 48, 20, 11, 0, 0, 7); c.fill(); }
  const mapa = new THREE.CanvasTexture(cv); mapa.flipY = false; const casca = new THREE.MeshStandardMaterial({ map: mapa, color: '#fff' }), preto = new THREE.MeshStandardMaterial({ color: '#1b1614' }), claro = new THREE.MeshStandardMaterial({ color: '#eee4d2' }), raiz = new THREE.Group();
  const por = (geo, mat, x, y, z, sx, sy, sz, pai = raiz) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); pai.add(m); return m; };
  // Élitros: domo com a foto vista de cima.
  const domo = new THREE.SphereGeometry(1, 48, 22, 0, Math.PI * 2, 0, Math.PI * .56), P = domo.attributes.position, U = domo.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, .5 + P.getX(i) * .49, .5 - P.getZ(i) * .49); por(domo, casca, 0, .17, -.06, .37, .34, .43);
  const bola = new THREE.SphereGeometry(1, 20, 14); por(bola, preto, 0, .165, -.05, .33, .07, .38); por(bola, preto, 0, .245, .34, .25, .14, .14); por(bola, preto, 0, .2, .455, .14, .1, .09);
  for (const s of [-1, 1]) { por(bola, claro, s * .175, .275, .385, .06, .055, .06); por(bola, claro, s * .06, .245, .505, .025, .02, .02); por(bola, preto, s * .115, .23, .49, .035, .04, .035); }
  const cano = (a, b, r, pai, r2 = r) => { const d = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, d.length(), 7), preto); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); pai.add(m); };
  const v = (x, y, z) => new THREE.Vector3(x, y, z), pernas = [];
  for (const s of [-1, 1]) { cano(v(s * .07, .23, .52), v(s * .13, .27, .6), .008, raiz); cano(v(s * .13, .27, .6), v(s * .18, .25, .64), .012, raiz, .016);
    [[.22, .55], [.02, .06], [-.2, -.5]].forEach(([z, abre], i) => { const p = new THREE.Group(); p.position.set(s * .2, .14, z); raiz.add(p); cano(v(0, 0, 0), v(s * .15, .06, abre * .16), .026, p, .02); cano(v(s * .15, .06, abre * .16), v(s * .25, -.09, abre * .3), .018, p, .012); cano(v(s * .25, -.09, abre * .3), v(s * .3, -.13, abre * .4), .011, p, .007); pernas.push([p, s, (i + (s > 0 ? 1 : 0)) % 2]); }); }
  // Trípode: três pés apoiam enquanto os outros três avançam.
  raiz.userData.anda = f => { for (const [p, s, k] of pernas) { const a = f < 0 ? 0 : (f + k * .5) % 1 * volta; p.rotation.set(0, f < 0 ? 0 : -s * .3 * cos(a), f < 0 ? 0 : s * .22 * Math.max(0, sin(a))); } raiz.updateMatrixWorld(true); };
  return raiz;
}
const E = {
  onca: { arq: 'onca', tris: 7000, longe: 1400, comp: 1, tira: ['dientes'], pose(g, mix, clips) {
    const L = (s, a) => s === 'f' ? [`Shoulder_${a}_`, `Elbow_${a}_`, `Wrist_${a}_`] : [`Hip_${a}_`, `Knee_${a}_`, `Ankle_${a}_`], P = [[L('t', 'L'), 1, 0], [L('f', 'L'), 0, .25], [L('t', 'R'), 1, .5], [L('f', 'R'), 0, .75]];
    const solta = () => { mix.stopAllAction(); const a = mix.clipAction(clips[0]); a.reset().play(); mix.setTime(0); };
    const anda = f => { solta(); passo(g, P, { f, amp: .36, dobra: 1 }); dobra(g('Neck_M_'), .1 + .04 * sin(f * volta * 2)); ['Tail0_M_', 'Tail8_M_', 'Tail10_M_'].forEach((n, i) => dobra(g(n), .12 * sin(f * volta + i), new THREE.Vector3(0, 1, 0))); };
    const espreita = f => { solta(); passo(g, P, { f, amp: .22, dobra: .8 }); };
    return { anda: [QUADROS, i => anda(i / QUADROS)], para: [2, i => { solta(); dobra(g('Neck_M_'), -.05 + .05 * i); dobra(g('Tail8_M_'), .3 * i, new THREE.Vector3(0, 1, 0)); }], espreita: [8, i => { solta(); passo(g, P, { f: i / 8, amp: .2, dobra: .7 }); for (const l of ['L', 'R']) { dobra(g(`Shoulder_${l}_`), .42); dobra(g(`Elbow_${l}_`), -.95); dobra(g(`Wrist_${l}_`), .55); dobra(g(`Hip_${l}_`), -.45); dobra(g(`Knee_${l}_`), .85); dobra(g(`Ankle_${l}_`), -.42); } dobra(g('Neck_M_'), .2); dobra(g('Head_M_'), -.22); }], come: [2, i => { solta(); dobra(g('Neck_M_'), .55); dobra(g('Neck1_M_'), .3 + .12 * i); }] };
  } },
  raposa: { arq: 'raposa', tris: 5200, longe: 1200, comp: 1, pose(g, mix, clips) {
    const em = u => { mix.stopAllAction(); const a = mix.clipAction(clips[0]); a.reset().play(); mix.setTime(clips[0].duration * u); };
    const L = (s, a) => s === 'f' ? [`Fox__${a}_UpperArm`, `Fox__${a}_Forearm`, `Fox__${a}_Hand`] : [`Fox__${a}_Thigh`, `Fox__${a}_Calf`, `Fox__${a}_HorseLink`], P = [[L('t', 'L'), 1, 0], [L('f', 'L'), 0, .5], [L('t', 'R'), 1, .5], [L('f', 'R'), 0, 0]];
    const cauda = a => ['Fox__Tail_', 'Fox__Tail1'].forEach(n => dobra(g(n), a));
    return { anda: [QUADROS, i => { em(.6); passo(g, P, { f: i / QUADROS, amp: .42, dobra: 1 }); cauda(.28 + .06 * sin(i / QUADROS * volta)); }], para: [2, i => em(.6 + .04 * i)], dorme: [2, i => em(.02 + .05 * i)], come: [2, i => { em(.6); dobra(g('Fox__Neck_'), .6); dobra(g('Fox__Neck1'), .35 + .12 * i); }] };
  } },
  capivara: { arq: 'capivara0', tris: 5600, longe: 2200, comp: 1, pose(g, mix) {
    const L = (t, a) => t === 'f' ? [`fore_leg_1${a}`, `fore_leg_2${a}`, `fore_leg_3${a}`] : [`rear_leg_1${a}`, `rear_leg_2${a}`, `rear_leg_3${a}`], P = [[L('t', 'L'), 1, 0], [L('f', 'L'), 0, .25], [L('t', 'R'), 1, .5], [L('f', 'R'), 0, .75]];
    const solta = () => { mix.stopAllAction(); g.volta(); };
    return { anda: [QUADROS, i => { solta(); passo(g, P, { f: i / QUADROS, amp: .34, dobra: .9 }); }], para: [2, i => { solta(); dobra(g('neck_1'), .06 * i); }], come: [4, i => { solta(); dobra(g('neck_1'), .42); dobra(g('neck_2'), .3); dobra(g('neck_3'), .22 + .05 * sin(i / 4 * volta)); dobra(g('head_0'), .1 * sin(i / 4 * volta * 2)); }] };
  } },
  coelho: { arq: 'coelho', tris: 2578, longe: 640, comp: 1, pose(g, mix, clips) {
    const em = u => { mix.stopAllAction(); const a = mix.clipAction(clips[0]); a.reset().play(); mix.setTime(clips[0].duration * u); }, senta = () => g.volta();
    return { anda: [8, i => em(i / 8 * .999)], para: [2, i => { mix.stopAllAction(); senta(); dobra(g('Ear_R'), .16 * i); }], come: [2, i => { mix.stopAllAction(); senta(); dobra(g('Neck_M'), .5); dobra(g('Head_M'), .2 + .14 * i); }] };
  } },
  garca: { arq: 'ave', tris: 5000, longe: 0, comp: 1, giro: Math.PI, pose(g, mix, clips) {
    const em = u => { mix.stopAllAction(); const a = mix.clipAction(clips[0]); a.reset().play(); mix.setTime(clips[0].duration * u); };
    return { anda: [8, i => em(i / 8 * (window.CICLO_DA_GARCA ?? .5))] };
  } },
  sapo: { arq: 'sapo', escaneado: true, tris: 5200, longe: 1500, comp: 1, semBase: true, pose: () => ({ para: [1, () => {}] }) },
  joaninha: { monta: montaJoaninha, tris: 9000, longe: 1300, pose: (g, _m, _c, raiz) => ({ anda: [6, i => raiz.userData.anda(i / 6)], para: [1, () => raiz.userData.anda(-1)] }) },
  pulgao: { arq: 'pulgao', tris: 2600, longe: 1300, comp: 1, giro: Math.PI, liso: true, pose: () => ({ para: [1, () => {}] }) },
};

async function assa(nome) {
  const e = E[nome], glb = e.monta ? { scene: e.monta(), animations: [] } : await new GLTFLoader().loadAsync(`/gl/${e.arq}.glb`), raiz = glb.scene, mix = new THREE.AnimationMixer(raiz); raiz.updateMatrixWorld(true);
  const malhas = []; raiz.traverse(o => { if (o.isMesh && !(e.tira ?? []).includes(o.material.name)) malhas.push(o); });
  const ossos = []; raiz.traverse(o => ossos.push(o));
  const achar = n => { const q = n.replace(/[ .]/g, ''), o = ossos.find(x => x.name.replace(/[ .]/g, '').startsWith(q)); if (!o) throw new Error(`${nome}: osso ${n}; há ${ossos.map(x => x.name).slice(0, 60).join(' ')}`); return o; };
  achar.osso = malhas.find(m => m.isSkinnedMesh);
  // A pose guardada pelo esqueleto ignora os nós de cima; a de carregamento é a que está de pé.
  const nasceu = ossos.map(o => [o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]); achar.volta = () => { for (const [o, a, b, c] of nasceu) { o.position.copy(a); o.quaternion.copy(b); o.scale.copy(c); } raiz.updateMatrixWorld(true); };
  // Um só pano: cada material vira um pedaço do atlas.
  const mats = [...new Set(malhas.map(m => m.material))], lado = 1024, cv = document.createElement('canvas'); cv.width = cv.height = lado; const c2 = cv.getContext('2d'); const caixa = new Map();
  mats.forEach((m, i) => { const im = m.map?.image, n = mats.length, r = n === 1 || (i === 0 && nome !== 'raposa') ? [0, 0, lado, n === 1 ? lado : lado - 32] : nome === 'raposa' ? [i * lado / 2, 0, lado / 2, lado] : [(i - 1) * 32, lado - 32, 32, 32]; c2.fillStyle = '#' + (m.color ?? new THREE.Color('#888')).getHexString(); c2.fillRect(...r); if (im) { c2.globalCompositeOperation = 'source-over'; c2.drawImage(im, ...r); } caixa.set(m, [r, !!im, m.map]); });
  const pos0 = [], uv = [], idx = [], origem = []; let base = 0;
  for (const m of malhas) {
    const g = m.geometry, n = g.attributes.position.count, [r, foto, mapa] = caixa.get(m.material), u = g.attributes.uv;
    for (let i = 0; i < n; i++) { let a = .5, b = .5; if (foto && u) { a = u.getX(i); b = u.getY(i); a -= Math.floor(a === 1 ? 0 : a); b -= Math.floor(b === 1 ? 0 : b); } uv.push((r[0] + a * r[2]) / lado, (r[1] + b * r[3]) / lado); origem.push([m, i]); }
    const ix = g.index ? g.index.array : Array.from({ length: n }, (_, i) => i); for (const q of ix) idx.push(q + base); base += n;
  }
  const giro = new THREE.Matrix4().makeRotationY(Math.PI / 2 + (e.giro ?? 0)), v = new THREE.Vector3(), total = origem.length;
  // Frente do modelo é +z; no kit é +x.
  const medir = () => { raiz.updateMatrixWorld(true); malhas.forEach(m => m.isSkinnedMesh && m.skeleton.update()); const p = new Float32Array(total * 3); origem.forEach(([m, i], k) => { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld).applyMatrix4(giro); p.set([v.x, v.y, v.z], k * 3); }); return p; };
  const clipes = e.pose(achar, mix, glb.animations, raiz), quadros = [], mapa = {};
  for (const [n, [q, f]] of Object.entries(clipes)) { mapa[n] = [quadros.length, q]; for (let i = 0; i < q; i++) { f(i); quadros.push(medir()); } }
  // Solda por lugar e tela, para a redução e a normal suave enxergarem a pele contínua.
  let I = Uint32Array.from(idx); const P = quadros[0];
  if (e.semBase) { let lo = 1e9, hi = -1e9; for (let i = 1; i < P.length; i += 3) { lo = Math.min(lo, P[i]); hi = Math.max(hi, P[i]); } const corte = lo + (hi - lo) * (window.CORTE ?? .1), fica = []; for (let i = 0; i < I.length; i += 3) if (Math.max(P[I[i] * 3 + 1], P[I[i + 1] * 3 + 1], P[I[i + 2] * 3 + 1]) > corte) fica.push(I[i], I[i + 1], I[i + 2]); I = Uint32Array.from(fica); }
  const solda = (comUv) => { const m = new Map(), s = new Uint32Array(total); let d = 0; const lim = new THREE.Box3().setFromArray(P).getSize(v).length() / 60000; for (let i = 0; i < total; i++) { const k = `${Math.round(P[i * 3] / lim)},${Math.round(P[i * 3 + 1] / lim)},${Math.round(P[i * 3 + 2] / lim)}` + (comUv ? `,${Math.round(uv[i * 2] * 2048)},${Math.round(uv[i * 2 + 1] * 2048)}` : ''); if (!m.has(k)) m.set(k, i); s[i] = m.get(k); } return s; };
  const I0 = I.slice(); const S = solda(true), G = solda(false); I = I.map(i => (e.escaneado ? G : S)[i]);
  await MeshoptSimplifier.ready;
  const UV = Float32Array.from(uv);
  const reduz = alvo => { if (I.length / 3 <= alvo) return I; let [r] = e.escaneado ? MeshoptSimplifier.simplify(I, P, 3, alvo * 3, .2, ['Prune']) : MeshoptSimplifier.simplifyWithAttributes(I, P, 3, UV, 2, [.6, .6], null, alvo * 3, .08, ['Prune']); if (r.length > alvo * 3 * 1.25) [r] = MeshoptSimplifier.simplifySloppy(I, P, 3, null, alvo * 3, .1); return r; };
  // Tamanho pelo corpo na primeira pose; os pés de todo quadro ficam no chão.
  const lim = p => { const b = new THREE.Box3(), usado = I; for (const i of usado) { v.fromArray(p, i * 3); b.expandByPoint(v); } return b; };
  const b0 = lim(P), esc = 1 / (b0.max.x - b0.min.x), cx = (b0.max.x + b0.min.x) / 2, cz = (b0.max.z + b0.min.z) / 2, voa = nome === 'garca', y0 = b0.min.y;
  for (const q of quadros) { const y = voa ? y0 : lim(q).min.y; for (let i = 0; i < total; i++) { q[i * 3] = (q[i * 3] - cx) * esc; q[i * 3 + 1] = (q[i * 3 + 1] - y) * esc; q[i * 3 + 2] = (q[i * 3 + 2] - cz) * esc; } }
  const niveis = [e.tris, e.longe].filter(Boolean).map(alvo => {
    const r = reduz(alvo), novo = new Map(), lista = [], tri = Array.from(r, i => { if (!novo.has(i)) { novo.set(i, lista.length); lista.push(i); } return novo.get(i); });
    const pos = [], nor = [];
    for (const q of quadros) {
      // A normal sai da malha original (todas as faces), somada por lugar: a costura da textura não aparece.
      const N = new Float32Array(total * 3), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
      for (let i = 0; i < I.length; i += 3) { a.fromArray(q, I[i] * 3); b.fromArray(q, I[i + 1] * 3); c.fromArray(q, I[i + 2] * 3); b.sub(a); c.sub(a); b.cross(c); for (let k = 0; k < 3; k++) { const j = G[I[i + k]] * 3; N[j] += b.x; N[j + 1] += b.y; N[j + 2] += b.z; } }
      for (const i of lista) { pos.push(q[i * 3], q[i * 3 + 1], q[i * 3 + 2]); v.fromArray(N, G[i] * 3).normalize(); nor.push(v.x, v.y, v.z); }
    }
    return { v: lista.length, tri, uv: lista.flatMap(i => [UV[i * 2], UV[i * 2 + 1]]), pos, nor };
  });
  if (e.escaneado) repinta(niveis, quadros[0], UV, I0, c2, lado, mats.find(m => m.map).map.image, caixa.get(mats.find(m => m.map))[0], mats.length > 1 && nome === 'sapo');
  const b1 = lim(quadros[0]);
  return { nome, clipes: mapa, quadros: quadros.length, niveis, foto: cv.toDataURL('image/png'), alto: b1.max.y, credito: glb.parser?.json.asset.extras };
}
/**
 * Bicho escaneado vem com a textura em milhares de retalhos: qualquer redução
 * cruza um retalho com outro e a pele vira ruído. Aqui cada triângulo novo
 * ganha a própria cela no pano, pintada com o ponto mais próximo do original.
 */
function repinta(niveis, P, UV, I, c2, lado, foto, r) {
  // Lê a foto no tamanho original: encolhida, um retalho vaza no outro.
  const cvF = document.createElement('canvas'), W = cvF.width = foto.width, H = cvF.height = foto.height, cF = cvF.getContext('2d', { willReadFrequently: true }); cF.drawImage(foto, 0, 0);
  const im = cF.getImageData(0, 0, W, H).data, passo = .014, grade = new Map(), ch = (x, y, z) => ((x + 200) * 400 + y + 200) * 400 + z + 200;
  const V = i => new THREE.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), cel = v => Math.floor(v / passo), lista = [];
  for (let t = 0; t < I.length; t += 3) { const q = [I[t], I[t + 1], I[t + 2]], f = [0, 1, 2].map(k => [cel(Math.min(...q.map(i => P[i * 3 + k]))), cel(Math.max(...q.map(i => P[i * 3 + k])))]); lista.push(q); for (let x = f[0][0]; x <= f[0][1]; x++) for (let y = f[1][0]; y <= f[1][1]; y++) for (let z = f[2][0]; z <= f[2][1]; z++) { const k = ch(x, y, z); (grade.get(k) ?? grade.set(k, []).get(k)).push(lista.length - 1); } }
  const T = new THREE.Triangle(), aqui = new THREE.Vector3(), p1 = new THREE.Vector3(), bar = new THREE.Vector3();
  const nT = new THREE.Vector3();
  /** Casca dupla: o ponto sai um pouco para fora, e só vale face virada para o mesmo lado. */
  const cor = (x, y, z, n0) => {
    aqui.set(x, y, z).addScaledVector(n0, .006); let m = 1e9, u = 0, v = 0; const a = cel(x), b = cel(y), c = cel(z);
    for (let raio = 0; raio < 7 && m === 1e9; raio++) for (let i = -raio; i <= raio; i++) for (let j = -raio; j <= raio; j++) for (let k = -raio; k <= raio; k++) for (const n of grade.get(ch(a + i, b + j, c + k)) ?? []) { const q = lista[n]; T.a.fromArray(P, q[0] * 3); T.b.fromArray(P, q[1] * 3); T.c.fromArray(P, q[2] * 3); T.getNormal(nT); if (nT.dot(n0) < .35) continue; T.closestPointToPoint(aqui, p1); const d = p1.distanceToSquared(aqui); if (d < m && T.getBarycoord(p1, bar)) { m = d; u = UV[q[0] * 2] * bar.x + UV[q[1] * 2] * bar.y + UV[q[2] * 2] * bar.z; v = UV[q[0] * 2 + 1] * bar.x + UV[q[1] * 2 + 1] * bar.y + UV[q[2] * 2 + 1] * bar.z; } }
    const o = (Math.max(0, Math.min(H - 1, Math.floor((v * lado - r[1]) / r[3] * H))) * W + Math.max(0, Math.min(W - 1, Math.floor((u * lado - r[0]) / r[2] * W)))) * 4; return [im[o], im[o + 1], im[o + 2]];
  };
  const novo = c2.createImageData(lado, lado), faixa = [[0, 768], [768, 256]];
  niveis.forEach((g, n) => {
    const t = g.tri.length / 3, [y0, alt] = faixa[n], cela = Math.floor(Math.sqrt(lado * alt / Math.ceil(t / 2))), col = Math.floor(lado / cela), pos = [], nor = [], uv = [], tri = [];
    if (Math.ceil(t / 2 / col) * cela > alt) throw new Error('pano pequeno');
    for (let i = 0; i < t; i++) {
      const par = i >> 1, X = (par % col) * cela, Y = y0 + Math.floor(par / col) * cela, outro = i % 2, v = [0, 1, 2].map(k => g.tri[i * 3 + k]), q = v.map(k => g.pos.slice(k * 3, k * 3 + 3)), L = cela - 3.5, n0 = new THREE.Vector3().subVectors(new THREE.Vector3(...q[1]), new THREE.Vector3(...q[0])).cross(new THREE.Vector3().subVectors(new THREE.Vector3(...q[2]), new THREE.Vector3(...q[0]))).normalize();
      for (let y = 0; y < cela; y++) for (let x = 0; x < cela; x++) { if ((x + y < cela) === !!outro) continue; const a = outro ? (cela - 1.5 - x) / L : (x - 1) / L, b = outro ? (cela - 1.5 - y) / L : (y - 1) / L, A = Math.max(0, Math.min(1, a)), B = Math.max(0, Math.min(1 - A, b)), C = 1 - A - B, p = [0, 1, 2].map(k => q[0][k] * C + q[1][k] * A + q[2][k] * B), o = ((Y + y) * lado + X + x) * 4; novo.data.set([...cor(...p, n0), 255], o); }
      [[0, 0], [1, 0], [0, 1]].forEach(([a, b], k) => { uv.push((X + (outro ? cela - 1.5 - a * L : 1 + a * L) + .5) / lado, (Y + (outro ? cela - 1.5 - b * L : 1 + b * L) + .5) / lado); pos.push(...q[k]); nor.push(...g.nor.slice(v[k] * 3, v[k] * 3 + 3)); tri.push(i * 3 + k); });
    }
    Object.assign(g, { v: t * 3, tri, pos, nor, uv });
  });
  c2.putImageData(novo, 0, 0);
}
window.assa = assa; window.THREE = THREE; window.nomes = Object.keys(E);

/** Folha de conferência com o resultado já reduzido. */
window.mostra = async (r, nivel, w = 300, h = 220) => {
  const g = r.niveis[nivel], rd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); rd.setSize(w * r.quadros, h); document.body.append(rd.domElement); rd.setScissorTest(true); rd.domElement.style.display = 'block';
  const t = await new THREE.TextureLoader().loadAsync(r.foto); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace;
  for (let k = 0; k < r.quadros; k++) {
    const s = new THREE.Scene(); s.background = new THREE.Color('#dde0dd'); s.add(new THREE.HemisphereLight('#fff', '#776', 2)); const d = new THREE.DirectionalLight('#fff', 2.6); d.position.set(2, 4, 3); s.add(d);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(g.pos.slice(k * g.v * 3, (k + 1) * g.v * 3), 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.nor.slice(k * g.v * 3, (k + 1) * g.v * 3), 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(g.uv, 2)); geo.setIndex(g.tri);
    s.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: .8, side: 2 }))); const ch = new THREE.GridHelper(2, 10, '#999', '#bbb'); s.add(ch);
    const cam = new THREE.PerspectiveCamera(Math.max(24, 24 * h / w * 1.25), w / h, .1, 20); cam.position.set(.7, .7, 3); cam.lookAt(0, .33, 0); rd.setViewport(k * w, 0, w, h); rd.setScissor(k * w, 0, w, h); rd.render(s, cam);
  }
};
