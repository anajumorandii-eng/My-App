import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3, type Vivo } from '../vivo';
import { bola, mitocondrias, vesiculas } from '../pecasCelula';
import { bicamada, canal, Folha, passeio, soltos } from '../pecasMembrana';
import { apontar, espalhar, virus } from '../pecasSangue';
import { emRna, fita, letra } from '../pecasGene';

const CAPS = '#e0a24a', RNA = '#ff7f9a', ESP = '#e2614f';
/** Peça do capsídeo: um pequeno domo de seis lóbulos. */
function capsomero(r = .3) { const g = bola(1, 7), p = g.attributes.position, q = v3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const a = Math.atan2(q.z, q.x); q.multiplyScalar(r * (1 + .13 * Math.cos(a * 6) * (1 - q.y * q.y))); p.setXYZ(i, q.x, q.y * .62, q.z); } g.computeVertexNormals(); return g; }
const VERTICES = (n: number) => { const g = new THREE.IcosahedronGeometry(1, n), p = g.attributes.position, s = new Map<string, THREE.Vector3>(); for (let i = 0; i < p.count; i++) { const q = v3().fromBufferAttribute(p, i).normalize(); s.set(`${q.x.toFixed(2)},${q.y.toFixed(2)},${q.z.toFixed(2)}`, q); } return [...s.values()]; };
/** Capsídeo peça por peça; `junta` diz quanto cada uma já chegou ao lugar. */
function capsideo(v: Vivo, r: number, pai?: THREE.Object3D, cor = CAPS) {
  const V = VERTICES(2), m = v.muitas(capsomero(r * .335), { cor, mancha: '#b5603f', manchas: .4, relevo: .25, grao: 1.6, contorno: .9, borda: '#ffe9bd', lustro: .4 }, V.length, () => {}, { pai }), o = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return { malha: m, n: V.length, V, monta: (junta: (i: number, d: THREE.Vector3) => { k: number; de?: THREE.Vector3; some?: number }) => { V.forEach((d, i) => { const { k, de, some } = junta(i, d); o.position.copy(d).multiplyScalar(r); if (de) o.position.lerp(de, 1 - k); apontar(o, d); if (k < 1) o.rotateX((1 - k) * 3 + i); o.scale.setScalar(some ?? 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; } };
}
/** Novelo de RNA dentro de uma esfera de raio R. */
const novelo = (R: number, n = 60, fase = 0) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1) * 2 - 1, a = i * .62 + fase, q = Math.sqrt(Math.max(.05, 1 - u * u)); return v3(Math.cos(a) * q, u, Math.sin(a) * q).multiplyScalar(R * (.72 + .25 * Math.sin(i * 1.3))); });

/** Ato 1: o vírus aberto. */
const anatomia: Lugar = v => {
  const g = v.grupoVazio(), R = 2.5; 
  const env = v.casca(bola(R, 34), { cor: '#8f7ad8', mancha: '#5f4fb0', opaco: .1, relevo: .5, grao: .9, pele: [.1, .8, .1, 0], contorno: 1.2, borda: '#d8ccff', afina: 2.3, mole: .08 }, { pai: g });
  const pontos = espalhar(52).filter(d => d.z < .72), nE = pontos.length, haste = new THREE.CylinderGeometry(.06, .085, .5, 7); haste.translate(0, .25, 0); v.muitas(haste, { cor: ESP, relevo: .2, contorno: .9 }, nE, (i, o) => { o.position.copy(pontos[i]).multiplyScalar(R * .97); apontar(o, pontos[i]); }, { pai: g }); v.muitas(v.proteina(.26, 8, 3), { cor: ESP, mancha: '#8b2440', relevo: .4, grao: 1.6, contorno: 1, borda: '#ffd0b8' }, nE, (i, o) => { o.position.copy(pontos[i]).multiplyScalar(R + .52); o.rotation.set(i, i * 2, 0); }, { pai: g });
  const cap = capsideo(v, 1.62, g), rna = fita(v, 64, RNA, { pai: g, escala: 1 }), nv = novelo(1.02, 64), outros = [[-7, 3, -7], [6.4, -3.4, -8], [7.4, 4.2, -11], [-5, -5, -10]].map((e, i) => virus(v, 1.3, { cor: '#6d5b8c', espicula: ESP }, { em: e as [number, number, number], gira: [i, i * 2, 0] })), gente = v.multidao(['#5f9aa0', '#c98a5a'], 44, 10, 23, .22);
  const frente = pontos.reduce((m, p) => (p.dot(v3(.62, .5, .6)) > m.dot(v3(.62, .5, .6)) ? p : m)); v.ponto('espicula', () => g.localToWorld(frente.clone().multiplyScalar(R + .7))); v.ponto('envelope', () => v3(-1.75, 1.75, .6)); v.ponto('capsideo', () => g.localToWorld(v3(-.9, -.6, 1.25))); v.ponto('rna', () => g.localToWorld(v3(.35, .3, .7)));
  return (t, f) => {
    gente(t); g.rotation.y = Math.sin(t * .1) * .12; outros.forEach((o, i) => o.rotation.set(t * .08 + i, t * .1, 0)); const abre = trecho(f, .3, .75); void env;
    // As peças da frente se afastam: o capsídeo se abre como uma casca de laranja.
    cap.monta((_, d) => { const k = suave((d.z * .8 + d.x * .35 - .12) * 3) * abre; return { k: 1 - k, de: d.clone().multiplyScalar(1.62).add(v3(d.x * 1.3 + .7, d.y * 1.4, .5 + d.z * .4).multiplyScalar(.8)), some: 1 - k * .35 }; });
    nv.forEach((p, i) => rna.por(i, p.clone().add(passeio(i, t, .015)), p.clone().multiplyScalar(.55).add(v3(0, .1, 0)), emRna(letra(i)), .55)); rna.pronto();
  };
};

/** Atos 2 e 3: encaixa no receptor e entra na própria dobra da membrana. */
const entrada: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.raioDaBolsa.value = 2; f.u.balanco.value = .1; bicamada(v, f, { raio: 13, passo: .4, frente: .06, fundo: 6.5, cabeca: '#5fb0a4', dentro: '#3f8f94', cauda: '#dfe9c9' });
  const rx = [-3.1, -1.9, -.75, .45, 1.6, 2.8]; rx.forEach((x, i) => canal(v, f, { cor: '#f0c04a', mancha: '#c98232', borda: '#fff0b8', x, z: -.35 - (i % 2) * .9, n: 3, raio: .2, alto: 1.25 })); [[6.8, -1], [-7, -2.4], [8.4, -3], [-5.6, -.5]].forEach(([x, z]) => canal(v, f, { cor: '#f0c04a', mancha: '#c98232', x, z, n: 3, raio: .22, alto: 1.3 })); canal(v, f, { cor: '#8f8fd8', x: 7.6, z: -.5, n: 5, raio: .4 }); canal(v, f, { cor: '#8f8fd8', x: -8.2, z: -.6, n: 5, raio: .4 });
  const g = v.grupoVazio(), corpo = virus(v, .82, { cor: '#6d5b8c', espicula: ESP, n: 32 }, { pai: g }), rna = fita(v, 46, RNA), nv = novelo(.5, 46), outros = [[-5.4, 4.2, -4], [5.6, 5, -6]].map(e => virus(v, .7, { cor: '#6d5b8c', espicula: ESP, n: 32 }, { em: e as [number, number, number] })), org = mitocondrias(v, 7, () => v3(v.entre(-10, 10), v.entre(-10, -6), v.entre(-9, -3)), 2), grao = vesiculas(v, 60, () => v3(v.entre(-10, 10), v.entre(-9.6, -4), v.entre(-8, .5)), ['#7fb8c9', '#d98f70', '#b9e3da'], .14), gente = v.multidao(['#5f9aa0', '#c98a5a'], 36, 12, 24, .25); void org;
  v.ponto('virus', g); v.ponto('receptor', () => f.em(-1.9, -1.25, 1.35)); v.ponto('membrana', () => f.em(5, 0, .8)); v.ponto('rna', () => rp); v.ponto('vesicula', () => f.em(3.6, -.1, -.8)); const rp = v3();
  return (t, fase) => {
    gente(t); const chega = trecho(fase, 0, .5), B = trecho(fase, .98, 1.5), S = trecho(fase, 1.5, 1.68), solta = trecho(fase, 1.68, 1.95); f.u.bolsa.value = B; f.u.solta.value = S; grao.position.y = Math.sin(t * .2) * .1; outros.forEach((o, i) => o.rotation.set(t * .1 + i, t * .12, 0));
    const rc = f.u.raioDaBolsa.value * 2.86, fim = 3.05 * Math.max(B, .02), ro = rc / fim, fundo = -ro * (1 - Math.cos(fim)); g.position.set(mistura(1.8, 0, chega) + Math.sin(t * .5) * .05, mistura(mistura(6.2, 1.98, chega), fundo + mistura(1.95, 2, B), B) - S * 3.2, -.35); g.rotation.set(t * .12 * (1 - chega), t * .1, 0);
    corpo.traverse(o => { if ((o as THREE.Mesh).isMesh) unis(o).some.value = solta; }); corpo.visible = solta < 1;
    const c = g.position; nv.forEach((p, i) => { const q = c.clone().add(p).lerp(v3((i / 45 - .5) * 6 + .6, -9.2 + Math.sin(i * .35 + t * .5) * .5, .9), trecho(solta, i / 120, .6 + i / 120)); rna.por(i, q, q.clone().add(v3(0, .5, .1)), emRna(letra(i)), solta > .02 ? .75 : 0); if (i === 23) rp.copy(q); }); rna.pronto();
  };
};

/** Atos 4 e 5: a célula trabalha para o vírus; depois as peças se montam sozinhas. */
const fabrica: Lugar = v => {
  const pele = { relevo: .65, grao: .8, contorno: .85, pele: [.25, .65, .1, 0] as const }, A = v.proteina(1.35, 51, 4), B = v.proteina(1.05, 58, 4), NR = 96, r = fita(v, NR, RNA), rib = [-5, -1.6, 1.8, 5.2].map((x, i) => { const g = v.grupoVazio({ em: [x, -1.6, -.6 - (i % 2) * .3] }); v.malha(A, { cor: '#6f86d8', mancha: '#8f5fb8', borda: '#cfd8ff', ...pele }, { pai: g, em: [0, 1.05, -.55] }); v.malha(B, { cor: '#e0a05a', mancha: '#b5603f', borda: '#ffe6bd', ...pele }, { pai: g, em: [0, -.75, -.35], escala: [1.15, .7, 1] }); return g; });
  const N = 4, caps = [[0, 1.9, .6], [-4.6, 3, -1.6], [4.4, 3.2, -2], [1.6, 5, -4]].map(e => { const g = v.grupoVazio({ em: e as [number, number, number] }); return { g, c: capsideo(v, 1.15, g), r: fita(v, 40, RNA, { pai: g }), nv: novelo(.72, 40) }; }), soltas = v.muitas(capsomero(.36), { cor: CAPS, mancha: '#b5603f', relevo: .25, grao: 1.6, contorno: .9, borda: '#ffe9bd' }, 60, () => {}), sd = Array.from({ length: 60 }, (_, i) => ({ i: i % 4, a: v.naEsfera(), h: v.entre(0, 1) })), o = new THREE.Object3D(), gente = v.multidao(['#c98a5a', '#5f9aa0', '#8a7ac0'], 60, 9, 22, .26), mito = mitocondrias(v, 8, () => v3(v.entre(-11, 11), v.entre(-6, 7), v.entre(-12, -7)), 2.6); void mito; void N; soltas.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  v.ponto('ribossomo', rib[1]); v.ponto('rna', () => P); v.ponto('peca', () => Pc); v.ponto('capsideo', caps[0].g); v.ponto('genoma', () => caps[0].g.position.clone().add(v3(.1, .1, .5))); const P = v3(), Pc = v3();
  return (t, fase) => {
    gente(t); const m = trecho(fase, .92, 1.75), s = t * .9; rib.forEach((g, i) => { g.rotation.z = Math.sin(t * .8 + i) * .04; });
    for (let i = 0; i < NR; i++) { const L = ((i - s) % NR + NR) % NR - NR / 2, x = L * .19, p = v3(x, -1.62 + Math.sin(x * .8) * .16, .35 + Math.cos(x * .7) * .14); r.por(i, p, p.clone().add(v3(0, .62, .12)), emRna(letra(i)), .62 * suave((NR / 2 - Math.abs(L)) * .4)); if (Math.round(L) === 2) P.copy(p); } r.pronto();
    caps.forEach((c, k) => { const ini = .02 + k * .1; c.g.rotation.set(t * .07 + k, t * .1, 0); c.c.monta((i, d) => { const u = trecho(m, ini + ((i * 13) % 42) / 42 * .5, ini + .22 + ((i * 13) % 42) / 42 * .5); return { k: u, de: d.clone().multiplyScalar(3.4 + (i % 5) * .35).add(v3(Math.sin(i * 2 + t * .4) * .4, Math.cos(i * 3 + t * .5) * .4, 0)), some: suave(m * 9 - k) + 1e-4 }; }); const ent = trecho(m, ini, ini + .35); c.nv.forEach((p, i) => { const q = p.clone().lerp(v3((i / 39 - .5) * 6, -2.4, 1), 1 - ent); c.r.por(i, q, q.clone().multiplyScalar(.6), emRna(letra(i)), .5 * suave(m * 12 - k)); }); c.r.pronto(); });
    sd.forEach((d, i) => { const u = (t * .11 + d.h) % 1, g = rib[d.i].position; o.position.copy(g).add(v3(d.a.x * mistura(.2, 2.6, u), mistura(1.6, 6.4, u), 1 + d.a.z * 1.4)); o.quaternion.setFromAxisAngle(d.a, t * .6 + i); o.scale.setScalar(suave(u * 5) * suave((1 - u) * 5) * (1 - m * .75)); o.updateMatrix(); soltas.setMatrixAt(i, o.matrix); if (i === 9) Pc.copy(o.position); }); soltas.instanceMatrix.needsUpdate = true;
  };
};

/** Ato 6: sai vestido com a membrana da célula. */
const saida: Lugar = v => {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.raioDaBolsa.value = 1.95; f.u.balanco.value = .1; f.u.lado.value = -1;
  bicamada(v, f, { raio: 13, passo: .4, frente: .06, fundo: 6.5, cabeca: '#5fb0a4', dentro: '#3f8f94', cauda: '#dfe9c9' });
  const pontas = Array.from({ length: 30 }, (_, i) => { const a = i * 2.4, r = 5.4 * Math.sqrt((i + .5) / 30); return [Math.cos(a) * r, -Math.abs(Math.sin(a) * r) - .15] as const; }), pino = new THREE.CylinderGeometry(.05, .07, .55, 7); pino.translate(0, 1.2, 0); const cab = v.proteina(.21, 8, 3); cab.translate(0, 1.55, 0);
  for (const [g, k] of [[pino, .2], [cab, .4]] as const) v.muitas(g, { cor: ESP, mancha: '#8b2440', relevo: k, grao: 1.6, contorno: 1, borda: '#ffd0b8', mundo: f.glsl, uniforms: { ...f.u, tempo: v.ar.tempo } as Record<string, THREE.IUniform> }, pontas.length, (i, o) => { o.position.set(pontas[i][0], 0, pontas[i][1]); });
  const nuc = v.grupoVazio(), cap = capsideo(v, .92, nuc), rna = fita(v, 40, RNA, { pai: nuc }), nv = novelo(.55, 40); cap.monta(() => ({ k: 1 })); nv.forEach((p, i) => rna.por(i, p, p.clone().multiplyScalar(.5), emRna(letra(i)), .45)); rna.pronto();
  const idos = [[-5.8, 4.2, -3.6], [5.2, 5.4, -5], [2, 7.4, -7.4], [-2.6, 6.8, -9]].map((e, i) => virus(v, 1.05, { cor: '#5f9f9a', espicula: ESP }, { em: e as [number, number, number], gira: [i, i, 0] })), dentro = [[-5, -4, -2.6], [4.6, -4.4, -3]].map(e => { const g = v.grupoVazio({ em: e as [number, number, number] }), c = capsideo(v, .92, g); c.monta(() => ({ k: 1 })); return g; }), gente = v.multidao(['#5f9aa0', '#c98a5a'], 40, 12, 24, .25);
  v.ponto('capsideo', nuc); v.ponto('broto', () => f.em(-3.2, -.2, 1.1)); v.ponto('espicula', () => f.em(pontas[6][0], pontas[6][1], 1.6)); v.ponto('gargalo', () => f.em(5.7, -.2, .3)); v.ponto('solto', idos[0]);
  return (t, fase) => {
    gente(t); const chega = trecho(fase, 0, .3), B = trecho(fase, .2, .8), S = trecho(fase, .82, 1); f.u.bolsa.value = B; f.u.solta.value = S; const rc = f.u.raioDaBolsa.value * 2.86, fim = 3.05 * Math.max(B, .02), ro = rc / fim, topo = ro * (1 - Math.cos(fim)); nuc.position.set(0, mistura(mistura(-5.4, -1.95, chega), topo - 1.95, B) + S * 3.2, -.2); nuc.rotation.set(t * .08, t * .1, 0); idos.forEach((o, i) => { o.position.y += Math.sin(t * .4 + i) * .001; o.rotation.set(t * .08 + i, t * .1, 0); }); dentro.forEach((o, i) => o.rotation.set(t * .1 + i, t * .08, 0));
  };
};

export const virusEm3D: Mergulho = {
  id: 'summary-biologia-virus', materia: 'biologia', nome: 'O invasor sem corpo',
  atos: [
    { trilho: 'Anatomia', quando: 'Fora da célula', onde: 'Um vírus envelopado', titulo: ['Quase nada', 'por dentro.'], tom: 'agua', lugar: anatomia, dura: 12,
      texto: 'O vírus não é célula: não tem citoplasma, organela nem metabolismo. É uma cápsula de proteína, o capsídeo, com material genético dentro. Pode ser DNA ou RNA, nunca os dois. Alguns ainda têm um envelope de lipídio, roubado da célula de onde saíram.',
      gancho: 'Achar uma célula para ele',
      planos: [{ u: 0, de: [4.4, 2.4, 10.6], para: [0, 0, 0] }, { u: .55, de: [1.8, 1.2, 6.8], para: [.2, 0, 0] }, { u: 1, de: [.6, .8, 5.4], para: [.2, 0, .2] }],
      rotulos: [{ t: 'Espícula', em: 'espicula', d: 4.4, nota: 'É a chave que encaixa no receptor da célula. Também é o que os anticorpos reconhecem.' }, { t: 'Envelope', em: 'envelope', d: 4.4, nota: 'Camada de lipídio. Sabão e álcool a dissolvem, por isso o vírus envelopado é mais frágil fora do corpo.' }, { t: 'Capsídeo', em: 'capsideo', d: 3.6, nota: 'Muitas peças iguais que se encaixam. Protege o material genético até a próxima célula.' }, { t: 'Material genético', em: 'rna', d: 3.2, nota: 'Aqui, RNA de fita simples. Entre os vírus há fita simples e dupla, linear e circular.' }] },
    { trilho: 'Encaixe', quando: 'Adsorção', onde: 'Na superfície da célula', titulo: ['Só entra', 'quem tem chave.'], tom: 'citosol', lugar: entrada, dura: 10,
      texto: 'O vírus não procura nem nada: ele esbarra. Se a espícula encaixa num receptor da membrana, fica preso. Se a célula não tem aquele receptor, nada acontece. Por isso cada vírus ataca certos tecidos. O HIV, por exemplo, se prende ao CD4 dos linfócitos T.',
      gancho: 'Ver a célula abrir a porta',
      planos: [{ u: 0, de: [3.4, 4.4, 11.4], para: [.4, 2, 0] }, { u: 1, de: [1.2, 2, 6.8], para: [0, 1.1, 0] }],
      rotulos: [{ t: 'Receptor', em: 'receptor', d: 3, nota: 'Proteína que a célula usa para outra função. O vírus apenas aproveita que ela está ali.' }, { t: 'Vírus preso', em: 'virus', d: 3.4, nota: 'Vacinas e anticorpos agem neste ponto: com a espícula coberta, ele não encaixa.' }],
      previsao: { pergunta: 'Um antibiótico impediria este vírus de entrar?', opcoes: ['Sim', 'Não'], certa: 1, porque: 'Antibiótico ataca parede e ribossomo de bactéria. O vírus não tem nenhum dos dois.' } },
    { trilho: 'Entrada', quando: 'Penetração', onde: 'Membrana e citoplasma', titulo: ['A própria célula', 'o engole.'], tom: 'citosol', lugar: entrada, dura: 13,
      texto: 'A membrana se dobra e traz o vírus para dentro, por endocitose. Outros vírus com envelope fundem a capa deles à membrana e entram direto. Lá dentro, a cápsula se desfaz e o material genético fica livre. A partir daqui, o que age é só a informação.',
      gancho: 'Seguir o RNA solto',
      planos: [{ u: 0, de: [1.2, 2, 6.8], para: [0, 1.1, 0] }, { u: .5, de: [.8, 0, 8.8], para: [0, -1.8, 0] }, { u: 1, de: [-1, -5.4, 9.6], para: [.2, -7.2, 0] }],
      rotulos: [{ t: 'Vesícula', em: 'vesicula', d: 3.8, nota: 'É a mesma endocitose que a célula usa para comer. O vírus entra pela porta da frente.' }, { t: 'RNA viral', em: 'rna', d: 3.6, nota: 'Em retrovírus como o HIV, a transcriptase reversa copia esse RNA em DNA, que entra no genoma da célula.' }] },
    { trilho: 'Sequestro', quando: 'Replicação e síntese', onde: 'No citoplasma da célula', titulo: ['A fábrica', 'muda de dono.'], tom: 'citosol', lugar: fabrica, dura: 11,
      texto: 'Os ribossomos da célula leem o RNA do vírus como leriam qualquer mensageiro, e fabricam peças virais. Enzimas e nucleotídeos dela também servem para copiar o genoma do invasor. Sem essa maquinaria o vírus não faz nada: é um parasita intracelular obrigatório.',
      gancho: 'Juntar as peças',
      planos: [{ u: 0, de: [-4.4, 1.4, 9.4], para: [-1.4, -.4, 0] }, { u: 1, de: [2.4, 1.2, 7.4], para: [.2, 0, 0] }],
      rotulos: [{ t: 'Ribossomo da célula', em: 'ribossomo', d: 3.6, nota: 'É por isso que é difícil atacar o vírus: quase tudo o que ele usa é nosso.' }, { t: 'RNA viral', em: 'rna', d: 3, nota: 'Vários ribossomos leem a mesma fita ao mesmo tempo, e a produção dispara.' }, { t: 'Peça do capsídeo', em: 'peca', d: 2.8, nota: 'Proteína feita pela célula com a receita do vírus.' }],
      previsao: { pergunta: 'Quem monta as cápsulas novas?', opcoes: ['Uma organela da célula', 'As peças se encaixam sozinhas'], certa: 1, porque: 'As proteínas têm formas que se completam. Juntas em quantidade, elas se organizam em volta do genoma.' } },
    { trilho: 'Montagem', quando: 'Automontagem', onde: 'No citoplasma da célula', titulo: ['Peça por peça,', 'sem operário.'], tom: 'citosol', lugar: fabrica, dura: 11,
      texto: 'As proteínas do capsídeo se encaixam umas nas outras em volta de cada cópia do RNA. Não há crescimento nem divisão, como numa bactéria: as partículas são montadas, já do tamanho final. Um único vírus que entra pode render centenas ou milhares de cópias.',
      gancho: 'Abrir caminho para fora',
      planos: [{ u: 0, de: [2.4, 1.2, 7.4], para: [.2, 0, 0] }, { u: .5, de: [1.4, 2.8, 5.8], para: [0, 1.8, .4] }, { u: 1, de: [-1.4, 3.6, 10.4], para: [0, 2.2, -.6] }],
      rotulos: [{ t: 'Capsídeo novo', em: 'capsideo', d: 3.6, nota: 'Muitos vírus têm essa forma de vinte faces, que fecha um volume grande com peças iguais.' }, { t: 'Cópia do genoma', em: 'genoma', d: 3.2, nota: 'Copiar depressa gera erros. As mutações surgem aqui, e algumas mudam a espícula.' }] },
    { trilho: 'Saída', quando: 'Liberação', onde: 'De volta à superfície', titulo: ['Vestido com', 'a roupa dela.'], tom: 'citosol', lugar: saida, dura: 13,
      texto: 'O capsídeo empurra a membrana por dentro, ela o embrulha e se solta: é o brotamento. O envelope do vírus é, portanto, um pedaço da célula com espículas virais. Vírus sem envelope costumam sair por lise: a célula se rompe e morre de uma vez.',
      gancho: '',
      planos: [{ u: 0, de: [2.6, 1, 10], para: [0, -.6, 0] }, { u: .55, de: [1.2, 3, 8.6], para: [0, 1.4, 0] }, { u: 1, de: [-2.4, 5.4, 12.4], para: [0, 3.8, 0] }],
      rotulos: [{ t: 'Broto', em: 'broto', d: 3.8, nota: 'Os lipídios que eram da célula viram o envelope. No brotamento ela nem sempre morre na hora.' }, { t: 'Espículas virais', em: 'espicula', d: 3.4, nota: 'Já estavam na membrana, à espera. Por elas o sistema imune pode reconhecer a célula infectada.' }, { t: 'Vírus novo', em: 'solto', d: 4, nota: 'Pronto para esbarrar em outra célula. A vacina prepara o corpo antes desse encontro.' }] },
  ],
  fecho: 'O vírus leva só a receita: encaixa, entra, usa a fábrica da célula, se monta e sai. Antibiótico não o alcança; vacina, anticorpo e antivirais bem específicos, sim.',
};
