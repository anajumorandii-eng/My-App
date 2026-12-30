import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { AGUINHA, bicamada, bolinhas, Folha, nuvem, passeio } from '../pecasMembrana';
import { anel, enzima } from '../pecasProteina';

const { sin, cos, PI } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, GLI = '#ffb03c', FRU = '#5cb8f8';
const formaDoAnel = (k: number) => bolinhas([...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * 2 * PI; return [cos(a) * .42 * k, sin(a) * .42 * k, (i % 2 ? .08 : -.08) * k, .2 * k] as const; }), [.42 * k * 1.7 * .5, .42 * k * 1.7 * .87, .15 * k, .14 * k]]), PELE = { cor: GLI, mancha: '#ffe09c', manchas: .3, relevo: .06, contorno: 1, borda: '#fff8e0', lustro: .8, luz: .06 };

/** Dois açúcares se aproximam, uma água sai e fica a ligação. */
const uniao: Lugar = v => {
  const a = anel(v, 6, 2.1, GLI), b = anel(v, 5, 2.1, FRU), elo = v.malha(bola(.36, 20), { cor: '#ee4436', relevo: .05, contorno: 1.1, borda: '#ffe4dc', lustro: .9, luz: .12 }), agua = v.malha(bolinhas([[0, 0, 0, .36], [.32, .25, 0, .22], [-.32, .25, 0, .22]]), { cor: '#ffffff', luz: .12, contorno: 1.2, borda: '#ffffff', lustro: .9, pinta: 'cor = mix(vec3(.92, .96, 1.), vec3(.93, .26, .22), step(length(vP), .365));' }), oh = nuvem(v, bolinhas([[0, 0, 0, .3], [.26, .2, 0, .18]]), { cor: '#ffffff', contorno: 1.1, lustro: .9, pinta: 'cor = mix(vec3(.92, .96, 1.), vec3(.93, .26, .22), step(length(vP), .305));' }, 2, .1);
  const outros = nuvem(v, formaDoAnel(1), PELE, 14, .04), o0 = Array.from({ length: 14 }, (_, i) => { const d = v.naEsfera(v.entre(7, 12)); return v3(4 + d.x, d.y * .8, -3 - Math.abs(d.z) + (i % 3)); }), h = nuvem(v, AGUINHA.g(), AGUINHA.cor, 130, .2), h0 = Array.from({ length: 130 }, () => v3(v.entre(-7, 14), v.entre(-6, 6), v.entre(-6, 3))); v.multidao(['#5f9aa0', '#c98a5a'], 36, 12, 24, .25);
  v.ponto('glicose', () => a.localToWorld(v3(-.5, 1.4, .3))); v.ponto('frutose', () => b.localToWorld(v3(.6, 1.2, .3))); v.ponto('ligacao', elo); v.ponto('agua', agua);
  return t => { const c = ciclo(t, .055, .66), k = trecho(c, .08, .36) * (1 - trecho(c, .93, 1)), sai = trecho(c, .38, .85), une = trecho(c, .34, .42) * (1 - trecho(c, .93, 1)), X = 4.3, d = mistura(3.1, 1.55, k); a.position.set(X - d, sin(t * .6) * .08, 0); b.position.set(X + d * .97, sin(t * .6 + 1) * .08, 0); a.rotation.set(sin(t * .4) * .2, .25 + sin(t * .3) * .2, 0); b.rotation.set(sin(t * .35) * .2, -.25 + sin(t * .33) * .2, .1); elo.position.set(X, .05, .1); elo.scale.setScalar(Math.max(une, .001)); oh(t * .1, (i, p) => { p.set(X + (i ? 1 : -1) * (d - 1.12), .15, .3); return 1 - une; }); agua.position.set(X + sai * .7, .4 + sai * 2.6, .5 + sai * 1.2); agua.rotation.set(0, t * .4, sin(t * .5) * .4); agua.scale.setScalar(Math.max(.001, une * (1 - trecho(c, .88, .93)))); outros(t * .25, (i, p) => { p.copy(o0[i]).add(passeio(i, t, .2)); return 1; }); h(t, (i, p) => { p.copy(h0[i]).add(passeio(i, t, .3)); return 1; }); };
};

/** Reserva: a hélice do amido e a bola ramificada do glicogênio, sendo roída pelas pontas. */
const reserva: Lugar = v => {
  const f = formaDoAnel(.62), H = v.grupoVazio({ em: [2.2, 0, 0], gira: [0, 0, -.2] }), n = 52; v.muitas(f, PELE, n, (i, o) => { const a = i / 6.2 * 2 * PI; o.position.set(cos(a) * 1.02, (i / n - .5) * 8.6, sin(a) * 1.02); o.rotation.set(0, -a + PI / 2, .3); }, { pai: H });
  // Glicogênio: ramos que se dividem em dois, em todas as direções. Muitas pontas, liberação rápida.
  const G = v.grupoVazio({ em: [6.35, -.1, -.2], escala: .92 }), pts: { p: THREE.Vector3; ponta: boolean }[] = [], cresce = (p: THREE.Vector3, d: THREE.Vector3, nivel: number) => { const q = p.clone(); for (let i = 0; i < 5 - nivel + 1; i++) { q.addScaledVector(d, .27); pts.push({ p: q.clone(), ponta: nivel === 5 }); } if (nivel < 5) { const e = v.naEsfera(1).cross(d).normalize().multiplyScalar(nivel < 3 ? .75 : .95); for (const s of [-1, 1]) cresce(q, d.clone().addScaledVector(e, s).addScaledVector(q, .1).normalize(), nivel + 1); } }; for (let i = 0; i < 6; i++) { const a = i * 2.4, z = 1 - (i + .5) / 3; cresce(v3(), v3(Math.sqrt(1 - z * z) * cos(a), z, Math.sqrt(1 - z * z) * sin(a)), 1); }
  v.muitas(formaDoAnel(.36), { ...PELE, cor: '#ffffff', mancha: '#ffffff' }, pts.length, (i, o, c) => { o.position.copy(pts[i].p); o.rotation.set(i, i * 2, 0); c.set(pts[i].ponta ? '#ff7c5c' : '#f0a048'); }, { pai: G }); v.malha(v.proteina(.34, 7, 4), { cor: '#6c8ce8', relevo: .3, grao: 2, contorno: .9 }, { pai: G });
  const solta = nuvem(v, formaDoAnel(.42), PELE, 26, .1), s0 = Array.from({ length: 26 }, () => ({ d: v.naEsfera(), u: v.sorte() })); v.multidao(['#5f9aa0', '#c98a5a'], 40, 12, 24, .28); const g0 = v3(); const pt = pts.filter(p => p.ponta && p.p.x < 0 && p.p.z > .2 && p.p.y > .4)[0]?.p ?? pts[10].p;
  v.ponto('amido', () => H.localToWorld(v3(-.6, 2.4, 1))); v.ponto('glicogenio', () => G.localToWorld(v3(-.4, 2.1, 1))); v.ponto('ponta', () => G.localToWorld(pt.clone())); v.ponto('livre', () => g0);
  return t => { H.rotation.y = t * .1; G.rotation.set(sin(t * .13) * .2, t * .06, 0); solta(t, (i, p) => { const q = s0[i], u = (q.u + t * .07) % 1; p.copy(G.position).addScaledVector(q.d, mistura(2.7, 5, u)); if (i === 2) g0.copy(p); return suave(u * 6) * suave((1 - u) * 5); }); };
};

/** Celulose: fios retos, colados lado a lado. A enzima que quebra amido não encaixa. */
const parede: Lugar = v => {
  const g = v.grupoVazio({ em: [4.4, .5, 0], gira: [.36, -.4, .1] }), f = formaDoAnel(.66), fila = 30, L = [-2, -1, 0, 1, 2].flatMap(y => [0, 1, 2].map(z => [y * .98, -z * .85] as const)), N = fila * L.length;
  // Cada glicose vem virada em relação à vizinha: é a ligação beta, que deixa o fio reto.
  v.muitas(f, { ...PELE, cor: '#ffffff', mancha: '#ffffff' }, N, (i, o, c) => { const l = Math.floor(i / fila), k = i % fila; o.position.set((k - fila / 2 + .5) * .66, L[l][0] + (k % 2 ? .05 : -.05), L[l][1]); o.rotation.set(k % 2 ? PI : 0, 0, .1); c.set(k % 2 ? '#8cd06c' : '#c8e07c'); }, { pai: g });
  const pontes = v.fibras(4 * 14, { cor: '#c8f4ff', luz: .7, relevo: 0, contorno: .5 }, .018); g.add(pontes.malha); for (let i = 0; i < 56; i++) { const y = (Math.floor(i / 14) - 2) * .98, x = (i % 14 - 6.5) * 1.32; pontes.por(i, v3(x, y + .36, .1), v3(x + .1, y + .64, .1), 0, 1); } pontes.pronto();
  const E = enzima(v, 1.35, { cor: '#c86ca8', mancha: '#7c2f6c', sitio: '#ffc06c' }, { em: [6.6, -2.9, 2.2], gira: [-.5, -.3, .1] }, 21); const fundo = [0, 1, 2, 3].map(i => v.tubo([v3(-9, 3.5 - i * 2.6, -6 - i), v3(0, 4.2 - i * 2.7, -6.5 - i), v3(9, 2.6 - i * 2.4, -7 - i), v3(17, 3.2 - i * 2.5, -8 - i)], .62, { cor: '#a8c86c', mancha: '#6c9444', manchas: .5, relevo: .5, grao: 1.6, contorno: .8, borda: '#f0ffd0' }, undefined, 120, 16)); void fundo; v.multidao(['#7fb85c', '#c8e08c'], 30, 11, 22, .18);
  v.ponto('fio', () => g.localToWorld(v3(-2.6, 2.3, .2))); v.ponto('ponte', () => g.localToWorld(v3(1.3, 1.45, .2))); v.ponto('amilase', () => E.localToWorld(v3(0, 1.2, .5))); return t => { g.rotation.y = -.4 + sin(t * .2) * .12; const k = .5 + .5 * sin(t * .6 + 1); E.position.set(6.6 - k * .2, -2.9 + k * .75, 2.2 - k * .3); E.rotation.z = .1 + sin(t * .6) * .15; };
};

/** Gordura e óleo: caudas retas se empilham; caudas dobradas não deixam. */
const caudas: Lugar = v => {
  const gota = (dobra: boolean) => { const s: [number, number, number, number][] = [[-.36, .3, 0, .17], [0, .38, 0, .17], [.36, .3, 0, .17], [-.36, .04, 0, .15], [0, .1, 0, .15], [.36, .04, 0, .15]]; for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const y = -.22 - i * .235, curva = dobra && i > 3 ? (i - 3) * .16 * (j - 1 || .7) : 0; s.push([(j - 1) * .36 + (i % 2 ? .05 : -.05) + curva, y * (dobra && i > 3 ? .94 : 1), 0, .135]); } return bolinhas(s); };
  const pinta = 'float ox = smoothstep(-.16, .0, vP.y); cor = mix(cor, vec3(.93, .3, .24), ox * (1. - smoothstep(.2, .28, vP.y))); cor = mix(cor, vec3(.4, .46, .56), smoothstep(.2, .28, vP.y));', M = (cor: string) => ({ cor, relevo: .06, contorno: 1, borda: '#fff8dc', lustro: .8, pinta }), reto = v.muitas(gota(false), M('#ffe49c'), 60, (i, o) => { const x = i % 4, z = Math.floor(i / 4) % 5, y = Math.floor(i / 20); o.position.set(.35 + x * 1.18 + (z % 2) * .3, 3.1 - y * 2.7 + (y % 2) * .05, -z * .62 + .4); o.rotation.y = (z % 2) * .2; }); void reto;
  const nT = 34, D = v.muitas(gota(true), M('#ffc048'), nT, () => {}), o = new THREE.Object3D(), d0 = Array.from({ length: nT }, () => ({ p: v3(v.entre(5.6, 11), v.entre(-3.4, 3.8), v.entre(-3.4, .8)), r: v3(v.entre(-1, 1), v.entre(0, 6), v.entre(-1.6, 1.6)) })); D.instanceMatrix.setUsage(THREE.DynamicDrawUsage); v.multidao(['#d8a048', '#a87434'], 34, 12, 24, .28);
  v.ponto('saturada', () => v3(.9, 1.9, 1)); v.ponto('glicerol', () => v3(2.7, 3.4, .9)); v.ponto('insaturada', () => d0[0].p.clone().add(v3(0, -.9, .4))); d0[0].p.set(7.1, 1.2, .9); d0[0].r.set(.1, .3, .15);
  return t => { for (let i = 0; i < nT; i++) { const q = d0[i]; o.position.copy(q.p).add(passeio(i, t, .16)); o.rotation.set(q.r.x + sin(t * .4 + i) * .2, q.r.y + (i ? t * .06 : sin(t * .3) * .2), q.r.z + sin(t * .33 + i) * .2); o.updateMatrix(); D.setMatrixAt(i, o.matrix); } D.instanceMatrix.needsUpdate = true; };
};

/** A mesma energia guardada de dois jeitos: a gota de gordura e o glicogênio encharcado. */
const peso: Lugar = v => {
  const X = v3(6.35, -.1, 0), R = 2.35, r = R / 2, Y = v3(1.75, -.1, .2); v.casca(bola(r, 40), { cor: '#ffc23c', mancha: '#f09a2c', manchas: .3, opaco: .72, relevo: .05, contorno: 1.2, borda: '#fff4c8', lustro: 1, mole: .05, onda: .4 }, { em: Y.toArray(), ordem: 5 }); v.casca(bola(r * 1.13, 36), { cor: '#f8d8b0', opaco: .12, relevo: .1, contorno: 1.3, borda: '#fff8ea', lustro: .8 }, { em: Y.toArray(), ordem: 6 }); v.malha(bola(.3, 18), { cor: '#9c74d0', mancha: '#5c3c98', manchas: .5, relevo: .2, contorno: .9 }, { em: [Y.x + r * .8, Y.y - r * .78, .5], escala: [1.3, .7, .9], gira: [0, 0, .75] });
  const gr = 520; v.muitas(formaDoAnel(.24), PELE, gr, (_, o) => { o.position.copy(v.naEsfera(R * .9 * Math.cbrt(v.sorte()))).add(X); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); }); const na = 620, a0 = Array.from({ length: na }, () => v.naEsfera(R * Math.cbrt(v.sorte())).add(X)), ag = nuvem(v, bolinhas([[0, 0, 0, .15], [.13, .1, 0, .09], [-.13, .1, 0, .09]]), { cor: '#ffffff', luz: .1, contorno: .9, lustro: .8, pinta: 'cor = mix(vec3(.86, .94, 1.), vec3(.32, .62, .98), step(length(vP), .154));' }, na); v.casca(bola(R * 1.06, 36), { cor: '#8cd0f8', opaco: .1, relevo: .04, contorno: 1.25, borda: '#f0faff', lustro: 1, mole: .08, onda: .4 }, { em: X.toArray(), ordem: 6 });
  const fundo = Array.from({ length: 13 }, (_, i) => v.casca(bola(v.entre(1.4, 2.4), 18), { cor: '#ffcf5c', opaco: .4, relevo: .05, contorno: 1.1, borda: '#fff4c8', lustro: .9 }, { em: [-7 + i * 1.9, (i % 3 - 1) * 4.2 + v.entre(-1, 1), -8 - (i % 2) * 2.4] })); void fundo; const vaso = v.tubo([v3(-8, -3.6, -4), v3(0, -4.4, -4.4), v3(8, -3.8, -5), v3(16, -5, -5)], .42, { cor: '#d8443c', mancha: '#8c1c24', manchas: .5, relevo: .2, contorno: .9, borda: '#ffb8a0' }, undefined, 100, 14); void vaso;
  v.ponto('gordura', () => v3(Y.x - .3, Y.y + r * .95, .5)); v.ponto('glicogenio', () => v3(X.x + .2, X.y + R * .5, 1.8)); v.ponto('agua', () => v3(X.x - .9, X.y - R * .62, 1.5)); return t => { ag(t * .5, (i, p) => { p.copy(a0[i]).add(passeio(i, t, .07)); return 1; }); };
};

/** Fosfolipídios soltos encontram sozinhos a posição em que as caudas fogem da água. */
const folha: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.balanco.value = .16; bicamada(v, f, { raio: 13, passo: .46, frente: .5, fundo: 6.5, cabeca: '#e58a5a', dentro: '#d9734f' }); const h = nuvem(v, AGUINHA.g(), AGUINHA.cor, 320, .2), h0 = Array.from({ length: 320 }, (_, i) => v3(v.entre(-7, 14), (i % 2 ? 1 : -1) * v.entre(1.35, 5.4), v.entre(-6, 2.6)));
  const col = v.muitas(bolinhas([[0, .62, 0, .13], [0, .4, 0, .19], [.05, .14, 0, .2], [-.04, -.12, 0, .19], [.04, -.36, 0, .15], [-.03, -.56, 0, .11], [.05, -.72, 0, .09]]), { cor: '#ffe060', relevo: .06, contorno: 1.1, borda: '#fffbd8', lustro: .8, luz: .2, uniforms: { ...f.u, tempo: v.ar.tempo } as Record<string, THREE.IUniform>, mundo: f.glsl }, 12, (i, o) => { const s = i % 2 ? 1 : -1; o.position.set(-1.6 + (i % 6) * 2.15 + (s > 0 ? .5 : 0), s * .1, .66 - (i % 3) * .04); o.rotation.x = s > 0 ? 0 : PI; }); void col; v.multidao(['#c98a5a', '#5f9aa0'], 40, 12, 24, .28);
  v.ponto('cabeca', () => f.em(2.7, .45, 1.1)); v.ponto('cauda', () => f.em(4.1, .5, -.1)); v.ponto('colesterol', () => f.em(5.35, .66, .5)); v.ponto('agua', () => v3(6.4, 2.7, .6)); return t => { h(t, (i, p) => { p.copy(h0[i]).add(passeio(i, t, .25)); return 1.15; }); };
};

export const carboidratosELipidios: Mergulho = {
  id: 'summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios', materia: 'biologia', nome: 'Açúcares e gorduras de perto',
  atos: [
    { trilho: 'Unir açúcares', quando: 'Síntese por desidratação', onde: 'Entre duas moléculas', titulo: ['Dois açúcares,', 'uma água a menos.'], tom: 'agua', lugar: uniao, dura: 13,
      texto: 'O anel âmbar é glicose, o azul é frutose. Quando se unem, uma molécula de água sai e sobra uma ponte de oxigênio, em vermelho: a ligação glicosídica. O resultado é a sacarose, o açúcar da cana. Para separar, é só devolver a água: hidrólise.',
      gancho: 'E se forem milhares?',
      planos: [{ u: 0, de: [1.6, 1.6, 17], para: [3.4, .2, 0] }, { u: .5, de: [3, 1, 13.5], para: [4, -.5, 0] }, { u: 1, de: [4, .6, 12], para: [4.2, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Glicose', em: 'glicose', d: 3.8, nota: 'O combustível principal da célula. É um monossacarídeo.' }, { t: 'Frutose', em: 'frutose', d: 3.8, nota: 'O açúcar das frutas. Glicose com galactose faria lactose; com outra glicose, maltose.' }, { t: 'Ligação glicosídica', em: 'ligacao', d: 3.4, nota: 'Na intolerância à lactose falta a enzima que quebra esta ponte.' }, { t: 'Água que sai', em: 'agua', d: 3.8, nota: 'Sai uma molécula de água para cada ligação formada.' }] },
    { trilho: 'Reserva', quando: 'Energia guardada', onde: 'No amido e no glicogênio', titulo: ['Uma mola', 'e uma árvore.'], tom: 'citosol', lugar: reserva, dura: 13,
      texto: 'Os dois são feitos só de glicose. O amido, à esquerda, é a reserva das plantas e se enrola como mola. O glicogênio, à direita, é a dos animais e se ramifica como árvore. As pontas vermelhas são por onde a glicose sai: com tantas, ela é liberada bem mais rápido.',
      gancho: 'Por que não digerimos a madeira?',
      planos: [{ u: 0, de: [1.6, 1.6, 20], para: [3.4, .2, 0] }, { u: .5, de: [3, 1, 16], para: [4, -.5, 0] }, { u: 1, de: [4, .6, 14], para: [4.3, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Amido', em: 'amido', d: 4.4, nota: 'Fica em grãos na batata, no arroz e no milho.' }, { t: 'Glicogênio', em: 'glicogenio', d: 4.4, nota: 'Estocado no fígado e no músculo. Fungos também o fabricam.' }, { t: 'Ponta do ramo', em: 'ponta', d: 3.6, nota: 'Cada ponta é um lugar em que a enzima pode trabalhar.' }, { t: 'Glicose liberada', em: 'livre', d: 4, nota: 'Vai para o sangue ou direto para a respiração celular.' }] },
    { trilho: 'Celulose', quando: 'Estrutura', onde: 'Na parede de uma célula vegetal', titulo: ['A mesma glicose,', 'virada.'], tom: 'linfa', lugar: parede, dura: 13,
      texto: 'Repare nas cores: cada glicose está de cabeça para baixo em relação à vizinha. Só isso muda, a ligação é beta em vez de alfa. O fio fica reto, encosta em outros e forma uma corda resistente. Nossa amilase, em roxo, tenta e não encaixa. Por isso a celulose sai inteira: é a fibra.',
      gancho: 'E as gorduras?',
      planos: [{ u: 0, de: [1.6, 1.8, 19], para: [3.4, .2, 0] }, { u: .5, de: [3, 1, 15], para: [4, -.5, 0] }, { u: 1, de: [4, .6, 12.5], para: [4.3, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Fio de celulose', em: 'fio', d: 4.4, nota: 'O composto orgânico mais abundante do planeta.' }, { t: 'Ponte de hidrogênio', em: 'ponte', d: 3.6, nota: 'Uma é fraca. Milhares delas fazem a madeira.' }, { t: 'Amilase', em: 'amilase', d: 4, nota: 'Só reconhece a ligação alfa. Quem digere celulose para a vaca são os micróbios do rúmen.' }],
      previsao: { pergunta: 'Por que o óleo é líquido e a manteiga é sólida?', opcoes: ['As caudas do óleo são dobradas', 'O óleo tem mais água'], certa: 0, porque: 'Dupla ligação dobra a cauda, e moléculas dobradas não se encaixam umas nas outras.' } },
    { trilho: 'Óleo e gordura', quando: 'Glicerídeos', onde: 'Entre moléculas de gordura', titulo: ['Retas empilham,', 'dobradas escorrem.'], tom: 'bancada', lugar: caudas, dura: 13,
      texto: 'Cada peça é um triglicerídeo: uma cabeça de glicerol e três caudas. À esquerda, as caudas são retas e se empilham como lápis em caixa: é a gordura sólida. À direita, uma dupla ligação dobra a cauda, sobra espaço e tudo desliza: é o óleo.',
      gancho: 'Por que o corpo prefere guardar gordura?',
      planos: [{ u: 0, de: [1.8, 1.6, 19], para: [3.6, .2, 0] }, { u: .5, de: [3.2, 1, 15.5], para: [4.2, -.5, 0] }, { u: 1, de: [4.2, .6, 14], para: [4.6, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Caudas saturadas', em: 'saturada', d: 4.4, nota: 'Só ligações simples. Manteiga e banha são assim.' }, { t: 'Glicerol', em: 'glicerol', d: 4.4, nota: 'A peça que une as três caudas, os ácidos graxos.' }, { t: 'Cauda insaturada', em: 'insaturada', d: 4, nota: 'A gordura trans é insaturada, mas a cauda fica reta. Por isso ela se comporta como sólida.' }],
      previsao: { pergunta: 'Para guardar a mesma energia, o que pesa menos?', opcoes: ['Glicogênio', 'Gordura'], certa: 1, porque: 'Ela rende 9 kcal por grama, contra 4, e fica guardada sem água.' } },
    { trilho: 'Peso da reserva', quando: 'A mesma energia', onde: 'Gordura e glicogênio lado a lado', titulo: ['Seca e leve,', 'ou molhada e pesada.'], tom: 'torax', lugar: peso, dura: 12,
      texto: 'As duas bolas guardam a mesma energia. A dourada é gordura pura, sem água. A outra é glicogênio, que segura até três vezes o próprio peso em água. Por isso uma ave que vai atravessar o oceano engorda antes: com glicogênio, ela não sairia do chão.',
      gancho: 'Gordura serve só para isso?',
      planos: [{ u: 0, de: [1.8, 1.4, 18], para: [3.6, .2, 0] }, { u: .5, de: [3.2, .8, 14.5], para: [4.2, -.6, 0] }, { u: 1, de: [4, .5, 13.4], para: [4.3, -.5, 0] }], retrato: .8,
      rotulos: [{ t: 'Gordura', em: 'gordura', d: 4, nota: '9 kcal por grama. Mais lenta de usar, mas muito mais compacta.' }, { t: 'Glicogênio', em: 'glicogenio', d: 4.4, nota: '4 kcal por grama. É a reserva de uso rápido, que acaba em horas.' }, { t: 'Água presa', em: 'agua', d: 4, nota: 'O glicogênio gosta de água; a gordura foge dela.' }] },
    { trilho: 'Membrana', quando: 'Fosfolipídios', onde: 'Na superfície da célula', titulo: ['Metade ama a água,', 'metade foge.'], tom: 'citosol', lugar: folha, dura: 12,
      texto: 'O fosfolipídio tem cabeça que gosta de água e caudas que fogem dela. Na água, ele se arruma sozinho em duas camadas, com as caudas escondidas no meio. É a membrana de toda célula.',
      gancho: '',
      planos: [{ u: 0, de: [1.8, 2, 17], para: [3.6, .3, 0] }, { u: .5, de: [3.2, 1.4, 12.5], para: [4.1, -.2, 0] }, { u: 1, de: [4, 1.2, 10.5], para: [4.3, -.1, 0] }], retrato: .8,
      rotulos: [{ t: 'Cabeça polar', em: 'cabeca', d: 3.6, nota: 'Fica voltada para a água, dos dois lados.' }, { t: 'Caudas', em: 'cauda', d: 3.4, nota: 'São ácidos graxos. Ter os dois lados é ser anfipático.' }, { t: 'Colesterol', em: 'colesterol', d: 3.4, nota: 'Regula a fluidez e é matéria-prima dos hormônios sexuais e da vitamina D.' }] },
  ],
  fecho: 'A gordura libera mais energia por grama e é armazenada sem água. O fosfolipídio forma a membrana por ser anfipático.',
};
