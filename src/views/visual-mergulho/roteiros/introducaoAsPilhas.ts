import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { seta, termometro } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { enche, fundoDe, noCilindro, raioDe, soltos, vidraria } from '../pecasLaboratorio';
import { daniell, fio, ION, lamina, lampada, METAL, multimetro, PILHA, pilhaPalito, polo, SULFATO_CU } from '../pecasEletro';
import { malhasDoOrgao } from '../orgaos';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI } = Math, MADEIRA: OpcoesDoTecido = { cor: '#8a5a38', mancha: '#5a3420', manchas: .6, relevo: .12, grao: 6, contorno: .35, borda: '#ffd8a8', lustro: .4 };

const direto: Lugar = v => {
  const Y = -2.85, X = 5.2, H = 2.5, N = 1.7; chao(v, Y, '#3a2a5a', '#181030'); const po = poeira(v, 120, '#e0d0ff', .018), R = raioDe('bequer', H, N), f = fundoDe('bequer', H); vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, N, SULFATO_CU, { em: [X, Y, 0] }); const L = v.grupoVazio({ em: [X - .25, Y + f + .05, 0], gira: [0, .4, -.07] }); lamina(v, 'Zn', .68, 2.5, { pai: L }); v.malha(caixa(.74, 1.4, .16, .35, 40).translate(0, .8, 0), METAL.crosta, { pai: L });
  const cu = soltos(v, bola(.05, 16), ION.Cu, 26, () => noCilindro(v, R * .88, f + .1, N - .1), 1, { em: [X, Y, 0], ordem: 7 }, .1), T = termometro(v, 2.5, { em: [X + .42, Y + .75, .3], gira: [0, 0, -.1] }); const calor = soltos(v, bola(1, 14), { cor: '#ff9a5a', soma: true, opaco: .1, contorno: 0, relevo: 0, pinta: 'alfa *= nv * nv;' }, 24, () => noCilindro(v, R * .7, 0, 0), i => .16 + .05 * (i % 4), { em: [X, Y, 0], ordem: 9 }, .05), q = Array.from({ length: 24 }, () => v.sorte());
  const l = lampada(v, 1.45, { em: [7.5, Y + .02, .2] }); l.acende(0); v.ponto('t', () => v3(X + .72, Y + 2.8, .4)); v.ponto('p', () => v3(X - .15, Y + 1.1, .5)); v.ponto('l', () => v3(7.5, Y + 1.2, .5));
  return t => { po(t); cu.passo(t); T.marca(.42 + .16 * trecho((t % 14) / 14, .05, .5)); calor.passo(t, (i, e) => { const u = (q[i] + t * .12) % 1; e.y = N + u * 1.3; return sin(u * PI); }); };
};

const separada: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#3a2c1e', '#1a120a'); const po = poeira(v, 120, '#ffe8b8', .018), D = daniell(v, Y, [4.75, 7.15], 1.62), l = lampada(v, 1.3, { em: [5.95, Y + 2.42, -.1] }); v.malha(caixa(.9, .1, .7, .2, 20), MADEIRA, { em: [5.95, Y + 2.39, -.1] });
  const [a, b] = D.topo, y = Y + 2.62, F = fio(v, [a, v3(a.x - .06, a.y + .4, 0), v3(a.x + .35, y + .03, 0), v3(5.75, y, 0)], 9), G = fio(v, [v3(6.15, y, 0), v3(b.x - .35, y + .03, 0), v3(b.x + .06, b.y + .4, 0), b], 9); polo(v, false, .2, { em: [a.x - .42, a.y + .02, .1] }); polo(v, true, .2, { em: [b.x + .42, b.y + .02, .1] });
  v.ponto('an', () => v3(a.x, Y + 1.1, .4)); v.ponto('ca', () => v3(b.x, Y + 1.1, .4)); v.ponto('fio', () => F.c.getPointAt(.55)); v.ponto('ponte', () => v3(5.95, Y + 1.9, .15)); return t => { po(t); D.passo(t); F.anda(t * .16); G.anda(t * .16); l.acende(.9 + .08 * sin(t * 5)); };
};

/** Pilha alcalina aberta: zinco em pó no meio, separador e dióxido de manganês em volta. */
const aberta: Lugar = v => {
  const Y = -2.85, X = 5.75, H = 3.5, r = .455; chao(v, Y, '#20385a', '#0c1830'); const po = poeira(v, 120, '#d0e4ff', .018), G = v.grupoVazio({ em: [X, Y, 0], gira: [0, -.28, 0] }), aba = `if (vG.z > 0. && vG.x > 0. && vG.y > ${(-H / 2 + .16).toFixed(2)} && vG.y < ${(H / 2 - .34).toFixed(2)}) discard;`;
  for (const { g, m } of malhasDoOrgao('pilha', H * PILHA.diag)) { g.rotateY(PI); v.malha(g, { cor: '#ffffff', mapa: m.map, contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: .01, lado: THREE.DoubleSide, pinta: aba }, { em: [0, H / 2, 0], pai: G }); }
  const cil = (R0: number, R1: number, h: number, o: OpcoesDoTecido) => { const s = new THREE.Shape(); s.absarc(0, 0, R1, 0, PI * 1.5, false); s.lineTo(0, -R0 || 0); if (R0) s.absarc(0, 0, R0, PI * 1.5, 0, true); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 60 }); g.rotateX(-PI / 2); v.malha(g, { ...o, lado: THREE.DoubleSide }, { em: [0, .24, 0], pai: G }); };
  cil(r * .7, r * .97, H - .72, { cor: '#3e3a44', mancha: '#1e1a22', manchas: .7, relevo: .2, grao: 14, contorno: .3, borda: '#a8a0b8', lustro: .5 }); cil(r * .64, r * .7, H - .7, { cor: '#fff4dc', relevo: .04, contorno: .5, borda: '#ffffff', lustro: .4 }); cil(.07, r * .64, H - .78, { cor: '#a8b6d0', mancha: '#6a7a98', manchas: .8, relevo: .4, grao: 18, contorno: .4, borda: '#ffffff', lustro: 1.2 }); v.malha(new THREE.CylinderGeometry(.065, .065, H - .5, 30), { cor: '#e8b84a', contorno: .5, borda: '#fff0c0', lustro: 1.8, relevo: .01 }, { em: [0, H / 2 - .1, 0], pai: G });
  const F = fio(v, [v3(X, Y + .06, .2), v3(X + 1.0, Y + .12, .4), v3(X + 1.75, Y + .7, .3), v3(X + 1.75, Y + 1.05, .25)], 7), l = lampada(v, 1.35, { em: [X + 1.75, Y + 1.0, .2] }), F2 = fio(v, [v3(X + 1.75, Y + 1.05, .15), v3(X + 1.1, Y + 2.9, 0), v3(X + .5, Y + H + .35, 0), v3(X, Y + H + .02, 0)], 11); polo(v, true, .2, { em: [X - .55, Y + H - .02, .2] }); polo(v, false, .2, { em: [X - .95, Y + .2, .4] });
  const p = (x: number, y: number, z: number) => () => v3(x, y, z).applyAxisAngle(v3(0, 1, 0), -.28).add(v3(X, Y, 0)); v.ponto('zn', p(.18, 1.9, .04)); v.ponto('mn', p(.38, 1.2, .04)); v.ponto('sep', p(.305, 2.5, .04)); v.ponto('col', p(.03, .8, .09)); return t => { po(t); F.anda(t * .16); F2.anda(t * .1); l.acende(.85 + .08 * sin(t * 5)); };
};

const gasta: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#2c3440', '#12161e'); const po = poeira(v, 120, '#d8e0f0', .018), monta = (x: number, txt: string, f: number) => { pilhaPalito(v, 1.65, { em: [x - .5, Y + .83, .1], gira: [0, PI + .3, 0] }); multimetro(v, 2.35, txt, { em: [x + .5, Y + 1.18, -.35] }); const l = lampada(v, 1.05, { em: [x - .5, Y + 1.95, .1] }); l.acende(f); return l; }; const A = monta(4.75, '1,50', .95), B = monta(7.15, '0,72', .12); letreiros(v, [['nova', 4.75, Y + 3.32, 0], ['gasta', 7.15, Y + 3.32, 0]], .3, '#ffffff', {}, 4);
  v.ponto('n', () => v3(5.25, Y + 1.95, .1)); v.ponto('g', () => v3(7.65, Y + 1.95, .1)); v.ponto('l', () => v3(6.65, Y + 2.5, .3)); return t => { po(t); A.acende(.9 + .06 * sin(t * 5)); B.acende(.13 + .05 * sin(t * 7) * cos(t * 3)); };
};

/** A mesma pilha nos dois sentidos: usando e recarregando. */
const recarrega: Lugar = v => {
  const Y = -2.85, X = [4.75, 7.3]; chao(v, Y, '#1a4440', '#0a201e'); const po = poeira(v, 120, '#c8fff0', .018), H = 1.9, L = lampada(v, 1.15, { em: [X[0] + .7, Y + .02, .1] }); X.forEach(x => pilhaPalito(v, H, { em: [x - .4, Y + H / 2, 0], gira: [0, PI + .3, 0] }, { pinta: 'cor = mix(cor, cor.grb, .85);' })); v.malha(caixa(.95, 1.15, .6, .16, 40), { cor: '#e8ecf2', contorno: .5, borda: '#ffffff', lustro: 1.2, relevo: .02 }, { em: [X[1] + .75, Y + .58, 0] }); polo(v, true, .15, { em: [X[1] + .55, Y + .85, .33] }); polo(v, false, .15, { em: [X[1] + .95, Y + .85, .33] });
  const cam = (x: number, alto: number) => [v3(x - .4, Y + .04, .15), v3(x + .1, Y + .06, .55), v3(x + .7, Y + .08, .4), v3(x + .72, Y + alto, .2)], volta = (x: number, alto: number) => [v3(x + .78, Y + alto, .05), v3(x + .85, Y + 1.75, -.35), v3(x + .3, Y + H + .42, -.1), v3(x - .4, Y + H + .02, 0)], F = [fio(v, cam(X[0], .12), 7), fio(v, volta(X[0], .2), 10), fio(v, cam(X[1], .2), 7), fio(v, volta(X[1], 1.1), 8)];
  letreiros(v, [['usando', X[0] + .1, Y + 3.0, 0], ['recarregando', X[1] + .1, Y + 3.0, 0]], .27, '#ffffff', {}, 6); seta(v, v3(X[0] - .15, Y + 2.62, 0), v3(X[0] - .85, Y + 2.62, 0), .03, '#8affd0'); seta(v, v3(X[1] - .85, Y + 2.62, 0), v3(X[1] - .15, Y + 2.62, 0), .03, '#ffd86a');
  v.ponto('u', () => v3(X[0] - .4, Y + 1.3, .4)); v.ponto('r', () => v3(X[1] - .4, Y + 1.3, .4)); v.ponto('f', () => v3(X[1] + .75, Y + .3, .4)); return t => { po(t); F.forEach((f, i) => f.anda(t * .15 * (i > 1 ? -1 : 1))); L.acende(.85 + .08 * sin(t * 5)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const introducaoAsPilhas: Mergulho = {
  id: 'summary-quimica-introducao-ao-estudo-das-pilhas-e-baterias', materia: 'quimica', orgaos: ['vidraria', 'termometro', 'lampada', 'pilha', 'multimetro'], nome: 'O desvio que acende a luz',
  atos: [
    { trilho: 'Só calor', quando: 'Com tudo no mesmo copo', onde: 'Na bancada', titulo: ['A reação acontece.', 'A lâmpada, não.'], tom: 'nucleo', lugar: direto, dura: 14,
      texto: 'O zinco está dentro da solução de cobre. Os elétrons passam direto de um para o outro, no ponto em que se tocam. A energia sai, mas espalhada: a solução só esquenta. Para acender a lâmpada, os elétrons precisam de um caminho mais longo.',
      gancho: 'E se eles não se tocarem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Contato direto', em: 'p', d: 4, nota: 'Zinco e Cu²⁺ se encostam: a troca acontece ali mesmo.' }, { t: 'Esquentando', em: 't', d: 4, nota: 'A energia química vira calor, que não faz corrente.' }, { t: 'Lâmpada apagada', em: 'l', d: 4, nota: 'Sem elétrons passando por um fio, não há corrente.' }] },
    { trilho: 'O desvio', quando: 'Com um copo para cada metal', onde: 'Na primeira pilha', titulo: ['Agora os elétrons', 'têm que ir pelo fio.'], tom: 'torax', lugar: separada, dura: 12,
      texto: 'Cada metal ficou no seu copo. O zinco continua oxidando, mas seus elétrons só chegam ao cobre pelo fio, e acendem a lâmpada no caminho. O eletrodo onde há oxidação é o ânodo, polo negativo. O da redução é o cátodo, polo positivo.',
      gancho: 'E a pilha do controle remoto?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ânodo (−)', em: 'an', d: 4, nota: 'O zinco oxida e solta elétrons. A lâmina vai gastando.' }, { t: 'Cátodo (+)', em: 'ca', d: 4, nota: 'O Cu²⁺ recebe os elétrons e vira cobre na lâmina.' }, { t: 'Elétrons', em: 'fio', d: 4, nota: 'Sempre do ânodo para o cátodo, e só pelo fio.' }, { t: 'Ponte salina', em: 'ponte', d: 4, nota: 'Por ela passam íons, que equilibram as cargas dos copos.' }],
      previsao: { pergunta: 'Na pilha, os elétrons saem do…', opcoes: ['cátodo', 'ânodo'], certa: 1, porque: 'No ânodo há oxidação: é ali que os elétrons são soltos.' } },
    { trilho: 'Por dentro', quando: 'Com um corte na lateral', onde: 'Numa pilha alcalina', titulo: ['Os dois copos', 'cabem num cilindro.'], tom: 'agua', lugar: aberta, dura: 12,
      texto: 'A pilha comum repete o mesmo desvio, enrolado. No meio fica zinco em pó: é o ânodo. Em volta, dióxido de manganês: é o cátodo. Entre eles, um separador molhado de base, que deixa passar íons e barra elétrons. Eles só têm a saída de fora.',
      gancho: 'Por que ela acaba?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zinco em pó', em: 'zn', d: 4, nota: 'Em pó, tem muito mais superfície para reagir.' }, { t: 'Dióxido de manganês', em: 'mn', d: 4, nota: 'Recebe os elétrons: o manganês reduz de +4 para +3.' }, { t: 'Separador', em: 'sep', d: 4, nota: 'Se ele rasga, a pilha entra em curto e só esquenta.' }, { t: 'Pino coletor', em: 'col', d: 4, nota: 'Leva os elétrons do zinco até o polo negativo.' }] },
    { trilho: 'Gastou', quando: 'Meses depois', onde: 'Em duas pilhas iguais por fora', titulo: ['Os reagentes acabam.', 'A tensão vai junto.'], tom: 'profundo', lugar: gasta, dura: 12,
      texto: 'A pilha nova marca 1,5 volt. Enquanto funciona, ela gasta os reagentes e a tensão vai caindo. Quando a reação chega ao equilíbrio, a tensão é zero. A pilha não ficou sem elétrons: ficou sem reação que os empurre.',
      gancho: 'Dá para voltar atrás?', planos: plano, retrato: .7,
      rotulos: [{ t: '1,50 V', em: 'n', d: 4, nota: 'Diferença de potencial positiva: a reação é espontânea.' }, { t: '0,72 V', em: 'g', d: 4, nota: 'Resta pouco reagente e a tensão já não basta.' }, { t: 'Quase apagada', em: 'l', d: 4, nota: 'Menos tensão, menos corrente e menos luz no filamento.' }],
      previsao: { pergunta: 'Pilha morta quer dizer que…', opcoes: ['a reação parou', 'faltam elétrons'], certa: 0, porque: 'No equilíbrio, nada mais empurra os elétrons pelo fio.' } },
    { trilho: 'Recarregar', quando: 'Ligada na tomada', onde: 'Numa pilha recarregável', titulo: ['Na recarga,', 'os elétrons voltam.'], tom: 'mata', lugar: recarrega, dura: 12,
      texto: 'Usando, a reação corre sozinha e empurra os elétrons. Recarregando, é a tomada que os empurra de volta e refaz os reagentes. Isso só dá certo em pilhas feitas para isso. Numa alcalina comum, a recarga forçada pode formar gás, vazar e até estourar.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Descarga', em: 'u', d: 4, nota: 'Espontânea: energia química vira energia elétrica.' }, { t: 'Recarga', em: 'r', d: 4, nota: 'Não espontânea: energia elétrica vira química.' }, { t: 'Carregador', em: 'f', d: 4, nota: 'Dá a energia que a reação inversa precisa.' }] },
  ],
  fecho: 'Pilha é uma oxirredução com desvio: oxidação no ânodo, redução no cátodo, elétrons pelo fio.',
};
