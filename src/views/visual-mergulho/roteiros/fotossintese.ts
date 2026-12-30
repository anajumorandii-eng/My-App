import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { nuvem, passeio } from '../pecasMembrana';
import { ATP, CO2, FORMA_ATP, FORMA_CO2, FORMA_O2, membranaDeEnergia, O2, rodaDeReacoes } from '../pecasEnergia';
import { cloroplasto } from '../pecasOrganela';
import { folhaCortada, gasesDaFolha } from '../pecasPlanta';
import { anel } from '../pecasProteina';

const { sin, cos, PI } = Math, NADPH = { cor: '#c89cff', luz: .55, contorno: 1, borda: '#ffffff' };

/** Dentro da folha. `dia` acompanha o sol: 1 é luz forte; perto de 0 a planta só respira. */
const folha = (muda: boolean): Lugar => v => {
  const F = folhaCortada(v, 11, { em: [4.6, .2, 0], gira: [.2, -.2, 0] }); let saldo = 1; const co = gasesDaFolha(v, F, FORMA_CO2(1.15), CO2(1.15), 16, () => saldo, -.08), ox = gasesDaFolha(v, F, FORMA_O2(1.1), O2, 14, () => -saldo, .08); v.multidao(muda ? ['#6c7cb8', '#4c5c98'] : ['#c8e08c', '#8cc0a0'], 30, 12, 24, .16);
  v.ponto('estomato', () => F.estomato()); v.ponto('palicada', () => F.palica(.02)); v.ponto('co2', () => co.pega); v.ponto('o2', () => ox.pega); v.ponto('xilema', () => F.xilema()); v.ponto('sol', () => F.localToWorld(v3(-1, 2.7, 0)));
  // O sol sobe e desce; o saldo de gases troca de sinal quando cruza o ponto de compensação.
  return t => { const luz = muda ? .5 + .5 * sin((t - 21) * .3 - 1.35) : 1; F.brilho.value = luz * luz; saldo = muda ? Math.max(-1, Math.min(1, (luz - .3) * 2.6)) : 1; F.abre.value = muda ? mistura(.45, 1, luz) : 1; F.rotation.y = -.2 + sin(t * .18) * .07; F.mover(t); co.mover(t); ox.mover(t); };
};

/** Etapa clara: a mesma ideia da mitocôndria, com a luz no lugar da comida. */
const tilacoide: Lugar = v => {
  const anima = membranaDeEnergia(v, true), feixe = v.fibras(6, { cor: '#fff0a0', soma: true, luz: .3, relevo: 0, contorno: 0, opaco: .4 }, .26, 14); feixe.malha.renderOrder = 9; [-3.1, 3].forEach((x, k) => { for (let i = 0; i < 3; i++) feixe.por(k * 3 + i, v3(x - 3.4 + i * .5, 10, -3.2), v3(x + (i - 1) * .4, .6, -.1), 0, 1); }); feixe.pronto();
  const f = nuvem(v, bola(.075, 6), '#fffbd0', 44, 2.4), a = v3(), b = v3(); v.ponto('luz', () => v3(-3.9, 3.1, -.9)); return t => { anima(t); f(t, (i, p) => { const x = i % 2 ? 3 : -3.1, u = (i / 44 * 7 + t * .4) % 1; a.set(x - 3, 10, -3.2); b.set(x + sin(i) * .3, .8, .1); p.lerpVectors(a, b, u); return 1 - trecho(u, .9, 1); }); };
};

/** Ciclo de Calvin: três CO₂ entram, a roda gira com ATP e NADPH e um açúcar de três carbonos sai. */
const calvin: Lugar = v => {
  cloroplasto(v, 34, { em: [6, -1, -10], gira: [.25, 0, 0] }); const W = rodaDeReacoes(v, 2.9, 8, ['#5cc46c', '#e8c04c', '#4ca8d8', '#8cd05c', '#e8905c', '#58b8a0', '#c0d850', '#8c9ce0'], u => (u < .08 ? 5 : u < .16 ? 6 : u < .7 ? 3 : 5), { em: [4.4, .1, 0], gira: [-.3, -.24, 0] }), rub = v.malha(v.proteina(1.05, 88, 5), { cor: '#5cc46c', mancha: '#24784c', manchas: .5, relevo: .32, grao: 1.6, contorno: .95, borda: '#f0ffd8', lustro: .5 }, { pai: W, em: [0, 3.48, -.35], escala: [1.2, 1, 1] });
  const co = nuvem(v, FORMA_CO2(1.7), CO2(1.7), 9), atp = nuvem(v, FORMA_ATP(.95), ATP, 6), nad = nuvem(v, FORMA_ATP(.95), NADPH, 6), ac = nuvem(v, bola(.22, 14), { cor: '#ffd87c', relevo: .08, contorno: 1.1, borda: '#fffbe8', lustro: .8, luz: .25 }, 12), g = v3(), a0 = v3(), n0 = v3(), s0 = v3(), q = v3(); v.multidao(['#7fb85c', '#c8e08c'], 34, 10, 22, .2);
  v.ponto('rubisco', () => rub.localToWorld(v3(.5, .7, .5))); v.ponto('co2', () => g); v.ponto('atp', () => a0); v.ponto('nadph', () => n0); v.ponto('acucar', () => s0);
  const perto = (onde: number, k: number, w: number) => { q.copy(W.lugar(onde)); const d = q.clone().normalize(); q.addScaledVector(d, k); q.z += .4 + w; return W.localToWorld(q); };
  return t => {
    W.rotation.y = -.24 + sin(t * .22) * .08; W.mover(t);
    co(t, (i, p) => { const u = (i / 9 * 3 + t * .1) % 1; p.copy(perto(.03, (1 - u) * 3.2, (1 - u) * .8)).add(v3(-(1 - u) * 3, 0, 0)).add(passeio(i, t, .07)); if (i === 1) g.copy(p); return suave(u * 6) * suave((1 - u) * 8); });
    [atp, nad].forEach((m, k) => m(t, (i, p) => { const u = (i / 6 * 2 + t * .1 + k * .2) % 1; p.copy(perto(k ? .4 : .3, (1 - u) * 3.4, (1 - u) * 1.2)).add(passeio(i + k * 9, t, .06)); if (i === 1) (k ? n0 : a0).copy(p); return suave(u * 6) * suave((1 - u) * 8); }));
    ac(t, (i, p) => { const m = Math.floor(i / 3), j = i % 3 - 1, u = (m / 4 + t * .1) % 1; p.copy(perto(.66, u * 3.4, u * 1.4)).add(v3(j * .32, (j ? .1 : -.1), 0)); if (i === 4) s0.copy(p); return suave(u * 6) * suave((1 - u) * 5); });
  };
};

/** O experimento que decidiu a origem do oxigênio: marca-se um átomo e vê-se onde ele sai. */
const marcado: Lugar = v => {
  const C = cloroplasto(v, 6.4, { em: [4.4, -.1, 0], gira: [.3, -.12, .05] }), n = 15, h2o = nuvem(v, FORMA_O2(1.45), { cor: '#7cf4ff', luz: .9, contorno: 1.2, borda: '#ffffff', pinta: 'float ox = step(.0, vP.x); cor = mix(vec3(.9, .95, 1.), cor, ox); aceso *= .25 + .75 * ox;' }, n), gas = nuvem(v, FORMA_O2(1.5), { cor: '#7cf4ff', luz: 1.1, contorno: 1.2, borda: '#ffffff' }, n), co = nuvem(v, FORMA_CO2(1.45), CO2(1.45), n), ac = anel(v, 6, .72, '#ffb84c', { em: [8.9, -2.3, 1.2] }), s0 = Array.from({ length: n }, (_, i) => ({ u: i / n, y: v.entre(-1.9, 1.9), z: v.entre(-.3, 1.4), w: v.entre(0, 6) })), A = v3(), B = v3(), D = v3(); v.multidao(['#7fb85c', '#4c8c50'], 40, 11, 24, .25);
  v.ponto('agua', () => A); v.ponto('gas', () => B); v.ponto('co2', () => D); v.ponto('acucar', ac);
  return t => { C.rotation.y = -.12 + sin(t * .2) * .1; ac.rotation.set(t * .2, t * .3, 0); ac.position.set(mistura(6.4, 9, .5 + .5 * sin(t * .3 - 5)), -2.3, 1.2);
    h2o(t, (i, p) => { const x = s0[i], u = (x.u + t * .06) % 1; p.set(mistura(-1.4, 3.6, u), -3.6 + u * 3.4 + x.y * (1 - u) * .7, x.z); if (i === 2) A.copy(p); return suave(u * 7) * suave((1 - u) * 6); });
    co(t, (i, p) => { const x = s0[i], u = (x.u + t * .06 + .4) % 1; p.set(mistura(-1.6, 3.8, u), 3.8 - u * 3.4 + x.y * (1 - u) * .6, x.z); if (i === 5) D.copy(p); return suave(u * 7) * suave((1 - u) * 6); });
    gas(t, (i, p) => { const x = s0[i], u = (x.u + t * .06 + .2) % 1; p.set(mistura(4.8, 10, u), .4 + u * 3.6 + x.y * u * .8, x.z); if (i === 9) B.copy(p); return suave(u * 7) * suave((1 - u) * 5); }); };
};

/** Fundo do mar: rocha, fumaça negra e vermes que vivem de bactérias. */
const fonte: Lugar = v => {
  const rocha = { cor: '#3c4250', mancha: '#6a4a3c', manchas: .6, relevo: .9, grao: .5, pele: [.4, .4, .2, .1] as const, contorno: .22, borda: '#8cc8ea', lustro: .25 }, chamine = (x: number, z: number, r: number, h: number, s: number) => { const g = new THREE.CylinderGeometry(r * .5, r * 1.35, h, 70, 60, true); return v.malha(g, { ...rocha, lado: THREE.DoubleSide, forma: `vec3 forma(vec3 p) { float n = macia(p * vec3(.12, .06, .12) + ${s.toFixed(1)}).r - .5, m = macia(p * .32 + ${s.toFixed(1)}).r - .5; p.xz *= 1. + n * 1.1 + m * .7; p.y += m * .5; return p; }`, pinta: `float topo = smoothstep(${(h * .3).toFixed(2)}, ${(h * .52).toFixed(2)}, vP.y); cor = mix(cor, vec3(1., .42, .12), topo * .55); aceso += topo * .35;` }, { em: [x, h / 2 - 4.2, z] }); };
  const CH: [number, number, number, number][] = [[6.6, -3.6, 1.05, 4.7], [2.6, -5.6, .9, 3.9], [10.6, -6.5, 1.3, 5.4], [-3, -10, 1.3, 5]]; CH.forEach(([x, z, r, h], i) => chamine(x, z, r, h, i * 3.7 + 1));
  const chao = new THREE.PlaneGeometry(60, 40, 170, 120); chao.rotateX(-PI / 2); v.malha(chao, { ...rocha, grao: .35, forma: 'vec3 forma(vec3 p) { p.y += (macia(p * .035).r - .5) * 5. + (macia(p * .12 + 3.).r - .5) * 1.6; return p; }' }, { em: [4, -4.4, -10] });
  const nf = 150, fumo = v.muitas(bola(1, 8), { cor: '#0c0b10', mancha: '#3a3440', opaco: .85, relevo: .5, grao: .5, contorno: 0, afina: 9, mole: .5, onda: .5, pinta: 'alfa = opaco * pow(max(0., dot(normalize(vN), V)), 1.8);' }, nf, () => {}), o = new THREE.Object3D(); fumo.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  // Verme tubícola: tubo branco e pluma vermelha, rica em hemoglobina.
  const nv = 26, pes = Array.from({ length: nv }, (_, i) => v3(1.2 + (i % 13) * .52 + v.entre(-.2, .2), -4.1, -.6 - Math.floor(i / 13) * .9 + v.entre(-.3, .3))), alt = pes.map(() => v.entre(1.5, 3.1)), inc = pes.map((p, i) => v3((p.x - 4.4) * .12 + v.entre(-.2, .2), alt[i], v.entre(0, .5))); pes.forEach((p, i) => { const q = [p, p.clone().addScaledVector(inc[i], .5).add(v3(sin(i) * .18, 0, cos(i) * .12)), p.clone().add(inc[i])]; v.tubo(q, .15, { cor: '#f0ead8', mancha: '#b8a888', manchas: .5, relevo: .3, grao: 3, contorno: .8, borda: '#ffffff', lustro: .5 }, undefined, 30, 12); });
  const pena = new THREE.CapsuleGeometry(.05, .62, 4, 8, 8); pena.translate(0, .36, 0); const plumas = v.muitas(pena, { cor: '#e8302c', mancha: '#98101c', manchas: .5, relevo: .3, grao: 5, contorno: .9, borda: '#ffb8a0', lustro: .5, luz: .08 }, nv * 14, () => {}); plumas.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const bac = nuvem(v, new THREE.CapsuleGeometry(.05, .13, 4, 8), { cor: '#d8f08c', luz: .35, contorno: 1, borda: '#ffffff' }, 80), b0 = Array.from({ length: 80 }, () => v3(v.entre(-2, 10), v.entre(-3.6, 3), v.entre(-3, 2))), sul = nuvem(v, FORMA_O2(.9), { cor: '#ffe04c', luz: .5 }, 26), s0 = Array.from({ length: 60 }, () => v.sorte()), T = v3(); v.multidao(['#6c5a58', '#3c4c5c'], 30, 12, 24, .12);
  v.ponto('fumarola', () => v3(6.2, -.2, -2.7)); v.ponto('verme', () => pes[8].clone().add(inc[8]).add(v3(0, .5, .1))); v.ponto('bacteria', () => b0[3]); v.ponto('sulfeto', () => T);
  return t => {
    for (let i = 0; i < nf; i++) { const c = CH[i % 3], u = ((i / nf) * 9 + t * .07) % 1; o.position.set(c[0] + sin(i * 3 + t * .3) * u * 1.3 + u * 1.2, c[3] - 4.3 + u * 7, c[1] + cos(i * 2) * u * .8 + .2); o.scale.setScalar(Math.max(1e-4, (.35 + u * 1.7) * suave(u * 9) * (1 - trecho(u, .75, 1)))); o.updateMatrix(); fumo.setMatrixAt(i, o.matrix); } fumo.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < nv; i++) for (let j = 0; j < 14; j++) { const a = j * 2.4, k = (j % 5) / 5; o.position.copy(pes[i]).add(inc[i]).addScaledVector(inc[i], -.04); o.rotation.set(cos(a) * (.25 + k * .5) + sin(t * .9 + i + j) * .07, 0, sin(a) * (.25 + k * .5) + inc[i].x * -.3 + sin(t * .7 + i) * .08); o.scale.setScalar(.85 + k * .3); o.updateMatrix(); plumas.setMatrixAt(i * 14 + j, o.matrix); } plumas.instanceMatrix.needsUpdate = true;
    bac(t, (i, p) => { p.copy(b0[i]).add(passeio(i, t, .3)); return .95; }); sul(t, (i, p) => { const u = (s0[i] + t * .08) % 1, c = CH[i % 2]; p.set(c[0] + sin(i * 4) * (.4 + u * 3.4) - u * 2, c[3] - 4 - u * 3.4 + sin(i) * .8, mistura(c[1], 1, u)); if (i === 4) T.copy(p); return suave(u * 6) * suave((1 - u) * 5); });
  };
};

export const fotossintese: Mergulho = {
  id: 'summary-biologia-bioenergetica-fotossintese-e-quimiossintese', materia: 'biologia', nome: 'Luz que vira açúcar',
  atos: [
    { trilho: 'A folha', quando: 'Ao meio-dia', onde: 'Dentro de uma folha, cortada', titulo: ['Uma fábrica', 'da grossura de um papel.'], tom: 'linfa', lugar: folha(false), dura: 13,
      texto: 'O sol bate em cima, onde ficam as células mais cheias de cloroplastos. O gás carbônico entra por baixo, por uma porta chamada estômato. A água sobe pela nervura. Com luz, gás carbônico e água, a folha monta açúcar e solta oxigênio pela mesma porta.',
      gancho: 'O que a luz faz lá dentro?',
      planos: [{ u: 0, de: [1.2, 2.6, 21], para: [3.4, .4, 0] }, { u: .5, de: [3, 1.2, 16.5], para: [4, -.4, 0] }, { u: 1, de: [4.4, .2, 13], para: [4.6, -.7, 0] }], retrato: .85,
      rotulos: [{ t: 'Parênquima paliçádico', em: 'palicada', d: 5, nota: 'Células em pé, coladas na face de cima. É onde há mais cloroplastos.' }, { t: 'Estômato', em: 'estomato', d: 5, nota: 'Duas células que abrem e fecham a passagem. Deixa entrar gás carbônico e, junto, escapar água.' }, { t: 'Nervura', em: 'xilema', d: 5, nota: 'O azul é o xilema, que traz água. O âmbar é o floema, que leva o açúcar.' }, { t: 'Oxigênio', em: 'o2', d: 5, nota: 'É um subproduto. Para a planta, o objetivo é o açúcar.' }] },
    { trilho: 'Etapa clara', quando: 'Só com luz', onde: 'Na membrana do tilacoide', titulo: ['A luz', 'quebra a água.'], tom: 'linfa', lugar: tilacoide, dura: 13,
      texto: 'A clorofila, nas proteínas verdes, recebe a luz e perde elétrons. Para repô-los, ela quebra moléculas de água, e o que sobra sai como oxigênio. Os elétrons correm pela membrana, os prótons se acumulam e uma turbina faz ATP. No fim, os elétrons são guardados no NADPH.',
      gancho: 'De onde vem o oxigênio, afinal?',
      planos: [{ u: 0, de: [-2, 2.8, 19.5], para: [-.6, .4, 0] }, { u: .5, de: [-1, 1.4, 16], para: [-.4, -.6, 0] }, { u: 1, de: [0, 1, 14], para: [0, -.5, 0] }], retrato: .8,
      rotulos: [{ t: 'Fotossistema II', em: 'primeiro', d: 4.4, nota: 'O primeiro da fila, apesar do nome. É aqui que a água é quebrada: a fotólise.' }, { t: 'Oxigênio', em: 'final', d: 4.4, nota: 'Vem da água quebrada, e não do gás carbônico.' }, { t: 'Fotossistema I', em: 'terceiro', d: 4.4, nota: 'Recebe luz outra vez e entrega os elétrons ao NADP⁺, que vira NADPH.' }, { t: 'Elétrons', em: 'eletron', d: 4, nota: 'O caminho deles libera a energia que bombeia prótons.' }],
      previsao: { pergunta: 'O oxigênio liberado vem de qual molécula?', opcoes: ['Do gás carbônico', 'Da água'], certa: 1, porque: 'Um experimento marcou o oxigênio da água com um isótopo pesado, e foi ele que apareceu no gás.' } },
    { trilho: 'A prova', quando: 'Década de 1940', onde: 'O experimento com oxigênio-18', titulo: ['Seguir', 'o átomo marcado.'], tom: 'linfa', lugar: marcado, dura: 12,
      texto: 'Os cientistas marcaram o oxigênio da água com uma versão mais pesada, aqui em azul aceso. O gás que saiu da planta também veio marcado. Quando marcavam o gás carbônico, o oxigênio liberado saía comum. Estava resolvido: o oxigênio que respiramos já foi água.',
      gancho: 'E o carbono, vira o quê?',
      planos: [{ u: 0, de: [1.2, 1.8, 20], para: [3.2, .2, 0] }, { u: .5, de: [3, 1.2, 16.5], para: [4, -.5, 0] }, { u: 1, de: [4, .8, 14.5], para: [4.2, -.4, 0] }], retrato: .85,
      rotulos: [{ t: 'Água marcada', em: 'agua', d: 4.6, nota: 'O oxigênio-18 tem dois nêutrons a mais e reage como o comum.' }, { t: 'Gás marcado', em: 'gas', d: 4.6, nota: 'O marcador reaparece no oxigênio liberado.' }, { t: 'Gás carbônico', em: 'co2', d: 4.6, nota: 'O carbono e o oxigênio dele vão para o açúcar e para água nova.' }] },
    { trilho: 'Ciclo de Calvin', quando: 'Etapa química', onde: 'No estroma do cloroplasto', titulo: ['Prender', 'o carbono do ar.'], tom: 'linfa', lugar: calvin, dura: 13,
      texto: 'A rubisco, a enzima grande no alto da roda, pega o gás carbônico e o prende a uma molécula de cinco carbonos. O ATP e o NADPH da etapa clara pagam o resto do caminho. A cada três gases que entram, sai um açúcar de três carbonos. Chamar isso de fase escura engana: ela roda de dia.',
      gancho: 'E quando o sol vai embora?',
      planos: [{ u: 0, de: [1.2, 2.2, 21], para: [3.2, .2, 0] }, { u: .5, de: [3, 1.4, 17], para: [3.9, -.7, 0] }, { u: 1, de: [4, 1, 14.5], para: [4.2, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Rubisco', em: 'rubisco', d: 4.6, nota: 'Fixa o carbono. É considerada a proteína mais abundante da Terra.' }, { t: 'Gás carbônico', em: 'co2', d: 5, nota: 'Mais gás acelera a roda só até certo ponto. Depois falta luz, ATP ou rubisco.' }, { t: 'ATP', em: 'atp', d: 4.6, nota: 'Veio da etapa clara, junto com o NADPH. Sem luz, a roda logo para.' }, { t: 'Açúcar', em: 'acucar', d: 4.6, nota: 'Três carbonos. Dois deles formam uma glicose, que vira amido, celulose e o resto da planta.' }],
      previsao: { pergunta: 'A planta respira durante o dia?', opcoes: ['Sim, o tempo todo', 'Só à noite'], certa: 0, porque: 'Respirar é usar açúcar para fazer ATP, e a célula precisa disso sempre. De dia a fotossíntese só esconde a respiração.' } },
    { trilho: 'Compensação', quando: 'Do amanhecer ao anoitecer', onde: 'De volta à folha', titulo: ['O ponto', 'do empate.'], tom: 'nervo', lugar: folha(true), dura: 14,
      texto: 'Observe os gases na porta enquanto a luz muda. Com sol, entra gás carbônico e sai oxigênio. No escuro, inverte: sobra só a respiração. No meio existe uma luz fraca em que os dois se igualam, e a folha não troca nada. Só acima desse ponto a planta cresce.',
      gancho: 'Dá para viver sem sol nenhum?',
      planos: [{ u: 0, de: [3, .8, 18], para: [4, -.3, 0] }, { u: .5, de: [4, 0, 14.5], para: [4.4, -.9, 0] }, { u: 1, de: [4.8, -.6, 11.5], para: [4.9, -1.2, 0] }], retrato: .8,
      rotulos: [{ t: 'Luz', em: 'sol', d: 5, nota: 'A intensidade em que os dois processos empatam é o ponto de compensação fótico.' }, { t: 'Gás carbônico', em: 'co2', d: 4.6, nota: 'O sentido mostra o saldo: entra quando a fotossíntese ganha e sai quando a respiração ganha.' }, { t: 'Estômato', em: 'estomato', d: 4.6, nota: 'Na maioria das plantas, fecha à noite e economiza água.' }] },
    { trilho: 'Quimiossíntese', quando: 'Sem luz nenhuma', onde: 'A 2.500 metros de profundidade', titulo: ['Comida', 'feita no escuro.'], tom: 'profundo', lugar: fonte, dura: 13,
      texto: 'Aqui nunca chegou sol. Bactérias oxidam o sulfeto que sai das fendas e usam essa energia para fixar carbono. Os vermes vermelhos nem têm boca: vivem das bactérias dentro deles.',
      gancho: '',
      planos: [{ u: 0, de: [1.4, 2.4, 18], para: [3.6, .4, -2] }, { u: .5, de: [3, 1, 14], para: [4.3, -.8, -1] }, { u: 1, de: [4, -.4, 11], para: [4.6, -1.8, -1] }], retrato: .8,
      rotulos: [{ t: 'Fumarola', em: 'fumarola', d: 7, nota: 'Água a mais de 300 °C, cheia de minerais, que escurece ao tocar o mar frio.' }, { t: 'Verme tubícola', em: 'verme', d: 5, nota: 'A pluma vermelha capta sulfeto e oxigênio para as bactérias que moram nele.' }, { t: 'Bactérias', em: 'bacteria', d: 4.6, nota: 'São autótrofas. No solo, Nitrosomonas e Nitrobacter fazem o mesmo oxidando amônia e nitrito.' }] },
  ],
  fecho: 'A fase clara produz ATP e NADPH; a química fixa o carbono. A quimiossíntese troca a luz pela oxidação de compostos inorgânicos.',
};
