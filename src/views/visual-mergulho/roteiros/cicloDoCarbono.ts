import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, unis, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { malhasDoOrgao } from '../orgaos';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { CO2, FORMA_CO2 } from '../pecasEnergia';
import { bosque, capinzal, corrente, corte, espalha, labaredas, novelo, type Pe } from '../pecasEcologia';

const { sin, cos, PI, max, floor } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, Y = -2.7, VERDE = ['#a6c65c', '#8fb54a', '#c2cf6a'];
const ACUCAR = { cor: '#ffc93c', mancha: '#ff9d1e', manchas: .4, relevo: .1, contorno: .9, borda: '#fff2b8', lustro: .8, luz: .28 };
/** Ida: do ar para a copa. Volta: de quem respira para o ar. */
const entra = (cx: number, cy: number, cz: number, r: number) => (i: number, u: number) => { const a = i * 2.4, k = 1 - u; return v3(cx + cos(a) * (r + 2.4 * k * k), cy + sin(i * 1.7) * r * .7 + 1.1 * k, cz + sin(a) * (r + 1.2 * k) + .8 * k); };
const sai = (x: number, y: number, z: number, dx: number, sobe: number) => (i: number, u: number) => { const a = i * 2.4; return v3(x + dx * u + cos(a) * u * .7, y + sobe * u * u + .3 * u, z + sin(a) * u * .6); };

const troca: Lugar = v => {
  chao(v, Y, '#5c5a2c', '#38301a'); capinzal(v, espalha(v, 60, [-1.5, 13], [-6.5, 2.4], .7, [.4, .9]), Y, 1.7, VERDE); const A = bosque(v, 'arvore', 7.8, [[6.9, -1.5, 1, 1], [1.2, -5.2, 1, 3], [10.6, -5, 1.1, 2]], Y, {}, .09), cap = criatura(v, 'capivara', 3, { em: [4, 0, .5], gira: [0, .7, 0] }, { relevo: .1, grao: 5, contorno: .25, lustro: .12 }); encosta(cap, Y); const po = poeira(v, 60, '#fff2c0', .03);
  const vem = corrente(v, FORMA_CO2(.72), CO2(.72), 26, 1, entra(6.9, -.1, -1.2, 1.15), .07), desce = corrente(v, bola(1, 9), ACUCAR, 12, .075, (i, u) => v3(6.9 + cos(i * 2.4) * .9 * (1 - u), mistura(-.4, Y + .2, u), -1.1 + sin(i * 2.4) * .4 * (1 - u)), .1), volta = corrente(v, FORMA_CO2(.72), CO2(.72), 9, 1, sai(3.2, -1.5, 1.2, -.3, 2.4), .08);
  v.ponto('copa', () => v3(6.3, .5, -.6)); v.ponto('bicho', () => v3(4, -1.15, .8)); v.ponto('acucar', () => v3(7.1, -1.6, -.8));
  return t => { po(t); A.passo(t); vem(t); desce(t); volta(t); cap.rotation.y = .7 + sin(t * .3) * .05; };
};

/** Folha caída e madeira morta: o carbono só volta ao ar porque alguém as come. */
const decompoe: Lugar = v => {
  chao(v, Y, '#4a3a26', '#241a10'); const toco = criatura(v, 'toco', 4.4, { em: [6.7, 0, -1], gira: [0, .4, 0] }, { relevo: .2, grao: 3, contorno: .2, lustro: .1 }), alto = encosta(toco, Y - .1) - .1; const F = bosque(v, 'folhas-secas', 4.2, [[3.4, .6, 1, 0], [5.6, 1.3, 1, 2], [7.9, 1, 1.05, 4], [9.6, -.6, 1, 1], [2, -1.4, 1.1, 3], [4.6, -2, 1.2, 5], [8.6, -3, 1.3, .6]], Y + .05, { relevo: .1 });
  toco.updateMatrixWorld(true); const raio = new THREE.Raycaster();
  // Orelhas-de-pau em leque na casca e fios brancos do fungo pelo chão.
  const { g: leque, m: casco } = malhasDoOrgao('orelha-de-pau', 1)[0]; leque.rotateX(-PI / 2); leque.computeBoundingBox(); leque.translate(0, 0, -leque.boundingBox!.min.z - .06); v.muitas(leque, { cor: '#' + casco.color.getHexString(), pintado: true, relevo: .08, grao: 4, contorno: .5, borda: '#fff0cc', lustro: .2, luz: .08, lado: THREE.DoubleSide, pinta: 'cor = cor * vec3(1.5, 1.15, .8) + .04;' }, 11, (i, o) => { const a = -.75 + (i % 4) * .5 + (i % 3) * .1, y = Y + .5 + (i % 5) * .27, d = v3(-sin(a), 0, -cos(a)); raio.set(v3(6.7, y, -1).addScaledVector(d, -4), d); const h = raio.intersectObject(toco, true).find(x => (x.object as THREE.Mesh).isMesh); o.position.copy(h ? h.point : v3(6.7, y, -1)).addScaledVector(d, .03); o.rotation.y = a; o.scale.setScalar(.55 + (i % 3) * .16); });
  const fio = v.fibras(70, { cor: '#f0e4c8', luz: .05, relevo: 0, contorno: .3 }, .005, 5); for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 1 + (i % 9) * .16, p = v3(6.2 + cos(a) * r, Y + .1, .2 + sin(a) * r * .6); fio.por(i, p, p.clone().add(v3(cos(a + 1) * .5, .01, sin(a + .7) * .4)), v.entre(-.3, .3)); } fio.pronto();
  const sobe = corrente(v, FORMA_CO2(.72), CO2(.72), 20, 1, (i, u) => { const a = i * 2.4, r = .5 + (i % 5) * .5; return v3(5.8 + cos(a) * r + .3 * sin(u * 6 + i), Y + .3 + 3.9 * u, .3 + sin(a) * r * .5); }, .07), po = poeira(v, 60, '#ffe6b0', .03);
  v.ponto('folha', () => v3(4.2, Y + .15, 1.4)); v.ponto('fungo', () => v3(6.7, Y + alto * .75, .15)); v.ponto('gas', () => v3(5.2, .3, .3)); return t => { po(t); F.passo(t); sobe(t); };
};

/** O mesmo lugar em corte: pouco no ar, mais no solo, quase tudo na pedra. */
const estoques: Lugar = v => {
  const y = -.95, zf = .9; corte(v, y, zf, `vec3 terra = vec3(.2, .13, .075), pedra = vec3(.42, .39, .35), carvao = vec3(.03, .03, .035); cor = mix(terra, pedra, smoothstep(.85, 1.05, fundo)); float faixa = smoothstep(1.75, 1.85, fundo) * smoothstep(2.75, 2.65, fundo); cor = mix(cor, carvao, faixa); cor *= .65 + .7 * g.r; cor *= .82 + .18 * sin(fundo * 16. + g.g * 3.); aceso = .02;`, { cor: '#5c5a2c', mancha: '#38301a' });
  const A = bosque(v, 'arvore', 3.6, [[3.4, -.5, 1, 0], [5.2, -1.4, 1.15, 2], [8.3, -.7, .95, 4], [9.9, -2, 1.2, 1], [6.9, -2.4, 1.1, 3]], y, {}, .09), C = capinzal(v, espalha(v, 50, [0, 12], [-4, .7], .5, [.3, .6]), y, 1.5, VERDE), Q = new THREE.Object3D(), g = FORMA_CO2(.62), L = Array.from({ length: 13 }, () => v3(v.entre(2.6, 9.6), v.entre(-.1, 1.5), v.entre(-1, .8))), ar = v.muitas(g, CO2(.62), 13, () => {}), po = poeira(v, 40, '#fff2c0', .025);
  const grao = new THREE.IcosahedronGeometry(1, 2); v.muitas(grao, { cor: '#17120e', relevo: .4, contorno: .2, borda: '#8a6c4c', lustro: .4 }, 150, (_, o) => { o.position.set(v.entre(.5, 11.5), y - v.entre(.12, .85), zf + .06); o.scale.setScalar(v.entre(.03, .065)); }); v.muitas(grao, { cor: '#0c0c10', relevo: .7, grao: 3, contorno: .22, borda: '#6c7894', lustro: 1.3 }, 420, (_, o) => { o.position.set(v.entre(-1, 12.5), y - v.entre(1.9, 2.62), zf + .1); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); o.scale.set(v.entre(.07, .19), v.entre(.05, .13), .1); });
  v.ponto('ar', () => v3(4.2, 1.3, 0)); v.ponto('vivo', () => v3(6.8, .5, -1.8)); v.ponto('solo', () => v3(4.6, y - .45, zf + .2)); v.ponto('rocha', () => v3(7.7, y - 2.15, zf + .3));
  return t => { po(t); A.passo(t); C.passo(t); L.forEach((p, i) => { Q.position.copy(p).add(v3(sin(t * .3 + i * 2) * .25, cos(t * .27 + i) * .16, 0)); Q.rotation.set(t * .3 + i, t * .2 + i * 2, 0); Q.updateMatrix(); ar.setMatrixAt(i, Q.matrix); }); ar.instanceMatrix.needsUpdate = true; };
};

const chamines: Lugar = v => {
  const y = -1.75, zf = 1.6; corte(v, y, zf, 'cor = mix(vec3(.16, .12, .1), vec3(.3, .28, .27), smoothstep(.3, .5, fundo)); float faixa = smoothstep(.75, .85, fundo); cor = mix(cor, vec3(.028, .028, .034), faixa); cor *= .6 + .8 * g.r;', { cor: '#4a4640', mancha: '#2c2824' });
  const C = criatura(v, 'chamines', 6.6, { em: [6.5, 0, -2.4], gira: [0, .35, 0] }, { relevo: .1, grao: 3, contorno: .25, lustro: .2 }), alto = encosta(C, y - 3.3); C.updateMatrixWorld(true); const cx = new THREE.Box3().setFromObject(C), topo = y - 3.3 + alto, meio = (cx.min.x + cx.max.x) / 2, bocas = [cx.min.x + .3, meio, cx.max.x - .3].map(x => [x, topo - .05, -2.4] as const);
  const G = criatura(v, 'galpao', 6.2, { em: [6.2, 0, -.7], gira: [0, .35, 0] }, { relevo: .1, grao: 3, contorno: .2, lustro: .08 }); encosta(G, y - .12);
  const fumo = novelo(v, bocas, 16, '#8a827c', { sobe: 1.5, incha: .8, vento: -1.9, denso: .85, ritmo: .06 }), gas = corrente(v, FORMA_CO2(.72), CO2(.72), 24, 1, (i, u) => { const b = bocas[i % 3]; return v3(b[0] - 1.6 * u * u + sin(i * 2.4 + u * 4) * .5 * u, b[1] + 1.5 * u, -1.6 + sin(i) * .6 * u); }, .07), carvao = new THREE.IcosahedronGeometry(1, 2);
  v.muitas(carvao, { cor: '#0c0c10', relevo: .7, grao: 3, contorno: .22, borda: '#6c7894', lustro: 1.3 }, 260, (_, o) => { o.position.set(v.entre(-1, 12.5), y - v.entre(.95, 1.75), zf + .1); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); o.scale.set(v.entre(.08, .2), v.entre(.06, .14), .1); });
  const sobe = corrente(v, carvao, { cor: '#101014', relevo: .7, grao: 3, contorno: .9, borda: '#ffb070', lustro: 1.1 }, 9, .13, (_, u) => v3(6.4, mistura(y - 1.2, y + .5, u), mistura(zf + .25, -.5, trecho(u, .55, 1))), .09), po = poeira(v, 60, '#d8c0a8', .03);
  v.ponto('carvao', () => v3(4.4, y - 1.2, zf + .3)); v.ponto('gas', () => v3(bocas[0][0] - .4, topo + .5, -1.6)); v.ponto('queima', () => v3(6.4, y + .7, -.6)); return t => { po(t); fumo.passo(t); gas(t); sobe(t); };
};

const queimada: Lugar = v => {
  const brasa = { value: 1 }, queima = { value: 0 }; const g = new THREE.CircleGeometry(46, 90); g.rotateX(-PI / 2); v.malha(g, { cor: '#5a4a30', mancha: '#2a2018', manchas: .8, relevo: .8, grao: 1.1, contorno: .04, lustro: .04, uniforms: { brasa, queima }, cabeca: 'uniform float brasa, queima;', pinta: 'float q = .5 * texture(ruido, vP * .13).g + .5 * texture(ruido, vP * .47 + .2).g; cor *= mix(1., .3, queima); float r = smoothstep(.79, .87, q) * brasa; cor = mix(cor, vec3(1., .32, .05), r * .8); aceso += r * 1.1;' }, { em: [4, Y, -6] });
  const pes: Pe[] = [[3.1, -1.4, .85, 0], [5.4, -2.6, 1.05, 2], [7.7, -1.5, .9, 4], [9.9, -3, 1.05, 1], [.8, -3.8, 1, 3]], A = bosque(v, 'arvore', 7.8, pes, Y, { uniforms: { queima }, cabeca: 'uniform float queima;', pinta: 'float some2 = texture(ruido, vP * .5).r; if (some2 < queima * 1.2 - .1) discard; cor = mix(cor, vec3(.06, .05, .045), queima);' }, .09), P = bosque(v, 'arvore-seca', 7.2, pes, Y, { relevo: .3, grao: 3, contorno: .3, borda: '#ff9a58', lustro: .1, luz: 0, pinta: 'cor = vec3(.07, .06, .058) * (.6 + 1.6 * dot(cor, vec3(.33)));' }, .1);
  const bocas = pes.slice(0, 4).flatMap(([x, z]) => [[x, Y + .1, z + .4], [x + .6, Y + .1, z + .7], [x - .5, Y + .9, z + .3]] as const), chama = labaredas(v, bocas.map(([x, y, z], i) => [x + (i % 3 - 1) * .25, i % 3 === 2 ? Y + .7 : y - .05, z, [1.9, 1.3, 1.6][i % 3]] as const).concat(Array.from({ length: 16 }, () => [v.entre(1.4, 11), Y - .05, v.entre(-3, 1.8), v.entre(.5, 1.1)] as const))), fumo = novelo(v, pes.slice(0, 4).map(([x, z]) => [x, Y + 1.3, z] as const), 9, '#4a4040', { sobe: 3.6, incha: .95, vento: 1.2, denso: .5, ritmo: .07 }), gas = corrente(v, FORMA_CO2(.72), CO2(.72), 40, 1, (i, u) => { const [x, z] = pes[i % 4]; return v3(x + sin(i * 2.4) * .9 * u + .8 * u * u, Y + .8 + 4 * u, z + 1 + cos(i * 2.4) * .5); }, .09), cinza = poeira(v, 80, '#ffb070', .028);
  v.ponto('biomassa', () => v3(5.6, -.4, -1.8)); v.ponto('gas', () => v3(8.5, .9, -.5)); v.ponto('chao', () => v3(4.2, Y + .1, 1.4));
  return t => { cinza(t); const c = ciclo(t, .055, .42), arde = trecho(c, .12, .26) * (1 - trecho(c, .62, .78)), k = trecho(c, .22, .5) * (1 - trecho(c, .95, 1)); queima.value = k; brasa.value = arde * (.85 + .15 * sin(t * 5)); chama.vai.value = arde; fumo.vai.value = trecho(c, .16, .3) * (1 - trecho(c, .75, .92)); A.passo(t, k > .97 ? 0 : 1); P.passo(t, k > .35 ? 1 : 0); fumo.passo(t); gas(t, trecho(c, .16, .3) * (1 - trecho(c, .75, .92))); };
};

/** Curva de Keeling: cada ponto é um ano, e as moléculas embaixo dela ficam mais juntas. */
const PPM: readonly (readonly [number, number])[] = [[1958, 315], [1965, 320], [1975, 331], [1985, 346], [1995, 361], [2005, 380], [2015, 401], [2026, 427]];
const ppm = (a: number) => { const i = max(1, PPM.findIndex(p => p[0] >= a)), [a0, p0] = PPM[i - 1], [a1, p1] = PPM[i]; return mistura(p0, p1, (a - a0) / (a1 - a0)); };
const keeling: Lugar = v => {
  const X = (a: number) => 2.9 + (a - 1958) / 68 * 5.6, H = (p: number) => -2.75 + (p - 280) / 147 * 3.5, N = 900, linha = Array.from({ length: N }, (_, i) => { const a = 1958 + 68 * i / (N - 1); return v3(X(a), H(ppm(a) + 3 * sin(a * 2 * PI)), 0); });
  const fio = { value: 0 }; v.tubo(linha, .022, { cor: '#ffb347', luz: .75, relevo: 0, contorno: .3, uniforms: { fio }, cabeca: 'uniform float fio;', pinta: 'if (vUv.x > fio) discard;' }, undefined, 1800, 7); const base = v.tubo([v3(2.7, H(280), 0), v3(8.8, H(280), 0)], .02, { cor: '#8fd6c4', luz: .5, relevo: 0, contorno: .2 }, undefined, 4, 6); base.renderOrder = 1;
  const M = Array.from({ length: 210 }, () => { const a = 1958 + 68 * Math.sqrt(v.sorte()) * .995; return { a, p: v3(X(a), mistura(H(280) + .1, H(ppm(a)) - .16, v.sorte()), v.entre(-.9, .3)) }; }), q = new THREE.Object3D(), m = v.muitas(FORMA_CO2(.62), CO2(.62), M.length, () => {}), ponta = v.malha(bola(.1, 16), { cor: '#ffe2a0', luz: 1, relevo: 0, contorno: 1 }), po = poeira(v, 60, '#fff2c0', .03);
  v.ponto('comeco', () => linha[95]); v.ponto('hoje', () => linha[N - 6]); v.ponto('serra', () => v3(X(1992), H(ppm(1992)), 0)); v.ponto('antes', () => v3(4.6, H(280), .1));
  return t => { po(t); const c = ciclo(t, .06, .75), k = trecho(c, .04, .62) * (1 - trecho(c, .96, 1)); fio.value = k; ponta.position.copy(linha[Math.min(N - 1, floor(k * (N - 1)))]); M.forEach(({ a, p }, i) => { q.position.copy(p).add(v3(sin(t * .5 + i) * .05, cos(t * .43 + i * 2) * .05, 0)); q.rotation.set(t * .3 + i, i * 2 + t * .2, 0); q.scale.setScalar(max(.0001, trecho(k, (a - 1958) / 68 - .02, (a - 1958) / 68 + .04))); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

/** O gás entra pela superfície, vira ácido e rouba o calcário do coral. */
const oceano: Lugar = v => {
  chao(v, Y - .15, '#c8b48a', '#7c6a4c'); const perde = { value: 0 }, D: Pe[] = [[4.2, .2, 1, .3], [7.4, -1, 1.15, 2.2], [9.7, -3, 1.1, 4], [1.4, -3.6, 1.1, 1]], C = D.map(([x, z, k = 1, a = 0]) => { const g = criatura(v, 'coral', 4 * k, { em: [x, 0, z], gira: [0, a, 0] }, { relevo: .15, grao: 3, contorno: .45, lustro: .35, luz: .1, uniforms: { perde }, cabeca: 'uniform float perde;', pinta: 'float cinza = dot(cor, vec3(.34)); cor = mix(cor * vec3(1.9, 1.5, 1.35), vec3(cinza) * vec3(1., .95, .82), perde * .6);' }); encosta(g, Y - .5); return g; }), peixe = criatura(v, 'peixe', 1.5, {}, { contorno: .5, lustro: .6 });
  C.forEach(g => g.traverse(o => { const x = o as THREE.Mesh; if (x.isMesh) unis(x).perde = perde; })); const gas = corrente(v, FORMA_CO2(1.05), CO2(1.05), 20, 1, (i, u) => v3(3 + (i * .618 % 1) * 6.2 + sin(u * 5 + i) * .25, mistura(2.6, -.1, u), -.6 + (i * .37 % 1) * 1.8), .07), H = corrente(v, bola(1, 8), { cor: '#ffe14a', luz: .6, relevo: 0, contorno: .8, borda: '#fffbd0' }, 36, .075, (i, u) => { const a = i * 2.4; return v3(3 + (i * .618 % 1) * 6 + cos(a) * u * .5, mistura(.2, -2.2, u), -.2 + (i * .37 % 1) * 1.7); }, .08), po = poeira(v, 90, '#d8ffff', .03), rocha = v.multidao(['#2f8a96', '#3fa3a0'], 24, 12, 24, .2);
  v.ponto('gas', () => v3(5.6, 1.2, .3)); v.ponto('acido', () => v3(8.3, -.35, .6)); v.ponto('coral', () => v3(4.2, -1.15, .8));
  return t => { po(t); rocha(t); gas(t); const c = ciclo(t, .055, .62), k = trecho(c, .2, .62) * (1 - trecho(c, .93, 1)); perde.value = k; H(t, trecho(c, .08, .3) * (1 - trecho(c, .93, 1))); C.forEach((g, i) => { g.traverse(o => { if ((o as THREE.Mesh).isMesh) unis(o).some.value = k * .36; }); g.rotation.y = (D[i][3] ?? 0) + sin(t * .1 + i) * .01; }); const a = t * .22; peixe.position.set(5.9 + cos(a) * 2.6, -.1 + sin(t * .4) * .25, .2 + sin(a) * 1.4); peixe.rotation.y = -a + PI; };
};

export const cicloDoCarbono: Mergulho = {
  id: 'bio-ecologia-ciclo-carbono', materia: 'biologia', nome: 'Por onde anda o carbono', orgaos: ['arvore', 'capivara', 'capim-seco', 'toco', 'folhas-secas', 'orelha-de-pau', 'chamines', 'galpao', 'arvore-seca', 'coral', 'peixe'],
  atos: [
    { trilho: 'Ida e volta', quando: 'A cada dia de sol', onde: 'No ar em volta de uma árvore', titulo: ['O gás vira', 'comida.'], tom: 'campo', lugar: troca, dura: 14,
      texto: 'O gás carbônico do ar entra na folha. A fotossíntese pega esse carbono e monta açúcar, que vira tronco, folha e raiz. A capivara come a planta e fica com o carbono. Quando ela, a árvore e qualquer ser vivo respiram, parte dele volta ao ar como CO₂.',
      gancho: 'E o carbono de quem morreu?', planos: vista(17, 13.8, 12, [5, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'Fotossíntese', em: 'copa', d: 5.6, nota: 'Tira CO₂ do ar e prende o carbono em matéria orgânica.' }, { t: 'Respiração', em: 'bicho', d: 5, nota: 'Devolve CO₂ ao ar. A planta também respira, de dia e de noite.' }, { t: 'Açúcar', em: 'acucar', d: 5, nota: 'O carbono do ar, agora sólido. É dele que a árvore faz a madeira.' }] },
    { trilho: 'Decomposição', quando: 'Nos meses seguintes', onde: 'No chão da mata', titulo: ['Alguém come', 'o que caiu.'], tom: 'mata', lugar: decompoe, dura: 13,
      texto: 'Folhas, galhos e bichos mortos ainda estão cheios de carbono. Fungos e bactérias se alimentam deles e respiram, e o CO₂ volta para o ar. Sem os decompositores, o carbono ficaria preso nos restos. Foi o que aconteceu com muitas florestas soterradas no Carbonífero.',
      gancho: 'Onde essas florestas foram parar?', planos: vista(16, 12.6, 10.8, [5, -1.1, 0]), retrato: .78,
      rotulos: [{ t: 'Folhas caídas', em: 'folha', d: 4.4, nota: 'A serapilheira: carbono e nutrientes esperando alguém que os use.' }, { t: 'Fungo', em: 'fungo', d: 4.6, nota: 'Digere a madeira por fora, com enzimas, e absorve o que soltou.' }, { t: 'CO₂ de volta', em: 'gas', d: 4.8, nota: 'Vem da respiração dos decompositores, não da folha que evapora.' }] },
    { trilho: 'Estoques', quando: 'Do ar à rocha', onde: 'Num corte do terreno', titulo: ['Quase tudo está', 'debaixo do pé.'], tom: 'campo', lugar: estoques, dura: 14,
      texto: 'O ar guarda a menor parte do carbono, mas é a que muda mais depressa. O solo guarda mais que o ar e as plantas juntos. O maior estoque é a rocha: calcário, carvão e petróleo. Essa parte fica fora do ciclo rápido por milhões de anos, a não ser que alguém a desenterre.',
      gancho: 'E quando alguém desenterra?', planos: vista(17, 13.6, 11.6, [5, -.8, 0]), retrato: .8,
      rotulos: [{ t: 'Ar', em: 'ar', d: 5, nota: 'CO₂ e metano. Pequeno e rápido: responde logo ao que se queima ou se planta.' }, { t: 'Seres vivos', em: 'vivo', d: 4.8, nota: 'A biomassa. Guarda carbono enquanto a floresta está de pé.' }, { t: 'Solo', em: 'solo', d: 4.4, nota: 'Restos em decomposição lenta. Turfa e solo congelado guardam muito.' }, { t: 'Carvão', em: 'rocha', d: 4.6, nota: 'Florestas do Carbonífero, soterradas há cerca de 300 milhões de anos.' }] },
    { trilho: 'Fósseis', quando: 'Desde a Revolução Industrial', onde: 'Sobre uma mina de carvão', titulo: ['Trezentos milhões', 'de anos em um dia.'], tom: 'bancada', lugar: chamines, dura: 13,
      texto: 'Queimar carvão, petróleo e gás devolve ao ar um carbono que estava fora do ciclo rápido. A fotossíntese não acompanha esse ritmo. A fabricação de cimento soma mais CO₂, porque aquece calcário, e o gado solta metano, outro gás de efeito estufa.',
      gancho: 'E derrubar a floresta?', planos: vista(17.5, 14.2, 12.4, [5, -.8, 0]), retrato: .78,
      rotulos: [{ t: 'Carvão', em: 'carvao', d: 4.8, nota: 'Carbono guardado por plantas antigas. Não renovável na escala humana.' }, { t: 'Combustão', em: 'queima', d: 5.2, nota: 'Carbono mais oxigênio: libera a energia e forma CO₂.' }, { t: 'CO₂ novo no ar', em: 'gas', d: 5.6, nota: 'Novo para o ciclo rápido: antes de queimar, estava na rocha.' }] },
    { trilho: 'Queimada', quando: 'Num dia de seca', onde: 'Na mata em chamas', titulo: ['Perde', 'duas vezes.'], tom: 'tempestade', lugar: queimada, dura: 16,
      texto: 'O fogo devolve ao ar, em horas, o carbono que as árvores juntaram em décadas. E depois não sobra copa para absorver o que continua saindo das outras fontes. A queimada soma emissão e tira absorção. Por isso manter floresta em pé vale mais do que replantar depois.',
      gancho: 'Dá para medir isso no ar?', planos: vista(17.5, 14.2, 12.2, [5, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'Carbono da madeira', em: 'biomassa', d: 5.6, nota: 'Cerca de metade da massa seca de uma árvore é carbono.' }, { t: 'CO₂ liberado', em: 'gas', d: 5.4, nota: 'A primeira perda: o estoque vai para o ar de uma vez.' }, { t: 'Sem fotossíntese', em: 'chao', d: 4.8, nota: 'A segunda perda: aqui não há mais quem retire CO₂ do ar.' }],
      previsao: { pergunta: 'Por que a queimada conta em dobro?', opcoes: ['Emite e deixa de absorver', 'Emite CO₂ e consome água'], certa: 0, porque: 'Libera o carbono da biomassa e elimina a absorção que aquela mata faria pela fotossíntese.' } },
    { trilho: 'Medida', quando: 'De 1958 até hoje', onde: 'No observatório de Mauna Loa', titulo: ['A curva sobe', 'respirando.'], tom: 'nervo', lugar: keeling, dura: 14,
      texto: 'Charles Keeling começou a medir o CO₂ no alto de um vulcão do Havaí em 1958. A linha faz uma serrinha por ano: cai no verão do hemisfério norte, quando as plantas crescem, e sobe no inverno. Mas a linha inteira não para de subir. Antes das fábricas eram cerca de 280 ppm, e hoje são mais de 420.',
      gancho: 'E o que vai parar no mar?', planos: vista(17, 13.8, 12, [5, -.9, 0]), retrato: .8,
      rotulos: [{ t: '1958: 315 ppm', em: 'comeco', d: 5, nota: 'ppm é parte por milhão: 315 moléculas de CO₂ em cada milhão do ar.' }, { t: 'Uma serrinha por ano', em: 'serra', d: 4.6, nota: 'O norte tem mais terra e mais vegetação, por isso é o verão dele que manda.' }, { t: 'Hoje: mais de 420', em: 'hoje', d: 5, nota: 'Aumento de cerca de 50% sobre o valor pré-industrial.' }, { t: 'Antes das fábricas: 280', em: 'antes', d: 4.8, nota: 'Valor medido em bolhas de ar antigo presas no gelo da Antártida.' }] },
    { trilho: 'Oceano', quando: 'Ao mesmo tempo', onde: 'Num recife de coral', titulo: ['O mar também', 'paga a conta.'], tom: 'agua', lugar: oceano, dura: 15,
      texto: 'Parte do CO₂ se dissolve no mar e forma ácido carbônico. O pH baixa, e sobra menos carbonato para corais e moluscos montarem o esqueleto de calcário. O efeito estufa é natural; o problema é o excesso.',
      gancho: '', planos: vista(17, 13.8, 11.8, [5, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'CO₂ dissolvido', em: 'gas', d: 5, nota: 'O oceano absorve cerca de um quarto do que emitimos. Isso tem um preço.' }, { t: 'Mais ácido', em: 'acido', d: 4.6, nota: 'CO₂ e água formam ácido carbônico, que solta H⁺. Mais H⁺, menor o pH.' }, { t: 'Coral', em: 'coral', d: 4.8, nota: 'O esqueleto é carbonato de cálcio. Com menos carbonato, cresce mal.' }],
      previsao: { pergunta: 'O CO₂ dissolvido faz o pH do mar:', opcoes: ['Baixar', 'Subir'], certa: 0, porque: 'Forma ácido carbônico, que libera H⁺. Quanto mais H⁺, menor o pH.' } },
  ],
  fecho: 'A fotossíntese prende carbono e a respiração devolve. Queimar fóssil e floresta põe no ar mais do que volta.',
};
