import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { malhasDoOrgao } from '../orgaos';
import { chao, encosta, poeira, vista } from '../pecasGenetica';
import { corpo, placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { banco, calota, LUZ_A, paralelos, raios, tracos } from '../pecasOtica';

const { PI, sin, max } = Math, Y = -1.3;

/** Raios paralelos entram, e a concha junta todos num ponto que queima. */
const concavo: Lugar = v => {
  chao(v, -2.95, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), X = 7.55, f = 1.25; calota(v, 2 * f, 1.15, 1, { em: [X, Y, 0] }); const R = raios(v, LUZ_A, 16, .018), F = v3(X - f, Y, 0), b = v.malha(new THREE.SphereGeometry(.13, 30, 20), { cor: '#fff6c8', luz: 1.8, opaco: .85, contorno: .6, borda: '#ffffff', relevo: 0, soma: true }, { em: [F.x, F.y, 0], ordem: 11 }), P = paralelos(X, Y, f, 7, 1.0, 3.75, f * 1.02, -1); v.ponto('f', () => F.clone().add(v3(0, .14, 0))); v.ponto('e', () => v3(X - .2, Y + 1.15, 0)); v.ponto('c', () => v3(X - 2 * f, Y, 0)); v.malha(new THREE.SphereGeometry(.05, 18, 14), { cor: '#ffffff', luz: .9, contorno: 0, relevo: 0 }, { em: [X - 2 * f, Y, 0], ordem: 9 });
  return t => { po(t); const u = fase(t, 6, .85), k = Math.min(1, u * 1.5); R(P, k); b.scale.setScalar(max(.001, trecho(k, .92, 1) * (1 + .12 * sin(t * 9)))); };
};
/** Do lado de fora da bola, os raios se abrem como se viessem de trás. */
const convexo: Lugar = v => { chao(v, -2.95, '#1f3a5a', '#132640'); const po = poeira(v, 110, '#cfe8ff', .018), X = 6.35, f = -1.1; calota(v, 2.2, 1.1, -1, { em: [X, Y, 0] }); const R = raios(v, LUZ_A, 16, .018), T = tracos(v), F = v3(X + 1.1, Y, 0), P = paralelos(X, Y, f, 6, .95, 3.75, 1.9, -1); v.malha(new THREE.SphereGeometry(.055, 18, 14), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, { em: [F.x, F.y, 0], ordem: 9 }); v.ponto('f', () => F.clone()); v.ponto('e', () => v3(X + .3, Y + 1.1, 0)); v.ponto('r', () => v3(X - 1.2, Y + 1.5, 0)); return t => { po(t); const k = Math.min(1, fase(t, 6, .75) * 1.5); R(P, k); T(k > .72 ? P.map(p => [p[1], F] as const) : []); }; };
/** Três raios fáceis acham a ponta da imagem. */
const notaveis: Lugar = v => { chao(v, -2.95, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), B = banco(v, { tipo: 'espelho', f: .8, em: [7.5, Y], h: .85, abre: 1.05 }); v.ponto('o', () => B.objeto()); v.ponto('i', () => B.imagem().add(v3(0, -.35, 0))); v.ponto('v', () => v3(7.5, Y + .02, 0)); return t => { po(t); B.poe(2.9, Math.min(1, fase(t, 8, .8) * 1.6)); }; };
/** A vela anda até encostar no espelho. A imagem foge, some no infinito e volta por trás. */
const posicoes: Lugar = v => {
  chao(v, -2.95, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), f = .8, X = 6.9, B = banco(v, { tipo: 'espelho', f, em: [X, Y], h: .6, abre: 1.05, quais: [0, 1] }), T = placar(v, ['real, invertida, menor', 'real, invertida, igual', 'real, invertida, maior', 'virtual, direita, maior'], .25, '#ffffff', 13), S = [2.7, 1.6, 1.2, .42]; let p = 1.2; v.ponto('o', () => B.objeto()); v.ponto('i', () => { const i = B.imagem(); return p < f ? i : i.add(v3(0, -.35, 0)); });
  return t => { po(t); const u = fase(t, 18, .62) * 4, i = Math.floor(u), k = trecho(u - i, .78, 1); p = S[i] + (S[(i + 1) % 4] - S[i]) * k; B.poe(p); T(p > 1.75 ? 0 : p > 1.4 ? 1 : p > .82 ? 2 : 3, v3(5.75, -2.75, .8)); };
};
/** O espelho da garagem: mostra muito, tudo pequeno. */
const garagem: Lugar = v => {
  chao(v, -2.66, '#3e4854', '#262e38'); const po = poeira(v, 110, '#dce8ff', .018), g = v.grupoVazio({ em: [7.1, 0, -.2], gira: [0, PI + .5, 0] }); malhasDoOrgao('transito', 3.1).forEach(({ g: x, m }) => { v.malha(x, /mirror|glass|espelho/i.test(m.name) ? { cor: '#bcd8f0', contorno: 1, borda: '#ffffff', lustro: 2.4, relevo: 0, luz: .15 } : { cor: '#e8742c', contorno: .5, borda: '#ffe0c8', lustro: .9, relevo: 0 }, { pai: g }); }); encosta(g, -2.62); const c = corpo(v, 'carro', 1.9), q = v.grupoVazio(); q.add(c); encosta(q, -2.62); v.malha(new THREE.ConeGeometry(1.5, 3.2, 60, 1, true).translate(0, -1.6, 0).rotateZ(-PI / 2 + .42), { cor: '#ffe27a', luz: .6, opaco: .06, contorno: 0, relevo: 0, soma: true, lado: THREE.DoubleSide }, { em: [7.0, -.35, 0], ordem: 8 }); v.ponto('e', () => v3(7.1, .05, 0)); v.ponto('c', () => v3(4.95, -1.75, .3)); v.ponto('m', () => v3(5.9, -.95, .2)); return t => { po(t); q.position.x = 4.95 + .25 * sin((t - 21) * .7); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const espelhoEsferico: Mergulho = {
  id: 'summary-fisica-reflexao-em-superficies-esfericas', materia: 'fisica', orgaos: ['vela', 'transito', 'carro'], nome: 'O espelho da colher',
  atos: [
    { trilho: 'O côncavo', quando: 'Com a luz do Sol', onde: 'Dentro da concha', titulo: ['Todos os raios', 'num ponto só.'], tom: 'bancada', lugar: concavo, dura: 6,
      texto: 'Olhe o lado de dentro de uma colher: é um espelho côncavo. Raios que chegam paralelos ao eixo batem nele e se juntam num ponto da frente, o foco. Ele fica na metade do raio da esfera: f = R/2. É assim que uma antena junta o sinal e um fogão solar cozinha. Vale para raios perto do eixo.',
      gancho: 'E do lado de fora da colher?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Foco', em: 'f', d: 4, nota: 'A luz passa mesmo por aqui: é um foco real.' }, { t: 'Espelho', em: 'e', d: 4, nota: 'Um pedaço de casca de esfera, prateado por dentro.' }, { t: 'Centro C', em: 'c', d: 4, nota: 'O centro da esfera: o dobro da distância do foco.' }] },
    { trilho: 'O convexo', quando: 'Com a mesma luz', onde: 'Por fora da concha', titulo: ['Agora eles', 'se espalham.'], tom: 'ceu', lugar: convexo, dura: 6,
      texto: 'Por fora, a colher é um espelho convexo. Os raios paralelos se abrem, e nenhum cruza com outro. Prolongue-os para trás: os tracejados se encontram num ponto atrás do espelho. É o foco virtual, e por isso f leva sinal negativo. Nenhuma luz chega lá. Só a conta passa.',
      gancho: 'Como achar a imagem?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Foco virtual', em: 'f', d: 4, nota: 'Atrás do espelho: ponha um papel aqui e nada aparece.' }, { t: 'Espelho', em: 'e', d: 4, nota: 'Prateado por fora, como uma bola de Natal.' }, { t: 'Raio refletido', em: 'r', d: 4, nota: 'Sai como se tivesse partido do foco virtual.' }] },
    { trilho: 'Os três raios', quando: 'Ao construir a imagem', onde: 'Da ponta da chama', titulo: ['Dois já bastam.', 'O terceiro confere.'], tom: 'noite', lugar: notaveis, dura: 8,
      texto: 'Da ponta da vela saem infinitos raios. Três são fáceis. O paralelo ao eixo volta passando pelo foco. O que passa pelo foco volta paralelo. O que bate no vértice volta com o mesmo ângulo do outro lado do eixo. Onde se cruzam está a ponta da imagem. Com a vela depois de C, ela sai real, invertida e menor.',
      gancho: 'E se a vela chegar mais perto?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Objeto', em: 'o', d: 4, nota: 'Qualquer ponto serve, mas a ponta mostra o tamanho.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'A luz passa por ela: uma folha de papel a mostraria.' }, { t: 'Vértice', em: 'v', d: 4, nota: 'Aqui o espelho age como um pedacinho de espelho plano.' }],
      previsao: { pergunta: 'Para ver o rosto aumentado e direito num espelho côncavo, fique…', opcoes: ['entre o foco e o espelho', 'além do centro'], certa: 0, porque: 'Só antes do foco a imagem é virtual, direita e maior.' } },
    { trilho: 'O passeio', quando: 'Ao aproximar a vela', onde: 'De C até o espelho', titulo: ['Cresce, foge', 'e se endireita.'], tom: 'campo', lugar: posicoes, dura: 18,
      texto: 'Longe, a imagem é pequena e invertida. Em C, tem o mesmo tamanho. Entre C e F, fica maior e mais longe. No foco, os raios saem paralelos: a imagem vai para o infinito. Passou do foco, ela reaparece atrás do espelho, direita e ampliada. É o espelho de maquiagem, e é assim que o dentista vê o seu molar.',
      gancho: 'Para que serve o que diminui?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Vela', em: 'o', d: 4, nota: 'Só ela anda. O espelho e o foco ficam parados.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'Na frente do espelho é real; atrás dele, virtual.' }] },
    { trilho: 'A garagem', quando: 'Antes de sair', onde: 'Numa saída sem visão', titulo: ['Tudo menor.', 'Mas cabe tudo.'], tom: 'tarde', lugar: garagem, dura: 8,
      texto: 'O espelho convexo dá sempre a mesma imagem: virtual, direita e menor, esteja o carro onde estiver. Menor parece defeito, mas é a vantagem: cabe muito mais mundo no mesmo vidro. Por isso está na garagem, no ônibus e no retrovisor da direita. O risco é achar que o carro está mais longe do que está.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'Espelho convexo', em: 'e', d: 4, nota: 'Foco negativo: a imagem nunca passa para a frente dele.' }, { t: 'Campo visual', em: 'm', d: 4, nota: 'Mais largo que o de um espelho plano do mesmo tamanho.' }, { t: 'Carro', em: 'c', d: 4, nota: 'No espelho aparece menor, e por isso parece distante.' }],
      previsao: { pergunta: 'Um espelho convexo pode queimar um papel com a luz do Sol?', opcoes: ['sim, no foco', 'não'], certa: 1, porque: 'O foco dele é virtual: a luz se espalha em vez de se juntar.' } },
  ],
  fecho: 'Côncavo junta, convexo espalha, e o foco está na metade do raio. No côncavo, a imagem depende de onde o objeto está.',
};
