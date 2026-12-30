import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { MOLECULA } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { bola } from '../pecasCelula';
import { formaOrganica, mol, passagem, realca } from '../pecasOrganica';
import { nada } from '../pecasIonicas';

const { sin, cos, PI } = Math, OURO = '#ffd24a', VERM = '#ff6a5a', AZUL = '#5ad0ff';

const cauda: Lugar = v => {
  const po = poeira(v, 140, '#fff0d0', .02), A = mol(v, 'acido-estearico', { em: [5.95, -.25, 0], escala: .42 }), B = mol(v, 'acido-oleico', { em: [5.95, -1.95, 0], escala: .42 }); realca(v, 'acido-estearico', [17, 18, 19], VERM, A.G); realca(v, 'acido-oleico', [17, 18, 19], VERM, B.G); realca(v, 'acido-oleico', [8, 9], AZUL, B.G, 1.7); v.ponto('s', () => A.onde(6, .3)); v.ponto('d', () => B.meio([8, 9], .35)); v.ponto('c', () => A.onde(17, .35)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.x = .5 * sin(t * .35 + i); }); };
};
/** Retas se encostam; dobradas deixam vão. */
const empilha: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a4a24', '#1e180a'); const po = poeira(v, 120, '#fff4d0', .018), pilha = (m: 'acido-estearico' | 'acido-oleico', x: number, n: number, d: number, torto: number) => { const a: THREE.Vector3[] = [], g = v.muitas(formaOrganica(m, .66, 7), { ...MOLECULA, luz: .12 }, n, (i, o) => { const c = i % 3 - 1, l = Math.floor(i / 3); o.position.set(x + c * d + v.entre(-1, 1) * torto * .25, -1.45 + v.entre(-1, 1) * torto * .3, (l - .5) * d); o.rotation.set(0, v.entre(-1, 1) * torto * 2, PI / 2 + v.entre(-1, 1) * torto); o.scale.setScalar(.25); a.push(o.position.clone()); }); return g; };
  pilha('acido-estearico', 4.6, 6, .34, .02); pilha('acido-oleico', 7.0, 6, .58, .32); letreiros(v, [['69 °C', 4.6, .2, .1], ['13 °C', 7.0, .2, .1]], .38, OURO, {}, 4); v.ponto('a', () => v3(4.6, -1.5, .5)); v.ponto('b', () => v3(7.0, -1.5, .5)); return t => { po(t); };
};
const ester: Lugar = v => {
  const po = poeira(v, 140, '#ffe0d0', .02), R = passagem(v, 'esterificacao', { escala: .8 }); R.luz([1, 2, 8], OURO, true); R.luz([3], VERM, false); letreiros(v, [['H⁺', 5.97, -.6, .1]], .34, '#ffe08a', {}, 2); v.ponto('a', () => R.antes(3, .3)); v.ponto('b', () => R.antes(8, .3)); v.ponto('e', () => R.depois(8, .35)); v.ponto('w', () => R.depois(3, .35)); return t => { po(t); R.passo(t); };
};
const gordura: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#34502c', '#101c0c'); const po = poeira(v, 120, '#ecffd8', .018), A = v.grupoVazio({ em: [4.4, 0, 0], gira: [0, .3, 0] }); criatura(v, 'abacate', 2.7, { pai: A }, { contorno: .35, borda: '#fffbd0', lustro: .45, relevo: .04 }); encosta(A, Y - .02); const M = mol(v, 'triglicerideo', { em: [6.75, -.85, 0], escala: .4 }); realca(v, 'triglicerideo', [7, 8, 9, 12, 13, 14, 23, 24, 25], OURO, M.G); realca(v, 'triglicerideo', [10, 11, 22], AZUL, M.G, 1.4);
  v.ponto('g', () => M.onde(11, .35)); v.ponto('c', () => M.onde(3, .3)); v.ponto('a', () => v3(4.4, Y + 1.75, .6)); return t => { po(t); M.G.rotation.x = .3 * sin(t * .3); };
};
const sabao: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2a5068', '#0c1c28'); const po = poeira(v, 120, '#d8f2ff', .018), R = passagem(v, 'saponificacao', { y: -.45, escala: .66 }), S = v.grupoVazio({ em: [5.95, 0, .3], gira: [.35, PI / 2 + .3, 0] }); criatura(v, 'sabonete', 1.7, { pai: S }, { contorno: .4, borda: '#e0faff', lustro: 1.4 }); encosta(S, Y); R.luz([14], VERM, false); R.luz([1, 2, 14], OURO, true); v.ponto('o', () => R.antes(14, .25)); v.ponto('s', () => R.depois(14, .3)); v.ponto('b', () => v3(5.95, Y + .4, .5)); return t => { po(t); R.passo(t); };
};
/** Micela cortada: cabeças para a água, caudas na gordura. */
const micela: Lugar = v => {
  const po = poeira(v, 100, '#d8f2ff', .016), C = v3(5.95, -1.05, 0), G = v.grupoVazio({ em: [C.x, C.y, 0] }), P = new THREE.IcosahedronGeometry(1, 3).attributes.position, vis = new Set<string>(), D: THREE.Vector3[] = []; for (let i = 0; i < P.count; i++) { const q = v3().fromBufferAttribute(P, i).normalize(), s = `${q.x.toFixed(2)} ${q.y.toFixed(2)} ${q.z.toFixed(2)}`; if (!vis.has(s) && q.z < .32) { vis.add(s); D.push(q); } }
  v.malha(bola(.62, 60), { cor: '#f0b838', mancha: '#d88a20', manchas: .6, relevo: .12, grao: 3, contorno: .9, borda: '#fff4c0', lustro: 2.2, luz: .06 }, { pai: G }); v.muitas(bola(.13, 22), { cor: '#ff6a5a', luz: .1, contorno: .9, borda: '#ffffff', lustro: 1.2, relevo: 0 }, D.length, (i, o) => { o.position.copy(D[i]).multiplyScalar(1.6); }, { pai: G });
  const Y = v3(0, 1, 0); v.muitas(new THREE.CapsuleGeometry(.042, .92, 6, 12), { cor: '#e8e2d0', contorno: .6, borda: '#ffffff', lustro: .8, relevo: .02 }, D.length, (i, o) => { o.position.copy(D[i]).multiplyScalar(1.03); o.quaternion.setFromUnitVectors(Y, D[i]); }, { pai: G }); const n = nada(v, 'Na', 26, () => { const w = v.entre(0, PI * 2), r = v.entre(1.85, 2.35); return v3(C.x + cos(w) * r, C.y + sin(w) * r * .82, v.entre(-.8, .3)); }, .08);
  v.ponto('h', () => v3(C.x - 1.1, C.y + 1.18, .4)); v.ponto('t', () => v3(C.x + .98, C.y + .35, .4)); v.ponto('g', () => v3(C.x, C.y + .1, .7)); return t => { po(t); n.passo(t); G.rotation.z = t * .03; G.position.y = C.y + .05 * sin(t * .6); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const acidosGraxos: Mergulho = {
  id: 'summary-quimica-acidos-graxos-e-esterificacao', materia: 'quimica', orgaos: ['abacate', 'sabonete'], nome: 'Da gordura ao sabão',
  atos: [
    { trilho: 'Duas caudas', quando: 'Com 18 carbonos cada', onde: 'Em dois ácidos graxos', titulo: ['Um é reto.', 'O outro dobra.'], tom: 'seiva', lugar: cauda, dura: 12,
      texto: 'Os dois são ácidos carboxílicos de cadeia longa, com 18 carbonos. O esteárico só tem ligações simples: é saturado, e a cadeia fica esticada. O oleico tem uma dupla no meio, do tipo cis, que obriga a cadeia a dobrar. É a única diferença, e ela muda tudo.',
      gancho: 'O que essa dobra muda na cozinha?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Saturado', em: 's', d: 4, nota: 'Esteárico: comum na gordura animal e no cacau.' }, { t: 'Dupla cis', em: 'd', d: 4, nota: 'A dupla não gira e trava a dobra da cadeia.' }, { t: 'Carboxila', em: 'c', d: 4, nota: 'A única parte polar: é nela que ocorrem as reações.' }] },
    { trilho: 'Banha ou óleo', quando: 'À temperatura ambiente', onde: 'Em duas pilhas de moléculas', titulo: ['Retas se encaixam.', 'Dobradas, não.'], tom: 'bancada', lugar: empilha, dura: 12,
      texto: 'Cadeias retas ficam bem juntas, e as forças de London entre elas somam muito: o esteárico só derrete a 69 °C. As dobradas deixam vãos, tocam-se menos, e o oleico já é líquido acima de 13 °C. Por isso a banha é sólida, e o azeite, líquido.',
      gancho: 'E a carboxila, o que faz?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sem espaço vazio', em: 'a', d: 4, nota: 'Mais contato entre vizinhas, mais energia para separar.' }, { t: 'Com vãos', em: 'b', d: 4, nota: 'Quanto mais duplas cis, mais baixo o ponto de fusão.' }],
      previsao: { pergunta: 'Hidrogenar um óleo faz com que ele fique…', opcoes: ['mais sólido', 'mais líquido'], certa: 0, porque: 'As duplas somem, a cadeia fica reta e se empacota melhor.' } },
    { trilho: 'Esterificação', quando: 'Com ácido e calor', onde: 'Entre um ácido e um álcool', titulo: ['O ácido dá o OH.', 'O álcool dá o H.'], tom: 'torax', lugar: ester, dura: 13,
      texto: 'O ácido solta o OH da carboxila, o álcool solta o H, e os dois saem juntos como água. O que resta se liga: é o éster. A reação vai e volta. Para ganhar mais éster, use um reagente em excesso ou retire a água. É assim que se fazem muitos aromas de fruta.',
      gancho: 'E se o álcool tiver três OH?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sai este OH', em: 'a', d: 4, nota: 'Marcando o oxigênio, provou-se que a água leva o do ácido.' }, { t: 'O do álcool', em: 'b', d: 4, nota: 'Este oxigênio fica e vira a ponte do éster.' }, { t: 'Éster', em: 'e', d: 4, nota: 'C=O com outro O no mesmo carbono, seguido de carbono.' }, { t: 'Água', em: 'w', d: 4, nota: 'Retirá-la desloca o equilíbrio para o éster.' }] },
    { trilho: 'A gordura', quando: 'Três ésteres de uma vez', onde: 'Num triglicerídeo', titulo: ['Um glicerol segura', 'três caudas.'], tom: 'mata', lugar: gordura, dura: 12,
      texto: 'O glicerol tem três OH, e cada um forma um éster com um ácido graxo. O resultado é o triglicerídeo, a molécula dos óleos e das gorduras. No abacate predomina o ácido oleico. As caudas aqui estão encurtadas, com oito carbonos, para caber na tela.',
      gancho: 'E com uma base forte?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Glicerol', em: 'g', d: 4, nota: 'Em azul: os três carbonos que seguram tudo.' }, { t: 'Cauda', em: 'c', d: 4, nota: 'As três podem ser diferentes na mesma molécula.' }, { t: 'Abacate', em: 'a', d: 4, nota: 'A polpa guarda óleo rico em ácido oleico.' }] },
    { trilho: 'Saponificação', quando: 'Com soda cáustica', onde: 'Num éster', titulo: ['A base quebra o éster', 'e não deixa voltar.'], tom: 'agua', lugar: sabao, dura: 13,
      texto: 'O OH⁻ ataca o éster e separa as duas partes: sobram o álcool e o sal do ácido. Como o sal não reage com o álcool, a reação não volta. Com um triglicerídeo, saem três sais de ácido graxo, que são o sabão, e um glicerol. A cena usa um éster pequeno.',
      gancho: 'Como o sabão limpa?', planos: plano, retrato: .7,
      rotulos: [{ t: 'OH⁻', em: 'o', d: 4, nota: 'Vem do NaOH, no sabão em barra, ou do KOH, no líquido.' }, { t: 'O sal do ácido', em: 's', d: 4, nota: 'O carboxilato: com cadeia longa, isto é sabão.' }, { t: 'Sabonete', em: 'b', d: 4, nota: 'Sais de sódio de ácidos graxos, com perfume e corante.' }] },
    { trilho: 'A micela', quando: 'Na água da pia', onde: 'Em volta de uma gota de gordura', titulo: ['Cabeças na água.', 'Caudas na gordura.'], tom: 'profundo', lugar: micela, dura: 12,
      texto: 'Cada molécula de sabão tem uma cabeça com carga, que gosta de água, e uma cauda que só se mistura com gordura. Elas cercam a gota: caudas para dentro, cabeças para fora. A água agora consegue carregar a gordura embora. Esse pacote se chama micela.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Cabeça', em: 'h', d: 4, nota: 'COO⁻: hidrofílica, em contato com a água.' }, { t: 'Cauda', em: 't', d: 4, nota: 'Cadeia de carbonos: hidrofóbica, presa na gordura.' }, { t: 'Gordura', em: 'g', d: 4, nota: 'A micela está aberta na frente para mostrar o centro.' }],
      previsao: { pergunta: 'Na água dura, com Ca²⁺, o sabão…', opcoes: ['limpa mais', 'limpa menos'], certa: 1, porque: 'O sal de cálcio do ácido graxo é insolúvel e vira uma crosta.' } },
  ],
  fecho: 'Ácido com álcool dá éster e água. Éster com base dá sabão. Cauda na gordura, cabeça na água.',
};
