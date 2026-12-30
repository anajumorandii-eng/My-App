import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, v3, type Vivo } from '../vivo';
import { bola } from '../pecasCelula';
import { DEGRAU, fita, GIRO, letra, naHelice, par, SULCO, type Base } from '../pecasGene';
import { discoBiconcavo, foice, HEMACIA } from '../pecasSangue';
import { poeira, vista } from '../pecasGenetica';
import { espermas, ovocito } from '../pecasReproducao';

const { sin, cos, exp, PI } = Math;
const VELHA = '#8fb7e6', VELHA2 = '#b59ae0', RNA = '#ff9a7a', ERRO = '#ff4f9a';

/** Luz ultravioleta gruda duas timinas vizinhas e a hélice faz uma corcova. */
const dimero: Lugar = v => {
  const N = 62, A = 34, a = fita(v, N, VELHA), b = fita(v, N, VELHA2), elo = v.fibras(2, { cor: ERRO, luz: 1.1, relevo: 0, contorno: .4 }, .06, 8), P = [v3(), v3(), v3()], raios = v.muitas(new THREE.CapsuleGeometry(.03, 1.5, 3, 8), { cor: '#b07aff', luz: 1.3, relevo: 0, contorno: .3, soma: true }, 16, () => {}), R = Array.from({ length: 16 }, () => ({ x: v.entre(-1.6, 1.6), z: v.entre(-1, 1), u: v.sorte() })), o = new THREE.Object3D(), po = poeira(v, 40, '#d8ccff', .03); v.multidao(['#8d6fc8', '#5c78d8'], 40, 11, 24, .26);
  v.ponto('dimero', () => P[0]); v.ponto('uv', () => v3(4.9, 2.1, .2)); v.ponto('fita', () => P[1]);
  return t => {
    po(t); const g = sin(t * .25) * .22 - A * GIRO + .9;
    for (let i = 0; i < N; i++) { const x = 4.6 + (i - A - .5) * DEGRAU, w = i * GIRO + g, k = exp(-(((i - A - .5) / 2.6) ** 2)), sobe = .42 * k, l: Base = i === A || i === A + 1 ? 'T' : letra(i), pa = naHelice(x, w - k * .12, -.35 + sobe, k * .3), pb = naHelice(x, w + SULCO + k * .16, -.35 + sobe * .5), m = pa.clone().add(pb).multiplyScalar(.5), perto = i === A ? 1 : i === A + 1 ? -1 : 0; const mira = m.clone().add(v3(perto * .13, k * .22, k * .25)); a.por(i, pa, mira, l); b.por(i, pb, m, par(l)); if (i === A) P[0].copy(pa).lerp(mira, .75); if (i === A + 1) P[2].copy(pa).lerp(mira, .75); if (i === A + 9) P[1].copy(pa); }
    a.pronto(); b.pronto(); elo.por(0, P[0], P[2], 0, 1); elo.por(1, P[0].clone().add(v3(0, -.2, .02)), P[2].clone().add(v3(0, -.2, .02)), 0, 1); elo.pronto();
    R.forEach((r, i) => { const u = (r.u + t * .35) % 1; o.position.set(4.6 + r.x * (1 - u * .6), mistura(5, .9, u), r.z); o.rotation.z = r.x * .1; o.scale.setScalar(suave(u * 5) * suave((1 - u) * 5) + 1e-3); o.updateMatrix(); raios.setMatrixAt(i, o.matrix); }); raios.instanceMatrix.needsUpdate = true;
  };
};

const AA: Record<string, string> = { Met: '#e8c05a', Glu: '#e8503e', Val: '#4ad09a', Leu: '#5a8ff0', Ala: '#c77ae8', Phe: '#f09a4a', Gly: '#d8dce8', Ile: '#3ab8c8', Arg: '#f070a8' };
/** Mensagem lida de três em três: cada trinca tem o seu aminoácido em cima. */
function mensagem(v: Vivo, bases: string, amino: (string | null)[], x0: number, y: number, passo = .5) {
  const n = bases.length, f = fita(v, n, RNA), esferas = amino.map((q, i) => q ? v.malha(v.proteina(.34, 11 + i, 4), { cor: AA[q], relevo: .2, grao: 1.6, contorno: .85, borda: '#ffffff', lustro: .7, luz: .1 }, { em: [x0 + (i * 3 + 1) * passo, y + 1.02, 0] }) : null), ligas = v.fibras(Math.max(1, amino.length), { cor: '#fff0d8', relevo: .1, contorno: .7, luz: .15 }, .06, 7);
  amino.forEach((q, i) => { const liga = i > 0 && q && amino[i - 1]; ligas.por(i, liga ? esferas[i - 1]!.position : v3(), liga ? esferas[i]!.position : v3(0, .01, 0), 0, liga ? 1 : 0); }); ligas.pronto();
  return { f, esferas, x: (i: number) => x0 + i * passo, y, poe(t: number) { for (let i = 0; i < n; i++) { const p = v3(x0 + i * passo, y + sin(t * .7 + i * .5) * .04, 0); f.por(i, p, p.clone().add(v3(0, .62, 0)), bases[i] as Base); } f.pronto(); esferas.forEach((e, i) => { if (e) e.rotation.set(t * .2 + i, t * .25, 0); }); } };
}
const anel = (v: Vivo, cor = '#ffffff') => v.malha(new THREE.TorusGeometry(.42, .03, 8, 60), { cor, luz: 1.1, relevo: 0, contorno: .3 });

/** Uma letra trocada, quatro destinos. */
const trocas: Lugar = v => {
  const X0 = 2.2, L = [mensagem(v, 'AUGGAACUG', ['Met', 'Glu', 'Leu'], X0, 1.15), mensagem(v, 'AUGGAGCUG', ['Met', 'Glu', 'Leu'], X0, -.15), mensagem(v, 'AUGGUACUG', ['Met', 'Val', 'Leu'], X0, -1.45), mensagem(v, 'AUGUAACUG', ['Met', null, null], X0, -2.75)], marca = [[1, 5], [2, 4], [3, 3]].map(([l, i]) => { const a = anel(v, ERRO); a.position.set(L[l].x(i), L[l].y + .34, .1); return a; }), po = poeira(v, 50, '#ffe0f0', .03); v.multidao(['#8d6fc8', '#c88fd8'], 36, 12, 24, .24);
  v.ponto('normal', () => v3(L[0].x(8) + .75, L[0].y + .1, .2)); v.ponto('silenciosa', () => v3(L[1].x(8) + .75, L[1].y + .1, .2)); v.ponto('trocado', () => v3(L[2].x(8) + .9, L[2].y + .1, .2)); v.ponto('parada', () => v3(L[3].x(8) + .75, L[3].y + .1, .2));
  return t => { po(t); L.forEach((l, i) => l.poe(t + i)); marca.forEach((m, i) => m.scale.setScalar(1 + .07 * sin(t * 2 + i))); };
};

/** O vaso com as duas formas da mesma célula. */
const falciforme: Lugar = v => {
  const boa = Array.from({ length: 5 }, (_, i) => v.malha(discoBiconcavo(1.15), { ...HEMACIA, mole: .03 }, { em: [[2.2, 1.5, -1], [3.1, -1.9, -.4], [6.6, 2, -2.2], [8.6, -2.2, -2], [1, -.4, -3]][i] as [number, number, number], gira: [.8 + i, i * .6, .3] })), ma = [[5.3, .35, .4, 1.25, .25], [7.7, .2, -.8, 1, -.5], [5.1, -2.2, -1.4, .9, .6], [4, 2.6, -2.6, .9, -.2]].map(([x, y, z, r, g], i) => v.malha(foice(r), { ...HEMACIA, cor: '#a8222e', mancha: '#6a0e1c', mole: .02 }, { em: [x, y, z], gira: [.2, i * .3, g] })); v.multidao(['#c4211f', '#e8b060'], 50, 11, 22, .2); const po = poeira(v, 60, '#ffd8a8', .035);
  v.ponto('normal', boa[0]); v.ponto('foice', ma[0]); v.ponto('ponta', () => ma[1].localToWorld(v3(1.4, -.2, .1)));
  const p0 = [...boa, ...ma].map(m => m.position.clone()); return t => { po(t); [...boa, ...ma].forEach((m, i) => { m.position.copy(p0[i]).add(v3(sin(t * .3 + i) * .12, cos(t * .27 + i * 2) * .1, 0)); if (i < 5) m.rotation.set(.8 + i + sin(t * .2 + i) * .4, i * .6 + t * .12, .3); else m.rotation.x = .2 + sin(t * .3 + i) * .25; }); };
};

/** A mesma frase com uma letra a mais, e com três a menos. */
const janela: Lugar = v => {
  const X0 = 1.95, L = [mensagem(v, 'AUGGCAUUCGAA', ['Met', 'Ala', 'Phe', 'Glu'], X0, .95, .54), mensagem(v, 'AUGGGCAUUCGA', ['Met', 'Gly', 'Ile', 'Arg'], X0, -.75, .54), mensagem(v, 'AUGUUCGAA', ['Met', 'Phe', 'Glu'], X0, -2.45, .54)], caixa = new THREE.CapsuleGeometry(.6, .5, 6, 24); caixa.rotateZ(PI / 2); caixa.scale(1, .82, .62);
  L.forEach((l, k) => { for (let i = 0; i < (k === 2 ? 3 : 4); i++) v.casca(caixa.clone(), { cor: k === 1 && i ? ERRO : '#8fd0ff', opaco: .1, relevo: .04, contorno: 1.1, borda: k === 1 && i ? '#ffc0dc' : '#e0f2ff', lustro: .6 }, { em: [l.x(i * 3 + 1), l.y + .28, 0], ordem: 6 }); }); const m = anel(v, ERRO); m.position.set(L[1].x(3), L[1].y + .34, .15); const po = poeira(v, 50, '#ffe0f0', .03); v.multidao(['#8d6fc8', '#c88fd8'], 36, 12, 24, .24);
  v.ponto('original', () => v3(L[0].x(10), L[0].y + 1.15, .2)); v.ponto('entrou', () => m.position); v.ponto('todos', () => v3(L[1].x(10), L[1].y + 1.15, .2)); v.ponto('tres', () => v3(L[2].x(7), L[2].y + 1.15, .2));
  return t => { po(t); L.forEach((l, i) => l.poe(t + i)); m.scale.setScalar(1 + .08 * sin(t * 2.2)); };
};

/** À esquerda a pele, que não passa adiante; à direita o gameta, que passa. */
const destino: Lugar = v => {
  const HEX = Array.from({ length: 23 }, (_, i) => { const f = Math.floor(i / 5), c = i % 5; return [1.5 + c * .92 + (f % 2) * .46, 1.6 - f * .8] as const; }).filter(([x]) => x < 5.2), mut = (x: number, y: number) => Math.hypot(x - 3.4, y + .1) < 1, C = HEX.map(([x, y], i) => { const g = v.grupoVazio({ em: [x, y, (i % 3) * .1] }), m = mut(x, y); v.malha(bola(.5, 18), { cor: m ? '#e0407c' : '#e8a888', mancha: m ? '#8a1848' : '#c07a64', manchas: .5, relevo: .3, grao: 2.4, contorno: .9, borda: '#ffe4d4', mole: .03 }, { pai: g, escala: [1, .9, .55] }); v.malha(bola(.19, 14), { cor: m ? '#5a0c38' : '#8a4a58', relevo: .3, contorno: .8 }, { pai: g, em: [0, 0, .24], escala: [1, 1, .6] }); return g; });
  const ov = ovocito(v, 1.25, { em: [7.3, -.7, 0] }, 60), es = espermas(v, 9, .85), e0 = v3(), po = poeira(v, 40, '#ffe0d8', .03), S0 = Array.from({ length: 9 }, (_, i) => i * .7 - 2.6); v.ponto('pele', () => v3(3.4, .4, .6)); v.ponto('ovo', ov); v.ponto('gameta', () => e0);
  return t => { po(t); C.forEach((c, i) => { c.scale.setScalar(1 + .025 * sin(t * .9 + i)); }); ov.rotation.y = t * .08; es.mover((i, p, r) => { const a = S0[i] * .3 + .85, d = i === 4 ? 2.05 : 2.7 + (i % 3) * .35 + sin(t * .4 + i) * .15; p.set(7.3 + cos(a) * d, -.7 + sin(a) * d, .4); r.set(-cos(a), -sin(a), 0); if (i === 4) e0.copy(p); return i === 4 ? 1.2 : .85; }); };
};

export const mutacoesGenicas: Mergulho = {
  id: 'summary-biologia-mutacoes-genicas', materia: 'biologia', nome: 'Uma letra fora do lugar',
  atos: [
    { trilho: 'O dano', quando: 'Num dia de sol', onde: 'No DNA de uma célula da pele', titulo: ['Duas letras', 'que se grudaram.'], tom: 'nucleo', lugar: dimero, dura: 13,
      texto: 'Os riscos violeta são raios ultravioleta. Eles acertaram duas timinas vizinhas, e elas se ligaram uma à outra, em vez de se ligarem à fita da frente. A hélice entortou. Se a célula copiar o DNA antes de consertar, a enzima pode pôr a letra errada ali.',
      gancho: 'Toda letra errada faz mal?',
      planos: vista(18, 13.5, 11, [4.5, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'Timinas ligadas', em: 'dimero', d: 3.6, nota: 'Chama-se dímero de timina. É o dano mais comum causado pelo sol na pele.' }, { t: 'Raios ultravioleta', em: 'uv', d: 4.4, nota: 'São um agente mutagênico, como a radiação X e substâncias do cigarro.' }, { t: 'Fita normal', em: 'fita', d: 3.8, nota: 'Mutações também surgem sem agente nenhum, por erro na cópia. São aleatórias: não surgem porque o corpo precisa.' }] },
    { trilho: 'Uma troca', quando: 'Na hora de ler', onde: 'Em quatro cópias da mensagem', titulo: ['O mesmo erro,', 'três destinos.'], tom: 'nucleo', lugar: trocas, dura: 13,
      texto: 'Em cima, a mensagem original: três trincas, três aminoácidos. Nas outras, mudou uma letra da trinca do meio. Na segunda linha nada acontece, porque duas trincas diferentes pedem o mesmo aminoácido. Na terceira, entra outro. Na quarta, a trinca virou ordem de parar.',
      gancho: 'Um só aminoácido faz diferença?',
      planos: vista(19, 15.5, 13.4, [4.5, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Original: GAA', em: 'normal', d: 4, nota: 'GAA pede ácido glutâmico, a peça vermelha.' }, { t: 'Silenciosa: GAG', em: 'silenciosa', d: 4, nota: 'Também pede ácido glutâmico. É a vantagem de o código ser degenerado.' }, { t: 'Sentido trocado: GUA', em: 'trocado', d: 4, nota: 'Agora entra valina. O efeito depende do lugar da troca na proteína.' }, { t: 'Sem sentido: UAA', em: 'parada', d: 4, nota: 'Trinca de parada: a proteína sai cortada, e quase sempre não funciona.' }] },
    { trilho: 'Falciforme', quando: 'Quando falta oxigênio', onde: 'Num vaso sanguíneo', titulo: ['Uma letra', 'entorta a célula.'], tom: 'sangue', lugar: falciforme, dura: 12,
      texto: 'As redondas são normais. As em foice têm uma única letra trocada no gene da hemoglobina: no RNA, GAG virou GUG. Entrou valina no lugar do ácido glutâmico, na sexta posição. Com pouco oxigênio, as hemoglobinas grudam em varas e deformam a célula.',
      gancho: 'E se uma letra a mais entrar?',
      planos: vista(19, 14.5, 11.8, [4.7, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'Hemácia normal', em: 'normal', d: 4, nota: 'Flexível, passa dobrada pelos capilares mais finos.' }, { t: 'Hemácia em foice', em: 'foice', d: 4, nota: 'Rígida, entope vasos e se rompe cedo. Daí a dor e a anemia.' }, { t: 'Mesma mutação, outro lado', em: 'ponta', d: 4, nota: 'Quem tem um alelo só resiste melhor à malária. Onde há malária, o alelo é mais comum.' }],
      previsao: { pergunta: 'O que estraga mais uma proteína: trocar uma letra ou inserir uma?', opcoes: ['Trocar', 'Inserir'], certa: 1, porque: 'A inserção empurra todas as letras seguintes, e todas as trincas dali em diante mudam.' } },
    { trilho: 'Janela de leitura', quando: 'Uma letra a mais', onde: 'Na mensagem lida de três em três', titulo: ['Tudo depois', 'sai do lugar.'], tom: 'nucleo', lugar: janela, dura: 13,
      texto: 'A célula lê de três em três, sem espaço entre as trincas. Na linha do meio entrou um G, marcado com o anel. As letras seguintes andaram uma casa, e todos os aminoácidos dali em diante mudaram. Na linha de baixo saíram três letras juntas: falta uma peça, e o resto continua certo.',
      gancho: 'Os filhos herdam isso?',
      planos: vista(19, 15.5, 13.6, [4.6, -.4, 0]), retrato: .8,
      rotulos: [{ t: 'Original', em: 'original', d: 4, nota: 'AUG GCA UUC GAA: metionina, alanina, fenilalanina, ácido glutâmico.' }, { t: 'Entrou um G', em: 'entrou', d: 3.6, nota: 'Perder uma letra tem o mesmo efeito. Quanto mais cedo no gene, pior.' }, { t: 'Tudo trocado', em: 'todos', d: 4, nota: 'A mudança da janela de leitura também costuma criar uma parada antes da hora.' }, { t: 'Menos três letras', em: 'tres', d: 4, nota: 'A janela se mantém. É o tipo mais comum na fibrose cística: falta uma fenilalanina.' }] },
    { trilho: 'Herdar ou não', quando: 'Depois da mutação', onde: 'Na pele e no gameta', titulo: ['Só passa', 'quem está no gameta.'], tom: 'torax', lugar: destino, dura: 12,
      texto: 'À esquerda, uma célula da pele sofreu mutação e se multiplicou: a mancha rosa. Pode virar câncer, mas os filhos não a herdam. À direita, o caso oposto: uma mutação no espermatozoide ou no óvulo vai para todas as células do filho.',
      gancho: '',
      planos: vista(19, 15, 13, [4.7, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Mutação somática', em: 'pele', d: 4, nota: 'Fica só nas células que descendem daquela. O protetor solar evita esse tipo.' }, { t: 'Óvulo', em: 'ovo', d: 4.4, nota: 'Mutação germinativa: é ela que cria alelos novos na espécie.' }, { t: 'Espermatozoide', em: 'gameta', d: 3.8, nota: 'Mutação nem sempre é ruim: pode ser neutra ou até ajudar. É a matéria-prima da evolução.' }] },
  ],
  fecho: 'Inserir uma letra é mais grave que trocar: muda todas as trincas seguintes. Trocar pode não ter efeito, porque o código é degenerado.',
};
