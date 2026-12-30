import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { nuvem } from '../pecasMembrana';
import { formaDoNeuronio, neuronio } from '../pecasNervo';
import { malhasDoOrgao } from '../orgaos';
import { corpoDeNervos, encefalo, medulaNaVertebra, noCorpo, olho, via } from '../pecasEncefalo';

const rede: Lugar = v => {
  corpoDeNervos(v); v.ponto('cerebro', () => noCorpo(-.03, .4, .05)); v.ponto('medula', () => noCorpo(-.004, .12, .0)); v.ponto('nervos', () => noCorpo(-.135, .1, .0)); return () => {};
};

const EN = 15;
const regioes: Lugar = v => {
  const e = encefalo(v, EN, { gira: [0, -1.15, 0] }), em = (x: number, y: number, z: number) => () => e.localToWorld(v3(x, y, z).multiplyScalar(EN));
  // O hipotálamo fica no meio, coberto pelos hemisférios: a luz é o que o mostra.
  const hip = v.malha(bola(.42, 12), { cor: '#8fe0c8', luz: .9, contorno: 1, borda: '#e0fff4', relevo: .1 }, { em: [0, -.045 * EN, -.02 * EN], pai: e });
  v.ponto('cerebro', em(.12, .19, -.12)); v.ponto('cerebelo', em(.1, -.075, .21)); v.ponto('bulbo', em(.03, -.22, .13)); v.ponto('hipotalamo', hip);
  return (_t, f) => { const passo = [trecho(f, .06, .16) * (1 - trecho(f, .32, .4)), trecho(f, .36, .46) * (1 - trecho(f, .64, .72)), trecho(f, .68, .78)]; passo.forEach((k, i) => { e.acende[i].value = k; }); };
};

/** Fase 0–1: o simpático domina. 1–2: o parassimpático retoma. Os dois fios nunca se apagam. */
const visceras: Lugar = v => {
  const ritmo = { value: 0 }, aperto = { value: 0 }, HP = v3(-1, -1.5, 0), EP = v3(3, -1.7, -.6), OP = v3(-1.2, 3.1, 0);
  const cg = v.grupoVazio({ em: [HP.x, HP.y, HP.z] }); for (const { g, m } of malhasDoOrgao('coracao', 7.4)) v.malha(g, { cor: '#f6d2ca', relevo: .06, grao: 1.2, contorno: .5, borda: '#ffc0ac', lustro: .6, mapa: m.map, mapaRelevo: m.normalMap, uniforms: { ritmo }, forma: 'uniform float ritmo; vec3 forma(vec3 p) { float b = fract(ritmo), s = exp(-pow((b - .18 - p.y * .012) / .1, 2.)); vec3 c = vec3(0., p.y, 0.); return c + (p - c) * (1. - s * .1 * smoothstep(2.4, -1.4, p.y)); }' }, { pai: cg });
  const eg = v.grupoVazio({ em: [EP.x, EP.y, EP.z] }); for (const { g, m } of malhasDoOrgao('estomago', 6)) { g.rotateY(-Math.PI / 2); v.malha(g, { cor: '#f2dcd4', relevo: .1, grao: 1.8, contorno: .5, borda: '#ffb9a2', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, uniforms: { aperto }, forma: 'uniform float aperto; vec3 forma(vec3 p) { float s = p.y + p.x * .35, k = pow(.5 + .5 * sin(s * 2.4 + tempo * 2.2), 4.) * aperto; vec3 c = vec3(.5, p.y, 0.); p.xz = c.xz + (p.xz - c.xz) * (1. - .16 * k); return p; }' }, { pai: eg }); }
  const o = olho(v, 4.4, { em: [OP.x, OP.y, OP.z], gira: [.05, .3, 0] });
  // Dois comandos que chegam a cada órgão, sempre os dois.
  const fios = (desvio: number, cor: string) => [[v3(.6 + desvio, 9.4, -3), v3(.5 + desvio, 6.4, -3), v3(-.2 + desvio, 4.2, -2.4), v3(OP.x + desvio * .5, OP.y, -1.4)], [v3(1.4 + desvio, 9.4, -3), v3(1.7 + desvio, 5, -2.4), v3(1 + desvio, 2.2, -1.2), v3(HP.x + desvio * .6 + .3, HP.y + 1.9, -.3)], [v3(2.6 + desvio, 9.4, -3), v3(3.3 + desvio, 5, -2.6), v3(3.4 + desvio, 2, -1.8), v3(EP.x + desvio * .6 + .4, EP.y + 1.6, -.9)]].map(p => via(v, p, .1, cor));
  const simp = fios(.38, '#e8734a'), para = fios(-.38, '#5f8fe8'), corre = (L: ReturnType<typeof via>[], t: number, w: number) => L.forEach((x, i) => { const u = (t * w + i * .33) % 1; x.corre(.02 + u * .96); });
  const A = 60, adrenalina = nuvem(v, bola(.09, 6), '#ffb060', A, 1), d = Array.from({ length: A }, () => ({ a: v.naEsfera(), u: v.sorte(), q: v.sorte() }));
  v.ponto('pupila', () => o.localToWorld(v3(0, 0, 1.3))); v.ponto('coracao', () => HP.clone().add(v3(-.9, -.4, 1.4))); v.ponto('estomago', () => EP.clone().add(v3(.7, .2, 1.3))); v.ponto('simpatico', () => simp[1].em(.45)); v.ponto('parassimpatico', () => para[1].em(.45));
  let fase = 0, antes = -1;
  return (t, f) => {
    const s = trecho(f, .02, .3) * (1 - trecho(f, 1.02, 1.35)), dt = antes < 0 ? 0 : Math.min(.1, Math.max(0, t - antes)); antes = t; fase += dt * mistura(.95, 2.3, s); ritmo.value = fase; aperto.value = mistura(1, .04, s); o.pupila.value = mistura(.24, .68, s);
    corre(simp, t, mistura(.16, .75, s)); corre(para, t, mistura(.62, .14, s));
    adrenalina(t, (i, p) => { const x = d[i], u = (x.u + t * .3) % 1, c = [OP, HP, EP][i % 3]; p.copy(c).addScaledVector(x.a, 3.6 - u * 1.4); return s * Math.sin(u * Math.PI); });
  };
};

/** Fase 0–1: a medula dentro do osso. 1–2: o osso se desfaz e o reflexo acontece. */
const medula: Lugar = v => {
  const m = medulaNaVertebra(v), k = m.K, Z = m.face + .16, N = { pai: m.med }, PULSO = v3(8.1, .9, 1.2), NO_PULSO = v3(1.2, 3, 0);
  v.multidao(['#4a5aa8', '#7a5ad0'], 40, 14, 28, .3);
  const cena = v.grupoVazio(), mao = v.grupoVazio({ pai: cena, em: PULSO.toArray(), gira: [-.5, Math.PI, .42] }); for (const { g } of malhasDoOrgao('mao', 8)) v.malha(g, { cor: '#dba388', mancha: '#c47f6c', manchas: .5, relevo: .16, grao: 2.6, pele: [.3, .3, .7, 0], contorno: .45, borda: '#ffd8c4', lustro: .35 }, { pai: mao, em: NO_PULSO.clone().negate().toArray() });
  // Chapa quente: serpentina em brasa.
  const espiral = Array.from({ length: 160 }, (_, i) => { const a = i / 159 * 6.283 * 3.4, r = .5 + i / 159 * 2.3; return v3(Math.cos(a) * r, 0, Math.sin(a) * r); }), chapa = v.grupoVazio({ pai: cena, em: [7.3, -5.15, 4] }); v.tubo(espiral, .17, { cor: '#ff5a22', luz: .95, contorno: .8, borda: '#ffd08a', relevo: .15, grao: 2 }, { pai: chapa }, 420, 12); v.malha(new THREE.CylinderGeometry(3.2, 3.3, .3, 64), { cor: '#2a2628', relevo: .2, grao: 2, contorno: .6, borda: '#ff9a5a', lustro: .7 }, { pai: chapa, em: [0, -.32, 0] });
  const DORSAL = [v3(4.4, .35, Z - 1.6), v3(3.1, 1.45, Z - 1.4), v3(1.8, 1.7, Z - .6), v3(.92 * k, .86 * k, Z), v3(.66 * k, .5 * k, Z)], VENTRAL = [v3(.6 * k, -.3 * k, Z), v3(.85 * k, -.75 * k, Z), v3(1.9, -1.4, Z - .5), v3(3.2, -.85, Z - 1.4), v3(4.4, .05, Z - 1.6)];
  const sens = via(v, [v3(7.95, .75, 1.3), v3(7.7, 1.8, 1.3), v3(6.8, 1.7, 1.9), v3(5.6, .8, 2.6), ...DORSAL], .1, '#6fa0ff', N), motor = via(v, [...VENTRAL, v3(5.6, .2, 2.4), v3(7, .7, 1.8), v3(7.9, 1.2, 1.4), v3(8.2, .7, 1.2)], .1, '#ff8a6a', N);
  // Dentro da mão os fios aparecem por transparência: giram com ela, presos no punho.
  const naMao = (p: THREE.Vector3[], cor: string) => { const f = via(v, p, .09, cor, { pai: mao }), m = f.malha.material as THREE.ShaderMaterial; m.depthTest = false; m.transparent = true; f.malha.renderOrder = 9; return f; };
  const pele = naMao([v3(-1.7, -6.05, 0), v3(-1.5, -4.2, 0), v3(-.9, -2.2, 0), v3(.05, 0, 0)], '#6fa0ff'), musculo = naMao([v3(-.05, 0, 0), v3(-.4, -1, 0), v3(-.5, -2, 0)], '#ff8a6a');
  const inter = neuronio(v, formaDoNeuronio(12, { dendritos: 6, alcance: .34, corpo: .13 }).g, { cor: '#9adf9a', mancha: '#4f9f7a', borda: '#e4ffe0' }, { ...N, em: [.66 * k, .1 * k, Z + .02] }); inter.u.frente.value = -9;
  v.ponto('branca', () => m.med.localToWorld(v3(-1.08 * k, -.1 * k, Z))); v.ponto('cinzenta', () => m.med.localToWorld(v3(-.7 * k, -.25 * k, Z))); v.ponto('osso', () => v3(.4, 5.4, 1.4)); v.ponto('dura', () => m.med.localToWorld(v3(0, 1.55, 1.6)));
  v.ponto('sensitivo', () => m.med.localToWorld(v3(2.2, 1.66, Z - .7))); v.ponto('motor', () => m.med.localToWorld(v3(2.1, -1.34, Z - .6))); v.ponto('inter', inter); v.ponto('mao', () => mao.localToWorld(v3(-.8, -2.6, -.9)));
  return (t, f) => {
    // O reflexo se repete pelo relógio, não pelo avanço do ato: parado na leitura, ele continua acontecendo.
    const r = trecho(f, .98, 1.12), T = ((t + 6.56) / 8) % 1; m.osso.value = r * 1.02; cena.visible = inter.visible = sens.malha.visible = motor.malha.visible = r > .01; cena.scale.setScalar(Math.max(1e-3, r)); const u = (a: number, b: number) => Math.min(1, Math.max(0, (T - a) / (b - a)));
    pele.corre(u(.16, .28)); sens.corre(u(.27, .44)); inter.u.frente.value = mistura(-1, 2.2, u(.42, .5)); motor.corre(u(.48, .63)); musculo.corre(u(.62, .7)); m.sobe.value = mistura(-6, 18, u(.46, .95));
    mao.rotation.x = -.5 - suave(u(.67, .76)) * .75 * (1 - suave(u(.92, 1)));
  };
};

/** O mesmo reflexo visto no corpo: a volta curta acaba antes de a notícia chegar à cabeça. */
const doisCaminhos: Lugar = v => {
  const c = corpoDeNervos(v); c.separa.value = .7; c.sono.value = .55; const e = (x: number, y: number, z = .012) => noCorpo(x, y, z), curto = [e(.163, -.1), e(.158, -.04), e(.137, .09), e(.105, .2), e(.06, .262), e(-.004, .27)];
  const ida = via(v, curto, .055, '#6fa0ff'), volta = via(v, [...curto].reverse().slice(0, 4).map(p => p.clone().add(v3(-.16, -.22, .1))), .055, '#ff8a6a'), sobe = via(v, [e(-.004, .27), e(-.004, .31), e(-.004, .35), e(.01, .39, .03)], .07, '#ffd27a');
  const dor = v.malha(bola(1.1, 16), { cor: '#ffb84a', luz: 1.2, opaco: .12, contorno: 1.2, borda: '#ffe2a0', soma: true }, { em: e(.01, .4, .02).toArray() });
  v.ponto('medula', () => e(-.004, .27)); v.ponto('mao', () => e(.163, -.1)); v.ponto('cortex', () => e(.012, .415, .04));
  return t => { const T = ((t + 3.85) / 7) % 1, u = (a: number, b: number) => Math.min(1, Math.max(0, (T - a) / (b - a))); ida.corre(u(.08, .4)); volta.corre(u(.42, .62)); sobe.corre(u(.42, .84)); dor.scale.setScalar(Math.max(1e-3, trecho(T, .8, .9) * (1 - trecho(T, .96, 1)) * (1 + .08 * Math.sin(t * 5)))); };
};

export const nervosoDois: Mergulho = {
  id: 'summary-biologia-coordenacao-nervosa-ii', materia: 'biologia', nome: 'Quem decide o quê', orgaos: ['nervos', 'cerebro', 'coracao', 'olho', 'estomago', 'vertebra', 'mao'],
  atos: [
    { trilho: 'A rede', quando: 'Agora mesmo', onde: 'No corpo todo', titulo: ['Um centro', 'e muitos fios.'], tom: 'nervo', lugar: rede, dura: 10,
      texto: 'O sistema nervoso central, em dourado, é o encéfalo e a medula espinhal, guardados por osso. O periférico, em azul, são os nervos e gânglios que ligam esse centro a todo o resto. Uns levam notícias da pele e dos órgãos, outros trazem ordens para músculos e glândulas.',
      gancho: 'Subir ao encéfalo',
      planos: [{ u: 0, de: [-2, 1, 33], para: [-3.4, .4, 0] }, { u: .6, de: [2, 4, 25], para: [-2, 3, 0] }, { u: 1, de: [-1, 6, 20], para: [-2.2, 5, 0] }], retrato: .7,
      rotulos: [{ t: 'Encéfalo', em: 'cerebro', d: 6, nota: 'Protegido pelo crânio, por três meninges e por um líquido que amortece os impactos.' }, { t: 'Medula espinhal', em: 'medula', d: 7, nota: 'Corre dentro da coluna. Conduz os impulsos entre corpo e encéfalo e decide sozinha os reflexos.' }, { t: 'Nervos', em: 'nervos', d: 7, nota: 'Nervo não é neurônio: é um feixe com milhares de axônios, embrulhado em tecido conjuntivo.' }] },
    { trilho: 'Encéfalo', quando: 'Ao mesmo tempo', onde: 'Dentro do crânio', titulo: ['Três regiões,', 'três ofícios.'], tom: 'nucleo', lugar: regioes, dura: 14,
      texto: 'O cérebro sente, decide, lembra e comanda o movimento voluntário. O cerebelo não manda mover: ele ajusta a força, coordena e mantém o equilíbrio. O tronco encefálico cuida do que não pode parar, e é no bulbo que ficam os centros da respiração e do coração.',
      gancho: 'E o que não depende da vontade?',
      planos: [{ u: 0, de: [-3, 2, 26], para: [-1.6, -.2, 0] }, { u: .5, de: [2, -.4, 21.5], para: [-1.2, -.6, 0] }, { u: 1, de: [-1, -1.2, 23], para: [-1.4, -.6, 0] }], retrato: .92,
      rotulos: [{ t: 'Cérebro', em: 'cerebro', d: 6, nota: 'O córtex, por fora, é de substância cinzenta e muito dobrado: assim cabe mais superfície no mesmo crânio.' }, { t: 'Cerebelo', em: 'cerebelo', d: 5, nota: 'Uma lesão aqui não paralisa. A pessoa se move, mas sem precisão e sem equilíbrio.' }, { t: 'Bulbo', em: 'bulbo', d: 5, nota: 'Pequeno e vital. Uma lesão que o córtex suportaria pode parar a respiração quando atinge esta região.' }],
      previsao: { pergunta: 'Num susto, o que acontece com a digestão?', opcoes: ['Ela acelera', 'Ela é freada'], certa: 1, porque: 'O simpático desvia sangue e energia para os músculos. Digerir pode esperar alguns minutos.' } },
    { trilho: 'Simpático', quando: 'Diante do perigo', onde: 'Olho, coração, estômago', titulo: ['Lutar', 'ou fugir.'], tom: 'torax', lugar: visceras, dura: 12,
      texto: 'Um susto, e o simpático passa a dominar. A pupila se abre, o coração acelera, os brônquios se dilatam e o fígado solta glicose no sangue. A digestão é freada. Nada disso passa pela sua vontade: é o sistema nervoso autônomo agindo com noradrenalina.',
      gancho: 'O perigo passou',
      planos: [{ u: 0, de: [-2, 1.4, 19], para: [-1.4, .8, 0] }, { u: .5, de: [1.6, 1, 16], para: [-.5, .5, 0] }, { u: 1, de: [.6, 1.2, 18], para: [-.6, .5, 0] }], retrato: .8,
      rotulos: [{ t: 'Pupila', em: 'pupila', d: 4.6, nota: 'Aberta, deixa entrar mais luz. É uma das pistas de que o simpático está dominando.' }, { t: 'Coração', em: 'coracao', d: 5.6, nota: 'Bate mais rápido e mais forte. O marca-passo continua sendo dele: o nervo só muda o ritmo.' }, { t: 'Estômago', em: 'estomago', d: 5.6, nota: 'Quase parado. Por isso exercício intenso logo depois de comer costuma cair mal.' }] },
    { trilho: 'Parassimpático', quando: 'Depois do susto', onde: 'Os mesmos órgãos', titulo: ['Descansar', 'e digerir.'], tom: 'torax', lugar: visceras, dura: 12,
      texto: 'Agora predomina o parassimpático, que usa acetilcolina. A pupila se fecha, o coração desacelera e o estômago volta a trabalhar. Repare nos dois fios que chegam a cada órgão: nenhum se apaga. Os dois agem o tempo todo, e o que muda é qual deles pesa mais.',
      gancho: 'Entrar na coluna',
      planos: [{ u: 0, de: [.6, 1.2, 18], para: [-.6, .5, 0] }, { u: .5, de: [2.4, .6, 16], para: [-.4, .5, 0] }, { u: 1, de: [0, 1, 18], para: [-.8, .5, 0] }], retrato: .8,
      rotulos: [{ t: 'Fio do simpático', em: 'simpatico', d: 5, nota: 'Continua ativo, em ritmo baixo. Sem nenhum tônus dele, a pressão cairia demais.' }, { t: 'Fio do parassimpático', em: 'parassimpatico', d: 5, nota: 'Boa parte dele chega pelo nervo vago, que sai do bulbo e alcança coração, pulmões e tubo digestório.' }, { t: 'Estômago', em: 'estomago', d: 5.6, nota: 'O movimento e a secreção aumentam. É por isso que a calmaria depois da refeição ajuda a digerir.' }] },
    { trilho: 'Medula', quando: 'Em corte', onde: 'Dentro de uma vértebra', titulo: ['Um H', 'no meio do osso.'], tom: 'nervo', lugar: medula, dura: 11,
      texto: 'Esta é uma vértebra do pescoço, com a medula passando pelo canal. No corte aparece um H de substância cinzenta, onde estão os corpos dos neurônios. Em volta, a branca é feita de axônios com mielina. No cérebro é o contrário: a cinzenta fica por fora.',
      gancho: 'Encostar numa chapa quente',
      planos: [{ u: 0, de: [-4, 4, 28], para: [-2, .4, 0] }, { u: .6, de: [1.4, 1.6, 20], para: [-1.1, .2, 3] }, { u: 1, de: [-1, 2, 21], para: [-1.2, .3, 2] }], retrato: .7,
      rotulos: [{ t: 'Substância cinzenta', em: 'cinzenta', d: 3.8, nota: 'Corpos celulares e sinapses. É aqui que um sinal pode virar resposta sem consultar o encéfalo.' }, { t: 'Substância branca', em: 'branca', d: 3.8, nota: 'Feixes de axônios que sobem e descem. A cor clara vem da gordura da mielina.' }, { t: 'Vértebra', em: 'osso', d: 7, nota: 'O osso protege a medula. Os nervos saem pelos vãos entre uma vértebra e a seguinte.' }],
      previsao: { pergunta: 'Você tira a mão do quente antes ou depois de sentir a dor?', opcoes: ['Antes', 'Depois'], certa: 0, porque: 'A resposta é decidida na medula, e a ordem volta pelo caminho curto. A dor só existe quando o sinal chega ao córtex.' } },
    { trilho: 'Arco reflexo', quando: 'Em milésimos de segundo', onde: 'Da pele ao músculo', titulo: ['A medula', 'responde sozinha.'], tom: 'nervo', lugar: medula, dura: 14,
      texto: 'O receptor da pele dispara. O neurônio sensitivo leva o sinal pela raiz dorsal, a de trás. Na substância cinzenta, um interneurônio passa a mensagem ao neurônio motor, que sai pela raiz ventral e contrai o músculo. A mão recua. O encéfalo não foi consultado.',
      gancho: 'E a dor, quando chega?',
      planos: [{ u: 0, de: [-1, 2, 21], para: [-1.2, .3, 2] }, { u: .3, de: [5, 1, 25], para: [2.6, -2, 1] }, { u: 1, de: [4, 1.4, 25], para: [2.4, -1.8, 1] }], retrato: .6,
      rotulos: [{ t: 'Neurônio sensitivo', em: 'sensitivo', d: 5, nota: 'Aferente: leva para dentro. Seu corpo celular fica no gânglio, aquele inchaço da raiz dorsal.' }, { t: 'Neurônio motor', em: 'motor', d: 5, nota: 'Eferente: leva para fora. Sai pela raiz ventral e termina no músculo, que é o efetor.' }, { t: 'Interneurônio', em: 'inter', d: 3.4, nota: 'Liga os dois. O reflexo do joelho dispensa essa peça: ali o sensitivo fala direto com o motor.' }, { t: 'Mão', em: 'mao', d: 8, nota: 'Fora de escala: a medula tem pouco mais de um centímetro de largura.' }] },
    { trilho: 'Dois caminhos', quando: 'Um instante depois', onde: 'Da medula à cabeça', titulo: ['A dor', 'chega atrasada.'], tom: 'nervo', lugar: doisCaminhos, dura: 11,
      texto: 'O mesmo sinal também sobe pela substância branca até o córtex. É um caminho mais longo e com mais sinapses, e só no fim dele existe a sensação de dor. Quando você sente, a mão já saiu de lá. O ato voluntário precisa dessa viagem inteira, ida e volta.',
      gancho: '',
      planos: [{ u: 0, de: [2, 4, 25], para: [-1, 2.8, 0] }, { u: .5, de: [4, 5, 22], para: [-.8, 3.8, 0] }, { u: 1, de: [2, 7, 18], para: [-1.2, 5.6, 0] }], retrato: 1,
      rotulos: [{ t: 'Córtex', em: 'cortex', d: 6, nota: 'Só aqui o sinal vira dor consciente. Sem a ligação com ele, o reflexo ocorreria, mas nada seria sentido.' }, { t: 'Volta curta', em: 'medula', d: 6, nota: 'O reflexo se fecha neste ponto. A informação que sobe é uma cópia, enviada em paralelo.' }] },
  ],
  fecho: 'O cérebro comanda, o cerebelo ajusta, o bulbo mantém a vida. O reflexo entra pela raiz dorsal, é decidido na medula e sai pela ventral. A dor vem depois.',
};
