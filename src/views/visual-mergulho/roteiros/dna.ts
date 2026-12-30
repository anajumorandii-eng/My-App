import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { BASES, DEGRAU, emRna, fita, formaDoRnaT, GIRO, letra, naHelice, par, SULCO } from '../pecasGene';
import { soltos } from '../pecasMembrana';
import { espalhar } from '../pecasSangue';

const VELHA = '#8fb7e6', VELHA2 = '#b59ae0', NOVA = '#ffb45a', RNA = '#ff8f7a', PONTE = { cor: '#eafcff', luz: 1, relevo: 0, contorno: .3, opaco: .85, pinta: 'if (fract(vUv.y * 4.) > .56) discard;' };

/** Atos 1 e 2: a molécula inteira e, de perto, os pares. */
const helice: Lugar = v => {
  const N = 84, a = fita(v, N, VELHA), b = fita(v, N, VELHA2), pontes = v.fibras(N * 3, PONTE, .022, 5), fundo = v.grupoVazio();
  // Ao fundo, o DNA empacotado em volta de proteínas, como ele passa a maior parte do tempo.
  for (let k = 0; k < 4; k++) { const pts: THREE.Vector3[] = [], base = [v3(-9, 4, -9), v3(5, -5, -10), v3(-6, -5.5, -13), v3(8, 5, -13)][k]; for (let i = 0; i < 7; i++) { const c = base.clone().add(v3(i * 2.6 - 6, Math.sin(i * 1.4 + k) * 1.2, Math.cos(i * 1.7 + k) * 1.4)); v.malha(v.proteina(.72, 60 + k * 7 + i, 3), { cor: '#c9739a', mancha: '#7f3f7a', relevo: .4, grao: 1, contorno: .8 }, { em: [c.x, c.y, c.z], pai: fundo }); for (let j = 0; j < 14; j++) { const w = j / 14 * 10.4 + i; pts.push(c.clone().add(v3(Math.cos(w) * .95, (j / 14 - .5) * .8, Math.sin(w) * .95))); } } v.tubo(pts, .13, { cor: VELHA, relevo: .2, contorno: 1 }, { pai: fundo }, 520, 7); }
  const gente = v.multidao(['#c9739a', '#d9a04e', '#6f7fc0'], 50, 9, 22, .24), P = [0, 1, 2, 3, 4, 5].map(() => v3()); const at = 42;
  v.ponto('esqueleto', () => P[0]); v.ponto('sulco', () => P[1]); v.ponto('at', () => P[2]); v.ponto('cg', () => P[3]); v.ponto('base', () => P[4]); v.ponto('histona', () => v3(-4.4, 3.2, -9));
  return t => {
    gente(t); const g = t * .12; let ha = 0, hc = 0;
    for (let i = 0; i < N; i++) {
      const x = (i - N / 2) * DEGRAU, w = i * GIRO + g, p = naHelice(x, w), q = naHelice(x, w + SULCO), m = p.clone().add(q).multiplyScalar(.5), l = letra(i); a.por(i, p, m, l); b.por(i, q, m, par(l));
      const n = l === 'A' || l === 'T' ? 2 : 3, d = q.clone().sub(p).normalize(), s = v3(1, 0, 0).cross(d).normalize(); for (let k = 0; k < 3; k++) { const o = m.clone().addScaledVector(s, (k - (n - 1) / 2) * .17); pontes.por(i * 3 + k, o.clone().addScaledVector(d, -.12), o.clone().addScaledVector(d, .12), 0, k < n ? 1 : 0); }
      const frente = d.z * d.z < .25 && Math.abs(i - at) < 9; if (frente && n === 2 && !ha) { P[2].copy(m); ha = 1; } if (frente && n === 3 && !hc && ha) { P[3].copy(m); hc = 1; } if (i === at - 6) P[0].copy(p.z > q.z ? p : q); if (i === at + 4) P[4].copy(p).lerp(m, .6); if (i === at + 8) P[1].copy(m).setZ(.9);
    } a.pronto(); b.pronto(); pontes.pronto();
  };
};

/** Ato 3: a forquilha. A cópia corre para um lado só, e por isso uma das fitas sai em pedaços. */
const forquilha: Lugar = v => {
  const N = 104, a = fita(v, N, VELHA), b = fita(v, N, VELHA2), na = fita(v, N, NOVA), nb = fita(v, N, NOVA), VEL = 3.2, gente = v.multidao(['#c9739a', '#6f7fc0'], 40, 10, 22, .24);
  const heli = v.grupoVazio(); for (let i = 0; i < 6; i++) { const w = i / 6 * 6.283; v.malha(v.proteina(.62, 90 + i % 2, 3), { cor: '#e2607a', mancha: '#8f2f5c', relevo: .45, grao: 1, contorno: .95 }, { em: [0, Math.cos(w) * 1.42, Math.sin(w) * 1.42], pai: heli, gira: [w, 0, 0] }); }
  const pol = [0, 1].map(i => v.casca(v.proteina(1.75, 70 + i, 5), { cor: '#62c39a', mancha: '#2f7f86', opaco: .3, relevo: .35, grao: .7, contorno: 1.2, borda: '#c9ffe6', afina: 2 })), lig = v.malha(v.proteina(.7, 77, 3), { cor: '#b98cf0', mancha: '#6a49b0', relevo: .4, grao: 1, contorno: 1 }), livres = soltos(v, 34, { cor: '#ffc983', raio: .12, luz: .25 }), ld = espalhar(34).map(d => d.multiplyScalar(4.2));
  const P = { f: v3(), at: v3(), m: v3() }; v.ponto('helicase', heli); v.ponto('polimerase', pol[0]); v.ponto('molde', () => P.m); v.ponto('nova', () => P.f); v.ponto('okazaki', () => P.at); v.ponto('ligase', lig);
  return t => {
    gente(t); const s = t * VEL, fr = s - Math.floor(s), j0 = Math.floor(s); heli.rotation.x = t * 1.4; heli.position.set(.35 + Math.sin(t * 9) * .02, 0, 0);
    const BL = 24; let polX = -5, ligX = -9;
    for (let i = 0; i < N; i++) {
      const x = (70 - i) * DEGRAU * 1 - 0 - (1 - fr) * 0 + -fr * DEGRAU, idx = 70 - i, xx = (idx - fr) * DEGRAU, j = idx + j0, w = j * GIRO; void x; const k = suave((-.5 - xx) / 3.2), Y = 2.05 * k, l = letra(j);
      const pa = naHelice(xx, w, Y), pb = naHelice(xx, w + SULCO, -Y), ma = pa.clone().add(naHelice(xx, w + SULCO, Y)).multiplyScalar(.5), mb = pb.clone().add(naHelice(xx, w, -Y)).multiplyScalar(.5); a.por(i, pa, ma, l); b.por(i, pb, mb, par(l));
      na.por(i, naHelice(xx, w + SULCO, Y), ma, par(l), xx < -3.3 ? suave((-3.3 - xx) * 2) : 0);
      // Cada pedaço nasce perto da forquilha e cresce para longe dela, até encostar no anterior.
      const bl = Math.floor(j / BL), xr = (bl * BL + BL - 1 - j0 - fr) * DEGRAU, anda = 2.1 * (-3.4 - xr), ha = xr < -3.4 && xr - xx < anda && (j - bl * BL > 0 || xr < -13); nb.por(i, naHelice(xx, w, -Y), mb, l, ha ? 1 : 0); if (xr < -3.4 && anda < (BL - 1) * DEGRAU) polX = Math.max(-14, xr - anda); if (j - bl * BL === 0 && xx < -8.5 && xx > -8.5 - BL * DEGRAU) ligX = xx;
      if (i === 88) P.f.copy(naHelice(xx, w + SULCO, Y)); if (i === 90) P.at.copy(naHelice(xx, w, -Y)); if (i === 84) P.m.copy(pb);
    } [a, b, na, nb].forEach(x => x.pronto());
    pol[0].position.set(-3.6, 2.15, 0); pol[0].rotation.x = Math.sin(t) * .1; pol[1].position.set(polX, -2.15, .1); lig.position.set(ligX, -2.6, .9);
    livres.mover((i, q) => { const c = pol[i % 2].position, u = (t * .35 + i * .31) % 1; q.position.copy(ld[i]).multiplyScalar(1 - u).add(c); q.scale.setScalar(suave(u * 5) * suave((1 - u) * 5)); });
  };
};

/** Ato 4: a polimerase copia uma das fitas em RNA. */
const transcricao: Lugar = v => {
  const N = 92, NR = 70, a = fita(v, N, VELHA), b = fita(v, N, VELHA2), r = fita(v, NR, RNA), VEL = 2.6, gente = v.multidao(['#c9739a', '#6f7fc0'], 44, 10, 22, .24), pol = v.casca(v.proteina(2.6, 33, 6), { cor: '#7f8fe0', mancha: '#5a4fb0', opaco: .22, relevo: .35, grao: .55, contorno: 1.2, borda: '#d6deff', afina: 2.1 }, { em: [-.2, .1, -.1] });
  const sai = new THREE.CatmullRomCurve3([v3(1.5, -.3, .1), v3(0, .15, .5), v3(-1.1, .8, 1), v3(-1.7, 2, 1.5), v3(-1, 3.4, 1.7), v3(.6, 4.3, 1.1), v3(2.6, 4.2, .2), v3(4.6, 5, -.8), v3(7.4, 5.4, -2.6), v3(10, 7, -5)]), P = [v3(), v3(), v3()], LR = sai.getLength(); v.ponto('polimerase', () => v3(-1.8, -1.5, 1.3)); v.ponto('rna', () => P[0]); v.ponto('molde', () => P[1]); v.ponto('uracila', () => P[2]);
  return (t, f) => {
    gente(t); const s = t * VEL, fr = s - Math.floor(s), j0 = Math.floor(s); pol.rotation.x = Math.sin(t * .5) * .05;
    for (let i = 0; i < N; i++) { const idx = i - N / 2, x = (idx + 1 - fr) * DEGRAU, j = idx + j0, w = j * GIRO, k = suave((2 - Math.abs(x)) / 1.1), l = letra(j), pa = naHelice(x, w, .75 * k, -.2 * k), pb = naHelice(x, w + SULCO, -.75 * k); const m = pa.clone().add(pb).multiplyScalar(.5); a.por(i, pa, k > .1 ? pa.clone().lerp(m, 1 / (1 + k * .5)) : m, l); b.por(i, pb, k > .1 ? pb.clone().lerp(m, 1 / (1 + k * .5)) : m, par(l)); if (i === 50) P[1].copy(pb); }
    const quanto = mistura(.12, 1, suave(f * 1.05)) * NR; for (let i = 0; i < NR; i++) { const u = Math.min(1, (i + fr) * .3 / LR), p = sai.getPointAt(u), tg = sai.getTangentAt(u), lado = v3(Math.sin(i * .55 - s * .55), Math.cos(i * .55 - s * .55), .3).cross(tg).normalize(), l = emRna(letra(j0 - i + 4)); r.por(i, p, p.clone().addScaledVector(lado, .85), l, suave((quanto - i) * .5)); if (i === 26) P[0].copy(p); if (i >= 18 && i < 24 && l === 'U') P[2].copy(p).addScaledVector(lado, .6); }
    a.pronto(); b.pronto(); r.pronto();
  };
};

/** Ato 5: o ribossomo lê de três em três e monta a proteína. */
const ribossomo: Lugar = v => {
  const NR = 74, r = fita(v, NR, RNA), pele = { relevo: .75, grao: .62, contorno: .8, lustro: .3, pele: [.25, .65, .1, 0] as const }, gente = v.multidao(['#c98a5a', '#5f9aa0', '#8a7ac0'], 60, 9, 22, .28);
  const deforma = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.scale(x, y, z); g.computeVertexNormals(); return g; };
  const maior = v.malha(deforma(v.proteina(3.1, 51, 6), 1.05, .86, .8), { cor: '#6f86d8', mancha: '#8f5fb8', manchas: .8, borda: '#cfd8ff', ...pele }, { em: [0, 2.75, -2.3] }), menor = v.malha(deforma(v.proteina(2.5, 58, 6), 1.2, .6, .85), { cor: '#e0a05a', mancha: '#b5603f', manchas: .7, borda: '#ffe6bd', ...pele }, { em: [0, -1.95, -1.5] });
  const g = formaDoRnaT(), CORES = ['#ffd35e', '#7fd6a0', '#ff8f7a', '#8fb7ff', '#e39af0'], rt = Array.from({ length: 3 }, () => { const q = v.grupoVazio(); v.malha(g, { cor: '#58c0b0', mancha: '#2f7f8f', relevo: .25, grao: 1.2, contorno: 1, borda: '#cffff2' }, { pai: q }); const am = v.malha(bola(.3, 8), { cor: '#ffffff', luz: .12, relevo: .2, contorno: .9 }, { pai: q, em: [.42, 1.85, 0] }); return { q, am }; });
  const NC = 44, cad = v.muitas(bola(.29, 7), { cor: '#ffffff', relevo: .2, grao: 1.4, contorno: .9, luz: .06 }, NC, () => {}), o = new THREE.Object3D(), cor = new THREE.Color(), caminho = new THREE.CatmullRomCurve3([v3(.42, 2.6, .6), v3(.1, 3.7, .9), v3(-.9, 4.5, .9), v3(-1.9, 4.1, 1.5), v3(-2.8, 4.8, 1.9), v3(-3.6, 4, 1.2), v3(-4.2, 5.1, .5), v3(-5.4, 4.6, .9), v3(-6, 5.8, .2), v3(-7.4, 5.4, -.4)]), LC = caminho.getLength(), P = v3(); cad.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const outros = [[-9, 2.6, -8], [9.5, 3.4, -9], [8, -4.6, -7]].map((e, i) => { const q = v.grupoVazio({ em: e as [number, number, number], escala: .6, gira: [0, i, .3 * i] }); v.malha(maior.geometry, { cor: '#6f86d8', mancha: '#8f5fb8', ...pele }, { pai: q, em: [0, 1.7, 0] }); v.malha(menor.geometry, { cor: '#e0a05a', mancha: '#b5603f', ...pele }, { pai: q, em: [0, -1.6, 0] }); return q; });
  v.ponto('ribossomo', () => v3(1.9, 3.6, -.4)); v.ponto('mensageiro', () => P); v.ponto('transportador', rt[1].q); v.ponto('codon', () => v3(.45, -.55, .7)); v.ponto('cadeia', () => caminho.getPointAt(.34)); v.ponto('menor', () => v3(-2, -2.2, .2));
  return (t, f) => {
    gente(t); const c = t * .42, i0 = Math.floor(c), u = c - i0, anda = trecho(u, .72, .96), x0 = -(i0 + anda) * 3; outros.forEach((q, i) => { q.rotation.y = i + Math.sin(t * .2 + i) * .1; }); menor.rotation.z = Math.sin(anda * Math.PI) * .05;
    for (let i = 0; i < NR; i++) { const L = ((i + x0) % NR + NR) % NR - NR / 2, x = L * .34, cx = Math.abs(x) < 2 ? 1 : 0; void cx; const curva = Math.max(0, Math.abs(x) - 2.2), p = v3(x, -.72 - curva * curva * .05 * Math.sign(x + 1e-3) * -1, .62 + Math.sin(x * .9) * .12 - curva * .08), m = p.clone().add(v3(0, .8, .1)); r.por(i, p, m, emRna(letra(i)), suave((NR / 2 - Math.abs(L)) * .5)); if (Math.round(L) === -14) P.copy(p); } r.pronto();
    // Três lugares: quem chega, quem segura a cadeia e quem vai embora.
    rt.forEach((x, k) => { const fase = ((k - i0) % 3 + 3) % 3, chega = trecho(u, .05, .42); const q = x.q.position; if (fase === 0) q.set(mistura(5.4, 1.35, chega), mistura(3.8, 1.35, chega), mistura(3, .72, chega)); else if (fase === 2) q.set(.33, 1.35, .72); else q.set(-.69, 1.35, .72).add(v3(-4.6, 2.4, 2.4).multiplyScalar(trecho(u, .05, .6))); q.x -= anda * 1.02 * (fase === 1 ? 0 : 1); x.q.rotation.y = fase === 0 ? (1 - chega) * 1.6 : 0; x.am.visible = fase === 0; const id = i0 + (fase === 0 ? 0 : -1); (x.am.material as THREE.ShaderMaterial).uniforms.cor0.value.set(CORES[((id % 5) + 5) % 5]); x.q.scale.setScalar(fase === 1 ? 1 - trecho(u, .5, .68) * .98 : suave(u * 8 + (fase === 2 ? 1 : 0))); });
    const quantos = Math.min(NC, 4 + Math.floor(f * 30)) , liga = trecho(u, .45, .6); for (let i = 0; i < NC; i++) { const s = Math.min(1, (i + liga - .0) * .43 / LC); caminho.getPointAt(Math.max(0, s), o.position); o.position.x += Math.sin(i * 1.3 + t * .7) * .06 + (i < 3 ? (.33 - anda * 1.02 + .0) * (1 - i / 3) * .6 : 0); o.position.y += Math.cos(i * 1.7 + t * .6) * .06; o.scale.setScalar(i < quantos ? 1 : 1e-4); o.updateMatrix(); cad.setMatrixAt(i, o.matrix); cad.setColorAt(i, cor.set(CORES[(((i0 - 1 - i) % 5) + 5) % 5])); } cad.instanceMatrix.needsUpdate = true; if (cad.instanceColor) cad.instanceColor.needsUpdate = true;
  };
};
void BASES;

export const dna: Mergulho = {
  id: 'summary-biologia-acidos-nucleicos', materia: 'biologia', nome: 'A receita que se copia',
  atos: [
    { trilho: 'Dupla-hélice', quando: 'DNA', onde: 'Dentro do núcleo', titulo: ['Uma escada', 'torcida.'], tom: 'nucleo', lugar: helice, dura: 11,
      texto: 'O DNA são duas fitas enroladas uma na outra. Cada fita é uma fila de nucleotídeos, e cada nucleotídeo tem três partes: um fosfato, um açúcar e uma base. Fosfato e açúcar formam o corrimão por fora. As bases ficam por dentro, como degraus.',
      gancho: 'Chegar perto dos degraus',
      planos: [{ u: 0, de: [-4, 3.4, 11], para: [0, 0, -1] }, { u: 1, de: [2, 1.6, 6], para: [.3, 0, 0] }],
      rotulos: [{ t: 'Fosfato e açúcar', em: 'esqueleto', d: 3.2, nota: 'O açúcar do DNA é a desoxirribose. O do RNA é a ribose, com um oxigênio a mais, que o torna menos estável.' }, { t: 'Bases nitrogenadas', em: 'base', d: 2.8, nota: 'Adenina e guanina são púricas, com dois anéis. Citosina e timina são pirimídicas, com um anel só.' }, { t: 'DNA empacotado', em: 'histona', d: 5, nota: 'Enrolado em proteínas chamadas histonas. É assim que dois metros de DNA cabem num núcleo.' }] },
    { trilho: 'Pares', quando: 'Regra de pareamento', onde: 'Entre as duas fitas', titulo: ['Cada letra', 'tem seu par.'], tom: 'nucleo', lugar: helice, dura: 10,
      texto: 'Adenina só se liga com timina, por duas pontes de hidrogênio. Citosina só com guanina, por três. Por isso uma fita diz como é a outra. As fitas correm em sentidos opostos, e trechos com muito C e G são mais difíceis de separar pelo calor.',
      gancho: 'Abrir a escada',
      planos: [{ u: 0, de: [2, 1.6, 6], para: [.3, 0, 0] }, { u: .6, de: [.4, .5, 3.4], para: [.1, 0, 0] }, { u: 1, de: [-1, .8, 4.2], para: [-.1, 0, 0] }],
      rotulos: [{ t: 'A com T: duas pontes', em: 'at', d: 1.9, nota: 'Amarelo e vermelho nesta cena. Na molécula inteira, A = T: com 30% de A, há 30% de T. Numa fita só, essa igualdade não é obrigatória.' }, { t: 'C com G: três pontes', em: 'cg', d: 1.9, nota: 'Azul e verde nesta cena. A ponte a mais explica por que esses trechos resistem mais ao calor.' }],
      previsao: { pergunta: 'Uma fita é ATG. Qual é a fita que se encaixa nela?', opcoes: ['TAC', 'UAC'], certa: 0, porque: 'A pede T, T pede A e G pede C. UAC seria a resposta se a cópia fosse de RNA.' } },
    { trilho: 'Replicação', quando: 'Antes de a célula se dividir', onde: 'Na forquilha', titulo: ['Uma vira', 'duas.'], tom: 'nucleo', lugar: forquilha, dura: 14,
      texto: 'A helicase, em rosa, abre a escada. Cada fita antiga vira molde, e a DNA polimerase, em verde, monta a nova, em laranja. No fim, cada molécula tem uma fita velha e uma nova: a cópia é semiconservativa. Embaixo, a fita sai em pedaços, os fragmentos de Okazaki.',
      gancho: 'Usar a receita sem gastar o original',
      planos: [{ u: 0, de: [5, 2.8, 9.4], para: [1.2, 0, 0] }, { u: .5, de: [-1, 2, 8.6], para: [-2, 0, 0] }, { u: 1, de: [-5.4, 1.8, 11.8], para: [-4.6, 0, 0] }],
      rotulos: [{ t: 'Helicase', em: 'helicase', d: 4, nota: 'Anel de proteínas que rompe as pontes de hidrogênio e separa as fitas, gastando ATP.' }, { t: 'DNA polimerase', em: 'polimerase', d: 4.2, nota: 'Só acrescenta nucleotídeos no sentido de 5′ para 3′. É essa mão única que obriga a outra fita a sair em pedaços.' }, { t: 'DNA ligase', em: 'ligase', d: 3.4, nota: 'Emenda os fragmentos de Okazaki e deixa a fita tardia contínua.' }],
      previsao: { pergunta: 'Para fazer uma proteína, o DNA sai do núcleo?', opcoes: ['Sim, vai até o ribossomo', 'Não, sai uma cópia em RNA'], certa: 1, porque: 'O original fica guardado. Quem viaja é o RNA mensageiro.' } },
    { trilho: 'Transcrição', quando: 'De DNA para RNA', onde: 'Ainda no núcleo', titulo: ['Um recado', 'sai daqui.'], tom: 'nucleo', lugar: transcricao, dura: 12,
      texto: 'A RNA polimerase abre um trecho pequeno e copia só uma das fitas. Sai um RNA mensageiro, de fita simples, com uracila no lugar da timina. Antes de deixar o núcleo, ele perde os íntrons e ganha proteção nas duas pontas. O DNA se fecha de novo, intacto.',
      gancho: 'Seguir o recado até o citoplasma',
      planos: [{ u: 0, de: [4.4, 1.6, 9.4], para: [0, .3, 0] }, { u: .5, de: [1.6, 1.8, 6.6], para: [-.3, .7, .3] }, { u: 1, de: [2.6, 3.6, 10], para: [.4, 2, 0] }],
      rotulos: [{ t: 'RNA polimerase', em: 'polimerase', d: 4, nota: 'Abre a hélice e copia ao mesmo tempo. Não precisa de helicase.' }, { t: 'RNA mensageiro', em: 'rna', d: 3.2, nota: 'Transcrição troca DNA por RNA, mas a linguagem ainda é a dos nucleotídeos.' }, { t: 'Uracila', em: 'uracila', d: 2.6, nota: 'Só existe no RNA e pareia com adenina, no lugar da timina.' }] },
    { trilho: 'Tradução', quando: 'De RNA para proteína', onde: 'No ribossomo', titulo: ['Três letras,', 'uma peça.'], tom: 'citosol', lugar: ribossomo, dura: 14,
      texto: 'O ribossomo lê o mensageiro de três em três letras: cada trio é um códon. O RNA transportador que tem o anticódon certo encaixa e entrega um aminoácido. O ribossomo liga a peça à cadeia, anda três letras e repete. A cadeia pronta se dobra e vira proteína.',
      gancho: '',
      planos: [{ u: 0, de: [4.6, 3, 12], para: [0, 1.2, 0] }, { u: .5, de: [1.8, 1.2, 7.4], para: [0, .8, 0] }, { u: 1, de: [-3.4, 3, 12], para: [-1, 1.8, 0] }],
      rotulos: [{ t: 'Ribossomo', em: 'ribossomo', d: 5, nota: 'Feito de RNA ribossômico e proteínas, em duas partes. É ele que faz a ligação peptídica.' }, { t: 'Códon', em: 'codon', d: 3, nota: 'São 64 trios para 20 aminoácidos: vários códons dão o mesmo. Por isso o código é chamado de degenerado.' }, { t: 'RNA transportador', em: 'transportador', d: 3.6, nota: 'Uma ponta lê o códon, a outra carrega o aminoácido. É o tradutor entre as duas linguagens.' }, { t: 'Cadeia de aminoácidos', em: 'cadeia', d: 3.6, nota: 'A ordem das peças decide como a proteína se dobra, e a forma decide o que ela faz.' }] },
  ],
  fecho: 'Replicar é copiar DNA em DNA para a célula se dividir. Transcrever é copiar um trecho em RNA. Traduzir é trocar de linguagem: de letras para aminoácidos.',
};
