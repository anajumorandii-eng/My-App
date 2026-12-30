import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, GOTA, raiz, relva, TERRA } from '../pecasEcologia';
import { ACUCAR, feixeDeTubos } from '../pecasFungos';
import { arquegonio, CEL_VERDE, CLOROPLASTO, esporangio, feixeVascular, nadadores, parenquima, protalo } from '../pecasBotanica';
import { caixa } from '../pecasPlanta';

const { sin, cos, PI, max } = Math;
const FOLHA: Partial<OpcoesDoTecido> = { contorno: .4, borda: '#f4ffd8', lustro: .35, relevo: .05, pinta: 'cor = pow(cor, vec3(.82)) * 1.2;' };
const ORVALHO: OpcoesDoTecido = { cor: '#d8f4ff', opaco: .3, contorno: 1.6, borda: '#ffffff', lustro: 2, relevo: 0, luz: .06 };
const AGUA: OpcoesDoTecido = { cor: '#5ac0ff', contorno: 1, borda: '#e8f8ff', lustro: 1.6, luz: .22, relevo: 0 };

const musgo: Lugar = v => {
  const Y = -3; chao(v, Y, '#5a5230', '#2a3416'); feixes(v, 6, 4, 7, '#f0ffc8'); const po = poeira(v, 120, '#f4ffd0', .022); bosque(v, 'samambaia', 3.4, [[1.4, -4.4], [10.8, -4], [4.6, -7], [8, -8]], Y); bosque(v, 'arvore', 10, [[-1, -12], [4, -15], [9.6, -13]], Y); encosta(criatura(v, 'pedra-musgo', 8, { em: [6.6, 0, -1.8], gira: [0, 1, 0] }, { contorno: .25 }), -1.6, 'topo');
  const M = v.grupoVazio({ em: [5.5, 0, .2], gira: [.1, .3, 0] }); M.add(criatura(v, 'musgo-capsula', 4.4, {}, FOLHA)); encosta(M, -2.7); const H = v.grupoVazio({ em: [8.1, 0, .3], gira: [.2, -.3, 0] }); H.add(criatura(v, 'hepatica', 3, {}, FOLHA)); encosta(H, -2.95); const R = v.grupoVazio({ em: [7.2, 0, -1.6], gira: [.2, 1, 0] }); R.add(criatura(v, 'musgo-rosa', 3.8, {}, FOLHA)); encosta(R, -2.2);
  const g = v.muitas(bola(.07, 18), ORVALHO, 34, () => {}); g.renderOrder = 8; const o = new THREE.Object3D(), pinga = (t: number) => { for (let i = 0; i < 34; i++) { const a = i * 2.39996, r = Math.sqrt((i + .5) / 34); o.position.set(5.5 + cos(a) * r * 1.7, -1.35 - r * r * .75 + .12 * sin(i * 3), .5 + sin(a) * r * .9); o.scale.setScalar(.6 + .5 * ((i * .37) % 1) + .15 * sin(t * .7 + i)); o.updateMatrix(); g.setMatrixAt(i, o.matrix); } g.instanceMatrix.needsUpdate = true; }; pinga(0);
  v.ponto('musgo', () => v3(5.3, -.75, .5)); v.ponto('hepatica', () => v3(8.2, -1.35, .4)); v.ponto('gota', () => v3(6.2, -1.5, 1.1)); return t => { po(t); pinga(t); };
};

const geracoes: Lugar = v => {
  const T = -1.75, zf = -.1; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); const po = poeira(v, 110, '#f4ffd0', .022); feixes(v, 6, 4, 6.4, '#f0ffc8'); const M = v.grupoVazio({ em: [5.9, 0, .55] }); M.add(criatura(v, 'musgo-tapete', 4.7, {}, FOLHA)); M.position.y = -1.25; for (const [x, z, a, D] of [[8.7, -1.3, 1.2, 4.6], [3.4, -1.6, 2.4, 4.4], [10.8, -2.4, 4, 4.6], [1.2, -2.4, .4, 4.4]] as const) { const G = v.grupoVazio({ em: [x, T + D * .02, z], gira: [0, a, 0] }); G.add(criatura(v, 'musgo-tapete', D, {}, FOLHA)); } bosque(v, 'arvore', 9, [[0, -11], [5, -14], [10, -12]], T);
  const e = corrente(v, bola(1, 10), { cor: '#d8e86a', luz: .5, contorno: .8, borda: '#fff', relevo: 0 }, 90, .028, (i, u) => v3(5.6 + .8 * sin(i * 2.4) + u * 2.6, .55 + .35 * cos(i * 1.7) + .5 * sin(u * 4 + i) - u * u * 1.6, .7 + .5 * sin(i)), .08);
  v.ponto('capsula', () => v3(5.9, .75, .7)); v.ponto('gameta', () => v3(6.4, -1, .8)); v.ponto('rizo', () => v3(5.8, -2.5, .9)); return t => { po(t); e(t); M.rotation.z = .025 * sin(t * .7); };
};

const nado: Lugar = v => {
  const po = poeira(v, 170, '#d8f8ff', .022); v.multidao(['#7ac85a', '#5aa84a', '#a8d870'], 40, 8, 20, .5); const F = -2.7; v.muitas(caixa(1, .8, 1, .5, 8), { ...CEL_VERDE, opaco: .9 }, 150, (i, o, c) => { const l = Math.floor(i / 25); o.position.set(-4 + (i % 25) * .92 + (l % 2) * .46, F - .5 + .12 * sin(i * 1.7), 1.4 - l * .9); c.setScalar(v.entre(.8, 1.05)); }); v.muitas(bola(.1, 12), CLOROPLASTO, 260, (i, o) => { o.position.set(-4 + ((i * .618) % 1) * 22, F - .12 + .06 * sin(i), 1.9 - 4.6 * ((i * .377) % 1)); o.scale.set(1.3, .7, 1); });
  const A = arquegonio(v, 3.6, { em: [6.9, -1.25, 0] }); arquegonio(v, 2.7, { em: [9.8, -1.7, -2.4] }); arquegonio(v, 2.5, { em: [2.9, -1.8, -2.8] }); const n = nadadores(v, 20, .34, (i, u) => { const a = i * 2.39996, b = A.boca(), f = A.fundo(); if (u > .72) { const k = (u - .72) / .28; return v3(b.x + .07 * sin(k * 9 + i), mistura(b.y, f.y + .55, k), b.z + .07 * cos(k * 9)); } const k = u / .72; return v3(mistura(2.9 + 1.1 * sin(a), b.x, k) + .4 * sin(k * 7 + i) * (1 - k), mistura(-.2 + 1.7 * cos(a), b.y, k) + .3 * cos(k * 6 + i) * (1 - k), mistura(.6 + sin(i), b.z, k)); }, .055);
  v.ponto('ante', () => v3(4.6, .45, .5)); v.ponto('oos', () => A.fundo().add(v3(.5, -.1, .5))); v.ponto('arq', () => A.boca().add(v3(.35, -.2, .2))); return t => { po(t); n(t); A.oos.scale.setScalar(1 + .03 * sin(t * 2)); };
};

const fronde: Lugar = v => {
  const T = -1.55, zf = .1; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); relva(v, T, zf, 160); feixes(v, 7, 4, 6.4, '#f0ffc8'); const po = poeira(v, 110, '#f4ffd0', .022); bosque(v, 'samambaia', 6.6, [[6, -.4, 1, 0]], T - .1); bosque(v, 'samambaia', 4.4, [[10.4, -2.6, 1, 2], [1.6, -3, 1, 1], [8.6, -5, 1.1, 4], [4, -6, 1, 3]], T); bosque(v, 'arvore', 10, [[-1, -11], [5, -14], [11, -12]], T);
  const RZ: OpcoesDoTecido = { cor: '#9a6a3a', mancha: '#5a3418', manchas: .6, relevo: .5, grao: 5, contorno: .4, borda: '#ffe0b0' }; raiz(v, [v3(3.5, -2.45, zf + .12), v3(4.7, -2.15, zf + .3), v3(6, -1.75, zf + .3), v3(7.2, -2.1, zf + .3), v3(8.4, -2.25, zf + .15)], .19, .16, RZ, 120, 18); feixeDeTubos(v, Array.from({ length: 30 }, (_, i) => { const u = i / 29, x = 3.7 + 4.6 * u, y = -2.4 + .55 * sin(u * PI); return [v3(x, y, zf + .25), v3(x + .15 * sin(i), y - .5, zf + .3), v3(x + .35 * sin(i * 2), y - .9 - .3 * ((i * .37) % 1), zf + .2)]; }), (_, u) => .03 * (1 - .7 * u), { cor: '#d8b888', contorno: .4, borda: '#fff0d8' });
  v.ponto('fronde', () => v3(6.9, .9, 0)); v.ponto('rizoma', () => v3(7.6, -2.1, .5)); v.ponto('raiz', () => v3(5, -2.9, .5)); return t => { po(t); };
};

const vasos: Lugar = v => {
  const h = 9, em = [6.1, -1, -.6] as const, G = v.grupoVazio({ em }), po = poeira(v, 120, '#f4ffd8', .02); v.multidao(['#8ac85a', '#6aa84a', '#c8e08a'], 40, 9, 22, .4); parenquima(v, h, 1.55, 2.5, { pai: G }); const X = [[-.62, .1, .36], [.02, .25, .42], [.7, .1, .34], [-.25, -.5, .3], [.4, -.55, .32]] as const, F = [[-1.18, .25, .19], [1.22, .22, .2], [-1.15, -.3, .17], [1.15, -.35, .18]] as const; feixeVascular(v, h, X, F, { pai: G });
  const ag = corrente(v, GOTA.g, AGUA, 66, .15, (i, u) => { const [x, z, r] = X[i % 3]; return G.localToWorld(v3(x + r * .4 * sin(i * 2.4), mistura(-4, 4, u), z + r * .35 + .1 * cos(i))); }, .09), ac = corrente(v, ACUCAR.g, ACUCAR.o, 26, .62, (i, u) => { const [x, z, r] = F[i % 2]; return G.localToWorld(v3(x + r * .3 * sin(i * 2), mistura(4, -4, u), z + r * .7)); }, .06);
  v.ponto('xil', () => v3(6.1, .3, .2)); v.ponto('flo', () => v3(7.35, -.6, .1)); v.ponto('par', () => v3(4.3, -1.7, 0)); return t => { po(t); ag(t); ac(t); };
};

const soros: Lugar = v => {
  const po = poeira(v, 130, '#fff4c0', .022); feixes(v, 6, 4, 7, '#f0ffc8'); const Fr = v.grupoVazio({ em: [8.6, .6, -4.4], gira: [.3, -.5, .5] }); Fr.add(criatura(v, 'fronde', 8, {}, FOLHA)); const L = new THREE.PlaneGeometry(9, 4.6, 200, 90), FL = v.grupoVazio({ em: [6.4, -1.6, -.7], gira: [-.62, 0, -.1] }); v.malha(L, { cor: '#8ac04a', mancha: '#4e8a2a', manchas: .4, opaco: .99, denso: true, lado: THREE.DoubleSide, relevo: .25, grao: 3, contorno: .45, borda: '#f0ffc8', lustro: .5, forma: 'vec3 forma(vec3 p) { float n = abs(p.y); return vec3(p.xy, .16 * exp(-n * n * 60.) - .06 * n * n + .1 * sin(p.x * .9) + .04 * sin(p.x * 5.) * smoothstep(.6, 2.2, n)); }', pinta: 'float n = abs(vG.y), borda1 = 2.05 * sqrt(max(0., 1. - pow(abs(vG.x) / 4.5, 2.6))) - .13 * abs(sin(vG.x * 3.4)); if (n > borda1) discard; float r = vG.x * 1.25 - n * .75; float vei = smoothstep(.12, .03, abs(fract(r) - .5)) * step(.12, n); cor = mix(cor, vec3(.8, .95, .55), vei * .6 + smoothstep(.12, .02, n) * .7);' }, { pai: FL });
  const cs = [[-2.5, .85], [-.95, .85], [.6, .85], [2.15, .85], [-1.9, -.85], [-.3, -.85], [1.3, -.85], [2.8, -.8]] as const; cs.forEach(([x, y], k) => { v.muitas(bola(.135, 18), { cor: '#c87a34', mancha: '#7a3a14', manchas: .6, contorno: .7, borda: '#ffd8a0', lustro: .8, relevo: .5, grao: 7 }, 22, (i, o) => { const a = i * 2.39996 + k, r = .44 * Math.sqrt((i + .5) / 22); o.position.set(x + cos(a) * r, y + sin(a) * r * .9, .12 + .22 * (1 - r * r * 4)); o.rotation.set(a, i, 0); o.scale.set(1, .85, 1.15); }, { pai: FL }); });
  const E = esporangio(v, .62, { em: [5.7, .35, .8], gira: [0, -.3, -.2] }, true); const e = corrente(v, v.proteina(1, 9, 3), { cor: '#ffd84a', mancha: '#c88a1a', manchas: .5, luz: .2, contorno: .8, borda: '#fff8d0', relevo: .4, grao: 5 }, 70, .065, (i, u) => { const a = PI * (.25 + .4 * ((i * .618) % 1)), k = Math.pow(u, .6); return v3(5.7 + cos(a) * k * 2.4 + .3 * sin(i) * (1 - k), .35 + sin(a) * k * 2 - u * u * 2.6 + .3 * cos(i) * (1 - k), .8 + .7 * sin(i * 3) * k); }, .14);
  v.ponto('soro', () => FL.localToWorld(v3(.6, .85, .5))); v.ponto('anulo', () => v3(5.05, .5, .9)); v.ponto('esporo', () => v3(6.9, .9, .9)); return t => { po(t); e(t); E.rotation.z = -.2 + .12 * max(0, sin(t * 2.6)) * max(0, sin(t * .8)); };
};

const coracao: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#4a3420', '#241608'); const po = poeira(v, 130, '#f0ffd0', .022); feixes(v, 6, 4, 7, '#f0ffc8'); const P = protalo(v, 4.4, { em: [5.9, -1.55, .1], gira: [-.72, 0, .08] }); protalo(v, 2.6, { em: [9.8, -2.2, -2.2], gira: [-.9, 0, -.4] }); protalo(v, 2.4, { em: [2.4, -2.3, -2.4], gira: [-1, 0, .5] }); bosque(v, 'musgo-rosa', 2.8, [[9.4, -.2, .8, 1], [2.6, -4, 1, 2], [11.6, -3, 1.2, 0]], Y - .2, FOLHA); bosque(v, 'samambaia', 4, [[8, -6], [3, -8], [12, -7]], Y); const J = v.grupoVazio({ em: [6.35, -1.45, .15], gira: [0, .4, .1] }); J.add(criatura(v, 'samambaia', 2.7, {}, {})); encosta(J, -1.75);
  v.malha(bola(1, 40), { ...ORVALHO, opaco: .14, contorno: 1.1 }, { em: [5.1, -1.95, 1], escala: [.95, .42, .6], ordem: 9 }); const n = nadadores(v, 12, .15, (i, u) => { const a = i * 2.39996 + u * 9; return v3(5.1 + cos(a) * (.2 + .5 * ((i * .37) % 1)), -1.9 + .14 * sin(a * 1.7), 1.1 + .25 * sin(a)); }, .05);
  v.ponto('protalo', () => P.localToWorld(v3(1.35, .7, .3))); v.ponto('jovem', () => v3(6.4, .25, .3)); v.ponto('agua', () => v3(5, -1.6, 1.4)); return t => { po(t); n(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const briofitasEPteridofitas: Mergulho = {
  id: 'summary-biologia-plantas-terrestres-i-briofitas-e-pteridofitas', materia: 'biologia', nome: 'Verdes que ainda precisam da chuva', orgaos: ['musgo-capsula', 'musgo-tapete', 'musgo-rosa', 'hepatica', 'fronde', 'samambaia', 'arvore', 'pedra-musgo'],
  atos: [
    { trilho: 'Musgo', quando: 'Depois do orvalho', onde: 'Numa pedra da mata', titulo: ['As primeiras', 'a sair da água.'], tom: 'mata', lugar: musgo, dura: 14,
      texto: 'Musgos e hepáticas são briófitas: plantas sem vasos condutores. A água passa de célula em célula, devagar, e só alcança poucos centímetros. Raiz, caule e folha verdadeiros também não há: existem rizoide, cauloide e filoide.',
      gancho: 'E esses fios com cápsula?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Musgo', em: 'musgo', d: 4, nota: 'Cresce em tapete: juntas, as plantinhas seguram água como esponja.' }, { t: 'Hepática', em: 'hepatica', d: 4, nota: 'Outra briófita. As sombrinhas carregam os órgãos reprodutores.' }, { t: 'Orvalho', em: 'gota', d: 4, nota: 'É absorvido pelo corpo todo. Sem ele, o musgo seca e espera.' }],
      previsao: { pergunta: 'Por que o musgo é tão baixo?', opcoes: ['Não tem vasos', 'Falta sol'], certa: 0, porque: 'Sem xilema e floema, a água não sobe longe. O tamanho fica limitado ao que passa entre as células.' } },
    { trilho: 'Duas gerações', quando: 'Na mesma planta', onde: 'Rente ao chão', titulo: ['Um filho', 'na cabeça da mãe.'], tom: 'mata', lugar: geracoes, dura: 14,
      texto: 'O tapete verde é o gametófito, haploide, a fase que dura. A haste com cápsula é outra geração: o esporófito, diploide, que vive preso e alimentado pela planta de baixo. Na cápsula ocorre a meiose, e dela saem os esporos.',
      gancho: 'Como os gametas se encontram?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Esporófito (2n)', em: 'capsula', d: 4, nota: 'Haste e cápsula. Depende do gametófito e dura pouco.' }, { t: 'Gametófito (n)', em: 'gameta', d: 4, nota: 'A parte verde. Nos musgos, é a fase dominante.' }, { t: 'Rizoides', em: 'rizo', d: 4, nota: 'Prendem a planta. Não são raízes: não têm vasos.' }] },
    { trilho: 'O nado', quando: 'Quando chove', onde: 'Numa película de água', titulo: ['Sem água,', 'não há encontro.'], tom: 'gota', lugar: nado, dura: 14,
      texto: 'O gameta masculino tem flagelos e precisa nadar. Ele sai de um musgo, cruza a água da chuva ou do orvalho e entra no arquegônio, onde a oosfera espera parada. Seca a película, acaba a viagem. É isso que prende essas plantas aos lugares úmidos.',
      gancho: 'E a samambaia, que é maior?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Anterozoide', em: 'ante', d: 4, nota: 'Feito por mitose, porque o gametófito já é haploide.' }, { t: 'Arquegônio', em: 'arq', d: 4, nota: 'Vaso de células com pescoço oco. Protege a oosfera.' }, { t: 'Oosfera', em: 'oos', d: 4, nota: 'Fecundada, vira o zigoto, e o embrião cresce ali dentro.' }] },
    { trilho: 'Samambaia', quando: 'Há 400 milhões de anos', onde: 'Num barranco', titulo: ['Agora sim,', 'raiz e folha.'], tom: 'mata', lugar: fronde, dura: 14,
      texto: 'Samambaias, avencas e cavalinhas são pteridófitas. Têm raiz, caule e folha de verdade. O caule costuma ficar deitado sob o solo: é o rizoma. A folha é a fronde. E a planta que você vê é o esporófito, que aqui se tornou a fase dominante.',
      gancho: 'O que a deixa crescer?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Fronde', em: 'fronde', d: 4, nota: 'Folha grande e recortada, com nervuras ligadas aos vasos.' }, { t: 'Rizoma', em: 'rizoma', d: 4, nota: 'É caule, não raiz: dele brotam as frondes.' }, { t: 'Raízes', em: 'raiz', d: 4, nota: 'Com vasos por dentro, puxam a água do solo.' }] },
    { trilho: 'Vasos', quando: 'O dia inteiro', onde: 'Dentro do caule', titulo: ['O encanamento', 'chegou.'], tom: 'gota', lugar: vasos, dura: 14,
      texto: 'A novidade das pteridófitas são os tecidos condutores. O xilema leva água e sais da raiz para cima. O floema distribui o açúcar feito nas folhas. O xilema ainda tem lignina, que endurece a parede e sustenta o corpo. Com isso, a planta ganha altura.',
      gancho: 'E os pontinhos na folha?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Xilema', em: 'xil', d: 4, nota: 'Células mortas e ocas. Os anéis de lignina impedem que amassem.' }, { t: 'Floema', em: 'flo', d: 4, nota: 'Células vivas, separadas por placas com furos.' }, { t: 'Parênquima', em: 'par', d: 4, nota: 'Preenche o caule e guarda reservas em volta dos vasos.' }] },
    { trilho: 'Soros', quando: 'Num dia seco', onde: 'Embaixo da folha', titulo: ['Uma catapulta', 'de esporos.'], tom: 'mata', lugar: soros, dura: 14,
      texto: 'Os pontos escuros embaixo da fronde são soros. Cada soro reúne muitos esporângios, e é dentro deles que a meiose produz os esporos. Quando o ar seca, um anel de células grossas se dobra, estala e lança tudo longe.',
      gancho: 'No que o esporo se torna?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Soro', em: 'soro', d: 4, nota: 'É o grupo de esporângios, não um esporângio só.' }, { t: 'Ânulo', em: 'anulo', d: 4, nota: 'A mola: perde água, entorta para trás e solta de uma vez.' }, { t: 'Esporos (n)', em: 'esporo', d: 4, nota: 'Germinam sozinhos. Gameta precisa se fundir, esporo não.' }] },
    { trilho: 'Protalo', quando: 'Semanas depois', onde: 'No chão molhado', titulo: ['Um coração', 'de um centímetro.'], tom: 'mata', lugar: coracao, dura: 14,
      texto: 'O esporo vira o protalo, o gametófito da samambaia: verde, independente e breve. Nele o anterozoide ainda precisa nadar. Vaso leva seiva, não gameta: a chuva continua obrigatória.',
      gancho: '', planos: plano, retrato: .72,
      rotulos: [{ t: 'Protalo (n)', em: 'protalo', d: 4, nota: 'Uma camada de células em forma de coração. Faz a própria fotossíntese.' }, { t: 'Samambaia jovem (2n)', em: 'jovem', d: 4, nota: 'Nasce do zigoto, em cima do protalo, que depois morre.' }, { t: 'Água', em: 'agua', d: 4, nota: 'Só o grão de pólen, nas gimnospermas, dispensa essa etapa.' }] },
  ],
  fecho: 'Sem vasos, o musgo fica baixo. Com xilema e floema, a samambaia cresce. As duas dependem da água para fecundar.',
};
