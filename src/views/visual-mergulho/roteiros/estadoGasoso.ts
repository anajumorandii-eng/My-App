import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, gramado, poeira, vista } from '../pecasGenetica';
import { chama, molecula, MOLECULA, pontilhado, seta, termometro, vidro } from '../pecasQuimica';
import { escritos, FORMULA, letreiros } from '../pecasMedida';
import { gas, seringa } from '../pecasLaboratorio';

const { sin, PI } = Math, ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1, N2 = () => molecula(FORMULA.N2[0], FORMULA.N2[1], .9, 14), GAS: OpcoesDoTecido = { ...MOLECULA, luz: .12 };
const jarro = (v: Parameters<Lugar>[0], x: number, Y: number, R: number, T: number, o: Partial<OpcoesDoTecido> = {}) => vidro(v, [[.01, .03], [R, .03], [R + .04, .1], [R + .04, T], [R, T + .05], [.01, T + .05]], { em: [x, Y, 0] }, { opaco: .08, ...o });

const vazio: Lugar = v => {
  const Y = -2.8, X = 6.1, R = 1.45, T = 2.95; chao(v, Y, '#1e2a5a', '#0c1230'); const po = poeira(v, 120, '#d8e0ff', .016); jarro(v, X, Y, R, T); const g = gas(v, N2(), GAS, 46, R * .93, .3, { em: [X, Y, 0], ordem: 7 }), n = 26, B = Array.from({ length: n }, () => ({ a: v.entre(0, PI * 2), y: v.entre(.25, T - .2), f: v.sorte(), w: v.entre(.5, .9) })), bate = v.muitas(new THREE.TorusGeometry(1, .14, 8, 40), { cor: '#8ae8ff', luz: 1.2, soma: true, contorno: 0, relevo: 0, opaco: .7 }, n, () => {}, { em: [X, Y, 0], ordem: 10 }), o = new THREE.Object3D();
  for (const [a, b] of [[v3(X + R + .12, Y + 1.5, 0), v3(X + R + .72, Y + 1.5, 0)], [v3(X - R - .12, Y + 1.5, 0), v3(X - R - .72, Y + 1.5, 0)], [v3(X, Y + T + .14, 0), v3(X, Y + T + .68, 0)]] as const) seta(v, a, b, .038, '#ffe08a'); letreiros(v, [['P', X + R + .45, Y + 1.85, 0]], .4, '#ffe08a', {}, 1.4); v.ponto('m', () => v3(X - .4, Y + 1.9, .8)); v.ponto('b', () => v3(X + R * .8, Y + .9, 1.1)); v.ponto('v', () => v3(X + .1, Y + .6, .6));
  return t => { po(t); g(t * 1.5, .2, T - .15); B.forEach((q, i) => { const u = (q.f + t * q.w * .5) % 1; o.position.set(sin(q.a) * (R + .02), q.y, Math.cos(q.a) * (R + .02)); o.rotation.set(0, q.a, 0); o.scale.setScalar(u < .35 ? .03 + u * .45 : .0001); o.updateMatrix(); bate.setMatrixAt(i, o.matrix); }); bate.instanceMatrix.needsUpdate = true; };
};

const boyle: Lugar = v => {
  const Y = -2.95, X = 6.2, H = 4.1; chao(v, Y, '#5a2a30', '#260e14'); const po = poeira(v, 120, '#ffd8d8', .018), S = seringa(v, H, { em: [X, Y + .06, 0] }, 2.4), g = gas(v, N2(), GAS, 34, S.R * .84, .23, { pai: S.G, ordem: 7 }), alt = (V: number) => S.piso + (S.teto - S.piso) * V / 2; v.malha(new THREE.CylinderGeometry(.13, .13, .16, 30), { cor: '#d83a3a', contorno: .6, borda: '#ffd0d0', lustro: 1, relevo: 0 }, { em: [X, Y + .1, 0] });
  v.muitas(new THREE.BoxGeometry(1, .014, .014), { cor: '#ffffff', luz: .6, contorno: 0, relevo: 0 }, 4, (i, o) => { o.position.set(X + S.R + .2, Y + .06 + alt((i + 1) / 2), .1); o.scale.x = .2; }); letreiros(v, [['0,5 L', X + S.R + .66, Y + .06 + alt(.5), .1], ['1 L', X + S.R + .6, Y + .06 + alt(1), .1], ['2 L', X + S.R + .6, Y + .06 + alt(2), .1]], .23, '#ffffff', {}, 3); const P = escritos(v, ['1 atm', '2 atm', '4 atm'], .42, '#ffe08a', {}, 3.2), F = v.grupoVazio({ em: [X, 0, 0] }); seta(v, v3(-S.R - .5, .9, 0), v3(-S.R - .5, .1, 0), .045, '#ff8a6a', { pai: F });
  let y = 1; v.ponto('emb', () => v3(X, y + .1, .5)); v.ponto('gas', () => v3(X - .2, Y + (y - Y) * .55, .5)); v.ponto('b', () => v3(X, Y + .16, .3)); return t => { po(t); const u = ciclo(t, 15, .84), V = u < .5 ? mistura(mistura(2, 1, trecho(u, .12, .22)), .5, trecho(u, .4, .5)) : mistura(.5, 2, trecho(u, .92, 1)), h = alt(V); S.poe(h); y = Y + .06 + h; F.position.y = y - .1; g(t * 1.3, S.piso - .04, h - .06); [Math.abs(V - 2) < .02, Math.abs(V - 1) < .02, Math.abs(V - .5) < .02].forEach((s, i) => P(i, v3(X - S.R - .95, Math.min(y + .2, .75), .3), s ? 1 : .0001)); };
};

const balao: Lugar = v => {
  const Y = -2.95; gramado(v, Y); const po = poeira(v, 60, '#ffffff', .014), D = 15.454, H = 3.75, k = H / 10, G = v.grupoVazio({ em: [6.65, 0, -.6] }); criatura(v, 'balao', D * k, { pai: G }, { contorno: .4, borda: '#ffffff', lustro: .5, relevo: .02 }); chama(v, .1, .42, { em: [0, -4.05 * k, 0], pai: G }, '#ffa03a');
  const L = (x: number, y: number, n: number, vel: number, cor: string) => { const R = .62; v.malha(bola(R, 40), { cor, opaco: .13, contorno: 1.4, borda: '#ffffff', lustro: 2, relevo: 0 }, { em: [x, y, .4], ordem: 12 }); v.malha(new THREE.TorusGeometry(R, .035, 12, 100), { cor, contorno: .6, borda: '#ffffff', lustro: 1.2, luz: .15, relevo: 0 }, { em: [x, y, .4] }); const g = gas(v, N2(), GAS, n, R * .68, .19, { em: [x, y, .4], ordem: 7 }); return (t: number) => g(t * vel, -R * .6, R * .6); }, a = L(4.35, -.35, 7, 1.6, '#ff8a4a'), b = L(4.35, -2.0, 17, .8, '#4ab0ff');
  letreiros(v, [['dentro: 100 °C', 4.35, .47, .5], ['fora: 20 °C', 4.35, -1.18, .5]], .22, '#ffffff', {}, 6); v.ponto('env', () => v3(6.3 + 0 * G.position.y, G.position.y + .7, .9)); v.ponto('q', () => v3(4.55, -.4, 1)); v.ponto('f', () => v3(4.55, -2.05, 1)); v.ponto('ch', () => v3(6.65, G.position.y - 3.8 * k, 0)); return t => { po(t); G.position.y = -.35 + .1 * sin(t * .4); G.rotation.y = .4 + .08 * sin(t * .2); a(t); b(t); };
};

const rigido: Lugar = v => {
  const Y = -2.85, X = [4.75, 7.2], R = .82, T = 2.45; chao(v, Y, '#4a2a20', '#220e0a'); const po = poeira(v, 120, '#ffe0c0', .018), J = X.map((x, i) => { jarro(v, x, Y, R, T, { opaco: .12, borda: i ? '#ffd0a8' : '#c8e8ff' }); for (const y of [.06, T + .02]) v.malha(new THREE.CylinderGeometry(R + .08, R + .08, .1, 70), { cor: '#8a93a4', mancha: '#5a6274', manchas: .4, relevo: .03, contorno: .5, borda: '#ffffff', lustro: 1.6 }, { em: [x, Y + y, 0] }); const g = gas(v, N2(), GAS, 24, R * .88, .25, { em: [x, Y, 0], ordem: 7 }), n = v.grupoVazio({ em: [x, Y + T + .42, 0] }); v.malha(new THREE.CylinderGeometry(.36, .36, .12, 60).rotateX(PI / 2), { cor: '#f4f6fa', contorno: .4, lustro: .6, relevo: 0 }, { pai: n }); v.malha(new THREE.TorusGeometry(.37, .045, 14, 70), { cor: '#c8a050', contorno: .6, borda: '#fff0c0', lustro: 1.8, relevo: .01 }, { pai: n }); v.malha(new THREE.CylinderGeometry(.05, .05, .2, 20), { cor: '#c8a050', contorno: .6, lustro: 1.6, relevo: 0 }, { em: [0, -.42, 0], pai: n }); v.muitas(new THREE.BoxGeometry(.016, .07, .01), { cor: '#1a2030', contorno: 0, relevo: 0 }, 9, (k, o) => { const a = -2.2 + k * .55; o.position.set(sin(a) * .28, Math.cos(a) * .28, .065); o.rotation.z = -a; }, { pai: n }); const A = v.grupoVazio({ em: [0, 0, .075], pai: n }); v.malha(new THREE.BoxGeometry(.022, .26, .01).translate(0, .1, 0), { cor: '#d82a2a', contorno: 0, relevo: 0, luz: .2 }, { pai: A }); return { g, A }; });
  for (let i = 0; i < 6; i++) chama(v, .08, .34, { em: [X[1] + .5 * sin(i * PI / 3), Y - .02, .95 + .12 * Math.cos(i * PI / 3)] }); letreiros(v, [['1 atm', X[0] + .82, Y + T + .42, 0], ['2 atm', X[1] + .82, Y + T + .42, 0]], .28, '#ffe08a', {}, 3); letreiros(v, [['300 K', X[0], Y + .32, 1.05], ['600 K', X[1], Y + .55, 1.2]], .3, '#ffffff', {}, 3.4); v.ponto('a', () => v3(X[0], Y + 1.5, .7)); v.ponto('b', () => v3(X[1], Y + 1.5, .7)); v.ponto('man', () => v3(X[1], Y + T + .5, .15)); return t => { po(t); J.forEach(({ g, A }, i) => { g(t * (i ? 1.9 : 1.1), .2, T - .12); A.rotation.z = (i ? -.6 : 1) + .03 * sin(t * (i ? 11 : 5)); }); };
};

const kelvin: Lugar = v => {
  const Y = -2.75, H = 3.2, X = 4.55; chao(v, Y, '#1a2a4a', '#080e20'); const po = poeira(v, 100, '#c8e0ff', .016), T = termometro(v, H, { em: [X, Y + .5, 0] }, '#ff4a3a', .11), f = (K: number) => K / 420, L = [[0, '0 K', '−273 °C'], [273, '273 K', '0 °C'], [373, '373 K', '100 °C']] as const; letreiros(v, L.map(([K, a]) => [a, X + .72, Y + .5 + T.y(f(K)) + .02, .1] as const), .25, '#ffe08a', {}, 3); letreiros(v, L.map(([K, , c]) => [c, X - .68, Y + .5 + T.y(f(K)) + .02, .1] as const), .21, '#ffffff', {}, 4);
  const J = 7.05, R = .98, A = 2.6; jarro(v, J, Y, R, A); const g = gas(v, N2(), GAS, 30, R * .9, .27, { em: [J, Y, 0], ordem: 7 }); v.ponto('zero', () => v3(X, Y + .5 + T.y(0), .2)); v.ponto('gelo', () => v3(X, Y + .5 + T.y(f(273)), .2)); v.ponto('gas', () => v3(J, Y + 1.4, .8));
  // O caminho andado é a soma das velocidades de cada instante: congelar o relógio faria as moléculas saltarem.
  let andou = 9, antes = 21; return t => { po(t); const u = ciclo(t, 16, .5), K = 373 * (1 - suave(trecho(u, .55, .8)) + suave(trecho(u, .92, 1))), dt = Math.min(.1, Math.max(0, t - antes)); antes = t; andou += dt * 1.9 * Math.sqrt(Math.max(0, K) / 373); T.marca(f(Math.max(0, K))); g(andou, .2, A - .15); };
};

const limite: Lugar = v => {
  const Y = -2.8, X = [4.75, 7.15], R = .9, T = 2.75; chao(v, Y, '#2a1e4a', '#100a22'); const po = poeira(v, 120, '#e8d8ff', .018); jarro(v, X[0], Y, R, T); jarro(v, X[1], Y, R, T, { borda: '#c8d8ff' }); const g = gas(v, N2(), GAS, 9, R * .88, .27, { em: [X[0], Y, 0], ordem: 7 }), alto = .98; v.malha(new THREE.CylinderGeometry(R * .985, R * .985, .16, 70), { cor: '#8a93a4', mancha: '#5a6274', manchas: .4, relevo: .03, contorno: .5, borda: '#ffffff', lustro: 1.6 }, { em: [X[1], Y + alto + .22, 0] }); v.malha(new THREE.CylinderGeometry(.09, .09, T - alto + .4, 30), { cor: '#a8b0c0', contorno: .5, borda: '#ffffff', lustro: 1.6, relevo: 0 }, { em: [X[1], Y + alto + .3 + (T - alto + .4) / 2, 0] });
  const P: THREE.Vector3[] = []; for (let k = 0; k < 6000 && P.length < 44; k++) { const a = v.entre(0, PI * 2), r = R * .82 * Math.sqrt(v.sorte()), q = v3(sin(a) * r, v.entre(.2, alto), Math.cos(a) * r); if (P.every(p => p.distanceTo(q) > .27)) P.push(q); } const m = v.muitas(N2(), GAS, P.length, () => {}, { em: [X[1], Y, 0], ordem: 7 }), o = new THREE.Object3D(), pares = P.flatMap((p, i) => P.slice(i + 1).flatMap((q, j) => p.distanceTo(q) < .36 ? [[i, i + 1 + j] as const] : [])).slice(0, 50), liga = pontilhado(v, pares.length, 3, .014, { cor: '#c8a8ff' }, { em: [X[1], Y, 0], ordem: 8 }), onde = P.map(p => p.clone());
  letreiros(v, [['quase ideal', X[0], Y + T + .3, 0], ['gás real', X[1] - .0, Y + .02, 1.25]], .28, '#ffffff', {}, 5); v.ponto('l', () => v3(X[0], Y + 1.4, .7)); v.ponto('v', () => v3(X[1] - .3, Y + .55, .85)); v.ponto('a', () => v3(X[1] + .35, Y + .85, .8)); return t => { po(t); g(t * 1.5, .2, T - .15); P.forEach((p, i) => { onde[i].copy(p).add(v3(sin(t * 2 + i), sin(t * 2.3 + i * 2), sin(t * 1.8 + i * 3)).multiplyScalar(.018)); o.position.copy(onde[i]); o.rotation.set(i + t * .3, i * 2 + t * .2, 0); o.scale.setScalar(.27); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; pares.forEach(([a, b], i) => liga(i, onde[a], onde[b], .7 + .3 * sin(t * 2 + i))); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const estadoGasoso: Mergulho = {
  id: 'summary-quimica-o-estado-gasoso', materia: 'quimica', orgaos: ['seringa', 'balao', 'termometro'], nome: 'O empurrão de quem não para',
  atos: [
    { trilho: 'O gás', quando: 'A 1700 km/h', onde: 'Num frasco de ar', titulo: ['Quase tudo', 'é espaço vazio.'], tom: 'nucleo', lugar: vazio, dura: 12,
      texto: 'Num gás, as moléculas ficam longe umas das outras e voam em linha reta até bater. No ar da sala o nitrogênio anda a cerca de 470 metros por segundo. Cada batida na parede é um empurrão minúsculo. Bilhões de bilhões de batidas por segundo são a pressão.',
      gancho: 'E se eu apertar o frasco?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Molécula de N₂', em: 'm', d: 4, nota: 'No gás ideal ela não atrai as outras nem ocupa volume.' }, { t: 'Batida', em: 'b', d: 4, nota: 'É elástica: a molécula volta sem perder energia.' }, { t: 'Vazio', em: 'v', d: 4, nota: 'É por ele que gás se comprime, e líquido quase não.' }] },
    { trilho: 'Boyle', quando: 'Sem mudar a temperatura', onde: 'Numa seringa tampada', titulo: ['Metade do espaço,', 'dobro do empurrão.'], tom: 'torax', lugar: boyle, dura: 15,
      texto: 'Empurre o êmbolo com o bico tampado. As moléculas são as mesmas e têm a mesma velocidade, mas a parede ficou mais perto: elas batem mais vezes. De 2 L a 1 atm para 0,5 L, a pressão vai a 4 atm. Pressão vezes volume dá sempre 2.',
      gancho: 'E se esquentar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Êmbolo', em: 'emb', d: 4, nota: 'Quanto mais desce, mais força é preciso para segurá-lo.' }, { t: 'Gás preso', em: 'gas', d: 4, nota: 'Isotérmica: P₁V₁ = P₂V₂, com a temperatura parada.' }, { t: 'Bico tampado', em: 'b', d: 4, nota: 'Sem a tampa o gás sairia, e a conta não valeria.' }],
      previsao: { pergunta: '2 L a 1 atm. A 4 atm, o volume será…', opcoes: ['0,5 L', '8 L'], certa: 0, porque: '1 × 2 = 4 × V. Pressão e volume são inversamente proporcionais: um sobe, o outro desce.' } },
    { trilho: 'Isobárica', quando: 'Com o maçarico aceso', onde: 'No balão', titulo: ['Ar quente', 'pede mais lugar.'], tom: 'agua', lugar: balao, dura: 14,
      texto: 'A boca do balão é aberta: a pressão dentro é igual à de fora. Ao esquentar, o ar se expande e parte dele sai. Sobram menos moléculas no mesmo espaço, e o ar de dentro fica mais leve que o de fora. O balão sobe. Com P constante, V dividido por T não muda.',
      gancho: 'E se não puder crescer?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Balão', em: 'env', d: 4, nota: 'O de festa aquecido incha; este é aberto e solta o excesso.' }, { t: 'Ar quente', em: 'q', d: 4, nota: 'Rápido e espaçado: cerca de 0,95 g em cada litro.' }, { t: 'Ar frio', em: 'f', d: 4, nota: 'Lento e junto: cerca de 1,2 g em cada litro.' }, { t: 'Chama', em: 'ch', d: 4, nota: 'Apagou, o ar esfria, contrai, e o balão começa a descer.' }] },
    { trilho: 'Isovolumétrica', quando: 'Com a parede rígida', onde: 'Dois cilindros iguais', titulo: ['Não cresce:', 'empurra mais.'], tom: 'bancada', lugar: rigido, dura: 12,
      texto: 'Os dois cilindros têm o mesmo volume e as mesmas moléculas. No quente elas voam mais rápido e batem com mais força. De 300 K para 600 K a temperatura dobra, e a pressão dobra junto. É por isso que lata de aerossol não pode ir para o fogo.',
      gancho: 'Por que 300 K e não 27 °C?', planos: plano, retrato: .7,
      rotulos: [{ t: '300 K (27 °C)', em: 'a', d: 4, nota: 'A temperatura de um dia agradável, com gás a 1 atm.' }, { t: '600 K (327 °C)', em: 'b', d: 4, nota: 'Mesmo número de moléculas, batidas mais fortes.' }, { t: 'Manômetro', em: 'man', d: 4, nota: 'Mede a pressão. P dividido por T dá o mesmo nos dois.' }] },
    { trilho: 'Kelvin', quando: 'Descendo até o fim', onde: 'Ao lado do termômetro', titulo: ['O zero', 'em que tudo para.'], tom: 'profundo', lugar: kelvin, dura: 16,
      texto: 'O zero do Celsius é só o ponto do gelo: as moléculas ainda voam. O zero do kelvin é onde a agitação chegaria ao mínimo, −273 °C. Como a energia do gás é proporcional a essa escala, toda conta de gás usa kelvin: some 273 ao valor em Celsius.',
      gancho: 'Essa conta vale sempre?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Zero absoluto', em: 'zero', d: 4, nota: 'Ninguém chega lá exatamente, só cada vez mais perto.' }, { t: 'Gelo: 273 K', em: 'gelo', d: 4, nota: 'Some 273 aos graus Celsius para chegar aos kelvins.' }, { t: 'O gás', em: 'gas', d: 4, nota: 'A velocidade das moléculas acompanha a coluna vermelha.' }],
      previsao: { pergunta: 'De 20 °C para 40 °C, a pressão dobra?', opcoes: ['Não', 'Sim'], certa: 0, porque: 'Em kelvin vai de 293 para 313: aumento de só 7%. O dobro seria 586 K, ou 313 °C.' } },
    { trilho: 'Gás real', quando: 'Muito apertado e frio', onde: 'No fundo do cilindro', titulo: ['O modelo', 'tem limite.'], tom: 'sangue', lugar: limite, dura: 12,
      texto: 'Com pressão alta e temperatura baixa, as moléculas ficam tão perto que o tamanho delas conta e a atração entre elas aparece. O gás deixa de seguir a conta e pode virar líquido, como no botijão.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Longe', em: 'l', d: 4, nota: 'Pressão baixa e calor: qualquer gás se parece com o ideal.' }, { t: 'Tamanho', em: 'v', d: 4, nota: 'Aqui o volume das próprias moléculas já não é desprezível.' }, { t: 'Atração', em: 'a', d: 4, nota: 'Devagar e perto, elas se seguram: é o começo do líquido.' }] },
  ],
  fecho: 'Pressão é batida. Aperte, aqueça ou deixe crescer: em kelvin, a conta sempre fecha.',
};
