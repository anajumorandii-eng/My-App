import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { chao, criatura, gramado, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, feixes, GOTA } from '../pecasEcologia';
import { ACUCAR } from '../pecasFungos';
import { CLOROPLASTO, feixeVascular, parenquima } from '../pecasBotanica';
import { NUCLEO } from '../pecasMicrobios';
import { ANEIS, apice, celulaDeParede, colmeia, epiderme, guardas, K } from '../pecasTecidoVegetal';

const { sin, cos, PI } = Math;
const VERDES = ['#8ac85a', '#6aa84a', '#c8e08a'];
const AGUA = { cor: '#6ac8ff', luz: .3, contorno: .9, borda: '#ffffff', lustro: 1, relevo: 0 };

const ponta: Lugar = v => {
  const po = poeira(v, 150, '#f4ffd8', .022); v.multidao(VERDES, 44, 9, 22, .5); feixes(v, 5, 4, 7, '#f8ffd0'); const A = apice(v, 4.6, { em: [6.3, -1.5, 0], gira: [.12, -.12, 0] });
  v.ponto('meri', A.miolo); v.ponto('folha', A.folha); v.ponto('base', A.base); return t => { po(t); A.rotation.y = -.12 + .08 * sin(t * .35); };
};

const aneis: Lugar = v => {
  const Y = -3.1; chao(v, Y, '#5a4a2a', '#2e2412'); const po = poeira(v, 140, '#ffe8b8', .026); feixes(v, 6, 4, 7, '#ffeeb8'); bosque(v, 'pinheiro', 9, [[1, -9, 1, 0], [5, -12, 1.1, 2], [11, -10, 1, 1]], Y); const G = v.grupoVazio({ em: [6.35, -2.05, -.2], gira: [.78, 0, -.04] }), E = .5; G.add(criatura(v, 'tronco-serrado', 15.3 * E, {}, { contorno: .2, relevo: .2, lustro: .1 }));
  const R = 1.56, tampa = new THREE.CylinderGeometry(R, R * 1.01, .1, 120, 1); v.malha(tampa, { cor: '#e8b878', relevo: .12, grao: 7, contorno: .12, lustro: .25, borda: '#fff0d0', forma: 'vec3 forma(vec3 p) { float a = atan(p.z, p.x); return vec3(p.xz * vec2(1., .89) * (1. + .035 * sin(a * 3. + 1.) + .02 * sin(a * 7.)), p.y).xzy; }', pinta: ANEIS(R) }, { pai: G, em: [-.27, 5 * E + .03, .4] }); const q = (x: number, z: number) => () => G.localToWorld(v3(x - .27, 5 * E + .12, z + .4));
  v.ponto('anel', q(-.72, .5)); v.ponto('cambio', q(1.08, .72)); v.ponto('cerne', q(.1, -.3)); v.ponto('casca', () => G.localToWorld(v3(-1.75, 5 * E - .5, .8))); return t => { po(t); G.rotation.y = .12 * sin(t * .25); };
};

const pele: Lugar = v => {
  const po = poeira(v, 150, '#fbffe0', .022); feixes(v, 6, 4, 7, '#fbffd0'); const E = epiderme(v, 11, 7.5, .52, [[-1.5, .3, .5], [1.1, 1.1, -.4], [.4, -1.3, 1.1], [3.1, -.5, .2], [-3.3, -1.5, 1.4], [-3, 1.9, -.6], [2.9, 2.2, 1.2], [-.9, 2.5, .1]], .3, { em: [6.2, -1.75, -.3], gira: [.62, .15, .03] }, { pelos: 52 });
  v.ponto('estomato', () => E.localToWorld(v3(-1.5, .25, .3))); v.ponto('cel', () => E.localToWorld(v3(1.9, .15, -.2))); v.ponto('pelo', () => E.localToWorld(v3(-.2, 1.2, -2.4))); return t => { po(t); E.abrir(.7 + .3 * cos(t * .5)); };
};

const poro: Lugar = v => {
  const po = poeira(v, 150, '#f0ffe0', .022); const E = epiderme(v, 11, 8.5, 1.15, [[0, 0, .35]], 1.35, { em: [6.2, -1.35, -.4], gira: [.95, 0, .04] }, { cor: '#86c85a' }), S = E.estomatos[0], viz = (i: number) => { const l = i % 2 ? 1 : -1, z = ((i * .618) % 1 - .5) * 1.5; return { l, z, fora: S.localToWorld(v3(l * 2.6, .5, z * 1.9)) }; }, meio = v3();
  const k = corrente(v, bola(1, 14), K, 46, .075, (i, u) => { const { l, z, fora } = viz(i), d = S.dentro(l, z), m = u * 1.25; return meio.lerpVectors(fora, d, Math.min(1, m)).clone().add(v3(0, .5 * sin(Math.min(1, m) * PI), .25)); }, .13), a = corrente(v, GOTA.g, AGUA, 40, .1, (i, u) => { const { l, z, fora } = viz(i + 7); return fora.add(v3(0, -.1, .1)).lerp(S.dentro(l, z), Math.min(1, u * 1.2)).add(v3(0, .35 * sin(u * PI), .3)); }, .1), c = corrente(v, bola(1, 12), { cor: '#ffffff', luz: .35, contorno: 1, borda: '#ffe0d0', relevo: 0 }, 22, .09, (i, u) => { const o = S.poro(); return v3(o.x + (1 - u) * 1.6 * sin(i * 2.4), o.y + (1 - u) * 1.9, o.z + (1 - u) * 1.6 + .1); }, .14);
  v.ponto('guarda', () => S.dentro(-1, -.35)); v.ponto('ostiolo', S.poro); v.ponto('k', () => S.localToWorld(v3(2.35, .7, .5))); return t => { po(t); const u = (((t - 21) / 12 + .42) % 1 + 1) % 1, f = suave(trecho(u, .05, .35)) * (1 - suave(trecho(u, .7, .92))); S.abre.value = f; const e = trecho(u, .03, .1) * (1 - trecho(u, .6, .7)); k(t, e); a(t, e); c(t, f); };
};

const apoio: Lugar = v => {
  const po = poeira(v, 140, '#fff8e0', .022); v.multidao(VERDES, 40, 10, 22, .5); const r = .345, C = v.grupoVazio({ em: [4.55, -2.9, 0], gira: [.85, 0, .05] }), D = v.grupoVazio({ em: [7.55, -2.9, 0], gira: [.85, 0, -.05] }), l = colmeia(2, r), viva = celulaDeParede(.76, 1), morta = celulaDeParede(.34, 1), alto = (i: number) => 2.6 + .32 * sin(i * 2.7);
  v.muitas(viva, { cor: '#c4e88a', mancha: '#8ac85a', manchas: .3, contorno: .7, borda: '#fbffe0', lustro: .8, relevo: .08, opaco: .95, denso: true, pinta: 'cor = mix(cor, vec3(.95, 1., .78), smoothstep(.85, 1., g.y) * .6);' }, l.length, (i, o) => { o.position.set(l[i][0], 0, l[i][1]); o.scale.set(r, alto(i), r); }, { pai: C });
  v.muitas(bola(r * .66, 22), { cor: '#a4e070', mancha: '#5aa83a', manchas: .5, contorno: .9, borda: '#f8ffd8', lustro: 1, opaco: .85, denso: true, relevo: .12 }, l.length, (i, o) => { o.position.set(l[i][0], alto(i) - .06, l[i][1]); o.scale.y = .7; }, { pai: C }); v.muitas(bola(r * .24, 14), NUCLEO, l.length, (i, o) => o.position.set(l[i][0] + r * .2 * sin(i), alto(i) + r * .32, l[i][1] + r * .2 * cos(i)), { pai: C }); v.muitas(bola(r * .1, 9), CLOROPLASTO, l.length * 7, (i, o) => { const c = Math.floor(i / 7), a = i * 2.4; o.position.set(l[c][0] + cos(a) * r * .5, alto(c) + r * .2, l[c][1] + sin(a) * r * .5); }, { pai: C });
  v.muitas(morta, { cor: '#c8743a', mancha: '#7a3a18', manchas: .5, contorno: .5, borda: '#ffe0b8', lustro: .5, relevo: .2, grao: 4, pinta: 'float q = length(vG.xz); cor *= .72 + .45 * smoothstep(.2, .8, .5 + .5 * sin(q * 34.)); cor = mix(cor, vec3(.12, .05, .03), 1. - smoothstep(.33, .37, q));' }, l.length, (i, o) => { o.position.set(l[i][0], 0, l[i][1]); o.scale.set(r, alto(i + 3), r); }, { pai: D });
  v.ponto('col', () => C.localToWorld(v3(-.6, 2.95, -.6))); v.ponto('canto', () => C.localToWorld(v3(.32, 2.75, .75))); v.ponto('esc', () => D.localToWorld(v3(.2, 2.95, -.9))); v.ponto('lignina', () => D.localToWorld(v3(-.55, 2.75, .65))); return t => { po(t); C.rotation.y = .1 * sin(t * .4); D.rotation.y = -.1 * sin(t * .4); };
};

const vasos: Lugar = v => {
  const po = poeira(v, 130, '#f4ffd8', .02); v.multidao(VERDES, 40, 9, 22, .45); const h = 8, em = [6.1, -1, -.4] as const, G = v.grupoVazio({ em }), X = [[-1.05, .1, .44], [-.15, .2, .4], [-.65, -.55, .34]] as const, F = [[.95, .25, .3], [1.6, .05, .24]] as const; parenquima(v, h, 2.1, 2.9, { pai: G }); feixeVascular(v, h, X, F, { pai: G });
  const cc = 9; v.muitas(caixa(.24, .8, .26, .4, 8), { cor: '#ffd8a0', mancha: '#e8a860', manchas: .4, contorno: .8, borda: '#fff8e0', lustro: .6, relevo: .08 }, cc, (i, o) => o.position.set(1.3, (i - (cc - 1) / 2) * .84, .42), { pai: G }); v.muitas(bola(.085, 14), NUCLEO, cc, (i, o) => o.position.set(1.3, (i - (cc - 1) / 2) * .84 + .1, .56), { pai: G });
  const a = corrente(v, GOTA.g, AGUA, 90, .085, (i, u) => { const [x, z, r] = X[i % 3]; return v3(em[0] + x + r * .45 * sin(i * 2.4), em[1] - 3.6 + 7.2 * u, em[2] + z + r * .45 * cos(i * 1.7) + .1); }, .1), s = corrente(v, ACUCAR.g, ACUCAR.o, 48, .55, (i, u) => { const [x, z, r] = F[i % 2], w = i % 6 === 1 ? u : 1 - u; return v3(em[0] + x + r * .35 * sin(i * 2.4), em[1] - 3.6 + 7.2 * w, em[2] + z + r * .3 * cos(i * 1.7) + .12); }, .05);
  v.ponto('xilema', () => v3(5.1, .5, .3)); v.ponto('agua', () => v3(5.95, -1.4, .3)); v.ponto('floema', () => v3(7.1, .15, .3)); v.ponto('comp', () => v3(7.45, -1.85, .3)); return t => { po(t); a(t); s(t); };
};

const cintura: Lugar = v => {
  const Y = -3.1; gramado(v, Y); const po = poeira(v, 120, '#fff4c8', .024); feixes(v, 6, 4, 7, '#fff4c8'); bosque(v, 'arvore', 9, [[1, -10], [5.6, -13], [11.4, -11]], Y); const E = .52, G = v.grupoVazio({ em: [6.2, -.95, -.3], gira: [.06, 0, 0] });
  G.add(criatura(v, 'tronco-serrado', 15.3 * E, {}, { contorno: .2, relevo: .2, lustro: .15, forma: `vec3 forma(vec3 p) { float y = p.y + .06 * sin(atan(p.z, p.x) * 5.), k = smoothstep(-.52, -.46, y) * (1. - smoothstep(.36, .42, y)), i = exp(-pow((y - .72) / .22, 2.)); return vec3(p.x * (1. - .13 * k + .07 * i), p.y, p.z * (1. - .13 * k + .07 * i)); }`, pinta: 'float y = vG.y + .06 * sin(atan(vG.z, vG.x) * 5.), k = smoothstep(-.5, -.47, y) * (1. - smoothstep(.37, .4, y)); vec3 lenho = mix(vec3(.98, .8, .5), vec3(.8, .52, .27), smoothstep(.35, .65, texture(ruido, vec3(vG.x * 1.6, vG.y * .12, vG.z * 1.6)).r)); cor = mix(cor * 1.25, lenho, k); cor = mix(cor, vec3(.95, .62, .3), .6 * exp(-pow((y - .5) / .1, 2.)));' }));
  const anda = (a: number, y: number, r = 1.05) => G.localToWorld(v3(-.21 + sin(a) * 1.87 * r, y, .28 + cos(a) * 1.7 * r)), ag = corrente(v, GOTA.g, { ...AGUA, luz: .45 }, 60, .075, (i, u) => { const y = mistura(-2.4, 2.4, u); return anda(-1.1 + 2.2 * ((i * .618) % 1), y, Math.abs(y) < .45 ? .96 : 1.08); }, .07), ac = corrente(v, ACUCAR.g, ACUCAR.o, 80, .55, (i, u) => { const a = -1.1 + 2.2 * ((i * .377) % 1); return anda(a + .06 * sin(u * 20 + i), mistura(2.5, .52 + .5 * ((i * .618) % 1), Math.min(1, u * 1.6)), 1.12); }, .045);
  v.ponto('sobe', () => anda(-.75, -.9)); v.ponto('para', () => anda(.35, .85, 1.1)); v.ponto('anel', () => anda(-.3, 0, .95)); v.ponto('raiz', () => anda(.5, -1.9)); return t => { po(t); ag(t); ac(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const histologiaVegetal: Mergulho = {
  id: 'summary-biologia-histologia-e-morfologia-vegetal', materia: 'biologia', nome: 'De que é feita uma árvore',
  orgaos: ['pinheiro', 'tronco-serrado', 'arvore'],
  atos: [
    { trilho: 'Meristema', quando: 'O ano inteiro', onde: 'Na ponta do caule, em corte', titulo: ['Aqui a planta', 'não para de nascer.'], tom: 'mata', lugar: ponta, dura: 14,
      texto: 'Toda planta guarda na ponta um grupo de células que não se decidiram ainda. São pequenas, de parede fina, e só fazem dividir. É o meristema apical: ele empurra o caule para cima e deixa para trás as células que virarão pele, preenchimento e vasos.',
      gancho: 'E para engrossar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Meristema apical', em: 'meri', d: 4, nota: 'Crescimento primário, em comprimento. Existe também na ponta da raiz.' }, { t: 'Folha nascendo', em: 'folha', d: 4, nota: 'Cada saliência ao lado da ponta vai se abrir numa folha.' }, { t: 'Já se especializam', em: 'base', d: 4, nota: 'Mais abaixo as células esticam e assumem uma função.' }],
      previsao: { pergunta: 'Você grava o nome num tronco a 1 m do chão. Em dez anos ele estará...', opcoes: ['Mais alto', 'Na mesma altura'], certa: 1, porque: 'O caule só cresce em comprimento na ponta. Embaixo, ele apenas engrossa.' } },
    { trilho: 'Câmbio', quando: 'Um anel por ano', onde: 'No tronco cortado', titulo: ['O diário', 'de um tronco.'], tom: 'campo', lugar: aneis, dura: 14,
      texto: 'Quem engrossa o tronco é o câmbio vascular, uma camada fina entre a madeira e a casca. Para dentro ele faz xilema. Para fora, floema. Na estação boa os vasos saem largos e claros. Na ruim, estreitos e escuros. Um par desses é um anel de crescimento.',
      gancho: 'E a pele da planta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Anel de crescimento', em: 'anel', d: 4, nota: 'Sem estações marcadas, os anéis podem nem se formar.' }, { t: 'Câmbio vascular', em: 'cambio', d: 4, nota: 'Meristema secundário. As monocotiledôneas não têm.' }, { t: 'Xilema antigo', em: 'cerne', d: 4, nota: 'A madeira é xilema acumulado. No centro ele já não conduz.' }, { t: 'Casca', em: 'casca', d: 4, nota: 'O súber vem do felogênio, o outro câmbio. É dele que sai a cortiça.' }] },
    { trilho: 'Epiderme', quando: 'De manhã', onde: 'Sobre a pele da folha', titulo: ['Uma pele', 'cheia de bocas.'], tom: 'mata', lugar: pele, dura: 14,
      texto: 'A epiderme é uma camada só de células vivas, encaixadas como quebra-cabeça e cobertas de cera. Ela segura a água, mas também barra o ar. A saída são os estômatos, poros que abrem e fecham. Os pelos, chamados tricomas, fazem sombra e atrapalham quem quer morder.',
      gancho: 'Como um poro se abre?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Estômato', em: 'estomato', d: 4, nota: 'Fica mais na face de baixo da folha, longe do sol direto.' }, { t: 'Célula da epiderme', em: 'cel', d: 4, nota: 'Transparente e sem cloroplastos: deixa a luz passar.' }, { t: 'Tricoma', em: 'pelo', d: 4, nota: 'Prende ar úmido junto à folha e reduz a transpiração.' }] },
    { trilho: 'Estômato', quando: 'Quando há água', onde: 'Dentro de um poro', titulo: ['Inchar', 'para abrir.'], tom: 'citosol', lugar: poro, dura: 14,
      texto: 'Duas células-guarda cercam o poro. Quando o potássio entra nelas, a água vai atrás por osmose. As duas incham, curvam e o poro se abre. Quando falta água, o hormônio ácido abscísico manda o potássio sair. Elas murcham e fecham a passagem.',
      gancho: 'E o que mantém tudo em pé?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Célula-guarda', em: 'guarda', d: 4, nota: 'Na epiderme, são elas que têm cloroplastos.' }, { t: 'Ostíolo', em: 'ostiolo', d: 4, nota: 'Abre para o CO₂ entrar. Perder água é o preço, não o objetivo.' }, { t: 'Potássio', em: 'k', d: 4, nota: 'Entra primeiro. A água só segue a concentração.' }] },
    { trilho: 'Sustentação', quando: 'Do broto à madeira', onde: 'Entre dois tecidos cortados', titulo: ['Um dobra,', 'o outro endurece.'], tom: 'bancada', lugar: apoio, dura: 14,
      texto: 'Dois tecidos sustentam a planta. O colênquima é vivo, com reforço de celulose nos cantos: é firme, mas acompanha o que ainda cresce. O esclerênquima morre ao ficar pronto e deixa a parede grossa de lignina. Dá rigidez ao que já parou de crescer.',
      gancho: 'E como a água sobe?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Colênquima vivo', em: 'col', d: 4, nota: 'Os fios do talo do salsão são feitos dele.' }, { t: 'Canto reforçado', em: 'canto', d: 4, nota: 'Celulose extra, sem lignina. Por isso ainda estica.' }, { t: 'Esclerênquima morto', em: 'esc', d: 4, nota: 'Forma as fibras do linho e a casca da noz.' }, { t: 'Lignina', em: 'lignina', d: 4, nota: 'Espalhada por igual, quase fecha o espaço da célula.' }] },
    { trilho: 'Xilema e floema', quando: 'Dia após dia', onde: 'Num feixe do caule', titulo: ['Um tubo morto,', 'um tubo vivo.'], tom: 'agua', lugar: vasos, dura: 14,
      texto: 'O xilema leva água e sais para cima. Suas células estão mortas e ocas, e isso é vantagem: a transpiração puxa a coluna de água por um cano livre. O floema leva açúcar de onde sobra para onde falta. Precisa de energia, então suas células são vivas.',
      gancho: 'E se cortarmos só a casca?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Xilema', em: 'xilema', d: 4, nota: 'A lignina em anéis impede o vaso de fechar sob tensão.' }, { t: 'Seiva bruta', em: 'agua', d: 4, nota: 'Quem puxa é a folha. A raiz só ajuda um pouco.' }, { t: 'Floema', em: 'floema', d: 4, nota: 'Vai para os dois lados: raiz, fruto ou broto novo.' }, { t: 'Célula companheira', em: 'comp', d: 4, nota: 'O tubo crivado perdeu o núcleo. Ela trabalha pelos dois.' }] },
    { trilho: 'Anel de casca', quando: 'Semanas depois', onde: 'Num tronco ferido', titulo: ['A copa verde', 'de uma raiz faminta.'], tom: 'campo', lugar: cintura, dura: 14,
      texto: 'Tire um anel de casca e o floema vai junto. O xilema, mais fundo, segue levando água, e a copa continua verde. Mas o açúcar para no corte. A raiz gasta a reserva, morre, e só então a copa murcha.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Água segue subindo', em: 'sobe', d: 4, nota: 'O xilema está na madeira e não foi cortado.' }, { t: 'Açúcar parado', em: 'para', d: 4, nota: 'A borda de cima incha com a seiva acumulada.' }, { t: 'Anel de Malpighi', em: 'anel', d: 4, nota: 'Numa monocotiledônea não funciona: os feixes são espalhados.' }] },
  ],
  fecho: 'Xilema é cano morto puxado pela folha. Floema é tubo vivo que gasta energia. Entre os dois, o câmbio desenha os anéis.',
};
