import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3 } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { bosque, chuva, lamina, nuvem3 } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { no3, TA, TB, TC, TD, varetas, type P2 } from '../pecasPlana';
import { camada, celularAceso, frente, sopro } from '../pecasAtual';

const { sin, exp, max } = Math, AGUA = { opaco: .8, contorno: .7, borda: '#d0f2ff', lustro: 1, relevo: .1, luz: .1 }, ciclo = (t: number, T: number, f: number) => (((t - 21) / T + f) % 1 + 1) % 1;

const mesmaChuva: Lugar = v => {
  const y = -2.1, pe = -3; chao(v, pe - .2, '#3a3c48', '#22242e'); const po = poeira(v, 50, '#e4f0ff', .016); camada(v, [3.2, 5.7], [-2.6, .7], '#6a8a3c', { mancha: '#8a6a3c', manchas: .8, relevo: .7 })(x => y + .04 * sin(x * 4), () => pe); camada(v, [6, 8.5], [-2.6, .7], '#5a5c62', { mancha: '#3e4046', manchas: .5, relevo: .15 })(() => y, () => pe);
  const A = bosque(v, 'arvore', 1.9, [[3.8, -1.4, 1, 0], [5, -1.8, .9, 2], [4.5, -.5, .7, 4]], y, {}, .08); [[6.55, -1.3, .1], [7.8, -1.1, -.1]].forEach(([x, z, g]) => { const c = criatura(v, 'casa-simples', 1.35, { em: [x, 0, z], gira: [0, Math.PI + g, 0] }); encosta(c, y); });
  const N = nuvem3(v, [[4.3, .75, -1.2, .6], [5.8, .9, -1.4, .7], [7.3, .75, -1.2, .6]], 18), R = chuva(v, 340, [3.3, 8.4], [-2, .6], .32, () => y), I = sopro(v, 16, '#8fdcff', .24, .045), E = sopro(v, 22, '#8fdcff', .28, .05), L = lamina(v, y + .03, '#58a8d8', { em: [7.25, -.95], tam: [2.5, 3.3], opaco: .55, onda: .01 }); void L;
  v.ponto('infiltra', () => v3(4.3, y - .25, .8)); v.ponto('escoa', () => v3(7.7, y + .1, .8)); v.ponto('chuva', () => v3(5.8, .6, -.4)); N.cheia.value = .9;
  return t => { po(t); A.passo(t); N.passo(t); R.passo(t); I(t, (i, u) => v3(3.45 + (i * .618 % 1) * 2, y - .05 - .75 * u, .78), .09); E(t, (i, u) => v3(6.1 + 2.5 * u, y + .1 - .7 * max(0, u - .93) * 10, -.9 + (i * .37 % 1) * 1.6), .16); };
};

const pico: Lugar = v => {
  chao(v, -3.3, '#2c3c54', '#1a2636'); const po = poeira(v, 70, '#dcecff', .016), K = { em: [3.9, -2.2] as P2, e: .45, X: [0, 10] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), g = (x: number, m: number, a: number, b: number) => x < m ? exp(-(((x - m) / a) ** 2)) : exp(-(((x - m) / b) ** 2)), A = (x: number) => 4.4 * g(x, 2.5, .9, 1.35), B = (x: number) => 2.2 * g(x, 4.9, 1.7, 2.8);
  grafico(v, 110, TC, p, K.X, K.Y, .04)(A); grafico(v, 110, TD, p, K.X, K.Y, .04)(B); letreiros(v, [['água no rio', 4.35, .32, .1], ['horas', 8.1, -2.45, .1]], .2, '#ffffff', {}, 6); const M = pontos(v, 1, TC, .11), N = pontos(v, 1, TD, .11), T = placar(v, ['asfalto: chega logo e alto', 'solo livre: chega aos poucos'], .34, '#ffffff', 12);
  v.ponto('a', () => no3(p(2.5, 4.4), .1)); v.ponto('b', () => no3(p(5.6, 2.15), .1)); return t => { po(t); const x = ciclo(t, 12, .3) * 10; M(0, no3(p(x, A(x)), .1)); N(0, no3(p(x, B(x)), .1)); T(x < 4 ? 0 : 1, v3(5.9, -2.95, .6)); };
};

/** A camada de solo encharca, perde o atrito e desce. O que estava em cima vai junto. */
const morro: Lugar = v => {
  const pe = -3, X = [3.1, 8.6] as const, Z = [-2.4, .6] as const, r = (x: number) => -2.45 + 1.85 * trecho(x, 4.3, 7.9), G = .34; chao(v, pe - .2, '#3c3a34', '#24221e'); const po = poeira(v, 50, '#e8e4dc', .016);
  camada(v, X, Z, '#767c84', { mancha: '#545a62', manchas: .6 })(r, () => pe); const S = camada(v, X, Z, '#9a5a34', { mancha: '#6a3c20', manchas: .8, relevo: .8 }), W = camada(v, X, [.55, .63], '#4aa8e0', AGUA); let d = 0, a = 0;
  const grosso = (x: number) => G - .3 * d * exp(-(((x - 6.5) / .75) ** 2)) + .42 * d * exp(-(((x - 4.5) / .6) ** 2)), topo = (x: number) => r(x) + grosso(x), casa = (x0: number, z: number, k: number) => { const g = criatura(v, 'casa-simples', 1.1, {}), h = encosta(g, 0), y0 = g.position.y; void h; return { g, x0, z, k, y0 }; };
  const C = [casa(6.5, -.5, 1), casa(5, -1.3, .55), casa(8.2, -.9, 0)], A = bosque(v, 'arvore', 1.4, [[7.8, -1.9, 1, 0], [8.35, -1.7, .9, 2]], r(8) + G - .1, {}, .08), R = chuva(v, 300, [3.2, 8.5], [-2, .6], .32, x => topo(x)), N = nuvem3(v, [[4.6, .95, -1.6, .6], [6.4, 1.05, -1.8, .7]], 18); N.cheia.value = .9;
  const T = placar(v, ['a chuva entra no solo', 'o solo encharca e pesa', 'perde atrito e desce'], .32, '#ffffff', 11); v.ponto('solo', () => v3(5.7, topo(5.7) + .05, .65)); v.ponto('agua', () => v3(7.5, r(7.5) + .1, .7)); v.ponto('casa', () => C[0].g.position.clone().add(v3(0, .5, .2)));
  return t => { po(t); A.passo(t); N.passo(t); R.passo(t, 1); const c = ciclo(t, 16, .78); a = trecho(c, .02, .5) * (1 - trecho(c, .95, 1)); d = trecho(c, .58, .76) * (1 - trecho(c, .95, 1)); S(topo, r); W(x => r(x) + grosso(x) * .8 * a, r); C.forEach(({ g, x0, z, k, y0 }) => { const x = x0 - 1.5 * d * k; g.position.set(x, topo(x) + y0 - .04, z); g.rotation.set(0, Math.PI + .2, -.32 * d * k); }); T(c < .34 ? 0 : c < .58 ? 1 : 2, v3(5.7, pe + .12, 1.5)); };
};

const varzea: Lugar = v => {
  const pe = -3.05, X = [3.1, 8.7] as const, Z = [-2.6, .6] as const, s = (x: number) => -1.55 - .9 * exp(-(((x - 4.5) / .55) ** 2)) - .42 * (1 - trecho(x, 6.3, 7.4)) + .1 * (1 - trecho(x, 3.2, 3.9)); chao(v, pe - .2, '#33412c', '#1e281a'); const po = poeira(v, 50, '#e8f4ff', .016); camada(v, X, Z, '#7a8a44', { mancha: '#8a6a3a', manchas: .8, relevo: .6 })(s, () => pe); const W = camada(v, X, [-2.6, .58], '#3f9ad0', AGUA);
  const casas = [[5.7, -.7], [6.35, -1.6], [7.9, -.9]].map(([x, z], i) => { const g = criatura(v, i < 2 ? 'casa-simples' : 'casa-branca', i < 2 ? 1.15 : 1.25, { em: [x, 0, z], gira: [0, i < 2 ? Math.PI + .2 : .2, 0] }); encosta(g, s(x) - .02); return g; }); void casas; const R = chuva(v, 220, [3.2, 8.6], [-2.2, .6], .3, x => s(x)), T = placar(v, ['o rio no nível comum', 'a cheia ocupa a várzea'], .32, '#ffffff', 11); let n = -2.2;
  v.ponto('rio', () => v3(4.5, n + .1, .6)); v.ponto('baixa', () => v3(5.9, s(5.7) + .7, 0)); v.ponto('alta', () => v3(7.9, s(7.9) + .7, 0)); return t => { po(t); const c = ciclo(t, 14, .62), k = trecho(c, .2, .5) * (1 - trecho(c, .86, 1)); n = mistura(-2.3, -1.72, k); R.passo(t, 1 - trecho(c, .75, .85)); W(x => max(n + .015 * sin(x * 4 + t * 1.4), s(x) - .02), x => s(x) - .03); T(k > .5 ? 1 : 0, v3(5.8, pe + .1, 1.5)); };
};

const esponja: Lugar = v => {
  const pe = -3, X = [3.1, 8.7] as const, Z = [-2.6, .6] as const, s = (x: number) => -1.75 - .72 * trecho(x, 4.7, 5.3) * (1 - trecho(x, 7, 7.6)); chao(v, pe - .2, '#2c4034', '#1a2820'); const po = poeira(v, 50, '#e0fff0', .016); camada(v, X, Z, '#5f9440', { mancha: '#8a7a44', manchas: .6, relevo: .6 })(s, () => pe); const W = camada(v, [4.7, 7.6], [-2.6, .58], '#4aaee0', AGUA), A = bosque(v, 'arvore', 1.4, [[4.4, -1.9, 1, 0], [7.9, -2, 1, 1], [8.4, -1.2, .8, 2], [3.5, -2.1, .9, 3]], -1.75, {}, .08), J = bosque(v, 'capim-seco', .8, [[5.5, .2, 1, 0], [5.9, -.5, 1, 1], [6.6, .1, 1, 2], [6.9, -.8, 1, 3], [6.2, -1.2, 1, 4]], -2.5, {}, 0, () => '#9ad05c'), H = criatura(v, 'casa-branca', 1.2, { em: [3.9, 0, -.7], gira: [0, .3, 0] }); encosta(H, -1.75);
  const R = chuva(v, 260, [3.2, 8.6], [-2.2, .6], .3, x => s(x)), I = sopro(v, 14, '#9fe4ff', .2, .04), T = placar(v, ['choveu: o parque segura', 'depois: solta devagar'], .32, '#ffffff', 11); let n = -2.4; v.ponto('parque', () => v3(6.2, n + .1, .6)); v.ponto('solo', () => v3(5.6, -2.7, .7)); v.ponto('casa', () => v3(3.9, -1.1, 0));
  return t => { po(t); A.passo(t); J.passo(t); const c = ciclo(t, 15, .42), k = trecho(c, .05, .42) * (1 - trecho(c, .5, .97)); n = mistura(-2.46, -1.92, k); R.passo(t, 1 - trecho(c, .42, .5)); W(x => max(n + .01 * sin(x * 5 + t), s(x) - .02), x => s(x) - .03); I(t, (i, u) => v3(5.3 + (i * .618 % 1) * 1.8, -2.52 - .38 * u, .66), .1, k); T(c < .46 ? 0 : 1, v3(5.8, pe + .12, 1.5)); };
};

const alerta: Lugar = v => {
  const y = -2.4, X = [4, 5.85, 7.75]; chao(v, y, '#3a3450', '#221e34'); const po = poeira(v, 70, '#ece4ff', .016), C = celularAceso(v, 1.1, [X[0], y + .8, 0], .15), V = criatura(v, 'ambulancia', 1.5, { em: [X[1], 0, 0], gira: [0, .5, 0] }), H = criatura(v, 'casa-branca', 1.5, { em: [X[2], 0, 0], gira: [0, .2, 0] }); encosta(V, y); encosta(H, y); void C;
  const B = varetas(v, 2, TA, .05), L = pontos(v, 3, TD, .13), T = placar(v, ['alerta, rota e abrigo: salva', 'sem abrigo, a corrente quebra'], .34, '#ffffff', 12); letreiros(v, [['alerta', X[0], y + .18, .8], ['rota', X[1], y + .18, .9], ['abrigo', X[2], y + .18, .9]], .25, '#ffffff', {}, 4); const S = pontos(v, 1, TB, .1);
  v.ponto('um', () => v3(X[0], y + 1.4, .1)); v.ponto('dois', () => v3(X[1], y + 1, .1)); v.ponto('tres', () => v3(X[2], y + 1.05, .1));
  return t => { po(t); const { i, u } = passos(t, 12, .7, 2), ok = i === 0; H.visible = ok; B(0, v3(X[0] + .15, y + 1.75, 0), v3(X[1] - .15, y + 1.75, 0)); B(1, v3(X[1] + .15, y + 1.75, 0), ok ? v3(X[2] - .15, y + 1.75, 0) : v3(X[1] + .7, y + 1.5, 0)); X.forEach((x, n) => L(n, v3(x, y + 1.75, 0), n === 2 && !ok ? 0 : 1)); S(0, v3(mistura(X[0], ok ? X[2] : X[1] + .7, u), y + 1.75 - (ok ? 0 : .25 * trecho(u, .75, 1)), .14)); T(i, v3(5.85, -2.19, 2.2)); };
};

export const desastresClima: Mergulho = {
  id: 'atu-desastres-socioclimaticos', materia: 'atualidades', orgaos: ['arvore', 'casa-simples', 'casa-branca', 'capim-seco', 'celular', 'ambulancia'], nome: 'A chuva e a cidade',
  atos: [
    { trilho: 'A mesma chuva', quando: 'Na mesma tarde', onde: 'Em dois quarteirões', titulo: ['Choveu igual.', 'Alagou diferente.'], tom: 'tempestade', lugar: mesmaChuva, dura: 12, planos: frente, retrato: .5,
      texto: 'Cai a mesma chuva nos dois blocos. Na terra com árvores, boa parte da água entra no solo. No asfalto ela não tem por onde entrar: corre toda pela superfície, ao mesmo tempo, para o mesmo bueiro. A chuva é a ameaça. O que a cidade fez com o chão muda o tamanho do estrago.',
      gancho: 'E o que o rio sente?', rotulos: [{ t: 'Infiltra', em: 'infiltra', d: 4, nota: 'A água desce pelos poros e alimenta o lençol.' }, { t: 'Escoa', em: 'escoa', d: 4, nota: 'Sem entrada no chão, corre pela superfície.' }, { t: 'Igual para os dois', em: 'chuva', d: 4, nota: 'A quantidade de chuva é a mesma nos dois lados.' }],
      previsao: { pergunta: 'Em qual bloco o rio vizinho sobe mais rápido?', opcoes: ['No de asfalto', 'No de terra'], certa: 0, porque: 'A água escoa toda de uma vez, em vez de infiltrar.' } },
    { trilho: 'O pico', quando: 'Nas horas seguintes', onde: 'No nível do rio', titulo: ['O asfalto', 'apressa a cheia.'], tom: 'noite', lugar: pico, dura: 12, planos: frente, retrato: .5,
      texto: 'Este gráfico mostra a água que passa no rio depois da chuva. Com solo livre, ela chega espalhada no tempo: uma onda baixa e comprida. Com asfalto, chega quase toda junta: um pico alto, poucas horas depois. É o pico que transborda, e ele ainda deixa menos tempo para avisar.',
      gancho: 'E nos morros?', rotulos: [{ t: 'Com asfalto', em: 'a', d: 4, nota: 'Pico alto e cedo: pouco tempo para reagir.' }, { t: 'Com solo livre', em: 'b', d: 4, nota: 'Pico baixo e tarde: o solo atrasou a água.' }] },
    { trilho: 'A encosta', quando: 'Após dias de chuva', onde: 'Num morro ocupado', titulo: ['O solo bebe', 'até escorregar.'], tom: 'tarde', lugar: morro, dura: 16, planos: frente, retrato: .5,
      texto: 'No morro, a água entra no solo e vai enchendo os poros. A terra fica pesada e perde o atrito que a segurava na rocha. Aí desce, com tudo o que está em cima. Chuva sozinha não explica: contam também a inclinação, os cortes no barranco e a mata que foi retirada.',
      gancho: 'E na beira do rio?', rotulos: [{ t: 'Solo', em: 'solo', d: 4, nota: 'Camada fina de terra apoiada na rocha inclinada.' }, { t: 'Água nos poros', em: 'agua', d: 4, nota: 'Tira o atrito entre a terra e a rocha de baixo.' }, { t: 'A casa', em: 'casa', d: 4, nota: 'Está ali porque o terreno seguro custa caro.' }] },
    { trilho: 'A várzea', quando: 'Na cheia', onde: 'Na margem do rio', titulo: ['O rio volta', 'para o que é dele.'], tom: 'ceu', lugar: varzea, dura: 14, planos: frente, retrato: .5,
      texto: 'Várzea é a faixa plana que o rio ocupa quando enche. Ele sempre fez isso. Quem mora embaixo perde tudo, quem mora no alto só vê a água subir. Morar ali raramente é escolha: muitas famílias não conseguem pagar por um terreno seguro. Explicar o risco não é culpar quem o corre.',
      gancho: 'Dá para segurar a água?', rotulos: [{ t: 'O rio', em: 'rio', d: 4, nota: 'Na cheia ele ocupa a várzea, que é parte dele.' }, { t: 'Casa exposta', em: 'baixa', d: 4, nota: 'Mesma cheia, maior perda: está no caminho dela.' }, { t: 'Casa no alto', em: 'alta', d: 4, nota: 'Fora do alcance desta cheia, no terreno caro.' }] },
    { trilho: 'A esponja', quando: 'Com um parque', onde: 'Numa cidade-esponja', titulo: ['Um parque', 'que pode alagar.'], tom: 'campo', lugar: esponja, dura: 15, planos: frente, retrato: .5,
      texto: 'A cidade-esponja devolve lugar para a água. O parque é mais baixo que a rua: na chuva ele enche, e a casa fica seca. Depois a água vai embora devagar, pelo solo e pelo ralo. Isso não acaba com toda enchente. Precisa do tamanho certo e de manutenção. Chama-se adaptação: reduz o dano.',
      gancho: 'E quando o risco é hoje?', rotulos: [{ t: 'Parque alagável', em: 'parque', d: 4, nota: 'Segura a água da chuva e corta o pico da cheia.' }, { t: 'Solo que absorve', em: 'solo', d: 4, nota: 'Parte da água desce aos poucos para o lençol.' }, { t: 'Casa seca', em: 'casa', d: 4, nota: 'A água ficou no parque, e não na rua da frente.' }] },
    { trilho: 'O alerta', quando: 'Antes da próxima', onde: 'Na corrente da proteção', titulo: ['Avisar', 'não basta.'], tom: 'aurora', lugar: alerta, dura: 12, planos: frente, retrato: .4,
      texto: 'A previsão acertou e o celular tocou. E agora, ir para onde, e como? Alerta, rota e abrigo são elos de uma corrente. Se falta um, o aviso certo não salva ninguém. Por isso prevenir desastre é também casa segura, transporte, drenagem cuidada e um plano feito com os moradores.',
      gancho: '', rotulos: [{ t: 'Alerta', em: 'um', d: 4, nota: 'Chega antes da água, se o risco for medido.' }, { t: 'Rota', em: 'dois', d: 4, nota: 'Caminho e transporte que funcionem sob chuva.' }, { t: 'Abrigo', em: 'tres', d: 4, nota: 'Sem ele, a família volta para a área de risco.' }] },
  ],
  fecho: 'A chuva é a ameaça. O desastre aparece quando ela encontra gente exposta e sem proteção.',
};
