import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, v3, type Vivo } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bosque, capinzal, corrente, espalha, roda, type Pe } from '../pecasEcologia';

const { sin, cos, PI, max } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, Y = -2.7;
const VERDE = ['#a6c65c', '#8fb54a', '#c2cf6a'], ACUCAR: Parameters<Vivo['malha']>[1] = { cor: '#ffc93c', mancha: '#ff9d1e', manchas: .4, relevo: .1, contorno: .9, borda: '#fff2b8', lustro: .8, luz: .28 };

/** Rocha recém-exposta: o líquen chega primeiro, e o resto só depois dele. */
function rochedo(v: Vivo, musgo: boolean) {
  const cobre = { value: 0 }, p = criatura(v, 'pedra-musgo', musgo ? 9.4 : 10, { em: [5.7, 0, -1.6], gira: [0, .5, 0] }, { relevo: .18, grao: 2.6, contorno: .22, lustro: .12, uniforms: { cobre }, cabeca: 'uniform float cobre;', pinta: `float lum = dot(cor, vec3(.34)); vec3 nua = vec3(.36, .35, .37) * (.3 + 1.35 * lum); vec4 a = texture(ruido, vP * .42 + .3), b = texture(ruido, vP * 1.25); float d = a.r * .62 + b.g * .3 + b.r * .22;
    float a0 = mix(.98, ${musgo ? '.57' : '.62'}, cobre), k = smoothstep(a0, a0 + .06, d); vec3 liq = mix(vec3(.34, .39, .24), vec3(.5, .33, .08), smoothstep(.5, .6, b.g)) * (.25 + 1.2 * lum) * (.6 + .8 * b.r); ${musgo ? 'liq = mix(liq, vec3(.055, .1, .016) * (.3 + 1.5 * b.g), .9);' : ''} cor = mix(nua, liq, k * .92);` });
  encosta(p, Y - .35); return { p, cobre };
}
const rocha: Lugar = v => {
  chao(v, Y, '#6f6a66', '#3f3c3c'); const { cobre } = rochedo(v, false), po = poeira(v, 60, '#e8e4d8', .03), seixo = new THREE.IcosahedronGeometry(1, 2); v.muitas(seixo, { cor: '#8a8580', mancha: '#5c5856', manchas: .6, relevo: .6, grao: 2, contorno: .2, lustro: .1 }, 90, (_, o) => { o.position.set(v.entre(-4, 14), Y, v.entre(-7, 3)); o.rotation.set(v.entre(0, 3), v.entre(0, 3), 0); const k = v.entre(.05, .24); o.scale.set(k, k * .6, k); });
  v.ponto('liquen', () => v3(5, .35, .5)); v.ponto('nua', () => v3(8, -1, .6)); v.ponto('chao', () => v3(3.9, Y + .1, 1.8));
  return t => { po(t); const c = ciclo(t, .06, .7); cobre.value = trecho(c, .05, .6) * (1 - trecho(c, .94, 1)); };
};

/** O líquen virou pó de rocha, o pó virou solo, e o solo aceitou raiz. */
const solo: Lugar = v => {
  chao(v, Y, '#5b4a34', '#33281a'); const { cobre } = rochedo(v, true), po = poeira(v, 60, '#e8f0c8', .03);
  const F = bosque(v, 'samambaia', 2.7, [[3.3, 1.2, 1, .4], [7.7, 1.2, .95, 2.2], [9.2, -.3, .8, 4], [2, -.9, .75, 1.6], [6.1, 1.9, .62, 5]], Y, {}, .02), C = capinzal(v, espalha(v, 34, [.6, 11.5], [-3.6, 2.4], .75, [.5, 1]), Y, 1.6, VERDE);
  v.ponto('musgo', () => v3(5.6, .4, .3)); v.ponto('raiz', () => v3(3.4, Y + 1.15, 1.3)); v.ponto('terra', () => v3(5, Y + .1, 2));
  return t => { po(t); const c = ciclo(t, .06, .72), fim = 1 - trecho(c, .94, 1); cobre.value = mistura(.35, 1, trecho(c, .02, .3) * fim); C.passo(t, i => trecho(c, .16 + (i % 7) * .03, .42 + (i % 7) * .03) * fim); F.passo(t, i => trecho(c, .36 + i * .05, .62 + i * .05) * fim); };
};

/** Um terreno só, em idades diferentes: 0 é o capim do pasto, 1 os arbustos, 2 as árvores de sol, 3 a mata fechada. */
function terreno(v: Vivo, de: number, ate: number) {
  chao(v, Y, '#5c5a2c', '#38301a'); const seco = capinzal(v, espalha(v, 80, [-1.5, 13.5], [-6.5, 2.6], .62, [.6, 1.15]), Y, 2, ['#ffffff', '#e8d8a0', '#d6d890']);
  const moitas = bosque(v, 'arbusto', 3.6, [[3.1, -.5, .9, .3], [5.6, .6, .62, 2], [8.2, -1, 1, 4], [6.6, -2.6, .95, 1], [1.4, -2.8, 1, 5], [10.6, -2.4, 1.1, 3]], Y);
  const arv: Pe[] = ate > 2 ? [[2.6, -2.2, 1, 0], [5.3, -3.4, 1.18, 2], [8.1, -2.1, 1.02, 4], [10.6, -3.6, 1.1, 1], [-.4, -3.8, 1.1, 3], [3.6, -5.4, 1.2, 5], [7.2, -5.6, 1.25, .7]] : [[3.5, -2, .62, 0], [6.1, -2.8, .74, 2], [8.6, -1.9, .6, 4]], A = bosque(v, 'arvore', 9.6, arv, Y, {}, .09);
  const S = bosque(v, 'samambaia', 2.3, ate > 2 ? [[3.2, 1.3, 1, .4], [5, 1.7, .7, 2], [6.9, 1.2, 1, 3.4], [8.7, .7, .9, 1], [4.2, -.3, .9, 5], [7.7, -.5, .8, 2.6]] : [[4.4, .9, .7, 1], [7.3, .8, .7, 3]], Y, {}, .02), B = ate > 2 ? bosque(v, 'butia', 6.8, [[4.4, -1.4, .9, 1], [9.3, -1.2, .75, 3]], Y, {}, 0, () => '#a9c884') : null, po = poeira(v, 70, '#fff2c0', .035);
  return { arv, moitas, passo(t: number) {
    const c = ciclo(t, .055, .7), idade = mistura(de, ate, trecho(c, .06, .66) * (1 - trecho(c, .95, 1))), vem = (a: number, b: number) => trecho(idade, a, b); po(t);
    seco.passo(t, i => mistura(1, i % 3 ? .12 : .5, vem(1.3, 2.6))); moitas.passo(t, i => vem(.15 + (i % 3) * .14, .8 + (i % 3) * .12) * mistura(1, .55, vem(2, 3))); A.passo(t, i => mistura(.02, 1, vem(1 + (i % 3) * .12, ate > 2 ? 2.7 : 2)) * vem(.9, 1.15)); S.passo(t, i => vem(1.6 + (i % 3) * .15, 2.3 + (i % 3) * .2)); B?.passo(t, vem(2, 2.9));
  } };
}
const pasto: Lugar = v => {
  const T = terreno(v, 0, 0), M = bosque(v, 'muda', 1.5, [[3.6, 1.2, 1, 0], [6.3, 1.5, .8, 2], [7.9, .5, 1.1, 4]], Y, {}, .02), toco = criatura(v, 'toco', 3, { em: [5, 0, -.6], gira: [0, .6, 0] }, { relevo: .15, grao: 3, contorno: .2, lustro: .1 }); encosta(toco, Y - .08);
  v.ponto('capim', () => v3(8.6, Y + .9, -.8)); v.ponto('muda', () => v3(3.6, Y + 1.1, 1.2)); v.ponto('toco', () => v3(5, Y + .95, -.2));
  return t => { T.passo(t); const c = ciclo(t, .06, .7); M.passo(t, i => trecho(c, .15 + i * .1, .5 + i * .1) * (1 - trecho(c, .94, 1))); };
};
const sombra: Lugar = v => { const T = terreno(v, 0, 2); v.ponto('arbusto', () => v3(3.1, Y + 1.7, -.1)); v.ponto('pioneira', () => v3(6.1, 1.35, -2.4)); v.ponto('broto', () => v3(7.3, Y + .8, 1)); return t => T.passo(t); };
const climax: Lugar = v => { const T = terreno(v, 1.6, 3); v.ponto('copa', () => v3(5.6, 1.5, -2.6)); v.ponto('meio', () => v3(8.4, -.6, -1)); v.ponto('baixo', () => v3(3.2, Y + .85, 1.4)); return t => T.passo(t); };

/** Duas contas lado a lado: o que a planta fabrica, o que ela mesma gasta e o que sobra. */
const balanco: Lugar = v => {
  chao(v, Y, '#5c5a2c', '#38301a'); capinzal(v, espalha(v, 46, [-1, 12.5], [-6, -1], .75, [.4, .8]), Y, 1.6, VERDE); const J = bosque(v, 'muda', 2.6, [[4.1, -.2, 1, .4], [4.8, -.8, .8, 2], [3.5, -.8, .7, 4]], Y, {}, .02), A = bosque(v, 'arvore', 7.6, [[7.6, -1.6, 1, 1]], Y, {}, .09), g = bola(1, 10), GAS = { cor: '#c9ccd6', relevo: .1, contorno: .9, borda: '#ffffff', lustro: .4, luz: .12, opaco: .75 }, X = [4.1, 7.6], topo = [-.7, 0];
  const desce = X.map((x, k) => corrente(v, g, ACUCAR, k ? 20 : 9, .085, (i, u) => { const a = i * 2.4, r = (k ? 1.5 : .6) * (1 - u * .8); return v3(x + cos(a) * r, mistura(topo[k], Y + .15, u * u), (k ? -1 : .1) + sin(a) * r * .5 + .5); }, .1)), sobe = X.map((x, k) => corrente(v, g, GAS, k ? 26 : 4, .075, (i, u) => { const a = i * 2.4 + u, r = (k ? 1.7 : .55) + u * .5; return v3(x + cos(a) * r, mistura(k ? -1.4 : Y + .8, k ? 1.3 : .5, u), (k ? -.6 : .2) + sin(a) * r * .5); }, .08));
  // Monte do que sobra: sete na capoeira, dois na mata.
  X.forEach((x, k) => { const n = k ? 2 : 9; v.muitas(bola(.15, 12), ACUCAR, n, (i, o) => { const camada = i < 6 ? 0 : i < 8 ? 1 : 2, a = i * PI / 3; o.position.copy(camada === 0 && n > 2 ? roda(x, 1.7, .29, a, Y + .16) : camada === 1 ? v3(x + (i - 6.5) * .3, Y + .4, 1.7) : v3(x, Y + .62, 1.7)); if (n === 2) o.position.set(x + (i - .5) * .31, Y + .16, 1.7); }); });
  const po = poeira(v, 50, '#fff2c0', .03); v.ponto('sobraJovem', () => v3(4.2, Y + .8, 1.8)); v.ponto('sobraMata', () => v3(7.7, Y + .35, 1.8)); v.ponto('gasta', () => v3(8.5, -.5, -.2));
  return t => { po(t); J.passo(t); A.passo(t); desce.forEach(f => f(t)); sobe.forEach(f => f(t)); };
};

/** Depois do fogo: por cima, tudo preto; por baixo, o solo e as sementes continuam ali. */
const fogo: Lugar = v => {
  const brasa = { value: 1 }; v.malha((() => { const g = new THREE.CircleGeometry(46, 90); g.rotateX(-PI / 2); return g; })(), { cor: '#4a4442', mancha: '#1d1918', manchas: .8, relevo: .8, grao: 1.1, contorno: .04, lustro: .04, uniforms: { brasa }, cabeca: 'uniform float brasa;', pinta: 'float q = .5 * texture(ruido, vP * .13).g + .5 * texture(ruido, vP * .47 + .2).g; float r = smoothstep(.79, .87, q) * brasa; cor = mix(cor, vec3(1., .32, .05), r * .8); aceso += r * 1.1;' }, { em: [4, Y, -6] });
  const PRETO = { relevo: .3, grao: 3, contorno: .3, borda: '#ff9a58', lustro: .1, luz: 0, pinta: 'cor = vec3(.07, .06, .058) * (.6 + 1.6 * dot(cor, vec3(.33)));' }, Q = bosque(v, 'arvore-seca', 6.6, [[2.8, -1.4, 1, 0], [5.2, -2.6, 1.1, 2], [7.4, -1.5, .92, 4], [9.4, -2.8, 1.05, 1], [.6, -3.4, 1, 3], [6.4, -4.8, 1.2, 5]], Y, PRETO, .1), toco = criatura(v, 'toco', 2.4, { em: [8.6, 0, .2] }, PRETO); encosta(toco, Y - .06);
  const M = bosque(v, 'muda', 1.8, [[3.5, 1.1, 1, 0], [5.3, .8, .85, 2], [6.8, 1.5, 1.05, 4], [8, 1.2, .7, 1], [4.5, 1.9, .6, 3]], Y, { luz: .1 }, .02), S = bosque(v, 'samambaia', 1.7, [[2.5, .8, 1, 0], [6, .1, .9, 2.4], [9.3, .9, .9, 4]], Y, { luz: .08 }, .02), C = capinzal(v, espalha(v, 34, [.5, 11], [-3, 2.4], .8, [.4, .8]), Y, 1.3, VERDE), cinza = poeira(v, 90, '#ffb070', .028);
  v.ponto('tronco', () => v3(5.3, .5, -2.3)); v.ponto('solo', () => v3(6, Y + .05, 2)); v.ponto('broto', () => v3(3.5, Y + 1.2, 1.2));
  return t => { cinza(t); const c = ciclo(t, .055, .68), fim = 1 - trecho(c, .95, 1); brasa.value = max(0, 1 - trecho(c, .08, .32) * fim) * (.8 + .2 * sin(t * 3)); Q.passo(t); C.passo(t, i => trecho(c, .26 + (i % 5) * .03, .5 + (i % 5) * .03) * fim); S.passo(t, i => trecho(c, .4 + i * .04, .64 + i * .04) * fim); M.passo(t, i => trecho(c, .34 + i * .03, .64 + i * .03) * fim); };
};

export const sucessaoEcologica: Mergulho = {
  id: 'bio-ecologia-sucessao', materia: 'biologia', nome: 'Como uma floresta volta', orgaos: ['pedra-musgo', 'samambaia', 'capim-seco', 'arbusto', 'arvore', 'butia', 'muda', 'toco', 'arvore-seca'],
  atos: [
    { trilho: 'Rocha nua', quando: 'Ano zero', onde: 'Onde a geleira acabou de sair', titulo: ['Aqui não existe', 'nem solo.'], tom: 'campo', lugar: rocha, dura: 13,
      texto: 'Lava que esfriou, geleira que recuou, duna que se formou: não há solo, semente nem raiz. É daí que parte a sucessão primária. Quem consegue viver aqui é o líquen, uma associação de fungo e alga. Ele prende água, solta ácidos e desgasta a pedra aos poucos.',
      gancho: 'O que nasce em cima do líquen?', planos: vista(17.5, 14, 12, [5, -.7, 0]), retrato: .8,
      rotulos: [{ t: 'Líquen, o pioneiro', em: 'liquen', d: 5, nota: 'Tolera sol, frio e falta de solo. A alga faz o açúcar e o fungo segura a água.' }, { t: 'Rocha nua', em: 'nua', d: 5, nota: 'Sem solo não há onde a raiz se prender nem nutriente para absorver.' }] },
    { trilho: 'Solo', quando: 'Séculos depois', onde: 'Na mesma rocha', titulo: ['Um prepara a casa', 'do outro.'], tom: 'campo', lugar: solo, dura: 14,
      texto: 'O pó da rocha se mistura com o líquen morto e vira uma camada fina de solo. Nela crescem musgos, e os restos dos musgos engrossam o solo para capins e samambaias. Cada grupo muda o ambiente e abre caminho para o próximo. Isso se chama facilitação.',
      gancho: 'E se o solo já estivesse pronto?', planos: vista(17, 13.6, 11.8, [5, -.8, 0]), retrato: .8,
      rotulos: [{ t: 'Musgo sobre o líquen', em: 'musgo', d: 5, nota: 'Guarda umidade como uma esponja e deixa matéria orgânica quando morre.' }, { t: 'Raízes', em: 'raiz', d: 4.6, nota: 'Só cabem quando o solo já tem profundidade. Elas também o seguram no lugar.' }, { t: 'Solo novo', em: 'terra', d: 4.6, nota: 'Rocha moída mais restos de vida. Formar poucos centímetros leva séculos.' }] },
    { trilho: 'Pasto', quando: 'Quando o gado foi embora', onde: 'Num pasto abandonado', titulo: ['Aqui o solo', 'já estava pronto.'], tom: 'campo', lugar: pasto, dura: 14,
      texto: 'Este pasto já foi floresta. O solo continua ali, com nutrientes, raízes e sementes, e o vento e os pássaros trazem outras. Por isso é sucessão secundária, que leva décadas em vez de séculos. O capim é o pioneiro, e as primeiras mudas aparecem no meio dele.',
      gancho: 'O que acontece quando elas crescem?', planos: vista(17, 13.6, 11.8, [5, -.9, 0]), retrato: .8,
      rotulos: [{ t: 'Capim, o pioneiro', em: 'capim', d: 5, nota: 'Cresce rápido, aguenta sol forte e espalha muita semente leve.' }, { t: 'Primeiras mudas', em: 'muda', d: 4.6, nota: 'Vieram do banco de sementes do solo ou no intestino de um pássaro.' }, { t: 'Toco', em: 'toco', d: 4.6, nota: 'Prova de que havia comunidade antes. Alguns ainda rebrotam pela raiz.' }],
      previsao: { pergunta: 'Pasto abandonado: qual sucessão?', opcoes: ['Primária', 'Secundária'], certa: 1, porque: 'O que decide é o ponto de partida. Aqui já havia solo formado e sementes, então é secundária.' } },
    { trilho: 'Sombra', quando: 'Dez a vinte anos depois', onde: 'No mesmo pasto', titulo: ['A sombra muda', 'as regras.'], tom: 'campo', lugar: sombra, dura: 15,
      texto: 'Os arbustos fecham o sol do capim. Depois sobem árvores pioneiras, que crescem depressa e precisam de luz. Debaixo delas o chão fica úmido e escuro. O capim perde a vez, e quem brota agora são espécies que toleram sombra. As pioneiras criam o lugar em que as próprias filhas não vingam.',
      gancho: 'Isso termina em algum ponto?', planos: vista(17.5, 14, 12.2, [5, -.7, 0]), retrato: .78,
      rotulos: [{ t: 'Arbustos', em: 'arbusto', d: 5, nota: 'Sombreiam o capim e seguram a umidade perto do chão.' }, { t: 'Árvore de sol', em: 'pioneira', d: 6, nota: 'Madeira leve, vida curta e crescimento rápido, como a embaúba.' }, { t: 'Planta de sombra', em: 'broto', d: 4.6, nota: 'Cresce devagar com pouca luz e espera uma clareira se abrir.' }] },
    { trilho: 'Clímax', quando: 'Muitas décadas depois', onde: 'Dentro da mata madura', titulo: ['Estável', 'não é parada.'], tom: 'mata', lugar: climax, dura: 15,
      texto: 'A comunidade clímax tem copa alta, plantas de meia altura e um chão sombreado. Cada andar é um conjunto de nichos, por isso há mais espécies e mais biomassa que no pasto. Árvores continuam morrendo e nascendo, mas a lista de espécies muda pouco. É um equilíbrio dinâmico.',
      gancho: 'Então a mata madura produz mais?', planos: vista(17.5, 14, 12, [5, -.7, 0]), retrato: .78,
      rotulos: [{ t: 'Copa', em: 'copa', d: 6, nota: 'Pega quase toda a luz. Aqui está a maior parte da fotossíntese.' }, { t: 'Meia altura', em: 'meio', d: 5.2, nota: 'Palmeiras e árvores jovens, com luz filtrada. Mais nichos, mais espécies.' }, { t: 'Chão da mata', em: 'baixo', d: 4.6, nota: 'Úmido e escuro. Folhas caídas viram nutriente depressa.' }] },
    { trilho: 'Balanço', quando: 'Num dia de sol', onde: 'Entre a capoeira e a mata', titulo: ['Fabrica muito,', 'gasta quase tudo.'], tom: 'campo', lugar: balanco, dura: 14,
      texto: 'As bolinhas douradas são o açúcar da fotossíntese, e as cinzentas, o gás carbônico da respiração. À esquerda, plantas jovens gastam pouco e quase tudo vira crescimento. À direita, a árvore grande fabrica mais, mas sustenta tronco, galhos e raízes. O que sobra é a produtividade líquida, e ela cai no clímax.',
      gancho: 'E se tudo queimar?', planos: vista(17, 13.8, 12, [5, -1.15, 0]), retrato: .78,
      rotulos: [{ t: 'Sobra muito', em: 'sobraJovem', d: 4.8, nota: 'Produtividade líquida alta: o açúcar vira folha, tronco e raiz novos.' }, { t: 'Sobra pouco', em: 'sobraMata', d: 4.8, nota: 'Produção bruta alta, respiração alta. A biomassa já quase não aumenta.' }, { t: 'Respiração', em: 'gasta', d: 5.4, nota: 'Quanto maior a biomassa viva, mais energia ela consome para se manter.' }],
      previsao: { pergunta: 'Do pasto ao clímax, o que diminui?', opcoes: ['A biomassa', 'A produtividade líquida'], certa: 1, porque: 'Biomassa e diversidade aumentam. A produtividade líquida cai, porque a respiração consome quase tudo.' } },
    { trilho: 'Fogo', quando: 'Na semana da queimada', onde: 'Na mata que queimou', titulo: ['Embaixo da cinza,', 'o solo continua.'], tom: 'tempestade', lugar: fogo, dura: 15,
      texto: 'Parece rocha nua, mas não é. O solo ficou, com raízes vivas e sementes enterradas, e os brotos aparecem em semanas. É sucessão secundária de novo. Só seria primária se o solo também tivesse sumido.',
      gancho: '', planos: vista(17, 13.8, 12, [5, -.8, 0]), retrato: .78,
      rotulos: [{ t: 'Tronco queimado', em: 'tronco', d: 5.6, nota: 'A parte visível morreu. Isso não diz nada sobre o que há no solo.' }, { t: 'Solo com sementes', em: 'solo', d: 4.6, nota: 'Alguns centímetros abaixo o calor quase não chega, e as sementes resistem.' }, { t: 'Broto', em: 'broto', d: 4.6, nota: 'Recomeça do solo pronto, com luz de sobra. Por isso é rápido.' }] },
  ],
  fecho: 'Primária começa sem solo; secundária, com ele. Até o clímax, biomassa e diversidade sobem e a produtividade líquida cai.',
};
