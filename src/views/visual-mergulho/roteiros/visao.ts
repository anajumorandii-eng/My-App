import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { CORNEA, LENTE, olhoEmCorte, RETINA } from '../pecasSentidos';
import { castical, LUZ_A, LUZ_B, raios, vidro } from '../pecasOtica';

const { PI, min, abs, sin, cos } = Math, K = .235, EM = v3(4.95, -1.15, 0), xx = (x: number) => EM.x + x * K, p3 = (x: number, y: number) => v3(xx(x), EM.y + y * K, .08);

/** Olho em corte com o feixe calculado: dois terços do desvio na córnea, o resto no cristalino. */
function olho(v: Vivo) {
  const o = olhoEmCorte(v, { em: [EM.x, EM.y, 0], escala: K }), A = raios(v, LUZ_A, 40, .013), borrao = v.malha(new THREE.SphereGeometry(1, 30, 20), { cor: '#ffe27a', luz: 1.4, opaco: .8, denso: true, contorno: .4, relevo: 0 }, { ordem: 11 });
  /** `foco`: onde os raios se cruzam; `perto`: distância do objeto (sem ela, paralelos); `vid`: lente de óculos em x, com o desvio por altura. */
  const traca = (c: { foco: number; e?: number; perto?: number; vx?: number; dv?: number; n?: number; k?: number }) => { const ret = RETINA - (c.e ?? 0), n = c.n ?? 5, L: THREE.Vector3[][] = []; o.estica.value = c.e ?? 0; for (let i = 0; i < n; i++) { const yl = .82 * (i / (n - 1) * 2 - 1), sai = -yl / (c.foco - LENTE), longe = c.perto ?? 15, noAr = c.perto !== undefined ? -yl / (c.perto - LENTE) : 0, noOlho = mistura(sai, noAr, 1 / 3), yc = yl + noOlho * (CORNEA - LENTE), P: THREE.Vector3[] = []; if (c.vx !== undefined) { const s = c.dv ?? 0, yv = yc / (1 - s * (c.vx - CORNEA)); P.push(p3(longe, c.perto !== undefined ? 0 : yv), p3(c.vx, yv)); } else P.push(p3(longe, c.perto !== undefined ? 0 : yc)); P.push(p3(CORNEA, yc), p3(LENTE, yl), p3(ret, yl + sai * (ret - LENTE))); L.push(P); } A(L, c.k ?? 1, .5); const b = abs(.82 / (c.foco - LENTE) * (ret - c.foco)); borrao.position.copy(p3(ret + .1, 0)); borrao.scale.set(.02, .035 + b * K, .035 + b * K); o.acende.value = b < .12 ? .8 : .15; };
  return { o, traca };
}

/** A imagem chega à retina de cabeça para baixo. */
const camera: Lugar = v => {
  chao(v, -2.95, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018); olhoEmCorte(v, { em: [EM.x, EM.y, 0], escala: K }).acende.value = .2; const O = castical(v), I = castical(v, true), X = 7.95, h = .95, d = X - xx(LENTE + .4), k = (xx(LENTE + .4) - xx(RETINA)) / d, C = p3(LENTE + .4, 0), A = raios(v, LUZ_A, 3), B = raios(v, LUZ_B, 3); O.position.set(X, EM.y - h / 2, .08); O.scale.setScalar(h); I.position.set(xx(RETINA) + .05, EM.y + h / 2 * k, .1); I.rotation.z = PI; v.ponto('c', () => p3(CORNEA - .3, 1.1)); v.ponto('l', () => p3(LENTE, -1.35)); v.ponto('r', () => p3(RETINA + .2, 1.7));
  return t => { po(t); const u = min(1, fase(t, 7, .85) * 1.5), p = (s: number) => [v3(X, EM.y + s * h / 2, .08), C, v3(xx(RETINA) + .04, EM.y - s * h / 2 * k, .08)]; A([p(1)], u); B([p(-1)], u); const w = trecho(u, .92, 1) * h * k; I.scale.set(.001 + w * .3, .001 + w, .001 + w); };
};
/** O cristalino engorda para ver de perto e relaxa para longe. */
const acomoda: Lugar = v => { chao(v, -2.95, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), E = olho(v), V = castical(v), T = placar(v, ['longe: relaxado', 'perto: mais curvo'], .28, '#ffffff', 9); V.scale.setScalar(.75); let q = 9; v.ponto('l', () => p3(LENTE, 1.2)); v.ponto('m', () => p3(LENTE - .3, -1.9)); v.ponto('v', () => v3(xx(q), EM.y + .12, .08)); return t => { po(t); const u = fase(t, 9, .6), k = trecho(u, .3, .5) - trecho(u, .85, 1); E.o.gordo.value = 1 + .55 * k; q = 13.2 - 4.6 * k; V.position.set(xx(q), EM.y - .62, 0); E.traca(k < .08 ? { foco: RETINA } : { foco: RETINA, perto: q }); T(k > .5 ? 1 : 0, v3(5.4, -2.75, .8)); }; };
const defeito = (tipo: 'miopia' | 'hiper', c: [string, string], T0: [string, string]): Lugar => v => {
  chao(v, -2.95, ...c); const po = poeira(v, 110, '#ffffff', .016), E = olho(v), m = tipo === 'miopia', e = m ? 1.3 : -1.1, VX = 7.0, L = m ? vidro(v, .03, .13, .5, { em: [xx(VX), EM.y, .05] }) : vidro(v, .13, .025, .5, { em: [xx(VX), EM.y, .05] }), T = placar(v, T0, .28, '#ffffff', 11); let fx = RETINA; v.ponto('f', () => p3(m ? fx : RETINA - e + .1, 0)); v.ponto('r', () => p3((m ? RETINA - e : RETINA - e) + .4, m ? 2.1 : 2.0)); v.ponto('l', () => v3(xx(VX), L.position.y + .5, .1));
  return t => { po(t); const u = fase(t, 10, .55), k = trecho(u, .42, .56) - trecho(u, .9, 1), alvo = RETINA - e; fx = mistura(m ? RETINA + .35 : RETINA - 1.2, alvo, k); L.position.y = EM.y + 1.9 * (1 - k); E.traca({ foco: fx, e, ...(k > .9 ? { vx: VX, dv: m ? -.055 : .055 } : {}), ...(m ? {} : { perto: 13.5 }) }); T(k > .5 ? 1 : 0, v3(5.5, -2.75, .8)); };
};
const miopia = defeito('miopia', ['#3a3a5a', '#24243e'], ['sem óculos: borrado', 'com −2 di: nítido']);
const hiper = defeito('hiper', ['#2f4a3a', '#1c3024'], ['sem óculos: borrado', 'com +3 di: nítido']);
/** Óculos de verdade e o quadro de linhas do astigmatismo. */
const oculos: Lugar = v => {
  chao(v, -2.62, '#4a3448', '#2c1f2c'); const po = poeira(v, 110, '#ffe0f4', .018), g = v.grupoVazio({ em: [5.35, 0, .55], gira: [0, -.35, 0] }); criatura(v, 'oculos', 2.75, { pai: g }, { cor: '#d8b45a', lustro: 1.8, contorno: .7, borda: '#fff2c4', relevo: 0 }); encosta(g, -2.6); v.malha(new THREE.CylinderGeometry(.98, .98, .06, 90).rotateX(PI / 2), { cor: '#f6f2e8', contorno: .4, relevo: 0, lustro: .1, luz: .2 }, { em: [6.85, -.95, -.55] }); const n = 12, M = v.muitas(new THREE.PlaneGeometry(1, 1), { cor: '#101820', relevo: 0, contorno: 0, lustro: 0, lado: THREE.DoubleSide }, n * 3, () => {}, { ordem: 5 }), q = new THREE.Object3D(); v.ponto('o', () => v3(5.0, -1.95, .9)); v.ponto('q', () => v3(6.85, -.02, -.5)); v.ponto('h', () => v3(7.6, -.95, -.5));
  return t => { po(t); for (let i = 0; i < n; i++) { const a = i * PI / 6, h = abs(cos(a)); for (let j = -1; j < 2; j++) { q.position.set(6.85 + .56 * cos(a) - j * .035 * h * sin(a), -.95 + .56 * sin(a) + j * .035 * h * cos(a), -.51 + Math.abs(j) * -.004); q.rotation.set(0, 0, a); q.scale.set(.6, j ? .02 * h + .001 : .03, 1); q.updateMatrix(); M.setMatrixAt(i * 3 + j + 1, q.matrix); } } M.instanceMatrix.needsUpdate = true; };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const visao: Mergulho = {
  id: 'summary-fisica-optica-da-visao', materia: 'fisica', orgaos: ['olho-corte', 'vela', 'oculos'], nome: 'A lente que muda de forma',
  atos: [
    { trilho: 'A câmera viva', quando: 'Ao abrir os olhos', onde: 'Da córnea à retina', titulo: ['Tudo chega', 'de cabeça para baixo.'], tom: 'ceu', lugar: camera, dura: 7,
      texto: 'O olho é uma lente convergente de umas 60 di. Dois terços do desvio acontecem na córnea, onde a luz sai do ar; o cristalino faz o ajuste fino. A imagem na retina é real, invertida e bem pequena, como na câmera. Quem desvira é o cérebro. A distância até a retina é fixa, uns 2 cm: o que tem de mudar é o foco.',
      gancho: 'Como o olho muda o foco?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Córnea', em: 'c', d: 4, nota: 'É a lente mais forte do olho, e não muda de forma.' }, { t: 'Cristalino', em: 'l', d: 4, nota: 'Convergente e flexível: ajusta o foco a cada olhar.' }, { t: 'Retina', em: 'r', d: 4, nota: 'A tela. Aqui a imagem precisa cair exatamente.' }] },
    { trilho: 'O ajuste', quando: 'De longe para perto', onde: 'No cristalino', titulo: ['O músculo aperta.', 'A lente engorda.'], tom: 'bancada', lugar: acomoda, dura: 9,
      texto: 'De um objeto distante os raios chegam paralelos, e o cristalino relaxado basta. De um objeto perto, chegam abertos: é preciso convergir mais. O músculo ciliar se contrai, o cristalino engorda e o foco encurta. É a acomodação. O mais perto que se vê nítido é o ponto próximo, uns 25 cm no adulto.',
      gancho: 'E quando o olho é comprido?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Cristalino', em: 'l', d: 4, nota: 'Mais curvo, foco mais curto: mais dioptrias.' }, { t: 'Músculo ciliar', em: 'm', d: 4, nota: 'Contrai para perto. Cansa quem lê por muitas horas.' }, { t: 'Vela', em: 'v', d: 4, nota: 'Aproxime demais e nem o ajuste máximo dá conta.' }],
      previsao: { pergunta: 'O míope enxerga mal o que está…', opcoes: ['longe', 'perto'], certa: 0, porque: 'O foco do que está longe cai antes da retina.' } },
    { trilho: 'A miopia', quando: 'Olhando para longe', onde: 'Num olho comprido', titulo: ['A luz se cruza', 'cedo demais.'], tom: 'noite', lugar: miopia, dura: 10,
      texto: 'No olho míope, comprido demais, os raios de longe se cruzam antes da retina e chegam nela já abertos: um borrão. Falta divergir. A lente divergente abre o feixe antes da córnea e empurra o foco para trás. O grau sai do ponto remoto: quem só vê até 50 cm usa V = −1/0,5 = −2 di.',
      gancho: 'E no olho curto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Foco', em: 'f', d: 4, nota: 'Sem óculos, fica antes da retina; com eles, em cima.' }, { t: 'Retina', em: 'r', d: 4, nota: 'Recuada: o olho é mais longo que o normal.' }, { t: 'Lente divergente', em: 'l', d: 4, nota: 'Grau negativo. Grossa na borda, fina no meio.' }] },
    { trilho: 'A hipermetropia', quando: 'Olhando para perto', onde: 'Num olho curto', titulo: ['A luz chega', 'antes de se juntar.'], tom: 'campo', lugar: hiper, dura: 10,
      texto: 'No olho hipermetrope, curto demais, a retina aparece antes do cruzamento. Para perto, nem o cristalino no máximo resolve. A lente convergente começa o trabalho antes da córnea. Quem só vê nítido a partir de 1 m e quer ler a 25 cm usa V = 1/0,25 − 1/1 = +3 di. A imagem do livro vai para onde ele enxerga.',
      gancho: 'E o que a idade faz?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Retina', em: 'r', d: 4, nota: 'Adiantada: o olho é mais curto que o normal.' }, { t: 'Na retina', em: 'f', d: 4, nota: 'Sem a lente, um borrão. Com ela, um ponto nítido.' }, { t: 'Lente convergente', em: 'l', d: 4, nota: 'Grau positivo. É da mesma família da lupa.' }],
      previsao: { pergunta: 'Que óculos poderia acender um fósforo ao Sol?', opcoes: ['o de um míope', 'o de um hipermetrope'], certa: 1, porque: 'Só a lente convergente junta os raios num foco real.' } },
    { trilho: 'Os outros dois', quando: 'Depois dos 40', onde: 'No espelho do óptico', titulo: ['Uma é da idade.', 'A outra, da forma.'], tom: 'tarde', lugar: oculos, dura: 8,
      texto: 'Na presbiopia, a vista cansada, o cristalino endurece e não engorda mais. O braço fica curto para o jornal, e entra uma lente convergente só para perto. No astigmatismo, a córnea não é redonda: curva mais num sentido que no outro. Umas linhas ficam nítidas, outras borram. Corrige-se com lente cilíndrica.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Óculos', em: 'o', d: 4, nota: 'O multifocal junta dois graus: longe em cima, perto embaixo.' }, { t: 'Linha nítida', em: 'q', d: 4, nota: 'Neste sentido a córnea tem a curva certa.' }, { t: 'Linha borrada', em: 'h', d: 4, nota: 'A 90° da outra, a curva é diferente e o foco erra.' }] },
  ],
  fecho: 'Miopia: foco antes da retina, lente divergente. Hipermetropia: foco depois, lente convergente. O grau é a vergência em dioptrias.',
};
