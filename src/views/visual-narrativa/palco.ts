import { carregarMata } from './mata';
import { desvioDoQuadro, quadroLivre } from './lugar';
import * as THREE from 'three';
import { rendererCompartilhado } from '../../features/daily-plan/cenas/estudio3d';
import { Kit } from './cenario';
import { criarMateriais, grau, suave, type CenaMontada } from './kit';
import { apontarCeu, carregarCeu, carregarFolhas, carregarTramas, criarAbobada, horizonte, type FotoDoCeu } from './materia';
import { criarImagem } from './imagem';
import { ehSala, paisagemDo } from './cenario';
import { carregarGente } from './gente';
import { aoChegarBicho } from './fauna';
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

/** Revelação da foto conforme a hora do ato: a mesma serra serve ao meio-dia e ao fim da tarde. */
const REVELA: Partial<Record<Ato['luz'], { tinge: string; cor: number }>> = { dia: { tinge: '#ffffff', cor: 1 }, tarde: { tinge: '#ffd3a0', cor: .92 }, noite: { tinge: '#33456e', cor: .55 }, guerra: { tinge: '#cbbba8', cor: .5 }, inverno: { tinge: '#e6eef6', cor: .6 } };
const ACESO: Record<Ato['luz'], number> = { dia: .3, tarde: .75, noite: 1.7, guerra: 1.2, inverno: .6, espaco: 1.6 };
/** Lâmpada e janela dentro de casa, copa na mata: o pôr do sol chega coado, e puro tingia tudo de laranja. */
const BRANCO = new THREE.Color('#fff3e4');
const emSala = (a: Ato) => a.chao !== 'mapa' && ehSala(a);
/** A cor do ar em cada luz. Mapa, espaço e aula ficam de fora: ali a cor é informação. */
const AR: Record<Ato['luz'], string> = { dia: '#ffe6bd', tarde: '#ffd9a6', noite: '#6d83ad', guerra: '#cdb79c', inverno: '#dfe6ec', espaco: '#ffffff' };
const UNE = (a: Ato) => a.chao === 'mapa' || a.chao === 'espaco' ? 0 : emSala(a) ? .55 : a.luz === 'noite' || a.luz === 'dia' ? .72 : 1;
const lerpHex = (a: string, b: string, u: number) => new THREE.Color(a).lerp(new THREE.Color(b), u);

/**
 * O palco da narrativa: cada ato é um cenário num ponto do mundo e a câmera
 * viaja de um ao outro, em vez de a tela trocar de figura. É a viagem que
 * liga causa e consequência na leitura.
 */
export function criarPalco(raiz: HTMLElement, narrativa: Narrativa, rotulos: HTMLElement, inicial: { tema: TemaDaNarrativa; parado: boolean; pausado: boolean; ato: number; area?: HTMLElement }): Palco {
  const { renderer, ambiente } = rendererCompartilhado();
  const tela = renderer.domElement;
  // Na página inteira a cena fica atrás de tudo: quem recebe o dedo é o trecho livre dela.
  const area = inicial.area, toque = area ?? tela;
  // Com a cena atrás de um teste, a área some: vale a última medida, para a peça não pular de lugar.
  let livre = { x: 0, y: 0, largura: 0, altura: 0 };
  toque.style.touchAction = 'pan-y'; toque.style.cursor = 'grab'; tela.setAttribute('aria-hidden', 'true');
  raiz.prepend(tela);
  const cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, .3, 150);
  cena.environment = ambiente; cena.environmentIntensity = .22;
  const materiais = criarMateriais();
  let { tema, parado, pausado } = inicial, atual = inicial.ato, anterior = inicial.ato;
  let passeio = false, focado: number | null = null;
  const pose = { ang: 0, alt: 0, dist: 0, x: 0, y: 0, z: 0, nova: true };
  let voo = 1, tempo = 0, desde = 0, giro = 0, giroAlvo = 0, inclina = 0, inclinaAlvo = 0, zoom = 1, zoomAlvo = 1, vivo = true, visivel = true, quadro = 0, ultimo = 0, largura = 1, altura = 1;

  const neblina = new THREE.Fog('#ffffff', 28, 74); cena.fog = neblina;
  const imagem = criarImagem(renderer), domo = criarAbobada(); domo.renderOrder = -2; cena.add(domo);
  const estrelas = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#dfe8ff', size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }));
  estrelas.geometry.setFromPoints(Array.from({ length: 320 }, (_, i) => { const s = (n: number) => { const v = Math.sin(i * n + 3.7) * 43758.5; return v - Math.floor(v); }, a = s(12.99) * 6.283, h = .01 + s(78.23) * .6; return new THREE.Vector3(Math.cos(a) * Math.cos(h) * 100, Math.sin(h) * 100, Math.sin(a) * Math.cos(h) * 100); })); cena.add(estrelas);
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
    const dentro = emSala(ato), altura = mapa ? c.alt ?? 44 : dentro ? THREE.MathUtils.clamp((c.alt ?? 24) * .5, 8, 15) : THREE.MathUtils.clamp((c.alt ?? 24) * .22, 3.4, 8);
    const quer = r
      ? { ang: (c.ang ?? 18) + THREE.MathUtils.clamp(r.em[0] * 3, -16, 16), alt: mapa ? 30 : 6, dist: r.d ?? (mapa ? 7 : 4.6), x: r.em[0] * .94, y: Math.max(.35, r.em[1] * .6), z: r.em[2] }
      : { ang: c.ang ?? 18, alt: altura, dist: (c.dist ?? 17.5) * (mapa ? .74 : ato.chao === 'espaco' ? .72 : dentro ? .62 : .57), x: c.alvo?.[0] ?? 0, y: (c.alvo?.[1] ?? 1.1) + (mapa || dentro ? 0 : .2), z: c.alvo?.[2] ?? 0 };
    if (i !== atual || voo < 1 || pose.nova || parado) { if (i === atual) { Object.assign(pose, quer); pose.nova = false; } }
    else { const u = 1 - Math.exp(-d * 1.5); for (const q of ['ang', 'alt', 'dist', 'x', 'y', 'z'] as const) pose[q] += (quer[q] - pose[q]) * u; }
    const e = i === atual ? pose : quer;
    const ang = (e.ang + (parado ? 0 : Math.sin(tAto * .16) * (r ? 2.5 : 5))) * grau + giro, alt = THREE.MathUtils.clamp(e.alt * grau + inclina, 1.5 * grau, 72 * grau);
    // No celular em pé a cena caberia só pelo meio: a câmera recua pela proporção.
    const dist = e.dist * abertura * THREE.MathUtils.clamp(1.32 / camera.aspect, .84, 1.7) / zoom;
    saidaAlvo.set(e.x, e.y, e.z).add(o);
    saidaPos.set(Math.sin(ang) * Math.cos(alt), Math.sin(alt), Math.cos(ang) * Math.cos(alt)).multiplyScalar(dist).add(saidaAlvo);
  }
  const ceuDe = (i: number): Ceu => CEU[tema][narrativa.atos[i].luz];
  let ceuPintado = ''; const aCor = new THREE.Color();
  const fotos = new Map<number, FotoDoCeu>();
  const pedirCeu = (i: number) => { const ato = narrativa.atos[i]; if (!ato || fotos.has(i)) return; void carregarCeu(ato.luz, paisagemDo(ato), renderer, CEU.caderno[ato.luz].sombra).then(c => { if (!c || !vivo) return; fotos.set(i, c); ceuPintado = ''; pedir(); }); };
  void carregarTramas().then(() => { if (vivo) pedir(); });
  const corDoAr = new THREE.Color(), arDoAto = (i: number) => { corDoAr.set(AR[narrativa.atos[i].luz]); if (tema === 'noite') corDoAr.multiplyScalar(.4); return corDoAr; };
  function pintarCeu(u: number) {
    const a = ceuDe(anterior), b = ceuDe(atual), chave = `${tema}${anterior}${atual}${u.toFixed(2)}`; if (chave === ceuPintado) return; ceuPintado = chave;
    const fa = fotos.get(anterior), fb = fotos.get(atual), baixo = lerpHex(a.baixo, b.baixo, u), forca = THREE.MathUtils.lerp(a.forcaAmbiente, b.forcaAmbiente, u);
    apontarCeu('A', fa); apontarCeu('B', fb); horizonte.hU.value = u;
    const tom = (i: number, c: Ceu, f?: FotoDoCeu) => { const l = narrativa.atos[i].luz; return f?.paisagem ? REVELA[l] ?? REVELA.dia : { tinge: c.tinge, cor: 1 }; }, ta = tom(anterior, a, fa), tb = tom(atual, b, fb);
    horizonte.hCima.value.copy(lerpHex(a.alto, b.alto, u)); horizonte.hNevoa.value.copy(baixo); horizonte.hTinge.value.copy(lerpHex(ta.tinge, tb.tinge, u)); horizonte.hCor.value = THREE.MathUtils.lerp(ta.cor, tb.cor, u);
    if (tema === 'noite' && (fa?.paisagem || fb?.paisagem)) horizonte.hTinge.value.multiplyScalar(.42);
    neblina.color.copy(baixo); renderer.setClearColor(baixo, 0);
    const reflexo = (u < .5 ? fa : fb)?.reflexo; cena.environment = reflexo ?? ambiente; cena.environmentIntensity = reflexo ? forca : .22 * forca;
    hemi.color.copy(lerpHex(a.ambiente, b.ambiente, u)); hemi.groundColor.copy(lerpHex(a.sombra, b.sombra, u)); hemi.intensity = forca * (reflexo ? .35 : 1) * (emSala(narrativa.atos[atual]) ? 1.5 : 1);
    sol.color.copy(lerpHex(a.sol, b.sol, u)); { const q = narrativa.atos[atual], menos = emSala(q) ? .62 : q.chao === 'mata' ? .4 : 0; if (menos) { sol.color.lerp(BRANCO, menos); hemi.color.lerp(BRANCO, menos * .6); } } sol.intensity = THREE.MathUtils.lerp(a.forcaSol, b.forcaSol, u);
    // Janela acesa ao meio-dia quase não aparece; à noite, manda na cena.
    (materiais.luz as THREE.MeshBasicMaterial).color.setScalar(THREE.MathUtils.lerp(ACESO[narrativa.atos[anterior].luz], ACESO[narrativa.atos[atual].luz], u));
    materiais.claro.value.copy(sol.color).multiplyScalar(sol.intensity * .2).add(aCor.copy(hemi.color).multiplyScalar(forca * .55));
    (estrelas.material as THREE.PointsMaterial).opacity = THREE.MathUtils.lerp(+a.estrelas, +b.estrelas, u) * .85;
  }

  function posicionarRotulos(opaco: number) {
    rotulos.style.opacity = String(opaco); if (opaco <= 0) return;
    const cx = quadroLivre(raiz, area), postas: { a: number; b: number; c: number; d: number }[] = [];
    // O título e os botões ficam por cima da cena; o rótulo desvia deles.
    for (const el of (area ?? raiz).querySelectorAll<HTMLElement>('[data-nv-obstaculo]')) { const r = el.getBoundingClientRect(); if (r.width) postas.push({ a: r.left - cx.telaEsq - 6, b: r.right - cx.telaEsq + 6, c: r.top - cx.telaTopo - 4, d: r.bottom - cx.telaTopo + 4 }); }
    const o = origem(atual);
    (narrativa.atos[atual].rotulos ?? []).forEach((r, i) => {
      const el = rotulos.children[i] as HTMLElement | undefined; if (!el) return;
      aux.set(...r.em).add(o).project(camera); const w = el.offsetWidth, h = el.offsetHeight;
      const x = THREE.MathUtils.clamp((aux.x + 1) / 2 * largura, cx.esq + w / 2 + 8, Math.max(cx.esq + w / 2 + 8, cx.dir - w / 2 - 8)); let y = THREE.MathUtils.clamp((1 - aux.y) / 2 * altura, cx.topo + h + 6, Math.max(cx.topo + h + 6, cx.base - 6));
      for (let n = 0; n < 8; n++) { const q = postas.find(z => x - w / 2 < z.b && x + w / 2 > z.a && y - h < z.d && y > z.c); if (!q) break; y = q.d + h + 3; }
      postas.push({ a: x - w / 2, b: x + w / 2, c: y - h, d: y }); el.style.transform = `translate(${x - w / 2 - cx.esq}px,${y - h - cx.topo}px)`; el.style.visibility = aux.z < 1 && y <= cx.base - 2 ? 'visible' : 'hidden';
    });
  }

  let mexeu = -1e9, lentos = 0, medidos = 0, folga = 1;
  /** Aparelho que não acompanha perde primeiro o foco e a sombra de contato, depois a densidade. */
  function aliviar(d: number, anda: boolean) {
    if (!anda || voo < 1 || d <= 0) return; medidos++; if (d > .036) lentos++;
    if (medidos < 50) return; if (lentos > 32) { if (!imagem.leve) imagem.leve = true; else if (folga > .6) { folga -= .2; medir(); } } medidos = lentos = 0;
  }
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
      neblina.near = THREE.MathUtils.lerp(28, -2, v); neblina.far = THREE.MathUtils.lerp(74, 3.5, v * v * (2 - v)); horizonte.hFecha.value = suave(v * 1.3);
    } else { enquadrar(atual, desde, pos, alvo, d); neblina.near = 28; neblina.far = 74; horizonte.hFecha.value = 0; }
    camera.position.copy(pos); camera.lookAt(alvo); camera.updateMatrixWorld();
    domo.position.copy(pos); estrelas.position.copy(pos); pintarCeu(u); materiais.tempo.value = parado ? 1.4 : tempo;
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
    horizonte.hCentro.value.set(luzEm.x, luzEm.z); renderer.shadowMap.needsUpdate = true; imagem.desenhar(cena, camera, { foco: pos.distanceTo(alvo), dentro: emSala(narrativa.atos[cenaDe]), tempo, ar: arDoAto(cenaDe), une: UNE(narrativa.atos[cenaDe]) });
    aliviar(d, anda);
    posicionarRotulos(parado ? 1 : suave((voo - .85) / .15));
    const assentando = voo < 1 || Math.abs(giroAlvo - giro) + Math.abs(inclinaAlvo - inclina) + Math.abs(zoomAlvo - zoom) > .002 || agora - mexeu < 3200;
    if (anda || assentando) pedir(); else ultimo = 0;
  }
  function pedir() { if (vivo && visivel && !document.hidden && !quadro) quadro = requestAnimationFrame(desenhar); }

  function medir() {
    largura = raiz.clientWidth; altura = raiz.clientHeight; if (!largura || !altura) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, 1700 / largura) * folga); renderer.setSize(largura, altura, false); tela.style.width = '100%'; tela.style.height = '100%'; { const p = renderer.getPixelRatio(); imagem.medir(largura * p, altura * p); }
    camera.aspect = largura / altura;
    // O texto mora no canto de baixo, à esquerda: a cena vai para a direita e, em tela estreita, para cima.
    if (!area || area.clientWidth || !livre.largura) livre = desvioDoQuadro(raiz, area); const estreita = livre.largura < 760; camera.setViewOffset(largura, altura, livre.x - (estreita ? 0 : livre.largura * .13), livre.y + livre.altura * (estreita ? .19 : .02), largura, altura); camera.updateProjectionMatrix(); pedir();
  }
  const tamanho = new ResizeObserver(medir); tamanho.observe(raiz); if (area) tamanho.observe(area);
  const janela = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ultimo = 0; pedir(); }); janela?.observe(raiz);
  const aba = () => { ultimo = 0; pedir(); }; document.addEventListener('visibilitychange', aba);

  let arrasto: { x: number; y: number } | null = null;
  const desce = (e: PointerEvent) => { if (e.target !== toque) return; arrasto = { x: e.clientX, y: e.clientY }; toque.setPointerCapture?.(e.pointerId); toque.style.cursor = 'grabbing'; };
  const move = (e: PointerEvent) => { if (!arrasto) return; giroAlvo -= (e.clientX - arrasto.x) * .006; if (e.pointerType === 'mouse') inclinaAlvo = THREE.MathUtils.clamp(inclinaAlvo + (e.clientY - arrasto.y) * .004, -.35, .75); arrasto = { x: e.clientX, y: e.clientY }; pedir(); };
  const sobe = () => { arrasto = null; toque.style.cursor = 'grab'; };
  toque.addEventListener('pointerdown', desce); toque.addEventListener('pointermove', move); toque.addEventListener('pointerup', sobe); toque.addEventListener('pointercancel', sobe);

  let ocio = 0;
  const adiantar = () => { window.clearTimeout(ocio); if (atual + 1 < narrativa.atos.length && !montados.has(atual + 1)) ocio = window.setTimeout(() => { if (vivo) montar(atual + 1); }, 900); };
  // O céu aparece na hora; o ato entra quando gente e folhagem chegam, para ninguém surgir pela metade.
  let pronto = false; pedirCeu(atual); pedirCeu(atual + 1); medir();
  const largarBichos = aoChegarBicho(() => { if (vivo) pedir(); });
  void Promise.all([carregarGente(), carregarFolhas(), carregarMata()]).then(() => { if (!vivo) return; pronto = true; montar(atual); desde = 0; adiantar(); pedir(); });

  return {
    irPara(i, corte = false) {
      if (i === atual) { desde = 0; pedir(); return; }
      anterior = atual; atual = i; focado = null; pose.nova = true; if (pronto) montar(i); pedirCeu(i); pedirCeu(i + 1); voo = corte || parado ? 1 : 0; desde = 0; giroAlvo = inclinaAlvo = 0; zoomAlvo = 1; ceuPintado = ''; rotulos.style.opacity = '0'; ultimo = 0; adiantar(); pedir();
    },
    configurar(o) { tema = o.tema; parado = o.parado; pausado = o.pausado; if (o.passeio && !passeio && voo >= 1) desde = Math.min(desde, 1); passeio = o.passeio; if (passeio) focado = null; ceuPintado = ''; ultimo = 0; pedir(); },
    focar(i) { focado = i; mexeu = performance.now(); giroAlvo = inclinaAlvo = 0; zoomAlvo = 1; if (parado) pose.nova = true; pedir(); },
    girar(g) { giroAlvo += g * grau; pedir(); },
    aproximar(perto) { zoomAlvo = perto ? 1.55 : 1; pedir(); },
    destruir() {
      vivo = false; cancelAnimationFrame(quadro); window.clearTimeout(ocio); tamanho.disconnect(); janela?.disconnect(); document.removeEventListener('visibilitychange', aba);
      toque.removeEventListener('pointerdown', desce); toque.removeEventListener('pointermove', move); toque.removeEventListener('pointerup', sobe); toque.removeEventListener('pointercancel', sobe);
      tela.removeAttribute('aria-hidden');
      // Material não é descartado: o renderizador é compartilhado, e apagar o
      // programa o recompilaria na próxima visita (ver `descartar` em estudio3d).
      cena.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose(); const mt = m.material as THREE.MeshBasicMaterial | undefined; if (mt && !Array.isArray(mt)) { mt.map?.dispose(); (mt as unknown as THREE.ShaderMaterial).uniforms?.mapa?.value?.dispose?.(); } });
      largarBichos(); imagem.destruir(); sol.dispose(); renderer.renderLists.dispose(); renderer.setClearColor(0x000000, 0); if (tela.parentElement === raiz) tela.remove();
    },
  };
}
