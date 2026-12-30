import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { bosque, capinzal, corrente, espalha, feixes, lamina, O2 } from '../pecasEcologia';
import { corpoMole } from '../pecasVermes';
import { ovo } from '../pecasEmbriao';

const { sin, cos, PI, max, sqrt } = Math;
const BICHO: Partial<OpcoesDoTecido> = { contorno: .45, borda: '#fff4dc', lustro: .5 }, PEDRA = { contorno: .3 };
const nada = (D: number, forca: number, ritmo: number) => `vec3 forma(vec3 p) { float k = smoothstep(${(-D * .1).toFixed(2)}, ${(D * .5).toFixed(2)}, p.x); p.z += ${(D * .09 * forca).toFixed(3)} * k * sin(tempo * ${ritmo.toFixed(1)} - p.x * ${(6 / D).toFixed(2)}); return p; }`;

const pele: Lugar = v => {
  const Y = -2.9; chao(v, Y - .5, '#4a5a2a', '#24340f'); lamina(v, Y, '#5a8a6a', { em: [5, -6], opaco: .72 }); const po = poeira(v, 110, '#f0ffc8', .024); const P = criatura(v, 'pedra-musgo', 8, { em: [5.7, 0, -.4], gira: [0, 2, 0] }, PEDRA); encosta(P, -2, 'topo'); encosta(criatura(v, 'pedra-musgo', 6, { em: [11, 0, -4.6], gira: [0, .4, 0] }, PEDRA), Y - .6); bosque(v, 'samambaia', 3, [[1.6, -3.6], [9.6, -3.4], [11.4, -5], [3.4, -5.4]], Y - .1);
  const R = v.grupoVazio({ em: [5.7, 0, .5], gira: [0, .5, 0] }); R.add(criatura(v, 'ra', 5, {}, { ...BICHO, lustro: 1.1, borda: '#f4ffd8', forma: 'vec3 forma(vec3 p) { float k = smoothstep(1.4, .2, abs(p.x + .8)); p.y += .04 * k * sin(tempo * 3.2) * smoothstep(.2, -.4, p.y); return p; }' })); encosta(R, -2.25); encosta(criatura(v, 'perereca', 1.7, { em: [9, 0, -1.4], gira: [0, .8, 0] }, BICHO), -2.5);
  const o2 = corrente(v, O2.g, O2.o, 46, .75, (i, u) => { const a = i * 2.39996, R0 = mistura(2.7, .5, u); return v3(5.5 + cos(a) * R0 * 1.15, -.95 + .55 * (1 - u) + max(-.2, sin(a * 1.7)) * R0 * .5, .9 + .5 * sin(a) * (1 - u) + .25); }, .1); v.ponto('pele', () => v3(5.9, -.75, .9)); v.ponto('ox', () => v3(7.4, .1, 1)); v.ponto('saco', () => v3(4.35, -.75, 1.3)); v.ponto('agua', () => v3(8.7, -2.9, 1)); return t => { po(t); o2(t); };
};

const girinos: Lugar = v => {
  const Y = -3.1; chao(v, Y, '#8a7a4a', '#4a4a28'); feixes(v, 8, 3.4, 6, '#f0ffd0'); const po = poeira(v, 140, '#e8f0c0', .022); encosta(criatura(v, 'pedra-musgo', 5, { em: [10.4, 0, -3.6] }, PEDRA), Y - .3);
  const N = 70, o = Array.from({ length: N }, (_, i) => { const a = i * 2.39996, r = .15 * sqrt(i); return v3(5.2 + cos(a) * r, Y + .28 + .55 * max(0, 1 - r / 1.35) + .1 * sin(i * 3), 1 + sin(a) * r * .7); }); v.muitas(bola(.24, 20), { cor: '#e8f4e0', mancha: '#c8e8d8', manchas: .3, opaco: .1, contorno: .7, afina: 4, borda: '#ffffff', lustro: 1, relevo: 0 }, N, (i, q) => { q.position.copy(o[i]); q.scale.setScalar(.85 + .3 * ((i * .618) % 1)); }).renderOrder = 6; v.muitas(bola(.12, 14), { cor: '#1a1008', mancha: '#4a3018', manchas: .4, contorno: .3, borda: '#c8a878', lustro: .6 }, N, (i, q) => { q.position.copy(o[i]); q.scale.set(1.3, .8, .9); q.rotation.set(i, i * 2, 0); });
  const g = [[5.4, -.95, .7, 3, .3], [7.8, -2.3, .9, 1.9, -.3], [3.7, -.1, -1, 1.6, .2], [8.4, -1.2, -.8, 1.9, .5], [5.4, .5, -2.4, 1.5, -.2]].map(([x, y, z, D, a], i) => { const G = v.grupoVazio({ em: [x, y, z], gira: [0, a, .1] }); G.add(criatura(v, 'girino', D, {}, { ...BICHO, lustro: .9, pinta: 'cor = pow(cor, vec3(.72)) * 1.35;', forma: nada(D, 1.2, 6 + i * .5) })); return { G, x, y }; }); const R = v.grupoVazio({ em: [7.2, .05, -.6], gira: [.1, .35, -.3] }); R.add(criatura(v, 'ra', 3, {}, { ...BICHO, lustro: .9 }));
  v.ponto('ovos', () => v3(5.2, Y + .95, 1.1)); v.ponto('girino', () => v3(4.9, -.5, .9)); v.ponto('adulto', () => v3(6.9, .65, -.4)); return t => { po(t); g.forEach(({ G, x, y }, i) => { G.position.set(x + .25 * sin(t * .35 + i * 2), y + .12 * sin(t * .7 + i), G.position.z); }); R.position.y = .05 + .1 * sin(t * .5); };
};

const seca: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#c89a5a', '#8a5a2a'); capinzal(v, espalha(v, 90, [-2, 14], [-9, -3.4], .2, [.6, 1.1]), Y, 1.5, ['#d8b868', '#c8a050', '#e0c880']); bosque(v, 'cacto', 3, [[10.4, -5], [1.4, -6]], Y); const po = poeira(v, 110, '#ffe8b8', .024), P = criatura(v, 'pedra-musgo', 7.4, { em: [6.4, 0, -1.4], gira: [0, .6, 0] }, { ...PEDRA, pinta: 'float k = dot(cor, vec3(.33)); cor = mix(vec3(.12, .08, .07), vec3(.5, .34, .26), smoothstep(.1, .55, k));' }); encosta(P, -1.35, 'topo');
  const L = v.grupoVazio({ em: [6.1, 0, -.6], gira: [0, .35, 0] }); L.add(criatura(v, 'lagartixa', 5.2, {}, { ...BICHO, relevo: .1, grao: 7, pinta: 'cor = pow(cor, vec3(.78)) * 1.4;' })); encosta(L, -1.6); const S = v.grupoVazio({ em: [7.3, 0, 1.6], gira: [0, .12, 0] }); S.add(criatura(v, 'serpente', 8.4, {}, { ...BICHO, relevo: .08, grao: 8, pinta: 'cor = pow(cor, vec3(1.1)) * .95;', forma: 'vec3 forma(vec3 p) { p.z += .22 * sin(p.x * 2.2 - tempo * .8) * smoothstep(3., 1., abs(p.x)); return p; }' })); encosta(S, Y); const C = v.grupoVazio({ em: [8.3, 0, .3], gira: [0, .6, 0] }); C.add(criatura(v, 'cagado', 2.1, {}, BICHO)); encosta(C, Y);
  v.ponto('pele', () => v3(5.7, -.85, -.3)); v.ponto('serpente', () => v3(4.9, Y + .35, 1.8)); v.ponto('cagado', () => v3(8.3, Y + .85, .4)); return t => { po(t); };
};

/** Ovo aberto no quinto dia: o embrião dentro do âmnio, por cima da gema. */
const amnio: Lugar = v => {
  const C = 5.9, E = ovo(v, C, { em: [5.8, -1.3, 0], gira: [.38, -.12, .05] }), g = E.gema, em = E.em, po = poeira(v, 90, '#ffe8c8', .024); const SANGUE: OpcoesDoTecido = { cor: '#d8202a', mancha: '#8a0a18', manchas: .4, contorno: .8, borda: '#ffc8b8', lustro: 1, luz: .1, relevo: 0 }, G = E.G; g.rotation.x = .62;
  for (let i = 0; i < 13; i++) { const a = i / 13 * 2 * PI, w = (k: number) => a + .16 * sin(k * 5 + i), P = (k: number, d = 0) => { const r = G * .93 * sin(k * 1.35), q = w(k) + d * k; return em(cos(q) * r, sin(q) * r, 1.012); }; v.tubo([.2, .4, .6, .8, 1].map(k => P(k)), .035, SANGUE, { pai: g }, 50, 8); for (const d of [.3, -.3]) v.tubo([.5, .65, .82, 1].map((k, j) => P(k, d * j / 3)), .018, SANGUE, { pai: g }, 34, 6); }
  const A = v.grupoVazio({ em: [-.1, G * 1.12, .42], pai: g }); A.scale.setScalar(1.08); v.malha(bola(.92, 40), { cor: '#c8ecff', mancha: '#ffffff', manchas: .3, opaco: .14, contorno: 1.1, borda: '#ffffff', lustro: 1.8, relevo: .02 }, { escala: [1.1, .88, .95], pai: A, ordem: 9 });
  const CARNE: OpcoesDoTecido = { cor: '#f08a78', mancha: '#c8404a', manchas: .5, contorno: .7, borda: '#fff0e8', lustro: 1, relevo: .06, luz: .12 }, pts = [v3(-.42, .22, 0), v3(-.2, .42, 0), v3(.18, .4, 0), v3(.46, .12, 0), v3(.42, -.22, 0), v3(.12, -.4, 0), v3(-.1, -.34, 0)]; v.malha(corpoMole(pts, u => .2 * (1 - .8 * u) + .03, u => .17 * (1 - .8 * u) + .03, 160, 24), CARNE, { pai: A }); v.malha(bola(.26, 26), CARNE, { em: [-.44, .14, 0], escala: [1.1, 1, .9], pai: A }); for (const s of [1, -1]) v.malha(bola(.115, 20), { cor: '#181420', contorno: .8, borda: '#a8b8d8', lustro: 2, relevo: 0 }, { em: [-.5, .13, s * .19], pai: A }); for (const [x, y, r] of [[.38, .02, -.6], [.3, -.36, .5]] as const) v.malha(bola(.1, 16), CARNE, { em: [x - .14, y - .02, .16], gira: [0, 0, r], escala: [1.5, .7, .7], pai: A }); const cor = v.malha(bola(.1, 18), { ...SANGUE, luz: .3 }, { em: [-.08, .08, .12], pai: A });
  v.malha(bola(.72, 34), { cor: '#d8c0ff', mancha: '#a888e8', manchas: .4, opaco: .34, contorno: 1.4, borda: '#ffffff', lustro: 1.4, relevo: .03 }, { em: [1.25, G * .8, .7], escala: [1.15, .85, .85], pai: g, ordem: 8 }); const o2 = corrente(v, O2.g, O2.o, 30, .7, (i, u) => { const a = PI * (.12 + .76 * ((i * .618) % 1)); return v3(5.7 + cos(a) * mistura(3.9, 2.6, u), -1.3 + sin(a) * mistura(2.9, 1.8, u), .6); }, .1), W = (q: THREE.Vector3) => () => g.localToWorld(q.clone()); v.ponto('amnio', W(v3(-.2, G * 1.12 + .95, .6))); v.ponto('vitelo', W(v3(-.9, -.2, G * .95))); v.ponto('alantoide', W(v3(1.6, G * .9 + .5, .8))); v.ponto('casca', () => v3(3.6, -2.4, 1)); return t => { po(t); o2(t); cor.scale.setScalar(1 + .22 * max(0, sin(t * 7))); A.rotation.z = .06 * sin(t * .8); };
};

const voo: Lugar = v => {
  const Y = -3.2; gramado(v, Y); const po = poeira(v, 100, '#ffffff', .022), D = 6.4, S = v.grupoVazio({ em: [5.2, 0, .2], gira: [0, 1.05, 0] }); S.add(criatura(v, 'esqueleto-ave', D, {}, { contorno: .35, borda: '#fff8e8', lustro: .25 })); encosta(S, Y - .28); const b = new THREE.Box3().setFromObject(S), H = b.max.y - b.min.y, SACO: OpcoesDoTecido = { cor: '#6ad0ff', mancha: '#b8f0ff', manchas: .3, opaco: .72, contorno: 1.1, borda: '#e8fbff', lustro: 1.2, luz: .3, relevo: 0, forma: 'vec3 forma(vec3 p) { return p * (1.12 + .07 * sin(tempo * 1.8)); }' };
  const base = S.worldToLocal(v3(S.position.x, b.min.y, S.position.z)).y; for (const [x, y, z, r, a] of [[0, .5, 0, .3, .9], [.2, .45, -.11, .3, 1], [-.2, .45, -.11, .3, 1], [.17, .37, -.25, .33, 1.2], [-.17, .37, -.25, .33, 1.2], [0, .58, .07, .2, .9]] as const) v.malha(bola(r, 26), SACO, { em: [x, base + y * H, z * H], escala: [.8, 1, a], pai: S, ordem: 5 });
  const V = v.grupoVazio({ em: [8.4, -.5, -3], gira: [.1, -.7, .16] }); V.add(criatura(v, 'gaivota', 4.6, {}, { contorno: .3, lustro: .2, forma: 'vec3 forma(vec3 p) { float k = abs(p.x); p.y += .16 * k * sin(tempo * 3.2 - k * .8); return p; }' })); const ar = corrente(v, bola(.05, 10), { cor: '#e8fbff', luz: .4, contorno: 1, borda: '#fff', relevo: 0 }, 60, 1, (i, u) => S.localToWorld(v3(.1 * sin(i * 2.4), base + mistura(.95, .4, Math.pow(u, .8)) * H, mistura(.2, -.3, u) * H + .1 * cos(i * 3))), .16);
  v.ponto('sacos', () => S.localToWorld(v3(-.1, base + .56 * H, -.3 * H))); v.ponto('osso', () => S.localToWorld(v3(.3, base + .2 * H, 0))); v.ponto('bico', () => S.localToWorld(v3(0, base + .97 * H, .32 * H))); v.ponto('gaivota', () => v3(8.3, -.1, -2.8)); return t => { po(t); ar(t); V.position.set(8.4 + .3 * sin(t * .3), -.5 + .2 * sin(t * .5), -3); };
};

const dino: Lugar = v => {
  const Y = -3; chao(v, Y, '#9a7a52', '#5a4028'); const po = poeira(v, 120, '#ffe8c0', .024), T = v.grupoVazio({ em: [6.6, 0, -3], gira: [0, -.25, 0] }); T.add(criatura(v, 'tiranossauro', 10.5, {}, { contorno: .35, borda: '#ffe8c8', lustro: .25, pinta: 'cor = pow(cor, vec3(.62)) * 1.3 * vec3(1.06, .96, .82);' })); encosta(T, Y); const G = v.grupoVazio({ em: [4.6, 0, 1.1], gira: [0, .7, 0] }); G.add(criatura(v, 'galinha', 2.7, {}, { contorno: .4 })); encosta(G, Y); const J = v.grupoVazio({ em: [7.2, 0, 1.3], gira: [0, .22, 0] }); J.add(criatura(v, 'jacare', 4.6, {}, { ...BICHO, forma: 'vec3 forma(vec3 p) { p.y += .03 * sin(tempo * 1.4) * smoothstep(1.2, 0., abs(p.x)); return p; }' })); encosta(J, Y);
  bosque(v, 'samambaia', 2.6, [[1.2, -4.6], [10.8, -4.4], [9.6, -6]], Y); v.ponto('dino', () => v3(8.2, .75, -2.6)); v.ponto('galinha', () => v3(4.6, Y + 2, 1.2)); v.ponto('jacare', () => v3(7.6, Y + .75, 1.4)); return t => { po(t); G.rotation.y = .7 + .12 * sin(t * .8); };
};

const leite: Lugar = v => {
  const Y = -3; gramado(v, Y); bosque(v, 'arvore', 6, [[10.6, -9], [1, -11], [6, -14]], Y); const po = poeira(v, 110, '#fff0c8', .024), K = v.grupoVazio({ em: [5, 0, -.1], gira: [0, .75, 0] }); K.add(criatura(v, 'canguru', 5, {}, { contorno: .4, borda: '#ffe8c8', lustro: .12, relevo: .12, grao: 9, pinta: 'float k = dot(cor, vec3(.33)); cor = mix(vec3(.16, .07, .03), vec3(.86, .56, .34), smoothstep(.08, .95, k)); cor *= .86 + .28 * texture(ruido, vP * 5.).r;' })); encosta(K, Y); const B = v.grupoVazio({ em: [7.7, 0, -.4], gira: [0, -.55, 0] }); B.add(criatura(v, 'capivara', 3.6, {}, { contorno: .35 })); encosta(B, Y); const F = v.grupoVazio({ em: [6.9, 0, 1.3], gira: [0, -.3, 0] }); F.add(criatura(v, 'capivara', 1.5, {}, { contorno: .35 })); encosta(F, Y);
  v.ponto('bolsa', () => v3(5.35, -1.5, .7)); v.ponto('pelos', () => v3(7.9, -.75, 0)); v.ponto('filhote', () => v3(6.9, Y + 1.15, 1.4)); return t => { po(t); K.rotation.y = .75 + .06 * sin(t * .6); F.position.x = 6.9 + .06 * sin(t * .9); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const tetrapodes: Mergulho = {
  id: 'summary-biologia-cordados-tetrapodes', materia: 'biologia', nome: 'A saída da água', orgaos: ['ra', 'perereca', 'girino', 'lagartixa', 'serpente', 'cagado', 'esqueleto-ave', 'gaivota', 'tiranossauro', 'galinha', 'jacare', 'canguru', 'capivara', 'pedra-musgo', 'samambaia', 'capim-seco', 'cacto', 'arvore'],
  atos: [
    { trilho: 'Pele que respira', quando: 'Depois da chuva', onde: 'Na beira de um brejo', titulo: ['Respira', 'pela pele.'], tom: 'mata', lugar: pele, dura: 14,
      texto: 'A pele da rã é fina, úmida e cheia de vasos. O oxigênio passa por ela, em muitas espécies mais do que pelos pulmões, que são simples. O preço é alto: se secar, a rã sufoca. E o que está na água, inclusive veneno, também entra.',
      gancho: 'E como ela nasce?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Pele úmida', em: 'pele', d: 4, nota: 'O muco mantém a pele molhada, e é na água dele que o gás se dissolve.' }, { t: 'Oxigênio', em: 'ox', d: 4, nota: 'Entra direto no sangue. É a respiração cutânea.' }, { t: 'Saco vocal', em: 'saco', d: 4, nota: 'Infla quando o macho canta para atrair a fêmea.' }],
      previsao: { pergunta: 'Por que a rã denuncia a poluição?', opcoes: ['A pele é permeável', 'Ela come lixo'], certa: 0, porque: 'O poluente atravessa a pele. Quando as rãs somem, a água vai mal: são bioindicadoras.' } },
    { trilho: 'Girino', quando: 'Semanas depois', onde: 'Dentro da lagoa', titulo: ['Começa peixe,', 'termina rã.'], tom: 'agua', lugar: girinos, dura: 14,
      texto: 'O ovo não tem casca e seca em pouco tempo, por isso fica na água. A fecundação costuma ser externa. Dele sai o girino, que tem cauda, respira por brânquias e raspa algas. Na metamorfose nascem as pernas, a cauda some, surgem pulmões, e a dieta passa a ser de carne.',
      gancho: 'Quem largou a água de vez?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Ovos sem casca', em: 'ovos', d: 4, nota: 'Uma geleia protege, mas não impede que sequem. Há pouco vitelo.' }, { t: 'Girino', em: 'girino', d: 4, nota: 'Elimina amônia, que se dissolve na água em volta.' }, { t: 'Adulto', em: 'adulto', d: 4, nota: 'Elimina ureia, menos tóxica. O coração tem três cavidades.' }] },
    { trilho: 'Pele seca', quando: 'Ao meio-dia', onde: 'Num lugar sem chuva', titulo: ['Vestido', 'contra o sol.'], tom: 'campo', lugar: seca, dura: 14,
      texto: 'A pele do réptil é seca, com escamas de queratina, e quase não perde água. Em troca, não respira por ela: só pelos pulmões, bem mais divididos. A fecundação é interna. E a excreta é ácido úrico, uma pasta que quase não gasta água.',
      gancho: 'E o ovo, não seca?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Escamas', em: 'pele', d: 4, nota: 'Queratina, a mesma proteína da sua unha. Barra a perda de água.' }, { t: 'Serpente', em: 'serpente', d: 4, nota: 'Perdeu as patas, mas é tetrápode: descende de quem as tinha.' }, { t: 'Cágado', em: 'cagado', d: 4, nota: 'Até quem vive na água doce põe os ovos em terra.' }] },
    { trilho: 'Ovo com casca', quando: 'No quinto dia', onde: 'Dentro do ovo', titulo: ['Leva o lago', 'consigo.'], tom: 'bancada', lugar: amnio, dura: 14,
      texto: 'Este ovo é a chave da vida em terra. O embrião boia num líquido próprio, dentro do âmnio. O saco vitelínico alimenta, o alantoide guarda o ácido úrico e o córion ajuda na troca de gases. A casca segura a água, mas é porosa: o ar entra.',
      gancho: 'E quem aprendeu a voar?', planos: vista(14.4, 11.4, 9.7, [5.5, -1.1, 0]), retrato: .74,
      rotulos: [{ t: 'Âmnio', em: 'amnio', d: 3.8, nota: 'A bolsa de água. Dá nome aos amniotas: répteis, aves e mamíferos.' }, { t: 'Vitelo', em: 'vitelo', d: 3.8, nota: 'A reserva de alimento, dentro do saco vitelínico cheio de vasos.' }, { t: 'Alantoide', em: 'alantoide', d: 3.8, nota: 'Guarda a excreta e, junto do córion, troca gases com o ar.' }, { t: 'Casca porosa', em: 'casca', d: 3.8, nota: 'Impede a perda excessiva de água, não a passagem de gases.' }] },
    { trilho: 'Voo', quando: 'Contra o vento', onde: 'Por dentro de uma ave', titulo: ['Um corpo', 'feito de ar.'], tom: 'campo', lugar: voo, dura: 14,
      texto: 'Na ave, tudo alivia peso: ossos ocos, sem dentes e sem bexiga urinária. Os sacos aéreos fazem o ar passar pelos pulmões num só sentido, e o oxigênio rende mais. Ela é endotérmica: gera o próprio calor. O coração tem quatro cavidades, sem misturar os sangues.',
      gancho: 'De quem ela descende?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Sacos aéreos', em: 'sacos', d: 4, nota: 'Não trocam gases. São foles que empurram o ar pelos pulmões.' }, { t: 'Ossos pneumáticos', em: 'osso', d: 4, nota: 'Ocos e reforçados por dentro, leves e resistentes.' }, { t: 'Bico sem dentes', em: 'bico', d: 4, nota: 'Menos peso na frente. Quem tritura é a moela.' }, { t: 'Penas', em: 'gaivota', d: 5, nota: 'Feitas de queratina, como as escamas. Isolam do frio e sustentam o voo.' }] },
    { trilho: 'Parentesco', quando: 'Há 68 milhões de anos', onde: 'E no galinheiro', titulo: ['A galinha é', 'um dinossauro.'], tom: 'campo', lugar: dino, dura: 14,
      texto: 'As aves descendem dos terópodes, dinossauros que andavam em duas patas, como o tiranossauro. Por isso estão dentro do grupo dos répteis. Chamar de "répteis" só lagarto, cobra, tartaruga e jacaré deixa um ramo de fora: o grupo fica parafilético.',
      gancho: 'E nós, onde entramos?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Terópode', em: 'dino', d: 5, nota: 'Três dedos no chão, ossos ocos e postura bípede, como numa ave.' }, { t: 'Galinha', em: 'galinha', d: 4, nota: 'Repare nos pés: escamas e três dedos para a frente.' }, { t: 'Jacaré', em: 'jacare', d: 4, nota: 'Tem coração de quatro cavidades, ao contrário dos outros répteis.' }],
      previsao: { pergunta: 'Quem é o parente vivo mais próximo do jacaré?', opcoes: ['O lagarto', 'A galinha'], certa: 1, porque: 'Aves e crocodilianos são arcossauros. O lagarto é de um ramo mais distante.' } },
    { trilho: 'Mamíferos', quando: 'No fim da tarde', onde: 'No campo', titulo: ['Pelo', 'e leite.'], tom: 'campo', lugar: leite, dura: 14,
      texto: 'Dois sinais bastam: pelos e glândulas mamárias. O ornitorrinco põe ovos e é mamífero, porque amamenta. O canguru termina de crescer no marsúpio. A capivara tem placenta desenvolvida e gestação longa.',
      gancho: '', planos: plano, retrato: .72,
      rotulos: [{ t: 'Marsúpio', em: 'bolsa', d: 4, nota: 'Marsupial tem placenta, sim: rudimentar e por pouco tempo.' }, { t: 'Pelos', em: 'pelos', d: 4, nota: 'Prendem ar e guardam calor. O mamífero também é endotérmico.' }, { t: 'Filhote', em: 'filhote', d: 4, nota: 'Mama e excreta ureia. O diafragma puxa o ar para os pulmões.' }] },
  ],
  fecho: 'Anfíbio depende da água pela pele e pelo ovo. O ovo amniótico libertou os répteis, e as aves estão entre eles.',
};
