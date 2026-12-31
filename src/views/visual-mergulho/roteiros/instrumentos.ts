import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { fase } from '../pecasCarga';
import { castical, cota, LUZ_A, LUZ_B, LUZ_C, raios, tracos, vidro } from '../pecasOtica';

const { PI, tan, min } = Math, Y = -1.15, G = PI / 180;
const eixo = (v: Parameters<Lugar>[0]) => v.malha(new THREE.CylinderGeometry(.007, .007, 5.2, 8).rotateZ(PI / 2), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0, opaco: .5 }, { em: [5.85, Y, 0], ordem: 3 });

const micro: Lugar = v => { chao(v, -2.7, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), g = v.grupoVazio({ em: [5.75, 0, 0], gira: [0, .75, 0] }); criatura(v, 'microscopio', 3.4, { pai: g }, { contorno: .5, lustro: .9 }); const h = encosta(g, -2.66), y = (k: number) => -2.66 + h * k; v.ponto('c', () => v3(5.6, y(.94), 0)); v.ponto('o', () => v3(5.95, y(.47), .35)); v.ponto('p', () => v3(5.85, y(.34), .55)); return t => { po(t); g.rotation.y = .75 + .16 * Math.sin((t - 21) * .3); }; };
/** Objetiva faz uma imagem real grande; a ocular olha para ela com uma lupa. */
const duasLentes: Lugar = v => {
  chao(v, -2.95, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X1 = 4.45, f1 = .4, p = .5, q1 = 1 / (1 / f1 - 1 / p), h = .15, h1 = -h * q1 / p, xi = X1 + q1, X2 = xi + .75, f2 = 1.15, p2 = .75, q2 = 1 / (1 / f2 - 1 / p2), h2 = -h1 * q2 / p2, xf = X2 + q2; eixo(v); vidro(v, .12, .02, .34, { em: [X1, Y, 0] }); vidro(v, .15, .025, .95, { em: [X2, Y, 0] }); const O = castical(v), I = castical(v, true), F = castical(v, true); O.position.set(X1 - p, Y, 0); O.scale.setScalar(h); I.position.set(xi, Y, 0); I.scale.setScalar(-h1); I.rotation.z = PI; F.position.set(xf, Y, -.02); F.scale.setScalar(-h2); F.rotation.z = PI; const R = [LUZ_A, LUZ_B].map(c => raios(v, c, 5, .013)), T = tracos(v), o = v3(X1 - p, Y + h, 0), i1 = v3(xi, Y + h1, 0), i2 = v3(xf, Y + h2, 0), cam = [h, -.05].map(y => { const a = v3(X1, Y + y, 0), m = (i1.y - a.y) / (i1.x - a.x), b = v3(X2, a.y + m * (X2 - X1), 0), d = b.clone().sub(i2).normalize(); return [o, a, b, b.clone().addScaledVector(d, .95)]; }); v.ponto('o', () => v3(X1, Y + .36, 0)); v.ponto('i', () => v3(xi, Y - .02, .1)); v.ponto('c', () => v3(X2, Y + .95, 0)); v.ponto('f', () => v3(xf - .1, i2.y + .25, 0));
  return t => { po(t); const k = min(1, fase(t, 8, .85) * 1.5); R.forEach((r, j) => r([cam[j]], k, .4)); I.visible = k > .55; F.visible = k > .92; T(k > .92 ? cam.map(c => [c[2], i2] as const) : []); };
};
/** Raios paralelos entram pouco inclinados e saem paralelos, bem mais inclinados. */
const luneta: Lugar = v => {
  chao(v, -2.95, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), X1 = 4.45, f1 = 2.2, f2 = .55, X2 = X1 + f1 + f2, a = 4.2 * G, ab = .62, hi = -f1 * tan(a), F = v3(X1 + f1, Y + hi, 0); eixo(v); vidro(v, .12, .02, .8, { em: [X1, Y, 0] }); vidro(v, .13, .02, .42, { em: [X2, Y, 0] }); v.malha(new THREE.CylinderGeometry(.86, .5, X2 - X1 + .3, 70, 1, true).rotateZ(PI / 2), { cor: '#d8a24a', opaco: .1, denso: true, contorno: 1.1, borda: '#fff2c4', lustro: 1.6, relevo: 0, lado: THREE.DoubleSide }, { em: [(X1 + X2) / 2, Y, 0], ordem: 13 }); const R = raios(v, LUZ_A, 16, .014), A = cota(v, ['f₁ = 80 cm'], LUZ_B), B = cota(v, ['f₂ = 20 cm'], LUZ_C), L = [-1, -.4, .4, 1].map(k => { const y = k * ab, y2 = hi + (hi - y) * f2 / f1, m = -hi / f2; return [v3(3.7, Y + y + .75 * tan(a), 0), v3(X1, Y + y, 0), v3(X2, Y + y2, 0), v3(X2 + 1.0, Y + y2 + m, 0)]; }); v.malha(new THREE.SphereGeometry(.06, 20, 14), { cor: '#ffffff', luz: 1.5, contorno: 0, relevo: 0 }, { em: [F.x, F.y, 0], ordem: 11 }); v.ponto('o', () => v3(X1, Y + .8, 0)); v.ponto('c', () => v3(X2, Y + .42, 0)); v.ponto('f', () => F.clone());
  return t => { po(t); R(L, min(1, fase(t, 8, .85) * 1.5), .5); A(X1, X1 + f1, Y - 1.15); B(X1 + f1, X2, Y - 1.15); };
};
/** O telescópio de latão e a Lua que ele mostra, virada. */
const telescopio: Lugar = v => {
  chao(v, -2.7, '#1a1a34', '#101022'); const po = poeira(v, 190, '#ffffff', .014), g = v.grupoVazio({ em: [5.2, 0, 0], gira: [0, PI - .35, 0] }); criatura(v, 'telescopio', 3.7, { pai: g }, { contorno: .5, lustro: 1.1, luz: .1 }); encosta(g, -2.66); const C = v3(7.45, -1.2, .3), l = criatura(v, 'lua', 1.55, { em: [C.x, C.y, C.z - .1], gira: [0, 0, PI] }, { luz: .42, contorno: .3 }), peq = criatura(v, 'lua', .5, { em: [7.55, .55, -1.5] }, { luz: .6, contorno: .3 }); v.malha(new THREE.TorusGeometry(.62, .045, 18, 100), { cor: '#d8a24a', contorno: .6, borda: '#fff2c4', lustro: 1.8, relevo: 0 }, { em: [C.x, C.y, C.z + .2], ordem: 12 }); v.ponto('t', () => v3(4.75, -.6, .2)); v.ponto('l', () => v3(C.x, C.y + .62, C.z + .2)); v.ponto('n', () => v3(7.35, .2, -1.4)); return t => { po(t); l.rotation.y = .1 * Math.sin(t * .2); peq.rotation.y = -.1 * Math.sin(t * .2); };
};
/** Dois prismas dobram o caminho e põem a imagem de pé. */
const binoculo: Lugar = v => {
  chao(v, -2.7, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), g = v.grupoVazio({ em: [4.9, 0, .2], gira: [.1, .55, 0] }); criatura(v, 'binoculo', 2.5, { pai: g }, { contorno: .7, borda: '#dfeaf8', lustro: 1, luz: .12 }); encosta(g, -2.66); const o = { cor: '#a8dcff', opaco: .28, denso: true, contorno: 1.4, borda: '#ffffff', lustro: 2, relevo: 0 }, pr = (x: number, y: number, z: number, s: number) => { const a = .78, h = new THREE.Shape([[-a, 0], [a, 0], [0, a * s]].map(([p, q]) => new THREE.Vector2(p, q))); v.malha(new THREE.ExtrudeGeometry(h, { depth: .55, bevelEnabled: false }).translate(0, 0, -.275), o, { em: [x, y, z], ordem: 12 }); }; pr(7.0, -.62, 0, 1); pr(7.0, -1.75, 0, -1); const R = raios(v, LUZ_A, 6, .02), a = .39, P = [v3(7.39, -2.75, -.2), v3(7.39, -.62 + a, 0), v3(6.61, -.62 + a, 0), v3(6.61, -1.75 - a, 0), v3(7.39, -1.75 - a, .05), v3(7.39, -1.2, .4)]; v.ponto('b', () => v3(4.75, -1.35, .4)); v.ponto('p', () => v3(7.0, .1, 0)); v.ponto('l', () => v3(7.35, -1.15, .1));
  return t => { po(t); const k = min(1, fase(t, 6, .85) * 1.5); R([P], k); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const instrumentos: Mergulho = {
  id: 'summary-fisica-microscopio-e-luneta-astronomica-ou-telescopio-refrator-nocoes-basicas', materia: 'fisica', orgaos: ['microscopio', 'telescopio', 'binoculo', 'lua', 'vela'], nome: 'Duas lentes em fila',
  atos: [
    { trilho: 'O microscópio', quando: 'Na bancada', onde: 'De cima a baixo', titulo: ['Uma lente perto da lâmina.', 'Outra perto do olho.'], tom: 'ceu', lugar: micro, dura: 8,
      texto: 'O microscópio composto tem duas lentes convergentes. A objetiva fica quase encostada na lâmina e tem foco de poucos milímetros. A ocular fica junto do olho. Uma entrega a imagem para a outra, e os aumentos se multiplicam: objetiva de 40 com ocular de 10 dá 400 vezes. Não 50.',
      gancho: 'O que acontece lá dentro?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ocular', em: 'c', d: 4, nota: 'Funciona como lupa, e o aumento está gravado nela.' }, { t: 'Objetivas', em: 'o', d: 4, nota: 'O revólver gira e troca: 4, 10, 40 ou 100 vezes.' }, { t: 'Lâmina', em: 'p', d: 4, nota: 'Fica logo depois do foco da objetiva. Por muito pouco.' }] },
    { trilho: 'As duas imagens', quando: 'Do objeto ao olho', onde: 'Dentro do tubo', titulo: ['A imagem de uma', 'é o objeto da outra.'], tom: 'bancada', lugar: duasLentes, dura: 8,
      texto: 'O objeto fica logo além do foco da objetiva: sai uma imagem real, invertida e quatro vezes maior, dentro do tubo. Ela cai antes do foco da ocular, que age como lupa e a amplia de novo, agora virtual. O resultado final é enorme e invertido. Por isso, ao mover a lâmina para a direita, tudo foge para a esquerda.',
      gancho: 'E para ver uma estrela?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objetiva', em: 'o', d: 4, nota: 'Foco curto: é ela que faz a primeira ampliação.' }, { t: 'Imagem real', em: 'i', d: 4, nota: 'Formada no ar, no meio do tubo. Ninguém a toca.' }, { t: 'Ocular', em: 'c', d: 4, nota: 'A lupa que olha para a imagem da objetiva.' }, { t: 'Imagem final', em: 'f', d: 4, nota: 'Virtual, invertida e muito maior que o objeto.' }],
      previsao: { pergunta: 'Na luneta, a objetiva deve ter foco…', opcoes: ['curto', 'longo'], certa: 1, porque: 'O aumento é f₁/f₂: foco longo na objetiva, curto na ocular.' } },
    { trilho: 'A luneta', quando: 'Com a luz de um astro', onde: 'Entre dois focos', titulo: ['Os focos se encostam.', 'A luz sai paralela.'], tom: 'noite', lugar: luneta, dura: 8,
      texto: 'Um astro está tão longe que a luz dele chega em raios paralelos. A objetiva, de foco longo, forma a imagem no seu plano focal. A ocular põe o próprio foco no mesmo lugar, e os raios saem paralelos: o olho vê sem esforço. Entram pouco inclinados e saem mais. O aumento é f₁/f₂: 80/20 = 4 vezes.',
      gancho: 'O que se vê com isso?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objetiva', em: 'o', d: 4, nota: 'Larga, para juntar bastante luz de um astro fraco.' }, { t: 'Focos juntos', em: 'f', d: 4, nota: 'O tubo mede f₁ + f₂: neste caso, um metro.' }, { t: 'Ocular', em: 'c', d: 4, nota: 'Troque por uma de foco menor e o aumento cresce.' }] },
    { trilho: 'O telescópio', quando: 'Numa noite limpa', onde: 'Apontado para a Lua', titulo: ['Não traz a Lua.', 'Abre o ângulo.'], tom: 'aurora', lugar: telescopio, dura: 8,
      texto: 'A Lua não chega mais perto. Ela passa a ocupar um ângulo maior no seu olho, e por isso mostra crateras. A imagem vem de cabeça para baixo, e o astrônomo não liga. Foi com uma luneta de umas 20 vezes que Galileu viu montanhas na Lua e quatro luas em Júpiter. Nem tudo girava em torno da Terra.',
      gancho: 'E para ver um pássaro?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Luneta', em: 't', d: 4, nota: 'Refratora: usa lentes. O refletor usa espelho côncavo.' }, { t: 'A olho nu', em: 'n', d: 4, nota: 'A Lua ocupa meio grau: uma ervilha com o braço esticado.' }, { t: 'Pela ocular', em: 'l', d: 4, nota: 'Maior e invertida: em cima, embaixo e nos lados.' }] },
    { trilho: 'O binóculo', quando: 'Olhando um pássaro', onde: 'Dentro da carcaça', titulo: ['A luz dá uma volta', 'e fica de pé.'], tom: 'campo', lugar: binoculo, dura: 8,
      texto: 'Um pássaro de cabeça para baixo atrapalha. O binóculo são duas lunetas com um par de prismas em cada uma. A luz bate nas faces internas a 45°, acima do ângulo limite do vidro, uns 42°, e sofre reflexão total. Um prisma troca cima e baixo, o outro troca os lados. De quebra, o tubo fica curto.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Binóculo', em: 'b', d: 4, nota: '8×40: aumenta 8 vezes, com objetiva de 40 mm.' }, { t: 'Prisma', em: 'p', d: 4, nota: 'Reflete melhor que espelho, e não escurece com o tempo.' }, { t: 'Caminho dobrado', em: 'l', d: 4, nota: 'O percurso longo cabe num aparelho de mão.' }],
      previsao: { pergunta: 'Objetiva de 10× e ocular de 5×. O aumento total é…', opcoes: ['15×', '50×'], certa: 1, porque: 'Os aumentos se multiplicam: 10 × 5.' } },
  ],
  fecho: 'A objetiva forma uma imagem real, a ocular a amplia como lupa. No microscópio os aumentos se multiplicam; na luneta, valem f₁/f₂.',
};
