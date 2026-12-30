import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { AGUINHA, nuvem, passeio } from '../pecasMembrana';
import { cadeia, dupla, enzima } from '../pecasProteina';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1, { sin, cos, exp } = Math;
const AZUL = { cor: '#5c9ce8', mancha: '#3450a8', sitio: '#f0b45c' }, FUNDO = ['#5f9aa0', '#8d6fc8', '#c98a5a'];

/** A mesma enzima em três situações: livre, disputada e desligada por outro lado. */
const cena = (modo: 'livre' | 'disputa' | 'longe'): Lugar => v => {
  const E = enzima(v, 2.7, AZUL, { em: [4.4, 0, 0], gira: [-.12, -.34, .04] }), S = dupla(v, 1.1), outras = Array.from({ length: modo === 'disputa' ? 7 : 5 }, (_, i) => dupla(v, .8, { em: [[-2.4, 2.4, -3], [10.4, -1, -3], [8.6, -3.4, .4], [-.4, -3.4, 1], [-3.6, -.6, -4], [11.4, -4.6, -4], [.4, -4.8, -3]][i] as [number, number, number], gira: [i, i * .7, i * 1.3] }));
  const agua = nuvem(v, AGUINHA.g(), AGUINHA.cor, 120, .2), a0 = Array.from({ length: 120 }, () => v3(v.entre(-7, 14), v.entre(-6, 6), v.entre(-6, 3))); v.multidao(FUNDO, 40, 10, 24, .3); const A = v3(), B = v3(), alvo = v3(), fora = v3();
  const falso = modo === 'disputa' ? dupla(v, 1, {}, ['#e05cc0', '#b04ce0']) : null, preso = modo === 'longe' ? v.malha(v.proteina(.72, 44, 5), { cor: '#ffd04c', mancha: '#e07c2c', manchas: .5, relevo: .3, grao: 2, contorno: 1, borda: '#fffbe0', lustro: .6, luz: .1 }) : null;
  const lateral = () => E.localToWorld(v3(2.5, -.75, 1.15)); v.ponto('fenda', () => E.boca(.5)); v.ponto('enzima', () => E.localToWorld(v3(-1.3, 1.9, 1.2))); v.ponto('substrato', () => S.localToWorld(v3(-.9, .5, .2))); v.ponto('produto', () => S.b.getWorldPosition(v3())); if (falso) v.ponto('falso', falso); if (preso) v.ponto('preso', preso); v.ponto('outro', outras[2]);
  return t => {
    E.rotation.y = -.34 + sin(t * .25) * .07; agua(t, (i, p) => { p.copy(a0[i]).add(passeio(i, t, .3)); return 1; }); outras.forEach((o, i) => { o.rotation.x = i + t * .12; o.rotation.y = i * .7 + t * .16; }); const q = E.getWorldQuaternion(new THREE.Quaternion()); alvo.copy(E.boca(.58));
    if (modo === 'livre') {
      const c = ciclo(t, .07, .4), chega = trecho(c, .05, .3), fecha = trecho(c, .28, .4) - trecho(c, .58, .68), quebra = trecho(c, .48, .6), sai = trecho(c, .62, .95); fora.set(1.4, 3.9, 3.4); S.position.lerpVectors(fora, alvo, chega); S.quaternion.setFromEuler(new THREE.Euler(1.2 * (1 - chega), .8 * (1 - chega), 1.4 * (1 - chega))).premultiply(q); E.u.aperta.value = fecha; E.u.acende.value = fecha * 1.4; S.abre(quebra * .1); A.set(-3.2, 1.6, 2.2); B.set(3, -2.4, 2.4); S.a.position.addScaledVector(A, sai); S.b.position.addScaledVector(B, sai); const k = suave(c * 14) * (1 - trecho(c, .9, .99)); S.scale.setScalar(Math.max(k, .001)); return;
    }
    if (modo === 'disputa') {
      // Um ocupa, o outro espera: quem está em maior número acaba entrando mais.
      const c = ciclo(t, .05, .3), f = trecho(c, .02, .16) - trecho(c, .52, .64), s = trecho(c, .62, .76) - trecho(c, .93, 1); falso!.position.lerpVectors(fora.set(7.6, 3.6, 3), alvo, f); falso!.quaternion.setFromEuler(new THREE.Euler(1 - f, .6 * (1 - f), 1.8 * (1 - f))).premultiply(q); S.position.lerpVectors(fora.set(1.5 + sin(t * .9) * .12, 2.3 + sin(t * 1.3) * .15, 3.1), alvo, s); S.quaternion.setFromEuler(new THREE.Euler(.5 * (1 - s), 0, .5 * (1 - s))).premultiply(q); E.u.aperta.value = (f + s) * .8; E.u.acende.value = s; return;
    }
    const c = ciclo(t, .05, .55), p = trecho(c, .05, .3) - trecho(c, .94, 1), tenta = Math.abs(sin(t * .7)); preso!.position.lerpVectors(fora.set(9.6, -3.6, 2.5), lateral(), p); preso!.rotation.set(t * .2 * (1 - p), 1, 2); E.u.torce.value = trecho(p, .7, 1); S.position.copy(alvo).lerp(fora.set(1.7, 2.4, 3.6), mistura(.42, .8, tenta)); S.quaternion.setFromEuler(new THREE.Euler(.3, 0, .5 + tenta * .3)).premultiply(q);
  };
};

/** O morro da reação: sem enzima é preciso passar por cima; com ela existe uma passagem. */
const morro: Lugar = v => {
  // Dois caminhos em corte, um atrás do outro: o mesmo começo, o mesmo fim e alturas diferentes no meio.
  const X = 4.4, h = (x: number, alto: number) => { const u = x - X; return mistura(.1, -1.5, trecho(u, -2.4, 2.8)) + alto * exp(-((u / 1.55) ** 2)); }, T = v.grupoVazio({ em: [0, -1.5, 0] });
  const fatia = (alto: number, z0: number, fundo: number) => { const s = new THREE.Shape(); s.moveTo(-14, -7); for (let i = 0; i <= 200; i++) { const x = -14 + i * .18; s.lineTo(x, h(x, alto)); } s.lineTo(22, -7); s.closePath(); const g0 = new THREE.ExtrudeGeometry(s, { depth: fundo, steps: 10, bevelEnabled: true, bevelSize: .1, bevelThickness: .1, bevelSegments: 3, curveSegments: 1 }), g = toCreasedNormals(g0, .7); g.translate(0, 0, z0);
    // A face cortada mostra a altura em faixas, como num mapa de relevo.
    return v.malha(g, { cor: '#3c6ca8', relevo: .22, grao: 1.1, pele: [.5, .3, .2, 0], contorno: .05, borda: '#ffe0b0', lustro: .2, pinta: 'float y0 = vP.y; cor = mix(mix(vec3(.07, .2, .42), vec3(.1, .44, .5), smoothstep(-2.4, .2, y0)), mix(vec3(.88, .46, .16), vec3(.8, .13, .13), smoothstep(1.9, 3.8, y0)), smoothstep(.4, 1.9, y0)) * (.75 + .4 * g.r); float faixa = abs(fract(y0 * 1.6) - .5); cor *= 1. - .3 * smoothstep(.1, .02, faixa);' }, { pai: T }); };
  fatia(4.1, -4.2, 3.4); fatia(1.1, -.55, 3); const E = enzima(v, 1.25, AZUL, { pai: T, em: [X, h(X, 1.1) + .98, .3], gira: [.05, -.12, .05] }, 9);
  const n = 11, m = 5, ds = Array.from({ length: n + m }, () => dupla(v, .44, { pai: T })), sorte = ds.map(() => ({ z: v.entre(-.25, .25) })); v.multidao(['#e8b08a', '#5c9ce8'], 40, 13, 26, .22);
  v.ponto('alto', () => T.localToWorld(v3(X, h(X, 4.1), -1.2))); v.ponto('passagem', () => E.localToWorld(v3(-.5, .9, .6))); v.ponto('partida', () => T.localToWorld(v3(.8, .6, 1.4))); v.ponto('chegada', () => T.localToWorld(v3(8.1, -.9, 1.6)));
  return t => { E.u.acende.value = .5 + .4 * sin(t * 2); ds.forEach((d, i) => {
    const s = sorte[i]; if (i < n) { const u = (i / n + t * .05) % 1, x = mistura(-3.4, 11.6, u), k = exp(-(((x - X) / .9) ** 2)); d.position.set(x, h(x, 1.1) + .42 + k * .5 + Math.abs(sin(x * 3 + i)) * .12 * (1 - k), 1.7 + s.z * (1 - k)); d.rotation.set(t * .7 + i, t + i, 0); d.abre(trecho(u, .5, .6) * .8); d.scale.setScalar(suave(u * 8) * suave((1 - u) * 8) + .001); }
    // Sem enzima quase todos sobem um pedaço e voltam.
    else { const w = Math.abs(sin(t * .4 + i * 1.7)), x = mistura(.2, 3.5, w), z = -1.4 - (i - n) * .55; d.position.set(x, h(x, 4.1) + .42, z); d.rotation.set(0, i, -x * 2); }
  }); };
};

/** Calor demais: a cadeia continua inteira, mas o enovelamento se perde. */
const calor: Lugar = v => {
  const C = cadeia(v, 2.5, { semente: 5, helices: 9 }, { em: [4.5, 0, 0], gira: [.2, .3, .2] }), brasa = nuvem(v, AGUINHA.g(), AGUINHA.cor, 200, .2), b0 = Array.from({ length: 200 }, () => v3(v.entre(-7, 14), v.entre(-6, 6), v.entre(-6, 3))), S = dupla(v, .8), outras = [[-2.4, 3.6, -5], [10.6, 3.8, -5.6], [9.8, -4, -4.6]].map((e, i) => cadeia(v, 1.4, { semente: 9 + i, helices: 7 }, { em: e as [number, number, number], gira: [i, i, 0] })); v.multidao(['#e8a05c', '#d86c4c'], 40, 11, 24, .25);
  v.ponto('fio', () => C.onde(.32)); v.ponto('ponta', () => C.onde(.72)); v.ponto('substrato', S); v.ponto('agua', () => b0[7]);
  return t => { const c = ciclo(t, .045, .46), k = trecho(c, .3, .62) - trecho(c, .96, 1), ferve = .16 + .5 * trecho(c, .12, .4) * (1 - trecho(c, .96, 1)); C.solta.value = k * .86; C.rotation.set(.2 + sin(t * .3) * .1, .3 + Math.sin(t * .2) * .3, .2 + sin(t * 2.6) * .02 * ferve); outras.forEach((o, i) => { o.solta.value = Math.min(1, k * (.8 + i * .1)); o.rotation.y = i + t * .1; }); brasa(t * (1 + ferve), (i, p) => { p.copy(b0[i]).add(passeio(i, t * 2.4, ferve)); return 1; }); S.position.set(2.3 + sin(t * .7) * .3, 2.5 + cos(t * .6) * .3, 2.4); S.rotation.set(t * .2, t * .3, .4); };
};

export const enzimas: Mergulho = {
  id: 'summary-biologia-proteinas-enzimas', materia: 'biologia', nome: 'A mão que encaixa',
  atos: [
    { trilho: 'Encaixe', quando: 'Milhares de vezes por segundo', onde: 'Na fenda de uma enzima', titulo: ['Encaixar,', 'quebrar, soltar.'], tom: 'citosol', lugar: cena('livre'), dura: 13,
      texto: 'A enzima é a peça azul. Ela tem uma fenda, o sítio ativo, em que só cabe um tipo de molécula. Quando o açúcar entra, a fenda se fecha em volta dele: é o encaixe induzido. A ligação se rompe, os dois pedaços saem e a enzima volta ao que era, pronta para o próximo.',
      gancho: 'O que ela muda na reação?',
      planos: [{ u: 0, de: [1.4, 2.4, 19], para: [3.2, .1, 0] }, { u: .5, de: [3, 1.2, 14.5], para: [3.9, -.6, 0] }, { u: 1, de: [4, .8, 12], para: [4.1, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Sítio ativo', em: 'fenda', d: 3.6, nota: 'A região onde o substrato se liga. Sua forma depende do enovelamento da proteína.' }, { t: 'Enzima', em: 'enzima', d: 4.4, nota: 'Não é gasta. Por isso uma quantidade mínima já basta.' }, { t: 'Substrato', em: 'substrato', d: 3.6, nota: 'Cada enzima atua sobre um substrato específico. A sacarase quebra sacarose e não mexe na lactose.' }] },
    { trilho: 'Ativação', quando: 'Com e sem enzima', onde: 'O morro da reação', titulo: ['Um atalho', 'pelo morro.'], tom: 'bancada', lugar: morro, dura: 13,
      texto: 'Para reagir, a molécula precisa de um empurrão, como quem sobe um morro. No fundo, sem enzima, quase todas sobem um pouco e rolam de volta. Na frente, a enzima abre uma passagem baixa. Repare que a partida e a chegada têm a mesma altura nos dois caminhos.',
      gancho: 'E se esquentar demais?',
      planos: [{ u: 0, de: [0, 4.4, 20], para: [3.2, .3, 0] }, { u: .5, de: [2.4, 3, 16.5], para: [4, -.4, 0] }, { u: 1, de: [3.6, 2.4, 14], para: [4.2, -.3, 0] }], retrato: .8,
      rotulos: [{ t: 'Energia de ativação', em: 'alto', d: 6, nota: 'A altura do morro. É só isto que a enzima diminui.' }, { t: 'Passagem com enzima', em: 'passagem', d: 4.4, nota: 'A reação fica mais rápida, mas libera a mesma energia de antes.' }, { t: 'Produtos', em: 'chegada', d: 4.4, nota: 'Ficam mais baixos porque têm menos energia. A enzima não torna possível uma reação impossível.' }],
      previsao: { pergunta: 'Enzima aquecida a 80 °C e depois resfriada a 37 °C. Ela volta a funcionar?', opcoes: ['Volta', 'Em geral não'], certa: 1, porque: 'O calor desfez a dobra da proteína, e esfriar não a refaz. No frio seria diferente: a forma continua intacta.' } },
    { trilho: 'Calor', quando: 'Acima de 60 °C', onde: 'A mesma proteína, por dentro', titulo: ['O fio fica.', 'A forma se vai.'], tom: 'torax', lugar: calor, dura: 13,
      texto: 'Por dentro, a enzima é um fio de aminoácidos dobrado de um jeito exato. Com calor demais, as ligações fracas que seguram a dobra se rompem e o fio se abre. Isso é desnaturar. A sequência continua inteira, mas a fenda sumiu, e o substrato não tem mais onde encaixar.',
      gancho: 'E se um impostor entrar na fenda?',
      planos: [{ u: 0, de: [1.4, 2, 19], para: [3.2, .1, 0] }, { u: .5, de: [3, 1.2, 15.5], para: [3.9, -.6, 0] }, { u: 1, de: [4, .8, 13], para: [4.2, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Fio de aminoácidos', em: 'fio', d: 4, nota: 'A estrutura primária não se rompe na desnaturação.' }, { t: 'Dobra desfeita', em: 'ponta', d: 4.4, nota: 'pH errado também desfaz. A pepsina trabalha em pH 2; a tripsina, em pH 8.' }, { t: 'Sem encaixe', em: 'substrato', d: 3.6, nota: 'No frio é outra história: tudo fica lento, mas a forma se mantém.' }] },
    { trilho: 'Impostor', quando: 'Inibição competitiva', onde: 'De volta à fenda', titulo: ['Dois querem', 'a mesma vaga.'], tom: 'citosol', lugar: cena('disputa'), dura: 13,
      texto: 'A molécula rosa é parecida com o açúcar e ocupa a fenda, mas não reage. Enquanto ela está lá, ninguém trabalha. Só que ela entra e sai. Se houver muito mais substrato do que inibidor, o substrato acaba ganhando a vaga quase sempre.',
      gancho: 'Dá para desligar sem tocar na fenda?',
      planos: [{ u: 0, de: [1.4, 2.4, 19], para: [3.2, .1, 0] }, { u: .5, de: [3, 1.2, 14.5], para: [3.9, -.6, 0] }, { u: 1, de: [4, .8, 12.4], para: [4.1, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Inibidor competitivo', em: 'falso', d: 3.8, nota: 'Muitos remédios funcionam assim: imitam o substrato e ocupam o lugar dele.' }, { t: 'Substrato esperando', em: 'substrato', d: 3.8, nota: 'Aumentar a quantidade dele reverte este tipo de inibição.' }],
      previsao: { pergunta: 'E se o inibidor prender em outro ponto da enzima? Mais substrato resolve?', opcoes: ['Resolve', 'Não resolve'], certa: 1, porque: 'Eles não disputam a mesma vaga. A enzima mudou de forma, e isso não depende de quanto substrato existe.' } },
    { trilho: 'Por outro lado', quando: 'Inibição não competitiva', onde: 'Longe da fenda', titulo: ['Aperta aqui,', 'entorta ali.'], tom: 'nucleo', lugar: cena('longe'), dura: 13,
      texto: 'O inibidor amarelo prende em outro lugar, e a enzima inteira entorta. A fenda perde a forma. A célula usa isso a seu favor: quando já há produto demais, é ele que desliga a fábrica.',
      gancho: '',
      planos: [{ u: 0, de: [1.4, 2.4, 19], para: [3.2, .1, 0] }, { u: .5, de: [3, 1.2, 15], para: [3.9, -.8, 0] }, { u: 1, de: [4, .8, 13], para: [4.2, -.7, 0] }], retrato: .85,
      rotulos: [{ t: 'Sítio alostérico', em: 'preso', d: 4, nota: 'Qualquer ponto de ligação que não seja o sítio ativo.' }, { t: 'Fenda deformada', em: 'fenda', d: 3.8, nota: 'Aumentar o substrato não adianta, porque o problema é a forma.' }, { t: 'Substrato', em: 'substrato', d: 3.8, nota: 'Chega, mas não se encaixa mais. O produto final em excesso costuma ser este freio: é a retroalimentação.' }] },
  ],
  fecho: 'Calor desnatura: a forma muda, o sítio ativo deixa de encaixar e a enzima para. Cada enzima atua sobre um substrato específico.',
};
