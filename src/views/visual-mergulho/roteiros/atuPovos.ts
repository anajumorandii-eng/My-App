import { CylinderGeometry, TorusGeometry } from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira } from '../pecasGenetica';
import { bosque, cardume, lamina } from '../pecasEcologia';
import { letreiros } from '../pecasMedida';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { circulo, TA, TB, TC, TD, varetas } from '../pecasPlana';
import { celularAceso, frente } from '../pecasAtual';

const { sin, cos, PI } = Math, Y = -2.35;
/** A margem do rio: casas, roça e mata atrás, água na frente. */
function margem(v: Vivo) {
  chao(v, Y, '#5a6a34', '#3c4a22'); lamina(v, Y + .1, '#2f7a94', { em: [5, 1.55], tam: [24, 2.3], opaco: .94, onda: .02 }); const A = bosque(v, 'arvore', 2.3, [[3.4, -3.6, 1, 0], [5, -4.4, 1.1, 1], [6.6, -3.9, 1, 2], [8.3, -4.4, 1.1, 3], [9.6, -3.4, 1, 4], [2, -4.2, 1.1, 5]], Y, {}, .08), R = bosque(v, 'milho', .75, Array.from({ length: 15 }, (_, i) => [7.3 + (i % 5) * .32, -.9 - Math.floor(i / 5) * .4, .8 + .25 * ((i * .37) % 1), i] as const), Y, { cor: '#7d9a3a', mancha: '#4d6a22', manchas: .5, contorno: .3, relevo: .15 }, .04);
  [[4.1, -1, .2], [5.15, -1.7, -.1]].forEach(([x, z, g]) => { const c = criatura(v, 'casa-branca', 1.2, { em: [x, 0, z], gira: [0, g, 0] }); encosta(c, Y); }); return (t: number) => { A.passo(t); R.passo(t); };
}
const canoa = (v: Vivo, L = 1.3) => { const c = criatura(v, 'canoa', L, { gira: [0, .2, 0] }); encosta(c, Y + .02); const y = c.position.y; return (t: number, x: number, z: number, g = .2) => { c.position.set(x, y + .015 * sin(t * 1.3), z); c.rotation.set(.02 * sin(t), g, .02 * sin(t * .8)); }; };

const rede: Lugar = v => {
  const po = poeira(v, 60, '#fff4d8', .016), M = margem(v), C = canoa(v), F = cardume(v, .3, 7, (i, t, q) => { const a = t * .3 + i; q.position.set(6.8 + .6 * cos(a), Y + .14, 1.5 + .3 * sin(a)); q.rotation.y = -a; }), N = [v3(4.1, Y + .85, -1), v3(5.5, Y + .5, 1.3), v3(7.9, Y + .75, -1.3), v3(6.6, Y + 1.5, -3.3)], L = varetas(v, 4, TA, .022), P = pontos(v, 4, TA, .09), S = pontos(v, 1, '#ffffff', .07); v.ponto('casa', () => N[0]); v.ponto('rio', () => N[1]); v.ponto('roca', () => N[2]); v.ponto('mata', () => N[3]);
  return t => { po(t); M(t); F(t); C(t, 5.4 + .15 * sin(t * .3), 1.3); N.forEach((a, i) => { L(i, a, N[(i + 1) % 4]); P(i, a); }); const u = ((t * .18) % 4 + 4) % 4, i = Math.floor(u); S(0, v3().lerpVectors(N[i], N[(i + 1) % 4], u - i)); };
};

const hidrovia: Lugar = v => {
  const po = poeira(v, 60, '#e4f0ff', .016), M = margem(v), C = canoa(v, 1.1), B = criatura(v, 'petroleiro', 3.9, { gira: [0, -PI / 2, 0] }, { contorno: .4, lustro: .5, pinta: 'cor = mix(vec3(.5, .18, .12), vec3(.3, .36, .44), smoothstep(-.06, .0, vP.y));' }); encosta(B, Y + .02); const T = placar(v, ['as casas continuam lá', 'mas pescar ficou difícil'], .32, '#ffffff', 11);
  v.ponto('navio', () => B.position.clone().add(v3(0, .7, 0))); v.ponto('casa', () => v3(4.1, Y + .85, -1)); v.ponto('canoa', () => v3(4.1, Y + .35, .75)); return t => { po(t); M(t); B.position.x = -4 + (((t - 21) * .35 + 10.7) % 19 + 19) % 19; B.position.z = 1.55; C(t, 4.1 + .05 * sin(t * .5), .72, .1); T(passos(t, 12, .8, 2).i, v3(5.9, Y + .22, 2.9)); };
};

const regimes: Lugar = v => {
  const y = -2.4, X = [4.15, 5.9, 7.65], K = [TA, TC, TD], O = ['arvore', 'casa-branca', 'canoa'] as const; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), B = K.map((c, i) => v.malha(new CylinderGeometry(.72, .78, .5, 48), { cor: c, relevo: .05, contorno: .5, borda: '#ffffff', lustro: .6 }, { em: [X[i], y + .25, 0] })), T = placar(v, ['direito originário: art. 231', 'direito dos quilombolas', 'reserva de uso coletivo'], .34, '#ffffff', 12); O.forEach((n, i) => { const g = criatura(v, n, [1.5, 1.05, 1.1][i], { em: [X[i], 0, 0], gira: [0, [.0, .3, .5][i], 0] }); encosta(g, y + .5); }); letreiros(v, [['indígena', X[0], y + .25, .82], ['quilombola', X[1], y + .25, .82], ['extrativista', X[2], y + .25, .82]], .18, '#1c1c30', {}, 5);
  v.ponto('ti', () => v3(X[0], y + 1.75, 0)); v.ponto('qu', () => v3(X[1], y + 1.25, 0)); v.ponto('re', () => v3(X[2], y + 1.05, 0)); return t => { po(t); const { i } = passos(t, 15, .5, 3); B.forEach((b, n) => b.scale.setScalar(n === i ? 1.05 : 1)); T(i, v3(5.85, y + .17, 2.1)); };
};

const consulta: Lugar = v => {
  const y = -2.4, X = [4.2, 5.9, 7.6]; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), L = varetas(v, 2, '#ffffff', .03), A = pontos(v, 1, TD, .24), B = pontos(v, 2, TC, .24), C = pontos(v, 2, TA, .24), S = pontos(v, 2, '#ffffff', .1), T = placar(v, ['consulta: antes de decidir', 'aviso: já estava decidido'], .34, '#ffffff', 11); const H = [y + 2.1, y + .72];
  H.forEach((h, k) => { L(k, v3(X[0], h, 0), v3(X[2], h, 0)); [k ? C : A, k ? A : C, B].forEach((f, i) => { if (!(k && i === 1)) f(k, v3(X[i], h, 0)); }); }); const Q = pontos(v, 1, '#8a84a4', .24); Q(0, v3(X[1], H[1], 0)); letreiros(v, [['ouvir', X[0], H[0] - .4, .1], ['decidir', X[1], H[0] - .4, .1], ['obra', X[2], H[0] - .4, .1], ['decidir', X[0], H[1] - .4, .1], ['avisar', X[1], H[1] - .4, .1], ['obra', X[2], H[1] - .4, .1]], .2, '#ffffff', {}, 4);
  v.ponto('certo', () => v3(X[0], H[0] + .2, .1)); v.ponto('errado', () => v3(X[1], H[1] + .2, .1)); return t => { po(t); const { i, u } = passos(t, 14, .15, 2); [0, 1].forEach(k => S(k, v3(mistura(X[0], X[2], k === i ? u : 0), H[k], .3), k === i ? 1 : 0)); T(i, v3(5.85, -2.19, 2.2)); };
};

const identidade: Lugar = v => {
  const po = poeira(v, 60, '#ffe8d0', .016), M = margem(v), C = canoa(v), F = celularAceso(v, 1.3, [6.3, Y + .75, .1], -.1), A = [1, 2, 3].map(() => v.malha(new TorusGeometry(1, .02, 8, 60, PI / 2), { cor: '#ffffff', luz: 1, relevo: 0, contorno: 0 }, { em: [6.3, Y + 1.5, .1], gira: [0, 0, PI / 4] })); void F; v.ponto('fone', () => v3(6.5, Y + 1.5, .2)); v.ponto('canoa', () => v3(5.3, Y + .45, 1.3)); v.ponto('casa', () => v3(4.1, Y + .85, -1)); const T = placar(v, ['ter internet não apaga um povo'], .32, '#ffffff', 12);
  return t => { po(t); M(t); C(t, 5.3, 1.3); T(0, v3(5.9, Y + .22, 2.9)); A.forEach((a, i) => a.scale.setScalar(.12 + .16 * (((t * .5 + i / 3) % 1 + 1) % 1))); };
};

const conservar: Lugar = v => {
  chao(v, -3.3, '#24443a', '#142a24'); const po = poeira(v, 80, '#dcffec', .016); circulo(v, TA, 1.3, [5, -.85], { opaco: .28, fio: .03, z: -.02 }); circulo(v, TB, 1.3, [6.8, -.85], { opaco: .28, fio: .03, z: .02 }); const A = bosque(v, 'arvore', .8, [[5.72, .15, 1, 0], [6.1, .05, .9, 2]], -1.35, {}, .08), T = placar(v, ['terra indígena: direito do povo', 'unidade: proteger a natureza', 'podem conservar juntas'], .33, '#ffffff', 13); letreiros(v, [['terra', 4.5, -.7, .15], ['indígena', 4.5, -1, .15], ['unidade de', 7.35, -.7, .15], ['conservação', 7.35, -1, .15]], .2, '#ffffff', {}, 6);
  v.ponto('ti', () => v3(4.5, .2, .1)); v.ponto('uc', () => v3(7.3, .2, .1)); v.ponto('meio', () => v3(5.9, -.75, .3)); return t => { po(t); A.passo(t); T(passos(t, 15, .9, 3).i, v3(5.9, -2.85, .6)); };
};

export const povos: Mergulho = {
  id: 'atu-povos-tradicionais', materia: 'atualidades', orgaos: ['arvore', 'milho', 'casa-branca', 'canoa', 'peixe', 'petroleiro', 'celular'], nome: 'Território é mais que terreno',
  atos: [
    { trilho: 'A rede', quando: 'Num dia comum', onde: 'Na beira do rio', titulo: ['O território', 'é uma rede.'], tom: 'campo', lugar: rede, dura: 12, planos: frente, retrato: .5,
      texto: 'Onde termina o território desta comunidade? Não é na parede da casa. Ele inclui o rio da pesca, a roça, a mata, o lugar sagrado e os caminhos entre tudo isso. É trabalho, memória e organização. Por isso não dá para medi-lo pelo preço do metro quadrado: cortar um fio afeta a rede inteira.',
      gancho: 'E se passar uma obra?', rotulos: [{ t: 'Casa', em: 'casa', d: 4, nota: 'Só um dos pontos da rede, e não a rede toda.' }, { t: 'Rio', em: 'rio', d: 4, nota: 'Comida, estrada e encontro entre comunidades.' }, { t: 'Roça', em: 'roca', d: 4, nota: 'Alimento e saber que passa de geração em geração.' }, { t: 'Mata', em: 'mata', d: 4, nota: 'Remédio, material e, muitas vezes, lugar sagrado.' }],
      previsao: { pergunta: 'Uma hidrovia não derruba nenhuma casa. Há impacto no território?', opcoes: ['Há', 'Não há'], certa: 0, porque: 'Pesca, caminhos e lugares coletivos também são território.' } },
    { trilho: 'A hidrovia', quando: 'Depois da obra', onde: 'No mesmo rio', titulo: ['Nenhuma casa caiu.', 'E tudo mudou.'], tom: 'ceu', lugar: hidrovia, dura: 12, planos: frente, retrato: .5,
      texto: 'O rio virou rota de navio. Nenhuma casa foi derrubada, e o relatório pode dizer que ninguém foi removido. Mas a canoa já não cruza com segurança, a pesca piora e o caminho até o outro lado se fecha. O impacto atingiu a rede, não a parede. É o exemplo clássico de prova.',
      gancho: 'Que lei protege quem?', rotulos: [{ t: 'O navio', em: 'navio', d: 4, nota: 'Usa o canal inteiro e muda o dia a dia do rio.' }, { t: 'A casa', em: 'casa', d: 4, nota: 'Continua de pé, e por isso o dano engana.' }, { t: 'A canoa', em: 'canoa', d: 4, nota: 'Ficou presa na margem: perdeu pesca e caminho.' }] },
    { trilho: 'As leis', quando: 'Ao ler a Constituição', onde: 'Em três regimes', titulo: ['Cada povo', 'tem a sua base.'], tom: 'noite', lugar: regimes, dura: 15, planos: frente, retrato: .4,
      texto: 'Povo tradicional não é sinônimo de indígena. O artigo 231 da Constituição reconhece direitos originários dos povos indígenas. Territórios quilombolas têm outra base legal. Reservas extrativistas, outra. O Decreto 6.040, de 2007, criou uma política para o conjunto, sem igualar todos.',
      gancho: 'Quem precisa ser ouvido?', rotulos: [{ t: 'Indígenas', em: 'ti', d: 4, nota: 'Direito originário: existia antes do próprio Estado.' }, { t: 'Quilombolas', em: 'qu', d: 4, nota: 'Comunidades negras com história e terra próprias.' }, { t: 'Extrativistas', em: 're', d: 4, nota: 'Vivem de coletar e pescar sem esgotar o lugar.' }] },
    { trilho: 'A consulta', quando: 'Antes da decisão', onde: 'Em duas ordens', titulo: ['Ouvir depois', 'não é consultar.'], tom: 'bancada', lugar: consulta, dura: 14, planos: frente, retrato: .5,
      texto: 'Compare as duas linhas. Em cima, a comunidade é ouvida e só depois se decide. Embaixo, decide-se e depois se avisa. Só a primeira é consulta prévia, livre e informada: antes, sem pressão e com informação completa. Conta também quem fala pela comunidade e como ela toma decisões.',
      gancho: 'E quem usa celular?', rotulos: [{ t: 'Ouvir vem antes', em: 'certo', d: 4, nota: 'O projeto ainda pode mudar, ou não acontecer.' }, { t: 'Só um aviso', em: 'errado', d: 4, nota: 'A decisão já estava tomada: isso é divulgação.' }] },
    { trilho: 'A identidade', quando: 'Hoje de manhã', onde: 'Na mesma margem', titulo: ['Com celular', 'e com história.'], tom: 'tarde', lugar: identidade, dura: 12, planos: frente, retrato: .5,
      texto: 'Alguém diz: tem celular, então não é mais indígena. Está errado. Identidade não depende de isolamento nem de falta de tecnologia. Quem reconhece é a própria pessoa e o seu povo. Morar na cidade, estudar e usar internet não apagam pertencimento. Também não existe um só jeito de viver.',
      gancho: 'E a floresta?', rotulos: [{ t: 'O celular', em: 'fone', d: 4, nota: 'Serve até para denunciar invasão do território.' }, { t: 'A canoa', em: 'canoa', d: 4, nota: 'Segue em uso: um objeto não exclui o outro.' }, { t: 'A casa', em: 'casa', d: 4, nota: 'De alvenaria ou de palha, não define identidade.' }] },
    { trilho: 'A floresta', quando: 'Ao ver o mapa', onde: 'Onde dois círculos cruzam', titulo: ['Parecem iguais.', 'Não são.'], tom: 'mata', lugar: conservar, dura: 15, planos: frente, retrato: .5,
      texto: 'Terra indígena existe para garantir o direito de um povo. Unidade de conservação existe para proteger a natureza. São leis e objetivos diferentes. Podem dar no mesmo resultado, com a mata de pé, porque muitos manejos conservam. Mas o direito à terra não é prêmio por preservar.',
      gancho: '', rotulos: [{ t: 'Direito do povo', em: 'ti', d: 4, nota: 'Vale pela história do povo, e não pela mata.' }, { t: 'Categoria ambiental', em: 'uc', d: 4, nota: 'Criada por lei para proteger fauna, flora e águas.' }, { t: 'Em comum', em: 'meio', d: 4, nota: 'Floresta conservada: resultados que se encontram.' }] },
  ],
  fecho: 'Pergunte o que a obra corta na rede, e não só quantas casas ela derruba.',
};
