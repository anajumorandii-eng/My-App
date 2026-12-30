import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, poeira, vista } from '../pecasGenetica';
import { caixa } from '../pecasPlanta';
import { ATOMO, chama, ELEMENTO, ELETRON, nucleoAtomico, nuvem, seta, vidro } from '../pecasQuimica';
import { escritos, letreiros } from '../pecasMedida';

const { sin, cos, PI } = Math;
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;
const SIMBOLOS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
/** Coluna e linha de cada número atômico; lantanídeos e actinídeos ficam na faixa de baixo. */
const casa = (z: number): [number, number] => {
  if (z === 1) return [0, 0]; if (z === 2) return [17, 0]; for (const [ini, l] of [[3, 1], [11, 2]] as const) if (z >= ini && z < ini + 8) return [z - ini < 2 ? z - ini : z - ini + 10, l]; for (const [ini, l] of [[19, 3], [37, 4]] as const) if (z >= ini && z < ini + 18) return [z - ini, l];
  for (const [ini, l] of [[55, 5], [87, 6]] as const) if (z >= ini && z < ini + 32) { const k = z - ini; return k < 2 ? [k, l] : k < 17 ? [k + .5, l + 2.35] : [k - 14, l]; } return [0, 0];
};
const COR = (z: number) => { const [c, l] = casa(z); if (z === 1) return '#dfe6f0'; if (l > 7) return l < 8 ? '#5a8ad8' : '#4a72c0'; if (c === 0) return '#ff6a5a'; if (c === 1) return '#ff9a4a'; if (c === 17) return '#b06aff'; if (c === 16) return '#3fd08a'; if (c > 1 && c < 12) return '#5aa0ff'; return [6, 7, 8, 15, 16, 34].includes(z) ? '#6ae0c0' : '#ffd05a'; };

const tabela: Lugar = v => {
  const po = poeira(v, 150, '#e0e0ff', .016), G = v.grupoVazio({ em: [6.2, -.85, 0], gira: [-.05, -.3, 0] }), K = .275, n = 118, P = SIMBOLOS.map((_, i) => { const [c, l] = casa(i + 1); return v3((c - 8.5) * K, (4 - l) * K * 1.06, 0); }), m = v.muitas(caixa(K * .9, K * .95, .16, .28, 7), { cor: '#ffffff', contorno: .8, borda: '#ffffff', lustro: 1.1, relevo: .015 }, n, (i, o, c) => { o.position.copy(P[i]); c.set(COR(i + 1)); }, { pai: G }), e = escritos(v, SIMBOLOS, K * .62, '#101828', { pai: G }, 1.35), o = new THREE.Object3D(), q = v3();
  v.ponto('grupo', () => G.localToWorld(P[10].clone().add(v3(0, 0, .15)))); v.ponto('periodo', () => G.localToWorld(P[13].clone().add(v3(0, 0, .15)))); v.ponto('gas', () => G.localToWorld(P[1].clone().add(v3(0, .1, .15)))); v.ponto('metal', () => G.localToWorld(P[25].clone().add(v3(0, 0, .15))));
  return t => { po(t); const z = ciclo(t, 16, .22) * 126 - 4; for (let i = 0; i < n; i++) { const k = Math.exp(-((i - z) ** 2) / 5); q.copy(P[i]); q.z = .34 * k; o.position.copy(q); o.scale.setScalar(1 + .22 * k); o.updateMatrix(); m.setMatrixAt(i, o.matrix); q.z += .085 * (1 + .22 * k) + .006; e(i, q, 1 + .22 * k); } m.instanceMatrix.needsUpdate = true; };
};

// Raios atômicos em picômetros, do grupo principal: [símbolo, coluna, período, raio].
const RAIOS: [string, number, number, number][] = [['H', 0, 1, 37], ['He', 7, 1, 31], ...([['Li', 152], ['Be', 112], ['B', 85], ['C', 77], ['N', 75], ['O', 73], ['F', 72], ['Ne', 71]] as const).map(([s, r], i) => [s, i, 2, r] as [string, number, number, number]), ...([['Na', 186], ['Mg', 160], ['Al', 143], ['Si', 118], ['P', 110], ['S', 103], ['Cl', 99], ['Ar', 98]] as const).map(([s, r], i) => [s, i, 3, r] as [string, number, number, number]), ...([['K', 227], ['Ca', 197], ['Ga', 135], ['Ge', 122], ['As', 120], ['Se', 119], ['Br', 114], ['Kr', 112]] as const).map(([s, r], i) => [s, i, 4, r] as [string, number, number, number]), ...([['Rb', 248], ['Sr', 215], ['In', 167], ['Sn', 140], ['Sb', 140], ['Te', 142], ['I', 133], ['Xe', 131]] as const).map(([s, r], i) => [s, i, 5, r] as [string, number, number, number])];
const raios: Lugar = v => {
  const po = poeira(v, 150, '#ffe8d0', .016), G = v.grupoVazio({ em: [6.15, -.95, 0], gira: [-.08, -.18, 0] }), DX = .6, DY = .66, P = RAIOS.map(([, c, l]) => v3((c - 3.5) * DX, (3 - l) * DY, 0)), m = v.muitas(bola(1, 34), { ...ATOMO, cor: '#ffffff', luz: .06 }, RAIOS.length, (i, o, c) => { o.position.copy(P[i]); c.setHSL(.03 + .58 * RAIOS[i][1] / 7, .82, .6); }, { pai: G }), e = escritos(v, RAIOS.map(r => r[0]), .2, '#ffffff', { pai: G }, 1.6), o = new THREE.Object3D(), q = v3();
  seta(v, v3(2.55, 1.55, .3), v3(-1.7, 1.55, .3), .035, '#ffe08a', { pai: G }); seta(v, v3(-2.75, 1.1, .3), v3(-2.75, -1.6, .3), .035, '#ffe08a', { pai: G }); v.ponto('k', () => G.localToWorld(P[26].clone().add(v3(0, -.1, .3)))); v.ponto('f', () => G.localToWorld(P[8].clone().add(v3(0, .1, .2)))); v.ponto('esq', () => G.localToWorld(v3(.6, 1.55, .3))); v.ponto('desce', () => G.localToWorld(v3(-2.75, .3, .3)));
  return t => { po(t); const u = ciclo(t, 11, .85), k = suave(trecho(u, .02, .4)); RAIOS.forEach(([, c, l, r], i) => { const s = r / 248 * .345 * mistura(.25, 1, suave(trecho(k, (c + l) * .04, .5 + (c + l) * .04))); o.position.copy(P[i]); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); q.copy(P[i]); q.z = s + .02; e(i, q, .62 + r / 400); }); m.instanceMatrix.needsUpdate = true; };
};

const puxao: Lugar = v => {
  const po = poeira(v, 150, '#d8f0ff', .016), A = ([[4.75, 11, 1.18, '#a86aff', [2, 8, 1], 'Na'], [7.75, 17, .72, '#3fd060', [2, 8, 7], 'Cl']] as const).map(([x, z, R, cor, cam, s]) => { const G = v.grupoVazio({ em: [x, -.75, 0], gira: [.95, 0, .1] }), nu = nucleoAtomico(v, z, z + 1, .052, { em: [x, -.75, 0] }, 14); nuvem(v, R * 1.03, cor, { em: [x, -.75, 0] }, .34); const r = [R * .3, R * .58, R]; r.forEach(q => v.malha(new THREE.TorusGeometry(q, .011, 8, 140), { cor: '#e8f0ff', luz: .7, contorno: 0, relevo: 0 }, { pai: G })); const el = cam.map((n, i) => { const g = v.grupoVazio({ pai: G }); v.muitas(bola(i === 2 ? .062 : .045, 16), ELETRON, n, (k, o) => { const a = k * PI * 2 / n; o.position.set(cos(a) * r[i], sin(a) * r[i], 0); }, { pai: g }); return g; }); return { nu, el, s, x, R }; });
  letreiros(v, [['Na · 11 prótons', 4.75, -2.45, .3], ['Cl · 17 prótons', 7.75, -2.45, .3]], .24, '#ffffff', {}, 8); const F = [0, 1, 2, 3].map(i => { const a = i * PI / 2 + PI / 4; return seta(v, v3(7.75 + cos(a) * 1.32, -.75 + sin(a) * 1.32, .2), v3(7.75 + cos(a) * .86, -.75 + sin(a) * .86, .2), .035, '#ffe08a'); });
  v.ponto('na', () => v3(4.75, .45, .2)); v.ponto('cl', () => v3(7.75, -.02, .3)); v.ponto('nucleo', () => v3(7.75, -.82, .5)); return t => { po(t); A.forEach(({ nu, el }, j) => { nu.rotation.set(t * .2, t * .3, 0); el.forEach((g, i) => { g.rotation.z = t * (.9 - i * .22) * (j ? 1.2 : 1); }); }); F.forEach(s => s.scale.setScalar(1 + .015 * sin(t * 3))); };
};

const ionizacao: Lugar = v => {
  const Y = -2.6; chao(v, Y, '#4a2a3a', '#201020'); const po = poeira(v, 130, '#ffd8e8', .018), L = [['Na', 496, '#a86aff'], ['Mg', 738, '#7a8aff'], ['Al', 578, '#5ab0ff'], ['Si', 787, '#4ad0e0'], ['P', 1012, '#5ae0a0'], ['S', 1000, '#c0e04a'], ['Cl', 1251, '#ffc83a'], ['Ar', 1521, '#ff8a5a']] as const, H = (e: number) => e / 1521 * 2.45, X = (i: number) => 3.95 + i * .63, G = v.grupoVazio({}), col = L.map(([, e, c], i) => v.malha(new THREE.CylinderGeometry(.21, .21, 1, 44).translate(0, .5, 0), { cor: c, opaco: .82, denso: true, contorno: 1, borda: '#ffffff', lustro: 1.3, relevo: 0, luz: .15 }, { em: [X(i), Y, 0], escala: [1, H(e), 1], pai: G }));
  const e = L.map(([, en], i) => v.malha(bola(.1, 20), ELETRON, { em: [X(i), Y + H(en), 0], pai: G })); letreiros(v, L.map(([s], i) => [s, X(i), Y + .2, .26] as const), .24, '#ffffff', { pai: G }, 2); v.ponto('na', () => v3(X(0), Y + H(496) + .2, .1)); v.ponto('cl', () => v3(X(6), Y + H(1251) + .2, .1)); v.ponto('ar', () => v3(X(7), Y + H(1521) + .1, .1));
  return t => { po(t); const u = ciclo(t, 12, .72); L.forEach(([, en], i) => { const s = suave(trecho(u, .03 + i * .03, .3 + i * .03)); col[i].scale.y = Math.max(.02, H(en) * s); const sai = trecho(u, .5 + H(en) * .09, .62 + H(en) * .09); e[i].position.set(X(i), Y + H(en) * s + .13 + sai * sai * 2.4, 0); e[i].scale.setScalar(Math.max(.001, 1 - trecho(sai, .75, 1))); }); };
};

const ions: Lugar = v => {
  const po = poeira(v, 150, '#d8fff0', .016), K = .0052, mk = (x: number, y: number, r: number, cor: string) => { const g = v.grupoVazio({ em: [x, y, 0] }); v.malha(bola(r * K, 56), { ...ATOMO, cor, opaco: .55, contorno: 1.1 }, { pai: g, ordem: 8 }); nuvem(v, r * K * 1.12, cor, { pai: g }, .3); v.malha(bola(.09, 24), { cor: '#ffb04a', luz: 1, contorno: .4, relevo: 0 }, { pai: g }); return g; }, C = [ELEMENTO.Na[0], ELEMENTO.Cl[0]], A = [mk(4.7, -.05, 186, C[0]), mk(7.6, -.05, 102, C[0]), mk(4.7, -2.05, 99, C[1]), mk(7.6, -2.05, 181, C[1])];
  seta(v, v3(5.85, -.05, 0), v3(6.85, -.05, 0), .04, '#ffffff'); seta(v, v3(5.45, -2.05, 0), v3(6.45, -2.05, 0), .04, '#ffffff'); letreiros(v, [['Na', 4.7, -.05, 1], ['Na⁺', 7.6, -.05, .56], ['Cl', 4.7, -2.05, .55], ['Cl⁻', 7.6, -2.05, .98]], .32, '#ffffff', {}, 2.4); const e = [v.malha(bola(.085, 20), ELETRON), v.malha(bola(.085, 20), ELETRON)];
  v.ponto('na', () => v3(4.7, .85, .3)); v.ponto('cat', () => v3(7.6, .45, .3)); v.ponto('ani', () => v3(7.9, -1.25, .4)); return t => { po(t); const u = ciclo(t, 7, .45); e[0].position.set(5.75 + u * 1.2, .3 + u * .75, .2); e[1].position.set(5.35 + u * 1.2, -1.15 - .6 * u, .2); e.forEach(q => q.scale.setScalar(Math.max(.001, sin(u * PI) ** .5))); A.forEach((g, i) => { const s = 1 + .012 * sin(t * 1.6 + i); g.scale.setScalar(s); }); };
};

const familias: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#3a4a4a', '#182424'); const po = poeira(v, 120, '#ffe8c8', .018), X = 4.85, R = 1.12; vidro(v, [[.01, .04], [R * .8, .04], [R * .97, .22], [R, .95], [R + .06, 1.0]], { em: [X, Y, 0] }); v.malha(new THREE.CylinderGeometry(R * .97, R * .84, .6, 80), { cor: '#5ac0f0', opaco: .3, contorno: .9, borda: '#e0f8ff', lustro: 1.3, relevo: 0, forma: 'vec3 forma(vec3 p) { p.y += step(0., p.y) * .02 * sin(p.x * 9. + tempo * 4.) * cos(p.z * 8. - tempo * 3.); return p; }' }, { em: [X, Y + .38, 0], ordem: 5 });
  const M = v.grupoVazio({}); v.malha(bola(.13, 30), { cor: '#e8ecf4', mancha: '#a8b0c0', manchas: .3, contorno: .6, borda: '#ffffff', lustro: 2, relevo: .05 }, { pai: M }); chama(v, .15, .72, { em: [0, .04, 0], pai: M }, '#ffa820'); const fum = v.muitas(bola(1, 14), { cor: '#ffffff', opaco: .09, contorno: .4, relevo: .2, lustro: 0 }, 30, () => {}), o = new THREE.Object3D(), onde = (t: number) => v3(X + cos(t * 1.1) * .5 + .14 * sin(t * 4.1), Y + .73, sin(t * 1.5) * .5 + .12 * cos(t * 3.3));
  const FX = 6.75; vidro(v, [[.01, .03], [.6, .03], [.66, .12], [.2, 1.25], [.2, 1.6], [.25, 1.64]], { em: [FX, Y, 0] }); v.malha(new THREE.LatheGeometry([[.01, .05], [.57, .05], [.62, .13], [.19, 1.2], [.01, 1.22]].map(([x, y]) => new THREE.Vector2(x, y)), 60), { cor: '#b8e04a', opaco: .34, contorno: .3, relevo: 0, luz: .15, pinta: 'alfa *= .6 + .7 * texture(ruido, vP * .35 + vec3(0., -tempo * .03, 0.)).r;' }, { em: [FX, Y, 0], ordem: 5 }); v.malha(new THREE.CylinderGeometry(.2, .17, .24, 30), { cor: '#a86a3a', manchas: .5, mancha: '#7a4a24', relevo: .04 }, { em: [FX, Y + 1.66, 0] });
  const NX = 8.15; v.tubo([v3(NX, Y + .3, 0), v3(NX, Y + 1.4, 0), v3(NX, Y + 2.7, 0)], .1, { cor: '#ff5a2a', luz: 1.6, contorno: .5, borda: '#ffd8b0', relevo: 0 }, {}, 50, 24); nuvem(v, 1, '#ff5a2a', { em: [NX, Y + 1.5, 0], escala: [.36, 1.6, .36] }, .2); for (const y of [.22, 2.76]) v.malha(new THREE.CylinderGeometry(.14, .14, .2, 30), { cor: '#8a92a2', lustro: 1.3, contorno: .5, relevo: 0 }, { em: [NX, Y + y, 0] }); v.malha(new THREE.CylinderGeometry(.3, .34, .12, 40), { cor: '#4a505c', lustro: 1, contorno: .5, relevo: .02 }, { em: [NX, Y + .06, 0] });
  v.ponto('na', () => M.position.clone().add(v3(0, .5, 0))); v.ponto('cl', () => v3(FX, Y + .7, .5)); v.ponto('ne', () => v3(NX, Y + 1.9, .2)); return t => { po(t); M.position.copy(onde(t)); for (let i = 0; i < 30; i++) { const u = ((t * .4 + i / 30) % 1 + 1) % 1; o.position.copy(onde(t - u * 1.2)); o.position.y += .2 + u * 1.5; o.position.x += .15 * sin(i * 3 + u * 4); o.scale.setScalar(.03 + .13 * u); if (u > .85) o.scale.multiplyScalar((1 - u) / .15); o.updateMatrix(); fum.setMatrixAt(i, o.matrix); } fum.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const tabelaPeriodica: Mergulho = {
  id: 'summary-quimica-organizacao-da-tabela-periodica-dos-elementos', materia: 'quimica', nome: 'O mapa que prevê o comportamento dos átomos',
  atos: [
    { trilho: 'O mapa', quando: 'Do H ao Og', onde: 'Diante dos 118 elementos', titulo: ['Um próton', 'a mais por casa.'], tom: 'nervo', lugar: tabela, dura: 14,
      texto: 'Os elementos seguem a ordem do número atômico, que é o número de prótons, e não a da massa. A linha é o período: diz quantas camadas de elétrons o átomo tem. A coluna é a família: reúne átomos com a mesma quantidade de elétrons na última camada.',
      gancho: 'O que muda de uma casa para outra?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Família', em: 'grupo', d: 4, nota: 'É a coluna: átomos de comportamento químico parecido.' }, { t: 'Período', em: 'periodo', d: 4, nota: 'Linha: o terceiro período tem três camadas.' }, { t: 'Gases nobres', em: 'gas', d: 4, nota: 'Última camada completa: quase não reagem.' }, { t: 'Metais de transição', em: 'metal', d: 4, nota: 'O bloco do meio, onde ficam o ferro e o cobre.' }] },
    { trilho: 'Raio', quando: 'Ao comparar tamanhos', onde: 'Nos grupos principais', titulo: ['Cresce para baixo', 'e para a esquerda.'], tom: 'bancada', lugar: raios, dura: 12,
      texto: 'Cada bola tem o tamanho proporcional ao raio medido do átomo. Descendo a família, entra uma camada nova e o átomo cresce. Indo para a direita no período, ele encolhe, mesmo com mais elétrons. Parece ao contrário, mas há um motivo.',
      gancho: 'Por que ele encolhe?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Rubídio: 248 pm', em: 'k', d: 4, nota: 'Tem cinco camadas e só um elétron na última.' }, { t: 'Flúor: 72 pm', em: 'f', d: 4, nota: 'Um dos menores: duas camadas bem puxadas.' }, { t: 'Cresce para cá', em: 'esq', d: 4, nota: 'Há menos prótons puxando as mesmas camadas.' }, { t: 'Cresce para baixo', em: 'desce', d: 4, nota: 'Cada linha acrescenta uma camada de elétrons.' }] },
    { trilho: 'Carga nuclear', quando: 'No terceiro período', onde: 'Entre sódio e cloro', titulo: ['Mais prótons,', 'puxão mais forte.'], tom: 'nucleo', lugar: puxao, dura: 12,
      texto: 'Sódio e cloro têm três camadas cada um. Mas o cloro tem 17 prótons, e o sódio, 11. As camadas de dentro blindam quase igual nos dois, então o elétron de fora sente no cloro um puxão bem maior. As camadas se apertam, e o átomo fica menor.',
      gancho: 'E tirar um elétron, é fácil?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sódio: 186 pm', em: 'na', d: 4, nota: 'O elétron de fora está longe e pouco preso.' }, { t: 'Cloro: 99 pm', em: 'cl', d: 4, nota: 'Sete elétrons na última camada, todos bem puxados.' }, { t: '17 prótons', em: 'nucleo', d: 4, nota: 'Seis a mais que o sódio, com a mesma blindagem.' }],
      previsao: { pergunta: 'De quem é mais difícil arrancar um elétron?', opcoes: ['Do sódio', 'Do cloro'], certa: 1, porque: 'No cloro o elétron está mais perto do núcleo e mais puxado: a energia de ionização é maior.' } },
    { trilho: 'Ionização', quando: 'Ao arrancar um elétron', onde: 'Do sódio ao argônio', titulo: ['O preço', 'de cada elétron.'], tom: 'torax', lugar: ionizacao, dura: 13,
      texto: 'A altura da coluna é a energia para arrancar o primeiro elétron. Ela sobe da esquerda para a direita, ao contrário do raio: átomo pequeno segura mais. O sódio cede com 496 kJ/mol; o cloro exige 1251. Há dois degraus fora da ordem, no alumínio e no enxofre.',
      gancho: 'E depois que ele sai?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sódio: cede fácil', em: 'na', d: 4, nota: 'Por isso ele quase sempre aparece como Na⁺.' }, { t: 'Cloro: segura', em: 'cl', d: 4, nota: 'Em vez de perder, ganha um elétron e vira Cl⁻.' }, { t: 'Argônio: o maior', em: 'ar', d: 4, nota: 'Camada completa: é o mais caro do período.' }] },
    { trilho: 'Íons', quando: 'Ao perder ou ganhar', onde: 'No sódio e no cloro', titulo: ['Um encolhe,', 'o outro incha.'], tom: 'linfa', lugar: ions, dura: 12,
      texto: 'Ao perder o elétron, o sódio fica sem a terceira camada, e os 11 prótons puxam só 10 elétrons: o cátion é bem menor que o átomo. O cloro ganha um elétron com os mesmos 17 prótons. Os elétrons se repelem mais, e o ânion é maior que o átomo.',
      gancho: 'E como isso aparece no mundo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Átomo de sódio', em: 'na', d: 4, nota: 'Tem 186 pm de raio e três camadas de elétrons.' }, { t: 'Cátion: 102 pm', em: 'cat', d: 4, nota: 'Perdeu a camada de fora inteira: sobraram duas.' }, { t: 'Ânion: 181 pm', em: 'ani', d: 4, nota: 'Um elétron a mais, e nenhum próton a mais.' }] },
    { trilho: 'Famílias', quando: 'No laboratório', onde: 'Três vizinhos de período', titulo: ['A coluna', 'dita o jeito.'], tom: 'bancada', lugar: familias, dura: 13,
      texto: 'Um alcalino entrega seu único elétron tão fácil que queima na água. Um halogênio, a um elétron de completar a camada, é muito reativo. Um gás nobre já está completo: só brilha no tubo.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sódio na água', em: 'na', d: 4, nota: 'Forma NaOH e libera H₂, que pega fogo. Só com proteção.' }, { t: 'Cloro', em: 'cl', d: 4, nota: 'Gás amarelo-esverdeado e tóxico: um halogênio.' }, { t: 'Neônio', em: 'ne', d: 4, nota: 'A luz vem da descarga elétrica, sem reação.' }] },
  ],
  fecho: 'Raio cresce para baixo e para a esquerda; energia de ionização, no sentido contrário.',
};
