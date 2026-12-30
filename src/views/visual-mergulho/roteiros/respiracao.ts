import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3, type Vivo } from '../vivo';
import { bola } from '../pecasCelula';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { passeio } from '../pecasMembrana';
import { BICARBONATO, cachos, cerebro, CO2, folego, formaDoBicarbonato, formaDoCo2, formaDoO2, noCacho, noCerebro, O2, peito, sopro } from '../pecasRespiracao';

/** Moléculas que mudam de lugar a cada quadro: `onde` posiciona e devolve o tamanho. */
function nuvem(v: Vivo, g: THREE.BufferGeometry, cor: string, n: number, luz = .7) {
  const m = v.muitas(g, { cor, luz, contorno: .5, relevo: 0 }, n, () => {}), o = new THREE.Object3D(), eixo = Array.from({ length: n }, () => v.naEsfera()); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return (t: number, onde: (i: number, p: THREE.Vector3) => number) => { for (let i = 0; i < n; i++) { const k = onde(i, o.position); o.quaternion.setFromAxisAngle(eixo[i], t * .9 + i); o.scale.setScalar(Math.max(k, 1e-4)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
}

/** Fase 0–1: o peito abre e o ar entra. 1–2: a pleura, e o que acontece quando ela se solta. */
const caixa: Lugar = v => {
  const p = peito(v), ar = sopro(v, p.noPulmao), N = 90, solto = nuvem(v, formaDoO2(.09), O2, N), d = Array.from({ length: N }, () => ({ u: v.sorte(), a: v.naEsfera(), w: v.entre(.1, .22) }));
  v.ponto('diafragma', () => v3(1.9, -3 - p.ar.value, 1.9)); v.ponto('costela', () => v3(-3.6, -.4 + p.ar.value * .3, 1.7)); v.ponto('traqueia', () => p.noPulmao(-.012, .22, .03)); v.ponto('pleura', () => v3(-3.9, -1.2, 1)); v.ponto('espaco', () => v3(3.3, -.6, 1));
  return (t, f) => {
    const m = trecho(f, 1.42, 1.72), a = folego(t); p.ar.value = a; p.murcha.value = m; p.vidro(trecho(f, .12, .4) * (1 - .75 * trecho(f, 1, 1.25))); p.filme(trecho(f, 1, 1.25)); ar(t, a, 1 - .8 * trecho(f, 1.1, 1.3));
    solto(t, (i, q) => { const x = d[i], u = (x.u + t * x.w) % 1; q.set(5.4, -.4, 1.6).lerp(v3(3.1 + x.a.x * .7, -.4 + x.a.y * 2.6, x.a.z * 1.5), suave(u)); return m * suave(u * 6) * (1 - trecho(u, .85, 1)); });
  };
};

const alveolos: Lugar = v => {
  v.multidao(['#8a4a50', '#b06a68'], 60, 9, 22, .3); const ar = cachos(v), N = 70, o2 = nuvem(v, formaDoO2(.06), O2, N), bocas = [[.092, -.227], [.197, -.206], [.095, -.284], [.146, -.268], [.196, -.265], [.06, -.175]], d = Array.from({ length: N }, (_, i) => ({ b: bocas[i % 6], j: v.naEsfera(.2), u: v.sorte() }));
  v.ponto('cacho', () => noCacho(.25, .014, .1)); v.ponto('corte', () => noCacho(.092, -.227, .06)); v.ponto('vaso', () => noCacho(-.06, .0, .06));
  return t => { const a = folego(t); ar.value = a; o2(t, (i, q) => { const x = d[i]; q.copy(noCacho(x.b[0], x.b[1], .16 + x.u * .14 - a * .13)).add(x.j); return .5 + .5 * x.u; }); };
};

/** A parede entre o ar e o sangue, vista de perfil: ar em cima, capilar embaixo. */
const troca: Lugar = v => {
  const C = v3(0, 8.4, -.6), R = 8, arco = (a: number, r: number, z = 0) => v3(C.x + Math.sin(a) * r, C.y - Math.cos(a) * r, C.z + z);
  const nucleos = 'float g0(vec3 q) { float s = 0.; for (int i = 0; i < 5; i++) { float k = float(i); vec3 c = normalize(vec3(sin(k * 1.35 - 2.4) * .62, -1., sin(k * 2.7) * .22)); s = max(s, smoothstep(.062, .03, length(normalize(q) - c))); } return s; }';
  v.casca(bola(R, 60), { cor: '#e8a08e', mancha: '#c9746a', manchas: .5, opaco: .3, relevo: .28, grao: .55, contorno: .9, borda: '#ffdcc8', afina: 1.7, lustro: .5, mole: .25, onda: .25, cabeca: nucleos, forma: 'vec3 forma(vec3 p) { return p + normalize(p) * .2 * g0(p); }', pinta: 'float s = g0(vP); alfa = max(alfa, s * .9); cor = mix(cor, vec3(.42, .16, .32), s * .8);' }, { em: C.toArray() as [number, number, number] });
  const eixo = Array.from({ length: 30 }, (_, i) => arco(-1.15 + i * 2.3 / 29, R + 1.35)), tubo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(eixo), 200, 1.12, 40, false);
  v.casca(tubo, { cor: '#d9705f', mancha: '#a83f3c', manchas: .5, opaco: .16, relevo: .3, grao: .7, contorno: .95, borda: '#ffc9b2', afina: 2, lustro: .5 });
  // Outros alvéolos ao fundo e embaixo: o capilar passa espremido entre eles.
  for (const [x, y, z, r] of [[-7.5, -7.2, -4, 5.4], [5.5, -8.4, -3.4, 6], [-12, 3.5, -8, 6], [13, 2.5, -9, 6.5]]) v.casca(bola(r, 24), { cor: '#c98078', opaco: .2, relevo: .3, grao: .6, contorno: .9, borda: '#ffcbb6', afina: 2, mole: .3, onda: .3 }, { em: [x, y, z] });
  const N = 12, V = 2.2 / N, hem = v.muitas(discoBiconcavo(1), { ...HEMACIA, cor: '#ffffff', mancha: '#d8d0d0', relevo: .14, grao: 1.1 }, N, () => {}), o = new THREE.Object3D(), cor = new THREE.Color(), VEN = new THREE.Color('#5a1f4e'), ART = new THREE.Color('#d8261f'), perto = v3(); hem.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const angulo = (i: number, t: number) => ((i * V + t * .055) % 2.2) - 1.1, M = 260, G = 170, o2 = nuvem(v, formaDoO2(.1), O2, M), co2 = nuvem(v, formaDoCo2(.085), CO2, G);
  const d = Array.from({ length: M }, () => ({ a: v.entre(-.75, .75), r: v.entre(1.2, 5.5), z: v.entre(-1.9, 2.6), u: v.sorte(), w: v.entre(.07, .15), vai: v.sorte() < .55 })), e = Array.from({ length: G }, () => ({ a: v.entre(-.75, .75), r: v.entre(1, 4.5), z: v.entre(-1.8, 2.4), u: v.sorte(), w: v.entre(.06, .13) }));
  v.ponto('hemacia', () => perto); v.ponto('parede', () => arco(.12, R + .1, .7)); v.ponto('oxigenio', () => arco(-.2, R - 1.7, 1)); v.ponto('gas', () => arco(.34, R - 1.2, .8));
  return (t, f) => {
    let m = 9; for (let i = 0; i < N; i++) { const a = angulo(i, t); o.position.copy(arco(a, R + 1.35)); o.rotation.set(.25 * Math.sin(i * 2), 0, a + Math.PI / 2 + .14 * Math.sin(i)); o.scale.setScalar(.84); o.updateMatrix(); hem.setMatrixAt(i, o.matrix); hem.setColorAt(i, cor.copy(VEN).lerp(ART, trecho(a, -.45, .4))); if (Math.abs(a - .1) < m) { m = Math.abs(a - .1); perto.copy(o.position); } }
    hem.instanceMatrix.needsUpdate = true; hem.instanceColor!.needsUpdate = true; const k = trecho(f, .3, .6);
    o2(t, (i, q) => { const x = d[i]; if (!x.vai) { q.copy(arco(x.a, R - x.r, x.z)).add(passeio(i, t, .3)); return 1; } const u = (x.u + t * x.w) % 1; q.copy(arco(x.a + .12 * u, mistura(R - x.r, R + 1.3, suave(u)), x.z * (1 - .85 * suave(u)))).add(passeio(i, t, .2 * (1 - u))); return suave(u * 7) * (1 - trecho(u, .88, 1)); });
    co2(t, (i, q) => { const x = e[i], u = (x.u + t * x.w) % 1; q.copy(arco(x.a, mistura(R + 1.3, R - x.r, suave(u)), x.z * (.15 + .85 * suave(u)))).add(passeio(i + 90, t, .2 * u)); return k * suave(u * 7) * (1 - trecho(u, .85, 1)); });
  };
};

/** Uma hemoglobina: quatro cadeias, quatro hemes. Pega devagar o primeiro, depressa os outros, e solta no músculo. */
const hemoglobina: Lugar = v => {
  v.multidao(['#9c2b2b', '#7a2038', '#b5443a'], 110, 8, 24, 1.1); const CAD = [[-1.62, 1.35, .35], [1.62, 1.2, -.3], [1.6, -1.45, .4], [-1.6, -1.3, -.3]], PEGA = [.12, .33, .41, .47], SOLTA = [.72, .77, .81, .88], gira = v.grupoVazio();
  const cad = CAD.map((c, i) => {
    const fez = { value: 0 }, g = v.grupoVazio({ em: c as [number, number, number], pai: gira }), alfa = i % 2 === 0, uniforms = { fez };
    v.malha(v.proteina(2.15, 21 + i % 2, 7), { cor: alfa ? '#b8483e' : '#9c3f66', mancha: alfa ? '#7c282c' : '#6c2650', manchas: .5, relevo: .2, grao: .45, contorno: .7, borda: '#ffc0a6', lustro: .3, mole: .12, onda: .5, uniforms, cabeca: 'uniform float fez;', pinta: 'cor = mix(cor * vec3(.62, .55, .8), cor * vec3(.95, .72, .72), fez);' }, { pai: g, gira: [i * 1.3, i * .9, 0] });
    const h = v.grupoVazio({ pai: g, em: [Math.sign(c[0]) * .35, Math.sign(c[1]) * .3, 2.2], gira: [.35 * -Math.sign(c[1]), .4 * Math.sign(c[0]), 0] }), disco = new THREE.TorusGeometry(.62, .13, 14, 60);
    const PELE = { cor: '#ffffff', relevo: .1, contorno: .7, borda: '#ffe0b0', luz: .35, uniforms, cabeca: 'uniform float fez;', pinta: 'cor = mix(vec3(.34, .1, .3), vec3(1., .2, .1), fez); aceso += fez * .15;' }; v.malha(disco, PELE, { pai: h }); for (let k = 0; k < 4; k++) v.malha(new THREE.TorusGeometry(.2, .07, 10, 30), PELE, { pai: h, em: [Math.cos(k * Math.PI / 2 + .78) * .34, Math.sin(k * Math.PI / 2 + .78) * .34, 0] });
    v.malha(bola(.19, 10), { cor: '#ffb84d', luz: .7, contorno: 1, borda: '#fff0c0' }, { pai: h, em: [0, 0, .05] }); return { fez, g, h, casa: new THREE.Vector3(...c as [number, number, number]) };
  });
  const lig = nuvem(v, formaDoO2(.34), '#ffd9c9', 4, .35), livres = nuvem(v, formaDoO2(.2), O2, 70, .6), ions = nuvem(v, bola(.1, 6), '#ffe07a', 90, 1.4), p0 = Array.from({ length: 70 }, () => v.naEsfera(v.entre(4.2, 9))), h0 = Array.from({ length: 90 }, () => ({ c: v.naEsfera(v.entre(3.1, 6.5)), u: v.sorte() })), q = v3(), fora = CAD.map(c => v3(c[0] * 2.4, c[1] * 2.6, 5.5));
  v.ponto('heme', () => cad[0].h.getWorldPosition(v3())); v.ponto('cadeia', () => cad[1].g.getWorldPosition(v3()).add(v3(1.2, .6, 1.2))); v.ponto('acido', () => v3(3.2, -2.6, 2));
  return (t, f) => {
    const k = PEGA.map((a, i) => trecho(f, a, a + .07) * (1 - trecho(f, SOLTA[i], SOLTA[i] + .07))), cheio = (k[0] + k[1] + k[2] + k[3]) / 4, acido = trecho(f, .56, .7); gira.rotation.set(Math.sin(t * .22) * .1, Math.sin(t * .17) * .22, 0); gira.updateMatrixWorld(true);
    // Ligar o primeiro muda o encaixe das cadeias, e as outras passam a pegar com mais facilidade.
    cad.forEach((c, i) => { c.fez.value = k[i]; c.g.position.copy(c.casa).multiplyScalar(1 - .07 * cheio); c.g.rotation.z = (i % 2 ? -1 : 1) * .17 * cheio; });
    lig(t * .4, (i, p) => { const vem = trecho(f, PEGA[i] - (i ? .1 : .14), PEGA[i] + .05), vai = trecho(f, SOLTA[i], SOLTA[i] + .16); q.set(0, 0, .42); cad[i].h.localToWorld(q); p.copy(fora[i]).lerp(q, vem).lerp(fora[i], vai); return Math.min(suave(vem * 5), 1 - trecho(vai, .8, 1)); });
    livres(t, (i, p) => { p.copy(p0[i]).add(passeio(i, t, .5)); return i / 70 < .75 - .55 * acido ? 1 : 0; }); ions(t, (i, p) => { const x = h0[i]; p.copy(x.c).add(passeio(i, t, .45)); return acido * suave(x.u * 3 + .3); });
  };
};

/** A hemácia por dentro, na passagem pelo tecido: os três destinos do gás carbônico, na proporção certa. */
const plasma: Lugar = v => {
  v.multidao(['#c98a4a', '#a85a48'], 60, 9, 22, .3); const cel = { em: [0, 0, 0] as const, gira: [1.2, 0, .12] as const };
  v.casca(discoBiconcavo(4.6), { ...HEMACIA, cor: '#d8433a', mancha: '#9c2024', opaco: .2, relevo: .16, grao: .7, contorno: 1, borda: '#ffab8c', afina: 1.7 }, cel); v.malha(v.proteina(1, 12, 6), { cor: '#f0b64a', mancha: '#c97a2a', manchas: .5, relevo: .5, grao: 1.4, contorno: .9, borda: '#ffeab0', lustro: .5, mole: .1, onda: .6 }, { em: [-.2, .35, .8] });
  const H = 46, hb = Array.from({ length: H }, () => { const a = v.entre(0, 6.283), r = v.entre(1.7, 3.7); return v3(Math.cos(a) * r, Math.sin(a) * r * .88, v.entre(-.7, .5)); }); v.muitas(v.proteina(.36, 9, 3), { cor: '#a82a34', mancha: '#7c1c34', relevo: .5, grao: 2, contorno: .6 }, H, (i, o) => { o.position.copy(hb[i]); o.rotation.set(i, i * 2, 0); });
  const N = 150, E = v3(-.2, .35, 1.75), co2 = nuvem(v, formaDoCo2(.17), CO2, N, .8), bic = nuvem(v, formaDoBicarbonato(.19), BICARBONATO, N, .6);
  // Setenta em cada cem viram bicarbonato, vinte e três se prendem à hemoglobina e sete seguem dissolvidos.
  const d = Array.from({ length: N }, (_, i) => { const s = (i * 37) % 100, tipo = s < 70 ? 0 : s < 93 ? 1 : 2; return { tipo, u: v.sorte(), w: v.entre(.05, .085), de: v3(v.entre(7, 11), v.entre(-3.5, 3.5), v.entre(-1.5, 2.5)), ate: tipo === 0 ? v3(v.entre(-12, -7), v.entre(-3.6, 4.4), v.entre(-1.5, 3)) : tipo === 1 ? hb[i % H].clone().add(v3(.1, .1, .42)) : v3(-11, v.entre(-5.6, -4.8), v.entre(0, 2)), j: v.naEsfera(.35) }; });
  const onde = (x: typeof d[number], u: number, p: THREE.Vector3) => { if (x.tipo === 0) { if (u < .5) p.copy(x.de).lerp(E, suave(u / .5)); else p.copy(E).lerp(x.ate, suave((u - .5) / .5)); p.addScaledVector(x.j, 1 + 2 * Math.abs(u - .5)); } else if (x.tipo === 1) p.copy(x.de).lerp(x.ate, trecho(u, 0, .55)); else p.set(mistura(10, -11, u), x.ate.y + Math.sin(u * 7) * .3, x.ate.z); };
  v.ponto('enzima', () => v3(-.2, .35, 1.2)); v.ponto('bicarbonato', () => v3(-6.2, .8, 1)); v.ponto('presa', () => hb[3]); v.ponto('dissolvido', () => v3(1.5, -5.1, 1));
  return t => { co2(t, (i, p) => { const x = d[i], u = (x.u + t * x.w) % 1; onde(x, u, p); return suave(u * 9) * (x.tipo === 0 ? 1 - trecho(u, .46, .52) : 1 - trecho(u, .92, 1)); }); bic(t, (i, p) => { const x = d[i], u = (x.u + t * x.w) % 1; if (x.tipo) return 0; onde(x, u, p); return trecho(u, .48, .55) * (1 - trecho(u, .9, 1)); }); };
};

/** Quem manda respirar. Fase: o ciclo normal, a hiperventilação e a apneia em que o alarme não toca. */
const bulbo: Lugar = v => {
  const c = cerebro(v), N = 170, M = 150, co2 = nuvem(v, formaDoCo2(.085), CO2, N, .9), o2 = nuvem(v, formaDoO2(.1), O2, M, .7), a = Array.from({ length: N }, () => v3(v.entre(-2, 2), v.entre(-4.3, -1.6), v.entre(-.9, 3))), b = Array.from({ length: M }, () => { const p = v.naEsfera(v.entre(4.6, 6.4)); p.y = p.y * .7 + .9; return p; });
  v.ponto('bulbo', () => noCerebro(.05, -.19, -.075)); v.ponto('liquor', () => noCerebro(.1, -.24, -.02)); v.ponto('cortex', () => noCerebro(.2, .12, .12));
  return (t, f) => {
    // O fôlego normal acumula e solta o gás a cada poucos segundos; depois de hiperventilar, sobra quase nada para acumular.
    const u = (t / 3.4) % 1, normal = .45 + .5 * suave(u / .72) * (1 - trecho(u, .76, 1)), hiper = trecho(f, .3, .46), apneia = trecho(f, .5, 1), gas = mistura(normal, .1 + .3 * apneia, hiper), oxi = 1 - .85 * trecho(f, .55, .98);
    c.alarme.value = trecho(gas, .66, .93); c.falta.value = trecho(f, .72, 1);
    co2(t, (i, p) => { p.copy(a[i]).add(passeio(i, t, .35)); return suave((gas - i / N) * 14 + .5); }); o2(t, (i, p) => { p.copy(b[i]).add(passeio(i + 40, t, .4)); return suave((oxi - i / M) * 14 + .5); });
  };
};

export const respiracao: Mergulho = {
  id: 'summary-biologia-fisiologia-da-respiracao', materia: 'biologia', nome: 'O caminho do ar', orgaos: ['torax', 'pulmoes', 'diafragma', 'alveolos', 'cerebro'],
  atos: [
    { trilho: 'O ar entra', quando: 'A cada fôlego', onde: 'Dentro do peito', titulo: ['O peito abre,', 'o ar entra.'], tom: 'torax', lugar: caixa, dura: 11,
      texto: 'O pulmão não tem músculo para puxar ar. O diafragma se contrai e desce, os intercostais externos erguem as costelas, e a caixa aumenta. Lá dentro a pressão cai abaixo da atmosférica, e o ar entra. Em repouso, soltar o ar é passivo: tudo relaxa e volta.',
      gancho: 'Quem prende o pulmão ao peito?',
      planos: [{ u: 0, de: [-7, 2.2, 27], para: [-2, -.9, 0] }, { u: .55, de: [4, .2, 22], para: [-2, -1.1, 0] }, { u: 1, de: [-1.4, .4, 22], para: [-2.4, -1, 0] }], retrato: .55,
      rotulos: [{ t: 'Diafragma', em: 'diafragma', d: 6, nota: 'O principal músculo da inspiração. Relaxado, é uma cúpula; contraído, ele se achata e abre espaço para baixo.' }, { t: 'Costelas', em: 'costela', d: 5.4, nota: 'Os intercostais externos as erguem na inspiração. Os internos só entram na expiração forçada, como no esforço.' }, { t: 'Traqueia', em: 'traqueia', d: 4.4, nota: 'O ar desce pela traqueia e se divide nos brônquios. Entrar e sair ar é ventilação; respiração celular é outra coisa.' }],
      previsao: { pergunta: 'Se entrar ar entre o pulmão e a parede do peito, o pulmão:', opcoes: ['Murcha', 'Enche ainda mais'], certa: 0, porque: 'O tecido pulmonar é elástico e tende a encolher. Só a aderência da pleura o mantém esticado.' } },
    { trilho: 'Pleura', quando: 'O tempo todo', onde: 'Em volta do pulmão', titulo: ['Preso por', 'um filme d’água.'], tom: 'torax', lugar: caixa, dura: 13,
      texto: 'Duas membranas finas, com um pouco de líquido entre elas, colam o pulmão à caixa torácica: quando uma se move, a outra acompanha. Se o ar invade esse espaço, a aderência se desfaz e o pulmão murcha pela própria elasticidade. É o pneumotórax.',
      gancho: 'Descer até a ponta do brônquio',
      planos: [{ u: 0, de: [-1.4, .4, 22], para: [-2.4, -1, 0] }, { u: .45, de: [8, .8, 18.5], para: [-1.2, -.9, .4] }, { u: 1, de: [4.6, .3, 19.5], para: [-1.9, -.9, 0] }], retrato: .9,
      rotulos: [{ t: 'Pleura', em: 'pleura', d: 5, nota: 'Funciona como duas lâminas de vidro molhadas: deslizam uma sobre a outra, mas é difícil separá-las.' }, { t: 'Ar no espaço pleural', em: 'espaco', d: 5.4, nota: 'Com ar aqui, o peito continua se mexendo, mas aquele pulmão já não acompanha o movimento.' }] },
    { trilho: 'Alvéolos', quando: 'No fim do caminho', onde: 'Um cacho de alvéolos', titulo: ['Um cacho', 'feito de ar.'], tom: 'torax', lugar: alveolos, dura: 12,
      texto: 'Cada bronquíolo termina em sacos minúsculos de parede finíssima, abraçados por capilares. Dividido em tantos sacos, o pulmão soma dezenas de metros quadrados de superfície para a troca. Se fosse um balão só, do mesmo volume, ela não bastaria.',
      gancho: 'Encostar na parede',
      planos: [{ u: 0, de: [-3, 1.6, 14], para: [-1.4, 0, 0] }, { u: .5, de: [3.6, 1.4, 8.4], para: [.8, .1, 0] }, { u: 1, de: [2.4, -1.2, 6.4], para: [.3, -1.7, .2] }], retrato: .5,
      rotulos: [{ t: 'Alvéolos', em: 'cacho', d: 4, nota: 'São centenas de milhões nos dois pulmões. Eles incham e esvaziam um pouco a cada fôlego, sem nunca esvaziar por inteiro.' }, { t: 'Por dentro', em: 'corte', d: 3, nota: 'Cortados, mostram o que são: bolsas ocas. Todo esse espaço é ar em contato com uma parede úmida.' }, { t: 'Vasos pulmonares', em: 'vaso', d: 3.6, nota: 'Em azul, o sangue venoso que chega do coração. Em vermelho, o arterial, já com oxigênio, que volta para ele.' }] },
    { trilho: 'A troca', quando: 'Em menos de 1 s', onde: 'Entre o ar e o sangue', titulo: ['Atravessar', 'sem empurrão.'], tom: 'torax', lugar: troca, dura: 12,
      texto: 'De um lado, ar; do outro, sangue. Entre os dois, só a parede do alvéolo e a do capilar. Cada gás vai de onde sua pressão parcial é maior para onde é menor: o oxigênio entra no sangue e o gás carbônico sai. É difusão simples, sem gasto de energia.',
      gancho: 'Embarcar com o oxigênio',
      planos: [{ u: 0, de: [-3.5, 2.6, 12.5], para: [-1.4, .2, 0] }, { u: .5, de: [-1.6, 1.5, 9], para: [-.8, 0, 0] }, { u: 1, de: [1.8, 1.8, 10], para: [-.6, .1, 0] }], retrato: .8,
      rotulos: [{ t: 'Parede dupla', em: 'parede', d: 3.4, nota: 'Uma célula do alvéolo e uma do capilar, bem achatadas. Se ela engrossa, com líquido ou cicatriz, a troca fica lenta.' }, { t: 'Hemácia', em: 'hemacia', d: 3.4, nota: 'Chega escura, pobre em oxigênio, e fica vermelho-viva ao longo do capilar.' }, { t: 'Gás carbônico', em: 'gas', d: 3.4, nota: 'Sai do sangue para o ar que será expirado. Esse ar ainda leva cerca de 16% de oxigênio, contra 21% do inspirado.' }],
      previsao: { pergunta: 'Num músculo quente e ácido, a hemoglobina:', opcoes: ['Segura mais o oxigênio', 'Solta mais o oxigênio'], certa: 1, porque: 'Calor, acidez e gás carbônico reduzem a afinidade dela pelo oxigênio. É o efeito Bohr.' } },
    { trilho: 'Hemoglobina', quando: 'Do pulmão ao músculo', onde: 'Dentro da hemácia', titulo: ['Pega aqui,', 'solta ali.'], tom: 'sangue', lugar: hemoglobina, dura: 16,
      texto: 'Cerca de 97% do oxigênio viaja no ferro dos quatro hemes. O primeiro custa a se ligar; depois dele, os outros entram depressa. É essa cooperação que dá à curva a forma de S. No músculo ativo, a acidez, o gás carbônico e o calor fazem a molécula soltar a carga.',
      gancho: 'E o gás carbônico, como volta?',
      planos: [{ u: 0, de: [-3, 1.8, 24], para: [-2.6, -.5, 0] }, { u: .45, de: [2, 1, 18], para: [-2.6, -.6, 0] }, { u: 1, de: [-2, .6, 19.5], para: [-2.8, -.6, 0] }], retrato: .52,
      rotulos: [{ t: 'Heme', em: 'heme', d: 3.4, nota: 'O ferro no centro segura uma molécula de O₂. O monóxido de carbono disputa esse mesmo lugar, com afinidade muito maior.' }, { t: 'Cadeia da globina', em: 'cadeia', d: 4.4, nota: 'São quatro. Quando uma pega oxigênio, o encaixe entre elas muda e as vizinhas passam a pegar com mais facilidade.' }, { t: 'Ambiente ácido', em: 'acido', d: 4, nota: 'Os pontos amarelos são íons H⁺ do músculo em esforço. Com eles, a curva de dissociação se desloca para a direita.' }] },
    { trilho: 'A volta do CO₂', quando: 'Na passagem pelo tecido', onde: 'Uma hemácia por dentro', titulo: ['Disfarçado', 'de bicarbonato.'], tom: 'sangue', lugar: plasma, dura: 12,
      texto: 'De cada cem moléculas de gás carbônico, cerca de setenta entram na hemácia, reagem com água na anidrase carbônica e saem para o plasma como bicarbonato. Outras vinte e três vão presas à globina, e o resto segue dissolvido. No pulmão, tudo se desfaz e o gás sai.',
      gancho: 'Quem decide a hora de respirar?',
      planos: [{ u: 0, de: [3, 2, 16], para: [-1.6, 0, 0] }, { u: .5, de: [1, 1, 11.6], para: [-1.4, 0, 0] }, { u: 1, de: [-3, 1, 13.6], para: [-2.4, -.2, 0] }], retrato: .5,
      rotulos: [{ t: 'Anidrase carbônica', em: 'enzima', d: 3.6, nota: 'Acelera a reação do CO₂ com a água. O produto se separa em bicarbonato e H⁺.' }, { t: 'Bicarbonato', em: 'bicarbonato', d: 4.4, nota: 'É a principal forma de transporte e fica dissolvido no plasma. Atribuir tudo à hemoglobina é erro comum de prova.' }, { t: 'Presa à globina', em: 'presa', d: 3.4, nota: 'A carbaminoemoglobina: o CO₂ se liga à parte proteica, e não ao ferro. Por isso ele não disputa lugar com o O₂.' }],
      previsao: { pergunta: 'O que dá aquela vontade irresistível de respirar?', opcoes: ['A falta de oxigênio', 'O excesso de gás carbônico'], certa: 1, porque: 'Os sensores do bulbo respondem à queda do pH causada pelo CO₂. A falta de O₂ só pesa quando já é grande.' } },
    { trilho: 'O alarme', quando: 'Um mergulho em apneia', onde: 'No bulbo', titulo: ['O alarme', 'que não tocou.'], tom: 'agua', lugar: bulbo, dura: 17,
      texto: 'A cada fôlego, o CO₂ sobe e o bulbo manda respirar. Quem hiperventila antes de mergulhar quase não ganha oxigênio, porque a hemoglobina já estava cheia; só joga fora o CO₂. Sem ele, o alarme atrasa, o oxigênio acaba e a pessoa desmaia sem sentir falta de ar.',
      gancho: '',
      planos: [{ u: 0, de: [-20, 1.2, 6], para: [0, -1.2, -2.6] }, { u: .3, de: [-12.5, -.6, 4.4], para: [0, -2, -1.2] }, { u: 1, de: [-20.5, .8, 2], para: [0, -1.2, -2.6] }], retrato: .13,
      rotulos: [{ t: 'Bulbo', em: 'bulbo', d: 4, nota: 'Comanda o ritmo sem você pensar, com ajuda da ponte. É por isso que você respira até dormindo.' }, { t: 'Líquido em volta', em: 'liquor', d: 3.6, nota: 'O CO₂ passa do sangue para o líquido cefalorraquidiano e baixa o pH dele. É essa acidez que os sensores leem.' }, { t: 'Córtex', em: 'cortex', d: 6, nota: 'Sem oxigênio, a consciência é a primeira a falhar. Dentro da água, esse desmaio costuma ser fatal.' }] },
  ],
  fecho: 'O músculo abre o peito e o ar entra. No alvéolo, cada gás segue a própria pressão parcial. A hemoglobina leva o oxigênio, o bicarbonato traz o gás carbônico, e é ele que avisa o bulbo da hora de respirar.',
};
