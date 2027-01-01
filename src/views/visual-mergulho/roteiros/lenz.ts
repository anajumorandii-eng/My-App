import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar, vetor } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase, linhas } from '../pecasCarga';
import { lampada } from '../pecasEletro';
import { mesa } from '../pecasCircuito';
import { barra, CAMPO_B, condutor, espira, FORCA_B, helice } from '../pecasIma';

const { PI, sin, cos, max, min, abs } = Math, Y = -2.6;

/** A lâmpada só acende enquanto o ímã se move. Parado lá dentro, nada. */
const vaivem: Lugar = v => {
  chao(v, Y - .06, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), C = v3(6.35, -1.45, 0), W = 1.5, W2 = condutor(v, new THREE.CatmullRomCurve3(helice(C, .62, W, 9), false, 'centripetal'), { n: 46, r: .042, passos: 700, opaco: .8 }), I = barra(v, 1.7, .5, { em: [0, C.y, 0] }), P = lampada(v, 1.15, { em: [7.95, Y + .02, .2] }), T = placar(v, ['parado', 'em movimento'], .28, '#ffffff', 9), X = (u: number) => 4.15 + 2.1 * (trecho(u, .08, .34) - trecho(u, .58, .84)); condutor(v, new THREE.CatmullRomCurve3([v3(C.x + W / 2, C.y + .62, 0), v3(7.5, C.y + .55, .1), v3(7.95, C.y + .1, .2), v3(7.95, Y + .3, .2)]), { n: 1, r: .03 }).anda(0, 0); let s = 0, a = -1; v.ponto('i', () => v3(I.position.x - .35, C.y + .25, 0)); v.ponto('b', () => v3(C.x + .2, C.y + .64, .1)); v.ponto('l', () => v3(7.95, Y + 1.2, .2));
  return t => { po(t); const u = fase(t, 9, .88), q = (X(u + .004) - X(u - .004)) / .008 / 12; I.position.x = X(u); if (a >= 0) s += max(0, min(.1, t - a)) * q * .12; a = t; W2.anda(s); P.acende(min(1, abs(q) * 1.4)); T(abs(q) > .08 ? 1 : 0, v3(5.0, Y + .12, 1.0)); };
};
/** O fluxo muda de três jeitos: pelo campo, pela área ou pelo ângulo. */
const jeitos: Lugar = v => {
  chao(v, Y - .2, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), X = [4.35, 5.95, 7.5], y = -1.4, E = X.map(x => { const G = v.grupoVazio({ em: [x, y, 0] }), W = condutor(v, new THREE.CatmullRomCurve3(espira(v3(), .55, v3(0, 1, 0)).slice(0, -1), true, 'centripetal'), { n: 14, r: .045, fechado: true, pai: G }); v.malha(new THREE.CircleGeometry(.52, 60).rotateX(-PI / 2), { cor: CAMPO_B, opaco: .2, luz: .35, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { pai: G, ordem: 4 }); return { G, W }; }), S = X.map(() => [[-.28, 0], [.28, 0], [0, -.28], [0, .28]].map(([a, b]) => ({ a, b, f: vetor(v, CAMPO_B, .03) }))), s = [0, 0, 0]; let q = -1; X.forEach((x, i) => v.ponto('abc'[i], () => v3(x, y + (i === 0 ? .95 : .75), 0)));
  return t => { po(t); const w = 1.15, h = (t - 21) * w + .9, d = max(0, min(.1, q < 0 ? 0 : t - q)); q = t; const m = .5 + .5 * sin(h); S[0].forEach(({ a, b, f }) => { const L = .35 + 1.2 * m; f(v3(X[0] + a, y - L / 2, b), v3(0, L, 0)); }); S[1].forEach(({ a, b, f }) => f(v3(X[1] + a, y - .5, b), v3(0, 1, 0))); S[2].forEach(({ a, b, f }) => f(v3(X[2] + a, y - .5, b), v3(0, 1, 0))); E[1].G.scale.set(1.15 - .75 * m, 1, 1.05); E[2].G.rotation.z = h; [cos(h), -cos(h), -sin(h)].forEach((k, i) => { s[i] -= d * k * .16; E[i].W.anda(s[i]); }); };
};
/** O campo da espira contraria a mudança: empurra quem chega, puxa quem sai. */
const oposicao: Lugar = v => {
  chao(v, Y - .2, '#4a2a34', '#2c1820'); const po = poeira(v, 110, '#ffdce4', .018), C = v3(6.7, -1.25, 0), W = condutor(v, new THREE.CatmullRomCurve3(espira(C, .78, v3(1, 0, .55)).slice(0, -1), true, 'centripetal'), { n: 24, r: .06, fechado: true }), I = barra(v, 1.5, .5, { em: [0, C.y, 0] }), B = vetor(v, CAMPO_B, .05), J = vetor(v, '#ffffff', .055), F = vetor(v, FORCA_B, .05), T = placar(v, ['chegando: repele', 'saindo: atrai'], .28, '#ffffff', 11), e = v3(1, 0, .55).normalize(); let s = 0, a = -1; v.ponto('i', () => v3(I.position.x - .3, C.y + .25, 0)); v.ponto('b', () => C.clone().addScaledVector(e, .9)); v.ponto('n', () => v3(C.x - .25, C.y + .82, 0));
  return t => { po(t); const u = fase(t, 9, .9), k = trecho(u, .04, .46) - trecho(u, .54, .96), q = u < .5 ? 1 : -1, forte = min(1, min(u, abs(u - .5), 1 - u) * 12); I.position.x = 3.9 + 1.2 * k; if (a >= 0) s += max(0, min(.1, t - a)) * .12 * q * forte; a = t; W.anda(s); B(v3(I.position.x + .8, C.y - .55, .1), v3(.9, 0, 0)); J(C, e.clone().multiplyScalar(-1.05 * q * forte)); F(v3(I.position.x, C.y + .45, .1), v3(-.7 * q * forte, 0, 0)); T(q > 0 ? 0 : 1, v3(5.1, Y + .1, 1.0)); };
};
/** O ímã cai devagar dentro do cobre. A pedra, igual em tamanho, despenca. */
const tubo: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = [4.9, 6.7], y = -1.2, H = 2.9; X.forEach((x, i) => v.malha(new THREE.CylinderGeometry(.42, .42, H, 60, 1, true), { cor: '#e08a4a', opaco: .2, denso: true, contorno: 1.3, borda: '#ffd8b0', lustro: 1.8, relevo: 0, lado: THREE.DoubleSide }, { em: [x, y, 0], ordem: 8 + i })); const m = v.grupoVazio(), p = v.malha(new THREE.DodecahedronGeometry(.27, 2), { cor: '#8a8f98', mancha: '#5e636c', manchas: .6, relevo: .3, grao: 5, contorno: .3 }), g = (cor: string, s: number) => v.malha(new THREE.CylinderGeometry(.28, .28, .3, 40), { cor, contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: 0, luz: .1 }, { pai: m, em: [0, s * .15, 0] }); g('#ff5a4a', 1); g('#3f86ff', -1);
  const A = [.42, .72, -.42, -.72].map(h => ({ h, a: v.malha(new THREE.TorusGeometry(.42, .028, 10, 80).rotateX(PI / 2), { cor: h > 0 ? '#ffd24a' : '#8df0a0', luz: 1.1, contorno: 0, relevo: 0 }, { ordem: 9 }) })), F = vetor(v, FORCA_B, .045), P = vetor(v, '#ffffff', .045), T = placar(v, ['ímã', 'pedra'], .28, '#ffffff', 5), U = placar(v, ['ímã', 'pedra'], .28, '#ffffff', 5); v.ponto('t', () => v3(X[0] - .45, y + .75, .1)); v.ponto('c', () => v3(X[0] - .5, m.position.y - .85, .15)); v.ponto('f', () => v3(X[1] + .3, y - .1, .3));
  return t => { po(t); const u = fase(t, 9, .15), k = min(1, u * 1.12), yy = y + H / 2 - .1 - (H - .1) * k; m.position.set(X[0], yy, 0); A.forEach(({ h, a }) => { const z = yy + h; a.position.set(X[0], z, 0); a.scale.setScalar(abs(z - y) < H / 2 ? 1 : .001); }); F(v3(X[0] + .72, yy, .1), v3(0, .6, 0)); P(v3(X[0] + .72, yy, .1), v3(0, -.6, 0)); const q = min(1, (u * 9) ** 2 / .55); p.position.set(X[1], y + H / 2 - .1 - (H + .05) * q, 0); T(0, v3(X[0], y + H / 2 + .22, .1)); U(1, v3(X[1], y + H / 2 + .22, .1)); };
};
/** Campo que vai e vem embaixo, corrente em redemoinho no fundo da panela. */
const fogao: Lugar = v => {
  chao(v, Y - .3, '#24343a', '#141f24'); const po = poeira(v, 110, '#ffe8d0', .018), C = v3(5.9, Y + .95, 0), V = C.y - .06, m = v.grupoVazio({ em: [C.x, 0, C.z] }); encosta(criatura(v, 'panelas', 3.3, { pai: m }, { contorno: .4, lustro: 1.2, relevo: 0 }), C.y); v.malha(new THREE.BoxGeometry(4.2, .07, 2.8), { cor: '#101820', opaco: .5, denso: true, contorno: .9, borda: '#bfe4ff', lustro: 1.8, relevo: 0 }, { em: [C.x, V, 0], ordem: 7 }); const P = Array.from({ length: 200 }, (_, i) => { const u = i / 199, a = u * 2 * PI * 5; return v3(C.x + (.18 + .72 * u) * cos(a), V - .5, (.18 + .72 * u) * sin(a)); }), W = condutor(v, new THREE.CatmullRomCurve3(P, false, 'centripetal'), { n: 40, r: .04, passos: 600, opaco: .9 }), S = [[-.55, 0], [0, .5], [.55, 0]].map(([x, z]) => ({ x, z, f: vetor(v, CAMPO_B, .035) })), R = [.3, .55, .8].map(r => v.malha(new THREE.TorusGeometry(r, .025, 10, 90).rotateX(PI / 2), { cor: '#ff8a3a', luz: 1.4, contorno: 0, relevo: 0 }, { em: [C.x, V + .055, 0], ordem: 9 })); v.ponto('b', () => v3(C.x - .85, V - .48, .3)); v.ponto('r', () => v3(C.x + .8, V + .06, .2)); v.ponto('p', () => v3(C.x, C.y + .8, .2)); return t => { po(t); const k = sin(t * 2.4 + .9); W.anda(.02 * sin(t * 2.4)); S.forEach(({ x, z, f }) => f(v3(C.x + x, V - .25 - .25 * k, z), v3(0, .62 * k, 0))); R.forEach((r, i) => r.scale.setScalar(1 + .03 * sin(t * 5 + i))); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const lenz: Mergulho = {
  id: 'summary-fisica-inducao-eletromagnetica-lei-de-lenz', materia: 'fisica', orgaos: ['lampada', 'panelas'], nome: 'A corrente do contra',
  atos: [
    { trilho: 'O movimento', quando: 'Ao mexer o ímã', onde: 'Numa bobina sem pilha', titulo: ['Parado, apaga.', 'Mexeu, acende.'], tom: 'ceu', lugar: vaivem, dura: 9,
      texto: 'Não há pilha neste circuito. Mesmo assim, a lâmpada acende quando o ímã entra na bobina. Parado lá dentro, com o campo no máximo, ela apaga. Ao sair, acende de novo, com a corrente ao contrário. Quem cria corrente não é o campo, é a mudança dele. Foi o que Faraday percebeu em 1831.',
      gancho: 'O que exatamente precisa mudar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ímã', em: 'i', d: 4, nota: 'Mover a bobina e deixar o ímã parado dá no mesmo.' }, { t: 'Bobina', em: 'b', d: 4, nota: 'Cada volta soma a sua parte: N voltas, N vezes a tensão.' }, { t: 'Lâmpada', em: 'l', d: 4, nota: 'Mais rápido o movimento, mais forte o brilho.' }] },
    { trilho: 'O fluxo', quando: 'Com o tempo passando', onde: 'Em três espiras', titulo: ['Três maneiras', 'de mudar o fluxo.'], tom: 'noite', lugar: jeitos, dura: 9,
      texto: 'O fluxo é quanto campo atravessa a espira: Φ = B·A·cos θ, em webers, com θ entre o campo e a perpendicular à espira. Muda quando muda o campo, a área ou o ângulo. A tensão induzida é a rapidez dessa mudança: ε = −ΔΦ/Δt. De 0,6 Wb a zero em 0,2 s, são 3 V.',
      gancho: 'E aquele sinal de menos?', planos: mesa(24, 9.6), retrato: .5,
      rotulos: [{ t: 'Muda B', em: 'a', d: 4, nota: 'O campo cresce e encolhe. A espira não se mexe.' }, { t: 'Muda a área', em: 'b', d: 4, nota: 'A espira se fecha e se abre num campo constante.' }, { t: 'Muda o ângulo', em: 'c', d: 4, nota: 'A espira gira: é o jeito que os geradores usam.' }],
      previsao: { pergunta: 'O norte de um ímã chega perto da espira. A espira…', opcoes: ['atrai o ímã', 'repele o ímã'], certa: 1, porque: 'Se atraísse, ele aceleraria sozinho e criaria energia do nada.' } },
    { trilho: 'A oposição', quando: 'Chegando e saindo', onde: 'De frente para a espira', titulo: ['Quem chega é empurrado.', 'Quem sai é puxado.'], tom: 'tarde', lugar: oposicao, dura: 9,
      texto: 'O sinal de menos é a lei de Lenz: a corrente induzida se opõe à mudança que a criou. O norte chega e o fluxo cresce: a espira vira um norte de frente para ele e o repele. O ímã se afasta e o fluxo cai: ela vira um sul e o segura. Ela não é contra o campo. É contra a variação.',
      gancho: 'De onde sai a energia?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Ímã', em: 'i', d: 4, nota: 'Em rosa, a força que a espira faz sobre ele.' }, { t: 'Campo induzido', em: 'b', d: 4, nota: 'Em branco. Contra o aumento na ida, contra a queda na volta.' }, { t: 'Espira', em: 'n', d: 4, nota: 'A mão direita no campo induzido dá o sentido da corrente.' }] },
    { trilho: 'O freio', quando: 'Durante a queda', onde: 'Dentro de um tubo de cobre', titulo: ['O cobre não é ímã.', 'Mas segura.'], tom: 'bancada', lugar: tubo, dura: 9,
      texto: 'Cobre não atrai ímã. Mas o ímã, ao cair no tubo, muda o fluxo em cada anel de cobre. Os anéis de baixo o repelem, os de cima o puxam. A força cresce com a rapidez até empatar com o peso, e ele desce em velocidade constante. A energia da queda vira calor no tubo. A pedra passa direto.',
      gancho: 'Dá para usar esse calor?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Tubo de cobre', em: 't', d: 4, nota: 'Um corte ao longo do tubo abriria os anéis e o freio sumiria.' }, { t: 'Corrente induzida', em: 'c', d: 4, nota: 'Abaixo do ímã gira num sentido; acima, no outro.' }, { t: 'Mesmo tubo', em: 'f', d: 4, nota: 'A pedra não tem campo: fluxo zero, freio nenhum.' }],
      previsao: { pergunta: 'No fogão de indução, o que esquenta é…', opcoes: ['o fundo da panela', 'o vidro'], certa: 0, porque: 'A corrente é induzida no metal da panela. O vidro é isolante.' } },
    { trilho: 'O fogão', quando: 'Milhares de vezes por segundo', onde: 'Num fogão de indução', titulo: ['Sem chama.', 'A panela é o fogo.'], tom: 'aurora', lugar: fogao, dura: 8,
      texto: 'Sob o vidro há uma bobina com corrente alternada de dezenas de quilohertz. O campo vai e vem, o fluxo no fundo da panela muda sem parar e surgem correntes em redemoinho, as de Foucault. A resistência do metal faz o resto: calor. O mesmo efeito freia trens sem encostar e acha metal no aeroporto.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Bobina', em: 'b', d: 4, nota: 'Corrente alternada: campo constante não induziria nada.' }, { t: 'Redemoinho', em: 'r', d: 4, nota: 'Correntes de Foucault, no próprio metal da panela.' }, { t: 'Panela', em: 'p', d: 4, nota: 'Precisa de fundo de ferro: o cobre e o vidro não servem bem.' }] },
  ],
  fecho: 'Sem variação de fluxo não há corrente induzida. Quando há, ela se opõe à variação: é a conservação da energia.',
};
