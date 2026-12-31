import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { criatura, encosta, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { campo, corpo, deCima, placar, RES, roda, VEL, vetor } from '../pecasMecanica';
import { PESO } from '../pecasForca';
import { astro, cometa, elipse, estrelas, solAceso } from '../pecasOrbita';

const { sin, cos, PI, min, floor } = Math, Y = -2.75;

/** A maçã cai porque a Terra a puxa. A Terra é puxada de volta com a mesma força. */
const maca: Lugar = v => {
  const C = campo(v, Y, 11), T = v.grupoVazio({ em: [4.9, 0, -.7] }); encosta(criatura(v, 'arvore', 4.4, { pai: T }, { contorno: .2, relevo: .03 }), Y); const M = corpo(v, 'maca', .62), P = vetor(v, PESO, .055), R = vetor(v, PESO, .055); let y = -1; v.ponto('m', () => v3(6.55, y + .1, .3)); v.ponto('t', () => v3(7.35, Y + .25, .5)); return t => { C.passo(t); const s = (t + 1.0) % 4, u = min(1, max0(s - .6) / 1.1); y = -.75 - (Y * -1 - .75) * u * u; M.position.set(6.4, y, .3); P(v3(6.4, y + .02, .62), v3(0, u < 1 ? -.62 : 0, 0)); R(v3(7.35, Y + .06, .5), v3(0, u < 1 ? .62 : 0, 0)); };
};
const max0 = (x: number) => Math.max(0, x);
/** A Lua também cai: sem a força, iria pela reta. */
const lua: Lugar = v => {
  const po = estrelas(v), O = v3(5.9, -1.35, 0), R = 1.42, T = astro(v, 'terra', 1.15, [O.x, O.y, 0], {}, .3), L = astro(v, 'lua', .42, [0, 0, 0], { borda: '#ffffff' }); roda(v, R, [O.x, O.y, 0], '#bcd4ff', .009, false); const F = vetor(v, PESO, .045), V = vetor(v, VEL, .045), l = pontilhado(v, 1, 14, .02, { cor: '#ffffff' }), p = v3(), d = v3(); v.ponto('lua', () => p.clone().add(v3(-.1, .2, 0))); v.ponto('reta', () => p.clone().addScaledVector(d, 1.35)); v.ponto('f', () => p.clone().lerp(O, .42));
  return t => { po(t); const w = .9 - t * .22 + 21 * .22; p.set(O.x + cos(w) * R, O.y + sin(w) * R, 0); d.set(sin(w), -cos(w), 0); L.parent!.position.copy(p); L.rotation.y = -t * .22; T.rotation.y = t * .35; F(p.clone().setZ(.22), O.clone().sub(p).setLength(.6)); V(p.clone().setZ(.22), d.clone().multiplyScalar(.72)); l(0, p.clone().addScaledVector(d, .8), p.clone().addScaledVector(d, 1.7)); };
};
/** Do chão para longe: 1, 2, 3 e 4 raios da Terra. */
const inverso: Lugar = v => {
  const po = estrelas(v), O = v3(4.35, -1.45, 0), R = .92, T = astro(v, 'terra', R * 2, [O.x, O.y, 0], {}, .3), A = v.grupoVazio(); criatura(v, 'astronauta', .95, { pai: A, gira: [0, .3, 0] }, { contorno: .6, borda: '#ffffff', lustro: .7 }); const F = vetor(v, PESO, .055), N = [800, 200, 89, 50], P = placar(v, N.map(n => `${n} N`), .32, '#ffffff', 4); v.muitas(bola(.045, 14), { cor: RES, luz: .8, contorno: .3, relevo: 0 }, 4, (i, o) => o.position.set(O.x + R * (i + 1), Y + .15, 0)); letreiros(v, [['r', O.x + R, Y - .1, 0], ['2r', O.x + 2 * R, Y - .1, 0], ['3r', O.x + 3 * R, Y - .1, 0], ['4r', O.x + 4 * R, Y - .1, 0]], .24, RES, {}, 2); let x = O.x + R;
  v.ponto('a', () => v3(x, O.y - .62, .3)); v.ponto('centro', () => v3(O.x, O.y + R + .02, .1)); return t => { po(t); T.rotation.y = t * .1; const s = (t + 1.2) / 2.6, i = floor(s % 4), e = min(1, (s % 1) * 4), de = (i + 3) % 4; x = O.x + R * (1 + de + (i - de) * e * e * (3 - 2 * e)) + .1; A.position.set(x + .1, O.y, .35); F(v3(x - .1, O.y + .05, .75), v3(-1.15 * N[i] / 800 - .04, 0, 0)); P(i, v3(x + .05, O.y + .78, .3)); };
};
/** A mesma "tinta" espalhada em 1, 4 e 9 ladrilhos. */
const espalha: Lugar = v => {
  const po = estrelas(v), G = v.grupoVazio({ em: [3.75, -1.35, .2], gira: [.1, .42, 0] }), d = 1.35, l = .5; v.malha(bola(.1, 30), { cor: '#fff0b0', luz: 1, contorno: .8, relevo: 0 }, { pai: G }); const f = v.fibras(4, { cor: '#ffe08a', luz: .7, contorno: 0, relevo: 0, opaco: .6 }, .01, 6); G.add(f.malha); G.updateMatrixWorld(true); [[-1, -1], [-1, 1], [1, 1], [1, -1]].forEach(([a, b], i) => f.por(i, v3(0, 0, 0), v3(3 * d, a * 1.5 * l, b * 1.5 * l), 0)); f.pronto();
  [1, 2, 3].forEach(k => v.muitas(new THREE.BoxGeometry(.03, l * .92, l * .92), { cor: '#ffd24a', luz: [.75, .34, .16][k - 1], opaco: [.95, .72, .5][k - 1], contorno: .5, borda: '#ffffff', relevo: 0, lustro: .3 }, k * k, (i, o) => o.position.set(k * d, (i % k - (k - 1) / 2) * l, (Math.floor(i / k) - (k - 1) / 2) * l), { pai: G, ordem: 4 - k })); const p = v.muitas(bola(.03, 8), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, 60, () => {}, { pai: G }), D = Array.from({ length: 60 }, () => [v.entre(0, 1), v.entre(-1, 1), v.entre(-1, 1)]), o = new THREE.Object3D(), em = (k: number, y: number) => G.localToWorld(v3(k * d, y, 0)); v.ponto('um', () => em(1, .3)); v.ponto('dois', () => em(2, .55)); v.ponto('tres', () => em(3, .8));
  return t => { po(t); D.forEach((q, i) => { const s = (q[0] + t * .12) % 1; o.position.set(s * 3 * d, q[1] * s * 1.45 * l, q[2] * s * 1.45 * l); o.updateMatrix(); p.setMatrixAt(i, o.matrix); }); p.instanceMatrix.needsUpdate = true; };
};
/** Segunda lei: fatias de mesma área, perto e longe do Sol, no mesmo tempo. */
const areas: Lugar = v => {
  const po = estrelas(v), a = 1.95, e = .62, y = -1.6, S = v3(5.75 + a * e, y, .1), G = solAceso(v, .62, [S.x, S.y, S.z]), pt = (f: number) => { const [x, z] = elipse(a, e, f); return v3(S.x + x, y, S.z - z); }; v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 120 }, (_, i) => pt(i / 120)), true), 240, .012, 8, true), { cor: '#bcd4ff', luz: .7, contorno: 0, relevo: 0 });
  const fatia = (de: number, cor: string) => { const P: number[] = [], I: number[] = [], n = 40; P.push(S.x, y - .02, S.z); for (let i = 0; i <= n; i++) { const q = pt(de + i / n * .1); P.push(q.x, y - .02, q.z); if (i < n) I.push(0, i + 1, i + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); v.malha(g, { cor, opaco: .5, luz: .6, contorno: 0, relevo: 0, lustro: 0, lado: THREE.DoubleSide }, { ordem: 2 }); }; fatia(-.05, '#ffb46a'); fatia(.45, '#7ac8ff'); const C = cometa(v, .1), V = vetor(v, VEL, .04), p = v3(); v.ponto('perto', () => pt(0).add(v3(-.1, .1, -.45))); v.ponto('longe', () => pt(.5).add(v3(.55, .1, 0))); v.ponto('sol', () => S.clone().add(v3(0, .2, .35)));
  return t => { po(t); G.rotation.y = t * .15; const f = ((t - 21) / 14 + .2 + 5) % 1; p.copy(pt(f)); C(p, S); const q = pt(f + .004).sub(p).multiplyScalar(14); V(p.clone().setY(y + .12), q); };
};
/** Terceira lei: quatro vezes mais longe, oito vezes mais tempo. */
const periodos: Lugar = v => {
  const po = estrelas(v), y = -1.6, O = v3(5.8, y, .1), G = solAceso(v, .5, [O.x, O.y, O.z]), T = astro(v, 'terra', .24, [0, 0, 0]), A = v.malha(bola(.13, 40), { cor: '#a08a74', mancha: '#5c4c3e', manchas: .8, relevo: .55, grao: 5, contorno: .6, borda: '#ffffff' }), r = .52, L = placar(v, ['0', '1', '2', '3', '4', '5', '6', '7', '8'].map(n => `${n} ${n === '1' ? 'ano' : 'anos'}`), .3, '#ffffff', 4, 56); roda(v, r, [O.x, y, O.z], '#7ac8ff', .01); roda(v, r * 4, [O.x, y, O.z], '#d8b090', .01); v.ponto('t', () => T.parent!.position.clone().add(v3(0, .12, 0))); v.ponto('a', () => A.position.clone().add(v3(0, .12, 0))); v.ponto('s', () => O.clone());
  return t => { po(t); G.rotation.y = t * .15; const k = (t / 2.6) % 8.4, n = min(8, k), w = PI * .5 + n * PI * 2, q = PI * .5 + n / 8 * PI * 2; T.parent!.position.set(O.x + cos(w) * r, y, O.z - sin(w) * r); T.rotation.y = t; A.position.set(O.x + cos(q) * r * 4, y, O.z - sin(q) * r * 4 * .82); A.rotation.y = t * .4; L(floor(n + 1e-6), v3(O.x, y, O.z + 1.25)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const leisDaGravitacao: Mergulho = {
  id: 'summary-fisica-leis-da-gravitacao', materia: 'fisica', orgaos: ['arvore', 'maca', 'terra', 'lua', 'astronauta', 'sol'], nome: 'O que derruba também segura',
  atos: [
    { trilho: 'A maçã', quando: 'Na hora da queda', onde: 'Embaixo da árvore', titulo: ['A Terra puxa a maçã.', 'E é puxada também.'], tom: 'campo', lugar: maca, dura: 9,
      texto: 'Dois corpos com massa se atraem: F = G·M·m/r². A maçã puxa a Terra com a mesma força com que é puxada, cerca de 1 N. Só a maçã parece se mexer porque a massa da Terra é gigantesca, e a aceleração dela, imperceptível. É o par de ação e reação, à distância.',
      gancho: 'E a Lua, por que não cai?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Na maçã: 1 N', em: 'm', d: 4, nota: 'Numa maçã de 100 g, dá uma aceleração de 10 m/s².' }, { t: 'Na Terra: 1 N', em: 't', d: 4, nota: 'A mesma força, numa massa de 6 × 10²⁴ kg.' }],
      previsao: { pergunta: 'A Lua não cai na Terra porque…', opcoes: ['está sem gravidade', 'cai e anda de lado ao mesmo tempo'], certa: 1, porque: 'A gravidade chega lá, e é ela que curva o caminho.' } },
    { trilho: 'A Lua', quando: 'A cada instante', onde: 'A 384 mil quilômetros', titulo: ['Ela cai', 'e erra o alvo.'], tom: 'noite', lugar: lua, dura: 12,
      texto: 'A mesma força da maçã puxa a Lua. Sem ela, a Lua seguiria reto, pela linha pontilhada. Com ela, o caminho se curva o tempo todo em volta da Terra. A gravidade faz o papel de força centrípeta. Newton juntou o céu e o chão numa lei só: queda e órbita são o mesmo fenômeno.',
      gancho: 'E quanto a força diminui com a distância?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gravidade', em: 'f', d: 4, nota: 'Aponta para o centro da Terra e faz a curva sozinha.' }, { t: 'Sem a força', em: 'reta', d: 4, nota: 'Por inércia, seguiria em linha reta para sempre.' }] },
    { trilho: 'O inverso', quando: 'Afastando-se do chão', onde: 'A 1, 2, 3 e 4 raios', titulo: ['O dobro da distância,', 'um quarto da força.'], tom: 'noite', lugar: inverso, dura: 11,
      texto: 'A distância entra ao quadrado, e conta a partir do centro da Terra. No chão, o astronauta de 80 kg pesa 800 N. A 2 raios do centro, 800 ÷ 4 = 200 N. A 3 raios, 800 ÷ 9, uns 89. A 4, 50. A força cai depressa, mas nunca chega a zero.',
      gancho: 'Por que justamente ao quadrado?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Conta do centro', em: 'centro', d: 4, nota: 'No chão já se está a 1 raio de distância, e não a zero.' }, { t: 'Sempre 80 kg', em: 'a', d: 4, nota: 'A massa não muda. Só o peso depende da distância.' }] },
    { trilho: 'O quadrado', quando: 'Ao se espalhar', onde: 'A partir de um ponto', titulo: ['A mesma influência', 'em mais área.'], tom: 'noite', lugar: espalha, dura: 11,
      texto: 'O que sai de um ponto se espalha. A uma distância d, cobre 1 ladrilho. A 2d, os mesmos raios cobrem 4. A 3d, cobrem 9. Cada ladrilho recebe 1, 1/4 e 1/9. É pura geometria, e por isso a mesma regra aparece na luz, no som e na força entre cargas elétricas.',
      gancho: 'E como os planetas se movem?', planos: plano, retrato: .7,
      rotulos: [{ t: '1 ladrilho', em: 'um', d: 4, nota: 'Recebe tudo o que passa por essa abertura.' }, { t: '4 ladrilhos', em: 'dois', d: 4, nota: 'Cada um fica com um quarto do que o primeiro recebia.' }, { t: '9 ladrilhos', em: 'tres', d: 4, nota: 'Um nono para cada. O total é sempre o mesmo.' }],
      previsao: { pergunta: 'Um cometa anda mais rápido quando está…', opcoes: ['perto do Sol', 'longe do Sol'], certa: 0, porque: 'Mais perto, a força é maior e a queda ganha velocidade.' } },
    { trilho: 'As áreas', quando: 'Em tempos iguais', onde: 'Na órbita de um cometa', titulo: ['Perto, dispara.', 'Longe, se arrasta.'], tom: 'noite', lugar: areas, dura: 14,
      texto: 'Primeira lei de Kepler: a órbita é uma elipse, com o Sol num dos focos, e não no centro. Segunda: a linha até o Sol varre áreas iguais em tempos iguais. A fatia laranja é curta e larga, a azul é comprida e fina, e as duas têm a mesma área. Perto do Sol, o cometa corre mais.',
      gancho: 'E quem está mais longe demora quanto?', planos: alto, retrato: .5,
      rotulos: [{ t: 'Periélio', em: 'perto', d: 4, nota: 'O ponto mais perto do Sol: velocidade máxima.' }, { t: 'Afélio', em: 'longe', d: 4, nota: 'O ponto mais longe do Sol: velocidade mínima.' }] },
    { trilho: 'Os períodos', quando: 'Ao longo de oito anos', onde: 'Em duas órbitas do Sol', titulo: ['Quatro vezes mais longe,', 'oito vezes o tempo.'], tom: 'noite', lugar: periodos, dura: 21,
      texto: 'Terceira lei: T²/r³ é igual para todos os que giram em volta do mesmo astro. Um asteroide a 4 vezes a distância da Terra tem r³ = 64, e a raiz de 64 é 8. Ele leva 8 anos numa volta, enquanto a Terra dá 8. Está mais longe e ainda anda mais devagar.',
      gancho: '', planos: alto, retrato: .4,
      rotulos: [{ t: 'Terra: 1 ano', em: 't', d: 4, nota: 'Raio 1 e período 1: serve de unidade para os outros.' }, { t: 'Asteroide: 8 anos', em: 'a', d: 4, nota: 'Raio 4: 4³ = 64 = 8². A constante é a mesma.' }] },
  ],
  fecho: 'Massa puxa massa, e a distância cobra ao quadrado. O resto do céu é consequência.',
};
