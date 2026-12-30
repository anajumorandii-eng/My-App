import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { CARGA, formaDaCarga, MOLECULA, parLivre, seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { caixa } from '../pecasPlanta';
import { GAS, muda } from '../pecasCalor';
import { copo, forma, MOLDE, mostra, nada, type NomeDoMolde } from '../pecasIonicas';

const { sin } = Math;

/** Fraco e concentrado contra forte e diluído. */
const quanto: Lugar = v => {
  const Y = -2.85, H = 2.6, X = [4.75, 7.35]; chao(v, Y, '#2e4a70', '#10192e'); const po = poeira(v, 120, '#dceaff', .018), A = copo(v, 'bequer', H, .76, [X[0], Y, 0]), B = copo(v, 'bequer', H, .76, [X[1], Y, 0]), s = [soltos(v, forma('acetico', 6), { ...MOLECULA, luz: .1 }, 46, () => A.dentro(), .27, { ordem: 4 }, .06), nada(v, 'H', 4, () => A.dentro(), .09), nada(v, 'Ac', 4, () => A.dentro(), .11), nada(v, 'H', 1, () => B.dentro(.4, .7), .09), nada(v, 'Cl', 1, () => B.dentro(.4, .7), .12)];
  letreiros(v, [['fraco, 1 mol/L', X[0], Y + H + .3, 0], ['forte, 0,001 mol/L', X[1], Y + H + .3, 0]], .28, '#ffffff', {}, 7); v.ponto('a', () => v3(X[0], Y + 1.3, .8)); v.ponto('b', () => v3(X[1], Y + 1.3, .8)); return t => { po(t); s.forEach(q => q.passo(t)); };
};

/** Quatro ácidos em degraus: quanto mais baixo o pKa, mais baixo o degrau. */
const escada: Lugar = v => {
  const Y = -2.95, L = [['tricloro', 'pKa 0,7', .25], ['acetico', 'pKa 4,8', .62], ['fenol', 'pKa 10', 1.1], ['etanol', 'pKa 16', 1.65]] as const, C = ['#e84a4a', '#f0a03a', '#5ac08a', '#4a90d8'], x = (i: number) => 4.2 + i * 1.25; chao(v, Y, '#3e3a5c', '#151226'); const po = poeira(v, 120, '#ece4ff', .018);
  const M = L.map(([m, s, h], i) => { v.malha(caixa(1.16, h, 1.1, .07, 24), { cor: C[i], luz: .1, contorno: .5, borda: '#ffffff', lustro: 1, relevo: .02 }, { em: [x(i), Y + h / 2, 0] }); letreiros(v, [[s, x(i), Y + h - .16 + (h < .3 ? .02 : 0), .58]], .23, '#ffffff', {}, 3); v.ponto(m, () => v3(x(i), Y + h + .95, .3)); return mostra(v, m, .56, { em: [x(i), Y + h + .58, .1], gira: [0, 0, m === 'fenol' ? Math.PI / 2 : 0] }); });
  return t => { po(t); M.forEach((m, i) => { m.rotation.y = .5 * sin(t * .35 + i); }); };
};

/** Na mesma linha da tabela, quem segura melhor o elétron solta melhor o H⁺. */
const linha: Lugar = v => {
  const Y = -2.75, L = [['CH4', 'pKa 48'], ['NH3', 'pKa 38'], ['H2O', 'pKa 15,7'], ['HF', 'pKa 3,2']] as const, x = (i: number) => 4.25 + i * 1.2; chao(v, Y, '#2a5450', '#0e201e'); const po = poeira(v, 120, '#dcfff4', .018);
  v.malha(caixa(4.9, .18, 1.2, .08, 40), { cor: '#d8e4ec', opaco: .4, contorno: 1, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [6.05, -1.75, 0], ordem: 7 }); const M = L.map(([f, s], i) => { letreiros(v, [[s, x(i), -2.12, .5]], .24, '#ffe08a', {}, 3); v.ponto(f, () => v3(x(i), -.75, .3)); return v.malha(muda(f, 34), GAS, { em: [x(i), -1.2, .1], escala: .72 }); });
  seta(v, v3(4.2, -2.55, .5), v3(7.9, -2.55, .5), .04, '#ff8a5a'); return t => { po(t); M.forEach((m, i) => { m.rotation.y = t * .25 + i; m.position.y = -1.2 + .04 * sin(t + i); }); };
};

/** A carga presa num oxigênio e a carga dividida entre dois. */
const ressonancia: Lugar = v => {
  const po = poeira(v, 140, '#ffe6d0', .02), poe = (m: NomeDoMolde, em: [number, number, number], q: readonly number[], k: number) => { const G = v.grupoVazio({ em, escala: k }); mostra(v, m, 1, { pai: G }); v.malha(formaDaCarga(MOLDE[m].a, q, 1.7), { ...CARGA, opaco: .5 }, { pai: G, ordem: 8 }); return G; };
  const A = poe('etoxido', [4.75, -1.05, 0], [.1, .1, -1.6, .15, .15, .15, .1, .1], 1), B = poe('acetato', [7.2, -1.05, 0], [.1, .35, -.75, -.75, .15, .15, .15], 1); letreiros(v, [['etóxido', 4.75, -2.35, .3], ['acetato', 7.2, -2.35, .3]], .34, '#ffffff', {}, 5);
  v.ponto('e', () => v3(5.35, -.75, .5)); v.ponto('a', () => v3(7.75, -.45, .4)); v.ponto('b', () => v3(7.8, -1.75, .4)); return t => { po(t); [A, B].forEach((g, i) => { g.rotation.y = .4 * sin(t * .4 + i); g.position.y = -1.05 + .04 * sin(t * .8 + i); }); };
};

/** Cloros puxando elétrons ao longo das ligações. */
const inducao: Lugar = v => {
  const Y = -2.75, L = [['acetico', 'pKa 4,76', 'nenhum cloro'], ['cloroacetico', 'pKa 2,87', 'um cloro'], ['tricloro', 'pKa 0,66', 'três cloros']] as const, x = (i: number) => 4.4 + i * 1.62; chao(v, Y, '#2c4a34', '#0f1e14'); const po = poeira(v, 120, '#e4ffdc', .018);
  const M = L.map(([m, s, n], i) => { letreiros(v, [[s, x(i), -1.95, .4]], .3, '#ffe08a', {}, 3); letreiros(v, [[n, x(i), -2.35, .4]], .22, '#ffffff', {}, 4); v.ponto(m, () => v3(x(i), -.4, .4)); return mostra(v, m, .58, { em: [x(i), -.95, 0] }); });
  [1, 2].forEach(i => seta(v, v3(x(i) + .35, -1.6, .4), v3(x(i) - .5, -1.6, .4), .02 + i * .012, '#8affa8')); v.ponto('s', () => v3(x(2) + .3, -1.62, .5)); return t => { po(t); M.forEach((m, i) => { m.rotation.y = .45 * sin(t * .4 + i); }); };
};

/** Aminas: o par livre disponível e o par preso ao anel. */
const bases: Lugar = v => {
  const po = poeira(v, 140, '#e6e0ff', .02), A = v.grupoVazio({ em: [4.8, -1.15, 0], escala: 1.15 }), B = v.grupoVazio({ em: [7.2, -1.45, 0], escala: .9 }); mostra(v, 'metilamina', 1, { pai: A }); mostra(v, 'anilina', 1, { pai: B }); const P = parLivre(v, .85, { pai: A, em: [.36, .28, 0], gira: [0, 0, -.35] }), Q = parLivre(v, .5, { pai: B, em: [0, 1.22, .1], gira: [1.35, 0, 0] });
  letreiros(v, [['metilamina', 4.8, -2.5, .3], ['anilina', 7.2, -2.75, .3]], .32, '#ffffff', {}, 5); v.ponto('p', () => v3(5.4, .15, .3)); v.ponto('q', () => v3(7.2, .1, .6)); v.ponto('n', () => v3(7.2, -1.2, .4)); return t => { po(t); A.rotation.y = .35 * sin(t * .4); B.rotation.y = .4 * sin(t * .35 + 1); P.scale.setScalar(1 + .05 * sin(t * 2)); Q.scale.setScalar(.92 + .04 * sin(t * 2)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const acidezEBasicidade: Mergulho = {
  id: 'summary-quimica-acidez-e-basicidade-pka', materia: 'quimica', orgaos: ['vidraria'], nome: 'Por que um ácido é forte',
  atos: [
    { trilho: 'Força', quando: 'Antes de comparar', onde: 'Em dois béqueres', titulo: ['Concentrado', 'não quer dizer forte.'], tom: 'agua', lugar: quanto, dura: 12,
      texto: 'À esquerda há muito ácido acético: ele é fraco, e só uma pequena parte se ionizou. À direita há pouco HCl: ele é forte e se ionizou todo. Mesmo assim, há mais H⁺ livre à esquerda. Concentração é quanto foi dissolvido. Força é que fração se ioniza.',
      gancho: 'Que número mede a força?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ácido fraco', em: 'a', d: 4, nota: '1 mol/L de ácido acético dá cerca de 0,004 mol/L de H⁺.' }, { t: 'Ácido forte', em: 'b', d: 4, nota: '0,001 mol/L de HCl dá só 0,001 mol/L de H⁺.' }],
      previsao: { pergunta: 'Qual dos dois copos tem o pH menor?', opcoes: ['O do ácido fraco', 'O do ácido forte'], certa: 0, porque: 'Ele tem mais H⁺ livre, por estar mil vezes mais concentrado.' } },
    { trilho: 'pKa', quando: 'Do mais forte ao mais fraco', onde: 'Em quatro degraus', titulo: ['Menor pKa,', 'ácido mais forte.'], tom: 'nucleo', lugar: escada, dura: 12,
      texto: 'Ka é a constante de ionização: quanto maior, mais forte o ácido. pKa = −log Ka inverte o sentido: quanto menor, mais forte. Cada unidade vale dez vezes. Entre o ácido acético, 4,8, e o etanol, 16, são cerca de 11 unidades: uma razão de 10¹¹.',
      gancho: 'O que faz um soltar e o outro não?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ácido tricloroacético', em: 'tricloro', d: 4, nota: 'O mais forte dos quatro: três cloros perto da carboxila.' }, { t: 'Ácido acético', em: 'acetico', d: 4, nota: 'É o ácido do vinagre, com Ka = 1,8 × 10⁻⁵.' }, { t: 'Fenol', em: 'fenol', d: 4, nota: 'O OH está preso ao anel, que divide a carga do íon.' }, { t: 'Etanol', em: 'etanol', d: 4, nota: 'Como ácido, é um pouco mais fraco que a água.' }] },
    { trilho: 'O átomo', quando: 'Na mesma linha da tabela', onde: 'Do carbono ao flúor', titulo: ['Quem aguenta a carga', 'solta o H⁺.'], tom: 'mata', lugar: linha, dura: 12,
      texto: 'Ao perder H⁺, a molécula fica com uma carga negativa. Quanto mais estável essa base conjugada, mais forte o ácido. Do carbono ao flúor, a eletronegatividade cresce, e o átomo acomoda melhor a carga. Por isso o pKa despenca de 48 para 3,2.',
      gancho: 'E quando o átomo é o mesmo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metano', em: 'CH4', d: 4, nota: 'Praticamente não age como ácido: CH₃⁻ é muito instável.' }, { t: 'Amônia', em: 'NH3', d: 4, nota: 'Prefere receber H⁺: é conhecida como base.' }, { t: 'Água', em: 'H2O', d: 4, nota: 'Solta ou recebe H⁺, conforme quem está por perto.' }, { t: 'Fluoreto de hidrogênio', em: 'HF', d: 4, nota: 'O mais ácido da fila. Mesmo assim, é um ácido fraco.' }] },
    { trilho: 'Ressonância', quando: 'Depois de perder o H⁺', onde: 'Em dois íons', titulo: ['Carga dividida', 'pesa menos.'], tom: 'torax', lugar: ressonancia, dura: 12,
      texto: 'Os dois perderam o H⁺ de um oxigênio. No etóxido, que vem do etanol, a carga fica presa num oxigênio só. No acetato, ela se divide entre dois, e as ligações C–O ficam iguais. O acetato é bem mais estável, e o ácido acético, bem mais forte que o álcool.',
      gancho: 'Dá para estabilizar ainda mais?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carga concentrada', em: 'e', d: 4, nota: 'Vermelho é onde sobra elétron: tudo num só oxigênio.' }, { t: 'Metade da carga', em: 'a', d: 4, nota: 'Cada oxigênio do acetato fica com cerca de meia carga.' }, { t: 'A outra metade', em: 'b', d: 4, nota: 'A carga não pula: está nos dois ao mesmo tempo.' }],
      previsao: { pergunta: 'Base conjugada mais estável significa ácido…', opcoes: ['mais fraco', 'mais forte'], certa: 1, porque: 'Se o íon formado é estável, perder o H⁺ fica mais favorável.' } },
    { trilho: 'Indução', quando: 'Trocando H por Cl', onde: 'Ao lado da carboxila', titulo: ['O cloro puxa.', 'A carga se espalha.'], tom: 'linfa', lugar: inducao, dura: 12,
      texto: 'O cloro é eletronegativo e puxa elétrons pelas ligações simples: é o efeito indutivo. Ele alivia a carga do carboxilato e fortalece o ácido. Um cloro baixa o pKa de 4,76 para 2,87. Três baixam para 0,66. Quanto mais longe da carboxila, menor o efeito.',
      gancho: 'E com as bases, como fica?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Acético', em: 'acetico', d: 4, nota: 'Não há grupo que puxe elétrons: serve de comparação.' }, { t: 'Cloroacético', em: 'cloroacetico', d: 4, nota: 'Cerca de 80 vezes mais forte que o acético.' }, { t: 'Tricloroacético', em: 'tricloro', d: 4, nota: 'Mais de dez mil vezes mais forte que o acético.' }, { t: 'Elétrons puxados', em: 's', d: 4, nota: 'A seta aponta para onde a densidade se desloca.' }] },
    { trilho: 'Basicidade', quando: 'Na hora de receber H⁺', onde: 'Em duas aminas', titulo: ['Par livre à mão', 'faz a base forte.'], tom: 'nervo', lugar: bases, dura: 12,
      texto: 'Na base, a pergunta se inverte: o par de elétrons está disponível para o H⁺? Na metilamina, está. Na anilina, ele se mistura com o anel e fica ocupado. Compare o pKa do ácido conjugado: 10,6 na metilamina e 4,6 na anilina. Aqui, o maior indica a base mais forte.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Par disponível', em: 'p', d: 4, nota: 'Só no nitrogênio, pronto para se ligar ao H⁺.' }, { t: 'Par ocupado', em: 'q', d: 4, nota: 'Entra na ressonância do anel e oferece menos.' }, { t: 'Anel aromático', em: 'n', d: 4, nota: 'Puxa para si parte dos elétrons do nitrogênio.' }] },
  ],
  fecho: 'Quando o íon formado é estável, o ácido é forte. Quando o par livre está à mão, a base é forte.',
};
