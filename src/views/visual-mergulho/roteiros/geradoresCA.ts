import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { malhasDoOrgao } from '../orgaos';
import { caixa } from '../pecasPlanta';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar } from '../pecasMecanica';
import { colunas } from '../pecasTrabalho';
import { fase, linhas } from '../pecasCarga';
import { lampada } from '../pecasEletro';
import { trecho } from '../pecasGas';
import { CORRENTE, mesa } from '../pecasCircuito';
import { CAMPO_B, condutor, dinamo, NORTE, SUL } from '../pecasIma';

const { PI, sin, cos, max, min, abs } = Math, Y = -2.6;

/** O ímã desce, encaixa nas bobinas e gira. A luz vem do giro. */
const girarImas: Lugar = v => { chao(v, Y - .06, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), D = dinamo(v, 1.2, [5.15, Y + 2.65, 0]), P = lampada(v, 1.5, { em: [7.4, Y + .02, .1] }); condutor(v, new THREE.CatmullRomCurve3([v3(5.75, Y + .18, .3), v3(6.3, Y + .06, .5), v3(6.9, Y + .06, .45), v3(7.4, Y + .1, .3)]), { n: 9, r: .03 }).anda(.3); let g = 0, a = -1; v.ponto('i', () => D.G.localToWorld(v3(-.45, 1.0 - 1.45 * enc, .2))); v.ponto('b', () => v3(5.35, Y + .5, .6)); v.ponto('l', () => v3(7.4, Y + 1.5, .1)); let enc = 1; return t => { po(t); const u = fase(t, 10, .5), k = trecho(u, .12, .3) - trecho(u, .92, .99), w = trecho(u, .3, .5) - trecho(u, .82, .92); enc = k; if (a >= 0) g += max(0, min(.1, t - a)) * 9 * w; a = t; D.poe(g, k); P.acende(w * (.88 + .12 * sin(g * 4))); }; };
/** Espira que gira no campo, ligada a dois anéis inteiros. */
function gerador(v: Vivo, C: THREE.Vector3) {
  const w = .72, z = .85, o: Partial<OpcoesDoTecido> = { contorno: .5, borda: '#ffffff', lustro: 1.3, relevo: .01, luz: .08 }; [[-1, NORTE], [1, SUL]].forEach(([s, c]) => v.malha(caixa(.6, 1.3, 1.6, .08, 26), { cor: c as string, ...o }, { em: [C.x + (s as number) * 1.55, C.y, -.1] })); const e = [placar(v, ['N'], .5, '#ffffff', 1.5), placar(v, ['S'], .5, '#ffffff', 1.5)], G = v.grupoVazio({ em: [C.x, C.y, 0] }), W = condutor(v, new THREE.CatmullRomCurve3([v3(.08, 0, 1.45), v3(.08, 0, z + .1), v3(.2, 0, z), v3(w * .9, 0, z), v3(w, 0, z * .85), v3(w, 0, 0), v3(w, 0, -z * .85), v3(w * .9, 0, -z), v3(0, 0, -z), v3(-w * .9, 0, -z), v3(-w, 0, -z * .85), v3(-w, 0, 0), v3(-w, 0, z * .85), v3(-w * .9, 0, z), v3(-.2, 0, z), v3(-.08, 0, z + .1), v3(-.08, 0, 1.2)], false, 'centripetal'), { n: 26, r: .045, pai: G }), face = v.malha(new THREE.PlaneGeometry(w * 1.9, z * 1.9).rotateX(-PI / 2), { cor: CAMPO_B, luz: .5, opaco: .22, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { pai: G, ordem: 4 }); void face; [1.2, 1.45].forEach(d => v.malha(new THREE.TorusGeometry(.17, .045, 14, 50), { cor: '#d8a24a', contorno: .5, borda: '#fff0c8', lustro: 1.8, relevo: 0 }, { pai: G, em: [0, 0, d] }));
  return { G, W, letras: () => { e[0](0, v3(C.x - 1.55, C.y, .74)); e[1](0, v3(C.x + 1.55, C.y, .74)); }, lado: () => G.localToWorld(v3(cos(G.rotation.z) > 0 ? w : -w, 0, .1)) };
}
/** Ângulo do giro: em zero, a espira está deitada e o fluxo é nulo. */
const girar: Lugar = v => { chao(v, Y - .3, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), C = v3(5.6, -1.2, 0), M = gerador(v, C), L = linhas(v, [-.45, 0, .45].map(h => [v3(C.x - 1.2, C.y + h, -.3), v3(C.x, C.y + h, -.3), v3(C.x + 1.2, C.y + h, -.3)]), CAMPO_B, .012, .85), P = lampada(v, .95, { em: [7.75, Y + .1, 1.0] }); let s = 0, q = -1; v.ponto('e', () => M.lado()); v.ponto('a', () => v3(C.x, C.y - .15, 1.45)); v.ponto('l', () => v3(7.75, Y + 1.05, 1.0)); return t => { po(t); L(t); const a = (t - 21) * 1.0 + .45; M.G.rotation.z = a; if (q >= 0) s += max(0, min(.1, t - q)) * .1 * cos(a); q = t; M.W.anda(s); M.letras(); P.acende(abs(cos(a)) ** 1.5); }; };
/** Fluxo e tensão na mesma volta: quando um está no topo, o outro passa pelo zero. */
const senoide: Lugar = v => { chao(v, Y - .3, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), g = grafico(v, { em: [4.35, -2.4, 0], w: 3.05, h: 2.15, T: 2, Y: [-1.15, 1.15], nomes: ['t', ''], curvas: [{ f: x => cos(x * 2 * PI), cor: CAMPO_B }, { f: x => sin(x * 2 * PI), cor: CORRENTE }], marcas: [['1 volta', 1, -1.32], ['2 voltas', 2, -1.32]] }); v.ponto('f', () => g.em(1.0, 0)); v.ponto('t', () => g.em(.25, 1)); v.ponto('z', () => g.em(.5, 1)); return t => { po(t); g.poe(2 * fase(t, 10, .52)); }; };
/** Duas bobinas no mesmo ferro. A razão das voltas é a razão das tensões. */
const transformar: Lugar = v => {
  chao(v, Y - .2, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), C = v3(5.85, -1.25, 0), a = 1.05, b = .85, f: OpcoesDoTecido = { cor: '#7c8696', contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: .02, pinta: 'cor *= .86 + .14 * step(.5, fract(vP.z * 16.));' }; [[-a, 0, .34, 2 * b + .34], [a, 0, .34, 2 * b + .34], [0, b, 2 * a, .34], [0, -b, 2 * a, .34]].forEach(([x, y, w, h]) => v.malha(new THREE.BoxGeometry(w, h, .42), f, { em: [C.x + x, C.y + y, 0] })); const bob = (x: number, n: number, cor: string, R: number, m: number) => { const H = 1.05, P = Array.from({ length: n * 24 + 1 }, (_, i) => { const u = i / (n * 24), w = u * n * 2 * PI; return v3(C.x + x + R * cos(w), C.y - H / 2 + H * u, R * sin(w)); }); return condutor(v, new THREE.CatmullRomCurve3([v3(C.x + x * 1.75, P[0].y, .25), ...P, v3(C.x + x * 1.75, P[P.length - 1].y, .25)], false, 'centripetal'), { n: m, r: n > 8 ? .035 : .06, cor, passos: n * 60, opaco: .92 }); }, A = bob(-a, 12, '#e08a4a', .36, 44), B = bob(a, 3, '#e8b04a', .38, 18), K = new THREE.CatmullRomCurve3([v3(-a, -b), v3(-a, 0), v3(-a, b), v3(0, b), v3(a, b), v3(a, 0), v3(a, -b), v3(0, -b)].map(p => p.add(v3(C.x, C.y, .25))), true, 'centripetal', .1), x = new THREE.Object3D(), M = v.muitas(new THREE.ConeGeometry(.07, .2, 16), { cor: CAMPO_B, luz: 1.1, contorno: 0, relevo: 0 }, 14, () => {}, { ordem: 9 }), T = [placar(v, ['220 V · 1 A'], .27, '#ffffff', 7), placar(v, ['55 V · 4 A'], .27, CORRENTE, 7)], UP = v3(0, 1, 0); v.ponto('p', () => v3(C.x - a, C.y + .35, .4)); v.ponto('s', () => v3(C.x + a, C.y + .3, .4)); v.ponto('n', () => v3(C.x, C.y + b + .1, .2));
  return t => { po(t); const w = t * 2.4 + .8, k = sin(w); A.anda(.03 * -cos(w)); B.anda(.12 * cos(w)); for (let i = 0; i < 14; i++) { const u = (i / 14 + 1 - .04 * cos(w)) % 1; x.position.copy(K.getPointAt(u)); x.quaternion.setFromUnitVectors(UP, K.getTangentAt(u).multiplyScalar(k >= 0 ? 1 : -1)); x.scale.setScalar(max(.05, abs(k))); x.updateMatrix(); M.setMatrixAt(i, x.matrix); } M.instanceMatrix.needsUpdate = true; T[0](0, v3(C.x - a, C.y - b - .42, .5)); T[1](0, v3(C.x + a + .1, C.y - b - .42, .5)); };
};
/** Mesma potência em dois fios: a tensão alta quase não perde. */
const transmitir: Lugar = v => {
  chao(v, Y - .06, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), G = v.grupoVazio({ em: [4.95, 0, 0], gira: [0, -.6, 0] }), COR: Record<string, OpcoesDoTecido> = { electric_transformer: { cor: '#7f9aa0' }, Material: { cor: '#6c868c' }, 'Material.002': { cor: '#94b0b4' }, 'Material.001': { cor: '#d8784a', lustro: 1.6 }, 'Material.003': { cor: '#aab4bc', lustro: 1.4 } }, M = malhasDoOrgao('transformador-rua', 3.3), c = new THREE.Box3(); M.forEach(({ g }) => { g.computeBoundingBox(); c.union(g.boundingBox!); }); M.forEach(({ g, m }) => { g.translate(0, Y - .04 - c.min.y, 0); v.malha(g, { contorno: .45, borda: '#ffffff', lustro: .8, relevo: .02, ...(COR[m.name] ?? { cor: '#8a9aa0' }) }, { pai: G }); }); const K = colunas(v, ['#ff7a5a', '#8df0a0'], [6.7, Y + .3, .2], 1.55, .95, .46, { nomes: ['10 kV', '500 kV'], letra: .2 }), T = placar(v, ['100 kW', '40 W'], .26, '#ffffff', 6), U = placar(v, ['100 kW', '40 W'], .26, '#ffffff', 6); v.ponto('t', () => G.localToWorld(v3(0, Y + 1.0, .7))); v.ponto('i', () => G.localToWorld(v3(-.1, Y + 1.75, .1))); v.ponto('p', () => v3(6.7, Y + 1.15, .45)); return t => { po(t); const k = .97 + .03 * sin(t * 3); K.poe(0, .92 * k); K.poe(1, .012); T(0, v3(6.7, Y + 1.98, .3)); U(1, v3(7.65, Y + .55, .3)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const geradoresCA: Mergulho = {
  id: 'summary-fisica-inducao-eletromagnetica-analise-da-corrente-induzida-em-geradores', materia: 'fisica', orgaos: ['dinamo', 'lampada', 'transformador-rua'], nome: 'Do giro à tomada',
  atos: [
    { trilho: 'O dínamo', quando: 'Ao pedalar', onde: 'No farol da bicicleta', titulo: ['Girou o ímã.', 'Acendeu a luz.'], tom: 'ceu', lugar: girarImas, dura: 10,
      texto: 'O pneu gira um eixo, e o eixo gira um ímã no meio de uma bobina. O fluxo na bobina muda sem parar, e a mudança induz corrente. Não há pilha: a energia vem da perna. Pela lei de Lenz, a bobina resiste ao giro. Com o farol aceso, pedalar fica mais pesado. Energia elétrica não sai de graça.',
      gancho: 'Que cara tem essa corrente?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ímã no eixo', em: 'i', d: 4, nota: 'Vários polos alternados: o fluxo troca muitas vezes por volta.' }, { t: 'Bobina', em: 'b', d: 4, nota: 'Fica parada. Tanto faz quem gira, o ímã ou a bobina.' }, { t: 'Farol', em: 'l', d: 4, nota: 'Mais rápido o giro, maior a tensão e mais forte a luz.' }] },
    { trilho: 'A espira', quando: 'A cada volta', onde: 'Entre dois polos', titulo: ['O mesmo motor,', 'ao contrário.'], tom: 'noite', lugar: girar, dura: 8,
      texto: 'No motor, a corrente entra e sai o giro. Aqui, o giro entra e sai a corrente. O ângulo entre o campo e a espira muda, e o fluxo Φ = B·A·cos θ varia. Cada lado do fio sobe em meia volta e desce na outra: a corrente inverte. Dois anéis inteiros levam isso ao circuito sem torcer os fios.',
      gancho: 'Dá para desenhar isso no tempo?', planos: mesa(30, 9.4), retrato: .5,
      rotulos: [{ t: 'Lado da espira', em: 'e', d: 4, nota: 'Cruza as linhas mais depressa quando passa em frente ao polo.' }, { t: 'Anéis', em: 'a', d: 4, nota: 'Inteiros, dão corrente alternada. Partidos, dariam contínua.' }, { t: 'Lâmpada', em: 'l', d: 4, nota: 'Pisca duas vezes por volta: uma em cada sentido.' }],
      previsao: { pergunta: 'Quando o fluxo na espira é máximo, a tensão induzida é…', opcoes: ['máxima', 'zero'], certa: 1, porque: 'No topo, o fluxo para de mudar por um instante. Sem mudança, sem tensão.' } },
    { trilho: 'A senoide', quando: 'Ao longo de duas voltas', onde: 'No gráfico do tempo', titulo: ['Fluxo no topo,', 'tensão no zero.'], tom: 'campo', lugar: senoide, dura: 10,
      texto: 'O fluxo desenha um cosseno. A tensão, que é a rapidez da mudança, desenha um seno: um quarto de volta depois. No Brasil, a rede faz 60 ciclos por segundo e a corrente troca de sentido 120 vezes. Os 127 V da tomada são o valor eficaz. O pico é √2 vezes maior: uns 180 V.',
      gancho: 'Por que não usar contínua?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Fluxo', em: 'f', d: 4, nota: 'Máximo quando a espira encara o campo de frente.' }, { t: 'Tensão', em: 't', d: 4, nota: 'Máxima onde a curva do fluxo é mais inclinada.' }, { t: 'Inversão', em: 'z', d: 4, nota: 'A tensão cruza o zero e a corrente troca de sentido.' }] },
    { trilho: 'O transformador', quando: 'Com corrente alternada', onde: 'Em volta do mesmo ferro', titulo: ['Nada encosta.', 'A energia passa.'], tom: 'tarde', lugar: transformar, dura: 8,
      texto: 'Duas bobinas no mesmo núcleo de ferro. A corrente alternada da primeira faz o fluxo ir e vir; ele atravessa a segunda e induz tensão nela. U₁/U₂ = N₁/N₂: com um quarto das voltas, um quarto da tensão. A potência se conserva, então a corrente quadruplica. Com corrente contínua, nada: fluxo parado.',
      gancho: 'Para que mexer na tensão?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Primário', em: 'p', d: 4, nota: '12 voltas, 220 V, 1 A: 220 watts entrando.' }, { t: 'Secundário', em: 's', d: 4, nota: '3 voltas, 55 V, 4 A: os mesmos 220 watts saindo.' }, { t: 'Núcleo', em: 'n', d: 4, nota: 'Leva o fluxo de uma bobina à outra. É feito em lâminas.' }],
      previsao: { pergunta: 'Para perder menos energia no caminho, a usina transmite em…', opcoes: ['tensão alta', 'corrente alta'], certa: 0, porque: 'A perda no fio é R·i². Tensão alta permite corrente baixa.' } },
    { trilho: 'O caminho', quando: 'Da usina até a rua', onde: 'Em centenas de quilômetros', titulo: ['Sobe para viajar.', 'Desce para usar.'], tom: 'bancada', lugar: transmitir, dura: 8,
      texto: 'Para levar 1 MW por um fio de 10 Ω: com 10 mil volts, passam 100 A, e a perda R·i² é de 100 kW, um décimo de tudo. Com 500 mil volts, passam 2 A, e se perdem 40 W. Tensão 50 vezes maior, perda 2500 vezes menor. O transformador da rua desfaz o caminho e entrega 127 ou 220 V.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Radiador', em: 't', d: 4, nota: 'O óleo leva o calor das bobinas até estas aletas.' }, { t: 'Isolador', em: 'i', d: 4, nota: 'As saias de cerâmica impedem que a corrente salte.' }, { t: 'Perda no fio', em: 'p', d: 4, nota: 'R·i²: depende da corrente ao quadrado, não da tensão da linha.' }] },
  ],
  fecho: 'Girar muda o fluxo, o fluxo induz tensão alternada, e o transformador ajusta essa tensão à viagem e ao uso.',
};
