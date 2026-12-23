import * as THREE from 'three';
import { rendererCompartilhado } from '../../features/daily-plan/cenas/estudio3d';
import { Kit } from './cenario';
import { criarMateriais, grau, suave, type CenaMontada } from './kit';
import { CEU, type Ceu, type TemaDaNarrativa } from './tinta';
import type { Ato, Narrativa } from './tipos';

/** Segundos em que a ação de um ato se completa; depois só o ambiente se move. */
export const DURACAO_DA_ACAO = 9;
const VOO = 3.4;
/** Os cenários vão até o horizonte, então ficam longe e a passagem é por dentro da névoa. */
const PASSO = 160;
/** Quando a câmera começa a visitar os detalhes, e quanto fica em cada um. */
const VISITA_DE = 5.5, VISITA = 5.4;

export function montarAto(ato: Ato, materiais = criarMateriais(), semente = 7): CenaMontada & { foco: Kit['foco']; setores: Kit['setores'] } {
  const k = new Kit(materiais, semente);
  ato.cena(k); k.ambientar(ato);
  return { ...k.pronto(), foco: k.foco, setores: k.setores };
}

export interface Palco {
  irPara(i: number, corte?: boolean): void;
  /** `passeio`: a câmera visita os detalhes sozinha, enquanto a história é contada. */
  configurar(o: { tema: TemaDaNarrativa; parado: boolean; pausado: boolean; passeio: boolean }): void;
  /** Leva a câmera até um detalhe; `null` volta ao plano geral. */
  focar(i: number | null): void;
  girar(graus: number): void;
  aproximar(perto: boolean): void;
  destruir(): void;
}

const lerpHex = (a: string, b: string, u: number) => new THREE.Color(a).lerp(new THREE.Color(b), u);

/**
 * O palco da narrativa: cada ato é um cenário num ponto do mundo e a câmera
 * viaja de um ao outro, em vez de a tela trocar de figura. É a viagem que
 * liga causa e consequência na leitura.
 */
export function criarPalco(raiz: HTMLElement, narrativa: Narrativa, rotulos: HTMLElement, inicial: { tema: TemaDaNarrativa; parado: boolean; pausado: boolean; ato: number }): Palco {
  const { renderer, ambiente } = rendererCompartilhado();
  const tela = renderer.domElement; tela.style.touchAction = 'pan-y'; tela.style.cursor = 'grab'; tela.setAttribute('aria-hidden', 'true');
  raiz.prepend(tela);
  const cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, .3, 150);
  cena.environment = ambiente; cena.environmentIntensity = .22;
  const materiais = criarMateriais();
  let { tema, parado, pausado } = inicial, atual = inicial.ato, anterior = inicial.ato;
  let passeio = false, focado: number | null = null;
  const pose = { ang: 0, alt: 0, dist: 0, x: 0, y: 0, z: 0, nova: true };
  let voo = 1, tempo = 0, desde = 0, giro = 0, giroAlvo = 0, inclina = 0, inclinaAlvo = 0, zoom = 1, zoomAlvo = 1, vivo = true, visivel = true, quadro = 0, ultimo = 0, largura = 1, altura = 1;

  const neblina = new THREE.Fog('#ffffff', 22, 54); cena.fog = neblina;
  const domo = new THREE.Mesh(new THREE.SphereGeometry(120, 20, 40), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
  domo.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(domo.geometry.attributes.position.count * 3), 3)); domo.renderOrder = -2; cena.add(domo);
  const estrelas = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#dfe8ff', size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }));
  estrelas.geometry.setFromPoints(Array.from({ length: 320 }, (_, i) => { const a = i * 2.399, h = .01 + (i * .618 % 1) * .6; return new THREE.Vector3(Math.cos(a) * Math.cos(h) * 100, Math.sin(h) * 100, Math.sin(a) * Math.cos(h) * 100); })); cena.add(estrelas);
  // Nuvens moram com a câmera, como o céu: servem a todos os atos.
  const nuvens = new THREE.Group(), pano = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .5, fog: false, depthWrite: false });
  for (let i = 0; i < 9; i++) { const g = new THREE.Group(); for (let j = 0; j < 4; j++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + (i * j % 3), 2), pano); m.position.set((j - 1.5) * 3.6, Math.sin(i + j) * .7, 0); m.scale.set(1.2, .34, .7); g.add(m); } const a = Math.PI + (i - 4) * .44; g.position.set(Math.sin(a) * 85, 15 + (i * 7 % 13), Math.cos(a) * 85); g.rotation.y = a; nuvens.add(g); }
  nuvens.renderOrder = -1; cena.add(nuvens);
  const hemi = new THREE.HemisphereLight('#fff', '#888', 1), sol = new THREE.DirectionalLight('#fff', 2), quente = new THREE.PointLight('#ff9a48', 0, 9, 1.6);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; sol.shadow.radius = 4;
  Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 50 });
  cena.add(hemi, sol, sol.target, quente);

  const origem = (i: number) => new THREE.Vector3(i * PASSO, 0, 0);
  const montados = new Map<number, ReturnType<typeof montarAto>>();
  const montar = (i: number) => {
    let m = montados.get(i); if (m) return m;
    m = montarAto(narrativa.atos[i], materiais, 31 + i * 97); m.grupo.position.copy(origem(i)); m.grupo.visible = false; cena.add(m.grupo); montados.set(i, m); return m;
  };

  const pos = new THREE.Vector3(), alvo = new THREE.Vector3(), aux = new THREE.Vector3(), auxAlvo = new THREE.Vector3();
  function enquadrar(i: number, tAto: number, saidaPos: THREE.Vector3, saidaAlvo: THREE.Vector3, d = 0) {
    const ato = narrativa.atos[i], c = ato.camera ?? {}, o = origem(i), mapa = ato.chao === 'mapa', abertura = parado ? 1 : 1.2 - .2 * suave(tAto / 6);
    const pontos = ato.rotulos ?? [], parada = Math.floor((tAto - VISITA_DE) / VISITA);
    const perto = i !== atual || voo < 1 ? null : focado ?? (passeio && !parado && tAto > VISITA_DE && parada < pontos.length ? parada : null), r = perto === null ? null : pontos[perto];
    // O mapa se lê de cima. O resto se vê da altura de quem está lá, com horizonte.
    const altura = mapa ? c.alt ?? 44 : THREE.MathUtils.clamp((c.alt ?? 24) * .6, 9, 21);
    const quer = r
      ? { ang: (c.ang ?? 18) + THREE.MathUtils.clamp(r.em[0] * 3, -16, 16), alt: mapa ? 30 : 9, dist: r.d ?? (mapa ? 7 : 6.2), x: r.em[0] * .94, y: Math.max(.35, r.em[1] * .6), z: r.em[2] }
      : { ang: c.ang ?? 18, alt: altura, dist: (c.dist ?? 17.5) * .8, x: c.alvo?.[0] ?? 0, y: c.alvo?.[1] ?? 1.1, z: c.alvo?.[2] ?? 0 };
    if (i !== atual || voo < 1 || pose.nova || parado) { if (i === atual) { Object.assign(pose, quer); pose.nova = false; } }
    else { const u = 1 - Math.exp(-d * 1.5); for (const q of ['ang', 'alt', 'dist', 'x', 'y', 'z'] as const) pose[q] += (quer[q] - pose[q]) * u; }
    const e = i === atual ? pose : quer;
    const ang = (e.ang + (parado ? 0 : Math.sin(tAto * .16) * (r ? 2.5 : 5))) * grau + giro, alt = THREE.MathUtils.clamp(e.alt * grau + inclina, 4 * grau, 72 * grau);
    // No celular em pé a cena caberia só pelo meio: a câmera recua pela proporção.
    const dist = e.dist * abertura * THREE.MathUtils.clamp(1.32 / camera.aspect, .84, 1.7) / zoom;
    saidaAlvo.set(e.x, e.y, e.z).add(o);
    saidaPos.set(Math.sin(ang) * Math.cos(alt), Math.sin(alt), Math.cos(ang) * Math.cos(alt)).multiplyScalar(dist).add(saidaAlvo);
  }
  const ceuDe = (i: number): Ceu => CEU[tema][narrativa.atos[i].luz];
  let ceuPintado = '';
  function pintarCeu(u: number) {
    const a = ceuDe(anterior), b = ceuDe(atual), chave = `${tema}${anterior}${atual}${u.toFixed(2)}`; if (chave === ceuPintado) return; ceuPintado = chave;
    const alto = lerpHex(a.alto, b.alto, u), baixo = lerpHex(a.baixo, b.baixo, u), p = domo.geometry.attributes.position, c = domo.geometry.attributes.color, t = new THREE.Color();
    for (let i = 0; i < p.count; i++) { t.copy(baixo).lerp(alto, suave((p.getY(i) / 120 + .04) / .42)); c.setXYZ(i, t.r, t.g, t.b); } c.needsUpdate = true;
    neblina.color.copy(baixo); pano.color.copy(baixo).lerp(new THREE.Color('#ffffff'), tema === 'noite' ? .08 : .55); pano.opacity = tema === 'noite' ? .22 : .5; renderer.setClearColor(baixo, 0);
    hemi.color.copy(lerpHex(a.ambiente, b.ambiente, u)); hemi.groundColor.copy(lerpHex(a.sombra, b.sombra, u)); hemi.intensity = THREE.MathUtils.lerp(a.forcaAmbiente, b.forcaAmbiente, u);
    sol.color.copy(lerpHex(a.sol, b.sol, u)); sol.intensity = THREE.MathUtils.lerp(a.forcaSol, b.forcaSol, u);
    (estrelas.material as THREE.PointsMaterial).opacity = THREE.MathUtils.lerp(+a.estrelas, +b.estrelas, u) * .85;
  }

  function posicionarRotulos(opaco: number) {
    rotulos.style.opacity = String(opaco); if (opaco <= 0) return;
    const cx = raiz.getBoundingClientRect(), postas: { a: number; b: number; c: number; d: number }[] = [];
    // O título e os botões ficam por cima da cena; o rótulo desvia deles.
    for (const el of raiz.querySelectorAll<HTMLElement>('[data-nv-obstaculo]')) { const r = el.getBoundingClientRect(); if (r.width) postas.push({ a: r.left - cx.left - 6, b: r.right - cx.left + 6, c: r.top - cx.top - 4, d: r.bottom - cx.top + 4 }); }
    const o = origem(atual);
    (narrativa.atos[atual].rotulos ?? []).forEach((r, i) => {
      const el = rotulos.children[i] as HTMLElement | undefined; if (!el) return;
      aux.set(...r.em).add(o).project(camera); const w = el.offsetWidth, h = el.offsetHeight;
      const x = THREE.MathUtils.clamp((aux.x + 1) / 2 * largura, w / 2 + 8, Math.max(w / 2 + 8, largura - w / 2 - 8)); let y = THREE.MathUtils.clamp((1 - aux.y) / 2 * altura, h + 6, altura - 6);
      for (let n = 0; n < 8; n++) { const q = postas.find(z => x - w / 2 < z.b && x + w / 2 > z.a && y - h < z.d && y > z.c); if (!q) break; y = q.d + h + 3; }
      postas.push({ a: x - w / 2, b: x + w / 2, c: y - h, d: y }); el.style.transform = `translate(${x - w / 2}px,${y - h}px)`; el.style.visibility = aux.z < 1 && y <= altura - 2 ? 'visible' : 'hidden';
    });
  }

  let mexeu = -1e9;
  function desenhar(agora: number) {
    quadro = 0; if (!vivo) return;
    const d = ultimo ? Math.min(.05, Math.max(0, agora - ultimo) / 1000) : 0; ultimo = agora;
    const anda = !parado && !pausado;
    if (anda) { tempo += d; if (voo >= .5) desde += d; }
    voo = parado ? 1 : Math.min(1, voo + d / VOO);
    const suaviza = parado ? 1 : 1 - Math.exp(-d * 7); giro += (giroAlvo - giro) * suaviza; inclina += (inclinaAlvo - inclina) * suaviza; zoom += (zoomAlvo - zoom) * suaviza;
    const u = suave(voo), chegou = voo >= .5, cenaDe = chegou ? atual : anterior;
    if (voo < 1) {
      // Primeira metade: avança e sobe até a névoa fechar. Segunda: desce no outro lugar.
      enquadrar(cenaDe, chegou ? 0 : 6, pos, alvo);
      const v = chegou ? suave((1 - voo) * 2) : suave(voo * 2);
      if (chegou) { pos.sub(alvo).multiplyScalar(1 + .55 * v).add(alvo); pos.y += v * 6; } else { pos.lerp(alvo, v * .45); pos.y += v * 3.5; alvo.y += v * 2.5; }
      neblina.near = THREE.MathUtils.lerp(22, -2, v); neblina.far = THREE.MathUtils.lerp(54, 3.5, v * v * (2 - v)); 
    } else { enquadrar(atual, desde, pos, alvo, d); neblina.near = 22; neblina.far = 54; }
    camera.position.copy(pos); camera.lookAt(alvo); camera.updateMatrixWorld();
    domo.position.copy(pos); estrelas.position.copy(pos); nuvens.position.set(pos.x, 0, pos.z); nuvens.rotation.y = tempo * .0035; pintarCeu(u); materiais.tempo.value = parado ? 1.4 : tempo;
    const deOnde = Math.atan2(pos.x - alvo.x, pos.z - alvo.z);
    for (const [i, m] of montados) {
      m.grupo.visible = i === cenaDe; if (!m.grupo.visible) continue;
      m.atualizar(parado ? 1.4 : tempo, i === atual ? (parado ? 1 : Math.min(1, desde / DURACAO_DA_ACAO)) : 1);
      // O horizonte dá a volta inteira; some o trecho que ficaria na frente da câmera.
      for (const s of m.setores) s.grupo.visible = Math.cos(s.angulo - deOnde) < .45;
    }
    const luzEm = origem(cenaDe), foco = montados.get(cenaDe)?.foco;
    sol.target.position.copy(luzEm); sol.position.set(luzEm.x - 9, 15, luzEm.z + 9);
    if (foco) { quente.position.set(...foco.em).add(luzEm); quente.color.set(foco.cor); quente.intensity = foco.forca * (tema === 'noite' ? 1.7 : .8) * (parado ? 1 : 1 + .12 * Math.sin(tempo * 11)); } else quente.intensity = 0;
    renderer.shadowMap.needsUpdate = true; renderer.render(cena, camera);
    posicionarRotulos(parado ? 1 : suave((voo - .85) / .15));
    const assentando = voo < 1 || Math.abs(giroAlvo - giro) + Math.abs(inclinaAlvo - inclina) + Math.abs(zoomAlvo - zoom) > .002 || agora - mexeu < 3200;
    if (anda || assentando) pedir(); else ultimo = 0;
  }
  function pedir() { if (vivo && visivel && !document.hidden && !quadro) quadro = requestAnimationFrame(desenhar); }

  function medir() {
    largura = raiz.clientWidth; altura = raiz.clientHeight; if (!largura || !altura) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, 1700 / largura)); renderer.setSize(largura, altura, false); tela.style.width = '100%'; tela.style.height = '100%';
    camera.aspect = largura / altura;
    // A cena desce um pouco no quadro: o título ocupa o alto e cobria os prédios.
    camera.setViewOffset(largura, altura, 0, -altura * .075, largura, altura); camera.updateProjectionMatrix(); pedir();
  }
  const tamanho = new ResizeObserver(medir); tamanho.observe(raiz);
  const janela = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ultimo = 0; pedir(); }); janela?.observe(raiz);
  const aba = () => { ultimo = 0; pedir(); }; document.addEventListener('visibilitychange', aba);

  let arrasto: { x: number; y: number } | null = null;
  const desce = (e: PointerEvent) => { arrasto = { x: e.clientX, y: e.clientY }; tela.setPointerCapture?.(e.pointerId); tela.style.cursor = 'grabbing'; };
  const move = (e: PointerEvent) => { if (!arrasto) return; giroAlvo -= (e.clientX - arrasto.x) * .006; if (e.pointerType === 'mouse') inclinaAlvo = THREE.MathUtils.clamp(inclinaAlvo + (e.clientY - arrasto.y) * .004, -.35, .75); arrasto = { x: e.clientX, y: e.clientY }; pedir(); };
  const sobe = () => { arrasto = null; tela.style.cursor = 'grab'; };
  tela.addEventListener('pointerdown', desce); tela.addEventListener('pointermove', move); tela.addEventListener('pointerup', sobe); tela.addEventListener('pointercancel', sobe);

  let ocio = 0;
  const adiantar = () => { window.clearTimeout(ocio); if (atual + 1 < narrativa.atos.length && !montados.has(atual + 1)) ocio = window.setTimeout(() => { if (vivo) montar(atual + 1); }, 900); };
  montar(atual); medir(); adiantar();

  return {
    irPara(i, corte = false) {
      if (i === atual) { desde = 0; pedir(); return; }
      anterior = atual; atual = i; focado = null; pose.nova = true; montar(i); voo = corte || parado ? 1 : 0; desde = 0; giroAlvo = inclinaAlvo = 0; zoomAlvo = 1; ceuPintado = ''; rotulos.style.opacity = '0'; ultimo = 0; adiantar(); pedir();
    },
    configurar(o) { tema = o.tema; parado = o.parado; pausado = o.pausado; if (o.passeio && !passeio && voo >= 1) desde = Math.min(desde, 1); passeio = o.passeio; if (passeio) focado = null; ceuPintado = ''; ultimo = 0; pedir(); },
    focar(i) { focado = i; mexeu = performance.now(); giroAlvo = inclinaAlvo = 0; zoomAlvo = 1; if (parado) pose.nova = true; pedir(); },
    girar(g) { giroAlvo += g * grau; pedir(); },
    aproximar(perto) { zoomAlvo = perto ? 1.55 : 1; pedir(); },
    destruir() {
      vivo = false; cancelAnimationFrame(quadro); window.clearTimeout(ocio); tamanho.disconnect(); janela?.disconnect(); document.removeEventListener('visibilitychange', aba);
      tela.removeEventListener('pointerdown', desce); tela.removeEventListener('pointermove', move); tela.removeEventListener('pointerup', sobe); tela.removeEventListener('pointercancel', sobe);
      tela.removeAttribute('aria-hidden');
      // Material não é descartado: o renderizador é compartilhado, e apagar o
      // programa o recompilaria na próxima visita (ver `descartar` em estudio3d).
      cena.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose(); const mt = m.material as THREE.MeshBasicMaterial | undefined; if (mt && !Array.isArray(mt)) mt.map?.dispose(); });
      sol.dispose(); renderer.renderLists.dispose(); renderer.setClearColor(0x000000, 0); if (tela.parentElement === raiz) tela.remove();
    },
  };
}
