import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { cota, LUZ_A, LUZ_B } from '../pecasOtica';
import { ar, corda, mar, ONDA_A, ONDA_B, ONDA_C, ONDA_D, objeto, pontos } from '../pecasOnda';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

/** A crista corre para a direita; a gaivota só sobe e desce. */
const gaivota: Lugar = v => {
  const po = poeira(v, 90, '#e8fbff', .016), k = 2 * PI / 1.9, w = 1.7, y = -2.05, A = .2; mar(v, { w: 7.2, d: 5, em: [5.4, y, -.6], amp: A, altura: `float altura(vec2 p) { return ${A} * sin(${k.toFixed(4)} * (p.x + 5.4) - ${w.toFixed(3)} * tempo + .25 * sin(p.y * 1.3)); }` }); const G = objeto(v, 'gaivota', 1.7, [0, 0, 0], .5), X = 5.9, Z = .1, B = v.grupoVazio(); B.add(G); G.position.y -= .1; const C = pontos(v, 1, ONDA_A, .09), h = (x: number, t: number) => y + A * sin(k * x - w * t + .25 * sin((Z + .6) * 1.3)); let cx = 5; v.ponto('g', () => v3(X, B.position.y + 1.0, Z)); v.ponto('c', () => v3(cx, y + A + .05, .9));
  return t => { po(t); B.position.set(X, h(X, t), Z); B.rotation.z = Math.atan(A * k * cos(k * X - w * t)) * .8; cx = 3.9 + ((((w * t + PI / 2) / k - 3.9) % 1.9) + 1.9) % 1.9; C(0, v3(cx, y + A + .06, .9)); };
};
/** Em cima a corda vai de lado; embaixo o ar vai e volta. */
const direcoes: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), C = corda(v, 3.7, 8.1, { cor: ONDA_A, r: .04 }), a = ar(v, 3.7, 8.1, -1.95, .75, .9, 900), P = pontos(v, 2, ONDA_C, .1), k = 2 * PI / 1.5, w = 2.4; v.ponto('t', () => v3(5.2, -.1, 0)); v.ponto('l', () => v3(5.2, -1.55, .3));
  return t => { po(t); const f = (x: number) => .32 * sin(k * x - w * t), g = (x: number) => .16 * sin(k * x - w * t); C(x => -.5 + f(x)); a(g); P(0, v3(6.6, -.5 + f(6.6), .05)); P(1, v3(6.6 + g(6.6), -1.95, .5)); };
};
/** A luz cruza o vazio. O som, não. */
const vazio: Lugar = v => {
  const po = poeira(v, 170, '#ffffff', .014), S = v3(4.35, -.95, 0), T = v3(7.55, -.95, 0); criatura(v, 'sol', 1.7, { em: [S.x, S.y, 0] }, { luz: 1, contorno: .8, borda: '#fff0b8', relevo: 0 }); const g = criatura(v, 'terra', 1.45, { em: [T.x, T.y, 0] }, { contorno: .8, borda: '#8fc8ff', relevo: .02, luz: .25 }), L = [ONDA_A, ONDA_B, ONDA_C].map((c, i) => corda(v, 4.95, 7.05, { cor: c, r: .02, z: (i - 1) * .25, luz: 1.1, contorno: 0 })); v.ponto('v', () => v3(6.0, -1.35, 0)); v.ponto('l', () => v3(5.7, -.62, 0)); v.ponto('t', () => v3(T.x, T.y + .42, 0));
  return t => { po(t); g.rotation.y = t * .12; L.forEach((c, i) => c(x => S.y + (1 - i) * .16 + .09 * sin((14 + i * 6) * x - (14 + i * 6) * t * .4))); };
};
/** Régua sobre a onda: de crista a crista, e do meio à crista. */
const medidas: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 90, '#cfe8ff', .016), y = -1.15, A = .5, L = 1.7, k = 2 * PI / L, C = corda(v, 3.7, 8.1, { cor: LUZ_A, r: .042 }), m = cota(v, ['λ'], '#ffffff', .3, 3), Ta = placar(v, ['A'], .28, LUZ_B, 3), H = v.malha(new THREE.CylinderGeometry(.018, .018, 1, 10).translate(0, .5, 0), { cor: LUZ_B, luz: 1, contorno: 0, relevo: 0 }); v.malha(new THREE.CylinderGeometry(.008, .008, 4.6, 8).rotateZ(PI / 2), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0, opaco: .6 }, { em: [5.9, y, 0] }); let c = 4.4; v.ponto('c', () => v3(c + L, y + A, 0)); v.ponto('v', () => v3(c + L * .5, y - A - .42, 0)); v.ponto('a', () => v3(c - .1, y - .62, .1));
  return t => { po(t); const d = fase(t, 9, .3) * L; c = 3.95 + d; C(x => y + A * cos(k * (x - 3.95 - d))); m(c, c + L, y + A + .85); H.position.set(c, y, .05); H.scale.y = A; Ta(0, v3(c + .2, y + A * .45, .1)); };
};
/** Mesma corda, mesma velocidade: o dobro de voltas, metade do comprimento. */
const relacao: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 90, '#dcffe8', .016), Y = [-.6, -2.0], L = [2, 1], C = [ONDA_A, ONDA_D].map(c => corda(v, 3.7, 8.1, { cor: c, r: .038 })), m = [cota(v, ['λ = 2 m'], ONDA_A, .24, 7), cota(v, ['λ = 1 m'], ONDA_D, .24, 7)], T = placar(v, ['1 Hz', '2 Hz'], .28, '#ffffff', 5), T2 = placar(v, ['2 Hz'], .28, '#ffffff', 5), P = pontos(v, 2, '#ffffff', .08), vel = .55; v.ponto('a', () => v3(4.4, Y[0] + .32, 0)); v.ponto('b', () => v3(4.4, Y[1] + .32, 0));
  return t => { po(t); C.forEach((c, i) => { const f = (x: number) => Y[i] + .27 * cos(2 * PI / L[i] * (x - vel * t)); c(f); P(i, v3(7.7, f(7.7), .05)); const a = 5; m[i](a, a + L[i], Y[i] - .5); }); T(0, v3(7.7, Y[0] - .55, .1)); T2(0, v3(7.7, Y[1] - .55, .1)); };
};

export const ondasBase: Mergulho = {
  id: 'summary-fisica-conceitos-basicos', materia: 'fisica', orgaos: ['gaivota', 'sol', 'terra'], nome: 'O que a onda carrega',
  atos: [
    { trilho: 'A gaivota', quando: 'Quando a onda passa', onde: 'No mar aberto', titulo: ['A onda segue.', 'A gaivota fica.'], tom: 'ceu', lugar: gaivota, dura: 8, planos: mesa(14, 10), retrato: .5,
      texto: 'A crista corre para a direita. A gaivota sobe, desce e continua no mesmo lugar. A onda leva energia, não leva água. Cada pedaço do mar oscila e empurra o vizinho, que oscila um pouco depois. É esse atraso que parece um movimento para a frente. Vale para o mar, a corda, o som e a luz.',
      gancho: 'E toda onda balança para cima?', rotulos: [{ t: 'Gaivota', em: 'g', d: 4, nota: 'Mostra o que a água faz: sobe, desce e volta.' }, { t: 'Crista', em: 'c', d: 4, nota: 'Anda sem parar, mas é só a forma que anda.' }] },
    { trilho: 'Duas direções', quando: 'Na mesma cadência', onde: 'Na corda e no ar', titulo: ['Uma vai de lado.', 'A outra, para a frente.'], tom: 'noite', lugar: direcoes, dura: 8, planos: plano, retrato: .5,
      texto: 'Siga as duas bolinhas rosa. Na corda, ela sobe e desce, a 90° do rumo da onda: é uma onda transversal. No ar, ela vai e volta na mesma linha em que o som anda: é longitudinal, e o que se vê passar são apertos e folgas. A luz é transversal. O som no ar é longitudinal, sempre.',
      gancho: 'Toda onda precisa de um meio?', rotulos: [{ t: 'Transversal', em: 't', d: 4, nota: 'Vibra atravessada: só este tipo pode ser polarizado.' }, { t: 'Longitudinal', em: 'l', d: 4, nota: 'Vibra ao longo do rumo: compressões e rarefações.' }],
      previsao: { pergunta: 'Uma explosão na Lua seria ouvida na Terra?', opcoes: ['sim, bem fraca', 'não'], certa: 1, porque: 'No caminho não há matéria para vibrar. O clarão chegaria; o som, não.' } },
    { trilho: 'O vazio', quando: 'Há oito minutos', onde: 'Do Sol à Terra', titulo: ['A luz atravessa.', 'O som não sai do lugar.'], tom: 'aurora', lugar: vazio, dura: 8, planos: plano, retrato: .5,
      texto: 'Ondas mecânicas, como o som e as do mar, precisam de matéria: uma partícula empurra a outra. Ondas eletromagnéticas, como a luz e o rádio, são campos que oscilam, e campo existe no vazio. Entre o Sol e a Terra há 150 milhões de quilômetros quase sem nada. A luz faz isso em oito minutos.',
      gancho: 'Como se mede uma onda?', rotulos: [{ t: 'Luz', em: 'l', d: 4, nota: 'Campo elétrico e campo magnético, sem nada vibrando.' }, { t: 'Vácuo', em: 'v', d: 4, nota: 'É onde a luz anda mais depressa: 300 mil km/s.' }, { t: 'Terra', em: 't', d: 4, nota: 'Aqui há ar em volta, e só por isso existe som.' }] },
    { trilho: 'As medidas', quando: 'Com a régua na mão', onde: 'Sobre uma corda', titulo: ['Uma medida deitada.', 'Outra em pé.'], tom: 'ceu', lugar: medidas, dura: 9, planos: plano, retrato: .5,
      texto: 'De crista a crista, na horizontal, vai o comprimento de onda, λ. Do meio até a crista, na vertical, vai a amplitude, A. Não é do vale à crista: isso dá 2A. A amplitude fala da energia. Som mais forte, luz mais brilhante, mar mais bravo. Quanto tempo uma volta leva é o período, T.',
      gancho: 'E se a mão bater mais depressa?', rotulos: [{ t: 'Crista', em: 'c', d: 4, nota: 'O ponto mais alto. A próxima fica a um λ daqui.' }, { t: 'Vale', em: 'v', d: 4, nota: 'O ponto mais baixo, a meio λ da crista vizinha.' }, { t: 'Amplitude', em: 'a', d: 4, nota: 'Conta a partir do meio, da posição de equilíbrio.' }] },
    { trilho: 'A relação', quando: 'Ao dobrar o ritmo', onde: 'Em duas cordas iguais', titulo: ['Mais voltas.', 'Ondas mais curtas.'], tom: 'campo', lugar: relacao, dura: 8, planos: plano, retrato: .5,
      texto: 'As duas cordas são iguais, e nelas a onda anda a 2 m/s. Com 1 volta por segundo, cada onda tem 2 m. Com 2 voltas por segundo, tem 1 m. É a conta v = λ·f. O meio manda na velocidade, a fonte manda na frequência, e o comprimento de onda é o que sobra dos dois.',
      gancho: '', rotulos: [{ t: 'Um hertz', em: 'a', d: 4, nota: 'Uma oscilação por segundo: o período é de 1 s.' }, { t: 'Dois hertz', em: 'b', d: 4, nota: 'Aqui o período cai à metade: T = 1/f = 0,5 s.' }],
      previsao: { pergunta: 'Para a onda andar mais depressa na corda, é preciso…', opcoes: ['bater mais rápido', 'esticar mais a corda'], certa: 1, porque: 'A velocidade é do meio. Bater mais rápido só encurta a onda.' } },
  ],
  fecho: 'A onda leva energia e deixa a matéria no lugar. A fonte dá a frequência, o meio dá a velocidade, e v = λ·f amarra tudo.',
};
