import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { arco, pontilhado } from '../pecasQuimica';
import { astro } from '../pecasOrbita';
import { campo, corpo, cota, deCima, estrada, placar, rastro, RES, VEL, vetor } from '../pecasMecanica';
import { ACO, ACO_BOLA, ALTO, caixote, CORDA, MADEIRA } from '../pecasForca';

const { sin, cos, PI, min, max, sqrt, exp } = Math, Y = -2.7;
const FELTRO = { cor: '#1f7a55', mancha: '#17604a', manchas: .4, relevo: .06, grao: 18, contorno: .02, lustro: .04 };

/** Bilhar visto do lado: a branca para e a outra leva tudo. */
const troca: Lugar = v => {
  const po = poeira(v, 60, '#ffffff', .012), y = -1.9; chao(v, Y - .6, '#3a2c24', '#241a15'); v.malha(new THREE.BoxGeometry(6.4, .16, 2.6), FELTRO, { em: [6.2, y - .08, 0] }); v.muitas(new THREE.BoxGeometry(6.4, .3, .22), { ...MADEIRA, cor: '#6a3c22' }, 2, (i, o) => o.position.set(6.2, y - .02, i ? 1.4 : -1.4)); const d = .52, A = astro(v, 'bilhar-branca', d, [0, 0, 0], { borda: '#ffffff', lustro: 1.4 }), B = astro(v, 'bilhar-um', d, [0, 0, 0], { borda: '#ffffff', lustro: 1.4 }), V = [vetor(v, VEL, .05), vetor(v, VEL, .05)], xc = 6.0; let a = 4, b = 6; v.ponto('a', () => v3(a, y + d, .1)); v.ponto('b', () => v3(b, y + d, .1)); return t => { po(t); const s = (t + 3.1) % 6, T = 1.7, w = 1.1; a = s < T ? xc - d - (T - s) * w : xc - d; b = s < T ? xc : min(8.3, xc + (s - T) * w); A.parent!.position.set(a, y + d / 2, 0); B.parent!.position.set(b, y + d / 2, 0); A.rotation.z = -(a - 4) / d * 2; B.rotation.z = -(b - xc) / d * 2; V[0](v3(a - .1, y + d + .22, .1), v3(s < T ? .95 : 0, 0, 0)); V[1](v3(b - .1, y + d + .22, .1), v3(s < T || b >= 8.3 ? 0 : .95, 0, 0)); };
};
/** Berço de Newton: entra uma, sai uma; entram duas, saem duas. */
const berco: Lugar = v => {
  chao(v, Y - .15, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), n = 5, r = .225, L = 1.7, y0 = .12, X = Array.from({ length: n }, (_, i) => 5.9 + (i - 2) * r * 2), B = X.map(() => v.malha(bola(r, 50), ACO_BOLA)), c = v.fibras(n * 2, { ...CORDA, cor: '#c8d4e0' }, .008, 6); for (const z of [-.6, .6]) { v.muitas(new THREE.CylinderGeometry(.04, .04, 1, 18), ACO, 2, (i, o) => { o.position.set(5.9 + (i ? 1 : -1) * 1.7, (y0 + Y + .05) / 2, z); o.scale.y = y0 - Y; }); v.malha(new THREE.CylinderGeometry(.04, .04, 3.4, 18).rotateZ(PI / 2), ACO, { em: [5.9, y0, z] }); } v.malha(new THREE.BoxGeometry(3.9, .16, 1.6, 30, 1, 10), { ...MADEIRA, cor: '#5a3826' }, { em: [5.9, Y, 0] });
  v.ponto('a', () => B[0].position.clone().add(v3(-.1, .15, 0))); v.ponto('b', () => B[4].position.clone().add(v3(.1, .15, 0))); v.ponto('m', () => B[2].position.clone().add(v3(0, .2, 0))); return t => { po(t); const T = 2.75, f = (t + .9) % 11, k = f < 5.5 ? 1 : 2, w = .72 * cos(f * PI * 2 / T); X.forEach((x, i) => { const a = i < k ? max(0, w) * -1 : i >= n - k ? max(0, -w) : 0, p = v3(x + sin(a) * L, y0 - cos(a) * L, 0); B[i].position.copy(p); c.por(i * 2, v3(x, y0, -.6), p, 0); c.por(i * 2 + 1, v3(x, y0, .6), p, 0); }); c.pronto(); };
};
/** Os dois carros saem juntos: Q igual, energia pela metade. */
const engate: Lugar = v => {
  const C = campo(v, Y, 13); estrada(v, Y, 0); const L = 1.75, A = corpo(v, 'carro', L), B = corpo(v, 'carro', L, [0, 0, 0], { cor: '#8ab4ff' }), V = vetor(v, VEL, .05), h = 1.35, bx = [7.55, 8.15], yb = -1.15, col = [RES, '#ff8a5a'].map((cor, i) => v.malha(new THREE.BoxGeometry(.36, h, .3).translate(0, h / 2, 0), { cor, luz: .45, contorno: .5, borda: '#ffffff', relevo: 0, lustro: .5 }, { em: [bx[i], yb, 0] })), P = placar(v, ['20 m/s', '10 m/s'], .28, VEL, 5); v.muitas(new THREE.BoxGeometry(.4, h, .34), { cor: '#ffffff', opaco: .09, contorno: .8, relevo: 0, lustro: .4 }, 2, (i, o) => o.position.set(bx[i], yb + h / 2, 0), { ordem: 6 }); let a = 4, b = 6; const comp = 1.42; v.ponto('q', () => v3(bx[0], yb + h + .05, .2)); v.ponto('e', () => v3(bx[1], yb + .75, .2)); v.ponto('j', () => v3((a + b) / 2, Y + .65, .3));
  return t => { C.passo(t); const s = (t + 3.4) % 7, T = 1.2, x0 = 5.75, w = 1.05; a = s < T ? x0 - comp - (T - s) * w : x0 - comp + .08 + (s - T) * w / 2; b = s < T ? x0 : x0 + (s - T) * w / 2; A.position.set(a, Y, 0); B.position.set(b, Y, 0); const d = s < T ? 0 : 1; col[1].scale.y = d ? .5 : 1; V(v3(a - .2, Y + .95, .1), v3(d ? .55 : 1.1, 0, 0)); P(d, v3(a + .2, Y + 1.25, .1)); };
};
/** Cada quique devolve 64% da altura: e = 0,8. */
const quica: Lugar = v => {
  chao(v, Y - .1, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018); v.malha(new THREE.BoxGeometry(5.4, .12, 1.4, 40, 1, 10), { ...MADEIRA, cor: '#b88a54' }, { em: [6.0, Y - .06, 0] }); const H = 2.05, R = .2, x0 = 3.95, W = 4.3, alt = [H, H * .64, H * .64 ** 2, H * .64 ** 3], dur = [1, ...alt.slice(1).map(h => 2 * sqrt(h / H))], tot = dur.reduce((a, b) => a + b, 0), em = (u: number) => { let s = u * tot, x = x0 + u * W; if (s < 1) return v3(x, Y + R + H * (1 - s * s), 0); s -= 1; for (let i = 1; i < 4; i++) { if (s <= dur[i] + 1e-6) { const q = s / dur[i]; return v3(x, Y + R + alt[i] * 4 * q * (1 - q), 0); } s -= dur[i]; } return v3(x, Y + R, 0); }, r = rastro(v, 90, '#ffffff', em, .015), B = corpo(v, 'basquete', R * 2 * sqrt(3)), q = [cota(v, RES), cota(v, RES)], P = [placar(v, ['100 cm'], .23, RES, 4), placar(v, ['64 cm'], .23, RES, 4)]; const u1 = (1 + dur[1] / 2) / tot, x1 = x0 + u1 * W; v.ponto('v', () => v3(x0 + W / tot, Y + .12, .2)); v.ponto('b', () => B.position.clone().add(v3(0, .42, 0)));
  return t => { po(t); const u = min(1, ((t + 5.3) % 8) / 6.6); r(u); B.position.copy(em(u)).add(v3(0, -R, 0)); B.rotation.z = -t; q[0](v3(x0 - .32, Y + .02, 0), v3(x0 - .32, Y + H + R, 0), v3(1, 0, 0)); q[1](v3(x1, Y + .02, -.1), v3(x1, Y + alt[1] + R, -.1), v3(1, 0, 0)); P[0](0, v3(x0 - .05, Y + H + R + .22, 0)); P[1](0, v3(x1 + .42, Y + .6, 0)); };
};
/** Pêndulo balístico: primeiro o choque, depois a subida. */
const balistico: Lugar = v => {
  chao(v, Y - .35, '#3e4854', '#262e38'); const po = poeira(v, 130, '#dce8ff', .018), X = 6.4, y0 = .25, L = 1.75, w = .9, G = v.grupoVazio(), k = caixote(v, w, [0, 0, 0]); G.add(k); v.malha(new THREE.BoxGeometry(2.6, .13, .6, 24, 1, 4), MADEIRA, { em: [X, y0 + .06, 0] }); const c = v.fibras(2, CORDA, .018, 10), B = v.malha(new THREE.CapsuleGeometry(.055, .16, 10, 20).rotateZ(-PI / 2), { cor: '#d8a040', contorno: .7, borda: '#ffffff', lustro: 1.7, relevo: 0 }), V = vetor(v, VEL, .045), q = cota(v, RES), l = pontilhado(v, 1, 16, .013, { cor: '#ffffff' }), base = y0 - L - ALTO * w; let a = 0, xb = 4; v.ponto('b', () => v3(xb, B.position.y + .08, .1)); v.ponto('c', () => G.position.clone().add(v3(.1, .1, .4))); v.ponto('h', () => v3(X + 1.35, base + .3, .1));
  return t => { po(t); const s = (t + 3.0) % 6, T = 1.1, d = s - T; a = d < 0 ? 0 : .62 * sin(min(d, 1.3) / 1.3 * PI / 2); if (d > 1.3) a = .62 * cos((d - 1.3) * 1.35) * exp(-max(0, d - 2.6) * .4); G.position.set(X + sin(a) * L, y0 - cos(a) * L - ALTO * w, 0); [-.3, .3].forEach((x, i) => c.por(i, v3(X + x, y0, 0), v3(X + x + sin(a) * L, y0 - cos(a) * L + .02, 0), 0)); c.pronto(); xb = d < 0 ? X - w / 2 + d * 2.2 : X + sin(a) * L - w * .3; B.position.set(xb, d < 0 ? base + ALTO * w * .5 : G.position.y + ALTO * w * .5, 0); V(v3(xb + .16, base + ALTO * w * .5, .1), v3(d < 0 && xb < X - w / 2 - .8 ? .7 : 0, 0, 0)); const h = L * (1 - cos(.62)); l(0, v3(X - .2, base, .1), v3(X + 1.75, base, .1)); q(v3(X + 1.55, base, .1), v3(X + 1.55, base + h, .1), v3(1, 0, 0)); };
};
/** Bilhar de cima: massas iguais, choque elástico, saída em ângulo reto. */
const obliqua: Lugar = v => {
  const po = poeira(v, 50, '#ffffff', .012), y = -1.8, O = v3(5.55, y, .1); v.malha(new THREE.PlaneGeometry(40, 30, 4, 4).rotateX(-PI / 2), FELTRO, { em: [5, y - .19, 0] }); const d = .38, A = astro(v, 'bilhar-branca', d, [0, 0, 0], { borda: '#ffffff', lustro: 1.4 }), B = astro(v, 'bilhar-dois', d, [0, 0, 0], { borda: '#ffffff', lustro: 1.4 }), g = 37 * PI / 180, nB = v3(cos(g), 0, sin(g)), nA = v3(cos(PI / 2 - g), 0, -sin(PI / 2 - g)), pB = O.clone().addScaledVector(nB, d), ra = rastro(v, 34, '#ffffff', u => O.clone().add(v3(-1.9 + 1.9 * u, -.1, 0)), .018), r1 = rastro(v, 34, '#ffffff', u => O.clone().addScaledVector(nA, 1.7 * u).add(v3(0, -.1, 0)), .018), r2 = rastro(v, 34, '#8ab4ff', u => pB.clone().addScaledVector(nB, 2.0 * u).add(v3(0, -.1, 0)), .018), V = [vetor(v, VEL, .045), vetor(v, VEL, .045)]; arco(v, O.clone().add(v3(0, .02, 0)), nA, nB, .55, RES);
  v.ponto('a', () => A.parent!.position.clone().add(v3(0, .15, 0))); v.ponto('b', () => B.parent!.position.clone().add(v3(0, .15, 0))); v.ponto('ang', () => O.clone().add(v3(.62, .05, -.12))); return t => { po(t); const s = (t + 2.8) % 6, T = 1.7, w = 1.1, q = max(0, s - T); const a = s < T ? O.clone().add(v3(-(T - s) * w, 0, 0)) : O.clone().addScaledVector(nA, min(1.7, q * w * sin(g))), b = pB.clone().addScaledVector(nB, min(2.0, q * w * cos(g))); A.parent!.position.copy(a); B.parent!.position.copy(b); A.rotation.set(-q * 3, 0, -s * 4); B.rotation.set(q * 3, 0, -q * 4); ra(1); r1(q > 0 ? min(1, q * w * sin(g) / 1.7) : -1); r2(q > 0 ? min(1, q * w * cos(g) / 2.0) : -1); const up = v3(0, .3, 0); V[0](a.clone().add(up), s < T ? v3(.95, 0, 0) : nA.clone().multiplyScalar(.95 * sin(g))); V[1](b.clone().add(up), s < T ? v3(0, 0, 0) : nB.clone().multiplyScalar(.95 * cos(g))); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const colisoes: Mergulho = {
  id: 'summary-fisica-colisoes', materia: 'fisica', orgaos: ['bilhar-branca', 'bilhar-um', 'bilhar-dois', 'carro', 'basquete', 'caixa', 'arvore'], nome: 'O que sobra da batida',
  atos: [
    { trilho: 'A troca', quando: 'No choque de frente', onde: 'Na mesa de bilhar', titulo: ['Uma para.', 'A outra herda tudo.'], tom: 'campo', lugar: troca, dura: 8,
      texto: 'O choque dura tão pouco que as forças de fora quase não agem: a quantidade de movimento do par se conserva em toda colisão. Aqui, entre bolas iguais e muito duras, a energia cinética também. Só há um jeito de guardar as duas: a branca para e a amarela sai com a velocidade dela.',
      gancho: 'E se forem várias em fila?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Chega com v', em: 'a', d: 4, nota: 'Depois do choque fica parada, no lugar da batida.' }, { t: 'Sai com v', em: 'b', d: 4, nota: 'Só acontece assim com massas iguais e choque elástico.' }] },
    { trilho: 'O berço', quando: 'A cada batida', onde: 'No berço de Newton', titulo: ['Entra uma, sai uma.', 'Entram duas, saem duas.'], tom: 'noite', lugar: berco, dura: 11,
      texto: 'Por que nunca sai uma só com o dobro da velocidade? O Q fecharia: 2m·v = m·2v. A energia, não: sairia o dobro da que entrou. Só a saída com o mesmo número de bolas conserva as duas contas. Choque perfeitamente elástico é isto: Q e energia cinética iguais, antes e depois.',
      gancho: 'E quando os corpos grudam?', planos: plano, retrato: .4,
      rotulos: [{ t: 'Entra', em: 'a', d: 4, nota: 'Traz quantidade de movimento e energia cinética.' }, { t: 'Ficam paradas', em: 'm', d: 4, nota: 'Passam adiante o empurrão, de uma para a outra.' }, { t: 'Sai', em: 'b', d: 4, nota: 'Sobe quase à mesma altura: a perda é pequena.' }],
      previsao: { pergunta: 'Um carro bate em outro igual, parado, e os dois seguem presos. A energia cinética…', opcoes: ['cai pela metade', 'fica igual'], certa: 0, porque: 'Q se conserva, a energia não: metade amassou a lataria.' } },
    { trilho: 'O engate', quando: 'Logo depois da batida', onde: 'Em dois carros presos', titulo: ['O embalo fica.', 'Metade da energia, não.'], tom: 'tarde', lugar: engate, dura: 9,
      texto: 'Um carro de 1000 kg a 20 m/s bate num igual, parado, e os dois seguem juntos. Q era 20 mil, e agora move 2000 kg: 10 m/s. A energia era 200 mil joules e ficou em 100 mil. A outra metade virou lataria amassada, calor e som. Grudar é o choque que mais perde energia.',
      gancho: 'E entre um caso e outro?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Q: igual', em: 'q', d: 4, nota: '20.000 kg·m/s antes e depois, sem descontar nada.' }, { t: 'Energia: metade', em: 'e', d: 4, nota: 'De 200 kJ para 100 kJ. Não sumiu: mudou de forma.' }, { t: 'Velocidade comum', em: 'j', d: 4, nota: 'A marca do choque perfeitamente inelástico.' }] },
    { trilho: 'O quique', quando: 'De quique em quique', onde: 'Numa quadra de madeira', titulo: ['Cada volta', 'devolve um pouco menos.'], tom: 'bancada', lugar: quica, dura: 9,
      texto: 'O coeficiente de restituição compara a velocidade de afastamento com a de aproximação. Vale 1 no choque elástico e 0 quando gruda. Largada de 100 cm, esta bola volta a 64. Como v depende da raiz da altura, e = √0,64 = 0,8. Ela volta com 80% da velocidade e 64% da energia.',
      gancho: 'Dá para medir a velocidade de uma bala assim?', planos: plano, retrato: .7,
      rotulos: [{ t: 'e = 0,8', em: 'v', d: 4, nota: 'Chega a 4,5 m/s e sai a 3,6. É do par bola e piso.' }, { t: 'Cada vez mais baixo', em: 'b', d: 4, nota: '100, 64, 41, 26: sempre 64% da altura anterior.' }],
      previsao: { pergunta: 'A bala se aloja no bloco e os dois sobem. No choque, conserva-se…', opcoes: ['a energia', 'a quantidade de movimento'], certa: 1, porque: 'A bala gruda. A energia mecânica só vale depois, na subida.' } },
    { trilho: 'Dois tempos', quando: 'No choque e na subida', onde: 'No pêndulo balístico', titulo: ['Primeiro Q.', 'Depois energia.'], tom: 'torax', lugar: balistico, dura: 8,
      texto: 'Uma bala de 10 g entra num bloco de 990 g e os dois sobem 20 cm. Comece pelo fim. Na subida, vale a energia: v = √(2gh) = 2 m/s. No choque, vale só Q: 0,01 × v₀ = 1 × 2, e a bala vinha a 200 m/s. Usar energia direto no choque é o erro mais comum aqui.',
      gancho: 'E se não for de frente?', planos: plano, retrato: .5,
      rotulos: [{ t: 'A bala', em: 'b', d: 4, nota: 'Trazia 200 J. Depois do choque sobraram só 2.' }, { t: 'O bloco', em: 'c', d: 4, nota: 'Sai com 2 m/s, junto com a bala, e então sobe.' }, { t: 'h = 20 cm', em: 'h', d: 4, nota: 'A altura conta a velocidade logo depois do choque.' }] },
    { trilho: 'De lado', quando: 'No choque de raspão', onde: 'Na mesa vista de cima', titulo: ['As duas saem', 'em ângulo reto.'], tom: 'campo', lugar: obliqua, dura: 8,
      texto: 'Fora do centro, as duas se movem depois. Q se conserva em cada direção: some as setas da saída e sai a seta da entrada. A energia também se conserva, e v² = v₁² + v₂² é o teorema de Pitágoras. Por isso, com massas iguais e choque elástico, o ângulo entre elas é de 90°.',
      gancho: '', planos: alto, retrato: .6,
      rotulos: [{ t: 'A branca', em: 'a', d: 4, nota: 'Desviada: fica com a parte que não passou adiante.' }, { t: 'A azul', em: 'b', d: 4, nota: 'Sai na linha que une os centros na hora do toque.' }, { t: '90°', em: 'ang', d: 4, nota: 'Vale para massas iguais e a segunda bola parada.' }] },
  ],
  fecho: 'Toda batida guarda Q. A energia só fica inteira no choque elástico.',
};
