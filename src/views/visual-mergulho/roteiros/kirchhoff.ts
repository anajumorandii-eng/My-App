import type { Lugar, Mergulho } from '../tipos';
import type * as THREE from 'three';
import { v3, type Vivo } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar, vetor } from '../pecasMecanica';
import { pilhaPalito } from '../pecasEletro';
import { corrente } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { CORRENTE, laco, mesa, relevoDoLaco, resistor, retangulo } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { PI, sin, min } = Math, Y = -2.6, y = Y + .1, AZUL = '#58b4dc', AREIA = '#d8b07a', X = [4.05, 5.85, 7.65] as const, Z = [-1.2, 1.05] as const, MEIO = '#8df0a0', DIR = '#ff9ad0';
/** Duas baterias e três ramos: 3 A chegam ao nó, 2 A descem pelo meio, 1 A segue. */
function tresRamos(v: Vivo) {
  const F = [laco(v, retangulo(X[0], X[1], Z[0], Z[1], y), { n: 27 }), laco(v, retangulo(X[0], X[2], Z[0], Z[1], y), { n: 20 })], q = .75; [X[0], X[2]].forEach(x => pilhaPalito(v, 1.0, { em: [x, y + .13, .4], gira: [PI / 2, 0, 0] })); const R = [AZUL, '#7ac88a', AREIA].map((c, i) => resistor(v, q, { em: [X[i], y + .02, i === 1 ? -.1 : -.65], gira: [0, PI / 2, 0] }, c)), T = ['14 V', '6 V', '2 Ω', '4 Ω', '2 Ω'], N = T.map((_, i) => placar(v, T, .23, i < 2 ? CORRENTE : '#ffffff', 4)), L = [v3(X[0] - .5, y, .45), v3(X[2] + .45, y, .45), v3(X[0] - .5, y, -.6), v3(X[1] + .47, y, -.05), v3(X[2] + .45, y, -.6)];
  [Z[0], Z[1]].forEach(z => v.malha(bola(.11, 24), { cor: '#ffffff', luz: .8, contorno: .6, borda: CORRENTE, relevo: 0 }, { em: [X[1], y, z], ordem: 9 })); return { F, no: v3(X[1], y, Z[1]), anda: (t: number) => { F[0].anda(t * .05); F[1].anda(t * .05 * 7.65 / 11.7); R[0].esquenta(.5); R[1].esquenta(.45); R[2].esquenta(.08); L.forEach((p, i) => N[i](i, p)); } };
}
/** Um entroncamento visto de perto: chegam três, saem dois e um. */
const no: Lugar = v => {
  chao(v, Y - .3, '#2a3a54', '#182338'); const po = poeira(v, 110, '#d4e4ff', .018), C = v3(5.85, -1.15, 0), P = [v3(3.7, C.y, 0), v3(7.5, C.y + 1.0, 0), v3(7.5, C.y - 1.0, 0)], cano = (a: THREE.Vector3, b: THREE.Vector3, r: number) => { const m = v.fibras(1, { cor: '#e8955a', opaco: .24, contorno: 1.3, borda: '#ffe0c0', lustro: 1.4, relevo: 0 }, r, 40); m.por(0, a, b, 0); m.pronto(); }; cano(P[0], C, .2); cano(C, P[1], .16); cano(C, P[2], .16); v.malha(bola(.34, 40), { cor: '#ffe8c8', opaco: .3, contorno: 1.4, borda: '#ffffff', lustro: 1.4, relevo: 0 }, { em: C.toArray(), ordem: 8 });
  const rota = (fim: THREE.Vector3) => (u: number) => u < .55 ? P[0].clone().lerp(C, u / .55) : C.clone().lerp(fim, (u - .55) / .45), A = corrente(v, 24, MEIO, rota(P[1]), .058, .07), B = corrente(v, 12, DIR, rota(P[2]), .058, .07), T = ['3 A', '2 A', '1 A'].map((_, i) => placar(v, ['3 A', '2 A', '1 A'], .36, [CORRENTE, MEIO, DIR][i], 4)); v.ponto('e', () => v3(4.6, C.y + .2, 0)); v.ponto('n', () => C.clone().add(v3(0, .34, 0))); v.ponto('s', () => v3(6.9, C.y - .5, .1)); return t => { po(t); A(t * .13, 1); B(t * .13, 1); T[0](0, v3(4.4, C.y - .5, .1)); T[1](1, P[1].clone().add(v3(.42, 0, .1))); T[2](2, P[2].clone().add(v3(.42, 0, .1))); };
};
/** A volta pela malha da esquerda: sobe 14, desce 8, desce 6. */
const malha: Lugar = v => { chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), c = tresRamos(v), L = c.F[0], u = (x: number, z: number) => L.onde(v3(x, y, z)), R = relevoDoLaco(v, L.em, [[u(X[0], .4), 14], [u(X[0], -.65), -6], [u(X[1], -.1), -8]], .115, .085), b = v.malha(bola(.1, 24), { cor: '#ffffff', luz: .9, contorno: .8, borda: CORRENTE, relevo: 0 }, { ordem: 12 }); v.ponto('f', () => R.alto(u(X[0], .75))); v.ponto('m', () => R.alto(u(X[1], .05))); v.ponto('r', () => R.alto(u(X[0], -.9)).add(v3(.55, -.35, 0))); return t => { po(t); c.anda(t); b.position.copy(R.alto(fase(t, 11, .3))); }; };
/** Setas escolhidas no chute, uma por ramo, e uma equação por passo. */
const metodo: Lugar = v => {
  chao(v, Y - .06, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), c = tresRamos(v), S = [CORRENTE, DIR, MEIO].map(cor => vetor(v, cor, .045)), E = ['i₁ + i₂ = i₃', '14 = 2·i₁ + 4·i₃', '6 = 2·i₂ + 4·i₃'], T = E.map((_, i) => placar(v, E, .29, ['#ffffff', CORRENTE, DIR][i], 14)); v.ponto('a', () => v3(4.95, y + .3, Z[1])); v.ponto('b', () => v3(6.75, y + .3, Z[1])); v.ponto('c', () => v3(X[1], y + .3, .55)); return t => { po(t); c.anda(t); const s = fase(t, 10, .8); S[0](v3(4.65, y + .28, Z[1]), v3(.65, 0, 0)); S[1](v3(7.05, y + .28, Z[1]), v3(-.65, 0, 0)); S[2](v3(X[1], y + .28, .85), v3(0, 0, -.6)); E.forEach((_, i) => T[i](i, v3(5.85, y + 2.05 - .4 * i, Z[0]), min(1, .001 + trecho(s, .08 + .2 * i, .2 + .2 * i)))); };
};
/** O sinal negativo só avisa que a seta foi desenhada ao contrário. */
const sinal: Lugar = v => {
  chao(v, Y - .06, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), c = tresRamos(v), S = vetor(v, DIR, .055), T = placar(v, ['i₂ = −1 A', 'de fato: 1 A para cá'], .36, DIR, 17); v.ponto('s', () => v3(6.75, y + .32, Z[1])); v.ponto('p', () => v3(X[2], y + .3, .4)); v.ponto('n', () => c.no.clone().add(v3(0, .1, 0))); return t => { po(t); c.anda(t); const s = fase(t, 8, .7), k = trecho(s, .42, .54) - trecho(s, .93, 1), g = PI * k; S(v3(6.75 + .4 * Math.cos(g), y + .3, Z[1] + .4 * sin(g)), v3(-.8 * Math.cos(g), 0, -.8 * sin(g))); T(k > .5 ? 1 : 0, v3(5.85, y + 1.35, Z[0])); };
};

const plano = mesa(38, 9.5);
export const kirchhoff: Mergulho = {
  id: 'summary-fisica-eletrodinamica-as-leis-de-kirchhoff', materia: 'fisica', orgaos: ['pilha', 'eletronica'], nome: 'Nada some no caminho',
  atos: [
    { trilho: 'O nó', quando: 'Na bifurcação', onde: 'Onde três fios se encontram', titulo: ['Chegam três.', 'Saem dois e um.'], tom: 'noite', lugar: no, dura: 9,
      texto: 'Nó é o ponto onde três ou mais fios se encontram. A corrente se divide ali, mas a carga não se acumula nem desaparece: a soma do que entra é igual à soma do que sai. Se chegam 3 A e 2 A seguem por um ramo, pelo outro só pode sair 1 A. É a primeira lei de Kirchhoff, a conservação da carga.',
      gancho: 'E quanto à energia?', planos: vista(15, 12, 10.2, [5.5, -1.1, 0]), retrato: .5,
      rotulos: [{ t: 'Entram 3 A', em: 'e', d: 4, nota: 'São 3 C por segundo chegando à bifurcação.' }, { t: 'Nó', em: 'n', d: 4, nota: 'Não guarda carga: o que chega sai no mesmo instante.' }, { t: 'Sai 1 A', em: 's', d: 4, nota: 'O ramo de menor corrente completa a soma: 3 = 2 + 1.' }],
      previsao: { pergunta: 'Numa volta fechada por uma malha, a soma das tensões dá…', opcoes: ['zero', 'a maior das fontes'], certa: 0, porque: 'A carga volta ao ponto de partida, com a mesma energia.' } },
    { trilho: 'A malha', quando: 'Dando uma volta', onde: 'No laço da esquerda', titulo: ['Quatorze para cima.', 'Quatorze para baixo.'], tom: 'campo', lugar: malha, dura: 11,
      texto: 'Malha é qualquer volta fechada. Percorra uma delas somando os ganhos e as quedas: +14 V na bateria, −8 V no resistor do meio, −6 V no da esquerda. Total: zero. É a segunda lei, a conservação da energia. Cada resistor usa a corrente do seu próprio ramo: 4 Ω × 2 A no meio, 2 Ω × 3 A na esquerda.',
      gancho: 'E se eu não souber as correntes?', planos: mesa(30, 9.5), retrato: .5,
      rotulos: [{ t: 'Sobe 14 V', em: 'f', d: 4, nota: 'Do polo negativo ao positivo, o potencial aumenta.' }, { t: 'Cai 8 V', em: 'm', d: 4, nota: 'No ramo do meio passam 2 A por 4 Ω: queda de 8 V.' }, { t: 'Cai 6 V', em: 'r', d: 4, nota: 'No ramo da esquerda passam 3 A por 2 Ω: 6 V.' }] },
    { trilho: 'O método', quando: 'Antes de calcular', onde: 'Com três correntes desconhecidas', titulo: ['Chute as setas.', 'Escreva as contas.'], tom: 'ceu', lugar: metodo, dura: 10,
      texto: 'Dê uma corrente a cada ramo e desenhe a seta para qualquer lado. Escreva a lei dos nós em todos os nós menos um. Depois, uma equação de malha para cada volta independente. Aqui são três incógnitas e três equações. Resolvendo: i₁ = 3 A, i₃ = 2 A e i₂ = −1 A.',
      gancho: 'Uma corrente negativa?', planos: plano, retrato: .5,
      rotulos: [{ t: 'i₁', em: 'a', d: 4, nota: 'Corrente da esquerda, desenhada chegando ao nó.' }, { t: 'i₂', em: 'b', d: 4, nota: 'Corrente da direita, também desenhada chegando ao nó.' }, { t: 'i₃', em: 'c', d: 4, nota: 'Corrente do meio, desenhada saindo do nó.' }],
      previsao: { pergunta: 'Uma corrente deu −1 A. Isso significa que…', opcoes: ['a seta está ao contrário', 'a conta está errada'], certa: 0, porque: 'O valor está certo; o sentido real é o oposto.' } },
    { trilho: 'O sinal', quando: 'Quando dá negativo', onde: 'No ramo da direita', titulo: ['Não apague.', 'Vire a seta.'], tom: 'aurora', lugar: sinal, dura: 8,
      texto: 'O −1 A diz que a corrente da direita vai para o outro lado, com o mesmo valor. A bateria de 6 V recebe corrente pelo polo positivo: está sendo carregada pela de 14 V. O chute errado não estraga a conta. O que estraga é trocar o sentido no meio dela: vire a seta só no fim.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Sentido real', em: 's', d: 4, nota: 'Do nó para a direita, 1 A. O módulo não muda.' }, { t: 'Virou receptor', em: 'p', d: 4, nota: 'Corrente entrando pelo positivo: a bateria se carrega.' }, { t: 'O nó confere', em: 'n', d: 4, nota: '3 A chegam, 2 A descem pelo meio, 1 A segue.' }] },
  ],
  fecho: 'No nó, a carga se conserva; na malha, a energia. Chute os sentidos, e deixe o sinal corrigir.',
};
