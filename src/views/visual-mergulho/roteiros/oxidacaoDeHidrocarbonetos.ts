import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { bico, letreiros, reacao } from '../pecasMedida';
import { mol, passagem, realca } from '../pecasOrganica';
import { copo, tinta } from '../pecasIonicas';
import { poe } from '../pecasCalor';
import { bola } from '../pecasCelula';

const { sin } = Math, OURO = '#ffd24a', AZUL = '#5ad0ff', VERM = '#ff6a5a';

/** Queima completa e incompleta em dois bicos. */
const chamas: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#3c2c28', '#140c0a'); const po = poeira(v, 120, '#ffe4d0', .018), F = v.muitas(bola(.045, 12), { cor: '#241c1a', contorno: .5, borda: '#8a7468', relevo: .1, luz: .02 }, 70, (i, o) => { const u = v.sorte(); o.position.set(7.3 + v.entre(-1, 1) * (.1 + u * .35), .1 + u * 1.0, v.entre(-.2, .2)); }); bico(v, 2.0, { em: [4.7, Y, 0] }, 1, '#4a9aff'); bico(v, 2.0, { em: [7.3, Y, 0] }, 1, '#ffb03a'); void F;
  poe(v, 'CO2', .6, { em: [4.7, .65, 0] }); poe(v, 'CO', .6, { em: [6.55, .55, 0] }); v.ponto('a', () => v3(4.7, -.45, .3)); v.ponto('b', () => v3(7.3, -.45, .3)); v.ponto('c', () => v3(6.55, .75, .2)); v.ponto('f', () => v3(7.6, .85, .2)); return t => { po(t); };
};
const conta: Lugar = v => {
  const po = poeira(v, 140, '#ffe0c8', .02), R = reacao(v, [['CH4', 4.4, -.4], ['O2', 6.6, .1], ['O2', 6.6, -.9]], [['CO2', 4.6, -.4], ['H2O', 6.9, .15], ['H2O', 6.9, -.95]]); letreiros(v, [['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 5.95, -2.2, .2]], .4, '#ffffff', {}, 10); v.ponto('c', () => v3(4.6, -.1, .3)); v.ponto('w', () => v3(6.9, .5, .3)); return t => { po(t); const f = (((t - 21) / 12 + .7) % 1 + 1) % 1; R.move(f < .2 ? 0 : f < .45 ? (f - .2) / .25 : f < .93 ? 1 : 1 - (f - .93) / .07, t); };
};
const branda: Lugar = v => {
  const po = poeira(v, 140, '#f0d0ff', .02), R = passagem(v, 'oxidacao-branda', { de: 4.2, ate: 6.35, escala: .68 }); R.luz([6, 9], VERM, true); copo(v, 'bequer', 1.15, .62, [8.05, -.75, 0], tinta('#a01ab8', .7)); copo(v, 'bequer', 1.15, .62, [8.05, -2.5, 0], tinta('#7a4a1e', .5)); v.ponto('d', () => R.antes(0, .3)); v.ponto('k', () => v3(8.05, -.35, .5)); v.ponto('m', () => v3(8.05, -2.1, .5)); v.ponto('p', () => R.depois(6, .3)); return t => { po(t); R.passo(t); };
};
const energica: Lugar = v => {
  const po = poeira(v, 140, '#ffe0d0', .02), R = passagem(v, 'oxidacao-energica', { escala: .78 }); R.luz([1, 2], AZUL, false, 1.4); R.luz([12, 13, 14, 15], VERM, true); v.ponto('d', () => R.antes(1, .35)); v.ponto('a', () => R.depois(12, .3)); v.ponto('b', () => R.depois(13, .3)); return t => { po(t); R.passo(t); };
};
/** O que vira cada carbono da dupla. */
const regra: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2e4a5a', '#0e1a22'); const po = poeira(v, 120, '#d8f0ff', .018); poe(v, 'CO2', .75, { em: [4.2, -1.0, 0] }); const B = mol(v, 'acido-acetico', { em: [5.95, -1.0, 0], escala: .82 }), C = mol(v, 'propanona', { em: [7.75, -1.0, 0], escala: .78 }); realca(v, 'acido-acetico', [1], OURO, B.G, 1.5); realca(v, 'propanona', [1], OURO, C.G, 1.5);
  letreiros(v, [['=CH₂', 4.2, .15, .2], ['=CH–', 5.95, .15, .2], ['=C<', 7.75, .15, .2]], .42, '#ffe08a', {}, 4); letreiros(v, [['CO₂', 4.2, -2.05, .3], ['ácido', 5.95, -2.05, .3], ['cetona', 7.75, -2.05, .3]], .34, '#ffffff', {}, 4); v.ponto('a', () => v3(4.2, -.6, .3)); v.ponto('b', () => B.onde(1, .35)); v.ponto('c', () => C.onde(1, .35)); return t => { po(t); [B, C].forEach((q, i) => { q.G.rotation.y = .3 * sin(t * .4 + i); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const oxidacaoDeHidrocarbonetos: Mergulho = {
  id: 'summary-quimica-reacoes-de-oxidacao-em-hidrocarbonetos', materia: 'quimica', orgaos: ['bunsen', 'vidraria'], nome: 'Até onde o oxigênio vai',
  atos: [
    { trilho: 'Duas chamas', quando: 'Com a entrada de ar aberta e fechada', onde: 'Em dois bicos de gás', titulo: ['Azul queima tudo.', 'Amarela deixa resto.'], tom: 'sangue', lugar: chamas, dura: 12,
      texto: 'Com ar de sobra, o gás queima por completo e dá CO₂ e água: chama azul, mais quente. Com pouco ar, sobra carbono sem oxigênio suficiente: sai CO, tóxico, e fuligem, que brilha em amarelo e suja a panela. O mesmo gás passa a render menos calor.',
      gancho: 'Quanto oxigênio é preciso?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Completa', em: 'a', d: 4, nota: 'Todo o carbono chega a CO₂, seu Nox máximo.' }, { t: 'Incompleta', em: 'b', d: 4, nota: 'Falta oxigênio, e a chama libera menos energia.' }, { t: 'CO', em: 'c', d: 4, nota: 'Prende-se à hemoglobina no lugar do O₂, e não tem cheiro.' }, { t: 'Fuligem', em: 'f', d: 4, nota: 'Carbono sólido, em grãos minúsculos que sujam a panela.' }] },
    { trilho: 'A conta', quando: 'Ao balancear', onde: 'No metano', titulo: ['Primeiro o C,', 'depois o H, por fim o O.'], tom: 'tempestade', lugar: conta, dura: 13,
      texto: 'Um carbono dá um CO₂. Quatro hidrogênios dão duas águas. Some os oxigênios dos produtos: quatro, ou seja, dois O₂. Nessa ordem, qualquer hidrocarboneto se resolve. O octano, com oito carbonos, pede 12,5 O₂ por molécula.',
      gancho: 'E se a oxidação for mais leve?', planos: plano, retrato: .7,
      rotulos: [{ t: 'CO₂', em: 'c', d: 4, nota: 'O carbono foi de Nox −4, no metano, a +4.' }, { t: 'Água', em: 'w', d: 4, nota: 'Sai como vapor: é o que embaça o vidro frio.' }],
      previsao: { pergunta: 'Um C₃H₈ pede quantos O₂?', opcoes: ['3', '5'], certa: 1, porque: '3 CO₂ e 4 H₂O somam 10 oxigênios: 5 O₂.' } },
    { trilho: 'Branda', quando: 'Com KMnO₄ frio e diluído', onde: 'No eteno', titulo: ['Quebra só a pi.', 'A cadeia fica.'], tom: 'nucleo', lugar: branda, dura: 13,
      texto: 'O permanganato frio, diluído e em meio básico só abre a ligação pi. Cada carbono da dupla ganha um OH: nasce um diol. A cadeia não se parte. No copo, o roxo some e aparece um pó marrom, MnO₂. É o teste de Baeyer: descorou, havia insaturação.',
      gancho: 'E com o oxidante quente e forte?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Dupla', em: 'd', d: 4, nota: 'Um alcano não reage nestas condições: o roxo fica.' }, { t: 'Permanganato', em: 'k', d: 4, nota: 'Roxo: aqui o manganês está com Nox +7, o máximo.' }, { t: 'MnO₂', em: 'm', d: 4, nota: 'Marrom: o manganês reduziu e desceu para +4.' }, { t: 'Diol', em: 'p', d: 4, nota: 'Etano-1,2-diol, o etilenoglicol dos radiadores.' }] },
    { trilho: 'Enérgica', quando: 'Com KMnO₄ quente e ácido', onde: 'No but-2-eno', titulo: ['Agora a molécula', 'se parte em duas.'], tom: 'torax', lugar: energica, dura: 13,
      texto: 'Quente, concentrado e em meio ácido, o permanganato corta a dupla inteira. Cada lado fica com um dos carbonos dela, que se enche de oxigênio. O but-2-eno, simétrico, dá duas moléculas iguais de ácido acético. Pelos pedaços, dá para descobrir onde estava a dupla.',
      gancho: 'Dá sempre ácido?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Corta aqui', em: 'd', d: 4, nota: 'Rompem-se as duas ligações, a sigma e a pi.' }, { t: 'Ácido acético', em: 'a', d: 4, nota: 'O carbono tinha um H: chega a ácido carboxílico.' }, { t: 'Outro igual', em: 'b', d: 4, nota: 'Dois pedaços iguais: a dupla estava bem no meio.' }] },
    { trilho: 'A regra', quando: 'Contando o H do carbono', onde: 'Nos três casos', titulo: ['Quantos H ele tinha?', 'Isso decide.'], tom: 'agua', lugar: regra, dura: 12,
      texto: 'Olhe cada carbono da dupla antes do corte. Se tinha dois H, vira CO₂ e água. Se tinha um H, vira ácido carboxílico. Se não tinha nenhum, vira cetona, e para aí. Na ozonólise, mais suave, com zinco, o corte é igual, mas quem tem H para no aldeído.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Dois H', em: 'a', d: 4, nota: 'Carbono da ponta: oxida até o fim, e sai como gás.' }, { t: 'Um H', em: 'b', d: 4, nota: 'Passa por aldeído e segue até ácido carboxílico.' }, { t: 'Nenhum H', em: 'c', d: 4, nota: 'Cetona: não há H para tirar, e a oxidação para.' }],
      previsao: { pergunta: 'Oxidação enérgica dá CO₂ e cetona. O alceno era…', opcoes: ['metilpropeno', 'but-2-eno'], certa: 0, porque: 'Um lado é =CH₂, que dá CO₂; o outro não tem H e dá cetona.' } },
  ],
  fecho: 'Branda abre a pi, enérgica corta a dupla, combustão leva tudo a CO₂. O número de H diz onde cada carbono para.',
};
