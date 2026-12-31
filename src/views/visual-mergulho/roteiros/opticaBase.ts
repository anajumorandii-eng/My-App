import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { corpo, placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { mesa } from '../pecasCircuito';
import { castical, LUZ_A, LUZ_B, raios } from '../pecasOtica';

const { PI, sin, cos } = Math, Y = -2.6;

/** Caixa com um furo: a luz anda reto, então o que está em cima chega embaixo. */
const furo: Lugar = v => {
  chao(v, Y - .2, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), y = -1.45, X = 5.95, F = 1.45, h = .95, O = castical(v), I = castical(v, true), A = raios(v, LUZ_A, 3), B = raios(v, LUZ_B, 3), c = v3(X, y + h / 2, 0), o = { cor: '#2c3a4c', contorno: .9, borda: '#cfe4ff', lustro: .8, relevo: 0, opaco: .28, denso: true, lado: THREE.DoubleSide } as const;
  v.malha(new THREE.BoxGeometry(F, 1.9, 1.7), o, { em: [X + F / 2, c.y, 0], ordem: 7 }); v.malha(new THREE.RingGeometry(.035, .11, 40).rotateY(-PI / 2), { cor: '#ffffff', luz: .9, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { em: [X - .012, c.y, 0], ordem: 9 }); v.malha(new THREE.PlaneGeometry(1.6, 1.8).rotateY(-PI / 2), { cor: '#f4f0e4', luz: .16, contorno: 0, relevo: 0, lado: THREE.DoubleSide, opaco: .75, denso: true }, { em: [X + F - .02, c.y, 0], ordem: 5 }); v.malha(new THREE.BoxGeometry(.5, y - Y + .2, .5), { cor: '#8a6a4a', mancha: '#5e452e', manchas: .6, relevo: .1, contorno: .4 }, { em: [4.3, (y + Y - .2) / 2, 0] }); v.malha(new THREE.BoxGeometry(F, c.y - .95 - Y + .2, 1.2), { cor: '#8a6a4a', mancha: '#5e452e', manchas: .6, relevo: .1, contorno: .4 }, { em: [X + F / 2, (c.y - .95 + Y - .2) / 2, 0] }); let d = 1.65; v.ponto('v', () => v3(X - d, y + h, 0)); v.ponto('f', () => v3(X, c.y + .08, 0)); v.ponto('i', () => v3(X + F, c.y + h / 2 * F / d, .3));
  return t => { po(t); const u = fase(t, 9, .3); d = 1.65 - .6 * (trecho(u, .5, .62) - trecho(u, .88, 1)); const k = F / d; O.position.set(X - d, y, 0); O.scale.setScalar(h); I.position.set(X + F - .06, c.y + h / 2 * k, .02); I.rotation.z = PI; I.scale.set(.06, h * k, h * k); const p = (s: number) => [v3(X - d, c.y + s * h / 2, 0), c, v3(X + F - .05, c.y - s * h / 2 * k, 0)]; A([p(1)]); B([p(-1)]); };
};
/** Fonte pequena, sombra dura. Fonte larga, uma borda que some aos poucos. */
const sombra: Lugar = v => {
  chao(v, -3.2, '#2c2c44', '#1a1a2c'); const po = poeira(v, 90, '#ffe8c0', .016), X = 5.75, T = -2.45, H = 2.6, h = 1.25, b = .4, um = { value: .5 }, pe = { value: 1 }; v.malha(new THREE.CylinderGeometry(1.75, 1.75, .1, 90), { cor: '#f0e6d2', relevo: 0, contorno: .3, borda: '#ffffff', lustro: .2, luz: .1, uniforms: { um, pe }, cabeca: 'uniform float um, pe;', pinta: 'float d = length(vP.xz), s = smoothstep(um, pe, d); cor *= mix(.05, 1., s); aceso += .25 * s;' }, { em: [X, T - .05, 0] });
  const L = v.malha(new THREE.SphereGeometry(1, 40, 30), { cor: '#fff2c0', luz: 1.7, contorno: .5, borda: '#ffffff', relevo: 0 }, { em: [X, T + H, 0] }), G = corpo(v, 'basquete', 2 * b * 1.73); G.position.set(X, T + h, 0); const A = raios(v, LUZ_A, 4, .011), B = raios(v, LUZ_B, 4, .011); let U = .5, P = 1; v.ponto('l', () => v3(X + .3, T + H, 0)); v.ponto('u', () => v3(X, T + .02, U * .7)); v.ponto('p', () => v3(X + (U + P) / 2 + .1, T + .02, .25));
  return t => { po(t); const u = fase(t, 9, .7), a = .05 + .24 * (trecho(u, .3, .45) - trecho(u, .9, 1)), q = h / (H - h); U = b + (b - a) * q; P = b + (b + a) * q; um.value = U; pe.value = P; L.scale.setScalar(a); const s = [1, -1]; A(s.map(k => [v3(X + k * a, T + H, 0), v3(X + k * U, T, 0)])); B(s.map(k => [v3(X - k * a, T + H, 0), v3(X + k * P, T, 0)])); };
};
/** Sol, Lua e Terra em fila. O cone de sombra diz quem fica no escuro. */
const eclipse: Lugar = v => {
  const po = poeira(v, 160, '#e8e4ff', .016), y = -1.15, S = v3(3.95, y, 0), E = v3(6.65, y, 0), rs = .5, re = .42, rm = .15, R = 1.15; criatura(v, 'sol', 2 * rs * 1.732, { em: [S.x, S.y, 0] }, { luz: 1, contorno: .8, borda: '#fff0b8', relevo: 0 }); v.malha(new THREE.SphereGeometry(rs * 1.35, 40, 30), { cor: '#ffb040', luz: .8, opaco: .16, contorno: 0, relevo: 0, soma: true }, { em: [S.x, S.y, 0], ordem: 3 });
  const T = criatura(v, 'terra', 2 * re * 1.732, { em: [E.x, E.y, 0] }, { contorno: .8, borda: '#8fc8ff', relevo: .02, luz: .22 }), verm = { value: 0 }, M = v.grupoVazio(); criatura(v, 'lua', 2 * rm * 1.732, { pai: M }, { contorno: .3, luz: .5, uniforms: { verm }, cabeca: 'uniform float verm;', pinta: 'cor = mix(cor, cor * vec3(.85, .2, .1), verm);' }); const cone = (r0: number, r1: number, l: number, cor: string, op: number) => v.malha(new THREE.CylinderGeometry(r1, r0, l, 50, 1, true).translate(0, l / 2, 0).rotateZ(-PI / 2), { cor, opaco: op, luz: .3, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { ordem: 6 }), dm = R, sol = E.x - dm - S.x, cu = cone(rm, .012, rm * sol / (rs - rm) * .98, '#0a0618', .85), cp = cone(rm, rm + (rs + rm) / sol * (dm - re * .8), dm - re * .8, '#8a7ae0', .22), ct = cone(re, re - (rs - re) / (E.x - S.x) * 1.75, 1.75, '#0a0618', .62), mancha = (a: number, op: number) => v.malha(new THREE.SphereGeometry(re * 1.012, 40, 16, 0, 2 * PI, 0, a).rotateZ(PI / 2), { cor: '#04020c', opaco: op, denso: true, contorno: 0, relevo: 0, lustro: 0 }, { em: [E.x, E.y, 0], ordem: 7 }), N = [mancha(.13, .95), mancha(.42, .4)]; ct.position.copy(E);
  const Q = placar(v, ['eclipse solar', 'eclipse lunar'], .28, '#ffffff', 8); v.malha(new THREE.TorusGeometry(R, .006, 8, 120).rotateX(PI / 2), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0, opaco: .4 }, { em: [E.x, E.y, 0] }); v.ponto('u', () => v3(E.x - re - .22, y + .05, 0)); v.ponto('m', () => M.position.clone().add(v3(0, rm, 0))); v.ponto('t', () => v3(E.x + .1, y - re - .75, 0));
  return t => { po(t); T.rotation.y = t * .1; const u = fase(t, 14, .1), a = PI * (trecho(u, .3, .55) + trecho(u, .78, 1)), c = cos(a); M.position.set(E.x - R * c, E.y, R * sin(a)); const s = c > .985, l = c < -.94; verm.value = l ? 1 : 0; [cu, cp, ...N].forEach(m => { m.visible = s; }); cu.position.copy(M.position); cp.position.copy(M.position); Q(s ? 0 : 1, v3(5.45, y - 1.15, .2), s || l ? 1 : 0); };
};
/** A cor é o que volta. Trocar a luz troca a cor da fruta. */
const cores: Lugar = v => {
  chao(v, Y - .1, '#3a3a40', '#222228'); const po = poeira(v, 90, '#ffffff', .016), filtro = { value: new THREE.Color('#ffffff') }, C = ['#ffffff', '#ff1c10', '#10ff28'].map(c => new THREE.Color(c)), o = { uniforms: { filtro }, cabeca: 'uniform vec3 filtro;', pinta: 'cor *= filtro;', contorno: 0, lustro: 0, luz: .28, relevo: 0 } as const; v.malha(new THREE.CylinderGeometry(2.0, 2.0, .1, 90), { ...o, cor: '#f4f0ea', luz: .12 }, { em: [5.8, Y + .05, 0] }); (['maca', 'banana', 'limao'] as const).forEach((n, i) => { const g = v.grupoVazio({ em: [4.75 + i * 1.08, 0, i === 1 ? .15 : .3], gira: [0, i === 1 ? .5 : .3, 0] }); encosta(criatura(v, n, [1.35, 1.75, 1.05][i], { pai: g }, o), Y + .1); });
  const cone = ['#ffffff', '#ff5a4a', '#4aff5a'].map(c => v.malha(new THREE.ConeGeometry(1.75, 2.75, 70, 1, true), { cor: c, luz: .7, opaco: .1, contorno: 0, relevo: 0, soma: true, lado: THREE.DoubleSide }, { em: [5.8, Y + 1.5, 0], ordem: 8 })), T = placar(v, ['luz branca', 'luz vermelha', 'luz verde'], .28, '#ffffff', 7); v.ponto('m', () => v3(4.75, Y + .82, .35)); v.ponto('b', () => v3(5.8, Y + .62, .3)); v.ponto('l', () => v3(6.95, Y + .72, .35));
  return t => { po(t); const u = fase(t, 12, .55), k = u < .36 ? 0 : u < .66 ? 2 : 1; filtro.value.lerp(C[k], .12); if (Math.abs(t - 21) < .001) filtro.value.copy(C[k]); cone.forEach((c, i) => { c.visible = i === k; }); T(k, v3(5.8, Y - .05, 1.95)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const opticaBase: Mergulho = {
  id: 'summary-fisica-fundamentos-da-optica-geometrica', materia: 'fisica', orgaos: ['vela', 'basquete', 'sol', 'terra', 'lua', 'maca', 'banana', 'limao'], nome: 'A luz anda reto',
  atos: [
    { trilho: 'O furo', quando: 'Numa caixa fechada', onde: 'Com um furo de agulha', titulo: ['O mundo entra', 'de cabeça para baixo.'], tom: 'bancada', lugar: furo, dura: 9,
      texto: 'Uma caixa escura com um furinho mostra, no fundo, a vela invertida. Não há lente. A luz anda em linha reta, então o que sai de cima passa pelo furo e chega embaixo. Os dois triângulos são semelhantes: imagem/objeto = distância do fundo/distância da vela. Aproxime a vela, e a imagem cresce.',
      gancho: 'E se algo ficar no caminho?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vela', em: 'v', d: 4, nota: 'Cada ponto dela manda luz para todos os lados.' }, { t: 'Furo', em: 'f', d: 4, nota: 'Os raios se cruzam aqui e seguem sem se atrapalhar.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Invertida em cima e embaixo, e também nos lados.' }] },
    { trilho: 'A sombra', quando: 'Com a lâmpada crescendo', onde: 'Sob uma bola', titulo: ['Fonte larga,', 'borda macia.'], tom: 'noite', lugar: sombra, dura: 9,
      texto: 'Com uma fonte pequena, cada ponto da mesa ou vê a luz ou não vê: a sombra tem borda dura. Com uma fonte larga, há pontos que veem só um pedaço dela. Ali fica a penumbra, meio clara. No centro, onde nada da fonte aparece, fica a umbra. Por isso a sua sombra é nítida nos pés e borrada na cabeça.',
      gancho: 'Dá para fazer isso com a Lua?', planos: mesa(24, 9.8), retrato: .5,
      rotulos: [{ t: 'Fonte', em: 'l', d: 4, nota: 'Quanto mais larga, menor a umbra e maior a penumbra.' }, { t: 'Umbra', em: 'u', d: 4, nota: 'Daqui não se vê nenhum pedaço da lâmpada.' }, { t: 'Penumbra', em: 'p', d: 4, nota: 'Daqui a bola tampa só uma parte da lâmpada.' }],
      previsao: { pergunta: 'No eclipse solar, quem fica no meio é…', opcoes: ['a Terra', 'a Lua'], certa: 1, porque: 'A Lua passa na frente do Sol e joga a sombra dela na Terra.' } },
    { trilho: 'O eclipse', quando: 'Quando os três se alinham', onde: 'Entre Sol, Lua e Terra', titulo: ['A Lua tampa.', 'Depois, é tampada.'], tom: 'aurora', lugar: eclipse, dura: 14,
      texto: 'No eclipse solar, a Lua nova passa entre o Sol e a Terra. A umbra toca uma faixa estreita, e só ali o dia vira noite; em volta, na penumbra, o Sol some em parte. No lunar, a Lua cheia entra na sombra da Terra e fica avermelhada. Não acontece todo mês: a órbita da Lua é inclinada uns 5°.',
      gancho: 'E a luz que não é barrada?', planos: mesa(20, 9.6), retrato: .5,
      rotulos: [{ t: 'Umbra', em: 'u', d: 4, nota: 'O cone termina quase na superfície: a faixa é estreita.' }, { t: 'Lua', em: 'm', d: 4, nota: 'Nova no eclipse solar, cheia no eclipse lunar.' }, { t: 'Terra', em: 't', d: 4, nota: 'O lunar aparece em toda a metade onde é noite.' }] },
    { trilho: 'As cores', quando: 'Ao trocar a lâmpada', onde: 'Na mesma mesa de frutas', titulo: ['A cor não mora', 'na fruta.'], tom: 'torax', lugar: cores, dura: 12,
      texto: 'Sob luz branca, a maçã absorve quase tudo e devolve o vermelho. Ponha luz verde: não há vermelho para devolver, e ela fica quase preta. A banana devolve verde e vermelho, por isso parece amarela; sob luz verde, fica verde. Branco é devolver tudo; preto é não devolver nada. A cor é da luz que volta.',
      gancho: '', planos: mesa(24, 9.4), retrato: .5,
      rotulos: [{ t: 'Maçã', em: 'm', d: 4, nota: 'Só devolve vermelho. Sem vermelho na luz, escurece.' }, { t: 'Banana', em: 'b', d: 4, nota: 'Amarelo para o olho é vermelho com verde.' }, { t: 'Limão', em: 'l', d: 4, nota: 'Devolve verde: sob luz vermelha, fica escuro.' }],
      previsao: { pergunta: 'Uma camisa azul sob luz só vermelha parece…', opcoes: ['roxa', 'preta'], certa: 1, porque: 'Ela absorve o vermelho, e não chega azul para devolver.' } },
  ],
  fecho: 'A luz segue reto e se cruza sem se misturar. Daí saem a imagem invertida do furo, a sombra e o eclipse. A cor é o que volta.',
};
