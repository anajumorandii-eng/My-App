import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Peca, type Vivo } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { mol, realca, trilha } from '../pecasOrganica';
import { poe } from '../pecasCalor';

const { sin, cos, PI } = Math, OURO = '#ffd24a', VERM = '#ff6a5a', AZUL = '#5ad0ff';
/** Garrafa refeita em plástico limpo: a foto do modelo é de garrafa velha, e o recorte de folha da `criatura` apagava o corpo inteiro. */
const pet = (v: Vivo, d: number, p: Peca) => { const G = v.grupoVazio(p); malhasDoOrgao('pet', d).forEach(({ g }, i) => v.malha(g, i ? { cor: '#2f8fe8', contorno: .5, borda: '#e0f2ff', lustro: 1.2, relevo: .03 } : { cor: '#d4eeff', opaco: .2, contorno: 1.5, borda: '#ffffff', lustro: 2.6, relevo: .02, grao: 6 }, { pai: G, ordem: i ? 3 : 12 })); return G; };

const garrafa: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2a5068', '#0c1c28'); const po = poeira(v, 120, '#d8f2ff', .018), G = v.grupoVazio({ em: [4.55, 0, .1], gira: [-PI / 2, 0, 0] }); pet(v, 3.3, { pai: G }); encosta(G, Y); const M = mol(v, 'pet', { em: [6.75, -.9, 0], escala: .46, gira: [0, 0, .5] }); realca(v, 'pet', [1, 2, 3], OURO, M.G); v.ponto('g', () => v3(4.55, -1.4, .6)); v.ponto('e', () => M.meio([1, 2, 3], .3)); v.ponto('m', () => M.onde(10, .3)); return t => { po(t); M.G.rotation.x = .4 * sin(t * .35); };
};
/** Etenos em cima, o começo do polietileno embaixo. */
const adicao: Lugar = v => {
  const po = poeira(v, 140, '#ffe0d0', .02), E = [4.35, 5.4, 6.45, 7.5].map(x => { const q = mol(v, 'eteno', { em: [x, .1, 0], escala: .5 }); realca(v, 'eteno', [0, 1], AZUL, q.G, 1.15); return q; }), P = mol(v, 'dodecano', { em: [5.95, -1.95, 0], escala: .6 }); trilha(v, 'dodecano', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], OURO, P.G, .24); seta(v, v3(5.95, -.7, .1), v3(5.95, -1.2, .1), .035, '#ffffff'); v.ponto('m', () => E[1].meio([0, 1], .3)); v.ponto('p', () => P.onde(7, .35)); v.ponto('n', () => E[3].meio([0, 1], .3)); return t => { po(t); E.forEach((q, i) => { q.G.rotation.z = .25 * sin(t * .5 + i); }); P.G.rotation.x = .4 * sin(t * .35); };
};
const primos: Lugar = v => {
  const Y = -2.95, L = [['cloreto-de-vinila', 4.3, .8, 'PVC', [2]], ['estireno', 6.0, .58, 'isopor', [2, 3, 4, 5, 6, 7]], ['tetrafluoreteno', 7.75, .72, 'Teflon', [0, 2, 4, 5]]] as const; chao(v, Y, '#4c3560', '#180e22'); const po = poeira(v, 120, '#f0dcff', .018), M = L.map(([m, x, k, , l]) => { const q = mol(v, m, { em: [x, -.75, 0], escala: k }); realca(v, m, l, OURO, q.G, 1.2); v.ponto(m, () => q.meio(l, .4)); return q; }); letreiros(v, L.map(([, x, , n]) => [n, x, -2.0, .3] as const), .38, '#ffffff', {}, 4); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};
const condensa: Lugar = v => {
  const po = poeira(v, 140, '#d8f0ff', .02), A = mol(v, 'acido-adipico', { em: [4.55, -.1, 0], escala: .44 }), D = mol(v, 'hexanodiamina', { em: [7.0, -.1, 0], escala: .44 }), N = mol(v, 'nailon', { em: [5.6, -1.95, 0], escala: .5 }); realca(v, 'acido-adipico', [0, 1, 2, 7, 8, 9], VERM, A.G); realca(v, 'hexanodiamina', [0, 7], AZUL, D.G, 1.4); seta(v, v3(5.8, -.75, .1), v3(5.8, -1.25, .1), .035, '#ffffff'); poe(v, 'H2O', .6, { em: [8.1, -1.6, 0] }); realca(v, 'nailon', [1, 2, 3], OURO, N.G);
  v.ponto('a', () => A.onde(3, .35)); v.ponto('d', () => D.onde(4, .35)); v.ponto('n', () => N.meio([1, 2, 3], .3)); v.ponto('w', () => v3(8.1, -1.35, .2)); return t => { po(t); [A, D, N].forEach((q, i) => { q.G.rotation.x = .4 * sin(t * .35 + i); }); };
};
/** Fios soltos e fios amarrados entre si. */
const calor: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a3024', '#1e0e08'); const po = poeira(v, 120, '#ffe0d0', .018), fios = (x: number, cor: string) => Array.from({ length: 7 }, (_, i) => { const y0 = -2.4 + i * .42, f = v.entre(0, 6), z = v.entre(-.35, .35), c = new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_, k) => v3(x - 1.05 + k * 2.1 / 13, y0 + .13 * sin(k * 1.25 + f), z + .16 * cos(k * 1.1 + f)))); v.malha(new THREE.TubeGeometry(c, 90, .062, 14), { cor, contorno: .7, borda: '#ffffff', lustro: 1.3, relevo: .03, luz: .05 }); return c; });
  fios(4.6, '#5ab4ff'); const B = fios(7.35, '#ff9a5a'), Y1 = v3(0, 1, 0); v.muitas(new THREE.CylinderGeometry(.045, .045, 1, 14), { cor: '#ffe08a', luz: .5, contorno: .6, borda: '#ffffff', relevo: 0 }, 24, (i, o) => { const a = B[i % 6].getPoint(.1 + .8 * (Math.floor(i / 6) + v.entre(.1, .9)) / 4), b = B[i % 6 + 1].getPoint((a.x - 6.3) / 2.1), d = b.clone().sub(a); o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(Y1, d.clone().normalize()); o.scale.set(1, d.length(), 1); });
  v.ponto('a', () => v3(4.6, .35, .3)); v.ponto('b', () => v3(7.35, .35, .3)); v.ponto('c', () => v3(7.8, -1.2, .4)); return t => { po(t); };
};
const teia: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#34502c', '#101c0c'); const po = poeira(v, 120, '#ecffd8', .018), A = v.grupoVazio({ em: [5.0, 0, .2], gira: [0, -.5, 0] }), G = v.grupoVazio({ em: [7.5, 0, .1], gira: [-.25, .4, PI / 2 - .12] }); criatura(v, 'aranha-teia', 2.9, { pai: A }, { contorno: .7, borda: '#fff8d8', lustro: .8 }); encosta(A, Y - .02); const g = v.grupoVazio({ pai: G, gira: [-PI / 2, 0, 0] }); pet(v, 2.2, { pai: g }); encosta(G, Y - .02); const M = mol(v, 'nailon', { em: [5.8, .2, 0], escala: .42 }); realca(v, 'nailon', [1, 2, 3], OURO, M.G);
  v.ponto('s', () => v3(5, -1.5, .7)); v.ponto('p', () => v3(7.5, -2.0, .6)); v.ponto('l', () => M.meio([1, 2, 3], .3)); return t => { po(t); M.G.rotation.x = .4 * sin(t * .35); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const polimeros: Mergulho = {
  id: 'summary-quimica-polimeros', materia: 'quimica', orgaos: ['pet', 'aranha-teia'], nome: 'Um elo, milhares de vezes',
  atos: [
    { trilho: 'A corrente', quando: 'Ao abrir a água', onde: 'Numa garrafa PET', titulo: ['A garrafa é feita', 'de correntes.'], tom: 'agua', lugar: garrafa, dura: 12,
      texto: 'Polímero quer dizer muitas partes. Uma molécula pequena, o monômero, se repete milhares de vezes e forma um fio enorme. À direita está um pedaço da corrente do PET. Fios tão longos se enroscam uns nos outros, e por isso o material é resistente e leve.',
      gancho: 'Como se prende um elo no outro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Garrafa PET', em: 'g', d: 4, nota: 'PET é a sigla em inglês de politereftalato de etileno.' }, { t: 'Grupo éster', em: 'e', d: 4, nota: 'O elo do PET: ele é um poliéster, como o do tecido.' }, { t: 'Anel', em: 'm', d: 4, nota: 'O anel aromático deixa a corrente mais rígida.' }] },
    { trilho: 'Adição', quando: 'Quando a dupla abre', onde: 'Do eteno ao polietileno', titulo: ['Cada dupla se abre', 'e dá a mão à próxima.'], tom: 'torax', lugar: adicao, dura: 12,
      texto: 'O eteno tem uma ligação dupla. Ela se abre, e cada carbono ganha uma ligação livre para prender o vizinho. Isso se repete até formar o polietileno das sacolas. Nada sai: a massa do polímero é a soma das massas dos monômeros. É a polimerização por adição.',
      gancho: 'E se trocar um H do eteno?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Eteno', em: 'm', d: 4, nota: 'O monômero precisa ter uma dupla ou uma tripla.' }, { t: 'Mais um elo', em: 'n', d: 4, nota: 'A corrente cresce de um em um, em sequência.' }, { t: 'Polietileno', em: 'p', d: 4, nota: 'Só um trecho: a corrente real segue por milhares de carbonos.' }],
      previsao: { pergunta: 'O polietileno pronto ainda tem duplas na cadeia?', opcoes: ['Sim', 'Não'], certa: 1, porque: 'Elas se abriram para ligar os monômeros: a cadeia é saturada.' } },
    { trilho: 'Os primos', quando: 'Mudando um pedaço', onde: 'Em três monômeros', titulo: ['Troque um grupo.', 'Mude o plástico.'], tom: 'nucleo', lugar: primos, dura: 12,
      texto: 'A receita é a mesma, a dupla que se abre. O que muda é o que está pendurado nela. Com um cloro, sai o PVC dos canos. Com um anel, o poliestireno, que com ar dentro vira isopor. Com quatro flúors, o Teflon das panelas, em que quase nada gruda.',
      gancho: 'E sem dupla, dá para ligar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cloro', em: 'cloreto-de-vinila', d: 4, nota: 'Monômero: cloreto de vinila, ou cloroeteno.' }, { t: 'Anel', em: 'estireno', d: 4, nota: 'Monômero: estireno, também chamado vinilbenzeno.' }, { t: 'Flúor', em: 'tetrafluoreteno', d: 4, nota: 'Monômero: tetrafluoreteno, sem nenhum hidrogênio.' }] },
    { trilho: 'Condensação', quando: 'Na fábrica de fibra', onde: 'Entre um diácido e uma diamina', titulo: ['Une as pontas', 'e solta água.'], tom: 'profundo', lugar: condensa, dura: 12,
      texto: 'Aqui não há dupla para abrir. Cada molécula tem um grupo reativo em cada ponta: ácido de um lado, amina do outro. A cada elo, sai uma água e nasce uma amida. É o náilon. O PET se faz igual, com um diácido e um diálcool. A massa final é menor que a soma.',
      gancho: 'Dá para derreter e refazer?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Diácido', em: 'a', d: 4, nota: 'Ácido adípico: uma carboxila em cada ponta.' }, { t: 'Diamina', em: 'd', d: 4, nota: 'Hexano-1,6-diamina: um NH₂ em cada ponta.' }, { t: 'Elo amida', em: 'n', d: 4, nota: 'O mesmo tipo de ligação que une as proteínas.' }, { t: 'Água', em: 'w', d: 4, nota: 'O subproduto: uma molécula a cada elo formado.' }],
      previsao: { pergunta: 'Para fazer PET, o diácido reage com…', opcoes: ['uma diamina', 'um diálcool'], certa: 1, porque: 'Ácido com álcool dá éster: o PET é um poliéster.' } },
    { trilho: 'No calor', quando: 'Ao esquentar', onde: 'Entre as correntes', titulo: ['Fio solto escorrega.', 'Fio amarrado, não.'], tom: 'sangue', lugar: calor, dura: 12,
      texto: 'À esquerda, as correntes só se encostam. No calor elas deslizam, o plástico amolece e pode ser moldado de novo: é termoplástico, como PET e PVC. À direita, há ligações entre uma corrente e outra. Ele não derrete, queima: é termofixo, como o cabo da panela.',
      gancho: 'Isso é invenção nossa?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Termoplástico', em: 'a', d: 4, nota: 'Dá para fundir, moldar e reciclar várias vezes.' }, { t: 'Termofixo', em: 'b', d: 4, nota: 'Moldado uma vez só: baquelite, resina epóxi.' }, { t: 'Ligação cruzada', em: 'c', d: 4, nota: 'Covalente. Poucas delas deixam a borracha elástica.' }] },
    { trilho: 'Os naturais', quando: 'Muito antes da fábrica', onde: 'Numa teia de aranha', titulo: ['A natureza fez antes.', 'E sabe desfazer.'], tom: 'mata', lugar: teia, dura: 12,
      texto: 'Seda, celulose, amido, borracha e DNA também são polímeros. A seda tem o mesmo elo amida do náilon, e há seres vivos que a digerem. Os plásticos comuns, quase nenhum: viram pedaços cada vez menores e ficam no ambiente por séculos.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Seda', em: 's', d: 4, nota: 'Uma proteína, isto é, um polímero de aminoácidos.' }, { t: 'Elo amida', em: 'l', d: 4, nota: 'Igual na seda e no náilon, que nasceu para imitá-la.' }, { t: 'Plástico', em: 'p', d: 4, nota: 'Vira microplástico: menor, mas não desaparece.' }] },
  ],
  fecho: 'Adição abre duplas e não perde nada. Condensação solta água. Fio solto derrete; amarrado, não.',
};
