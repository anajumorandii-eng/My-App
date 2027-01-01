import { CylinderGeometry } from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { balanca, letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, varetas } from '../pecasPlana';
import { celularAceso, degraus, frente, sopro } from '../pecasAtual';

const { sin, cos, PI, floor } = Math;

const pesos: Lugar = v => {
  const y = -2.6; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), B = balanca(v, 3.1, { em: [5.85, y, 0] }), E = pontos(v, 1, TA, .3), U = pontos(v, 7, TB, .13), T = placar(v, ['sozinho, pesa pouco', 'juntos, a conversa muda'], .34, '#ffffff', 11); letreiros(v, [['quem emprega', 4.3, y + .22, 1.5], ['quem trabalha', 7.4, y + .22, 1.5]], .23, '#ffffff', {}, 7); const w = v3();
  v.ponto('um', () => B.prato[0].getWorldPosition(v3()).add(v3(0, .6, 0))); v.ponto('dois', () => B.prato[1].getWorldPosition(v3()).add(v3(0, .5, 0))); return t => { po(t); const { i, j, k, q } = passos(t, 12, .8, 2, .3), N = [0, 1], n = mistura(N[i], N[j], k); B.pesa(.2 * (1 - n)); B.G.updateWorldMatrix(true, true); E(0, B.prato[0].getWorldPosition(w).add(v3(0, .32, 0))); for (let a = 0; a < 7; a++) { const g = a * PI / 3, r = a ? .3 : 0; U(a, B.prato[1].getWorldPosition(w).add(v3(r * cos(g), .15, r * sin(g))), a ? n : 1); } T(q, v3(5.85, -2.39, 2.5)); };
};

const linha: Lugar = v => {
  const y = -2.35, X = [4.2, 6.4, 7.9], A = ['1943', '2017', 'hoje']; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), L = varetas(v, 1, '#ffffff', .03), C = colunas(v, 3, TB, .75), H = pontos(v, 1, TA, .17), T = placar(v, ['CLT: reúne os direitos', 'reforma: muda as regras', 'propostas ainda em debate'], .34, '#ffffff', 11), h = [1.5, 1.2, .8]; L(0, v3(3.6, y + .06, .45), v3(8.5, y + .06, .45)); X.forEach((x, i) => C(i, x, y, h[i])); letreiros(v, A.map((s, i) => [s, X[i], y + .35, .42]), .25, '#12303c', {}, 3);
  v.ponto('clt', () => v3(X[0], y + h[0] + .3, .1)); v.ponto('ref', () => v3(X[1], y + h[1] + .3, .1)); v.ponto('hoje', () => v3(X[2], y + h[2] + .3, .1)); return t => { po(t); const { i, j, k, q } = passos(t, 15, .5, 3, .3); H(0, v3(mistura(X[i], X[j], k), y + mistura(h[i], h[j], k) + .2 + .5 * sin(PI * k), 0)); T(q, v3(5.9, y + .16, 2.1)); };
};

const COR = { formal: 60, informal: 30 }, P = (i: number) => v3(3.95 + (i % 10) * .4, .25 - floor(i / 10) * .3, 0);
const cem: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), A = pontos(v, 60, TB, .12, {}, 10), B = pontos(v, 30, TA, .12, {}, 10), C = pontos(v, 10, TC, .12, {}, 10), T = placar(v, ['60 com registro', '30 sem registro: ocupados', '10 procuram: desempregados'], .34, '#ffffff', 12);
  v.ponto('a', () => P(24)); v.ponto('b', () => P(74)); v.ponto('c', () => P(95)); return t => { po(t); const { i } = passos(t, 15, .5, 3); for (let n = 0; n < 100; n++) { const g = n < COR.formal ? 0 : n < 90 ? 1 : 2, k = (g === i ? 1.22 : .88) + .03 * sin(t * 2 + n); g === 0 ? A(n, P(n), k) : g === 1 ? B(n - 60, P(n), k) : C(n - 90, P(n), k); } T(i, v3(5.85, -2.95, .6)); };
};

const denominador: Lugar = v => {
  const y = -2.3, e = .0105; chao(v, y, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), F = colunas(v, 1, '#8a84a4', 1), W = [colunas(v, 1, TB, 1), colunas(v, 1, TC, 1)], G = colunas(v, 1, TB, 1), R = colunas(v, 1, TC, 1), T = placar(v, ['10 em 100 = 10%', '10 em 200 = 5%: conta errada'], .35, '#ffffff', 12);
  G(0, 4.6, y, 90 * e * 1.5); W[1](0, 4.6, y + 90 * e * 1.5, 10 * e * 1.5); W[0](0, 7.1, y, 90 * e); R(0, 7.1, y + 90 * e, 10 * e); F(0, 7.1, y + 100 * e, 100 * e); letreiros(v, [['na força', 4.6, y + .5, .55], ['na força', 7.1, y + .4, .55], ['fora dela', 7.1, y + 1.55, .55]], .2, '#1c1828', {}, 6);
  v.ponto('certo', () => v3(4.6, y + 1.65, .1)); v.ponto('fora', () => v3(7.1, y + 2.15, .1)); return t => { po(t); T(passos(t, 12, .8, 2).i, v3(5.85, y + .17, 2)); };
};

const aplicativo: Lugar = v => {
  const y = -2.45; chao(v, y, '#33383f', '#1e2226'); const po = poeira(v, 70, '#e4f0ff', .016), C = celularAceso(v, 1.9, [4.3, y + 1.1, 0], .3), M = criatura(v, 'moto', 1.9, { gira: [0, PI, 0] }, { contorno: .4, lustro: .8 }), h = encosta(M, y), S = sopro(v, 12, TA, .24, .045), L = varetas(v, 1, '#ffffff', .02), D = pontos(v, 2, TC, .12), T = placar(v, ['ele escolhe a hora de ligar', 'o app define preço e rota'], .34, '#ffffff', 12); void C; void h; L(0, v3(5.3, y + .03, .75), v3(8.5, y + .03, .75)); D(0, v3(5.3, y + .12, .75)); D(1, v3(8.5, y + .12, .75));
  v.ponto('app', () => v3(4.3, y + 2.2, .1)); v.ponto('moto', () => M.position.clone().add(v3(0, .65, 0))); v.ponto('rota', () => v3(8.3, y + .3, .8)); return t => { po(t); const u = .5 + .5 * sin((t - 21) * .3); M.position.x = mistura(6.3, 7.6, u); M.position.z = -.2; S(t, (_, a) => v3(4.9 + 1.5 * a, y + 1.5 + .35 * sin(PI * a) - .5 * a, .1), .16); T(passos(t, 12, .8, 2).i, v3(5.9, y + .17, 2.1)); };
};

const jornada: Lugar = v => {
  const y = -2.4; chao(v, y, '#4a3f30', '#2c251b'); const po = poeira(v, 80, '#fff0d0', .016), D = degraus(v, 4, 4.15, y, .98, .5), R = criatura(v, 'relogio', .62, {}), T = placar(v, ['1. alguém propõe', '2. o Congresso vota', '3. a regra é promulgada', '4. entra em vigor'], .34, '#ffffff', 11); letreiros(v, ['1', '2', '3', '4'].map((s, i) => [s, 4.15 + i * .98, y + .24, .52] as [string, number, number, number]), .3, '#14202c', {}, 2); const r = encosta(R, 0), y0 = R.position.y; void r;
  v.ponto('prop', () => v3(4.15, y + .55, .3)); v.ponto('vale', () => v3(7.1, y + 2.05, .3)); return t => { po(t); const { i } = passos(t, 20, .2, 4); D(i); R.position.set(4.15 + i * .98, y0 + y + (i + 1) * .5, .1); T(i, v3(5.8, y + .17, 2)); };
};

const tripe: Lugar = v => {
  const y = -2.45, H = 1.3, K = [TA, TC, TD], A = [[4.7, .55], [7.1, .55], [5.9, -.75]] as const; chao(v, y, '#2c3c54', '#1a2636'); const po = poeira(v, 80, '#dcecff', .016), C = K.map((c, i) => colunas(v, 1, c, .36, A[i][1])), G = v.grupoVazio({ em: [5.9, y + H, .1] }); v.malha(new CylinderGeometry(1.75, 1.75, .14, 64), { cor: '#e8e2d2', relevo: .05, lustro: .7, contorno: .5, borda: '#ffffff' }, { pai: G, em: [0, .07, 0] }); const E = criatura(v, 'terra', .95, { pai: G, em: [0, .62, 0] }), T = placar(v, ['três apoios: fica de pé', 'sem um deles, tomba'], .34, '#ffffff', 11);
  v.ponto('g', () => v3(A[0][0], y + .5, A[0][1] + .2)); v.ponto('e', () => v3(A[1][0], y + .5, A[1][1] + .2)); v.ponto('t', () => v3(A[2][0], y + .3, A[2][1])); return t => { po(t); const c = ((t - 21) / 13 + .3) % 1, u = c < 0 ? c + 1 : c, k = trecho(u, .55, .7) * (1 - trecho(u, .9, 1)); C.forEach((p, i) => p(0, A[i][0], y, i === 1 ? H * (1 - k) : H)); G.rotation.set(0, 0, -.3 * k); G.position.y = y + H - .12 * k; E.rotation.y = t * .2; T(k > .5 ? 1 : 0, v3(5.9, y + .17, 2.1)); };
};

export const trabalho: Mergulho = {
  id: 'atu-trabalho-america-latina', materia: 'atualidades', orgaos: ['balanca', 'celular', 'moto', 'relogio', 'terra'], nome: 'Quem trabalha e em que condição',
  atos: [
    { trilho: 'A balança', quando: 'Na hora do contrato', onde: 'Entre dois lados', titulo: ['Um lado', 'pode esperar.'], tom: 'bancada', lugar: pesos, dura: 12, planos: frente, retrato: .4,
      texto: 'Quem precisa do salário para comer este mês negocia com pressa. Quem tem a vaga pode esperar outro candidato. Os dois assinam o mesmo papel, mas não têm o mesmo peso. O direito do trabalho nasce dessa diferença: jornada, descanso, segurança e negociação em grupo tentam equilibrar.',
      gancho: 'De onde vêm essas regras?', rotulos: [{ t: 'Quem emprega', em: 'um', d: 4, nota: 'Controla a vaga e o capital: pode esperar mais.' }, { t: 'Quem trabalha', em: 'dois', d: 4, nota: 'Juntos, no sindicato, ganham peso na conversa.' }] },
    { trilho: 'As datas', quando: 'De 1943 até hoje', onde: 'Na linha do tempo', titulo: ['Duas datas', 'para não trocar.'], tom: 'noite', lugar: linha, dura: 15, planos: frente, retrato: .5,
      texto: 'A CLT, de 1943, juntou num só lugar as leis do trabalho. A reforma de 2017 mudou várias dessas regras. Cuidado com a pegadinha: a informalidade não nasceu em 2017, ela já existia muito antes. E o que se discute hoje, como escala e jornada, só vira regra depois de aprovado.',
      gancho: 'Quem está desempregado?', rotulos: [{ t: 'CLT', em: 'clt', d: 4, nota: 'Consolidação das Leis do Trabalho, do ano de 1943.' }, { t: 'Reforma', em: 'ref', d: 4, nota: 'Alterou relações de trabalho já existentes.' }, { t: 'Debate', em: 'hoje', d: 4, nota: 'Proposta não é lei: confira sempre a data.' }] },
    { trilho: 'Cem pessoas', quando: 'Numa pesquisa', onde: 'Na força de trabalho', titulo: ['Informal', 'também trabalha.'], tom: 'campo', lugar: cem, dura: 15, planos: frente, retrato: .5,
      texto: 'Imagine cem pessoas que trabalham ou procuram trabalho. Sessenta têm registro. Trinta trabalham sem registro: são informais, e estão ocupadas. Dez procuram e não acham: só essas são desempregadas. Por isso a taxa pode cair enquanto a informalidade sobe, e a vida não melhorar.',
      gancho: 'Dez por cento de quê?', rotulos: [{ t: 'Com registro', em: 'a', d: 4, nota: 'Vínculo reconhecido, com proteção prevista em lei.' }, { t: 'Informais', em: 'b', d: 4, nota: 'Ocupados, mas sem a proteção do registro.' }, { t: 'Desempregados', em: 'c', d: 4, nota: 'Estão sem trabalho agora e procuram por um.' }],
      previsao: { pergunta: 'Nesse grupo de 100, com 10 procurando e 30 informais, qual é a taxa de desemprego?', opcoes: ['40%', '10%'], certa: 1, porque: 'Os 30 informais estão ocupados: não entram na conta.' } },
    { trilho: 'O total certo', quando: 'Ao fazer a conta', onde: 'Embaixo da fração', titulo: ['Dez por cento', 'de quem?'], tom: 'aurora', lugar: denominador, dura: 12, planos: frente, retrato: .4,
      texto: 'A taxa divide os desempregados pela força de trabalho, e não pela população inteira. Digamos que a cidade tenha 200 moradores e 100 na força. Dez procuram: 10 em 100 dá 10%. Se você dividir por 200, acha 5% e erra. Criança, aposentado e quem não procura ficam fora da conta.',
      gancho: 'E quem trabalha por aplicativo?', rotulos: [{ t: 'Divida por esta', em: 'certo', d: 4, nota: 'Quem trabalha mais quem procura trabalho.' }, { t: 'Não entra', em: 'fora', d: 4, nota: 'Quem não trabalha e também não está procurando.' }] },
    { trilho: 'O aplicativo', quando: 'Numa sexta à noite', onde: 'Na rua', titulo: ['Livre para ligar.', 'E para o preço?'], tom: 'tempestade', lugar: aplicativo, dura: 12, planos: frente, retrato: .4,
      texto: 'O entregador escolhe a hora de ligar o aplicativo: nisso há autonomia. Mas quem define o preço, distribui a corrida e pode bloquear a conta é o algoritmo: nisso há controle. As duas coisas convivem. Precarização é isto: a condição piora, mesmo com muita hora trabalhada.',
      gancho: 'E a jornada?', rotulos: [{ t: 'O algoritmo', em: 'app', d: 4, nota: 'Decide preço e corrida sem aparecer como chefe.' }, { t: 'Quem entrega', em: 'moto', d: 4, nota: 'Costuma arcar com moto, combustível e risco.' }, { t: 'O destino', em: 'rota', d: 4, nota: 'Espera e volta vazia podem ficar sem pagamento.' }] },
    { trilho: 'A jornada', quando: 'Ao ler a manchete', onde: 'No caminho da lei', titulo: ['Proposta', 'ainda não é lei.'], tom: 'tarde', lugar: jornada, dura: 20, planos: frente, retrato: .5,
      texto: 'A manchete diz que a jornada vai mudar. Em que degrau ela está? Proposta, votação, promulgação e vigor são etapas diferentes. E o efeito não é automático: reduzir horas não destrói emprego sempre, nem cria sempre. Depende de renda, custo, produtividade e fiscalização.',
      gancho: 'Quem combina isso no mundo?', rotulos: [{ t: 'Proposta', em: 'prop', d: 4, nota: 'Ainda pode mudar muito, ou nem ser aprovada.' }, { t: 'Em vigor', em: 'vale', d: 4, nota: 'Só aqui a regra passa a ser exigida de verdade.' }] },
    { trilho: 'O tripé', quando: 'Numa mesa mundial', onde: 'Na OIT', titulo: ['Três lados', 'na mesma mesa.'], tom: 'ceu', lugar: tripe, dura: 13, planos: frente, retrato: .4,
      texto: 'A Organização Internacional do Trabalho tem uma estrutura rara: governos, empregadores e trabalhadores decidem juntos. Dali saem princípios como liberdade sindical, fim do trabalho forçado e do infantil, não discriminação e ambiente seguro. Tire um dos três, e a mesa perde o equilíbrio.',
      gancho: '', rotulos: [{ t: 'Governos', em: 'g', d: 4, nota: 'Levam as regras para as leis de cada país.' }, { t: 'Empregadores', em: 'e', d: 4, nota: 'Falam de custo, produtividade e de contratação.' }, { t: 'Trabalhadores', em: 't', d: 4, nota: 'Falam de renda, de descanso e de proteção.' }] },
  ],
  fecho: 'Antes de comemorar a taxa, pergunte: quem conta como ocupado, e com que proteção?',
};
