import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { caixa, folhaCortada } from '../pecasPlanta';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, lamina, O2, RAIZ, relva, TERRA } from '../pecasEcologia';
import { feixeDeTubos } from '../pecasFungos';
import { CLOROPLASTO } from '../pecasBotanica';
import { NUCLEO } from '../pecasMicrobios';
import { guardas } from '../pecasTecidoVegetal';

const { sin, cos, PI } = Math;

const PELE: Partial<OpcoesDoTecido> = { contorno: .3, lustro: .3, relevo: .06, borda: '#fff0d8' };
const CLARA_NINFEIA = 'cor = pow(cor, vec3(.55)) * 1.3; cor = mix(cor, vec3(.3, .6, .16), .35);';
const CO2 = { cor: '#ffffff', luz: .4, contorno: 1, borda: '#ffd8c8', relevo: 0 };
const poe = (v: Vivo, nome: Parameters<typeof criatura>[1], D: number, em: [number, number, number], gira: [number, number, number], o: Partial<OpcoesDoTecido> = PELE) => { const G = v.grupoVazio({ em, gira }); G.add(criatura(v, nome, D, {}, o)); return G; };
/** Broto que sai de uma gema: haste torta e duas folhinhas. */
const broto = (v: Vivo, pai: THREE.Object3D, em: THREE.Vector3, L: number, a: number) => { const G = v.grupoVazio({ pai, em: [em.x, em.y, em.z], gira: [0, 0, a] }); v.tubo([v3(0, -L * .15, 0), v3(L * .05, L * .3, .02), v3(-L * .03, L * .65, .04), v3(0, L, .03)], L * .08, { cor: '#c8d88a', mancha: '#a85a9a', manchas: .5, contorno: .5, lustro: .4, relevo: .1 }, { pai: G }, 40, 14); const f = bola(1, 18); v.muitas(f, { cor: '#7ac84a', mancha: '#4a9a34', manchas: .5, contorno: .6, borda: '#f4ffd8', relevo: .2 }, 5, (i, o) => { const s = i % 2 ? 1 : -1; o.position.set(s * L * .14 * (i < 4 ? 1 : 0), L * (.62 + i * .1), .04); o.rotation.z = -s * .9; o.scale.set(L * .07, L * .2, L * .03); }, { pai: G }); return G; };

const olhos: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#4a3018', '#241408'); const po = poeira(v, 140, '#ffe8c0', .024), A = poe(v, 'batata', 3.5, [4.6, -1.65, .5], [.1, .5, -.2]), B = poe(v, 'batata-doce', 5, [7.35, -1.7, .1], [.12, .25, 0]);
  const g = [v3(-.35, .92, .35), v3(.5, .78, .45), v3(.95, .25, .5)]; g.forEach((q, i) => broto(v, A, q, .75 - i * .13, [.25, -.2, -.75][i])); bosque(v, 'batata', .9, [[2.4, -2.4, 1, 1], [9.9, -3, 1.1, 2], [6, -3.4, 1, 3], [6.9, -3, .8, 5]], Y, PELE);
  v.ponto('gema', () => A.localToWorld(v3(.5, .85, .6))); v.ponto('batata', () => A.localToWorld(v3(-.9, -.1, .9))); v.ponto('doce', () => v3(7.1, -1.2, .8)); v.ponto('fina', () => v3(7.9, -2.5, .8)); return t => { po(t); A.rotation.y = .5 + .06 * sin(t * .4); };
};

const tipos: Lugar = v => {
  const T = -.75, zf = .2; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); relva(v, T, zf, 130); const po = poeira(v, 100, '#fff4d0', .022); feixes(v, 6, 4, 6.6, '#fff4c8'); bosque(v, 'butia', 4.2, [[5.9, -2.6, 1, 0]], T); bosque(v, 'milho', 2.9, [[4, -.5, 1, 1], [4.7, -.9, 1.05, 3]], T, { cor: '#7d9a3a', mancha: '#4d6a22', manchas: .5, contorno: .3, relevo: .15 }); bosque(v, 'arvore', 9, [[1, -11], [6, -13], [13, -12]], T);
  const G = poe(v, 'gengibre', 2.3, [4.5, -2.1, zf + .6], [.6, .2, .1]), C = poe(v, 'cebola', 2.1, [6.45, -1.45, zf + .3], [.05, .4, 0]); poe(v, 'batata', 1.5, [8.15, -2.15, zf + .35], [.2, 1, .3]); broto(v, G, v3(-.35, .5, .1), .8, .1);
  feixeDeTubos(v, Array.from({ length: 22 }, (_, i) => { const a = (i / 21 - .5) * 2, L = .5 + .25 * ((i * .618) % 1); return Array.from({ length: 5 }, (_, k) => { const u = k / 4; return v3(6.45 + sin(a) * L * u, -2.2 - cos(a) * L * u, zf + .3 + .05 * sin(i + u * 4)); }); }), (_, u) => .018 * (1 - .7 * u), RAIZ, undefined, 24, 7); feixeDeTubos(v, [-.2, -.05, .1, .22].map((a, i) => [v3(6.45, -.75, zf + .3), v3(6.45 + a * 1.2, -.1, zf + .3), v3(6.45 + a * 4, .65 + .2 * (i % 2), zf + .35)]), (_, u) => .07 * (1 - .8 * u), { cor: '#5a9a3a', mancha: '#3a7a2a', manchas: .4, contorno: .5, lustro: .4 }, undefined, 34, 10); feixeDeTubos(v, [[v3(8.15, -.8, zf + .2), v3(8.05, -1.2, zf + .3), v3(8.15, -1.6, zf + .3)]], () => .03, RAIZ, undefined, 20, 8);
  v.ponto('estipe', () => v3(5.9, .15, -2.4)); v.ponto('colmo', () => v3(4, .1, -.3)); v.ponto('rizoma', () => G.localToWorld(v3(-.2, .1, .5))); v.ponto('bulbo', () => C.localToWorld(v3(0, -.2, .6))); return po;
};

const dentro: Lugar = v => {
  const po = poeira(v, 140, '#fbffe0', .022); const F = folhaCortada(v, 5.6, { em: [6.2, -1.05, -.4], gira: [.12, -.18, 0], escala: .82 }), g = corrente(v, bola(1, 12), CO2, 40, .06, (i, u) => { const e = F.estomato(), a = sin(i * 2.4), m = Math.min(1, u * 2), n = Math.max(0, u * 2 - 1); return v3(e.x + a * (1 - m) * 1.3 + n * 1.6 * sin(i * 1.7), e.y - (1 - m) * 1.1 + n * (1 + .5 * cos(i)), e.z + .15 + .2 * cos(i)); }, .08);
  v.ponto('pal', () => F.palica(.22)); v.ponto('lac', F.lacuna); v.ponto('xil', F.xilema); v.ponto('est', F.estomato); return t => { po(t); g(t); F.abre.value = .8 + .2 * sin(t * .5); F.mover(t); F.rotation.y = -.18 + .06 * sin(t * .3); };
};

const deserto: Lugar = v => {
  const Y = -3; chao(v, Y, '#d8a058', '#a86a30'); const po = poeira(v, 170, '#ffe0a8', .03); feixes(v, 5, 4, 7, '#ffe0a0'); bosque(v, 'cacto', 5.2, [[7.9, -1.6, 1, 1], [10.6, -5, 1, 2], [2.4, -6.5, .9, 0], [5.8, -8, 1, 3]], Y, PELE); const P = poe(v, 'palma', 4.4, [4.9, -1.35, .3], [0, .3, 0]); encosta(P, Y - .06); const L = poe(v, 'lagarto', 1.7, [6.6, -2.7, 1.6], [0, .6, 0]); encosta(L, Y); bosque(v, 'folhas-secas', 1.4, [[3.4, 1.3, 1, 0], [8.8, .9, .9, 2]], Y, PELE);
  v.ponto('espinho', () => v3(4.45, .35, .8)); v.ponto('caule', () => v3(5.2, -1.2, 1)); v.ponto('cuticula', () => v3(7.9, -.4, -1)); return t => { po(t); P.rotation.y = .3 + .03 * sin(t * .6); };
};

const noite: Lugar = v => {
  const po = poeira(v, 150, '#d8d8ff', .022); const lua = v.malha(bola(.55, 40), { cor: '#f4f0e0', mancha: '#c8c4b8', manchas: .7, luz: .5, relevo: .3, contorno: .3 }, { em: [4.9, 1.05, -5] }), sol = v.malha(bola(.7, 30), { cor: '#ffd84a', luz: 1.2, contorno: .8, relevo: 0 }, { em: [4.9, 1.05, -5] });
  const C = v.grupoVazio({ em: [6.9, -1.35, 0], gira: [.05, -.12, 0] }), VIDRO: OpcoesDoTecido = { cor: '#a4d870', opaco: .16, contorno: 1.2, borda: '#f0ffd0', lustro: .8, relevo: .05 }; v.malha(caixa(3.9, 3.2, 2.2, .34, 34), VIDRO, { pai: C, ordem: 8 }); v.malha(caixa(2.5, 2, 1.3, .5, 30), { cor: '#b87af8', mancha: '#7a4ad8', manchas: .4, opaco: .3, contorno: 1.1, borda: '#f0e0ff', lustro: .9, relevo: .06 }, { pai: C, em: [.3, .05, -.1], ordem: 6 });
  v.muitas(bola(1, 18), { ...CLOROPLASTO, luz: .08 }, 18, (i, o) => { const a = i / 18 * PI * 2 + .1; o.position.set(cos(a) * 1.66 + .02, sin(a) * 1.33, .35 * sin(i * 2)); o.rotation.z = a; o.scale.set(.11, .24, .2); }, { pai: C }); v.malha(bola(.3, 24), NUCLEO, { pai: C, em: [-1.3, .95, .3] });
  const S = guardas(v, .8, { em: [4.05, -1.35, .1], gira: [.25, .55, PI / 2] }), boca = S.poro(), co = corrente(v, bola(1, 12), CO2, 46, .075, (i, u) => { const m = Math.min(1, u * 2), n = Math.max(0, u * 2 - 1), fim = C.localToWorld(v3(-.6 + .4 * sin(i), .8 * sin(i * 1.7), .5)); return n > 0 ? boca.clone().lerp(fim, n) : v3(mistura(2.5, boca.x, m), mistura(-1.35 + 1.4 * sin(i * 2.4), boca.y, m), mistura(.6 + .5 * cos(i), boca.z, m)); }, .1);
  const n = 90, onde = Array.from({ length: n }, () => v3(v.entre(-.85, 1.4), v.entre(-.75, .8), v.entre(-.3, .4))), m = v.muitas(v.proteina(.1, 8, 2), { cor: '#ff5a9a', luz: .35, contorno: .9, borda: '#ffe0ee', lustro: .8 }, n, () => {}, { pai: C }), o = new THREE.Object3D(), luz = corrente(v, bola(1, 8), { cor: '#ffe88a', luz: 1, contorno: .3, relevo: 0 }, 60, .035, (i, u) => v3(4.9, 1.05, -5).lerp(C.localToWorld(v3(cos(i) * 1.5, 1.2 * sin(i * 1.3), .3)), u), .16);
  v.ponto('poro', () => boca.clone().add(v3(0, .35, .2))); v.ponto('vacuolo', () => C.localToWorld(v3(.5, .55, .7))); v.ponto('cloro', () => C.localToWorld(v3(1.62, -.45, .5))); return t => {
    po(t); const u = (((t - 21) / 16 + .32) % 1 + 1) % 1, d = suave(trecho(u, .46, .54)) * (1 - suave(trecho(u, .95, 1))); S.abre.value = 1 - d; lua.scale.setScalar(Math.max(.001, 1 - d)); sol.scale.setScalar(Math.max(.001, d)); co(t, (1 - d) * trecho(u, 0, .04)); luz(t, d); const cheio = d > .02 || u > .46 ? 1 - trecho(u, .54, .95) : trecho(u, .04, .46);
    for (let i = 0; i < n; i++) { o.position.copy(onde[i]); o.position.x += .05 * sin(t + i); o.position.y += .05 * cos(t * .8 + i * 2); o.rotation.set(t * .3 + i, i, 0); o.scale.setScalar(Math.max(.0001, Math.min(1, cheio * n - i))); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
};

const lagoa: Lugar = v => {
  const A = -.55; feixes(v, 7, 4, A, '#e8ffe8'); const po = poeira(v, 160, '#d8fff0', .022); lamina(v, A, '#9ae0d8', { opaco: .5 }); chao(v, -4.3, '#3a4a34', '#1a2418'); poe(v, 'ninfeia', 6.4, [7.3, A - .95, -.9], [.1, .4, 0], { ...PELE, pinta: CLARA_NINFEIA }); bosque(v, 'ninfeia', 7, [[2.6, -6, 1, 1], [11.6, -6.5, 1, 2], [6.6, -9, 1, 3]], -4.1, { pinta: CLARA_NINFEIA });
  const G = v.grupoVazio({ em: [4.95, -2, .7], gira: [.95, -.25, -.2] }), R = 1.15, cano = new THREE.CylinderGeometry(R, R, 2.2, 90, 1); v.malha(cano, { cor: '#a8d870', mancha: '#6aa844', manchas: .4, relevo: .1, grao: 3, contorno: .4, borda: '#f8ffd8', lustro: .5, lado: THREE.DoubleSide, pinta: `if (vG.y > 1.05) { vec2 q = vG.xz / ${R.toFixed(2)}; float r = length(q), a = atan(q.y, q.x), d = 9.; for (int i = 0; i < 4; i++) { float k = float(i) * 1.5708 + .4; d = min(d, length(q - .42 * vec2(cos(k), sin(k))) / .3); } for (int i = 0; i < 12; i++) { float k = float(i) * .5236; d = min(d, length(q - .8 * vec2(cos(k), sin(k))) / .125); } if (d < 1.) discard; vec2 h = q * 15.; h.x += step(1., mod(h.y, 2.)) * .5; vec2 f = abs(fract(h) - .5); cor = mix(mix(vec3(.62, .82, .36), vec3(.34, .6, .2), smoothstep(.86, .98, r)), vec3(.95, 1., .75), smoothstep(.36, .48, max(f.x, f.y)) * .7); }` }, { pai: G });
  const poco = new THREE.CylinderGeometry(1, 1, 2, 30, 1, true); v.muitas(poco, { cor: '#8ac45a', mancha: '#4a8a34', manchas: .4, contorno: .5, lustro: .4, relevo: .15, lado: THREE.BackSide }, 16, (i, o) => { const g4 = i < 4, k = g4 ? i * PI / 2 + .4 : (i - 4) * PI / 6, d = (g4 ? .42 : .8) * R, r = (g4 ? .3 : .125) * R; o.position.set(cos(k) * d, .08, sin(k) * d); o.scale.set(r, 1, r); }, { pai: G });
  const ar = corrente(v, O2.g, O2.o, 34, .85, (i, u) => { const k = (i % 4) * PI / 2 + .4; return G.localToWorld(v3(cos(k) * .42 * R + .14 * sin(i * 2), 2.4 - 3 * u, sin(k) * .42 * R + .14 * cos(i * 3))); }, .1);
  v.ponto('cima', () => v3(7, A + .25, .2)); v.ponto('aeren', () => G.localToWorld(v3(-.5, 1.15, .5))); v.ponto('haste', () => v3(7.45, -1.75, -.6)); return t => { po(t); ar(t); G.rotation.z = -.2 + .04 * sin(t * .5); };
};

const mangue: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#5a4a3a', '#2a2018'); const po = poeira(v, 140, '#fff0d0', .024); feixes(v, 6, 4, 7, '#fff0c8'); const LENHO: Partial<OpcoesDoTecido> = { relevo: .6, grao: 6, contorno: .25, lustro: .15, borda: '#ffe8c8', pinta: 'float n = texture(ruido, vec3(vG.x * 1.4, vG.y * .4, vG.z * 1.4)).r; cor = mix(vec3(.07, .035, .02), vec3(.34, .2, .12), n); cor = mix(cor, vec3(.05, .06, .03), smoothstep(-.9, -1.9, vP.y) * .6);' };
  poe(v, 'raiz-mangue', 9, [6.9, .6, -.8], [0, .5, 0], LENHO); for (const [x, z, a, k] of [[1.8, -7, 1, 8], [11.4, -5.5, 2.4, 9], [4.6, -10, 3.6, 9], [8.4, -12, 5, 9]] as const) poe(v, 'raiz-mangue', k, [x, .8, z], [0, a, 0], LENHO); lamina(v, Y + .12, '#7a9a8a', { em: [4, -16], tam: [60, 24], opaco: .5 });
  const pes = Array.from({ length: 46 }, (_, i) => { const a = i * 2.39996, r = 1.1 + .42 * Math.sqrt(i); return [6.3 + cos(a) * r * 1.1, Math.min(1.9, -.1 + sin(a) * r * .75), .45 + .5 * ((i * .618) % 1)] as const; }); feixeDeTubos(v, pes.map(([x, z, h], i) => [v3(x, Y - .15, z), v3(x + .03 * sin(i), Y + h * .55, z + .02), v3(x + .06 * sin(i * 2), Y + h, z)]), (_, u) => .06 * (1 - .75 * u), { cor: '#a8866a', mancha: '#5a4434', manchas: .6, contorno: .4, borda: '#fff0d8', relevo: .4, grao: 8 }, undefined, 20, 9);
  const C = poe(v, 'caranguejo', 1.5, [4.3, -2.4, 1.7], [0, .5, 0]); encosta(C, Y); const ar = corrente(v, O2.g, O2.o, 60, .75, (i, u) => { const [x, z, h] = pes[i % 30], w = Math.min(1, u * 1.5), topo = Y + h; return v3(x + (1 - w) * .7 * sin(i * 2.4), topo + (1 - w) * 1.3 - Math.max(0, u - .667) * 3 * h, z + .06 + (1 - w) * .5 * cos(i)); }, .08);
  v.ponto('pneu', () => v3(5.1, -2.1, 1.3)); v.ponto('escora', () => v3(6.5, -1.2, -.2)); v.ponto('lodo', () => v3(7.8, -2.75, 1.6)); return t => { po(t); ar(t); C.position.x = 4.3 + .12 * sin(t * .7); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const caulesEFolhas: Mergulho = {
  id: 'summary-biologia-morfofisiologia-vegetal-caules-e-folhas', materia: 'biologia', nome: 'O corpo que a planta inventou',
  orgaos: ['batata', 'batata-doce', 'gengibre', 'cebola', 'butia', 'milho', 'arvore', 'cacto', 'palma', 'lagarto', 'folhas-secas', 'ninfeia', 'raiz-mangue', 'caranguejo'],
  atos: [
    { trilho: 'Duas batatas', quando: 'Depois da colheita', onde: 'Sobre a terra', titulo: ['Mesmo nome,', 'órgãos diferentes.'], tom: 'campo', lugar: olhos, dura: 14,
      texto: 'As duas crescem embaixo da terra e guardam amido, mas só uma é caule. A batata-inglesa tem olhos, que são gemas: de cada um pode brotar uma planta nova. A batata-doce não tem nós nem gemas. É uma raiz que engordou.',
      gancho: 'Que outros caules se escondem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gema', em: 'gema', d: 4, nota: 'É a marca do caule. Onde há nó e gema, há caule.' }, { t: 'Batata-inglesa: caule', em: 'batata', d: 4, nota: 'Tubérculo: caule subterrâneo cheio de reserva.' }, { t: 'Batata-doce: raiz', em: 'doce', d: 4, nota: 'Raiz tuberosa, como a mandioca. Brota sem ter gemas fixas.' }, { t: 'Raízes finas', em: 'fina', d: 4, nota: 'Saem do próprio corpo dela, como em outras raízes.' }],
      previsao: { pergunta: 'A batata-inglesa está debaixo da terra. Isso faz dela uma raiz?', opcoes: ['Não', 'Sim'], certa: 0, porque: 'O que define o órgão é a estrutura: ela tem nós e gemas, então é caule.' } },
    { trilho: 'Tipos de caule', quando: 'Na horta', onde: 'Acima e abaixo do chão', titulo: ['O caule', 'muda de roupa.'], tom: 'mata', lugar: tipos, dura: 14,
      texto: 'O caule sustenta, conduz a seiva e às vezes guarda reserva. O gengibre é um rizoma, que corre deitado sob a terra. Na cebola, o caule é um disco pequeno no fundo, e as camadas são folhas. Palmeira tem estipe, sem galhos. Milho e cana têm colmo, com nós marcados.',
      gancho: 'E a folha, como é por dentro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Estipe', em: 'estipe', d: 4, nota: 'Não se ramifica. As folhas ficam só no alto.' }, { t: 'Colmo', em: 'colmo', d: 4, nota: 'De cada nó sai uma folha. Bambu e cana são assim.' }, { t: 'Rizoma', em: 'rizoma', d: 4, nota: 'A bananeira também tem um. O que se vê em pé são folhas.' }, { t: 'Bulbo', em: 'bulbo', d: 4, nota: 'O que se come são folhas carnosas em volta do caule.' }] },
    { trilho: 'Folha', quando: 'Com sol alto', onde: 'No corte de uma folha', titulo: ['Fina para a luz,', 'fechada para a água.'], tom: 'linfa', lugar: dentro, dura: 14,
      texto: 'A folha vive um conflito: precisa de luz e de CO₂, mas não pode secar. Por isso é larga e fina. Em cima, a paliçada junta quase todos os cloroplastos. Embaixo, o parênquima lacunoso deixa vãos por onde o gás circula até chegar às células.',
      gancho: 'E onde quase não chove?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Paliçada', em: 'pal', d: 4, nota: 'Colunas em pé, coladas na face iluminada.' }, { t: 'Lacunoso', em: 'lac', d: 4, nota: 'Os vãos não são falha: são o corredor dos gases.' }, { t: 'Nervura', em: 'xil', d: 4, nota: 'Xilema em cima, com a água. Floema embaixo, com o açúcar.' }, { t: 'Estômato', em: 'est', d: 4, nota: 'Embaixo é mais fresco e sombreado: perde-se menos água.' }] },
    { trilho: 'Seca', quando: 'Meses sem chuva', onde: 'No semiárido', titulo: ['A folha virou', 'espinho.'], tom: 'campo', lugar: deserto, dura: 14,
      texto: 'No cacto, a folha encolheu até virar espinho. Quase não perde água e ainda defende. Quem faz a fotossíntese é o caule, verde, grosso e cheio de reserva. Plantas de lugar seco, as xerófitas, também têm cutícula espessa e estômatos escondidos em covinhas.',
      gancho: 'Quando ele abre os poros?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Espinho', em: 'espinho', d: 4, nota: 'É folha modificada. Não confunda com caule.' }, { t: 'Caule verde', em: 'caule', d: 4, nota: 'Chama-se cladódio: caule achatado que faz fotossíntese.' }, { t: 'Cutícula grossa', em: 'cuticula', d: 4, nota: 'Camada de cera que segura a água lá dentro.' }] },
    { trilho: 'Planta CAM', quando: 'Noite e dia', onde: 'Numa célula do cacto', titulo: ['Respira o CO₂', 'de madrugada.'], tom: 'profundo', lugar: noite, dura: 16,
      texto: 'Muitas plantas de seca abrem os estômatos só à noite, quando o ar está fresco e úmido. O CO₂ entra e fica guardado no vacúolo como ácido málico. De dia, com os poros fechados, ele sai do estoque e alimenta o ciclo de Calvin. O preço é crescer devagar.',
      gancho: 'E quando sobra água?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Estômato', em: 'poro', d: 4, nota: 'Aberto no escuro, fechado no sol. O contrário das outras.' }, { t: 'Ácido málico', em: 'vacuolo', d: 4, nota: 'Enche o vacúolo à noite e se esgota durante o dia.' }, { t: 'Cloroplasto', em: 'cloro', d: 4, nota: 'CAM separa as etapas no tempo. C4 separa no espaço.' }] },
    { trilho: 'Na água', quando: 'O ano todo', onde: 'Numa lagoa', titulo: ['Os poros', 'mudam de lado.'], tom: 'agua', lugar: lagoa, dura: 14,
      texto: 'Na folha que flutua, a face de baixo encosta na água, e por ali não entra gás do ar. Então os estômatos ficam na face de cima. O talo é cheio de canais de ar, o aerênquima, que faz a planta boiar e leva oxigênio até a raiz, enterrada no fundo.',
      gancho: 'E no lodo salgado?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Estômatos em cima', em: 'cima', d: 4, nota: 'É a exceção à regra: só ali existe ar para trocar.' }, { t: 'Aerênquima', em: 'aeren', d: 4, nota: 'Parênquima com grandes lacunas cheias de ar.' }, { t: 'Pecíolo', em: 'haste', d: 4, nota: 'Longo e flexível: acompanha o nível da água.' }] },
    { trilho: 'Mangue', quando: 'Na maré baixa', onde: 'No manguezal', titulo: ['Raízes que', 'sobem para respirar.'], tom: 'mata', lugar: mangue, dura: 14,
      texto: 'O lodo do mangue quase não tem oxigênio. Algumas raízes crescem para cima e saem da lama: são os pneumatóforos, que captam O₂ do ar. Outras servem de escora. E o sal que entra sai por glândulas nas folhas.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pneumatóforo', em: 'pneu', d: 4, nota: 'Pega oxigênio do ar, e não do solo. Cresce contra a gravidade.' }, { t: 'Raiz-escora', em: 'escora', d: 4, nota: 'Abre a base e segura a árvore no chão mole.' }, { t: 'Lodo sem oxigênio', em: 'lodo', d: 4, nota: 'As bactérias da lama consomem o O₂ antes da raiz.' }] },
  ],
  fecho: 'O estômato embaixo troca gases perdendo menos água. Na folha que flutua, ele sobe. A forma segue o que falta no ambiente.',
};
