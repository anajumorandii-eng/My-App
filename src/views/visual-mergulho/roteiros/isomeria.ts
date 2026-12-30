import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { VIDRO } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { caixa } from '../pecasPlanta';
import * as THREE from 'three';
import { mol, realca, trilha } from '../pecasOrganica';

const { sin, PI } = Math;

/** C₄H₁₀ de dois jeitos. */
const formula: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#2c4a72', '#0f1a30'); const po = poeira(v, 120, '#dce8ff', .018), A = mol(v, 'butano', { em: [4.7, -.8, 0], escala: .92 }), B = mol(v, 'isobutano', { em: [7.35, -.6, 0], escala: .92, gira: [0, 0, -.5] }); trilha(v, 'butano', [0, 1, 2, 3], '#ffd24a', A.G, .22); trilha(v, 'isobutano', [0, 1, 2], '#ffd24a', B.G, .22); trilha(v, 'isobutano', [1, 3], '#ff8a5a', B.G, .22);
  letreiros(v, [['C₄H₁₀', 4.7, -2.0, .3], ['C₄H₁₀', 7.3, -2.0, .3]], .38, '#ffe08a', {}, 4); v.ponto('a', () => A.onde(1, .3)); v.ponto('b', () => B.onde(3, .3)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.y = .5 * sin(t * .4 + i); }); };
};

/** C₃H₈O em três arranjos. */
const plana: Lugar = v => {
  const Y = -2.85, L = [['propanol1', 4.15, [3, 11], 'propan-1-ol'], ['propanol2', 6.0, [3, 11], 'propan-2-ol'], ['metoxietano', 7.85, [1], 'metoxietano']] as const; chao(v, Y, '#2a5450', '#0e201e'); const po = poeira(v, 120, '#dcfff4', .018), M = L.map(([m, x, l]) => { const q = mol(v, m, { em: [x, -.85, 0], escala: .6 }); realca(v, m, l, '#ff6a5a', q.G); v.ponto(m, () => q.meio(l, .3)); return q; });
  letreiros(v, L.map(([, x, , n]) => [n, x, -1.9, .3] as const), .25, '#ffffff', {}, 6); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .45 * sin(t * .4 + i * 1.3); }); };
};

/** A dupla trava: mesmo lado ou lados opostos. */
const cisTrans: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#4c3560', '#180e22'); const po = poeira(v, 120, '#f0dcff', .018), A = mol(v, 'but2eno-cis', { em: [4.6, -.8, 0], escala: .84 }), B = mol(v, 'but2eno-trans', { em: [7.45, -.8, 0], escala: .84 }); for (const [m, q] of [['but2eno-cis', A], ['but2eno-trans', B]] as const) { realca(v, m, [0, 3], '#ffd24a', q.G, 1.35); trilha(v, m, [1, 2], '#5ad0ff', q.G, .24); }
  letreiros(v, [['cis', 4.7, -2.0, .3], ['trans', 7.35, -2.0, .3]], .4, '#ffe08a', {}, 3); v.ponto('c', () => A.meio([0, 3], .35)); v.ponto('d', () => A.meio([1, 2], -.2)); v.ponto('t', () => B.onde(3, .35)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};

/** Uma luva e o reflexo dela. */
const luvas: Lugar = v => {
  const po = poeira(v, 130, '#dff4ff', .02), o = { contorno: .5, borda: '#e8f8ff', lustro: .9 }, A = v.grupoVazio({ em: [4.8, -1.35, 0] }), B = v.grupoVazio({ em: [7.2, -1.35, 0] }); criatura(v, 'luva', 3.9, { pai: A, gira: [PI / 2, PI, 0] }, o); criatura(v, 'luva', 3.9, { pai: B, gira: [PI / 2, PI, 0] }, o); B.scale.x = -1;
  v.malha(caixa(.05, 3.5, 2.4, .02, 20), { ...VIDRO, cor: '#bfe8ff' }, { em: [6, -1.25, 0], ordem: 8 }); v.ponto('a', () => v3(4.8, -1.4, .6)); v.ponto('b', () => v3(7.2, -1.4, .6)); v.ponto('e', () => v3(6, .1, .6)); return t => { po(t); const a = .5 * sin(t * .4); A.rotation.y = a; B.rotation.y = -a; };
};

/** Os dois ácidos láticos frente a frente. */
const quiral: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#2e5038', '#0f2014'); const po = poeira(v, 120, '#e0ffdc', .018), A = mol(v, 'lactico-r', { em: [4.6, -1.0, 0], escala: .88 }), B = mol(v, 'lactico-s', { em: [7.4, -1.0, 0], escala: .88 }); realca(v, 'lactico-r', [1], '#ffd24a', A.G, 1.5); realca(v, 'lactico-s', [1], '#ffd24a', B.G, 1.5); v.malha(caixa(.05, 3.0, 2.2, .02, 20), { ...VIDRO, cor: '#bfe8ff' }, { em: [6, -1.3, 0], ordem: 8 });
  v.ponto('q', () => A.onde(1, .3)); v.ponto('o', () => B.onde(2, .3)); v.ponto('c', () => B.meio([3, 4, 5], -.55)); return t => { po(t); const a = .6 * sin(t * .4); A.G.rotation.y = a; B.G.rotation.y = -a; };
};

/** O plano da luz gira dentro do tubo, para um lado ou para o outro. */
const luz: Lugar = v => {
  const po = poeira(v, 130, '#fff0c8', .02), n = 34, L = [[-.35, 1, '#ffd24a'], [-1.95, -1, '#8ae4ff']] as const, R = L.map(([y, s, c]) => { const G = v.grupoVazio({ em: [6, y, 0], gira: [0, -.5, 0] }), m = v.muitas(caixa(.035, .92, .035, .01, 4), { cor: c, luz: .9, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}, { pai: G }), T = new THREE.CylinderGeometry(.62, .62, 1.9, 60, 1, true).rotateZ(PI / 2); v.malha(T, { ...VIDRO, cor: '#dff2ff' }, { pai: G, ordem: 8 }); [-1.85, 1.85].forEach(x => v.malha(new THREE.TorusGeometry(.62, .05, 18, 60).rotateY(PI / 2), { cor: '#c8d0dc', contorno: .7, borda: '#ffffff', lustro: 1.4, relevo: 0 }, { pai: G, em: [x, 0, 0] })); return { y, s, m }; }), x = new THREE.Object3D();
  letreiros(v, [['+', 8.05, -.35, .9], ['−', 8.05, -1.95, .9]], .5, '#ffffff', {}, 2); v.ponto('d', () => v3(4.35, -.2, .8)); v.ponto('t', () => v3(6, -.2, .8)); v.ponto('g', () => v3(7.6, -1.8, -.2));
  return t => { po(t); R.forEach(({ s, m }) => { for (let i = 0; i < n; i++) { const u = (i + (t * 1.2) % 1) / n, p = -2.3 + u * 4.6; x.position.set(p, 0, 0); x.rotation.set(s * trecho(p, -.95, .95) * .95, 0, 0); x.scale.set(1, .55 + .45 * Math.abs(sin(p * 4 - t * 3)), 1); x.updateMatrix(); m.setMatrixAt(i, x.matrix); } m.instanceMatrix.needsUpdate = true; }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const isomeria: Mergulho = {
  id: 'summary-quimica-isomeria', materia: 'quimica', orgaos: ['luva'], nome: 'Iguais na conta, diferentes na forma',
  atos: [
    { trilho: 'A conta', quando: 'Contando átomo por átomo', onde: 'Em dois gases', titulo: ['Quatro carbonos.', 'Dois esqueletos.'], tom: 'agua', lugar: formula, dura: 12,
      texto: 'Os dois são C₄H₁₀. No butano, os carbonos estão em fila. No isobutano, um deles virou galho. Só por isso, um ferve a −0,5 °C e o outro a −12 °C. Isômeros têm a mesma fórmula molecular e estruturas diferentes. Sem fórmula igual, não há isomeria.',
      gancho: 'O que mais pode mudar de lugar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Butano', em: 'a', d: 4, nota: 'Mais comprido, encosta melhor nos vizinhos e ferve depois.' }, { t: 'O galho', em: 'b', d: 4, nota: 'Mesma conta, outra cadeia: é isomeria de cadeia.' }] },
    { trilho: 'Plana', quando: 'Movendo o oxigênio', onde: 'Em três C₃H₈O', titulo: ['Muda o lugar', 'ou muda a família.'], tom: 'mata', lugar: plana, dura: 12,
      texto: 'Nos dois primeiros, o OH só trocou de carbono: isomeria de posição. No terceiro, o oxigênio foi para o meio da cadeia, e o álcool virou éter: isomeria de função. Em todos esses casos, basta olhar quem está ligado a quem. É a isomeria plana.',
      gancho: 'E quando as ligações são as mesmas?', planos: plano, retrato: .7,
      rotulos: [{ t: 'OH no carbono 1', em: 'propanol1', d: 4, nota: 'Álcool primário: ferve a 97 °C. O outro, a 82 °C.' }, { t: 'OH no carbono 2', em: 'propanol2', d: 4, nota: 'A mesma função, mas em outra posição da cadeia.' }, { t: 'O entre carbonos', em: 'metoxietano', d: 4, nota: 'Já não é álcool: é um éter, que ferve perto de 7 °C.' }],
      previsao: { pergunta: 'Propanal e propanona, ambos C₃H₆O, são isômeros de…', opcoes: ['função', 'posição'], certa: 0, porque: 'Um é aldeído e o outro é cetona: famílias diferentes.' } },
    { trilho: 'Cis e trans', quando: 'Com uma dupla no meio', onde: 'Em dois but-2-enos', titulo: ['A dupla não gira.', 'O lado passa a contar.'], tom: 'nucleo', lugar: cisTrans, dura: 12,
      texto: 'Numa ligação simples, as pontas giram à vontade. A dupla trava. Se os dois CH₃ ficam do mesmo lado, é cis; se ficam em lados opostos, trans. Só existe quando cada carbono da dupla tem dois grupos diferentes. No propeno, um deles tem dois H: não há.',
      gancho: 'E sem nenhuma dupla?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Mesmo lado', em: 'c', d: 4, nota: 'O cis é levemente polar e ferve um pouco acima do trans.' }, { t: 'Dupla ligação', em: 'd', d: 4, nota: 'Girar exigiria romper a ligação π. Por isso trava.' }, { t: 'Lados opostos', em: 't', d: 4, nota: 'No trans, os dois lados se compensam: é apolar.' }] },
    { trilho: 'As mãos', quando: 'Diante de um espelho', onde: 'Com um par de luvas', titulo: ['Iguais no espelho.', 'Não servem trocadas.'], tom: 'bancada', lugar: luvas, dura: 12,
      texto: 'Uma luva é o reflexo da outra: mesmos dedos, mesmo tamanho. Ainda assim, a direita não veste a mão esquerda. Gire quanto quiser, elas não se sobrepõem. Um objeto que não coincide com a própria imagem no espelho é quiral. Há moléculas assim.',
      gancho: 'Como saber se uma molécula é assim?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Uma mão', em: 'a', d: 4, nota: 'Quiral vem da palavra grega que significa mão.' }, { t: 'O espelho', em: 'e', d: 4, nota: 'Cada ponto fica à mesma distância, do outro lado.' }, { t: 'O reflexo', em: 'b', d: 4, nota: 'Repare: os polegares apontam para lados opostos.' }] },
    { trilho: 'Carbono quiral', quando: 'Contando os vizinhos', onde: 'No ácido lático', titulo: ['Quatro vizinhos,', 'todos diferentes.'], tom: 'linfa', lugar: quiral, dura: 12,
      texto: 'O carbono em destaque está ligado a H, OH, CH₃ e COOH. Como os quatro são diferentes, há duas montagens possíveis, uma o espelho da outra: são os enantiômeros. Se dois vizinhos fossem iguais, girar a molécula bastaria para fazer uma virar a outra.',
      gancho: 'Se são tão parecidos, como separar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbono quiral', em: 'q', d: 4, nota: 'Procure o carbono com quatro grupos diferentes.' }, { t: 'OH', em: 'o', d: 4, nota: 'Um dos quatro grupos. Os outros são H, CH₃ e COOH.' }, { t: 'Carboxila', em: 'c', d: 4, nota: 'O músculo em esforço produz só um desses dois ácidos.' }],
      previsao: { pergunta: 'O propan-2-ol tem carbono quiral?', opcoes: ['Tem', 'Não tem'], certa: 1, porque: 'O carbono do meio está ligado a dois CH₃ iguais.' } },
    { trilho: 'A luz', quando: 'Dentro do polarímetro', onde: 'Em dois tubos', titulo: ['Um gira para lá,', 'o outro para cá.'], tom: 'nervo', lugar: luz, dura: 12,
      texto: 'Enantiômeros têm a mesma fusão, a mesma densidade e a mesma solubilidade. A diferença aparece com luz polarizada, que vibra num plano só: um gira esse plano para a direita (+), e o outro, o mesmo tanto para a esquerda (−). Meio a meio, nada gira: é o racêmico.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Luz polarizada', em: 'd', d: 4, nota: 'O filtro só deixa passar a luz que vibra num plano.' }, { t: 'Solução', em: 't', d: 4, nota: 'Cada molécula quiral no caminho gira um pouco o plano.' }, { t: 'Plano girado', em: 'g', d: 4, nota: 'No corpo, enzimas também distinguem as duas mãos.' }] },
  ],
  fecho: 'Mesma fórmula, estruturas diferentes: pela ligação, pelo lado da dupla ou pela mão.',
};
