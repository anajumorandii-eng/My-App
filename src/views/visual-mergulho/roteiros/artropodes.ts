import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Lugar, Mergulho, Plano } from '../tipos';
import { v3, type Vivo } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { corrente, corte, feixes } from '../pecasEcologia';
import { cilindroVivo, corpoMole } from '../pecasVermes';

const { sin, cos, PI, pow, min, floor } = Math;
const alto = (alvo: [number, number, number], y = 4.4, z = 9.4): Plano[] => [{ u: 0, de: [alvo[0] - 1.6, y + 1.6, z + 3.4], para: alvo }, { u: 1, de: [alvo[0] - .3, y, z], para: alvo }];
const folhico = (v: Vivo, Y: number, pes: readonly (readonly [number, number, number])[]) => { chao(v, Y, '#5a4426', '#33241a'); pes.forEach(([x, z, d], i) => encosta(criatura(v, 'folhas-secas', d, { em: [x, 0, z], gira: [0, i * 1.9, 0] }, { contorno: .2 }), Y - .02)); };

const armadura: Lugar = v => {
  const Y = -3; gramado(v, Y); const P = criatura(v, 'pedra-musgo', 10.5, { em: [5.7, 0, -1.2], gira: [0, .5, 0] }, { contorno: .25 }); encosta(P, -2.05, 'topo'); const B = v.grupoVazio({ em: [5.5, 0, .2], gira: [0, PI - .75, 0] }); B.add(criatura(v, 'besouro', 6, {}, { contorno: .75, borda: '#ffe0c0', lustro: 1.5, pinta: 'cor = pow(cor, vec3(.82)) * 1.25;' })); encosta(B, -2.3);
  const po = poeira(v, 90, '#fff6d0', .025); v.ponto('casca', () => v3(4.7, -.55, .9)); v.ponto('pata', () => v3(5.5, -1.85, 1.6)); v.ponto('chifre', () => v3(7.6, -.1, 1.4)); return t => { po(t); };
};

/** A cigarra que acabou de sair da casca: mole, pálida, com a casca vazia presa no tronco. */
const muda: Lugar = v => {
  const Y = -4.4; chao(v, Y, '#3e4a26', '#1e2614'); criatura(v, 'tronco', 15, { em: [4.6, -1, -2.6], gira: [0, .4, 0] }, { contorno: .3 }); const sobre = (x: number, y: number, z: number, g: number) => { const f = v.grupoVazio({ em: [x, y, z], gira: [0, g, 0] }), d = v.grupoVazio({ gira: [0, 0, -PI / 2] }); f.add(d); return d; };
  const E = sobre(4.5, -1.55, .3, -.95); E.add(criatura(v, 'exuvia', 3.6, {}, { contorno: .9, borda: '#fff0c8', lustro: .9, luz: .06, opaco: .99, denso: true })); const C = sobre(6.7, -.7, .2, -1.15); C.add(criatura(v, 'cigarra', 5, {}, { contorno: .8, borda: '#f4ffe0', lustro: .8, pinta: 'cor = mix(cor, vec3(.72, .88, .66) * (.55 + .7 * dot(cor, vec3(.33))), .6);' }));
  const po = poeira(v, 120, '#e8ffd0', .022);
  v.ponto('fenda', () => v3(4.9, -1.1, 1.1)); v.ponto('casca', () => v3(4.6, -2.4, 1)); v.ponto('adulto', () => v3(6.9, .2, .9)); return t => { po(t); };
};

const inseto: Lugar = v => {
  const Y = -3.1; gramado(v, Y); const G = v.grupoVazio({ em: [5.5, -1.3, .2], gira: [.42, PI - .5, 0] }), bate = (k: number) => `vec3 forma(vec3 p) { float a = max(0., abs(p.z) - .42), s = smoothstep(-.5, .1, p.y); p.y += a * .34 * sin(tempo * ${k}) * s; return p; }`; G.add(criatura(v, 'gafanhoto', 7.4, {}, { contorno: .6, lustro: .7, forma: bate(3.2) }));
  const M = v.grupoVazio({ em: [8.6, .1, -5], gira: [.7, .6, .2] }); M.add(criatura(v, 'borboleta', 2.6, {}, { contorno: .6, forma: 'vec3 forma(vec3 p) { p.y += abs(p.z) * .8 * sin(tempo * 4.); return p; }' })); const po = poeira(v, 110, '#fff6d0', .025); const em = (x: number, y: number, z: number) => v3(x, y, z).applyEuler(G.rotation).add(G.position);
  v.ponto('antena', () => em(-2.4, .5, 0)); v.ponto('asa', () => em(.6, .4, 1.5)); v.ponto('pata', () => em(-.8, -1, .5)); v.ponto('abdome', () => em(1.3, .1, .1)); return t => { po(t); G.position.y = -1.3 + .12 * sin(t * .9); M.position.set(8.6 + .5 * sin(t * .4), .1 + .25 * sin(t * .8), -5); };
};

/** O tubo de ar que se divide até tocar a fibra. */
const traqueia: Lugar = v => {
  const T = .55, zf = -.5, troncos = [3.3, 5.6, 7.9]; corte(v, T, zf, `float n = texture(ruido, vP * .4).r, m = texture(ruido, vP * 1.6).r; vec3 cera = vec3(.96, .8, .42), quit = mix(vec3(.5, .24, .08), vec3(.8, .46, .16), .5 + .5 * sin(fundo * 34. + n * 3.)), hemo = mix(vec3(.2, .3, .17), vec3(.34, .46, .24), n); cor = fundo < .08 ? cera : fundo < .7 ? quit : fundo < .86 ? mix(vec3(.86, .56, .4), vec3(.95, .72, .52), m) : hemo; float X = vP.x + 4.; ${troncos.map(x => `cor = mix(cor, vec3(.06, .03, .02), step(fundo, .95) * smoothstep(.3, .24, abs(X - ${x.toFixed(1)}) + .06 * smoothstep(0., .8, fundo)));`).join(' ')}`, { cor: '#b8762c', mancha: '#6a3a10' }, { relevo: .2, lustro: .4 });
  const partes: THREE.BufferGeometry[] = [], rotas: THREE.CatmullRomCurve3[] = []; const ramo = (p: THREE.Vector3, a: number, L: number, r: number, n: number, ate: THREE.Vector3[]) => { const f = v3(p.x + sin(a) * L, p.y - cos(a) * L, p.z + .16 * sin(n * 5 + a * 9)), m = p.clone().lerp(f, .5).add(v3(.05 * sin(a * 11), 0, .06)), g = corpoMole([p, m, f], u => r * (1 - .3 * u), u => r * (1 - .3 * u), n < 2 ? 90 : 44, n < 2 ? 26 : 12), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * L / (r * .42)); partes.push(g); const c = [...ate, m, f]; if (n >= 4) { rotas.push(new THREE.CatmullRomCurve3(c)); return; } const ab = .5 - n * .03; ramo(f, a * .55 - ab, L * .74, r * .66, n + 1, c); ramo(f, a * .55 + ab, L * .7, r * .64, n + 1, c); };
  for (const x of troncos) { const p = v3(x, T + .05, zf + .35); ramo(p, .04 * sin(x), 1.35, .23, 0, [v3(x + .3, 1.5, zf + .5), p]); }
  v.malha(mergeGeometries(partes)!, { cor: '#e8f4ff', mancha: '#a8d0f0', manchas: .3, opaco: .62, relevo: .03, contorno: 1, borda: '#ffffff', lustro: 1.3, pinta: 'float s = smoothstep(.35, .75, abs(fract(vUv.x) - .5) * 2.); cor = mix(vec3(.62, .82, .95), vec3(1.), s); alfa *= .4 + .6 * s;' }, { ordem: 4 });
  const F = cilindroVivo(16, .34, 300, 30, .02); v.muitas(F, { cor: '#d8685c', mancha: '#a83a40', manchas: .4, relevo: .12, grao: 4, contorno: .7, borda: '#ffd0c4', lustro: .7, pinta: 'cor *= .72 + .36 * smoothstep(.25, .6, abs(fract(vP.x * 5.) - .5) * 2.);', forma: 'vec3 forma(vec3 p) { p.x *= 1. + .02 * sin(tempo * 1.8); p.yz *= 1. + .06 * sin(tempo * 1.8); return p; }' }, 9, (i, o) => { o.position.set(5, -3.05 - (i % 3) * .42, .5 - floor(i / 3) * .62 + (i % 2) * .16); });
  const o2 = corrente(v, bola(.05, 12), { cor: '#4ab8ff', luz: .55, contorno: 1, borda: '#ffffff', relevo: 0 }, 150, 1, (i, u) => rotas[(i * 7) % rotas.length].getPointAt(min(1, u)).add(v3(0, 0, .05)), .07), nut = corrente(v, bola(.07, 12), { cor: '#ffd84a', luz: .25, contorno: 1, borda: '#fff8d8', relevo: 0 }, 46, 1, (i, u) => v3(-1 + 13 * u, -1.2 - 1.4 * ((i * .37) % 1) + .12 * sin(u * 12 + i), zf + .25 + .9 * ((i * .61) % 1)), .035), po = poeira(v, 70, '#f0ffe0', .02);
  v.ponto('esp', () => v3(5.6, .35, .5)); v.ponto('traq', () => v3(5.7, -.7, .5)); v.ponto('fibra', () => v3(7.3, -2.8, 1)); v.ponto('hemo', () => v3(4.8, -1.35, .6)); return t => { po(t); o2(t); nut(t); };
};

const metamorfose: Lugar = v => {
  const T = -.75, zf = .5; corte(v, T, zf, 'float n = texture(ruido, vP * .35).r, m = texture(ruido, vP * 1.3).r; cor = mix(vec3(.15, .095, .055), vec3(.36, .23, .13), n) * (.7 + .6 * m); float X = vP.x + 4., Y = vP.y - 5.25; vec2 a = vec2((X - 4.35) / 1.2, (Y + 2.15) / .82), b = vec2((X - 6.75) / .78, (Y + 2.1) / 1.08); float o = max(smoothstep(1.04, .9, length(a)), smoothstep(1.04, .9, length(b))); cor = mix(cor, vec3(.05, .03, .02), o);', { cor: '#5f7a34', mancha: '#3a4a1c' });
  const tufo = new THREE.ConeGeometry(.03, .5, 4); tufo.translate(0, .25, 0); v.muitas(tufo, { cor: '#ffffff', relevo: .1, contorno: .3 }, 420, (_, o, c) => { o.position.set(v.entre(-5, 14), T - .03, zf - .1 - pow(v.sorte(), 1.6) * 9); o.rotation.set(v.entre(-.4, .4), v.entre(0, 6), v.entre(-.4, .4)); o.scale.setScalar(v.entre(.5, 1.15)); c.set(['#7c9a42', '#5a7a30', '#94a84e'][floor(v.sorte() * 3)]); });
  const L = v.grupoVazio({ em: [4.35, -2.1, zf + .1], gira: [0, .25, .15] }); L.add(criatura(v, 'besouro-larva', 2.5, {}, { contorno: .7, borda: '#fff6e0', lustro: .8, luz: .08, forma: 'vec3 forma(vec3 p) { return p * (1. + .025 * sin(p.x * 5. - tempo * 1.6)); }' })); const U = v.grupoVazio({ em: [6.75, -2.1, zf + .1], gira: [0, -1.2, 0] }); U.add(criatura(v, 'besouro-pupa', 2.4, {}, { contorno: .7, borda: '#ffe8c0', lustro: 1, luz: .06 })); const A = v.grupoVazio({ em: [6.1, 0, zf - .5], gira: [0, PI - .5, 0] }); A.add(criatura(v, 'besouro', 3.1, {}, { contorno: .7, borda: '#ffe0c0', lustro: 1.4, pinta: 'cor = pow(cor, vec3(.82)) * 1.25;' })); encosta(A, T + .02);
  const re = new THREE.IcosahedronGeometry(.07, 2); v.muitas(re, { cor: '#8a5a30', mancha: '#4a2a14', manchas: .6, relevo: .5, contorno: .3 }, 60, (i, o) => { const a = PI + .3 + (i * .618 % 1) * 2.5; o.position.set(4.35 + cos(a) * 1.02, -2.15 + sin(a) * .7, zf + .06 + .2 * v.sorte()); o.scale.set(1.6, .6, 1); o.rotation.set(i, i, i); }); const po = poeira(v, 80, '#fff0d0', .02);
  v.ponto('larva', () => v3(4.3, -1.5, .9)); v.ponto('pupa', () => v3(6.85, -1.3, .9)); v.ponto('adulto', () => v3(5.6, .15, .3)); return t => { po(t); };
};

const crustaceos: Lugar = v => {
  const Y = -2.9; chao(v, Y, '#a89a70', '#5a5a3a'); for (const [x, z, d, g] of [[9.3, -3, 6, .4], [2.4, -4.4, 6.5, 2], [6, -7, 9, 1]] as const) encosta(criatura(v, 'pedra-musgo', d, { em: [x, 0, z], gira: [0, g, 0] }, { contorno: .3 }), Y - .3); const C = v.grupoVazio({ em: [6.3, 0, .5], gira: [.12, -.3, 0] }); C.add(criatura(v, 'caranguejo-de-rio', 4.6, {}, { contorno: .7, borda: '#fff4e0', lustro: 1, pinta: 'cor = mix(cor, cor * vec3(1.25, .74, .5), .75);', forma: 'vec3 forma(vec3 p) { float k = smoothstep(.75, 1.3, abs(p.x)); return p + vec3(0., .05 * sin(tempo * 1.4 + p.x * 3.) * k, 0.); }' })); encosta(C, Y - .02);
  const K = v.grupoVazio({ em: [4.9, -.55, -.6], gira: [.1, PI - .35, .12] }); K.add(criatura(v, 'camarao', 4.4, {}, { contorno: .8, borda: '#fff0e8', lustro: 1.1, forma: 'vec3 forma(vec3 p) { float k = smoothstep(0., -1., p.y); p.x += .1 * sin(tempo * 5. + p.x * 7.) * k; p.y += .1 * sin(tempo * 1.2) * smoothstep(.6, 1.8, p.x); return p; }' })); const agua = corrente(v, bola(.024, 10), { cor: '#c8f4ff', luz: .35, contorno: 1, borda: '#ffffff', relevo: 0 }, 110, 1, (i, u) => { const s = i % 2 ? 1 : -1, a = v3(6.3 + s * (1.5 + .7 * ((i * .37) % 1)), Y + .3 + .5 * ((i * .61) % 1), 1), m = v3(6.3 + s * (.6 + .25 * ((i * .43) % 1)), Y + .85, 1.35), b = v3(6.3 + s * .15 + .5 * sin(i), -.7, 2); return u < .45 ? a.lerp(m, u / .45) : m.lerp(b, (u - .45) / .55); }, .1);
  const po = poeira(v, 150, '#dff4ff', .022); feixes(v, 9, 3.6, 7); v.ponto('antena', () => v3(7, -.1, -.2)); v.ponto('carapaca', () => v3(6.3, -1.2, 1.2)); v.ponto('branquia', () => v3(7.5, -2.1, 1.4)); return t => { po(t); agua(t); K.position.y = -.55 + .1 * sin(t * .8); K.position.x = 4.9 + .1 * sin(t * .5); };
};

const miriapodes: Lugar = v => {
  const Y = -2.4; folhico(v, Y, [[5.5, -.5, 9], [1, -4, 8], [9.6, -5, 9], [4, -9, 10]]); const anda = (k: number, r: number) => `vec3 forma(vec3 p) { float s = smoothstep(${r.toFixed(2)}, ${(r * 1.7).toFixed(2)}, abs(p.z)); p.x += .09 * s * sin(p.x * ${k.toFixed(1)} + tempo * 5. + sign(p.z) * 1.57); return p; }`;
  const L = v.grupoVazio({ em: [5.5, 0, 1.7], gira: [0, PI - .12, 0] }); L.add(criatura(v, 'lacraia', 6.2, {}, { contorno: .7, borda: '#ffe8c8', lustro: 1.2, pinta: 'cor = pow(cor, vec3(.8)) * 1.3;', forma: anda(3.4, .16) })); encosta(L, Y + .12); const D = v.grupoVazio({ em: [4.5, 0, -1.2], gira: [0, PI - .5, 0] }); D.add(criatura(v, 'piolho-de-cobra', 3.4, {}, { contorno: .6, borda: '#fff0d0', lustro: .8, forma: anda(8, .2) })); encosta(D, Y + .14); const I = v.grupoVazio({ em: [7.9, 0, -.9], gira: [0, -.5, 0] }); I.add(criatura(v, 'tatuzinho', 1.7, {}, { contorno: .8, borda: '#ffe8d8', lustro: 1.1, pinta: 'cor = pow(cor, vec3(.8)) * 1.3;' })); encosta(I, Y + .14);
  const po = poeira(v, 90, '#fff0d0', .022); v.ponto('forc', () => v3(8.2, Y + .45, 1.5)); v.ponto('um', () => v3(5.3, Y + .45, 1.9)); v.ponto('dois', () => v3(4.3, Y + .95, -1)); v.ponto('tatu', () => v3(7.9, Y + .75, -.8)); return t => { po(t); L.position.x = 5.5 + .12 * sin(t * .3); D.position.x = 4.5 + .08 * sin(t * .2); };
};

export const artropodes: Mergulho = {
  id: 'summary-biologia-artropodes-insetos-crustaceos-e-miriapodes', materia: 'biologia', nome: 'Dentro da armadura', orgaos: ['besouro', 'besouro-larva', 'besouro-pupa', 'exuvia', 'cigarra', 'gafanhoto', 'borboleta', 'caranguejo-de-rio', 'camarao', 'lacraia', 'piolho-de-cobra', 'tatuzinho', 'pedra-musgo', 'tronco', 'folhas-secas'],
  atos: [
    { trilho: 'Exoesqueleto', quando: 'Ao entardecer', onde: 'Sobre uma pedra', titulo: ['O esqueleto', 'fica por fora.'], tom: 'campo', lugar: armadura, dura: 13,
      texto: 'Artrópode quer dizer pata articulada. O corpo é coberto por um exoesqueleto de quitina com proteínas, que protege, sustenta e segura a água. Foi essa casca impermeável que abriu a terra firme para o grupo. São mais de um milhão de espécies descritas.',
      gancho: 'E como crescer dentro dela?', planos: vista(15.5, 12.4, 10.6, [5.4, -1, 0]), retrato: .76,
      rotulos: [{ t: 'Exoesqueleto', em: 'casca', d: 4, nota: 'Quitina e proteína, com cera por cima. Nos crustáceos entra também carbonato de cálcio.' }, { t: 'Apêndice articulado', em: 'pata', d: 4, nota: 'Dobra na junta. O mesmo tipo de peça virou pata, antena e mandíbula.' }, { t: 'Segmentos fundidos', em: 'chifre', d: 4, nota: 'Vários segmentos se uniram em regiões com função própria: os tagmas.' }] },
    { trilho: 'Muda', quando: 'Numa noite de verão', onde: 'No tronco da árvore', titulo: ['Para crescer,', 'larga a casca.'], tom: 'mata', lugar: muda, dura: 14,
      texto: 'O exoesqueleto é rígido e não cresce junto. Por isso ele precisa ser trocado de tempos em tempos: é a muda, ou ecdise, comandada pelo hormônio ecdisona. O animal racha a casca, sai mole, incha e só então endurece. Nessas horas ele fica quase sem defesa.',
      gancho: 'Quem tem seis patas?', planos: vista(15.5, 12.4, 10.6, [5.4, -1, 0]), retrato: .76,
      rotulos: [{ t: 'Fenda no dorso', em: 'fenda', d: 4, nota: 'A casca antiga abre aqui, e o animal sai por ela.' }, { t: 'Exúvia', em: 'casca', d: 4, nota: 'A casca vazia. Guarda até o molde das patas e dos olhos.' }, { t: 'Ainda mole e pálido', em: 'adulto', d: 4, nota: 'A nova casca leva horas para escurecer e endurecer.' }],
      previsao: { pergunta: 'O tamanho de um artrópode aumenta:', opcoes: ['Aos saltos', 'Sem parar'], certa: 0, porque: 'Cresce a cada muda e fica quase igual entre uma e outra. O gráfico tem forma de escada.' } },
    { trilho: 'Insetos', quando: 'Num dia quente', onde: 'Acima do capim', titulo: ['Seis patas', 'e um voo.'], tom: 'campo', lugar: inseto, dura: 14,
      texto: 'O inseto tem cabeça, tórax e abdome, um par de antenas e três pares de patas, todas no tórax. A maioria tem asas, e nenhum outro invertebrado voa. Os túbulos de Malpighi excretam ácido úrico, quase sem gastar água. A peça bucal muda com a dieta: o gafanhoto mastiga, o pernilongo suga.',
      gancho: 'De onde vem tanto oxigênio?', planos: vista(15.5, 12.4, 10.6, [5.4, -1, 0]), retrato: .74,
      rotulos: [{ t: 'Um par de antenas', em: 'antena', d: 4, nota: 'Aranha não tem nenhuma. Crustáceo tem dois pares.' }, { t: 'Dois pares de asas', em: 'asa', d: 4.2, nota: 'Moscas e mosquitos têm só um par; o segundo virou órgão de equilíbrio.' }, { t: 'Três pares de patas', em: 'pata', d: 4, nota: 'Saem do tórax, nunca do abdome. Conte antes de classificar.' }, { t: 'Abdome com espiráculos', em: 'abdome', d: 4, nota: 'Furinhos nas laterais, por onde o ar entra no corpo.' }] },
    { trilho: 'Traqueias', quando: 'A cada batida de asa', onde: 'Dentro do abdome', titulo: ['O ar chega', 'sem o sangue.'], tom: 'bancada', lugar: traqueia, dura: 14,
      texto: 'O ar entra pelo espiráculo e segue por traqueias, tubos que se dividem até encostar em cada célula. O oxigênio passa direto para ela. A hemolinfa corre em sistema aberto e leva nutrientes, não oxigênio. Por isso a circulação lenta não atrapalha o voo.',
      gancho: 'E quem troca de corpo inteiro?', planos: vista(15, 12, 10.2, [5.4, -1, 0]), retrato: .74,
      rotulos: [{ t: 'Espiráculo', em: 'esp', d: 3.8, nota: 'Abre e fecha. Fechado, evita que a água do corpo evapore.' }, { t: 'Traqueia', em: 'traq', d: 3.8, nota: 'Anéis de quitina em espiral impedem que o tubo amasse.' }, { t: 'Hemolinfa', em: 'hemo', d: 3.8, nota: 'Banha os órgãos e carrega nutrientes, em amarelo.' }, { t: 'Músculo do voo', em: 'fibra', d: 3.8, nota: 'As pontas mais finas da traqueia terminam aqui.' }] },
    { trilho: 'Metamorfose', quando: 'Ao longo de um ano', onde: 'Dentro e fora da terra', titulo: ['Filho e pai', 'não competem.'], tom: 'campo', lugar: metamorfose, dura: 14,
      texto: 'Na metamorfose completa, a larva não se parece com o adulto. A do besouro vive na terra e come madeira podre; o adulto anda e voa atrás de seiva. Entre os dois há a pupa, que refaz o corpo. Como cada fase tem comida e lugar próprios, elas não disputam os mesmos recursos.',
      gancho: 'E quem ficou na água?', planos: vista(15.5, 12.4, 10.6, [5.4, -1.1, 0]), retrato: .76,
      rotulos: [{ t: 'Larva', em: 'larva', d: 4, nota: 'Come e cresce, muda após muda. É ela que ganha quase todo o peso.' }, { t: 'Pupa', em: 'pupa', d: 4, nota: 'Não come. Os tecidos da larva são desmontados e refeitos.' }, { t: 'Adulto', em: 'adulto', d: 4, nota: 'Dispersa e se reproduz. Já não cresce nem faz muda.' }],
      previsao: { pergunta: 'A vantagem central da metamorfose completa é:', opcoes: ['Crescer mais rápido', 'Separar os nichos'], certa: 1, porque: 'Larva e adulto usam alimentos e ambientes diferentes, e por isso não competem entre si.' } },
    { trilho: 'Crustáceos', quando: 'Na água fria', onde: 'No leito de um riacho', titulo: ['Dois pares', 'de antenas.'], tom: 'agua', lugar: crustaceos, dura: 14,
      texto: 'Caranguejos, camarões e lagostas têm cefalotórax e abdome, quase sempre sob uma carapaça dura de cálcio. Respiram por brânquias. Só eles, entre os artrópodes, têm dois pares de antenas. A excreção sai por glândulas antenais, e a maioria elimina amônia, que a água dilui.',
      gancho: 'E os de muitas patas?', planos: vista(15.5, 12.4, 10.6, [5.6, -1.1, 0]), retrato: .74,
      rotulos: [{ t: 'Dois pares de antenas', em: 'antena', d: 4, nota: 'Um par longo e um curto. É a marca do grupo.' }, { t: 'Carapaça', em: 'carapaca', d: 4, nota: 'Cobre cabeça e tórax fundidos. No caranguejo, o abdome fica dobrado embaixo.' }, { t: 'Água para as brânquias', em: 'branquia', d: 4, nota: 'Entra pela base das patas e sai perto da boca.' }] },
    { trilho: 'Miriápodes', quando: 'Embaixo das folhas', onde: 'No chão da mata', titulo: ['Um par', 'ou dois pares.'], tom: 'campo', lugar: miriapodes, dura: 14,
      texto: 'Conte as patas por segmento. A lacraia tem um par, corpo achatado e caça com veneno. O piolho-de-cobra tem dois pares, corpo cilíndrico e come folha morta. Assustado, ele se enrola.',
      gancho: '', planos: alto([5.6, -1.9, .3]), retrato: .76,
      rotulos: [{ t: 'Um par por segmento', em: 'um', d: 4, nota: 'Quilópode: a lacraia, predadora rápida e peçonhenta.' }, { t: 'Forcípulas', em: 'forc', d: 4, nota: 'O primeiro par de patas virou garra que injeta veneno.' }, { t: 'Dois pares por segmento', em: 'dois', d: 4, nota: 'Diplópode: o piolho-de-cobra, lento e inofensivo.' }, { t: 'Tatuzinho-de-jardim', em: 'tatu', d: 4, nota: 'Não é miriápode: é um crustáceo que vive em terra úmida.' }] },
  ],
  fecho: 'Casca rígida pede muda. Conte patas e antenas para achar o grupo. Larva e adulto separados não disputam comida.',
};
