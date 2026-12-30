import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { poeira, vista } from '../pecasGenetica';
import { arco, atomo, CARGA, elos, emVolta, formaDaCarga, parLivre, poeMolecula, seta, TETRA } from '../pecasQuimica';

const { sin, cos, PI } = Math, Y1 = v3(0, 1, 0);
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;
const plana = (n: number, giro = PI / 2) => Array.from({ length: n }, (_, i) => v3(cos(giro + i * PI * 2 / n), sin(giro + i * PI * 2 / n), 0));
/** Duas ligações abertas para baixo, com o ângulo dado em graus. */
const aberta = (g: number) => { const a = g * PI / 360; return [v3(sin(a), -cos(a), 0), v3(-sin(a), -cos(a), 0)]; };

const repulsao: Lugar = v => {
  const po = poeira(v, 160, '#e8e0ff', .016), G = v.grupoVazio({ em: [6.2, -1, 0], gira: [.25, 0, 0] }); v.malha(bola(.42, 50), atomo('C'), { pai: G });
  const ini = [v3(.2, 1, .1), v3(.75, .8, .1), v3(-.55, .9, .3), v3(.15, .9, -.7)].map(d => d.normalize()), L = TETRA.map((_, i) => parLivre(v, 1.9, { pai: G }, ['#ffd86a', '#ffb05a', '#ff9a8a', '#d8b0ff'][i])), a = new THREE.Quaternion(), b = new THREE.Quaternion(), lin = TETRA.map(d => seta(v, d.clone().multiplyScalar(1.95), d.clone().multiplyScalar(2.45), .028, '#ffffff', { pai: G }));
  v.ponto('centro', () => G.localToWorld(v3(0, 0, .45))); v.ponto('par', () => L[1].localToWorld(v3(0, 1.4, 0))); v.ponto('empurra', () => L[0].localToWorld(v3(0, 1.75, 0))); return t => { po(t); const u = ciclo(t, 11, .62), k = suave(trecho(u, .1, .45)) * (1 - suave(trecho(u, .92, 1))); L.forEach((g, i) => { a.setFromUnitVectors(Y1, ini[i]); b.setFromUnitVectors(Y1, TETRA[i]); g.quaternion.copy(a.slerp(b, k)); g.scale.setScalar(1 + .03 * sin(t * 1.4 + i)); }); lin.forEach(s => { s.visible = k > .8; s.scale.setScalar(1 + .02 * sin(t * 2)); }); G.rotation.y = t * .22; };
};

const poucas: Lugar = v => {
  const po = poeira(v, 150, '#d8f0ff', .016), A = v.grupoVazio({ em: [6.2, -.05, 0] }), B = v.grupoVazio({ em: [6.2, -2.2, .1], gira: [-.35, 0, 0] }); poeMolecula(v, [['C', 0, 0, 0], ['O', 1.35, 0, 0], ['O', -1.35, 0, 0]], [[0, 1, 2], [0, 2, 2]], { pai: A }, 1.25);
  const T = plana(3), m = emVolta('B', ['F', 'F', 'F'], T, 1.15); poeMolecula(v, m.a, m.l, { pai: B, escala: .92 }, 1.2); arco(v, v3(), v3(1, 0, 0), v3(-1, .0001, 0), .85, '#ffe08a', { pai: A }); arco(v, v3(), T[0], T[1], .62, '#ffe08a', { pai: B }); arco(v, v3(), T[0], T[2], .62, '#ffe08a', { pai: B }); arco(v, v3(), T[1], T[2], .62, '#ffe08a', { pai: B });
  v.ponto('co2', () => v3(6.2, .85, 0)); v.ponto('bf3', () => B.localToWorld(v3(.95, -.55, 0))); v.ponto('b', () => B.localToWorld(v3(-.35, .1, .45))); return t => { po(t); A.rotation.set(.12 * sin(t * .5), .3 * sin(t * .4), 0); B.rotation.set(-.35 + .15 * sin(t * .4), .45 * sin(t * .35 + 1), 0); };
};

const tetraedro: Lugar = v => {
  const po = poeira(v, 160, '#e0ffe8', .016), G = v.grupoVazio({ em: [6.25, -1.15, 0] }), d = 1.65, m = emVolta('C', ['H', 'H', 'H', 'H'], TETRA, d); poeMolecula(v, m.a, m.l, { pai: G }, 1.45); const P = TETRA.map(q => q.clone().multiplyScalar(d + .1)), par: [THREE.Vector3, THREE.Vector3][] = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) par.push([P[i], P[j]]); elos(v, par, .014, { cor: '#b8ffd0', luz: .8, contorno: 0, relevo: 0 }, { pai: G });
  const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute([[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]].flatMap(l => l.flatMap(i => P[i].toArray())), 3)); f.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(24).fill(0), 2)); f.computeVertexNormals(); v.malha(f, { cor: '#8affc0', opaco: .1, contorno: .5, borda: '#e8fff0', lustro: 1, relevo: 0, lado: THREE.DoubleSide }, { pai: G, ordem: 9 }); arco(v, v3(), TETRA[0], TETRA[1], .85, '#ffe08a', { pai: G });
  v.ponto('ang', () => G.localToWorld(TETRA[0].clone().add(TETRA[1]).normalize().multiplyScalar(.95))); v.ponto('c', () => G.localToWorld(v3(0, 0, .3))); v.ponto('h', () => G.localToWorld(P[2].clone())); return t => { po(t); G.rotation.set(.18, t * .24, 0); };
};

const pares: Lugar = v => {
  const po = poeira(v, 150, '#e8e8ff', .016), N = v.grupoVazio({ em: [4.75, -1.35, 0] }), O = v.grupoVazio({ em: [7.75, -1.15, 0] }), c = -cos(107 / 180 * PI), baixo = [0, 1, 2].map(i => { const a = i * PI * 2 / 3 + .5, s = Math.sqrt((1 + c) * 2 / 3); return v3(cos(a) * s, -Math.sqrt(1 - s * s), sin(a) * s); }), m = emVolta('N', ['H', 'H', 'H'], baixo, 1.15), ag = aberta(104.5), w = emVolta('O', ['H', 'H'], ag, 1.15);
  poeMolecula(v, m.a, m.l, { pai: N }, 1.3); poeMolecula(v, w.a, w.l, { pai: O }, 1.3); parLivre(v, 1.55, { pai: N }); const L = [1, -1].map(s => { const g = parLivre(v, 1.5, { pai: O }); g.quaternion.setFromUnitVectors(Y1, v3(0, .6, s * .8).normalize()); return g; }); arco(v, v3(), baixo[0], baixo[1], .62, '#ffe08a', { pai: N }); arco(v, v3(), ag[0], ag[1], .66, '#ffe08a', { pai: O });
  v.ponto('livre', () => N.localToWorld(v3(0, 1.2, 0))); v.ponto('nh3', () => N.localToWorld(v3(0, -.75, .3))); v.ponto('h2o', () => O.localToWorld(v3(0, -.75, .2))); v.ponto('dois', () => L[0].localToWorld(v3(0, 1.2, 0))); return t => { po(t); N.rotation.set(.12, t * .22, 0); O.rotation.set(.1, -.55 + .4 * sin(t * .35), 0); };
};

const soma: Lugar = v => {
  const po = poeira(v, 150, '#d8f4ff', .016), A = v.grupoVazio({ em: [6.2, -.1, 0] }), B = v.grupoVazio({ em: [6.2, -2.15, .1] }), co: Parameters<typeof formaDaCarga>[0] = [['C', 0, 0, 0], ['O', 1.15, 0, 0], ['O', -1.15, 0, 0]], ag = aberta(104.5), w = emVolta('O', ['H', 'H'], ag, .85);
  poeMolecula(v, co, [[0, 1, 2], [0, 2, 2]], { pai: A }, 1); v.malha(formaDaCarga(co, [.9, -.8, -.8]), CARGA, { pai: A, ordem: 8 }); poeMolecula(v, w.a, w.l, { pai: B }, 1.05); v.malha(formaDaCarga(w.a, [-1, 1, 1], 2), CARGA, { pai: B, ordem: 8 });
  for (const s of [1, -1]) seta(v, v3(s * .35, .92, 0), v3(s * 1.45, .92, 0), .045, '#ffe08a', { pai: A }); ag.forEach(d => seta(v, d.clone().multiplyScalar(.95).add(v3(d.x * .62, 0, .25)), v3(d.x * .42, .02, .25), .038, '#ffe08a', { pai: B })); const r = seta(v, v3(0, .55, .2), v3(0, 1.4, .2), .062, '#ffffff', { pai: B });
  v.ponto('anula', () => A.localToWorld(v3(0, 1, 0))); v.ponto('fica', () => B.localToWorld(v3(.1, 1.15, .2))); v.ponto('neg', () => B.localToWorld(v3(-.45, .3, .5))); v.ponto('pos', () => B.localToWorld(v3(.95, -.75, .3))); return t => { po(t); A.rotation.y = .22 * sin(t * .45); B.rotation.y = .25 * sin(t * .4 + 1); r.scale.setScalar(1 + .04 * sin(t * 1.5)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const geometriaMolecular: Mergulho = {
  id: 'summary-quimica-geometria-molecular', materia: 'quimica', nome: 'A forma que sobra quando todos se empurram',
  atos: [
    { trilho: 'Repulsão', quando: 'Em qualquer molécula', onde: 'Em volta do átomo central', titulo: ['Cada par', 'quer distância.'], tom: 'nucleo', lugar: repulsao, dura: 11,
      texto: 'Pares de elétrons têm a mesma carga e se empurram. Em volta do átomo central, cada par vai para o mais longe possível dos outros, como balões amarrados pelo mesmo nó. A forma da molécula sai desse afastamento. Conte os pares, e você já sabe a geometria.',
      gancho: 'E com só dois lados?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Átomo central', em: 'centro', d: 4, nota: 'É em volta dele que se contam os pares de elétrons.' }, { t: 'Par de elétrons', em: 'par', d: 4, nota: 'Pode estar numa ligação ou sobrar sozinho.' }, { t: 'Máxima distância', em: 'empurra', d: 4, nota: 'Com quatro pares, o melhor arranjo é o tetraedro.' }] },
    { trilho: 'Linear e plana', quando: 'Dois ou três vizinhos', onde: 'No CO₂ e no BF₃', titulo: ['Em linha', 'ou em triângulo.'], tom: 'profundo', lugar: poucas, dura: 12,
      texto: 'O carbono do CO₂ tem dois grupos de elétrons, e o mais longe possível é um de cada lado: 180°, molécula linear. O boro do BF₃ tem três grupos: eles se abrem num triângulo plano, com 120° entre si. Uma ligação dupla conta como um grupo só.',
      gancho: 'E com quatro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂: 180°', em: 'co2', d: 4, nota: 'Linear: nenhum par de elétrons sobra no carbono.' }, { t: 'BF₃: 120°', em: 'bf3', d: 4, nota: 'Trigonal plana: os quatro átomos estão no mesmo plano.' }, { t: 'Boro sem par livre', em: 'b', d: 4, nota: 'Se sobrasse um par, a molécula seria angular ou piramidal.' }] },
    { trilho: 'Tetraédrica', quando: 'Quatro vizinhos iguais', onde: 'No metano', titulo: ['Quatro pontas', 'no espaço.'], tom: 'linfa', lugar: tetraedro, dura: 12,
      texto: 'No papel, o metano parece uma cruz com 90° entre as ligações. No espaço há lugar melhor: as quatro apontam para os cantos de um tetraedro, com 109,5° entre elas. É mais longe do que os 90° da cruz, e por isso é assim que a molécula fica.',
      gancho: 'E quando sobra um par?', planos: plano, retrato: .7,
      rotulos: [{ t: '109,5°', em: 'ang', d: 4, nota: 'O mesmo ângulo entre quaisquer dois hidrogênios.' }, { t: 'Carbono', em: 'c', d: 4, nota: 'Quatro pares ligantes e nenhum par livre.' }, { t: 'Hidrogênio', em: 'h', d: 4, nota: 'Os quatro hidrogênios ocupam posições equivalentes.' }],
      previsao: { pergunta: 'A amônia também tem quatro pares. Ela é tetraédrica?', opcoes: ['Sim, igual ao metano', 'Não, um dos pares está livre'], certa: 1, porque: 'O arranjo dos pares é tetraédrico, mas a geometria só considera os átomos.' } },
    { trilho: 'Pares livres', quando: 'Quando sobram elétrons', onde: 'Na amônia e na água', titulo: ['Invisível,', 'mas empurra mais.'], tom: 'nervo', lugar: pares, dura: 13,
      texto: 'Amônia e água também têm quatro pares, mas alguns não seguram átomo nenhum. O par livre ocupa mais espaço e aperta as ligações. Na amônia sobra um: pirâmide, com 107°. Na água sobram dois: molécula angular, com 104,5°. O nome da forma olha só para os átomos.',
      gancho: 'E o que a forma muda?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Par livre', em: 'livre', d: 4, nota: 'Preso a um núcleo só, ele se espalha mais.' }, { t: 'NH₃: 107°', em: 'nh3', d: 4, nota: 'Piramidal, e não trigonal plana como o BF₃.' }, { t: 'Dois pares livres', em: 'dois', d: 4, nota: 'São eles que impedem a água de ser linear.' }, { t: 'H₂O: 104,5°', em: 'h2o', d: 4, nota: 'Angular: o ângulo mais fechado dos três casos.' }] },
    { trilho: 'Polaridade', quando: 'Ao somar as setas', onde: 'No CO₂ e na água', titulo: ['A forma decide', 'se há lados.'], tom: 'agua', lugar: soma, dura: 12,
      texto: 'As ligações do CO₂ são polares, mas puxam para lados opostos e se anulam: ele é apolar. Na água, angular, as setas se somam. O lado do oxigênio fica negativo e o dos hidrogênios, positivo.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Anulam-se', em: 'anula', d: 4, nota: 'As setas são iguais e opostas: a soma é zero.' }, { t: 'Somam-se', em: 'fica', d: 4, nota: 'A seta branca é o resultado: água é polar.' }, { t: 'Lado negativo', em: 'neg', d: 4, nota: 'Vermelho marca onde sobra elétron: é o oxigênio.' }, { t: 'Lado positivo', em: 'pos', d: 4, nota: 'Azul marca onde falta elétron: são os hidrogênios.' }] },
  ],
  fecho: 'Conte os grupos de elétrons, separe os pares livres e só então dê nome à forma e à polaridade.',
};
