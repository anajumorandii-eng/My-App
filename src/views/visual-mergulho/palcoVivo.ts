import * as THREE from 'three';
import { rendererCompartilhado } from '../../features/daily-plan/cenas/estudio3d';
import type { Palco } from '../visual-narrativa/palco';
import { desvioDoQuadro, quadroLivre } from '../visual-narrativa/lugar';
import type { TemaDaNarrativa } from '../visual-narrativa/tinta';
import { criarImagem } from '../visual-narrativa/imagem';
import { criarAr, criarMeio, criarPoeira, type Ar } from './tecido';
import { luzDoTom } from './tom';
import type { AtoVivo, Mergulho } from './tipos';
import { suave, Vivo } from './vivo';

const DURA = 10, VOO = 2.8, VISITA = 5.4, GRAU = Math.PI / 180;

export interface LugarMontado { vivo: Vivo; atualizar: (tempo: number, fase: number, d: number) => void; de: number; atos: number }

/** Atos seguidos com o mesmo `lugar` dividem o cenário; o primeiro deles é o dono. */
export const donoDoLugar = (atos: readonly AtoVivo[], i: number) => { let d = i; while (d > 0 && atos[d - 1].lugar === atos[i].lugar) d--; return d; };
export function montarLugar(m: Mergulho, i: number, ar: Ar = criarAr()): LugarMontado {
  const de = donoDoLugar(m.atos, i); let atos = 1; while (m.atos[de + atos]?.lugar === m.atos[de].lugar) atos++;
  const vivo = new Vivo(ar, 17 + de * 53); return { vivo, atualizar: m.atos[de].lugar(vivo), de, atos };
}

/** Lê os planos do ato em `u`, com passagem macia entre um e outro. */
export function planoEm(ato: AtoVivo, u: number, de: THREE.Vector3, para: THREE.Vector3) {
  const p = ato.planos; let k = 0; while (k < p.length - 2 && u > p[k + 1].u) k++;
  const a = p[k], b = p[Math.min(k + 1, p.length - 1)], w = b.u > a.u ? suave((u - a.u) / (b.u - a.u)) : 1;
  de.set(...a.de).lerp(new THREE.Vector3(...b.de), w); para.set(...a.para).lerp(new THREE.Vector3(...b.para), w);
}

/**
 * O palco do mergulho: a câmera está dentro do lugar e o processo acontece em
 * volta dela. Obedece à mesma interface do palco das narrativas, então os
 * controles, a voz, a tela inteira e a linha do tempo são os que a Ana Júlia
 * já aprovou em Humanas; o que muda é o mundo.
 */
export function criarPalcoVivo(raiz: HTMLElement, m: Mergulho, rotulos: HTMLElement, inicial: { tema: TemaDaNarrativa; parado: boolean; pausado: boolean; ato: number; area?: HTMLElement }): Palco {
  const { renderer } = rendererCompartilhado(), tela = renderer.domElement;
  // Na página inteira a cena fica atrás de tudo: quem recebe o dedo é o trecho livre dela.
  const area = inicial.area, toque = area ?? tela;
  // Com a cena atrás de um teste, a área some: vale a última medida, para a peça não pular de lugar.
  let livre = { x: 0, y: 0, largura: 0, altura: 0 };
  toque.style.touchAction = 'pan-y'; toque.style.cursor = 'grab'; tela.setAttribute('aria-hidden', 'true'); raiz.prepend(tela);
  const cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, .12, 150), ar = criarAr(), imagem = criarImagem(renderer), meio = criarMeio(ar), poeira = criarPoeira(ar);
  cena.add(meio, poeira);
  let { tema, parado, pausado } = inicial, atual = inicial.ato, passeio = false, focado: number | null = null;
  let vivo = true, visivel = true, quadro = 0, ultimo = 0, largura = 1, altura = 1, tempo = 20, desde = 0, voo = 1, saindo: number | null = null, giro = 0, giroAlvo = 0, inclina = 0, inclinaAlvo = 0, zoom = 1, zoomAlvo = 1, corte = true, fase = 0;
  const de = new THREE.Vector3(), para = new THREE.Vector3(), quer = new THREE.Vector3(), olha = new THREE.Vector3(), aux = new THREE.Vector3(), braco = new THREE.Spherical();

  const lugares = new Map<number, LugarMontado>();
  const lugarDe = (i: number) => { const d = donoDoLugar(m.atos, i); let l = lugares.get(d); if (!l) { l = montarLugar(m, d, ar); l.vivo.grupo.visible = false; cena.add(l.vivo.grupo); lugares.set(d, l); } return l; };
  const pontoDe = (l: LugarMontado, em: string | readonly number[]) => { if (typeof em !== 'string') return aux.set(em[0], em[1], em[2]); const p = l.vivo.pontos.get(em); return typeof p === 'function' ? aux.copy(p()) : p ? p.getWorldPosition(aux) : aux.set(0, 0, 0); };
  const dura = (i: number) => m.atos[i].dura ?? DURA;

  const luzA = { nome: '', v: luzDoTom(m.atos[atual].tom, tema) };
  function acender(d: number) {
    const chave = m.atos[saindo !== null && voo < .5 ? saindo : atual].tom + tema; if (luzA.nome !== chave) { luzA.nome = chave; luzA.v = luzDoTom(chave.slice(0, -tema.length) as AtoVivo['tom'], tema); }
    const u = corte || parado || (voo < 1 && voo >= .45 && voo <= .6) ? 1 : 1 - Math.exp(-d * 2), l = luzA.v;
    ar.alto.value.lerp(l.alto, u); ar.baixo.value.lerp(l.baixo, u); ar.clarao.value.lerp(l.clarao, u); ar.chave.value.lerp(l.chave, u); ar.borda.value.lerp(l.borda, u); ar.vista.value += (l.vista - ar.vista.value) * u;
  }

  function enquadrar(i: number, u: number, d: number, seco: boolean) {
    const ato = m.atos[i], l = lugarDe(i), pontos = ato.rotulos ?? [], comeca = dura(i) * .75, parada = Math.floor((desde - comeca) / VISITA);
    const n = i !== atual || voo < 1 ? null : focado ?? (passeio && !parado && desde > comeca && parada < pontos.length ? parada : null);
    planoEm(ato, u, quer, olha);
    if (n !== null && pontos[n]) {
      const alvo = pontoDe(l, pontos[n].em).clone(), dir = quer.clone().sub(alvo); const dist = pontos[n].d ?? 3; dir.setLength(dist); dir.y = Math.max(dir.y, -.2 * dist); quer.copy(alvo).add(dir); olha.copy(alvo);
    }
    const k = seco ? 1 : 1 - Math.exp(-d * (n !== null ? 1.6 : 2.2)); de.lerp(quer, k); para.lerp(olha, k);
    aux.copy(de).sub(para); braco.setFromVector3(aux); const vaga = parado ? 0 : 1;
    braco.theta += giro + Math.sin(tempo * .13) * .05 * vaga; braco.phi = THREE.MathUtils.clamp(braco.phi - inclina + Math.sin(tempo * .17 + 1) * .025 * vaga, .12, Math.PI - .12);
    // Em pé, a cena caberia só pelo meio: a câmera recua pela proporção.
    braco.radius *= THREE.MathUtils.clamp(1.32 / camera.aspect, .92, 1.6) / zoom;
    camera.position.setFromSpherical(braco).add(para); camera.lookAt(para); ar.foco.value = braco.radius;
  }

  function posicionarRotulos(opaco: number, l: LugarMontado) {
    rotulos.style.opacity = String(opaco); if (opaco <= 0) return;
    const cx = quadroLivre(raiz, area), postas: { a: number; b: number; c: number; d: number }[] = [];
    for (const el of (area ?? raiz).querySelectorAll<HTMLElement>('[data-nv-obstaculo]')) { const r = el.getBoundingClientRect(); if (r.width) postas.push({ a: r.left - cx.telaEsq - 6, b: r.right - cx.telaEsq + 6, c: r.top - cx.telaTopo - 4, d: r.bottom - cx.telaTopo + 4 }); }
    (m.atos[atual].rotulos ?? []).forEach((r, i) => {
      const el = rotulos.children[i] as HTMLElement | undefined; if (!el) return;
      pontoDe(l, r.em).project(camera); const w = el.offsetWidth, h = el.offsetHeight, px = (aux.x + 1) / 2 * largura, py = (1 - aux.y) / 2 * altura, fora = aux.z >= 1 || px < -30 || px > largura + 30 || py < -30 || py > altura + 30;
      const x = THREE.MathUtils.clamp(px, cx.esq + w / 2 + 8, Math.max(cx.esq + w / 2 + 8, cx.dir - w / 2 - 8)); let y = THREE.MathUtils.clamp(py - 26, cx.topo + h + 6, Math.max(cx.topo + h + 6, cx.base - 6));
      for (let n = 0; n < 8; n++) { const q = postas.find(z => x - w / 2 < z.b && x + w / 2 > z.a && y - h < z.d && y > z.c); if (!q) break; y = q.d + h + 3; }
      const some = fora || y > cx.base - 2; if (!some) postas.push({ a: x - w / 2, b: x + w / 2, c: y - h, d: y });
      el.style.transform = `translate(${x - w / 2 - cx.esq}px,${y - h - cx.topo}px)`; el.style.visibility = some ? 'hidden' : 'visible';
      // O fio liga o nome à peça mesmo quando o nome precisou desviar do texto.
      const dx = px - x, dy = py - y; el.style.setProperty('--fio', `${dy > 6 ? Math.min(190, Math.hypot(dx, dy)) : 0}px`); el.style.setProperty('--giro', `${Math.atan2(-dx, dy)}rad`);
    });
  }

  let mexeu = -1e9, lentos = 0, medidos = 0, folga = 1;
  function aliviar(d: number, anda: boolean) {
    if (!anda || voo < 1 || d <= 0) return; medidos++; if (d > .036) lentos++;
    if (medidos < 50) return; if (lentos > 32) { if (!imagem.leve) imagem.leve = true; else if (folga > .6) { folga -= .2; medir(); } } medidos = lentos = 0;
  }

  function desenhar(agora: number) {
    quadro = 0; if (!vivo) return;
    const d = ultimo ? Math.min(.05, Math.max(0, agora - ultimo) / 1000) : 0, anda = !parado && !pausado; ultimo = agora;
    if (anda) tempo += d;
    voo = parado ? 1 : Math.min(1, voo + d / VOO); if (voo >= 1) saindo = null;
    const s = parado ? 1 : 1 - Math.exp(-d * 7); giro += (giroAlvo - giro) * s; inclina += (inclinaAlvo - inclina) * s; zoom += (zoomAlvo - zoom) * s;
    const antes = saindo !== null && voo < .5, i = antes ? saindo! : atual, l = lugarDe(i), k = i - l.de; if (anda && !antes) desde += d;
    const u = Math.min(1, desde / dura(i));
    // A fase do lugar persegue o ato: pular para trás rebobina o processo à vista, em vez de cortar.
    const alvo = parado ? k + (m.atos[i].retrato ?? 1) : k + u;
    if (corte || parado) fase = alvo; else if (!antes) { const falta = alvo - fase, passo = Math.abs(falta) > .06 ? d * 1.15 : Math.abs(falta); fase += Math.sign(falta) * Math.min(Math.abs(falta), anda ? passo : 0); }
    acender(d);
    ar.tempo.value = parado ? 21 : tempo; l.atualizar(ar.tempo.value, fase, anda ? d : 0); for (const [, x] of lugares) x.vivo.grupo.visible = x === l; l.vivo.grupo.updateMatrixWorld(true);
    enquadrar(i, parado ? m.atos[i].retrato ?? 1 : antes ? 1 : u, d, corte || parado);
    corte = false;
    if (saindo !== null) {
      // Primeira metade: mergulha na névoa. Segunda: sai dela já no outro lugar.
      const w = antes ? suave(voo * 2) : suave((1 - voo) * 2); aux.copy(camera.position).sub(para); camera.position.copy(para).addScaledVector(aux, antes ? 1 - .42 * w : 1 + .5 * w); ar.fecha.value = suave(w * 1.25);
    } else ar.fecha.value = 0;
    camera.updateMatrixWorld(); meio.position.copy(camera.position);
    imagem.desenhar(cena, camera, { foco: camera.position.distanceTo(para), dentro: false, tempo, ar: ar.clarao.value, une: 0, semContato: true, abre: 1.25 });
    aliviar(d, anda);
    posicionarRotulos(saindo === null ? parado ? 1 : suave((desde - .6) / .9) : 0, l);
    const assentando = voo < 1 || Math.abs(giroAlvo - giro) + Math.abs(inclinaAlvo - inclina) + Math.abs(zoomAlvo - zoom) > .002 || agora - mexeu < 3200;
    if (anda || assentando) pedir(); else ultimo = 0;
  }
  function pedir() { if (vivo && visivel && !document.hidden && !quadro) quadro = requestAnimationFrame(desenhar); }

  function medir() {
    largura = raiz.clientWidth; altura = raiz.clientHeight; if (!largura || !altura) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, 1600 / largura) * folga); renderer.setSize(largura, altura, false); tela.style.width = tela.style.height = '100%';
    const p = renderer.getPixelRatio(); imagem.medir(largura * p, altura * p); (poeira.material as THREE.ShaderMaterial).uniforms.tela.value = altura * p;
    if (!area || area.clientWidth || !livre.largura) livre = desvioDoQuadro(raiz, area); camera.aspect = largura / altura; const estreita = livre.largura < 980;
    camera.setViewOffset(largura, altura, livre.x - (estreita ? 0 : livre.largura * .12), livre.y + livre.altura * (estreita ? .19 : .02), largura, altura); camera.updateProjectionMatrix(); pedir();
  }
  const tamanho = new ResizeObserver(medir); tamanho.observe(raiz); if (area) tamanho.observe(area);
  const janela = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ultimo = 0; pedir(); }); janela?.observe(raiz);
  const aba = () => { ultimo = 0; pedir(); }; document.addEventListener('visibilitychange', aba);
  let arrasto: { x: number; y: number } | null = null;
  const desce = (e: PointerEvent) => { if (e.target !== toque) return; arrasto = { x: e.clientX, y: e.clientY }; toque.setPointerCapture?.(e.pointerId); toque.style.cursor = 'grabbing'; };
  const move = (e: PointerEvent) => { if (!arrasto) return; giroAlvo -= (e.clientX - arrasto.x) * .006; if (e.pointerType === 'mouse') inclinaAlvo = THREE.MathUtils.clamp(inclinaAlvo + (e.clientY - arrasto.y) * .004, -.9, .9); arrasto = { x: e.clientX, y: e.clientY }; pedir(); };
  const sobe = () => { arrasto = null; toque.style.cursor = 'grab'; };
  toque.addEventListener('pointerdown', desce); toque.addEventListener('pointermove', move); toque.addEventListener('pointerup', sobe); toque.addEventListener('pointercancel', sobe);

  let ocio = 0;
  const adiantar = () => { window.clearTimeout(ocio); if (atual + 1 < m.atos.length) ocio = window.setTimeout(() => { if (vivo) lugarDe(atual + 1); }, 1200); };
  medir(); adiantar(); pedir();

  return {
    irPara(i, seco = false) {
      if (i === atual) { desde = 0; if (voo >= 1) mexeu = performance.now(); pedir(); return; }
      const mesmo = donoDoLugar(m.atos, i) === donoDoLugar(m.atos, atual); saindo = mesmo || seco || parado ? null : atual; voo = saindo === null ? 1 : 0; if (!mesmo) { fase = i - donoDoLugar(m.atos, i); corte = saindo === null; }
      atual = i; focado = null; desde = 0; giroAlvo = inclinaAlvo = 0; zoomAlvo = 1; rotulos.style.opacity = '0'; ultimo = 0; adiantar(); pedir();
    },
    configurar(o) { tema = o.tema; parado = o.parado; pausado = o.pausado; if (o.passeio && !passeio && voo >= 1) desde = Math.min(desde, 1); passeio = o.passeio; if (passeio) focado = null; ultimo = 0; mexeu = performance.now(); pedir(); },
    focar(i) { focado = i; mexeu = performance.now(); giroAlvo = inclinaAlvo = 0; zoomAlvo = 1; pedir(); },
    girar(g) { giroAlvo += g * GRAU; pedir(); },
    aproximar(perto) { zoomAlvo = perto ? 1.55 : 1; pedir(); },
    destruir() {
      vivo = false; cancelAnimationFrame(quadro); window.clearTimeout(ocio); tamanho.disconnect(); janela?.disconnect(); document.removeEventListener('visibilitychange', aba);
      toque.removeEventListener('pointerdown', desce); toque.removeEventListener('pointermove', move); toque.removeEventListener('pointerup', sobe); toque.removeEventListener('pointercancel', sobe);
      tela.removeAttribute('aria-hidden');
      cena.traverse(o => { const x = o as THREE.Mesh; x.geometry?.dispose(); (x as unknown as THREE.InstancedMesh).isInstancedMesh && (x as unknown as THREE.InstancedMesh).dispose(); const mt = x.material as THREE.Material | undefined; if (mt && !Array.isArray(mt)) mt.dispose(); });
      imagem.destruir(); renderer.renderLists.dispose(); renderer.setClearColor(0x000000, 0); if (tela.parentElement === raiz) tela.remove();
    },
  };
}
