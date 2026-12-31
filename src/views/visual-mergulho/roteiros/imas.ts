import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { deCima, placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase, linhas, tracar, campoDe, type Fonte } from '../pecasCarga';
import { prego } from '../pecasEletro';
import { agulhas, barra, bussola, CAMPO_B, NORTE, SUL } from '../pecasIma';

const { PI, sin, cos, max, min, abs, sqrt } = Math, Y = -2.6;

/** O corte não isola polo nenhum: as faces novas viram um norte e um sul. */
const cortar: Lugar = v => {
  chao(v, Y - .1, '#4a2a34', '#2c1820'); const po = poeira(v, 120, '#ffdce4', .018), C = v3(5.75, -1.15, 0), q = .66, h = .52, k = { value: 0 }, G = [-1, 1].map(() => v.grupoVazio()), bloco = (i: number, x: number, de: string, para: string) => { const c = new THREE.Color(para); v.malha(caixa(q, h, h * .8, .06, 24), { cor: de, contorno: .5, borda: '#ffffff', lustro: 1.3, relevo: .01, luz: .08, uniforms: { k, para: { value: c } }, cabeca: 'uniform float k; uniform vec3 para;', pinta: 'cor = mix(cor, para, k);' }, { pai: G[i], em: [x, 0, 0] }); };
  bloco(0, -q / 2, SUL, SUL); bloco(0, q / 2, SUL, NORTE); bloco(1, -q / 2, NORTE, SUL); bloco(1, q / 2, NORTE, NORTE); const L = [0, 1, 2, 3].map(() => placar(v, ['S', 'N'], .32, '#ffffff', 1.5)), n = 26, A = agulhas(v, n, .34), d = v3(); v.ponto('n', () => v3(G[0].position.x + q, C.y + h / 2, 0)); v.ponto('s', () => v3(G[1].position.x - q, C.y - h / 2 - .75, 0)); v.ponto('a', () => v3(C.x + 1.35, C.y + .72, 0));
  return t => { po(t); const f = fase(t, 10, .6), s = trecho(f, .18, .38) - trecho(f, .92, .99), g = q + .52 * s; k.value = trecho(s, .05, .4); G[0].position.set(C.x - g, C.y, 0); G[1].position.set(C.x + g, C.y, 0); [[-g - q / 2, 0], [-g + q / 2, 1], [g - q / 2, 0], [g + q / 2, 1]].forEach(([x, p], i) => { const novo = i === 1 || i === 2; L[i](p, v3(C.x + x, C.y, h * .4 + .02), novo ? k.value : 1); }); const F: Fonte[] = [[C.x - g - q, C.y, 0, -1], [C.x - g + q, C.y, 0, k.value], [C.x + g - q, C.y, 0, -k.value], [C.x + g + q, C.y, 0, 1]]; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, p = v3(C.x + 2.2 * cos(a), C.y + 1.02 * sin(a), 0); campoDe(F, p, d); if (d.lengthSq() < 1e-9) d.set(1, 0, 0); A(i, p, d.normalize()); } };
};
/** Dentro do ferro há ímãs minúsculos em todas as direções. Perto de um ímã, eles entram em fila. */
const dominios: Lugar = v => {
  chao(v, Y - .06, '#3a3a5a', '#24243e'); const po = poeira(v, 120, '#e4e0ff', .018), I = barra(v, 1.5, .5, { em: [0, -1.15, 0] }), nx = 8, ny = 4, W = 2.6, H = 1.35, X = 6.75, N = nx * ny, A = agulhas(v, N, .3), D = Array.from({ length: N }, () => v.entre(0, 2 * PI)), d = v3(); v.malha(new THREE.BoxGeometry(W, H, .5), { cor: '#c8d0dc', opaco: .14, contorno: 1.1, borda: '#ffffff', relevo: 0, lustro: .8 }, { em: [X, -1.15, 0], ordem: 5 }); const P = [0, 1, 2].map(() => { const g = v.grupoVazio(); prego(v, .8, false, { pai: g, gira: [0, 0, PI / 2] }); return g; }); v.ponto('i', () => v3(I.position.x, -.9, 0)); v.ponto('d', () => v3(X + .35, -.7, .2)); v.ponto('p', () => v3(X + .45, Y + .25, .1));
  return t => { po(t); const f = fase(t, 10, .5), k = trecho(f, .12, .4) - trecho(f, .86, .98); I.position.x = 3.5 + 1.05 * k; for (let i = 0; i < N; i++) { const x = i % nx, y = Math.floor(i / nx), u = min(1, max(0, k * 1.9 - x * .1)), a0 = D[i] > PI ? D[i] - 2 * PI : D[i], a = a0 * (1 - trecho(u, 0, 1)) + .05 * sin(t * 2 + i); A(i, v3(X + (x - (nx - 1) / 2) * .31, -1.15 + (y - (ny - 1) / 2) * .31, .02), d.set(cos(a), sin(a), 0)); } P.forEach((g, i) => { const s = trecho(k, .7 + .08 * i, .9 + .03 * i), cai = Y - .02; g.position.set(X - .6 + .6 * i, cai + (-1.15 - H / 2 - .42 - cai) * s, .1); g.rotation.z = (1 - s) * PI / 2; }); };
};
/** Linhas somadas a partir dos dois polos. Elas atravessam o ímã e fecham a volta. */
const inducao: Lugar = v => {
  chao(v, -2.95, '#1f3a5a', '#132640'); const po = poeira(v, 120, '#cfe8ff', .018), C = v3(5.8, -1.15, 0), l = .72; barra(v, l * 2, .42, { em: [C.x, C.y, 0] }); const F: Fonte[] = [[C.x + l * .86, C.y, 0, 1], [C.x - l * .86, C.y, 0, -1]], ang = [16, 38, 62, 90, 124].flatMap(a => [a, -a]).map(a => v3(F[0][0] + .22 * cos(a * PI / 180), C.y + .22 * sin(a * PI / 180), 0)), T = tracar(F, ang, { centro: C, alcance: 2.45, r: .2 }), li = linhas(v, T, CAMPO_B, .014, .5), dentro = linhas(v, [[v3(C.x - l * .8, C.y + .13, .19), v3(C.x, C.y + .13, .19), v3(C.x + l * .8, C.y + .13, .19)]], '#ffffff', .014, .5), P = [[-1.9, .55], [-1.25, 1.2], [0, 1.3], [1.25, 1.2], [1.95, .55], [1.95, -.55], [0, -1.12], [-1.9, -.55]].map(([x, y]) => v3(C.x + x, C.y + y, .03)), A = agulhas(v, P.length, .42), d = v3(); P.forEach((p, i) => A(i, p, campoDe(F, p, d).normalize())); v.ponto('f', () => v3(C.x, C.y + .7, 0)); v.ponto('d', () => v3(C.x - .15, C.y + .14, .2)); v.ponto('a', () => P[3]); return t => { po(t); li(t); dentro(t); };
};
/** A ponta vermelha balança, perde força e sossega no norte. */
const norte: Lugar = v => { const po = poeira(v, 120, '#ffe8c8', .018), B = bussola(v, 1.05, [5.9, -1.75, .35]); chao(v, -2.4, '#4c3420', '#2c1e12'); v.ponto('n', () => B.ponta().add(v3(0, .05, 0))); v.ponto('s', () => v3(5.9, -1.6, 1.0)); v.ponto('m', () => v3(7.7, -2.2, .6)); return t => { po(t); const f = fase(t, 9, .55) * 9; B.aponta(1.5 * Math.exp(-f * .55) * cos(f * 3.1)); }; };
/** O campo da Terra desvia as partículas do Sol e leva uma parte delas aos polos. */
const escudo: Lugar = v => {
  const po = poeira(v, 260, '#e0ecff', .016), C = v3(5.75, -1.1, 0), R = .62, E = v.grupoVazio({ em: [C.x, C.y, 0], gira: [0, 0, -.2] }), g = criatura(v, 'terra', R * 2 * sqrt(3), { pai: E }, { luz: .14, contorno: .6, borda: '#9ad8ff', relevo: 0, lustro: .5 }), F: Fonte[] = [[0, -.2, 0, 1], [0, .2, 0, -1]], li = v.grupoVazio({ pai: E }), T = tracar(F, [28, 44, 60, 76].flatMap(a => [a, -a]).map(a => v3(.21 * sin(a * PI / 180), -.2 - .21 * cos(a * PI / 180), 0)), { centro: v3(), alcance: 3, r: .2 }), giro = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -.2)), W = T.map(l => l.filter(p => p.length() > R * .98).map(p => p.clone().applyQuaternion(giro).add(C))).filter(l => l.length > 4), L = linhas(v, W, CAMPO_B, .012, .5); void li;
  const luz = [1, -1].map(s => v.malha(new THREE.TorusGeometry(.24, .045, 14, 60).rotateX(PI / 2), { cor: '#5affa0', luz: 1.4, soma: true, opaco: .8, contorno: 0, relevo: 0, pinta: 'alfa *= .55 + .45 * sin(vUv.x * 60. + tempo * 2.);' }, { pai: E, em: [0, s * R * .95, 0], ordem: 9 })), n = 90, M = v.muitas(bola(.03, 8), { cor: '#ffd890', luz: 1.2, contorno: 0, relevo: 0 }, n, () => {}, { ordem: 8 }), S = Array.from({ length: n }, () => [v.sorte(), v.entre(-1.75, 1.75), v.entre(-.5, .5)]), o = new THREE.Object3D(); v.ponto('p', () => v3(8.0, C.y + 1.1, 0)); v.ponto('l', () => v3(C.x - 1.0, C.y + .3, 0)); v.ponto('a', () => luz[0].localToWorld(v3(0, .02, 0))); v.ponto('s', () => luz[1].localToWorld(v3(0, -.35, 0)));
  return t => { po(t); L(t); g.rotation.y = t * .16; S.forEach(([u, y, z], i) => { const x = 3.1 - (((u + t * .11) % 1) + 1) % 1 * 6.2, s = y < 0 ? -1 : 1, r = 1.5, chega = trecho(-x, -2.4, .1), Yy = s * (abs(y) + (sqrt(y * y + r * r) - abs(y)) * chega); o.position.set(C.x + x, C.y + Yy, z); o.scale.setScalar(max(.001, min(1, (3.1 - x) * 3, (x + 3.1) * 1.6))); o.updateMatrix(); M.setMatrixAt(i, o.matrix); }); M.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const imas: Mergulho = {
  id: 'summary-fisica-imas-campo-de-inducao-magnetico-devido-a-imas-e-campo-magnetico-terrestre', materia: 'fisica', orgaos: ['pregos', 'bussola', 'terra'], nome: 'O polo que não se separa',
  atos: [
    { trilho: 'O corte', quando: 'Ao partir ao meio', onde: 'Num ímã em barra', titulo: ['Corte um ímã.', 'Nascem dois.'], tom: 'tarde', lugar: cortar, dura: 10,
      texto: 'Todo ímã tem um polo norte e um polo sul. Polos iguais se repelem, polos diferentes se atraem, como as cargas. Mas há uma diferença: carga positiva existe sozinha, polo não. Parta a barra ao meio e cada metade ganha o polo que faltava. Pode cortar de novo, até o último átomo: sempre sobra um par.',
      gancho: 'De onde vem o polo novo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Norte novo', em: 'n', d: 4, nota: 'Surgiu na face do corte, na metade que tinha o sul.' }, { t: 'Sul novo', em: 's', d: 4, nota: 'Na outra face do mesmo corte, de frente para o norte novo.' }, { t: 'Agulhas', em: 'a', d: 4, nota: 'Mostram o campo em cada ponto, e se ajustam ao corte.' }] },
    { trilho: 'Por dentro', quando: 'Ao chegar perto', onde: 'Dentro de um pedaço de ferro', titulo: ['Ímãs minúsculos', 'entram em fila.'], tom: 'noite', lugar: dominios, dura: 10,
      texto: 'O magnetismo vem dos elétrons: cada átomo de ferro é um ímã minúsculo. No ferro comum, grupos deles apontam para todo lado, e o total dá zero. Perto de um ímã, todos se alinham, e o ferro vira ímã também: por isso atrai os pregos. Afaste o ímã e o ferro desfaz a fila. O aço guarda parte dela.',
      gancho: 'Como desenhar o alcance?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ímã', em: 'i', d: 4, nota: 'O norte dele chama os polos sul do ferro para perto.' }, { t: 'Domínios', em: 'd', d: 4, nota: 'Regiões em que os átomos já apontam para o mesmo lado.' }, { t: 'Pregos', em: 'p', d: 4, nota: 'Só o ferro, o níquel, o cobalto e suas ligas são atraídos assim.' }],
      previsao: { pergunta: 'As linhas de indução de um ímã…', opcoes: ['nascem no norte e morrem no sul', 'são fechadas'], certa: 1, porque: 'Elas continuam por dentro do ímã, do sul para o norte.' } },
    { trilho: 'As linhas', quando: 'Com agulhas em volta', onde: 'Ao redor da barra', titulo: ['Saem do norte.', 'Voltam por dentro.'], tom: 'ceu', lugar: inducao, dura: 8,
      texto: 'A linha de indução indica para onde o norte de uma agulha aponta. Por fora do ímã, ela vai do norte para o sul. Por dentro, volta do sul para o norte e fecha a curva: sem começo nem fim. Onde as linhas se apertam, perto dos polos, o campo B é mais forte. A unidade é o tesla, T.',
      gancho: 'E a agulha solta no mundo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Por fora', em: 'f', d: 4, nota: 'Do norte para o sul. Duas linhas nunca se cruzam.' }, { t: 'Por dentro', em: 'd', d: 4, nota: 'Do sul para o norte: a parte que o desenho costuma esconder.' }, { t: 'Agulha', em: 'a', d: 4, nota: 'Fica tangente à linha, com a ponta vermelha no sentido de B.' }] },
    { trilho: 'A bússola', quando: 'Quando a agulha para', onde: 'Sobre um mapa antigo', titulo: ['Aponta o norte.', 'Logo, lá é sul.'], tom: 'bancada', lugar: norte, dura: 9,
      texto: 'A agulha é um ímã leve que gira livre. A ponta vermelha é o norte dela, e aponta para o norte do mapa. Só que norte atrai sul. Então, perto do Polo Norte geográfico, a Terra tem um polo sul magnético. Os dois polos não coincidem: a diferença de ângulo entre eles é a declinação magnética.',
      gancho: 'O que esse campo faz por nós?', planos: deCima(52, 9.4, [5.6, -1.7, .2]), retrato: .5,
      rotulos: [{ t: 'Norte da agulha', em: 'n', d: 4, nota: 'É atraído pelo polo sul magnético, que fica lá no Ártico.' }, { t: 'Sul da agulha', em: 's', d: 4, nota: 'Aponta para a Antártida, onde fica o norte magnético.' }, { t: 'Mapa', em: 'm', d: 4, nota: 'Navegar exige corrigir a declinação, que muda com o lugar.' }],
      previsao: { pergunta: 'Sem o campo magnético, a Terra receberia do Sol…', opcoes: ['mais partículas', 'menos luz'], certa: 0, porque: 'O campo desvia partículas com carga. A luz não tem carga e passa.' } },
    { trilho: 'O escudo', quando: 'O tempo todo', onde: 'Em volta do planeta', titulo: ['Um ímã do tamanho', 'do mundo.'], tom: 'aurora', lugar: escudo, dura: 9,
      texto: 'O campo da Terra nasce no núcleo externo: ferro líquido em movimento, com correntes elétricas. É fraco, uns 50 microteslas, mas alcança milhares de quilômetros. Ele desvia o vento solar, feito de partículas com carga. Algumas escorregam pelas linhas até os polos e acendem o ar: é a aurora.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vento solar', em: 'p', d: 4, nota: 'Prótons e elétrons. Têm carga, por isso o campo os desvia.' }, { t: 'Linhas', em: 'l', d: 4, nota: 'Saem perto do sul geográfico e entram perto do norte.' }, { t: 'Aurora', em: 'a', d: 4, nota: 'Partículas batem nos gases a uns 100 km de altura.' }] },
  ],
  fecho: 'Polo magnético vem sempre aos pares, e as linhas de indução se fecham: do norte para o sul por fora, do sul para o norte por dentro.',
};
