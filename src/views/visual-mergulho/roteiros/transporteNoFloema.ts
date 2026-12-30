import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, GOTA, raizes, relva, TERRA } from '../pecasEcologia';
import { ACUCAR } from '../pecasFungos';
import { feixeVascular } from '../pecasBotanica';
import { NUCLEO } from '../pecasMicrobios';
import { broto, troncoAnelado } from '../pecasTecidoVegetal';

const { sin, cos, PI } = Math;
const AGUA: OpcoesDoTecido = { cor: '#6ac8ff', luz: .35, contorno: .9, borda: '#ffffff', lustro: 1, relevo: 0 };
const ATP: OpcoesDoTecido = { cor: '#b8ff5a', luz: 1.1, contorno: .8, borda: '#ffffff', relevo: 0 };
const COMPANHEIRA: OpcoesDoTecido = { cor: '#ffc890', mancha: '#e8a060', manchas: .4, opaco: .42, contorno: 1.2, borda: '#fff8e0', lustro: .8, relevo: .08 };
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const caminho: Lugar = v => {
  const T = -1.75, zf = .1, X = 6.2; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); relva(v, T, zf, 130); const po = poeira(v, 120, '#fff4d0', .022); feixes(v, 6, 4, 7, '#fff0c0'); bosque(v, 'arvore', 5.2, [[X, -.35, 1, 2]], T); bosque(v, 'arvore', 8, [[1, -10], [10.6, -9], [5, -13]], T); raizes(v, X, T, zf, 9, 1.45);
  const F = [[-1.05, .15, .95], [.95, -.1, 1], [-.35, .75, 1.05], [.4, .3, 1.25], [1.25, .7, .55], [-1.25, .75, .35]]; bosque(v, 'maca', .42, F.map(([x, , z], i) => [X + x, z, 1, i * 1.7] as const), 0).malhas.forEach(m => { const q = new THREE.Matrix4(), p = v3(), r = new THREE.Quaternion(), s = v3(); F.forEach(([, y], i) => { m.getMatrixAt(i, q); q.decompose(p, r, s); p.y = y - .3; q.compose(p, r, s); m.setMatrixAt(i, q); }); m.instanceMatrix.needsUpdate = true; });
  const nasce = (i: number) => v3(X + 1.3 * sin(i * 2.4), .35 + .9 * ((i * .618) % 1), .7 + .4 * cos(i * 1.7)), des = corrente(v, ACUCAR.g, ACUCAR.o, 80, .5, (i, u) => { const a = (i % 9 - 4) * .3, L = 1.3 * (.6 + .4 * ((i % 9 * .37) % 1)), k = u * 3; if (k < 1) return nasce(i).lerp(v3(X, T + 1, .15), k); if (k < 2) return v3(X + .06 * sin(i), T + 1 - (k - 1), mistura(.15, zf + .15, k - 1)); return v3(X + a * 1.2 * (k - 2), T - L * (k - 2), zf + .15); }, .06);
  const fruto = corrente(v, ACUCAR.g, ACUCAR.o, 36, .5, (i, u) => { const f = F[i % F.length]; return nasce(i * 3 + 1).lerp(v3(X + f[0], f[1], f[2] + .1), u); }, .09);
  v.ponto('fonte', () => v3(X - .75, 1.05, .8)); v.ponto('fruto', () => v3(X + F[1][0], F[1][1], F[1][2] + .2)); v.ponto('raiz', () => v3(X + .8, -2.6, .3)); return t => { po(t); des(t); fruto(t); };
};

const carga: Lugar = v => {
  const po = poeira(v, 130, '#fff4d8', .02); v.multidao(['#8ac85a', '#6aa84a', '#c8e08a'], 36, 10, 22, .45); const c = v3(7.3, -1, -.3), R = .95; feixeVascular(v, 9, [], [[0, 0, R]], { em: [c.x, c.y, c.z] });
  const C = v.grupoVazio({ em: [5.15, -1.05, -.1] }); v.malha(caixa(1.75, 3.5, 1.5, .45, 34), COMPANHEIRA, { pai: C, ordem: 8 }); v.malha(bola(.42, 40), { ...NUCLEO, luz: .1 }, { em: [-.25, .75, 0], pai: C }); v.malha(bola(.13, 18), { cor: '#8a2a6a', luz: .2, relevo: .1 }, { em: [-.12, .82, .34], pai: C });
  const mit = [[-.35, -.35, .2], [.3, -.05, .3], [.1, -1.05, .25], [-.4, -1.25, -.1], [.35, 1.35, .1]]; v.muitas(bola(1, 24), { cor: '#ff7a4a', mancha: '#ffc08a', manchas: .7, grao: 9, relevo: .18, contorno: .7, borda: '#ffe8d0', lustro: .5 }, mit.length, (i, o) => { const [x, y, z] = mit[i]; o.position.set(x, y, z); o.rotation.z = i * 1.3; o.scale.set(.3, .14, .15); }, { pai: C });
  const portas = [.55, -.5, -1.55].map(y => v3(6.12, c.y + y + .1, .25)); v.muitas(v.proteina(.2, 9, 3), { cor: '#b45aff', mancha: '#7a2ad0', manchas: .4, contorno: .9, borda: '#f4e0ff', lustro: .7, relevo: .1 }, portas.length * 2, (i, o) => { o.position.copy(portas[i >> 1]); o.position.y += i % 2 ? .13 : -.13; });
  const ac = corrente(v, ACUCAR.g, ACUCAR.o, 70, .62, (i, u) => { const p = portas[i % 3], a = v3(4.1 + .4 * sin(i), p.y + .9 * sin(i * 2.4), .6 + .3 * cos(i)); if (u < .5) return a.lerp(p, suave(u * 2)); const k = u * 2 - 1; return v3(mistura(p.x, c.x + R * .5 * sin(i * 2.4), Math.min(1, k * 2)), p.y - k * k * 2.2, p.z + .15 * cos(i * 1.7)); }, .07), en = corrente(v, bola(1, 12), ATP, 34, .06, (i, u) => { const m = mit[i % mit.length], q = C.localToWorld(v3(m[0], m[1], m[2] + .2)); return q.lerp(portas[i % 3], u); }, .16);
  v.ponto('comp', () => C.localToWorld(v3(-.25, .95, .5))); v.ponto('atp', () => C.localToWorld(v3(-.35, -.35, .4))); v.ponto('bomba', () => portas[1].clone()); v.ponto('tubo', () => v3(7.6, .1, .6)); return t => { po(t); ac(t); en(t); };
};

const pressao: Lugar = v => {
  const po = poeira(v, 130, '#e0f4ff', .02); v.multidao(['#8ac85a', '#6aa84a', '#c8e08a'], 34, 10, 22, .45); const x = 5.05, f = 7.05, z = -.4, h = 9; feixeVascular(v, h, [[0, 0, .62]], [[f - x, 0, .72]], { em: [x, -1, z] });
  const alto = -.15, baixo = -2.45; v.muitas(caixa(1.05, 1.15, 1, .32, 26), { cor: '#6ac83a', mancha: '#3a9a2a', manchas: .4, opaco: .55, contorno: 1.1, borda: '#f0ffd0', lustro: .8, relevo: .08 }, 2, (i, o) => o.position.set(8.45, alto + .35 - i * 1.2 + (i ? .05 : 0), -.35)); v.muitas(bola(1, 14), { cor: '#2e9a2a', contorno: .7, borda: '#e0ffc8', relevo: .1 }, 22, (i, o) => { const k = i % 2, a = i * 2.39996; o.position.set(8.45 + .33 * cos(a), alto + .35 - k * 1.15 + .38 * sin(a), .02); o.scale.set(.1, .07, .06); });
  v.malha(caixa(1.35, 1.25, 1.1, .4, 26), { cor: '#e8c890', mancha: '#b88848', manchas: .4, opaco: .5, contorno: 1.1, borda: '#fff4e0', lustro: .7, relevo: .08 }, { em: [8.55, baixo, -.35] }); v.muitas(bola(1, 18), { cor: '#fff8e8', contorno: .7, borda: '#ffffff', lustro: .8, relevo: .04 }, 9, (i, o) => { const a = i * 2.39996, r = .13 * Math.sqrt(i); o.position.set(8.55 + r * cos(a), baixo + r * sin(a), .05); o.scale.set(.13, .16, .11); });
  const dentro = (i: number, y: number) => v3(f + .42 * sin(i * 2.4), y, z + .3 + .25 * cos(i * 1.7)), ac = corrente(v, ACUCAR.g, ACUCAR.o, 90, .5, (i, u) => { if (u < .18) return v3(8.4, alto + .3 - (i % 2) * .8, .2).lerp(dentro(i, alto + .2 - (i % 2) * .5), u / .18); if (u < .82) return dentro(i, mistura(alto + .2 - (i % 2) * .5, baixo, (u - .18) / .64)); return dentro(i, baixo).lerp(v3(8.55, baixo + .2 * sin(i), .2), (u - .82) / .18); }, .06);
  const volta = corrente(v, GOTA.g, AGUA, 90, .08, (i, u) => { const s = .25 * sin(i * 2.4), k = u * 4, ya = alto + .25 + .35 * sin(i * 1.3), yb = baixo + .3 * sin(i * 1.3), a = v3(x + s, 0, z + .35), b = dentro(i, 0); if (k < 1) return v3(mistura(a.x, b.x, k), ya + .15 * sin(k * PI), .15); if (k < 2) return v3(b.x, mistura(ya, yb, k - 1), b.z); if (k < 3) return v3(mistura(b.x, a.x, k - 2), yb - .15 * sin((k - 2) * PI), .15); return v3(a.x, mistura(yb, ya, k - 3), a.z); }, .05);
  v.ponto('fonte', () => v3(8.35, alto - .75, .25)); v.ponto('entra', () => v3(6.05, alto + .4, .2)); v.ponto('fluxo', () => v3(f, -1.45, .4)); v.ponto('dreno', () => v3(8.55, baixo - .25, .25)); return t => { po(t); ac(t); volta(t); };
};

const crivo: Lugar = v => {
  const po = poeira(v, 120, '#ffeac0', .02), G = v.grupoVazio({ em: [6.2, -1, -.6], gira: [.04, -.42, .05] }), R = 1.95, L = 3.4, n = 19, furos = Array.from({ length: n }, (_, i) => { const a = i * 2.39996, r = R * .84 * Math.sqrt((i + .25) / n); return [cos(a) * r, sin(a) * r, .2 + .05 * sin(i * 3)] as const; });
  const D = new THREE.Shape(); D.absarc(0, 0, R * .985, 0, PI * 2, false); furos.forEach(([x, y, r]) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, PI * 2, true); D.holes.push(h); }); const g = new THREE.ExtrudeGeometry(D, { depth: .14, bevelEnabled: true, bevelSize: .035, bevelThickness: .05, bevelSegments: 3, curveSegments: 40 });
  const PLACA: OpcoesDoTecido = { cor: '#f0c070', mancha: '#d09038', manchas: .5, relevo: .1, grao: 4, contorno: .5, borda: '#fff4d8', lustro: .45 }; v.malha(g, PLACA, { pai: G }); v.muitas(new THREE.TorusGeometry(1, .16, 12, 40), { cor: '#fff0c0', contorno: .6, lustro: .8, relevo: .04 }, n, (i, o) => { const [x, y, r] = furos[i]; o.position.set(x, y, .17); o.scale.set(r, r, r); }, { pai: G });
  const t0 = new THREE.CylinderGeometry(R, R, L, 90, 24, true, -PI * .1, PI * 1.2); t0.rotateX(PI / 2); v.malha(t0, { cor: '#e8a848', mancha: '#b87420', manchas: .4, relevo: .14, grao: 3, contorno: .7, borda: '#fff0d0', lustro: .5, lado: THREE.DoubleSide }, { em: [0, 0, L * .32], pai: G }); v.malha(t0, { cor: '#c88a38', contorno: .6, relevo: .1, lado: THREE.DoubleSide }, { em: [0, 0, -L * .5], pai: G });
  const cc = 3; v.muitas(caixa(.8, .8, 1.35, .3, 20), { ...COMPANHEIRA, opaco: .8 }, cc, (i, o) => o.position.set(-R - .42, -.95 + i * .95, .9), { pai: G }); v.muitas(bola(.24, 24), NUCLEO, cc, (i, o) => o.position.set(-R - .4, -.95 + i * .95, 1.5), { pai: G });
  const ac = corrente(v, ACUCAR.g, ACUCAR.o, 120, .85, (i, u) => { const [x, y] = furos[i % n], zz = mistura(-2.2, 2.6, u), k = Math.min(1, Math.abs(zz - .1) / 1.4); return G.localToWorld(v3(x * (1 + .12 * k * sin(i)), y * (1 + .12 * k * cos(i * 1.3)), zz)); }, .07), ag = corrente(v, bola(1, 12), { ...AGUA, opaco: .85 }, 90, .05, (i, u) => { const [x, y, r] = furos[(i * 7) % n], zz = mistura(-2.2, 2.6, u); return G.localToWorld(v3(x + r * .5 * sin(i * 2.4), y + r * .5 * cos(i * 2.4), zz)); }, .07);
  v.ponto('placa', () => G.localToWorld(v3(.9, 1.3, .2))); v.ponto('poro', () => G.localToWorld(v3(furos[4][0], furos[4][1], .2))); v.ponto('comp', () => G.localToWorld(v3(-R - .4, .1, 1.6))); return t => { po(t); ac(t); ag(t); G.rotation.y = -.42 + .06 * sin(t * .3); };
};

const batata: Lugar = v => {
  const T = -.55, zf = .1; corte(v, T, zf, TERRA, { cor: '#6a5a2a', mancha: '#3e3014' }); const po = poeira(v, 130, '#ffe8c0', .022); feixes(v, 5, 4, 7, '#fff0c0'); const E = [[4.75, -1.75, 2.1], [7.7, -1.75, 2.1]] as const, B = E.map(([x, y, D], i) => { const G = v.grupoVazio({ em: [x, y, zf + .55], gira: [.1, .5 + i, -.1] }); G.add(criatura(v, 'batata', D, {}, { contorno: .3, lustro: .3, relevo: .06, borda: '#fff0d8' })); return G; });
  bosque(v, 'arbusto', 1.9, [[4.75, -.1, 1, 0]], T - .02); bosque(v, 'arbusto', 2.2, [[1.8, -4, 1, 1], [9.8, -5, 1, 2], [6.2, -6, 1, 3]], T); v.tubo([v3(4.75, T + .1, zf + .2), v3(4.8, T - .35, zf + .5), v3(4.7, -1.3, zf + .6)], .05, { cor: '#d8c890', contorno: .5, lustro: .4 }, {}, 40, 12);
  const br = [v3(7.45, -1.25, zf + .7), v3(7.85, -1.2, zf + .75), v3(8.2, -1.4, zf + .8)].map((q, i) => broto(v, v.grupoVazio(), q, [1.05, 1.45, .95][i], [.18, 0, -.3][i]));
  const desce = corrente(v, ACUCAR.g, ACUCAR.o, 34, .5, (i, u) => u < .45 ? v3(4.75 + .5 * sin(i * 2.4) * (1 - u / .45), mistura(.45 + .3 * sin(i), T, u / .45), .45) : v3(4.75 + .45 * sin(i * 2.4) * (u - .45), mistura(T, -1.75, (u - .45) / .55), zf + .75 + .5 * (u - .45)), .09), sobe = corrente(v, ACUCAR.g, ACUCAR.o, 40, .5, (i, u) => { const b = br[i % 3].position, a = v3(7.7 + .4 * sin(i * 2.4), -1.8 + .2 * cos(i), zf + 1.35); return u < .5 ? a.lerp(v3(b.x, b.y, b.z + .15), u * 2) : v3(b.x + .05 * sin(i) + (u - .5) * [-.35, 0, .55][i % 3], b.y + (u - .5) * 2.1, b.z + .16); }, .09);
  v.ponto('dreno', () => B[0].localToWorld(v3(0, -.1, .75))); v.ponto('folha', () => v3(4.75, .3, .5)); v.ponto('fonte', () => B[1].localToWorld(v3(.1, -.3, .7))); v.ponto('broto', () => v3(7.9, .05, zf + .8)); return t => { po(t); desce(t); sobe(t); br.forEach((b, i) => b.scale.setScalar(.88 + .12 * sin(t * .4 + i))); };
};

const anel: Lugar = v => {
  const T = -1.95, zf = .55, X = 6.2; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); relva(v, T, zf, 120); const po = poeira(v, 120, '#fff4c8', .022); feixes(v, 6, 4, 7, '#fff0c0'); bosque(v, 'arvore', 8, [[1, -10], [10.8, -9], [5.4, -13]], T); raizes(v, X, T, zf, 11, 1.3); const G = troncoAnelado(v, .4, { em: [X, -.42, -.2], gira: [.05, 0, 0] });
  const ag = corrente(v, GOTA.g, { ...AGUA, luz: .45 }, 56, .07, (i, u) => { const y = mistura(-2.2, 2.4, u); return G.em(-1.1 + 2.2 * ((i * .618) % 1), y, Math.abs(y) < .45 ? .96 : 1.08); }, .07), ac = corrente(v, ACUCAR.g, ACUCAR.o, 80, .48, (i, u) => { const a = -1.1 + 2.2 * ((i * .377) % 1); return G.em(a + .06 * sin(u * 20 + i), mistura(2.5, .52 + .5 * ((i * .618) % 1), Math.min(1, u * 1.6)), 1.12); }, .045), resto = corrente(v, ACUCAR.g, { ...ACUCAR.o, opaco: .8 }, 26, .42, (i, u) => { const a = (i % 11 - 5) * .28; return v3(X + a * 1.2 * (.3 + .6 * ((i * .618) % 1)), T - 1.1 * (.3 + .6 * ((i * .618) % 1)) + .05 * sin(u * 6), zf + .18); }, .1);
  v.ponto('para', () => G.em(.4, .8, 1.1)); v.ponto('sobe', () => G.em(-.7, -.05, .98)); v.ponto('raiz', () => v3(X + .75, T - .65, zf + .2)); return t => { po(t); ag(t); ac(t); resto(t, 1 - trecho(ciclo(t, 14, .45), .1, .85) * .92); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const transporteNoFloema: Mergulho = {
  id: 'summary-biologia-fisiologia-vegetal-transporte-no-floema', materia: 'biologia', nome: 'O caminho do açúcar',
  orgaos: ['arvore', 'maca', 'batata', 'arbusto', 'tronco-serrado'],
  atos: [
    { trilho: 'Fonte e dreno', quando: 'No fim do verão', onde: 'Numa macieira', titulo: ['O açúcar vai', 'para quem precisa.'], tom: 'campo', lugar: caminho, dura: 14,
      texto: 'A folha madura fabrica açúcar e manda para fora: ela é a fonte. A raiz, o fruto e o broto novo recebem: são os drenos. O caminho é o floema, e ele anda nos dois sentidos. Da folha, o açúcar desce para a raiz e também sobe para a maçã do alto.',
      gancho: 'Como ele entra no cano?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Folha: fonte', em: 'fonte', d: 4, nota: 'Só a folha madura exporta. A folha nova ainda recebe.' }, { t: 'Fruto: dreno', em: 'fruto', d: 4, nota: 'Com menos frutos no galho, cada um fica maior.' }, { t: 'Raiz: dreno', em: 'raiz', d: 4, nota: 'Não faz fotossíntese. Vive do açúcar que chega.' }],
      previsao: { pergunta: 'Para onde o floema leva a seiva?', opcoes: ['Só para baixo', 'Da fonte para o dreno'], certa: 1, porque: 'O dreno pode estar embaixo, na raiz, ou em cima, num fruto ou broto.' } },
    { trilho: 'Carregamento', quando: 'Durante o dia', onde: 'Na nervura da folha', titulo: ['A entrada', 'é paga em ATP.'], tom: 'linfa', lugar: carga, dura: 14,
      texto: 'O tubo crivado é uma célula viva, mas sem núcleo. Quem trabalha por ele é a célula companheira, cheia de mitocôndrias. Ela gasta ATP para empurrar sacarose para dentro do tubo, mesmo quando lá já há muito açúcar. Esse é o carregamento do floema.',
      gancho: 'E o que tanto açúcar provoca?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Célula companheira', em: 'comp', d: 4, nota: 'Tem o núcleo que falta ao tubo e o mantém vivo.' }, { t: 'Mitocôndria', em: 'atp', d: 4, nota: 'Queima parte do açúcar para fabricar o ATP da entrada.' }, { t: 'Transportador', em: 'bomba', d: 4, nota: 'Leva sacarose de onde há menos para onde há mais.' }, { t: 'Tubo crivado', em: 'tubo', d: 4, nota: 'Vivo e sem núcleo. O xilema, ao contrário, é morto.' }] },
    { trilho: 'Pressão', quando: 'Logo depois', onde: 'Entre dois vasos', titulo: ['A água entra', 'e empurra tudo.'], tom: 'profundo', lugar: pressao, dura: 15,
      texto: 'Com tanto açúcar no tubo, a água do xilema entra por osmose e a pressão sobe perto da fonte. No dreno, o açúcar sai, a água volta para o xilema e a pressão cai. A seiva corre da pressão alta para a baixa. É a hipótese de Münch, o fluxo por pressão.',
      gancho: 'Como é o cano por dentro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Fonte', em: 'fonte', d: 4, nota: 'Aqui o açúcar entra no tubo com gasto de ATP.' }, { t: 'Água entra', em: 'entra', d: 4, nota: 'Osmose: a água vai para onde há mais soluto.' }, { t: 'Fluxo passivo', em: 'fluxo', d: 4, nota: 'No caminho não há gasto de ATP. A pressão faz o serviço.' }, { t: 'Dreno', em: 'dreno', d: 4, nota: 'Usa o açúcar ou guarda como amido, em grãos.' }] },
    { trilho: 'Placa crivada', quando: 'O tempo todo', onde: 'Dentro do tubo', titulo: ['Um cano', 'feito de peneiras.'], tom: 'citosol', lugar: crivo, dura: 14,
      texto: 'O tubo é uma fila de células. Entre uma e outra fica a placa crivada, uma parede cheia de poros, e por eles a seiva passa. Sem núcleo e quase sem organelas, a célula deixa o caminho livre. A companheira, colada ao lado, cuida do resto.',
      gancho: 'O sentido pode mudar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Placa crivada', em: 'placa', d: 4, nota: 'É a parede entre duas células do mesmo tubo.' }, { t: 'Poro', em: 'poro', d: 4, nota: 'Se o tubo é ferido, os poros se entopem e contêm a perda.' }, { t: 'Companheiras', em: 'comp', d: 4, nota: 'Se elas morrem, o tubo crivado para também.' }] },
    { trilho: 'Troca de papel', quando: 'De uma estação a outra', onde: 'Num canteiro de batatas', titulo: ['Primeiro recebe,', 'depois entrega.'], tom: 'mata', lugar: batata, dura: 14,
      texto: 'Enquanto a planta cresce, a batata é dreno: recebe sacarose das folhas e guarda como amido. Quando chega a hora de brotar, ela quebra esse amido e manda açúcar para os brotos. Virou fonte. Nenhum órgão é fonte ou dreno para sempre.',
      gancho: 'E se cortarem o caminho?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Folhas: fonte', em: 'folha', d: 4, nota: 'Na estação de crescer, o açúcar vem daqui.' }, { t: 'Batata: dreno', em: 'dreno', d: 4, nota: 'Guarda amido, que não puxa água como o açúcar.' }, { t: 'Batata: fonte', em: 'fonte', d: 4, nota: 'O amido volta a ser açúcar e sai pelo floema.' }, { t: 'Brotos: dreno', em: 'broto', d: 4, nota: 'Crescem com a reserva até ter folhas próprias.' }] },
    { trilho: 'Anel de casca', quando: 'Semanas depois', onde: 'Num tronco anelado', titulo: ['A raiz morre', 'de fome.'], tom: 'campo', lugar: anel, dura: 14,
      texto: 'Tirar um anel de casca leva o floema embora. O xilema, mais fundo, continua levando água, e a copa segue verde. Mas o açúcar para no corte. A raiz gasta a reserva, morre, e aí a água falta para todos.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Açúcar parado', em: 'para', d: 4, nota: 'A casca incha logo acima do corte, cheia de seiva retida.' }, { t: 'Xilema intacto', em: 'sobe', d: 4, nota: 'A folha não murcha de imediato: a água ainda sobe.' }, { t: 'Raiz sem açúcar', em: 'raiz', d: 4, nota: 'Sem reserva não há respiração, e ela morre primeiro.' }] },
  ],
  fecho: 'Carregar e descarregar custam ATP. O caminho é só pressão, sempre da fonte para o dreno.',
};
