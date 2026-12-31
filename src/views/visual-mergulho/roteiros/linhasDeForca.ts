import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar, vetor } from '../pecasMecanica';
import { CAMPO, campoDe, carga, casca, contorno, EQUI, espalha, FORCA, leque, linhas, nivel, placa, tracar, type Fonte } from '../pecasCarga';

const { sin, cos, PI } = Math, Y = -2.7, C = v3(5.85, -1.35, 0), circ = (c: THREE.Vector3, r: number) => new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => v3(c.x + r * cos(i * PI / 30), c.y + r * sin(i * PI / 30), c.z)), true);

/** Saem da positiva, chegam à negativa; o campo é a tangente. */
const regras: Lugar = v => {
  chao(v, Y - .8, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), d = 1.2, F: Fonte[] = [[C.x - d, C.y, 0, 1], [C.x + d, C.y, 0, -1]]; carga(v, 1, .3, [C.x - d, C.y, 0]); carga(v, -1, .3, [C.x + d, C.y, 0]); const L = tracar(F, leque([18, 45, 75], 7, .2).map(q => q.multiplyScalar(.3).add(v3(C.x - d, C.y, 0))), { centro: C, alcance: 3.4, r: .28 }), anda = linhas(v, L, CAMPO, .014, .5), K = new THREE.CatmullRomCurve3([...tracar(F, [v3(C.x - d + .3 * cos(1.15), C.y + .3 * sin(1.15), 0)], { centro: C, alcance: 4, r: .28 })[0]], false, 'centripetal'); linhas(v, [K.getPoints(60)], FORCA, .02, .02); const E = vetor(v, FORCA, .045); let u = .4; v.ponto('n', () => v3(C.x - d, C.y + .3, .15)); v.ponto('m', () => v3(C.x + d, C.y + .3, .15)); v.ponto('t', () => K.getPointAt(u).addScaledVector(K.getTangentAt(u), .5));
  return t => { po(t); anda(t); u = .47 + .3 * sin((t - 21) * .55); E(K.getPointAt(u), K.getTangentAt(u).multiplyScalar(.62)); };
};
/** Carga dobrada, linhas dobradas: metade chega à outra, metade segue. */
const contar: Lugar = v => {
  chao(v, Y - .8, '#4c4038', '#30261f'); const po = poeira(v, 130, '#ffe8c8', .018), d = .95, A = v3(C.x - d, C.y, 0), B = v3(C.x + d, C.y, 0), F: Fonte[] = [[A.x, A.y, 0, 2], [B.x, B.y, 0, -1]]; carga(v, 1, .36, [A.x, A.y, 0]); carga(v, -1, .25, [B.x, B.y, 0]); const T = tracar(F, espalha(32).map(q => q.multiplyScalar(.36).add(A)), { centro: C, alcance: 2.15, r: .24 }), fim = (l: readonly THREE.Vector3[]) => l[l.length - 1].distanceTo(B) < .3, a = linhas(v, T.filter(fim), CAMPO, .014, .5), b = linhas(v, T.filter(l => !fim(l)), '#ff9ad0', .014, .7), P = placar(v, ['+2q'], .34, '#ffffff', 3), Q = placar(v, ['−q'], .3, '#ffffff', 3); v.ponto('a', () => v3(C.x + .1, C.y + .12, .2)); v.ponto('b', () => v3(C.x - 1.75, C.y + 1.0, .2)); return t => { po(t); a(t); b(t); P(0, v3(A.x + .02, A.y - .56, 1.05)); Q(0, v3(B.x + .05, B.y - .5, .5)); };
};
/** De 20 em 20 volts: apertadas perto, folgadas longe. */
const cascas: Lugar = v => {
  chao(v, Y - .8, '#2f4a3a', '#1c3024'); const po = poeira(v, 130, '#dcffe8', .018), V = [100, 80, 60, 40, 25], R = V.map(x => 45 / x); carga(v, 1, .26, [C.x, C.y, 0]); R.forEach(r => { casca(v, r, [C.x, C.y, 0], EQUI, .07); contorno(v, circ(C, r), .012); }); const anda = linhas(v, espalha(18).map(q => [q.clone().multiplyScalar(.28).add(C), q.clone().multiplyScalar(1).add(C), q.clone().multiplyScalar(1.95).add(C)]), CAMPO, .008, .93); const T = V.map(x => placar(v, [`${x} V`], .19, '#eafff0', 5)); v.ponto('p', () => v3(C.x - R[1], C.y + .02, .1)); v.ponto('l', () => v3(C.x - R[4] * .9, C.y - R[4] * .42, .1)); return t => { po(t); anda(t); T.forEach((f, i) => { const g = [1.15, -1.5, -.6, -.05, .32][i]; f(0, v3(C.x + R[i] * cos(g) + .12, C.y + R[i] * sin(g), .35 + R[i] * .1)); }); };
};
/** Onde quer que se cruzem, linha e equipotencial formam 90°. */
const cruzam: Lugar = v => {
  chao(v, Y - .8, '#3a3458', '#24203e'); const po = poeira(v, 130, '#e0d8ff', .018), d = 1.1, F: Fonte[] = [[C.x - d, C.y, 0, 1], [C.x + d, C.y, 0, -1]]; carga(v, 1, .22, [C.x - d, C.y, 0]); carga(v, -1, .22, [C.x + d, C.y, 0]); const anda = linhas(v, tracar(F, leque([12, 32, 54, 78, 104], 2, 0).map(q => q.multiplyScalar(.22).add(v3(C.x - d, C.y, 0))), { centro: C, alcance: 3.2, r: .2 }), CAMPO, .012, .5); [.36, .55, .78].forEach(x => { contorno(v, nivel(F, v3(C.x - d + x, C.y, 0))); contorno(v, nivel(F, v3(C.x + d - x, C.y, 0))); }); contorno(v, new THREE.LineCurve3(v3(C.x, C.y - 1.45, 0), v3(C.x, C.y + 1.45, 0)), .013, false); const c = nivel(F, v3(C.x - d + .78, C.y, 0)), E = vetor(v, FORCA, .04), q = v.grupoVazio(), o = { cor: FORCA, luz: 1, contorno: 0, relevo: 0 }; v.malha(new THREE.BoxGeometry(.2, .024, .024), o, { pai: q, em: [.1, .2, 0] }); v.malha(new THREE.BoxGeometry(.024, .2, .024), o, { pai: q, em: [.2, .1, 0] }); const e = v3(); let p = v3(); v.ponto('r', () => p); v.ponto('z', () => v3(C.x, C.y + 1.4, 0)); v.ponto('a', () => v3(C.x + d + .5, C.y - .62, 0));
  return t => { po(t); anda(t); p = c.getPointAt((.27 + .09 * sin((t - 21) * .5) + 1) % 1); campoDe(F, p, e).normalize(); E(p, e.clone().multiplyScalar(.7)); q.position.copy(p).setZ(.03); q.rotation.z = Math.atan2(e.y, e.x); };
};
/** As três figuras que caem em prova. */
const figuras: Lugar = v => {
  chao(v, Y - .5, '#2a4a5a', '#142430'); const po = poeira(v, 130, '#d8f0ff', .018), X = [4.15, 5.65, 7.0], y = C.y, a = v3(X[0], y, 0); carga(v, 1, .15, [X[0], y, 0]); const R = linhas(v, Array.from({ length: 12 }, (_, i) => { const q = v3(cos(i * PI / 6), sin(i * PI / 6), 0); return [q.clone().multiplyScalar(.17).add(a), q.clone().multiplyScalar(.45).add(a), q.clone().multiplyScalar(.74).add(a)]; }), CAMPO, .011, .7); [.3, .42, .64].forEach(r => contorno(v, circ(a, r), .01)); placa(v, true, [.07, 1.35, .5], [X[1] - .6, y, 0]); placa(v, false, [.07, 1.35, .5], [X[1] + .6, y, 0]); const U = linhas(v, [-.5, -.25, 0, .25, .5].map(h => [v3(X[1] - .56, y + h, 0), v3(X[1], y + h, 0), v3(X[1] + .56, y + h, 0)]), CAMPO, .011, .6); [-.3, 0, .3].forEach(x => contorno(v, new THREE.LineCurve3(v3(X[1] + x, y - .62, 0), v3(X[1] + x, y + .62, 0)), .01, false)); const d = .4, F: Fonte[] = [[X[2] - d, y, 0, 1], [X[2] + d, y, 0, -1]]; carga(v, 1, .13, [X[2] - d, y, 0]); carga(v, -1, .13, [X[2] + d, y, 0]); const D = linhas(v, tracar(F, leque([15, 42, 72], 2, 0).map(q => q.multiplyScalar(.13).add(v3(X[2] - d, y, 0))), { centro: v3(X[2], y, 0), alcance: 1.3, r: .12 }), CAMPO, .011, .5); [.18, .27].forEach(x => { contorno(v, nivel(F, v3(X[2] - d + x, y, 0), .015), .01); contorno(v, nivel(F, v3(X[2] + d - x, y, 0), .015), .01); }); v.ponto('r', () => v3(X[0], y + .74, 0)); v.ponto('u', () => v3(X[1], y + .68, 0)); v.ponto('d', () => v3(X[2], y + .72, 0)); return t => { po(t); R(t); U(t); D(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), frente = vista(8, 8, 10.2, [5.5, -1.1, 0]);
export const linhasDeForca: Mergulho = {
  id: 'summary-fisica-mapeamento-do-campo-eletrico-linhas-de-forca-e-superficies-equipotenciais', materia: 'fisica', nome: 'O mapa do campo',
  atos: [
    { trilho: 'As linhas', quando: 'De uma até a outra', onde: 'Entre + e −', titulo: ['Saem de uma.', 'Chegam na outra.'], tom: 'noite', lugar: regras, dura: 12,
      texto: 'As linhas de campo são um desenho, não um objeto. Nascem nas cargas positivas ou vêm do infinito; terminam nas negativas ou vão para o infinito. Em cada ponto, o campo é tangente à linha. E elas nunca se cruzam: no cruzamento, o campo teria duas direções ao mesmo tempo.',
      gancho: 'E quantas linhas se desenham?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Nascem', em: 'n', d: 4, nota: 'Na carga positiva, sempre saindo da superfície.' }, { t: 'Terminam', em: 'm', d: 4, nota: 'Na carga negativa, sempre entrando na superfície.' }, { t: 'Campo', em: 't', d: 4, nota: 'A seta encosta na linha: tangente, em todo ponto.' }],
      previsao: { pergunta: 'Onde as linhas estão mais juntas, o campo é…', opcoes: ['mais fraco', 'mais intenso'], certa: 1, porque: 'A quantidade de linhas por área mostra a intensidade.' } },
    { trilho: 'A contagem', quando: 'Com cargas diferentes', onde: 'Entre +2q e −q', titulo: ['Saem duas.', 'Chega uma.'], tom: 'bancada', lugar: contar, dura: 12,
      texto: 'O número de linhas é proporcional à carga. Da carga +2q sai o dobro das que chegam a −q. Metade termina na negativa; a outra metade vai embora, para o infinito. Numa figura de prova, conte as linhas: a carga com mais linhas é a maior. E, onde elas se apertam, o campo é mais forte.',
      gancho: 'E o potencial, como se desenha?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Terminam na −q', em: 'a', d: 4, nota: 'Amarelas: metade das que saíram. É aqui que o campo aperta.' }, { t: 'Vão embora', em: 'b', d: 4, nota: 'Rosa: sobram porque a carga total não é zero.' }] },
    { trilho: 'As cascas', quando: 'A cada passo de volts', onde: 'Em volta de uma carga', titulo: ['Mesmo potencial,', 'mesma casca.'], tom: 'campo', lugar: cascas, dura: 12,
      texto: 'Equipotencial é a superfície em que todos os pontos têm o mesmo potencial. Em volta de uma carga, são esferas. De 100 para 80 V, a distância é curta; de 60 para 40 V, bem maior. Cascas apertadas indicam campo intenso; cascas folgadas, campo fraco. O campo aponta do valor maior para o menor.',
      gancho: 'Como as duas famílias se encontram?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Apertadas', em: 'p', d: 4, nota: 'O potencial muda depressa: campo intenso.' }, { t: 'Folgadas', em: 'l', d: 4, nota: 'O potencial muda devagar: aqui o campo é fraco.' }],
      previsao: { pergunta: 'Linhas de campo e equipotenciais se cruzam…', opcoes: ['sempre a 90°', 'em qualquer ângulo'], certa: 0, porque: 'Andar na equipotencial não realiza trabalho, então o campo é perpendicular a ela.' } },
    { trilho: 'O cruzamento', quando: 'Em todo encontro', onde: 'No par + e −', titulo: ['Podem entortar.', 'O ângulo, não.'], tom: 'aurora', lugar: cruzam, dura: 12,
      texto: 'As linhas amarelas se curvam, as verdes também, mas no encontro o ângulo é sempre reto. Sobre a verde o potencial não muda, e o trabalho é zero: só pode ser assim se a força for perpendicular. Com isso, basta ter uma família desenhada para deduzir a outra.',
      gancho: 'Quais desenhos valem decorar?', planos: frente, retrato: .5,
      rotulos: [{ t: '90°', em: 'r', d: 4, nota: 'Vale em qualquer ponto e em qualquer configuração.' }, { t: 'Zero volt', em: 'z', d: 4, nota: 'No plano do meio, os potenciais +V e −V se anulam.' }, { t: 'Equipotencial', em: 'a', d: 4, nota: 'Em volta da negativa, os valores são negativos.' }] },
    { trilho: 'As três', quando: 'Na hora da prova', onde: 'Lado a lado', titulo: ['Três figuras.', 'Bata o olho.'], tom: 'ceu', lugar: figuras, dura: 12,
      texto: 'Uma carga: linhas em raios e círculos em volta. Duas placas: linhas paralelas, no mesmo espaçamento, campo uniforme. Cargas opostas: arcos de uma até a outra. Reconheça a figura primeiro; a conta vem depois.',
      gancho: '', planos: frente, retrato: .5,
      rotulos: [{ t: 'Radial', em: 'r', d: 4, nota: 'Uma carga só. O campo cai com o quadrado da distância.' }, { t: 'Uniforme', em: 'u', d: 4, nota: 'Longe das bordas, o campo é igual em todo lugar.' }, { t: 'Dipolo', em: 'd', d: 4, nota: 'Mais intenso perto das cargas, mais fraco no meio.' }] },
  ],
  fecho: 'Amarela mostra para onde empurra; verde mostra onde o potencial é igual. Entre elas, sempre 90°.',
};
