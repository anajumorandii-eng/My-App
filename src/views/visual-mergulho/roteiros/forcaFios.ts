import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar, vetor } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase, linhas } from '../pecasCarga';
import { CORRENTE, mesa, ventilador } from '../pecasCircuito';
import { CAMPO_B, condutor, ferradura, FORCA_B, giros, NORTE, SUL } from '../pecasIma';

const { PI, sin, cos, max, min } = Math, Y = -2.6;

/** O balanço de fio salta para fora do ímã quando a corrente passa. */
const balanco: Lugar = v => {
  chao(v, Y - .3, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), F = ferradura(v, 2.5, [5.6, -1.55, 0]), G = v.grupoVazio({ em: [5.6, .25, 0] }), h = 1.78, z = .85, W = condutor(v, new THREE.CatmullRomCurve3([v3(0, 0, -z), v3(0, -h * .5, -z), v3(0, -h * .94, -z), v3(0, -h, -z * .9), v3(0, -h, 0), v3(0, -h, z * .9), v3(0, -h * .94, z), v3(0, -h * .5, z), v3(0, 0, z)], false, 'centripetal'), { n: 20, r: .045, pai: G }); v.malha(new THREE.CylinderGeometry(.05, .05, 2.1, 20).rotateX(PI / 2), { cor: '#9aa4b4', contorno: .5, lustro: 1.5, relevo: 0 }, { em: [5.6, .25, 0] }); const L = linhas(v, [-.25, .15, .5].map(x => [v3(5.6 + x, -.95, 0), v3(5.6 + x, -1.55, 0), v3(5.6 + x, -2.15, 0)]), CAMPO_B, .013, .55), S = vetor(v, FORCA_B, .055), T = placar(v, ['i = 0', 'F = B·i·L'], .3, '#ffffff', 7), meio = () => G.localToWorld(v3(0, -h, 0)); void F; let s = 0, a = -1; v.ponto('f', () => meio().add(v3(0, .02, 0))); v.ponto('b', () => v3(5.35, -1.15, 0)); v.ponto('n', () => v3(5.0, -.62, .2));
  return t => { po(t); L(t); const u = fase(t, 9, .3), g = u * 9 - 1.8, on = g > 0 && u < .84 ? 1 : 0, d = u * 9 - 7.56, k = on ? 1 - Math.exp(-g * 1.1) * cos(g * 3) : d > 0 ? Math.exp(-d * 1.1) * cos(d * 3) : 0; if (a >= 0) s += max(0, min(.1, t - a)) * .16 * on; a = t; G.rotation.z = .42 * k; W.anda(s, on ? 1 : .55); S(meio(), v3(.85 * on, 0, 0)); T(on, v3(7.35, -2.25, .3)); };
};
/** O mesmo fio em três ângulos: a força é inteira, metade e nenhuma. */
const angulo: Lugar = v => {
  chao(v, Y - .1, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), y = -1.95, L = linhas(v, [-1.3, -.65, 0, .65, 1.3].map(z => [v3(3.9, y, z), v3(5.8, y, z), v3(7.8, y, z)]), CAMPO_B, .013, .9), G = v.grupoVazio({ em: [5.8, y + .1, 0] }), W = condutor(v, new THREE.LineCurve3(v3(0, 0, -1.25), v3(0, 0, 1.25)), { n: 12, r: .06, pai: G }), S = [-.6, 0, .6].map(() => vetor(v, FORCA_B, .05)), T = placar(v, ['90°: F', '30°: F/2', '0°: zero'], .36, '#ffffff', 7); v.ponto('b', () => v3(4.1, y + .02, .65)); v.ponto('w', () => G.localToWorld(v3(0, .06, 1.1)));
  return t => { po(t); L(t); const u = fase(t, 12, .55), k = trecho(u, .26, .36) * 60 + trecho(u, .6, .7) * 30 - 90 * trecho(u, .93, 1), a = 90 - k; G.rotation.y = -k * PI / 180; W.anda(t * .14); [-.6, 0, .6].forEach((z, i) => S[i](G.localToWorld(v3(0, .06, z)), v3(0, 1.05 * sin(a * PI / 180), 0))); T(a > 60 ? 0 : a > 15 ? 1 : 2, v3(5.8, y - .1, 1.95)); };
};
const FLEXIVEL = 'uniform float dobra; vec3 forma(vec3 p) { p.x += dobra * cos(p.y * .98); return p; }';
/** Fio vertical que se curva para um lado, com as cargas acompanhando a curva. */
function fioMole(v: Vivo, x: number, y: number) {
  const dobra = { value: 0 }, H = 3.2, n = 13, o: OpcoesDoTecido = { cor: '#e08a4a', contorno: .8, borda: '#ffe8d0', lustro: 1.5, relevo: 0, opaco: .55, denso: true, forma: FLEXIVEL.replace('uniform float dobra; ', ''), cabeca: 'uniform float dobra;', uniforms: { dobra } }; v.malha(new THREE.CylinderGeometry(.065, .065, H, 18, 60), o, { em: [x, y, 0], ordem: 6 }); const M = v.muitas(bola(.085, 14), { cor: CORRENTE, luz: .8, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}, { ordem: 7 }), q = new THREE.Object3D();
  return (s: number, d: number) => { dobra.value = d; for (let i = 0; i < n; i++) { const u = (((i / n + s) % 1) + 1) % 1, h = (u - .5) * H; q.position.set(x + d * cos(h * .98), y + h, 0); q.scale.setScalar(max(.001, min(1, u * 14, (1 - u) * 14))); q.updateMatrix(); M.setMatrixAt(i, q.matrix); } M.instanceMatrix.needsUpdate = true; };
}
/** Cada fio mora no campo do outro. Sentidos iguais atraem, contrários repelem. */
const paralelos: Lugar = v => {
  chao(v, -3.0, '#2a4a5a', '#142430'); const po = poeira(v, 110, '#d8f0ff', .018), y = -1.25, X = [5.05, 6.45], W = X.map(x => fioMole(v, x, y)), g = giros(v, [.5, .95], v3(X[0], y - .7, 0), 3), F = X.map(() => vetor(v, FORCA_B, .055)), I = X.map(() => vetor(v, CORRENTE, .045)), T = placar(v, ['mesmo sentido', 'sentidos opostos'], .3, '#ffffff', 10); let s = 0, a = -1, r = 0; v.ponto('f', () => v3(X[0] + .1, y + .1, .1)); v.ponto('c', () => v3(X[0] - .95, y - .7, .1)); v.ponto('i', () => v3(X[1] + .32, y + 1.1, 0));
  return t => { po(t); const u = fase(t, 10, .15), k = trecho(u, .46, .54) - trecho(u, .95, 1), d = .3 * (1 - 2 * k), sg = 1 - 2 * k; if (a >= 0) { const e = max(0, min(.1, t - a)); s += e * .13; r += e * .13 * sg; } a = t; W[0](s, d); W[1](r, -d); g(t); X.forEach((x, i) => { const e = i ? -1 : 1; F[i](v3(x + e * d, y, .1), v3(e * .62 * sg, 0, 0)); I[i](v3(x + (i ? .32 : -.32), y + (i && sg < 0 ? 1.35 : .75), 0), v3(0, i ? .6 * sg : .6, 0)); }); T(k > .5 ? 1 : 0, v3(5.75, y - 1.35, .7)); };
};
/** Um lado sobe, o outro desce. O comutador troca a corrente a cada meia volta, e o giro continua. */
const espiraQueGira: Lugar = v => {
  chao(v, Y - .2, '#4a2a34', '#2c1820'); const po = poeira(v, 110, '#ffdce4', .018), C = v3(5.75, -1.2, 0), w = .72, z = .85, o: Partial<OpcoesDoTecido> = { contorno: .5, borda: '#ffffff', lustro: 1.3, relevo: .01, luz: .08 }; [[-1, NORTE], [1, SUL]].forEach(([s, c]) => v.malha(caixa(.62, 1.3, 1.7, .08, 26), { cor: c as string, ...o }, { em: [C.x + (s as number) * 1.62, C.y, -.1] })); const e = [placar(v, ['N'], .5, '#ffffff', 1.5), placar(v, ['S'], .5, '#ffffff', 1.5)], L = linhas(v, [-.42, .42].map(h => [v3(C.x - 1.25, C.y + h, -.4), v3(C.x, C.y + h, -.4), v3(C.x + 1.25, C.y + h, -.4)]), CAMPO_B, .012, .85), G = v.grupoVazio({ em: [C.x, C.y, 0] }), W = condutor(v, new THREE.CatmullRomCurve3([v3(.08, 0, 1.25), v3(.08, 0, z + .1), v3(.2, 0, z), v3(w * .9, 0, z), v3(w, 0, z * .85), v3(w, 0, 0), v3(w, 0, -z * .85), v3(w * .9, 0, -z), v3(0, 0, -z), v3(-w * .9, 0, -z), v3(-w, 0, -z * .85), v3(-w, 0, 0), v3(-w, 0, z * .85), v3(-w * .9, 0, z), v3(-.2, 0, z), v3(-.08, 0, z + .1), v3(-.08, 0, 1.25)], false, 'centripetal'), { n: 26, r: .045, pai: G }); [0, PI].forEach(a => v.malha(new THREE.CylinderGeometry(.17, .17, .3, 30, 1, false, a + .12, PI - .24).rotateX(PI / 2), { cor: '#d8a24a', contorno: .5, borda: '#fff0c8', lustro: 1.8, relevo: 0, lado: THREE.DoubleSide }, { pai: G, em: [0, 0, 1.35] })); [1, -1].forEach(s => v.malha(new THREE.BoxGeometry(.2, .13, .2), { cor: '#2c3444', contorno: .5, lustro: .8, relevo: 0 }, { em: [C.x + s * .29, C.y, 1.35] })); const F = [1, -1].map(() => vetor(v, FORCA_B, .055)); let s = 0, q = -1; v.ponto('f', () => G.localToWorld(v3(cos(G.rotation.z) > 0 ? w : -w, 0, .1))); v.ponto('c', () => v3(C.x, C.y - .1, 1.5)); v.ponto('n', () => v3(C.x - 1.62, C.y + .65, 0));
  return t => { po(t); L(t); const a = (t - 21) * .95 + .5, sg = cos(a) >= 0 ? 1 : -1; G.rotation.z = a; if (q >= 0) s -= max(0, min(.1, t - q)) * .09 * sg; q = t; W.anda(s); [1, -1].forEach((l, i) => F[i](G.localToWorld(v3(l * w, 0, 0)), v3(0, l * sg * .8, 0))); e[0](0, v3(C.x - 1.62, C.y, .8)); e[1](0, v3(C.x + 1.62, C.y, .8)); };
};
/** O mesmo princípio dentro das máquinas de casa e da fábrica. */
const maquinas: Lugar = v => { chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), V = ventilador(v, 2.7, { em: [4.85, Y - .03, .1], gira: [0, .15, 0] }), M = v.grupoVazio({ em: [7.05, 0, -.2], gira: [0, -.7, 0] }); encosta(criatura(v, 'motor', 2.5, { pai: M }, { contorno: .4, lustro: .8, relevo: .02 }), Y - .04); v.ponto('v', () => V.eixo().add(v3(0, .75, .1))); v.ponto('m', () => v3(7.05, Y + 1.45, 0)); return t => { po(t); V.gira(-t * 6); }; };

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const forcaFios: Mergulho = {
  id: 'summary-fisica-analise-de-forca-magnetica-em-fios-percorridos-por-correntes-continuas', materia: 'fisica', orgaos: ['ima', 'motor', 'ventilador'], nome: 'O fio que salta',
  atos: [
    { trilho: 'O salto', quando: 'Ao ligar a corrente', onde: 'Entre os polos do ímã', titulo: ['O fio balança', 'sem ninguém tocar.'], tom: 'bancada', lugar: balanco, dura: 9,
      texto: 'O campo do ímã empurra cada elétron que anda no fio. Eles não saem do metal, então empurram o fio inteiro. A força é F = B·i·L·sen θ, com L só do trecho dentro do campo. Com 0,2 T, 5 A e 10 cm, dá 0,1 N: o peso de umas dez gramas. Pouco, mas o bastante para o fio saltar.',
      gancho: 'E se o fio estiver torto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Fio', em: 'f', d: 4, nota: 'A força é perpendicular ao fio e perpendicular ao campo.' }, { t: 'Campo B', em: 'b', d: 4, nota: 'Vai do norte para o sul, de um braço ao outro do ímã.' }, { t: 'Ímã', em: 'n', d: 4, nota: 'Ele também é empurrado, com a mesma força, ao contrário.' }] },
    { trilho: 'O ângulo', quando: 'Ao girar o fio', onde: 'Num campo uniforme', titulo: ['Atravessado, tudo.', 'Alinhado, nada.'], tom: 'noite', lugar: angulo, dura: 12,
      texto: 'O ângulo θ fica entre o fio e o campo. A 90°, sen θ = 1, e a força é máxima. A 30°, sen θ = 0,5: metade. A 0°, o fio está ao longo das linhas, e a força some, mesmo com corrente alta. Cuidado com o enunciado: às vezes o ângulo dado é com a perpendicular, e aí entra o complementar.',
      gancho: 'Precisa de ímã para isso?', planos: mesa(34, 9.6), retrato: .5,
      rotulos: [{ t: 'Campo', em: 'b', d: 4, nota: 'Horizontal e igual em toda a região: B não muda aqui.' }, { t: 'Fio', em: 'w', d: 4, nota: 'Só a parte dele que cruza as linhas conta para F.' }],
      previsao: { pergunta: 'Dois fios paralelos com correntes no mesmo sentido…', opcoes: ['se atraem', 'se repelem'], certa: 0, porque: 'É o contrário das cargas: aqui, sentidos iguais se atraem.' } },
    { trilho: 'Dois fios', quando: 'Lado a lado', onde: 'Sem nenhum ímã', titulo: ['Iguais se atraem.', 'Opostos se repelem.'], tom: 'ceu', lugar: paralelos, dura: 10,
      texto: 'Um fio cria campo, o outro está dentro dele e tem corrente: sofre força. E vice-versa, com o mesmo valor, pela terceira lei. Por metro, F/L = μ₀·i₁·i₂/(2π·d). Com 10 A em cada um e 1 cm entre eles, são 2 milésimos de newton por metro. Correntes no mesmo sentido atraem; opostas, repelem.',
      gancho: 'Dá para fazer girar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Força', em: 'f', d: 4, nota: 'Igual nos dois fios, mesmo que as correntes sejam diferentes.' }, { t: 'Campo de um', em: 'c', d: 4, nota: 'Dá a volta no fio e atravessa o vizinho a 90°.' }, { t: 'Corrente', em: 'i', d: 4, nota: 'Ao inverter só esta, a atração vira repulsão.' }] },
    { trilho: 'A espira', quando: 'A cada meia-volta', onde: 'Entre dois polos', titulo: ['Um lado sobe.', 'O outro desce.'], tom: 'aurora', lugar: espiraQueGira, dura: 8,
      texto: 'Nos dois lados da espira a corrente vai em sentidos opostos. As forças também: uma sobe, a outra desce. A soma é zero, mas o par faz girar. Na metade da volta, o giro se inverteria. O comutador, um anel partido, troca o sentido da corrente bem nessa hora. A espira continua. É um motor.',
      gancho: 'Onde isso está na sua casa?', planos: mesa(30, 9.4), retrato: .5,
      rotulos: [{ t: 'Força', em: 'f', d: 4, nota: 'F = B·i·L neste lado. No outro, igual e contrária.' }, { t: 'Comutador', em: 'c', d: 4, nota: 'Anel partido em dois: inverte a corrente a cada 180°.' }, { t: 'Polo norte', em: 'n', d: 4, nota: 'O campo atravessa a espira daqui até o polo sul.' }],
      previsao: { pergunta: 'Um motor transforma energia…', opcoes: ['mecânica em elétrica', 'elétrica em mecânica'], certa: 1, porque: 'O caminho contrário é o do gerador, com a mesma montagem.' } },
    { trilho: 'O motor', quando: 'Ao ligar na tomada', onde: 'Em casa e na fábrica', titulo: ['Muitas espiras.', 'Um eixo só.'], tom: 'campo', lugar: maquinas, dura: 8,
      texto: 'Um motor de verdade tem centenas de voltas de fio enroladas em ferro, em vários ângulos, para o giro não falhar. Muitos trocam o ímã por eletroímãs. O princípio é o mesmo no ventilador, no liquidificador, no metrô e no carro elétrico: corrente, campo e uma força atravessada. No alto-falante, ela empurra o cone.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ventilador', em: 'v', d: 4, nota: 'O eixo do motor segura as pás, atrás da grade.' }, { t: 'Motor industrial', em: 'm', d: 4, nota: 'Rende perto de 90%: um dos melhores conversores que há.' }] },
  ],
  fecho: 'F = B·i·L·sen θ, perpendicular ao fio e ao campo. Dois lados com forças opostas fazem a espira girar: é o motor.',
};
