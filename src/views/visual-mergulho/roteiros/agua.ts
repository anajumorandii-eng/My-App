import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { passeio, soltos } from '../pecasMembrana';
import { formaDaAgua, PELE_AGUA, redeDeAgua, virar, virarPara } from '../pecasAgua';
import { espalhar } from '../pecasSangue';

const LIGACAO = { cor: '#bff4ff', luz: .8, relevo: 0, contorno: .4, opaco: .75, pinta: 'if (fract(vUv.y * 5.) > .55) discard;' };
const NA = { cor: '#a07bff', luz: .35, relevo: .08, contorno: 1.2, borda: '#e3d6ff', lustro: .7 }, CL = { cor: '#5fd07a', luz: .3, relevo: .08, contorno: 1.2, borda: '#d8ffd9', lustro: .7 };

/** Ato 1: no meio da água líquida. */
const liquido: Lugar = v => {
  const rede = redeDeAgua(8.6, 1.9, 0), livre = (p: THREE.Vector3) => p.z < 1.5, pontos = rede.pontos.filter(x => livre(x.p)), ligas = rede.ligas.filter(([a, b]) => livre(a) && livre(b)), q = new THREE.Quaternion(), agua = soltos(v, pontos.length, { ...PELE_AGUA(), raio: 1, luz: .04, forma2: formaDaAgua() }), pontes = v.fibras(ligas.length, LIGACAO, .045, 5), onde = new Map<THREE.Vector3, THREE.Vector3>(), eixo = pontos.map(() => v.naEsfera());
  const perto = pontos.map((x, i) => ({ i, d: x.p.distanceTo(v3(.2, .3, 1)) })).sort((a, b) => a.d - b.d).map(x => x.i), alvo = pontos[perto[0]], outro = pontos[perto[1]];
  v.ponto('oxigenio', () => onde.get(alvo.p) ?? alvo.p); v.ponto('hidrogenio', () => (onde.get(alvo.p) ?? alvo.p).clone().addScaledVector(alvo.h[0], .55)); v.ponto('ponte', () => (onde.get(alvo.p) ?? alvo.p).clone().lerp(onde.get(outro.p) ?? outro.p, .5)); const chave = (p: THREE.Vector3) => `${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}`, indice = new Map(pontos.map(x => [chave(x.p), x.p])), pares = ligas.map(([a, b]) => [indice.get(chave(a)) ?? a, indice.get(chave(b)) ?? b] as const);
  return (t, f) => {
    const solto = .16 + .1 * suave(f); pontos.forEach((x, i) => onde.set(x.p, x.p.clone().add(passeio(i, t * .8, solto))));
    agua.mover((i, o) => { const x = pontos[i]; o.position.copy(onde.get(x.p)!); virar(o.quaternion, x.h[0], x.h[1]); q.setFromAxisAngle(eixo[i], Math.sin(t * .7 + i) * .28); o.quaternion.premultiply(q); });
    // As pontes duram pouco: a cada instante algumas se rompem e outras se formam.
    pares.forEach(([a, b], i) => { const viva = suave(Math.sin(t * .45 + i * 1.9) * 2 + 1.3), A = onde.get(a)!, B = onde.get(b)!, d = B.clone().sub(A); pontes.por(i, A.clone().addScaledVector(d, .26), A.clone().addScaledVector(d, .74), 0, viva); }); pontes.pronto();
  };
};

/** Atos 2 e 3: um cátion e um ânion, cada um com a sua roda de água. */
const ions: Lugar = v => {
  const lados = [{ c: v3(-3.6, 0, 0), r: .62, sinal: 1, o: NA }, { c: v3(3.6, 0, -.6), r: .92, sinal: -1, o: CL }].map(l => ({ ...l, m: v.malha(bola(l.r, 16), l.o, { em: [l.c.x, l.c.y, l.c.z] }), casca: espalhar(6).map(d => d.applyAxisAngle(v3(1, .3, .2).normalize(), .9)), fora: espalhar(34).filter(d => d.z < .15).slice(0, 16) }));
  const { pontos } = redeDeAgua(11, 2.2, 0), meio = pontos.filter(x => lados.every(l => x.p.distanceTo(l.c) > l.r + 3.2) && x.p.z < -1.6), n = 6 * 2 + 16 * 2, q = new THREE.Quaternion(), eixo = Array.from({ length: n + meio.length }, () => v.naEsfera()), agua = soltos(v, n + meio.length, { ...PELE_AGUA(), raio: 1, luz: .04, forma2: formaDaAgua() });
  const fios = v.fibras(12, LIGACAO, .035, 5), d = v3(), um = v3(), dois = v3();
  v.ponto('cation', lados[0].m); v.ponto('anion', lados[1].m); v.ponto('oxi', () => um); v.ponto('hid', () => dois); v.ponto('longe', () => meio[Math.floor(meio.length * .6)].p);
  return (t, f) => {
    const k = [trecho(f, .05, .65), trecho(f, 1, 1.6)];
    lados.forEach(l => l.m.position.copy(l.c).add(passeio(l.sinal * 5, t, .04)));
    agua.mover((i, o) => {
      if (i >= n) { const x = meio[i - n]; o.position.copy(x.p).add(passeio(i, t, .2)); virar(o.quaternion, x.h[0], x.h[1]); q.setFromAxisAngle(eixo[i], t * .12 + i); o.quaternion.premultiply(q); return; }
      const s = i % 2, l = lados[s], j = i >> 1, dentro = j < 6, dir = dentro ? l.casca[j] : l.fora[j - 6], junto = k[s]; const R = dentro ? mistura(l.r + 1.9, l.r + .78, junto) : mistura(l.r + 3, l.r + 2.3, junto);
      o.position.copy(l.m.position).addScaledVector(dir, R).add(passeio(i, t, .06 + .1 * (1 - junto))); d.copy(dir).multiplyScalar(l.sinal);
      if (l.sinal < 0) { // Perto do ânion um hidrogênio aponta em cheio para ele.
        const lado = v3(dir.y, dir.z, dir.x).cross(dir).normalize(); d.copy(dir).multiplyScalar(-Math.cos(.91)).addScaledVector(lado, Math.sin(.91)); }
      virarPara(o.quaternion, d, i); q.setFromAxisAngle(eixo[i], (1 - junto * (dentro ? 1 : .55)) * (1.6 + Math.sin(t * .4 + i)) + Math.sin(t * .8 + i) * .1); o.quaternion.premultiply(q);
      if (dentro) { fios.por(i, l.m.position.clone().addScaledVector(dir, l.r), l.m.position.clone().addScaledVector(dir, R - .3), 0, junto); if (i === 4) um.copy(o.position); if (i === 5) dois.copy(o.position).addScaledVector(dir, -.4); }
    }); fios.pronto();
  };
};

/** Ato 4: o cristal de sal perde íons para a água, a partir das quinas. */
const cristal: Lugar = v => {
  const L = 1.16, n: { p: THREE.Vector3; na: boolean; k: number }[] = []; for (let x = 0; x < 6; x++) for (let y = 0; y < 5; y++) for (let z = 0; z < 5; z++) { const p = v3((x - 2.5) * L, (y - 2) * L - .4, (z - 2) * L - 1.4); n.push({ p, na: (x + y + z) % 2 === 0, k: p.dot(v3(.5, .62, .6)) }); }
  n.sort((a, b) => b.k - a.k); const sai = 15, nas = n.filter(i => i.na), cls = n.filter(i => !i.na), dir = n.map((x, i) => i < sai ? v3(v.entre(.45, 1) * (x.p.x > .3 ? 1 : -1), v.entre(-.1, .9), v.entre(-.35, .18)).normalize() : v3());
  const mn = soltos(v, nas.length, { ...NA, raio: .42 }), mc = soltos(v, cls.length, { ...CL, raio: .68 }), POR = 4, N = sai * POR, { pontos } = redeDeAgua(12, 2.4, 6.4), solta = pontos.filter(x => x.p.z < -1), agua = soltos(v, N + solta.length, { ...PELE_AGUA(.7), raio: 1, luz: .04, forma2: formaDaAgua(.7) }), casca = espalhar(POR), eixo = Array.from({ length: N + solta.length }, () => v.naEsfera()), q = new THREE.Quaternion(), onde = n.map(x => x.p.clone());
  v.ponto('cristal', () => v3(-1.4, 1.2, 1.2)); v.ponto('quina', () => onde[4]); v.ponto('sodio', () => onde[n.findIndex(x => x.na)]); v.ponto('cloro', () => onde[n.findIndex(x => !x.na)]); const vai = (i: number, f: number) => i < sai ? trecho(f, .06 + i * .032, .42 + i * .034) : 0;
  return (t, f) => {
    n.forEach((x, i) => { const k = vai(i, f); onde[i].copy(x.p).addScaledVector(dir[i], k * (2.6 + (i % 5) * .9)).add(passeio(i, t, .012 + .2 * k)); });
    mn.mover((i, o) => { o.position.copy(onde[n.indexOf(nas[i])]); }); mc.mover((i, o) => { o.position.copy(onde[n.indexOf(cls[i])]); });
    agua.mover((i, o) => {
      if (i >= N) { const x = solta[i - N]; o.position.copy(x.p).add(passeio(i, t, .3)); virar(o.quaternion, x.h[0], x.h[1]); q.setFromAxisAngle(eixo[i], t * .15 + i); o.quaternion.premultiply(q); return; }
      const j = Math.floor(i / POR), x = n[j], k = vai(j, f + .1), d = casca[i % POR].clone().applyAxisAngle(eixo[j], j), R = (x.na ? .42 : .68) + mistura(3.4, .62, k); o.position.copy(onde[j]).addScaledVector(d, R); virarPara(o.quaternion, x.na ? d : d.clone().negate(), i); o.scale.setScalar(suave(k * 2.5) + .001);
    });
  };
};

/** Ato 5: dentro do vaso da planta, a coluna que não se rompe. */
const xilema: Lugar = v => {
  const R = 4.2, cano = new THREE.CylinderGeometry(R, R, 70, 80, 220, true); v.malha(cano, { cor: '#b98a4a', mancha: '#6d5a2c', manchas: .7, relevo: .45, grao: .35, contorno: .5, borda: '#f0d79a', lustro: .3, lado: THREE.BackSide, forma: 'vec3 forma(vec3 p) { float a = atan(p.z, p.x), e = pow(.5 + .5 * sin(p.y * 2.1 + a), 5.); p.xz *= 1. - e * .13; return p; }', pinta: 'float an = atan(vP.z, vP.x), el = pow(.5 + .5 * sin(vP.y * 2.1 + an), 5.); cor = mix(cor * .8, cor * 1.5, el); aceso += .1;' });
  const N = 250, dado = Array.from({ length: N }, (_, i) => ({ a: v.entre(0, 6.283), r: i < 90 ? v.entre(3.15, 3.5) : 3.1 * Math.sqrt(v.sorte()), y: v.entre(-15, 15), e: v.naEsfera(), g: v.entre(0, 6) })), agua = soltos(v, N, { ...PELE_AGUA(.62), raio: 1, luz: .05, forma2: formaDaAgua(.62) }), pos = dado.map(() => v3()), q = new THREE.Quaternion(), pontes = v.fibras(260, LIGACAO, .03, 5), sais = soltos(v, 14, { ...NA, raio: .17 });
  v.ponto('coluna', () => v3(-.3, 3, -.6)); v.ponto('parede', () => v3(-3.3, 5, -2)); v.ponto('adesao', () => { let m = pos[0], b = 1e9; for (let i = 0; i < 90; i++) { const d = pos[i].distanceToSquared(v3(2.6, 4.6, -2.2)); if (d < b) { b = d; m = pos[i]; } } return m; }); v.ponto('sal', () => v3(.8, 1.4, .6));
  return t => {
    const sobe = t * .75; dado.forEach((d, i) => { const y = ((d.y + sobe + 15) % 30 + 30) % 30 - 15; pos[i].set(Math.cos(d.a + t * .02) * d.r, y, Math.sin(d.a + t * .02) * d.r); const l = pos[i].x ** 2 + (pos[i].z - 0) ** 2; if (l < 1.3 && pos[i].y < -4) { pos[i].x += 1.4; } });
    agua.mover((i, o) => { const d = dado[i]; o.position.copy(pos[i]); virarPara(o.quaternion, i < 90 ? v3(Math.cos(d.a), .4, Math.sin(d.a)) : v3(d.e.x, 1, d.e.z), d.g); q.setFromAxisAngle(d.e, Math.sin(t * .6 + i) * .3); o.quaternion.premultiply(q); });
    let n = 0; for (let i = 0; i < N && n < 260; i += 1) { let m = -1, b = 2.9; for (let j = i + 1; j < Math.min(N, i + 70); j++) { const w = pos[i].distanceToSquared(pos[j]); if (w < b && w > .7) { b = w; m = j; } } if (m >= 0) { const d = pos[m].clone().sub(pos[i]); pontes.por(n++, pos[i].clone().addScaledVector(d, .3), pos[i].clone().addScaledVector(d, .7), 0, 1); } } for (; n < 260; n++) pontes.por(n, pos[0], pos[0], 0, 0); pontes.pronto();
    sais.mover((i, o) => { const y = ((i * 7.3 + sobe + 15) % 30) - 15; o.position.set(Math.cos(i * 2.4) * (2.2 + (i % 3) * .3), y, Math.sin(i * 2.4) * (2.2 + (i % 3) * .3)); });
  };
};

/** Ato 6: o sal que não se dissolve, endurecendo o osso. */
const osso: Lugar = v => {
  const fibras: THREE.Vector3[][] = [], N = 46; for (let i = 0; i < N; i++) { const y = v.entre(-5, 5), z = v.entre(-8, 1.4), c = i % 2 ? .12 : -.1; fibras.push(Array.from({ length: 6 }, (_, k) => v3((k - 2.5) * 5.4, y + (k - 2.5) * c * 5 + v.entre(-.25, .25), z + v.entre(-.4, .4)))); v.tubo(fibras[i], v.entre(.2, .34), { cor: '#e6b98a', mancha: '#b9785c', relevo: .22, grao: .8, contorno: .8, borda: '#ffe9c9', lustro: .35, pinta: 'cor *= .82 + .22 * smoothstep(.2, .6, abs(fract(vUv.x * 90.) - .5) * 2.);' }, undefined, 90, 10); }
  const g = new THREE.CylinderGeometry(.3, .3, .1, 6), C = 520, dado = Array.from({ length: C }, () => { const f = fibras[Math.floor(v.sorte() * N)], c = new THREE.CatmullRomCurve3(f), u = v.sorte(), p = c.getPointAt(u), d = v.naEsfera(); return { p: p.addScaledVector(d, .36), d, k: v.sorte(), s: v.entre(.5, 1.25) }; });
  const cris = soltos(v, C, { cor: '#f4f8ff', mancha: '#a9c8e6', raio: 1, luz: .06, relevo: .1, contorno: 1.3, borda: '#ffffff', lustro: 1, forma2: g }), ca = soltos(v, 60, { cor: '#ffb06a', raio: .14, luz: .6 }), caP = Array.from({ length: 60 }, () => v3(v.entre(-7, 7), v.entre(-4, 4), v.entre(-2, 4))), up = v3(0, 1, 0);
  const cel = v.casca(bola(1.25, 22), { cor: '#d68fa8', opaco: .2, relevo: .3, grao: .8, mole: .5, onda: .25, contorno: 1.1, borda: '#ffe0ea' }, { em: [3.4, 1.6, 1.4], escala: [1.5, .8, 1] }); v.malha(bola(.5, 10), { cor: '#8a4f7f', relevo: .4, grao: 1.4 }, { em: [3.4, 1.6, 1.4] });
  v.ponto('colageno', () => new THREE.CatmullRomCurve3(fibras[7]).getPointAt(.45)); v.ponto('cristal', () => dado[5].p); v.ponto('osteocito', cel); v.ponto('calcio', () => caP[4]);
  return (t, f) => { cris.mover((i, o) => { const d = dado[i], k = trecho(f, .05 + d.k * .55, .3 + d.k * .6); o.position.copy(d.p); o.quaternion.setFromUnitVectors(up, d.d); o.scale.setScalar(k * d.s + .001); }); ca.mover((i, o) => { o.position.copy(caP[i]).add(passeio(i, t, .3)).lerp(dado[i * 7].p, trecho(f, .1 + i * .008, .5 + i * .008)); o.scale.setScalar(1 - trecho(f, .4 + i * .008, .55 + i * .008)); }); };
};

export const agua: Mergulho = {
  id: 'summary-biologia-composicao-quimica-celular-compostos-inorganicos', materia: 'biologia', nome: 'Por dentro da água',
  atos: [
    { trilho: 'Água', quando: 'Água líquida', onde: 'Entre as moléculas', titulo: ['Ela nunca', 'está sozinha.'], tom: 'gota', lugar: liquido, dura: 11,
      texto: 'O oxigênio, em vermelho, puxa mais os elétrons que os hidrogênios. A molécula fica com um lado negativo e outro positivo: é polar. O lado positivo de uma gruda no negativo da vizinha. Essas pontes de hidrogênio se rompem e se refazem o tempo todo.',
      gancho: 'Jogar um íon aqui dentro',
      planos: [{ u: 0, de: [2.6, 2, 11], para: [0, 0, 0] }, { u: .6, de: [1.4, .9, 6], para: [.2, .3, .4] }, { u: 1, de: [-1, 1.2, 7.6], para: [.2, .2, 0] }],
      rotulos: [{ t: 'Oxigênio', em: 'oxigenio', d: 2.4, nota: 'É mais eletronegativo: os elétrons da ligação passam mais tempo perto dele, e ele fica parcialmente negativo.' }, { t: 'Hidrogênio', em: 'hidrogenio', d: 2.2, nota: 'Fica parcialmente positivo. Os dois formam um ângulo de cerca de 104,5° com o oxigênio.' }, { t: 'Ponte de hidrogênio', em: 'ponte', d: 2.4, nota: 'Fraca sozinha, forte em conjunto. É por causa dela que a água demora a esquentar e a evaporar.' }] },
    { trilho: 'Cátion', quando: 'Perto de um íon positivo', onde: 'Em volta do sódio', titulo: ['A água', 'se vira.'], tom: 'gota', lugar: ions, dura: 10,
      texto: 'Aproxime um íon positivo, como o Na⁺. As moléculas de água giram até encostar nele o lado do oxigênio, que é negativo. Elas fazem uma roda em volta e o isolam dos outros íons. As águas mais distantes continuam viradas para qualquer lado.',
      gancho: 'E se a carga for negativa?',
      planos: [{ u: 0, de: [-1, 2.4, 10.6], para: [-2.6, 0, 0] }, { u: 1, de: [-2.2, 1.2, 6.8], para: [-3.5, 0, 0] }],
      rotulos: [{ t: 'Íon sódio, Na⁺', em: 'cation', d: 3, nota: 'Perdeu um elétron, por isso é positivo. No corpo, trabalha no equilíbrio de água e no impulso nervoso.' }, { t: 'Oxigênio para dentro', em: 'oxi', d: 2.4, nota: 'A camada de água em volta do íon se chama camada de solvatação, ou de hidratação.' }],
      previsao: { pergunta: 'Que lado da água se volta para um íon negativo?', opcoes: ['O dos hidrogênios', 'O do oxigênio'], certa: 0, porque: 'Os hidrogênios têm carga parcial positiva, e cargas opostas se atraem.' } },
    { trilho: 'Ânion', quando: 'Perto de um íon negativo', onde: 'Em volta do cloreto', titulo: ['Agora é', 'o outro lado.'], tom: 'gota', lugar: ions, dura: 10,
      texto: 'Diante do Cl⁻, a mesma molécula vira ao contrário e aproxima os hidrogênios. É por ter dois lados que a água acomoda cargas opostas. Por isso ela dissolve sais e moléculas polares e serve de meio para as reações da célula, do sangue e da seiva.',
      gancho: 'Ver um cristal sumir',
      planos: [{ u: 0, de: [-2.2, 1.2, 6.8], para: [-3.5, 0, 0] }, { u: .45, de: [1, 1.8, 10], para: [1, 0, 0] }, { u: 1, de: [4.8, 1, 7], para: [3.5, 0, -.5] }],
      rotulos: [{ t: 'Íon cloreto, Cl⁻', em: 'anion', d: 3, nota: 'Ganhou um elétron. É maior que o sódio, por isso cabem mais águas em volta dele.' }, { t: 'Hidrogênio para dentro', em: 'hid', d: 2.4, nota: 'Só um dos dois hidrogênios costuma apontar direto para o íon.' }] },
    { trilho: 'Dissolver', quando: 'Sal de cozinha na água', onde: 'Na quina do cristal', titulo: ['O sal', 'se desmancha.'], tom: 'gota', lugar: cristal, dura: 13,
      texto: 'No cristal de sal, sódio e cloreto se prendem uns aos outros. A água ataca pelas quinas, onde cada íon tem menos vizinhos. Várias moléculas o cercam, puxam e levam embora. Nada foi destruído: os íons estão todos ali, separados e embrulhados em água.',
      gancho: 'Subir com a água pela planta',
      planos: [{ u: 0, de: [5.4, 4.2, 11], para: [0, 0, -1] }, { u: .5, de: [5.4, 3.8, 10.4], para: [.8, .6, -.4] }, { u: 1, de: [5.6, 3, 13], para: [1, .8, 0] }],
      rotulos: [{ t: 'Cristal de NaCl', em: 'cristal', d: 4.4, nota: 'Íons alternados nas três direções. Seco, ele não conduz corrente; dissolvido, conduz, porque os íons ficam livres.' }, { t: 'Íon levado pela água', em: 'quina', d: 3, nota: 'Dissolvidos assim, os sais trabalham: K⁺ e Na⁺ no nervo, Ca²⁺ na contração, Mg²⁺ na clorofila.' }],
      previsao: { pergunta: 'Óleo também se dissolve na água?', opcoes: ['Sim, é só mexer mais', 'Não, ele é apolar'], certa: 1, porque: 'Sem carga nem polos, o óleo não tem onde a água segurar. Ela prefere se ligar a si mesma, e o óleo se separa.' } },
    { trilho: 'Coluna', quando: 'Da raiz até a folha', onde: 'Dentro do xilema', titulo: ['Uma corda', 'de água.'], tom: 'seiva', lugar: xilema, dura: 11,
      texto: 'Este é um vaso do xilema, visto por dentro. A água se prende a si mesma, a coesão, e também à parede, a adesão. Quando uma molécula evapora na folha, ela puxa a seguinte, e a fila inteira sobe da raiz. A evaporação ainda leva calor e resfria a planta.',
      gancho: 'E o sal que não se dissolve?',
      planos: [{ u: 0, de: [.3, -5.2, .6], para: [0, 6, -.4] }, { u: 1, de: [.9, -3.4, 1.5], para: [-.4, 3, -1.3] }],
      rotulos: [{ t: 'Coesão', em: 'coluna', d: 3.4, nota: 'Água presa à água. É também o que cria a tensão superficial, em que um inseto consegue andar.' }, { t: 'Adesão', em: 'adesao', d: 3.4, nota: 'Água presa à celulose e à lignina da parede. Ajuda a coluna a não escorregar de volta.' }, { t: 'Parede do vaso', em: 'parede', d: 4, nota: 'São células mortas e ocas. O anel mais grosso impede o vaso de murchar com a sucção.' }] },
    { trilho: 'Osso', quando: 'Sal insolúvel', onde: 'Dentro do osso', titulo: ['Sal que', 'sustenta.'], tom: 'nucleo', lugar: osso, dura: 11,
      texto: 'Nem todo sal fica dissolvido. No osso, o cálcio e o fosfato formam cristais entre fibras de colágeno. A fibra dá resistência a puxões, o cristal dá dureza. Quando falta cálcio no sangue, o corpo retira daqui. Nas conchas, quem endurece é o carbonato.',
      gancho: '',
      planos: [{ u: 0, de: [2.6, 1.6, 9.4], para: [0, 0, -1] }, { u: .6, de: [.8, 1, 5.4], para: [0, .1, -.6] }, { u: 1, de: [-2, 1.8, 7.6], para: [.4, .2, -1] }],
      rotulos: [{ t: 'Colágeno', em: 'colageno', d: 3.6, nota: 'Proteína em forma de corda. Sem ela o osso seria duro, mas quebradiço como giz.' }, { t: 'Cristal de fosfato', em: 'cristal', d: 2.6, nota: 'Fosfato de cálcio. O mesmo mineral endurece os dentes, e o flúor deixa o esmalte ainda mais resistente.' }, { t: 'Célula do osso', em: 'osteocito', d: 3.6, nota: 'O osso é um tecido vivo: células retiram e repõem mineral a vida toda.' }] },
  ],
  fecho: 'Dois lados com cargas opostas explicam quase tudo: a água se prende a si mesma, sobe pela planta, resfria o corpo e dissolve sais. O sal que ela não dissolve vira osso e concha.',
};
