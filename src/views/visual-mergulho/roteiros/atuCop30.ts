import { BoxGeometry } from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { bosque, lamina, novelo } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { colunas } from '../pecasFuncao';
import { TA, TC, TD, varetas } from '../pecasPlana';
import { camada, degraus, frente } from '../pecasAtual';

const { sin, cos, PI, max, floor } = Math, ciclo = (t: number, T: number, f: number) => (((t - 21) / T + f) % 1 + 1) % 1;

const belem: Lugar = v => {
  const y = -2.4; chao(v, y - .1, '#2c4a34', '#1a2e20'); const po = poeira(v, 70, '#fff0d0', .018), C = criatura(v, 'cidade', 17, { em: [7.4, 0, -10], gira: [0, .5, 0] }, { relevo: 0, contorno: .12, lustro: .1 }); encosta(C, y - .1); lamina(v, y + .02, '#8a6a44', { em: [5, .6], tam: [26, 5], opaco: .94, onda: .03 }); const A = bosque(v, 'arvore', 2.6, [[3.6, -4, 1, 0], [5, -4.6, 1.1, 1], [6.3, -4.1, .9, 2], [8.9, -4.2, 1, 4], [2.2, -4.6, 1.1, 5]], y - .05, {}, .08), P = bosque(v, 'butia', 2.5, [[4.3, -2.6, 1, 0], [7.5, -2.9, 1.05, 2], [8.6, -2.5, .9, 3]], y, {}, .04), B = criatura(v, 'canoa', 1.4, {}); encosta(B, y - .04); const b0 = B.position.y, T = placar(v, ['Belém, novembro de 2025'], .34, '#ffffff', 10);
  v.ponto('cidade', () => v3(7, -.4, -5)); v.ponto('mata', () => v3(3.7, y + 1.5, -3.8)); v.ponto('rio', () => v3(5.6, y + .2, .6)); return t => { po(t); A.passo(t); P.passo(t); B.position.set(6.4 + .5 * sin((t - 21) * .15), b0 + .02 * sin(t), .2); B.rotation.set(.02 * sin(t), .15, 0); T(0, v3(5.9, y + .22, 2.3)); };
};

const consenso: Lugar = v => {
  const y = -2.45, N = 12, c = v3(5.9, y + .95, -.2), R = 1.55; chao(v, y, '#2c3c54', '#1a2636'); const po = poeira(v, 80, '#dcecff', .016), E = criatura(v, 'terra', 1.35, { em: [c.x, c.y + .35, c.z] }), A = pontos(v, N, TD, .17), B = pontos(v, 1, TC, .21), L = varetas(v, N, '#ffffff', .014), P = Array.from({ length: N }, (_, i) => { const a = i * 2 * PI / N + .3; return v3(c.x + R * cos(a), y + .5, c.z + R * .8 * sin(a)); }), K = 3, T = placar(v, ['todos aceitam: há acordo', 'um recusa: o texto trava'], .34, '#ffffff', 11); let n = 1;
  v.ponto('pais', () => P[1]); v.ponto('recusa', () => P[K]); v.ponto('terra', () => v3(c.x, c.y + 1.15, c.z)); return t => { po(t); E.rotation.y = t * .15; const { i } = passos(t, 12, .8, 2); n = i; P.forEach((p, k) => { A(k, p, k === K && n ? 0 : 1); L(k, p, v3(c.x, c.y + .1, c.z), n ? (k === K ? 0 : .5) : 1); }); B(0, P[K], n ? 1 : 0); T(i, v3(5.9, y + .17, 2.3)); };
};

const pacote: Lugar = v => {
  const y = -2.5; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), A = pontos(v, 13, TA, .19), T = placar(v, ['13 decisões de dinheiro', 'rota dos fósseis: não entrou'], .34, '#ffffff', 12), W = (i: number) => v3(4 + (i % 5) * .56 + (i >= 10 ? .56 : 0), -.15 - floor(i / 5) * .62, 0), S = varetas(v, 24, '#ffffff', .016); for (let i = 0; i < 24; i++) { const a = i * PI / 12, b = a + PI / 17; S(i, v3(7.75 + .5 * cos(a), -.8 + .5 * sin(a), 0), v3(7.75 + .5 * cos(b), -.8 + .5 * sin(b), 0)); } const Q = criatura(v, 'barris', .85, { em: [7.75, -.8, 0] }, { opaco: .35, denso: true }); void Q;
  v.ponto('treze', () => W(2).add(v3(0, .1, .1))); v.ponto('vazio', () => v3(7.75, -.25, .1)); return t => { po(t); const { i } = passos(t, 12, .8, 2), k = ((t * 1.5) % 13 + 13) % 13; for (let n = 0; n < 13; n++) A(n, W(n), i === 0 ? 1 + .25 * max(0, 1 - Math.abs(k - n)) : .92); T(i, v3(5.9, y + .17, 2)); };
};

const dupla: Lugar = v => {
  const y = -2.2, pe = -3; chao(v, pe - .2, '#33412c', '#1e281a'); const po = poeira(v, 60, '#f0ffe8', .016); camada(v, [3.1, 5.7], [-3, .7], '#6f8a44', { mancha: '#8a7444', manchas: .6, relevo: .5 })(x => y + .03 * sin(x * 4), () => pe); camada(v, [6, 8.7], [-3, .7], '#6f8a44', { mancha: '#8a7444', manchas: .6, relevo: .5 })(x => y - .45 * (1 - trecho(x, 6.9, 7.4)), () => pe); const W = camada(v, [6, 7.35], [-3, .68], '#3f9ad0', { opaco: .8, contorno: .7, borda: '#d0f2ff', lustro: 1, relevo: .1 });
  const E = [[4.9, -1.2, 3.1], [5.3, -2.3, 3.3]].map(([x, z, d]) => { const g = criatura(v, 'eolica', d, { em: [x, 0, z] }); encosta(g, y); return g; }), F = criatura(v, 'chamines', 1.9, { em: [3.9, 0, -1.3], gira: [0, .35, 0] }, { relevo: .1, contorno: .25 }), h = encosta(F, y), N = novelo(v, [[3.9, y + h, -1.3]], 12, '#8a847c', { sobe: 1, incha: .22, vento: .4, denso: .3 }); void E; const M = v.malha(new BoxGeometry(.16, .62, 3.5), { cor: '#c8c0b0', relevo: .3, contorno: .4, borda: '#ffffff' }, { em: [7.42, y + .2, -1.15] }); void M; const H = criatura(v, 'casa-branca', 1.15, { em: [8.05, 0, -.7], gira: [0, .1, 0] }); encosta(H, y);
  letreiros(v, [['mitigação', 4.4, pe + .34, .78], ['adaptação', 7.35, pe + .34, .78]], .26, '#ffffff', {}, 5); v.ponto('chamine', () => v3(3.9, y + h + .2, -1.2)); v.ponto('vento', () => v3(5, y + 1.9, -1.1)); v.ponto('muro', () => v3(7.42, y + .55, .4)); return t => { po(t); N.passo(t, .55 + .35 * cos((t - 21) * .3 + PI)); W(x => y - .12 + .1 * sin((t - 21) * .4) + .015 * sin(x * 5 + t * 1.5), x => y - .47); };
};

const escada: Lugar = v => {
  const y = -2.4; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), D = degraus(v, 4, 4.15, y, .98, .5), B = pontos(v, 1, TC, .2), T = placar(v, ['1. anúncio', '2. decisão negociada', '3. dinheiro na conta', '4. obra pronta'], .35, '#ffffff', 11); letreiros(v, ['1', '2', '3', '4'].map((s, i) => [s, 4.15 + i * .98, y + .24, .52] as [string, number, number, number]), .3, '#14202c', {}, 2);
  v.ponto('a', () => v3(4.15, y + .55, .3)); v.ponto('b', () => v3(5.13, y + 1.05, .3)); v.ponto('d', () => v3(7.1, y + 2.05, .3)); return t => { po(t); const { i } = passos(t, 20, .2, 4); D(i); B(0, v3(4.15 + i * .98, y + (i + 1) * .5 + .22 + .04 * sin(t * 2), 0)); T(i, v3(5.8, y + .18, 2)); };
};

const matriz: Lugar = v => {
  const y = -2.4; chao(v, y, '#4a3f30', '#2c251b'); const po = poeira(v, 80, '#fff0d0', .016), E = colunas(v, 1, TD, 1.05), F = colunas(v, 1, '#7a7468', 1.05), G = colunas(v, 1, TD, 1.05), H = colunas(v, 1, '#7a7468', 1.05), J = colunas(v, 1, TC, 1.05), L = varetas(v, 2, '#ffffff', .016), T = placar(v, ['só eletricidade: ficou limpa', 'toda a energia: falta muito'], .34, '#ffffff', 12), C = criatura(v, 'carro', 1, { em: [8.35, 0, .2], gira: [0, -PI / 2.6, 0] }); encosta(C, y);
  letreiros(v, [['elétrica', 4.5, y + .2, .58], ['energética', 7, y + 1.05, .58]], .19, '#14202c', {}, 5); v.ponto('el', () => v3(4.5, y + .95, .2)); v.ponto('tudo', () => v3(7, y + 2.15, .1)); v.ponto('carro', () => v3(8.35, y + .45, .3)); return t => { po(t); const c = ciclo(t, 13, .6), k = trecho(c, .05, .5) * (1 - trecho(c, .94, 1)), h = .8, a = h * mistura(.35, .9, k); E(0, 4.5, y, a); F(0, 4.5, y + a, h - a); G(0, 7, y, a); H(0, 7, y + a, h - a); J(0, 7, y + h, 1.15); L(0, v3(5.05, y + .01, .54), v3(6.46, y + .01, .54)); L(1, v3(5.05, y + h, .54), v3(6.46, y + h, .54)); T(passos(t, 13, .8, 2).i, v3(5.9, y + .17, 2.1)); };
};

export const cop30: Mergulho = {
  id: 'atu-cop30-belem', materia: 'atualidades', orgaos: ['cidade', 'arvore', 'butia', 'canoa', 'terra', 'barris', 'eolica', 'chamines', 'casa-branca', 'carro'], nome: 'O clima negociado na Amazônia',
  atos: [
    { trilho: 'Belém', quando: 'De 10 a 22/11/2025', onde: 'Na beira da floresta', titulo: ['O mundo negociou', 'dentro da Amazônia.'], tom: 'tarde', lugar: belem, dura: 12, planos: frente, retrato: .5,
      texto: 'Em novembro de 2025, Belém recebeu a COP30, a conferência do clima da ONU. Foi dez anos depois do Acordo de Paris, e dentro da região amazônica. O cenário faz parte do assunto: floresta, rio, povos indígenas e uma cidade com problemas de saneamento e moradia, tudo no mesmo quadro.',
      gancho: 'Como tantos países decidem?', rotulos: [{ t: 'A cidade', em: 'cidade', d: 5, nota: 'Belém do Pará: metrópole amazônica e desigual.' }, { t: 'A floresta', em: 'mata', d: 4, nota: 'Guarda carbono e abriga povos e espécies.' }, { t: 'O rio', em: 'rio', d: 4, nota: 'Transporte, comida e clima da região dependem dele.' }] },
    { trilho: 'O consenso', quando: 'Na sala de negociação', onde: 'Em volta do planeta', titulo: ['Basta um', 'para travar.'], tom: 'noite', lugar: consenso, dura: 12, planos: frente, retrato: .4,
      texto: 'Numa COP não vence a maioria: o texto sai por consenso. Se um país se opõe de verdade, aquele trecho não passa. E os interesses são opostos: quem já sofre com o clima pede dinheiro e proteção, quem vende petróleo resiste a prazos. Por isso o texto final costuma ser mais fraco que os discursos.',
      gancho: 'E o que saiu dali?', rotulos: [{ t: 'Um país', em: 'pais', d: 4, nota: 'Cada um chega com interesses e dívidas próprias.' }, { t: 'Quem se opõe', em: 'recusa', d: 4, nota: 'Uma objeção firme já impede que se adote o texto.' }, { t: 'O clima', em: 'terra', d: 4, nota: 'É um só para todos: daí a necessidade de acordo.' }] },
    { trilho: 'O pacote', quando: 'No último dia', onde: 'No texto aprovado', titulo: ['Treze decisões.', 'E uma ausência.'], tom: 'bancada', lugar: pacote, dura: 12, planos: frente, retrato: .5,
      texto: 'O Pacote Político de Belém foi aprovado. A ONU registra 13 decisões sobre financiamento. Mas o texto não trouxe uma rota formal para abandonar os combustíveis fósseis. Isso é fato. Dizer que foi um fracasso ou um sucesso já é avaliação. Na prova, escreva as duas coisas separadas.',
      gancho: 'Cortar ou se proteger?', rotulos: [{ t: 'O que entrou', em: 'treze', d: 4, nota: 'Fato: está no documento, e dá para conferir.' }, { t: 'O que faltou', em: 'vazio', d: 4, nota: 'Em 2026 a presidência prometeu um roteiro próprio.' }],
      previsao: { pergunta: '“A COP30 ficou aquém do necessário.” Essa frase é…', opcoes: ['Um fato do texto', 'Uma avaliação'], certa: 1, porque: 'Ela julga o resultado. O fato seria: não há rota fóssil no texto.' } },
    { trilho: 'Duas frentes', quando: 'Ao agir', onde: 'Em dois terrenos', titulo: ['Cortar a causa,', 'aguentar o efeito.'], tom: 'campo', lugar: dupla, dura: 12, planos: frente, retrato: .5,
      texto: 'Mitigação ataca a causa: menos chaminé, mais energia de baixa emissão. Adaptação lida com o efeito que já chegou: muro contra a cheia, casa segura, alerta. Uma não troca a outra. Sem mitigação, o muro terá de subir sempre. Sem adaptação, quem já está exposto paga a conta sozinho.',
      gancho: 'Anunciar é fazer?', rotulos: [{ t: 'Menos emissão', em: 'chamine', d: 4, nota: 'Mitigação: reduz o gás que aquece o planeta.' }, { t: 'Outra fonte', em: 'vento', d: 4, nota: 'Emite pouco, mas também tem impacto no lugar.' }, { t: 'Proteção', em: 'muro', d: 4, nota: 'Adaptação: diminui o dano do que já mudou.' }] },
    { trilho: 'Do papel à obra', quando: 'Nos anos seguintes', onde: 'Numa escada', titulo: ['Anúncio', 'não é entrega.'], tom: 'aurora', lugar: escada, dura: 20, planos: frente, retrato: .5,
      texto: 'Um governo anuncia. Depois os países negociam uma decisão. Depois o dinheiro precisa aparecer. Só então a obra sai do papel. São quatro degraus, e a notícia sobre um não comprova os outros. Para cobrar daqui a alguns anos, pergunte: quanto foi pago, a quem, e o que mudou ali?',
      gancho: 'E a energia limpa?', rotulos: [{ t: 'Anúncio', em: 'a', d: 4, nota: 'Promessa política: ainda não obriga ninguém.' }, { t: 'Decisão', em: 'b', d: 4, nota: 'Texto aprovado por consenso entre os países.' }, { t: 'Execução', em: 'd', d: 4, nota: 'O único degrau que muda a vida de alguém.' }] },
    { trilho: 'As matrizes', quando: 'Ao ler o gráfico', onde: 'Em duas colunas', titulo: ['A luz é limpa.', 'O tanque, não.'], tom: 'ceu', lugar: matriz, dura: 13, planos: frente, retrato: .4,
      texto: 'Um país troca suas usinas por sol e vento, e a matriz elétrica fica limpa. Ótimo. Mas a eletricidade é só uma parte da energia. Carro, caminhão, navio e forno de indústria seguem queimando petróleo e gás. A matriz energética inclui tudo isso. Limpar a tomada não é limpar a economia.',
      gancho: '', rotulos: [{ t: 'Só a tomada', em: 'el', d: 4, nota: 'Matriz elétrica: de onde vem a eletricidade.' }, { t: 'Tudo junto', em: 'tudo', d: 4, nota: 'Matriz energética: luz, transporte, calor, indústria.' }, { t: 'O transporte', em: 'carro', d: 4, nota: 'Segue no petróleo: o bloco de cima não mudou.' }] },
  ],
  fecho: 'Separe o fato, a avaliação e a promessa. Cada um pede uma prova diferente.',
};
