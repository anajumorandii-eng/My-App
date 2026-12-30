import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3, type Vivo } from '../vivo';
import { bolinhas } from '../pecasMembrana';
import { bola } from '../pecasCelula';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { AZUL_N, bosque, bruma, capinzal, chuva, corrente, espalha, molecula, novelo, nuvem3, O2, VERMELHO_O } from '../pecasEcologia';

const { sin, cos, PI } = Math, Y = -2.9, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;
const ENXOFRE = '#ffd23c', SO2 = molecula(ENXOFRE, .13, VERMELHO_O, .1, [[.14, .07, 0], [-.14, .07, 0]]), O3 = { g: bolinhas([[0, .05, 0, .1], [.14, -.04, 0, .1], [-.14, -.04, 0, .1]]), o: { ...O2.o, cor: '#ff7a3a' } }, CO = molecula('#3c4150', .11, VERMELHO_O, .1, [[.15, 0, 0]]);
const FULIGEM = { cor: '#2a2522', mancha: '#0e0c0b', manchas: .6, relevo: .9, grao: 2.4, contorno: .5, borda: '#c8a888', lustro: .15 }, ASFALTO = ['#3a3836', '#242220'] as const;

/** A mesma avenida em três ares: prédios ao fundo, uma fábrica e os carros na frente. */
function cidade(v: Vivo, carros: number, fabrica = true) {
  chao(v, Y, ...ASFALTO); const C = criatura(v, 'cidade', 27, { em: [6, 0, -13], gira: [0, .5, 0] }, { relevo: 0, contorno: .12, lustro: .1 }); encosta(C, Y - .15);
  const faixa = new THREE.BoxGeometry(1.1, .02, .1); v.muitas(faixa, { cor: '#e8e2d2', relevo: .2, grao: 3, contorno: 0 }, 12, (i, o) => { o.position.set(-3 + i * 1.7, Y + .02, .35); });
  const A = Array.from({ length: carros }, (_, i) => { const g = criatura(v, 'carro', 2.5, { gira: [0, (i % 2 ? -1 : 1) * PI / 2, 0] }, { relevo: .03, contorno: .35, lustro: .8, ...(i ? { cor: ['#b8c4d0', '#8a9ab8', '#d8c8a0'][i % 3], pinta: `cor = mix(cor, vec3(${['.55, .62, .7', '.22, .34, .55', '.75, .66, .45'][i % 3]}) * (.4 + 1.4 * dot(cor, vec3(.4))), smoothstep(.04, .16, cor.r - cor.g));` } : {}) }); encosta(g, Y); return { g, x0: i * 13 / carros, ida: i % 2 ? -1 : 1 }; });
  let boca: readonly [number, number, number] | undefined; if (fabrica) { const F = criatura(v, 'chamines', 5.6, { em: [7.4, 0, -4.6], gira: [0, .35, 0] }, { relevo: .1, grao: 3, contorno: .25, lustro: .2 }), alto = encosta(F, Y); boca = [7.4, Y + alto, -4.6]; }
  const anda = (t: number) => A.forEach(({ g, x0, ida }) => { g.position.x = -2.5 + (((x0 + ida * (t - 21) * .8 + 6) % 14) + 14) % 14; g.position.z = ida > 0 ? 1.25 : -.75; }); anda(21); return { anda, A, boca };
}

const fontes: Lugar = v => {
  const { anda, A, boca } = cidade(v, 4), [x, y, z] = boca!, F = novelo(v, [[x - 1, y - .1, z], [x, y, z], [x + 1, y - .1, z]], 34, '#8a837c', { sobe: 5.5, incha: 1.15, vento: 3.4, denso: .42 }), sobe = (i: number, u: number) => v3(1.5 + (i * .618 % 1) * 8 + 2.6 * u * u + .2 * sin(u * 7 + i), Y + .5 + 5.4 * u, .5 - (i * .37 % 1) * 3), g = corrente(v, CO.g, CO.o, 16, 1, sobe, .1), s = corrente(v, SO2.g, SO2.o, 14, 1, (i, u) => sobe(i + 16, u), .1), p = corrente(v, new THREE.IcosahedronGeometry(1, 2), FULIGEM, 46, .06, (i, u) => sobe(i + 30, u), .1), po = poeira(v, 30, '#fff0d0', .02);
  v.ponto('carro', () => v3(A[0].g.position.x, Y + .95, 1.25)); v.ponto('fabrica', () => v3(x, y - .3, z)); v.ponto('sobe', () => v3(5.4, .5, .4)); return t => { po(t); anda(t); F.passo(t); g(t); s(t); p(t); };
};

const inversao: Lugar = v => {
  const T = .15, { anda, boca } = cidade(v, 5), [x, y, z] = boca!, F = novelo(v, [[x - .9, y - .1, z], [x + .5, y, z]], 30, '#857a6c', { sobe: Math.max(.6, T - y + .5), incha: 1.5, vento: 1.2, denso: .4 }), presa = (i: number, u: number) => { const a = trecho(u, 0, .45), b = trecho(u, .4, 1), l = i % 2 ? 1 : -1; return v3(1.6 + (i * .618 % 1) * 7.6 + l * b * 1.8, mistura(Y + .5, T - .3 - .25 * (i * .37 % 1), a) - .4 * b * b, .9 - (i * .37 % 1) * 3); };
  bruma(v, Y, T, '#a0805c', .62); bruma(v, T - .1, T + 2.1, '#ff9a4a', .3, [-8, -3]);
  const g = corrente(v, CO.g, CO.o, 26, 1, presa, .07), s = corrente(v, SO2.g, SO2.o, 22, 1, (i, u) => presa(i + 26, u), .07), p = corrente(v, new THREE.IcosahedronGeometry(1, 2), FULIGEM, 130, .055, (i, u) => presa(i + 48, u), .07), po = poeira(v, 30, '#ffe0b0', .02);
  v.ponto('quente', () => v3(4.8, T + .75, 0)); v.ponto('fria', () => v3(6.6, -1.5, .6)); v.ponto('tampa', () => v3(3.6, T - .3, .5)); return t => { po(t); anda(t); F.passo(t); g(t); s(t); p(t); };
};

/** NO₂ perde um oxigênio para a luz, e ele se junta ao O₂: nasce o ozônio. Cada trio está num momento. */
const secundario: Lugar = v => {
  const po = poeira(v, 90, '#ffe0a0', .03), K = 13, B = Array.from({ length: K }, (_, i) => i < 3 ? { c: [v3(3.5, .45, .2), v3(5.7, -.75, .7), v3(4, -2.1, .1)][i], k: .88, f: [.12, .5, .92][i] } : { c: v3(v.entre(-1, 11), v.entre(-3.4, 2.6), v.entre(-6, -2)), k: .8, f: v.sorte() }), at = bola(1, 28), q = new THREE.Object3D(), n = v.muitas(at, { cor: AZUL_N, relevo: .08, grao: 2, contorno: .9, borda: '#c6d6ff', lustro: .8, luz: .2 }, K, () => {}), ox = v.muitas(at, { cor: VERMELHO_O, relevo: .08, grao: 2, contorno: .9, borda: '#ffd0c4', lustro: .8, luz: .2 }, K * 4, () => {});
  const L = B.slice(0, 3).map(() => v.malha(new THREE.CylinderGeometry(.03, .03, 1, 10), { cor: '#c8a0ff', luz: 1.2, opaco: .8, soma: true, relevo: 0, contorno: 0 })), poe = (m: THREE.InstancedMesh, i: number, p: THREE.Vector3, r: number) => { q.position.copy(p); q.scale.setScalar(r); q.updateMatrix(); m.setMatrixAt(i, q.matrix); };
  const uv = corrente(v, new THREE.CapsuleGeometry(.02, .5, 3, 6), { cor: '#c8a0ff', luz: 1, opaco: .8, relevo: 0, contorno: 0 }, 20, 1, (i, u) => v3(1 + (i * .618 % 1) * 10 - 1.4 * u, mistura(3, -3.6, u), -2.5 - (i * .37 % 1) * 3), .12);
  v.ponto('no2', () => v3(3.5, .85, .4)); v.ponto('solto', () => v3(5.8, -.4, 1)); v.ponto('o3', () => v3(5.1, -2, .5));
  return t => { po(t); uv(t); B.forEach(({ c, k, f }, i) => { const u = ciclo(t, .05, f), sai = trecho(u, .22, .62), some = Math.min(trecho(u, 0, .05), 1 - trecho(u, .97, 1)), R = .4 * k * some, w = t * .15 + i, no = v3(c.x - .55 * k * sai, c.y, c.z), o2 = v3(c.x + (2.3 - .85 * sai) * k, c.y - .1, c.z), a = v3(.5 * k, .27 * k, .05 * sin(w)), b = v3(-.5 * k, .27 * k, .05 * cos(w)); poe(n, i, no, R * 1.08); poe(ox, i * 4, v3().addVectors(no, b), R); const de = v3().addVectors(no, a), ate = v3(o2.x - .24 * k, o2.y + .5 * k, o2.z); poe(ox, i * 4 + 1, de.lerp(ate, sai).add(v3(0, .5 * k * sin(PI * sai), 0)), R); poe(ox, i * 4 + 2, v3(o2.x - (.33 + .12 * sai) * k + .2 * k * sai, o2.y - .12 * k * sai, o2.z), R); poe(ox, i * 4 + 3, v3(o2.x + (.33 + .02 * sai) * k, o2.y + .05 * k * sai, o2.z), R); if (i < 3) { const raio = trecho(u, .06, .2) * (1 - trecho(u, .24, .36)), h = 3; L[i].position.set(no.x + .9, no.y + h / 2 + .5, no.z); L[i].rotation.z = -.5; L[i].scale.set(1, h * Math.max(.001, raio), 1); L[i].visible = raio > .01; } }); n.instanceMatrix.needsUpdate = ox.instanceMatrix.needsUpdate = true; };
};

const enderecos: Lugar = v => {
  const { anda } = cidade(v, 3, false), H = .3; bruma(v, Y, -1.15, '#a8764a', .5); bruma(v, H - .5, H + .75, '#6ab8ff', .42, [-7, -4, -1.5]);
  const parado = (n: number, y: () => number, k: number) => { const P = Array.from({ length: n }, () => v3(v.entre(0, 11.5), y(), v.entre(-4, 1))), q = new THREE.Object3D(), m = v.muitas(O3.g, O3.o, n, () => {}); return (t: number) => { P.forEach((p, i) => { q.position.set(p.x + .1 * sin(t * .4 + i), p.y + .08 * cos(t * .5 + i * 2), p.z); q.rotation.set(t * .3 + i, i * 2, t * .2); q.scale.setScalar(k); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.instanceMatrix.needsUpdate = true; }; };
  const cima = parado(120, () => H + v.entre(-.35, .55), .75), baixo = parado(34, () => v.entre(Y + .4, -1.4), .85), raio = new THREE.CapsuleGeometry(.025, .7, 3, 6), RX = { cor: '#c890ff', luz: 1.1, opaco: .85, relevo: 0, contorno: 0 }, para = corrente(v, raio, RX, 46, 1, (i, u) => v3(.8 + (i * .618 % 1) * 10.5, mistura(4, H + .1, u), 1 - (i * .37 % 1) * 4), .16), passa = corrente(v, raio, RX, 5, .8, (i, u) => v3(2.4 + i * 1.8, mistura(H, Y + .4, u), .5 - i * .5), .12), po = poeira(v, 60, '#dce8ff', .02);
  v.ponto('uv', () => v3(4.6, 1.5, .4)); v.ponto('bom', () => v3(6.4, H, .8)); v.ponto('mau', () => v3(5.6, -1.75, .8)); return t => { po(t); anda(t); cima(t); baixo(t); para(t); passa(t); };
};

const acida: Lugar = v => {
  chao(v, Y, '#6a5a3e', '#3c3222'); const seca = bosque(v, 'arvore-seca', 5.2, [[2.6, -2.2, 1, 0], [4.5, -1.1, .92, 1.8], [6.7, -2, 1.05, 3.4], [8.8, -1.2, .95, 5], [3.6, -4.4, 1, 2.4], [5.8, -5, 1.1, .9], [8, -4.8, 1, 4.2], [10.6, -3.6, 1.05, 1.2]], Y, {}, .06), viva = bosque(v, 'arvore', 4.4, [[1, -7, 1, 0], [4.6, -8, 1.1, 2], [9.4, -7.4, 1, 1], [12, -8, 1.1, 3]], Y, { cor: '#b89a50' }, .09), C = capinzal(v, espalha(v, 90, [-1, 12], [-6, 2], .5, [.6, 1.1]), Y, 1.4, ['#c8b070', '#a89458', '#9aa060']);
  const N = nuvem3(v, [[2.4, 1.75, -2, 1.4], [5.4, 1.95, -2.4, 1.7], [8.6, 1.75, -2, 1.5], [11.6, 1.95, -3, 1.5]], 22), c = chuva(v, 420, [0, 12], [-5, 2], 2.2, () => Y), entra = corrente(v, SO2.g, SO2.o, 22, 1.25, (i, u) => v3(1.5 + (i * .618 % 1) * 8 + .3 * sin(i), mistura(-.6, 1.4, u), .9 - (i * .37 % 1) * 2), .1), po = poeira(v, 40, '#e8e0c0', .02); N.cheia.value = .85;
  v.ponto('sobe', () => v3(5.4, .5, .6)); v.ponto('chuva', () => v3(7.4, -.8, .8)); v.ponto('solo', () => v3(4.6, Y + .15, .8)); return t => { po(t); seca.passo(t); viva.passo(t); C.passo(t); N.passo(t); c.passo(t); entra(t); };
};

const corpo: Lugar = v => {
  criatura(v, 'alveolos', 7.4, { em: [6.4, .7, -2.6], gira: [.1, -.5, 0] }, { relevo: .2, grao: 1.2, contorno: .7, borda: '#ffc8b0', lustro: .5 }); criatura(v, 'alveolos', 9, { em: [.5, 2.2, -10], gira: [.3, 2, .3] }, { relevo: .2, grao: 1.2, contorno: .5 });
  const rota = (u: number) => v3(-1.5 + 14 * u, -2.15 + .55 * sin(u * 5 + .6), 1 + .35 * sin(u * 9)), vaso = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => rota(i / 23))), 160, .78, 36); v.casca(vaso, { cor: '#ff8a7a', opaco: .1, relevo: .2, grao: .8, contorno: 1, borda: '#ffd8c8', afina: 2.4 });
  const N = 11, h = v.muitas(discoBiconcavo(.6), { ...HEMACIA, mole: 0 }, N, () => {}), co = v.muitas(CO.g, CO.o, N * 5, () => {}), q = new THREE.Object3D(), k = new THREE.Object3D(), presos = Array.from({ length: 5 }, (_, j) => { const a = j * 1.257; return v3(cos(a) * .42, .2, sin(a) * .42); });
  const po = poeira(v, 60, '#ffd8c0', .02), P = Array.from({ length: 90 }, () => ({ d: v.naEsfera(v.entre(1.9, 2.5)), u: v.sorte() })), f = v.muitas(new THREE.IcosahedronGeometry(1, 2), { ...FULIGEM, luz: .05 }, 90, () => {}), livre = corrente(v, CO.g, CO.o, 16, 1.5, (i, u) => v3(2.6 + (i * .618 % 1) * 7, mistura(.4, -1.8, u), 1.6 - .4 * u + .2 * sin(i)), .1);
  v.ponto('pm', () => v3(5.6, 1.3, .1)); v.ponto('co', () => v3(4.1, -1.05, 1.4)); v.ponto('hem', () => v3(7.4, -2.1, 1.7));
  return t => { po(t); livre(t); P.forEach(({ d, u }, i) => { q.position.set(6.2 + d.x * 1.1, .7 + d.y, -2 + Math.abs(d.z)); q.position.x += .05 * sin(t * .5 + i); q.scale.setScalar(.05 + .07 * u); q.rotation.set(i, i * 2, 0); q.updateMatrix(); f.setMatrixAt(i, q.matrix); }); f.instanceMatrix.needsUpdate = true; for (let i = 0; i < N; i++) { const u = (i / N + (t - 21) * .012 + 10) % 1; q.position.copy(rota(u)); q.scale.setScalar(1); q.rotation.set(1.05 + .4 * sin(t * .3 + i * 2), i * 1.3, .5 * sin(i * 3 + t * .2)); q.updateMatrix(); h.setMatrixAt(i, q.matrix); presos.forEach((p, j) => { k.position.copy(p).applyMatrix4(q.matrix); k.rotation.set(i + j, j, 0); k.scale.setScalar(j < (i * 7) % 6 ? 1.1 : .0001); k.updateMatrix(); co.setMatrixAt(i * 5 + j, k.matrix); }); } h.instanceMatrix.needsUpdate = co.instanceMatrix.needsUpdate = true; };
};

const limpa: Lugar = v => {
  const { anda } = cidade(v, 2), M = bosque(v, 'arvore', 3.4, [[1.4, -2.6, 1, 0], [3.4, -2.4, .95, 2], [5.4, -2.7, 1, 4], [9.8, -2.5, 1, 1], [11.6, -2.7, 1, 3]], Y, {}, .09), S = bosque(v, 'samambaia', .9, espalha(v, 26, [0, 12], [-2.6, -1.7], .3, [.7, 1.1]), Y, { contorno: .3 }), F = novelo(v, [[7.4, -.4, -4.6]], 12, '#f4f6f8', { sobe: 1.7, incha: .5, vento: 1.4, denso: .22 }), N = nuvem3(v, [[2.6, 2.3, -9, 1.2], [9, 2.7, -10, 1.5]], 18), po = poeira(v, 30, '#fff4d8', .02);
  v.ponto('filtro', () => v3(7.4, -.8, -4.6)); v.ponto('menos', () => v3(4.8, Y + .8, 1.25)); v.ponto('verde', () => v3(3.6, -.4, -2.3)); return t => { po(t); anda(t); M.passo(t); S.passo(t); F.passo(t); N.passo(t); };
};

export const poluicaoDoAr: Mergulho = {
  id: 'bio-ecologia-poluicao-ar', materia: 'biologia', nome: 'A tampa sobre a cidade', orgaos: ['cidade', 'carro', 'chamines', 'arvore', 'arvore-seca', 'capim-seco', 'alveolos', 'samambaia'],
  atos: [
    { trilho: 'Fontes', quando: 'Num dia comum', onde: 'Na avenida', titulo: ['Tudo que queima', 'solta alguma coisa.'], tom: 'campo', lugar: fontes, dura: 13,
      texto: 'Motores e chaminés queimam combustível e soltam monóxido de carbono, dióxido de enxofre, óxidos de nitrogênio e fuligem. São os poluentes primários: saem prontos da fonte. Num dia de sol, o chão aquece o ar, o ar quente sobe e leva essa mistura para longe.',
      gancho: 'E se o ar não subir?', planos: vista(17, 13.8, 11.8, [5, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'Escapamento', em: 'carro', d: 4.6, nota: 'A combustão incompleta gera CO, aqui em cinza e vermelho, e fuligem.' }, { t: 'Chaminé', em: 'fabrica', d: 6, nota: 'Carvão e óleo com enxofre soltam SO₂, com o átomo amarelo no meio.' }, { t: 'Ar quente subindo', em: 'sobe', d: 5, nota: 'É a convecção. Ela mistura o ar e dilui os poluentes.' }] },
    { trilho: 'Inversão térmica', quando: 'Manhã fria, sem vento', onde: 'Na mesma avenida', titulo: ['O ar quente', 'virou tampa.'], tom: 'tempestade', lugar: inversao, dura: 14,
      texto: 'O chão esfriou de noite e esfriou o ar junto dele. Ficou ar frio embaixo e ar quente em cima. O frio é mais denso e não sobe: a convecção para. Os carros soltam o mesmo de ontem, só que tudo se acumula perto do chão. A inversão não produz poluente, ela impede que ele saia.',
      gancho: 'E o que o Sol faz com esse ar?', planos: vista(17, 13.8, 11.8, [5, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'Camada de ar quente', em: 'quente', d: 5, nota: 'No dia normal, a temperatura cai conforme se sobe. Aqui inverteu.' }, { t: 'Limite da mistura', em: 'tampa', d: 4.8, nota: 'Quanto mais baixa a tampa, menos ar para diluir a mesma emissão.' }, { t: 'Ar frio parado', em: 'fria', d: 4.6, nota: 'É onde as pessoas respiram, e onde a concentração sobe.' }],
      previsao: { pergunta: 'O que a inversão térmica aumenta?', opcoes: ['A concentração de poluentes', 'A emissão de poluentes'], certa: 0, porque: 'A emissão continua igual. Muda o volume de ar disponível para diluir o que foi emitido.' } },
    { trilho: 'Secundários', quando: 'Ao meio-dia', onde: 'Entre as moléculas do ar', titulo: ['O Sol monta', 'outro poluente.'], tom: 'bancada', lugar: secundario, dura: 14,
      texto: 'A luz ultravioleta quebra o dióxido de nitrogênio e solta um átomo de oxigênio. Esse átomo se junta a um O₂ e forma O₃, o ozônio. Nenhum escapamento solta ozônio: ele nasce no ar, por isso é um poluente secundário. Irrita os olhos e as vias respiratórias.',
      gancho: 'O ozônio não protege a gente?', planos: vista(14.5, 11.6, 9.8, [5, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'NO₂ e luz', em: 'no2', d: 3.8, nota: 'Azul é nitrogênio, vermelho é oxigênio. O raio lilás é o ultravioleta.' }, { t: 'Oxigênio solto', em: 'solto', d: 3.6, nota: 'Um átomo sozinho reage quase na hora com o O₂ que estiver perto.' }, { t: 'Ozônio pronto', em: 'o3', d: 3.6, nota: 'Três oxigênios. O pico costuma ser no começo da tarde, com sol forte.' }] },
    { trilho: 'Dois ozônios', quando: 'Ao mesmo tempo', onde: 'Da rua até 25 km de altura', titulo: ['A mesma molécula,', 'dois endereços.'], tom: 'profundo', lugar: enderecos, dura: 14,
      texto: 'Na estratosfera, o ozônio absorve a maior parte do ultravioleta e protege a vida. Perto do chão, na troposfera, a mesma molécula fere o pulmão e as folhas. Os CFCs destruíam a camada de cima, e o Protocolo de Montreal, de 1987, fez cortar esses gases.',
      gancho: 'E o que sobe com a fumaça?', planos: vista(17, 14, 12.2, [5, -.7, 0]), retrato: .76,
      rotulos: [{ t: 'Ultravioleta', em: 'uv', d: 5, nota: 'Danifica o DNA. Quase todo o UV-B é barrado antes de chegar aqui.' }, { t: 'Ozônio que protege', em: 'bom', d: 5, nota: 'Estratosfera, entre 15 e 35 km. A altura está encurtada nesta cena.' }, { t: 'Ozônio que fere', em: 'mau', d: 4.8, nota: 'Troposfera, o ar que se respira. Oxida os tecidos.' }],
      previsao: { pergunta: 'Mais ozônio na rua conserta a camada?', opcoes: ['Não, ele fica embaixo', 'Sim, ele sobe'], certa: 0, porque: 'O ozônio da rua reage e se desfaz antes de chegar à estratosfera. São dois problemas separados.' } },
    { trilho: 'Chuva ácida', quando: 'Dias depois', onde: 'A centenas de quilômetros', titulo: ['A fumaça', 'volta como ácido.'], tom: 'campo', lugar: acida, dura: 13,
      texto: 'Na nuvem, SO₂ e óxidos de nitrogênio reagem com água e oxigênio e viram ácido sulfúrico e ácido nítrico. Toda chuva já é um pouco ácida, com pH perto de 5,6, por causa do CO₂. A chuva ácida fica abaixo disso, lava nutrientes do solo e corrói mármore e metal.',
      gancho: 'E dentro do corpo?', planos: vista(17, 13.8, 11.8, [5, -.7, 0]), retrato: .78,
      rotulos: [{ t: 'SO₂ entrando na nuvem', em: 'sobe', d: 4.8, nota: 'O vento leva o gás: a chuva pode cair em outro estado ou país.' }, { t: 'pH abaixo de 5,6', em: 'chuva', d: 4.8, nota: 'Cada ponto a menos no pH é dez vezes mais ácido.' }, { t: 'Solo empobrecido', em: 'solo', d: 4.4, nota: 'O ácido leva cálcio e magnésio e solta alumínio, tóxico para as raízes.' }] },
    { trilho: 'No corpo', quando: 'A cada inspiração', onde: 'Num alvéolo do pulmão', titulo: ['O carona', 'que não desce.'], tom: 'torax', lugar: corpo, dura: 14,
      texto: 'A poeira mais fina, menor que 2,5 micrômetros, passa pelos cílios e chega ao alvéolo, onde inflama o tecido. O CO faz outra coisa: entra no sangue e se prende à hemoglobina com força mais de 200 vezes maior que a do O₂. O sangue circula, mas leva menos oxigênio.',
      gancho: 'Dá para cortar isso onde?', planos: vista(15.5, 12.4, 10.4, [5, -.5, 0]), retrato: .78,
      rotulos: [{ t: 'Material particulado', em: 'pm', d: 4, nota: 'Fuligem fina no alvéolo. Piora asma e aumenta o risco de infarto.' }, { t: 'Monóxido de carbono', em: 'co', d: 4, nota: 'Sem cor e sem cheiro. Por isso carro ligado em garagem fechada mata.' }, { t: 'Hemácia ocupada', em: 'hem', d: 3.8, nota: 'A ligação forma carboxiemoglobina: o lugar do O₂ está tomado.' }] },
    { trilho: 'Na fonte', quando: 'Com menos fumaça', onde: 'A mesma avenida', titulo: ['O ar não se varre.', 'Se deixa de sujar.'], tom: 'campo', lugar: limpa, dura: 13,
      texto: 'O tempo ninguém controla, mas a emissão sim. Transporte coletivo, filtro na chaminé, catalisador e combustível com pouco enxofre cortam na fonte. Assim, até no dia de inversão há menos para acumular.',
      gancho: '', planos: vista(17, 13.8, 11.8, [5, -.9, 0]), retrato: .78,
      rotulos: [{ t: 'Filtro na chaminé', em: 'filtro', d: 6, nota: 'Lavadores de gases seguram o SO₂. O que sai é quase só vapor.' }, { t: 'Menos carros', em: 'menos', d: 4.6, nota: 'É a lógica do rodízio nos meses secos e frios.' }, { t: 'Árvores na rua', em: 'verde', d: 4.8, nota: 'Ajudam a reter poeira, mas não substituem o corte da emissão.' }],
      previsao: { pergunta: 'Num dia de inversão, o rodízio ajuda?', opcoes: ['Sim, entra menos poluente', 'Não, a tampa continua lá'], certa: 0, porque: 'A tampa continua, mas a concentração depende também de quanto é emitido embaixo dela.' } },
  ],
  fecho: 'A fonte emite, o tempo dispersa ou prende, e o Sol transforma. A inversão térmica só tampa o que já foi solto.',
};
