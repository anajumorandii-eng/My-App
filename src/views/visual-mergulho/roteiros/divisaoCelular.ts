import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, trecho, unis, v3, type Vivo } from '../vivo';
import { bola, corpoCelular, cromatide, mitocondrias, vesiculas, vizinhas, type Cromatide } from '../pecasCelula';

const MATERNA = '#e8a33d', PATERNA = '#3f86d8', R = 4;
/** Três pares de homólogos: tamanhos diferentes, uma cor para cada origem. */
const PARES = [{ t: .85, y: 1.6 }, { t: .6, y: -.1 }, { t: .42, y: -1.42 }] as const;

/** Lugar de cada cromossomo na placa (altura e fundo). Na mitose os homólogos não ficam lado a lado: isso só acontece na meiose. */
const LUGAR = [[[1.6, .95], [-1.1, -1.05]], [[.7, -1.05], [-.1, .95]], [[-1.42, .95], [1.95, -1.05]]] as const;

function citoplasma(v: Vivo) {
  // Nada entre a câmera e os cromossomos: as organelas ficam em cima, embaixo e atrás.
  const longe = (a: number, b: number) => () => { let p = v.naEsfera(v.entre(a, b)); while (p.z > a * .2 && Math.abs(p.y) < a * .72) p = v.naEsfera(v.entre(a, b)); return p; };
  const mito = mitocondrias(v, 15, longe(2.7, 3.45), .95), graos = vesiculas(v, 90, longe(2.3, 3.7), ['#f0c98a', '#b9e3da', '#e58f6f', '#7fb8c9'], .07), gente = v.multidao(['#2f6f78', '#8a5a44', '#3b5f80'], 60, 9, 22, .3);
  const perto = vizinhas(v, 8, { cor: '#3f8f94', miolo: '#8a4a3a', perto: 12, longe: 19, raio: 3.8 });
  return (t: number) => { mito.rotation.z = Math.sin(t * .1) * .05; graos.rotation.set(Math.sin(t * .13) * .06, 0, -Math.sin(t * .09) * .08); gente(t); perto(t); };
}

/** Atos 1 a 4: a mesma célula, do fio solto às duas filhas. */
const mitose: Lugar = v => {
  const fundo = citoplasma(v), corpo = corpoCelular(v, R, { cor: '#58b0ae' });
  const membrana = v.casca(bola(2.05, 22), { cor: '#7d6bb0', opaco: .05, relevo: .3, grao: 1.1, pele: [.1, .8, .1, 0], contorno: 1.1, borda: '#d9c6ff', mole: .16, onda: .3 });
  const nucleolo = v.malha(bola(.52, 12), { cor: '#c2573f', mancha: '#6d2238', relevo: .8, grao: 1, contorno: .7 }, { em: [.55, .4, .3] });
  const filhas = [-1, 1].map(s => v.casca(bola(1.25, 18), { cor: '#7d6bb0', opaco: .06, relevo: .3, grao: 1.1, pele: [.1, .8, .1, 0], contorno: 1.1, borda: '#d9c6ff', mole: .12, onda: .3 }, { em: [s * 2.9, 0, 0] }));
  const fios: { c: Cromatide; lado: number; y: number; z: number; giro: number }[] = [];
  PARES.forEach((p, i) => [MATERNA, PATERNA].forEach((cor, k) => { const [y, z] = LUGAR[i][k]; for (const lado of [-1, 1]) fios.push({ c: cromatide(v, { cor, mancha: k ? '#2a4f9a' : '#b3591f', tamanho: p.t, semente: 7 + i * 31 + k * 101 + (lado > 0 ? 1 : 0), raioDoNucleo: 1.75 }), lado, y, z, giro: v.entre(-.5, .5) }); }));
  const polos = [-1, 1].map(() => v.grupoVazio()); polos.forEach(p => { for (const g of [0, 1]) v.malha(new THREE.CylinderGeometry(.075, .075, .3, 9), { cor: '#ffd98a', luz: .55, relevo: .3, contorno: 1 }, { pai: p, gira: g ? [0, 0, Math.PI / 2] : [0, 0, 0], em: g ? [.16, 0, .05] : [0, 0, 0] }); });
  const N = 12 + 14 + 40, fuso = v.fibras(N, { cor: '#ffcf87', luz: .22, relevo: .15, contorno: .9, borda: '#fff0c8', opaco: .8 }, .021), sai = Array.from({ length: 40 }, () => v.naEsfera()), meio = Array.from({ length: 14 }, () => v3(0, v.entre(-1.7, 1.7), v.entre(-1.4, 1.4)));
  const a = v3(), b = v3();
  v.ponto('cromatina', fios[0].c.malha); v.ponto('nucleolo', nucleolo); v.ponto('envelope', () => v3(-1.35, 1.5, .5)); v.ponto('placa', () => v3(0, 2.4, .7)); v.ponto('polo', polos[1]); v.ponto('fibra', () => v3(1.55, .75, .6)); v.ponto('irma', fios[1].c.malha); v.ponto('irmaB', fios[0].c.malha); v.ponto('sulco', () => v3(0, mistura(R * .9, .35, corpo.corte.value), 0)); v.ponto('filha', filhas[1]); v.ponto('filhaB', filhas[0]);

  return (t, f) => {
    fundo(t);
    const junta = trecho(f, .12, .95), abre = trecho(f, .72, 1.12), forma = trecho(f, .7, 1.5), alinha = trecho(f, 1.02, 1.7), puxa = trecho(f, 2.05, 2.95), refaz = trecho(f, 3.02, 3.6), corta = trecho(f, 3.1, 3.95);
    corpo.estica.value = trecho(f, 2.1, 3) * (1 - corta * .3); corpo.corte.value = corta;
    for (const x of [membrana.fora, membrana.dentro]) unis(x).some.value = abre; membrana.visible = abre < 1; membrana.scale.setScalar(1 + abre * .12);
    nucleolo.scale.setScalar(Math.max(.001, 1 - trecho(f, .45, .8))); nucleolo.visible = f < .82;
    const px = mistura(mistura(2.3, 3.05, trecho(f, .7, 1.4)), 3.5, puxa) + corta * .35; polos.forEach((p, i) => { const s = i ? 1 : -1, w = trecho(f, .25, 1); p.position.set(s * mistura(.35, px, w), mistura(2.35, 0, w), mistura(.5, 0, w)); p.rotation.set(t * .2, t * .13, 0); });
    filhas.forEach((g, i) => { const s = i ? 1 : -1; g.visible = refaz > 0; g.position.x = s * (px - .45); g.scale.setScalar(.7 + .3 * refaz); for (const x of [g.fora, g.dentro]) unis(x).some.value = 1 - refaz; });
    fios.forEach((x, i) => {
      const { malha, u } = x.c, solta = trecho(f, 3.35, 4), vira = junta * (1 - solta * .72), treme = Math.sin(t * .9 + i * 1.7) * .035;
      // Antes da placa os cromossomos vagam; depois, os dois polos puxam cada um até o meio.
      const vx = (i % 4 < 2 ? -.75 : .7) * (1 - alinha) + treme, vy = mistura(x.y * .75, x.y, alinha), vz = mistura(x.z * 1.15, x.z, alinha), corre = x.lado * puxa * (px - .55);
      malha.position.set((vx + x.lado * .155 * (1 - puxa)) * vira + corre, vy * vira * mistura(1, .62, puxa), vz * vira * mistura(1, .62, puxa)); malha.rotation.set(0, (1 - alinha) * x.giro * 2 * vira, (1 - alinha) * x.giro * 1.6 * vira);
      if (solta > 0) malha.scale.setScalar(mistura(1, .62, solta)); else malha.scale.setScalar(1);
      u.vira.value = vira; u.dobra.value = -x.lado * Math.sin(Math.min(1, puxa * 1.25) * Math.PI * .5) * (1 - refaz * .75) * 1.15; u.luz.value = .05 + .25 * Math.sin(Math.min(1, Math.max(0, (f - 2) * 5)) * Math.PI);
    });
    const cresce = forma * (1 - trecho(f, 3, 3.45)); let n = 0; fuso.malha.visible = cresce > .01;
    for (const x of fios) { const s = x.lado > 0 ? 1 : 0; b.copy(x.c.malha.position); a.copy(polos[s].position); fuso.por(n++, a, b.sub(a).multiplyScalar(cresce).add(a), (x.y > 0 ? .22 : -.22) * (1 - puxa * .6), 1.35 * Math.min(1, cresce * 3)); }
    for (const m of meio) { const s = n % 2; a.copy(polos[s].position); b.set((s ? -1 : 1) * mistura(.7, 1.5, puxa), m.y * mistura(1.15, .5, puxa), m.z * mistura(1.15, .5, puxa)); fuso.por(n++, a, b.sub(a).multiplyScalar(cresce).add(a), m.y * .5, .8 * Math.min(1, cresce * 3)); }
    sai.forEach((d, i) => { const s = i % 2; a.copy(polos[s].position); b.copy(a).addScaledVector(d, .85 * cresce); b.x += (s ? 1 : -1) * .25 * cresce; fuso.por(n++, a, b, .1, .6 * Math.min(1, cresce * 3)); }); fuso.pronto();
  };
};

/** Atos 5 e 6: a meiose I, em que os pares se encontram, trocam pontas e se separam inteiros. */
const meiose: Lugar = v => {
  const fundo = citoplasma(v), corpo = corpoCelular(v, R, { cor: '#b98a6a', borda: '#ffd8b0' });
  const fios: { c: Cromatide; par: number; pai: number; lado: number; y: number; z: number }[] = [];
  PARES.forEach((p, i) => [MATERNA, PATERNA].forEach((cor, k) => { for (const lado of [-1, 1]) fios.push({ c: cromatide(v, { cor, mancha: k ? '#2a4f9a' : '#b3591f', troca: k ? MATERNA : PATERNA, tamanho: p.t * 1.12, semente: 300 + i * 31 + k * 101 + (lado > 0 ? 1 : 0), raioDoNucleo: 1.6 }), par: i, pai: k, lado, y: p.y * 1.05, z: (i - 1) * .55 }); }));
  // O par do meio se orienta ao contrário dos outros: é o acaso da segregação à vista.
  const vai = [[-1, 1], [1, -1], [-1, 1]] as const, polos = [-1, 1].map(s => v.malha(bola(.13, 6), { cor: '#ffd98a', luz: .7, relevo: .2 }, { em: [s * 3.1, 0, 0] }));
  const fuso = v.fibras(6 + 40, { cor: '#ffcf87', luz: .22, relevo: .15, contorno: .9, borda: '#fff0c8', opaco: .8 }, .021), sai = Array.from({ length: 40 }, () => v.naEsfera()), quiasma = PARES.map(p => v.malha(bola(.27, 8), { cor: '#ffd27a', luz: .55, relevo: 0, opaco: .02, afina: .55, contorno: .4, soma: true, pinta: 'alfa = pow(max(0., dot(N, V)), 3.) * .8;' }, { em: [0, p.y + p.t * .72, (PARES.indexOf(p) - 1) * .55 + .12] })), a = v3(), b = v3();
  v.ponto('materno', fios[0].c.malha); v.ponto('paterno', fios[2].c.malha); v.ponto('quiasma', quiasma[0]); v.ponto('inteiro', fios[2].c.malha); v.ponto('trocada', () => { const m = fios[1].c.malha; return m.localToWorld(v3(0, PARES[0].t, 0)); }); v.ponto('meio', fios[4].c.malha);
  return (t, f) => {
    fundo(t); const chega = trecho(f, 0, .42), troca = trecho(f, .48, .82), puxa = trecho(f, 1.12, 1.95), forma = trecho(f, 1, 1.3);
    corpo.estica.value = puxa * .9; corpo.corte.value = trecho(f, 1.6, 2) * .55;
    fios.forEach((x, i) => {
      const s = vai[x.par][x.pai], { malha, u } = x.c, dentro = x.lado === -s, px = mistura(mistura(s * 1.25, s * .33, chega), s * 2.55, puxa); u.vira.value = 1;
      malha.position.set(px + x.lado * .16 + Math.sin(t * .8 + x.par) * .03, x.y * mistura(1, .72, puxa) + Math.sin(t * .6 + i) * .015, x.z); malha.rotation.set(0, 0, dentro ? -s * .1 * chega * (1 - puxa) : 0);
      // Só as cromátides de dentro, uma de cada homólogo, trocam a ponta.
      u.trocou.value = dentro ? troca : 0; u.dobra.value = -s * puxa * .7 + (dentro ? -s * .32 * chega * (1 - puxa) : 0); u.luz.value = .05;
    });
    quiasma.forEach((q, i) => { const k = chega * (1 - trecho(f, 1.1, 1.3)); q.visible = k > .02; q.scale.setScalar(k * (.8 + .25 * Math.sin(t * 3 + i))); });
    polos.forEach((p, i) => { p.position.x = (i ? 1 : -1) * mistura(3.1, 3.5, puxa); p.visible = f > .9; }); fuso.malha.visible = forma > .01; let n = 0;
    for (let i = 0; i < 6; i++) { const x = fios[i * 2], s = vai[x.par][x.pai]; a.copy(polos[s > 0 ? 1 : 0].position); b.copy(x.c.malha.position); b.x += .16; fuso.por(n++, a, b.sub(a).multiplyScalar(forma).add(a), x.y * .12, 1.4); }
    sai.forEach((d, i) => { a.copy(polos[i % 2].position); b.copy(a).addScaledVector(d, .9 * forma); fuso.por(n++, a, b, .1, .6); }); fuso.pronto();
  };
};

export const divisaoCelular: Mergulho = {
  id: 'summary-biologia-divisao-celular', materia: 'biologia', nome: 'Uma célula vira duas',
  atos: [
    { trilho: 'Prófase', quando: 'Mitose', onde: 'Prófase, no núcleo', titulo: ['O fio', 'se enrola.'], tom: 'citosol', lugar: mitose, dura: 11, retrato: .7,
      texto: 'O DNA já foi copiado na fase S da interfase. Agora cada fio de cromatina se enrola sobre si mesmo até virar um cromossomo curto e grosso, com duas cromátides irmãs. O nucléolo some e a carioteca se desfaz em pedaços.',
      gancho: 'Alinhar os cromossomos',
      planos: [{ u: 0, de: [1.2, .7, 4.6], para: [0, 0, 0] }, { u: .45, de: [-2.2, 1, 6.6], para: [0, 0, 0] }, { u: 1, de: [2.2, 1.6, 10.4], para: [0, 0, 0] }],
      rotulos: [{ t: 'Cromatina', em: 'cromatina', d: 2.6, nota: 'É o DNA enrolado em proteínas. Solto, ele pode ser lido; enrolado, pode ser transportado sem se embaraçar nem quebrar.' }, { t: 'Carioteca', em: 'envelope', d: 3.4, nota: 'O envoltório do núcleo se desfaz na prófase. Sem isso, as fibras do fuso não alcançariam os cromossomos.' }, { t: 'Nucléolo', em: 'nucleolo', d: 2.6, nota: 'Monta as subunidades dos ribossomos. Ele desaparece agora e volta na telófase, quando o núcleo se refaz.' }],
      previsao: { pergunta: 'Onde os cromossomos vão parar antes de se separar?', opcoes: ['No meio da célula', 'Já em cada polo'], certa: 0, porque: 'Fibras dos dois polos puxam ao mesmo tempo, e o empate deixa todos no plano do meio.' } },
    { trilho: 'Metáfase', quando: 'Mitose', onde: 'Metáfase, no meio da célula', titulo: ['Puxados', 'dos dois lados.'], tom: 'citosol', lugar: mitose, dura: 10,
      texto: 'Os centrossomos foram para os polos e lançaram as fibras do fuso. Cada cromossomo é preso pelo centrômero e puxado dos dois lados. O empate leva todos ao meio da célula, no grau máximo de condensação. É a melhor hora para montar um cariótipo.',
      gancho: 'Romper o empate',
      planos: [{ u: 0, de: [2.2, 1.6, 10.4], para: [0, 0, 0] }, { u: .6, de: [-5.4, 2.4, 7.2], para: [0, 0, 0] }, { u: 1, de: [-4.6, 1.3, 7.2], para: [0, .1, 0] }],
      rotulos: [{ t: 'Placa equatorial', em: 'placa', d: 5, nota: 'Não é uma estrutura: é o plano do meio, onde a força dos dois polos se iguala.' }, { t: 'Centrossomo', em: 'polo', d: 3, nota: 'Organiza as fibras do fuso. Tem um par de centríolos em ângulo reto na célula animal; a planta com flor faz fuso sem eles.' }, { t: 'Fibra do fuso', em: 'fibra', d: 3.2, nota: 'É um microtúbulo. A colchicina impede que ele se monte e para a divisão exatamente nesta fase.' }],
      previsao: { pergunta: 'O que se separa na anáfase da mitose?', opcoes: ['Cromossomos homólogos', 'Cromátides irmãs'], certa: 1, porque: 'Na mitose os homólogos nem chegam a formar par. São as duas cópias de cada cromossomo que se separam.' } },
    { trilho: 'Anáfase', quando: 'Mitose', onde: 'Anáfase, a caminho dos polos', titulo: ['As cópias', 'se separam.'], tom: 'citosol', lugar: mitose, dura: 9, retrato: .62,
      texto: 'O centrômero se divide e as fibras encurtam. As cromátides irmãs vão para polos opostos, com os braços arrastando atrás. Por um momento a célula tem o dobro de cromossomos: cada cromátide separada já conta como um.',
      gancho: 'Fechar os dois núcleos',
      planos: [{ u: 0, de: [-4.6, 1.3, 7.2], para: [0, .1, 0] }, { u: .35, de: [-3, 1.4, 5.8], para: [0, .5, 0] }, { u: 1, de: [1.6, 2, 10.6], para: [0, 0, 0] }],
      rotulos: [{ t: 'Cromátide irmã', em: 'irma', d: 3, nota: 'É cópia fiel da outra, feita na fase S. Por isso as duas células-filhas recebem a mesma informação.' }, { t: 'A outra irmã', em: 'irmaB', d: 3, nota: 'O braço fica em V porque a fibra puxa pelo centrômero e o resto vem atrás, arrastado no citoplasma.' }] },
    { trilho: 'Telófase', quando: 'Mitose', onde: 'Telófase e citocinese', titulo: ['Uma cintura', 'aperta.'], tom: 'citosol', lugar: mitose, dura: 11,
      texto: 'Cada conjunto ganha uma carioteca nova e os cromossomos se soltam em fios. Um anel de proteínas aperta a membrana de fora para dentro, até separar os dois citoplasmas. Na célula vegetal a parede não deixa: uma placa cresce do centro para fora.',
      gancho: 'E para fazer um gameta?',
      planos: [{ u: 0, de: [1.6, 2, 10.6], para: [0, 0, 0] }, { u: .5, de: [3.2, 3.4, 9.2], para: [0, 0, 0] }, { u: 1, de: [-1.6, 2.6, 13.4], para: [0, 0, 0] }],
      rotulos: [{ t: 'Sulco de divisão', em: 'sulco', d: 4.2, nota: 'Anel de actina e miosina, as mesmas proteínas do músculo. Aperta de fora para dentro: é a citocinese centrípeta.' }, { t: 'Núcleo refeito', em: 'filha', d: 4.4, nota: 'Mesmo número de cromossomos da célula original: a mitose leva de 2n a 2n.' }, { t: 'Célula idêntica', em: 'filhaB', d: 5, nota: 'As duas têm o mesmo DNA. Assim crescem os tecidos e se troca a célula gasta da pele e do intestino.' }] },
    { trilho: 'Crossing-over', quando: 'Meiose I', onde: 'Prófase I, numa célula que formará gametas', titulo: ['Os pares', 'trocam pontas.'], tom: 'nucleo', lugar: meiose, dura: 11,
      texto: 'Para formar gametas a célula faz outra divisão. Cada cromossomo encontra o seu homólogo: um veio da mãe, o outro do pai. Encostadas, as cromátides vizinhas se cruzam e trocam segmentos. O ponto do cruzamento é o quiasma.',
      gancho: 'Separar os homólogos',
      planos: [{ u: 0, de: [3.4, 2.2, 9.6], para: [0, .2, 0] }, { u: .5, de: [.8, 1.7, 4.6], para: [0, 1.5, 0] }, { u: 1, de: [-1.3, 1.9, 6.2], para: [0, .7, 0] }],
      rotulos: [{ t: 'Homólogo materno', em: 'materno', d: 3.2, nota: 'Tem os mesmos genes do paterno, na mesma ordem, mas pode levar alelos diferentes.' }, { t: 'Quiasma', em: 'quiasma', d: 2.2, nota: 'A troca é entre cromátides de homólogos, nunca entre irmãs: trocar cópias iguais não mudaria nada.' }, { t: 'Homólogo paterno', em: 'paterno', d: 3.2, nota: 'Depois da troca, uma de suas cromátides carrega um pedaço de origem materna: combinação que não existia nos pais.' }],
      previsao: { pergunta: 'O que se separa na anáfase I da meiose?', opcoes: ['Cromossomos homólogos', 'Cromátides irmãs'], certa: 0, porque: 'Na anáfase I o centrômero não se divide. Cada polo recebe um cromossomo inteiro de cada par.' } },
    { trilho: 'Redução', quando: 'Meiose I', onde: 'Anáfase I, de 2n para n', titulo: ['Metade', 'para cada lado.'], tom: 'nucleo', lugar: meiose, dura: 10,
      texto: 'Agora quem se separa são os homólogos, inteiros, com as duas cromátides ainda unidas. Cada polo fica com um cromossomo de cada par: é aqui que o número cai pela metade. As cromátides só se separam depois, na meiose II.',
      gancho: '',
      planos: [{ u: 0, de: [-1.3, 1.9, 6.2], para: [0, .7, 0] }, { u: .5, de: [-3.4, 2.4, 9], para: [0, 0, 0] }, { u: 1, de: [2, 1.8, 11], para: [0, 0, 0] }],
      rotulos: [{ t: 'Cromossomo inteiro', em: 'inteiro', d: 3.4, nota: 'O centrômero não se dividiu. Se um par inteiro for para o mesmo polo, o gameta sai com um cromossomo a mais.' }, { t: 'Ponta trocada', em: 'trocada', d: 2.6, nota: 'A cor diferente na ponta marca o pedaço que veio do outro homólogo no crossing-over.' }, { t: 'Orientação ao acaso', em: 'meio', d: 3.6, nota: 'Este par ficou virado ao contrário dos outros. Com 23 pares, são mais de 8 milhões de combinações possíveis.' }] },
  ],
  fecho: 'A mitose copia e reparte igual, de 2n a 2n. A meiose copia uma vez e divide duas: troca pontas, sorteia os pares e entrega gametas com metade dos cromossomos.',
};
