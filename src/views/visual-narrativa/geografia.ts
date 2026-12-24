import * as THREE from 'three';
import { KitBase, TINTA, grau, type Trio } from './kit';
import mundo from './mundo.json';

/**
 * Peças que só a Geografia pede: globo com os continentes de verdade, bloco de
 * terreno em corte, correntes de ar e de água, gráficos de população e as obras
 * da matriz energética. Ficam fora do `kit.ts` porque nenhuma outra matéria as usa.
 */
const LARGURA = 2048, ALTURA = 1024;
export interface PinturaDaTerra {
  /** Paralelos e meridianos notáveis. */ linhas?: 'todas' | 'paralelos' | 'meridianos' | 'fusos' | 'zonas';
  /** Faixas de latitude tingidas: [sul, norte, cor]. */ faixas?: readonly (readonly [number, number, string])[];
  destaque?: readonly { paises: readonly string[]; cor: string }[];
  terra?: string; mar?: string; nuvens?: boolean;
  /** Desenho livre em graus, por cima dos continentes: placas, correntes. */ tracos?: readonly { pontos: readonly (readonly [number, number])[]; cor: string; esp?: number }[];
}
const pinturas = new Map<string, HTMLCanvasElement>();
const aneis = Object.entries(mundo as Record<string, number[][]>).map(([nome, lista]) => [nome, lista.map(anel => {
  let volta = 0; const p: [number, number][] = [];
  for (let i = 0; i < anel.length; i += 2) { if (i) { const s = anel[i] - anel[i - 2]; if (s > 180) volta -= 360; else if (s < -180) volta += 360; } p.push([anel[i] + volta, anel[i + 1]]); }
  return p;
})] as const);

/** Cor da terra pela latitude: gelo, mata boreal, campo, deserto, mata equatorial. Tendência geral, não mapa de bioma. */
const POR_LATITUDE = [[90, '#f4f6f6'], [74, '#e4e9e6'], [66, '#93a086'], [54, '#64824f'], [42, '#8b9a5a'], [30, '#cdb27c'], [20, '#c9ae74'], [10, '#7f9a4f'], [0, '#4d8446'], [-12, '#6f934c'], [-24, '#b3a566'], [-34, '#8b9a5a'], [-50, '#6f8a5c'], [-64, '#eef2f3'], [-90, '#f8fafa']] as const;

function pintar(o: PinturaDaTerra): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const chave = JSON.stringify(o), pronta = pinturas.get(chave); if (pronta) return pronta;
  const cv = document.createElement('canvas'); cv.width = LARGURA; cv.height = ALTURA; const g = cv.getContext('2d'); if (!g) return null;
  const X = (lon: number) => (lon + 180) / 360 * LARGURA, Y = (lat: number) => (90 - lat) / 180 * ALTURA;
  const mar = g.createLinearGradient(0, 0, 0, ALTURA); const m = o.mar ?? '#2f6f94';
  mar.addColorStop(0, '#a9c6d2'); mar.addColorStop(.12, '#4f86a4'); mar.addColorStop(.5, m); mar.addColorStop(.86, '#3b7492'); mar.addColorStop(1, '#a9c6d2'); g.fillStyle = mar; g.fillRect(0, 0, LARGURA, ALTURA);
  const solo = g.createLinearGradient(0, 0, 0, ALTURA); for (const [lat, c] of POR_LATITUDE) solo.addColorStop((90 - lat) / 180, c);
  const caminho = (lista: readonly (readonly (readonly [number, number])[])[]) => { g.beginPath(); for (const p of lista) for (const d of [-360, 0, 360]) { p.forEach(([a, b], i) => i ? g.lineTo(X(a + d), Y(b)) : g.moveTo(X(a + d), Y(b))); g.closePath(); } };
  const cores = new Map<string, string>(); for (const d of o.destaque ?? []) for (const p of d.paises) { if (!(p in mundo)) throw new Error(`País fora do mapa: ${p}`); cores.set(p, d.cor); }
  // Plataforma rasa em volta da costa: sem ela o continente parecia recorte de papel.
  g.lineJoin = 'round'; for (const [larg, cor] of [[16, '#5fa0b355'], [7, '#8cc3c966']] as const) { g.strokeStyle = cor; g.lineWidth = larg; for (const [, l] of aneis) { caminho(l); g.stroke(); } }
  for (const [nome, l] of aneis) { caminho(l); const c = cores.get(nome) ?? o.terra ?? (nome === 'Greenland' ? '#eef3f4' : solo); g.fillStyle = c; g.fill(); g.strokeStyle = c; g.lineWidth = 1.4; g.stroke(); }
  if (cores.size) { g.strokeStyle = '#2b2118aa'; g.lineWidth = 1.4; for (const [nome, l] of aneis) if (cores.has(nome)) { caminho(l); g.stroke(); } }
  // Grão de relevo, repetível, só para a cor não ficar chapada.
  let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 5200; i++) { const y = r() * ALTURA, l = 3 + r() * 16; g.fillStyle = r() > .5 ? '#ffffff0d' : '#1d2a180f'; g.beginPath(); g.ellipse(r() * LARGURA, y, l / Math.max(.25, Math.sin(y / ALTURA * Math.PI)), l * .5, r() * 3, 0, 7); g.fill(); }
  // Nuvens pintadas: em volume, na escala do globo, liam como discos soltos.
  if (o.nuvens) {
    // Carimbo macio: `filter: blur` refazia a folha inteira a cada pincelada (27 s sem placa de vídeo) e o Safari o ignora.
    const floco = document.createElement('canvas'); floco.width = floco.height = 64; const l = floco.getContext('2d')!, m = l.createRadialGradient(32, 32, 0, 32, 32, 32);
    m.addColorStop(0, 'rgba(255,255,255,1)'); m.addColorStop(.45, 'rgba(255,255,255,.55)'); m.addColorStop(1, 'rgba(255,255,255,0)'); l.fillStyle = m; l.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 74; i++) {
      const lat = [0, 4, -4, 48, 55, -48, -56, 42, -42][i % 9] + (r() - .5) * 16, x0 = r() * LARGURA, comp = 60 + r() * 190, sobe = (r() - .5) * 46;
      for (let j = 0; j < 16; j++) { const u = j / 15, w = 34 + r() * 60, h = 16 + r() * 22; g.globalAlpha = .16 + r() * .3; g.drawImage(floco, (x0 + u * comp) % LARGURA - w / 2, Y(lat) + Math.sin(u * 3) * sobe + (r() - .5) * 16 - h / 2, w, h); }
    }
    g.globalAlpha = 1;
  }
  for (const [a, b, c] of o.faixas ?? []) { g.globalAlpha = .5; g.fillStyle = c; g.fillRect(0, Y(b), LARGURA, Y(a) - Y(b)); g.globalAlpha = 1; }
  const paralelo = (lat: number, c: string, e: number, traco: number[] = []) => { g.strokeStyle = c; g.lineWidth = e; g.setLineDash(traco); g.beginPath(); g.moveTo(0, Y(lat)); g.lineTo(LARGURA, Y(lat)); g.stroke(); g.setLineDash([]); };
  const meridiano = (lon: number, c: string, e: number) => { g.strokeStyle = c; g.lineWidth = e; g.beginPath(); g.moveTo(X(lon), 0); g.lineTo(X(lon), ALTURA); g.stroke(); };
  const q = o.linhas;
  if (q === 'todas' || q === 'paralelos') for (let l = -75; l <= 75; l += 15) paralelo(l, '#ffffff88', 2.4);
  if (q === 'todas' || q === 'meridianos') for (let l = -180; l < 180; l += 15) meridiano(l, '#ffffff88', 2.4);
  if (q === 'fusos') for (let l = -180, i = 0; l < 180; l += 15, i++) { if (i % 2) { g.fillStyle = '#ffffff2e'; g.fillRect(X(l - 7.5), 0, LARGURA / 24, ALTURA); } meridiano(l - 7.5, '#ffffff99', 2); }
  if (q === 'todas' || q === 'paralelos' || q === 'zonas') paralelo(0, '#ff6f4d', 6);
  if (q === 'zonas') for (const l of [23.5, -23.5, 66.5, -66.5]) paralelo(l, '#ffd766', 5, [26, 14]);
  if (q === 'todas' || q === 'meridianos' || q === 'fusos') meridiano(0, '#ff6f4d', 6);
  for (const t of o.tracos ?? []) { g.strokeStyle = t.cor; g.lineWidth = t.esp ?? 6; g.lineCap = 'round'; for (const d of [-360, 0, 360]) { g.beginPath(); t.pontos.forEach(([a, b], i) => i ? g.lineTo(X(a + d), Y(b)) : g.moveTo(X(a + d), Y(b))); g.stroke(); } }
  pinturas.set(chave, cv); return cv;
}

/** Terra iluminada de um lado só: a noite cai na outra metade, com as luzes do ar na borda. */
const materialDaTerra = (map: THREE.Texture | null) => new THREE.ShaderMaterial({
  uniforms: { mapa: { value: map }, tem: { value: map ? 1 : 0 }, sol: { value: new THREE.Vector3(1, .3, .6).normalize() }, noite: { value: .1 } },
  vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform sampler2D mapa; uniform float tem; uniform vec3 sol; uniform float noite; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
    void main(){ vec3 n = normalize(vN); vec3 c = mix(vec3(.12, .3, .42), texture2D(mapa, vUv).rgb, tem); float d = dot(n, sol);
      float luz = smoothstep(-.1, .3, d) * (.35 + .75 * max(d, 0.)); vec3 r = c * (luz * vec3(1.18, 1.12, 1.02) + noite * vec3(.55, .7, 1.1));
      float mar = tem * smoothstep(.0, .12, c.b - c.r); r += mar * pow(max(dot(reflect(-sol, n), vV), 0.), 30.) * .22;
      float b = pow(1. - max(dot(n, vV), 0.), 3.); r += vec3(.3, .58, .95) * b * (.25 + .9 * smoothstep(-.25, .5, d));
      gl_FragColor = vec4(r, 1.);
      #include <colorspace_fragment>
    }`,
});

type Projecao = 'mercator' | 'equivalente' | 'azimutal' | 'gomos' | 'simples';
/** Planisfério desenhado na projeção pedida, a partir das mesmas costas do globo. Os círculos têm todos o mesmo tamanho na Terra: onde crescem ou achatam, é a projeção que deforma. */
function planificar(proj: Projecao, o: { circulos?: boolean; centro?: readonly [number, number]; destaque?: readonly { paises: readonly string[]; cor: string }[] }): { cv: HTMLCanvasElement | null; prop: number } {
  const S = Math.sin, C = Math.cos, [l0, f0] = [(o.centro?.[0] ?? -46) * grau, (o.centro?.[1] ?? -23) * grau], merc = (f: number) => Math.log(Math.tan(Math.PI / 4 + Math.max(-80, Math.min(80, f)) * grau / 2)), M = merc(80);
  const prop = proj === 'mercator' ? Math.PI / M : proj === 'equivalente' ? Math.PI / 2 : proj === 'azimutal' ? 1 : 2;
  if (typeof document === 'undefined') return { cv: null, prop };
  const W = 1400, H = Math.round(W / prop), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); if (!g) return { cv: null, prop };
  const P = (lon: number, lat: number, gomo = 0): [number, number] => {
    if (proj === 'mercator') return [(lon + 180) / 360 * W, (1 - merc(lat) / M) / 2 * H];
    if (proj === 'equivalente') return [(lon + 180) / 360 * W, (1 - S(lat * grau)) / 2 * H];
    if (proj === 'gomos') return [(gomo + (lon - gomo) * C(lat * grau) + 180) / 360 * W, (90 - lat) / 180 * H];
    if (proj === 'simples') return [(lon + 180) / 360 * W, (90 - lat) / 180 * H];
    const f = lat * grau, d = lon * grau - l0, c = Math.acos(Math.max(-1, Math.min(1, S(f0) * S(f) + C(f0) * C(f) * C(d)))), k = c < 1e-4 ? 1 : c / Math.max(1e-4, S(c)), e = W / 2 * .98 / Math.PI;
    return [W / 2 + k * C(f) * S(d) * e, H / 2 - k * (C(f0) * S(f) - S(f0) * C(f) * C(d)) * e];
  };
  const cores = new Map<string, string>(); for (const d of o.destaque ?? []) for (const p of d.paises) cores.set(p, d.cor);
  const desenha = (gomo: number) => {
    g.lineWidth = 1.6; g.strokeStyle = '#ffffff77';
    for (let l = -180; l <= 180; l += 30) { g.beginPath(); for (let f = -88; f <= 88; f += 4) { const [x, y] = P(l, f, gomo); if (f > -88) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
    for (let f = -60; f <= 60; f += 30) { g.beginPath(); for (let l = -180; l <= 180; l += 4) { const [x, y] = P(l, f, gomo); if (l > -180) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
    for (const [nome, lista] of aneis) { g.fillStyle = cores.get(nome) ?? (nome === 'Antarctica' || nome === 'Greenland' ? '#f1f4f2' : '#d2bb85'); g.strokeStyle = '#6b5636'; g.lineWidth = .8; for (const anel of lista) for (const d of proj === 'azimutal' ? [0] : [-360, 0, 360]) { g.beginPath(); anel.forEach(([a, b], i) => { const [x, y] = P(a + d, b, gomo); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fill(); g.stroke(); } }
    if (o.circulos) { g.fillStyle = '#c9412c88'; g.strokeStyle = '#8c2318'; g.lineWidth = 2; for (let f = -60; f <= 60; f += 30) for (let l = -150; l <= 150; l += 60) { g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = 7 * grau, lat = Math.asin(S(f * grau) * C(r) + C(f * grau) * S(r) * C(a)), lon = l * grau + Math.atan2(S(a) * S(r) * C(f * grau), C(r) - S(f * grau) * S(lat)); const [x, y] = P(lon / grau, lat / grau, gomo); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.fill(); g.stroke(); } }
  };
  if (proj === 'gomos') { g.fillStyle = '#f4ecda'; g.fillRect(0, 0, W, H); for (let q = -165; q < 180; q += 30) { g.save(); g.beginPath(); for (let f = -90; f <= 90; f += 3) { const [x, y] = P(q - 15, f, q); if (f > -90) g.lineTo(x, y); else g.moveTo(x, y); } for (let f = 90; f >= -90; f -= 3) { const [x, y] = P(q + 15, f, q); g.lineTo(x, y); } g.closePath(); g.clip(); g.fillStyle = '#4f8ba3'; g.fillRect(0, 0, W, H); desenha(q); g.restore(); } }
  else { if (proj === 'azimutal') { g.fillStyle = '#f4ecda'; g.fillRect(0, 0, W, H); g.beginPath(); g.arc(W / 2, H / 2, W / 2 * .98, 0, 7); g.clip(); } g.fillStyle = '#4f8ba3'; g.fillRect(0, 0, W, H); desenha(0); if (proj === 'azimutal') { g.strokeStyle = '#c9412c'; g.lineWidth = 5; for (const k of [.25, .5, .75]) { g.beginPath(); g.arc(W / 2, H / 2, W / 2 * .98 * k, 0, 7); g.stroke(); } g.fillStyle = '#c9412c'; g.beginPath(); g.arc(W / 2, H / 2, 13, 0, 7); g.fill(); } }
  return { cv, prop };
}

/** Clarão em volta do Sol: some do centro para a borda, sem casca visível. */
const coroa = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: 'varying float vF; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vF = max(dot(normalize(mat3(modelMatrix) * normal), normalize(cameraPosition - w.xyz)), 0.); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: 'varying float vF; void main(){ gl_FragColor = vec4(vec3(1., .62, .24) * pow(vF, 5.) * .95, 1.); }' });

/** Pedaço de esfera que conserva a foto no lugar: a do three.js espreme o mapa inteiro no pedaço. */
function casca(r: number, f0 = 0, fl = Math.PI * 2, t0 = 0, tl = Math.PI) {
  const g = new THREE.SphereGeometry(r, 72, 48, f0, fl, t0, tl), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (f0 + uv.getX(i) * fl) / (Math.PI * 2), 1 - (t0 + (1 - uv.getY(i)) * tl) / Math.PI);
  return g;
}

export class KitGeo extends KitBase {
  /** Ponto na superfície de um globo de raio `r` sem giro, para pôr alfinetes dentro dele. */
  naTerra(lon: number, lat: number, r: number): Trio { const f = (lon + 180) * grau, t = (90 - lat) * grau; return [-Math.cos(f) * Math.sin(t) * r, Math.cos(t) * r, Math.sin(f) * Math.sin(t) * r]; }
  /**
   * Globo com os continentes. `frente` é a longitude virada para quem olha;
   * `vel` gira de oeste para leste. `sol` é um ponto da cena: sem ele, a luz
   * vem do lado e a Terra inteira fica legível. `dentro` desenha preso ao globo.
   */
  terra([x, y, z]: Trio, r: number, o: PinturaDaTerra & { frente?: number; vel?: number; eixo?: number; sol?: Trio; noite?: number; haste?: boolean; corteDe?: number; dentro?: () => void } = {}) {
    const { frente = -40, vel = 0, eixo = 0, sol, noite, haste, corteDe, dentro, ...pintura } = o, cv = pintar(pintura);
    const tx = cv ? new THREE.CanvasTexture(cv) : null; if (tx) { tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.wrapS = THREE.RepeatWrapping; }
    const mat = materialDaTerra(tx); if (noite !== undefined) mat.uniforms.noite.value = noite;
    const aqui = new THREE.Vector3(), chao = new THREE.Vector3(), cascas = corteDe === undefined ? [casca(r)] : [casca(r, corteDe, Math.PI * 1.5, 0, Math.PI / 2), casca(r, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)];
    return this.vivo(() => {
      this.vivo(() => {
        for (const c of cascas) this.pai.add(new THREE.Mesh(c, mat)); dentro?.();
        if (haste) { this.viga('#e8d9a8', [0, -r * 1.35, 0], [0, -r, 0], r * .015, 8); this.viga('#e8d9a8', [0, r, 0], [0, r * 1.35, 0], r * .015, 8); }
      }, (g, t) => { g.rotation.y = -(frente + 90) * grau + t * vel; });
    }, g => {
      g.position.set(x, y, z); g.rotation.z = -eixo * grau;
      if (sol) { g.getWorldPosition(aqui); this.raiz.getWorldPosition(chao); mat.uniforms.sol.value.set(sol[0], sol[1], sol[2]).sub(aqui.sub(chao)).normalize(); }
      else mat.uniforms.sol.value.set(.45, .4, .8).normalize();
    });
  }
  /** Globo de mesa: os mesmos continentes da Terra, em suporte torneado. */
  globo([x, y, z]: Trio, r = 1, vel = .25) {
    this.com('madeira', () => { this.cilindro(TINTA.madeira, [x, y, z], r * .52, r * .07, r * .46, 32); this.cilindro(TINTA.madeira, [x, y + r * .07, z], r * .2, r * .1, r * .08, 24); this.cilindro(TINTA.madeira, [x, y + r * .17, z], r * .07, r * .16, r * .07, 18); });
    this.com('metal', () => this.anel(TINTA.ouro, [x, y + r * 1.4, z], r * 1.08, r * .03, [0, 0, .4]));
    this.terra([x, y + r * 1.4, z], r, { vel, eixo: 23 }); return this;
  }
  /** Sol de desenho: disco que brilha e coroa difusa. */
  estrela([x, y, z]: Trio, r: number, c = '#ffd873') {
    this.por(new THREE.SphereGeometry(r, 40, 28), c, [x, y, z], [0, 0, 0], [1, 1, 1], this.luminoso);
    this.vivo(() => this.pai.add(new THREE.Mesh(new THREE.SphereGeometry(r * 2.5, 40, 28), coroa())), (g, t) => { g.position.set(x, y, z); g.scale.setScalar(1 + Math.sin(t * 1.1) * .025); });
    this.foco = { em: [x, y, z], forca: 30, cor: '#ffd9a0' }; return this;
  }
  /** Linha de pontos em volta: órbita, paralelo solto, raio de alcance. */
  orbita([x, y, z]: Trio, rx: number, rz: number, c = '#f0dcae', n = 96) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; this.luzinha(c, [x + Math.cos(a) * rx, y, z + Math.sin(a) * rz], .022); } return this; }
  /** Seta parada, com haste e ponta. */
  seta(c: string, a: Trio, b: Trio, r = .06) {
    const va = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(va), l = d.length(), n = d.clone().normalize(), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)), base = va.clone().addScaledVector(n, l - r * 4.4), meio = va.clone().addScaledVector(n, l - r * 2.2);
    this.viga(c, a, [base.x, base.y, base.z], r, 10); return this.por(new THREE.ConeGeometry(r * 2.3, r * 4.4, 16), c, [meio.x, meio.y, meio.z], [q.x, q.y, q.z]);
  }
  /** Corrente em movimento (vento, mar, mercadoria): setas que percorrem o caminho sem parar. */
  fluxo(c: string, pontos: readonly Trio[], o: { n?: number; r?: number; laco?: number; brilho?: boolean } = {}) {
    const n = o.n ?? 5, r = o.r ?? .1, laco = o.laco ?? 6, curva = new THREE.CatmullRomCurve3(pontos.map(p => new THREE.Vector3(...p))), a = new THREE.Vector3(), d = new THREE.Vector3(), cima = new THREE.Vector3(0, 1, 0);
    const passos = 14; for (let i = 0; i < passos; i++) { const p = curva.getPoint(i / passos), q = curva.getPoint((i + .62) / passos); this.por(new THREE.CylinderGeometry(r * .16, r * .16, p.distanceTo(q), 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(cima, q.clone().sub(p).normalize())), c, [(p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2]); }
    for (let i = 0; i < n; i++) this.vivo(() => this.por(new THREE.ConeGeometry(r, r * 2.6, 14), c, [0, 0, 0], [0, 0, 0], [1, 1, 1], o.brilho ? this.luminoso : this.solido), (g, t) => {
      const u = (((t / laco + i / n) % 1) + 1) % 1; curva.getPoint(u, a); curva.getTangent(u, d); g.position.copy(a); g.quaternion.setFromUnitVectors(cima, d.normalize()); g.scale.setScalar(Math.max(.01, Math.min(1, u * 8, (1 - u) * 8)));
    });
    return this;
  }
  /** Nuvem de massa, com chuva ou neve caindo dela. */
  nuvem([x, y, z]: Trio, esc = 1, o: { cor?: string; chuva?: boolean; neve?: boolean; vai?: number } = {}) {
    const c = o.cor ?? (o.chuva ? '#aeb8c2' : '#f6f9fb');
    // Só fumo, em três camadas: base escura e larga, corpo, topo claro. O miolo de bolas lisas que havia aqui parecia balão.
    const base = '#' + new THREE.Color(c).multiplyScalar(o.chuva ? .34 : .6).getHexString(), topo = '#' + new THREE.Color(c).lerp(new THREE.Color('#ffffff'), .5).getHexString();
    this.vivo(() => { for (let i = 0; i < 34; i++) {
      const u = this.sorte(-1, 1), cheio = Math.sqrt(1 - u * u * .85), camada = i < 11 ? 0 : i < 24 ? 1 : 2, r = [.4, .46, .34][camada] * (.45 + .55 * cheio) * esc * this.sorte(.8, 1.2);
      this.bafo([base, c, topo][camada], [u * 1.15 * esc, [-.1, .12, .36][camada] * cheio * esc + this.sorte(-.06, .1) * esc, this.sorte(-.4, .4) * esc], r, false, this.sorte());
    } }, (g, t) => { g.position.set(x + Math.sin(t * .13 + x) * (o.vai ?? .2), y, z); });
    if (o.chuva || o.neve) this.vivo(() => { for (let k = 0; k < 2; k++) for (let i = 0; i < 34; i++) { const p: Trio = [this.sorte(-1, 1) * esc, -this.sorte(0, 1) * y - k * y + y, this.sorte(-.42, .42) * esc]; if (o.neve) this.luzinha('#ffffff', p, .022); else this.por(new THREE.BoxGeometry(.012, .16, .012), '#9fc6e2', p, [0, 0, 0], [1, 1, 1], this.luminoso); } }, (g, t) => { g.position.set(x, -((t * (o.neve ? .5 : 1.9)) % y), z); });
    return this;
  }
  /**
   * Bloco de terreno em corte: relevo em cima, camadas à mostra dos lados. É o
   * desenho-chave da geografia física, porque liga o que se vê ao que está embaixo.
   * `alto(x, z)` é a altura do chão; cada camada vai do seu topo até o da próxima.
   */
  corte([x0, y0, z0]: Trio, w: number, d: number, alto: (x: number, z: number) => number, camadas: readonly { cor: string; topo?: (x: number, z: number) => number; feito?: 'rocha' | 'terra' | 'areia' | 'liso' }[], o: { cor?: (x: number, y: number, z: number, c: THREE.Color) => void; topo?: string; feito?: 'relva' | 'areia' | 'terra' | 'neve' | 'rocha' | 'liso'; n?: number } = {}) {
    const n = o.n ?? 48, m = Math.max(6, Math.round(n * d / w)), g = new THREE.PlaneGeometry(w, d, n, m); g.rotateX(-Math.PI / 2);
    const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) a.setY(i, alto(a.getX(i), a.getZ(i))); g.deleteAttribute('normal'); g.computeVertexNormals();
    const lugar = this.topo.clone().multiply(new THREE.Matrix4().makeTranslation(x0, y0, z0)), volta = lugar.clone().invert(), v = new THREE.Vector3(), pinta = o.cor;
    const de = this.com.bind(this); de(o.feito ?? 'relva', () => {
      if (pinta) this.pintada(g, lugar, o.topo ?? '#7f9a55', (px, py, pz, c) => { v.set(px, py, pz).applyMatrix4(volta); pinta(v.x, v.y, v.z, c); });
      else this.pintada(g, lugar, o.topo ?? '#7f9a55');
    });
    const topoDe = (i: number) => (px: number, pz: number) => { let y = alto(px, pz); for (let j = 1; j <= i && j < camadas.length; j++) y = Math.min(y, camadas[j].topo!(px, pz)); return i >= camadas.length ? 0 : Math.max(0, y); };
    camadas.forEach((c, i) => {
      const cima = topoDe(i), baixo = topoDe(i + 1), pos: number[] = [];
      const lado = (p: (u: number) => [number, number], k: number) => { for (let j = 0; j < k; j++) { const [ax, az] = p(j / k), [bx, bz] = p((j + 1) / k), at = cima(ax, az), bt = cima(bx, bz), ab = baixo(ax, az), bb = baixo(bx, bz); if (at - ab < .002 && bt - bb < .002) continue; pos.push(ax, ab, az, bx, bb, bz, bx, bt, bz, ax, ab, az, bx, bt, bz, ax, at, az); } };
      lado(u => [-w / 2 + u * w, d / 2], n); lado(u => [w / 2 - u * w, -d / 2], n); lado(u => [w / 2, d / 2 - u * d], m); lado(u => [-w / 2, -d / 2 + u * d], m);
      if (!pos.length) return; const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); f.computeVertexNormals();
      this.com(c.feito ?? 'rocha', () => this.por(f, c.cor, [x0, y0, z0]));
    });
    return this;
  }
  private pintada(g: THREE.BufferGeometry, m: THREE.Matrix4, c: string, tinge?: (x: number, y: number, z: number, c: THREE.Color) => void) { this.solido.add(g, m, c, 0, null, tinge, this.feitoAtual); return this; }
  /** Rio, estrada ou duto que acompanha o relevo: fita sobre os pontos. */
  fita(c: string, pontos: readonly Trio[], larg: number, o: { brilho?: boolean; esp?: number } = {}) {
    const curva = new THREE.CatmullRomCurve3(pontos.map(p => new THREE.Vector3(...p))), n = pontos.length * 9, pos: number[] = [], idx: number[] = [], a = new THREE.Vector3(), t = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { curva.getPoint(i / n, a); curva.getTangent(i / n, t); const l = Math.hypot(t.x, t.z) || 1, px = -t.z / l * larg / 2, pz = t.x / l * larg / 2; pos.push(a.x - px, a.y, a.z - pz, a.x + px, a.y, a.z + pz); if (i < n) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return this.por(g, c, [0, o.esp ?? .01, 0], [0, 0, 0], [1, 1, 1], o.brilho ? this.luminoso : this.solido);
  }

  // ---- População e gráficos
  /** Pirâmide etária deitada em camadas: homens à esquerda, mulheres à direita, jovens embaixo. */
  piramideEtaria([x, y, z]: Trio, meias: readonly number[], o: { cores?: readonly [string, string]; alto?: number; de?: number; esc?: number } = {}) {
    const h = o.alto ?? .3, e = o.esc ?? 1, [a, b] = o.cores ?? ['#3f7f9a', '#c9743e'];
    return this.em([x, y, z], () => { this.bloco('#4a3a2c', [0, 0, 0], [.05, meias.length * h + .1, .3]); meias.forEach((m, i) => { const de = (o.de ?? 0) + i * .04; for (const s of [-1, 1]) this.vivo(() => this.bloco(s < 0 ? a : b, [s * (m * e / 2 + .03), 0, 0], [m * e, h * .84, .3]), (g, _t, p) => { g.position.y = i * h + .04; g.scale.x = Math.max(.001, Math.min(1, Math.max(0, (p - de) / .3))); }); }); });
  }
  /** Climograma: colunas de chuva com a linha de temperatura por cima. Valores de 0 a 1. */
  climograma([x, y, z]: Trio, chuva: readonly number[], calor: readonly number[], o: { w?: number; h?: number; rot?: number } = {}) {
    const w = o.w ?? 2.4, h = o.h ?? 1.5, q = w / chuva.length;
    return this.em([x, y, z], () => {
      this.com('madeira', () => { this.bloco('#6b4a30', [0, 0, -.08], [w + .3, h + .3, .06]); }); this.bloco('#f6efdf', [0, .1, -.04], [w + .12, h + .1, .02]);
      chuva.forEach((v, i) => this.bloco('#4a86ad', [-w / 2 + q * (i + .5), .14, 0], [q * .66, Math.max(.02, v * h * .9), .05]));
      calor.forEach((v, i) => { const p: Trio = [-w / 2 + q * (i + .5), .14 + v * h * .9, .06]; this.esfera('#c9412c', p, .045); if (i) this.viga('#c9412c', [-w / 2 + q * (i - .5), .14 + calor[i - 1] * h * .9, .06], p, .02); });
    }, o.rot ?? 0);
  }

  // ---- Energia, transporte e produção
  eolica([x, y, z]: Trio, h = 3, vel = 1.2) {
    this.cilindro('#eef0ee', [x, y, z], h * .026, h, h * .014, 14); this.com('liso', () => this.esfera('#eef0ee', [x, y + h, z], h * .035, [1, 1, 1.7]));
    return this.girar(() => { for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3; this.viga('#f6f7f5', [0, 0, 0], [Math.sin(a) * h * .42, Math.cos(a) * h * .42, 0], h * .018, 6, h * .006); } this.esfera('#d9dcd9', [0, 0, 0], h * .025); }, [x, y + h, z + h * .07], -vel, 'z');
  }
  painel([x, y, z]: Trio, esc = 1, rot = 0) { return this.em([x, y, z], () => { this.cilindro('#8a9197', [0, 0, 0], .025, .3); this.bloco('#c9ced0', [0, .3, 0], [1.06, .03, .66], [.5, 0, 0]); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) this.bloco('#1f3f6e', [-.39 + i * .26, .325 + (j ? -.06 : .08), (j ? .14 : -.14)], [.23, .012, .26], [.5, 0, 0]); }, rot, esc); }
  torreAlta([x, y, z]: Trio, h = 3, rot = 0) {
    return this.em([x, y, z], () => this.com('metal', () => { const c = '#8b9296', l = h * .13; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) this.viga(c, [a * l, 0, b * l], [a * l * .2, h, b * l * .2], .018); for (let i = 0; i < 6; i++) { const u = i / 6, v = (i + 1) / 6, p = l * (1 - .8 * u), q = l * (1 - .8 * v); for (const s of [-1, 1]) { this.viga(c, [-p, h * u, s * p], [q, h * v, s * q], .01); this.viga(c, [p, h * u, s * p], [-q, h * v, s * q], .01); } } for (const f of [.72, .86, 1]) { this.viga(c, [0, h * f, -h * .2], [0, h * f, h * .2], .02); for (const s of [-1, 1]) this.cilindro('#4a5054', [0, h * f - .12, s * h * .19], .02, .12); } }), rot);
  }
  /** Usina térmica ou nuclear: torre de resfriamento com vapor. */
  resfriamento([x, y, z]: Trio, esc = 1) { this.em([x, y, z], () => { const g = new THREE.LatheGeometry(Array.from({ length: 15 }, (_, i) => { const u = i / 14; return new THREE.Vector2(.62 + .55 * (u - .72) ** 2 * 1.9 - .02, u * 2.1); }), 36); this.por(g, '#d8d6cf', [0, 0, 0]); this.cilindro('#5b6064', [0, 1.98, 0], .6, .03, .6, 30); }, 0, esc); return this.fumaca([x, y + 2.05 * esc, z], '#f2f4f5', esc, 5); }
  /** Barragem com a água represada atrás e o jato na frente. */
  represa([x, y, z]: Trio, w = 6, h = 1.8) {
    return this.em([x, y, z], () => { this.bloco('#c9c2b4', [0, 0, 0], [w, h, .5]); this.bloco('#b9b2a3', [0, 0, .4], [w, h * .45, .5], [0, 0, 0]); this.bloco('#dbd5c8', [0, h, 0], [w + .1, .1, .62]); for (let i = 0; i < 5; i++) { const px = (i - 2) * w / 5.6; this.bloco('#aaa294', [px - w * .06, 0, .6], [.1, h * .92, .35]); this.bloco('#aaa294', [px + w * .06, 0, .6], [.1, h * .92, .35]); this.vivo(() => this.com('vidro', () => { for (let k = 0; k < 9; k++) { const q = (k - 4) / 9; this.bloco(['#a9c4cc', '#c6d9dd', '#8fb2bd'][(k * 2 + i) % 3], [q * w * .1, 0, this.sorte(-.03, .03)], [w * .0135, h * this.sorte(.68, .74), .07], [-.18, 0, 0]); } }), (g, t) => { g.position.set(px, .02, .72 + Math.sin(t * 5 + i) * .015); }); this.bafo('#dfe9ec', [px, .16, .98], w * .075, false, i * .21); this.bafo('#dfe9ec', [px + .1, .08, 1.15], w * .06, false, i * .37); } this.agua([0, h * .84, -2.6], w, 4.8, false); });
  }
  plataforma([x, y, z]: Trio, esc = 1) {
    return this.em([x, y, z], () => { for (const [a, b] of [[-.8, -.6], [.8, -.6], [.8, .6], [-.8, .6]] as const) this.cilindro('#c9722e', [a, -1.2, b], .11, 2.3); this.bloco('#5b6064', [0, 1, 0], [2.2, .16, 1.7]); this.bloco('#d9b43a', [0, 1.16, 0], [2.24, .04, 1.74]); this.bloco('#e4e2da', [-.6, 1.2, .1], [.7, .6, .9]); for (let i = 0; i < 3; i++) this.bloco('#5b7f94', [-.6, 1.32 + i * .16, .56], [.6, .07, .02]); this.com('metal', () => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) this.viga('#a8433a', [.45 + a * .28, 1.2, b * .28], [.45 + a * .06, 3, b * .06], .025); for (let i = 0; i < 5; i++) { const p = .28 - i * .044, q = p - .044, h0 = 1.2 + i * .36; for (const s of [-1, 1]) { this.viga('#a8433a', [.45 - p, h0, s * p], [.45 + q, h0 + .36, s * q], .014); this.viga('#a8433a', [.45 + p, h0, s * p], [.45 - q, h0 + .36, s * q], .014); } } this.viga('#5b6064', [1, 1.2, -.5], [1.7, 2.1, -.7], .03); }); this.cilindro('#8a9197', [.45, -1.2, 0], .05, 2.4); this.fogo([1.7, 2.1, -.7], .28, false); }, 0, esc);
  }
  /** Porta-contêineres, com a proa em +x como os outros barcos. */
  conteineiro(esc = 1, cores: readonly string[] = ['#a8433a', '#3f6c94', '#c98a2e', '#5b8a5c', '#d8d4c8']) {
    return this.em([0, 0, 0], () => { this.chapa('#2f4a63', [[-2, 0], [1.75, 0], [2.2, .5], [-2.05, .5]], [0, -.08, 0], 0, .9); this.chapa('#8f3a30', [[-1.98, 0], [1.74, 0], [1.8, .1], [-1.99, .1]], [0, -.1, 0], 0, .92); this.bloco('#e8e4da', [-1.7, .42, 0], [.4, .95, .7]); this.bloco('#5b7f94', [-1.49, 1.12, 0], [.02, .12, .6]); this.cilindro('#c9722e', [-1.85, 1.3, 0], .08, .28); for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < (i === 6 ? 1 : 2 + (i + j) % 2); k++) this.bloco(cores[(i * 3 + j * 2 + k) % cores.length], [-1.2 + i * .43, .42 + k * .19, (j - 1) * .27], [.4, .18, .25]); }, 0, esc);
  }
  conteineres([x, y, z]: Trio, cx: number, cz: number, alto = 3, rot = 0) { const c = ['#a8433a', '#3f6c94', '#c98a2e', '#5b8a5c', '#d8d4c8']; return this.em([x, y, z], () => { for (let i = 0; i < cx; i++) for (let j = 0; j < cz; j++) for (let k = 0; k < Math.max(1, alto - (i * 2 + j) % 3); k++) this.bloco(c[(i + j * 2 + k * 3) % 5], [(i - (cx - 1) / 2) * 1.02, k * .4, (j - (cz - 1) / 2) * .5], [.96, .38, .42]); }, rot); }
  trator(c = '#3f8a4a', esc = 1) {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => {
        this.casco(c, [[.0, .32, .62, .15, .13], [.2, .3, .61, .15, .13], [.5, .29, .55, .14, .12], [.6, .31, .5, .12, .1]], .42); for (const s of [-1, 1]) { const p: [number, number][] = []; for (let i = 0; i <= 8; i++) { const a = .25 + i / 8 * 2.5; p.push([-.26 + Math.cos(a) * .325, .27 + Math.sin(a) * .325]); } for (let i = 0; i < 8; i++) { const [a, b] = [p[i], p[i + 1]]; this.bloco(c, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .009, s * .32], [.118, .018, .17], [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]); } }
        this.casco(c, [[-.52, .96, .98, .2, .17], [-.46, .955, 1.01, .25, .22], [.02, .955, 1.01, .25, .22], [.08, .96, .98, .2, .17]], .4);
      });
      this.com('metal', () => {
        this.bloco('#2f3234', [.1, .2, 0], [.95, .13, .16]); this.bloco('#232627', [.602, .33, 0], [.012, .15, .19]); for (let i = 0; i < 5; i++) this.bloco('#5a5f62', [.61, .345 + i * .026, 0], [.008, .008, .18]);
        this.cilindro('#2a2c2e', [.36, .56, .07], .018, .34, .018, 12); this.cilindro('#3a3d3f', [.36, .66, .07], .03, .14, .03, 12); this.viga('#2f3234', [.42, .15, -.24], [.42, .15, .24], .022, 8); this.viga('#2f3234', [-.26, .27, -.34], [-.26, .27, .34], .04, 10);
        for (const s of [-1, 1]) { this.viga('#2a2c2e', [-.46, .5, s * .21], [-.44, .97, s * .2], .014, 8); this.viga('#2a2c2e', [.0, .5, s * .2], [.03, .97, s * .2], .014, 8); this.bloco('#3a3d3f', [.04, .22, s * .24], [.16, .015, .12]); this.bloco('#3a3d3f', [.04, .33, s * .22], [.12, .015, .09]); for (let i = 0; i < 5; i++) this.bloco('#26292a', [.32 + i * .035, .4, s * .137], [.014, .1, .008]); this.bloco('#e9e4d4', [.28, .52, s * .134], [.4, .025, .008]); }
        this.anel('#2a2c2e', [-.1, .64, 0], .075, .009, [0, Math.PI / 2, 0]); this.viga('#2a2c2e', [0, .56, 0], [-.1, .64, 0], .01, 6); this.viga('#4a4f50', [-.5, .24, 0], [-.72, .2, 0], .018, 8);
      });
      this.com('vidro', () => { for (const s of [-1, 1]) { this.esfera('#e8ecec', [.6, .47, s * .07], .024, [.5, 1, 1], 2); this.esfera('#e8ecec', [.07, .94, s * .16], .02, [.6, 1, 1], 1); } }); this.com('pano', () => { this.bloco('#26292a', [-.28, .5, 0], [.2, .05, .22]); this.bloco('#26292a', [-.38, .55, 0], [.04, .18, .22], [0, 0, .15]); });
      for (const s of [-1, 1]) { this.pneu([-.26, .27, s * .32], .27, .15, '#e3b83a'); this.pneu([.42, .15, s * .24], .15, .09, '#e3b83a'); }
    }, 0, esc);
  }
  colheitadeira(c = '#c9562c', esc = 1) {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => {
        this.casco(c, [[-.78, .4, .72, .24, .22], [-.7, .3, .84, .31, .29], [-.2, .26, .88, .33, .31], [.2, .26, .84, .33, .3], [.34, .32, .7, .3, .27]], .35); this.casco(c, [[-.6, .86, .98, .28, .33], [-.2, .86, 1, .28, .34], [.12, .86, .98, .27, .32]], .3);
        this.casco(c, [[.24, 1.2, 1.24, .24, .2], [.36, 1.2, 1.28, .3, .26], [.62, 1.2, 1.28, .3, .26], [.74, 1.2, 1.24, .26, .22]], .4); this.casco(c, [[.5, .2, .5, .16, .16], [.9, .1, .26, .2, .2]], .3);
        this.viga(c, [-.4, .92, .26], [-.62, 1.12, 1.05], .055, 14); this.bloco(c, [.98, .1, 0], [.1, .34, 1.84]); for (const s of [-1, 1]) this.leme2(c, s * .92);
      });
      this.com('vidro', () => { this.casco('#2a3a42', [[.3, .74, 1.2, .24, .26], [.42, .74, 1.2, .27, .28], [.66, .76, 1.2, .27, .28], [.76, .84, 1.2, .24, .25]], .3); });
      this.com('metal', () => { for (const s of [-1, 1]) { for (const x of [.3, .74]) this.viga('#3a3d3f', [x, .74, s * .26], [x, 1.22, s * .27], .013, 6); this.viga('#5a5f62', [.36, .3, s * .36], [.52, .76, s * .4], .01, 6); this.viga('#5a5f62', [.48, .3, s * .36], [.62, .76, s * .4], .01, 6); for (let i = 0; i < 4; i++) this.bloco('#5a5f62', [.41 + i * .035, .36 + i * .1, s * .38], [.1, .012, .06]); for (let i = 0; i < 5; i++) this.bloco('#2f3234', [-.55, .5 + i * .05, s * .318], [.26, .02, .012]); this.bloco('#e9e4d4', [-.02, .56, s * .33], [.42, .05, .006]); } this.cilindro('#2f3234', [-.5, .98, -.14], .024, .26, .024, 10); for (let i = 0; i < 24; i++) this.viga('#8d9496', [1.02, .12, -.88 + i * .0765], [1.2, .11, -.88 + i * .0765], .016, 6, .003); });
      this.vivo(() => { this.com('metal', () => { for (const s of [-.88, -.3, .3, .88]) this.anel('#b98a22', [0, 0, s], .2, .012, [0, 0, 0]); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; this.viga('#d9ab33', [Math.cos(a) * .2, Math.sin(a) * .2, -.9], [Math.cos(a) * .2, Math.sin(a) * .2, .9], .012, 6); for (let k = 0; k < 15; k++) this.viga('#6f7476', [Math.cos(a) * .2, Math.sin(a) * .2, -.86 + k * .123], [Math.cos(a) * .27, Math.sin(a) * .27, -.86 + k * .123], .004, 4); } this.viga('#6f7476', [0, 0, -.94], [0, 0, .94], .02, 8); }); }, (g, t) => { g.position.set(1.12, .36, 0); g.rotation.z = -t * 3; });
      for (const s of [-1, 1]) { this.pneu([.3, .3, s * .42], .3, .2, '#d9ab33'); this.pneu([-.58, .19, s * .34], .19, .12, '#d9ab33'); }
    }, 0, esc);
  }
  private leme2(c: string, z: number) { return this.casco2(c, [[.94, .08], [1.3, .1], [1.34, .16], [1.02, .46], [.94, .44]], z); }
  private casco2(c: string, pts: readonly (readonly [number, number])[], z: number) { const f = new THREE.Shape(); pts.forEach(([a, b], i) => i ? f.lineTo(a, b) : f.moveTo(a, b)); const g = new THREE.ExtrudeGeometry(f, { depth: .03, bevelEnabled: false }); return this.por(g, c, [0, 0, z - .015]); }
  /** Pneu de máquina agrícola: garras em V, que é o que o distingue do pneu de carro. */
  private pneu([x, y, z]: Trio, r: number, l: number, aro: string) {
    this.roda([x, y, z], r * .95, l, aro); const s = Math.sign(z) || 1;
    this.com('liso', () => { for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; for (const q of [-1, 1]) this.bloco('#201f1e', [x + Math.cos(a) * r * .985 + Math.sin(a) * .012, y + Math.sin(a) * r * .985 - .012, z - s * l * .02 + q * l * .25], [r * .07, .024, l * .56], [0, q * .5, a]); } }); return this;
  }
  /** Cone vulcânico com cratera; ativo, solta lava e cinza. */
  /** Onda que quebra: parede d'água com crista curva. Bolas azuis em fila não liam como onda. */
  onda([x, y, z]: Trio, larg: number, h: number, c = '#3f7f96') {
    this.vivo(() => {
      const f = new THREE.Shape(); f.moveTo(-1.9, 0); f.bezierCurveTo(-1, .05, -.55, .5, -.2, .92); f.bezierCurveTo(0, 1.08, .32, 1.04, .42, .78); f.bezierCurveTo(.25, .9, .08, .82, .06, .55); f.bezierCurveTo(.05, .25, .3, .05, .7, 0); f.lineTo(-1.9, 0);
      const g = new THREE.ExtrudeGeometry(f, { depth: larg, bevelEnabled: false, steps: 28, curveSegments: 18 }), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const u = p.getZ(i) / larg, alto = .72 + .28 * Math.sin(u * 7 + 1) * Math.sin(u * 3.1); p.setXYZ(i, p.getX(i) * h + Math.sin(u * 9) * .12, p.getY(i) * h * alto, p.getZ(i) - larg / 2); } g.computeVertexNormals();
      this.com('vidro', () => this.por(g, c, [0, 0, 0], [0, -Math.PI / 2, 0]));
      for (let i = 0; i < 22; i++) { const u = (i + .5) / 22, alto = .72 + .28 * Math.sin(u * 7 + 1) * Math.sin(u * 3.1); this.bafo('#eef5f6', [-(u - .5) * larg, h * alto * .96, .3 * h + this.sorte(-.08, .08)], h * this.sorte(.13, .22), false, this.sorte()); if (i % 2) this.bafo('#e2edef', [-(u - .5) * larg, .08, .75 * h], h * .2, false, this.sorte()); }
    }, (g, t) => g.position.set(x, y + Math.sin(t * 1.1) * .06, z + Math.sin(t * .7) * .1));
    return this;
  }
  vulcao([x, y, z]: Trio, r = 2, h = 2.6, ativo = true) {
    const g = new THREE.LatheGeometry([[r, 0], [r * .72, h * .2], [r * .46, h * .5], [r * .26, h * .82], [r * .19, h], [r * .13, h * .97], [r * .04, h * .84], [0, h * .82]].map(([a, b]) => new THREE.Vector2(a, b)), 40), p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + .09 * Math.sin(a * 7 + p.getY(i) * 1.3) * (1 - p.getY(i) / h); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.deleteAttribute('normal'); g.computeVertexNormals();
    this.com('rocha', () => this.por(g, '#6b5a50', [x, y, z])); if (!ativo) return this;
    this.luzinha('#ff7a2c', [x, y + h * .87, z], r * .12, [1, .3, 1]); for (const [a, l] of [[1.3, .62], [2.1, .4], [.5, .34]] as const) { const pt = Array.from({ length: 6 }, (_, i): Trio => { const u = i / 5 * l, q = r * (.2 + .8 * u ** 1.3) + .03; return [x + Math.cos(a + Math.sin(i) * .08) * q, y + h * (1 - Math.min(1, ((q - r * .19) / (r * .81)) ** .62)) + .06, z + Math.sin(a + Math.sin(i) * .08) * q]; }); for (let i = 0; i < 5; i++) this.por(new THREE.CylinderGeometry(.06, .07, new THREE.Vector3(...pt[i]).distanceTo(new THREE.Vector3(...pt[i + 1])) + .05, 7).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...pt[i + 1]).sub(new THREE.Vector3(...pt[i])).normalize())), '#ff6a24', [(pt[i][0] + pt[i + 1][0]) / 2, (pt[i][1] + pt[i + 1][1]) / 2, (pt[i][2] + pt[i + 1][2]) / 2], [0, 0, 0], [1, 1, 1], this.luminoso); }
    this.foco ??= { em: [x, y + h + .3, z], forca: 14, cor: '#ff7a3a' }; return this.fumaca([x, y + h, z], '#5b5450', r * .8, 6);
  }
  iceberg([x, y, z]: Trio, r = 1) { return this.em([x, y, z], () => this.com('neve', () => { this.por(new THREE.IcosahedronGeometry(r, 1), '#eaf4f8', [0, 0, 0], [this.sorte(0, 3), this.sorte(0, 3), 0], [1.3, .75, 1]); this.por(new THREE.IcosahedronGeometry(r * .6, 0), '#d9ecf4', [r * .5, r * .3, 0], [.4, 1, 0], [.8, 1.2, .7]); })); }
  /** Prédio baixo de favela ou periferia, empilhado encosta acima. */
  morroOcupado([x, z]: readonly [number, number], fileiras = 4, cols = 6) { const c = ['#c4704a', '#d8a06a', '#a8c4b8', '#e0c98a', '#b9826a', '#cfc4b0']; return this.em([x, 0, z], () => { for (let i = 0; i < fileiras; i++) { this.com('terra', () => this.bloco('#8a6f4e', [0, 0, -i * .8], [cols * .9 + .4, i * .55 + .02, .82])); for (let j = 0; j < cols; j++) { const px = (j - (cols - 1) / 2) * .88 + this.sorte(-.1, .1), h = this.sorte(.55, .95), k = c[Math.floor(this.sorte(0, 5.99))]; this.em([px, i * .55, -i * .8], () => { this.com(this.sorte() > .45 ? 'tijolo' : 'reboco', () => this.bloco(k, [0, 0, 0], [.78, h, .66])); this.bloco('#8f8a80', [0, h, 0], [.84, .05, .72]); this.bloco('#3a2c22', [-.18, 0, .335], [.16, .36, .02]); this.bloco('#5b7f8c', [.17, .24, .335], [.2, .18, .02]); if (this.sorte() > .5) this.cilindro('#3f6c94', [.2, h + .05, -.1], .13, .2); }); } } }); }
  carroEletrico(c = '#e4e6e4', esc = 1) { return this.carro(c, esc * 1.05); }

  /** Quadro com o mundo numa projeção. `w` é a largura; a altura sai da projeção. */
  planisferio([x, y, z]: Trio, w: number, proj: Projecao, o: { circulos?: boolean; centro?: readonly [number, number]; rot?: number; inclinar?: number; destaque?: readonly { paises: readonly string[]; cor: string }[] } = {}) {
    const { cv, prop } = planificar(proj, o), h = w / prop;
    return this.em([x, y, z], () => this.vivo(() => {
      this.com('madeira', () => this.bloco('#6b4a30', [0, -.07, -.05], [w + .14, h + .14, .06])); this.bloco('#f4ecda', [0, 0, -.02], [w, h, .02]);
      if (cv) { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .9 })); m.position.set(0, h / 2, .004); m.receiveShadow = true; this.pai.add(m); }
      if (y > .1) for (const s of [-1, 1]) this.viga('#7a5232', [s * w * .36, -.07, -.06], [s * w * .42, -y, -.5], .035, 8);
    }, g => { g.rotation.x = -(o.inclinar ?? 0); }), o.rot ?? 0);
  }
  /** Relógio de parede com a hora pedida. */
  relogio([x, y, z]: Trio, r: number, hora: number, o: { rot?: number; cor?: string } = {}) {
    return this.em([x, y, z], () => { const d: Trio = [Math.PI / 2, 0, 0]; this.cilindro(o.cor ?? '#4a3a2c', [0, -.05, -.03], r * 1.1, .1, r * 1.1, 36, d); this.cilindro('#f8f3e6', [0, -.05, .01], r, .1, r, 36, d); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; this.bloco('#2b2118', [Math.sin(a) * r * .84, Math.cos(a) * r * .84 - r * .03, .065], [r * .05, r * (i % 3 ? .07 : .13), .01], [0, 0, -a]); } const m = (a: number, l: number, e: number, c: string) => this.viga(c, [0, 0, .08], [Math.sin(a) * l, Math.cos(a) * l, .08], e, 6); m(hora / 12 * Math.PI * 2, r * .5, r * .035, '#2b2118'); m(hora % 1 * Math.PI * 2, r * .76, r * .022, '#a8332c'); this.esfera('#2b2118', [0, 0, .08], r * .06); }, o.rot ?? 0);
  }
  /** Gomo de casca aberto na mesa: fuso plano com as pontas finas. */
  gomoDeCasca(l = .52, w = .12) { const f = new THREE.Shape(); f.moveTo(0, -l / 2); f.quadraticCurveTo(w, 0, 0, l / 2); f.quadraticCurveTo(-w, 0, 0, -l / 2); return new THREE.ExtrudeGeometry(f, { depth: .015, bevelEnabled: false, curveSegments: 10 }).rotateX(-Math.PI / 2); }
  /** Contorno de países em pé, em projeção equivalente local: dois recortes com o mesmo `porUnidade` têm áreas comparáveis. */
  silhueta(paises: readonly string[], c: string, [x, y, z]: Trio, porUnidade: number, rot = 0) {
    const lista = aneis.filter(([n]) => paises.includes(n)).flatMap(([, l]) => l), todos = lista.flat(), lat0 = (Math.min(...todos.map(p => p[1])) + Math.max(...todos.map(p => p[1]))) / 2 * grau, lon0 = (Math.min(...todos.map(p => p[0])) + Math.max(...todos.map(p => p[0]))) / 2, R = 1 / grau / porUnidade;
    // Azimutal de Lambert no centro do recorte: conserva área, que é o que se compara aqui.
    const P = (a: number, b: number) => { const f = b * grau, d = (a - lon0) * grau, k = Math.sqrt(2 / Math.max(.02, 1 + Math.sin(lat0) * Math.sin(f) + Math.cos(lat0) * Math.cos(f) * Math.cos(d))); return new THREE.Vector2(R * k * Math.cos(f) * Math.sin(d), R * k * (Math.cos(lat0) * Math.sin(f) - Math.sin(lat0) * Math.cos(f) * Math.cos(d))); };
    const base = Math.min(...lista.flatMap(l => l.map(([a, b]) => P(a, b).y)));
    return this.em([x, y, z], () => { for (const l of lista) if (l.length > 3) this.por(new THREE.ExtrudeGeometry(new THREE.Shape(l.map(([a, b]) => P(a, b))), { depth: .1, bevelEnabled: false }), c, [0, -base, 0]); this.viga('#7a5232', [0, -y, 0], [0, .1, 0], .035, 8); }, rot);
  }
  // ---- Plantas e bichos do Brasil
  /** Araucária: tronco limpo e copa em taça, no alto. */
  araucaria([x, y, z]: Trio, h = 2.3) { return this.em([x, y, z], () => { this.com('casca', () => this.cilindro('#5a4636', [0, 0, 0], .05 * h, h, .03 * h, 9)); for (const [q, r, n] of [[.8, .3, 8], [.95, .34, 9]] as const) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + q * 5, d = r * h; this.viga('#4f5a3a', [0, h * q, 0], [Math.cos(a) * d, h * (q + .06), Math.sin(a) * d], .012 * h, 5); this.copa('#41633c', [Math.cos(a) * d * .82, h * (q + .06), Math.sin(a) * d * .82], .1 * h, [1.15, .62, 1.15]); } }); }
  /** Árvore de galhos à mostra: seca de estiagem, queimada, ou torta de Cerrado quando leva copa. */
  arvoreSeca([x, y, z]: Trio, e = 1, o: { copa?: string; cor?: string } = {}) { return this.em([x, y, z], () => { const c = o.cor ?? '#5a4030', t = this.sorte(-.16, .16) * e; this.com('casca', () => { this.viga(c, [0, 0, 0], [t, .42 * e, .04 * e], .07 * e, 8, .055 * e); this.viga(c, [t, .42 * e, .04 * e], [-t * .4, .86 * e, -.03 * e], .055 * e, 7, .035 * e); for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 9, w = (.95 + (i % 3) * .16) * e, r = .4 * e; this.viga(c, [t * (i % 2), (.5 + (i % 3) * .12) * e, 0], [Math.cos(a) * r, w, Math.sin(a) * r], .024 * e, 5, .009 * e); if (o.copa) this.copa(o.copa, [Math.cos(a) * r, w + .03 * e, Math.sin(a) * r], .2 * e, [1.2, .6, 1.2]); } }); }); }
  /** Ave pernalta de alagado. */
  garca([x, y, z]: Trio, rot = 0, tuiuiu = false) {
    return this.em([x, y, z], () => {
      const b = '#e4dfd4', n = '#2b2723';
      this.com('liso', () => {
        for (const s of [-.028, .028]) { this.viga('#3a2f28', [0, 0, s], [-.02, .17, s], .006, 6); this.viga('#3a2f28', [-.02, .17, s], [0, .36, s * .8], .007, 6); for (const a of [-.5, 0, .5]) this.viga('#3a2f28', [0, .004, s], [.055 * Math.cos(a), .004, s + .055 * Math.sin(a)], .004, 4); }
        this.casco(b, [[-.27, .36, .38, .008, .008], [-.2, .345, .405, .035, .025], [-.08, .34, .475, .07, .05], [.04, .35, .5, .078, .05], [.12, .4, .51, .05, .035], [.17, .46, .52, .02, .02]], .85);
        for (const s of [-1, 1]) this.casco2('#d6d0c3', [[-.26, .37], [-.1, .36], [.06, .4], [.08, .455], [-.04, .47], [-.16, .43]], s * .066);
        const g = tuiuiu ? n : b, p: Trio[] = tuiuiu ? [[.14, .48, 0], [.18, .56, 0], [.18, .64, 0], [.2, .71, 0]] : [[.13, .47, 0], [.21, .52, 0], [.2, .59, 0], [.15, .64, 0], [.17, .71, 0]];
        for (let i = 0; i < p.length - 1; i++) { this.viga(g, p[i], p[i + 1], .024 - i * .003, 10, .021 - i * .003); this.esfera(g, p[i + 1], .021 - i * .003, [1, 1, 1], 2); } if (tuiuiu) this.viga('#c9412c', p[0], p[1], .029, 10, .026);
        const [hx, hy] = p[p.length - 1]; this.esfera(g, [hx + .012, hy + .004, 0], .027, [1.35, 1, .85], 3); this.viga(tuiuiu ? n : '#d9a03a', [hx + .035, hy, 0], [hx + (tuiuiu ? .2 : .15), hy - .03, 0], tuiuiu ? .015 : .009, 8, .002); for (const s of [-1, 1]) this.esfera('#1a1512', [hx + .025, hy + .009, s * .021], .005, [1, 1, 1], 1);
      });
    }, rot);
  }
  /** Mangue: raízes de escora, em arco, saindo da lama. */
  mangue([x, y, z]: Trio, e = 1) { return this.em([x, y, z], () => { this.com('casca', () => { for (let i = 0; i < 8; i++) { const a = i * .785, r = (.3 + (i % 2) * .12) * e; this.viga('#6b4c38', [0, (.42 + (i % 3) * .06) * e, 0], [Math.cos(a) * r * .75, .3 * e, Math.sin(a) * r * .75], .022 * e, 6); this.viga('#6b4c38', [Math.cos(a) * r * .75, .3 * e, Math.sin(a) * r * .75], [Math.cos(a) * r, -.05, Math.sin(a) * r], .022 * e, 6); } this.viga('#6b4c38', [0, .4 * e, 0], [.04 * e, .95 * e, 0], .045 * e, 7); }); for (let i = 0; i < 7; i++) { const a = i * .9; this.copa('#4f7a3f', [Math.cos(a) * .26 * e, (.95 + (i % 3) * .1) * e, Math.sin(a) * .26 * e], .22 * e, [1.1, .8, 1.1]); } }); }
  /** Peixe que nada no lugar em que foi posto. */
  peixe(p: Trio, e = 1, c = '#c98a4a', rot = 0) { return this.em(p, () => { this.esfera(c, [0, 0, 0], .1 * e, [1.7, .8, .45]); this.por(new THREE.ConeGeometry(.07 * e, .12 * e, 4), c, [-.19 * e, 0, 0], [0, 0, -Math.PI / 2], [1, 1, .3]); this.esfera('#1f1c1a', [.11 * e, .02 * e, .035 * e], .013 * e); }, rot); }

  /** Terra com uma fatia aberta: crosta, manto, núcleo externo e interno à mostra. A crosta vai engrossada, senão sumiria na escala. */
  terraAberta([x, y, z]: Trio, r: number, frente = -45) {
    const camadas = [[1, .965, '#7a5a42'], [.965, .55, '#d9662c'], [.55, .22, '#f0a23a'], [.22, 0, '#fff0b0']] as const, meio = (frente + 180) * grau, a = meio - Math.PI / 4;
    const tom = (c: string, k: number) => `#${new THREE.Color(c).multiplyScalar(k).getHexString()}`;
    this.terra([x, y, z], r, { frente, noite: .5, nuvens: true, corteDe: a + Math.PI / 2, dentro: () => {
      for (const [fora, dentro, c] of camadas) {
        const anel = (de: number) => new THREE.RingGeometry(Math.max(.001, r * dentro), r * fora, 40, 1, de, Math.PI / 2);
        // Cada parede num tom: iguais, a quina do corte sumia e a Terra parecia amassada.
        for (const [f, k] of [[a, .74], [a + Math.PI / 2, .88]] as const) for (const lado of [0, 1]) { const g = anel(0); if (lado) { const q = g.index!; for (let i = 0; i < q.count; i += 3) { const t = q.getX(i); q.setX(i, q.getX(i + 1)); q.setX(i + 1, t); } } this.por(g, tom(c, k), [0, 0, 0], [0, f + Math.PI, 0], [1, 1, 1], this.luminoso); }
        this.por(anel(a + Math.PI).rotateX(-Math.PI / 2), c, [0, 0, 0], [0, 0, 0], [1, 1, 1], this.luminoso);
      }
      this.por(new THREE.SphereGeometry(r * .22, 30, 20), '#fff6cf', [0, 0, 0], [0, 0, 0], [1, 1, 1], this.luminoso);
    } });
    return this;
  }
}
