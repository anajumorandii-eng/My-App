import * as THREE from 'three';
import { mistura, suave, trecho, v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { bicamada, bolinhas, canal, Folha, nuvem, passeio } from './pecasMembrana';
import type { OpcoesDoTecido } from './tecido';

const { PI, cos, sin } = Math;
/** ATP: o corpo e os três fosfatos em fila. */
export const FORMA_ATP = (k = 1) => bolinhas([[0, 0, 0, .19 * k], [.24 * k, .05 * k, 0, .11 * k], [.41 * k, .02 * k, 0, .11 * k], [.58 * k, .06 * k, 0, .11 * k]]);
export const ATP: OpcoesDoTecido = { cor: '#ffdc52', relevo: .08, contorno: 1, borda: '#fffbe0', lustro: .7, luz: .45 };
/** Gás carbônico: carbono escuro entre dois oxigênios vermelhos. */
export const FORMA_CO2 = (k = 1) => bolinhas([[0, 0, 0, .12 * k], [.17 * k, 0, 0, .1 * k], [-.17 * k, 0, 0, .1 * k]]);
export const CO2 = (k = 1): OpcoesDoTecido => ({ cor: '#ffffff', pinta: `cor = mix(vec3(.28, .3, .36), vec3(.94, .28, .22), step(${(.115 * k).toFixed(3)}, abs(vP.x)));`, luz: .2 });
export const FORMA_O2 = (k = 1) => bolinhas([[.08 * k, 0, 0, .11 * k], [-.08 * k, 0, 0, .11 * k]]);
export const O2: OpcoesDoTecido = { cor: '#ff5a4a', luz: .35, contorno: 1, borda: '#ffe4dc', lustro: .7 };

/** ATP-sintase: o anel gira dentro da membrana e a cabeça, embaixo, monta o ATP. */
export function sintase(v: Vivo, em: THREE.Vector3) {
  const g = v.grupoVazio({ em: em.toArray() }), rotor = v.grupoVazio({ pai: g }), H = new THREE.CapsuleGeometry(.17, 1.5, 6, 14);
  v.muitas(H, { cor: '#ffffff', relevo: .2, grao: 2, contorno: .9, borda: '#ffffff', lustro: .6 }, 11, (i, o, c) => { const a = i / 11 * 2 * PI; o.position.set(cos(a) * .62, 0, sin(a) * .62); c.set(i === 0 ? '#ffe27a' : i % 2 ? '#5cc8e8' : '#3c9ccc'); }, { pai: rotor });
  const haste = new THREE.CapsuleGeometry(.2, 2.3, 8, 18, 30), q = haste.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i); q.setXYZ(i, q.getX(i) + .1 * sin(y * 2.4), y, q.getZ(i) + .1 * cos(y * 2.4)); } haste.computeVertexNormals();
  v.malha(haste, { cor: '#ffc45c', mancha: '#e88c3c', manchas: .5, relevo: .25, grao: 1.6, contorno: .9, borda: '#fff2cc' }, { pai: rotor, em: [0, -1.75, 0] });
  // Seis gomos alternados: o da frente fica translúcido para se ver a haste girar dentro.
  const gomo = v.proteina(.8, 61, 5); v.muitas(gomo, { cor: '#ffffff', relevo: .25, grao: 1.7, contorno: .9, borda: '#fff4ec', lustro: .5 }, 5, (i, o, c) => { const a = PI / 2 + (i + 1) / 6 * 2 * PI; o.position.set(cos(a) * .92, -3.05, sin(a) * .92); o.rotation.y = -a; o.scale.set(.95, 1.25, .95); c.set(i % 2 ? '#e8705c' : '#f0a07c'); }, { pai: g });
  v.casca(gomo.clone(), { cor: '#f0a07c', opaco: .22, relevo: .1, contorno: 1.2, borda: '#fff4ec', lustro: .7 }, { pai: g, em: [0, -3.05, .92], escala: [.95, 1.25, .95] });
  const pau = [v3(.95, .3, -.5), v3(1.5, -1.3, -.8), v3(1.45, -2.8, -.7), v3(.7, -3.9, -.4)]; v.tubo(pau, .13, { cor: '#9c8ce8', relevo: .2, contorno: .9, borda: '#ece6ff' }, { pai: g }, 60, 10); v.malha(v.proteina(.52, 8, 4), { cor: '#8c7cdc', mancha: '#5a4aa8', manchas: .4, relevo: .25, grao: 1.7, contorno: .9 }, { pai: g, em: [1, .1, -.35], escala: [.8, 1.7, .8] });
  return Object.assign(g, { rotor, saida: v3(em.x, em.y - 3.1, em.z + 1.2) });
}

/**
 * A membrana que faz ATP. A mitocôndria e o tilacoide usam a mesma ideia:
 * elétrons descem uma fila de proteínas, prótons se acumulam em cima e voltam
 * girando a sintase. Muda quem dá o elétron e quem o recebe no fim.
 */
export function membranaDeEnergia(v: Vivo, verde: boolean) {
  const f = new Folha(); f.u.tempo = v.ar.tempo as typeof f.u.tempo; f.u.balanco.value = .05; const X = [-3.1, .1, 3], S = 7.2, z = -.25;
  bicamada(v, f, { raio: 15, passo: .4, frente: .5, fundo: 5.5, cabeca: verde ? '#7cc45c' : '#e58a5a', dentro: verde ? '#5ca848' : '#d9734f', cauda: verde ? '#eef4b8' : '#f3dcae', vagas: [[X[0], z, 1.25], [X[1], z, 1.05], [X[2], z, 1.2], [S, z, .95], [S + 1, z - .35, .5], [-6, -3, 1], [5, -3.4, 1], [10.6, -1.6, 1.1]] });
  const C = verde ? [['#3cae5c', '#1f7a48'], ['#4aa8d8', '#2b6aa8'], ['#58bc4c', '#2c8440']] : [['#5c8ce8', '#3454a8'], ['#4cc0b0', '#2a8078'], ['#e0689c', '#983464']];
  X.forEach((x, i) => { const [cor, mancha] = C[i]; canal(v, f, { cor, mancha, x, z, n: [9, 7, 8][i], raio: [.92, .74, .84][i], alto: [1.3, 1.35, 1.45][i] }); v.malha(v.proteina([1.15, .8, .9][i], 11 + i * 5, 5), { cor, mancha, manchas: .5, relevo: .32, grao: 1.5, contorno: .85, borda: '#ffffff', lustro: .45 }, { em: [x + (i === 0 ? -.25 : 0), i === 0 && !verde ? -1.75 : i === 2 && verde ? -1.6 : 1.25, z], escala: i === 0 ? [1, 1.15, .9] : 1 }); });
  canal(v, f, { cor: C[0][0], mancha: C[0][1], x: -6, z: -3, n: 7, raio: .7 }); canal(v, f, { cor: C[2][0], mancha: C[2][1], x: 5, z: -3.4, n: 7, raio: .7 }); canal(v, f, { cor: C[1][0], mancha: C[1][1], x: 10.6, z: -1.6, n: 7, raio: .75 });
  const M = sintase(v, v3(S, 0, z)), aponta = v3(), agua = v3(), doa = v3();
  // Elétron: corre a fila inteira; as moléculas leves o carregam entre um complexo e outro.
  const via = new THREE.CatmullRomCurve3([v3(X[0] - .6, verde ? 1.5 : -2.6, .75), v3(X[0], 0, .85), v3((X[0] + X[1]) / 2, 0, .75), v3(X[1], .5, .85), v3((X[1] + X[2]) / 2, 1.2, .75), v3(X[2], .2, .95), v3(X[2] + .3, -1.9, .9)]), ne = 14, el = nuvem(v, bola(.085, 8), '#fff6a0', ne, 2.4), mov = nuvem(v, bola(.22, 12), { cor: '#ff9c4c', relevo: .1, contorno: 1, lustro: .6, luz: .15 }, 2);
  const nh = 130, H = nuvem(v, bola(.1, 8), '#ff6f6a', nh, .75), h0 = Array.from({ length: nh }, (_, i) => ({ p: v3(v.entre(-7, 13), i < 96 ? v.entre(1.7, 4.8) : v.entre(-5, -1.9), v.entre(-4.5, 2)), k: i % 3, u: v.sorte() })), atp = nuvem(v, FORMA_ATP(.85), ATP, 14, .45), cheg = nuvem(v, FORMA_O2(), O2, 8, .35), sai = nuvem(v, bolinhas([[0, 0, 0, .13], [.12, .09, 0, .08], [-.12, .09, 0, .08]]), { cor: '#ffffff', luz: .3, pinta: 'cor = mix(vec3(.93, .97, 1.), vec3(.95, .3, .25), step(length(vP), .134));' }, 10), carga = nuvem(v, FORMA_ATP(.75), { cor: verde ? '#c89cff' : '#8ce8ff', luz: .5, contorno: 1, borda: '#ffffff' }, 8, .5);
  v.multidao(verde ? ['#7fb85c', '#4c8c50', '#c8e08c'] : ['#c98a5a', '#5f9aa0', '#b56a72'], 44, 11, 24, .25);
  v.ponto('primeiro', () => v3(X[0], 1.9, .7)); v.ponto('segundo', () => v3(X[1], 2, .5)); v.ponto('terceiro', () => v3(X[2], 2.1, .5)); v.ponto('eletron', () => aponta); v.ponto('final', () => agua); v.ponto('doador', () => doa); v.ponto('protons', () => v3(X[1] + 1.4, 3, .4)); v.ponto('rotor', () => v3(S - .75, .6, .6)); v.ponto('cabecaDaSintase', () => v3(S - 1.1, -3.1, .9)); v.ponto('atp', () => pegaAtp); v.ponto('volta', () => v3(S + .2, 2.2, .6)); const pegaAtp = v3(S - 2.2, -4, 1.4);
  return (t: number) => {
    M.rotor.rotation.y = -t * 1.1;
    el(t, (i, p) => { const u = (i / ne + t * .09) % 1; p.copy(via.getPointAt(u)); if (i === 5) aponta.copy(p); return suave(u * 10) * suave((1 - u) * 10); });
    mov(t, (i, p) => { const k = .5 + .5 * sin(t * .9 + i * 2), a = X[i], b = X[i + 1]; p.set(mistura(a + .9, b - .8, k), i ? 1.05 : .1, i ? .6 : .55); return 1; });
    H(t, (i, p) => {
      const x = h0[i]; if (i < 96 && i >= 24) { p.copy(x.p).add(passeio(i, t, .25)); return 1; } if (i >= 96) { p.copy(x.p).add(passeio(i, t, .25)); return .9; }
      const u = (x.u + t * .11) % 1; if (i < 14) { const a = X[verde ? 1 : x.k]; p.set(a + sin(i * 4) * .3, mistura(-2.4, 3, u), .75); return suave(u * 6) * suave((1 - u) * 6); }
      // De volta: desce por fora do rotor, faz meia volta com ele e sai embaixo.
      const a = u * 5 + i; p.set(S + cos(a) * mistura(.95, .8, u), mistura(3.2, -1.7, u), z + .15 + Math.abs(sin(a)) * .85); return suave(u * 6) * suave((1 - u) * 6) * 1.15;
    });
    atp(t, (i, p) => { const u = (i / 14 + t * .06) % 1, a = i * 2.3; p.set(S - .2 - u * 3.4 + cos(a) * .4, -3.2 - u * 1.6 + sin(a) * .35, 1.3 + u * 1.2); if (i === 3) pegaAtp.copy(p); return suave(u * 7) * suave((1 - u) * 5); });
    // Mitocôndria: O₂ entra embaixo do último complexo e sai água. Tilacoide: a água entra em cima do primeiro e sai O₂.
    cheg(t, (i, p) => { const u = (i / 8 + t * .07) % 1; if (verde) p.set(X[0] - 1 - u * 2 + sin(i * 3) * .4, 2.2 + u * 3, .9 + cos(i * 2) * .4); else p.set(X[2] + mistura(2.6, .5, u), mistura(-4.4, -1.9, u) + sin(i * 3) * .3, 1); if (i === 2) (verde ? agua : doa).copy(p); return suave(u * 6) * suave((1 - u) * 6) * 1.2; });
    sai(t, (i, p) => { const u = (i / 10 + t * .07) % 1; if (verde) p.set(X[0] + mistura(1.9, .2, u), mistura(4.3, 1.9, u) + sin(i * 3) * .2, 1); else p.set(X[2] - mistura(.1, 1.8, u), mistura(-1.9, -4.6, u) + sin(i * 3) * .3, 1.1); if (i === 3) (verde ? doa : agua).copy(p); return suave(u * 6) * suave((1 - u) * 6) * 1.2; });
    carga(t, (i, p) => { const u = (i / 8 + t * .06) % 1, a = verde ? X[2] : X[0]; if (verde) p.set(a + .2 - u * 1.4, -2.2 - u * 2.6, 1.1 + sin(i) * .3); else p.set(a - mistura(2.6, .5, u), mistura(-4.6, -2.6, u), 1.1 + sin(i) * .3); return suave(u * 6) * suave((1 - u) * 6); });
  };
}

/** Roda de enzimas: a mesma molécula passa de mão em mão e volta ao começo. `carbonos(u)` diz quantos ela tem em cada ponto. */
export function rodaDeReacoes(v: Vivo, R: number, n: number, cores: readonly string[], carbonos: (u: number) => number, p: Peca = {}) {
  const g = v.grupoVazio(p), proteinas = [0, 1, 2].map(k => v.muitas(v.proteina(R * .29, 70 + k * 9, 5), { cor: '#ffffff', mancha: '#20304a', manchas: .22, relevo: .32, grao: 1.6, contorno: .9, borda: '#ffffff', lustro: .5 }, Math.ceil((n - k) / 3), (i, o, c) => { const j = i * 3 + k, a = PI / 2 - j / n * 2 * PI; o.position.set(cos(a) * R * 1.2, sin(a) * R * 1.2, -.25); o.rotation.set(j, j * 2, 0); c.set(cores[j % cores.length]); }, { pai: g })); void proteinas;
  const trilha = v.malha(new THREE.TorusGeometry(R * .8, .022, 8, 160), { cor: '#fff2c0', luz: .8, relevo: 0, contorno: .4 }, { pai: g }); void trilha; const N = 4, bolas = nuvem(v, bola(.16, 14), { cor: '#59606e', relevo: .1, contorno: 1.1, borda: '#e8f2ff', lustro: .9 }, N * 6, .05, g), aqui = v3(), lugar = (u: number, q = R * .8) => { const a = PI / 2 - u * 2 * PI; return v3(cos(a) * q, sin(a) * q, 0); };
  return Object.assign(g, { lugar, aqui, mover(t: number, passo = .035) { bolas(t, (i, q) => { const m = Math.floor(i / 6), j = i % 6, u = (m / N + t * passo) % 1, c = carbonos(u), a = PI / 2 - u * 2 * PI; const centro = lugar(u), k = j - (c - 1) / 2; q.copy(centro).add(v3(-sin(a) * k * -.24, cos(a) * k * -.24, (j % 2 ? .1 : -.1) + .28)); if (m === 0 && j === 0) aqui.copy(g.localToWorld(centro.clone().setZ(.35))); return trecho(c - j, 0, 1); }); } });
}
