import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { seta, termometro } from '../pecasQuimica';
import { letreiros } from '../pecasMedida';
import { enche, raioDe, soltos, vidraria } from '../pecasLaboratorio';
import { calor, gelos, labareda, morro, nivel, perfil, poe } from '../pecasCalor';

const { sin, cos, PI, sqrt } = Math, ciclo = (t: number, s: number) => (t % s) / s;

const fogueira: Lugar = v => {
  const Y = -2.85, X = 5.9; chao(v, Y, '#2a2018', '#0c0806'); const po = poeira(v, 130, '#ffb060', .022), G = v.grupoVazio({ em: [X, 0, -.2], gira: [0, .5, 0] }); criatura(v, 'brasas', 6.4, { pai: G }, { contorno: .25, lustro: .3, luz: .05 }); encosta(G, Y - .1);
  const F = [labareda(v, .62, 2.7, { em: [X, Y + .2, -.2] }), labareda(v, .42, 1.9, { em: [X - .62, Y + .2, .15] }), labareda(v, .4, 1.7, { em: [X + .6, Y + .2, .2] })], q = calor(v, 14, 1.5, 3.1, Y + .75, [X, 0, 0], '#ffb04a', true), fa = soltos(v, bola(1, 10), { cor: '#ffb04a', luz: 1, soma: true, contorno: 0, relevo: 0 }, 46, () => v3(X + v.entre(-.6, .6), Y + .4, v.entre(-.5, .5)), () => v.entre(.012, .03), {}, .1), f = Array.from({ length: 46 }, () => v.sorte());
  v.ponto('f', () => v3(X, Y + 2.1, .3)); v.ponto('b', () => v3(X - .9, Y + .3, 1.3)); v.ponto('c', () => v3(X + 1.9, Y + .85, .5)); return t => { po(t); q(t); F.forEach((g, i) => g.scale.set(1, 1 + .09 * sin(t * 5 + i * 2), 1)); fa.passo(t, (i, e) => { const u = (f[i] + t * .16) % 1; e.y += u * 4.2; e.x += sin(u * 7 + i) * .35 * u; return (1 - u) * Math.min(1, u * 8); }); };
};

const degelo: Lugar = v => {
  const Y = -2.6, X = 5.9; chao(v, Y, '#2f6488', '#143048'); const po = poeira(v, 120, '#dff4ff', .018), G = gelos(v, 3.4, { em: [X, 0, 0], gira: [0, .4, 0] }); encosta(G, Y - .06);
  v.malha(bola(1, 60), { cor: '#4a9ac0', opaco: .5, contorno: .35, borda: '#c8ecff', lustro: 1.6, relevo: 0 }, { em: [X, Y, .1], escala: [2.3, .06, 1.7], ordem: 6 }); const q = calor(v, 14, 1.7, 3.3, Y + .8, [X, 0, 0], '#ff8a4a', false), g = soltos(v, bola(1, 16), { cor: '#cdeeff', opaco: .7, contorno: 1.2, borda: '#ffffff', lustro: 2, relevo: 0 }, 12, i => v3(X + cos(i * 2.4) * 1.05, Y + 1.1, sin(i * 2.4) * .8), () => .045, { ordem: 8 }, 0), f = Array.from({ length: 12 }, () => v.sorte());
  v.ponto('g', () => v3(X, Y + 1.5, .7)); v.ponto('a', () => v3(X - 1.2, Y + .08, 1.2)); v.ponto('c', () => v3(X + 2.1, Y + .9, .4)); return t => { po(t); q(t); g.passo(t, (i, e) => { const u = (f[i] + t * .3) % 1; e.y = Y + .05 + (e.y - Y) * (1 - u * u); return Math.min(1, u * 6); }); };
};

/** Soda em água: o termômetro sobe enquanto o sistema perde energia. */
const soda: Lugar = v => {
  const Y = -2.9, X = 5.6, H = 2.7; chao(v, Y, '#3a4a6c', '#141c30'); const po = poeira(v, 120, '#dfe8ff', .018); vidraria(v, 'bequer', H, { em: [X, Y, 0] }); enche(v, 'bequer', H, H * .62, { cor: '#8ac8f0', opaco: .24, contorno: .9, borda: '#f0fbff', lustro: 1.6, relevo: 0 }, { em: [X, Y, 0] }); const T = termometro(v, 2.5, { em: [X + .45, Y + .62, .05], gira: [0, 0, -.1] }), R = raioDe('bequer', H, H * .3) * .8, disco = () => { const w = v.entre(0, PI * 2), r = R * sqrt(v.sorte()); return v3(X + cos(w) * r, Y + v.entre(.35, 1.5), sin(w) * r); };
  const na = soltos(v, bola(.085, 20), { cor: '#a86aff', luz: .25, contorno: .8, borda: '#ffffff', relevo: 0 }, 22, disco, 1, { ordem: 4 }, .08), oh = soltos(v, bola(.095, 20), { cor: '#ff5a4a', luz: .25, contorno: .8, borda: '#ffffff', relevo: 0 }, 22, disco, 1, { ordem: 4 }, .08), gr = soltos(v, bola(1, 24), { cor: '#f4f6fa', contorno: .5, relevo: .05, lustro: .6 }, 9, i => v3(X - .35 + (i % 3) * .14, Y + 1.7, (i % 2) * .2), () => .11, {}, 0), f = Array.from({ length: 9 }, (_, i) => i / 9), q = calor(v, 12, 1.25, 2.4, Y + .9, [X, 0, 0], '#ffa04a', true);
  letreiros(v, [['ambiente', X + 2.15, Y + 2.35, 0]], .3, '#ffd8b0', {}, 5); v.ponto('s', () => v3(X - .5, Y + .8, .8)); v.ponto('t', () => T.G.position.clone().add(v3(.2, 1.9, .1))); v.ponto('c', () => v3(X + 1.8, Y + 1, .4));
  return t => { po(t); na.passo(t); oh.passo(t); q(t); T.marca(.3 + .45 * trecho(ciclo(t, 14), .05, .8)); gr.passo(t, (i, e) => { const u = (f[i] + t * .1) % 1; e.y = Y + 3.1 - u * 2.75; return u < .55 ? Math.min(1, u * 10) : Math.max(.001, 1 - (u - .55) * 2.4); }); };
};

/** O morro da combustão do metano, com a queda de 890 kJ. */
const queda: Lugar = v => {
  const Y = -2.9, po = poeira(v, 130, '#ffe0b8', .02), f = perfil(1.75, 3.1, .5), M = morro(v, f, 4.0, 8.0, Y, .9, { cor: '#c8542a', mancha: '#5a1a10', manchas: .5, borda: '#ffd0a0' }), A = v.grupoVazio(), B = v.grupoVazio(); poe(v, 'CH4', .5, { pai: A, em: [-.22, .1, 0] }); poe(v, 'O2', .42, { pai: A, em: [.34, .16, .1] }); poe(v, 'O2', .42, { pai: A, em: [.1, .5, -.1] }); poe(v, 'CO2', .5, { pai: B, em: [0, .02, 0] }); poe(v, 'H2O', .46, { pai: B, em: [-.24, .44, 0] }); poe(v, 'H2O', .46, { pai: B, em: [.32, .42, 0] });
  const x = 8.35, a = Y + 1.75, b = Y + .5; v.malha(new THREE.BoxGeometry(1.5, .02, .02), { cor: '#ffffff', luz: .7, contorno: 0, relevo: 0 }, { em: [7.85, a, .1] }); seta(v, v3(x, a, .1), v3(x, b + .05, .1), .05, '#ffd24a'); letreiros(v, [['−890 kJ', 8.3, a + .3, .1]], .32, '#ffe08a', {}, 5); v.ponto('r', () => v3(4.25, a + .02, .45)); v.ponto('p', () => v3(7.6, b + .02, .45)); v.ponto('d', () => v3(x, a - .55, .15)); v.ponto('m', () => v3(6, Y + 3.12, .2));
  return t => { po(t); const u = .07 + .85 * suave(ciclo(t + 1.5, 9) * 1.25), e = M.em(u, .32); A.position.copy(e); B.position.copy(e); const w = suave((u - .47) * 16); A.scale.setScalar(Math.max(.001, 1 - w)); B.scale.setScalar(Math.max(.001, w)); A.rotation.y = B.rotation.y = .3 * sin(t); };
};

/** Lei de Hess: do carbono ao CO₂ de uma vez ou passando pelo CO. */
const hess: Lugar = v => {
  const po = poeira(v, 130, '#d8e8ff', .02), y0 = .4, k = .0083, y = (h: number) => y0 + h * k, X = 5.95; nivel(v, X, y(0), 4.1, '#e8b04a'); nivel(v, X + 1.15, y(-110), 1.8, '#5aa8f0'); nivel(v, X, y(-394), 4.1, '#e0503a');
  poe(v, 'C', .62, { em: [X - .55, y(0) + .27, 0] }); poe(v, 'O2', .5, { em: [X + .2, y(0) + .24, 0] }); poe(v, 'CO', .5, { em: [X + .95, y(-110) + .24, 0] }); poe(v, 'O2', .3, { em: [X + 1.6, y(-110) + .18, 0] }); poe(v, 'CO2', .55, { em: [X, y(-394) + .26, 0] });
  seta(v, v3(X - 1.3, y(0) - .08, .1), v3(X - 1.3, y(-394) + .1, .1), .06, '#ffd24a'); seta(v, v3(X + .5, y(0) - .08, .2), v3(X + .5, y(-110) + .1, .2), .05, '#8ae4ff'); seta(v, v3(X + 1.2, y(-110) - .08, .2), v3(X + 1.2, y(-394) + .1, .2), .05, '#8ae4ff');
  letreiros(v, [['−394', X - 1.85, y(-200), .1], ['−110', X + .02, y(-62), .2], ['−284', X + 1.75, y(-260), .2]], .3, '#ffffff', {}, 4); const b = [0, 1].map(i => v.malha(bola(.1, 26), { cor: i ? '#8ae4ff' : '#ffd24a', luz: .9, contorno: .5, relevo: 0 }));
  v.ponto('i', () => v3(X - 1.6, y(0) + .06, .35)); v.ponto('co', () => v3(X + 1.95, y(-110) + .06, .35)); v.ponto('f', () => v3(X + 1.5, y(-394) + .06, .35)); return t => { po(t); const u = suave(ciclo(t, 6) * 1.2); b[0].position.set(X - 1.3, y(-394 * u) + .1, .3); const p = u < .5 ? u * 2 : u * 2 - 1; b[1].position.set(u < .5 ? X + .5 : X + 1.2, u < .5 ? y(-110 * p) + .1 : y(-110 - 284 * p) + .1, .35); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const termoquimicaI: Mergulho = {
  id: 'summary-quimica-termoquimica-i', materia: 'quimica', orgaos: ['brasas', 'gelos', 'vidraria', 'termometro'], nome: 'Para onde vai o calor',
  atos: [
    { trilho: 'Fogueira', quando: 'Com a lenha acesa', onde: 'Num acampamento', titulo: ['O calor sai', 'e chega até você.'], tom: 'tempestade', lugar: fogueira, dura: 12,
      texto: 'Na queima, os produtos guardam menos energia que a lenha e o oxigênio. A diferença sai como calor e luz, e quem está em volta se aquece. É uma reação exotérmica. O sistema perdeu energia, e por isso ΔH é negativo.',
      gancho: 'E quando a reação puxa calor?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Calor que sai', em: 'c', d: 4, nota: 'Vai do sistema para o ambiente. Por isso, ΔH < 0.' }, { t: 'Chama', em: 'f', d: 4, nota: 'Gases quentes da queima, que emitem luz enquanto a reação ocorre.' }, { t: 'Brasa', em: 'b', d: 4, nota: 'Carbono que ainda reage com o oxigênio do ar.' }] },
    { trilho: 'Gelo', quando: 'Fora do congelador', onde: 'Em cima da bancada', titulo: ['Derreter é', 'receber calor.'], tom: 'agua', lugar: degelo, dura: 12,
      texto: 'Aqui as setas se invertem: o gelo tira calor do ar e da mesa para se soltar em água líquida. O processo é endotérmico, com ΔH positivo. A mão que segura o gelo sente frio porque é ela que está perdendo energia.',
      gancho: 'Como saber quem perde e quem ganha?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Calor que entra', em: 'c', d: 4, nota: 'Vai do ambiente para o sistema. Por isso, ΔH > 0.' }, { t: 'Gelo', em: 'g', d: 4, nota: 'É o sistema: aquilo que decidimos observar.' }, { t: 'Água líquida', em: 'a', d: 4, nota: 'Guarda mais energia que o gelo na mesma temperatura.' }],
      previsao: { pergunta: 'Segurar gelo dá frio porque…', opcoes: ['o gelo manda frio para a mão', 'a mão perde calor para o gelo'], certa: 1, porque: 'Frio não se transfere. O que passa é calor, da mão para o gelo.' } },
    { trilho: 'Sistema', quando: 'Jogando soda na água', onde: 'Num béquer', titulo: ['Esquentou por fora:', 'perdeu por dentro.'], tom: 'bancada', lugar: soda, dura: 14,
      texto: 'O hidróxido de sódio se dissolve e o termômetro sobe. O sistema é a soda com a água que a separa em íons. O resto, com o vidro, o ar e a sua mão, é o ambiente. Se o ambiente esquentou, a energia veio do sistema: a dissolução é exotérmica.',
      gancho: 'Dá para desenhar essa queda?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Íons na água', em: 's', d: 4, nota: 'Na⁺ em roxo e OH⁻ em vermelho, cercados por água.' }, { t: 'Termômetro', em: 't', d: 4, nota: 'Mede a temperatura, que sobe com o calor liberado.' }, { t: 'Calor para fora', em: 'c', d: 4, nota: 'Temperatura subindo ao redor indica ΔH negativo.' }] },
    { trilho: 'O gráfico', quando: 'Do reagente ao produto', onde: 'No caminho da energia', titulo: ['O que conta', 'é onde começa e termina.'], tom: 'sangue', lugar: queda, dura: 9,
      texto: 'O metano e o oxigênio partem de um patamar alto. Passam por um pico e caem num patamar mais baixo, como gás carbônico e água. A diferença entre os dois patamares é ΔH: 890 kJ liberados por mol de metano. O sinal negativo diz que desceu.',
      gancho: 'E se houver mais de um caminho?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Reagentes', em: 'r', d: 4, nota: 'CH₄ e 2 O₂, com mais energia guardada nas moléculas.' }, { t: 'Pico', em: 'm', d: 4, nota: 'A energia de ativação: o empurrão para começar.' }, { t: 'Produtos', em: 'p', d: 4, nota: 'CO₂ e 2 H₂O, com menos energia guardada nelas.' }, { t: 'ΔH', em: 'd', d: 4, nota: 'H dos produtos menos H dos reagentes. O pico não entra.' }],
      previsao: { pergunta: 'Se os produtos ficassem acima dos reagentes, ΔH seria…', opcoes: ['positivo', 'negativo'], certa: 0, porque: 'Terminar mais alto é ganhar energia: a reação seria endotérmica.' } },
    { trilho: 'Hess', quando: 'Por dois caminhos', onde: 'Do carbono ao CO₂', titulo: ['De uma vez ou em etapas:', 'a soma é a mesma.'], tom: 'nucleo', lugar: hess, dura: 12,
      texto: 'Queimar o carbono direto a CO₂ libera 394 kJ por mol. Passando antes por CO, são 110 kJ e depois 284 kJ: 394 de novo. É a lei de Hess. Assim se calcula um ΔH difícil de medir. Ao inverter uma equação, troque o sinal.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Carbono e oxigênio', em: 'i', d: 4, nota: 'O mesmo ponto de partida para os dois caminhos.' }, { t: 'Monóxido', em: 'co', d: 4, nota: 'A parada no meio. Medir só essa etapa é difícil.' }, { t: 'Gás carbônico', em: 'f', d: 4, nota: 'O mesmo ponto de chegada: −110 + (−284) = −394 kJ.' }] },
  ],
  fecho: 'ΔH negativo libera calor, positivo absorve. E só o começo e o fim decidem o valor.',
};
