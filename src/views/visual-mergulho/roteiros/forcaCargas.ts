import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar, rastro, vetor, VEL } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { carga, fase, linhas } from '../pecasCarga';
import { bola } from '../pecasCelula';
import { mesa } from '../pecasCircuito';
import { CAMPO_B, FORCA_B, furos } from '../pecasIma';

const { PI, sin, cos, max, min } = Math, Y = -2.6;

/** Mesmo campo, três cargas: só a que cruza as linhas sente força. */
const tres: Lugar = v => {
  chao(v, Y - .3, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), P: THREE.Vector3[][] = []; for (let i = 0; i < 5; i++) for (const z of [-1.1, .5]) P.push([v3(4.2 + i * .85, -2.7, z), v3(4.2 + i * .85, -1.3, z), v3(4.2 + i * .85, .2, z)]); const L = linhas(v, P, CAMPO_B, .012, .8), A = carga(v, 1, .2), B = carga(v, 1, .2), C = carga(v, 1, .2), vb = vetor(v, VEL, .04), vc = vetor(v, VEL, .04), f = vetor(v, FORCA_B, .05), T = ['F = 0', 'F = 0', 'F = q·v·B'].map(() => placar(v, ['F = 0', 'F = q·v·B'], .24, '#ffffff', 7)); v.ponto('a', () => A.position.clone().add(v3(0, .2, 0))); v.ponto('b', () => B.position.clone().add(v3(0, .2, 0))); v.ponto('c', () => C.position.clone().add(v3(0, .2, 0)));
  return t => { po(t); L(t); const u = fase(t, 5, .35), a = -.35 + 1.75 * u, k = min(1, u * 8, (1 - u) * 8); A.position.set(4.3, -1.5, 0); B.position.set(5.55, -2.4 + 1.9 * u, 0); B.scale.setScalar(max(.001, k)); vb(B.position, v3(0, .7 * k, 0)); C.position.set(6.55 + 1.25 * sin(a), -1.5, -.55 + 1.25 * (1 - cos(a))); C.scale.setScalar(max(.001, k)); vc(C.position, v3(cos(a), 0, sin(a)).multiplyScalar(.75 * k)); f(C.position, v3(-sin(a), 0, cos(a)).multiplyScalar(.75 * k)); T[0](0, v3(4.3, -2.1, .7)); T[1](0, v3(5.55, -2.75, .3)); T[2](1, v3(7.2, -2.3, .9)); };
};
/** Os três vetores em ângulo reto; o sinal da carga vira só a força. */
const triade: Lugar = v => {
  chao(v, Y - .2, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), C = v3(5.6, -1.5, 0), P = carga(v, 1, .26, [C.x, C.y, C.z]), N = carga(v, -1, .26, [C.x, C.y, C.z]), a = vetor(v, VEL, .05), b = vetor(v, CAMPO_B, .05), f = vetor(v, FORCA_B, .06), T = placar(v, ['carga positiva', 'carga negativa'], .28, '#ffffff', 9), tampa = v.malha(new THREE.PlaneGeometry(1.5, 1.5).rotateX(-PI / 2), { cor: VEL, opaco: .14, luz: .4, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { em: [C.x + .75, C.y, C.z], ordem: 3 }); void tampa; let s = 1; v.ponto('v', () => v3(C.x + 1.5, C.y, 0)); v.ponto('b', () => v3(C.x, C.y + 1.45, 0)); v.ponto('f', () => v3(C.x, C.y, 1.45 * s));
  return t => { po(t); const u = fase(t, 9, .9), k = trecho(u, .46, .54) - trecho(u, .94, 1); s = 1 - 2 * k; P.visible = k < .5; N.visible = k >= .5; a(C, v3(1.5, 0, 0)); b(C, v3(0, 1.4, 0)); f(C, v3(0, 0, 1.5 * s)); T(k < .5 ? 0 : 1, v3(7.0, C.y + .95, 0)); };
};
/** A força vira a velocidade sem mudar o seu tamanho. Quem é mais rápido faz uma volta maior no mesmo tempo. */
const voltas: Lugar = v => {
  chao(v, -3.1, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), g: THREE.Vector3[] = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) g.push(v3(3.9 + i * .52, -2.45 + j * .52, -.25)); furos(v, g, false, .055); const O = [v3(4.6, -1.2, 0), v3(6.75, -1.2, 0)], R = [.55, 1.1], Q = R.map(() => carga(v, 1, .16)), V = R.map(() => vetor(v, VEL, .04)), F = R.map(() => vetor(v, FORCA_B, .04)); O.forEach((c, i) => v.malha(new THREE.TorusGeometry(R[i], .014, 8, 110), { cor: '#ffffff', luz: .6, contorno: 0, relevo: 0, opaco: .7 }, { em: [c.x, c.y, c.z] })); v.ponto('v', () => Q[1].position.clone().add(v3(0, .16, 0))); v.ponto('f', () => O[1].clone().add(v3(0, .06, 0))); v.ponto('l', () => O[0].clone().add(v3(0, -.55, 0)));
  return t => { po(t); const a = (t - 21) * 1.1 + 2.2; O.forEach((c, i) => { const r = R[i], d = v3(cos(a), sin(a), 0), p = c.clone().addScaledVector(d, r); Q[i].position.copy(p); V[i](p, v3(-sin(a), cos(a), 0).multiplyScalar(r * .85)); F[i](p, d.multiplyScalar(-r * .7)); }); };
};
/** A parte da velocidade ao longo do campo não muda; a outra gira. Juntas, dão uma mola. */
const mola: Lugar = v => {
  chao(v, -2.95, '#1f4a4a', '#123030'); const po = poeira(v, 110, '#d0fff4', .018), y = -1.2, L = linhas(v, [[-.62, -.1], [-.2, .5], [.3, -.45], [.68, .25]].map(([a, z]) => [v3(3.7, y + a, z), v3(5.8, y + a, z), v3(8.1, y + a, z)]), CAMPO_B, .012, .93), H = (u: number) => { const a = u * 2 * PI * 3.5; return v3(3.95 + 3.75 * u, y + .7 * cos(a), -.7 * sin(a)); }, r = rastro(v, 160, '#ffffff', H, .02), q = carga(v, 1, .17), S = vetor(v, VEL, .04), a = vetor(v, '#8df0a0', .035); v.ponto('p', () => H(.58)); v.ponto('b', () => v3(7.7, y + .68, .25)); v.ponto('q', () => q.position.clone().add(v3(0, .17, 0)));
  return t => { po(t); L(t); const u = fase(t, 10, .72), k = min(1, u * 12, (1 - u) * 12), p = H(u); r(u); q.position.copy(p); q.scale.setScalar(max(.001, k)); S(p, H(u + .002).sub(H(u - .002)).normalize().multiplyScalar(.8 * k)); a(p, v3(.45 * k, 0, 0)); };
};
/** Mesma velocidade, mesma carga: a massa decide onde cada íon cai. */
const massas: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), x0 = 4.35, y0 = -2.15, g: THREE.Vector3[] = []; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) g.push(v3(4.25 + i * .52, -1.85 + j * .52, -.25)); furos(v, g, true, .05); const R = [1.2, 1.4], COR = ['#8df0a0', '#ffb35a'], n = 12, M = COR.map(c => v.muitas(bola(.075, 16), { cor: c, luz: .7, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}, { ordem: 8 })), o = new THREE.Object3D(); R.forEach((r, i) => v.malha(new THREE.TorusGeometry(r, .01, 8, 80, PI), { cor: COR[i], luz: .8, contorno: 0, relevo: 0, opaco: .8 }, { em: [x0 + r, y0, 0] }));
  v.malha(new THREE.BoxGeometry(3.6, .08, .5), { cor: '#8a94a4', contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: .01 }, { em: [x0 + 2.1, y0 - .06, 0] }); R.forEach((r, i) => v.malha(new THREE.BoxGeometry(.12, .1, .52), { cor: COR[i], luz: .9, contorno: .3, relevo: 0 }, { em: [x0 + 2 * r, y0 - .04, 0] })); const T = placar(v, ['¹²C', '¹⁴C'], .3, '#ffffff', 3), U = placar(v, ['¹²C', '¹⁴C'], .3, '#ffffff', 3); v.ponto('e', () => v3(x0, y0 + .02, 0)); v.ponto('l', () => v3(x0 + R[0], y0 + R[0], 0)); v.ponto('d', () => v3(x0 + 2 * R[1], y0 + .02, 0));
  return t => { po(t); M.forEach((m, i) => { for (let j = 0; j < n; j++) { const u = fase(t, 4.2, j / n), a = PI * u; o.position.set(x0 + R[i] - R[i] * cos(a), y0 + R[i] * sin(a), .02); o.scale.setScalar(max(.001, min(1, u * 12, (1 - u) * 20))); o.updateMatrix(); m.setMatrixAt(j, o.matrix); } m.instanceMatrix.needsUpdate = true; }); T(0, v3(x0 + 2 * R[0] - .12, y0 - .36, .2)); U(1, v3(x0 + 2 * R[1] + .2, y0 - .36, .2)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const forcaCargas: Mergulho = {
  id: 'summary-fisica-forca-magnetica-e-analise-de-lancamentos-de-cargas-em-um-campo-magnetico-uniforme', materia: 'fisica', nome: 'A força que só vira',
  atos: [
    { trilho: 'Parada, nada', quando: 'Ao soltar três cargas', onde: 'No mesmo campo', titulo: ['Só sente força', 'quem cruza as linhas.'], tom: 'ceu', lugar: tres, dura: 8,
      texto: 'A força elétrica age em carga parada. A magnética, não: F = q·v·B·sen θ, com θ entre a velocidade e o campo. Parada, v = 0 e F = 0. Correndo ao longo das linhas, sen 0° = 0, e nada acontece. Cruzando as linhas a 90°, a força é máxima. Um campo enorme não move uma carga em repouso.',
      gancho: 'Para que lado ela empurra?', planos: mesa(30, 9.8), retrato: .5,
      rotulos: [{ t: 'Parada', em: 'a', d: 4, nota: 'Sem velocidade não há força, por mais forte que seja B.' }, { t: 'Paralela', em: 'b', d: 4, nota: 'Vai com o campo ou contra ele: segue reto do mesmo jeito.' }, { t: 'Perpendicular', em: 'c', d: 4, nota: 'A trajetória entorta para o lado da força, em rosa.' }] },
    { trilho: 'Três direções', quando: 'Com a mão direita', onde: 'Numa carga só', titulo: ['Velocidade, campo, força.', 'Cada um no seu eixo.'], tom: 'tarde', lugar: triade, dura: 9,
      texto: 'Aponte os dedos da mão direita na velocidade e feche-os na direção do campo. O polegar dá a força numa carga positiva. Para um elétron, faça tudo igual e inverta o resultado. A força fica sempre a 90° da velocidade e a 90° do campo. É a única das três que não pode ficar no plano das outras.',
      gancho: 'Uma força sempre de lado faz o quê?', planos: mesa(33, 8.8), retrato: .5,
      rotulos: [{ t: 'Velocidade', em: 'v', d: 4, nota: 'Os dedos começam aqui. Se v inverte, F também inverte.' }, { t: 'Campo B', em: 'b', d: 4, nota: 'Os dedos fecham para cá pelo menor ângulo.' }, { t: 'Força', em: 'f', d: 4, nota: 'Polegar para carga positiva; o contrário para a negativa.' }],
      previsao: { pergunta: 'A força magnética sobre uma carga livre muda…', opcoes: ['a rapidez dela', 'só a direção'], certa: 1, porque: 'Força a 90° da velocidade não realiza trabalho. A energia cinética fica igual.' } },
    { trilho: 'O círculo', quando: 'Entrando a 90 graus', onde: 'Num campo que entra na tela', titulo: ['Vira sempre.', 'A rapidez não muda.'], tom: 'noite', lugar: voltas, dura: 8,
      texto: 'Uma força sempre a 90° da velocidade é centrípeta: a carga dá voltas. De q·v·B = m·v²/R sai R = m·v/(q·B). Mais rápida, volta maior. Mas o tempo da volta, T = 2π·m/(q·B), não tem v: as duas cargas fecham o círculo juntas. O trabalho é zero, e a rapidez não muda.',
      gancho: 'E se ela entrar inclinada?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Rápida', em: 'v', d: 4, nota: 'O dobro da velocidade: o dobro do raio, o mesmo período.' }, { t: 'Centro', em: 'f', d: 4, nota: 'A força aponta sempre para cá: é a resultante centrípeta.' }, { t: 'Lenta', em: 'l', d: 4, nota: 'Volta pequena e no mesmo tempo que a grande.' }] },
    { trilho: 'A hélice', quando: 'Entrando inclinada', onde: 'Ao longo das linhas', titulo: ['Gira e avança', 'ao mesmo tempo.'], tom: 'campo', lugar: mola, dura: 10,
      texto: 'Separe a velocidade em duas. A parte ao longo do campo não sente força: segue uniforme. A parte perpendicular gira. Juntas, desenham uma hélice cilíndrica enrolada na linha de campo. É assim que elétrons do Sol descem pelas linhas da Terra até perto dos polos e acendem a aurora.',
      gancho: 'Para que serve esse raio?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Passo', em: 'p', d: 4, nota: 'Quanto avança por volta: velocidade paralela vezes o período.' }, { t: 'Campo B', em: 'b', d: 4, nota: 'A hélice se enrola em volta das linhas dele.' }, { t: 'Carga', em: 'q', d: 4, nota: 'Em verde, a parte da velocidade que nunca muda.' }],
      previsao: { pergunta: 'Dois íons, mesma carga e velocidade. O mais pesado faz…', opcoes: ['o raio maior', 'o raio menor'], certa: 0, porque: 'R = m·v/(q·B): com o resto igual, o raio acompanha a massa.' } },
    { trilho: 'A balança', quando: 'Depois de meia-volta', onde: 'No espectrômetro de massa', titulo: ['O campo separa', 'por peso.'], tom: 'bancada', lugar: massas, dura: 8,
      texto: 'Íons de carbono entram com a mesma velocidade e a mesma carga. O de massa 12 faz raio menor, o de massa 14 faz raio 14/12 maior. Depois de meia-volta, caem em pontos diferentes, a 2R da entrada. A posição diz a massa. É assim que se mede carbono-14 num osso ou se flagra doping na urina.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Entrada', em: 'e', d: 4, nota: 'Antes daqui, um filtro deixa passar uma só velocidade.' }, { t: 'Meia-volta', em: 'l', d: 4, nota: 'Campo saindo da tela: a força aponta para a direita.' }, { t: 'Detector', em: 'd', d: 4, nota: 'Distância até a entrada: 2R, o diâmetro. Não o raio.' }] },
  ],
  fecho: 'F = q·v·B·sen θ só existe em movimento e é sempre perpendicular: muda a direção, nunca a rapidez. Daí o círculo de raio m·v/(q·B).',
};
