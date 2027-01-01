import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { termometro } from '../pecasQuimica';
import { placar, vetor } from '../pecasMecanica';
import { CALOR, colunas, corrente } from '../pecasTrabalho';
import { cilindro, diagrama, FRIO, fogareiro, INTERNA, QUENTE, TRABALHO, trecho } from '../pecasGas';

const { sin, cos, PI } = Math, Y = -2.7;
type Par = readonly [number, number];
const gira = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;

/** 500 J entram; 200 J saem empurrando o êmbolo; 300 J ficam na agitação. */
const contas: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 4.4, y0 = Y + .1, C = cilindro(v, .72, 1.9, [X, y0, 0], { n: 54, haste: .45 }), f = fogareiro(v, .72, [X, Y - .35, 0], .38), K = colunas(v, [CALOR, TRABALHO, INTERNA], [6.05, Y + .22, .1], 1.95, .82, .5), P = [CALOR, TRABALHO, INTERNA].map((c, i) => placar(v, [['0', '250', '500'], ['0', '100', '200'], ['0', '150', '300']][i], .27, c, 2)); v.ponto('q', () => K.topo(0).add(v3(0, .25, 0))); v.ponto('t', () => K.topo(1).add(v3(0, .25, 0))); v.ponto('u', () => K.topo(2).add(v3(0, .25, 0)));
  return t => { po(t); const s = gira(t, 10, .6), u = trecho(s, .05, .6) - trecho(s, .9, 1); C.poe(t, .75 + .75 * u, .2 + .6 * u); f(s > .03 && s < .62 ? 1 : 0); [.96, .384, .576].forEach((h, i) => { K.poe(i, h * u); P[i](Math.round(u * 2), v3(6.05 + i * .82, Y - .02, .35)); }); };
};
/** O sinal conta para que lado a energia atravessa a fronteira. */
const sinais: Lugar = v => {
  chao(v, Y - .4, '#3a4658', '#242e3e'); const po = poeira(v, 120, '#cfe0ff', .018), X = [4.55, 7.05], y0 = Y + .15, C = X.map(x => cilindro(v, .72, 1.75, [x, y0, 0], { n: 46, haste: .4 })), W = X.map(() => vetor(v, TRABALHO, .06)), Q = X.map((x, i) => corrente(v, 22, i ? FRIO : CALOR, u => v3(x - 1.3 + (i ? 1 - u : u) * .75, y0 + .35 + .05 * sin(u * 9), .5), .05, .16)); letreiros(v, [['Q > 0', X[0] - .95, y0 - .28, .6], ['Q < 0', X[1] - .95, y0 - .28, .6]], .23, '#ffffff', {}, 5); v.ponto('a', () => C[0].topo().add(v3(.15, .75, .1))); v.ponto('b', () => C[1].topo().add(v3(.15, .75, .1))); v.ponto('q', () => v3(X[0] - 1.05, y0 + .55, .6));
  return t => { po(t); const u = trecho(gira(t, 9, .15), .05, .7), h = [.65 + .65 * u, 1.3 - .65 * u]; C.forEach((c, i) => { c.poe(t, h[i], i ? .75 - .4 * u : .35 + .4 * u); W[i](v3(X[i] + .42, y0 + h[i] + (i ? .78 : .2), .1), v3(0, i ? -.55 : .55, 0)); Q[i](t * .3, 1); }); };
};
/** Volume e pressão mudam. Se a temperatura não muda, a energia interna também não. */
const interna: Lugar = v => {
  chao(v, Y - .2, '#5a4433', '#3a2a1e'); const po = poeira(v, 110, '#ffe4c0', .018), X = 5.0, y0 = Y + .15, C = cilindro(v, .95, 2.0, [X, y0, 0], { n: 64, haste: .3 }), T = termometro(v, 1.9, { em: [6.45, Y + .2, .2] }), P = placar(v, ['ΔU = 0'], .42, INTERNA, 6), q = corrente(v, 20, CALOR, u => v3(X - 1.75 + .75 * u, y0 + .4 + .05 * sin(u * 9), .5), .05, .16), w = vetor(v, TRABALHO, .06); let h = 1; v.ponto('g', () => v3(X, y0 + h * .55, .95)); v.ponto('t', () => v3(6.5, Y + .2 + T.y(.55), .3)); v.ponto('w', () => v3(X + .5, y0 + h + .75, .2)); return t => { po(t); const s = gira(t, 11, .5), u = trecho(s, .05, .7) - trecho(s, .85, 1); h = .7 + .8 * u; C.poe(t, h, .55); T.marca(.55); q(t * .3, s < .72 ? 1 : 0); w(v3(X + .5, y0 + h + .2, .2), v3(0, .5, 0)); P(0, v3(7.55, Y + 1.1, .2)); };
};
/** Compressão rápida: sem tempo de perder calor, o trabalho vira temperatura. */
const bomba: Lugar = v => {
  chao(v, Y - .2, '#4a6a4a', '#2c4230'); const po = poeira(v, 110, '#eaffdc', .018), G = v.grupoVazio({ em: [4.55, Y - .16, 0], gira: [0, .35, 0] }), M = malhasDoOrgao('bomba-de-ar', 2.75), cx = new THREE.Box3(); M.forEach(m => { m.g.computeBoundingBox(); cx.union(m.g.boundingBox!); }); const pe = cx.min.y, TOM: Record<string, string> = { Grip: '#23262c', Moulded_nylon: '#2f343c', Graphite: '#3c424c', Satin_alloy: '#c4ccd6', Nickel: '#d8dee6', Enamel: '#d8443a', Chrome: '#eef2f6', Hose: '#20242a', Index: '#ffd24a', Limit: '#ff6a4a' }; M.forEach(({ g, m }) => { v.malha(g.translate(0, -pe, 0), { cor: TOM[m.name] ?? '#8a929c', relevo: .02, grao: 6, contorno: .35, borda: '#ffffff', lustro: 1.1, lado: THREE.DoubleSide }, { pai: G }); });
  const X = 7.0, y0 = Y + .15, C = cilindro(v, .5, 1.95, [X, y0, 0], { n: 40, haste: .55 }), w = vetor(v, TRABALHO, .065), T = termometro(v, 1.6, { em: [X + 1.0, Y + .2, .1] }); let h = 1; v.ponto('b', () => v3(4.45, Y + 1.35, .4)); v.ponto('w', () => v3(X + .05, y0 + h + 1.15, .2)); v.ponto('t', () => v3(X, y0 + h * .4, .5)); return t => { po(t); const s = gira(t, 5, .22), u = trecho(s, .05, .3) - trecho(s, .55, .95); h = 1.6 - 1.1 * u; C.poe(t, h, .2 + .75 * u); T.marca(.25 + .55 * u); w(v3(X, y0 + h + 1.25, .1), v3(0, -.5, 0)); };
};
/** Volta ao começo, volta a energia interna: o que sobra de calor saiu como trabalho. */
const ciclo: Lugar = v => {
  chao(v, Y - .3, '#3a4658', '#242e3e'); const po = poeira(v, 130, '#cfe0ff', .018), D = diagrama(v, [4.15, Y + .3, 0], 2.35, 2.05), N = 72, em = (s: number): Par => { const a = PI - s * PI * 2; return [.55 + .33 * cos(a) - .1 * sin(a), .55 + .33 * sin(a)]; }; for (let k = 0; k < 6; k++) D.linha(u => em((k + u) / 6), k < 3 ? QUENTE : FRIO, .026); const dentro = new THREE.Shape(Array.from({ length: N }, (_, i) => { const p = D.p(...em(i / N)); return new THREE.Vector2(p.x, p.y); })); v.malha(new THREE.ShapeGeometry(dentro), { cor: TRABALHO, opaco: .45, luz: .5, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { em: [0, 0, -.02], ordem: 3 }); const K = colunas(v, [INTERNA], [7.75, Y + .25, .1], 1.7, .8, .5), P = placar(v, ['ΔU = 0', 'ΔU ≠ 0'], .3, INTERNA, 6); let s = 0; v.ponto('i', () => D.p(...em(0)).add(v3(0, 0, .1))); v.ponto('a', () => D.p(.55, .58, .05)); v.ponto('u', () => K.topo(0)); return t => { po(t); s = gira(t, 12, .22); const [V, p] = em(s); D.ponto(V, p); K.poe(0, .14 + 1.5 * V * p); P(s < .03 || s > .97 ? 0 : 1, v3(7.75, Y - .08, .4)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const primeiraLei: Mergulho = {
  id: 'summary-fisica-primeira-lei-da-termodinamica', materia: 'fisica', orgaos: ['bomba-de-ar', 'termometro'], nome: 'A contabilidade do gás',
  atos: [
    { trilho: 'A conta', quando: 'Enquanto o fogo aquece', onde: 'Num gás com êmbolo', titulo: ['Entram 500.', 'Ficam 300.'], tom: 'bancada', lugar: contas, dura: 10,
      texto: 'O gás recebe 500 J de calor. Ele se expande e gasta 200 J empurrando o êmbolo. Os 300 J restantes ficam nele, como agitação das moléculas: é a variação da energia interna. A primeira lei é só isso: ΔU = Q − τ. Nada se perde, e tudo o que entrou tem destino.',
      gancho: 'E se a energia for para o outro lado?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Q = 500 J', em: 'q', d: 4, nota: 'O calor que atravessou a parede do cilindro.' }, { t: 'τ = 200 J', em: 't', d: 4, nota: 'O trabalho que o gás fez ao empurrar o êmbolo.' }, { t: 'ΔU = 300 J', em: 'u', d: 4, nota: 'O que ficou. O gás termina mais quente do que começou.' }] },
    { trilho: 'Os sinais', quando: 'Na ida e na volta', onde: 'Em dois cilindros', titulo: ['Entrou calor: mais.', 'Fez força: menos.'], tom: 'noite', lugar: sinais, dura: 9,
      texto: 'Calor que o gás recebe é positivo; calor que ele cede é negativo. Trabalho que o gás faz, expandindo, é positivo; quando é comprimido, é negativo. Como a fórmula subtrai τ, comprimir soma energia ao gás: menos com menos dá mais. Escolha essa convenção e fique nela até o fim da conta.',
      gancho: 'De que depende a energia interna?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Expande: τ > 0', em: 'a', d: 4, nota: 'O gás empurra o êmbolo e gasta energia nisso.' }, { t: 'Comprime: τ < 0', em: 'b', d: 4, nota: 'O ambiente empurra, e a energia entra no gás.' }, { t: 'Recebe calor', em: 'q', d: 4, nota: 'A energia passa do ambiente mais quente para o gás.' }],
      previsao: { pergunta: 'Um gás ideal dobra de volume sem mudar de temperatura. A energia interna dele…', opcoes: ['aumenta', 'não muda'], certa: 1, porque: 'No gás ideal, ela só depende da temperatura.' } },
    { trilho: 'Só a temperatura', quando: 'Com o termômetro parado', onde: 'No gás ideal', titulo: ['Mudou o volume.', 'Não mudou a energia.'], tom: 'torax', lugar: interna, dura: 11,
      texto: 'No gás ideal, as moléculas não se atraem. Toda a energia interna está no movimento, e o movimento é a temperatura. Se T não muda, ΔU é zero, mesmo com volume e pressão mudando. Aqui, cada joule de calor que entra sai como trabalho: Q = τ. O gás só repassa.',
      gancho: 'Dá para esquentar sem fogo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Mesma agitação', em: 'g', d: 4, nota: 'Mais espaçadas, porém com a mesma velocidade média.' }, { t: 'T constante', em: 't', d: 4, nota: 'É o único aviso de que você precisa para escrever ΔU = 0.' }, { t: 'Q vira τ', em: 'w', d: 4, nota: 'O calor que entrou saiu empurrando o êmbolo.' }] },
    { trilho: 'A bomba', quando: 'Ao encher o pneu', onde: 'Dentro da bomba', titulo: ['Ninguém acendeu fogo.', 'Esquentou.'], tom: 'campo', lugar: bomba, dura: 10,
      texto: 'Encha um pneu depressa e toque a bomba: ela esquenta. O braço comprime o ar e entrega trabalho a ele. É tão rápido que quase não dá tempo de sair calor: Q ≈ 0. Então ΔU = −τ e, como τ é negativo, a energia interna sobe. Calor não é a única forma de esquentar um gás.',
      gancho: 'E se tudo voltar ao começo?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Bomba', em: 'b', d: 4, nota: 'À direita, o que acontece com o ar dentro dela.' }, { t: 'Trabalho entrando', em: 'w', d: 4, nota: 'A força do braço, vezes o quanto o êmbolo desceu.' }, { t: 'Ar mais quente', em: 't', d: 4, nota: 'As moléculas rebatem no êmbolo que avança e ganham velocidade.' }],
      previsao: { pergunta: 'Num ciclo completo, a variação da energia interna é…', opcoes: ['zero', 'igual ao calor recebido'], certa: 0, porque: 'O gás volta à temperatura em que começou.' } },
    { trilho: 'O ciclo', quando: 'Depois de uma volta', onde: 'No diagrama p–V', titulo: ['Voltou ao começo.', 'Sobrou trabalho.'], tom: 'aurora', lugar: ciclo, dura: 12,
      texto: 'Ao fechar a volta, a temperatura é a mesma do início, e ΔU = 0. Então o calor líquido é igual ao trabalho líquido: a área de dentro. No sentido horário, o gás entrega trabalho, e é assim que todo motor funciona.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Início e fim', em: 'i', d: 4, nota: 'O mesmo ponto: mesma pressão, volume e temperatura.' }, { t: 'Trabalho', em: 'a', d: 4, nota: 'A área cercada pelo caminho, medida em joules.' }, { t: 'Energia interna', em: 'u', d: 4, nota: 'Sobe e desce no caminho, mas termina onde começou.' }] },
  ],
  fecho: 'O que entrou de calor, menos o que saiu como trabalho, ficou no gás. ΔU = Q − τ.',
};
