import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { campo, placar, vetor } from '../pecasMecanica';
import { ACO, PESO } from '../pecasForca';
import { colunas } from '../pecasTrabalho';
import { cilindro, diagrama, fogareiro, PRESSAO, QUENTE, trecho, VOLUME } from '../pecasGas';

const { min, sin, PI } = Math, Y = -2.7;
type Par = readonly [number, number];

/** Pressão, volume e temperatura: três números para o mesmo gás. */
const variaveis: Lugar = v => {
  chao(v, Y - .15, '#3e4854', '#262e38'); const po = poeira(v, 120, '#dce8ff', .018), C = cilindro(v, .78, 2.1, [4.7, Y, 0], { n: 60 }), K = colunas(v, [PRESSAO, VOLUME, QUENTE], [6.75, Y + .15, .1], 1.9, .62, .4, { nomes: ['p', 'V', 'T'], letra: .26 }), F = Array.from({ length: 5 }, () => vetor(v, PRESSAO, .03)); v.ponto('p', () => K.topo(0)); v.ponto('v', () => K.topo(1)); v.ponto('t', () => K.topo(2)); return t => { po(t); const s = (t * .11 + .02) % 1, V = 1.15 + .38 * sin(s * PI * 2), T = .5 + .32 * sin(s * PI * 4 + .6), P = .62 * (.35 + T) / V; C.poe(t, V, T); K.poe(0, min(1, P)); K.poe(1, V / 1.75); K.poe(2, .35 * T + .45); F.forEach((f, i) => f(v3(4.7 - .5 + i * .25, Y + V - .06 - .42 * P, .55), v3(0, .42 * P, 0))); };
};
/** Mesma temperatura: metade do volume, o dobro da pressão. */
const isotermica: Lugar = v => {
  chao(v, Y - .15, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), C = cilindro(v, .66, 2.0, [4.25, Y, 0]), D = diagrama(v, [5.95, Y + .35, 0], 2.0, 1.75), cam = (u: number): Par => { const V = .92 - .5 * u; return [V, .38 / V]; }, F = vetor(v, PESO, .06), P = placar(v, ['1 atm · 2 L', '1,3 atm · 1,5 L', '2 atm · 1 L'], .26, '#ffffff', 7); D.linha(cam, PRESSAO); let u = 0; v.ponto('g', () => C.meio()); v.ponto('c', () => D.p(.8, .38 / .8 + .02, .05)); v.ponto('b', () => { const [a, b] = cam(u); return D.p(a, b, .05); }); return t => { po(t); const s = ((t + 3.4) % 9) / 9; u = trecho(s, .1, .5) - trecho(s, .8, 1); const [V, p] = cam(u); C.poe(t, V * 1.5, .4); D.ponto(V, p); const a = .3 + .35 * u; F(v3(4.25, Y + V * 1.5 + 1.0 + a, .3), v3(0, -a, 0)); P(u < .35 ? 0 : u < .85 ? 1 : 2, v3(4.3, Y - .28, .9)); };
};
/** Mesma pressão: o êmbolo livre sobe enquanto esquenta. */
const isobarica: Lugar = v => {
  chao(v, Y - .4, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), y0 = Y + .1, C = cilindro(v, .66, 1.95, [4.25, y0, 0], { haste: .1 }), W = v.malha(new THREE.CylinderGeometry(.34, .34, .26, 50), { ...ACO, cor: '#d8a040' }), f = fogareiro(v, .66, [4.25, Y - .35, 0], .38), D = diagrama(v, [5.95, Y + .35, 0], 2.0, 1.75), P = placar(v, ['300 K', '400 K', '500 K', '600 K'], .3, QUENTE, 4); D.linha(u => [.42 + .5 * u, .55], PRESSAO); let u = 0; v.ponto('w', () => C.topo().add(v3(.2, .45, .3))); v.ponto('g', () => C.meio()); v.ponto('d', () => D.p(.67, .57, .05)); return t => { po(t); const s = ((t + 3.6) % 10) / 10; u = trecho(s, .1, .6) - trecho(s, .86, 1); const V = .42 + .5 * u, h = V * 1.55; C.poe(t, h, .25 + .6 * u); W.position.set(4.25, y0 + h + .36, 0); f(s < .62 && s > .05 ? 1 : .0); D.ponto(V, .55); P(Math.round(u * 3), v3(5.32, y0 + .25, .6)); };
};
/** Mesmo volume: as paredes não cedem e a pressão sobe. */
const isocorica: Lugar = v => {
  chao(v, Y - .4, '#3a4658', '#242e3e'); const po = poeira(v, 120, '#cfe0ff', .018), y0 = Y + .1, h = 1.15, C = cilindro(v, .66, 1.5, [4.25, y0, 0], { haste: .1 }), f = fogareiro(v, .66, [4.25, Y - .35, 0], .38), D = diagrama(v, [5.95, Y + .35, 0], 2.0, 1.75), P = placar(v, ['300 K · 1 atm', '400 K · 1,3 atm', '500 K · 1,7 atm', '600 K · 2 atm'], .26, QUENTE, 7), S = Array.from({ length: 6 }, () => vetor(v, PRESSAO, .028)); v.muitas(new THREE.BoxGeometry(.16, .2, .16), { ...ACO, cor: '#ff9a6a' }, 2, (i, o) => o.position.set(4.25 + (i ? .6 : -.6), y0 + h + .24, .1)); D.linha(u => [.55, .44 + .44 * u], PRESSAO); let u = 0; v.ponto('t', () => v3(4.86, y0 + h + .34, .1)); v.ponto('g', () => C.meio()); v.ponto('d', () => D.p(.57, .7, .05)); return t => { po(t); const s = ((t + 3.6) % 10) / 10; u = trecho(s, .1, .6) - trecho(s, .86, 1); C.poe(t, h, .25 + .6 * u); f(s < .62 && s > .05 ? 1 : 0); D.ponto(.55, .44 + .44 * u); const a = .14 + .16 * u; S.forEach((g, i) => { const e = i % 2 ? 1 : -1, y = y0 + .25 + Math.floor(i / 2) * .32; g(v3(4.25 + e * (.72), y, .2), v3(e * a, 0, 0)); }); P(Math.round(u * 3), v3(4.4, y0 + h + 1.2, .6)); };
};
/** De 27 °C para 54 °C não é o dobro: a conta é em kelvin. */
const kelvin: Lugar = v => {
  chao(v, Y - .3, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018), H = 2.3, T = [4.4, 5.7, 7.35], k = [300 / 600, 327 / 600, 600 / 600], b = colunas(v, ['#ffb070', '#ff9a5a', '#ff6a3a'], [T[0], Y + .1, 0], H, 1.42, .5, { nomes: ['27 °C', '54 °C', '327 °C'], letra: .26 }), P = placar(v, ['300 K', '327 K', '600 K'], .3, '#ffffff', 4), P2 = placar(v, ['327 K'], .3, '#ffffff', 4), P3 = placar(v, ['600 K'], .3, '#ffffff', 4); v.ponto('a', () => b.topo(0, .42)); v.ponto('b', () => b.topo(1, .42)); v.ponto('c', () => b.topo(2, .42)); return t => { po(t); const u = trecho(((t + 7) % 8) / 8, 0, .22); k.forEach((q, i) => b.poe(i, q * u * .9)); P(0, b.topo(0, .16)); P2(0, b.topo(1, .16)); P3(0, b.topo(2, .16)); };
};
/** Balão de sonda: a pressão cai mais que a temperatura, e ele incha. */
const geral: Lugar = v => {
  const C = campo(v, Y, 9), B = v.malha(bola(1, 54), { cor: '#fff6e8', opaco: .86, luz: .22, contorno: .8, borda: '#ffffff', lustro: 1.2, relevo: .01 }, { ordem: 6 }), f = v.fibras(1, { cor: '#ffffff', luz: .3, contorno: 0, relevo: 0 }, .012, 6), S = v.malha(new THREE.BoxGeometry(.2, .2, .2), { cor: '#e8e0d0', contorno: .5, borda: '#ffffff', relevo: .02 }), K = colunas(v, [PRESSAO, QUENTE, VOLUME], [6.75, Y + .55, .1], 1.75, .62, .4, { nomes: ['p', 'T', 'V'], letra: .26 }); let y = 0, r = .4; v.ponto('b', () => v3(4.9, y + r, .1)); v.ponto('p', () => K.topo(0)); v.ponto('v', () => K.topo(2)); return t => { C.passo(t); const s = ((t + 3.4) % 11) / 11, u = trecho(s, .05, .72), V = 1 + .667 * u; r = .52 * Math.cbrt(V); y = Y + 1.05 + 1.3 * u + .03 * sin(t); B.position.set(4.9, y, 0); B.scale.set(r, r * 1.1, r); S.position.set(4.9 + .05 * sin(t * 1.3), y - r * 1.1 - .55, 0); f.por(0, v3(4.9, y - r * 1.08, 0), S.position.clone(), 0); f.pronto(); K.poe(0, .57 * (1 - .5 * u)); K.poe(1, .57 * (1 - .167 * u)); K.poe(2, .57 * V); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const gasesIdeais: Mergulho = {
  id: 'summary-fisica-gases-ideais-variaveis-de-estado-e-as-transformacoes-gasosas', materia: 'fisica', orgaos: ['arvore'], nome: 'Três números amarrados',
  atos: [
    { trilho: 'O estado', quando: 'A cada instante', onde: 'Dentro de um cilindro', titulo: ['Três números.', 'Um só gás.'], tom: 'bancada', lugar: variaveis, dura: 10,
      texto: 'Pressão são as batidas das moléculas nas paredes. Volume é o espaço que elas têm. Temperatura mede a agitação média. Mexa em um e pelo menos outro muda junto, porque pV = nRT. Com a quantidade de gás fixa, p·V/T é sempre o mesmo número, em qualquer momento da cena.',
      gancho: 'E se um deles ficar parado?', planos: plano, retrato: .6,
      rotulos: [{ t: 'Pressão', em: 'p', d: 4, nota: 'Mais batidas por segundo, ou batidas mais fortes.' }, { t: 'Volume', em: 'v', d: 4, nota: 'É o do recipiente: o gás sempre ocupa tudo.' }, { t: 'Temperatura', em: 't', d: 4, nota: 'Azul é devagar, laranja é depressa. Sempre em kelvin.' }],
      previsao: { pergunta: 'Na mesma temperatura, metade do volume dá…', opcoes: ['metade da pressão', 'o dobro da pressão'], certa: 1, porque: 'p × V não muda. Um cai à metade, o outro dobra.' } },
    { trilho: 'Isotérmica', quando: 'Apertando devagar', onde: 'Sem mudar a temperatura', titulo: ['Metade do espaço.', 'O dobro de batidas.'], tom: 'torax', lugar: isotermica, dura: 10,
      texto: 'As moléculas continuam com a mesma pressa, mas têm metade do espaço: batem nas paredes o dobro de vezes. De 2 litros a 1 atm para 1 litro a 2 atm, o produto continua 2. No gráfico, o ponto anda por uma hipérbole. É a lei de Boyle. Tem de ser devagar, para o calor poder sair.',
      gancho: 'E com o êmbolo solto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Mesma pressa', em: 'g', d: 4, nota: 'A cor não muda porque a temperatura é a mesma.' }, { t: 'Hipérbole', em: 'c', d: 4, nota: 'p·V constante. Mais quente, a curva fica mais afastada.' }] },
    { trilho: 'Isobárica', quando: 'Aquecendo', onde: 'Com o êmbolo livre', titulo: ['Esquentou,', 'ganhou espaço.'], tom: 'tarde', lugar: isobarica, dura: 11,
      texto: 'O peso sobre o êmbolo é sempre o mesmo, então a pressão também é. O fogo acelera as moléculas, elas empurram, e o êmbolo sobe até o equilíbrio voltar. De 300 para 600 K, o volume dobra: V/T é constante. No gráfico, uma reta horizontal. É o balão de ar quente em ação.',
      gancho: 'E se nada puder se mexer?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Peso constante', em: 'w', d: 4, nota: 'É ele, somado à atmosfera, que fixa a pressão.' }, { t: 'Mais espaço', em: 'g', d: 4, nota: 'Batem mais forte, mas com menos frequência.' }, { t: 'Reta deitada', em: 'd', d: 4, nota: 'Só o volume caminha. A pressão fica na mesma altura.' }] },
    { trilho: 'Isocórica', quando: 'Aquecendo', onde: 'Com o êmbolo travado', titulo: ['Nada cede.', 'A pressão sobe.'], tom: 'aurora', lugar: isocorica, dura: 11,
      texto: 'As travas prendem o êmbolo. O fogo acelera as moléculas, e elas batem mais vezes e com mais força nas mesmas paredes. De 300 para 600 K, a pressão dobra: p/T é constante. No gráfico, uma reta em pé. É por isso que não se joga lata de aerossol no fogo.',
      gancho: 'E se eu usar graus Celsius?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Trava', em: 't', d: 4, nota: 'Volume fixo: o gás não consegue empurrar nada.' }, { t: 'Mais rápidas', em: 'g', d: 4, nota: 'Mais choques por segundo, e cada um mais forte.' }, { t: 'Reta em pé', em: 'd', d: 4, nota: 'Só a pressão caminha. O volume não sai do lugar.' }],
      previsao: { pergunta: 'Para dobrar a pressão de um gás a 27 °C, sem mudar o volume, aqueça até…', opcoes: ['54 °C', '327 °C'], certa: 1, porque: 'São 300 K. O dobro é 600 K, ou 327 °C.' } },
    { trilho: 'O kelvin', quando: 'Antes da conta', onde: 'Nas duas escalas', titulo: ['54 não é o dobro', 'de 27.'], tom: 'tarde', lugar: kelvin, dura: 8,
      texto: 'O zero do Celsius é só o gelo derretendo. O zero do kelvin é a agitação mínima, e por isso só ele serve para proporção. 27 °C são 300 K. 54 °C são 327 K, apenas 9% a mais. O dobro é 600 K, que são 327 °C. Some 273 antes de qualquer conta com gás. É o erro mais comum do assunto.',
      gancho: 'E quando os três mudam juntos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Partida', em: 'a', d: 4, nota: '27 + 273 = 300 kelvins, uma temperatura ambiente.' }, { t: 'Quase igual', em: 'b', d: 4, nota: 'Dobrou o número em Celsius, não a temperatura.' }, { t: 'O dobro', em: 'c', d: 4, nota: '327 + 273 = 600 kelvins. Este, sim, é o dobro.' }] },
    { trilho: 'A equação geral', quando: 'Durante a subida', onde: 'Num balão de sonda', titulo: ['Mais frio,', 'e mesmo assim maior.'], tom: 'ceu', lugar: geral, dura: 12,
      texto: 'O balão sai com 1 m³, a 1 atm e 300 K. Lá em cima há 0,5 atm e 250 K. O frio encolhe, a pressão baixa expande. Quem ganha? p₁V₁/T₁ = p₂V₂/T₂: 1/300 = 0,5·V/250, e V = 1,67 m³. A pressão caiu à metade e a temperatura, só um sexto. Ele incha até estourar.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Incha', em: 'b', d: 4, nota: 'A borracha cede até a pressão de dentro igualar a de fora.' }, { t: 'Metade da pressão', em: 'p', d: 4, nota: 'A cerca de 5500 metros acima do nível do mar.' }, { t: '1,67 vez maior', em: 'v', d: 4, nota: 'Vale para a mesma quantidade de gás, sem vazar.' }] },
  ],
  fecho: 'Passe para kelvin, escreva p·V/T dos dois lados e corte o que não mudou.',
};
