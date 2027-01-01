import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { cota, placar, vetor } from '../pecasMecanica';
import { ELETRON, sinal } from '../pecasQuimica';
import { lampada, pilhaPalito } from '../pecasEletro';
import { agua, tanque } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { chave, CORRENTE, cristal, laco, mesa, retangulo } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { sin, min, max } = Math, Y = -2.6;

/** Fecha a chave: todos os elétrons do fio começam a andar juntos. */
const ligar: Lugar = v => {
  chao(v, Y - .06, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), L = laco(v, retangulo(4.15, 7.65, -1.0, .95, Y + .06), { n: 44, carga: ELETRON }); pilhaPalito(v, 1.35, { em: [5.2, Y + .2, .95], gira: [0, 0, -Math.PI / 2] }); const l = lampada(v, 1.35, { em: [5.7, Y, -1.0] }), c = chave(v, .8, { em: [7.65, Y + .03, .1], gira: [0, Math.PI / 2, 0] }); v.ponto('p', () => v3(5.2, Y + .34, .95)); v.ponto('c', () => v3(7.65, Y + .4, .1)); v.ponto('l', () => v3(5.7, Y + 1.2, -1.0)); let s0 = 0, a = -1; return t => { po(t); const s = fase(t, 9, .28), on = s > .22 && s < .9 ? 1 : 0; if (a >= 0) s0 += max(0, min(.1, t - a)) * on * .05; a = t; c.poe(trecho(s, .14, .22) - trecho(s, .9, .97)); L.anda(-s0); l.acende(on); };
};
/** Sem campo, um vaivém sem rumo; com campo, o mesmo vaivém e um leve arrasto. */
const metal: Lugar = v => {
  chao(v, Y - .4, '#3a4658', '#242e3e'); const po = poeira(v, 110, '#cfe0ff', .018), C = v3(5.85, -1.35, 0), M = cristal(v, C), S = vetor(v, CORRENTE, .05), T = placar(v, ['sem campo', 'com campo'], .3, '#ffffff', 6); v.ponto('e', () => v3(C.x + .7, C.y + .5, .6)); v.ponto('i', () => v3(C.x - 1.25, C.y - .1, .6)); v.ponto('c', () => v3(C.x - .9, C.y + 1.18, .1));
  return t => { po(t); const s = fase(t, 12, .1), k = trecho(s, .4, .46) - trecho(s, .94, 1); M(t, k * .16); S(v3(C.x - .7 * k, C.y + 1.1, 0), v3(max(.001, 1.4 * k), 0, 0)); T(k > .5 ? 1 : 0, v3(C.x, C.y - 1.25, .7)); };
};
/** Uma porteira no fio: quanta carga passa por segundo. */
const conta: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), y = -1.25, R = .55; v.malha(new THREE.CylinderGeometry(R, R, 4.3, 60, 1, true).rotateZ(Math.PI / 2), { cor: '#e8955a', opaco: .16, contorno: 1.4, borda: '#ffe0c0', lustro: 1.5, relevo: 0 }, { em: [5.9, y, 0], ordem: 6 }); v.malha(new THREE.CylinderGeometry(R, R, .03, 60).rotateZ(Math.PI / 2), { cor: '#8df0a0', opaco: .26, luz: .4, contorno: 1, borda: '#ffffff', relevo: 0 }, { em: [6.2, y, 0], ordem: 5 }); v.malha(new THREE.TorusGeometry(R, .03, 14, 70).rotateY(Math.PI / 2), { cor: '#8df0a0', luz: .7, contorno: .3, relevo: 0 }, { em: [6.2, y, 0] }); const n = 52, E = v.muitas(bola(.07, 14), ELETRON, n, () => {}, { ordem: 7 }), o = new THREE.Object3D(), P = Array.from({ length: n }, () => { const a = v.entre(0, 6.283), r = R * .82 * Math.sqrt(v.sorte()); return [v.sorte(), r * Math.cos(a), r * sin(a)]; }), Q = placar(v, ['1 s: 2 C', '2 s: 4 C', '3 s: 6 C'], .34, '#8df0a0', 6), I = placar(v, ['i = 2 A'], .36, CORRENTE, 5); v.ponto('s', () => v3(6.2, y + R, .1)); v.ponto('e', () => v3(4.8, y + .1, .5)); return t => { po(t); P.forEach(([u, a, b], i) => { const x = (((u - t * .07) % 1) + 1) % 1; o.position.set(3.8 + x * 4.2, y + a, b); o.scale.setScalar(min(1, x * 14, (1 - x) * 14)); o.updateMatrix(); E.setMatrixAt(i, o.matrix); }); E.instanceMatrix.needsUpdate = true; Q(Math.floor(fase(t, 9, .45) * 3), v3(5.0, y - .98, .2)); I(0, v3(7.1, y - .98, .2)); };
};
/** Metal: elétrons para um lado, corrente para o outro. Solução: os dois sinais andam. */
const sentidos: Lugar = v => {
  chao(v, Y - .4, '#2a4a5a', '#142430'); const po = poeira(v, 110, '#d8f0ff', .018), y = -.62; v.malha(new THREE.CylinderGeometry(.26, .26, 4.1, 50, 1, true).rotateZ(Math.PI / 2), { cor: '#e8955a', opaco: .18, contorno: 1.4, borda: '#ffe0c0', lustro: 1.5, relevo: 0 }, { em: [5.85, y, 0], ordem: 6 }); const n = 16, E = v.muitas(bola(.075, 16), ELETRON, n, () => {}, { ordem: 7 }), o = new THREE.Object3D(), P = Array.from({ length: n }, (_, i) => [i / n + .02 * v.sorte(), v.entre(-.14, .14), v.entre(-.12, .12)]), S = [vetor(v, CORRENTE, .05), vetor(v, CORRENTE, .05)], b = Y - .2; tanque(v, 3.6, 1.15, 1.1, [5.85, b, 0]); agua(v, 3.54, 1.0, 1.04, [5.85, b + .03, 0], { opaco: .26 }); const G = Array.from({ length: 12 }, (_, i) => { const mais = i % 2 === 0, g = v.grupoVazio(); v.malha(bola(mais ? .11 : .15, 24), { cor: mais ? '#ff8a5a' : '#7ae08a', luz: .25, contorno: .8, borda: '#ffffff', relevo: 0 }, { pai: g, ordem: 7 }); sinal(v, mais, .08, '#ffffff', { pai: g, em: [0, 0, mais ? .12 : .16] }); return { g, mais, u: v.sorte(), y: b + .2 + .62 * v.sorte(), z: v.entre(-.35, .35) }; }); v.ponto('e', () => v3(4.6, y + .12, .2)); v.ponto('i', () => v3(6.3, y + .56, 0)); v.ponto('s', () => v3(7.3, b + 1.0, .4));
  return t => { po(t); P.forEach(([u, a, c], i) => { const x = (((u - t * .06) % 1) + 1) % 1; o.position.set(3.85 + x * 4, y + a, c); o.scale.setScalar(min(1, x * 14, (1 - x) * 14)); o.updateMatrix(); E.setMatrixAt(i, o.matrix); }); E.instanceMatrix.needsUpdate = true; S[0](v3(5.2, y + .48, 0), v3(1.4, 0, 0)); S[1](v3(5.2, b + 1.4, 0), v3(1.4, 0, 0)); G.forEach(({ g, mais, u, y: h, z }) => { const x = (((u + (mais ? 1 : -1) * t * .05) % 1) + 1) % 1; g.position.set(4.2 + x * 3.3, h, z); g.scale.setScalar(max(.01, min(1, x * 12, (1 - x) * 12))); }); };
};
/** Um caracol ganha do elétron; o sinal ganha de todo mundo. */
const deriva: Lugar = v => {
  chao(v, Y - .06, '#3f5a34', '#28401f'); const po = poeira(v, 110, '#e8ffd8', .018), yb = Y + .1, x0 = 4.0; v.malha(new THREE.CylinderGeometry(.13, .13, 4.2, 40, 1, true).rotateZ(Math.PI / 2), { cor: '#e8955a', opaco: .26, contorno: 1.3, borda: '#ffe0c0', lustro: 1.4, relevo: 0 }, { em: [6.0, yb, .75], ordem: 6 }); const e = v.malha(bola(.1, 24), { ...ELETRON, luz: 1.2 }, { ordem: 8 }), C = v.grupoVazio(), g = criatura(v, 'caracol', 1.25, { pai: C, gira: [0, Math.PI / 2, 0] }, { contorno: .5, borda: '#fff0d8', lustro: .8 }); encosta(g, Y - .04); const w = v.malha(new THREE.CapsuleGeometry(.1, .55, 10, 20).rotateZ(Math.PI / 2), { cor: '#fff2a8', luz: 1.3, opaco: .6, soma: true, contorno: 0, relevo: 0 }, { ordem: 9 }), q = [cota(v, '#5ad0ff'), cota(v, '#ffb35a')], T = placar(v, ['36 cm'], .3, '#ffffff', 4), U = placar(v, ['3,6 m'], .3, '#ffffff', 4), l = lampada(v, 1.15, { em: [7.75, Y, -.9] }); v.ponto('e', () => e.position.clone().add(v3(0, .1, 0))); v.ponto('c', () => C.position.clone().add(v3(0, Y + .75, 0))); v.ponto('s', () => w.position.clone().add(v3(0, .08, 0)));
  return t => { po(t); const s = fase(t, 12, .02), d = 3.2 * min(1, s / .9); e.position.set(x0 + .1 * d + .02, yb, .75); C.position.set(x0 + d, 0, -.35); const u = fase(t, 1.6, .55); w.position.set(x0 + 4 * u, yb, .75); q[0](v3(x0, yb + .02, 1.1), v3(x0 + .1 * d + .03, yb + .02, 1.1)); q[1](v3(x0, yb - .05, .28), v3(x0 + d + .02, yb - .05, .28)); T(0, v3(x0 + .35, yb - .1, 1.55)); U(0, v3(x0 + 1.25, yb + .42, .1), s > .6 ? 1 : .001); l.acende(1); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const correnteEletrica: Mergulho = {
  id: 'summary-fisica-corrente-eletrica', materia: 'fisica', orgaos: ['pilha', 'lampada', 'caracol'], nome: 'Uma fila que anda devagar',
  atos: [
    { trilho: 'O interruptor', quando: 'Ao fechar a chave', onde: 'Num circuito com lâmpada', titulo: ['Fechou.', 'Todos andam juntos.'], tom: 'tarde', lugar: ligar, dura: 9,
      texto: 'O fio já está cheio de elétrons antes de você ligar. Com a chave aberta, não há caminho fechado, e nenhum deles avança. Ao fechar, a pilha mantém uma diferença de potencial entre as pontas, e todos começam a andar quase ao mesmo tempo, no circuito inteiro. Isso é corrente elétrica: carga em movimento ordenado.',
      gancho: 'O que muda dentro do metal?', planos: mesa(), retrato: .5,
      rotulos: [{ t: 'Pilha', em: 'p', d: 4, nota: 'Mantém a diferença de potencial. Não fabrica elétrons.' }, { t: 'Chave', em: 'c', d: 4, nota: 'Aberta, interrompe o caminho no circuito inteiro.' }, { t: 'Lâmpada', em: 'l', d: 4, nota: 'Usa a energia que as cargas trazem, não as cargas.' }] },
    { trilho: 'O metal', quando: 'Com e sem campo', onde: 'Entre os átomos do fio', titulo: ['Correria sem rumo.', 'Depois, um rumo.'], tom: 'noite', lugar: metal, dura: 12,
      texto: 'Os elétrons livres nunca param: vão e voltam a cerca de um milhão de metros por segundo, em todas as direções. Tantos passam para um lado quanto para o outro, e a corrente é zero. Com o campo elétrico, a correria continua, mas ganha um leve arrasto contra o campo. É esse arrasto que conta.',
      gancho: 'Como se mede esse movimento?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Elétron livre', em: 'e', d: 4, nota: 'Solto do átomo de origem, circula pelo metal inteiro.' }, { t: 'Átomo do metal', em: 'i', d: 4, nota: 'Preso no lugar, só vibra. Quem conduz é o elétron.' }, { t: 'Campo', em: 'c', d: 4, nota: 'Empurra os elétrons no sentido oposto ao da seta.' }],
      previsao: { pergunta: 'Se 10 C passam por uma seção do fio em 5 s, a corrente é…', opcoes: ['2 A', '50 A'], certa: 0, porque: 'Carga dividida por tempo: 10/5.' } },
    { trilho: 'A medida', quando: 'A cada segundo', onde: 'Numa seção do fio', titulo: ['Escolha um corte.', 'Conte quem passa.'], tom: 'bancada', lugar: conta, dura: 9,
      texto: 'Corrente é a carga que atravessa uma seção do fio por segundo: i = ΔQ/Δt. Se 2 C passam a cada segundo, são 2 A. Como cada elétron carrega só 1,6 × 10⁻¹⁹ C, 1 A corresponde a mais de seis bilhões de bilhões deles por segundo. Tempo em segundos, corrente em ampères: 2 mA são 0,002 A.',
      gancho: 'Eles andam para que lado, afinal?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Seção', em: 's', d: 4, nota: 'Vale em qualquer ponto: a corrente é a mesma no fio todo.' }, { t: 'Elétrons', em: 'e', d: 4, nota: 'Número de elétrons: n = ΔQ/e, sempre um número inteiro.' }] },
    { trilho: 'O sentido', quando: 'Ao desenhar a seta', onde: 'No fio e na água salgada', titulo: ['A seta vai.', 'O elétron vem.'], tom: 'ceu', lugar: sentidos, dura: 10,
      texto: 'Por convenção, a corrente aponta para onde iriam cargas positivas: do potencial maior para o menor. No metal, só os elétrons andam, e vão ao contrário da seta. Em soluções com sal, íons positivos seguem a seta e negativos vão contra ela. Os dois movimentos somam na mesma corrente.',
      gancho: 'E são rápidos?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Elétrons', em: 'e', d: 4, nota: 'Sentido real no metal: do polo negativo para o positivo.' }, { t: 'Convencional', em: 'i', d: 4, nota: 'É o sentido usado em todas as fórmulas e regras.' }, { t: 'Íons', em: 's', d: 4, nota: 'Na solução, os dois sinais se movem ao mesmo tempo.' }],
      previsao: { pergunta: 'Em uma hora, um elétron do fio avança cerca de…', opcoes: ['36 cm', '36 km'], certa: 0, porque: 'A deriva é da ordem de um décimo de milímetro por segundo.' } },
    { trilho: 'A deriva', quando: 'Ao fim de uma hora', onde: 'Ao lado de um caracol', titulo: ['O caracol ganha.', 'E a luz já acendeu.'], tom: 'campo', lugar: deriva, dura: 12,
      texto: 'O avanço médio dos elétrons, a deriva, é de décimos de milímetro por segundo. Então por que a lâmpada acende na hora? Porque quem corre pelo fio é o campo, quase à velocidade da luz. Ele põe todos para andar de uma vez, inclusive os que já estão na lâmpada.',
      gancho: '', planos: mesa(30, 9.4), retrato: .6,
      rotulos: [{ t: 'Elétron', em: 'e', d: 4, nota: 'Uma hora depois, avançou uns trinta e poucos centímetros.' }, { t: 'Caracol', em: 'c', d: 4, nota: 'A um milímetro por segundo, vai dez vezes mais longe.' }, { t: 'Sinal', em: 's', d: 4, nota: 'O campo elétrico, que chega quase no mesmo instante.' }] },
  ],
  fecho: 'Corrente é carga por tempo. A seta segue o positivo, o elétron vai contra, e quem corre é o campo.',
};
