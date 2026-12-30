import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { caixa, folhaCortada } from '../pecasPlanta';
import { chao, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, GOTA, molecula, raizes, relva, TERRA } from '../pecasEcologia';
import { CLOROPLASTO, feixeVascular } from '../pecasBotanica';
import { superficie } from '../pecasOrganela';
import { epiderme, tomateiro } from '../pecasTecidoVegetal';

const { sin, cos, PI } = Math;
const AGUA: OpcoesDoTecido = { cor: '#6ac8ff', luz: .35, contorno: .9, borda: '#ffffff', lustro: 1, relevo: 0 };
const VAPOR: OpcoesDoTecido = { cor: '#d8f4ff', opaco: .4, luz: .3, contorno: 1.3, borda: '#ffffff', relevo: 0, lustro: .4 };
const ABA: OpcoesDoTecido = { cor: '#ff9a2e', luz: .4, contorno: .9, borda: '#fff0d0', lustro: .8 };
const sol = (v: Vivo, x: number, y: number, z: number, r = .8) => { v.malha(bola(r, 34), { cor: '#ffe06a', luz: 1.3, contorno: .6, relevo: 0 }, { em: [x, y, z] }); v.malha(bola(r * 2.1, 30), { cor: '#ffc84a', soma: true, luz: .3, opaco: .25, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 2.5);' }, { em: [x, y, z], ordem: 1 }); };

const puxao: Lugar = v => {
  const T = -1.7, zf = .1, X = 6.3; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); relva(v, T, zf, 130); const po = poeira(v, 120, '#fff4d0', .022); feixes(v, 6, 4, 7, '#fff0c0'); sol(v, 3.6, 1.3, -6, .55); bosque(v, 'arvore', 5.1, [[X, -.35, 1, 0]], T); bosque(v, 'arvore', 8, [[1, -10], [10.6, -9], [5, -13]], T); raizes(v, X, T, zf, 9, 1.5);
  const sobe = corrente(v, GOTA.g, AGUA, 110, .055, (i, u) => { const a = (i % 9 - 4) * .3, L = 1.35 * (.6 + .4 * ((i % 9 * .37) % 1)), k = u * 3; if (k < 1) return v3(X + a * 1.2 * (1 - k), T - L * (1 - k), zf + .15); if (k < 2) return v3(X + .06 * sin(i), T + (k - 1) * 1, mistura(zf + .15, .05, k - 1)); const s = i * 2.39996, r = (k - 2) * (.6 + .6 * ((i * .618) % 1)); return v3(X + cos(s) * r, T + 1 + (k - 2) * (.5 + 1.6 * ((i * .377) % 1)), .1 + .7 * Math.abs(sin(s)) * r); }, .075);
  const vap = corrente(v, bola(1, 12), VAPOR, 60, .055, (i, u) => { const s = i * 2.39996; return v3(X + cos(s) * (1.1 + .3 * u) * (.6 + .5 * ((i * .618) % 1)) - .5 * u, T + 1.3 + 1.8 * ((i * .377) % 1) + 1.3 * u, .5 + .6 * Math.abs(sin(s))); }, .09);
  v.ponto('vapor', () => v3(X - 1.35, .7, .6)); v.ponto('tronco', () => v3(X + .05, -1.15, .2)); v.ponto('raiz', () => v3(X + .8, -2.6, .3)); return t => { po(t); sobe(t); vap(t); };
};

const elos: Lugar = v => {
  const po = poeira(v, 120, '#e0f4ff', .02); v.multidao(['#8ac85a', '#6aa84a', '#c8e08a'], 34, 10, 22, .45); const em = v3(6.15, -1, -.5), h = 9, R = 1.75; feixeVascular(v, h, [[0, 0, R]], [], { em: [em.x, em.y, em.z] });
  const M = molecula('#ff4a34', .2, '#ffffff', .125, [[.17, .14, 0], [-.17, .14, 0]]), col = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [cos(i * PI / 3 + .3) * .95, sin(i * PI / 3 + .3) * .95])], por = 12, dy = .66, n = col.length * por, m = v.muitas(M.g, { ...M.o, luz: .1, lustro: 1 }, n, () => {}), pon = v.muitas(bola(.032, 8), { cor: '#bff4ff', luz: .9, contorno: .4, relevo: 0 }, n * 3, () => {}), ade = v.muitas(bola(.03, 8), { cor: '#ffe08a', luz: .9, contorno: .4, relevo: 0 }, 6 * por * 3, () => {}), o = new THREE.Object3D(), A = v3(), B = v3(), pos = (c: number, k: number, t: number, q: THREE.Vector3) => { const y = ((k * dy + t * .22 + c * .21) % (por * dy) + por * dy) % (por * dy); return q.set(em.x + col[c][0] + .09 * sin(t * .8 + c * 2 + k), em.y - por * dy / 2 + y, em.z + col[c][1] + .08 * cos(t * .7 + c + k * 2)); };
  const poe = (mm: THREE.InstancedMesh, i: number, q: THREE.Vector3, e = 1) => { o.position.copy(q); o.rotation.set(0, 0, 0); o.scale.setScalar(e); o.updateMatrix(); mm.setMatrixAt(i, o.matrix); };
  v.ponto('coesao', () => v3(em.x + .15, -.5, em.z + 1.2)); v.ponto('adesao', () => v3(em.x - 1.35, -1.9, em.z + .9)); v.ponto('parede', () => v3(em.x + 1.65, .1, em.z + .5));
  return t => { po(t); for (let c = 0; c < col.length; c++) for (let k = 0; k < por; k++) { const i = c * por + k; pos(c, k, t, A); pos(c, k + 1, t, B); o.position.copy(A); o.rotation.set(.3 * sin(t + i), .5 * i + .3 * sin(t * .6 + i), .35 * sin(t * .9 + i * 2)); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const junto = B.y > A.y ? 1 : .0001; for (let j = 0; j < 3; j++) poe(pon, i * 3 + j, v3().lerpVectors(A, B, .36 + j * .14), junto); if (c) for (let j = 0; j < 3; j++) { const f = 1.2 + j * .16; poe(ade, ((c - 1) * por + k) * 3 + j, v3(em.x + (A.x - em.x) * f, A.y, em.z + (A.z - em.z) * f)); } } for (const x of [m, pon, ade]) x.instanceMatrix.needsUpdate = true; };
};

const evapora: Lugar = v => {
  const po = poeira(v, 140, '#fbffe0', .022), F = folhaCortada(v, 5.6, { em: [6.2, -.75, -.4], gira: [.12, -.18, 0], escala: .82 }), ag = corrente(v, GOTA.g, AGUA, 60, .07, (i, u) => { const a = F.xilema(), e = F.estomato(); a.x += .25 * sin(i * 2); const meio = v3(mistura(a.x, e.x, .5) + .6 * sin(i * 2.4), mistura(a.y, e.y, .45) + .25 * cos(i * 1.7), e.z + .45); return u < .5 ? a.lerp(meio, u * 2) : meio.lerp(e.add(v3(0, .15, .15)), u * 2 - 1); }, .07), va = corrente(v, bola(1, 12), VAPOR, 50, .085, (i, u) => { const e = F.estomato(); return v3(e.x + (.1 + 1.5 * u) * sin(i * 2.4), e.y - .1 - 1.5 * u, e.z + .2 + .5 * u * cos(i)); }, .11);
  v.ponto('xil', F.xilema); v.ponto('par', F.lacuna); v.ponto('sai', () => F.estomato().add(v3(.4, -.7, .3))); return t => { po(t); ag(t); va(t); F.abre.value = .85 + .15 * sin(t * .5); F.mover(t); F.rotation.y = -.18 + .06 * sin(t * .3); };
};

const fecha: Lugar = v => {
  const po = poeira(v, 170, '#ffe8b8', .026); feixes(v, 7, 4, 7, '#ffd890'); const E = epiderme(v, 11, 8, .95, [[-1.35, .25, .4], [1.55, -.55, -.5], [.35, 2.1, 1.1], [-2.9, -1.9, 1.5], [3.6, 1.4, .3]], .82, { em: [6.15, -1.55, -.4], gira: [.82, 0, .03] }, { cor: '#8ac04a', mancha: '#5a8a30' }), S = E.estomatos;
  const va = corrente(v, bola(1, 12), VAPOR, 56, .085, (i, u) => { const p = S[i % 3].poro(); return v3(p.x + .5 * u * sin(i * 2.4), p.y + 1.7 * u, p.z + .3 + .7 * u); }, .14), ab = corrente(v, v.proteina(.1, 6, 2), ABA, 60, 1, (i, u) => { const s = S[i % 3], l = i % 2 ? 1 : -1, z = ((i * .618) % 1 - .5) * 1.4, d = s.dentro(l, z), a = s.localToWorld(v3(l * 2.3, .35, z * 2)); return a.lerp(d, Math.min(1, u * 1.3)).add(v3(0, .15, .25)); }, .12), co = corrente(v, bola(1, 12), { cor: '#ffffff', luz: .35, contorno: 1, borda: '#ffe0d0', relevo: 0 }, 20, .08, (i, u) => { const p = S[i % 2].poro(), q = Math.min(1, u * 1.4), b = Math.max(0, u * 1.4 - 1); return v3(p.x + (1 - q) * 1.1 * sin(i * 2.4) + b * 2 * sin(i * 3), p.y + .22 + (1 - q) * 1.2 + b * 1.4, p.z + .35 + (1 - q)); }, .16);
  v.ponto('aba', () => S[0].localToWorld(v3(-1.35, .6, .3))); v.ponto('fechado', () => S[1].poro()); v.ponto('co2', () => S[0].poro().add(v3(.35, .75, .6))); return t => { po(t); const u = ciclo(t, 13, .66), k = 1 - suave(trecho(u, .3, .55)) + suave(trecho(u, .93, 1)); E.abrir(k); va(t, k); ab(t, trecho(u, .12, .3) * (1 - trecho(u, .85, .95))); co(t, trecho(u, .55, .62) * (1 - trecho(u, .88, .95))); };
};
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const murcha: Lugar = v => {
  const Y = -2.85; chao(v, Y, '#7a5230', '#3e2614'); const po = poeira(v, 170, '#ffe0a8', .028); feixes(v, 7, 4, 7, '#ffd080'); sol(v, 3.3, 1.35, -6, .6); const seca = { value: 0 }; bosque(v, 'tomateiro', 2.6, [[2, -4.4, 1, 2], [9.8, -4.6, 1.1, 4], [5.9, -5.4, 1, 1]], Y); const P = tomateiro(v, 5.6, { em: [4.75, Y, .1], gira: [0, -.3, 0] }, { murcha: seca });
  const C = v.grupoVazio({ em: [7.75, -.95, .5], gira: [.05, -.15, 0], escala: .88 }); v.malha(caixa(2.1, 2.3, 1.5, .3, 32), { cor: '#b8dc7a', mancha: '#7ab04a', manchas: .3, opaco: .2, contorno: 1.3, borda: '#fbffe0', lustro: .8, relevo: .06 }, { pai: C, ordem: 9 }); const viva = v.grupoVazio({ pai: C }); v.malha(caixa(1.96, 2.14, 1.36, .36, 32), { cor: '#8ad05a', mancha: '#5aa83a', manchas: .3, opaco: .32, contorno: 1.1, borda: '#e8ffc8', lustro: .9, relevo: .08, uniforms: { seca }, cabeca: 'uniform float seca;', forma: 'vec3 forma(vec3 p) { return p * (1. - seca * (.12 + .13 * sin(p.x * 4. + 1.) * sin(p.y * 3.4))); }' }, { pai: viva, ordem: 7 }); v.malha(caixa(1.4, 1.55, .9, .5, 28), { cor: '#4aa8f0', mancha: '#2a7ad0', manchas: .3, opaco: .55, contorno: 1.1, borda: '#e0f4ff', lustro: 1, relevo: .05, uniforms: { seca }, cabeca: 'uniform float seca;', forma: 'vec3 forma(vec3 p) { return p * (1. - .42 * seca); }' }, { pai: viva, ordem: 5 });
  v.muitas(bola(1, 16), CLOROPLASTO, 16, (i, o) => { const a = i / 16 * PI * 2; o.position.set(cos(a) * .83, sin(a) * .92, .25 * sin(i * 2)); o.rotation.z = a; o.scale.set(.07, .15, .12); }, { pai: viva }); const sai = corrente(v, GOTA.g, AGUA, 40, .07, (i, u) => { const a = i * 2.39996; return C.localToWorld(v3(cos(a) * (.6 + 1.1 * u), sin(a) * (.6 + 1.1 * u), .7)); }, .13), va = corrente(v, bola(1, 12), VAPOR, 46, .06, (i, u) => { const a = i * 2.39996; return v3(4.7 + cos(a) * 1.2, -.4 + .8 * ((i * .618) % 1) + 1.5 * u, .3 + .6 * sin(a)); }, .11);
  v.ponto('folha', () => P.eixo(.75).add(v3(-.9, -.35 * seca.value, .5))); v.ponto('vacuolo', () => C.localToWorld(v3(0, .1, .6))); v.ponto('parede', () => C.localToWorld(v3(.75, 1.1, .5))); return t => { po(t); const u = ciclo(t, 15, .52), k = suave(trecho(u, .12, .5)) * (1 - suave(trecho(u, .82, .98))); seca.value = k; viva.scale.setScalar(1 - .1 * k); sai(t, trecho(u, .08, .15) * (1 - trecho(u, .5, .6))); va(t, 1 - .7 * k); };
};

const madrugada: Lugar = v => {
  const Y = -3.3; chao(v, Y, '#2e4a2a', '#14241a'); const po = poeira(v, 170, '#d0e8ff', .022); v.malha(bola(.5, 36), { cor: '#f4f0e0', mancha: '#c8c4b8', manchas: .7, luz: .4, relevo: .3, contorno: .3 }, { em: [3.6, 1.4, -7] });
  const curvas = Array.from({ length: 15 }, (_, i) => { const x = 3.2 + (i * .618 % 1) * 6.6, z = i < 6 ? .9 - i * .3 : -1 - (i - 6) * .8, a = v.entre(-1, 1), h = v.entre(2.8, 4) * (i < 6 ? 1 : 1.1), xx = i < 6 ? [4.4, 7.7, 5.9, 8.9, 3.4, 6.9][i] : x, s = i < 6 ? [1, -1, .6, -.8, .7, .9][i] : a; return new THREE.CatmullRomCurve3([v3(xx, Y, z), v3(xx + s * .15, Y + h * .45, z + .1), v3(xx + s * .55, Y + h * .85, z + .25), v3(xx + s * 1.25, Y + h * .98, z + .45), v3(xx + s * 1.8, Y + h * .84, z + .6)]); }), larg = (u: number) => .21 * Math.min(1, (1 - u) * 3.2 + .02) * (.75 + .25 * sin(u * PI));
  curvas.forEach((c, i) => { const g = superficie(70, 10, (u, w) => { const p = c.getPoint(u), t = c.getTangent(u), l = v3(0, .25, 1).cross(t).normalize(), n = v3().crossVectors(l, t), k = (w - .5) * 2; return p.addScaledVector(l, k * larg(u)).addScaledVector(n, Math.abs(k) * .07); }, false); v.malha(g, { cor: i < 6 ? '#5ab04a' : '#3a7a42', mancha: '#2a7a3a', manchas: .3, relevo: .05, contorno: .5, borda: '#e4ffd8', lustro: .7, lado: THREE.DoubleSide, pinta: 'float n = abs(fract(vUv.y * 9.) - .5), m = abs(vUv.y - .5); cor *= .8 + .35 * smoothstep(.1, .4, n); cor = mix(cor, vec3(.8, .95, .6), (1. - smoothstep(.02, .05, m)) * .6);' }); });
  const VIDRO: OpcoesDoTecido = { cor: '#c8ecff', opaco: .34, contorno: 1.7, borda: '#ffffff', lustro: 2.2, relevo: 0, luz: .06 }, ponta = curvas.slice(0, 6).map(c => c.getPoint(.985)), gota = ponta.map(q => v.malha(GOTA.g, VIDRO, { em: [q.x, q.y - .1, q.z], ordem: 8 })), margem = curvas.slice(0, 6).flatMap((c, k) => Array.from({ length: 9 }, (_, i) => { const u = .3 + i * .075, p = c.getPoint(u), t = c.getTangent(u), l = v3(0, .25, 1).cross(t).normalize(); return p.addScaledVector(l, (i + k) % 2 ? larg(u) : -larg(u)); })); v.muitas(bola(1, 22), VIDRO, margem.length, (i, o) => { o.position.copy(margem[i]); o.scale.setScalar(.045 + .03 * ((i * .618) % 1)); }, { ordem: 8 });
  const seiva = corrente(v, bola(1, 10), { ...AGUA, luz: .7 }, 60, .035, (i, u) => { const c = curvas[i % 6], p = c.getPoint(.02 + u * .95); return p.add(v3(0, .03, .05)); }, .09); v.ponto('gota', () => ponta[0].clone().add(v3(0, -.15, .1))); v.ponto('hidat', () => margem[14].clone()); v.ponto('raiz', () => v3(5.9, -2.75, .8));
  return t => { po(t); seiva(t); gota.forEach((g, i) => { const u = ciclo(t, 7 + i, .55 + i * .13), k = suave(trecho(u, 0, .8)), cai = trecho(u, .88, 1); g.scale.setScalar(Math.max(.001, .035 + .1 * k)); g.position.y = ponta[i].y - .06 - .11 * k - cai * cai * 3; }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const transpiracao: Mergulho = {
  id: 'summary-biologia-traqueofitas-transpiracao-e-reposicao-rapida-de-agua', materia: 'biologia', nome: 'A corda de água dentro da árvore',
  orgaos: ['arvore', 'tomateiro'],
  atos: [
    { trilho: 'O puxão', quando: 'Num dia de sol', onde: 'Da raiz à copa', titulo: ['Ninguém empurra,', 'a folha puxa.'], tom: 'campo', lugar: puxao, dura: 14,
      texto: 'Uma sequoia leva água a mais de cem metros sem bomba nenhuma. O segredo está no alto: o sol evapora a água das folhas, e a falta que ela deixa puxa a coluna inteira, da copa até a raiz. Quem paga a conta é o calor do sol. A planta não gasta ATP nesse caminho.',
      gancho: 'E por que a coluna não arrebenta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Transpiração', em: 'vapor', d: 4, nota: 'Mais de 90% da água absorvida sai pelas folhas.' }, { t: 'Xilema', em: 'tronco', d: 4, nota: 'A água está sob tensão, como uma corda esticada.' }, { t: 'Raiz', em: 'raiz', d: 4, nota: 'O puxão chega aqui e traz mais água do solo.' }],
      previsao: { pergunta: 'O que mais ajuda a água a subir numa árvore alta?', opcoes: ['A evaporação nas folhas', 'A força da raiz'], certa: 0, porque: 'A raiz empurra pouco, só alguns metros. Quem ergue a coluna é a transpiração.' } },
    { trilho: 'Coesão', quando: 'O tempo todo', onde: 'Dentro de um vaso', titulo: ['De mãos dadas', 'até o topo.'], tom: 'profundo', lugar: elos, dura: 14,
      texto: 'Dentro do vaso, cada molécula de água se prende à de cima por pontes de hidrogênio. É a coesão. Elas também grudam na parede: é a adesão. Quando a de cima sai pela folha, a seguinte sobe no lugar. Essa é a teoria da tensão-coesão, de Dixon e Joly.',
      gancho: 'E como ela sai lá em cima?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ponte de hidrogênio', em: 'coesao', d: 4, nota: 'Liga uma molécula à outra e mantém a fila sem buracos.' }, { t: 'Adesão', em: 'adesao', d: 4, nota: 'A parede do vaso segura a água e alivia o peso da coluna.' }, { t: 'Parede com lignina', em: 'parede', d: 4, nota: 'O reforço impede o vaso de murchar sob o puxão.' }] },
    { trilho: 'Evaporação', quando: 'Com o poro aberto', onde: 'No corte da folha', titulo: ['O último passo', 'é virar vapor.'], tom: 'linfa', lugar: evapora, dura: 14,
      texto: 'A água sai da nervura, molha a parede das células e evapora nos vãos da folha. Dali o vapor escapa pelo estômato. Cada molécula que sai puxa a de trás. Calor, vento e ar seco aceleram essa saída. Ar úmido freia.',
      gancho: 'Dá para fechar a torneira?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Fim do xilema', em: 'xil', d: 4, nota: 'A nervura entrega água perto de toda célula.' }, { t: 'Vãos úmidos', em: 'par', d: 4, nota: 'O ar aqui dentro é quase saturado de vapor.' }, { t: 'Vapor', em: 'sai', d: 4, nota: 'Sai pelo mesmo poro por onde o CO₂ entra.' }] },
    { trilho: 'Estômatos', quando: 'No calor do meio-dia', onde: 'Na pele da folha', titulo: ['Fechar', 'também custa.'], tom: 'campo', lugar: fecha, dura: 14,
      texto: 'Quando falta água, a planta produz ácido abscísico. Ele chega às células-guarda, o potássio sai, a água vai junto e o poro se fecha. A perda diminui na hora. O preço é que o CO₂ também fica do lado de fora, e a fotossíntese cai.',
      gancho: 'E se não fechar a tempo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ácido abscísico', em: 'aba', d: 4, nota: 'O hormônio da seca. Age a qualquer hora do dia.' }, { t: 'Poro fechado', em: 'fechado', d: 4, nota: 'As células-guarda murcharam e se encostaram.' }, { t: 'CO₂ barrado', em: 'co2', d: 4, nota: 'Menos carbono entra, então menos açúcar se forma.' }] },
    { trilho: 'Murcha', quando: 'Às duas da tarde', onde: 'Num canteiro úmido', titulo: ['Solo molhado,', 'folha caída.'], tom: 'campo', lugar: murcha, dura: 15,
      texto: 'A planta pode murchar mesmo com o chão úmido. Basta a folha perder água mais rápido do que a raiz consegue repor. O vacúolo esvazia, a célula para de empurrar a parede e perde o turgor. Sem essa pressão, a folha cai. À noite, a raiz alcança e ela se ergue.',
      gancho: 'E quando sobra água?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Folha sem turgor', em: 'folha', d: 4, nota: 'Folha não tem osso: quem a sustenta é a água.' }, { t: 'Vacúolo', em: 'vacuolo', d: 4, nota: 'Cheio, aperta a parede. Vazio, deixa tudo mole.' }, { t: 'Parede celular', em: 'parede', d: 4, nota: 'Mantém a forma, mas sozinha não segura a folha em pé.' }] },
    { trilho: 'Gutação', quando: 'De madrugada', onde: 'Na ponta do capim', titulo: ['Isto não', 'é orvalho.'], tom: 'profundo', lugar: madrugada, dura: 14,
      texto: 'De noite, com o ar úmido, quase não há transpiração. Mas a raiz segue bombeando sais, e a água entra atrás deles. Essa pressão empurra gotas para fora pela borda da folha. É a gutação: água que veio de dentro.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Gota de gutação', em: 'gota', d: 4, nota: 'Orvalho vem do ar e molha a folha toda, não só a ponta.' }, { t: 'Hidatódio', em: 'hidat', d: 4, nota: 'Saída própria para a água líquida, na margem da folha.' }, { t: 'Pressão da raiz', em: 'raiz', d: 4, nota: 'Empurra poucos metros. Não serve para uma árvore alta.' }] },
  ],
  fecho: 'A folha evapora e puxa. Se perde mais do que a raiz repõe, murcha. Fechar o poro salva a água e custa CO₂.',
};
