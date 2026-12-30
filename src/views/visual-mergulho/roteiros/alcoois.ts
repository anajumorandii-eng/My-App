import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { mol, passagem, realca, vivas } from '../pecasOrganica';
import { caixa } from '../pecasPlanta';
import { copo, tinta } from '../pecasIonicas';

const { sin } = Math, OURO = '#ffd24a', VERM = '#ff6a5a', AZUL = '#5ad0ff';

const graus: Lugar = v => {
  const Y = -2.9, L = [['etanol', 4.2, 1, 2, 'primário'], ['propanol2', 5.95, 1, 3, 'secundário'], ['terc-butanol', 7.75, 1, 4, 'terciário']] as const; chao(v, Y, '#4a3c24', '#1a140a'); const po = poeira(v, 120, '#fff0d0', .018); const M = L.map(([m, x, c, o, n]) => { const q = mol(v, m, { em: [x, -.75, 0], escala: .7 }); realca(v, m, [c], OURO, q.G, 1.6); realca(v, m, [o], VERM, q.G, 1.3); v.ponto(n, () => q.onde(c, .4)); return q; }); letreiros(v, L.map(q => [q[4], q[1], -1.95, .3] as const), .3, '#ffffff', {}, 5); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};
/** Etanol no líquido: cada OH segura o vizinho. */
const pontes: Lugar = v => {
  const po = poeira(v, 140, '#d8f0ff', .02), P = [[4.35, -.2, .3], [6.1, -.75, -.5], [7.85, -.2, .3], [4.9, -2.1, -.4], [6.95, -2.2, .4]] as const, M = P.map(([x, y, g]) => { const q = mol(v, 'etanol', { em: [x, y, 0], escala: .82, gira: [0, 0, g] }); realca(v, 'etanol', [2, 8], VERM, q.G, 1.25); return q; }), par = [[0, 1], [1, 2], [3, 1], [4, 3], [4, 1]] as const, N = 9, T = vivas(v, caixa(.05, .05, .05, .5, 4), { cor: '#a8e4ff', luz: .7, contorno: .4, borda: '#ffffff', relevo: 0 }, par.length * N);
  const a = v3(), b = v3(); v.ponto('o', () => M[0].onde(2, .35)); v.ponto('p', () => M[0].onde(8, 0).add(M[1].onde(2, 0)).multiplyScalar(.5).add(v3(0, .1, 0))); v.ponto('c', () => M[2].onde(0, .4)); return t => { po(t); M.forEach((q, i) => { q.G.position.y = P[i][1] + .04 * sin(t * .8 + i); }); T((i, o) => { const [m, n] = par[Math.floor(i / N)], u = (i % N + 1) / (N + 1); a.copy(M[m].onde(8, 0, 0)); b.copy(M[n].onde(2, 0, 0)); o.position.copy(a.lerp(b, u)); }); };
};
const cadeia: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#24506a', '#0c1c28'); const po = poeira(v, 120, '#d8f2ff', .018), D = [['1 a 3 C', 1.9, AZUL], ['4 C', .55, '#5ac0a0'], ['6 C', .16, '#e8b04a'], ['8 C', .06, '#e8604a']] as const, x = (i: number) => 4.2 + i * 1.22; D.forEach(([n, h, c], i) => { v.malha(caixa(.95, h, .9, .07, 24), { cor: c, luz: .12, contorno: .5, borda: '#ffffff', lustro: 1, relevo: .02 }, { em: [x(i), Y + h / 2, 0] }); v.ponto(n, () => v3(x(i), Y + h + .18, .3)); }); const M = mol(v, 'propanol1', { em: [6.9, -.75, 0], escala: .8 }); realca(v, 'propanol1', [3, 11], VERM, M.G); return t => { po(t); M.G.rotation.x = .4 * sin(t * .4); };
};
const oxida: Lugar = v => {
  const po = poeira(v, 140, '#ffe0d0', .02), A = passagem(v, 'oxidacao-primario', { de: 4.7, ate: 7.2, y: -.3, escala: .56 }), B = passagem(v, 'oxidacao-aldeido', { de: 4.7, ate: 7.2, y: -2.1, escala: .56 }); letreiros(v, [['1º passo', 5.95, .07, .3], ['2º passo', 5.95, -1.73, .3]], .27, '#ffe08a', {}, 5); v.ponto('a', () => A.antes(2, .3)); v.ponto('b', () => A.depois(2, .3)); v.ponto('c', () => B.depois(7, .3)); return t => { po(t); A.passo(t); B.passo(t); };
};
/** Dicromato com os três graus. */
const teste: Lugar = v => {
  const Y = -2.85, H = 1.8, L = [['etanol', 4.3, '#2a8a4a', 'primário'], ['propanol2', 5.95, '#2a8a4a', 'secundário'], ['terc-butanol', 7.6, '#e8701a', 'terciário']] as const; chao(v, Y, '#3a4a30', '#12180c'); const po = poeira(v, 120, '#ecffd8', .018), M = L.map(([m, x, c, n]) => { copo(v, 'bequer', H, .6, [x, Y, 0], tinta(c, .62)); v.ponto(n, () => v3(x, Y + .75, .7)); return mol(v, m, { em: [x, -.42, 0], escala: .5 }); }); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .5 * sin(t * .4 + i); }); };
};
/** Dois álcoois quase iguais: metanol e etanol. */
const dois: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#4a2430', '#180a10'); const po = poeira(v, 120, '#ffd8e0', .018), A = mol(v, 'metanol', { em: [4.5, -.15, 0], escala: .85 }), B = mol(v, 'metanal', { em: [4.5, -2.15, 0], escala: .85 }), C = mol(v, 'etanol', { em: [7.2, -.15, 0], escala: .8 }), D = mol(v, 'etanal', { em: [7.2, -2.15, 0], escala: .8 }); for (const x of [4.5, 7.2]) seta(v, v3(x, -.9, .1), v3(x, -1.4, .1), .035, '#ffffff'); v.ponto('m', () => A.onde(0, .45)); v.ponto('f', () => B.onde(0, .45)); v.ponto('e', () => C.onde(1, .45)); v.ponto('t', () => D.onde(1, .45)); return t => { po(t); [A, B, C, D].forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const alcoois: Mergulho = {
  id: 'summary-quimica-alcoois', materia: 'quimica', orgaos: ['vidraria'], nome: 'O grau decide o destino',
  atos: [
    { trilho: 'O grau', quando: 'Ao olhar o carbono do OH', onde: 'Em três álcoois', titulo: ['Conte os vizinhos', 'do carbono do OH.'], tom: 'torax', lugar: graus, dura: 12,
      texto: 'A luz dourada marca o carbono que segura o OH. Se ele está ligado a um só carbono, o álcool é primário. A dois, secundário. A três, terciário. O que conta é esse carbono, e não o tamanho da cadeia. Guarde o grau: ele decide como o álcool reage.',
      gancho: 'E para que serve o OH?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Etanol', em: 'primário', d: 4, nota: 'O carbono do OH tem um vizinho e dois hidrogênios.' }, { t: 'Propan-2-ol', em: 'secundário', d: 4, nota: 'Dois vizinhos e um hidrogênio. É o álcool isopropílico.' }, { t: '2-metilpropan-2-ol', em: 'terciário', d: 4, nota: 'Três vizinhos e nenhum hidrogênio nesse carbono.' }] },
    { trilho: 'As pontes', quando: 'Dentro do líquido', onde: 'Entre moléculas de etanol', titulo: ['Cada OH segura', 'o vizinho.'], tom: 'agua', lugar: pontes, dura: 12,
      texto: 'O H do OH é atraído pelo oxigênio da molécula ao lado: é a ligação de hidrogênio. Para ferver, é preciso vencer todas essas pontes. Por isso o etanol ferve a 78 °C, e o propano, de massa parecida, já é gás a −42 °C. As mesmas pontes o prendem à água.',
      gancho: 'E se a cadeia crescer?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Hidroxila', em: 'o', d: 4, nota: 'O oxigênio é negativo; o hidrogênio dele, positivo.' }, { t: 'Ligação de hidrogênio', em: 'p', d: 4, nota: 'Mais fraca que a covalente, mas há uma multidão delas.' }, { t: 'Parte apolar', em: 'c', d: 4, nota: 'A cadeia de carbonos não faz essas pontes.' }] },
    { trilho: 'Na água', quando: 'Com a cadeia crescendo', onde: 'Em quatro álcoois', titulo: ['O OH puxa para dentro.', 'A cadeia, para fora.'], tom: 'profundo', lugar: cadeia, dura: 12,
      texto: 'Com até três carbonos, o álcool se mistura à água em qualquer quantidade. Com quatro, em cadeia reta, cabem uns 80 g por litro. Com seis, cerca de 6 g. Com oito, menos de 1 g. O OH é sempre um só, e a parte apolar cresce até vencer. As barras não estão em escala.',
      gancho: 'E como eles reagem?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sem limite', em: '1 a 3 C', d: 4, nota: 'Metanol, etanol e propanóis: uma fase só.' }, { t: '4 carbonos', em: '4 C', d: 4, nota: 'Butan-1-ol: acima de certo ponto, forma duas camadas.' }, { t: '6 carbonos', em: '6 C', d: 4, nota: 'Hexan-1-ol: já se comporta quase como um óleo.' }, { t: '8 carbonos', em: '8 C', d: 4, nota: 'Octan-1-ol: praticamente insolúvel em água.' }],
      previsao: { pergunta: 'O glicerol tem três OH em três carbonos. Ele…', opcoes: ['mistura com água', 'boia na água'], certa: 0, porque: 'São três grupos fazendo pontes com a água, para uma cadeia curta.' } },
    { trilho: 'Oxidação', quando: 'Quando o vinho azeda', onde: 'No etanol', titulo: ['Primeiro aldeído.', 'Depois, ácido.'], tom: 'sangue', lugar: oxida, dura: 13,
      texto: 'O etanol é primário: seu carbono tem dois H. A oxidação tira um, com o H do OH, e dá etanal. Ainda resta um H, e ela continua: entra um oxigênio e nasce o ácido acético. É o vinho que vira vinagre. No secundário, o caminho para na cetona.',
      gancho: 'E o terciário?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Etanol', em: 'a', d: 4, nota: 'Na orgânica, oxidar é perder H ou ganhar O.' }, { t: 'Etanal', em: 'b', d: 4, nota: 'Para parar no aldeído, é preciso retirá-lo logo.' }, { t: 'Entrou O', em: 'c', d: 4, nota: 'Ácido acético: o fim da linha para o primário.' }] },
    { trilho: 'O teste', quando: 'Com dicromato', onde: 'Em três copos', titulo: ['Dois ficam verdes.', 'Um continua laranja.'], tom: 'mata', lugar: teste, dura: 12,
      texto: 'O dicromato, laranja, fica verde quando oxida alguém. O primário e o secundário têm H no carbono do OH, e reagem. O terciário não tem nenhum para perder: a cor não muda. Foi com essa troca de cor que os primeiros bafômetros mediram o álcool do sopro.',
      gancho: 'Todo álcool pode ser bebido?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Reagiu', em: 'primário', d: 4, nota: 'O cromo foi de Nox +6, laranja, a +3, verde.' }, { t: 'Reagiu também', em: 'secundário', d: 4, nota: 'O secundário virou propanona, uma cetona.' }, { t: 'Não reagiu', em: 'terciário', d: 4, nota: 'Só oxidaria se a cadeia de carbonos quebrasse.' }],
      previsao: { pergunta: 'O butan-2-ol muda a cor do dicromato?', opcoes: ['Sim', 'Não'], certa: 0, porque: 'É secundário: tem um H no carbono do OH e vira butanona.' } },
    { trilho: 'O veneno', quando: 'Numa bebida adulterada', onde: 'No fígado', titulo: ['Um carbono a menos.', 'Outra história.'], tom: 'nucleo', lugar: dois, dura: 12,
      texto: 'O fígado oxida os dois. O etanol vira etanal, da ressaca, e depois ácido acético. O metanol vira metanal e ácido fórmico, que atacam o nervo óptico e acidificam o sangue: cega e mata. Um tratamento usa etanol, porque a enzima o prefere e deixa o metanol sair.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metanol', em: 'm', d: 4, nota: 'Cheiro e aparência de etanol: não dá para notar.' }, { t: 'Metanal', em: 'f', d: 4, nota: 'Formaldeído, que segue até ácido fórmico.' }, { t: 'Etanol', em: 'e', d: 4, nota: 'Um carbono a mais muda os produtos no corpo.' }, { t: 'Etanal', em: 't', d: 4, nota: 'Tóxico também, mas logo vira ácido acético.' }] },
  ],
  fecho: 'Ache o carbono do OH e conte os vizinhos: um vai a ácido, dois param na cetona, três não oxidam.',
};
