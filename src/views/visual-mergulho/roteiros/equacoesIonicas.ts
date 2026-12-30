import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { atomo, molecula, MOLECULA, parLivre, seta } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { soltos } from '../pecasLaboratorio';
import { bolhas } from '../pecasEletro';
import { muda } from '../pecasCalor';
import { copo, forma, IONS, mostra, nada, tinta } from '../pecasIonicas';

const { sin, cos, PI, min } = Math, ciclo = (t: number, s: number) => (t % s) / s;

/** HCl chega inteiro, a água tira o H⁺ e sobra Cl⁻. */
const arrhenius: Lugar = v => {
  const po = poeira(v, 130, '#d0f0ff', .02), X = 5.95, Y = -.95, cl = v.malha(bola(.5, 40), atomo('Cl'), { em: [X + .95, Y, 0] }), h = v.malha(bola(.27, 34), atomo('H')), W = v.grupoVazio({ em: [X - 1.0, Y, 0], gira: [0, 0, PI], escala: 1.15 }); v.malha(molecula([['O', 0, 0, 0], ['H', .44, -.28, .1], ['H', -.44, -.28, .1]], [[0, 1], [0, 2]], .95, 30), MOLECULA, { pai: W }); const ou = soltos(v, muda('H2O', 8), { ...MOLECULA, opaco: .5 }, 16, () => v3(v.entre(4, 8.4), v.entre(-3, .9), v.entre(-3, -1.4)), .7, { ordem: 3 }, .1), de = v3(X + .42, Y, 0), ate = v3(X - .52, Y - .22, .05);
  v.ponto('w', () => v3(X - 1.15, Y + .4, .3)); v.ponto('h', () => h.position); v.ponto('c', () => v3(X + 1.05 + .3, Y + .45, .3)); return t => { po(t); ou.passo(t); const u = ciclo(t + 1, 9), k = trecho(u, .25, .5) * (1 - trecho(u, .94, 1)); h.position.copy(de).lerp(ate, k); h.position.y += .15 * sin(PI * k); cl.position.x = X + .95 + .5 * k; };
};

/** NaOH e HCl no mesmo copo: só H⁺ e OH⁻ se encontram. */
const plateia: Lugar = v => {
  const Y = -2.85, X = 5.95, H = 3; chao(v, Y, '#2e4a70', '#10192e'); const po = poeira(v, 120, '#dceaff', .018), C = copo(v, 'bequer', H, .78, [X, Y, 0]), n = 9, na = nada(v, 'Na', 16, () => C.dentro(), .1), cl = nada(v, 'Cl', 16, () => C.dentro(), .12), M = Array.from({ length: n }, () => C.dentro(.2, .85)), D = M.map(() => v.naEsfera(.45)), h = soltos(v, bola(.09, 20), IONS.H, n, i => M[i].clone(), 1, { ordem: 4 }, .02), oh = soltos(v, forma('oh', 10), { ...MOLECULA, luz: .15 }, n, i => M[i].clone(), .3, { ordem: 4 }, .02);
  letreiros(v, [['H⁺ + OH⁻ → H₂O', X, Y + H + .35, 0]], .38, '#ffe08a', {}, 7); v.ponto('a', () => M[0].clone().add(v3(0, .1, .2))); v.ponto('na', () => na.P[2].em.clone()); v.ponto('cl', () => cl.P[5].em.clone());
  return t => { po(t); na.passo(t); cl.passo(t); const k = (i: number) => trecho((ciclo(t, 8) + i / n) % 1, .1, .5), f = (i: number) => { const u = (ciclo(t, 8) + i / n) % 1; return min(1, u * 12) * (1 - trecho(u, .92, 1)); }; h.passo(t, (i, e) => { e.addScaledVector(D[i], 1 - k(i)).add(v3(-.12 * k(i), -.06 * k(i), 0)); return f(i); }); oh.passo(t, (i, e) => { e.addScaledVector(D[i], k(i) - 1); return f(i); }); };
};

/** Ag⁺ e Cl⁻ se juntam e caem como sólido branco. */
const precipita: Lugar = v => {
  const Y = -2.85, X = 5.95, H = 3; chao(v, Y, '#3e4660', '#141826'); const po = poeira(v, 120, '#eef2ff', .018), C = copo(v, 'bequer', H, .76, [X, Y, 0]), na = nada(v, 'Na', 11, () => C.dentro(.4), .09), no = nada(v, 'Ox', 11, () => C.dentro(.4), .1), n = 34, q = Array.from({ length: n }, () => ({ a: C.dentro(.5, .95), b: v3(X + v.entre(-.75, .75), Y + .24, v.entre(-.6, .6)) })), f = soltos(v, new THREE.DodecahedronGeometry(1, 1), { cor: '#f4f6fa', contorno: .5, relevo: .3, grao: 5, lustro: .3, luz: .12 }, n, () => v3(), i => .05 + .02 * (i % 4), { ordem: 4 }, .02);
  v.muitas(new THREE.DodecahedronGeometry(1, 1), { cor: '#f4f6fa', contorno: .4, relevo: .3, grao: 5, lustro: .3, luz: .1 }, 240, (_, o) => { const w = v.entre(0, PI * 2), r = Math.sqrt(v.sorte()) * .86; o.position.set(X + cos(w) * r, Y + .2 + v.entre(0, .3) * (1 - r * .8), sin(w) * r); o.rotation.set(w, w * 3, 0); o.scale.setScalar(v.entre(.05, .1)); }); letreiros(v, [['Ag⁺ + Cl⁻ → AgCl', X, Y + H + .35, 0]], .38, '#ffe08a', {}, 7);
  v.ponto('s', () => v3(X - .3, Y + .4, .8)); v.ponto('f', () => v3(X + .35, Y + 1.25, .7)); v.ponto('e', () => na.P[1].em.clone()); return t => { po(t); na.passo(t); no.passo(t); f.passo(t, (i, e) => { const u = (ciclo(t, 11) + i / n) % 1; e.copy(q[i].a).lerp(q[i].b, u); e.x += .08 * sin(u * 9 + i); return min(1, u * 5); }); };
};

/** NH₃ recebe H⁺ da água: dois pares conjugados na mesma cena. */
const bronsted: Lugar = v => {
  const po = poeira(v, 130, '#e8dcff', .02), X = 5.95, Y = -.7, N = v.grupoVazio({ em: [X - 1.1, Y, 0], gira: [0, 0, -PI / 2], escala: 1.2 }); v.malha(molecula([['N', 0, 0, 0], ['H', .5, -.18, 0], ['H', -.25, -.18, .44], ['H', -.25, -.18, -.44]], [[0, 1], [0, 2], [0, 3]], .95, 30), MOLECULA, { pai: N }); const L = parLivre(v, .85, { pai: N, em: [0, .2, 0] }), W = v.grupoVazio({ em: [X + 1.25, Y, 0], escala: 1.2 }); v.malha(molecula([['O', 0, 0, 0], ['H', .34, -.36, 0]], [[0, 1]], .95, 30), MOLECULA, { pai: W }); const h = v.malha(bola(.28, 34), IONS.H), de = v3(X + .72, Y - .02, .02), ate = v3(X - .42, Y, .02);
  letreiros(v, [['base', X - 1.15, Y - 1.05, .3], ['ácido', X + 1.3, Y - 1.05, .3]], .32, '#ffffff', {}, 4); seta(v, v3(X - .55, Y - 1.62, .2), v3(X + .65, Y - 1.62, .2), .035, '#ffd24a'); seta(v, v3(X + .65, Y - 1.82, .2), v3(X - .55, Y - 1.82, .2), .035, '#8ae4ff'); v.ponto('n', () => v3(X - 1.35, Y + .55, .3)); v.ponto('h', () => h.position); v.ponto('o', () => v3(X + 1.35, Y + .45, .3));
  return t => { po(t); const u = ciclo(t, 10), k = trecho(u, .15, .38) * (1 - trecho(u, .68, .9)); h.position.copy(de).lerp(ate, k); L.scale.setScalar(Math.max(.001, 1 - k)); W.position.x = X + 1.25 + .2 * k; };
};

/** Lewis: o par do nitrogênio entra no lugar vazio do boro. */
const lewis: Lugar = v => {
  const po = poeira(v, 130, '#ffe0f0', .02), X = 5.95, Y = -.9, A = v.grupoVazio({ gira: [0, 0, -PI / 2], escala: 1.15 }), B = v.grupoVazio({ gira: [0, -PI / 2, 0], escala: 1.15 }); v.malha(molecula([['N', 0, 0, 0], ['H', .5, -.18, 0], ['H', -.25, -.18, .44], ['H', -.25, -.18, -.44]], [[0, 1], [0, 2], [0, 3]], .95, 30), MOLECULA, { pai: A }); const L = parLivre(v, 1, { pai: A, em: [0, .2, 0] }); mostra(v, 'bf3', 1.05, { pai: B, gira: [0, .25, 0] }); const vz = v.malha(new THREE.SphereGeometry(.42, 40, 30), { cor: '#8ae4ff', opaco: .14, contorno: 1.6, borda: '#d8f8ff', lustro: 1, relevo: 0 }, { ordem: 9 });
  letreiros(v, [['base de Lewis', X - 1.2, Y - 1.25, .3], ['ácido de Lewis', X + 1.2, Y - 1.25, .3]], .29, '#ffffff', {}, 6); v.ponto('p', () => A.position.clone().add(v3(.75, .15, .3))); v.ponto('v', () => B.position.clone().add(v3(.05, .75, .2))); return t => { po(t); const u = ciclo(t, 9), k = trecho(u, .15, .45) * (1 - trecho(u, .92, 1)); A.position.set(X - 1.35 + .45 * k, Y, 0); B.position.set(X + 1.25 - .45 * k, Y, 0); vz.position.set(B.position.x - .45, Y, 0); vz.scale.setScalar(Math.max(.001, 1 - k)); L.scale.set(1, 1 - .15 * k, 1); };
};

/** Um ovo no vinagre: a casca some em bolhas. */
const ovo: Lugar = v => {
  const Y = -2.85, X = 5.95, H = 3; chao(v, Y, '#5a4a34', '#1e160c'); const po = poeira(v, 120, '#fff0d0', .018); copo(v, 'bequer', H, .8, [X, Y, 0], { ...tinta('#f0e0a8', .2), contorno: .8, borda: '#fffbe8' }); const O = v.grupoVazio({ em: [X, 0, 0], gira: [.1, .4, .25] }); criatura(v, 'ovo', 1.75, { pai: O }, { contorno: .5, borda: '#fff4e0', lustro: .5 }); encosta(O, Y + .2); const b = bolhas(v, 120, '#ffffff', () => { const d = v.naEsfera(1); return v3(X + d.x * .52, Y + .85 + d.y * .62, d.z * .52); }, Y + H * .8, { ordem: 7 }, .045); v.muitas(bola(1, 12), { cor: '#ffffff', opaco: .45, contorno: 1.3, borda: '#ffffff', lustro: 1.6, relevo: 0 }, 130, (_, o) => { const d = v.naEsfera(1); o.position.set(X + d.x * .53, Y + .85 + d.y * .64, d.z * .53); o.scale.setScalar(v.entre(.02, .045)); }, { ordem: 7 });
  letreiros(v, [['CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂', X - .35, Y + H + .35, 0]], .27, '#ffe08a', {}, 12); v.ponto('o', () => v3(X - .1, Y + 1.1, .6)); v.ponto('b', () => v3(X + .4, Y + 1.95, .6)); v.ponto('v', () => v3(X - .75, Y + 1.7, .5)); return t => { po(t); b(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const equacoesIonicas: Mergulho = {
  id: 'summary-quimica-equacoes-ionicas-e-outras-teorias-para-acidos-e-bases', materia: 'quimica', orgaos: ['vidraria', 'ovo'], nome: 'Quem dá, quem recebe',
  atos: [
    { trilho: 'Arrhenius', quando: 'Ao cair na água', onde: 'Entre HCl e H₂O', titulo: ['O ácido solta H⁺.', 'A água o recolhe.'], tom: 'agua', lugar: arrhenius, dura: 9,
      texto: 'Para Arrhenius, ácido é o que libera H⁺ em água, e base é o que libera OH⁻. O HCl entrega seu hidrogênio a uma molécula de água: surgem H₃O⁺ e Cl⁻. Escrever H⁺ é um atalho, porque ele nunca fica sozinho na água.',
      gancho: 'E quando ácido e base se encontram?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Água', em: 'w', d: 4, nota: 'Recebe o H⁺ e vira H₃O⁺, chamado íon hidrônio.' }, { t: 'H⁺', em: 'h', d: 4, nota: 'Passa sem elétron: o par da ligação ficou com o cloro.' }, { t: 'Cloro', em: 'c', d: 4, nota: 'Fica com os dois elétrons da ligação e vira Cl⁻.' }] },
    { trilho: 'A plateia', quando: 'Juntando HCl e NaOH', onde: 'No mesmo copo', titulo: ['Dois reagem.', 'Dois só assistem.'], tom: 'nucleo', lugar: plateia, dura: 8,
      texto: 'Na água estão H⁺, Cl⁻, Na⁺ e OH⁻ separados. H⁺ e OH⁻ se juntam e formam água. Na⁺ e Cl⁻ estavam soltos e continuam soltos: são os íons espectadores. Tirando os dois da conta, sobra a equação iônica simplificada: H⁺ + OH⁻ → H₂O.',
      gancho: 'E se o encontro formar um sólido?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Formando água', em: 'a', d: 4, nota: 'É a mesma reação para todo ácido forte com base forte.' }, { t: 'Na⁺', em: 'na', d: 4, nota: 'Espectador: aparece igual dos dois lados da equação.' }, { t: 'Cl⁻', em: 'cl', d: 4, nota: 'Também espectador. Continua dissolvido no fim.' }],
      previsao: { pergunta: 'Em KOH com HNO₃, quem é espectador?', opcoes: ['H⁺ e OH⁻', 'K⁺ e NO₃⁻'], certa: 1, porque: 'Eles não mudam. A equação simplificada é a mesma: H⁺ + OH⁻ → H₂O.' } },
    { trilho: 'O sólido', quando: 'Misturando dois sais', onde: 'Num béquer', titulo: ['Dois líquidos claros.', 'Uma nuvem branca.'], tom: 'bancada', lugar: precipita, dura: 11,
      texto: 'AgNO₃ e NaCl estavam dissolvidos e transparentes. Ao se misturarem, Ag⁺ e Cl⁻ formam AgCl, que quase não se dissolve e desce branco. Na equação iônica, só se separa em íons o que está dissolvido e é forte: o sólido fica escrito inteiro.',
      gancho: 'Toda base tem OH⁻ na fórmula?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Precipitado', em: 's', d: 4, nota: 'AgCl sólido: na equação, escreve-se AgCl(s).' }, { t: 'Flocos', em: 'f', d: 4, nota: 'Milhões de Ag⁺ e Cl⁻ que se atraíram e se juntaram.' }, { t: 'Espectadores', em: 'e', d: 4, nota: 'Na⁺ em roxo e NO₃⁻ em laranja seguem na água.' }] },
    { trilho: 'Brønsted', quando: 'Com a amônia', onde: 'Entre NH₃ e H₂O', titulo: ['Sem OH⁻ na fórmula,', 'e mesmo assim base.'], tom: 'nervo', lugar: bronsted, dura: 10,
      texto: 'Para Brønsted e Lowry, ácido doa H⁺ e base recebe. A amônia recebe um H⁺ da água e vira NH₄⁺; a água vira OH⁻. Na volta, os papéis se invertem. NH₃ e NH₄⁺ formam um par conjugado, assim como H₂O e OH⁻: só um H⁺ separa os dois.',
      gancho: 'E se nem houver H⁺ na história?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Amônia', em: 'n', d: 4, nota: 'Base. Com um H⁺ a mais, é NH₄⁺, seu ácido conjugado.' }, { t: 'H⁺ em trânsito', em: 'h', d: 4, nota: 'Vai e volta, porque a amônia é uma base fraca.' }, { t: 'Água', em: 'o', d: 4, nota: 'Aqui é o ácido. Com o HCl, tinha sido a base.' }],
      previsao: { pergunta: 'Quanto mais forte o ácido, sua base conjugada é…', opcoes: ['mais fraca', 'mais forte'], certa: 0, porque: 'Quem doa H⁺ com facilidade deixa uma base que quase não o quer de volta.' } },
    { trilho: 'Lewis', quando: 'Sem nenhum H⁺', onde: 'Entre NH₃ e BF₃', titulo: ['Um tem par sobrando.', 'O outro, um lugar vazio.'], tom: 'linfa', lugar: lewis, dura: 9,
      texto: 'Lewis olhou para os elétrons. Base é quem oferece um par, e ácido é quem o aceita. O boro do BF₃ tem só seis elétrons na camada de valência. A amônia oferece seu par livre, e os dois se ligam. Nenhum H⁺ passou, e ainda assim é uma reação ácido-base.',
      gancho: 'Dá para ver uma dessas em casa?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Par de elétrons', em: 'p', d: 4, nota: 'Os dois elétrons da ligação nova vêm do nitrogênio.' }, { t: 'Boro', em: 'v', d: 4, nota: 'Com seis elétrons, ainda cabe um par na camada.' }] },
    { trilho: 'O ovo', quando: 'Algumas horas depois', onde: 'Num copo de vinagre', titulo: ['A casca vai embora', 'em bolhas.'], tom: 'torax', lugar: ovo, dura: 12,
      texto: 'A casca é carbonato de cálcio. O ácido do vinagre a ataca e forma íon cálcio, água e CO₂, que sobe em bolhas. Na equação simplificada com H⁺, o carbonato fica inteiro, por ser sólido. Com o ácido acético, que é fraco, ele também seria escrito inteiro.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Casca', em: 'o', d: 4, nota: 'CaCO₃. Costuma sumir em um ou dois dias no vinagre.' }, { t: 'CO₂', em: 'b', d: 4, nota: 'Vem do carbonato, quando ele recebe dois H⁺.' }, { t: 'Vinagre', em: 'v', d: 4, nota: 'Solução diluída de ácido acético em água.' }] },
  ],
  fecho: 'Arrhenius olha a água, Brønsted olha o H⁺ e Lewis olha o par de elétrons.',
};
