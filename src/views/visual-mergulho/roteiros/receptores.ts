import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { grafico, placar, vetor } from '../pecasMecanica';
import { pilhaPalito, polo } from '../pecasEletro';
import { caixa } from '../pecasPlanta';
import { colunas } from '../pecasTrabalho';
import { trecho } from '../pecasGas';
import { apoiado, CORRENTE, faisca, laco, mesa, resistor, ventilador } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { PI, sin, max, min } = Math, Y = -2.6, y = Y + .1, GIRO = '#7fe8d8', CALOR = '#ff7a4a';

/** A mesma corrente, dois destinos: um só esquenta, o outro gira. */
const destinos: Lugar = v => {
  chao(v, Y - .06, '#2a4a5a', '#142430'); const po = poeira(v, 110, '#d8f0ff', .018), V = ventilador(v, 2.5, { em: [6.7, Y - .03, -.35], gira: [0, -.2, 0] }), F = laco(v, [v3(3.95, y, 1.1), v3(6.7, y, 1.1), v3(6.7, y, .3), v3(6.7, y, -.9), v3(3.95, y, -.9)], { n: 32 }), R = resistor(v, 1.15, { em: [4.95, y + .03, -.9] }); pilhaPalito(v, 1.3, { em: [5.1, y + .14, 1.1], gira: [0, 0, -PI / 2] }); v.ponto('r', () => v3(4.95, y + .2, -.9)); v.ponto('m', () => V.eixo().add(v3(0, .75, .1))); return t => { po(t); F.anda(t * .05); V.gira(-t * 6.5); R.esquenta(.85 + .1 * sin(t * 3)); };
};
/** A reta que sobe, a que desce, e o ponto em que as duas concordam. */
const retas: Lugar = v => { chao(v, Y - .3, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), g = grafico(v, { em: [4.35, -2.35, 0], w: 3.0, h: 2.0, T: 2, Y: [0, 16], nomes: ['i', 'U'], curvas: [{ f: i => 9 + 3 * i, cor: GIRO }, { f: i => 14 - 2 * i, cor: CORRENTE }], marcas: [['9 V', -.18, 9], ['14 V', -.2, 14], ['1 A', 1, -1.3]] }); v.ponto('r', () => g.em(1.75, 0)); v.ponto('g', () => g.em(.35, 1)); v.ponto('p', () => g.em(1.0, 0)); return t => { po(t); g.poe(1 + .85 * sin((t - 21) * .7)); }; };
/** Com as pás presas, some a força contraeletromotriz, e a corrente dispara. */
const travado: Lugar = v => {
  chao(v, Y - .06, '#5a3030', '#381c1c'); const po = poeira(v, 110, '#ffd8d0', .018), V = ventilador(v, 2.9, { em: [5.5, Y - .03, 0], gira: [0, .12, 0] }), F = laco(v, [v3(5.5, y, .55), v3(5.5, y, 1.25), v3(7.3, y, 1.25), v3(8.6, y, 1.25)], { n: 18, fechado: false }), C = colunas(v, [GIRO, CALOR], [7.2, Y + .45, .1], 1.4, .7, .42, { nomes: ['giro', 'calor'], letra: .2 }), f = faisca(v, 26, '#ffb070'), I = placar(v, ['1 A', '4 A'], .38, CORRENTE, 4), W = placar(v, ['3 W', '48 W'], .24, '#ffffff', 5), M = placar(v, ['9 W', '0 W'], .24, '#ffffff', 5); let a = -1, w = 0; v.ponto('p', () => V.eixo().add(v3(.0, .85, .1))); v.ponto('c', () => v3(7.9, Y + .5, .3)); return t => { po(t); const s = fase(t, 10, .72), k = trecho(s, .4, .48) - trecho(s, .93, .99); if (a >= 0) w -= max(0, min(.1, t - a)) * 6.5 * (1 - k); a = t; V.gira(w); F.anda(-t * .05, .3 + .7 * k); const h = [.27 * (1 - k), .09 + 1.23 * k]; h.forEach((x, j) => C.poe(j, max(.01, x) / 1.4)); f(t, V.eixo().add(v3(0, 0, -.35)), k, .5); const i = k > .5 ? 1 : 0; I(i, v3(6.3, Y - .02, 1.95)); M(i, v3(7.2, Y + .65 + h[0], .2)); W(i, v3(7.9, Y + .65 + h[1], .2)); };
};
/** Bateria carregando é receptor: a corrente entra pelo polo positivo. */
const carga: Lugar = v => {
  chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018); const tel = apoiado(v, 'celular', 2.4, [4.75, Y - .05, -.4], .3); v.malha(caixa(.86, 1.62, .02, .12, 20), { cor: '#101c2c', luz: .12, contorno: .5, borda: '#9ad8ff', lustro: 1.6, relevo: 0 }, { pai: tel, em: [0, Y + .8, .1], gira: [-PI / 4, 0, 0] }); [[.3, .5, '#e8fff0', 0], [.24, .3, '#5ae08a', .012]].forEach(([w, h, cor, z]) => v.malha(caixa(w as number, h as number, .02, .06, 16), { cor: cor as string, luz: .8, contorno: 0, relevo: 0 }, { pai: tel, em: [0, Y + .82 + (z as number), .12 + (z as number)], gira: [-PI / 4, 0, 0] })); const b = v3(7.0, Y + .85, 0); v.malha(caixa(1.15, 1.6, .3, .14, 40), { cor: '#e8f2ff', opaco: .14, contorno: 1.4, borda: '#ffffff', lustro: 1.4, relevo: 0 }, { em: [b.x, b.y, 0], ordem: 10 }); const N = v.malha(caixa(1, 1, .22, .12, 30).translate(0, .5, 0), { cor: '#5ae08a', luz: .5, contorno: .5, borda: '#ffffff', relevo: 0 }, { em: [b.x, b.y - .72, 0] }); polo(v, true, .14, { em: [b.x - .3, b.y + .92, 0] }); polo(v, false, .14, { em: [b.x + .3, b.y + .92, 0] }); const F = laco(v, [v3(5.4, b.y + 1.35, 0), v3(b.x - .3, b.y + 1.35, 0), v3(b.x - .3, b.y + 1.1, 0)], { n: 7, fechado: false }), G = laco(v, [v3(b.x + .3, b.y + 1.1, 0), v3(b.x + .3, b.y + 1.35, 0), v3(8.6, b.y + 1.35, 0)], { n: 5, fechado: false }), S = vetor(v, CORRENTE, .045), P = placar(v, ['20%', '50%', '80%'], .34, '#ffffff', 4); v.ponto('m', () => v3(b.x - .3, b.y + .95, .1)); v.ponto('q', () => v3(b.x + .35, b.y - .72, .2)); v.ponto('c', () => v3(4.75, Y + 1.9, -.3)); return t => { po(t); const s = fase(t, 10, .6), k = .2 + .6 * trecho(s, .05, .85) * (1 - trecho(s, .95, 1)); N.scale.set(1, 1.42 * k, 1); F.anda(t * .18); G.anda(t * .18); S(v3(5.6, b.y + 1.58, 0), v3(.7, 0, 0)); P(k < .4 ? 0 : k < .7 ? 1 : 2, v3(b.x, b.y - .1, .35)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const receptores: Mergulho = {
  id: 'summary-fisica-receptores', materia: 'fisica', orgaos: ['ventilador', 'eletronica', 'pilha', 'celular'], nome: 'Quem gasta para fazer algo',
  atos: [
    { trilho: 'O destino', quando: 'Com a mesma corrente', onde: 'Num resistor e num motor', titulo: ['Um só esquenta.', 'O outro gira.'], tom: 'ceu', lugar: destinos, dura: 9,
      texto: 'O resistor transforma toda a energia elétrica em calor. O receptor transforma parte dela em outra coisa: movimento no motor, energia química na bateria que carrega. Só que ele também tem fio e também esquenta um pouco: essa é a sua resistência interna, r′. O calor é a perda; o giro é o serviço.',
      gancho: 'Quanta tensão ele exige?', planos: mesa(22, 9.4), retrato: .5,
      rotulos: [{ t: 'Resistor', em: 'r', d: 4, nota: 'Toda a energia recebida vira calor: não é receptor.' }, { t: 'Motor', em: 'm', d: 4, nota: 'A maior parte vira movimento; o resto aquece as bobinas.' }] },
    { trilho: 'As duas retas', quando: 'Ao ligar um no outro', onde: 'No mesmo gráfico', titulo: ['Uma sobe, outra desce.', 'O circuito é o encontro.'], tom: 'noite', lugar: retas, dura: 9,
      texto: 'O receptor pede U = ε′ + r′·i. O ε′ é a força contraeletromotriz: a energia por coulomb que vira serviço. Aqui, U = 9 + 3i. O gerador oferece U = 14 − 2i. O circuito funciona onde as duas valem ao mesmo tempo: 1 A e 12 V. Se o gerador tiver menos de 9 V, o motor nem recebe corrente.',
      gancho: 'E se o motor travar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Receptor', em: 'r', d: 4, nota: 'Sobe: tem de pagar o serviço e também a perda.' }, { t: 'Gerador', em: 'g', d: 4, nota: 'Desce: quanto mais corrente, menos tensão sobra.' }, { t: 'Encontro', em: 'p', d: 4, nota: 'i = (14 − 9)/(2 + 3) = 1 A. Vale para os dois.' }],
      previsao: { pergunta: 'Motor ligado com as pás presas: a corrente…', opcoes: ['dispara', 'vai a zero'], certa: 0, porque: 'Sem giro não há ε′; só a resistência interna limita.' } },
    { trilho: 'Travado', quando: 'Com as pás presas', onde: 'Num ventilador de 12 V', titulo: ['Parou de girar.', 'Começou a queimar.'], tom: 'aurora', lugar: travado, dura: 10,
      texto: 'Girando, o ventilador tem ε′ = 9 V, e a corrente é 1 A: 9 W viram vento, 3 W viram calor. Se algo prende as pás, ε′ some. Sobram os 12 V sobre os 3 Ω da bobina: a corrente vai a 4 A, e os 48 W viram calor. Cheiro de queimado em motor parado é isso. Desligue da tomada.',
      gancho: 'Uma bateria também é receptor?', planos: mesa(18, 9.4), retrato: .5,
      rotulos: [{ t: 'Pás', em: 'p', d: 4, nota: 'O giro cria ε′, que se opõe à tensão da fonte.' }, { t: 'Calor', em: 'c', d: 4, nota: 'r′·i²: quatro vezes a corrente, dezesseis vezes o calor.' }] },
    { trilho: 'Carregando', quando: 'Com o cabo ligado', onde: 'Na bateria do celular', titulo: ['Entra pelo mais.', 'Vira receptor.'], tom: 'campo', lugar: carga, dura: 10,
      texto: 'Alimentando o celular, a bateria é gerador: a corrente sai pelo polo positivo. Carregando, é o contrário: a corrente entra pelo positivo, e a energia elétrica vira química. O mesmo aparelho muda de papel conforme o sentido da corrente. O rendimento do receptor é η = ε′/U: a parte da tensão que virou serviço.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Polo positivo', em: 'm', d: 4, nota: 'Corrente entrando aqui: receptor. Saindo: gerador.' }, { t: 'Carga guardada', em: 'q', d: 4, nota: 'É energia química. A carga elétrica total não aumenta.' }, { t: 'Celular', em: 'c', d: 4, nota: 'Esquenta ao carregar: é a parcela r′·i². Perda normal.' }] },
  ],
  fecho: 'Receptor faz serviço além de calor: U = ε′ + r′·i. Se o serviço para, tudo vira calor.',
};
