import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3, type Vivo } from '../vivo';
import { bola, mitocondrias } from '../pecasCelula';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { camadaAberta, compasso, coracaoAberto, coracaoFechado, correnteDoCoracao, marcaPasso, noAberto, noFechado, pulmoes, ventreMuscular } from '../pecasCoracao';
import { esculpir } from '../escultor';

const porFora: Lugar = v => {
  const respira = pulmoes(v), bate = coracaoFechado(v);
  v.ponto('coronaria', () => noFechado(.098, -.03, .15)); v.ponto('aorta', () => noFechado(-.02, .27, .13)); v.ponto('tronco', () => noFechado(.14, .19, .13)); v.ponto('pulmao', () => v3(3.2, 1.2, -1.8));
  return t => { respira(t); const k = compasso(t); bate(k.atrio, k.ventr); };
};

/** O mesmo coração, aberto de frente. Fase 0–1: os dois circuitos; 1–2: as valvas; 2–3: a ordem elétrica. */
const porDentro: Lugar = v => {
  const respira = pulmoes(v), c = coracaoAberto(v), corre = correnteDoCoracao(v, c), fio = marcaPasso(v, c);
  for (const [n, x, y, z] of [['ad', -.168, .03, .1], ['vd', -.078, -.204, .092], ['ve', .12, -.2, .098], ['septo', .055, -.2, .17], ['mitral', .125, -.039, .12], ['tricuspide', -.124, -.118, .108], ['semilunar', .05, -.064, .134], ['cordas', .15, -.13, .11], ['his', .03, -.13, .18], ['purkinje', .245, -.25, .18]] as const) v.ponto(n, () => noAberto(x, y, z));
  v.ponto('sa', fio.no.sa); v.ponto('av', fio.no.av);
  return (t, f) => { respira(t); const k = compasso(t); c.bate({ atrio: k.atrio, ventr: k.ventr, av: k.av, semi: k.semi }); corre(t); fio.mover(t, trecho(f, 1.95, 2.25)); };
};

/** Um pedaço de artéria e um de veia, lado a lado, com as camadas descascadas. */
const parede: Lugar = v => {
  v.multidao(['#8a4a44', '#a8755a'], 50, 9, 24, .3);
  const vaso = (x: number, raio: number, camadas: { g: number; cor: string; mancha: string; ate: number; pele: [number, number, number, number]; grao: number }[], onda: number) => {
    const pulso = { value: 0 }, g = v.grupoVazio({ em: [x, -2.5, 0], gira: [0, 0, -.1] }); let r = raio;
    for (const c of camadas) {
      // O corte abre a parede de frente e cada camada termina num ponto: dá para ver a espessura de todas.
      const a = r, b = r + c.g;
      v.malha(camadaAberta(a, b, .62 + (4.2 - c.ate) * .28, -5.6, c.ate), { cor: c.cor, mancha: c.mancha, manchas: .7, relevo: .5, grao: c.grao, pele: c.pele, contorno: .7, borda: '#ffd0b5', lustro: .45, uniforms: { pulso }, forma: `uniform float pulso; vec3 forma(vec3 p) { float k = pulso * ${onda.toFixed(3)} * (.6 + .4 * sin(p.y * .9 - tempo * 5.4)); p.xz *= 1. + k; return p; }` }, { pai: g }); r = b + .012;
    }
    return { g, pulso };
  };
  const art = vaso(-1.9, .82, [{ g: .1, cor: '#d98a74', mancha: '#d9705f', ate: 4.2, pele: [.4, .4, .2, 0], grao: 1.2 }, { g: .42, cor: '#93342f', mancha: '#6d2024', ate: 2.9, pele: [.1, .1, .1, .9], grao: 2.2 }, { g: .14, cor: '#e4b48a', mancha: '#c08a62', ate: 1.5, pele: [.2, .2, .3, .5], grao: 1.6 }], .075);
  const vei = vaso(2.1, 1.12, [{ g: .1, cor: '#9482b4', mancha: '#7d6ba6', ate: 4.2, pele: [.4, .4, .2, 0], grao: 1.2 }, { g: .13, cor: '#6d5a98', mancha: '#4a3d74', ate: 2.9, pele: [.1, .1, .1, .9], grao: 2.2 }, { g: .12, cor: '#cfb0a6', mancha: '#a8857f', ate: 1.5, pele: [.2, .2, .3, .5], grao: 1.6 }], .012);
  const fluxo = (pai: THREE.Object3D, raio: number, cor: string, n: number) => { const m = v.muitas(discoBiconcavo(1), { ...HEMACIA, cor, mancha: cor, mole: 0 }, n, () => {}, { pai }), o = new THREE.Object3D(), d = Array.from({ length: n }, () => ({ y: v.entre(0, 10), r: raio * Math.sqrt(v.sorte()), a: v.entre(0, 6.28), g: v.naEsfera(), w: v.entre(.3, 1.2) })); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    return (s: number, t: number) => { d.forEach((x, i) => { const y = ((x.y + s) % 10 + 10) % 10 - 5; o.position.set(Math.cos(x.a) * x.r, y, Math.sin(x.a) * x.r); o.quaternion.setFromAxisAngle(x.g, t * x.w + i); o.scale.setScalar(.15); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }; };
  const fa = fluxo(art.g, .62, '#d8261f', 150), fv = fluxo(vei.g, .9, '#7a2350', 220);
  v.ponto('muscular', () => v3(-2.75, .1, .7)); v.ponto('externa', () => v3(-2.9, -1.6, .9)); v.ponto('veia', () => v3(3.1, -1.2, .9)); v.ponto('endotelio', () => v3(-1.5, 1.35, .75));
  return t => { const k = compasso(t); art.pulso.value = k.ejeta * (1 - trecho(k.u, .5, 1)); vei.pulso.value = .5; fa((k.n + k.ejeta * .72 + trecho(k.u, .5, 1) * .28) * 1.7, t); fv(t * .75, t); };
};

/** Capilar: uma hemácia por vez, encostada numa parede de uma célula só. */
const capilar: Lugar = v => {
  const eixo = (x: number) => v3(x, Math.sin(x * .32) * .55, Math.sin(x * .24 + 1) * .5), R = 1.02;
  const g = new THREE.CylinderGeometry(R, R, 34, 48, 220, true); g.rotateZ(Math.PI / 2);
  v.casca(g, { cor: '#e79a86', mancha: '#c96a62', manchas: .6, opaco: .16, relevo: .3, grao: .7, contorno: .95, borda: '#ffd9c2', afina: 2, lustro: .5, forma: 'vec3 forma(vec3 p) { float k = macia(vec3(p.x * .06, p.yz * .2)).r - .5; p.yz *= 1. + k * .3; return p + vec3(0., sin(p.x * .32) * .55, sin(p.x * .24 + 1.) * .5); }',
    pinta: 'float s = p0(vP); alfa = max(alfa, s * .85); cor = mix(cor, cor1 * .8, s);', cabeca: 'float p0(vec3 p) { float c = floor(p.x / 4.6), x = fract(p.x / 4.6) - .5, a = atan(p.z - sin(p.x * .24 + 1.) * .5, p.y - sin(p.x * .32) * .55) + c * 2.3; a = abs(mod(a + 3.1416, 6.2832) - 3.1416); return smoothstep(1., .5, length(vec2(x * 4.6 / .75, a / .55))); }' });
  const N = 13, hem = v.muitas(discoBiconcavo(1), { ...HEMACIA, relevo: .16, grao: 1.1, manchas: .7, mole: .1, forma: 'vec3 forma(vec3 p) { float r = length(p.xz); p.y += .5 - .95 * r * r; return p; }' }, N, () => {}), o = new THREE.Object3D(); hem.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  // Células do tecido em volta: é para elas que o oxigênio vai.
  const tec = Array.from({ length: 13 }, (_, i) => ({ p: v3(-13 + i * 2.2 + v.entre(-.4, .4), (i % 2 ? 1 : -1) * v.entre(3, 3.7), v.entre(-2.4, -.2)), r: v.entre(1.35, 1.75) })), fundo = Array.from({ length: 12 }, (_, i) => ({ p: v3(-14 + i * 2.5, v.entre(-4, 4), v.entre(-7, -4.6)), r: v.entre(1.6, 2.2) }));
  for (const [i, c] of [...tec, ...fundo].entries()) { v.casca(bola(c.r, 16), { cor: i % 3 ? '#d08a6a' : '#b8747a', opaco: .2, relevo: .35, grao: .7, contorno: 1, borda: '#ffd2b0', mole: .3, onda: .3, afina: 2.2 }, { em: c.p.toArray() as [number, number, number] }); v.malha(bola(c.r * .42, 9), { cor: '#7a3f78', mancha: '#4d2558', relevo: .5, grao: 1.6, contorno: .5 }, { em: [c.p.x + .2, c.p.y, c.p.z - .1] }); }
  mitocondrias(v, 26, i => { const c = tec[i % tec.length]; return c.p.clone().add(v.naEsfera(c.r * .68)); }, .5);
  const M = 260, gas = (cor: string, sai: boolean) => { const m = v.muitas(bola(.055, 3), { cor, luz: .7, contorno: .5, relevo: 0 }, M, () => {}), d = Array.from({ length: M }, () => ({ f: v.sorte(), i: Math.floor(v.sorte() * tec.length), w: v.entre(.1, .2), j: v.naEsfera(v.entre(.3, 1.1)), k: v.naEsfera(.5) })); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    return (t: number, forca: number) => { d.forEach((x, i) => { const u = (x.f + t * x.w) % 1, k = sai ? u : 1 - u, c = tec[x.i], a = eixo(c.p.x + x.k.x * 2).add(x.k), b = c.p.clone().add(x.j); o.position.copy(a.lerp(b, suave(k))); o.rotation.set(0, 0, 0); o.scale.setScalar(forca * suave(u * 6) * suave((1 - u) * 6)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }; };
  const o2 = gas('#ff7a5c', true), co2 = gas('#4f9be8', false), passa = v3(); v.ponto('hemacia', () => passa); v.ponto('parede', () => eixo(1.6).add(v3(0, 1, .3))); v.ponto('celula', () => tec[7].p); v.ponto('oxigenio', () => eixo(2.6).lerp(tec[7].p, .55));
  return (t, f) => {
    let m = 1e9; for (let i = 0; i < N; i++) { const x = ((i * 2.35 + t * .5) % (N * 2.35)) - N * 1.175, p = eixo(x), q = eixo(x + .1).sub(p).normalize(); o.position.copy(p); o.quaternion.setFromUnitVectors(v3(0, 1, 0), q); o.rotateY(i); o.scale.set(.84, .9, .84); o.updateMatrix(); hem.setMatrixAt(i, o.matrix); const l = Math.abs(x - 1.4); if (l < m) { m = l; passa.copy(p); } }
    hem.instanceMatrix.needsUpdate = true; const k = trecho(f, .15, .5); o2(t, k); co2(t, trecho(f, .5, .85));
  };
};

/** Veia da perna: válvulas em bolso e a panturrilha apertando por fora. */
const volta: Lugar = v => {
  v.multidao(['#6a4a78', '#8a5a5a'], 40, 9, 22, .3); const aperta = { value: 0 }, abre = { value: 1 }, Y = [-2.6, 2.1];
  const lado = (x: number, y: number, z: number) => { const d = Math.hypot(x, z); let r = 1.05; for (const h of Y) r += .24 * Math.exp(-(((y - h - .42) / .42) ** 2)); return Math.max(d - r - .15, r - d, z - .28); };
  const ESMAGA = 'uniform float aperta; vec3 forma(vec3 p) { float k = exp(-pow((p.y + .2) / 1.5, 2.)) * aperta; p.x *= 1. - .44 * k; return p; }';
  v.malha(esculpir(lado, [-1.7, -6, -1.7], [1.7, 6, .5], .09), { cor: '#8c74b4', mancha: '#5f4c8a', manchas: .7, relevo: .4, grao: 1.1, pele: [.3, .3, .2, .3], contorno: .8, borda: '#e2d0ff', lustro: .5, uniforms: { aperta }, forma: ESMAGA });
  // Cada bolso nasce na parede e solta a borda no meio do vaso: por baixo o sangue o abre; por cima, ele enche e fecha.
  const bolso = new THREE.PlaneGeometry(1, 1, 26, 22);
  for (const h of Y) for (const s of [-1, 1]) v.malha(bolso.clone(), { cor: '#8f6fae', mancha: '#5f4688', manchas: .9, relevo: .5, grao: 1.6, pele: [.2, .2, .2, .8], contorno: .35, borda: '#d8b4e8', lustro: .4, lado: THREE.DoubleSide, uniforms: { abre, lado: { value: s } }, forma: `uniform float abre, lado; vec3 forma(vec3 p) { float a = (uv.x - .5) * 3.05, v = uv.y; float r = 1.06, cheio = sin(v * 3.1416) * .16; float x = cos(a) * r, z = sin(a) * r; float alvo = mix(.02, .8 * cos(a), abre) ; float q = mix(x, alvo, pow(v, 1.25)) + cheio * (1. - abre * .8); return vec3(lado * q, v * 1.02 * (1. - .28 * abs(sin(a))), z); }` }, { em: [0, h - .55, -.02] });
  // Um ventre só, com as fibras correndo ao longo e virando tendão nas pontas. Em feixes soltos parecia enfeite, e não a panturrilha.
  const musculo = [-1, 1].map(s => ventreMuscular(v, { em: [s * 3.3, -.2, -.5], gira: [0, 0, s * .05] }, 1.75, 8.2));
  const n = 210, m = v.muitas(discoBiconcavo(1), { ...HEMACIA, cor: '#8a2454', mancha: '#5c1640', mole: 0 }, n, () => {}), o = new THREE.Object3D(), d = Array.from({ length: n }, () => ({ y: v.entre(0, 13), r: .8 * Math.sqrt(v.sorte()), a: v.entre(3.2, 6.2), g: v.naEsfera(), w: v.entre(.3, 1) })); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  v.ponto('valvula', () => v3(.1, 2.2, .3)); v.ponto('fechada', () => v3(.1, -2.4, .3)); v.ponto('musculo', () => v3(2.7, .5, .8)); v.ponto('veia', () => v3(-1.2, 3.6, .3));
  return t => {
    const u = (t / 3.2) % 1, k = trecho(u, .05, .3) * (1 - trecho(u, .5, .75)), anda = Math.floor(t / 3.2) + trecho(u, .05, .42); aperta.value = k; abre.value = trecho(u, .03, .14) * (1 - trecho(u, .42, .55)); musculo.forEach((g, i) => { g.scale.set(1 + k * .2, 1 - k * .06, 1 + k * .2); g.position.x = (i ? 1 : -1) * (3.3 - k * .5); });
    d.forEach((x, i) => { const y = ((x.y + anda * 2.35 - (1 - k) * .1) % 13 + 13) % 13 - 6.5, e = 1 - .44 * k * Math.exp(-(((y + .2) / 1.5) ** 2)), perto = Math.min(...Y.map(h => Math.abs(y - h - .3))), r = x.r * mistura(.42, 1, suave(perto / .8)); o.position.set(Math.cos(x.a) * r * e, y, Math.sin(x.a) * r * .9); o.quaternion.setFromAxisAngle(x.g, t * x.w + i); o.scale.setScalar(.14); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true;
  };
};

export const coracaoEVasos: Mergulho = {
  id: 'summary-biologia-coracao-e-vasos-sanguineos', materia: 'biologia', nome: 'Uma volta com o sangue', orgaos: ['coracao', 'coracao-aberto', 'pulmoes'],
  atos: [
    { trilho: 'O coração', quando: 'Um batimento', onde: 'Dentro do peito', titulo: ['Um músculo', 'que não descansa.'], tom: 'torax', lugar: porFora, dura: 12,
      texto: 'Do tamanho de um punho fechado, entre os dois pulmões, ele bate cerca de cem mil vezes por dia. Dele saem as artérias e a ele chegam as veias. É assim que se define cada vaso: pelo sentido do fluxo, e não pelo sangue que carrega.',
      gancho: 'Abrir o coração',
      planos: [{ u: 0, de: [-4, 1.6, 17], para: [-1, -.1, -.4] }, { u: .6, de: [2.6, .6, 12.6], para: [-1.2, -.5, -.2] }, { u: 1, de: [-.6, .3, 12.4], para: [-1.4, -.6, -.2] }],
      rotulos: [{ t: 'Aorta', em: 'aorta', d: 4.4, nota: 'A maior artéria do corpo. Sai do ventrículo esquerdo, faz um arco e distribui o sangue a todos os órgãos.' }, { t: 'Artéria pulmonar', em: 'tronco', d: 4.2, nota: 'Sai do coração, então é artéria, mas leva sangue pobre em oxigênio aos pulmões. Por dentro, ela aparece em azul.' }, { t: 'Coronária', em: 'coronaria', d: 3.6, nota: 'O próprio músculo precisa de sangue. Quando uma coronária entope, a parte que ela irriga morre: é o infarto.' }] },
    { trilho: 'Dois circuitos', quando: 'A cada volta', onde: 'As quatro câmaras', titulo: ['Dois corações', 'lado a lado.'], tom: 'torax', lugar: porDentro, dura: 14,
      texto: 'O lado direito recebe o sangue do corpo e o manda aos pulmões. O esquerdo recebe o que volta de lá e o manda ao corpo. O sangue passa duas vezes pelo coração, sempre dentro de vasos e sem se misturar: a circulação é fechada, dupla e completa.',
      gancho: 'Ouvir as portas batendo',
      planos: [{ u: 0, de: [-.6, .3, 12.4], para: [-1.4, -.6, -.2] }, { u: .45, de: [-2.8, .3, 9], para: [-1.9, -.4, 0] }, { u: 1, de: [1.2, .2, 9.2], para: [-.6, -.5, 0] }], retrato: .04,
      rotulos: [{ t: 'Átrio direito', em: 'ad', d: 3.4, nota: 'Chegam aqui as veias cavas, com o sangue venoso do corpo inteiro. É o começo da pequena circulação.' }, { t: 'Septo', em: 'septo', d: 3, nota: 'A parede íntegra entre os ventrículos impede a mistura. No anfíbio há um ventrículo só: circulação dupla e incompleta.' }, { t: 'Ventrículo esquerdo', em: 've', d: 3.4, nota: 'A parede dele é a mais espessa porque vence a resistência do corpo todo, e não só a dos pulmões.' }],
      previsao: { pergunta: 'Qual vaso leva sangue pobre em oxigênio?', opcoes: ['A veia pulmonar', 'A artéria pulmonar'], certa: 1, porque: 'Ela sai do ventrículo direito para o sangue ser oxigenado. As veias pulmonares trazem de volta o sangue arterial.' } },
    { trilho: 'Tum-tá', quando: 'Sístole e diástole', onde: 'Junto às valvas', titulo: ['O som', 'das portas.'], tom: 'torax', lugar: porDentro, dura: 12,
      texto: 'Os átrios se contraem e terminam de encher os ventrículos. Então os ventrículos apertam: a tricúspide e a mitral se fecham, e esse é o primeiro som. As semilunares se abrem e o sangue sai. No relaxamento são elas que se fecham: é o segundo som.',
      gancho: 'Quem dá a ordem de bater?',
      planos: [{ u: 0, de: [1.2, .2, 9.2], para: [-.6, -.5, 0] }, { u: .5, de: [1.1, .5, 6.3], para: [-.2, -.75, .6] }, { u: 1, de: [-1.6, .5, 6.8], para: [-1.7, -.8, .4] }], retrato: .5,
      rotulos: [{ t: 'Valva mitral', em: 'mitral', d: 2, nota: 'Também chamada bicúspide. Fica entre o átrio e o ventrículo esquerdos e se fecha quando a pressão embaixo sobe.' }, { t: 'Cordas', em: 'cordas', d: 2, nota: 'Prendem os folhetos ao músculo papilar, como as linhas de um paraquedas, e não deixam a valva virar para o átrio.' }, { t: 'Valva aórtica', em: 'semilunar', d: 2, nota: 'Semilunar, sem cordas. Abre com o jato do ventrículo e se fecha quando o sangue tenta voltar.' }] },
    { trilho: 'Marca-passo', quando: 'Antes de cada batida', onde: 'No próprio músculo', titulo: ['A ordem', 'nasce aqui.'], tom: 'torax', lugar: porDentro, dura: 12,
      texto: 'O batimento é miogênico: começa no nó sinoatrial, no átrio direito. O estímulo se espalha pelos átrios, espera um instante no nó atrioventricular e desce pelo feixe de His até a ponta. O simpático acelera e o vago freia, mas nenhum dos dois dá a partida.',
      gancho: 'Sair pela aorta',
      planos: [{ u: 0, de: [-1.6, .5, 6.8], para: [-1.7, -.8, .4] }, { u: .4, de: [-2.4, .9, 7], para: [-2.1, -.1, .4] }, { u: 1, de: [-.8, .2, 11.4], para: [-1.4, -.6, 0] }], retrato: .8,
      rotulos: [{ t: 'Nó sinoatrial', em: 'sa', d: 2.4, nota: 'O marca-passo natural. Dispara sozinho, e por isso um coração retirado do corpo ainda bate por algum tempo.' }, { t: 'Nó atrioventricular', em: 'av', d: 2.4, nota: 'Segura o estímulo por cerca de um décimo de segundo: o tempo de os átrios terminarem de esvaziar.' }, { t: 'Feixe de His', em: 'his', d: 2.8, nota: 'Leva a ordem pelo septo até a ponta. A contração sobe de lá e empurra o sangue na direção das saídas.' }],
      previsao: { pergunta: 'Se cortarmos todos os nervos do coração, ele:', opcoes: ['Para na hora', 'Continua batendo'], certa: 1, porque: 'O ritmo nasce no nó sinoatrial. É por isso que um coração transplantado funciona sem os nervos.' } },
    { trilho: 'Artéria e veia', quando: 'A cada pulso', onde: 'A parede dos vasos', titulo: ['Feita para', 'a pancada.'], tom: 'sangue', lugar: parede, dura: 11,
      texto: 'A artéria recebe o jato do ventrículo. Sua parede grossa, de músculo e fibra elástica, estica no pico e volta devagar, mantendo o sangue em movimento mesmo na diástole. É isso que você sente no pulso. A veia trabalha com pressão baixa: parede fina e calibre largo.',
      gancho: 'Seguir até o vaso mais fino',
      planos: [{ u: 0, de: [-.6, 3.6, 12.5], para: [-1.2, -.6, 0] }, { u: .5, de: [-2, 3.4, 7.6], para: [-2, 0, 0] }, { u: 1, de: [-.8, 3.4, 10.6], para: [-1.4, -.5, 0] }],
      rotulos: [{ t: 'Músculo e elastina', em: 'muscular', d: 3.6, nota: 'A camada média é a mais grossa da artéria. O músculo liso também controla o calibre e, com ele, a pressão.' }, { t: 'Endotélio', em: 'endotelio', d: 3, nota: 'Uma única camada de células lisas. É a única parte que sobra quando o vaso vira capilar.' }, { t: 'Veia', em: 'veia', d: 4.4, nota: 'Pouca fibra elástica e muito espaço: em repouso, mais da metade do sangue do corpo está nas veias.' }] },
    { trilho: 'Capilar', quando: 'Em cerca de 1 s', onde: 'Entre as células', titulo: ['Devagar,', 'de propósito.'], tom: 'sangue', lugar: capilar, dura: 12,
      texto: 'Só aqui acontecem as trocas. A parede tem uma célula de espessura: o oxigênio sai e o gás carbônico entra, por difusão. Cada capilar é estreitíssimo, mas são bilhões em paralelo. Somada, a área é enorme, e a velocidade do sangue cai ao mínimo.',
      gancho: 'E como o sangue sobe de volta?',
      planos: [{ u: 0, de: [-4, 1.8, 11.5], para: [0, 0, -.6] }, { u: .5, de: [-1.8, 1, 7], para: [.2, .1, -.4] }, { u: 1, de: [2, 1.6, 9.4], para: [.2, -.2, -.6] }],
      rotulos: [{ t: 'Hemácia', em: 'hemacia', d: 3, nota: 'Passa quase em fila, encostando na parede. Quanto mais perto e mais devagar, mais fácil a troca.' }, { t: 'Oxigênio', em: 'oxigenio', d: 3, nota: 'Vai de onde há mais para onde há menos. A célula gasta oxigênio sem parar, então ele nunca para de sair.' }, { t: 'Célula do tecido', em: 'celula', d: 4, nota: 'Quase nenhuma célula do corpo fica longe de um capilar: a difusão só é rápida em distâncias muito curtas.' }],
      previsao: { pergunta: 'Por que o sangue anda mais devagar nos capilares?', opcoes: ['Porque a área total deles é enorme', 'Porque eles são estreitos'], certa: 0, porque: 'O mesmo volume por minuto se divide por bilhões de vasos. Quando eles se juntam em veias, a velocidade sobe de novo.' } },
    { trilho: 'A volta', quando: 'A cada passo', onde: 'Uma veia da perna', titulo: ['Subir', 'sem bomba.'], tom: 'torax', lugar: volta, dura: 12,
      texto: 'Na perna, a pressão da veia é baixa e a gravidade puxa o sangue para baixo. Quando você anda, a panturrilha aperta a veia e o empurra para cima. As válvulas se fecham atrás dele e impedem o refluxo. Quem passa horas parado em pé sente o inchaço.',
      gancho: '',
      planos: [{ u: 0, de: [2, 1, 13], para: [-.7, 0, 0] }, { u: .5, de: [1, 3.2, 6.4], para: [-.4, 1.4, 0] }, { u: 1, de: [-1.8, 1.2, 11.6], para: [-1, 0, 0] }],
      rotulos: [{ t: 'Válvula venosa', em: 'valvula', d: 3.4, nota: 'Dois bolsos na parede da veia. Não confunda com as valvas do coração: esta só impede que o sangue desça.' }, { t: 'Panturrilha', em: 'musculo', d: 4.6, nota: 'Chamada de coração periférico. Se as válvulas falham, o sangue se acumula e a veia dilata: são as varizes.' }] },
  ],
  fecho: 'Artéria sai, veia chega, capilar troca. O coração bate por conta própria, a parede de cada vaso acompanha a pressão que ele recebe, e a volta depende das válvulas e do seu movimento.',
};
