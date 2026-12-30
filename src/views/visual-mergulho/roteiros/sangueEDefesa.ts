import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3 } from '../vivo';
import { bola, vesiculas, vizinhas } from '../pecasCelula';
import { anticorpos, apontar, CURVA_DO_VASO, discoBiconcavo, espalhar, fagocito, HEMACIA, vaso, virus } from '../pecasSangue';

const VIRUS = { cor: '#6d5b8c', espicula: '#e2614f' };

/** Dentro de uma vênula: o fluxo passa em volta da câmera. */
const corrente: Lugar = v => {
  vaso(v); const N = 120, dados = Array.from({ length: N }, () => ({ z: v.entre(-42, 42), r: 3.3 * Math.sqrt(v.sorte()), a: v.entre(0, 6.28), e: v.naEsfera(), w: v.entre(.15, .55), s: v.entre(.62, .78), k: v.entre(.8, 1.15) }));
  const hem = v.muitas(discoBiconcavo(1), HEMACIA, N, () => {}), o = new THREE.Object3D(); hem.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const plaq = v.muitas(v.proteina(.24, 9, 2), { cor: '#f2d59a', mancha: '#c98f56', relevo: .4, grao: 2, contorno: .9 }, 46, () => {}), pd = Array.from({ length: 46 }, () => ({ z: v.entre(-40, 40), r: v.entre(2.4, 3.6), a: v.entre(0, 6.28), k: v.entre(.85, 1.1), s: v.entre(.6, 1.2) }));
  // O leucócito rola junto da parede, mais lento que o fluxo: é assim que ele percebe o aviso de infecção.
  const leuco = v.grupoVazio(), pele = v.casca(bola(1.55, 26), { cor: '#dcd2ea', opaco: .22, relevo: .28, grao: .9, pele: [.2, .7, .2, 0], contorno: 1.1, borda: '#fff2f4', mole: .34, onda: .3, afina: 2 }, { pai: leuco });
  for (const [x, y, z, s] of [[-.45, .3, 0, .55], [.3, .42, .15, .5], [.2, -.4, -.1, .56]] as const) v.malha(bola(s, 9), { cor: '#7d4fa0', mancha: '#4a2a72', relevo: .5, grao: 1.4, contorno: .5 }, { pai: leuco, em: [x, y, z] });
  v.ponto('leucocito', leuco); const pega = v3(); v.ponto('hemacia', () => pega); const pegaP = v3(); v.ponto('plaqueta', () => pegaP); v.ponto('parede', () => v3(-2.9, 2.6, -4)); void pele;
  hem.name = 'hemacias';
  // A célula é translúcida: hemácia que a atravessasse pareceria engolida. O fluxo contorna, pelo lado do meio do vaso.
  const lado = v3(), desvia = (p: THREE.Vector3, c: { x: number; y: number }) => { const R = 2.75, dz = p.z - leuco.position.z; if (Math.abs(dz) >= R) return; const falta = Math.sqrt(R * R - dz * dz), dx = p.x - leuco.position.x, dy = p.y - leuco.position.y, longe = Math.hypot(dx, dy); if (longe >= falta) return; lado.set(dx, dy, 0).add(v3(c.x - leuco.position.x, c.y - leuco.position.y, 0).setLength(1.4)).setLength(falta); p.x = leuco.position.x + lado.x; p.y = leuco.position.y + lado.y; };
  return (t, f) => {
    const vel = 2.6, em = (z0: number, k: number) => ((z0 - t * vel * k + 42) % 84 + 84) % 84 - 42; let menor = 1e9;
    const w = trecho(f, 1, 1.9), zl = mistura(-13 + f * 7, -4.6, trecho(f, .8, 1.3)), c = CURVA_DO_VASO(zl); leuco.position.set(c.x + mistura(-2.3, -2.75, w), c.y - 1.7, zl); leuco.rotation.set(-t * .35 * (1 - w), 0, t * .05); leuco.scale.set(1 + w * .1, 1 - w * .18, 1 + w * .22);
    dados.forEach((d, i) => { const z = em(d.z, d.k * (1.12 - d.r * .07)), c = CURVA_DO_VASO(z); let r = d.r; if (z > 2.5) r = Math.max(r, 1.9); o.position.set(c.x + Math.cos(d.a + t * .05) * r, c.y + Math.sin(d.a + t * .05) * r, z); desvia(o.position, c); o.quaternion.setFromAxisAngle(d.e, t * d.w + d.z); o.scale.setScalar(d.s); o.updateMatrix(); hem.setMatrixAt(i, o.matrix); const l = o.position.distanceToSquared(v3(1.2, .4, 1)); if (l < menor) { menor = l; pega.copy(o.position); } });
    hem.instanceMatrix.needsUpdate = true; menor = 1e9;
    pd.forEach((d, i) => { const z = em(d.z, d.k * .8), c = CURVA_DO_VASO(z); o.position.set(c.x + Math.cos(d.a) * d.r, c.y + Math.sin(d.a) * d.r, z); o.rotation.set(t * .4 + i, t * .3, 0); o.scale.set(d.s, d.s * .5, d.s); o.updateMatrix(); plaq.setMatrixAt(i, o.matrix); const l = o.position.distanceToSquared(v3(-1.2, -1, 1)); if (l < menor) { menor = l; pegaP.copy(o.position); } }); plaq.instanceMatrix.needsUpdate = true;
  };
};

/** No tecido infectado: o macrófago encontra o vírus, abraça e digere. */
const tecidoInfectado: Lugar = v => {
  const gente = v.multidao(['#5c8f6b', '#8f7a4e', '#3f6f63'], 70, 9, 22, .32), perto = vizinhas(v, 6, { cor: '#6f9f7e', miolo: '#8a5a3a', perto: 13, longe: 20, raio: 4 });
 
  const mac = fagocito(v, 2.5, { cor: '#d9a066', mancha: '#a86a4a', manchas: .5, borda: '#ffe2ae' }, { em: [-2.3, 0, 0] });
  const nucleo = v.malha(bola(.95, 14), { cor: '#8a4f7f', mancha: '#5a2c5c', relevo: .5, grao: 1, contorno: .5 }, { em: [-3.2, .25, -.2], escala: [1, 1.25, .9] });
  const lis = Array.from({ length: 16 }, () => v.naEsfera(v.entre(.8, 1.9))), lm = v.muitas(bola(.17, 6), { cor: '#ff8a4a', luz: .5, relevo: .2, contorno: 1 }, 16, () => {}), o = new THREE.Object3D();
  const alvo = virus(v, .78, VIRUS), outros = [[3.6, 2.4, -2.6], [4.8, -1.9, -4], [1.4, 3.6, -5], [6, .8, -6]].map(e => virus(v, .6, VIRUS, { em: e as unknown as [number, number, number] })), pedacos = v.muitas(v.proteina(.12, 4, 2), { cor: '#e2614f', relevo: .4, contorno: .8 }, 34, () => {}), pd = espalhar(34);
  v.ponto('macrofago', () => v3(-3.4, 2.1, .9)); v.ponto('virus', alvo); v.ponto('pseudopode', () => v3(.75, 1.35, .5)); v.ponto('lisossomo', () => v3(-2, -.9, .9)); v.ponto('nucleo', nucleo);
  return (t, f) => {
    gente(t); perto(t); const chega = trecho(f, 0, .3), ab = Math.min(1, Math.max(0, (f - .2) / .72)), entra = trecho(f, .72, 1.05), digere = trecho(f, 1.1, 1.75);
    mac.abraca.value = ab; alvo.position.set(mistura(mistura(3.4, 1.12, chega), -1.35, entra), Math.sin(t * .7) * .06 * (1 - entra), 0); alvo.rotation.set(t * .12, t * .17, 0);
    alvo.traverse(x => { if ((x as THREE.Mesh).isMesh) unis(x).some.value = digere; }); alvo.visible = digere < 1;
    outros.forEach((x, i) => { x.position.y += Math.sin(t * .5 + i * 2) * .0012; x.rotation.set(t * .1, t * .14 + i, 0); });
    lis.forEach((p, i) => { const k = trecho(f, 1 + i * .012, 1.25 + i * .012); o.position.set(-2.3, 0, 0).add(p).lerp(alvo.position.clone().addScaledVector(p, .42), k); o.scale.setScalar(1 - trecho(f, 1.55, 1.9) * .6); o.updateMatrix(); lm.setMatrixAt(i, o.matrix); }); lm.instanceMatrix.needsUpdate = true;
    // Os pedaços do vírus vão para a superfície: é assim que o macrófago o apresenta aos linfócitos.
    pd.forEach((d, i) => { const k = trecho(f, 1.4 + i * .004, 1.95), a = alvo.position.clone().addScaledVector(d, .5), b = v3(-2.3, 0, 0).addScaledVector(d, 2.62); o.position.copy(a.lerp(b, k)); o.scale.setScalar(digere * (i % 2 ? 1 : .7)); o.updateMatrix(); pedacos.setMatrixAt(i, o.matrix); }); pedacos.instanceMatrix.needsUpdate = true;
  };
};

/** O linfócito B reconhece, vira plasmócito e solta anticorpos. */
const linfonodo: Lugar = v => {
  const perto = vizinhas(v, 11, { cor: '#7fb08a', miolo: '#6a4a8a', perto: 9, longe: 18, raio: 2.6 }), gente = v.multidao(['#8fc79a', '#c9b26a'], 50, 7, 20, .2);
  const B = v.grupoVazio({ em: [-1.4, 0, 0] }), corpo = v.casca(bola(1.75, 26), { cor: '#7cc4a0', opaco: .14, relevo: .3, grao: .8, pele: [.2, .7, .2, 0], contorno: 1.2, borda: '#dcffe0', mole: .22, onda: .3, afina: 2.6 }, { pai: B }), nuc = v.malha(bola(1.12, 16), { cor: '#7a56a6', mancha: '#4d3176', relevo: .5, grao: 1.1, contorno: .5 }, { pai: B });
  // Retículo rugoso: aumenta quando a célula vira fábrica de anticorpos.
  const reticulo = v.grupoVazio({ pai: B }); for (let i = 0; i < 6; i++) v.malha(new THREE.TorusGeometry(1.22 + i * .1, .045, 8, 60, 2.6), { cor: '#e0a05a', relevo: .5, grao: 2.5, contorno: .8 }, { pai: reticulo, gira: [i * .23, 1.2 + i * .1, -.6 + i * .12] });
  const rec = espalhar(34), receptores = anticorpos(v, 34, { pai: B }), alvo = virus(v, .55, VIRUS), N = 120, saem = anticorpos(v, N), dir = espalhar(N), giro = dir.map(() => v.naEsfera()); void corpo;
  v.ponto('linfocito', () => v3(-2.5, 1.55, .8)); v.ponto('receptor', () => v3(.35, .75, .5)); v.ponto('antigeno', alvo); v.ponto('anticorpo', () => v3(-1.4, 0, 0).addScaledVector(v3(.8, .3, .52).normalize(), 4.2)); v.ponto('reticulo', () => v3(-.5, -1, 1.1));
  return (t, f) => {
    perto(t); gente(t); const enc = trecho(f, .05, .5), fab = trecho(f, .55, .95), solta = Math.max(0, f - .72);
    B.rotation.y = Math.sin(t * .15) * .1; B.scale.setScalar(1 + fab * .16); nuc.scale.setScalar(1 - fab * .22); nuc.position.x = -fab * .45; reticulo.scale.setScalar(Math.max(.001, fab)); reticulo.visible = fab > .02;
    receptores.mover((i, o) => { o.position.copy(rec[i]).multiplyScalar(1.98); apontar(o, rec[i]); o.scale.setScalar(.72 * (1 - fab * .5)); }); alvo.position.set(mistura(4.6, 1.25, enc), mistura(1.4, .35, enc), 0); alvo.rotation.set(t * .2, t * .15, 0);
    saem.mover((i, o) => { const c = ((solta * 1.6 + i / N) % 1), k = solta > i / N * .5 ? 1 : 0, r = mistura(1.7, 9.5, c); o.position.set(-1.4, 0, 0).addScaledVector(dir[i], r); o.quaternion.setFromAxisAngle(giro[i], t * .5 + i); o.scale.setScalar(k * .85 * suave(c * 5) * suave((1 - c) * 6)); });
  };
};

/** De perto: o encaixe do anticorpo na espícula, e o vírus coberto. */
const encaixe: Lugar = v => {
  const gente = v.multidao(['#4f8f96', '#8f7a4e'], 60, 9, 20, .26); const alvo = v.grupoVazio(); virus(v, 1.7, { ...VIRUS, n: 54 }, { pai: alvo }); const pontas = espalhar(54), N = 130, ys = anticorpos(v, N, { pai: alvo }), vem = Array.from({ length: N }, () => v.naEsfera(v.entre(6, 11))), gira = vem.map(() => v.naEsfera()), q = new THREE.Quaternion(), q2 = new THREE.Quaternion();
  const outros = [[-6, 2.6, -6], [5.5, -2.4, -7], [2.5, 4.6, -9]].map(e => virus(v, 1.1, VIRUS, { em: e as unknown as [number, number, number] }));
  const frente = pontas.map((p, i) => ({ i, d: p.dot(v3(.25, .3, .92)) })).sort((a, b) => b.d - a.d)[0].i, mem = vesiculas(v, 40, () => v.naEsfera(v.entre(7, 14)), ['#f3d78a', '#9fd6c0'], .1);
  v.ponto('espicula', () => alvo.localToWorld(pontas[frente].clone().multiplyScalar(2.15))); v.ponto('braco', () => alvo.localToWorld(pontas[frente].clone().multiplyScalar(2.35).add(v3(.25, 0, 0)))); v.ponto('haste', () => alvo.localToWorld(pontas[(frente + 5) % 54].clone().multiplyScalar(2.9))); v.ponto('coberto', () => v3(-1.6, 1.9, .6));
  return (t, f) => {
    gente(t); mem.rotation.y = t * .01; alvo.rotation.set(Math.sin(t * .11) * .12, Math.sin(t * .13) * .16, 0); outros.forEach((x, i) => x.rotation.set(t * .1 + i, t * .12, 0));
    // No primeiro contato poucos anticorpos chegam, e devagar; no segundo, a memória manda muitos de uma vez.
    ys.mover((i, o) => {
      const p = i % 54, camada = Math.floor(i / 54), primeira = i < 16, ini = i === 0 ? .05 : primeira ? .12 + i * .035 : 1 + (i - 16) * .0042, k = trecho(f, ini, ini + (primeira ? .32 : .2)), alvoP = i === 0 ? frente : primeira ? (i * 11 + 3) % 54 : (p + 7 * camada) % 54;
      const d = pontas[alvoP]; q.setFromUnitVectors(v3(0, 1, 0), d.clone().negate()); q2.setFromAxisAngle(gira[i], t * .5 + i); o.position.copy(vem[i]).applyAxisAngle(gira[i], t * .03).lerp(d.clone().multiplyScalar(1.7 + .78 + camada * .05 + (camada ? .1 : 0)), k); o.quaternion.copy(q2).slerp(q, k); if (k > .98) o.rotateY(camada * 1.4 + i); const existe = primeira || f > .98 ? 1 : 0; o.scale.setScalar(existe * 1.05);
    });
  };
};

export const sangueEDefesa: Mergulho = {
  id: 'summary-biologia-sangue-e-imunologia', materia: 'biologia', nome: 'O corpo contra um vírus',
  atos: [
    { trilho: 'Corrente', quando: 'Sangue', onde: 'Dentro de uma vênula', titulo: ['Um rio', 'de células.'], tom: 'sangue', lugar: corrente, dura: 12,
      texto: 'O sangue é um tecido líquido. No plasma viajam as hemácias, discos sem núcleo cheios de hemoglobina, que levam oxigênio. Entre elas passam plaquetas, prontas para tampar um corte, e poucos leucócitos: são eles que defendem o corpo.',
      gancho: 'Seguir o leucócito',
      planos: [{ u: 0, de: [.6, .3, 15], para: [0, .8, -4] }, { u: .6, de: [1, .6, 9.5], para: [-.4, .5, -6] }, { u: 1, de: [1.5, .7, 7.6], para: [-.6, 0, -4] }],
      rotulos: [{ t: 'Hemácia', em: 'hemacia', d: 2.6, nota: 'Fina no meio, ela tem mais área para trocar gases e se dobra para passar em capilares mais estreitos que ela.' }, { t: 'Plaqueta', em: 'plaqueta', d: 2, nota: 'É um fragmento de célula, sem núcleo. Gruda na parede ferida e inicia a coagulação, que termina com a rede de fibrina.' }, { t: 'Endotélio', em: 'parede', d: 4, nota: 'Células achatadas que forram o vaso. Na inflamação elas se afastam um pouco, e o plasma escapa: daí o inchaço.' }] },
    { trilho: 'Patrulha', quando: 'Imunidade inata', onde: 'Junto à parede do vaso', titulo: ['Alguém', 'freou.'], tom: 'sangue', lugar: corrente, dura: 9,
      texto: 'Quando um tecido é invadido, ele avisa: os vasos se dilatam e a parede fica pegajosa para os leucócitos. Eles rolam, param e se espremem para fora. Chega mais sangue e mais líquido ao local: por isso a região fica vermelha, quente e inchada.',
      gancho: 'Sair do vaso atrás do invasor',
      planos: [{ u: 0, de: [1.5, .7, 7.6], para: [-.6, 0, -4] }, { u: 1, de: [.6, .2, 1.2], para: [-1.9, -.7, -4.6] }],
      rotulos: [{ t: 'Neutrófilo', em: 'leucocito', d: 3.8, nota: 'O núcleo em lobos é a marca dele. É o primeiro a chegar ao foco e devora bactérias em minutos ou horas.' }, { t: 'Parede do vaso', em: 'parede', d: 4, nota: 'A vasodilatação e a parede mais permeável são a causa de vermelhidão, calor e inchaço na inflamação.' }],
      previsao: { pergunta: 'A primeira linha de defesa reconhece exatamente qual vírus entrou?', opcoes: ['Sim, cada vírus tem o seu fagócito', 'Não, ela ataca padrões gerais'], certa: 1, porque: 'A imunidade inata é rápida e inespecífica. Quem distingue um invasor do outro é a adaptativa, que vem depois.' } },
    { trilho: 'Fagocitose', quando: 'Imunidade inata', onde: 'No tecido infectado', titulo: ['Um abraço', 'que engole.'], tom: 'linfa', lugar: tecidoInfectado, dura: 12, retrato: .5,
      texto: 'O macrófago encontra o vírus e estende a própria membrana em volta dele. Os pseudópodes se fecham e o invasor entra numa bolsa, o fagossomo. É rápido e serve para quase qualquer partícula estranha, mas não deixa memória.',
      gancho: 'Ver o que sobra dele',
      planos: [{ u: 0, de: [2.6, 1.6, 9.6], para: [.2, 0, 0] }, { u: .45, de: [2.4, 1, 5.6], para: [.3, 0, 0] }, { u: 1, de: [-.6, 1, 6.6], para: [-1.1, 0, 0] }],
      rotulos: [{ t: 'Macrófago', em: 'macrofago', d: 5, nota: 'Nasce como monócito no sangue e amadurece no tecido. Come vírus, bactérias e restos de células mortas.' }, { t: 'Pseudópode', em: 'pseudopode', d: 3, nota: 'Braço temporário da membrana, empurrado por dentro pelo citoesqueleto. A mesma manobra serve à ameba para comer.' }, { t: 'Vírus', em: 'virus', d: 2.8, nota: 'As espículas são proteínas da superfície. É por elas que a defesa vai reconhecer este vírus daqui em diante.' }] },
    { trilho: 'Apresentação', quando: 'Da inata à adaptativa', onde: 'Dentro do macrófago', titulo: ['O retrato', 'do invasor.'], tom: 'linfa', lugar: tecidoInfectado, dura: 11,
      texto: 'Lisossomos se fundem à bolsa e suas enzimas desmontam o vírus. O macrófago guarda alguns pedaços e os exibe na superfície. Esse pedaço é o antígeno: mostrado a um linfócito, ele liga a defesa rápida e geral à defesa específica.',
      gancho: 'Levar o antígeno ao linfonodo',
      planos: [{ u: 0, de: [-.6, 1, 6.6], para: [-1.1, 0, 0] }, { u: .45, de: [-.4, .5, 4.6], para: [-1.7, -.1, 0] }, { u: 1, de: [2.2, 2.2, 7.8], para: [-1.9, 0, 0] }],
      rotulos: [{ t: 'Lisossomo', em: 'lisossomo', d: 2.6, nota: 'Bolsa de enzimas digestivas ácidas. A mesma peça que recicla organelas velhas serve aqui para matar.' }, { t: 'Núcleo', em: 'nucleo', d: 3.4, nota: 'Visto através da membrana. O macrófago é uma célula completa; o vírus que ele comeu, não.' }],
      previsao: { pergunta: 'Quem vai produzir os anticorpos?', opcoes: ['O próprio macrófago', 'Linfócitos B transformados em plasmócitos'], certa: 1, porque: 'O macrófago só apresenta o antígeno. O linfócito B que o reconhece se multiplica e vira plasmócito.' } },
    { trilho: 'Anticorpos', quando: 'Imunidade adaptativa', onde: 'Num linfonodo', titulo: ['Uma célula', 'vira fábrica.'], tom: 'linfa', lugar: linfonodo, dura: 13,
      texto: 'Entre milhões de linfócitos B, só alguns têm o receptor que encaixa neste antígeno. Ativado, com ajuda de linfócitos T, ele se multiplica. Parte vira plasmócito, que enche o citoplasma de retículo e solta anticorpos. Parte vira célula de memória.',
      gancho: 'Acompanhar um anticorpo',
      planos: [{ u: 0, de: [3, 1.6, 8.4], para: [.3, 0, 0] }, { u: .4, de: [2.4, 1, 5.4], para: [0, .1, 0] }, { u: 1, de: [2.6, 2.4, 11], para: [-.6, 0, 0] }],
      rotulos: [{ t: 'Linfócito B', em: 'linfocito', d: 4.2, nota: 'Cada um nasce com um único tipo de receptor. O corpo não inventa a defesa na hora: ele escolhe quem já servia.' }, { t: 'Antígeno', em: 'antigeno', d: 2.6, nota: 'É a parte do invasor que o sistema imune reconhece. Vacina leva o antígeno; soro leva o anticorpo pronto.' }, { t: 'Anticorpo', em: 'anticorpo', d: 2.4, nota: 'Proteína em forma de Y, também chamada imunoglobulina. É feita no retículo rugoso, como toda proteína de exportação.' }] },
    { trilho: 'Encaixe', quando: 'Primeiro contato', onde: 'Na superfície do vírus', titulo: ['Chave', 'e fechadura.'], tom: 'agua', lugar: encaixe, dura: 12,
      texto: 'As pontas do Y se encaixam na espícula. Coberta, ela não consegue mais prender a célula: o vírus fica neutralizado. A haste livre serve de aviso para o fagócito comer mais depressa. No primeiro contato isso leva dias, e poucos anticorpos chegam.',
      gancho: 'E se o vírus voltar?',
      planos: [{ u: 0, de: [2.6, 1.8, 9.4], para: [0, 0, 0] }, { u: .5, de: [1.6, 1.4, 5], para: [.5, .6, 1.4] }, { u: 1, de: [-1.8, 1.6, 8.2], para: [0, 0, 0] }],
      rotulos: [{ t: 'Espícula', em: 'espicula', d: 2.4, nota: 'A proteína que o vírus usa para entrar na célula. Se ela muda por mutação, o anticorpo antigo encaixa pior.' }, { t: 'Haste do Y', em: 'haste', d: 2.6, nota: 'É igual em todos os anticorpos do mesmo tipo. Os fagócitos têm receptor para ela.' }],
      previsao: { pergunta: 'No segundo contato com o mesmo vírus, a resposta é:', opcoes: ['Igual à primeira', 'Mais rápida e mais forte'], certa: 1, porque: 'As células de memória ficaram no corpo por anos e já conhecem o antígeno.' } },
    { trilho: 'Memória', quando: 'Segundo contato', onde: 'Meses ou anos depois', titulo: ['Desta vez', 'ele não passa.'], tom: 'agua', lugar: encaixe, dura: 9,
      texto: 'As células de memória respondem de uma vez, e o vírus é coberto antes de causar sintomas. A vacina usa isso: mostra o antígeno sem a doença, e o corpo guarda a memória. O soro entrega anticorpos prontos: age na hora, mas não deixa memória.',
      gancho: '',
      planos: [{ u: 0, de: [-1.8, 1.6, 8.2], para: [0, 0, 0] }, { u: 1, de: [2.4, 2.6, 11.4], para: [0, 0, 0] }],
      rotulos: [{ t: 'Vírus coberto', em: 'coberto', d: 5.4, nota: 'Sem espícula livre, ele não entra em nenhuma célula. Os fagócitos terminam o serviço.' }, { t: 'Muitos anticorpos', em: 'haste', d: 3.4, nota: 'Vacina é imunização ativa: demora dias e dura anos. Soro é passiva: vale na hora, para picada de cobra ou raiva.' }] },
  ],
  fecho: 'A defesa inata chega em horas e serve para qualquer invasor. A adaptativa leva dias, acerta um só e nunca esquece dele: é essa lembrança que a vacina cria e que o soro não dá.',
};
