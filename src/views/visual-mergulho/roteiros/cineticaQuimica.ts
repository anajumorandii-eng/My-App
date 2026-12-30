import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { seta } from '../pecasQuimica';
import { letreiros, reacao } from '../pecasMedida';
import { enche, raioDe, vidraria } from '../pecasLaboratorio';
import { bolhas } from '../pecasEletro';
import { corrente } from '../pecasEcologia';
import { caixaDeVidro, GAS, gasNaCaixa, labareda, morro, muda, perfil, poe } from '../pecasCalor';

const { sin, cos, PI, sqrt, exp, max } = Math, ciclo = (t: number, s: number) => (t % s) / s;

const riscar: Lugar = v => {
  const Y = -2.8, X = 5.9; chao(v, Y, '#33242c', '#0e080c'); const po = poeira(v, 120, '#ffc88a', .02), G = v.grupoVazio({ em: [X, -1.6, 0], gira: [0, 0, 1.12] }), M = criatura(v, 'fosforo', 3.4, { pai: G }, { contorno: .4, borda: '#ffe8c0', lustro: .4 }), ponta = v3(); M.updateMatrixWorld(true); G.updateMatrixWorld(true); const c = new THREE.Box3().setFromObject(M); ponta.set(c.min.x + .12, c.max.y - .1, 0);
  const F = labareda(v, .34, 1.5, { em: [ponta.x, ponta.y - .12, 0] }), n = v.muitas(bola(1, 10), { cor: '#ffd08a', luz: 1, soma: true, contorno: 0, relevo: 0 }, 30, () => {}), x = new THREE.Object3D(), d = Array.from({ length: 30 }, () => v.naEsfera(1)); v.ponto('p', () => v3(ponta.x + .1, ponta.y + .02, .2)); v.ponto('f', () => v3(ponta.x, ponta.y + .9, .2)); v.ponto('m', () => v3(X + .9, -1.7, .2));
  return t => { po(t); const u = ciclo(t, 11), a = trecho(u, .1, .2) * (1 - trecho(u, .94, 1)); F.scale.set(max(.001, a), max(.001, a * (1 + .5 * sin(PI * trecho(u, .1, .26)) + .06 * sin(t * 7))), max(.001, a)); d.forEach((q, i) => { const s = trecho(u, .09, .22); x.position.copy(ponta).addScaledVector(q, s * 1.1); x.scale.setScalar(max(.0001, .03 * sin(PI * s))); x.updateMatrix(); n.setMatrixAt(i, x.matrix); }); n.instanceMatrix.needsUpdate = true; };
};

/** Em cima a batida errada, embaixo a certa: CO e NO₂. */
const batida: Lugar = v => {
  const po = poeira(v, 140, '#c8dcff', .02), X = 5.95, y1 = -.05, y2 = -2.05, A = v.grupoVazio(), B = v.grupoVazio(); poe(v, 'CO', .9, { pai: A }); poe(v, 'NO2', .9, { pai: B, gira: [0, 0, PI] }); const R = reacao(v, [['CO', .45, 0, 0, PI], ['NO2', -.95, .05, 0, 0]], [['CO2', .78, 0], ['NO', -.95, 0]], { em: [X, y2, 0] }), g = v.malha(bola(.55, 40), { cor: '#ffe08a', soma: true, luz: .4, opaco: .6, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 2.);' }, { em: [X - .1, y2, .1], ordem: 9 });
  letreiros(v, [['não reage', X, y1 - .82, .2], ['reage', X, y2 - .82, .2]], .27, '#ffffff', {}, 5); v.ponto('n', () => v3(X, y1 + .35, .4)); v.ponto('s', () => v3(X + .05, y2 + .25, .5)); v.ponto('c', () => v3(X + 1.25, y2 + .1, .4));
  return t => { po(t); const u = ciclo(t, 7), d = .95 + .75 * Math.abs(cos(PI * u)); A.position.set(X + d, y1, 0); B.position.set(X - d, y1, 0); A.rotation.z = .5 * max(0, u - .5); B.rotation.z = -.5 * max(0, u - .5); const w = ciclo(t + 1, 9), e = trecho(w, .28, .52); R.move(e, t); g.scale.setScalar(max(.001, sin(PI * e))); };
};

/** A mesma pastilha, inteira e em pedaços. */
const pedacos: Lugar = v => {
  const Y = -2.85, H = 2.5, X = [4.75, 7.35]; chao(v, Y, '#3c506e', '#141e32'); const po = poeira(v, 120, '#e4eeff', .018), ago = { cor: '#9ad0f4', opaco: .22, contorno: .9, borda: '#f0fbff', lustro: 1.6, relevo: 0 }; X.forEach(x => { vidraria(v, 'bequer', H, { em: [x, Y, 0] }); enche(v, 'bequer', H, H * .7, ago, { em: [x, Y, 0] }); }); const r = raioDe('bequer', H, H * .3) * .8, P = v.grupoVazio({ em: [X[0], Y + .42, 0], gira: [.25, .3, 0] }); P.add(criatura(v, 'pastilha', 1.25, {}, { cor: '#ffffff', contorno: .5, lustro: .5, luz: .12, pintado: false, mapa: undefined }));
  v.muitas(new THREE.DodecahedronGeometry(1, 1), { cor: '#ffffff', luz: .12, contorno: .4, relevo: .25, grao: 5, lustro: .4 }, 70, (_, o) => { const w = v.entre(0, PI * 2), q = r * sqrt(v.sorte()); o.position.set(X[1] + cos(w) * q, Y + .22 + v.entre(0, .22) * (1 - q / r), sin(w) * q); o.rotation.set(w, w * 2, 0); o.scale.setScalar(v.entre(.04, .1)); }); const no = (x: number, q: number, y: number) => () => { const w = v.entre(0, PI * 2), k = q * sqrt(v.sorte()); return v3(x + cos(w) * k, Y + y, sin(w) * k); }, b = [bolhas(v, 26, '#e4f6ff', no(X[0], .5, .6), Y + H * .7, {}, .05), bolhas(v, 170, '#e4f6ff', no(X[1], r, .3), Y + H * .7, {}, .055)];
  letreiros(v, [['inteira', X[0], Y - .22, 1.1], ['em pó', X[1], Y - .22, 1.1]], .3, '#ffffff', {}, 4); v.ponto('i', () => v3(X[0] - .2, Y + .6, .4)); v.ponto('p', () => v3(X[1] - .2, Y + .4, .6)); v.ponto('b', () => v3(X[1] + .2, Y + 1.4, .5)); return t => { po(t); b[0](t); b[1](t * 1.6); };
};

/** Quantas moléculas têm cada energia, a frio e a quente. O pedaço depois da linha é o que reage. */
const energias: Lugar = v => {
  const Y = -2.75, x0 = 4.0, x1 = 8.4, po = poeira(v, 120, '#ffe0c8', .02), c = (T: number) => (u: number) => { const e = u * 9; return 5.6 * sqrt(e) * exp(-e / T) / Math.pow(T, 1.5) * 1.02; }, f = c(1), g = c(1.9), E = .47; morro(v, f, x0, x1, Y, .35, { cor: '#3a8af0', mancha: '#1a3a8a', manchas: .3, borda: '#c8e4ff', opaco: .8 }, .35); morro(v, g, x0, x1, Y, .35, { cor: '#e0603a', mancha: '#8a2414', manchas: .3, borda: '#ffd8c0' }, -.35);
  morro(v, u => (u < E ? 0 : g(u) + .012), x0, x1, Y, .38, { cor: '#ffd84a', luz: .3, borda: '#ffffff' }, -.33); v.malha(new THREE.BoxGeometry(.03, 2.6, 1.3), { cor: '#ffffff', luz: .6, opaco: .75, contorno: 0, relevo: 0 }, { em: [x0 + (x1 - x0) * E, Y + 1.3, 0] }); seta(v, v3(x0, Y - .12, .6), v3(x1 + .25, Y - .12, .6), .03, '#ffffff'); letreiros(v, [['energia das moléculas', 6.3, Y - .4, .6], ['Ea', x0 + (x1 - x0) * E, Y + 2.8, 0]], .27, '#ffffff', {}, 8);
  const u1 = .07, u2 = .2; v.ponto('f', () => v3(x0 + (x1 - x0) * u1, Y + f(u1), .55)); v.ponto('q', () => v3(x0 + (x1 - x0) * u2, Y + g(u2), 0)); v.ponto('e', () => v3(x0 + (x1 - x0) * .56, Y + g(.56) * .6, .1)); return t => po(t);
};

/** 2 NO + O₂: dobrar o NO multiplica a velocidade por quatro. */
const lei: Lugar = v => {
  const Y = -2.7, W = 1.9, H = 2.2, D = 1.4, X = [4.85, 7.25]; chao(v, Y - .06, '#2a4a6a', '#0e1c30'); const po = poeira(v, 110, '#d8ecff', .018), g = X.flatMap((x, i) => [gasNaCaixa(v, muda('NO', 8), { ...GAS }, i ? 20 : 10, [W, H, D], .42, [x, Y, 0]), gasNaCaixa(v, muda('O2', 8), { ...GAS }, 7, [W, H, D], .42, [x, Y, 0])]); X.forEach(x => caixaDeVidro(v, W, H, D, [x, Y, 0]));
  letreiros(v, [['[NO]', X[0], Y - .28, 1], ['2 [NO]', X[1], Y - .28, 1]], .28, '#ffffff', {}, 4); letreiros(v, [['v', X[0], Y + H + .32, 0], ['4 v', X[1], Y + H + .32, 0]], .46, '#ffe08a', {}, 3); v.ponto('a', () => v3(X[0], Y + 1.1, .7)); v.ponto('b', () => v3(X[1], Y + 1.1, .7)); return t => { po(t); g.forEach(q => q(t * .9)); };
};

const atalho: Lugar = v => {
  const Y = -2.9, po = poeira(v, 130, '#e0ffd8', .02), a = perfil(1.2, 3.35, .5), b = perfil(1.2, 2.0, .5), A = morro(v, a, 4.0, 8.0, Y, .5, { cor: '#b0502e', mancha: '#5a2014', manchas: .5, borda: '#ffd0b0' }, -.75), B = morro(v, b, 4.0, 8.0, Y, .6, { cor: '#3aa86a', mancha: '#14583a', manchas: .5, borda: '#d0ffe0' }, .35), p = [v.malha(bola(.17, 40), { cor: '#ffb08a', luz: .3, contorno: .9, borda: '#ffffff', lustro: 1.2, relevo: 0 }), v.malha(bola(.17, 40), { cor: '#a8ffc8', luz: .3, contorno: .9, borda: '#ffffff', lustro: 1.2, relevo: 0 })];
  seta(v, v3(8.3, Y + 1.2, .2), v3(8.3, Y + .55, .2), .045, '#ffd24a'); letreiros(v, [['ΔH', 8.62, Y + .9, .2]], .28, '#ffe08a', {}, 3); v.ponto('s', () => v3(6, Y + 3.38, -.5)); v.ponto('c', () => v3(6, Y + 2.04, .6)); v.ponto('d', () => v3(8.3, Y + 1.15, .25));
  return t => { po(t); const u = ciclo(t, 9), w = suave(u * 2.4 % 1.2); p[1].position.copy(B.em(.05 + .9 * w, .18)); const k = u < .62 ? .05 + .29 * Math.abs(sin(u * PI * 4.2)) : .05 + .9 * suave((u - .62) * 3.2); p[0].position.copy(A.em(k, .18)); };
};

const carro: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#3a4050', '#14171f'); const po = poeira(v, 130, '#e8ecf8', .02); criatura(v, 'escapamento', 4.3, { em: [6.5, -.95, -.2], gira: [.12, .35, .04] }, { cor: '#7a8494', mancha: '#4a525e', manchas: .4, pintado: false, mapa: undefined, contorno: .35, borda: '#e8f0ff', lustro: 2.6, relevo: .015 }); const L = (['CO2', 'N2', 'H2O'] as const).map((f, k) => corrente(v, muda(f, 9), { ...GAS }, 7, .36, (i, u) => v3(5.1 - u * 1.4 + .15 * sin(i + u * 6), -1.25 - u * (1.05 - k * .7) + .1 * sin(i * 2.1 + u * 5), .55 + .4 * sin(i * 1.7 + k) * u), .13));
  v.ponto('e', () => v3(7, -.55, .4)); v.ponto('g', () => v3(4.35, -1.35, .7)); return t => { po(t); L.forEach(l => l(t)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const cineticaQuimica: Mergulho = {
  id: 'summary-quimica-cinetica-quimica', materia: 'quimica', orgaos: ['fosforo', 'vidraria', 'pastilha', 'escapamento'], nome: 'O que faz a reação correr',
  atos: [
    { trilho: 'O risco', quando: 'Num segundo', onde: 'Na ponta do fósforo', titulo: ['Parado, ele não acende.', 'Falta o empurrão.'], tom: 'tempestade', lugar: riscar, dura: 11,
      texto: 'O fósforo está cercado de oxigênio e não pega fogo sozinho. O atrito esquenta a ponta e entrega a energia de ativação, o mínimo para a reação começar. Depois disso, o calor da própria queima mantém o fogo andando pela madeira.',
      gancho: 'O que é esse mínimo, visto de perto?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cabeça do fósforo', em: 'p', d: 4, nota: 'É onde o atrito entrega a energia de ativação.' }, { t: 'Chama', em: 'f', d: 4, nota: 'O calor da queima ativa as moléculas vizinhas.' }] },
    { trilho: 'A batida', quando: 'Quando duas se encontram', onde: 'Entre CO e NO₂', titulo: ['Bater não basta.', 'Tem que bater certo.'], tom: 'nucleo', lugar: batida, dura: 9,
      texto: 'Em cima, o CO encosta pelo oxigênio e as duas voltam como vieram. Embaixo, o carbono do CO encontra um oxigênio do NO₂, com energia suficiente. O átomo troca de dono e saem CO₂ e NO. Só a colisão com boa orientação e energia bastante é efetiva.',
      gancho: 'Como fazer acontecer mais vezes?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Orientação ruim', em: 'n', d: 4, nota: 'As moléculas se repelem e seguem inteiras.' }, { t: 'Colisão efetiva', em: 's', d: 4, nota: 'No meio do caminho forma-se o complexo ativado.' }, { t: 'Produto', em: 'c', d: 4, nota: 'CO₂: o carbono ganhou um átomo de oxigênio.' }] },
    { trilho: 'Superfície', quando: 'No mesmo instante', onde: 'Em dois copos de água', titulo: ['A mesma massa,', 'muito mais encontro.'], tom: 'bancada', lugar: pedacos, dura: 12,
      texto: 'Os dois copos receberam a mesma pastilha efervescente. Na inteira, a água só toca o lado de fora. Triturada, ela expõe muito mais superfície, há mais colisões por segundo e o gás sai depressa. No fim, o volume de gás é o mesmo: muda o tempo, não a quantidade.',
      gancho: 'E se a água estiver quente?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pastilha inteira', em: 'i', d: 4, nota: 'O miolo precisa esperar a camada de fora reagir.' }, { t: 'Em pedaços', em: 'p', d: 4, nota: 'Mais superfície de contato para a mesma massa.' }, { t: 'Gás carbônico', em: 'b', d: 4, nota: 'Mais bolhas por segundo: a reação é mais rápida.' }],
      previsao: { pergunta: 'Triturar a pastilha aumenta…', opcoes: ['a velocidade', 'o total de gás'], certa: 0, porque: 'A quantidade de reagente não mudou; ela só reage em menos tempo.' } },
    { trilho: 'Temperatura', quando: 'A frio e a quente', onde: 'No gráfico das energias', titulo: ['Poucos graus,', 'muito mais gente apta.'], tom: 'torax', lugar: energias, dura: 12,
      texto: 'Num gás, as moléculas têm energias diferentes. O morro azul é a frio, e o laranja é a quente. Só quem passa da linha Ea reage ao colidir. Esquentar achata o morro e o empurra para a direita: a parte amarela cresce muito, e a velocidade cresce junto.',
      gancho: 'Dá para escrever isso numa conta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'A frio', em: 'f', d: 4, nota: 'Quase ninguém passa da energia de ativação.' }, { t: 'A quente', em: 'q', d: 4, nota: 'O pico desce, e as energias ficam mais espalhadas.' }, { t: 'Aptas a reagir', em: 'e', d: 4, nota: 'Têm energia igual ou maior que a de ativação.' }] },
    { trilho: 'A lei', quando: 'Dobrando um reagente', onde: 'Em 2 NO + O₂', titulo: ['Dobrou o NO.', 'Quadruplicou o ritmo.'], tom: 'agua', lugar: lei, dura: 12,
      texto: 'Para esta reação, a experiência mostra v = k[NO]²[O₂]. Com o dobro de NO, a velocidade fica 2² = 4 vezes maior. Os expoentes são as ordens e vêm de medidas, não dos coeficientes da equação. Numa reação em etapas, quem manda é a etapa lenta.',
      gancho: 'E sem mexer em nada disso?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Concentração menor', em: 'a', d: 4, nota: 'Menos moléculas no mesmo espaço, menos colisões.' }, { t: 'O dobro de NO', em: 'b', d: 4, nota: 'O O₂ ficou igual: só assim se descobre a ordem do NO.' }],
      previsao: { pergunta: 'Se em vez disso dobrasse só o O₂, a velocidade ficaria…', opcoes: ['quatro vezes maior', 'duas vezes maior'], certa: 1, porque: 'O expoente do O₂ é 1. Então 2¹ = 2.' } },
    { trilho: 'Catalisador', quando: 'Por outro caminho', onde: 'No morro da reação', titulo: ['Ele não empurra.', 'Ele baixa o morro.'], tom: 'mata', lugar: atalho, dura: 9,
      texto: 'O catalisador oferece outro caminho, com energia de ativação menor. A bolinha verde passa várias vezes enquanto a outra ainda tenta subir. O começo e o fim estão na mesma altura, então ΔH não muda. No fim, o catalisador é regenerado.',
      gancho: 'Onde você usa isso todo dia?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sem catalisador', em: 's', d: 4, nota: 'Pico alto: poucas moléculas conseguem passar.' }, { t: 'Com catalisador', em: 'c', d: 4, nota: 'Pico baixo: muito mais colisões são efetivas.' }, { t: 'Mesmo ΔH', em: 'd', d: 4, nota: 'O desnível entre começo e fim é igual nos dois.' }] },
    { trilho: 'No carro', quando: 'Com o motor ligado', onde: 'No escapamento', titulo: ['O gás tóxico entra.', 'Sai outra coisa.'], tom: 'linfa', lugar: carro, dura: 12,
      texto: 'Antes do silencioso, os gases do motor passam pelo conversor catalítico, uma peça cheia de canais com platina, paládio e ródio. Na superfície do metal, CO e NO viram CO₂ e N₂ em frações de segundo. O metal não se gasta na reação, mas não funciona frio.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Silencioso', em: 'e', d: 4, nota: 'O conversor fica antes dele, mais perto do motor.' }, { t: 'O que sai', em: 'g', d: 4, nota: 'Principalmente N₂, CO₂ e água na forma de vapor.' }] },
  ],
  fecho: 'Mais colisões efetivas por segundo, mais velocidade. O catalisador apressa sem mudar o ΔH.',
};
