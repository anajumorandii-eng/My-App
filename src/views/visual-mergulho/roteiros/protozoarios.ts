import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, unis, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { discoBiconcavo, HEMACIA } from '../pecasSangue';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bastonetes, corrente, corte } from '../pecasEcologia';
import { ameba, giardia, luaFina, paramecio, PLASMODIO, tripanossomo } from '../pecasMicrobios';

const { sin, cos, PI } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

const andar: Lugar = v => {
  const A = ameba(v, 1.15, { em: [3.95, -.55, 0] }), P = paramecio(v, 3.5, { em: [6.9, -.15, -.2], gira: [.15, .25, .22] }), T = tripanossomo(v, 2.7, { em: [4.7, -2.35, .4], gira: [0, 0, .12] }), E = v.malha(luaFina(1.7), PLASMODIO, { em: [7.9, -2.2, .4], gira: [0, 0, -.35] }), po = poeira(v, 150, '#dff4ff', .022), alga = v.muitas(bola(.1, 12), { cor: '#7ac84a', mancha: '#3a8a2a', manchas: .6, relevo: .3, contorno: .8 }, 26, (i, o) => { o.position.set(v.entre(1, 12), v.entre(-4, 3), v.entre(-6, -2)); o.scale.setScalar(v.entre(.5, 1.6)); });
  v.ponto('ameba', () => v3(3.9, .4, .3)); v.ponto('cilios', () => v3(6.3, .75, .3)); v.ponto('flagelo', () => v3(5, -1.95, .5)); v.ponto('esporo', () => v3(7.9, -1.85, .5)); return t => { po(t); alga.rotation.z = .02 * sin(t * .2); A.position.y = -.55 + .05 * sin(t * .5); P.pulsa(ciclo(t, .1)); P.g.rotation.x = .15 + t * .35; P.g.position.x = 6.9 + .18 * sin(t * .3); T.position.x = 4.7 + .15 * sin(t * .4); E.position.y = -2.2 + .06 * sin(t * .6); E.rotation.x = .4 * sin(t * .4); };
};

const dentro: Lugar = v => {
  const P = paramecio(v, 6.1, { em: [5.9, -1.1, 0], gira: [.25, .12, .14] }, true), po = poeira(v, 120, '#dff4ff', .025), agua = corrente(v, bola(.045, 10), { cor: '#a8e4ff', luz: .3, contorno: 1, borda: '#ffffff' }, 60, 1, (i, u) => { const a = i * 2.4, r = mistura(2.1, .5, u); return v3(5.9 + cos(a) * 2.5 * (1 - u * .15), -1.1 + sin(a) * r, .8 * sin(i * 1.3) * (1 - u)); }, .12);
  const bac = bastonetes(v, 22, '#f0b060', '#a8641a', (i, o) => { o.position.set(5 + .5 * cos(i * 2.4) * (1 + i * .05), -2.2 - .5 * Math.abs(sin(i)) , 1 + .3 * sin(i * 3)); o.rotation.set(i, i * 2, i); o.scale.setScalar(.36); });
  v.ponto('vacuolo', () => v3(7.85, -.45, .3)); v.ponto('macro', () => v3(6.1, -.65, .6)); v.ponto('comida', () => v3(4.75, -1.3, .8)); return t => { po(t); agua(t); P.pulsa(ciclo(t, .16)); P.g.rotation.z = .14 + .03 * sin(t * .4); bac.position.y = .1 * sin(t * .7); };
};

/** O corpo é a tomografia de um Aedes; a postura inclinada é a do Anopheles, e a nota da cena diz isso. */
const picada: Lugar = v => {
  const Y = -1.15; corte(v, Y, 1.1, 'cor = mix(vec3(.93, .66, .52), vec3(.98, .8, .68), g.r); cor = mix(cor, mix(vec3(.86, .36, .33), vec3(.95, .55, .45), g.r), smoothstep(.32, .5, fundo)); cor = mix(cor, mix(vec3(.62, .16, .18), vec3(.8, .3, .26), g.g), smoothstep(1.6, 2.6, fundo)); cor *= 1. - .35 * smoothstep(.04, .0, abs(fundo - .4));', { cor: '#eab596', mancha: '#d48a70' }, { relevo: .35, grao: 2.2 });
  const m = v.grupoVazio({ em: [5, 0, .1], gira: [0, .25, .3] }); m.add(criatura(v, 'mosquito', 5.6, {}, { contorno: .7, borda: '#ffe0b0', lustro: .6, relevo: .1, grao: 5, pinta: 'cor = mix(vec3(.16, .09, .05), vec3(.62, .4, .22), smoothstep(.2, 2.2, vP.y + 1.2 * (g.r - .5))) * .75;' })); encosta(m, Y - .55);
  const vaso = [v3(-2, -2.5, 1.2), v3(1.5, -2.25, 1.3), v3(4.3, -2.2, 1.35), v3(7, -2.6, 1.3), v3(12, -2.4, 1.2)], C = new THREE.CatmullRomCurve3(vaso); v.tubo(vaso, .3, { cor: '#e0383a', mancha: '#8a141c', manchas: .4, opaco: .4, relevo: .08, contorno: 1.1, borda: '#ffb0a0', afina: 1.8 }, { ordem: 5 }, 160, 24); const cab = v3(4.95, .3, .35), poco = v3(4.6, -2.15, 1.35); v.tubo([cab, v3(4.72, -1.1, 1.1), poco], .035, { cor: '#5a3418', contorno: .8, borda: '#ffd8a0', luz: .05 }, {}, 40, 10);
  const D = new THREE.CapsuleGeometry(.5, .2, 8, 16); D.scale(.2, .1, .2); const hem = corrente(v, D, { ...HEMACIA, luz: .1 }, 46, 1, (i, u) => C.getPoint(u).add(v3(0, .16 * sin(i * 2.4), .1 * cos(i * 2.4))), .06), esp = corrente(v, luaFina(.42), { ...PLASMODIO, luz: .4 }, 20, 1, (i, u) => u < .4 ? cab.clone().lerp(poco, u / .4) : C.getPoint(mistura(.527, .95, (u - .4) / .6)).add(v3(0, .14 * sin(i * 2.4), .24)), .07), po = poeira(v, 60, '#ffe8d0', .02);
  v.ponto('fem', () => v3(5.8, .95, .4)); v.ponto('esporo', () => v3(6.1, -2.15, 1.6)); v.ponto('vaso', () => v3(8, -2.3, 1.6)); return t => { po(t); hem(t); esp(t); m.rotation.z = .3 + .006 * sin(t * 3); };
};

/** Esquizonte: o parasita se multiplica dentro da hemácia, ela rompe e os novos saem ao mesmo tempo que os das vizinhas. */
const febre: Lugar = v => {
  const C = [[4.5, -.6, .3, 1.35], [7.4, -.35, -.4, 1.25], [6.1, -2.3, .5, 1.05]] as const, N = 14, disco = discoBiconcavo(1), R = C.map(([x, y, z, r], k) => { const g = v.grupoVazio({ em: [x, y, z], gira: [1.1 + k * .2, 0, .3 - k * .3] }), c = v.casca(disco, { ...HEMACIA, opaco: .42, afina: 1.7, contorno: 1.1, forma: 'vec3 forma(vec3 p) { return p * vec3(1., 1.5, 1.); }' }, { escala: r, pai: g }), pig = v.malha(bola(.16 * r, 16), { cor: '#4a2a12', mancha: '#c8924a', manchas: .8, relevo: .8, grao: 9, lustro: 1 }, { pai: g }); return { c, g, pig, x, y, z, r }; });
  const G = bola(1, 18); G.scale(.15, .2, .15); const mer = v.muitas(G, PLASMODIO, N * 3, () => {}), q = new THREE.Object3D(), D = Array.from({ length: N }, (_, i) => { const y = 1 - (i + .5) / N * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return v3(cos(a) * r, y, sin(a) * r); });
  const fundo = v.muitas(disco, HEMACIA, 46, (_, o) => { o.position.set(v.entre(-3, 15), v.entre(-7, 6), v.entre(-13, -3)); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); o.scale.setScalar(v.entre(.7, 1.2)); }), po = poeira(v, 80, '#ffd0a8', .025);
  v.ponto('hem', () => v3(7.4, .75, 0)); v.ponto('mero', () => v3(4.6, .55, .8)); v.ponto('rompe', () => v3(6.1, -1.6, 1)); return t => { po(t); fundo.position.x = .3 * sin(t * .1); fundo.rotation.z = .02 * sin(t * .15); const f = ciclo(t, .09, .7), cresce = trecho(f, .05, .5), rompe = trecho(f, .62, .8), volta = trecho(f, .95, 1);
    R.forEach(({ c, g, pig, x, y, z, r }, k) => { const s = Math.min(1, rompe * 1.05) * (1 - volta); for (const m of [c.fora, c.dentro]) { unis(m).some.value = s; m.visible = s < .97; } g.rotation.z = .3 - k * .3 + .06 * sin(t * .5 + k); pig.scale.setScalar(.3 + cresce * .7); D.forEach((d, i) => { const e = r * mistura(.42, .52, cresce) + rompe * (1.2 + (i % 4) * .35); q.position.set(x + d.x * e, y + d.y * e * mistura(.62, 1, rompe), z + d.z * e); q.quaternion.setFromUnitVectors(v3(0, 1, 0), d); q.scale.setScalar(Math.max(.001, r * mistura(.25, 1, cresce) * (1 - volta))); q.updateMatrix(); mer.setMatrixAt(k * N + i, q.matrix); }); }); mer.instanceMatrix.needsUpdate = true; };
};

/** O inseto do modelo é um percevejo da mesma família do barbeiro, com o mesmo corpo de borda listrada. */
const barbeiro: Lugar = v => {
  const Y = -2.5, pele = new THREE.PlaneGeometry(50, 34, 240, 160); pele.rotateX(-PI / 2); v.malha(pele, { cor: '#c98a68', mancha: '#e0a888', manchas: .5, relevo: .3, grao: 3, contorno: .3, borda: '#ffd8b8', lustro: .3, forma: 'vec3 forma(vec3 p) { vec2 u = p.xz * 1.5 + .25 * vec2(sin(p.z * 2.1), sin(p.x * 1.7)); vec2 c = abs(fract(u) - .5), e = abs(fract(vec2(u.x + u.y, u.x - u.y) * .5) - .5); float s = min(min(c.x, c.y), min(e.x, e.y)); return p + vec3(0., .05 * smoothstep(0., .12, s) + .12 * sin(p.x * .5) * cos(p.z * .4), 0.); }' }, { em: [4, Y, -8] });
  const pelo = v.muitas(new THREE.ConeGeometry(.022, 1.5, 6, 8).translate(0, .75, 0) as THREE.BufferGeometry, { cor: '#4a2a1a', contorno: .7, borda: '#ffd8b0', forma: 'vec3 forma(vec3 p) { p.x += .3 * p.y * p.y; return p; }' }, 60, (_, o) => { let x = 0, z = 0; do { x = v.entre(-3, 14); z = v.entre(-9, 2.6); } while (x > 1.6 && x < 9.8 && z > -2.4); o.position.set(x, Y, z); o.rotation.set(v.entre(-.2, .2), v.entre(-.6, .6), v.entre(-.5, -.2)); o.scale.setScalar(v.entre(.7, 1.3)); });
  const b = v.grupoVazio({ em: [5.6, 0, -.1], gira: [.12, .32, 0] }); b.add(criatura(v, 'barbeiro', 7.4, {}, { contorno: .5, lustro: .7, pinta: 'cor = pow(cor, vec3(.8)) * 1.2;' })); encosta(b, Y - .02);
  const gota = v.casca(bola(1, 60), { cor: '#6a4218', mancha: '#a8742a', manchas: .6, opaco: .45, relevo: .1, contorno: 1, borda: '#ffe0a0', lustro: 1.2, afina: 1.8, forma: 'vec3 forma(vec3 p) { return p * vec3(1. + .16 * p.x, p.y > 0. ? .5 : .1, .8); }' }, { em: [7.6, Y + .06, 1.6], escala: .85 }); void gota; const T = Array.from({ length: 6 }, (_, i) => tripanossomo(v, .85, { em: [7.3 + .28 * (i % 3), Y + .3 + (i % 2) * .15, 1.65 + .14 * (i % 3)], gira: [0, i * 1.1, i * .5] }, '#e0a0ff'));
  const furo = v.malha(bola(1, 26), { cor: '#d8262a', mancha: '#8a1018', manchas: .4, contorno: .8, lustro: 1.1 }, { em: [3.75, Y + .05, 1], escala: [.2, .09, .2] }); void furo; const po = poeira(v, 60, '#ffe0c0', .02);
  v.ponto('pica', () => v3(3.75, Y + .2, 1)); v.ponto('fezes', () => v3(7.6, Y + .55, 1.6)); v.ponto('inseto', () => v3(6.1, -.75, .3)); return t => { po(t); pelo.position.y = 0; b.rotation.y = .32 + .02 * sin(t * .7); T.forEach((g, i) => { g.rotation.y = i * 1.1 + t * .3; }); };
};

const gato: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#a88a62', '#6a5236'); const G = criatura(v, 'gata', 5.4, { em: [6.2, 0, -1.6], gira: [0, -.5, 0] }, { contorno: .45, borda: '#fff0d0', pinta: 'cor = pow(cor, vec3(.8)) * 1.25;' }); encosta(G, Y);
  const casulo = (x: number, y: number, r: number, cor: string) => { const g = v.grupoVazio({ em: [x, y, 1.6] }); v.casca(bola(r, 60), { cor, opaco: .1, relevo: .05, contorno: 1.4, borda: '#ffffff', afina: 2, lustro: .9 }, { pai: g }); return g; };
  const O = casulo(4.05, -.75, .9, '#a8d8ff'); for (const s of [-1, 1]) { const e = v.grupoVazio({ em: [s * .36, s * .08, 0], gira: [0, 0, .3], pai: O }); v.casca(bola(1, 40), { cor: '#ffd08a', opaco: .22, contorno: 1.2, borda: '#fff4d8', afina: 2 }, { escala: [.36, .58, .4], pai: e }); for (let i = 0; i < 4; i++) v.malha(luaFina(.62), PLASMODIO, { em: [-.15 + i * .1, .02 * i, .12 * sin(i * 2)], gira: [0, 0, PI / 2 + .12 * (i - 1.5)], pai: e }); }
  const K = casulo(7.75, -.75, .72, '#ff9a8a'); v.muitas(luaFina(.34), { ...PLASMODIO, cor: '#e86ab0', mancha: '#a83a8a' }, 90, (_, o) => { o.position.copy(v.naEsfera(.55 * Math.cbrt(v.sorte()))); o.rotation.set(v.entre(0, 6), v.entre(0, 6), v.entre(0, 6)); }, { pai: K });
  const po = poeira(v, 70, '#fff0d0', .02); v.ponto('gata', () => v3(6.1, -1.35, -1)); v.ponto('oocisto', () => v3(4.05, .25, 1.8)); v.ponto('carne', () => v3(7.75, .05, 1.8)); return t => { po(t); O.rotation.y = t * .16; O.position.y = -.75 + .08 * sin(t * .7); K.rotation.y = -t * .12; K.position.y = -.75 + .06 * sin(t * .6 + 1); };
};

const intestino: Lugar = v => {
  const g = new THREE.CapsuleGeometry(.62, 3.4, 26, 40); v.muitas(g, { cor: '#e8887a', mancha: '#b84a4a', manchas: .5, relevo: .35, grao: 1.8, pele: [.3, .45, .2, .2], contorno: .8, borda: '#ffd0b8', lustro: .6, mole: .05, onda: .5, mundo: 'vec3 mundo(vec3 w, vec3 c) { float k = clamp((w.y + 5.6) / 4., 0., 1.); return w + vec3(.22 * sin(tempo * .7 + c.x + c.z), 0., .1 * cos(tempo * .6 + c.x * 1.3)) * k * k; }' }, 120, (i, o) => { const l = Math.floor(i / 15), c = i % 15; o.position.set(-5 + c * 1.45 + (l % 2) * .7 + .2 * sin(i * 3.1), -4.35 - .28 * (l < 2 ? 1.2 : 0) + .35 * sin(i * 1.7), 1.2 - l * 1.3); o.scale.set(1, .95 + .15 * sin(i * 2.3), 1); });
  const A = giardia(v, 2.6, { em: [5, -.75, 1.2], gira: [-.15, .15, .2] }), B = giardia(v, 1.7, { em: [7.8, -1.3, .6], gira: [-.3, -.3, -.35] }), C = giardia(v, 1.25, { em: [8.7, .1, -1.2], gira: [0, .4, .5] }), cis = [[6.7, .1, .6, .34], [3.4, -2, 1.9, .3], [6.6, -2.2, 1.9, .32]].map(([x, y, z, r], k) => { const c = v.grupoVazio({ em: [x, y, z], gira: [0, 0, k + .4] }); v.casca(bola(1, 34), { cor: '#ffe08a', opaco: .28, contorno: 1.3, borda: '#fffbe0', afina: 1.9, relevo: .05 }, { escala: [r * .78, r * 1.1, r * .78], pai: c }); for (let i = 0; i < 4; i++) v.malha(bola(r * .16, 14), { cor: '#7a4ac0', luz: .1, contorno: .7 }, { em: [r * .26 * (i % 2 ? 1 : -1), r * (.5 - .28 * i), r * .1], pai: c }); return c; }), po = poeira(v, 110, '#ffe8c8', .025);
  v.ponto('giardia', () => A.position.clone().add(v3(-.3, .95, .3))); v.ponto('cisto', () => cis[0].position.clone().add(v3(0, .35, .2))); v.ponto('vilo', () => v3(8.9, -2.1, 1)); return t => { po(t); A.position.y = -.75 + .1 * sin(t * .8); A.rotation.z = .2 + .08 * sin(t * .5); B.position.y = -1.3 + .08 * sin(t * .7 + 1); B.rotation.y = -.3 + .2 * sin(t * .4); C.position.x = 8.7 + .3 * sin(t * .3); cis.forEach((c, i) => { c.rotation.z = i + .4 + t * .1; }); };
};


export const protozoarios: Mergulho = {
  id: 'summary-biologia-protozoarios-e-protozooses', materia: 'biologia', nome: 'Uma célula que caça e adoece', orgaos: ['mosquito', 'barbeiro', 'gata'],
  atos: [
    { trilho: 'Quatro grupos', quando: 'No microscópio', onde: 'Lado a lado, para comparar', titulo: ['O grupo está', 'no jeito de andar.'], tom: 'agua', lugar: andar, dura: 14,
      texto: 'Protozoário é uma célula só, com núcleo, que precisa comer. A divisão clássica olha como cada um se move. A ameba escorre em pseudópodes, o paramécio rema com cílios, o tripanossomo chicoteia um flagelo. O plasmódio adulto não tem nada disso: vive dentro dos outros.',
      gancho: 'Como cabe um corpo numa célula?', planos: vista(16, 12.8, 10.9, [5.3, -.9, 0]), retrato: .76,
      rotulos: [{ t: 'Pseudópodes', em: 'ameba', d: 4, nota: 'Rizópodes, como a Entamoeba. Servem para andar e para engolir comida.' }, { t: 'Cílios', em: 'cilios', d: 4.2, nota: 'Ciliados. Curtos, numerosos e batendo em onda.' }, { t: 'Flagelo', em: 'flagelo', d: 4, nota: 'Flagelados, como Trypanosoma, Giardia e Leishmania.' }, { t: 'Sem locomoção própria', em: 'esporo', d: 4, nota: 'Apicomplexos, como Plasmodium e Toxoplasma: todos parasitas.' }] },
    { trilho: 'Por dentro', quando: 'A cada poucos segundos', onde: 'Dentro de um paramécio', titulo: ['Uma célula que', 'se esvazia.'], tom: 'agua', lugar: dentro, dura: 13,
      texto: 'Em água doce, o meio é mais diluído que a célula, e a água entra sem parar por osmose. O vacúolo contrátil recolhe esse excesso e o joga para fora. A comida entra por um sulco, vira vacúolo digestivo e circula enquanto é digerida. Tudo numa célula só.',
      gancho: 'E quando ela mora em nós?', planos: vista(15.5, 12.4, 10.6, [5.2, -.7, 0]), retrato: .76,
      rotulos: [{ t: 'Vacúolo contrátil', em: 'vacuolo', d: 4, nota: 'Enche e esvazia. Protozoários marinhos e parasitas costumam não precisar dele.' }, { t: 'Macronúcleo', em: 'macro', d: 4, nota: 'Comanda o dia a dia. O micronúcleo, ao lado, atua na conjugação.' }, { t: 'Vacúolo digestivo', em: 'comida', d: 4, nota: 'Alimento cercado por membrana: a digestão é intracelular.' }],
      previsao: { pergunta: 'Se o paramécio for para água salgada, o vacúolo:', opcoes: ['Pulsa mais devagar', 'Pulsa mais rápido'], certa: 0, porque: 'Entra menos água por osmose, então há menos excesso para expulsar.' } },
    { trilho: 'Malária: a picada', quando: 'Ao anoitecer', onde: 'Na pele, em corte', titulo: ['Ela procura sangue', 'e deixa passageiros.'], tom: 'torax', lugar: picada, dura: 14,
      texto: 'Só a fêmea do Anopheles pica, porque precisa de sangue para os ovos. Com a saliva entram esporozoítos do Plasmodium, que seguem pela corrente até o fígado e se multiplicam lá. O mosquito não é só transporte: a fase sexuada do parasita termina dentro dele.',
      gancho: 'Do fígado, para onde vão?', planos: vista(15.5, 12.4, 10.6, [5.2, -1, 0]), retrato: .78,
      rotulos: [{ t: 'Fêmea de Anopheles', em: 'fem', d: 4.6, nota: 'Pousa inclinada. O corpo desta cena vem da tomografia de um parente, o Aedes.' }, { t: 'Esporozoítos', em: 'esporo', d: 4, nota: 'A forma que entra na picada e vai para o fígado.' }, { t: 'Capilar', em: 'vaso', d: 4, nota: 'Em poucos minutos o parasita já deixou o sangue e entrou no fígado.' }] },
    { trilho: 'Malária: a febre', quando: 'A cada 48 ou 72 horas', onde: 'No sangue', titulo: ['Milhões de células', 'rompem juntas.'], tom: 'sangue', lugar: febre, dura: 14,
      texto: 'Do fígado saem merozoítos, que entram nas hemácias. Cada um vira muitos, até a célula romper e soltar todos para invadir outras. Como os ciclos andam juntos, o rompimento é quase simultâneo, e a cada vez vêm calafrio e febre alta. A perda de hemácias causa anemia.',
      gancho: 'E a doença de Chagas?', planos: vista(15.5, 12.4, 10.6, [5.3, -.9, 0]), retrato: .76,
      rotulos: [{ t: 'Hemácia invadida', em: 'hem', d: 4.2, nota: 'O parasita digere a hemoglobina e deixa um pigmento escuro.' }, { t: 'Merozoítos', em: 'mero', d: 4, nota: 'A forma que sai da célula rompida e invade a próxima.' }, { t: 'Rompimento', em: 'rompe', d: 4, nota: 'Libera restos do parasita no sangue. É isso que dispara a febre.' }] },
    { trilho: 'Chagas', quando: 'De madrugada', onde: 'Na pele de quem dorme', titulo: ['A picada', 'não é a culpada.'], tom: 'nervo', lugar: barbeiro, dura: 14,
      texto: 'O barbeiro sai da fresta da parede de barro, suga o sangue e defeca ali mesmo. O Trypanosoma cruzi está nas fezes. A pessoa coça e o empurra para dentro da ferida. Hoje, no Brasil, pesa a via oral, por açaí ou caldo de cana moídos com o inseto.',
      gancho: 'E o gato, tem culpa?', planos: vista(15.5, 12.4, 10.6, [5.2, -1.1, 0]), retrato: .78,
      rotulos: [{ t: 'Local da picada', em: 'pica', d: 4, nota: 'Só a porta. A saliva do barbeiro não leva o parasita.' }, { t: 'Fezes com o parasita', em: 'fezes', d: 4, nota: 'Aqui está o Trypanosoma cruzi, que depois ataca coração, esôfago e cólon.' }, { t: 'Barbeiro', em: 'inseto', d: 4.6, nota: 'Triatomíneo. Rebocar a casa e tapar frestas tira o abrigo dele.' }],
      previsao: { pergunta: 'O que interrompe a via clássica de Chagas?', opcoes: ['Vacinar a população', 'Melhorar a moradia'], certa: 1, porque: 'Não há vacina. Sem frestas, o barbeiro perde o abrigo dentro de casa.' } },
    { trilho: 'Toxoplasmose', quando: 'Dias depois', onde: 'No quintal', titulo: ['O perigo não', 'é o carinho.'], tom: 'campo', lugar: gato, dura: 13,
      texto: 'O Toxoplasma só faz reprodução sexuada no intestino de felinos. O gato elimina oocistos nas fezes, e eles levam de um a cinco dias para se tornar infectantes. A gente se infecta ao engolir oocistos do solo, da água e de verduras, ou cistos na carne malpassada.',
      gancho: 'E sem bicho nenhum no meio?', planos: vista(15.5, 12.4, 10.6, [5.2, -1.1, 0]), retrato: .78,
      rotulos: [{ t: 'Hospedeiro definitivo', em: 'gata', d: 4.6, nota: 'É onde ocorre a fase sexuada. Limpar a caixa todo dia evita que o oocisto amadureça.' }, { t: 'Oocisto, ampliado', em: 'oocisto', d: 4, nota: 'Resiste meses no solo úmido. Traz oito esporozoítos.' }, { t: 'Cisto na carne, ampliado', em: 'carne', d: 4, nota: 'Cozinhar bem destrói. Na gestante, a primeira infecção pode atingir o feto.' }] },
    { trilho: 'Água', quando: 'Sem vetor nenhum', onde: 'No intestino delgado', titulo: ['Do esgoto', 'para o copo.'], tom: 'torax', lugar: intestino, dura: 13,
      texto: 'Giárdia e Entamoeba não usam inseto. Saem nas fezes como cistos resistentes e voltam pela água ou pela comida. Contra elas, saneamento e água tratada valem mais que inseticida.',
      gancho: '', planos: vista(15.5, 12.4, 10.6, [5.2, -.9, 0]), retrato: .76,
      rotulos: [{ t: 'Giárdia', em: 'giardia', d: 4, nota: 'Dois núcleos e quatro pares de flagelos. Gruda na mucosa e atrapalha a absorção.' }, { t: 'Cisto', em: 'cisto', d: 4, nota: 'A forma que resiste fora do corpo e transmite. O cloro comum pode não bastar.' }, { t: 'Vilosidades', em: 'vilo', d: 4.4, nota: 'Cobertas pelo parasita, absorvem menos gordura: a diarreia é gordurosa.' }] },
  ],
  fecho: 'Pergunte sempre por onde o parasita entra. A prevenção é cortar esse caminho: mosquito, parede, carne ou água.',
};
