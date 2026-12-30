import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, gramado, poeira, vista } from '../pecasGenetica';
import { bosque, corrente, corte, feixes, RAIZ, raiz, relva, TERRA } from '../pecasEcologia';
import { feixeDeTubos } from '../pecasFungos';
import { ovulo, POLEN, polenDePinho, sementeAlada } from '../pecasBotanica';

const { sin, cos, PI } = Math;
const FOLHA: Partial<OpcoesDoTecido> = { contorno: .4, borda: '#f4ffd8', lustro: .35, relevo: .05, pinta: 'cor = pow(cor, vec3(.82)) * 1.2;' };
const PINHO: Partial<OpcoesDoTecido> = { contorno: .15, lustro: .1, relevo: .08, pinta: 'cor = pow(cor, vec3(.95)) * 1.05;' };
const MILHO: Partial<OpcoesDoTecido> = { cor: '#7d9a3a', mancha: '#4d6a22', manchas: .5, contorno: .3, relevo: .15 };
const VENTO: OpcoesDoTecido = { ...POLEN, luz: .25 };

const pinheiral: Lugar = v => {
  const Y = -3; gramado(v, Y); feixes(v, 5, 4, 7, '#fff4c8'); const po = poeira(v, 120, '#fff4c0', .024); const A = bosque(v, 'pinheiro', 4.7, [[6.3, -1.4, 1, 0], [8.4, -3.4, 1, 2], [4.2, -3.8, 1.05, 4], [11.2, -5, 1.1, 1], [6.8, -6.6, 1.15, 3], [1.6, -6.8, 1.1, 5], [9.6, -9, 1.35, 2], [4, -9.6, 1.3, 1], [13.6, -8.6, 1.3, 4], [-1.4, -10, 1.3, 2], [7, -13, 1.5, 5], [11.8, -13, 1.6, 0]], Y, PINHO); const G = v.grupoVazio({ em: [8.1, -2.05, 1.3], gira: [.1, -.5, -.25] }); G.add(criatura(v, 'galho-pinheiro2', 3, {}, FOLHA)); bosque(v, 'pinha', .5, [[4.8, 1, 1, 0], [5.6, 1.7, .8, 2], [3.9, .2, .9, 1]], Y, { contorno: .3 });
  v.ponto('pinheiro', () => v3(6.4, .2, -1.2)); v.ponto('pinha', () => v3(5, -2.55, 1)); v.ponto('cone', () => v3(8.1, -1.8, 1.6)); return t => { po(t); A.passo(t); G.rotation.z = -.25 + .03 * sin(t * .8); };
};

const vento: Lugar = v => {
  gramado(v, -3.4); const po = poeira(v, 160, '#ffe890', .028); feixes(v, 6, 4, 7, '#fff0b0'); bosque(v, 'pinheiro', 9, [[2, -10, 1, 0], [6, -12, 1.1, 2], [11, -9, 1, 1]], -3.4, PINHO); const M = v.grupoVazio({ em: [4.9, -1.45, -.2], gira: [.1, .4, .12] }); M.add(criatura(v, 'galho-pinheiro', 4.5, {}, FOLHA)); const F = v.grupoVazio({ em: [8.3, -1.55, -.4], gira: [.45, .3, -.15] }); F.add(criatura(v, 'galho-pinheiro2', 4.3, {}, FOLHA));
  const g = polenDePinho(), nu = corrente(v, g, VENTO, 130, .045, (i, u) => v3(mistura(4.6 + .3 * sin(i * 2), 8.6 + 1.4 * sin(i * 3.1), u), -.9 + .5 * sin(i * 1.7) + sin(u * PI) * (1 + .7 * sin(i * 2.3)) - .3 * u, .3 + .8 * sin(i * 1.3) * u), .07), pe = corrente(v, g, VENTO, 9, .2, (i, u) => v3(mistura(4.4, 9.6, u), .15 + .8 * sin(i * 2.4) + .3 * sin(u * 5 + i), 1.6 + .5 * cos(i)), .045);
  v.ponto('macho', () => v3(4.5, -.3, .2)); v.ponto('femea', () => v3(8.25, -1.55, .7)); v.ponto('polen', () => v3(6.5, .75, 1)); return t => { po(t); nu(t); pe(t); M.rotation.z = .12 + .04 * sin(t * 1.1); F.rotation.z = -.15 + .03 * sin(t * .9); };
};

const nua: Lugar = v => {
  const Y = -3; chao(v, Y, '#6a4a2a', '#3a2412'); const po = poeira(v, 120, '#fff0c0', .022); feixes(v, 6, 4, 7, '#ffeeb8'); bosque(v, 'pinheiro', 9, [[1, -9, 1, 0], [5, -12, 1.1, 2], [11, -10, 1, 1]], Y, PINHO); const P = v.grupoVazio({ em: [6.3, -.95, 0], gira: [.25, .4, -.12] }); P.add(criatura(v, 'pinha', 4.1, {}, { contorno: .35, borda: '#ffe0b0', lustro: .3, relevo: .1 })); bosque(v, 'pinha', 1.1, [[9.6, -1.6, 1, 1], [2.6, -2, .9, 2], [10.6, .2, .7, 0]], Y, { contorno: .3 }); const s = sementeAlada();
  v.muitas(s, { ...POLEN, luz: .04, relevo: .1 }, 9, (i, o) => { const a = -.35 + i * .44, y = [-.2, .55, -.75][i % 3], r = [1.05, .75, 1.2][i % 3]; o.position.set(sin(a) * r, y, cos(a) * r); o.rotation.set(0, a + PI / 2, .1); o.scale.setScalar(.27); }, { pai: P });
  const c = corrente(v, s, { ...POLEN, luz: .06, relevo: .1 }, 16, .3, (i, u) => { const a = i * 2.39996; return v3(6.3 + cos(a) * (1.2 + 1.9 * u) + .2 * sin(u * 14 + i), 1.4 - u * 4.2 + .4 * cos(i), .4 + sin(a) * (1 + u)); }, .05);
  v.ponto('escama', () => v3(5.2, -1.3, 1.2)); v.ponto('semente', () => P.localToWorld(v3(.75, .55, .9))); v.ponto('asa', () => v3(8.6, -.7, .8)); return t => { po(t); c(t); };
};

const flor: Lugar = v => {
  gramado(v, -3.5); const po = poeira(v, 130, '#fff4c8', .024); feixes(v, 6, 4, 7, '#fff4c8'); const H = v.grupoVazio({ em: [5.3, -1.45, 0], gira: [.12, .75, .05] }); H.add(criatura(v, 'hibisco', 4.9, {}, { contorno: .45, borda: '#ffe8d8', lustro: .4, relevo: .04, pinta: 'cor = pow(cor, vec3(.95)) * 1.05;' })); for (const [x, y, z, a, D] of [[10.2, -1.9, -3.4, .3, 4], [2.6, -2, -4, 1.1, 4], [7.6, -1.6, -6, .5, 4.4]] as const) { const G = v.grupoVazio({ em: [x, y, z], gira: [.1, a, 0] }); G.add(criatura(v, 'hibisco', D, {}, { contorno: .4 })); }
  const B = v.grupoVazio({ em: [8, -.2, .8], gira: [.05, -.15, .12] }); B.add(criatura(v, 'beija-flor', 2.2, {}, { contorno: .5, lustro: .6, pinta: 'cor = pow(cor, vec3(.85)) * 1.2;' })); const p = corrente(v, bola(1, 10), { cor: '#ffd84a', luz: .4, contorno: .6, relevo: .2 }, 34, .026, (i, u) => v3(mistura(5.9, 7.1, u) + .15 * sin(i), .15 + .25 * sin(i * 2) + .2 * sin(u * 6 + i), .8 + .3 * cos(i * 3)), .12);
  v.ponto('petala', () => v3(4.7, -.7, .9)); v.ponto('estames', () => v3(5.95, .3, .9)); v.ponto('bicho', () => v3(8.2, -.35, 1)); return t => { po(t); p(t); B.position.set(8 + .08 * sin(t * 1.3), -.2 + .08 * sin(t * 2.1), .8); H.rotation.z = .05 + .02 * sin(t * .8); };
};

const dupla: Lugar = v => {
  const po = poeira(v, 150, '#ffe8d8', .022); v.multidao(['#e8a0b8', '#d87898', '#f0c890'], 40, 8, 20, .5); const O = ovulo(v, 4, { em: [6, -1.35, -.3] }), M = O.micropila(), oo = O.oosfera(), po2 = O.polares(); const tubo = [v3(8.1, 3.6, -.4), v3(7.4, 2.6, 0), v3(6.5, 1.8, .1), v3(6.05, 1.2, .1), M.clone().setX(6), oo.clone().add(v3(0, .42, .1))]; v.tubo(tubo, .13, { cor: '#ffd070', mancha: '#ffa030', manchas: .4, opaco: .55, contorno: 1, borda: '#fff8d8', lustro: 1, relevo: .06, luz: .12 }, { ordem: 7 }, 120, 20);
  const G = [0, 1].map(() => v.malha(bola(.1, 24), { cor: '#4ac8ff', luz: .5, contorno: .9, borda: '#ffffff', lustro: 1, relevo: .1 }, { ordem: 5 })), brilho = [oo, po2].map((q, k) => v.malha(bola(k ? .42 : .5, 28), { cor: k ? '#ff9ad0' : '#ffd86a', soma: true, luz: .3, opaco: .4, contorno: 1.4, relevo: 0 }, { em: [q.x, q.y, q.z + .1], ordem: 8 }));
  v.ponto('tubo', () => v3(6.7, 1.9, .3)); v.ponto('zigoto', () => oo.clone().add(v3(.95, .1, .3))); v.ponto('endosperma', () => po2.clone().add(v3(-.95, -.1, .3)));
  return t => { po(t); const u = ((t + 4.6) / 10) % 1, a = suave(trecho(u, .05, .35)), b = suave(trecho(u, .35, .55)), f = trecho(u, .55, .65) * (1 - trecho(u, .92, 1)), n = a * (tubo.length - 1.01), i = Math.floor(n), base = tubo[i].clone().lerp(tubo[i + 1], n - i); G[0].position.copy(base).lerp(oo.clone().add(v3(.2, .16, .34)), b); G[1].position.copy(base).add(v3(.03, .22 * (1 - b), 0)).lerp(po2.clone().add(v3(0, .2, .16)), b); G.forEach(g => g.scale.setScalar(Math.min(1, trecho(u, .02, .08) * (1 - trecho(u, .94, 1)) + .001))); O.nuc.forEach((m, k) => { m.position.x = (k ? 1 : -1) * .19 * (1 - .55 * b * (1 - trecho(u, .94, 1))); }); brilho.forEach(m => m.scale.setScalar(Math.max(.001, f * (1 + .06 * sin(t * 3))))); };
};

const fruto: Lugar = v => {
  const Y = -3; gramado(v, Y); const po = poeira(v, 120, '#fff4c8', .022); feixes(v, 6, 4, 7, '#fff4c8'); bosque(v, 'arvore', 9, [[0, -10], [5, -13], [11, -11]], Y); const A = v.grupoVazio({ em: [6.35, -.95, .2], gira: [-.12, -.32, -.1] }); A.add(criatura(v, 'abacate', 4.3, {}, { contorno: .35, borda: '#fffbd0', lustro: .45, relevo: .04, pinta: 'cor = pow(cor, vec3(.82)) * 1.15;' })); const C = v.grupoVazio({ em: [3.75, -1.7, .4], gira: [.2, .4, .05] }); C.add(criatura(v, 'cerejeira', 2.5, {}, { contorno: .4, lustro: .3 })); const K = v.grupoVazio({ em: [8.7, -1.5, .5], gira: [.1, .2, -.35] }); K.add(criatura(v, 'vagem', 2.6, {}, { contorno: .35 }));
  v.ponto('flor', () => v3(3.8, -.95, .8)); v.ponto('polpa', () => v3(6.9, .1, .7)); v.ponto('semente', () => v3(6.7, -1.55, 1)); return t => { po(t); A.rotation.y = -.32 + .12 * sin(t * .4); };
};

const grupos: Lugar = v => {
  const T = -1.35, zf = .1; corte(v, T, zf, TERRA, { cor: '#5a6a2a', mancha: '#2e3e14' }); relva(v, T, zf, 90); const po = poeira(v, 100, '#fff4d0', .022); feixes(v, 6, 4, 6.4, '#fff4c8'); bosque(v, 'milho', 3.3, [[4.5, -.25, 1, 0]], T, MILHO, .04); bosque(v, 'milho', 4.6, [[1.6, -4, 1, 1], [3.6, -5, 1, 2], [5.4, -4.4, 1, 3]], T, MILHO, .04); bosque(v, 'arvore', 9, [[8, -11], [13, -12]], T); const H = v.grupoVazio({ em: [7.95, 0, -.2], gira: [.05, .55, 0] }); H.add(criatura(v, 'hibisco', 2.9, {}, { contorno: .4, borda: '#ffe8d8', lustro: .4 })); encosta(H, T - .05);
  feixeDeTubos(v, Array.from({ length: 34 }, (_, i) => { const a = (i / 33 - .5) * 2.2, L = 1.15 + .45 * ((i * .618) % 1); return Array.from({ length: 6 }, (_, k) => { const u = k / 5; return v3(4.5 + sin(a) * L * u + .05 * sin(u * 9 + i), T + .02 - cos(a * .8) * L * u, zf + .1 + .06 * sin(i + u * 3)); }); }), (_, u) => .032 * (1 - .75 * u), RAIZ, undefined, 40, 8);
  raiz(v, [v3(8, T + .05, zf + .1), v3(8.03, T - .6, zf + .16), v3(7.96, T - 1.2, zf + .14), v3(8.03, T - 1.85, zf + .1)], .14, .015, RAIZ, 90, 16); feixeDeTubos(v, Array.from({ length: 16 }, (_, i) => { const y = T - .2 - i * .085, s = i % 2 ? 1 : -1, L = .95 * (1 - i / 22); return [v3(8, y, zf + .16), v3(8 + s * L * .5, y - .16 - .04 * sin(i), zf + .14), v3(8 + s * L, y - .42, zf + .1)]; }), (_, u) => .032 * (1 - .7 * u), RAIZ, undefined, 30, 8);
  v.ponto('mono', () => v3(4.6, .9, 0)); v.ponto('eudi', () => v3(7.4, .1, .2)); v.ponto('fasc', () => v3(5.1, -2.3, .4)); v.ponto('piv', () => v3(8.15, -2.6, .4)); return t => { po(t); H.rotation.z = .02 * sin(t * .9); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const gimnospermasEAngiospermas: Mergulho = {
  id: 'summary-biologia-plantas-terrestres-ii-gimnospermas-e-angiospermas', materia: 'biologia', nome: 'Da pinha à flor', orgaos: ['pinheiro', 'pinha', 'galho-pinheiro', 'galho-pinheiro2', 'hibisco', 'cerejeira', 'abacate', 'vagem', 'beija-flor', 'arvore', 'milho'],
  atos: [
    { trilho: 'Pinheiros', quando: 'Manhã fria', onde: 'Num pinheiral', titulo: ['Altas, secas', 'e sem flor.'], tom: 'campo', lugar: pinheiral, dura: 14,
      texto: 'Pinheiros, araucárias, ciprestes e cicas são gimnospermas. Têm vasos, crescem muito e vivem longe da água, porque já produzem pólen e semente. O xilema delas é feito de traqueídes, células finas que conduzem e sustentam ao mesmo tempo.',
      gancho: 'Onde ficam os gametas?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Pinheiro', em: 'pinheiro', d: 4, nota: 'A árvore é o esporófito, diploide. O gametófito encolheu e mora nela.' }, { t: 'Cones verdes', em: 'cone', d: 4, nota: 'Também chamados estróbilos. Não são flores nem frutos.' }, { t: 'Pinha madura', em: 'pinha', d: 4, nota: 'É o cone feminino, depois de secar e abrir as escamas.' }],
      previsao: { pergunta: 'O pinhão da araucária é o quê?', opcoes: ['Semente', 'Fruto'], certa: 0, porque: 'Fruto vem do ovário da flor, e a araucária não tem flor. O pinhão é a própria semente, com sua reserva.' } },
    { trilho: 'Pólen', quando: 'Na primavera', onde: 'Entre dois galhos', titulo: ['O gameta', 'viaja no vento.'], tom: 'campo', lugar: vento, dura: 14,
      texto: 'O cone masculino solta nuvens de pólen. Cada grão carrega o gametófito masculino, e o vento o leva até o cone feminino. Lá ele cria um tubo e entrega o gameta ao óvulo. Ninguém precisa nadar: a fecundação deixou de depender da chuva.',
      gancho: 'E o óvulo, vira o quê?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Cone masculino', em: 'macho', d: 4, nota: 'Pequeno e passageiro. Produz pólen aos milhões.' }, { t: 'Grão de pólen', em: 'polen', d: 4, nota: 'No pinheiro, tem dois sacos de ar que ajudam a flutuar.' }, { t: 'Cone feminino', em: 'femea', d: 4, nota: 'Guarda os óvulos na base das escamas, sem ovário em volta.' }] },
    { trilho: 'Semente nua', quando: 'Dois anos depois', onde: 'Entre as escamas', titulo: ['Sem casca de fruto,', 'pronta para cair.'], tom: 'mata', lugar: nua, dura: 14,
      texto: 'O óvulo fecundado vira semente: um embrião com alimento e casca. Ela fica exposta sobre a escama, sem nada em volta. Gimnosperma quer dizer isso: semente nua. A semente espera a hora certa, e o esporo nunca teve essa reserva.',
      gancho: 'E quem embrulha a semente?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Escama', em: 'escama', d: 4, nota: 'Fecha na umidade e abre no tempo seco, soltando as sementes.' }, { t: 'Semente', em: 'semente', d: 4, nota: 'Embrião 2n e reserva haploide, que vem do gametófito feminino.' }, { t: 'Asa', em: 'asa', d: 4, nota: 'Faz a semente girar e cair longe da árvore mãe.' }] },
    { trilho: 'Flor', quando: 'De manhã', onde: 'Num jardim', titulo: ['Um convite', 'com néctar dentro.'], tom: 'campo', lugar: flor, dura: 14,
      texto: 'As angiospermas têm flor. Pétalas, cheiro e néctar atraem abelhas, morcegos e beija-flores, que levam o pólen de uma planta a outra. Nos estames fica o pólen. No centro, o carpelo recebe o grão no estigma e guarda os óvulos no ovário.',
      gancho: 'O que o pólen faz lá dentro?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Pétalas', em: 'petala', d: 4, nota: 'O conjunto delas é a corola. Flor de vento quase não tem.' }, { t: 'Estames e estigma', em: 'estames', d: 4, nota: 'No hibisco, os estames cercam a haste que termina no estigma.' }, { t: 'Polinizador', em: 'bicho', d: 4, nota: 'Busca o néctar e sai com pólen grudado na cabeça.' }] },
    { trilho: 'Dupla fecundação', quando: 'Horas depois', onde: 'Dentro do óvulo', titulo: ['Dois gametas,', 'dois destinos.'], tom: 'torax', lugar: dupla, dura: 14,
      texto: 'O tubo polínico desce até o óvulo com dois gametas. Um se une à oosfera e forma o zigoto, 2n, que será o embrião. O outro se une aos dois núcleos polares e forma o endosperma, 3n, a comida do embrião. Só as angiospermas fazem isso.',
      gancho: 'E o ovário em volta?', planos: plano, retrato: .72,
      rotulos: [{ t: 'Tubo polínico', em: 'tubo', d: 4, nota: 'Cresce por dentro do carpelo e entra pela micrópila.' }, { t: 'Oosfera → zigoto 2n', em: 'zigoto', d: 4, nota: 'Um n do pólen mais um n da oosfera: 2n. Daqui sai a planta nova.' }, { t: 'Polares → 3n', em: 'endosperma', d: 4, nota: 'n + n + n = 3n. É o amido do trigo, do milho e do arroz.' }] },
    { trilho: 'Fruto', quando: 'Meses depois', onde: 'No pomar', titulo: ['O ovário', 'virou isca.'], tom: 'campo', lugar: fruto, dura: 14,
      texto: 'Depois da fecundação, o óvulo vira semente e o ovário vira fruto. Ele protege e espalha: um bicho come a polpa e larga a semente longe. Fruto não precisa ser doce. Vagem, tomate e grão de milho também são. No morango e no caju, a polpa vem de outra parte da flor.',
      gancho: 'Toda flor é igual?', planos: plano, retrato: .74,
      rotulos: [{ t: 'Flor', em: 'flor', d: 4, nota: 'As pétalas caem. O ovário fica e começa a crescer.' }, { t: 'Fruto', em: 'polpa', d: 4, nota: 'A parede do ovário transformada. No abacate, é o que se come.' }, { t: 'Semente', em: 'semente', d: 4, nota: 'O óvulo fecundado: casca, reserva e embrião.' }] },
    { trilho: 'Dois grupos', quando: 'Lado a lado', onde: 'Num canteiro', titulo: ['A raiz já conta', 'quem é quem.'], tom: 'mata', lugar: grupos, dura: 14,
      texto: 'Milho, arroz e orquídea são monocotiledôneas. Feijão, hibisco e laranjeira são eudicotiledôneas. O nome vem dos cotilédones do embrião: um ou dois. Folha, raiz, caule e flor também mudam.',
      gancho: '', planos: plano, retrato: .74,
      rotulos: [{ t: 'Monocotiledônea', em: 'mono', d: 4, nota: 'Nervuras paralelas, flor em múltiplos de 3, vasos espalhados no caule.' }, { t: 'Eudicotiledônea', em: 'eudi', d: 4, nota: 'Nervuras em rede, flor em 4 ou 5, vasos em anel com câmbio.' }, { t: 'Raiz fasciculada', em: 'fasc', d: 4, nota: 'Muitas raízes finas do mesmo tamanho. Segura bem o solo.' }, { t: 'Raiz pivotante', em: 'piv', d: 4, nota: 'Uma principal, funda, com ramos laterais.' }] },
  ],
  fecho: 'Gimnosperma tem semente nua. Angiosperma tem flor, fruto e dupla fecundação: zigoto 2n e endosperma 3n.',
};
