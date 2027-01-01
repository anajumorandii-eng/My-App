import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { raios } from '../pecasOtica';
import { frentes, ONDA_A, ONDA_B, ONDA_C, ONDA_D, objeto } from '../pecasOnda';

const { PI, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

/** Um ladrilho a 1 m, quatro a 2 m, nove a 3 m. */
const espalha: Lugar = v => { chao(v, -2.9, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), S = v3(4.55, -1.35, 0), e = .56, d = 1.12, C = [ONDA_A, ONDA_B, ONDA_C]; objeto(v, 'megafone', 1.5, [4.15, -2.0, 0], PI); [1, 2, 3].forEach(n => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) v.malha(new THREE.BoxGeometry(.03, e * .94, e * .94), { cor: C[n - 1], opaco: .42, denso: true, contorno: 1, borda: '#ffffff', luz: .35, relevo: 0 }, { em: [S.x + d * n, S.y + (i - (n - 1) / 2) * e, (j - (n - 1) / 2) * e], ordem: 8 + n }); }); const R = raios(v, '#ffffff', 4, .009), T = [placar(v, ['1 m: I'], .22, C[0], 6), placar(v, ['2 m: I/4'], .22, C[1], 7), placar(v, ['3 m: I/9'], .22, C[2], 7)]; v.ponto('a', () => v3(S.x + d, S.y + e * .5, 0)); v.ponto('b', () => v3(S.x + 2 * d, S.y + e, 0)); return t => { po(t); const h = 1.5 * e; R([[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => [S, v3(S.x + 3 * d, S.y + a * h, b * h)]), min(1, fase(t, 7, .8) * 1.6), .5); T.forEach((q, i) => q(0, v3(S.x + d * (i + 1), S.y - (i + 1) * e * .5 - .28, .6))); }; };
/** Cada degrau de 10 dB é uma multiplicação por dez. */
const escala: Lugar = v => { chao(v, -2.72, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = [['20', .5, '#7ee8ff', '10²'], ['60', 1.0, '#b4ff9a', '10⁶'], ['90', 1.45, '#ffe27a', '10⁹'], ['120', 1.95, '#ff7a6a', '10¹²']] as const, X = [4.15, 5.35, 6.5, 7.7], B = K.map((k, i) => v.malha(new THREE.CylinderGeometry(.42, .42, 1, 60).translate(0, .5, 0), { cor: k[2], opaco: .5, denso: true, contorno: .9, borda: '#ffffff', luz: .3, relevo: 0 }, { em: [X[i], -2.7, 0] })); const y = (i: number) => -2.7 + K[i][1] * .62; const O = [objeto(v, 'folhas-secas', .85, [X[0], y(0), 0]), objeto(v, 'busto', 1.0, [X[1], y(1), 0], -.4), objeto(v, 'moto', 1.15, [X[2], y(2), 0], .6), objeto(v, 'aviao', 1.35, [X[3], y(3), 0], .7)]; const T = K.map(k => placar(v, [k[0] + ' dB'], .23, '#ffffff', 6)), U = K.map(k => placar(v, ['× ' + k[3]], .21, k[2], 5)); ['f', 'c', 'm', 'a'].forEach((n, i) => v.ponto(n, () => v3(X[i], y(i) + O[i].alto + .02, 0))); return t => { po(t); B.forEach((b, i) => { b.scale.y = K[i][1] * .62; T[i](0, v3(X[i], -2.72 + .16, .5)); U[i](0, v3(X[i], -3.02, .6)); }); }; };
/** Uma caixa, duas, dez. O número sobe pouco. */
const soma: Lugar = v => { chao(v, -2.72, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), O = Array.from({ length: 10 }, (_, i) => { const c = i % 5, l = Math.floor(i / 5), g = objeto(v, 'caixa-som', 1.02, [4.35 + c * .68, -2.68 + l * .95, -.1 * l], -.25); return g; }), T = placar(v, ['1 caixa: 60 dB', '2 caixas: 63 dB', '10 caixas: 70 dB'], .32, '#ffffff', 10); v.ponto('u', () => v3(4.35, -1.75, .2)); v.ponto('d', () => v3(6.4, -.85, .2)); return t => { po(t); const u = fase(t, 9, .45), n = u < .33 ? 1 : u < .66 ? 2 : 10; O.forEach((g, i) => { g.visible = i < n; }); T(n === 1 ? 0 : n === 2 ? 1 : 2, v3(5.75, .1, .3)); }; };
/** Ao dobrar a distância, um quarto da intensidade: 6 dB a menos. */
const afasta: Lugar = v => { chao(v, -2.72, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016); objeto(v, 'megafone', 1.5, [4.15, -2.2, 0], PI); const y = -1.55, F = frentes(v, 5.4, 3.2, [6.2, y, -.2], ONDA_D, 9), g = objeto(v, 'orelha', .95, [0, -2.05, .1], -.6), T = placar(v, ['1 m: 80 dB', '2 m: 74 dB', '4 m: 68 dB'], .3, '#ffffff', 8); let x = 5.4; v.ponto('m', () => v3(4.15, -1.2, 0)); v.ponto('o', () => v3(x, -1.1, .1)); return t => { po(t); const u = fase(t, 10, .55); x = 5.45 + .8 * trecho(u, .28, .38) + 1.5 * trecho(u, .62, .74) - 2.3 * trecho(u, .94, 1); g.position.x = x; F.forEach((f, i) => { const r = (t * .7 + i * .42) % 3.78; f.set(-1.65, 0, .25 + r, .8 / (1 + r * 1.1)); }); T(x < 5.8 ? 0 : x < 7 ? 1 : 2, v3(6.1, -2.5, .5)); }; };

export const intensidadeSom: Mergulho = {
  id: 'summary-fisica-intensidade-sonora', materia: 'fisica', orgaos: ['megafone', 'folhas-secas', 'busto', 'moto', 'aviao', 'caixa-som', 'orelha'], nome: 'O volume e a conta',
  atos: [
    { trilho: 'O espalhamento', quando: 'A um, dois e três metros', onde: 'Na frente do megafone', titulo: ['A mesma energia.', 'Uma área maior.'], tom: 'ceu', lugar: espalha, dura: 7, planos: plano, retrato: .5,
      texto: 'Intensidade é potência por área: I = P/A, em W/m². A energia que passa num ladrilho a 1 m tem de cobrir quatro a 2 m e nove a 3 m. Nada se perdeu, só se espalhou. Numa fonte que emite para todos os lados, a área é a da esfera: I = P/4πr². O dobro da distância dá um quarto da intensidade.',
      gancho: 'E como o ouvido sente isso?', rotulos: [{ t: 'Um ladrilho', em: 'a', d: 4, nota: 'Toda a energia deste cone passa por aqui.' }, { t: 'Quatro ladrilhos', em: 'b', d: 4, nota: 'É a mesma energia: um quarto para cada um.' }] },
    { trilho: 'O decibel', quando: 'Do sussurro ao avião', onde: 'Numa escala só', titulo: ['Cada dez a mais', 'multiplica por dez.'], tom: 'noite', lugar: escala, dura: 8, planos: plano, retrato: .5,
      texto: 'Do som mais fraco que se ouve ao que dói, a intensidade cresce um trilhão de vezes. O decibel arruma isso contando zeros: β = 10·log(I/I₀), com I₀ = 10⁻¹² W/m². Uma conversa, 60 dB, é um milhão de vezes o limiar. De 60 para 90 são três degraus: mil vezes mais intenso, não uma vez e meia.',
      gancho: 'E duas fontes juntas?', rotulos: [{ t: 'Folhas', em: 'f', d: 4, nota: 'Uns 20 dB: cem vezes o som mais fraco que se ouve.' }, { t: 'Conversa', em: 'c', d: 4, nota: 'Por volta de 60 dB, a um metro de quem fala.' }, { t: 'Moto', em: 'm', d: 4, nota: 'Uns 90 dB. Por horas seguidas, já fere o ouvido.' }, { t: 'Avião', em: 'a', d: 4, nota: 'Na pista, 120 dB: 1 W/m², o limiar da dor.' }],
      previsao: { pergunta: 'Uma caixa dá 60 dB. Duas iguais, juntas, dão…', opcoes: ['120 dB', '63 dB'], certa: 1, porque: 'A intensidade dobra, e 10·log 2 é cerca de 3 dB.' } },
    { trilho: 'A soma', quando: 'Ao ligar mais caixas', onde: 'No mesmo lugar', titulo: ['Dobrou a energia.', 'Subiram três.'], tom: 'bancada', lugar: soma, dura: 9, planos: plano, retrato: .5,
      texto: 'Decibéis não se somam. Quem se soma é a intensidade. Duas caixas iguais: 2I, e 10·log 2 = 3 dB a mais. Dez caixas: 10I, e 10 dB a mais. Cem caixas, 20 dB. Para o caminho de volta, faça I = I₀·10^(β/10). Em prova, a pressa soma 60 com 60 e acha 120, que é um trilhão de vezes o limiar.',
      gancho: 'E se eu me afastar?', rotulos: [{ t: 'Uma caixa', em: 'u', d: 4, nota: 'Um milionésimo de watt por metro quadrado.' }, { t: 'As dez', em: 'd', d: 4, nota: 'Dez vezes a intensidade: um degrau inteiro.' }] },
    { trilho: 'A distância', quando: 'Dando passos para trás', onde: 'De um a quatro metros', titulo: ['Dobrou a distância:', 'seis a menos.'], tom: 'campo', lugar: afasta, dura: 10, planos: plano, retrato: .5,
      texto: 'As duas contas se juntam aqui. Ao dobrar a distância, a intensidade cai a um quarto, e 10·log 4 = 6 dB. De 80 a 1 m, para 74 a 2 m e 68 a 4 m. A dez vezes a distância, um centésimo: 20 dB a menos. No show, afastar-se da caixa protege mais que baixar um pouquinho o volume. Célula ciliada morta não volta.',
      gancho: '', rotulos: [{ t: 'Fonte', em: 'm', d: 4, nota: 'Continua com a mesma potência o tempo todo.' }, { t: 'Ouvido', em: 'o', d: 4, nota: 'Recebe a mesma onda, cada vez mais espalhada.' }],
      previsao: { pergunta: 'A intensidade foi multiplicada por 1 000. O nível subiu…', opcoes: ['30 dB', '1 000 dB'], certa: 0, porque: 'São três zeros: 10·log 1 000 = 30.' } },
  ],
  fecho: 'A intensidade cai com o quadrado da distância. O decibel conta zeros: vezes 10 são mais 10 dB, vezes 2 são mais 3.',
};
