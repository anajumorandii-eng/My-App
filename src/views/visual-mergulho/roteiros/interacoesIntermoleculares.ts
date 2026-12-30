import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { poeira, vista } from '../pecasGenetica';
import { cadeia, CARGA, emVolta, formaDaCarga, molecula, MOLECULA, poeMolecula, pontilhado, seta, termometro, TETRA, type Atomo, type Elo } from '../pecasQuimica';

const { sin, cos, PI } = Math, ANG = 104.5 * PI / 180, OH = .82;
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;
/** Água com o primeiro hidrogênio em +x: dá para mirar esse hidrogênio no vizinho. */
const AGUA = emVolta('O', ['H', 'H'], [v3(1, 0, 0), v3(cos(ANG), sin(ANG), 0)], OH);
/** Gira o grupo para que +x olhe para `x` e o plano da molécula contenha `lado`. */
const mira = (g: THREE.Object3D, x: THREE.Vector3, lado: THREE.Vector3) => { const X = x.clone().normalize(), Y = lado.clone().addScaledVector(X, -lado.dot(X)).normalize(); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, X.clone().cross(Y))); };

const dentro: Lugar = v => {
  const po = poeira(v, 150, '#d8f0ff', .016), G = v.grupoVazio({ em: [6.2, -1, 0], gira: [-.25, 0, 0] }), n = 6, R = 1.42, P = Array.from({ length: n }, (_, i) => v3(cos(i * PI / 3 + .3) * R, sin(i * PI / 3 + .3) * R, (i % 2 ? 1 : -1) * .22)), M = P.map((p, i) => { const g = v.grupoVazio({ em: [p.x, p.y, p.z], pai: G }); mira(g, P[(i + 1) % n].clone().sub(p), p.clone().add(v3(0, 0, (i % 2 ? 1.4 : -1.4)))); poeMolecula(v, AGUA.a, AGUA.l, { pai: g, escala: .72 }, 1.15); return { g, q: g.quaternion.clone(), e: v.naEsfera(1) }; }), pt = pontilhado(v, n, 5, .034, {}, { pai: G }), a = v3(), b = v3(), Q = new THREE.Quaternion();
  v.ponto('dentro', () => M[1].g.localToWorld(v3(.3, .15, .2))); v.ponto('entre', () => G.localToWorld(P[5].clone().lerp(P[0], .62).add(v3(.1, 0, .2)))); v.ponto('inteira', () => M[3].g.localToWorld(v3(0, 0, .3)));
  return t => { po(t); const u = ciclo(t, 14, .3), k = suave(trecho(u, .42, .78)) * (1 - suave(trecho(u, .94, 1))), tr = .02 + .05 * trecho(u, .3, .45); G.rotation.z = .08 * sin(t * .3); M.forEach((m, i) => { m.g.position.copy(P[i]).multiplyScalar(1 + k * .75).addScaledVector(m.e, tr * sin(t * 9 + i * 2) + k * .45); m.g.quaternion.copy(m.q).multiply(Q.setFromAxisAngle(m.e, k * 2.6 + .06 * sin(t * 1.3 + i))); m.g.updateMatrix(); }); for (let i = 0; i < n; i++) { a.set(OH, 0, 0).applyMatrix4(M[i].g.matrix); b.copy(M[(i + 1) % n].g.position); pt(i, a, b, 1 - trecho(k, 0, .22)); } };
};

const london: Lugar = v => {
  const po = poeira(v, 150, '#e8e0ff', .016), S = [4.8, 7.3].map((x, j) => { const g = v.grupoVazio({ em: [x, -.45, 0], escala: .84 }); v.malha(bola(1.15, 60), { cor: '#a8f0c8', opaco: .5, contorno: 1.1, borda: '#ffffff', lustro: 1, relevo: .02, luz: .15, pinta: `float q = vG.x / 1.15 * sin(tempo * 1.3 - ${j ? '.5' : '0.'}); cor = mix(cor, q > 0. ? vec3(1., .2, .14) : vec3(.14, .38, 1.), smoothstep(.02, .85, abs(q)));` }, { pai: g, ordem: 8 }); v.malha(bola(.2, 26), { cor: '#ffb05a', luz: .5, contorno: .5, relevo: 0 }, { pai: g }); const n = 36, E = Array.from({ length: n }, () => ({ e: v.naEsfera(1), r: v.entre(.45, 1), w: v.entre(.5, 1.3), f: v.entre(0, 6) })), m = v.muitas(bola(.035, 10), { cor: '#e0faff', luz: 1.5, contorno: 0, relevo: 0 }, n, () => {}, { pai: g }), o = new THREE.Object3D(); return { g, x, roda: (t: number) => { const d = sin(t * 1.3 - (j ? .5 : 0)) * .32; E.forEach((q, i) => { o.position.copy(q.e).applyAxisAngle(v3(.3, 1, .2).normalize(), t * q.w + q.f).multiplyScalar(q.r * .85); o.position.x += d * (1 - o.position.x * o.position.x); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; } }; }), pt = pontilhado(v, 3, 5, .035);
  const H = (['F', 'Cl', 'Br', 'I'] as const).map((s, i) => { const d = [.27, .4, .46, .52][i], g = v.grupoVazio({ em: [4.15 + i * 1.32, -2.4, .1], escala: .62 }); poeMolecula(v, [[s, -d, 0, 0], [s, d, 0, 0]], [[0, 1]], { pai: g }, .92); return g; }), a = v3(), b = v3();
  v.ponto('menos', () => S[0].g.localToWorld(v3(-.75, .75, .3))); v.ponto('mais', () => S[1].g.localToWorld(v3(-.1, 1.05, .3))); v.ponto('pequena', () => v3(4.15, -2.2, .3)); v.ponto('grande', () => v3(8.11, -2.08, .3));
  return t => { po(t); const f = Math.abs(sin(t * 1.3 - .25)); S.forEach((s, j) => { s.roda(t); s.g.position.x = s.x + (j ? -1 : 1) * .08 * f; }); for (let i = 0; i < 3; i++) { const y = -.45 + (i - 1) * .26, k = i === 1 ? .98 : .93; pt(i, a.set(S[0].g.position.x + k, y, .1), b.set(S[1].g.position.x - k, y, .1), f); } H.forEach((g, i) => { g.rotation.y = .4 * sin(t * .5 + i); g.rotation.z = .12 * sin(t * .7 + i); }); };
};

const dipolos: Lugar = v => {
  const po = poeira(v, 150, '#e0ffe8', .016), hcl: Atomo[] = [['H', -.62, 0, 0], ['Cl', .24, 0, 0]], n = 12, m1 = v.muitas(molecula(hcl, [[0, 1]], .82, 30), MOLECULA, n, () => {}), m2 = v.muitas(formaDaCarga(hcl, [1, -1], 1.6, 28), CARGA, n, () => {}, { ordem: 8 }), P = Array.from({ length: n }, (_, i) => { const c = i % 3, l = Math.floor(i / 3), s = l % 2 ? -1 : 1; return { p: v3(4.45 + c * 1.52 + (l % 2) * .4, .15 - l * .82, (i * 7 % 5 - 2) * .1), s, a: v.entre(-2.6, 2.6), b: v.entre(-1, 1), f: v.entre(0, 6) }; }), pt = pontilhado(v, 8, 4, .034), o = new THREE.Object3D(), pontas = P.map(() => [v3(), v3()] as const);
  v.ponto('pos', () => pontas[4][0]); v.ponto('neg', () => pontas[2][1]); v.ponto('atrai', () => pontas[6][1].clone().lerp(pontas[7][0], .5)); return t => { po(t); const u = ciclo(t, 13, .66), k = suave(trecho(u, .12, .5)) * (1 - suave(trecho(u, .94, 1))); P.forEach((q, i) => { o.position.copy(q.p); o.position.y += .03 * sin(t * 1.1 + q.f); o.rotation.set(0, q.b * (1 - k) + .08 * sin(t + q.f), (q.s < 0 ? PI : 0) + q.a * (1 - k) + .07 * sin(t * 1.4 + q.f)); o.scale.setScalar(.8); o.updateMatrix(); m1.setMatrixAt(i, o.matrix); m2.setMatrixAt(i, o.matrix); pontas[i][0].set(-.98, 0, 0).applyMatrix4(o.matrix); pontas[i][1].set(.98, 0, 0).applyMatrix4(o.matrix); }); m1.instanceMatrix.needsUpdate = m2.instanceMatrix.needsUpdate = true; for (let l = 0, j = 0; l < 4; l++) for (let c = 0; c < 2; c++, j++) { const x = l * 3 + c, s = P[x].s; pt(j, pontas[x][s > 0 ? 1 : 0], pontas[x + 1][s > 0 ? 0 : 1], trecho(k, .7, 1)); } };
};

const hidrogenio: Lugar = v => {
  const po = poeira(v, 150, '#d8f8ff', .016), G = v.grupoVazio({ em: [6.25, -1.3, -.2], escala: .84 }), D = 1.85, forma = formaDaCarga(AGUA.a, [-1, 1, 1], 1.9, 36), coloca = (em: THREE.Vector3, x: THREE.Vector3, lado: THREE.Vector3) => { const g = v.grupoVazio({ em: [em.x, em.y, em.z], pai: G, escala: .86 }); mira(g, x, lado); poeMolecula(v, AGUA.a, AGUA.l, { pai: g }, 1); v.malha(forma, { ...CARGA, opaco: .32 }, { pai: g, ordem: 8 }); return g; };
  coloca(v3(), TETRA[0], TETRA[1]); const viz = TETRA.map((d, i) => i < 2 ? coloca(d.clone().multiplyScalar(D), d.clone().add(TETRA[(i + 1) % 2 + 2].clone().multiplyScalar(-1.2)), d) : coloca(d.clone().multiplyScalar(D), d.clone().negate(), v3(0, i === 2 ? -1 : 1, .4))), pt = pontilhado(v, 4, 5, .036, {}, { pai: G }); TETRA.forEach((d, i) => { const a = d.clone().multiplyScalar(i < 2 ? .92 : .42), b = d.clone().multiplyScalar(i < 2 ? D - .42 : D - .92); pt(i, a, b); });
  v.ponto('ponte', () => G.localToWorld(TETRA[0].clone().multiplyScalar(1.18).add(v3(.1, 0, 0)))); v.ponto('o', () => G.localToWorld(v3(-.1, 0, .5))); v.ponto('h', () => viz[2].localToWorld(v3(OH, 0, .2))); return t => { po(t); G.rotation.set(.12, t * .2, 0); };
};

const ebulicao: Lugar = v => {
  const po = poeira(v, 150, '#ffe0d0', .018), H = 2.7, Y = -2.5, f = (c: number) => (c + 200) / 320, ch4 = emVolta('C', ['H', 'H', 'H', 'H'], TETRA, .62), s = 92 * PI / 360, h2s = emVolta('S', ['H', 'H'], [v3(sin(s), -cos(s), 0), v3(-sin(s), -cos(s), 0)], .8), w = 104.5 * PI / 360, h2o = emVolta('O', ['H', 'H'], [v3(sin(w), -cos(w), 0), v3(-sin(w), -cos(w), 0)], .72);
  const L = ([[4.35, -161, ch4, '#7ad0ff'], [6.15, -60, h2s, '#ffd04a'], [7.95, 100, h2o, '#ff4a3a']] as const).map(([x, c, m, cor]) => { const T = termometro(v, H, { em: [x, Y, 0] }, cor, .13), g = v.grupoVazio({ em: [x - .55, Y + T.y(f(c)), .3], escala: .62 }); poeMolecula(v, m.a, m.l, { pai: g }, .95); return { T, c, g, x }; }); const zero = Y + L[0].T.y(f(0)); v.tubo([v3(3.7, zero, -.1), v3(6, zero, -.1), v3(8.6, zero, -.1)], .012, { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0, opaco: .6 }, {}, 20, 8);
  (['ch4', 'h2s', 'h2o'] as const).forEach((n, i) => v.ponto(n, () => v3(L[i].x + .2, Y + L[i].T.y(f(L[i].c)) + .05, .2))); v.ponto('zero', () => v3(3.75, zero, 0)); return t => { po(t); const u = ciclo(t, 11, .8), k = suave(trecho(u, .05, .45)); L.forEach(({ T, c, g }, i) => { const q = mistura(.02, f(c), k) + .004 * sin(t * 2 + i); T.marca(q); g.position.y = Y + T.y(q) + .04 * sin(t + i); g.rotation.set(.2 * sin(t * .6 + i), t * .5 + i, 0); }); };
};

const contato: Lugar = v => {
  const po = poeira(v, 150, '#ffe8c0', .018), c = cadeia(5), PELE: Partial<OpcoesDoTecido> = { lustro: 1.2 }, k = 1.08, neo: Atomo[] = [['C', 0, 0, 0]], nl: Elo[] = []; TETRA.forEach((d, i) => { const p = d.clone().multiplyScalar(.62), j = neo.length; neo.push(['C', p.x, p.y, p.z]); nl.push([0, j]); TETRA.forEach((e, m) => { if (m !== i) { neo.push(['H', p.x - e.x * .44, p.y - e.y * .44, p.z - e.z * .44]); nl.push([j, neo.length - 1]); } }); });
  const A = [0, 1].map(i => v.grupoVazio({ em: [6.2, 0, 0], gira: [i ? PI : 0, 0, 0] })), B = [0, 1].map(() => v.grupoVazio({ em: [6.2, -2.15, 0] })); A.forEach(g => poeMolecula(v, c.a, c.l, { pai: g }, k, PELE)); B.forEach(g => poeMolecula(v, neo, nl, { pai: g }, k, PELE)); const LUZ: OpcoesDoTecido = { cor: '#ffd04a', soma: true, luz: .4, opaco: .75, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 1.6);' }, z1 = v.malha(bola(1, 30), LUZ, { em: [6.2, -.08, .35], escala: [1.65, .2, .4], ordem: 11 }), z2 = v.malha(bola(1, 30), LUZ, { em: [6.2, -2.15, .35], escala: [.22, .34, .4], ordem: 11 });
  v.ponto('reta', () => A[0].localToWorld(v3(-1, .35, .3))); v.ponto('zona', () => v3(6.9, -.08, .6)); v.ponto('bola', () => B[0].localToWorld(v3(-.2, .7, .3))); v.ponto('pouco', () => v3(6.2, -2.1, .6)); return t => { po(t); const u = ciclo(t, 11, .7), s = suave(trecho(u, .05, .42)) * (1 - suave(trecho(u, .93, 1))), q = .02 * sin(t * 2.2); A.forEach((g, i) => { g.position.y = -.08 + (i ? -1 : 1) * (mistura(.95, .52, s) + q); g.position.x = 6.2 + (i ? .2 : -.2) * (1 - s); g.rotation.x = (i ? PI : 0) + .12 * sin(t * .5 + i); }); B.forEach((g, i) => { g.position.x = 6.2 + (i ? 1 : -1) * (mistura(1.5, 1.06, s) + q); g.rotation.set(.2 * sin(t * .4 + i), t * .3 * (i ? -1 : 1), 0); }); z1.scale.set(1.65 * s + .001, .2 * s + .001, .4); z2.scale.set(.2 * s + .001, .34 * s + .001, .4); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const interacoesIntermoleculares: Mergulho = {
  id: 'summary-quimica-interacoes-intermoleculares', materia: 'quimica', nome: 'O que segura uma molécula na outra',
  atos: [
    { trilho: 'Dentro e entre', quando: 'Quando a água ferve', onde: 'Num grupo de seis moléculas', titulo: ['Solta a vizinha,', 'não se parte.'], tom: 'profundo', lugar: dentro, dura: 14,
      texto: 'Dentro da molécula, ligações covalentes prendem o hidrogênio ao oxigênio. Entre uma molécula e outra, a atração é bem mais fraca: são os pontinhos. Ao ferver, é só ela que se rompe. O vapor continua sendo H₂O, e não hidrogênio e oxigênio soltos.',
      gancho: 'E quem é apolar, se atrai como?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ligação covalente', em: 'dentro', d: 4, nota: 'Fica dentro da molécula. A fervura não a rompe.' }, { t: 'Interação entre vizinhas', em: 'entre', d: 4, nota: 'É ela que decide a que temperatura a água ferve.' }, { t: 'Molécula inteira', em: 'inteira', d: 4, nota: 'Sai para o vapor sem perder nenhum átomo.' }] },
    { trilho: 'London', quando: 'Por um instante', onde: 'Entre moléculas apolares', titulo: ['Um desequilíbrio', 'que contagia.'], tom: 'nucleo', lugar: london, dura: 12,
      texto: 'Os elétrons se mexem sem parar. Por um instante, sobram de um lado, e a molécula ganha dois polos. A vizinha sente e se desequilibra junto. As duas se atraem, e logo tudo muda de lado. Quanto mais elétrons, mais forte: F₂ é gás, Br₂ é líquido, I₂ é sólido.',
      gancho: 'E se os polos forem fixos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Dipolo do instante', em: 'menos', d: 4, nota: 'Dura quase nada, mas se refaz o tempo todo.' }, { t: 'Dipolo induzido', em: 'mais', d: 4, nota: 'A nuvem da vizinha se desloca em resposta à primeira.' }, { t: 'F₂: gás', em: 'pequena', d: 4, nota: 'São poucos elétrons, e a atração é fraca.' }, { t: 'I₂: sólido', em: 'grande', d: 4, nota: 'São 106 elétrons numa nuvem grande, fácil de deformar.' }] },
    { trilho: 'Dipolo', quando: 'Em moléculas polares', onde: 'No HCl', titulo: ['O lado azul', 'busca o vermelho.'], tom: 'linfa', lugar: dipolos, dura: 13,
      texto: 'No HCl os polos são permanentes: o cloro é sempre o lado negativo. As moléculas giram até que o positivo de uma encontre o negativo da outra. É a interação dipolo-dipolo, mais forte que a de London entre moléculas de tamanho parecido.',
      gancho: 'Existe uma versão mais forte?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Lado positivo', em: 'pos', d: 4, nota: 'É o hidrogênio, que ficou com menos elétrons.' }, { t: 'Lado negativo', em: 'neg', d: 4, nota: 'É o cloro, que puxa o par de elétrons para si.' }, { t: 'Atração', em: 'atrai', d: 4, nota: 'As forças de London também agem aqui, somadas a esta.' }] },
    { trilho: 'Hidrogênio', quando: 'Com F, O ou N', onde: 'Em volta de uma água', titulo: ['Uma molécula,', 'quatro apoios.'], tom: 'agua', lugar: hidrogenio, dura: 12,
      texto: 'Quando o hidrogênio está ligado a flúor, oxigênio ou nitrogênio, ele fica quase sem elétrons e é atraído pelo par livre da vizinha. É a ligação de hidrogênio, a mais forte das três. Cada água pode fazer quatro: duas pelos hidrogênios e duas pelo oxigênio.',
      gancho: 'Quanto isso pesa na fervura?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ligação de hidrogênio', em: 'ponte', d: 4, nota: 'Apesar do nome, é uma atração entre moléculas.' }, { t: 'Oxigênio', em: 'o', d: 4, nota: 'Tem dois pares livres e recebe dois hidrogênios.' }, { t: 'Hidrogênio da vizinha', em: 'h', d: 4, nota: 'Só vale se ele estiver preso a F, O ou N.' }],
      previsao: { pergunta: 'O H₂S pesa mais que a água. Ele ferve acima dela?', opcoes: ['Sim, pois pesa mais', 'Não, ele não faz essa ligação'], certa: 1, porque: 'O enxofre não é F, O nem N. O H₂S ferve a cerca de −60 °C, e a água a 100 °C.' } },
    { trilho: 'Fervura', quando: 'Ao comparar três', onde: 'CH₄, H₂S e H₂O', titulo: ['Mais atração,', 'mais calor.'], tom: 'torax', lugar: ebulicao, dura: 11,
      texto: 'Ferver é separar moléculas. O metano, apolar, só tem forças de London e ferve a −161 °C. O H₂S é polar e ferve a −60 °C. A água faz ligações de hidrogênio e só ferve a 100 °C, mesmo sendo mais leve que o H₂S. O tipo de interação pesou mais que a massa.',
      gancho: 'E se a interação for a mesma?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CH₄: −161 °C', em: 'ch4', d: 4, nota: 'Só forças de London, e com poucos elétrons.' }, { t: 'H₂S: −60 °C', em: 'h2s', d: 4, nota: 'Dipolo-dipolo e London, sem ligação de hidrogênio.' }, { t: 'H₂O: 100 °C', em: 'h2o', d: 4, nota: 'Ligações de hidrogênio, até quatro por molécula.' }, { t: '0 °C', em: 'zero', d: 4, nota: 'A linha branca marca o zero grau nos três termômetros.' }] },
    { trilho: 'Contato', quando: 'Com a mesma fórmula', onde: 'Em dois C₅H₁₂', titulo: ['Quem encosta mais', 'segura mais.'], tom: 'bancada', lugar: contato, dura: 11,
      texto: 'As duas têm a mesma fórmula e só forças de London. A cadeia reta encosta na vizinha de ponta a ponta e ferve a 36 °C. A ramificada parece uma bola, toca num ponto só e ferve a 9,5 °C.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pentano: 36 °C', em: 'reta', d: 4, nota: 'A cadeia reta oferece uma superfície comprida.' }, { t: 'Muito contato', em: 'zona', d: 4, nota: 'Mais área encostada, mais dipolos induzidos ao mesmo tempo.' }, { t: 'Neopentano: 9,5 °C', em: 'bola', d: 4, nota: 'Nome oficial: 2,2-dimetilpropano. É isômero do pentano.' }, { t: 'Pouco contato', em: 'pouco', d: 4, nota: 'Por isso, quanto mais ramificado, menor a ebulição.' }] },
  ],
  fecho: 'Veja primeiro o tipo de interação, depois o tamanho e, por fim, a forma da molécula.',
};
