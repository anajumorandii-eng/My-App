import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { bolinhas, nuvem, passeio } from '../pecasMembrana';
import { abdome, estomago, formaDaVilosidade, gotaComBile, noAbdome, noEstomago } from '../pecasDigestao';

const ACIDO = '#ffe07a', GLICOSE = '#ffb347', AMINO = '#c58cf0', LIPIDIO = '#ffe9a8';

const tronco: Lugar = v => {
  abdome(v); v.multidao(['#8a4a44', '#a8755a'], 40, 16, 30, .3);
  v.ponto('figado', () => noAbdome(-.06, .05, .13)); v.ponto('estomago', () => noAbdome(.055, -.015, .12)); v.ponto('delgado', () => noAbdome(0, -.18, .12)); v.ponto('grosso', () => noAbdome(-.155, -.19, .08)); v.ponto('transverso', () => noAbdome(.02, -.09, .13));
  return () => {};
};

/** O amido sendo cortado de dois em dois, até o ácido chegar e desmontar a enzima. */
const amido: Lugar = v => {
  v.multidao(['#b98a3a', '#8a6a2a', '#c9a860'], 80, 8, 24, .34); const N = 58, x0 = (i: number) => 8.5 - i * .31, linha = (i: number) => v3(x0(i), Math.sin(i * .33) * .75 + .5, Math.cos(i * .33) * .75), solta = { value: 0 };
  const g = new THREE.CylinderGeometry(.24, .24, .16, 6, 1); g.rotateX(Math.PI / 2); const m = v.muitas(g, { cor: '#ffd58a', mancha: '#e8a54a', manchas: .4, relevo: .1, grao: 2, contorno: .8, borda: '#fff2cf', lustro: .5, luz: .12 }, N, () => {}), o = new THREE.Object3D(), d = Array.from({ length: N }, () => ({ a: v.naEsfera(), w: v.entre(.5, 1) })); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const enz = v.grupoVazio(); v.malha(v.proteina(1.75, 31, 8), { cor: '#5f9ed6', mancha: '#3f6fb8', manchas: .5, relevo: .22, grao: .6, contorno: .8, borda: '#d4ebff', lustro: .45, mole: .15, onda: .4, uniforms: { solta }, forma: 'uniform float solta; vec3 forma(vec3 p) { vec3 k = macia(p * .22 + 3.).rgb - .5; return p * (1. - solta * .15) + k * solta * 5.2; }' }, { pai: enz });
  const ions = nuvem(v, bola(.09, 6), ACIDO, 160, 1.3), h = Array.from({ length: 160 }, () => ({ c: v3(v.entre(-8, 8), v.entre(-5, 5), v.entre(-3, 5)), u: v.sorte() }));
  v.ponto('amido', () => linha(46)); v.ponto('amilase', () => enz.position); v.ponto('maltose', () => v3(5, -1.2, 1.4)); v.ponto('acido', () => v3(1.2, -2.6, 2));
  return (t, f) => {
    const e = mistura(3, 31, trecho(f, .04, .6)), ph = trecho(f, .55, .78); solta.value = trecho(f, .66, .92); enz.position.copy(linha(e)).add(v3(-.1, .2, -.35 - solta.value * .8)); enz.rotation.set(Math.sin(t * .7) * .12, t * .05, Math.sin(t * .9) * .1);
    for (let i = 0; i < N; i++) { const p = linha(i), j = Math.floor(i / 2), k = suave((e - j * 2 - 2.2) / 9), c = linha(j * 2 + .5); o.position.copy(p); o.rotation.set(0, 0, i * .33 + t * .1); if (k > 0) { const s = d[j]; o.position.copy(p.sub(c).applyAxisAngle(s.a, t * .4 * k + j)).add(c).addScaledVector(s.a, k * 2.2 * s.w).add(passeio(j, t, .35 * k)); } o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true;
    ions(t, (i, p) => { const x = h[i]; p.copy(x.c).add(passeio(i, t, .4)); p.x += (1 - ph) * -7; return ph * suave(ph * 3 - x.u); });
  };
};

const estomagoAberto: Lugar = v => {
  const onda = estomago(v), via = new THREE.CatmullRomCurve3([[-.165, .36, .0], [-.105, .24, .01], [-.02, .12, -.03], [.1, .02, -.06], [.12, -.1, -.03], [.03, -.13, .03], [-.078, -.085, .03], [-.17, -.06, .04], [-.213, -.16, .04], [-.17, -.27, .04], [-.06, -.25, .04], [.05, -.32, .04]].map(p => noEstomago(p[0], p[1], p[2])));
  const N = 150, quimo = nuvem(v, v.proteina(.12, 3, 3), '#e8b45e', N, .15), d = Array.from({ length: N }, () => ({ u: v.sorte(), j: v.naEsfera(v.entre(.05, .42)) })), M = 120, ions = nuvem(v, bola(.05, 5), ACIDO, M, 1.3), h = Array.from({ length: M }, () => ({ u: v.sorte(), w: v.entre(.12, .25), p: noEstomago(v.entre(-.04, .12), v.entre(-.19, -.08), .02), j: v.naEsfera(.7) }));
  v.ponto('pregas', () => noEstomago(.036, -.13, .02)); v.ponto('musculo', () => noEstomago(.143, 0, .11)); v.ponto('piloro', () => noEstomago(-.078, -.09, .04)); v.ponto('duodeno', () => noEstomago(-.205, -.13, .04));
  return t => { const u = (t / 5.2) % 1, n = Math.floor(t / 5.2); onda.value = u; quimo(t * .4, (i, p) => { const x = d[i], a = (x.u + (n + trecho(u, .2, .9)) * .09) % 1; via.getPoint(a, p); p.addScaledVector(x.j, 1 - .45 * trecho(a, .42, .55)); return suave(a * 12) * suave((1 - a) * 12) * (1 - .45 * trecho(a, .3, .6)); }); ions(t, (i, p) => { const x = h[i], k = (x.u + t * x.w) % 1; p.copy(x.p).addScaledVector(x.j, k).add(v3(0, 0, .3 + k * .5)); return Math.sin(k * Math.PI); }); };
};

/** A mesma gordura, em gota grande e em gotículas: o volume não muda, a superfície sim. */
const bile: Lugar = v => {
  v.multidao(['#3f7a5a', '#5a8a4a', '#8a9a4a'], 80, 9, 24, .34); const { gota, sais } = gotaComBile(), G = [[-1.6, .9, 0, 2.5], [2.5, -1, .4, 2.1], [1.5, 2.6, -1.4, 1.6]], P = 34, N = G.length * P, GORDURA = { cor: '#f4c542', mancha: '#e09a2a', manchas: .4, relevo: .05, grao: .5, contorno: .9, borda: '#fff3b8', lustro: .85, mole: .25, onda: .35 } as const;
  const grande = G.map(([x, y, z, r]) => ({ r, c: v3(x, y, z), g: v.malha(bola(1, 30), GORDURA, { em: [x, y, z] }) })), pequena = v.muitas(gota, { ...GORDURA, mole: 0 }, N, () => {}), veste = v.muitas(sais, { cor: '#4fc88c', relevo: 0, contorno: .9, borda: '#d8ffe6', luz: .25, lustro: .5 }, N, () => {}), o = new THREE.Object3D(); for (const m of [pequena, veste]) m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const d = Array.from({ length: N }, (_, i) => { const b = G[Math.floor(i / P)], a = v.naEsfera(); return { a, b, q: v3(b[0], b[1], b[2]).addScaledVector(a, b[3] * .82), ate: v3(b[0], b[1], b[2]).addScaledVector(a, b[3] * v.entre(1.15, 2.3)).multiplyScalar(1.05), r: b[3] / Math.cbrt(P) * v.entre(.8, 1.15), s: v.sorte(), g: v.naEsfera() }; }), pos = d.map(() => v3());
  const L = 40, lipase = v.muitas(v.proteina(.3, 17, 4), { cor: '#e0608c', mancha: '#a83a78', manchas: .5, relevo: .4, grao: 2, contorno: .9, borda: '#ffd0e4', lustro: .4 }, L, () => {}), l0 = Array.from({ length: L }, () => ({ de: v.naEsfera(v.entre(6, 9)), a: v.naEsfera() })); lipase.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const F = 150, acidos = nuvem(v, bolinhas([[0, 0, 0, .55], [-.6, .12, 0, .35], [-1.05, -.08, 0, .35], [-1.5, .12, 0, .35], [-1.95, -.08, 0, .35]]).scale(.16, .16, .16), LIPIDIO, F, .5), f0 = Array.from({ length: F }, () => ({ u: v.sorte(), w: v.entre(.1, .2), a: v.naEsfera() }));
  v.ponto('gota', () => grande[0].c.clone().add(v3(0, 1, 2))); v.ponto('sais', () => pos[7]); v.ponto('lipase', () => { const p = v3(), m = new THREE.Matrix4(); lipase.getMatrixAt(4, m); return p.setFromMatrixPosition(m); });
  return (t, f) => {
    grande.forEach((b, i) => { const k = trecho(f, .1 + i * .06, .5 + i * .06); b.g.scale.setScalar(Math.max(1e-3, b.r * Math.cbrt(1 - k))); b.g.position.copy(b.c).add(passeio(i, t, .12)); });
    d.forEach((x, i) => { const g = Math.floor(i / P), a = .08 + g * .06 + x.s * .34, k = trecho(f, a, a + .12), s = trecho(f, a + .03, a + .3); pos[i].copy(x.q).lerp(x.ate, s).add(passeio(i, t, .22 * s)); o.position.copy(pos[i]); o.quaternion.setFromAxisAngle(x.g, t * .25 + i); o.scale.setScalar(Math.max(1e-3, x.r * k * (1 - .25 * trecho(f, .78, 1)))); o.updateMatrix(); pequena.setMatrixAt(i, o.matrix); veste.setMatrixAt(i, o.matrix); });
    l0.forEach((x, i) => { const c = (i * 5 + 3) % N, k = trecho(f, .55 + (i % 7) * .02, .76 + (i % 7) * .02); o.position.copy(x.de).lerp(pos[c].clone().addScaledVector(x.a, d[c].r * 1.05), k).add(passeio(i, t, .3 * (1 - k))); o.rotation.set(i, t * .4 + i, 0); o.scale.setScalar(1); o.updateMatrix(); lipase.setMatrixAt(i, o.matrix); });
    pequena.instanceMatrix.needsUpdate = veste.instanceMatrix.needsUpdate = lipase.instanceMatrix.needsUpdate = true; const sai = trecho(f, .74, .92); acidos(t, (i, p) => { const x = f0[i], c = ((i % L) * 5 + 3) % N, u = (x.u + t * x.w) % 1; p.copy(pos[c]).addScaledVector(l0[i % L].a, d[c].r * 1.3).addScaledVector(x.a, u * 1.8); return sai * Math.sin(u * Math.PI); });
  };
};

/** Fase 0–1: o tapete de vilosidades. 1–2: uma delas aberta, com os dois caminhos de saída. */
const ALTO = 6.4, RAIO = 1.25;
const vilosidades: Lugar = v => {
  const chao = (x: number, z: number) => Math.sin(x * .28 + 1) * .9 + Math.cos(z * .22) * .7 - 3.6, PELE = { cor: '#e08a86', mancha: '#c4595f', manchas: .55, relevo: .34, grao: 1.5, pele: [.2, .6, .5, 0] as const, contorno: .95, borda: '#ffd2c2', lustro: .4 }, onda = 'vec3 forma(vec3 p) { float k = p.y * p.y * .012; return p + vec3(sin(tempo * .8 + p.y * .3), 0., cos(tempo * .63)) * k; }';
  const dedos: [number, number, number, number][] = []; for (let x = -9; x <= 9; x++) for (let z = -9; z <= 2; z++) { const X = x * 2.55 + (z & 1) * 1.27 + v.entre(-.35, .35), Z = z * 2.2 + v.entre(-.35, .35); if (Math.hypot(X, Z) > 2.1 && !(Z > 1.5 && Math.abs(X) < 3.6)) dedos.push([X, Z, v.entre(.72, 1.08), v.entre(0, 6)]); }
  v.muitas(formaDaVilosidade(ALTO, RAIO * .86, 30, 22), { ...PELE, mundo: 'vec3 mundo(vec3 w, vec3 c) { float h = max(0., w.y - c.y); return w + vec3(sin(tempo * .8 + c.x * .5 + c.z * .3), 0., cos(tempo * .63 + c.z * .4)) * h * h * .012; }' }, dedos.length, (i, o) => { const [x, z, k, g] = dedos[i]; o.position.set(x, chao(x, z), z); o.rotation.set(Math.sin(g) * .09, g, Math.cos(g) * .09); o.scale.set(.95 + k * .1, k, .95 + k * .1); });
  const piso = new THREE.PlaneGeometry(56, 46, 90, 80); piso.rotateX(-Math.PI / 2); const q = piso.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, chao(q.getX(i), q.getZ(i) - 8) + .1); piso.computeVertexNormals(); v.malha(piso, { ...PELE, cor: '#b8545a', mancha: '#8a3440' }, { em: [0, 0, -8] });
  const Y = chao(0, 0), centro = v.grupoVazio({ em: [0, Y, 0] }), casca = v.casca(formaDaVilosidade(ALTO, RAIO, 80, 60), { ...PELE, opaco: .99, denso: true, afina: 1.5, forma: onda }, { pai: centro }), dentro = v.grupoVazio({ pai: centro });
  // Fileira de células da parede, com o núcleo na base: é uma camada só entre a comida e o sangue.
  const nuc: [number, number][] = []; for (let y = .5; y < ALTO - .55; y += .42) for (let a = 0; a < 6.28; a += .5) nuc.push([a + (Math.round(y / .42) & 1) * .25, y]);
  v.muitas(bola(.062, 5), { cor: '#8a3f78', relevo: .2, grao: 2, contorno: .4 }, nuc.length, (i, o) => { const [a, y] = nuc[i], r = RAIO * .84 * (y > ALTO * .8 ? Math.sqrt(1 - ((y / ALTO - .8) / .2) ** 2) : 1); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.scale.set(1, 1.5, 1); }, { pai: dentro });
  v.malha(new THREE.CapsuleGeometry(.24, ALTO * .7, 12, 26), { cor: '#e6e2a0', mancha: '#b9c878', manchas: .5, relevo: .15, grao: 1.6, contorno: .9, borda: '#fffbd0', lustro: .5, luz: .12, forma: onda }, { pai: dentro, em: [0, ALTO * .36, 0] });
  const rede = (fase: number, s: number) => Array.from({ length: 34 }, (_, i) => { const u = i / 33; return v3(Math.cos(fase + u * 5.2 * s) * .62 * Math.sqrt(1 - Math.max(0, (u - .8) / .2) ** 2 * .9), u * ALTO * .86, Math.sin(fase + u * 5.2 * s) * .62 * Math.sqrt(1 - Math.max(0, (u - .8) / .2) ** 2 * .9)); }), CAP = { relevo: .15, grao: 2, contorno: .7, lustro: .55, forma: onda } as const;
  const vias = [[0, 1], [2.1, 1], [4.2, 1], [1, -1], [3.1, -1], [5.2, -1]].map(([f, s], i) => { const p = rede(f, s); v.tubo(p, .075, { ...CAP, cor: i < 3 ? '#d8332c' : '#6b3a9c', borda: i < 3 ? '#ffb0a0' : '#cdb0ff' }, { pai: dentro }, 120, 9); return new THREE.CatmullRomCurve3(p); });
  const nutre = (g: THREE.BufferGeometry, cor: string, n: number, gordura: boolean) => { const m = nuvem(v, g, cor, n, .75, centro), d = Array.from({ length: n }, () => ({ u: v.sorte(), w: v.entre(.05, .1), a: v.entre(0, 6.28), y: v.entre(1.6, ALTO * .86), c: Math.floor(v.sorte() * 6), r: v.entre(2.2, 4.4), k: v.sorte() }));
    return (t: number, forca: number) => m(t, (i, p) => { const x = d[i], u = (x.u + t * x.w) % 1, uy = x.y / (ALTO * .86), alvo = gordura ? v3(0, x.y * .85, 0) : vias[x.c].getPoint(uy); if (u < .55) p.set(Math.cos(x.a) * x.r, x.y + 1.2, Math.sin(x.a) * x.r).lerp(alvo, suave(u / .55)); else if (gordura) p.set(0, mistura(alvo.y, -.4, (u - .55) / .45), .02); else vias[x.c].getPoint(uy * (1 - (u - .55) / .45), p); return forca * suave(u * 8) * (1 - trecho(u, .93, 1)) * (u > .55 ? .8 : 1); }); };
  const gli = nutre(new THREE.CylinderGeometry(.09, .09, .06, 6), GLICOSE, 90, false), ami = nutre(bolinhas([[0, 0, 0, .07], [.09, .04, 0, .05]]), AMINO, 70, false), lip = nutre(bola(.12, 6), LIPIDIO, 46, true), livres = nuvem(v, bola(.07, 5), GLICOSE, 90, .6), l0 = Array.from({ length: 90 }, () => v3(v.entre(-11, 11), v.entre(-1, 6.5), v.entre(-8, 4)));
  v.ponto('vilosidade', () => v3(3.6, chao(3.6, -2.2) + ALTO * .8, -1.2)); v.ponto('prega', () => v3(5.6, 1.4, -6)); v.ponto('microvilos', () => v3(-.9, Y + ALTO * .72, .8)); v.ponto('capilar', () => v3(.5, Y + ALTO * .45, .6)); v.ponto('quilifero', () => v3(0, Y + ALTO * .62, .25)); v.ponto('parede', () => v3(-1.1, Y + ALTO * .55, .4));
  return (t, f) => { const k = trecho(f, 1.02, 1.3); unis(casca.fora).opaco.value = mistura(.99, .13, k); casca.dentro.visible = dentro.visible = k > .02; gli(t, k); ami(t, k); lip(t, k); livres(t, (i, p) => { p.copy(l0[i]).add(passeio(i, t, .5)); return 1 - .7 * k; }); };
};

/** Fim do trajeto: a água sai do colo e o que sobra vai ficando firme. */
const grosso: Lugar = v => {
  abdome(v); const AGUA = 240, colo = new THREE.CatmullRomCurve3([[-.15, -.29, .1], [-.16, -.2, .1], [-.15, -.11, .11], [-.06, -.1, .135], [.03, -.085, .14], [.12, -.05, .12], [.155, -.14, .09], [.155, -.24, .08], [.1, -.31, .09]].map(p => noAbdome(p[0], p[1], p[2]))), agua = nuvem(v, bolinhas([[0, 0, 0, .5], [.45, .35, 0, .3], [-.45, .35, 0, .3]]).scale(.17, .17, .17), '#7cc8f2', AGUA, .6), d = Array.from({ length: AGUA }, () => ({ u: v.sorte(), s: v.sorte(), w: v.entre(.1, .22), a: v.naEsfera() }));
  // O modelo tem o ceco aberto: é por essa janela que se vê a microbiota, que vive dentro do tubo.
  const B = 70, bac = v.muitas(new THREE.CapsuleGeometry(.055, .17, 6, 12), { cor: '#8fd16a', mancha: '#5a9a48', manchas: .5, relevo: .3, grao: 3, contorno: .9, borda: '#e2ffc8', luz: .2 }, B, () => {}), o = new THREE.Object3D(), ceco = noAbdome(-.118, -.288, .1), b0 = Array.from({ length: B }, () => ({ p: ceco.clone().add(v3(v.entre(-.6, .6), v.entre(-.55, .55), v.entre(-.5, .4))), g: v.naEsfera() })); bac.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  v.ponto('agua', () => noAbdome(-.09, -.05, .17)); v.ponto('colo', () => noAbdome(-.155, -.2, .12)); v.ponto('biota', () => ceco.clone().add(v3(.2, .2, .5)));
  return t => { agua(t, (i, q) => { const x = d[i], k = (x.s + t * x.w) % 1; colo.getPoint(x.u, q); q.addScaledVector(x.a, .3 + k * 2.4); q.z += .6 + k * .8; return Math.sin(k * Math.PI) * (1 - .5 * x.u); }); b0.forEach((x, i) => { o.position.copy(x.p).add(passeio(i, t, .16)); o.quaternion.setFromAxisAngle(x.g, t * .3 + i); o.updateMatrix(); bac.setMatrixAt(i, o.matrix); }); bac.instanceMatrix.needsUpdate = true; };
};

export const digestao: Mergulho = {
  id: 'summary-biologia-fisiologia-da-digestao', materia: 'biologia', nome: 'O caminho da comida', orgaos: ['abdome', 'estomago'],
  atos: [
    { trilho: 'O trajeto', quando: 'Depois da refeição', onde: 'Dentro do abdome', titulo: ['Um tubo', 'e vários ofícios.'], tom: 'torax', lugar: tronco, dura: 11,
      texto: 'A comida entra em pedaços grandes demais para atravessar uma célula. Digerir é quebrar esses pedaços até caberem: amido vira glicose, proteína vira aminoácido, gordura vira ácido graxo e glicerol. Cada trecho do tubo tem seu pH e suas enzimas.',
      gancho: 'Começar pela boca',
      planos: [{ u: 0, de: [-7, 2, 34], para: [-3.6, -1.6, 0] }, { u: .6, de: [5, -1, 21], para: [-2.4, -1.6, 0] }, { u: 1, de: [-1, -2, 23], para: [-3, -2.4, 0] }], retrato: .6,
      rotulos: [{ t: 'Fígado', em: 'figado', d: 8, nota: 'Produz a bile o tempo todo e recebe, pela veia porta, quase tudo o que o intestino absorve.' }, { t: 'Estômago', em: 'estomago', d: 6, nota: 'Aqui ele está aberto. O interior é ácido, com pH em torno de 2, e é onde começa a digestão das proteínas.' }, { t: 'Intestino delgado', em: 'delgado', d: 7, nota: 'Completa a digestão e faz a maior parte da absorção. É nele que o amido volta a ser digerido.' }],
      previsao: { pergunta: 'Quando o alimento chega ao estômago, a amilase da saliva:', opcoes: ['Continua cortando o amido', 'Para de funcionar'], certa: 1, porque: 'O pH ácido muda a forma da enzima, e sem a forma certa ela não corta mais nada.' } },
    { trilho: 'Amido', quando: 'Ainda na boca', onde: 'Uma fita de amido', titulo: ['Cortar', 'de dois em dois.'], tom: 'seiva', lugar: amido, dura: 14,
      texto: 'O amido é uma fila de glicoses. Mastigar aumenta a superfície, e a amilase salivar corre pela fita soltando pares: a maltose. O trabalho vai bem até a comida cair no estômago. Ali, o ácido desmancha a forma da enzima, e a digestão do amido só recomeça no intestino.',
      gancho: 'Cair no estômago',
      planos: [{ u: 0, de: [-1, 1.6, 15], para: [-1.6, -.2, 0] }, { u: .5, de: [1.5, .8, 10], para: [-1.4, -.3, 0] }, { u: 1, de: [-1.8, .8, 11.6], para: [-2.2, -.3, 0] }], retrato: .5,
      rotulos: [{ t: 'Amilase salivar', em: 'amilase', d: 4.4, nota: 'Também chamada ptialina. Trabalha em pH próximo do neutro, levemente alcalino, como o da boca.' }, { t: 'Amido', em: 'amido', d: 4, nota: 'Cada peça da fita é uma glicose. Inteira, a molécula não atravessa a parede do intestino.' }, { t: 'Maltose', em: 'maltose', d: 3.6, nota: 'Duas glicoses unidas. No intestino delgado, outra enzima separa o par.' }] },
    { trilho: 'Estômago', quando: 'Nas horas seguintes', onde: 'O estômago aberto', titulo: ['Um banho', 'de ácido.'], tom: 'torax', lugar: estomagoAberto, dura: 12,
      texto: 'O ácido clorídrico desenrola as proteínas, mata micróbios e transforma o pepsinogênio em pepsina, que as corta em pedaços. A enzima sai inativa da célula e só vira tesoura aqui fora. A parede não se digere porque há muco sobre ela e células novas a cada poucos dias.',
      gancho: 'Passar pelo piloro',
      planos: [{ u: 0, de: [-3, 1.6, 17], para: [-2.4, -.3, 0] }, { u: .5, de: [-.6, -.4, 13.4], para: [-2.2, -.9, 0] }, { u: 1, de: [-3.4, -.8, 12.5], para: [-3.2, -1.3, 0] }], retrato: .4,
      rotulos: [{ t: 'Pregas da mucosa', em: 'pregas', d: 4, nota: 'Cobertas por muco alcalino. Quando ele falha, muitas vezes pela bactéria H. pylori, surgem gastrite e úlcera.' }, { t: 'Camadas de músculo', em: 'musculo', d: 4.4, nota: 'Fibras em direções diferentes apertam e misturam. A gastrina estimula a produção do suco gástrico.' }, { t: 'Duodeno', em: 'duodeno', d: 4, nota: 'Aqui o ácido dispara a secretina: o pâncreas manda bicarbonato e o pH sobe, como a tripsina precisa.' }] },
    { trilho: 'Bile', quando: 'Ao chegar a gordura', onde: 'No duodeno', titulo: ['Repartir', 'não é digerir.'], tom: 'linfa', lugar: bile, dura: 15,
      texto: 'Gordura e água não se misturam, e a lipase só alcança a superfície da gota. A bile não tem enzima: seus sais separam a gota em gotículas e não deixam que se juntem de novo. A gordura é a mesma, mas a superfície se multiplica. Só então a lipase digere.',
      gancho: 'Encostar na parede do intestino',
      planos: [{ u: 0, de: [-2, 1.4, 15], para: [-1.8, .2, 0] }, { u: .55, de: [2, 1, 12], para: [-1.5, .1, 0] }, { u: 1, de: [-1.4, .4, 10], para: [-1.8, 0, 0] }], retrato: .82,
      rotulos: [{ t: 'Sais biliares', em: 'sais', d: 3.2, nota: 'Um lado gosta de gordura, o outro gosta de água. É isso que os prende à superfície da gotícula.' }, { t: 'Lipase', em: 'lipase', d: 3.2, nota: 'Vem do pâncreas e é quem quebra a gordura, em ácidos graxos e glicerol. Ela trabalha na superfície.' }, { t: 'Gordura', em: 'gota', d: 4.4, nota: 'Sua chegada libera a colecistocinina, que contrai a vesícula. A vesícula só guarda a bile: quem a produz é o fígado.' }] },
    { trilho: 'Vilosidades', quando: 'Horas de contato', onde: 'A parede do delgado', titulo: ['Uma parede', 'que se dobra.'], tom: 'torax', lugar: vilosidades, dura: 12,
      texto: 'De perto, a parede do delgado parece um tapete. São três dobras, uma dentro da outra: as pregas, as vilosidades sobre as pregas e as microvilosidades sobre cada célula. Somadas, elas multiplicam muitas vezes a superfície que toca a comida.',
      gancho: 'Abrir uma vilosidade',
      planos: [{ u: 0, de: [-5, 13, 21], para: [-2.4, -1.4, -3] }, { u: .6, de: [3, 9.5, 14.5], para: [-2, -.6, -2] }, { u: 1, de: [-1.6, 4.6, 12.5], para: [-2.2, .2, -.6] }], retrato: .6,
      rotulos: [{ t: 'Vilosidade', em: 'vilosidade', d: 4.4, nota: 'Cada dedo tem menos de um milímetro e uma única camada de células separando a comida do sangue.' }, { t: 'Prega circular', em: 'prega', d: 8, nota: 'A dobra maior, visível a olho nu, que forma ondas no fundo deste tapete.' }, { t: 'Microvilosidades', em: 'microvilos', d: 3, nota: 'Dobras da membrana de cada célula, finas demais para ver aqui. É nelas que termina a digestão.' }],
      previsao: { pergunta: 'A gordura absorvida vai primeiro para:', opcoes: ['O capilar sanguíneo', 'O vaso linfático'], certa: 1, porque: 'Reconstituída na célula, ela entra no quilífero e só chega ao sangue mais adiante, sem passar antes pelo fígado.' } },
    { trilho: 'Duas saídas', quando: 'Na absorção', onde: 'Dentro da vilosidade', titulo: ['Cada um', 'por sua porta.'], tom: 'torax', lugar: vilosidades, dura: 12,
      texto: 'Glicose e aminoácidos atravessam a célula e entram nos capilares, que se juntam na veia porta e seguem direto para o fígado. A gordura toma outra saída: é remontada dentro da célula e entra no quilífero, o vaso linfático no centro da vilosidade.',
      gancho: 'E o que não foi absorvido?',
      planos: [{ u: 0, de: [-1.6, 4.6, 12.5], para: [-2.2, .2, -.6] }, { u: .5, de: [1, 2.8, 9.4], para: [-1.7, .1, 0] }, { u: 1, de: [-1.6, 2.4, 10.4], para: [-2, -.1, 0] }], retrato: .6,
      rotulos: [{ t: 'Quilífero', em: 'quilifero', d: 2.8, nota: 'Vaso linfático de fundo cego. Os lipídios só alcançam a circulação sanguínea depois de percorrer a linfa.' }, { t: 'Capilares', em: 'capilar', d: 2.8, nota: 'Recebem glicose e aminoácidos. O fígado é o primeiro a ver esse sangue e guarda parte da glicose.' }, { t: 'Célula da parede', em: 'parede', d: 2.6, nota: 'Uma só camada. Ela é trocada em poucos dias, porque vive em contato com enzimas e atrito.' }] },
    { trilho: 'Intestino grosso', quando: 'No fim do trajeto', onde: 'O colo', titulo: ['O que sobra', 'ainda serve.'], tom: 'torax', lugar: grosso, dura: 12,
      texto: 'Aqui quase não há digestão por enzimas nossas. O colo recupera água e sais, e é isso que dá consistência às fezes. Bactérias fermentam as fibras e produzem vitamina K e vitaminas do complexo B. Um antibiótico forte pode matá-las e causar diarreia.',
      gancho: '',
      planos: [{ u: 0, de: [-4, -1, 26], para: [-3, -3.4, 0] }, { u: .5, de: [-3.6, -3.4, 15], para: [-4.6, -5.6, 1] }, { u: 1, de: [1, -3, 19], para: [-3.4, -5, 0] }], retrato: .5,
      rotulos: [{ t: 'Água', em: 'agua', d: 5, nota: 'Sai do conteúdo e volta para o sangue. Se o trânsito é rápido demais, não dá tempo: é a diarreia.' }, { t: 'Microbiota', em: 'biota', d: 4, nota: 'Compete com micróbios perigosos e alimenta as células do colo com o que produz ao fermentar as fibras.' }, { t: 'Colo', em: 'colo', d: 5.6, nota: 'A parede avança em ondas lentas. A maior parte da absorção de nutrientes já aconteceu antes, no delgado.' }] },
  ],
  fecho: 'A amilase corta o amido e para no ácido. A pepsina precisa desse ácido; a tripsina, do contrário. A bile reparte a gordura e a lipase digere. No delgado, açúcar e aminoácido vão ao sangue, e a gordura, à linfa.',
};
