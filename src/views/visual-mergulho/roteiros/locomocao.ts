import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { nuvem, passeio } from '../pecasMembrana';
import { braco, caranguejo, corpoAoMeio, joelho, minhoca, ponte, sarcomeros } from '../pecasLocomocao';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;
/** Sobe, segura e desce: o vaivém de um músculo que trabalha. */
const vaivem = (c: number) => suave(c / .3) * (1 - suave((c - .62) / .3));

const terra: Lugar = v => {
  const M = minhoca(v, 1.4, -9, 11.5, { em: [-1.2, -.6, 0], gira: [0, .1, .04] });
  const n = 420, graos = Array.from({ length: n }, () => { const a = v.entre(0, 6.28), r = v.entre(3.3, 9.5); return v3(v.entre(-13, 19), Math.cos(a) * r, -Math.abs(Math.sin(a) * r) - .6); });
  v.muitas(v.proteina(.5, 6, 5), { cor: '#7c5638', mancha: '#3e2818', manchas: .7, relevo: .3, grao: 1.4, contorno: .35, borda: '#e8b888', lustro: .1 }, n, (i, o) => { o.position.copy(graos[i]); o.scale.setScalar(v.entre(.35, 1.7)); o.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); });
  v.ponto('circular', () => M.em((M.c1 + M.c2) / 2, .85, .3)); v.ponto('longo', () => M.em((M.c2 + M.c3) / 2, .8, .3)); v.ponto('liquido', () => M.em(M.c3 + 1.6, .6, .5)); v.ponto('pele', () => M.em(M.c1 - 1.6, 1, .2));
  return t => { M.vaga.value = -t * .9; };
};

const praia: Lugar = v => {
  const C = caranguejo(v, 13.5, { em: [4.6, -.4, 0], gira: [.22, -.32, 0] }), bolhas = nuvem(v, bola(1, 10), '#c8f0ff', 46, .3), b0 = Array.from({ length: 46 }, () => ({ x: v.entre(-6, 15), z: v.entre(-9, 3), u: v.sorte(), r: v.entre(.04, .13) }));
  const areia = v.muitas(bola(1, 6), { cor: '#c8a878', mancha: '#8c6c48', manchas: .6, relevo: .2, contorno: .3, borda: '#fff0d0' }, 500, (i, o) => { o.position.set(v.entre(-12, 20), -5.4 + v.entre(-.4, .1), v.entre(-14, 6)); o.scale.setScalar(v.entre(.12, .5)); o.scale.y *= .5; }); areia.name = 'areia';
  v.ponto('casca', () => C.bicho.localToWorld(v3(.4, 1.9, 1.6))); v.ponto('junta', () => C.bicho.localToWorld(v3(3.9, .9, 2.2))); v.ponto('velha', () => C.velha.localToWorld(v3(-1.2, 2.1, -.4)));
  return t => {
    const c = ciclo(t, .045, .56), solta = trecho(c, .16, .6), vai = 1 - trecho(c, .9, .99), cresce = trecho(c, .45, .85);
    C.bicho.scale.setScalar(mistura(.86, 1, cresce * vai + (1 - vai))); C.bicho.position.set(0, .06 * Math.sin(t * .8), solta * .9 * vai); C.mole.value = trecho(c, .12, .3) * (1 - trecho(c, .72, .92));
    C.velha.visible = c > .1 && c < .985; C.velha.scale.setScalar(.88); C.velha.position.set(-.5 * solta, solta * 1.9, -3.6 * solta); C.velha.rotation.set(-.4 * solta, .1 * solta, 0); C.velha.traverse(o => { const m = (o as THREE.Mesh).material as THREE.ShaderMaterial | undefined; if (m && 'uniforms' in m && m.uniforms?.some) m.uniforms.some.value = 1.05 * Math.max(1 - trecho(c, .1, .2), trecho(c, .9, .98)); });
    bolhas(t, (i, p) => { const x = b0[i], u = (x.u + t * .05) % 1; p.set(x.x + Math.sin(t + i) * .15, -5.2 + u * 11, x.z); return x.r * suave(u * 6) * suave((1 - u) * 6) * 1; });
  };
};

const corpo: Lugar = v => {
  const H = 25, C = corpoAoMeio(v, H, { em: [4.6, -5.1, 0] }), k = H / 74.95, em = (x: number, y: number, z: number) => () => C.localToWorld(v3((x - 1.185) * k, (y + 9.06) * k, (z + .31) * k));
  v.multidao(['#4a6c8c', '#6c8cb0'], 40, 14, 26, .2);
  v.ponto('axial', em(3.2, 3.4, 5)); v.ponto('apendicular', em(10.4, -1, 2)); v.ponto('musculo', em(-6, 9, 4)); v.ponto('cranio', em(1.6, 22, 5));
  return t => { C.rotation.y = -.12 + Math.sin(t * .22) * .42; };
};

const junta: Lugar = v => {
  const J = joelho(v, 19, { em: [4.7, .2, 0], gira: [0, .55, 0] }), oleo = nuvem(v, bola(1, 12), '#ffe08a', 90, .35), o0 = Array.from({ length: 90 }, () => ({ a: v.entre(0, 6.28), r: v.entre(2, 2.9), y: v.entre(-1, 1), u: v.sorte() }));
  const saco = v.casca(bola(1, 40), { cor: '#ffd98a', relevo: .1, grao: .6, opaco: .1, contorno: 1.15, borda: '#fff4d0', lustro: 1, mole: .08, onda: .4 }, { em: [-.3, -.2, 0], escala: [3.1, 2.2, 3], pai: J });
  v.ponto('cartilagem', () => J.localToWorld(v3(-.9, -.1, 2.35))); v.ponto('ligamento', () => J.localToWorld(v3(-1.2, -1.2, 2.6))); v.ponto('tendao', () => J.localToWorld(v3(2.7, 1.4, 0))); v.ponto('liquido', () => J.localToWorld(v3(1.6, -1.6, 1.8)));
  return t => { J.rotation.y = .5 + Math.sin(t * .24) * .45; saco.rotation.y = t * .05; oleo(t, (i, p) => { const x = o0[i], a = x.a + t * .12; p.set(Math.cos(a) * x.r - .3, x.y * .9 - .3 + .2 * Math.sin(t * .5 + i), Math.sin(a) * x.r); J.localToWorld(p); return .035 + .035 * x.u; }); };
};

const dobra: Lugar = v => {
  const B = braco(v, .43, { em: [2.5, -2.7, 0], gira: [0, -.25, 0] }); v.multidao(['#a84850', '#c86c68'], 40, 14, 26, .2);
  v.ponto('biceps', () => B.localToWorld(v3(1.1, 3.1, .2))); v.ponto('triceps', () => B.localToWorld(v3(-.9, 2.4, .7))); v.ponto('osso', () => B.naMao(2.2, -7.5, .8)); v.ponto('tendao', () => B.localToWorld(v3(.75, .7, .1)));
  return t => { const c = vaivem(ciclo(t, .13, .5)); B.dobra.value = mistura(.12, 1.75, c); B.puxao.value = c; };
};

const fibra: Lugar = v => {
  const S = sarcomeros(v, { em: [4.2, 0, 0], gira: [.16, .34, .02] }); let L = 5; v.multidao(['#6c4a9c', '#9c5080'], 50, 12, 24, .22);
  v.ponto('z', () => S.localToWorld(v3(L * .5, 3.05, .4))); v.ponto('actina', () => S.localToWorld(v3(L * .5 - 1.1, 1.25, 1.5))); v.ponto('miosina', () => S.localToWorld(v3(-.3, -.65, 1))); v.ponto('sarcomero', () => S.localToWorld(v3(0, 3.05, .4)));
  // Cada fino tem 2,75 e o grosso 3,9: de 6,6 a 4,9 eles só se sobrepõem mais.
  return t => { L = mistura(6.9, 5.4, vaivem(ciclo(t, .12, .1))); S.mover(L);  };
};

const motor: Lugar = v => {
  const P = ponte(v, { em: [4.4, .5, 0], gira: [.12, .3, 0] }), T = 7.2, PRESA = .42, A = 1.5, ca = nuvem(v, bola(.13, 8), '#ff7a2c', 40, .8), c0 = Array.from({ length: 40 }, () => v3(v.entre(-7, 13), v.entre(2.8, 7), v.entre(-4, 2))); v.multidao(['#3c7c6c', '#5a9c8c'], 40, 12, 24, .22);
  v.ponto('calcio', () => P.fio.localToWorld(v3(.9, 1.3, .4))); v.ponto('cabeca', () => P.cabecas[4].g.localToWorld(v3(.5, 2.1, .5))); v.ponto('atp', P.cabecas[3].atp); v.ponto('actina', () => P.localToWorld(v3(-3.4, 2.3, .6)));
  return (t, f) => {
    const liga = trecho(f, .04, .22), corre = t * A / (PRESA * T); P.soltarCalcio(liga); P.fio.position.x = -((corre * liga) % P.volta);
    // Presa, a ponta anda na velocidade do filamento; solta, volta por baixo e se arma outra vez.
    P.cabecas.forEach(({ g, atp }, i) => { const c = (t / T + i * .618) % 1, presa = c < PRESA, u = presa ? c / PRESA : (c - PRESA) / (1 - PRESA), dx = presa ? A * (.5 - u) : A * (-.5 + suave(u * 1.3)), baixa = (presa ? 0 : .62 * Math.sin(Math.PI * Math.min(1, u * 1.02))) + (1 - liga) * .7; g.rotation.z = -Math.asin(dx * liga / P.ALT); g.position.y = -2.35 - baixa; const chega = presa ? trecho(u, .8, 1) : 1 - trecho(u, .45, .75); atp.visible = chega > .02 && liga > .5; atp.scale.setScalar(Math.max(.001, chega)); atp.position.set(mistura(2.4, .55, presa ? trecho(u, .8, 1) : 1), P.ALT - .5 - (presa ? (1 - trecho(u, .8, 1)) * .8 : 0), .6); });
    ca(t, (i, p) => { p.copy(c0[i]).add(passeio(i, t, .3)); return 1; });
  };
};

export const locomocao: Mergulho = {
  id: 'summary-biologia-fisiologia-da-sustentacao-e-da-locomocao', materia: 'biologia', nome: 'Do esqueleto à miosina', orgaos: ['caranguejo', 'corpo', 'joelho', 'braco'],
  atos: [
    { trilho: 'Hidrostático', quando: 'Sem osso nenhum', onde: 'Uma minhoca, camada por camada', titulo: ['O esqueleto', 'feito de água.'], tom: 'bancada', lugar: terra, dura: 12,
      texto: 'Líquido quase não se comprime. A minhoca usa isso: quando o músculo circular aperta, o corpo afina e se alonga; quando o longitudinal encurta, engrossa e puxa o resto. A onda corre e ela avança. É barato, mas não sustenta um corpo grande fora da água.',
      gancho: 'E se a sustentação ficar por fora?',
      planos: [{ u: 0, de: [-2, 3, 21], para: [2.6, 0, 0] }, { u: .5, de: [3, 2, 17], para: [4, -1, 0] }, { u: 1, de: [6, 1.6, 14], para: [5, -.8, 0] }], retrato: .85,
      rotulos: [{ t: 'Pele', em: 'pele', d: 5, nota: 'Cada anel é um segmento. Cerdas finas prendem o corpo no solo enquanto o resto é puxado.' }, { t: 'Músculo circular', em: 'circular', d: 5, nota: 'Dá a volta no corpo. Contraído, afina e alonga aquele trecho.' }, { t: 'Músculo longitudinal', em: 'longo', d: 5, nota: 'Corre ao comprido. Contraído, encurta e engrossa: faz o contrário do circular.' }, { t: 'Líquido do celoma', em: 'liquido', d: 5, nota: 'É contra ele que os músculos trabalham. Anêmonas e lesmas usam o mesmo princípio.' }] },
    { trilho: 'Exoesqueleto', quando: 'A cada muda', onde: 'Um caranguejo trocando de casca', titulo: ['Uma armadura', 'que não cresce.'], tom: 'agua', lugar: praia, dura: 13,
      texto: 'A casca de quitina protege, segura a água do corpo e dá apoio aos músculos. Só que ela não cresce. Para aumentar de tamanho, o animal sai inteiro da casca velha e fica mole e indefeso até a nova endurecer. Num bicho enorme, isso não funcionaria.',
      gancho: 'E por dentro, o que muda?',
      planos: [{ u: 0, de: [0, 3, 21], para: [3, .4, 0] }, { u: .5, de: [2, 3, 17.5], para: [4, -.7, 0] }, { u: 1, de: [5, 2.4, 15], para: [4.4, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Corpo ainda mole', em: 'casca', d: 5, nota: 'Ele incha com água para esticar a casca nova antes que ela endureça.' }, { t: 'Articulação', em: 'junta', d: 5, nota: 'A quitina é fina nas juntas. É o que dá nome aos artrópodes: pés articulados.' }, { t: 'Casca velha', em: 'velha', d: 5, nota: 'O peso da casca cresce mais rápido que a força dos músculos. Daí o limite de tamanho em terra.' }],
      previsao: { pergunta: 'Por que não existe um caranguejo terrestre do tamanho de um boi?', opcoes: ['A casca pesaria demais', 'Faltaria alimento'], certa: 0, porque: 'A casca precisaria engrossar muito mais do que os músculos aguentam, e na muda o corpo desabaria sem apoio.' } },
    { trilho: 'Endoesqueleto', quando: 'Cresce com o corpo', onde: 'Metade músculo, metade osso', titulo: ['O osso', 'está vivo.'], tom: 'citosol', lugar: corpo, dura: 12,
      texto: 'São cerca de 206 ossos por dentro, com os músculos presos em volta. Osso não é pedra: tem vasos, nervos e obra o tempo todo. Osteoblastos depositam matriz e osteoclastos a retiram. Por isso ele cresce sem muda, cicatriza e serve de reserva de cálcio.',
      gancho: 'Como um osso se liga ao outro?',
      planos: [{ u: 0, de: [2, -6, 20], para: [3, -5, 0] }, { u: .5, de: [3, 1, 21], para: [4, .2, 0] }, { u: 1, de: [4, 2.4, 15], para: [4, 1.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Crânio', em: 'cranio', d: 5, nota: 'Suturas imóveis: são sinartroses. Protegem o encéfalo.' }, { t: 'Esqueleto axial', em: 'axial', d: 5, nota: 'Crânio, coluna, costelas e esterno: o eixo do corpo.' }, { t: 'Esqueleto apendicular', em: 'apendicular', d: 5, nota: 'Braços, pernas e as cinturas escapular e pélvica, que os prendem ao eixo.' }, { t: 'Músculo esquelético', em: 'musculo', d: 5, nota: 'Estriado e voluntário. O do coração é estriado, mas involuntário; o liso não tem estrias.' }] },
    { trilho: 'Articulação', quando: 'A cada passo', onde: 'O joelho por dentro', titulo: ['Onde os ossos', 'não se tocam.'], tom: 'citosol', lugar: junta, dura: 12,
      texto: 'O joelho é uma diartrose, a articulação que se move. Entre os ossos há cartilagem lisa e uma película de líquido sinovial, então nada raspa. O ligamento prende osso a osso e segura a junta. O tendão prende músculo a osso e transmite a força.',
      gancho: 'E quem faz a força?',
      planos: [{ u: 0, de: [1, 2, 20], para: [3.2, .4, 0] }, { u: .5, de: [2.6, 1, 18], para: [4, -.8, 0] }, { u: 1, de: [4, .6, 14], para: [4.2, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Cartilagem', em: 'cartilagem', d: 4, nota: 'Cobre as pontas dos ossos. Não tem vasos, por isso se recupera mal.' }, { t: 'Ligamento', em: 'ligamento', d: 4, nota: 'Osso com osso. É o que se rompe numa torção.' }, { t: 'Tendão da patela', em: 'tendao', d: 4, nota: 'Vem do músculo da coxa e puxa a tíbia. Entre a patela e a tíbia, muitos livros o chamam de ligamento patelar.' }, { t: 'Líquido sinovial', em: 'liquido', d: 4, nota: 'Lubrifica a junta e leva nutrientes à cartilagem.' }] },
    { trilho: 'Par antagônico', quando: 'Ao dobrar o braço', onde: 'Bíceps e tríceps', titulo: ['Músculo só puxa,', 'nunca empurra.'], tom: 'citosol', lugar: dobra, dura: 11,
      texto: 'Para dobrar o braço, o bíceps encurta e puxa o antebraço. Para esticar, ele não consegue empurrar de volta: quem age é o tríceps, do outro lado, que puxa o osso no sentido contrário. Enquanto um contrai, o outro relaxa. Por isso os músculos vêm em pares.',
      gancho: 'O que encurta dentro do músculo?',
      planos: [{ u: 0, de: [2, 1, 23], para: [4.2, .2, 0] }, { u: .5, de: [3, .6, 19], para: [4.4, -.7, 0] }, { u: 1, de: [3.4, .8, 15], para: [4, 0, 0] }], retrato: .85,
      rotulos: [{ t: 'Bíceps: flexor', em: 'biceps', d: 5, nota: 'Ao contrair, fica mais curto e mais grosso. É o volume que se vê no braço dobrado.' }, { t: 'Tríceps: extensor', em: 'triceps', d: 5, nota: 'Prende-se atrás do cotovelo, na ulna. Quando encurta, estica o braço.' }, { t: 'Tendão', em: 'tendao', d: 5, nota: 'Liga o músculo ao osso. Quase não estica, então nada da força se perde.' }, { t: 'Rádio e ulna', em: 'osso', d: 5, nota: 'Funcionam como alavanca: um encurtamento pequeno do bíceps vira um movimento grande da mão.' }] },
    { trilho: 'Sarcômero', quando: 'Em cada contração', onde: 'Dentro da fibra muscular', titulo: ['Nada encurta.', 'Tudo desliza.'], tom: 'nervo', lugar: fibra, dura: 11,
      texto: 'Dentro da fibra há milhares de sarcômeros em fila. Cada um vai de uma linha Z a outra. Na contração, os filamentos finos entram por entre os grossos e as linhas Z se aproximam. Repare: actina e miosina continuam do mesmo tamanho. Só o sarcômero encurta.',
      gancho: 'Quem puxa a actina?',
      planos: [{ u: 0, de: [0, 2, 21], para: [3, 0, 0] }, { u: .5, de: [2, 1.4, 17], para: [4, -.8, 0] }, { u: 1, de: [4.4, 1, 13], para: [4.2, -.5, 0] }], retrato: .85,
      rotulos: [{ t: 'Linha Z', em: 'z', d: 5, nota: 'Onde a actina se prende. Marca o fim de um sarcômero e o começo do próximo.' }, { t: 'Actina', em: 'actina', d: 5, nota: 'Filamento fino. É ele que desliza em direção ao centro.' }, { t: 'Miosina', em: 'miosina', d: 5, nota: 'Filamento grosso, cheio de cabeças. O arranjo dos dois forma as estrias vistas ao microscópio.' }],
      previsao: { pergunta: 'Sem ATP, o músculo fica mole ou travado?', opcoes: ['Mole', 'Travado'], certa: 1, porque: 'O ATP é o que solta a miosina da actina. Sem ele, as duas ficam presas: é o rigor mortis.' } },
    { trilho: 'Ponte e ATP', quando: 'Milésimos de segundo', onde: 'Entre a actina e a miosina', titulo: ['O ATP serve', 'para soltar.'], tom: 'citosol', lugar: motor, dura: 13,
      texto: 'O cálcio se prende à troponina e a fita azul sai da frente. A cabeça da miosina agarra a actina, gira e puxa. Para soltar, precisa de um novo ATP, que também a arma para o próximo golpe.',
      gancho: '',
      planos: [{ u: 0, de: [0, 2, 21], para: [3, .4, 0] }, { u: .5, de: [2.4, 1, 16], para: [4, -.7, 0] }, { u: 1, de: [4, .6, 14], para: [4.2, -.6, 0] }], retrato: .85,
      rotulos: [{ t: 'Cálcio na troponina', em: 'calcio', d: 5, nota: 'Vem do retículo sarcoplasmático, depois que a acetilcolina excita a fibra.' }, { t: 'Cabeça da miosina', em: 'cabeca', d: 5, nota: 'O golpe de força: gira e arrasta a actina para o centro do sarcômero.' }, { t: 'ATP', em: 'atp', d: 5, nota: 'Sem ele a ponte não se desfaz. Depois da morte acaba o ATP e o corpo enrijece.' }, { t: 'Actina', em: 'actina', d: 5, nota: 'Desliza sem mudar de tamanho, puxada por muitas cabeças que se revezam.' }] },
  ],
  fecho: 'Músculo só puxa, então precisa de um par. E o ATP solta a miosina: sem ele, o músculo trava.',
};
