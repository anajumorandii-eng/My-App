import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { bicamada, bolinhas, canal, Folha, passeio, soltos } from '../pecasMembrana';
import { formaDoNeuronio, neuronio } from '../pecasNervo';
import { espalhar } from '../pecasSangue';

const NA = { cor: '#ffb340', raio: .15, luz: .7 }, K = { cor: '#4fd0c0', raio: .18, luz: .5 };

/** Ato 1: a rede, com os impulsos correndo por ela. */
const rede: Lugar = v => {
  const ax = [v3(0, 0, 0), v3(1.2, -.5, .5), v3(3.2, -.9, 1.1), v3(5.4, -.4, .4), v3(8, -1, -.6)], a = formaDoNeuronio(3, { dendritos: 8, axonio: ax }), b = formaDoNeuronio(11, { dendritos: 9, alcance: 2.5 });
  const um = neuronio(v, a.g, { cor: '#6d93ee' }, { em: [-1.2, 0, 0] }); um.u.ritmo.value = 1;
  const nuc = v.malha(bola(.34, 10), { cor: '#c05a8a', luz: .1, relevo: .4, grao: 2 }, { em: [-1.2, 0, 0] }); nuc.visible = false;
  const onde = [[6.8, 1.9, -3.4, .4], [-7.4, 2.8, -4.4, 2], [3.4, 4.6, -7, 3], [-4.6, -4.2, -5, 4], [2, -4.8, -6.4, 5], [-1, 3.8, -10, 1], [9.4, -3.2, -8.6, 2.2], [-10.6, -1, -9, 5.2], [6.4, 5.8, -12, .9]] as const;
  onde.forEach((e, i) => { const m = neuronio(v, i % 2 ? a.g : b.g, { cor: i % 3 ? '#4f6fd0' : '#7a62c8' }, { em: [e[0], e[1], e[2]], gira: [e[3], e[3] * 1.7, e[3] * .6], escala: 1.1 }); m.u.ritmo.value = i % 3 === 2 ? 0 : .8 + (i % 4) * .12; m.u.defase.value = i * 2.3; });
  v.ponto('dendrito', () => v3(-2.6, 1.5, .5)); v.ponto('corpo', () => v3(-1.2, .2, .6)); v.ponto('axonio', () => v3(2.6, -.85, 1.1)); const gente = v.multidao(['#4a5fb0', '#8a5aa0'], 40, 9, 22, .12); return t => gente(t);
};

/** Atos 2 e 3: a membrana do axônio, em repouso e no instante do disparo. */
const membranaDoAxonio: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.balanco.value = .07; const sod = [-5.4, -2, 1.4, 4.8], pot = [-3.7, -.3, 3.1], vagas = [...sod.map(x => [x, .05, .62] as const), ...pot.map(x => [x, -.1, .62] as const)];
  bicamada(v, f, { raio: 11, fundo: 7, frente: .5, cabeca: '#6f7fe0', dentro: '#8a68d6', cauda: '#c9c6ee', vagas: [...vagas, [-3.6, -3, .8], [2.4, -3.6, .8], [5.8, -2.4, .8]] });
  const cs = sod.map(x => canal(v, f, { cor: '#e89a4a', mancha: '#b0562e', borda: '#ffe0a8', x, z: .05, n: 4, raio: .33, alto: 1.15 })), ck = pot.map(x => canal(v, f, { cor: '#3fae9f', mancha: '#22706c', x, z: -.1, n: 4, raio: .33, alto: 1.15 })); [[-3.6, -3], [2.4, -3.6], [5.8, -2.4]].forEach(([x, z], i) => canal(v, f, { cor: i % 2 ? '#3fae9f' : '#e89a4a', x, z }));
  const n = 74, sorte = (s: number) => Array.from({ length: n }, () => v3(v.entre(-8, 8), s * v.entre(1.5, 5), v.entre(-5, 2))), fora = sorte(1), dentro = sorte(-1), na = soltos(v, n, NA), k = soltos(v, n, K), gente = v.multidao(['#4a5fb0', '#8a5aa0'], 36, 11, 22, .24);
  // Clarão que corre junto com o disparo: a mudança de voltagem, que não se vê, vira luz.
  const luz = v.malha(bola(1, 8), { cor: '#ffb65a', luz: 1, relevo: 0, contorno: 0, opaco: .02, soma: true, afina: .5, pinta: 'alfa = pow(max(0., dot(N, V)), 2.) * .55;' }, { escala: [1.7, 1.1, 1.2] });
  v.ponto('canalNa', () => cs[1].lugar(1.3)); v.ponto('canalK', () => ck[1].lugar(1.3)); v.ponto('sodio', () => fora[7]); v.ponto('potassio', () => dentro[9]); v.ponto('fora', () => v3(1.2, 2.6, 1)); v.ponto('dentro', () => v3(-1.4, -2.3, 1)); v.ponto('frente', luz); const alvo = v3();
  return (t, fase) => {
    gente(t); const vivo = trecho(fase, 1, 1.12), c = (t * .13) % 1, x0 = mistura(-9, 10, c); luz.visible = vivo > 0; luz.position.set(x0, 0, .3); luz.scale.set(1.9 * vivo + .01, 1.5, 1.2);
    const aberto = (x: number, atraso: number, dura: number) => { const d = x0 - x - atraso; return vivo * suave(d * 1.5 + .5) * suave((dura - d) * 1.2); };
    cs.forEach((q, i) => { q.abre.value = -.32 + aberto(sod[i], -.4, 2.4) * .85; }); ck.forEach((q, i) => { q.abre.value = -.32 + aberto(pot[i], 1.7, 4) * .85; });
    na.mover((i, q) => { q.position.copy(i < n * .84 ? fora[i] : dentro[i]).add(passeio(i, t)); if (i < 24) { const p = cs[i % 4], x = sod[i % 4], d = x0 - x + .4 - (i >> 2) * .22, u = vivo * suave(d * .9); if (u > 0 && u <= 1) { alvo.set(x + Math.sin(i * 5) * .9 * Math.abs(u * 2 - 1), p.lugar(0).y + mistura(2.4, -2.6, u), .1); q.position.lerp(alvo, Math.min(1, u * 5) * (1 - trecho(c, .9, 1))); } } });
    k.mover((i, q) => { q.position.copy(i < n * .84 ? dentro[i] : fora[i]).add(passeio(i + 90, t)); if (i < 18) { const p = ck[i % 3], x = pot[i % 3], d = x0 - x - 1.7 - (i / 3 | 0) * .25, u = vivo * suave(d * .8); if (u > 0) { alvo.set(x + Math.sin(i * 4) * .9 * Math.abs(u * 2 - 1), p.lugar(0).y + mistura(-2.4, 2.6, u), -.05); q.position.lerp(alvo, Math.min(1, u * 5) * (1 - trecho(c, .9, 1))); } } });
  };
};

/** Ato 4: o axônio encapado, visto de fora, com o impulso pulando de nó em nó. */
const mielina: Lugar = v => {
  const curva = new THREE.CatmullRomCurve3([v3(-19, -1.6, -5), v3(-11, .6, -2), v3(-4, -.2, 0), v3(3.4, .3, .2), v3(10, -.5, -2.6), v3(18, 1.2, -8)]), nos = 7, passo = 1 / nos, C = v3(), T = v3();
  const ax = v.malha(new THREE.TubeGeometry(curva, 260, .3, 14), { cor: '#7aa0f4', mancha: '#5a6fd8', relevo: .25, grao: .9, contorno: 1.1, borda: '#c5d8ff' }); void ax;
  const capas: THREE.Mesh[] = [], pos: THREE.Vector3[] = [];
  for (let i = 0; i < nos; i++) {
    const a = i * passo + .012, b = (i + 1) * passo - .012, P = 60, L = 26, vs: number[] = [], ix: number[] = []; pos.push(curva.getPointAt(Math.min(1, (i + 1) * passo)));
    // Voltas de membrana: na ponta de cada capa elas ficam à mostra, uma sob a outra.
    for (let j = 0; j <= P; j++) { const u = j / P, s = Math.min(u, 1 - u), perfil = .33 + .5 * Math.pow(suave(s * 9), .6) + (s < .11 ? .035 * Math.sin(s * 260) : 0); curva.getPointAt(a + (b - a) * u, C); curva.getTangentAt(a + (b - a) * u, T); const X = v3(0, 1, 0).cross(T).normalize(), Y = T.clone().cross(X); for (let k = 0; k <= L; k++) { const w = k / L * 6.2832, r = perfil * (1 + .05 * Math.sin(w * 3 + i + u * 5)); vs.push(C.x + (X.x * Math.cos(w) + Y.x * Math.sin(w)) * r, C.y + (X.y * Math.cos(w) + Y.y * Math.sin(w)) * r, C.z + (X.z * Math.cos(w) + Y.z * Math.sin(w)) * r); } }
    for (let j = 0; j < P; j++) for (let k = 0; k < L; k++) { const q = j * (L + 1) + k, w = q + L + 1; ix.push(q, q + 1, w, w, q + 1, w + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3)); g.setIndex(ix); g.computeVertexNormals(); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(vs.length / 3 * 2), 2));
    capas.push(v.malha(g, { cor: '#efd9b0', mancha: '#d29a78', manchas: .6, relevo: .3, grao: .7, pele: [.5, .35, .15, 0], contorno: .9, borda: '#fff0cf', lustro: .4 })); const m = curva.getPointAt((a + b) / 2); v.malha(bola(.3, 9), { cor: '#a06ac0', relevo: .4, grao: 1.6, contorno: .7 }, { em: [m.x, m.y + .83, m.z + .1], escala: [1.7, .7, 1] });
  }
  const pulso = v.malha(bola(1, 10), { cor: '#ff9a3a', luz: 1.1, relevo: 0, contorno: 0, opaco: .02, soma: true, pinta: 'alfa = pow(max(0., dot(N, V)), 2.2) * .9;' }), brilho = pos.map(p => v.malha(bola(.36, 8), { cor: '#ff9a30', luz: .2, relevo: .2, contorno: 1, uniforms: { ligado: { value: 0 } }, cabeca: 'uniform float ligado;', pinta: 'cor = mix(vec3(.45, .55, .95), cor, ligado); aceso += ligado * 1.1;' }, { em: [p.x, p.y, p.z] }));
  const outros = [[2.6, 3.4, -7], [-3.6, -4.2, -6.5]].map(([y, r, z], i) => { const m = v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(-24, y - 1, z), v3(-6, y + i, z - 1), v3(8, y - .6, z), v3(24, y + 1, z - 3)]), 90, .8, 14), { cor: '#cdb48f', mancha: '#a07a78', relevo: .35, grao: .6, contorno: .8 }); void r; return m; }); void outros; const gente = v.multidao(['#4a5fb0', '#8a5aa0'], 44, 8, 22, .2);
  v.ponto('no', () => pos[2]); v.ponto('capa', () => curva.getPointAt(3.5 / 7).add(v3(0, .8, .3))); v.ponto('glia', () => curva.getPointAt(2.5 / 7).add(v3(0, 1, .2))); v.ponto('pulso', pulso);
  return t => { gente(t); const c = (t * .5) % 6, i = Math.floor(c), u = c - i, pula = trecho(u, .42, .82), p = pos[Math.min(6, i)].clone().lerp(pos[Math.min(6, i + 1)], pula); pulso.position.copy(p); const s = 1.25 - Math.sin(pula * Math.PI) * .85; pulso.scale.setScalar(s); brilho.forEach((b, k) => { (b.material as THREE.ShaderMaterial).uniforms.ligado.value = k === i ? 1 - pula : k === i + 1 ? pula : 0; }); };
};

/** Atos 5 e 6: a fenda entre dois neurônios. */
const sinapse: Lugar = v => {
  const FUNDO = `vec3 forma(vec3 p) { float r = length(p.xz); if (p.y < 0.) p.y *= mix(.34, .5, smoothstep(1., 3., r)); return p; }`;
  const botao = v.casca(bola(3.1, 40), { cor: '#6d8ff0', mancha: '#8a63d8', opaco: .12, relevo: .3, grao: .6, contorno: 1.25, borda: '#bcd2ff', afina: 2.5, forma: FUNDO, mole: .18, onda: .15 }, { em: [0, 2.35, 0] });
  const haste = v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(0, 5.1, 0), v3(.4, 7, -.6), v3(2.2, 9.6, -2.4), v3(6, 13, -5)]), 50, .95, 20), { cor: '#6d8ff0', mancha: '#8a63d8', relevo: .3, grao: .6, contorno: 1.2, borda: '#bcd2ff', opaco: .35 }); void haste;
  const chao = new THREE.PlaneGeometry(30, 22, 130, 90); chao.rotateX(-Math.PI / 2); const pos = v.malha(chao, { cor: '#8b5cc4', mancha: '#c0608f', manchas: .6, relevo: .4, grao: .45, contorno: .8, borda: '#e6b8ff', lustro: .4, mole: .5, onda: .1, forma: 'vec3 forma(vec3 p) { float r = length(p.xz * vec2(1., 1.15)); p.y += .55 * exp(-r * r * .06) - .035 * r * r * .35; return p; }' }, { em: [0, -.55, 0] }); void pos;
  const f = new Folha(); f.u.balanco.value = 0; const lug = [[-1.7, .5], [-.8, -.6], [0, .75], [.95, -.35], [1.75, .6], [.2, -1.7], [-1.9, -1.3], [2.1, -1.2]] as const, rec = lug.map(([x, z]) => { const c = canal(v, f, { cor: '#f0a24a', mancha: '#c9603c', borda: '#ffe3b0', x, z, n: 5, raio: .24, alto: .5 }); c.malha.position.y = .12; return c; });
  const ves = espalhar(30).map(d => v3(d.x * 2.1, 3 + d.y * 1.5, d.z * 1.8)), docas = lug.slice(0, 6), bolsas = ves.map((p, i) => v.malha(bola(.34, 10), { cor: '#9fd4ff', opaco: .3, denso: true, relevo: .2, contorno: 1.3, borda: '#eaf6ff', uniforms: { abre: { value: 0 } }, forma: 'uniform float abre; vec3 forma(vec3 p) { float k = smoothstep(.1, -.34, p.y) * abre; p.xz *= 1. + k * 1.1; p.y = mix(p.y, max(p.y, -.12), abre); return p; }' }, { em: [p.x, p.y, p.z], ordem: 2 + i * .001 }));
  const N = 150, dir = espalhar(N), nt = soltos(v, N, { cor: '#ffd35e', raio: .066, luz: .9 }), ca = soltos(v, 26, { cor: '#ff7a8a', raio: .11, luz: .7 }), na = soltos(v, 24, NA), mito = [[-1.6, 4.1, -.6], [1.5, 4.5, -.9]].map(e => v.malha(new THREE.CapsuleGeometry(.34, 1, 8, 20), { cor: '#d9764e', relevo: .4, grao: 1.2, contorno: .8 }, { em: e as [number, number, number], gira: [0, .3, 1.1] })); void mito;
  const recap = [-2.35, 2.45].map(x => canal(v, f, { cor: '#55c49a', mancha: '#2d7f6d', x, z: .3, n: 4, raio: .24, alto: .5 })); recap.forEach(c => { c.malha.position.y = 1.62; c.malha.rotation.z = c.malha.position.x > 0 ? .5 : -.5; });
  const glia = v.malha(bola(3.4, 24), { cor: '#4fa08a', mancha: '#2d6a70', relevo: .4, grao: .5, contorno: .9, borda: '#aef0d8', mole: .8, onda: .12 }, { em: [-7.4, 1.6, -2.6], escala: [1, 1.2, 1] }), gente = v.multidao(['#4a5fb0', '#8a5aa0'], 36, 11, 22, .2);
  v.ponto('vesicula', bolsas[2]); v.ponto('fenda', () => v3(1.2, .95, 1.4)); v.ponto('receptor', () => v3(lug[2][0], .5, lug[2][1])); v.ponto('calcio', () => pegaCa); v.ponto('neuro', () => pegaN); v.ponto('recaptura', () => v3(2.45, 1.75, .4)); v.ponto('glia', glia); v.ponto('pos', () => v3(-3.4, -.35, 1.6)); const pegaCa = v3(3, 2, 1), pegaN = v3(0, .8, .8), a = v3(); void botao;
  return (t, fase) => {
    gente(t); const entra = trecho(fase, .08, .3), desce = trecho(fase, .22, .5), funde = trecho(fase, .5, .68), volta = trecho(fase, 1.25, 1.85), liga = trecho(fase, .85, 1) * (1 - trecho(fase, 1.2, 1.5));
    bolsas.forEach((b, i) => { const p = ves[i]; b.position.copy(p).add(passeio(i, t, .05)); if (i < 6) { const [x, z] = docas[i]; b.position.lerp(a.set(x, 1.62, z), desce); (b.material as THREE.ShaderMaterial).uniforms.abre.value = funde * (1 - trecho(fase, 1.6, 2)); b.position.lerp(p, trecho(fase, 1.6, 2)); } });
    nt.mover((i, q) => {
      const b = bolsas[i % 6].position, d = dir[i], sol = trecho(fase, .56 + (i % 25) * .009, .95 + (i % 25) * .009), r = lug[(i * 5) % 8]; q.position.copy(b).addScaledVector(d, .2); a.set(r[0] + d.x * .22, .62 + Math.abs(d.y) * .12, r[1] + d.z * .22); const livre = i % 3 !== 0; if (livre) a.set(d.x * 2.7, 1 + d.y * .28, d.z * 2.1); q.position.lerp(a, sol).add(passeio(i, t, .05 + .07 * sol));
      if (volta > 0) { const x = i % 2 ? 2.45 : -2.35, u = trecho(volta, (i % 30) / 60, .5 + (i % 30) / 60); a.set(x, mistura(1.5, 2.6, u), .3); q.position.lerp(a, Math.min(1, u * 1.4)); q.scale.setScalar(1 - trecho(u, .75, 1)); } if (i === 7) pegaN.copy(q.position);
    });
    ca.mover((i, q) => { const d = dir[i * 5], s = i % 2 ? 1 : -1; q.position.set(s * (3.7 + (i % 5) * .35), 1.7 + (i % 7) * .4, d.z * 1.5 + .4).add(passeio(i, t, .15)); a.set(s * (.7 + (i % 5) * .3), 1.95 + (i % 4) * .2, d.z + .5); q.position.lerp(a, entra * (i < 20 ? 1 : 0)); if (i === 3) pegaCa.copy(q.position); q.scale.setScalar(1 - trecho(fase, 1.4, 1.9)); });
    rec.forEach(c => { c.abre.value = -.2 + liga * .9; }); na.mover((i, q) => { const r = lug[i % 8], u = (t * .3 + i * .29) % 1; q.position.set(r[0] + Math.sin(i) * .3 * (1 - u), mistura(1.2, -.9, u), r[1] + Math.cos(i) * .3 * (1 - u)); q.scale.setScalar(liga * .75 * suave(u * 6) * suave((1 - u) * 5) + .001); });
  };
};

export const neuronioEm3D: Mergulho = {
  id: 'summary-biologia-fisiologia-da-coordenacao-nervosa-i', materia: 'biologia', nome: 'A viagem de um impulso',
  atos: [
    { trilho: 'Rede', quando: 'Tecido nervoso', onde: 'Entre neurônios', titulo: ['Uma floresta', 'que conversa.'], tom: 'nervo', lugar: rede, dura: 11,
      texto: 'Cada estrela azul é um neurônio. Os dendritos, muitos e ramificados, recebem estímulos. O corpo celular guarda o núcleo. O axônio, um só e comprido, leva o impulso adiante. A luz dourada anda sempre no mesmo sentido: do dendrito para o axônio.',
      gancho: 'Chegar perto do axônio',
      planos: [{ u: 0, de: [2.5, 2.6, 13], para: [0, 0, -1.5] }, { u: .6, de: [-.2, 1.2, 6.2], para: [-.6, 0, 0] }, { u: 1, de: [3.6, .2, 4.4], para: [2.6, -.8, .8] }],
      rotulos: [{ t: 'Dendritos', em: 'dendrito', d: 4.4, nota: 'Quanto mais ramos, mais contatos: um único neurônio pode receber milhares de sinapses.' }, { t: 'Corpo celular', em: 'corpo', d: 4.2, nota: 'Também chamado pericário. Faz as proteínas que o axônio, sem ribossomos suficientes, não consegue fabricar.' }, { t: 'Axônio', em: 'axonio', d: 3.8, nota: 'Pode passar de um metro, como o que vai da medula espinhal até o pé.' }] },
    { trilho: 'Repouso', quando: 'Antes do estímulo', onde: 'Membrana do axônio', titulo: ['Quieto,', 'mas carregado.'], tom: 'nervo', lugar: membranaDoAxonio, dura: 11,
      texto: 'Sem estímulo, o axônio já está armado como uma pilha. A bomba deixou sódio de sobra do lado de fora e potássio do lado de dentro. O interior fica cerca de 70 milivolts mais negativo: é o potencial de repouso. As portas de voltagem estão fechadas.',
      gancho: 'Dar o estímulo',
      planos: [{ u: 0, de: [-3.4, 2.8, 9], para: [0, .1, -1] }, { u: 1, de: [.6, 1.5, 6.6], para: [0, .1, 0] }],
      rotulos: [{ t: 'Sódio, lá fora', em: 'sodio', d: 3.4, nota: 'A bomba tira três Na⁺ a cada dois K⁺ que põe para dentro. Isso gasta ATP mesmo no repouso.' }, { t: 'Potássio, dentro', em: 'potassio', d: 3.4, nota: 'Um pouco dele escapa por canais sempre abertos, e isso ajuda a deixar o interior negativo.' }, { t: 'Canal de sódio', em: 'canalNa', d: 3.2, nota: 'Só abre se a voltagem passar do limiar. Abaixo disso, nada acontece: é a lei do tudo ou nada.' }],
      previsao: { pergunta: 'Um estímulo mais forte faz o impulso ficar maior?', opcoes: ['Sim, a voltagem sobe mais', 'Não, o tamanho é sempre igual'], certa: 1, porque: 'Passou do limiar, o potencial tem amplitude fixa. A força do estímulo muda a frequência dos disparos.' } },
    { trilho: 'Disparo', quando: 'Milésimos de segundo', onde: 'Membrana do axônio', titulo: ['As portas', 'se abrem.'], tom: 'nervo', lugar: membranaDoAxonio, dura: 13,
      texto: 'O sódio entra de uma vez, e o interior passa de −70 para cerca de +35 milivolts: é a despolarização. Logo atrás abrem os canais verdes, o potássio sai e a voltagem volta: é a repolarização. O trecho seguinte sente a mudança e dispara também.',
      gancho: 'Seguir o impulso pelo axônio',
      planos: [{ u: 0, de: [.6, 1.5, 6.6], para: [0, .1, 0] }, { u: .5, de: [-1, 1.1, 6], para: [-.2, 0, 0] }, { u: 1, de: [1.6, 1.8, 7.6], para: [.6, 0, 0] }],
      rotulos: [{ t: 'Canal de sódio', em: 'canalNa', d: 3, nota: 'Abre primeiro e fecha logo. Por um instante não reabre, e é isso que impede o impulso de voltar para trás.' }, { t: 'Canal de potássio', em: 'canalK', d: 3, nota: 'Abre com atraso. A saída do K⁺ devolve o lado de dentro ao negativo.' }] },
    { trilho: 'Mielina', quando: 'Até 100 metros por segundo', onde: 'Axônio encapado', titulo: ['O impulso', 'aprende a pular.'], tom: 'nervo', lugar: mielina, dura: 12,
      texto: 'Células da glia se enrolam no axônio e formam a bainha de mielina, uma capa de gordura que isola. A troca de íons só acontece nos nós de Ranvier, os pontos sem capa. O impulso salta de nó em nó: é mais rápido e gasta menos energia da bomba.',
      gancho: 'Chegar ao fim do axônio',
      planos: [{ u: 0, de: [-8, 2.6, 9], para: [-3.4, 0, 0] }, { u: .5, de: [-3.4, 2, 7.4], para: [-2.4, 0, 0] }, { u: 1, de: [4.6, 1.9, 8.8], para: [1.6, .1, 0] }],
      rotulos: [{ t: 'Nó de Ranvier', em: 'no', d: 3.2, nota: 'Intervalo descoberto entre duas capas. Só aqui há canais de sódio em quantidade para refazer o impulso.' }, { t: 'Bainha de mielina', em: 'capa', d: 3.6, nota: 'Muitas voltas de membrana rica em lipídio. Na esclerose múltipla, o próprio corpo ataca essa capa.' }],
      previsao: { pergunta: 'O que chega à célula seguinte: a eletricidade ou uma substância?', opcoes: ['Uma substância, quase sempre', 'A eletricidade, sempre'], certa: 0, porque: 'A grande maioria das sinapses é química. Entre as duas células há um espaço que o impulso não atravessa.' } },
    { trilho: 'Sinapse', quando: 'Fim da linha', onde: 'Entre dois neurônios', titulo: ['A luz vira', 'mensagem.'], tom: 'nervo', lugar: sinapse, dura: 14,
      texto: 'O impulso chega ao terminal e abre canais de cálcio. O Ca²⁺ entra e faz as vesículas se fundirem à membrana. Elas despejam neurotransmissor na fenda, que tem poucos nanômetros. Ele se encaixa nos receptores do outro lado, e um novo sinal começa.',
      gancho: 'Desligar o sinal',
      planos: [{ u: 0, de: [2.6, 3.8, 10], para: [0, 2.3, 0] }, { u: .5, de: [1.6, 1.9, 6.4], para: [0, 1.5, 0] }, { u: 1, de: [-.8, 1.4, 5], para: [0, .8, 0] }],
      rotulos: [{ t: 'Vesícula sináptica', em: 'vesicula', d: 3.4, nota: 'Só existe deste lado, e os receptores só do outro. Por isso o sinal tem mão única.' }, { t: 'Cálcio', em: 'calcio', d: 3.4, nota: 'É ele que transforma o sinal elétrico em químico. Sem Ca²⁺, a vesícula não se funde.' }, { t: 'Receptor', em: 'receptor', d: 2.8, nota: 'Ao receber o neurotransmissor, abre um canal. O efeito pode excitar ou inibir a célula.' }] },
    { trilho: 'Limpeza', quando: 'Logo depois', onde: 'Fenda sináptica', titulo: ['O silêncio', 'também conta.'], tom: 'nervo', lugar: sinapse, dura: 10,
      texto: 'Para o próximo sinal ser claro, o anterior precisa acabar. O neurotransmissor volta ao terminal pela recaptação, é quebrado por enzimas ou se espalha. Inseticidas organofosforados travam a enzima da acetilcolina: o músculo não consegue mais relaxar.',
      gancho: '',
      planos: [{ u: 0, de: [-.8, 1.4, 5], para: [0, .8, 0] }, { u: .5, de: [3.6, 1.8, 5.2], para: [1.2, 1.2, 0] }, { u: 1, de: [2.4, 4.2, 12], para: [0, 1.8, 0] }],
      rotulos: [{ t: 'Recaptação', em: 'recaptura', d: 3, nota: 'Proteína que puxa o neurotransmissor de volta. Muitos antidepressivos agem aqui e deixam a serotonina mais tempo na fenda.' }, { t: 'Fenda sináptica', em: 'fenda', d: 3.4, nota: 'Tem poucos nanômetros de largura. Os dois neurônios não se tocam.' }] },
  ],
  fecho: 'Por dentro do neurônio, o impulso é elétrico e não diminui no caminho. Entre um neurônio e outro, a mensagem é química, tem mão única e precisa ser apagada para a próxima chegar.',
};
