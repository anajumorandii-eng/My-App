import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, passagem, realca, vivas } from '../pecasOrganica';
import { bola } from '../pecasCelula';
import { atomo, ELEMENTO } from '../pecasQuimica';

const { sin } = Math, OURO = '#ffd24a', VERDE = '#5aff8a', VERM = '#ff6a5a';

const troca: Lugar = v => {
  const po = poeira(v, 140, '#dcffe0', .02), R = passagem(v, 'cloracao', { escala: .98 }); R.luz([5], VERDE, true); v.ponto('m', () => R.antes(0, .4)); v.ponto('c', () => R.antes(6, .4)); v.ponto('p', () => R.depois(5, .4)); v.ponto('h', () => R.depois(6, .4)); return t => { po(t); R.passo(t); };
};
/** A luz parte o Cl₂ em dois radicais. */
const radical: Lugar = v => {
  const po = poeira(v, 140, '#fff4c0', .02), r = ELEMENTO.Cl[1] * 1.15, U = vivas(v, bola(1, 34), atomo('Cl'), 2), S = v.malha(bola(.62, 50), { cor: '#ffe26a', luz: .9, contorno: 1.4, borda: '#fff8c0', relevo: .03 }, { em: [4.4, .45, -.3] }), E = vivas(v, bola(.075, 18), { cor: '#5ad0ff', luz: .8, contorno: .8, borda: '#ffffff', relevo: 0 }, 2), F = vivas(v, bola(.05, 14), { cor: '#fff2a0', luz: 1, contorno: .5, borda: '#ffffff', relevo: 0 }, 26), M = mol(v, 'metano', { em: [7.45, -2.15, 0], escala: .85 });
  v.ponto('s', () => v3(4.4, 1.05, 0)); v.ponto('r', () => v3(6.75, -.4, .4)); v.ponto('m', () => M.onde(0, .5)); return t => { po(t); S.rotation.y = t * .1; const k = .5 + .5 * sin(t * .5 + 9.8), d = .3 + .5 * k; U((i, o) => { o.position.set(6 + (i ? d : -d), -.85, 0); o.scale.setScalar(r); }); E((i, o) => { o.position.set(6 + (i ? d - r - .05 : -d + r + .05), -.85 + (i ? .1 : -.1), .22); o.scale.setScalar(1); }); F((i, o) => { const u = ((i / 26 + t * .12) % 1 + 1) % 1; o.position.set(4.75 + u * 1.15, .15 - u * .9 + .07 * sin(u * 30), .1); o.scale.setScalar(u > .97 ? .01 : 1); }); };
};
const anel: Lugar = v => {
  const po = poeira(v, 140, '#ffe0d0', .02), R = passagem(v, 'bromacao', { escala: .82 }); R.luz([12], VERM, true); letreiros(v, [['FeBr₃', 5.97, -.65, .1]], .28, OURO, {}, 4); v.ponto('b', () => R.antes(2, .35)); v.ponto('r', () => R.antes(13, .35)); v.ponto('p', () => R.depois(12, .35)); return t => { po(t); R.passo(t); };
};
/** O anel com um grupo ativante e com um desativante. */
const orienta: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#4a2c5a', '#180c1e'); const po = poeira(v, 120, '#f0dcff', .018), A = mol(v, 'tolueno', { em: [4.5, -.85, 0], escala: .78 }), B = mol(v, 'nitrobenzeno', { em: [7.5, -.85, 0], escala: .74 }); realca(v, 'tolueno', [2, 4, 6], VERDE, A.G, 1.4); realca(v, 'nitrobenzeno', [5, 7], VERDE, B.G, 1.4); letreiros(v, [['orto e para', 4.5, -2.4, .3], ['meta', 7.5, -2.4, .3]], .34, '#ffffff', {}, 5); v.ponto('a', () => A.onde(0, .35)); v.ponto('b', () => B.onde(1, .4)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.x = .12 * sin(t * .5 + i); }); };
};
const nucleo: Lugar = v => {
  const po = poeira(v, 140, '#d8f0ff', .02), R = passagem(v, 'nucleofilica'); R.luz([1], OURO, false, 1.5); R.luz([8], VERM, true); v.ponto('o', () => R.antes(8, .35)); v.ponto('c', () => R.antes(1, .4)); v.ponto('b', () => R.depois(2, .4)); v.ponto('p', () => R.depois(8, .35)); return t => { po(t); R.passo(t); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const reacoesDeSubstituicao: Mergulho = {
  id: 'summary-quimica-reacoes-de-substituicao', materia: 'quimica', orgaos: [], nome: 'Para um entrar, outro sai',
  atos: [
    { trilho: 'A troca', quando: 'Com luz', onde: 'No metano', titulo: ['Não há vaga.', 'Então troca.'], tom: 'mata', lugar: troca, dura: 13,
      texto: 'O carbono do metano já faz quatro ligações. Não há dupla para abrir. O cloro só entra se um hidrogênio sair. O resultado são duas moléculas: o clorometano e o HCl. Com cloro sobrando, a troca se repete: CH₂Cl₂, CHCl₃ e CCl₄.',
      gancho: 'Como isso começa?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metano', em: 'm', d: 4, nota: 'Alcano: só ligações simples, e pouco reativo.' }, { t: 'Cl₂', em: 'c', d: 4, nota: 'Um cloro fica na cadeia; o outro leva o hidrogênio.' }, { t: 'Entrou Cl', em: 'p', d: 4, nota: 'No lugar exato de onde saiu o hidrogênio.' }, { t: 'Saiu HCl', em: 'h', d: 4, nota: 'Gás ácido: dá para detectá-lo com papel indicador.' }] },
    { trilho: 'O radical', quando: 'Quando a luz bate', onde: 'Na molécula de cloro', titulo: ['A luz quebra o cloro', 'em dois.'], tom: 'seiva', lugar: radical, dura: 13,
      texto: 'No escuro, nada acontece. A luz ultravioleta parte o Cl₂ ao meio, e cada cloro fica com um elétron sozinho: é um radical. Ele arranca um H do metano, que vira radical também e ataca outro Cl₂. Cada passo cria o radical do passo seguinte: é uma reação em cadeia.',
      gancho: 'E o benzeno, que tem duplas?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Luz ultravioleta', em: 's', d: 4, nota: 'Dá a energia para romper a ligação Cl–Cl.' }, { t: 'Elétron sozinho', em: 'r', d: 4, nota: 'O radical procura outro elétron para formar par.' }, { t: 'Próximo alvo', em: 'm', d: 4, nota: 'O radical arranca um H: formam-se HCl e o radical CH₃.' }],
      previsao: { pergunta: 'Em alcanos maiores, o cloro troca mais fácil o H de carbono…', opcoes: ['primário', 'terciário'], certa: 1, porque: 'O radical terciário é mais estável, e o H sai com menos energia.' } },
    { trilho: 'No anel', quando: 'Com um catalisador', onde: 'No benzeno', titulo: ['Ele poderia somar.', 'Prefere trocar.'], tom: 'sangue', lugar: anel, dura: 13,
      texto: 'No benzeno, os seis elétrons pi se espalham pelo anel, e isso o deixa muito estável. Somar bromo destruiria esse arranjo. Por isso ele troca: entra um Br, sai um H, e o anel volta a ser aromático. O FeBr₃ ajuda, deixando o bromo positivo o bastante para atacar.',
      gancho: 'E se o anel já tiver um grupo?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Anel aromático', em: 'b', d: 4, nota: 'As seis ligações são iguais, entre simples e dupla.' }, { t: 'Br₂', em: 'r', d: 4, nota: 'Sem catalisador, o benzeno nem descora o bromo.' }, { t: 'Bromobenzeno', em: 'p', d: 4, nota: 'Um H deu lugar ao Br, e o anel ficou inteiro.' }] },
    { trilho: 'Onde entra', quando: 'Na segunda troca', onde: 'Em dois anéis marcados', titulo: ['O primeiro grupo', 'escolhe o próximo lugar.'], tom: 'nucleo', lugar: orienta, dura: 12,
      texto: 'As luzes verdes mostram onde o próximo grupo prefere entrar. O CH₃ doa elétrons ao anel: a troca fica mais fácil e vai para as posições orto e para. O NO₂ puxa elétrons: a troca fica mais difícil e vai para meta. OH e NH₂ agem como o CH₃; COOH, como o NO₂.',
      gancho: 'E quando sai um halogênio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Doa elétrons', em: 'a', d: 4, nota: 'Ativa o anel. O TNT nasce de três trocas no tolueno.' }, { t: 'Puxa elétrons', em: 'b', d: 4, nota: 'Desativa o anel e orienta o próximo para meta.' }],
      previsao: { pergunta: 'No fenol, o segundo grupo entra em…', opcoes: ['orto e para', 'meta'], certa: 0, porque: 'O OH doa elétrons ao anel, como o CH₃.' } },
    { trilho: 'Nucleófilo', quando: 'Com soda cáustica', onde: 'No bromoetano', titulo: ['O OH⁻ chega.', 'O Br⁻ vai embora.'], tom: 'agua', lugar: nucleo, dura: 13,
      texto: 'O bromo puxa elétrons e deixa seu carbono um pouco positivo. O OH⁻, cheio de elétrons, ataca esse carbono, e o bromo sai levando o par da ligação. Nasce o etanol. Quanto melhor o grupo que sai, mais rápida a troca: iodo sai fácil, flúor quase não sai.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'OH⁻', em: 'o', d: 4, nota: 'Nucleófilo: traz o par de elétrons da nova ligação.' }, { t: 'Carbono atacado', em: 'c', d: 4, nota: 'É positivo porque o bromo puxa os elétrons para si.' }, { t: 'Etanol', em: 'p', d: 4, nota: 'O haleto virou álcool: troca muito usada em sínteses.' }, { t: 'Br⁻', em: 'b', d: 4, nota: 'O grupo que sai: estável sozinho, na forma de íon.' }] },
  ],
  fecho: 'Cadeia saturada e anel aromático não somam: trocam. Entra um, sai outro, e o esqueleto fica.',
};
