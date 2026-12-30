import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola, cromatide, vesiculas } from '../pecasCelula';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { bolinhas, nuvem, passeio } from '../pecasMembrana';
import { colarDeContas, nucleo, reticulo, superficie } from '../pecasOrganela';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, { PI, cos, sin } = Math;

const cofre: Lugar = v => {
  const N = nucleo(v, 3.5, { em: [4.5, .1, 0], gira: [.06, -.12, 0] }, { fios: 26 }); reticulo(v, { raio: 4.1, camadas: 3, passo: .5, de: -.9, ate: .8, fundo: 1.6, ribossomos: 260 }, { em: [4.5, .1, .3] }); vesiculas(v, 80, () => { const d = v.naEsfera(v.entre(5.5, 11)); return v3(4.5 + d.x, d.y, -2 - Math.abs(d.z)); }, ['#7fb8c9', '#d98f70', '#f0c27a'], .16); v.multidao(['#8d6fc8', '#c98a5a'], 40, 14, 26, .3);
  const n = 26, rna = nuvem(v, new THREE.TorusKnotGeometry(.09, .025, 40, 6, 2, 3), '#ffe066', n, .5), D = Array.from({ length: n }, () => { const d = v.naEsfera(); d.z = -Math.abs(d.z) * .5 + .12; return { d: d.normalize(), u: v.sorte() }; });
  v.ponto('envoltorio', () => N.localToWorld(v3(-2.35, 2.4, N.z))); v.ponto('poro', () => N.localToWorld(v3(-1.7, -.9, -2.4))); v.ponto('nucleolo', () => N.localToWorld(N.nuc.clone().add(v3(.1, .8, .5)))); v.ponto('cromatina', () => N.localToWorld(v3(-.7, 1.2, .3)));
  return t => { N.rotation.y = -.12 + sin(t * .16) * .12; N.nucleolo.scale.setScalar(1 + .015 * sin(t * 1.4)); rna(t, (i, p) => { const x = D[i], u = (x.u + t * .05) % 1; p.copy(N.nuc).lerp(x.d.clone().multiplyScalar(N.R * 1.5), suave(u)); N.localToWorld(p); return suave(u * 6) * suave((1 - u) * 6) * 1.2; }); };
};

/** O portão de perto: oito blocos em anel e uma malha que barra o que não tem senha. */
const portao: Lugar = v => {
  const onda = (x: number, y: number) => .12 * sin(x * .8 + 1) * cos(y * .7), folha = (lado: number) => superficie(90, 110, (u, w) => { const r = 1.42 + 14 * u ** 1.6, a = w * 2 * PI, dobra = Math.exp(-(((r - 1.42) / .5) ** 2)), x = cos(a) * r, y = sin(a) * r; return v3(x, y, lado * .55 * (1 - dobra) + onda(x, y) * (1 - dobra)); }), P = v.grupoVazio({ em: [4.4, 0, 0], gira: [.1, -.62, 0] }), M = { mancha: '#6a4aa6', manchas: .5, relevo: .22, grao: 1.5, contorno: .8, borda: '#ead6ff', lustro: .5, lado: THREE.DoubleSide };
  v.malha(folha(1), { ...M, cor: '#a084d8' }, { pai: P }); v.malha(folha(-1), { ...M, cor: '#7c5cb8' }, { pai: P });
  const bloco = v.proteina(.5, 31, 5), anel = (r: number, z: number, cor: string, k: number) => v.muitas(bloco, { cor, mancha: '#c86c3c', manchas: .4, relevo: .3, grao: 1.8, contorno: .9, borda: '#fff2cc', lustro: .5 }, 8, (i, o) => { const a = i / 8 * 2 * PI + z * .2; o.position.set(cos(a) * r, sin(a) * r, z); o.rotation.set(0, 0, a); o.scale.setScalar(k); }, { pai: P }); anel(1.55, .62, '#ffc45c', 1.15); anel(1.55, -.62, '#f0a04c', 1.15); anel(1.15, 0, '#ffd88c', 1);
  const fios = v.fibras(56, { cor: '#ffe8b8', relevo: .1, contorno: .8, lustro: .4 }, .028, 6); P.add(fios.malha); const f0 = Array.from({ length: 56 }, (_, i) => ({ a: (i % 8) / 8 * 2 * PI + v.entre(-.2, .2), b: v.entre(0, 2 * PI), r: v.entre(.05, .6), z: v.entre(-.7, .7), c: v.entre(-.6, .6) }));
  const passa = v.muitas(v.proteina(.34, 14, 4), { cor: '#7ce0a8', mancha: '#3c9c88', manchas: .4, relevo: .25, grao: 2, contorno: .9, borda: '#eafff4', lustro: .5, luz: .1 }, 4, () => {}, { pai: P }), barra = v.muitas(v.proteina(.95, 17, 5), { cor: '#e8606c', mancha: '#98304c', manchas: .5, relevo: .35, grao: 1.6, contorno: .9, borda: '#ffd4d8', lustro: .4 }, 2, () => {}, { pai: P }), rna = v.grupoVazio({ pai: P }); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => v3(sin(i * 1.7) * .3, cos(i * 1.3) * .3, i * .17 - 1.3))), 120, .08, 9), { cor: '#ffe066', relevo: .3, grao: 4, contorno: .9, borda: '#fffbe0', luz: .25 }, { pai: rna });
  const RIB = v.muitas(bolinhas([[0, 0, 0, .34], [.26, .2, 0, .25]]), { cor: '#ffb870', mancha: '#d8784c', manchas: .4, relevo: .2, grao: 2.4, contorno: .8, borda: '#fff0d8' }, 16, (_, o) => { const a = v.entre(0, 2 * PI), r = v.entre(3.4, 8); o.position.set(cos(a) * r, sin(a) * r, .85 + onda(cos(a) * r, sin(a) * r)); o.rotation.set(v.entre(0, 6), 0, v.entre(0, 6)); }, { pai: P }); void RIB; v.multidao(['#c98a5a', '#8d6fc8', '#5f9aa0'], 50, 9, 24, .25); const o = new THREE.Object3D(), a = v3(), b = v3(); let alvo = v3();
  const poe = (m: THREE.InstancedMesh, i: number, p: THREE.Vector3, k: number, t: number) => { o.position.copy(p); o.rotation.set(t * .4 + i, t * .3, i); o.scale.setScalar(Math.max(k, 1e-4)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; };
  v.ponto('anel', () => P.localToWorld(v3(-1.1, 1.1, .9))); v.ponto('rna', () => rna.localToWorld(v3(0, 0, .6))); v.ponto('entra', () => P.localToWorld(alvo.clone())); v.ponto('barrada', () => { barra.getMatrixAt(0, o.matrix); return P.localToWorld(a.setFromMatrixPosition(o.matrix).clone()); }); v.ponto('dupla', () => P.localToWorld(v3(-3.6, -1.6, .7)));
  return t => {
    f0.forEach((x, i) => { a.set(cos(x.a) * 1.05, sin(x.a) * 1.05, x.z * .5); b.set(cos(x.b + sin(t * .7 + i) * .4) * x.r, sin(x.b + cos(t * .6 + i) * .4) * x.r, x.z + .2 * sin(t + i)); fios.por(i, a, b, x.c, 1); }); fios.pronto();
    const c = ciclo(t, .06, .5); rna.position.set(.1 * sin(t), .1 * cos(t * .8), mistura(-6, 6, c)); rna.rotation.z = t * .3; rna.scale.setScalar(.95); for (let i = 0; i < 4; i++) { const u = (c + .32 + i / 4) % 1, z = mistura(5.5, -5.5, u), l = Math.abs(z) / 5.5; b.set(cos(i * 1.9) * (.35 + 2.4 * l * l), sin(i * 1.9) * (.35 + 2.4 * l * l), z); if (i === 2) alvo = b.clone(); poe(passa, i, b, suave(u * 8) * suave((1 - u) * 8), t); } for (let i = 0; i < 2; i++) { const s = Math.abs(sin(t * .35 + i * 1.6)); b.set(i ? 2.6 : -1.9, i ? -1.9 : -2.2, 1.55 + s * 1.1); poe(barra, i, b, i ? .8 : 1, t * .5); }
  };
};

/** 0–1: o fio enrolado nos carretéis. */
const carretel: Lugar = v => {
  const C = colarDeContas(v, 7, 3.15, { em: [4.4, .2, 0], gira: [.1, -.3, .16] }, 1.02), D = colarDeContas(v, 8, 3, { em: [2, 5, -7], gira: [.3, .2, -.3] }, .9); colarDeContas(v, 8, 3, { em: [6, -5.4, -7], gira: [.1, -.4, .25] }, .9); v.multidao(['#8d6fc8', '#5c98e8'], 50, 11, 24, .25); void D;
  const n = 40, solta = nuvem(v, bola(.08, 6), '#ffe9a8', n, .6), s0 = Array.from({ length: n }, () => v3(v.entre(-3, 11), v.entre(-4, 4), v.entre(-4, 3))); v.ponto('histona', () => C.localToWorld(C.centros[3].clone().add(v3(.1, 0, .55)))); v.ponto('dna', () => C.localToWorld(C.centros[3].clone().add(v3(.1, 1.3, .2)))); v.ponto('ligacao', () => C.localToWorld(C.centros[3].clone().lerp(C.centros[4], .5).add(v3(0, 1, .3))));
  return t => { C.rotation.x = .1 + sin(t * .25) * .14; C.rotation.y = -.3 + sin(t * .18) * .1; solta(t, (i, p) => { p.copy(s0[i]).add(passeio(i, t, .3)); return 1; }); };
};

/** O mesmo fio, solto e depois enrolado. */
const enrola: Lugar = v => {
  const g = v.grupoVazio({ em: [4.4, .1, 0], gira: [.08, -.2, .1], escala: 1.75 }), X = [-1, 1].map(s => ({ s, c: cromatide(v, { cor: s > 0 ? '#5cb0f0' : '#4a94e4', mancha: '#2a4f9a', tamanho: 1.72, semente: 12 + s, raioDoNucleo: 1.75 }) })), Y = [-1, 1].map(s => ({ s, c: cromatide(v, { cor: s > 0 ? '#f0a050' : '#e88c44', mancha: '#b3591f', tamanho: 1.25, semente: 30 + s, raioDoNucleo: 1.75 }) })); for (const { c } of [...X, ...Y]) g.add(c.malha);
  const cel = v.casca(bola(2.05, 34), { cor: '#8d6fc8', relevo: .12, grao: 1, opaco: .08, contorno: 1.2, borda: '#ead6ff', lustro: .7, mole: .1, onda: .4 }, { pai: g, ordem: 5 }), partes: THREE.Object3D[] = []; cel.traverse(o => { if ((o as THREE.Mesh).isMesh) partes.push(o); }); v.multidao(['#8d6fc8', '#c98a5a'], 50, 12, 24, .3); const pol = nuvem(v, v.proteina(.16, 5, 3), '#8ff0b0', 9, .25), curva = Array.from({ length: 9 }, (_, i) => ({ u: i / 9, d: v.naEsfera(1.5) }));
  v.ponto('fio', () => g.localToWorld(v3(-.9, 1.15, .7))); v.ponto('centromero', () => g.localToWorld(v3(-.55, .05, .25))); v.ponto('cromatide', () => g.localToWorld(v3(-.35, 1.25, .2))); v.ponto('polimerase', () => g.localToWorld(curva[2].d));
  return t => {
    const c = ciclo(t, .055, .74), k = trecho(c, .22, .66) * (1 - trecho(c, .92, 1)); for (const [par, x, y, incl] of [[X, -.62, 0, .12], [Y, .72, -.1, -.14]] as const) for (const { s, c: q } of par) { q.u.vira.value = k; q.u.dobra.value = s * .42 * k; const m = q.malha; m.position.set(k * (x + s * .13), k * y, k * s * .02); m.rotation.set(0, k * .15, k * incl); }
    g.rotation.y = -.2 + sin(t * .2) * .22; partes.forEach(m => { ((m as THREE.Mesh).material as THREE.ShaderMaterial).uniforms.some.value = k * 1.05; m.visible = k < .98; }); pol(t, (i, p) => { p.copy(curva[i].d).applyAxisAngle(v3(0, 1, 0), t * .14 + i).add(passeio(i, t, .08)); g.localToWorld(p); return (1 - trecho(k, .1, .5)) * 1.5; });
  };
};

/** A hemácia jovem joga o núcleo fora; sem ele não há RNA nem proteína nova. */
const semNucleo: Lugar = v => {
  const cel = v.grupoVazio({ em: [3.4, .2, 0], gira: [.5, 0, .1] }), dobra = { value: 0 }, corpo = v.malha(bola(1, 44), { ...HEMACIA, uniforms: { dobra }, forma: 'uniform float dobra; vec3 forma(vec3 p) { vec3 d = normalize(p); float r = length(d.xz), h = mix(.36 + .5 * r * r - .82 * pow(r, 6.), 1., 0.); float y = sign(d.y) * min(abs(d.y), h * .5) * 1.; vec3 disco = vec3(d.x * 1.12, sign(d.y) * smoothstep(0., .5, abs(d.y)) * (.15 + .2 * smoothstep(.1, .72, r) * (1. - smoothstep(.86, 1., r))), d.z * 1.12); return mix(d, disco, dobra) * 2.1; }' }, { pai: cel }); corpo.frustumCulled = false;
  const N = nucleo(v, 1.02, { em: [3.4, .2, 0] }, { fios: 7, z: .3 }), capa = v.casca(bola(1.22, 30), { cor: '#f08070', relevo: .1, opaco: .16, contorno: 1.2, borda: '#ffe0d4', lustro: .8 }, { ordem: 6 }), g = discoBiconcavo(1), cs = Array.from({ length: 34 }, () => ({ p: v3(v.entre(-10, 17), v.entre(-7, 7), v.entre(-14, -4)), r: v.naEsfera() })), m = v.muitas(g, HEMACIA, 34, () => {}), o = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const pn = v3();
  v.ponto('nucleo', () => pn.clone().add(v3(.3, 1, .4))); v.ponto('hemacia', () => cel.localToWorld(v3(-1.4, .5, .9))); v.ponto('madura', () => cs[3].p);
  cs[3].p.set(8.8, -2.9, -3); return t => { const c = ciclo(t, .055, .76), sai = trecho(c, .12, .52) * (1 - trecho(c, .94, 1)), k = trecho(c, .4, .78) * (1 - trecho(c, .94, 1)); dobra.value = k; cel.rotation.set(mistura(.3, .9, k), 0, mistura(0, .16, k)); pn.set(3.4, .2, .9).lerp(v3(7.5, .5, .5), sai); N.position.copy(pn); N.rotation.set(.1, -.2 + t * .1 * 0 + sin(t * .3) * .2, 0); N.scale.setScalar(mistura(1, .82, sai)); capa.position.copy(pn); capa.scale.setScalar(Math.max(.001, trecho(sai, .5, 1) * .84)); capa.visible = sai > .5; cs.forEach((x, i) => { o.position.copy(x.p).add(passeio(i, t, .3)); o.rotation.set(x.r.x * 3 + t * .1, x.r.y * 3, x.r.z * 3 + t * .07); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

export const nucleoCelular: Mergulho = {
  id: 'summary-biologia-nucleo-celular', materia: 'biologia', nome: 'O cofre das instruções',
  atos: [
    { trilho: 'Núcleo', quando: 'Aberto', onde: 'No centro da célula', titulo: ['O cofre', 'das instruções.'], tom: 'nucleo', lugar: cofre, dura: 12,
      texto: 'Todos os fios coloridos são DNA. Eles ficam guardados atrás de duas membranas, o envoltório nuclear, cheio de portões dourados. A bola rosa é o nucléolo: não tem membrana nenhuma, é só o lugar onde os ribossomos começam a ser montados. Quem fabrica muita proteína tem nucléolo grande.',
      gancho: 'Passar por um portão',
      planos: [{ u: 0, de: [1, 2, 21], para: [3.2, 0, 0] }, { u: .5, de: [3, 1.2, 16.5], para: [3.8, -.7, 0] }, { u: 1, de: [4.2, .6, 12.5], para: [4.1, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Envoltório nuclear', em: 'envoltorio', d: 4, nota: 'Também chamado carioteca. São duas membranas, contínuas com o retículo rugoso.' }, { t: 'Poro', em: 'poro', d: 4, nota: 'Controla o que entra e o que sai. Não é um simples buraco.' }, { t: 'Nucléolo', em: 'nucleolo', d: 4, nota: 'Produz o RNA ribossômico e monta as duas partes do ribossomo.' }, { t: 'Cromatina', em: 'cromatina', d: 4, nota: 'DNA com histonas, solto o bastante para ser lido.' }] },
    { trilho: 'Poro', quando: 'Na entrada', onde: 'Entre o núcleo e o citoplasma', titulo: ['Só passa', 'quem tem senha.'], tom: 'nucleo', lugar: portao, dura: 12,
      texto: 'O poro é um anel de proteínas com uma malha no meio. O RNA mensageiro, em amarelo, sai para ser lido lá fora. As proteínas verdes entram, porque levam a senha certa. A vermelha bate e volta. O DNA nunca sai: quem viaja é a cópia.',
      gancho: 'Como tanto DNA cabe aqui?',
      planos: [{ u: 0, de: [0, 1.6, 17], para: [3.2, .2, 0] }, { u: .5, de: [2.4, 1, 13], para: [3.8, -.5, 0] }, { u: 1, de: [3.6, .6, 10], para: [4, -.5, 0] }], retrato: .8,
      rotulos: [{ t: 'Anel de proteínas', em: 'anel', d: 3.6, nota: 'Oito blocos repetidos em volta do canal, dos dois lados.' }, { t: 'RNA mensageiro', em: 'rna', d: 3.6, nota: 'Sai já pronto: sem os íntrons, com capacete e cauda de adeninas.' }, { t: 'Proteína com senha', em: 'entra', d: 3.4, nota: 'Polimerases e fatores de transcrição são feitos fora e precisam entrar.' }, { t: 'Duas membranas', em: 'dupla', d: 4, nota: 'A de fora e a de dentro se encontram na beirada do poro.' }],
      previsao: { pergunta: 'Se o DNA de uma célula fosse esticado, ele teria…', opcoes: ['2 milímetros', '2 metros'], certa: 1, porque: 'São cerca de dois metros em um núcleo de milésimos de milímetro. Só cabe porque se enrola em carretéis.' } },
    { trilho: 'Nucleossomo', quando: 'Primeiro nível', onde: 'Sobre um fio de cromatina', titulo: ['Linha', 'em carretéis.'], tom: 'nucleo', lugar: carretel, dura: 12,
      texto: 'O DNA dá quase duas voltas em torno de um grupo de oito proteínas, as histonas, e segue para o próximo. Parece um colar de contas. Cada conta é um nucleossomo e prende 147 pares de bases. Onde o fio está frouxo, ele pode ser lido. Onde está apertado, fica em silêncio.',
      gancho: 'E na hora de dividir?',
      planos: [{ u: 0, de: [1, 2, 19], para: [3.2, .1, 0] }, { u: .5, de: [3, 1.2, 13.5], para: [4, -.6, 0] }, { u: 1, de: [4, .8, 10], para: [4.2, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Histonas', em: 'histona', d: 3.4, nota: 'Têm carga positiva e atraem o DNA, que é negativo.' }, { t: 'DNA', em: 'dna', d: 3.4, nota: 'Trecho frouxo é eucromatina, ativa. Trecho apertado é heterocromatina, como o corpúsculo de Barr.' }, { t: 'Trecho livre', em: 'ligacao', d: 3.6, nota: 'Liga uma conta à outra e é o mais fácil de alcançar.' }] },
    { trilho: 'Cromossomo', quando: 'Antes da divisão', onde: 'O mesmo fio se enrola', titulo: ['Não é outra coisa:', 'é o mesmo fio.'], tom: 'nucleo', lugar: enrola, dura: 14,
      texto: 'Veja o fio solto se enrolar até virar um X. Cromatina e cromossomo são o mesmo DNA, em graus diferentes de aperto. Solto, as enzimas verdes conseguem ler. Enrolado, ninguém lê, mas dá para separar sem embaraçar. O aperto máximo é na metáfase, e é nela que se fotografa o cariótipo.',
      gancho: 'E uma célula sem núcleo?',
      planos: [{ u: 0, de: [1, 1.6, 20], para: [3.2, .1, 0] }, { u: .5, de: [3, 1, 15.5], para: [3.9, -.7, 0] }, { u: 1, de: [4, .6, 12.5], para: [4.1, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Cromátide', em: 'cromatide', d: 4, nota: 'O X tem duas, iguais, porque o DNA já foi copiado antes de se enrolar.' }, { t: 'Centrômero', em: 'centromero', d: 3.6, nota: 'O ponto que une as duas cromátides e onde o fuso se prende.' }],
      previsao: { pergunta: 'A hemácia madura consegue fabricar proteína nova?', opcoes: ['Consegue', 'Não consegue'], certa: 1, porque: 'Ela perdeu o núcleo. Sem DNA não há transcrição, sem RNA mensageiro não há o que traduzir.' } },
    { trilho: 'Sem núcleo', quando: 'Na medula óssea', onde: 'O nascimento de uma hemácia', titulo: ['Jogar fora', 'o manual.'], tom: 'sangue', lugar: semNucleo, dura: 13,
      texto: 'Antes de cair no sangue, a hemácia expulsa o próprio núcleo. Sobra espaço para a hemoglobina e ela ganha a forma de disco. O preço: sem DNA, ela não se conserta e dura uns 120 dias.',
      gancho: '',
      planos: [{ u: 0, de: [1, 1.8, 20], para: [3.2, .2, 0] }, { u: .5, de: [3, 1, 16.5], para: [4, -.8, 0] }, { u: 1, de: [4.2, .6, 14], para: [4.4, -.7, 0] }], retrato: .85,
      rotulos: [{ t: 'Núcleo expulso', em: 'nucleo', d: 4, nota: 'Sai num pedacinho de membrana e é engolido por macrófagos.' }, { t: 'Hemácia', em: 'hemacia', d: 4.4, nota: 'Sem transcrição, trabalha com as proteínas que já tinha.' }, { t: 'Hemácias maduras', em: 'madura', d: 5, nota: 'Nos mamíferos não têm núcleo. A bactéria também não tem: o DNA dela fica solto no nucleoide.' }] },
  ],
  fecho: 'A hemácia perde o núcleo: sem ele não há transcrição nem proteína nova. O nucléolo monta os ribossomos.',
};
