import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { mol, realca } from '../pecasOrganica';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { poe } from '../pecasCalor';
import { VIDRO_REAL } from '../pecasLaboratorio';

const { sin, cos, PI } = Math, OURO = '#ffd24a', AZUL = '#5ad0ff';

/** O bloco de terra cortado, com a bomba em cima. */
const poco: Lugar = v => {
  const po = poeira(v, 120, '#ffe8c8', .02), B = v.grupoVazio({ em: [6, 0, -.2], gira: [0, .25, 0] }), L = [['#8a7a4a', '#5a4a28', .3], ['#7a5a3c', '#54381f', .5], ['#5c5f6a', '#3c3e48', .35], ['#2a2018', '#120c08', .5], ['#8a7a68', '#5f5446', .45]] as const; let y = -1.0; const T = L.map(([cor, mancha, h]) => { y -= h; v.malha(caixa(3.9, h * 1.01, 1.8, .012, 60), { cor, mancha, manchas: .9, relevo: .32, grao: 5, contorno: .3, borda: '#ffe8c0', lustro: .3 }, { em: [0, y + h / 2, 0], pai: B }); return y + h / 2; });
  const C = v.grupoVazio({ em: [6, 0, -.2], gira: [0, .25, 0] }); criatura(v, 'cavalo', 2.6, { pai: C }, { contorno: .5, borda: '#ffe0c0', lustro: .9 }); encosta(C, -1.02); const lado = v3(-.62, 0, 0), gx = (x: number, yy: number) => v3(x, yy, .93).applyAxisAngle(v3(0, 1, 0), .25).add(v3(6, 0, -.2)); void lado; v.muitas(bola(.05, 12), { cor: '#1a120a', contorno: .8, borda: '#c89a50', lustro: 2, relevo: 0 }, 120, (_, o) => { o.position.copy(gx(v.entre(-1.8, 1.8), T[3] + v.entre(-.2, .2))); });
  v.malha(new THREE.CylinderGeometry(.035, .035, 1.35, 16), { cor: '#d8dee8', contorno: .6, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [gx(-1.05, 0).x, -1.6, gx(-1.05, 0).z + .02] }); v.ponto('b', () => v3(6.1, .35, .3)); v.ponto('s', () => gx(1.0, T[2])); v.ponto('p', () => gx(.2, T[3])); return t => { po(t); };
};
/** Torre de fracionamento aberta: quente embaixo, fria em cima. */
const torre: Lugar = v => {
  const Y = -2.95, H = 3.3, X = 5.05, R = .85, F = [['asfalto', '#1a120c', 0], ['diesel', '#a05a18', 1], ['gasolina', '#e8b838', 2], ['GLP', '#a8dcff', 3]] as const, h = (i: number) => Y + .35 + i * .76; chao(v, Y, '#4a3830', '#1a100c'); const po = poeira(v, 120, '#ffe0c8', .018); v.malha(new THREE.CylinderGeometry(R, R, H, 80, 1, true).translate(0, H / 2, 0), { ...VIDRO_REAL, opaco: .1 }, { em: [X, Y, 0], ordem: 14 }); v.malha(new THREE.SphereGeometry(R, 60, 24, 0, PI * 2, 0, PI / 2).scale(1, .4, 1), { ...VIDRO_REAL, opaco: .1 }, { em: [X, Y + H, 0], ordem: 14 });
  F.forEach(([n, cor, i]) => { v.malha(new THREE.CylinderGeometry(R * .96, R * .96, .3, 70), { cor, opaco: i ? .75 : .97, contorno: .6, borda: '#fff0d0', lustro: 1.6, relevo: .02 }, { em: [X, h(i), 0], ordem: 4 }); seta(v, v3(X + R + .05, h(i), 0), v3(X + R + .6, h(i), 0), .035, i ? cor : '#8a7058'); v.ponto(n, () => v3(X, h(i) + .1, R)); }); const M = [mol(v, 'dodecano', { em: [7.6, h(1), 0], escala: .33 }), mol(v, 'octano', { em: [7.45, h(2), 0], escala: .4 }), mol(v, 'propano', { em: [7.2, h(3), 0], escala: .46 })];
  letreiros(v, [['+ de 350 °C', 7.45, h(0), .1]], .28, '#ff9a6a', {}, 6); const g = v.muitas(bola(.045, 12), { cor: '#ffe8c8', luz: .3, contorno: .6, borda: '#ffffff', relevo: 0 }, 70, () => {}, { em: [X, Y, 0] }), q = Array.from({ length: 70 }, () => [v.entre(0, PI * 2), Math.sqrt(v.sorte()) * .72, v.sorte(), v.entre(.35, 1)] as const), x = new THREE.Object3D(); return t => { po(t); M.forEach((m, i) => { m.G.rotation.x = .5 * sin(t * .4 + i); }); q.forEach(([a, r, u, top], i) => { const k = ((u + t * .05) % 1 + 1) % 1; x.position.set(cos(a) * r, .5 + k * (H - .6) * top, sin(a) * r); x.scale.setScalar(sin(PI * k) + .01); x.updateMatrix(); g.setMatrixAt(i, x.matrix); }); g.instanceMatrix.needsUpdate = true; };
};
const quebra: Lugar = v => {
  const po = poeira(v, 140, '#ffe0d0', .02), A = mol(v, 'dodecano', { em: [5.95, .05, 0], escala: .62 }), B = mol(v, 'octano', { em: [4.95, -2.0, 0], escala: .58 }), C = mol(v, 'but1eno', { em: [7.6, -2.0, 0], escala: .62 }); realca(v, 'dodecano', [7, 8], OURO, A.G, 1.5); realca(v, 'but1eno', [0, 1], AZUL, C.G); seta(v, v3(5.95, -.7, .1), v3(5.95, -1.2, .1), .035, '#ffffff'); letreiros(v, [['C₁₂H₂₆', 4.3, -.85, .2], ['C₈H₁₈', 4.95, -2.75, .2], ['C₄H₈', 7.6, -2.75, .2]], .27, '#ffffff', {}, 4);
  v.ponto('q', () => A.meio([7, 8], .4)); v.ponto('o', () => B.onde(4, .35)); v.ponto('b', () => C.meio([0, 1], .35)); return t => { po(t); [A, B, C].forEach((q, i) => { q.G.rotation.x = .35 * sin(t * .4 + i); }); };
};
const escape: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#3a3c44', '#121318'); const po = poeira(v, 120, '#e8e4e0', .02), C = v.grupoVazio({ em: [5.0, 0, -.4], gira: [0, PI / 2, 0] }); criatura(v, 'carro', 3.0, { pai: C }, { relevo: .03, contorno: .4, borda: '#ffffff', lustro: 1 }); encosta(C, Y - .02); const L = [['CO2', 6.7, .3, .5], ['CO', 7.85, -.35, .5], ['NO2', 6.75, -1.0, .5], ['SO2', 7.9, -1.55, .5]] as const, M = L.map(([f, x, y, k]) => { v.ponto(f, () => v3(x, y + .28, .2)); return poe(v, f, k, { em: [x, y, 0] }); }); return t => { po(t); M.forEach((q, i) => { q.rotation.y = .5 * sin(t * .4 + i); q.position.y = L[i][2] + .04 * sin(t * .8 + i * 2); }); };
};
/** CO₂ por energia entregue: fatores de emissão do IPCC, em kg por gigajoule. */
const compara: Lugar = v => {
  const Y = -2.95, D = [['carvão', 95, '#3a3634', '#8a8078'], ['petróleo', 73, '#8a4a18', '#ffc080'], ['gás natural', 56, '#4a9ae0', '#d0ecff']] as const, x = (i: number) => 4.4 + i * 1.6; chao(v, Y, '#4a4a2c', '#18180c'); const po = poeira(v, 120, '#fff8d8', .018); D.forEach(([n, k, cor, borda], i) => { const h = k * .026; v.malha(caixa(1.1, h, .95, .07, 26), { cor, contorno: .6, borda, lustro: 1, relevo: .03 }, { em: [x(i), Y + h / 2, 0] }); v.ponto(n, () => v3(x(i), Y + h * .5, .55)); }); letreiros(v, D.map(([, k], i) => [`${k}`, x(i), Y + k * .026 + .3, .1] as const), .42, '#ffffff', {}, 2); return t => { po(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const combustiveisFosseis: Mergulho = {
  id: 'summary-quimica-combustiveis-fosseis', materia: 'quimica', orgaos: ['cavalo', 'carro'], nome: 'Do fundo da terra ao ar',
  atos: [
    { trilho: 'O poço', quando: 'Milhões de anos depois', onde: 'Num corte do terreno', titulo: ['Não é um lago.', 'É rocha encharcada.'], tom: 'bancada', lugar: poco, dura: 12,
      texto: 'Algas e plâncton mortos foram soterrados no fundo do mar. Sem oxigênio, sob calor e pressão, viraram petróleo e gás. Eles sobem pelos poros da rocha até parar numa camada que não deixa passar. O carvão mineral veio de outra origem: florestas soterradas em pântanos.',
      gancho: 'O que há dentro desse óleo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Bomba de poço', em: 'b', d: 4, nota: 'Puxa o óleo quando a pressão natural já não basta.' }, { t: 'Rocha selante', em: 's', d: 4, nota: 'Impermeável: é ela que prende o óleo embaixo.' }, { t: 'Rocha reservatório', em: 'p', d: 4, nota: 'Porosa como uma esponja: o óleo fica entre os grãos.' }] },
    { trilho: 'A torre', quando: 'Aquecido e vaporizado', onde: 'Numa torre de fracionamento', titulo: ['Quem ferve fácil', 'sai lá em cima.'], tom: 'sangue', lugar: torre, dura: 13,
      texto: 'O petróleo mistura milhares de hidrocarbonetos. Aquecido, vira vapor e sobe pela torre, que é mais fria no topo. Moléculas grandes condensam logo, embaixo. As pequenas sobem mais. Cada altura entrega uma fração. Isso só separa: nenhuma ligação se quebrou.',
      gancho: 'E se faltar gasolina?', planos: plano, retrato: .7,
      rotulos: [{ t: 'GLP', em: 'GLP', d: 4, nota: 'Gás de cozinha: propano e butano, 3 e 4 carbonos.' }, { t: 'Gasolina', em: 'gasolina', d: 4, nota: 'Líquida e volátil: cadeias de 5 a 12 carbonos.' }, { t: 'Óleo diesel', em: 'diesel', d: 4, nota: 'Cadeias maiores: fervem entre 200 °C e 350 °C.' }, { t: 'Resíduo', em: 'asfalto', d: 4, nota: 'O que não vaporizou na base: dele sai o asfalto.' }],
      previsao: { pergunta: 'A fração do topo tem moléculas…', opcoes: ['menores', 'maiores'], certa: 0, porque: 'Menores se atraem menos e só condensam na parte fria.' } },
    { trilho: 'Craqueamento', quando: 'Com catalisador e calor', onde: 'Numa cadeia longa', titulo: ['Agora sim,', 'a cadeia se parte.'], tom: 'torax', lugar: quebra, dura: 12,
      texto: 'O mundo usa mais gasolina do que a torre entrega. A saída é quebrar as cadeias longas. Um C₁₂H₂₆ pode virar C₈H₁₈, que serve de gasolina, e C₄H₈, com uma dupla, que vai para a indústria de plásticos. Craquear é reação química. Destilar é separação física.',
      gancho: 'E depois de queimado?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Quebra aqui', em: 'q', d: 4, nota: 'A quebra pode ocorrer em vários pontos da cadeia.' }, { t: 'Octano', em: 'o', d: 4, nota: 'Oito carbonos: do tamanho das moléculas da gasolina.' }, { t: 'Buteno', em: 'b', d: 4, nota: 'Falta H para dois saturados: por isso sobra uma dupla.' }],
      previsao: { pergunta: 'A destilação fracionada quebra moléculas?', opcoes: ['Sim', 'Não'], certa: 1, porque: 'Ela só separa por ponto de ebulição. Quem quebra é o craqueamento.' } },
    { trilho: 'O escape', quando: 'Com o motor ligado', onde: 'Atrás do carro', titulo: ['Quatro gases.', 'Quatro problemas.'], tom: 'tempestade', lugar: escape, dura: 12,
      texto: 'O CO₂ vem até da queima perfeita e aquece o planeta. O CO vem da queima com pouco ar e ocupa o lugar do oxigênio no sangue. O SO₂ vem do enxofre do combustível. O NO₂ nasce do nitrogênio do próprio ar, no calor do motor. Os dois últimos causam chuva ácida.',
      gancho: 'Todos emitem igual?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂', em: 'CO2', d: 4, nota: 'Não é tóxico no ar livre: o dano é o efeito estufa extra.' }, { t: 'CO', em: 'CO', d: 4, nota: 'O catalisador do carro o converte em CO₂.' }, { t: 'NO₂', em: 'NO2', d: 4, nota: 'Com luz do Sol, também leva à formação de ozônio.' }, { t: 'SO₂', em: 'SO2', d: 4, nota: 'Diminuiu muito depois que se tirou enxofre do diesel.' }] },
    { trilho: 'A comparação', quando: 'Para a mesma energia', onde: 'Em três combustíveis', titulo: ['O gás emite menos.', 'Mas emite.'], tom: 'seiva', lugar: compara, dura: 12,
      texto: 'Para a mesma quantidade de calor, o carvão solta cerca de 95 kg de CO₂, o petróleo uns 73 e o gás natural 56, por gigajoule. O metano tem mais H por carbono, e parte da energia vem da formação de água. Todos devolvem ao ar um carbono enterrado há milhões de anos.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carvão mineral', em: 'carvão', d: 4, nota: 'Quase só carbono, e muitas vezes com enxofre.' }, { t: 'Petróleo', em: 'petróleo', d: 4, nota: 'Em média, cerca de dois hidrogênios por carbono.' }, { t: 'Gás natural', em: 'gás natural', d: 4, nota: 'Metano: quatro H por C. Se vaza, aquece mais que o CO₂.' }] },
  ],
  fecho: 'A torre separa, o craqueamento quebra, a queima devolve ao ar um carbono que estava guardado.',
};
