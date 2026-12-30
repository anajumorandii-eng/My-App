import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { olho } from '../pecasEncefalo';
import { malhasDoOrgao } from '../orgaos';
import { nuvem } from '../pecasMembrana';
import { CORNEA, LENTE, OUVIDO, RETINA, VIDRO, celulasCiliadas, coclea, feixe, lente, olhoEmCorte, ouvidoPorDentro, vela } from '../pecasSentidos';

/** Fase 0–1: o olho inteiro se abre e a luz forma a imagem. 1–2: o cristalino muda de forma para focar perto. */
const camera: Lugar = v => {
  const o = olhoEmCorte(v), inteiro = olho(v, 14.6, { gira: [0, Math.PI / 2, 0], em: [.2, 0, 0] }), cascas: THREE.Mesh[] = []; inteiro.traverse(x => { if ((x as THREE.Mesh).isMesh) cascas.push(x as THREE.Mesh); });
  const cima = feixe(v, '#ffcf7a', 5), baixo = feixe(v, '#7ab8ff', 5), perto = feixe(v, '#ffcf7a', 7, .9), chama = vela(v, { em: [6.6, -.3, .3] }, .9);
  const alto = v.malha(bola(.2, 10), { cor: '#ffcf7a', luz: 1.3, relevo: 0, contorno: 0 }), fundo = v.malha(bola(.2, 10), { cor: '#7ab8ff', luz: 1.3, relevo: 0, contorno: 0 });
  v.ponto('cornea', () => v3(CORNEA - .1, .9, .1)); v.ponto('cristalino', () => v3(LENTE, -.5, .1)); v.ponto('retina', () => v3(RETINA + .35, 1.6, .2)); v.ponto('nervo', () => v3(-5.4, -1.2, .2)); v.ponto('iris', () => v3(3.1, 2, .1)); v.ponto('vela', chama);
  return (t, f) => {
    const abre = trecho(f, .06, .34); cascas.forEach(m => { unis(m).some.value = abre * 1.05; m.visible = abre < .999; }); inteiro.pupila.value = .42 + .12 * Math.sin(t * .8);
    const luz = trecho(f, .3, .46) * (1 - trecho(f, .94, 1.04)), ANG = .16; cima.malha.visible = baixo.malha.visible = alto.visible = fundo.visible = luz > .01; if (luz > .01) { cima.traca({ angulo: ANG, foco: RETINA, retina: RETINA }, luz); baixo.traca({ angulo: -ANG, foco: RETINA, retina: RETINA }, luz); }
    alto.position.set(RETINA, ANG * (RETINA - LENTE), .3); fundo.position.set(RETINA, -ANG * (RETINA - LENTE), .3); alto.scale.setScalar(Math.max(.001, luz)); fundo.scale.setScalar(Math.max(.001, luz));
    // Vai e volta entre longe e perto; no quadro parado, perto.
    const k = trecho(f, 1.02, 1.14), c = suave(.5 + .9 * Math.sin((t - 21) * .7 + 1.3)); perto.malha.visible = chama.visible = k > .01; o.gordo.value = 1 + k * mistura(-.12, .75, c); o.acende.value = luz * .5 + k;
    const x = mistura(36, 6.6, Math.pow(c, .35)); chama.position.x = x; chama.scale.setScalar(Math.max(.001, .9 * k * trecho(c, .55, .95))); if (k > .01) perto.traca({ perto: mistura(60, 6.6, c), altura: 0, foco: RETINA, retina: RETINA }, k);
  };
};

/** Mosaico da retina: cones juntos na fóvea, bastonetes em volta. A luz do lugar sobe e desce. */
const retina: Lugar = v => {
  const dia = { value: 1 }, uniforms = { dia }, L: { x: number; z: number; cone: boolean }[] = [], P = .5, FX = 2.1, FZ = 1.1;
  for (let i = -22; i <= 22; i++) for (let j = -13; j <= 13; j++) { const x = (i + (j % 2 ? .5 : 0)) * P + 1, z = j * P * .87, r = Math.hypot(x - FX, z - FZ), cone = r < 2.5 || (r < 9 && v.sorte() < .09); if (r > 2.5 && r < 2.9) continue; L.push({ x, z, cone }); }
  const perfil = (p: [number, number][]) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x + 1e-4, y)), 14), cones = L.filter(l => l.cone), bast = L.filter(l => !l.cone), COR = ['#e8604e', '#5fc07a', '#5f86f0'], solta = L.map(() => [v.entre(-.06, .06), v.entre(-.12, .12)]);
  const poe = (A: typeof L, tinta: (i: number) => string) => (i: number, o: THREE.Object3D, c: THREE.Color) => { const l = A[i], s = solta[i]; o.position.set(l.x + s[0], s[1], l.z + s[0]); o.rotation.set(s[0] * .6, 0, s[1] * .3); c.set(tinta(i)); };
  v.muitas(perfil([[0, -1.7], [.16, -1.6], [.2, -1.1], [.12, -.5], [.21, -.1], [.2, .25], [.05, 1.35], [0, 1.4]]), { cor: '#ffffff', relevo: .1, grao: 3, contorno: .7, borda: '#fff0f0', lustro: .5, uniforms, cabeca: 'uniform float dia;', pinta: 'float up = smoothstep(-.2, .5, vP.y); cor *= mix(vec3(.42), vec3(1.15), dia); aceso += dia * up * (.35 + .3 * sin(tempo * 2.4 + vM.x * 2.7 + vM.z * 3.9));' }, cones.length, poe(cones, i => COR[(i * 7 + Math.floor(i / 3)) % 3]));
  v.muitas(perfil([[0, -1.7], [.12, -1.62], [.17, -1.1], [.07, -.5], [.13, -.15], [.13, 1.8], [.09, 1.92], [0, 1.95]]), { cor: '#ffffff', relevo: .1, grao: 3, contorno: .7, borda: '#e9e4ff', lustro: .5, uniforms, cabeca: 'uniform float dia;', pinta: 'float up = smoothstep(-.2, .4, vP.y); aceso += (1. - dia) * up * (.18 + .85 * pow(.5 + .5 * sin(tempo * 1.9 + floor(vM.x * 2.) * 2.1 + floor(vM.z * 2.3) * 4.7), 5.));' }, bast.length, poe(bast, i => i % 5 ? '#b3a6d8' : '#c9bfe6'));
  const chao = new THREE.BoxGeometry(24, .5, 13, 40, 1, 20); chao.translate(1, -2, 0); v.malha(chao, { cor: '#a4584c', mancha: '#6f3040', manchas: .7, relevo: .3, grao: .9, contorno: .5, borda: '#ffc8a8' });
  const F = 130, d = Array.from({ length: F }, () => ({ x: v.entre(-9, 12), z: v.entre(-5, 5), u: v.sorte(), q: v.sorte() })), foton = nuvem(v, bola(.05, 6), '#fff2b0', F, 1.5);
  const perto = (A: typeof L, x: number, z: number) => A.reduce((a, b) => Math.hypot(a.x - x, a.z - z) < Math.hypot(b.x - x, b.z - z) ? a : b), c0 = perto(cones, FX, FZ + 1.4), b0 = perto(bast, -1.4, 3.4), g0 = perto(cones.filter(l => Math.hypot(l.x - FX, l.z - FZ) > 3.2), 5.6, 2.8);
  v.ponto('fovea', () => v3(c0.x, 1.2, c0.z)); v.ponto('bastonete', () => v3(b0.x, 1.7, b0.z)); v.ponto('cone', () => v3(g0.x, 1.1, g0.z));
  return t => { const k = suave(.5 + .95 * Math.sin((t - 21) * .62 + .75)); dia.value = k; foton(t, (i, p) => { const x = d[i], u = (x.u + t * .22) % 1; p.set(x.x, 6.5 - u * 5.2, x.z); return x.q < mistura(.12, 1, k) ? Math.sin(u * Math.PI) : 0; }); };
};

/** Fase 0–1: globo comprido, foco curto. 1–2: globo curto, foco longo. A lente entra e sai. */
const defeitos: Lugar = v => {
  const o = olhoEmCorte(v), raio = feixe(v, '#ffd98a', 7, .9), con = lente(v, 'concava', { em: [VIDRO, 0, 0] }), vex = lente(v, 'convexa', { em: [VIDRO, 0, 0] }), borrao = v.malha(bola(1, 14), { cor: '#ffb04a', luz: 1.1, opaco: .5, relevo: 0, contorno: 0, soma: true }), foco = v.malha(bola(.13, 10), { cor: '#fff3c8', luz: 1.6, relevo: 0, contorno: 0 });
  let onde = RETINA, fx = RETINA; v.ponto('foco', () => v3(Math.max(fx, onde), 0, .4)); v.ponto('retina', () => v3(onde + .3, 1.7, .2)); v.ponto('lente', () => v3(VIDRO, con.position.y + 1.2, .4).setY((con.visible ? con : vex).position.y + 1.2)); v.ponto('globo', () => v3(-1.4, 3.9, 0)); v.ponto('cristalino', () => v3(LENTE, -.6, .1));
  return (t, f) => {
    const hiper = trecho(f, .98, 1.14), c = suave(.5 + 1.5 * Math.sin((t - 21) * .55 - .55)), e = mistura(1.5, -1.25, hiper); o.estica.value = e; onde = RETINA - e; const sem = RETINA; fx = mistura(sem, onde, c);
    const v0 = hiper < .5 ? con : vex, y = mistura(-3.6, 0, c); con.visible = hiper < .5; vex.visible = hiper >= .5; v0.position.y = y;
    raio.traca({ foco: fx, retina: onde, vidro: hiper < .5 ? c * .9 : -c * .9 }); const largo = Math.abs(.9 * (onde - fx) / (fx - LENTE)); borrao.position.set(onde, 0, .25); borrao.scale.set(.12, Math.max(.08, largo), Math.max(.08, largo)); foco.position.set(Math.max(fx, onde), 0, .36); foco.visible = fx > onde - .15; o.acende.value = .3 + .7 * c;
  };
};

const D = OUVIDO;
const orelha: Lugar = v => {
  const dentro = ouvidoPorDentro(v), pele: THREE.Mesh[] = [], F0 = v3(10.6, .3, 1.1); for (const { g, m } of malhasDoOrgao('orelha', 16)) { g.rotateY(Math.PI / 2); pele.push(v.malha(g, { cor: '#f7d9c8', relevo: .05, grao: 2, contorno: .5, borda: '#ffd8c4', lustro: .3, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide }, { em: F0.toArray() })); }
  const canal = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(4.3, -.5, -1.05), v3(6, -.5, -1), v3(8, -.2, -1.1), v3(9.8, -.5, -.9)]), 60, 1.5, 40, false); v.casca(canal, { cor: '#e0a08c', mancha: '#b86f66', manchas: .5, relevo: .16, grao: 1.2, opaco: .16, contorno: 1, borda: '#ffd9c8', lustro: .5 });
  const N = 420, a = Array.from({ length: N }, (_, i) => { const x = v.entre(4.6, 19), r = (x < 10 ? 1.25 : mistura(1.25, 5, Math.min(1, (x - 10) / 6))) * Math.sqrt(v.sorte()), g = v.entre(0, 6.283); return { x, y: -.45 + Math.cos(g) * r, z: -1 + Math.sin(g) * r, i }; }), ar = nuvem(v, bola(.055, 6), '#dff4ff', N, 1);
  v.ponto('timpano', () => v3(.29 * D, -.8, -.6)); v.ponto('martelo', () => v3(.29 * D, .1 * D, -.9)); v.ponto('bigorna', () => v3(.255 * D, .05 * D, -1.6)); v.ponto('estribo', () => v3(.178 * D, .036 * D, -1)); v.ponto('coclea', () => v3(.112 * D, -.5, 1.2)); v.ponto('ar', () => v3(8, -.4, -.2));
  return (t, f) => {
    const s = trecho(f, .1, .36); pele.forEach(m => { unis(m).some.value = s * 1.05; m.visible = s < .999; }); dentro.mover(t, 1);
    ar(t, (i, p) => { const q = a[i], w = q.x * 1.5 + t * 8; p.set(q.x + Math.sin(w) * .42, q.y, q.z); return .7 + .5 * Math.max(0, -Math.cos(w)); });
  };
};

const ondaNaCoclea: Lugar = v => {
  const c = coclea(v, 21, { em: [3.6, 2.5, -2] }), h = celulasCiliadas(v, { em: [3, -1.5, 1] }), tufo = v3();
  v.multidao(['#4f9aa8', '#5f7ab8'], 60, 10, 24, .22);
  v.ponto('coclea', () => c.localToWorld(v3(0, 0, 3))); v.ponto('ciliada', () => tufo.set(2.4, -1.1, 3.4)); v.ponto('perdida', () => v3(3 + 6.2, -1.3, 3.4)); v.ponto('membrana', () => v3(3 - 3.7, -2.7, 4));
  return t => { const k = suave(.5 + .62 * Math.sin((t - 21) * .5)); c.tom.value = k; h.pico.value = 3 + mistura(-5.6, 4.6, k); h.forca2.value = 1; };
};

export const sentidos: Mergulho = {
  id: 'summary-biologia-sistemas-sensoriais-visao-e-audicao', materia: 'biologia', nome: 'Luz e som viram impulso', orgaos: ['olho', 'olho-corte', 'orelha', 'ouvido'],
  atos: [
    { trilho: 'O olho', quando: 'Olhando ao longe', onde: 'O globo em corte', titulo: ['A luz dobra', 'até achar a retina.'], tom: 'bancada', lugar: camera, dura: 13,
      texto: 'O olho se abre ao meio. A luz entra pela córnea, que faz cerca de dois terços do desvio, porque é ali que ela sai do ar. O cristalino completa o ajuste e os raios se encontram no fundo, sobre a retina. A imagem chega lá invertida, e o cérebro a interpreta.',
      gancho: 'E se o objeto chega perto?',
      planos: [{ u: 0, de: [13, 1.6, 17], para: [-1, -.2, 0] }, { u: .4, de: [2, 1.2, 21], para: [-.6, -.3, 0] }, { u: 1, de: [1, 1, 20], para: [-.5, -.3, 0] }], retrato: .8,
      rotulos: [{ t: 'Córnea', em: 'cornea', d: 5, nota: 'Transparente e sem vasos. Desvia muito a luz porque separa o ar de um meio bem mais denso.' }, { t: 'Cristalino', em: 'cristalino', d: 5, nota: 'Lente flexível. Desvia menos que a córnea, mas é a única das duas que muda de forma.' }, { t: 'Retina', em: 'retina', d: 5, nota: 'Camada fina com os fotorreceptores. Aqui a luz vira impulso nervoso.' }, { t: 'Nervo óptico', em: 'nervo', d: 6, nota: 'Leva os impulsos ao cérebro. Onde ele sai não há receptores: é o ponto cego.' }],
      previsao: { pergunta: 'Para focar de perto, o cristalino fica…', opcoes: ['Mais curvo', 'Mais achatado'], certa: 0, porque: 'De perto os raios chegam abertos e precisam dobrar mais. Uma lente mais curva é mais convergente.' } },
    { trilho: 'Acomodação', quando: 'De longe para perto', onde: 'No cristalino', titulo: ['Uma lente', 'que muda de forma.'], tom: 'bancada', lugar: camera, dura: 12,
      texto: 'A vela se aproxima e os raios chegam cada vez mais abertos. O músculo ciliar se contrai, o cristalino fica mais curvo e o foco continua sobre a retina. Quando ela se afasta, ele se achata de novo. Uma câmera moveria a lente; o olho muda a lente.',
      gancho: 'Ver a retina de perto',
      planos: [{ u: 0, de: [1, 1, 20], para: [-.5, -.3, 0] }, { u: .5, de: [2, .8, 20.5], para: [.3, -.4, 0] }, { u: 1, de: [1, 1, 20.5], para: [0, -.4, 0] }], retrato: .8,
      rotulos: [{ t: 'Cristalino', em: 'cristalino', d: 4.4, nota: 'Mais curvo para perto, mais achatado para longe. Com a idade ele endurece: é a presbiopia.' }, { t: 'Íris', em: 'iris', d: 4.4, nota: 'Abre e fecha a pupila, regulando quanta luz entra. O foco não é tarefa dela.' }, { t: 'Vela', em: 'vela', d: 5, nota: 'Perto, a luz chega em leque. Longe, os raios chegam quase paralelos e pedem menos desvio.' }] },
    { trilho: 'Cones e bastonetes', quando: 'Do dia à noite', onde: 'Na retina', titulo: ['Cor de dia,', 'vulto à noite.'], tom: 'nucleo', lugar: retina, dura: 12,
      texto: 'Os cones, coloridos aqui, distinguem cores, mas só trabalham com bastante luz. Eles se apertam na fóvea, o ponto de maior nitidez. Os bastonetes são finos, muito sensíveis e não separam cores. Quando a luz cai, só eles respondem, e por isso o escuro parece cinza.',
      gancho: 'E quando o foco erra o lugar?',
      planos: [{ u: 0, de: [-3, 11, 17], para: [.6, 0, 0] }, { u: .5, de: [2.4, 8.4, 12.5], para: [1.2, .2, .4] }, { u: 1, de: [4.6, 9, 13], para: [1.3, 0, .4] }], retrato: .8,
      rotulos: [{ t: 'Fóvea', em: 'fovea', d: 4.6, nota: 'Só cones, bem juntos. Quando você olha direto para algo, é aqui que põe a imagem.' }, { t: 'Bastonete', em: 'bastonete', d: 4.6, nota: 'Predomina na periferia. No escuro, uma estrela fraca aparece melhor quando você olha um pouco ao lado.' }, { t: 'Cone', em: 'cone', d: 4.6, nota: 'Há três tipos, cada um mais sensível a uma faixa de cor. As cores do desenho são só para separá-los.' }] },
    { trilho: 'Miopia', quando: 'Difícil de longe', onde: 'Num globo comprido', titulo: ['O foco cai', 'antes da retina.'], tom: 'bancada', lugar: defeitos, dura: 12,
      texto: 'Neste olho o globo é comprido demais. Os raios de um objeto distante se cruzam antes da retina e chegam a ela já espalhados: a imagem borra. A lente divergente, mais fina no meio, abre um pouco o feixe antes da córnea, e o foco recua até o lugar certo.',
      gancho: 'E num globo curto?',
      planos: [{ u: 0, de: [-1, 1.4, 22], para: [-.8, -.3, 0] }, { u: .5, de: [1, 1, 22], para: [-.3, -.5, 0] }, { u: 1, de: [2, 1, 22], para: [-.2, -.5, 0] }], retrato: .8,
      rotulos: [{ t: 'Lente divergente', em: 'lente', d: 5, nota: 'Côncava: borda grossa, meio fino. Nas receitas, o grau da miopia vem com sinal negativo.' }, { t: 'Foco', em: 'foco', d: 4, nota: 'Sem a lente, os raios se cruzam aqui dentro, no meio do olho. Com ela, o encontro recua até o fundo.' }, { t: 'Retina', em: 'retina', d: 5, nota: 'Está mais longe do que deveria. O defeito é de encontro entre foco e fundo, não de força do olho.' }],
      previsao: { pergunta: 'E a hipermetropia, com que lente se corrige?', opcoes: ['Divergente', 'Convergente'], certa: 1, porque: 'O foco cairia atrás da retina. A lente convergente junta os raios antes, e ele avança até ela.' } },
    { trilho: 'Hipermetropia', quando: 'Difícil de perto', onde: 'Num globo curto', titulo: ['O foco passaria', 'da retina.'], tom: 'bancada', lugar: defeitos, dura: 12,
      texto: 'Agora o globo é curto. Os raios batem na retina antes de se encontrar. A lente convergente, grossa no meio, adianta o encontro. A presbiopia usa lente parecida, mas a causa é outra: o cristalino endureceu com a idade, mesmo num globo de tamanho normal.',
      gancho: 'Do olho ao ouvido',
      planos: [{ u: 0, de: [2, 1, 22], para: [-.2, -.5, 0] }, { u: .5, de: [1, .8, 21.5], para: [.3, -.5, 0] }, { u: 1, de: [2, 1.4, 22], para: [0, -.5, 0] }], retrato: .8,
      rotulos: [{ t: 'Lente convergente', em: 'lente', d: 5, nota: 'Convexa: meio grosso, borda fina. É a mesma forma de uma lupa.' }, { t: 'Retina', em: 'retina', d: 5, nota: 'Está perto demais. O jovem compensa apertando o cristalino, e por isso pode sentir cansaço ao ler.' }, { t: 'Cristalino', em: 'cristalino', d: 5, nota: 'Na presbiopia é ele que falha: perde a flexibilidade, em geral depois dos 40 anos.' }] },
    { trilho: 'Ouvido', quando: 'A cada vibração', onde: 'Da orelha à cóclea', titulo: ['O som empurra', 'uma alavanca.'], tom: 'torax', lugar: orelha, dura: 14,
      texto: 'O som é ar que se aperta e se afrouxa. Ele corre pelo canal e faz o tímpano vibrar. Martelo, bigorna e estribo passam o movimento adiante e o concentram numa área muito menor. Essa pressão extra compensa a perda na passagem do ar para o líquido da cóclea.',
      gancho: 'Entrar no líquido',
      planos: [{ u: 0, de: [27, 2, 12], para: [8, 0, 0] }, { u: .42, de: [12, 3.4, 16], para: [3, .3, -.4] }, { u: 1, de: [4.5, 2.4, 14.5], para: [2.2, .4, -.4] }], retrato: .85,
      rotulos: [{ t: 'Tímpano', em: 'timpano', d: 5, nota: 'Membrana fina no fim do canal. O movimento real é microscópico; aqui está ampliado.' }, { t: 'Martelo e bigorna', em: 'martelo', d: 5, nota: 'Funcionam como alavanca. O martelo está preso ao tímpano e a bigorna articula com o estribo.' }, { t: 'Estribo', em: 'estribo', d: 4.6, nota: 'O menor osso do corpo. Sua base empurra a janela oval, a entrada da cóclea.' }, { t: 'Cóclea', em: 'coclea', d: 5, nota: 'Tubo enrolado, cheio de líquido. As alças ao lado cuidam do equilíbrio, não da audição.' }],
      previsao: { pergunta: 'Os sons agudos são sentidos em que parte da cóclea?', opcoes: ['Perto da entrada', 'Na ponta da espiral'], certa: 0, porque: 'Cada trecho responde a uma faixa. Perto da entrada estão os agudos; na ponta, os graves.' } },
    { trilho: 'Cóclea', quando: 'Do grave ao agudo', onde: 'Sobre a membrana', titulo: ['Cada nota', 'tem um endereço.'], tom: 'agua', lugar: ondaNaCoclea, dura: 13,
      texto: 'A onda balança a membrana mais num ponto do que nos outros. Ali os cílios se dobram e a célula ciliada avisa o nervo auditivo. Som alto demais destrói essas células, e elas não voltam a nascer. A perda costuma começar pelos agudos.',
      gancho: '',
      planos: [{ u: 0, de: [-2, 3.4, 22], para: [1.6, .3, 0] }, { u: .5, de: [5, 4.4, 19], para: [3, .1, 0] }, { u: 1, de: [8, 4, 18], para: [3.4, 0, 0] }], retrato: .8,
      rotulos: [{ t: 'Cóclea', em: 'coclea', d: 7, nota: 'O brilho mostra o trecho que responde: perto da entrada nos agudos, na ponta nos graves.' }, { t: 'Célula ciliada', em: 'ciliada', d: 4.6, nota: 'Os cílios se dobram com a onda e abrem canais na célula. O movimento vira sinal elétrico.' }, { t: 'Cílios perdidos', em: 'perdida', d: 4.6, nota: 'Fone alto e show frequente matam primeiro as células dos agudos. Não há regeneração.' }] },
  ],
  fecho: 'Miopia pede lente divergente; hipermetropia, convergente. Na cóclea, cada trecho responde a um tom.',
};
