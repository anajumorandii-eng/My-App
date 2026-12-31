import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { bola } from '../pecasCelula';
import { letreiros } from '../pecasMedida';
import { grafico, volta } from '../pecasMecanica';
import { estrelas, solAceso } from '../pecasOrbita';
import { CALOR, colunas, corrente, LUZ_E, NEUTRON, nucleo, PROTON } from '../pecasTrabalho';

const { sin, min, max } = Math, Y = -2.6;
const liso = (u: number) => u * u * (3 - 2 * u), trecho = (u: number, a: number, b: number) => liso(min(1, max(0, (u - a) / (b - a))));

/** Clarão que cresce e some: a energia que saiu. */
function clarao(v: Vivo, cor: string) { const o = { cor, luz: .5, contorno: 1.6, borda: '#ffffff', relevo: 0, lustro: 0, soma: true }, m = [v.malha(bola(1, 44), { ...o, opaco: .3 }, { ordem: 10 }), v.malha(bola(.62, 40), { ...o, opaco: .4 }, { ordem: 11 })]; return (p: THREE.Vector3, k: number, R: number) => m.forEach(q => { q.position.copy(p); q.visible = k > .01 && k < .99; q.scale.setScalar(max(.001, R * k)); (q.material as THREE.Material).opacity = (1 - k) * .55; }); }

/** Um grama inteiro virando energia: a conta de luz de uma cidade. */
const grama: Lugar = v => {
  chao(v, Y, '#1e2638', '#0c1220'); const po = poeira(v, 140, '#bcd0ff', .018), C = criatura(v, 'cidade', 22, { em: [6, 0, -11], gira: [0, .5, 0] }, { relevo: 0, contorno: .2, borda: '#ffe0a0', lustro: .1 }); encosta(C, Y - .15); const g = v.malha(bola(.13, 40), { cor: '#fff2c8', luz: .9, contorno: 1.2, borda: '#ffffff', relevo: 0 }), h = v.malha(bola(.36, 40), { cor: '#ffcf6a', opaco: .2, luz: .8, contorno: 1.5, borda: '#fff0c0', relevo: 0, soma: true }, { ordem: 6 }); v.muitas(new THREE.BoxGeometry(.05, .07, .02), { cor: '#ffe08a', luz: 1, contorno: 0, relevo: 0 }, 220, (i, o) => { o.position.set(v.entre(2.2, 9.6), Y + v.entre(.1, 1.25) * (1 - (i % 5) * .1), v.entre(-7.2, -5.6)); }); const raio = corrente(v, 90, LUZ_E, u => { const a = Math.floor(u * 997) % 11; return v3(5.0 + (a - 5) * .42 * u, -.75 - u * .7, .6 - u * 6); }, .04, .12); const p = v3(5.0, -.75, .6); v.ponto('g', () => p.clone().add(v3(0, .2, 0))); v.ponto('c', () => v3(7.4, Y + 1.0, -5)); return t => { po(t); const q = p.clone().add(v3(0, sin(t * .8) * .04, 0)); g.position.copy(q); h.position.copy(q); h.scale.setScalar(1 + .12 * sin(t * 1.7)); raio(t * .3); };
};
/** Quatro peças soltas pesam mais que o núcleo montado com elas. */
const defeito: Lugar = v => {
  const po = poeira(v, 150, '#dce0ff', .02), r = .27, A = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(([x, y, z], i) => ({ junto: v3(x, y, z).multiplyScalar(r * .72), longe: v3(x * 1.05, y * .78, z * .5), m: v.malha(bola(r, 44), i % 2 ? NEUTRON : PROTON) })), O = v3(5.0, -1.0, 0), F = clarao(v, LUZ_E), C = colunas(v, ['#ffffff', LUZ_E], [7.55, Y + .2, 0], 1.9, .62, .42), giro = v3(0, 1, 0); letreiros(v, [['massa', 7.5, Y - .02, .3], ['energia', 8.2, Y - .02, .3]], .19, '#ffffff', {}, 4); let u = 0; v.ponto('p', () => A[0].m.position.clone().add(v3(0, r, 0))); v.ponto('n', () => A[1].m.position.clone().add(v3(0, -r - .32, 0))); v.ponto('d', () => C.topo(1)); return t => { po(t); const s = ((t + 4.2) % 9) / 9; u = trecho(s, .12, .42) * (1 - trecho(s, .93, 1)); A.forEach(a => { a.m.position.copy(a.longe).lerp(a.junto, u).applyAxisAngle(giro, t * .5).add(O); }); F(O, max(0, min(1, (s - .42) / .3)), 1.9); C.poe(0, .95 - .12 * u); C.poe(1, .12 * trecho(s, .42, .55) * (1 - trecho(s, .93, 1))); };
};
/** Um nêutron entra, o urânio se parte e solta outros três. */
const fissao: Lugar = v => {
  const po = poeira(v, 150, '#cfe0ff', .02), r = .115, U = nucleo(v, 92, 143, r), B = nucleo(v, 56, 85, r), K = nucleo(v, 36, 56, r), n = v.malha(bola(r * 1.15, 24), { ...NEUTRON, luz: .5 }), N = [0, 1, 2].map(() => v.malha(bola(r * 1.15, 24), { ...NEUTRON, luz: .5 })), O = v3(5.6, -1.15, 0), F = clarao(v, CALOR); let s = 0; const D = [v3(.2, 1.5, .4), v3(1.6, -.75, .6), v3(-1.7, -.95, .4)]; v.ponto('u', () => (s < .36 ? O.clone().add(v3(0, .85, 0)) : B.position.clone().add(v3(0, .62, 0)))); v.ponto('k', () => (s < .36 ? n.position : K.position.clone().add(v3(0, .52, 0)))); v.ponto('n', () => (s < .36 ? n.position : N[1].position)); return t => { po(t); s = ((t + 4.35) % 9) / 9; const a = trecho(s, 0, .2), w = trecho(s, .2, .36), e = max(0, (s - .36) / .64), z = 1 - (1 - e) ** 2.2, some = 1 - trecho(s, .94, 1); n.visible = s < .2; n.position.copy(v3(3.4, -1.15, .2)).lerp(O, a); U.visible = s < .36; U.position.copy(O); U.scale.set(1 + .28 * w + .03 * sin(t * 22) * w, 1 - .13 * w, 1 - .13 * w); U.rotation.y = t * .3; const x = s >= .36; [B, K].forEach((q, i) => { q.visible = x; q.scale.setScalar(max(.001, some)); q.position.copy(O).add(v3((i ? 1 : -1) * (.5 + 1.0 * z), (i ? .25 : -.1) * z, 0)); q.rotation.set(t * .5, t * .6 + i, 0); }); N.forEach((q, i) => { q.visible = x; q.scale.setScalar(max(.001, some)); q.position.copy(O).addScaledVector(D[i], z); }); F(O, x ? min(1, e * 1.7) : 0, 2.1); };
};
/** No Sol, núcleos leves se juntam. */
const fusao: Lugar = v => {
  const po = estrelas(v), S = solAceso(v, 4.2, [8.4, .9, -5.5]), r = .2, D = nucleo(v, 1, 1, r), T = nucleo(v, 1, 2, r), H = nucleo(v, 2, 2, r), n = v.malha(bola(r, 40), NEUTRON), O = v3(5.0, -1.35, .4), F = clarao(v, '#ffd27a'); let s = 0; v.ponto('d', () => (s < .4 ? D.position : H.position).clone().add(v3(0, .34, 0))); v.ponto('t', () => (s < .4 ? T.position : n.position).clone().add(v3(0, .28, 0))); v.ponto('s', () => v3(7.6, .15, -4)); return t => { po(t); S.rotation.y = t * .05; s = ((t + 5.1) % 9) / 9; const a = trecho(s, 0, .4), e = max(0, (s - .4) / .6), z = 1 - (1 - e) ** 2.2, x = s >= .4, some = 1 - trecho(s, .94, 1); D.visible = T.visible = !x; H.visible = n.visible = x; D.position.copy(O).add(v3(-1.5 + 1.28 * a, .1 - .1 * a, 0)); T.position.copy(O).add(v3(1.5 - 1.2 * a, -.1 + .1 * a, 0)); D.rotation.set(0, t, .3); T.rotation.set(0, t * .8, 0); H.position.copy(O).add(v3(-.42 * z, -.08 * z, 0)); n.position.copy(O).add(v3(1.75 * z, .35 * z, 0)); H.rotation.set(t * .5, t * .7, 0); H.scale.setScalar(max(.001, some)); n.scale.setScalar(max(.001, some)); F(O, x ? min(1, e * 1.7) : 0, 1.8); };
};
/** Energia de ligação por partícula, com os valores medidos: sobe depressa, faz pico no ferro e desce devagar. */
const PONTOS = [[1, 0], [2, 1.11], [3, 2.7], [4, 7.07], [9, 6.46], [12, 7.68], [16, 7.98], [28, 8.45], [40, 8.6], [56, 8.79], [90, 8.7], [120, 8.5], [141, 8.33], [180, 8.03], [208, 7.87], [240, 7.55]] as const;
const liga = (A: number) => { if (A <= 1) return 0; const i = PONTOS.findIndex(q => q[0] >= A), [a, x] = PONTOS[i - 1], [b, y] = PONTOS[i]; return x + (y - x) * (A - a) / (b - a); };
const curva: Lugar = v => {
  const po = poeira(v, 120, '#dce0ff', .018), em = [4.15, Y + .35, 0] as const, w = 3.75, h = 2.15;
  grafico(v, { em: [...em], w, h, T: 240, Y: [0, 9.5], nomes: ['A', 'MeV'], curvas: [{ f: liga, cor: LUZ_E }] }); const p = (A: number) => v3(em[0] + A / 240 * w, em[1] + liga(A) / 9.5 * h, .15), leve = v.malha(bola(.1, 30), { ...PROTON, luz: .5 }), pesado = v.malha(bola(.13, 30), { ...NEUTRON, luz: .5 }); v.malha(bola(.13, 30), { cor: '#ffffff', luz: .7, contorno: 1, borda: LUZ_E, relevo: 0 }, { em: [p(56).x, p(56).y, .15] }); v.ponto('fe', () => p(56).add(v3(.5, .12, 0))); v.ponto('l', () => p(5).add(v3(.05, -.75, 0))); v.ponto('u', () => p(235).add(v3(-.1, -.2, 0))); return t => { po(t); const u = liso(volta(t + 1.3, 7, .25)); leve.position.copy(p(2 + 10 * u)); pesado.position.copy(p(235 - 96 * u)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const massaEnergia: Mergulho = {
  id: 'summary-fisica-equivalencia-massa-energia', materia: 'fisica', orgaos: ['cidade', 'sol'], nome: 'Massa é energia parada',
  atos: [
    { trilho: 'Um grama', quando: 'Se virasse tudo energia', onde: 'Diante de uma cidade', titulo: ['Um grama.', 'Uma cidade acesa.'], tom: 'noite', lugar: grama, dura: 9,
      texto: 'E = mc². O c é a velocidade da luz, 300 milhões de metros por segundo, e ainda vai ao quadrado: 9 × 10¹⁶. Por isso um grama equivale a 0,001 × 9 × 10¹⁶ = 9 × 10¹³ joules. São 25 milhões de quilowatts-hora, um mês de luz para mais de 160 mil casas.',
      gancho: 'E de onde sairia essa massa?', planos: plano, retrato: .6,
      rotulos: [{ t: '1 grama', em: 'g', d: 4, nota: 'Antes da conta, passe para quilos: 0,001 kg.' }, { t: '9 × 10¹³ J', em: 'c', d: 4, nota: 'Contando um gasto de 150 kWh por casa em cada mês.' }],
      previsao: { pergunta: 'O núcleo de hélio pesa quanto, perto das quatro partículas soltas?', opcoes: ['igual', 'um pouco menos'], certa: 1, porque: 'A diferença saiu como energia quando elas se uniram.' } },
    { trilho: 'O que falta', quando: 'Quando o núcleo se forma', onde: 'Com quatro partículas', titulo: ['Juntas,', 'pesam menos.'], tom: 'aurora', lugar: defeito, dura: 9,
      texto: 'Dois prótons e dois nêutrons soltos somam 4,0319 u. Montados em um núcleo de hélio, 4,0015. Faltam 0,0304 u, e nenhuma partícula sumiu. É o defeito de massa: ele saiu como energia, 28 milhões de elétrons-volt. Para separar as quatro de novo, é preciso devolver tudo.',
      gancho: 'Como fazer isso acender uma lâmpada?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Próton', em: 'p', d: 4, nota: 'Solto, tem 1,0073 u de massa. São dois no hélio.' }, { t: 'Nêutron', em: 'n', d: 4, nota: 'Solto, tem 1,0087 u de massa, um pouco mais.' }, { t: 'Energia que saiu', em: 'd', d: 4, nota: '0,7% da massa. Aumentada aqui, para dar para ver.' }] },
    { trilho: 'A fissão', quando: 'Num instante', onde: 'Dentro do reator', titulo: ['Entra um nêutron.', 'Saem três.'], tom: 'torax', lugar: fissao, dura: 9,
      texto: 'Um nêutron lento entra no urânio-235. O núcleo treme, estica e se parte em dois, aqui bário e criptônio. Os pedaços pesam menos que o começo, e a diferença sai como 200 milhões de elétrons-volt. Sobram três nêutrons, que podem partir outros núcleos: a reação em cadeia.',
      gancho: 'E o caminho contrário?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Pedaço maior', em: 'u', d: 4, nota: 'Bário-141. Outros pares também são possíveis.' }, { t: 'Pedaço menor', em: 'k', d: 4, nota: 'Criptônio-92. Os dois saem muito rápidos e aquecem a água.' }, { t: 'Novo nêutron', em: 'n', d: 4, nota: 'No reator, barras de controle absorvem o excesso.' }],
      previsao: { pergunta: 'Se partir núcleos libera energia, juntar núcleos leves…', opcoes: ['gasta energia', 'também libera'], certa: 1, porque: 'O que conta é terminar com menos massa, e os dois terminam.' } },
    { trilho: 'A fusão', quando: 'A milhões de graus', onde: 'Como numa estrela', titulo: ['Dois leves se juntam.', 'E brilham.'], tom: 'noite', lugar: fusao, dura: 9,
      texto: 'Deutério e trítio, dois hidrogênios pesados, colidem e viram hélio e um nêutron. A massa final é menor, e saem 17,6 milhões de elétrons-volt. Eles se repelem, então só a milhões de graus chegam perto. No Sol, a fusão é de hidrogênio comum e consome 4 milhões de toneladas de massa por segundo.',
      gancho: 'Por que os dois caminhos funcionam?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vira hélio', em: 'd', d: 4, nota: 'Dois prótons e dois nêutrons, muito bem presos.' }, { t: 'Nêutron', em: 't', d: 4, nota: 'Leva cerca de 80% da energia desta reação.' }, { t: 'Sol', em: 's', d: 4, nota: 'A luz que chega até aqui já foi massa dele.' }] },
    { trilho: 'O pico', quando: 'Do hidrogênio ao urânio', onde: 'No gráfico dos núcleos', titulo: ['Todo mundo quer', 'chegar ao ferro.'], tom: 'bancada', lugar: curva, dura: 8,
      texto: 'A curva mostra quanta energia prende cada partícula ao núcleo. O pico fica perto do ferro. Quem sobe a curva libera energia: os leves sobem se juntando, os pesados sobem se partindo. É a mesma regra nos dois lados. Fundir ferro ou partir hélio, ao contrário, custaria energia.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Ferro: 8,8 MeV', em: 'fe', d: 4, nota: 'Perto daqui ficam os núcleos mais firmes que existem.' }, { t: 'Leves: fusão', em: 'l', d: 4, nota: 'Lado íngreme: cada partícula libera mais aqui.' }, { t: 'Pesados: fissão', em: 'u', d: 4, nota: 'Do urânio aos pedaços médios, a curva sobe um pouco.' }] },
  ],
  fecho: 'Compare a massa antes e depois. O que faltar, vezes c², é a energia que saiu.',
};
