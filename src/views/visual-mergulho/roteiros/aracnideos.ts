import * as THREE from 'three';
import type { Lugar, Mergulho, Plano } from '../tipos';
import { v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { bicamada, canal, Folha } from '../pecasMembrana';
import { chao, criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte } from '../pecasEcologia';
import { NUCLEO } from '../pecasMicrobios';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';

const { sin, cos, PI, min, max, floor } = Math;
const alto = (alvo: [number, number, number], y = 3.4, z = 9.8): Plano[] => [{ u: 0, de: [alvo[0] - 1.6, y + 1.4, z + 3.2], para: alvo }, { u: 1, de: [alvo[0] - .3, y, z], para: alvo }];
const PONTO = (cor: string, luz = .4): OpcoesDoTecido => ({ cor, luz, contorno: 1, borda: '#ffffff', relevo: 0 });

const oito: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#4a3a22', '#2a2014'); [[5.5, -1, 9], [.5, -4.5, 8], [10, -5, 9]].forEach(([x, z, d], i) => encosta(criatura(v, 'folhas-secas', d, { em: [x, 0, z], gira: [0, i * 1.9, 0] }, { contorno: .2 }), Y - .02)); const T = criatura(v, 'toco', 6, { em: [9.8, 0, -5.5] }, { contorno: .3 }); encosta(T, Y - .2);
  const A = v.grupoVazio({ em: [5.6, 0, -.2], gira: [0, .22, 0] }); A.add(criatura(v, 'caranguejeira', 7.6, {}, { contorno: .8, borda: '#ffdcb8', lustro: .8, pinta: 'cor = pow(cor, vec3(.78)) * 1.3; float pelo = texture(ruido, vP * vec3(9., 2., 9.)).r; cor *= .72 + .56 * pelo;', forma: 'vec3 forma(vec3 p) { float k = smoothstep(.9, 2.6, length(p.xz)); return p + vec3(0., .06 * sin(tempo * 1.3 + p.x * 2.) * k, 0.); }' })); encosta(A, Y + .1);
  const po = poeira(v, 90, '#fff0d0', .022); v.ponto('queli', () => v3(5.8, -1.55, 1.9)); v.ponto('pedi', () => v3(4.9, -1.8, 2.2)); v.ponto('cefa', () => v3(5.7, -.95, .3)); v.ponto('abd', () => v3(5.3, -.75, -1.7)); return t => { po(t); };
};

const teia: Lugar = v => {
  chao(v, -4.6, '#3e4a26', '#1e2614'); bosque(v, 'samambaia', 4.5, [[1, -5, 1.1, 0], [9.6, -5.5, 1.2, 2], [4.6, -8, 1.3, 1]], -4.2, { contorno: .3 }); const G = v.grupoVazio({ em: [5.35, -1.2, -.3], gira: [-.08, -.22, 0], escala: .84 }), n = 26, FIO: OpcoesDoTecido = { cor: '#f4f8ff', luz: .16, contorno: 1, borda: '#ffffff', relevo: 0, lustro: 1 }, treme = 'vec3 forma(vec3 p) { p.z += .05 * sin(tempo * 1.4 + length(p.xy) * 1.3); return p; }';
  const alca = (a: number) => 3 + 1.1 * Math.abs(sin(a * 2.5 + .4)); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; v.tubo([v3(0, 0, 0), v3(cos(a) * 1.5, sin(a) * 1.5, 0), v3(cos(a) * alca(a) * 1.25, sin(a) * alca(a) * 1.25, -.1)], .009, { ...FIO, forma: treme }, { pai: G }, 30, 5); }
  const voltas = 19, esp: THREE.Vector3[] = []; for (let i = 0; i <= voltas * n; i++) { const a = i / n * 2 * PI, r = .42 + 2.55 * i / (voltas * n); esp.push(v3(cos(a) * r, sin(a) * r, 0)); if (i < voltas * n) { const b = (i + .5) / n * 2 * PI, q = (.42 + 2.55 * (i + .5) / (voltas * n)) * cos(PI / n) * .985; esp.push(v3(cos(b) * q, sin(b) * q, 0)); } } v.tubo(esp, .008, { ...FIO, forma: treme }, { pai: G }, 2600, 5);
  v.muitas(bola(.026, 6), { cor: '#e0f4ff', luz: .2, contorno: 1.3, borda: '#ffffff', relevo: 0, lustro: 1.6, opaco: .85 }, 620, (_, o) => { const p = esp[floor(v.sorte() * esp.length)]; o.position.set(p.x, p.y - .02, .01); o.scale.setScalar(.5 + 1.1 * v.sorte()); }, { pai: G });
  const A = v.grupoVazio({ pai: G, em: [-.1, -.1, .22] }); A.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(v3(0, 1, 0), v3(0, 0, 1), v3(1, 0, 0))); A.add(criatura(v, 'aranha-teia', 4.2, {}, { contorno: .7, borda: '#fff8d8', lustro: .8 }));
  const M = v.grupoVazio({ pai: G, em: [1.75, 1.15, .22], gira: [.9, .5, .6] }); M.add(criatura(v, 'mosca', 1.5, {}, { contorno: .6, forma: 'vec3 forma(vec3 p) { return p + .02 * sin(tempo * 22.) * vec3(0., p.x, p.y); }' })); const seda = v3(1.75, 1.15, .22); for (let k = 0; k < 7; k++) { const b = k * .9; v.tubo(Array.from({ length: 14 }, (_, i) => { const a = i / 13 * 2 * PI; return seda.clone().add(v3(cos(a) * .32 * cos(b) - (k - 3) * .1, sin(a) * .34, cos(a) * .3 + .02)); }), .008, FIO, { pai: G }, 60, 5); }
  const po = poeira(v, 110, '#f0ffe0', .022), em = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(.84).applyEuler(G.rotation).add(G.position); v.ponto('fio', () => em(-1.7, 1.2, .1)); v.ponto('aranha', () => em(.05, .75, .5)); v.ponto('presa', () => em(1.8, 1.4, .4)); return t => { po(t); };
};

/** Pulmão foliáceo: folhas cheias de hemolinfa, com ar parado entre elas. */
const foliaceo: Lugar = v => {
  const N = 9, H = .37, y0 = -2.95; corte(v, 1.1, -1.7, 'float n = texture(ruido, vP * .5).r; cor = fundo < .5 ? mix(vec3(.3, .16, .08), vec3(.5, .29, .14), n) : mix(vec3(.24, .1, .13), vec3(.42, .2, .2), n);', { cor: '#6a4020', mancha: '#3a2010' }, { relevo: .3 });
  const lam = new THREE.CapsuleGeometry(.085, 5.4, 10, 26, 90); lam.rotateZ(PI / 2); lam.scale(1, 1, 17); const FOLHA: OpcoesDoTecido = { cor: '#3f86e0', mancha: '#1f4aa8', manchas: .5, opaco: .8, relevo: .12, grao: 3, contorno: .7, borda: '#bfe0ff', lustro: .25, luz: .04, forma: 'vec3 forma(vec3 p) { return p + vec3(0., .045 * sin(p.x * 1.6 + p.z * 1.3 + tempo * .7), 0.); }' };
  for (let i = 0; i < N; i++) v.malha(lam, FOLHA, { em: [5.25, y0 + i * H, -.2], ordem: i }); v.malha(new THREE.CapsuleGeometry(.62, 2.8, 14, 40), { ...FOLHA, cor: '#2f6ac8', opaco: .86, forma: undefined }, { em: [8.3, y0 + (N - 1) * H / 2, -.3], ordem: 10 });
  const pil = new THREE.CylinderGeometry(.018, .018, H * .62, 6); v.muitas(pil, { cor: '#ffe8c0', contorno: .6, lustro: .8 }, 150, (_, o) => { o.position.set(v.entre(2.9, 8), y0 + (floor(v.sorte() * (N - 1)) + .5) * H, v.entre(-.8, 1.1)); });
  const ar = corrente(v, bola(.048, 12), PONTO('#ff5a48', .5), 150, 1, (i, u) => { const k = i % (N - 1), y = y0 + (k + .5) * H, z = 1.15 - .8 * ((i * .61) % 1), X = 3.4 + 4 * ((i * .37) % 1); return u < .6 ? v3(.4 + (X - .4) * (u / .6), y + .05 * sin(u * 20 + i), z) : v3(X + 3.4 * (u - .6), y + H * .5 * min(1, (u - .6) / .1), z); }, .07), sangue = corrente(v, bola(.07, 12), { ...PONTO('#a8dcff', .3) }, 110, 1, (i, u) => { const k = i % N; return u < .6 ? v3(3 + 5.6 * (u / .6), y0 + k * H, 1.05 - .5 * ((i * .43) % 1)) : v3(8.3 + .2 * sin(i), y0 + k * H + (1.9 - k * H + 1) * ((u - .6) / .4), .35); }, .05), po = poeira(v, 60, '#ffe8d8', .02);
  v.ponto('folha', () => v3(5, -.62, 1.2)); v.ponto('ar', () => v3(3.6, -1.85, 1.2)); v.ponto('hemo', () => v3(8, -.3, .5)); return t => { po(t); ar(t); sangue(t); };
};

const veneno: Lugar = v => {
  const f = new Folha(), xs = [3.7, 5.7, 7.7]; f.u.balanco.value = .05; bicamada(v, f, { raio: 14, passo: .36, frente: .9, fundo: 6, cabeca: '#e8a060', dentro: '#d88858', vagas: xs.map(x => [x, .4, .62] as const) }); const cs = xs.map(x => canal(v, f, { cor: '#4a9ae0', mancha: '#2a5aa8', borda: '#d8f0ff', x, z: .4, n: 4, raio: .36, alto: 1.2 }));
  const gT = new THREE.IcosahedronGeometry(.3, 18), P = gT.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + .2 * sin(x * 17) * sin(y * 15 + 1) + .16 * sin(z * 19 + x * 8); P.setXYZ(i, x * k * 1.2, y * k * .85, z * k); } gT.computeVertexNormals(); const TOX: OpcoesDoTecido = { cor: '#a8e84a', mancha: '#4a9a2a', manchas: .5, relevo: .2, grao: 3, contorno: 1, borda: '#f4ffd8', lustro: .8, luz: .16 }; for (const x of [5.7, 7.7]) v.malha(gT, { ...TOX, onda: .1 }, { em: [x + .3, 1.38, .72] }); const solta = corrente(v, gT, TOX, 7, .7, (i, u) => v3(9 - 7 * u + .3 * sin(i * 3), 1.9 + .5 * sin(i * 2.4 + u * 4), -.8 - (i % 3) * .7), .03);
  const NA = PONTO('#ffb03a', .45), passa = corrente(v, bola(.085, 14), NA, 96, 1, (i, u) => { const x = xs[1 + i % 2], a = i * 2.4; const topo = .9; return u < .4 ? v3(x + (1 - u / .4) * 1.1 * cos(a), topo + (1 - u / .4) * 1.1, .4 + (1 - u / .4) * .8 * sin(a)) : u < .7 ? v3(x + .06 * sin(u * 40 + i), topo - (u - .4) / .3 * 1.9, .4) : v3(x + (u - .7) / .3 * 1.1 * cos(a + 2), -1 - (u - .7) / .3 * 1.2, .4 + (u - .7) * 1.8 * sin(a)); }, .11), fora = corrente(v, bola(.085, 14), NA, 40, 1, (i, u) => v3(1.5 + 8 * ((i * .37) % 1) + .3 * sin(u * 6.28 + i), 1.2 + .8 * ((i * .61) % 1) + .15 * cos(u * 6.28 + i), -.6 + 1.4 * ((i * .23) % 1)), .05), po = poeira(v, 70, '#ffe8c8', .02);
  v.ponto('normal', () => v3(3.7, 1.3, .7)); v.ponto('tox', () => v3(6, 1.75, .9)); v.ponto('na', () => v3(7.8, -1.5, .8)); return t => { cs[0].abre.value = -.75; cs[1].abre.value = .5 + .05 * sin(t); cs[2].abre.value = .5 + .05 * cos(t); f.u.tempo.value = t; po(t); passa(t); fora(t); solta(t); };
};

const escorpiao: Lugar = v => {
  const Y = -2.6; chao(v, Y - .5, '#6a5a48', '#3a3028'); const E = criatura(v, 'entulho', 15, { em: [5.4, 0, -2.4] }, { contorno: .15, lustro: .1 }); encosta(E, Y - .7); const T = v.grupoVazio({ em: [6.1, 0, 2.5], gira: [0, .75, 0] }); T.add(criatura(v, 'escorpiao', 3.9, {}, { contorno: .8, borda: '#fff0c0', lustro: 1.1, pinta: 'float l = dot(cor, vec3(.33)), tr = smoothstep(.16, .42, abs(vG.x)); vec3 am = mix(vec3(.42, .24, .1), vec3(.95, .68, .26), tr); am = mix(am, vec3(.9, .6, .22), smoothstep(-.5, -1., vG.z)); cor = am * (.62 + 1.3 * l);' })); encosta(T, Y + .55);
  const B = v.grupoVazio({ em: [4.05, 0, 2.6], gira: [0, .9, 0] }); B.add(criatura(v, 'barata', 2, {}, { contorno: .6, lustro: 1.2 })); encosta(B, Y + .45); const po = poeira(v, 80, '#fff0d8', .02); v.ponto('ferrao', () => v3(5.6, .15, 1.6)); v.ponto('pinca', () => v3(6.9, -1.75, 3)); v.ponto('barata', () => v3(4.05, -1.6, 2.7)); v.ponto('entulho', () => v3(8.2, -1.6, 0)); return t => { po(t); B.position.x = 4.05 + .06 * sin(t * .7); };
};

const carrapato: Lugar = v => {
  const Y = -2.35, c = bola(1, 16); c.scale(.62, .34, .5); const NX = 15, N = NX * 6, poe = (i: number) => v3(-2 + (i % NX) * 1.08 + (floor(i / NX) % 2) * .54, Y + .06 * sin(i * 1.7), 1.6 - floor(i / NX) * .86); v.muitas(c, { cor: '#e88a7a', mancha: '#ffc0a0', manchas: .4, opaco: .5, relevo: .12, grao: 3, contorno: 1.2, borda: '#ffe8dc', lustro: .8 }, N, (i, o) => { o.position.copy(poe(i)); o.scale.setScalar(.98); }, { ordem: 5 }); v.muitas(bola(.17, 12), NUCLEO, N, (i, o) => { o.position.copy(poe(i)).add(v3(-.16, 0, .05)); o.scale.set(1.2, .8, 1); });
  const ric = new THREE.CapsuleGeometry(.036, .11, 6, 12), R: OpcoesDoTecido = { cor: '#7af0b0', mancha: '#2a9a6a', manchas: .3, relevo: .06, contorno: 1, borda: '#f0fff4', luz: .35 }, doentes = [3, 4, 5, 6, 7, 8, 9, 20, 21, 22, 23, 36, 37, 38]; v.muitas(ric, R, doentes.length * 17, (i, o) => { const p = poe(doentes[floor(i / 17)] ?? 5), a = i * 2.4, r = .12 + .36 * v.sorte(); o.position.copy(p).add(v3(.12 + cos(a) * r, .16 * (v.sorte() - .5), .08 + sin(a) * r * .7)); o.rotation.set(i, i * 1.7, i * 2.3); });
  const sangue = corrente(v, discoBiconcavo(.3), HEMACIA, 74, 1, (i, u) => v3(-3 + 17 * u, -1.35 + 1.6 * ((i * .618) % 1) + .1 * sin(u * 9 + i), 1.2 - 5 * ((i * .37) % 1)), .035), solta = corrente(v, ric, R, 46, 1.2, (i, u) => { const p = poe(doentes[i % doentes.length]); return v3(p.x + .8 * u * sin(i) + 2.6 * max(0, u - .4), p.y + .3 + 1.7 * u, p.z + .2 * cos(i)); }, .05); chao(v, Y - .5, '#a83a40', '#6a1a24'); const po = poeira(v, 70, '#ffd8d0', .02);
  v.ponto('ric', () => v3(5.9, Y + .25, 1.9)); v.ponto('endo', () => v3(7.7, Y + .2, 1.7)); v.ponto('hem', () => v3(6.4, -.35, .8)); return t => { po(t); sangue(t); solta(t); };
};

const equilibrio: Lugar = v => {
  const Y = -2.8; gramado(v, Y); bosque(v, 'milho', 6.5, [[1.5, -5, 1, 0], [4.4, -6.4, 1.1, 2], [7.4, -5.6, 1, 4], [10, -4.6, 1.05, 1], [12.4, -6, 1, 3]], Y, { cor: '#7d9a3a', mancha: '#4d6a22', manchas: .5, contorno: .3, relevo: .15 }); const P = criatura(v, 'pedra-musgo', 9, { em: [5.4, 0, -.9], gira: [0, .4, 0] }, { contorno: .25 }); encosta(P, -1.95, 'topo'); const A = v.grupoVazio({ em: [4.9, 0, .2], gira: [0, PI - .55, 0] }); A.add(criatura(v, 'aranha', 4.6, {}, { contorno: .7, borda: '#ffe8c8', lustro: .7, pinta: 'cor = pow(cor, vec3(.85)) * 1.25;' })); encosta(A, -2.25);
  const M = v.grupoVazio({ em: [6.95, -1.2, 1.3], gira: [0, 2.6, .25] }); M.add(criatura(v, 'mosca', 1.7, {}, { contorno: .6 })); const Q = v.grupoVazio({ em: [9.1, 0, -3], gira: [0, .5, 0] }); Q.add(criatura(v, 'vinagreiro', 3.4, {}, { contorno: .7, borda: '#ffe0d0', lustro: .9, pinta: 'cor = pow(cor, vec3(.8)) * 1.3;' })); encosta(Q, -2.35); const po = poeira(v, 100, '#fff6d0', .025); v.ponto('aranha', () => v3(4.8, -.85, .4)); v.ponto('praga', () => v3(6.95, -.85, 1.3)); v.ponto('vin', () => v3(9.1, -.9, -3)); return t => { po(t); M.position.set(6.95 + .2 * sin(t * 1.7), -1.2 + .12 * sin(t * 2.3), 1); };
};

export const aracnideos: Mergulho = {
  id: 'summary-biologia-artropodes-aracnideos', materia: 'biologia', nome: 'Oito patas', orgaos: ['caranguejeira', 'aranha-teia', 'aranha', 'mosca', 'escorpiao', 'barata', 'entulho', 'vinagreiro', 'folhas-secas', 'toco', 'samambaia', 'milho', 'pedra-musgo'],
  atos: [
    { trilho: 'Oito patas', quando: 'Ao anoitecer', onde: 'No chão da mata', titulo: ['Oito patas,', 'nenhuma antena.'], tom: 'campo', lugar: oito, dura: 13,
      texto: 'O aracnídeo tem o corpo em duas partes: cefalotórax e abdome. São quatro pares de patas e nenhuma antena. Na frente da boca ficam as quelíceras, que furam e injetam, e os pedipalpos, que tocam e seguram. Aranhas, escorpiões, carrapatos, ácaros e opiliões seguem esse plano.',
      gancho: 'Como ela come sem mastigar?', planos: alto([5.6, -1.5, 0]), retrato: .76,
      rotulos: [{ t: 'Quelíceras', em: 'queli', d: 4, nota: 'O primeiro par de apêndices. Na aranha, a ponta é a presa que inocula o veneno.' }, { t: 'Pedipalpos', em: 'pedi', d: 4, nota: 'Parecem um quinto par de patas, mas não são. No escorpião viraram pinças.' }, { t: 'Cefalotórax', em: 'cefa', d: 4, nota: 'Cabeça e tórax fundidos. As quatro duplas de patas saem daqui.' }, { t: 'Abdome', em: 'abd', d: 4, nota: 'Sem patas. Guarda os pulmões, o coração e as glândulas de seda.' }] },
    { trilho: 'Teia', quando: 'Com o orvalho', onde: 'Entre as samambaias', titulo: ['Digere antes', 'de engolir.'], tom: 'mata', lugar: teia, dura: 14,
      texto: 'A boca é estreita e não há mandíbulas. A aranha injeta enzimas na presa, espera o conteúdo virar líquido e suga: é a digestão extracorpórea. A seda sai do abdome como proteína líquida e endurece ao ser puxada. Resiste à tração quase como o aço e estica muito mais.',
      gancho: 'E como ela respira?', planos: vista(15, 12, 10.2, [5.5, -1, 0]), retrato: .76,
      rotulos: [{ t: 'Fio de seda', em: 'fio', d: 4, nota: 'Proteína. É estudada para fazer suturas e tecidos resistentes.' }, { t: 'Aranha de teia', em: 'aranha', d: 4, nota: 'Espera de cabeça para baixo e sente a presa pela vibração dos fios.' }, { t: 'Presa enrolada', em: 'presa', d: 4, nota: 'Paralisada pelo veneno e digerida por fora.' }] },
    { trilho: 'Pulmão', quando: 'A cada respiração', onde: 'Dentro do abdome', titulo: ['Páginas de um livro', 'cheias de sangue.'], tom: 'torax', lugar: foliaceo, dura: 14,
      texto: 'As filotraqueias, ou pulmões foliáceos, são lâminas empilhadas. Dentro delas corre a hemolinfa; entre elas fica o ar. Muita área em pouco espaço. Aqui o sangue leva o oxigênio, ao contrário do inseto. A excreção sai como guanina, quase seca, e isso poupa água.',
      gancho: 'E o que o veneno faz?', planos: vista(15, 12, 10.2, [5.5, -1.1, 0]), retrato: .74,
      rotulos: [{ t: 'Lâmina com hemolinfa', em: 'folha', d: 3.8, nota: 'A parede é tão fina que o gás atravessa por difusão.' }, { t: 'Ar entre as lâminas', em: 'ar', d: 3.8, nota: 'Entra por uma fenda no abdome. Em vermelho, o oxigênio.' }, { t: 'Hemolinfa oxigenada', em: 'hemo', d: 3.8, nota: 'É azulada: o pigmento é a hemocianina, com cobre no lugar do ferro.' }] },
    { trilho: 'Veneno', quando: 'Segundos após a picada', onde: 'Na membrana do nervo', titulo: ['A porta que', 'não fecha.'], tom: 'nervo', lugar: veneno, dura: 14,
      texto: 'Três gêneros causam os acidentes graves. Na armadeira, a toxina segura abertos os canais de sódio do nervo, e a dor é forte e imediata. A aranha-marrom quase não dói na hora, mas destrói o tecido aos poucos, com necrose. A viúva-negra provoca dor e contraturas musculares.',
      gancho: 'E o ferrão que invadiu a cidade?', planos: vista(14.6, 12, 10.6, [5.5, .75, 0]), retrato: .74,
      rotulos: [{ t: 'Canal fechado', em: 'normal', d: 3.8, nota: 'O normal: abre por um instante e volta a fechar.' }, { t: 'Toxina da armadeira', em: 'tox', d: 3.8, nota: 'Gruda no canal e o impede de fechar. O gênero é Phoneutria.' }, { t: 'Sódio entrando', em: 'na', d: 3.8, nota: 'Enquanto entra sódio, o nervo dispara sem parar.' }],
      previsao: { pergunta: 'Picada quase indolor que vira ferida escura dias depois:', opcoes: ['Armadeira', 'Aranha-marrom'], certa: 1, porque: 'Loxosceles tem uma enzima que mata o tecido devagar. Como não dói logo, o socorro atrasa.' } },
    { trilho: 'Escorpião', quando: 'Numa noite quente', onde: 'No terreno baldio', titulo: ['Vai aonde', 'há barata.'], tom: 'tempestade', lugar: escorpiao, dura: 14,
      texto: 'O escorpião-amarelo, Tityus serrulatus, causa os casos mais graves, sobretudo em crianças. Entulho e lixo dão abrigo a ele e às baratas, seu alimento. A fêmea se reproduz sozinha, por partenogênese: basta uma para começar uma população.',
      gancho: 'E quem só carrega a doença?', planos: alto([5.7, -1.5, .4], 1.6, 10), retrato: .76,
      rotulos: [{ t: 'Ferrão', em: 'ferrao', d: 4, nota: 'Peçonhento é quem injeta. Venenoso só faz mal se tocado ou comido.' }, { t: 'Pedipalpos em pinça', em: 'pinca', d: 4, nota: 'Não são patas. As de andar continuam sendo oito.' }, { t: 'Barata', em: 'barata', d: 4, nota: 'Sem lixo, há menos baratas. Sem baratas, há menos escorpiões.' }, { t: 'Entulho', em: 'entulho', d: 4, nota: 'Abrigo úmido e escuro. Removê-lo é a melhor prevenção.' }],
      previsao: { pergunta: 'Por que uma única fêmea infesta um bairro?', opcoes: ['Partenogênese', 'Metamorfose'], certa: 0, porque: 'Ela gera filhotes sem macho. Com abrigo e barata à vontade, a população dispara.' } },
    { trilho: 'Carrapato', quando: 'Dias depois da picada', onde: 'Na parede de um vaso', titulo: ['O carrapato leva,', 'a bactéria adoece.'], tom: 'sangue', lugar: carrapato, dura: 14,
      texto: 'O carrapato-estrela é o vetor da febre maculosa. Quem causa a doença é a bactéria Rickettsia rickettsii, que vive dentro das células da parede dos vasos. A parede vaza, e surgem as manchas na pele. Já o ácaro da poeira não transmite nada: ele provoca alergia.',
      gancho: 'Então é melhor matar todas?', planos: vista(15, 12, 10.2, [5.5, -1.1, 0]), retrato: .76,
      rotulos: [{ t: 'Rickettsia', em: 'ric', d: 3.8, nota: 'Só se multiplica dentro de célula. O tratamento é antibiótico, e logo no início.' }, { t: 'Célula do vaso', em: 'endo', d: 3.8, nota: 'Quando se rompe, o sangue escapa para a pele.' }, { t: 'Hemácias', em: 'hem', d: 3.8, nota: 'Do carrapato: a larva tem seis patas; a ninfa e o adulto têm oito.' }] },
    { trilho: 'Equilíbrio', quando: 'Todos os dias', onde: 'Na beira da lavoura', titulo: ['A maioria', 'trabalha por nós.'], tom: 'campo', lugar: equilibrio, dura: 14,
      texto: 'As aranhas comem centenas de milhões de toneladas de presas por ano, quase tudo inseto. Ácaros do solo picam folha morta, e outros são soltos na lavoura para comer ácaros-praga.',
      gancho: '', planos: vista(15.5, 12.4, 10.6, [5.5, -1.1, 0]), retrato: .76,
      rotulos: [{ t: 'Predadora de insetos', em: 'aranha', d: 4, nota: 'Caça sem teia, correndo. Quase nunca pica gente.' }, { t: 'Inseto', em: 'praga', d: 4, nota: 'Moscas, mosquitos e pragas da lavoura entram no cardápio.' }, { t: 'Escorpião-vinagre', em: 'vin', d: 4, nota: 'Aracnídeo sem veneno: a cauda fina espirra um ácido parecido com vinagre.' }] },
  ],
  fecho: 'Oito patas e sem antena é aracnídeo; seis patas e antena, inseto. Contra o escorpião, tire o lixo e a barata.',
};
