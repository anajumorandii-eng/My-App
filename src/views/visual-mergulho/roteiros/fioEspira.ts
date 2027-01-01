import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { deCima, grafico, placar, vetor } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase, linhas } from '../pecasCarga';
import { pilhaPalito, prego } from '../pecasEletro';
import { chave, CORRENTE, laco, mesa } from '../pecasCircuito';
import { agulhas, bussola, CAMPO_B, condutor, espira, fechar, giros, helice } from '../pecasIma';

const { PI, sin, cos, max } = Math, Y = -2.6;

/** 1820: a agulha gira quando o circuito fecha. */
const oersted: Lugar = v => {
  chao(v, -2.55, '#4c3420', '#2c1e12'); const po = poeira(v, 110, '#ffe8c8', .018), B = bussola(v, .8, [5.15, -2.1, .1]), y = -1.35, F = laco(v, [v3(5.15, y, 1.25), v3(7.6, y, 1.25), v3(7.6, y, -1.15), v3(5.15, y, -1.15)], { n: 34, r: .045 }), K = chave(v, .6, { em: [6.5, y - .06, 1.25] }); pilhaPalito(v, 1.25, { em: [7.6, y + .02, .05], gira: [PI / 2, 0, 0] }); let s = 0, a = -1; v.ponto('f', () => v3(5.15, y + .05, -.75)); v.ponto('a', () => B.ponta().add(v3(0, .05, 0))); v.ponto('c', () => v3(6.55, y + .1, 1.25));
  return t => { po(t); const f = fase(t, 9, .3), k = trecho(f, .2, .28) - trecho(f, .82, .88), g = f * 9 - 2.2; if (a >= 0) s += max(0, Math.min(.1, t - a)) * .07 * k; a = t; K.poe(k); F.anda(-s, k > .5 ? 1 : 1); B.aponta(k * (.95 + (g > 0 ? .5 * Math.exp(-g * .9) * cos(g * 4) : 0))); };
};
/** O campo dá voltas no fio. Agulhas em qualquer lado ficam tangentes ao círculo. */
const circulos: Lugar = v => {
  chao(v, Y - .3, '#1f3a5a', '#132640'); const po = poeira(v, 120, '#cfe8ff', .018), C = v3(5.8, -1.65, 0), F = condutor(v, new THREE.LineCurve3(v3(C.x, -2.9, 0), v3(C.x, .35, 0)), { n: 12, r: .07 }), R = [.55, 1.05, 1.6], g = giros(v, R, C), A = agulhas(v, 6, .4), S = vetor(v, CORRENTE, .05), d = v3(); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + .5, r = 1.32; A(i, v3(C.x + r * cos(a), C.y, -r * sin(a)), d.set(-sin(a), 0, -cos(a))); } v.ponto('c', () => v3(C.x, .1, 0)); v.ponto('b', () => v3(C.x + 1.6, C.y, .1)); v.ponto('a', () => v3(C.x + 1.32 * cos(.5 + PI), C.y + .05, -1.32 * sin(.5 + PI))); return t => { po(t); F.anda(t * .12); g(t); S(v3(C.x + .28, -.5, 0), v3(0, .7, 0)); };
};
/** O dobro da distância, metade do campo. A 4 cm, empata com a Terra. */
const distancia: Lugar = v => { chao(v, Y - .3, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), g = grafico(v, { em: [4.45, -2.35, 0], w: 3.0, h: 1.95, T: 8.4, Y: [0, 215], nomes: ['r', 'B'], curvas: [{ f: r => 200 / r, cor: CAMPO_B, de: .95 }, { f: () => 50, cor: '#8df0a0' }], marcas: [['200', -.75, 200], ['100', -.75, 100], ['50', -.6, 50], ['1 cm', 1, -16], ['2 cm', 2.4, -16], ['4 cm', 4.2, -16]] }); v.ponto('u', () => g.em(1.0)); v.ponto('d', () => g.em(2.05)); v.ponto('t', () => g.em(6.3, 1)); return t => { po(t); g.poe(4.4 + 3.4 * sin((t - 21) * .6 - .9)); }; };
/** Enrole o fio num círculo: todos os pedaços empurram o campo para o mesmo lado no centro. */
const volta: Lugar = v => {
  chao(v, -2.95, '#4a3448', '#2c1f2c'); const po = poeira(v, 120, '#ffe0f4', .018), C = v3(5.8, -1.1, 0), e = v3(.8, 0, .6), R = .78, P = espira(C, R, e), F = condutor(v, new THREE.CatmullRomCurve3(P.slice(0, -1), true, 'centripetal'), { n: 26, r: .06, fechado: true }), T = fechar([P], [.1, .32, .52, -.1, -.32, -.52].map(k => v3(C.x, C.y + k, 0)), C, 2.1), L = linhas(v, T, CAMPO_B, .013, .5), S = vetor(v, '#ffffff', .05); v.ponto('i', () => v3(C.x, C.y + R, 0)); v.ponto('b', () => v3(C.x + .8, C.y + .06, .6)); v.ponto('n', () => v3(C.x + 1.3, C.y - .6, .95)); return t => { po(t); L(t); F.anda(t * .06); S(C, e.clone().multiplyScalar(.95 + .1 * sin(t * 3))); };
};
/** Muitas voltas e um miolo de ferro: um ímã que liga e desliga. */
const eletroima: Lugar = v => {
  chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), C = v3(5.8, -1.05, 0), W = 2.1, P = helice(C, .42, W, 12), F = condutor(v, new THREE.CatmullRomCurve3(P, false, 'centripetal'), { n: 60, r: .045, passos: 900, opaco: .9 }), T = fechar([P], [0, .24, -.24].map(k => v3(C.x, C.y + k, 0)), C, 2.35, .06), L = linhas(v, T, CAMPO_B, .014, .5); v.malha(new THREE.CylinderGeometry(.27, .27, W + .5, 40).rotateZ(PI / 2), { cor: '#7c8696', contorno: .4, borda: '#ffffff', lustro: 1.6, relevo: .02 }, { em: [C.x, C.y, 0] }); const N = [-1, 1].flatMap(s => [0, 1, 2].map(i => { const g = v.grupoVazio(); prego(v, .62, false, { pai: g, gira: [0, 0, PI / 2] }); return { g, s, i }; })); let s = 0, a = -1; v.ponto('b', () => v3(C.x, C.y + .42, .1)); v.ponto('n', () => v3(C.x + W / 2 + .2, C.y + .2, .1)); v.ponto('p', () => N[0].g.position.clone().add(v3(0, -.1, .1)));
  return t => { po(t); L(t); const f = fase(t, 9, .25), k = trecho(f, .15, .22) - trecho(f, .84, .88); if (a >= 0) s += max(0, Math.min(.1, t - a)) * .03 * k; a = t; F.anda(s); N.forEach(({ g, s: l, i }, j) => { const u = trecho(k, .2 + .12 * i, .6 + .13 * i), x = C.x + l * (W / 2 + .12), chaoY = Y - .02; g.position.set(x + (i - 1) * (.12 + .3 * (1 - u)), chaoY + (C.y - .55 - chaoY) * u, .1 * (j % 2)); g.rotation.z = (1 - u) * (PI / 2 + .3 * (i - 1)) + u * (i - 1) * .22; }); };
};
/** A mesma bobina, grande e gelada, com uma pessoa dentro. */
const ressonancia: Lugar = v => {
  chao(v, Y - .06, '#24445a', '#142834'); const po = poeira(v, 110, '#d8f4ff', .018), G = v.grupoVazio({ em: [6.0, 0, 0], gira: [0, -.55, 0] }), m = criatura(v, 'ressonancia', 4.1, { pai: G }, { cor: '#eef4fa', contorno: .5, borda: '#ffffff', lustro: 1.1, relevo: 0, luz: .06 }); encosta(m, Y - .04); const T = placar(v, ['1,5 T', '= 30 mil vezes a Terra'], .34, '#ffffff', 13), A = [0, 1, 2].map(() => v.malha(new THREE.TorusGeometry(.62, .02, 10, 90), { cor: CAMPO_B, luz: 1.2, contorno: 0, relevo: 0, opaco: .9 }, { pai: G, ordem: 9 })); v.ponto('t', () => G.localToWorld(v3(0, -.6, -.2))); v.ponto('m', () => G.localToWorld(v3(0, -1.45, 1.1))); return t => { po(t); A.forEach((a, i) => { const u = fase(t, 5, i / 3); a.position.set(0, -1.32, -1.1 + 1.9 * u); a.scale.setScalar(max(.001, Math.min(1, u * 6, (1 - u) * 6))); }); T(0, v3(4.35, -.75, .6)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const fioEspira: Mergulho = {
  id: 'summary-fisica-campo-magnetico-devido-a-corrente-em-fio-reto-e-espira-descricao-vetorial-e-aplicacoes', materia: 'fisica', orgaos: ['bussola', 'pilha', 'pregos', 'ressonancia'], nome: 'A corrente que vira ímã',
  atos: [
    { trilho: 'A descoberta', quando: 'Em 1820', onde: 'Na mesa de Oersted', titulo: ['Ligou o circuito.', 'A agulha girou.'], tom: 'bancada', lugar: oersted, dura: 9,
      texto: 'Oersted dava aula quando fechou um circuito perto de uma bússola. A agulha saiu do norte. Desligou, e ela voltou. Não havia ímã ali: era a corrente. Até então, eletricidade e magnetismo eram assuntos separados. A partir dali, toda carga em movimento passou a ser fonte de campo magnético.',
      gancho: 'Que forma tem esse campo?', planos: deCima(50, 9.6, [5.6, -1.7, .1]), retrato: .5,
      rotulos: [{ t: 'Fio', em: 'f', d: 4, nota: 'Passa por cima da agulha, na direção norte-sul.' }, { t: 'Agulha', em: 'a', d: 4, nota: 'Obedece à soma: o campo da Terra mais o do fio.' }, { t: 'Chave', em: 'c', d: 4, nota: 'Aberta, a corrente é zero, e o campo do fio também.' }] },
    { trilho: 'Em círculos', quando: 'Com corrente no fio', onde: 'Num fio reto', titulo: ['Não sai do fio.', 'Dá a volta nele.'], tom: 'ceu', lugar: circulos, dura: 8,
      texto: 'O campo elétrico de uma carga sai em linha reta. O magnético de um fio não: ele circula. As linhas são circunferências em volta do fio. O sentido sai da mão direita: polegar na corrente, e os outros dedos, ao fechar, dão o sentido de B. Inverta a corrente e todas as agulhas viram.',
      gancho: 'Quanto vale a cada distância?', planos: mesa(34, 9.6), retrato: .5,
      rotulos: [{ t: 'Corrente', em: 'c', d: 4, nota: 'Polegar da mão direita aponta para cá, no sentido de i.' }, { t: 'Campo B', em: 'b', d: 4, nota: 'Tangente ao círculo em cada ponto, nunca radial.' }, { t: 'Agulha', em: 'a', d: 4, nota: 'Do outro lado do fio, aponta para o lado contrário.' }],
      previsao: { pergunta: 'Ao dobrar a distância ao fio, o campo…', opcoes: ['cai à metade', 'cai a um quarto'], certa: 0, porque: 'B = μ₀·i/(2π·r): r sem quadrado, diferente da carga pontual.' } },
    { trilho: 'A distância', quando: 'Ao se afastar', onde: 'Num fio com 10 A', titulo: ['Dobrou a distância,', 'metade do campo.'], tom: 'noite', lugar: distancia, dura: 9,
      texto: 'Para o fio longo, B = μ₀·i/(2π·r), com μ₀ = 4π·10⁻⁷ T·m/A. Com 10 A, a 1 cm do fio, dá 200 µT. A 2 cm, 100 µT. A 4 cm, 50 µT: empata com o campo da Terra. É pouco. Para um campo forte, é preciso muita corrente ou outra forma de dispor o fio.',
      gancho: 'E se o fio fizer uma volta?', planos: plano, retrato: .5,
      rotulos: [{ t: 'A 1 cm', em: 'u', d: 4, nota: '2·10⁻⁷ × 10/0,01 = 2·10⁻⁴ T, ou 200 microteslas.' }, { t: 'A 2 cm', em: 'd', d: 4, nota: 'Metade: B é inversamente proporcional a r.' }, { t: 'Terra', em: 't', d: 4, nota: 'Cerca de 50 µT, sempre presente no fundo da medida.' }] },
    { trilho: 'A espira', quando: 'Ao fechar um círculo', onde: 'Numa volta de fio', titulo: ['Todos os pedaços', 'somam no centro.'], tom: 'tarde', lugar: volta, dura: 8,
      texto: 'Numa espira, cada pedacinho do fio cria campo no centro, e todos apontam para o mesmo lado. Por isso B = μ₀·i/(2R): π vezes o do fio reto à mesma distância. Vista de longe, a espira é um ímã: por uma face as linhas saem, é o norte; pela outra entram, é o sul. Com N voltas, multiplique por N.',
      gancho: 'E com centenas de voltas?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Corrente', em: 'i', d: 4, nota: 'Agora os dedos seguem o fio, e o polegar mostra B.' }, { t: 'Campo no centro', em: 'b', d: 4, nota: 'Perpendicular ao plano da espira. Cresce com i, cai com R.' }, { t: 'Face norte', em: 'n', d: 4, nota: 'Vista de frente, a corrente aqui gira no anti-horário.' }] },
    { trilho: 'O eletroímã', quando: 'Ao ligar a chave', onde: 'Num solenoide com ferro', titulo: ['Liga: é ímã.', 'Desliga: não é.'], tom: 'campo', lugar: eletroima, dura: 9,
      texto: 'O solenoide é uma bobina comprida. Dentro dele o campo é quase uniforme: B = μ₀·n·i, com n em voltas por metro. Repare que o raio não aparece. Com 1000 voltas por metro e 5 A, são 6,3 mT. Um miolo de ferro multiplica isso centenas de vezes. É o que ergue sucata e solta na hora certa.',
      gancho: 'Até onde dá para aumentar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Bobina', em: 'b', d: 4, nota: 'O que conta é a densidade: voltas por metro, não o total.' }, { t: 'Núcleo de ferro', em: 'n', d: 4, nota: 'Seus domínios se alinham e reforçam o campo do fio.' }, { t: 'Pregos', em: 'p', d: 4, nota: 'Caem quando a corrente para: ferro doce não guarda a fila.' }] },
    { trilho: 'A ressonância', quando: 'Durante o exame', onde: 'Num hospital', titulo: ['A mesma bobina,', 'sem resistência.'], tom: 'bancada', lugar: ressonancia, dura: 8,
      texto: 'O aparelho de ressonância é um solenoide de fio supercondutor, resfriado com hélio líquido a 4 K. Sem resistência, centenas de ampères circulam sem esquentar. O campo chega a 1,5 T, trinta mil vezes o da Terra. Ele alinha os núcleos de hidrogênio do corpo. Por isso, nada de ferro na sala.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Túnel', em: 't', d: 4, nota: 'Interior do solenoide: ali o campo é forte e uniforme.' }, { t: 'Maca', em: 'm', d: 4, nota: 'Marca-passo e metal são checados antes: o ímã não desliga.' }] },
  ],
  fecho: 'Corrente cria campo que dá voltas no fio. Enrole o fio e as voltas somam: B = μ₀·i/(2πr) no fio, μ₀·i/(2R) na espira, μ₀·n·i no solenoide.',
};
