import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { dnaMutante, girafa, membro, sumir, tentilhao } from '../pecasEvolucao';

const { sin, cos, PI, sqrt } = Math, ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

/** Barranco em camadas: cada faixa é um tempo, e a de baixo é a mais antiga. */
const barranco: Lugar = v => {
  const g = new THREE.PlaneGeometry(34, 20, 200, 160); v.malha(g, { cor: '#8a6a4a', mancha: '#4c3524', manchas: .6, relevo: .9, grao: .8, contorno: .08, lustro: .06,
    forma: 'vec3 forma(vec3 p) { float y = p.y + .35 * sin(p.x * .3) + .12 * sin(p.x * 1.1); float f = fract(y * .55); return vec3(p.xy, p.z + .55 * smoothstep(0., .18, f) * smoothstep(1., .7, f) + .18 * sin(p.x * 2.1 + y * 3.)); }',
    pinta: 'float y = vP.y + .35 * sin(vP.x * .3) + .12 * sin(vP.x * 1.1); float n = floor(y * .55); float s = fract(sin(n * 12.9) * 43.7); cor *= mix(vec3(.62, .56, .55), vec3(1.5, 1.22, .9), s); cor *= .75 + .5 * g.r; cor *= .55 + .45 * smoothstep(0., .1, fract(y * .55));' }, { em: [4, 0, -2.6] });
  const tri = criatura(v, 'trilobita', 4.9, { em: [3.5, -1.05, -.5], gira: [.95, .1, .35] }, { relevo: .1, grao: 5, contorno: .3, lustro: .35, luz: .1 }), amo = criatura(v, 'amonite', 3.1, { em: [6.7, 1.05, -.5], gira: [.2, -.35, .2] }, { relevo: .1, grao: 5, contorno: .3, lustro: .3 }), po = poeira(v, 70, '#ffe0b0', .035);
  v.ponto('trilobita', () => v3(3.6, -.7, .7)); v.ponto('amonite', () => v3(6.8, 1.3, .5)); v.ponto('camada', () => v3(7.7, -1.7, -1.6));
  return t => { po(t); tri.rotation.z = .35 + sin(t * .2) * .03; amo.rotation.y = -.35 + sin(t * .25) * .08; };
};

/** O raciocínio de Lamarck em fila: avó, mãe e filha, cada uma com um pouco mais de pescoço. */
const lamarck: Lugar = v => {
  const y = -2.8; chao(v, y, '#b08a4c', '#7a5a2c'); const arv = criatura(v, 'acacia', 13, { em: [8.6, 0, -2.6], gira: [0, .6, 0] }, { relevo: .1, grao: 3, contorno: .2, lustro: .1 }); encosta(arv, y);
  const F = [{ value: .52 }, { value: .3 }, { value: .06 }], X = [2.9, 4.9, 6.8], G = X.map((x, i) => { const g = girafa(v, 5.1, F[i], { em: [x, 0, [.6, 0, -.5][i]], gira: [0, 1.35, 0] }); encosta(g, y); return g; }), po = poeira(v, 60, '#ffe0a0', .035);
  v.ponto('avo', () => v3(3.7, -.35, .6)); v.ponto('mae', () => v3(5.9, .15, .2)); v.ponto('filha', () => v3(8.2, .75, -.3));
  return t => { po(t); F.forEach((f, i) => { f.value = [.52, .3, .06][i] + sin(t * .9 + i) * .02; }); G.forEach((g, i) => { g.rotation.y = 1.35 + sin(t * .3 + i * 2) * .05; }); };
};

/** O de Darwin: todas nascem diferentes, e as folhas altas escolhem. */
const darwin: Lugar = v => {
  const y = -2.8; chao(v, y, '#a88a50', '#6e5a2c'); const arv = criatura(v, 'acacia', 14, { em: [5.4, 0, -3.2], gira: [0, 2, 0] }, { relevo: .1, grao: 3, contorno: .2, lustro: .1 }); encosta(arv, y);
  const Q = [[2.7, .36, 1, 1.4], [4.1, 0, -.8, 1.2], [5.3, .52, 1.2, 1.7], [6.7, .06, -.7, 1.1], [7.9, .44, .6, 1.85]] as const, G = Q.map(([x, f, z, gira]) => { const g = girafa(v, 4.6, { value: f }, { em: [x, 0, z], gira: [0, gira, 0] }); encosta(g, y); return g; }), po = poeira(v, 60, '#ffe0a0', .035);
  // Quem comeu melhor deixou filhotes, e eles já nascem com o pescoço dos pais.
  const F = [[2.5, .02, .9, 1.3], [5.2, .05, 1.2, 1.6], [7.7, 0, .7, 1.8]].map(([x, f, z, gira]) => { const g = girafa(v, 2.9, { value: f }, { em: [x, 0, z], gira: [0, gira, 0] }); encosta(g, y); return g; });
  v.ponto('alta', () => v3(5.3, .75, -.7)); v.ponto('baixa', () => v3(5.95, -.7, 1.3)); v.ponto('folhas', () => v3(6.6, 1.7, -2.6));
  return t => { po(t); const c = ciclo(t, .055, .2), k = trecho(c, .3, .42) * (1 - trecho(c, .93, 1)), nasce = trecho(c, .5, .66) * (1 - trecho(c, .9, .96)); G.forEach((g, i) => { g.rotation.y = Q[i][3] + sin(t * .3 + i * 2) * .06; if (Q[i][1] > .3) sumir(g, k); }); F.forEach((g, i) => { g.rotation.y = [1.3, 1.6, 1.8][i] + sin(t * .5 + i) * .1; sumir(g, 1 - nasce); }); };
};

/** Gaveta de museu: três tentilhões com bicos de fundura diferente. */
const gaveta: Lugar = v => {
  const pano = new THREE.PlaneGeometry(26, 16, 60, 40); v.malha(pano, { cor: '#33453f', mancha: '#1d2c28', manchas: .5, relevo: .35, grao: 6, contorno: .05, lustro: .05, pinta: 'cor *= .92 + .1 * sin(vP.x * 60.) * sin(vP.y * 60.);' }, { em: [4, 0, -1.3] });
  const Y = [.95, -.65, -2.25], B = [-.22, .06, .42], G = Y.map((y, i) => tentilhao(v, 5.1, B[i], { em: [5.75, y, -.35], gira: [.12, .12, 0] }));
  v.muitas(bola(.075, 8), { cor: '#ffffff', relevo: .3, grao: 5, contorno: .5, lustro: .3 }, 46, (i, o, c) => { const mole = i < 34, a = v.entre(0, 6.28), r = sqrt(v.sorte()); o.position.set(2.65 + cos(a) * r * .4, (mole ? .95 : -2.25) + sin(a) * r * .36, -.95 + v.entre(0, .12)); o.scale.setScalar(mole ? v.entre(.5, .8) : v.entre(1.6, 2.1)); c.set(mole ? '#d8b878' : '#7a5230'); }); const po = poeira(v, 40, '#ffe8c0', .03);
  v.ponto('fino', () => v3(3.6, 1, .1)); v.ponto('fundo', () => v3(3.6, -2.15, .1)); v.ponto('duras', () => v3(2.65, -2.2, -.7));
  return t => { po(t); G.forEach((g, i) => { g.rotation.x = .12 + sin(t * .4 + i * 1.6) * .07; }); };
};

/** O mesmo braço quatro vezes, com cada osso na sua cor. */
const bracos: Lugar = v => {
  const M = [membro(v, 'braco-humano', 5.2, { em: [2.95, -.5, 0] }), membro(v, 'asa-morcego', 5.6, { em: [4.95, -.4, -.5] }), membro(v, 'nadadeira-baleia', 5.2, { em: [7, -.7, 0] }), membro(v, 'pata-cavalo', 4.9, { em: [8.5, -.8, 0] })], po = poeira(v, 60, '#ffe8c0', .035);
  v.ponto('umero', () => M[0].localToWorld(v3(-.2, 1.5, .2))); v.ponto('antebraco', () => M[2].localToWorld(v3(.1, 1, .2))); v.ponto('dedo', () => M[1].localToWorld(v3(1.3, .55, .1))); v.ponto('casco', () => M[3].localToWorld(v3(-.2, -2.1, .2)));
  return t => { po(t); M.forEach((m, i) => { m.rotation.y = [.2, .1, 0, -.35][i] + sin(t * .35 + i) * .2; }); };
};

/** Bactérias e antibiótico: as douradas já eram resistentes antes de o remédio chegar. */
const remedio: Lugar = v => {
  const n = 96, forma = new THREE.CapsuleGeometry(.2, .52, 10, 22), P = Array.from({ length: n }, (_, i) => { const c = i % 12, l = i / 12 | 0; return { p: v3(1.7 + c * .66 + v.entre(-.16, .16), -2.95 + l * .6 + v.entre(-.14, .14), v.entre(-1.1, .5)), a: v.entre(0, 6.28), forte: i === 40 || i === 57 || i === 77, d: 0, f: v.sorte() }; });
  const fortes = P.filter(q => q.forte); P.forEach(q => { q.d = Math.min(...fortes.map(f => f.p.distanceTo(q.p))); });
  const o = new THREE.Object3D(), faz = (cor: string, mancha: string, borda: string) => v.muitas(forma.clone(), { cor, mancha, manchas: .5, relevo: .22, grao: 2.6, contorno: .9, borda, lustro: .6, luz: cor === '#ff9a10' ? .3 : .06 }, n, () => {}), azul = faz('#5c9ad0', '#2c5a94', '#d8f0ff'), ouro = faz('#ff9a10', '#d85a00', '#ffe28a'), rem = v.muitas(v.proteina(.085, 8, 3), { cor: '#f0608a', relevo: .2, contorno: .9, borda: '#ffe0ea', luz: .3 }, 90, () => {}), R = Array.from({ length: 90 }, () => ({ x: v.entre(1, 9.6), y: v.entre(-3.4, 2.6), z: v.entre(-1, 1.3), f: v.entre(0, 6) }));
  v.multidao(['#4a7aa8', '#3c6a8c'], 40, 11, 24, .3); v.ponto('forte', () => fortes[1].p); v.ponto('fraca', () => P[31].p); v.ponto('remedio', () => { const r = R[4]; return v3(r.x, r.y, r.z); });
  return t => {
    const c = ciclo(t, .055, .69), morre = trecho(c, .3, .46), cresce = trecho(c, .52, .82), volta = 1 - trecho(c, .94, 1);
    P.forEach((q, i) => { o.position.copy(q.p).add(v3(sin(t * .7 + i) * .05, cos(t * .6 + i * 1.3) * .05, 0)); o.rotation.set(.3 * sin(i), .3 * cos(i * 2), q.a + sin(t * .3 + i) * .15); const azulzinha = q.forte ? 0 : Math.max(mistura(1, .001, trecho(morre, q.f * .6, q.f * .6 + .4)), 1 - volta), nasce = q.forte ? 1 : trecho(cresce * 4.6, q.d - .5, q.d + .3) * volta; o.scale.setScalar(Math.max(.001, azulzinha)); o.updateMatrix(); azul.setMatrixAt(i, o.matrix); o.scale.setScalar(Math.max(.001, nasce)); o.updateMatrix(); ouro.setMatrixAt(i, o.matrix); });
    azul.instanceMatrix.needsUpdate = ouro.instanceMatrix.needsUpdate = true; const entra = trecho(c, .16, .3) * volta;
    R.forEach((r, i) => { o.position.set(r.x + sin(t * .5 + r.f) * .25, r.y + cos(t * .4 + r.f) * .25 + (1 - entra) * 5, r.z); o.rotation.set(t * .3 + i, t * .2, 0); o.scale.setScalar(entra + .001); o.updateMatrix(); rem.setMatrixAt(i, o.matrix); }); rem.instanceMatrix.needsUpdate = true;
  };
};

/** O que faltava a Darwin: de onde sai a variação. */
const gene: Lugar = v => {
  const d = dnaMutante(v, 4.9, -.4), po = poeira(v, 50, '#e8d4ff', .03); v.multidao(['#8d6fc8', '#c87a9a'], 40, 11, 24, .26); v.ponto('troca', () => d.onde()); v.ponto('fita', () => v3(7.2, .5, .3));
  return t => { po(t); d.passo(t); };
};

export const evolucaoHistorica: Mergulho = {
  id: 'summary-biologia-evolucao-biologica-construcao-historica', materia: 'biologia', nome: 'Como descobrimos a evolução', orgaos: ['trilobita', 'amonite', 'girafa', 'acacia', 'tentilhao', 'braco-humano', 'asa-morcego', 'nadadeira-baleia', 'pata-cavalo'],
  atos: [
    { trilho: 'Fósseis', quando: 'Antes de 1800', onde: 'Num barranco de rocha em camadas', titulo: ['A rocha guarda', 'quem sumiu.'], tom: 'bancada', lugar: barranco, dura: 12,
      texto: 'Durante séculos, quase todos achavam que as espécies eram fixas: criadas como são, sem mudar. É o fixismo. Mas as rochas mostravam animais que ninguém via vivos. Cuvier explicou os fósseis por catástrofes, sem aceitar que uma espécie virasse outra.',
      gancho: 'Quem propôs a primeira mudança?', planos: vista(18, 14.5, 12.5, [4.9, -.2, 0]), retrato: .82,
      rotulos: [{ t: 'Trilobita', em: 'trilobita', d: 6, nota: 'Artrópode marinho. O grupo desapareceu há cerca de 250 milhões de anos.' }, { t: 'Amonite', em: 'amonite', d: 6, nota: 'Molusco de concha enrolada, parente das lulas, extinto junto com os grandes dinossauros.' }, { t: 'Camada antiga', em: 'camada', d: 6, nota: 'Em geral, quanto mais funda a camada, mais antigo é o que está nela.' }] },
    { trilho: 'Lamarck', quando: 'Em 1809', onde: 'Na savana, como Lamarck imaginou', titulo: ['O pescoço', 'esticado.'], tom: 'bancada', lugar: lamarck, dura: 13,
      texto: 'Lamarck foi o primeiro a propor um mecanismo. Para ele, usar um órgão o desenvolve, e não usar o atrofia. A girafa esticaria o pescoço em busca de folhas, e os filhos já nasceriam com ele maior. Acertou que as espécies mudam. Errou no como: o esforço de uma vida não altera os genes dos gametas.',
      gancho: 'Então o que muda?', planos: vista(20, 16.5, 14.5, [4.9, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Avó', em: 'avo', d: 6, nota: 'Uso e desuso: o órgão muito usado cresceria ao longo da vida.' }, { t: 'Mãe', em: 'mae', d: 6, nota: 'Herança dos caracteres adquiridos: ela já nasceria com o ganho da mãe dela.' }, { t: 'Filha', em: 'filha', d: 6, nota: 'Esta sequência é a hipótese de Lamarck. Ela não acontece na natureza.' }] },
    { trilho: 'Darwin', quando: 'Em 1859', onde: 'Na mesma savana, sem folhas baixas', titulo: ['Já nasceram', 'diferentes.'], tom: 'bancada', lugar: darwin, dura: 14,
      texto: 'Darwin inverte a história. As girafas já nascem com pescoços de vários tamanhos. Quando só restam folhas altas, as de pescoço curto comem menos e deixam menos filhos. Ninguém esticou nada: a população mudou porque uns se reproduziram mais que outros. Wallace chegou à mesma ideia, e os dois a apresentaram juntos em 1858.',
      gancho: 'Dá para ver isso acontecer?', planos: vista(20, 16.5, 14.5, [4.9, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Alcança as folhas', em: 'alta', d: 6, nota: 'Mais apto é quem deixa mais descendentes ali. Não quer dizer mais forte.' }, { t: 'Não alcança', em: 'baixa', d: 6, nota: 'Não some por falta de esforço. Só deixa menos descendentes que as outras.' }, { t: 'Folhas altas', em: 'folhas', d: 7, nota: 'O ambiente não cria o pescoço comprido. Ele só escolhe entre os que já existem.' }] },
    { trilho: 'Tentilhões', quando: 'Na seca de 1977', onde: 'Numa gaveta de aves de Galápagos', titulo: ['Meio milímetro', 'de bico.'], tom: 'bancada', lugar: gaveta, dura: 13,
      texto: 'Os tentilhões de Galápagos ajudaram Darwin a pensar. Um século depois, deu para medir. Em 1977, uma seca acabou com as sementes pequenas em uma das ilhas e sobraram as grandes e duras. Morreu a maior parte das aves, e as de bico mais fundo sobreviveram mais. Na geração seguinte, o bico médio já era maior.',
      gancho: 'E entre bichos bem diferentes?', planos: vista(17, 13.5, 11.8, [4.6, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Bico mais fino', em: 'fino', d: 5, nota: 'Bom para sementes pequenas. É a mesma espécie das outras duas aves da gaveta.' }, { t: 'Bico mais fundo', em: 'fundo', d: 5, nota: 'Quebra semente dura. A diferença foi ampliada aqui para você enxergar.' }, { t: 'Sementes duras', em: 'duras', d: 5, nota: 'Na seca, foram quase a única comida que restou na ilha.' }],
      previsao: { pergunta: 'O bico de cada ave cresceu na seca?', opcoes: ['Sim, cresceu com o uso', 'Não, mudou a média do grupo'], certa: 1, porque: 'Cada ave ficou com o bico que tinha. Mudou quem sobreviveu, e por isso mudou a média.' } },
    { trilho: 'Homologia', quando: 'Comparando esqueletos', onde: 'Entre quatro membros da frente', titulo: ['O mesmo braço,', 'quatro usos.'], tom: 'bancada', lugar: bracos, dura: 13,
      texto: 'Uma pessoa pega, o morcego voa, a baleia nada, o cavalo corre. Por dentro, os mesmos ossos na mesma ordem: um úmero, depois rádio e ulna, depois a mão. Estruturas de mesma origem são homólogas, mesmo com funções diferentes. A explicação mais simples é um ancestral em comum.',
      gancho: 'Isso ainda acontece hoje?', planos: vista(18.5, 15, 13, [5, -.5, 0]), retrato: .78,
      rotulos: [{ t: 'Úmero', em: 'umero', d: 5.4, nota: 'Em laranja nos quatro animais. Na baleia ele é curto e muito grosso.' }, { t: 'Rádio e ulna', em: 'antebraco', d: 5.4, nota: 'Em azul. No cavalo e no morcego, os dois aparecem quase fundidos.' }, { t: 'Dedo do morcego', em: 'dedo', d: 5.4, nota: 'A asa é uma mão de dedos muito compridos, com pele esticada entre eles.' }, { t: 'Dedo do cavalo', em: 'casco', d: 5.4, nota: 'O cavalo apoia o peso em um dedo só. O casco é a unha dele.' }] },
    { trilho: 'Antibiótico', quando: 'Em poucos dias', onde: 'Numa colônia de bactérias', titulo: ['As douradas', 'já estavam ali.'], tom: 'gota', lugar: remedio, dura: 15,
      texto: 'Três bactérias douradas têm uma mutação que as protege. Elas já eram assim antes do remédio. O antibiótico mata as azuis, as douradas ficam sem concorrência e se multiplicam. Lederberg provou isso em 1952: achou colônias resistentes em placas que nunca tinham recebido o antibiótico.',
      gancho: 'De onde veio a primeira dourada?', planos: vista(16, 13, 11.5, [5, -.5, 0]), retrato: .8,
      rotulos: [{ t: 'Já resistente', em: 'forte', d: 5, nota: 'A mutação surgiu por acaso, antes do antibiótico e sem ligação com ele.' }, { t: 'Antibiótico', em: 'remedio', d: 5, nota: 'Ele seleciona: elimina as sensíveis e deixa o espaço para as resistentes.' }],
      previsao: { pergunta: 'O antibiótico criou a resistência?', opcoes: ['Criou', 'Só selecionou'], certa: 1, porque: 'A variação vem antes. Dizer que a bactéria criou resistência para sobreviver é pensar como Lamarck.' } },
    { trilho: 'Teoria sintética', quando: 'Entre 1930 e 1950', onde: 'Num trecho de DNA', titulo: ['A peça', 'que faltava.'], tom: 'nucleo', lugar: gene, dura: 12,
      texto: 'Darwin não sabia de onde vinha a variação nem como ela passava aos filhos. A teoria sintética juntou a seleção natural à genética: a mutação cria alelos novos, a recombinação os embaralha, e a seleção age sobre o resultado.',
      gancho: '', planos: vista(15, 12, 10.5, [4.8, -.6, 0]), retrato: .8,
      rotulos: [{ t: 'Letra trocada', em: 'troca', d: 4.4, nota: 'Mutação: a única fonte de alelos realmente novos. Acontece ao acaso.' }, { t: 'O resto igual', em: 'fita', d: 4.4, nota: 'Se a troca estiver num gameta, ela pode passar para os descendentes.' }] },
  ],
  fecho: 'A variação vem antes, e o ambiente seleciona. Quem evolui é a população, geração após geração, sem rumo nem meta.',
};
