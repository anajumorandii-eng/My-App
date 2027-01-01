import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota, tracos } from '../pecasOtica';
import { corda, frentes, ONDA_A, ONDA_B, ONDA_C, objeto } from '../pecasOnda';

const { PI, sin, cos, asin, max } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), Y = -1.45;

const parada: Lugar = v => {
  chao(v, -2.55, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), X = 5.95; objeto(v, 'ambulancia', 1.15, [X, -2.5, 0], 0); [4.1, 7.8].forEach((x, i) => objeto(v, 'orelha', .8, [x, -2.5, .1], i ? -.7 : .7)); const F = frentes(v, 4.7, 3.1, [X, Y, -.35], ONDA_A, 6), m = [cota(v, ['λ'], '#ffffff', .24, 2), cota(v, ['λ'], '#ffffff', .24, 2)]; v.ponto('a', () => v3(X, -1.9, 0)); v.ponto('e', () => v3(4.1, -1.75, .1)); v.ponto('d', () => v3(7.8, -1.75, .1));
  return t => { po(t); const l = .46, s = (t * .7) % l; F.forEach((f, i) => { const r = s + i * l; f.set(0, -.2, r, .85 * (1 - r / 2.8)); }); const r = s + l * 2; m.forEach((c, i) => { const a = i ? X + r : X - r - l; c(a, a + l, -.25); }); };
};
const correndo: Lugar = v => {
  chao(v, -2.55, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), g = objeto(v, 'ambulancia', 1.15, [0, -2.5, 0], 0), F = frentes(v, 4.7, 3.1, [5.95, Y, -.35], ONDA_A, 9), c = .8, vs = .36, P = .5; let x = 5; objeto(v, 'orelha', .8, [3.95, -2.5, .1], .7); objeto(v, 'orelha', .8, [8.0, -2.5, .1], -.7); v.ponto('t', () => v3(x - .95, -1.05, 0)); v.ponto('f', () => v3(x + .75, -1.15, 0)); v.ponto('a', () => v3(x, -1.9, 0));
  return t => { po(t); const T = 6.4, s = fase(t, T, .5) * T; x = 4.7 + vs * s; g.position.x = x; F.forEach((f, i) => { const k = Math.floor(s / P) - i, tk = k * P, r = c * (s - tk); f.set(4.7 + vs * tk - 5.95, -.2, max(0, r), k < -3 ? 0 : .85 * max(0, 1 - r / 3.3)); }); };
};
const conta: Lugar = v => {
  chao(v, -2.75, '#4c4038', '#30261f'); const po = poeira(v, 70, '#ffe8c8', .016), X = 5.95; objeto(v, 'ambulancia', 1.2, [X, -2.7, 0], 0); const y = -1.0, A = corda(v, 3.7, X - .25, { cor: '#ff8a7a', r: .032, n: 220 }), B = corda(v, X + .25, 8.2, { cor: ONDA_B, r: .032, n: 220 }), l1 = .55, l2 = .45, T = [placar(v, ['545 Hz'], .32, '#ff8a7a', 5), placar(v, ['667 Hz'], .32, ONDA_B, 5), placar(v, ['sirene: 600 Hz'], .24, '#ffffff', 9)], m = [cota(v, ['62 cm'], '#ffffff', .2, 5), cota(v, ['51 cm'], '#ffffff', .2, 5)]; v.ponto('t', () => v3(4.3, y + .28, 0)); v.ponto('f', () => v3(7.4, y + .28, 0)); v.ponto('a', () => v3(X, -2.0, 0));
  return t => { po(t); const w = 4; A(x => y + .2 * sin(2 * PI * (X - x) / l1 - w * t)); B(x => y + .2 * sin(2 * PI * (x - X) / l2 - w * t)); m[0](4.3, 4.3 + l1, y - .42); m[1](7.0, 7.0 + l2, y - .42); T[0](0, v3(4.35, -1.95, .2)); T[1](0, v3(7.45, -1.95, .2)); T[2](0, v3(X, -2.98, .6)); };
};
const barreira: Lugar = v => {
  const po = poeira(v, 120, '#ffffff', .016), g = v.grupoVazio(); criatura(v, 'aviao', 1.35, { pai: g, gira: [0, PI, 0] }, { relevo: .02, contorno: .4, lustro: .9 }); encosta(g, -1.5); const gy = g.position.y, c = .5, P = .42, F = frentes(v, 4.7, 3.4, [5.95, -1.3, -.2], ONDA_A, 9), K = tracos(v, ONDA_C, 120, .014), T = placar(v, ['mais lento que o som', 'na velocidade do som', 'mais rápido: estrondo'], .28, '#ffffff', 12); let x = 7; v.ponto('a', () => v3(x - .5, -1.0, 0)); v.ponto('c', () => v3(x - 1.5, -1.3 + .55, 0));
  const S = [.55, 1, 1.9]; return t => { po(t); const u = fase(t, 15, .4) * 3, i = Math.min(2, Math.floor(u)), M = S[i], s = (u - i) * 5, vs = M * c, x0 = i === 2 ? 3.6 : i ? 4.4 : 5.2; x = x0 + vs * s; g.position.set(x - .6, gy, 0); g.visible = x < 8.6; F.forEach((f, j) => { const k = Math.floor(s / P) - j, tk = k * P, r = c * (s - tk), q = x0 + vs * tk; f.set(q - 5.95, 0, max(0, r), q < 3.0 ? 0 : .8 * max(0, 1 - r / 2.1)); }); const a = asin(1 / M), L = 2.4; K(i === 2 ? [1, -1].map(z => [v3(x, -1.3, -.15), v3(x - L * cos(a), -1.3 + z * L * sin(a), -.15)] as const) : []); T(i, v3(5.95, -2.95, .3)); };
};
const estrela: Lugar = v => {
  const po = poeira(v, 190, '#ffffff', .014), d = { value: 0 }, ate = { value: 9 }, S = criatura(v, 'sol', 1.5, {}, { luz: 1, contorno: .9, borda: '#fff0b8', relevo: 0 }), C = corda(v, 3.7, 8.2, { cor: '#ffe27a', r: .032, n: 300, luz: 1.1, contorno: 0, uniforms: { puxa: d, ate }, cabeca: 'uniform float puxa; uniform float ate;', pinta: 'if (vP.x > ate) discard; cor = mix(vec3(1., .9, .4), vec3(1., .35, .25), puxa); aceso = .9;' }); v.malha(new THREE.PlaneGeometry(4.2, .62), { cor: '#ffffff', luz: .8, relevo: 0, contorno: 0, lustro: 0, uniforms: { puxa: d }, cabeca: 'uniform float puxa; vec3 arco(float h) { return clamp(abs(mod(h * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.); }', pinta: 'float s = (vP.x + 2.1) / 4.2; cor = arco(.76 - .76 * s) * (.55 + .45 * smoothstep(0., .1, s) * smoothstep(1., .9, s)); float risco = 1.; for (int i = 0; i < 4; i++) { float p = .1 + .05 * float(i * i) + .07 * float(i) + puxa * .16; risco *= 1. - .92 * exp(-pow((s - p) * 130., 2.)); } cor *= risco; aceso = .75 * risco;' }, { em: [5.95, -2.3, 0] }); let x = 5; v.ponto('s', () => v3(x, -.35, 0)); v.ponto('r', () => v3(3.85 + 4.2 * (.22 + .16 * d.value), -2.02, 0)); const T = placar(v, ['estrela parada', 'estrela se afastando'], .26, '#ffffff', 12);
  return t => { po(t); const u = fase(t, 11, .6), k = trecho(u, .3, .5) - trecho(u, .94, 1); d.value = k; x = 5.3 + 2.1 * k; ate.value = x; S.position.set(x, -.85, -.1); S.rotation.y = t * .1; C(y => y < x - .35 ? -.95 + .12 * sin(2 * PI * (x - y) / (.3 + .2 * k) - 3 * t) * Math.min(1, (x - .35 - y) * 5) : -.95); T(k > .5 ? 1 : 0, v3(5.95, -2.9, .2)); };
};

export const doppler: Mergulho = {
  id: 'summary-fisica-efeito-doppler-descricao-e-estudo-quantitativo', materia: 'fisica', orgaos: ['ambulancia', 'orelha', 'aviao', 'sol'], nome: 'A sirene que passa',
  atos: [
    { trilho: 'Parada', quando: 'Com a ambulância parada', onde: 'No meio da rua', titulo: ['A mesma nota', 'para os dois lados.'], tom: 'ceu', lugar: parada, dura: 7, planos: plano, retrato: .5,
      texto: 'A sirene solta uma frente de onda por vez, sempre do mesmo ponto. Os círculos têm o mesmo centro e a mesma distância entre si: λ é igual na frente e atrás. Os dois ouvidos recebem as frentes no mesmo ritmo em que elas saem. Sem movimento entre fonte e ouvinte, não há efeito Doppler.',
      gancho: 'E quando ela arranca?', rotulos: [{ t: 'Sirene', em: 'a', d: 4, nota: 'Toca a 600 Hz e nunca vai mudar essa nota.' }, { t: 'Ouvido de trás', em: 'e', d: 4, nota: 'Ouve 600 Hz, mais fraco se estiver mais longe.' }, { t: 'Ouvido da frente', em: 'd', d: 4, nota: 'Recebe exatamente o mesmo número de frentes.' }],
      previsao: { pergunta: 'A ambulância vem na sua direção, em velocidade constante. A nota…', opcoes: ['fica cada vez mais aguda', 'é mais aguda e constante'], certa: 1, porque: 'A velocidade não muda, então o desvio também não. O que cresce é o volume.' } },
    { trilho: 'Em movimento', quando: 'Ao passar por você', onde: 'Na mesma rua', titulo: ['Apertado na frente.', 'Folgado atrás.'], tom: 'noite', lugar: correndo, dura: 6.4, planos: plano, retrato: .5,
      texto: 'Cada frente continua a crescer em volta do ponto onde nasceu. Mas a ambulância já andou, e a próxima sai mais adiante. Na frente elas se amontoam: λ menor, som agudo. Atrás se espalham: λ maior, som grave. A sirene não mudou, nem a velocidade do som. Mudou o ritmo com que as frentes chegam a cada um.',
      gancho: 'Dá para calcular?', rotulos: [{ t: 'Sirene', em: 'a', d: 4, nota: 'Persegue as próprias ondas e as comprime.' }, { t: 'Atrás', em: 't', d: 4, nota: 'Menos frentes por segundo: o som fica grave.' }, { t: 'Na frente', em: 'f', d: 4, nota: 'Mais frentes por segundo: o som fica agudo.' }] },
    { trilho: 'A conta', quando: 'A 34 metros por segundo', onde: 'Na frente e atrás', titulo: ['Pense antes:', 'sobe ou desce?'], tom: 'bancada', lugar: conta, dura: 7, planos: plano, retrato: .5,
      texto: 'f′ = f·(v ± vₒ)/(v ∓ vₛ). Em cima vai o ouvinte; embaixo, a fonte. Sirene de 600 Hz a 34 m/s, com o som a 340. Chegando: 600 × 340/306 = 667 Hz. Indo embora: 600 × 340/374 = 545 Hz. Se quem corre é o ouvinte, ao encontro dela: 600 × 374/340 = 660. Não decore sinais: aproximar sempre aumenta.',
      gancho: 'E se a fonte alcançar o som?', rotulos: [{ t: 'Atrás', em: 't', d: 4, nota: 'Denominador maior: 340 + 34, e a nota desce.' }, { t: 'Na frente', em: 'f', d: 4, nota: 'Denominador menor: 340 − 34, e a nota sobe.' }, { t: 'A 122 km/h', em: 'a', d: 4, nota: 'Um décimo da velocidade do som, para facilitar.' }] },
    { trilho: 'O estrondo', quando: 'Mais depressa que o som', onde: 'Lá no alto', titulo: ['Ele chega antes', 'do próprio barulho.'], tom: 'tarde', lugar: barreira, dura: 15, planos: plano, retrato: .5,
      texto: 'Abaixo da velocidade do som, as frentes se apertam na proa. Na velocidade do som, elas se empilham no nariz. Acima, o avião sai da própria onda, e as frentes formam um cone. Quando ele passa por você, tudo chega de uma vez: é o estrondo. Não acontece só ao cruzar a barreira; o cone segue o avião o tempo todo.',
      gancho: 'E a luz, também muda?', rotulos: [{ t: 'Avião', em: 'a', d: 4, nota: 'Quem está à frente dele ainda não ouve nada.' }, { t: 'Frentes', em: 'c', d: 4, nota: 'Somadas na borda do cone, viram um salto de pressão.' }] },
    { trilho: 'A estrela', quando: 'Ao se afastar de nós', onde: 'No espectro dela', titulo: ['Foge, e a luz', 'escorrega ao vermelho.'], tom: 'aurora', lugar: estrela, dura: 11, planos: plano, retrato: .5,
      texto: 'Com a luz há um efeito parecido, com fórmula própria. Se a estrela se afasta, λ aumenta, e as linhas escuras do espectro andam para o vermelho. Se vem, para o azul. Quase todas as galáxias mostram o desvio para o vermelho: o Universo se expande. Radar de trânsito e ultrassom do sangue usam a mesma ideia.',
      gancho: '', rotulos: [{ t: 'Estrela', em: 's', d: 4, nota: 'A cor mal muda: quem denuncia são as linhas.' }, { t: 'Linha escura', em: 'r', d: 4, nota: 'A marca de um elemento, fora do lugar de costume.' }],
      previsao: { pergunta: 'As linhas de uma galáxia estão deslocadas para o azul. Ela…', opcoes: ['se aproxima', 'se afasta'], certa: 0, porque: 'Azul é λ menor, frequência maior: é o caso da fonte que chega.' } },
  ],
  fecho: 'A fonte não muda de nota: muda o ritmo de chegada. Aproximar aumenta a frequência, afastar diminui. Vale para a sirene, o radar e as galáxias.',
};
