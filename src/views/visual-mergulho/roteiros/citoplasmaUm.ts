import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, unis, v3 } from '../vivo';
import { bola, mitocondrias, vesiculas } from '../pecasCelula';
import { hemaciaNoBanho } from '../pecasSangue';
import { AGUINHA, nuvem, passeio } from '../pecasMembrana';
import { celulaAberta, celulaVegetal, golgi, nucleo, reticulo } from '../pecasOrganela';

const ciclo = (t: number, passo: number, meio = .5) => (((t - 21) * passo + meio) % 1 + 1) % 1;

/** 0–1: água pura, tudo incha. 1–2: água salgada, tudo murcha. */
const banho: Lugar = v => {
  const H = v3(1.6, .4, .4), P = v3(6.1, -.1, 0), hem = hemaciaNoBanho(v, 1.45, { em: H.toArray(), gira: [1, 0, .2] }), cel = celulaVegetal(v, 4.5, 5.6, { em: [P.x, P.y, 1], gira: [0, -.3, 0] }), D = Array.from({ length: 220 }, () => v.naEsfera()), u0 = D.map(() => v.sorte());
  const agua = nuvem(v, AGUINHA.g(), AGUINHA.cor, 220, .25), sal = nuvem(v, bola(.1, 6), '#ffd070', 110, .5), s0 = Array.from({ length: 110 }, () => { let p = v3(); do p = v3(v.entre(-3, 12), v.entre(-5, 5.4), v.entre(-5, 3)); while (p.distanceTo(H) < 2 || (Math.abs(p.x - P.x) < 3 && Math.abs(p.y - P.y) < 3.4)); return p; }), cacos = nuvem(v, bola(1, 5), '#e03c34', 70, .2); v.multidao(['#5fbcc4', '#d9b27a'], 36, 13, 24, .2);
  v.ponto('hemacia', () => H.clone().add(v3(0, 1.25, .4))); v.ponto('parede', () => cel.localToWorld(v3(-1.2, 2.72, 0))); v.ponto('vacuolo', () => cel.localToWorld(v3(.3, -.5, .3))); v.ponto('membrana', () => cel.localToWorld(v3(1.2, 1.35, .2)));
  return (t, f) => {
    const seco = trecho(f, .95, 1.1), c = ciclo(t, .07, .6), k = trecho(c, .05, .5), estoura = trecho(c, .62, .7) * (1 - seco), volta = trecho(c, .94, 1), s = trecho(c, .05, .5) * (1 - trecho(c, .88, 1));
    hem.u.incha.value = k * (1 - volta) * (1 - seco); hem.u.murcha.value = s * seco; hem.m.scale.setScalar(1 + k * .22 * (1 - volta) * (1 - seco)); unis(hem.m).some.value = estoura * (1 - volta) * 1.05; hem.m.visible = estoura < .99 || volta > .3; hem.m.rotation.y = t * .1; cel.murcha.value = seco ? s : .16 * (1 - k); cel.rotation.y = -.3 + Math.sin(t * .2) * .08; cel.mover(t);
    agua(t, (i, p) => { const planta = i % 5 > 1, u = (u0[i] + t * .16) % 1, w = seco ? 1 - u : u, d = D[i]; if (planta) { const n = Math.pow(Math.abs(d.x) ** 7 + Math.abs(d.y) ** 7, -1 / 7), q = mistura(1.28, .55, w); p.set(P.x + d.x * n * 2.1 * q, P.y + d.y * n * 2.7 * q, P.z + 1.25 + d.z * .3); } else p.copy(H).addScaledVector(d, mistura(3, .9, w)); const parou = seco ? s > .02 ? 1 : .3 : planta ? 1 - k * .75 : 1 - estoura * .8; return 1.25 * suave(u * 6) * suave((1 - u) * 6) * parou; });
    sal(t, (i, p) => { p.copy(s0[i]).add(passeio(i, t, .16)); return seco * 1.1; }); cacos(t, (i, p) => { p.copy(H).addScaledVector(D[i], 1.5 + trecho(c, .62, .92) * 1.7); return estoura * (1 - volta) * .13 * (1 - trecho(c, .8, .94)); });
  };
};

/** 0–1: a célula inteira. 1–2: o retículo. 2–3: o Golgi. 3–4: a saída pela membrana. */
const fabrica: Lugar = v => {
  const C = celulaAberta(v, 6.2, { em: [4.8, 0, -1.6] }, { z: .18 }), N = nucleo(v, 1.85, { em: [3.2, .9, .1], gira: [.05, .1, 0] }, { fios: 10 }), RE = reticulo(v, { raio: 2.25, camadas: 4, passo: .36, de: -1.35, ate: 1.05, fundo: 1.15, ribossomos: 420 }, { em: [3.2, .9, .25] }), G = golgi(v, 1.2, { em: [7.6, -2.1, .35], gira: [.4, 0, -1.05] });
  const LISO = reticulo(v, { raio: .7, camadas: 3, passo: .4, de: 1.9, ate: 4.6, fundo: .8, cor: '#e8b45c' }, { em: [2.1, -2.9, .1] }), mito = mitocondrias(v, 13, i => [v3(6.9, 2.7, .1), v3(8.3, 1.5, .2), v3(5.7, 3.7, -.2), v3(.7, -1.1, .1), v3(4.6, -3.7, .2), v3(8.9, -.2, -.4), v3(.9, 3.4, -.2), v3(2.9, 4.2, -.3), v3(5.6, -4.5, -.3), v3(.2, .8, -.4), v3(7.4, 3.7, -1), v3(9.4, .9, -1.4), v3(3.7, -4.7, -1)][i], 1.5); vesiculas(v, 90, () => { const d = v.naEsfera(5.2 * Math.sqrt(v.sorte())); return v3(4.8 + d.x, d.y, -1.8 - Math.abs(d.z) * .5); }, ['#7fb8c9', '#d98f70', '#f0c27a', '#a8d8a0'], .13);
  // A proteína nasce no retículo, passa pelas bolsas do Golgi e sai.
  const n = 26, bolsa = nuvem(v, bola(1, 14), '#8fc0ff', n, .1), carga = nuvem(v, v.proteina(1, 8, 2), '#ffe066', n, .4), a0 = Array.from({ length: n }, (_, i) => ({ u: i / n, k: v.entre(-1, .8), d: v.naEsfera(), l: v.entre(-.5, .5) })), sai = v3(9.55, -4.05, .5), noGolgi = (k: number, r: number, th: number) => G.localToWorld(G.em(k, r, th)), a = v3(), b = v3(); v.multidao(['#c98a5a', '#5f9aa0', '#b56a72'], 50, 13, 26, .3);
  const rota = (x: typeof a0[number], u: number, p: typeof a) => { const s = RE.sacos[3]; if (u < .34) { a.copy(RE.onde(s, (x.k + 1) / 2, Math.PI / 2, 1.5)).setZ(.25); RE.localToWorld(a); b.copy(noGolgi(0, .9, x.l * 3)); p.lerpVectors(a, b, suave(u / .34)); p.y += Math.sin(u / .34 * Math.PI) * .35 * x.d.x; return 1; } if (u < .62) { const w = (u - .34) / .28; p.copy(noGolgi(w * 5, 1.06, x.l * 1.2 + .2)); return .75; } const w = (u - .62) / .38; a.copy(noGolgi(5.4, .8, x.l * 2)); b.copy(sai).add(v3(x.l * 1.6, x.l * 1.2, x.d.z * .5)); p.lerpVectors(a, b, suave(Math.min(1, w * 1.35))); if (w > .74) p.add(v3(.7, -.75, 0).multiplyScalar((w - .74) * 5)); return 1 - trecho(w, .72, .84); };
  v.ponto('nucleo', () => N.localToWorld(v3(-.4, 1.1, .4))); v.ponto('reticulo', () => RE.localToWorld(RE.onde(RE.sacos[3], .72, Math.PI / 2, 1).setZ(.1))); v.ponto('ribossomo', () => RE.localToWorld(RE.onde(RE.sacos[2], .4, Math.PI / 2, 1.3).setZ(.05))); v.ponto('golgi', () => noGolgi(3, 1, 1)); v.ponto('recebe', () => noGolgi(0, .9, .2)); v.ponto('envia', () => noGolgi(5, .8, 1.4)); v.ponto('liso', () => LISO.localToWorld(v3(-1.3, .6, .1))); v.ponto('mito', () => v3(6.9, 2.7, .3)); v.ponto('membrana', () => sai.clone().add(v3(.2, 1.5, -.1))); v.ponto('citosol', () => v3(5.6, 2.2, .3)); v.ponto('vesicula', () => { const p = v3(); rota(a0[5], .17, p); return p; }); v.ponto('fora', () => sai.clone().add(v3(1.1, -.4, 0)));
  return t => {
    const casca = trecho(Math.sin(t * .4), -1, 1); C.rotation.z = (casca - .5) * .015; mito.position.y = Math.sin(t * .5) * .05; N.rotation.y = .1 + Math.sin(t * .15) * .05;
    bolsa(t, (i, p) => { const u = (a0[i].u + t * .03) % 1, k = rota(a0[i], u, p); return .17 * k * suave(u * 14); }); carga(t, (i, p) => { const u = (a0[i].u + t * .03) % 1; rota(a0[i], u, p); const w = (u - .62) / .38; if (w > .74) p.addScaledVector(a0[i].d, (w - .74) * 2.4); p.z += .12; return .085 * suave(u * 14) * suave((1 - u) * 14); });
  };
};

export const citoplasmaUm: Mergulho = {
  id: 'summary-biologia-citoplasma-estrutura-e-componentes-i', materia: 'biologia', nome: 'A fábrica por dentro',
  atos: [
    { trilho: 'Água pura', quando: 'Meio hipotônico', onde: 'Duas células na água destilada', titulo: ['Uma estoura,', 'a outra não.'], tom: 'agua', lugar: banho, dura: 13,
      texto: 'Uma hemácia e uma célula de planta caem em água sem sal. Lá dentro há mais soluto, então a água entra nas duas. A hemácia só tem a membrana: incha e rompe. A célula vegetal tem uma parede de celulose em volta, que segura a pressão. Ela fica túrgida, cheia e firme.',
      gancho: 'E se a água for salgada?',
      planos: [{ u: 0, de: [0, 2, 21], para: [3, 0, 0] }, { u: .5, de: [2.6, .9, 17.5], para: [3.6, -.8, 0] }, { u: 1, de: [3.4, .6, 15], para: [4, -.6, 0] }], retrato: .8,
      rotulos: [{ t: 'Hemácia', em: 'hemacia', d: 5, nota: 'Sem parede, a membrana estica até romper. O nome disso é hemólise.' }, { t: 'Parede de celulose', em: 'parede', d: 5, nota: 'Rígida e porosa: deixa a água passar, mas não deixa a célula crescer além do limite.' }, { t: 'Vacúolo', em: 'vacuolo', d: 5, nota: 'Guarda a maior parte da água. Cheio, empurra tudo contra a parede e deixa a planta ereta.' }],
      previsao: { pergunta: 'Na osmose, quem atravessa a membrana?', opcoes: ['O sal', 'A água'], certa: 1, porque: 'O soluto não consegue passar. Quem se move é a água, em direção ao lado que tem mais soluto.' } },
    { trilho: 'Água salgada', quando: 'Meio hipertônico', onde: 'As mesmas células no sal', titulo: ['Agora a água', 'vai embora.'], tom: 'agua', lugar: banho, dura: 13,
      texto: 'Os pontos dourados são sal. Com mais soluto do lado de fora, a água sai das duas. A hemácia murcha e fica cheia de pontas. Na planta, a parede continua no lugar e o conteúdo se solta dela: é a plasmólise. É por isso que a salada temperada com sal solta água.',
      gancho: 'O que há dentro da célula?',
      planos: [{ u: 0, de: [3.4, .6, 15], para: [4, -.6, 0] }, { u: .5, de: [2.8, 1, 17], para: [3.7, -.8, 0] }, { u: 1, de: [5.6, .8, 13], para: [5, -.6, 0] }], retrato: .7,
      rotulos: [{ t: 'Membrana solta', em: 'membrana', d: 5, nota: 'Plasmólise. Se a célula voltar para a água pura, ela se recupera: não é morte celular.' }, { t: 'Hemácia murcha', em: 'hemacia', d: 5, nota: 'Crenação. O mesmo efeito desidrata as bactérias da carne salgada e a conserva.' }] },
    { trilho: 'Por dentro', quando: 'Célula aberta', onde: 'No meio do citoplasma', titulo: ['Uma cidade', 'em miniatura.'], tom: 'citosol', lugar: fabrica, dura: 12,
      texto: 'Abrimos uma célula animal. O líquido que preenche tudo é o citosol: água, sais e enzimas, onde a glicose começa a ser quebrada. Boiando nele estão as organelas. Siga a linha azul, laranja e rosa: é por ali que uma proteína nasce, é acabada e vai embora.',
      gancho: 'Onde a proteína nasce',
      planos: [{ u: 0, de: [2, 3, 25], para: [3.2, 0, 0] }, { u: .5, de: [3.6, 1.6, 19.5], para: [3.9, -.9, 0] }, { u: 1, de: [3.6, 1.6, 14], para: [3.6, 0, 0] }], retrato: .8,
      rotulos: [{ t: 'Citosol', em: 'citosol', d: 6, nota: 'É aqui que acontece a glicólise, e não dentro da mitocôndria.' }, { t: 'Núcleo', em: 'nucleo', d: 6, nota: 'Guarda o DNA e manda as instruções em forma de RNA mensageiro.' }, { t: 'Mitocôndria', em: 'mito', d: 5, nota: 'Usa o oxigênio para transformar a energia do alimento em ATP.' }, { t: 'Retículo liso', em: 'liso', d: 5, nota: 'Sem ribossomos. Fabrica lipídios, neutraliza drogas no fígado e guarda cálcio no músculo.' }] },
    { trilho: 'Rugoso', quando: 'Primeira etapa', onde: 'Ao lado do núcleo', titulo: ['Bolsas cobertas', 'de grãos.'], tom: 'citosol', lugar: fabrica, dura: 12,
      texto: 'Colado ao núcleo fica o retículo rugoso. Os grãos dourados são ribossomos: cada um lê o RNA mensageiro e monta uma proteína, que cai para dentro da bolsa. Daqui saem as proteínas que vão para fora da célula, para a membrana ou para os lisossomos.',
      gancho: 'Seguir a vesícula',
      planos: [{ u: 0, de: [3.6, 1.6, 14], para: [3.6, 0, 0] }, { u: .5, de: [5, 1.8, 9], para: [4, .4, 0] }, { u: 1, de: [6.4, .4, 8.5], para: [5.6, -.7, 0] }], retrato: .85,
      rotulos: [{ t: 'Ribossomo', em: 'ribossomo', d: 2.6, nota: 'Feito de RNA e proteína, sem membrana nenhuma. Existe em toda célula, até nas bactérias.' }, { t: 'Bolsa do retículo', em: 'reticulo', d: 3.4, nota: 'As cisternas são contínuas com o envoltório do núcleo.' }, { t: 'Vesícula', em: 'vesicula', d: 3, nota: 'Um pedaço da própria bolsa que se solta levando a proteína.' }],
      previsao: { pergunta: 'Para onde vai a vesícula agora?', opcoes: ['Direto para fora', 'Para outra organela'], certa: 1, porque: 'Antes de sair, a proteína passa pelo complexo golgiense, que a modifica e escreve o endereço.' } },
    { trilho: 'Golgi', quando: 'Segunda etapa', onde: 'Entre as bolsas empilhadas', titulo: ['Acabamento', 'e endereço.'], tom: 'citosol', lugar: fabrica, dura: 12,
      texto: 'O complexo golgiense é uma pilha de bolsas curvas. De um lado chegam as vesículas do retículo; do outro, elas saem prontas. No caminho, a proteína ganha açúcares e um endereço: membrana, lisossomo ou exportação. Também é aqui que nascem os lisossomos.',
      gancho: 'Ver a saída',
      planos: [{ u: 0, de: [6.4, .4, 8.5], para: [5.6, -.7, 0] }, { u: .5, de: [7, .3, 8.6], para: [6.4, -2.7, 0] }, { u: 1, de: [8, -1, 8], para: [7.4, -3.3, 0] }], retrato: .85,
      rotulos: [{ t: 'Face que recebe', em: 'recebe', d: 3.2, nota: 'Voltada para o retículo. As vesículas se fundem com ela.' }, { t: 'Bolsa do Golgi', em: 'golgi', d: 3.4, nota: 'Cada bolsa tem enzimas próprias. A modificação mais comum é prender açúcares, a glicosilação.' }, { t: 'Face que envia', em: 'envia', d: 3.2, nota: 'Separa os produtos por destino. Na planta, ajuda a formar a parede celular.' }] },
    { trilho: 'Saída', quando: 'Última etapa', onde: 'Encostada na membrana', titulo: ['A vesícula', 'vira membrana.'], tom: 'citosol', lugar: fabrica, dura: 12,
      texto: 'A vesícula encosta na membrana, funde-se com ela e solta a proteína do lado de fora, sem abrir nenhum buraco. É a exocitose, o jeito como a célula libera insulina ou enzimas digestivas.',
      gancho: '',
      planos: [{ u: 0, de: [8, -1, 8], para: [7.4, -3.3, 0] }, { u: .5, de: [8.4, -2.4, 9], para: [8, -4.9, 0] }, { u: 1, de: [9.2, -2.8, 8], para: [8.6, -4.9, 0] }], retrato: .7,
      rotulos: [{ t: 'Membrana plasmática', em: 'membrana', d: 4, nota: 'Mosaico fluido de fosfolipídios e proteínas. Recebe de volta a membrana de cada vesícula.' }, { t: 'Proteína liberada', em: 'fora', d: 3.4, nota: 'Exportar em vesícula gasta ATP. A difusão facilitada, que usa proteína de passagem, não gasta.' }] },
  ],
  fecho: 'Em água pura a água entra: a hemácia rompe e a célula vegetal só fica túrgida, porque tem parede.',
};
