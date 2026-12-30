import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { bolinhas, nuvem, passeio } from '../pecasMembrana';
import { ATP, CO2, FORMA_ATP, FORMA_CO2, membranaDeEnergia, rodaDeReacoes } from '../pecasEnergia';
import { mitocondria } from '../pecasOrganela';
import { enzima } from '../pecasProteina';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, { sin, cos, PI } = Math;
const CARBONO = { cor: '#59606e', relevo: .1, contorno: 1.15, borda: '#e8f2ff', lustro: .9, luz: .05 }, NADH = { cor: '#8ce8ff', luz: .55, contorno: 1, borda: '#ffffff' };

/** Glicólise: seis carbonos viram dois pedaços de três, ainda fora da mitocôndria. */
const citosol: Lugar = v => {
  const E = enzima(v, 2.5, { cor: '#6cb88c', mancha: '#2f7a68', sitio: '#ffc06c' }, { em: [4.2, -.4, -.6], gira: [-.1, -.2, 0] }, 14); mitocondria(v, 11, { em: [10.5, 2.4, -8.5], gira: [-.2, -.5, .3] }); v.multidao(['#c98a5a', '#5f9aa0', '#b56a72'], 44, 10, 24, .28);
  const C = nuvem(v, bola(.3, 16), CARBONO, 6, .05), ox = nuvem(v, bola(.17, 12), { cor: '#ee4a3c', lustro: .8, luz: .1 }, 6), P = nuvem(v, bola(.2, 12), { ...ATP }, 2, .5), gasta = nuvem(v, FORMA_ATP(1.05), ATP, 2, .5), ganha = nuvem(v, FORMA_ATP(1.05), ATP, 4, .6), nad = nuvem(v, FORMA_ATP(1), NADH, 2, .6), c1 = [v3(), v3()], pg = v3(), pn = v3(), boca = v3();
  v.ponto('glicose', () => c1[0].clone().add(c1[1]).multiplyScalar(.5).add(v3(0, .7, .3))); v.ponto('piruvato', () => c1[1].clone().add(v3(.2, .5, .2))); v.ponto('atp', () => pg); v.ponto('nadh', () => pn); v.ponto('mito', () => v3(8.4, 2.4, -6));
  return t => {
    const c = ciclo(t, .055, .72), chega = trecho(c, .02, .2), abre = trecho(c, .3, .48), sai = trecho(c, .7, .98), vivo = suave(c * 16) * (1 - trecho(c, .94, 1)); boca.copy(E.boca(.75)); E.u.aperta.value = trecho(c, .18, .28) - trecho(c, .44, .54); E.u.acende.value = E.u.aperta.value;
    for (const k of [0, 1]) { const s = k ? 1 : -1; c1[k].set(mistura(1.2, boca.x, chega), mistura(3.6, boca.y, chega), boca.z).add(v3(s * abre * 1.75 + sai * (k ? 3.4 : 3.2), abre * .9 + sai * 2.6, sai * -4)); }
    // Anel de seis enquanto é glicose; fila de três depois de quebrada.
    const lugar = (i: number, r: number) => { const k = i < 3 ? 0 : 1, a = PI / 2 + (i + .5) / 6 * 2 * PI, anel = v3(cos(a) * r, sin(a) * r, (i % 2 ? .1 : -.1)), j = (i % 3) - 1, fila = v3((k ? 1 : -1) * .1 + j * .44, (i % 2 ? .16 : -.1) + (r - .56), .1); return c1[k].clone().add(anel.lerp(fila, trecho(abre, .1, .8))).add(v3(sin(t * .9 + k) * .05, cos(t * .8 + k) * .05, 0)); };
    C(t, (i, p) => { p.copy(lugar(i, .56)); return vivo; }); ox(t, (i, p) => { p.copy(lugar(i, .98)); return vivo; }); P(t, (i, p) => { p.copy(c1[i]).add(v3(i ? .95 : -.95, .12, .1)); return trecho(c, .24, .3) * (1 - trecho(c, .56, .64)) * vivo; });
    gasta(t, (i, p) => { const u = trecho(c, .08 + i * .05, .27); p.set(i ? 8.2 : .4, -3.2, 1.6).lerp(c1[i], u); return (1 - trecho(u, .8, 1)) * suave(c * 12) * 1.1; });
    ganha(t, (i, p) => { const u = trecho(c, .54 + i * .035, .92); p.copy(c1[i % 2]).lerp(v3(1.5 + i * 1.75, -2.8 - (i % 2) * .5, 2.2), u); if (i === 1) pg.copy(p); return suave(u * 5) * (1 - trecho(c, .95, 1)) * 1.15; });
    nad(t, (i, p) => { const u = trecho(c, .5, .86); p.copy(c1[i]).lerp(v3(i ? 7.6 : 1.2, 3.5 - i * .4, 1.2), u); if (i === 0) pn.copy(p); return suave(u * 5) * (1 - trecho(c, .95, 1)); });
  };
};

/** Krebs: a molécula dá a volta, perde carbono como CO₂ e carrega os transportadores. */
const roda: Lugar = v => {
  mitocondria(v, 30, { em: [5, .5, -13], gira: [0, .1, .1] }, { cristas: 7 }); const R = 2.9, W = rodaDeReacoes(v, R, 8, ['#e8705c', '#f0a04c', '#58b87c', '#4ca8d8', '#8c7cdc', '#e0689c', '#5cc0a8', '#e8c04c'], u => (u < .06 ? 4 : u < .3 ? 6 : u < .48 ? 5 : 4), { em: [4.4, .1, 0], gira: [-.3, -.24, 0] });
  const co = nuvem(v, FORMA_CO2(1.7), CO2(1.7), 10), nad = nuvem(v, FORMA_ATP(.95), NADH, 12), atp = nuvem(v, FORMA_ATP(1), ATP, 3), ace = nuvem(v, bola(.2, 14), { ...CARBONO, cor: '#c89c3c' }, 6), g = v3(), n0 = v3(), a0 = v3(), q = v3(); v.multidao(['#c98a5a', '#b56a72'], 30, 10, 20, .22);
  v.ponto('gas', () => g); v.ponto('nadh', () => n0); v.ponto('acetil', () => a0); v.ponto('ciclo', () => W.localToWorld(W.lugar(.62).setZ(.5)));
  return t => {
    W.rotation.y = -.24 + sin(t * .22) * .08; W.mover(t); const solta = (u: number, onde: number, k: number, w: number) => { q.copy(W.lugar(onde)); const d = q.clone().normalize(); q.addScaledVector(d, u * k); q.z += .4 + u * w; return W.localToWorld(q); };
    co(t, (i, p) => { const u = (i / 10 * 2 + t * .1) % 1; p.copy(solta(u, i % 2 ? .3 : .48, 3.4, 1.6)).add(passeio(i, t, .08)); if (i === 1) g.copy(p); return suave(u * 6) * suave((1 - u) * 5); });
    nad(t, (i, p) => { const u = ((i / 12) * 4 + t * .1) % 1; p.copy(solta(u, [.27, .5, .74, .92][i % 4], 3, 1.2)).add(passeio(i, t, .08)); if (i === 2) n0.copy(p); return suave(u * 6) * suave((1 - u) * 5); });
    atp(t, (i, p) => { const u = (i / 3 + t * .1) % 1; p.copy(solta(u, .62, 2.8, 2)); return suave(u * 6) * suave((1 - u) * 5) * 1.1; });
    ace(t, (i, p) => { const m = i >> 1, u = (m / 3 + t * .1) % 1; p.copy(solta(1 - u, .03, 3.6, .6)).add(v3((i % 2 - .5) * .34, 0, 0)); if (i === 2) a0.copy(p); return suave(u * 6) * suave((1 - u) * 9); });
  };
};

const cadeiaFinal: Lugar = v => membranaDeEnergia(v, false);

/** Fermento em ação: as leveduras soltam bolhas de CO₂ e álcool sem usar oxigênio. */
const massa: Lugar = v => {
  const L: [number, number, number, number][] = [[4.2, -.2, 0, 2], [.2, -3.4, -3.4, 1.6], [9, 2.4, -3.6, 1.7], [8.8, -3.6, -2.2, 1.5], [-2.6, 2.8, -5, 1.7], [4, 4.8, -6, 1.6], [13, -1, -6, 1.8]], PELE = { cor: '#f4dca0', mancha: '#d8a85c', manchas: .4, relevo: .14, grao: .9, opaco: .26, contorno: 1.25, borda: '#fffbe4', lustro: .8, mole: .1, onda: .3 };
  L.forEach(([x, y, z, r], i) => { const g = v.grupoVazio({ em: [x, y, z], gira: [0, 0, i * .8 + .3] }), c = bola(1, i ? 22 : 40); c.scale(r * 1.12, r * .92, r * .92); v.casca(c, PELE, { pai: g, ordem: 5 }); const b = bola(1, 22); b.scale(r * .52, r * .48, r * .48); v.casca(b, PELE, { pai: g, em: [r * 1.4, r * .34, 0], ordem: 5 }); v.casca(bola(r * .44, 20), { ...PELE, cor: '#a8dce0', opaco: .3 }, { pai: g, em: [-r * .42, -r * .08, 0] }); v.malha(bola(r * .24, 16), { cor: '#a87cd0', mancha: '#5c3c98', manchas: .5, relevo: .2, contorno: .9 }, { pai: g, em: [r * .38, r * .22, r * .1] }); if (i) return; v.muitas(bola(.05, 6), { cor: '#c87840', relevo: .1 }, 120, (_, o) => { o.position.copy(v.naEsfera(1.65 * Math.cbrt(v.sorte()))); }, { pai: g }); });
  const n = 34, bolhas = Array.from({ length: n }, (_, i) => ({ x: L[i % 7][0] + v.entre(-1.6, 1.6), z: L[i % 7][2] + v.entre(-.6, 1.6), y0: L[i % 7][1], u: v.sorte(), r: v.entre(.16, .5) })), B = v.muitas(bola(1, 14), { cor: '#fffbe8', opaco: .08, denso: true, relevo: 0, contorno: 1.6, borda: '#ffffff', lustro: 1, afina: 2.2 }, n, () => {}), co = nuvem(v, FORMA_CO2(1.1), CO2(1.1), n * 2), o = new THREE.Object3D(), pos = bolhas.map(() => v3()); B.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const alcool = nuvem(v, bolinhas([[-.16, 0, 0, .13], [.06, .08, 0, .13], [.24, -.02, 0, .1]]), { cor: '#ffffff', luz: .2, pinta: 'cor = mix(vec3(.36, .4, .48), vec3(.94, .28, .22), smoothstep(.13, .18, vP.x));' }, 40), a0 = Array.from({ length: 40 }, () => ({ d: v.naEsfera(), u: v.sorte() })), atp = nuvem(v, FORMA_ATP(.8), ATP, 2, .8), pa = v3(), pt = v3(); v.multidao(['#f0d8a0', '#d8a85c'], 40, 12, 24, .3);
  v.ponto('levedura', () => v3(2.9, 1.2, 1.2)); v.ponto('bolha', () => pos[7]); v.ponto('alcool', () => pa); v.ponto('atp', () => pt);
  return t => {
    bolhas.forEach((b, i) => { const u = (b.u + t * .05) % 1, r = b.r * mistura(.4, 1.25, u); pos[i].set(b.x + sin(t * .8 + i) * .2, b.y0 + .8 + u * 6, b.z); o.position.copy(pos[i]); o.scale.setScalar(Math.max(r * suave(u * 8) * suave((1 - u) * 14), 1e-4)); o.updateMatrix(); B.setMatrixAt(i, o.matrix); }); B.instanceMatrix.needsUpdate = true;
    co(t, (i, p) => { const b = i % n, r = bolhas[b].r; p.copy(pos[b]).add(v3(sin(t + i) * r * .35, cos(t * .8 + i) * r * .35, 0)); return r * 1.2; });
    alcool(t, (i, p) => { const x = a0[i], u = (x.u + t * .05) % 1; p.set(4.2, -.2, 0).addScaledVector(x.d, mistura(1, 5, u)); if (i === 6) pa.copy(p); return suave(u * 6) * suave((1 - u) * 4); });
    atp(t, (i, p) => { p.set(4.3 + i * .9, -.9 + i * .2, 1.3).add(passeio(i, t, .1)); if (!i) pt.copy(p); return 1.2; });
  };
};

/** Mesma levedura, mesmo açúcar: com ar e sem ar. A pilha em cima é o ATP de uma glicose. */
const frascos: Lugar = v => {
  const X = [1.7, 6.9], perfil = [[.01, 0], [1.72, .02], [1.9, .22], [1.72, .7], [.72, 2.5], [.52, 2.9], [.52, 3.5], [.62, 3.62]].map(([x, y]) => new THREE.Vector2(x, y)), curva = new THREE.SplineCurve(perfil).getPoints(80), vidro = { cor: '#cfe8e4', opaco: .05, relevo: 0, contorno: 1.5, borda: '#ffffff', lustro: 1, afina: 2.6 }, Y = -3;
  v.malha(new THREE.CylinderGeometry(24, 24, .4, 90), { cor: '#7a5434', mancha: '#4a301c', manchas: .8, relevo: .3, grao: .3, contorno: .1, lustro: .5 }, { em: [4, Y - .22, -8] }); X.forEach((x, k) => { v.casca(new THREE.LatheGeometry(curva, 72), vidro, { em: [x, Y, 0], ordem: 6 }); const nivel = 1.7, liq = curva.filter(p => p.y < nivel).map(p => new THREE.Vector2(p.x * .96, p.y + .03)); liq.push(new THREE.Vector2(.001, nivel)); v.malha(new THREE.LatheGeometry(liq, 60), { cor: k ? '#e8b45c' : '#e0c890', opaco: k ? .55 : .34, relevo: .03, contorno: .9, borda: '#fff4d0', lustro: .9, afina: 1.6, denso: false }, { em: [x, Y, 0], ordem: 3 }); });
  v.malha(new THREE.CylinderGeometry(.56, .46, .7, 40), { cor: '#c08a5a', mancha: '#8a5a34', manchas: .7, relevo: .5, grao: 2.4, contorno: .4 }, { em: [X[0], Y + 3.62, 0] }); const cano = [v3(X[1] + 5, Y + 3.2, -.6), v3(X[1] + 2.2, Y + 4.1, -.4), v3(X[1] + .5, Y + 4.05, -.1), v3(X[1], Y + 2, 0), v3(X[1], Y + .35, 0)]; v.casca(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cano), 90, .1, 16), vidro, { ordem: 5 });
  const dentro = (k: number, y: number) => { const r = (y < .5 ? 1.7 : mistura(1.7, 1.02, (y - .5) / 1.2)) * .88 * Math.sqrt(v.sorte()), a = v.entre(0, 2 * PI); return v3(X[k] + cos(a) * r, Y + .1 + y, sin(a) * r); }, lev = [40, 460].map((n, k) => { const q = Array.from({ length: n }, () => dentro(k, v.entre(0, 1.5))); return { n, q, m: nuvem(v, bolinhas([[0, 0, 0, .1], [.11, .05, 0, .055]]), { cor: '#fff0c0', mancha: '#d8a050', manchas: .4, contorno: .9, luz: .05 }, n, .06) }; }), bol = [12, 40].map((n, k) => ({ k, n, q: Array.from({ length: n }, () => dentro(k, .1)), m: nuvem(v, bola(.07, 8), { cor: '#ffffff', luz: .3, contorno: 1.3, borda: '#ffffff' }, n) }));
  // As pilhas têm a contagem certa: 2 de um lado, 32 do outro.
  const moeda = new THREE.CylinderGeometry(.3, .3, .12, 40), PIL = [2, 32].map((n, k) => v.muitas(moeda, { ...ATP, luz: .3, relevo: .12, grao: 3 }, n, (i, o) => { const c = k ? 4 : 1, l = Math.floor(i / c); o.position.set((k ? (i % 4 - 1.5) * .68 : 0), l * .16, 0); o.rotation.y = i; }, { em: [X[k], Y + 4.5, .2] })); void PIL;
  v.ponto('fechado', () => v3(X[0] - .5, Y + 3.7, .4)); v.ponto('aberto', () => v3(X[1] + .7, Y + 1.2, 1.3)); v.ponto('dois', () => v3(X[0], Y + 4.8, .3)); v.ponto('trinta', () => v3(X[1] - 1.1, Y + 5.2, .3));
  return t => { lev.forEach(l => l.m(t * .4, (i, p) => { p.copy(l.q[i]).add(passeio(i, t, .05)); return 1; })); bol.forEach(b => b.m(t, (i, p) => { const u = (i / b.n + t * (b.k ? .22 : .1)) % 1; if (b.k) p.set(X[1] + sin(i * 5) * .6 * u, Y + .3 + u * 1.4, cos(i * 3) * .6 * u); else p.copy(b.q[i]).setY(Y + .1 + u * 1.55); return suave(u * 8) * suave((1 - u) * 8); })); };
};

export const respiracaoCelular: Mergulho = {
  id: 'summary-biologia-bioenergetica-fermentacao-e-respiracao', materia: 'biologia', nome: 'Da glicose ao ATP',
  atos: [
    { trilho: 'Glicólise', quando: 'Etapa 1', onde: 'No citosol, fora da mitocôndria', titulo: ['Seis carbonos', 'viram três e três.'], tom: 'citosol', lugar: citosol, dura: 13,
      texto: 'A glicose tem seis carbonos. Aqui, no citosol, ela é partida ao meio e vira dois piruvatos. A célula gasta 2 ATP para começar e recebe 4 de volta: sobram 2. Não precisa de oxigênio nem de mitocôndria, e por isso até as bactérias fazem glicólise.',
      gancho: 'Para onde vai o piruvato?',
      planos: [{ u: 0, de: [1.2, 2.2, 19.5], para: [3.2, .2, 0] }, { u: .5, de: [3, 1.2, 15.5], para: [3.9, -.6, 0] }, { u: 1, de: [4, .8, 13], para: [4.2, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Piruvato', em: 'piruvato', d: 4.4, nota: 'Três carbonos. Com oxigênio, entra na mitocôndria e segue adiante.' }, { t: 'Saldo de 2 ATP', em: 'atp', d: 4, nota: 'O ATP é gasto em segundos. A reserva da célula é outra coisa: glicogênio, amido e gordura.' }, { t: 'NADH', em: 'nadh', d: 4, nota: 'Carrega elétrons arrancados da glicose. Vai entregá-los no fim da linha.' }, { t: 'Mitocôndria', em: 'mito', d: 8, nota: 'A glicólise acontece fora dela. É a pegadinha mais comum.' }] },
    { trilho: 'Ciclo de Krebs', quando: 'Etapa 2', onde: 'Na matriz da mitocôndria', titulo: ['Dar a volta', 'e soltar carbono.'], tom: 'torax', lugar: roda, dura: 13,
      texto: 'Dois carbonos entram na roda e se juntam a uma molécula de quatro. A cada volta, dois carbonos saem como gás carbônico: é o que você solta quando respira. O mais valioso são os transportadores azuis, carregados de elétrons. ATP, aqui, sai só um por volta.',
      gancho: 'E o que fazem os elétrons?',
      planos: [{ u: 0, de: [1.2, 2.2, 21], para: [3.2, .2, 0] }, { u: .5, de: [3, 1.4, 17], para: [3.9, -.8, 0] }, { u: 1, de: [4, 1, 14.5], para: [4.2, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Acetil-CoA', em: 'acetil', d: 5, nota: 'Chega com dois carbonos. O piruvato perdeu um deles ao entrar na mitocôndria.' }, { t: 'Gás carbônico', em: 'gas', d: 5, nota: 'O CO₂ da respiração sai daqui e do piruvato. Ele não vem do oxigênio que você inspira.' }, { t: 'NADH e FADH₂', em: 'nadh', d: 5, nota: 'Levam os elétrons para a membrana interna.' }],
      previsao: { pergunta: 'O oxigênio que você respira vira o quê?', opcoes: ['Gás carbônico', 'Água'], certa: 1, porque: 'Ele recebe os elétrons no fim da cadeia, junta-se a prótons e forma água.' } },
    { trilho: 'Cadeia de elétrons', quando: 'Etapa 3', onde: 'Na membrana interna', titulo: ['Elétrons descem,', 'prótons sobem.'], tom: 'citosol', lugar: cadeiaFinal, dura: 13,
      texto: 'Os pontos amarelos são elétrons passando de proteína em proteína. A energia que eles soltam bombeia prótons, em vermelho, para o lado de cima. No fim da fila quem recebe os elétrons é o oxigênio, o aceptor final. Sem ele, a fila inteira para.',
      gancho: 'E os prótons presos lá em cima?',
      planos: [{ u: 0, de: [-2, 2.4, 19], para: [-.6, .1, 0] }, { u: .5, de: [-1, 1.4, 15.5], para: [-.4, -.7, 0] }, { u: 1, de: [0, 1, 13.5], para: [0, -.6, 0] }], retrato: .8,
      rotulos: [{ t: 'Elétrons', em: 'eletron', d: 4, nota: 'Vêm do NADH e do FADH₂, que vieram da glicose.' }, { t: 'Prótons', em: 'protons', d: 4.4, nota: 'Acumulam-se entre as duas membranas, como água atrás de uma represa.' }, { t: 'Oxigênio', em: 'doador', d: 4.4, nota: 'Aceptor final de elétrons da respiração aeróbia.' }, { t: 'Água', em: 'final', d: 4.4, nota: 'É nela que o oxigênio respirado se transforma.' }] },
    { trilho: 'ATP-sintase', quando: 'Etapa 3', onde: 'Um pouco adiante, na mesma membrana', titulo: ['Uma turbina', 'de proteína.'], tom: 'citosol', lugar: cadeiaFinal, dura: 13,
      texto: 'Os prótons só conseguem voltar por aqui. Ao descer, eles fazem o anel girar de verdade, e a haste no centro mexe com a cabeça de baixo, que monta o ATP. É daqui que vem a maior parte da energia: no total, de 30 a 38 ATP por glicose.',
      gancho: 'E quando falta oxigênio?',
      planos: [{ u: 0, de: [4.4, 1.6, 17], para: [6, -.8, 0] }, { u: .5, de: [5.4, .6, 13.5], para: [6.5, -2, 0] }, { u: 1, de: [6.2, 0, 12], para: [6.8, -2.1, 0] }], retrato: .8,
      rotulos: [{ t: 'Prótons voltando', em: 'volta', d: 4, nota: 'Descem do lado mais cheio para o mais vazio.' }, { t: 'Anel que gira', em: 'rotor', d: 3.6, nota: 'Dá mais de cem voltas por segundo dentro de você.' }, { t: 'Fábrica de ATP', em: 'cabecaDaSintase', d: 4, nota: 'Une ADP e fosfato. O processo se chama fosforilação oxidativa.' }],
      previsao: { pergunta: 'Sem oxigênio, por que a célula fermenta?', opcoes: ['Para ganhar mais ATP', 'Para refazer o NAD⁺'], certa: 1, porque: 'A fermentação em si não rende ATP. Ela descarrega o NADH, e assim a glicólise continua com seus 2 ATP.' } },
    { trilho: 'Fermentação', quando: 'Sem oxigênio', onde: 'Dentro da massa do pão', titulo: ['As bolhas', 'que fazem crescer.'], tom: 'bancada', lugar: massa, dura: 13,
      texto: 'Estas são leveduras no meio da massa. Sem oxigênio, elas param na glicólise e transformam o piruvato em álcool e gás carbônico. O gás infla o pão; o álcool evapora no forno. No músculo em esforço intenso, o piruvato vira lactato, sem soltar gás.',
      gancho: 'Quanto se perde com isso?',
      planos: [{ u: 0, de: [1.2, 1.6, 20], para: [3.2, .2, 0] }, { u: .5, de: [3, 1, 16], para: [3.9, -.5, 0] }, { u: 1, de: [4, .6, 13], para: [4.2, -.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Levedura', em: 'levedura', d: 4.6, nota: 'Fungo de uma célula só. Com ar, ela respira; sem ar, fermenta.' }, { t: 'Gás carbônico', em: 'bolha', d: 5, nota: 'Só sai na fermentação alcoólica. A láctica não solta gás.' }, { t: 'Álcool', em: 'alcool', d: 4.4, nota: 'O mesmo processo faz vinho, cerveja e etanol combustível.' }, { t: 'Só 2 ATP', em: 'atp', d: 4, nota: 'Os dois vêm da glicólise. As etapas seguintes só refazem o NAD⁺.' }] },
    { trilho: 'O saldo', quando: 'Lado a lado', onde: 'Na bancada', titulo: ['A mesma glicose,', 'dois saldos.'], tom: 'bancada', lugar: frascos, dura: 13,
      texto: 'Cada moeda é um ATP feito com uma glicose. O frasco tampado fermenta e rende 2. O arejado respira e passa de 30. Com mais energia, a levedura se multiplica, e por isso há muito mais delas ali.',
      gancho: '',
      planos: [{ u: 0, de: [1.4, 2.8, 22], para: [3.4, .6, 0] }, { u: .5, de: [3, 2, 18], para: [3.8, .1, 0] }, { u: 1, de: [3.8, 1.8, 16.5], para: [4, .1, 0] }], retrato: .8,
      rotulos: [{ t: 'Sem ar', em: 'fechado', d: 5, nota: 'Poucas leveduras e muito açúcar gasto. O aceptor final é o próprio piruvato ou o que veio dele.' }, { t: '2 ATP', em: 'dois', d: 5, nota: 'É o saldo da fermentação para cada glicose.' }, { t: 'Com ar', em: 'aberto', d: 5, nota: 'O oxigênio é o aceptor final e a glicose é aproveitada até virar gás carbônico e água.' }, { t: '30 a 38 ATP', em: 'trinta', d: 5, nota: 'O número muda conforme a célula. Aqui há 32 moedas.' }] },
  ],
  fecho: 'Respiração: o oxigênio é o aceptor final, com 30 a 38 ATP. Fermentação: sem oxigênio, só os 2 ATP da glicólise.',
};
