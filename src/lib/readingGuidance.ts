import type { ReadingSubjectKey } from './readingIdentity';
import { readPrintCoverContext } from './printCoverContext';

type Prompt = readonly [label: string, question: string];
type ReadingPath = readonly [opening: Prompt, during: Prompt, closing: Prompt];

const paths: Record<ReadingSubjectKey, ReadingPath> = {
  matematica: [
    ['Identifique as condições', 'O que é dado e o que precisa ser encontrado? Observe as condições para usar cada definição ou fórmula.'],
    ['Justifique um passo', 'Em uma resolução ou explicação, pare antes da próxima etapa. Qual propriedade permite chegar até ela?'],
    ['Confira o resultado', 'Como você verificaria o resultado? Tente substituir um valor simples ou testar um caso limite.'],
  ],
  fisica: [
    ['Descreva o fenômeno', 'Antes de usar equações, identifique o sistema e o que está mudando nele.'],
    ['Explicite o modelo', 'Qual hipótese permite usar essa lei? Verifique as unidades e a direção das grandezas quando couber.'],
    ['Faça uma previsão', 'Se uma condição do fenômeno mudar, que efeito o modelo prevê? Em que situação ele deixaria de valer?'],
  ],
  quimica: [
    ['Separe observação e explicação', 'O que pode ser observado diretamente e o que precisa ser explicado na escala das partículas?'],
    ['Relacione as representações', 'Escolha um símbolo, fórmula ou esquema. O que ele representa no sistema, e o que ele deixa de mostrar?'],
    ['Teste a explicação', 'Volte ao fenômeno inicial e explique como a descrição das partículas ajuda a prevê-lo.'],
  ],
  biologia: [
    ['Relacione estrutura e função', 'Qual estrutura, organismo ou sistema está em foco? O que suas características permitem fazer?'],
    ['Siga o mecanismo', 'Identifique uma causa e seu efeito imediato. Que etapa liga uma coisa à outra?'],
    ['Altere uma condição', 'Se uma etapa ou condição mudasse, o que aconteceria primeiro? Como isso afetaria o sistema?'],
  ],
  historia: [
    ['Situe o processo', 'Em que tempo e lugar isso ocorreu? Identifique os atores e as condições em que agiram.'],
    ['Pese a evidência', 'Escolha uma afirmação do texto. Que evidência a sustenta e até onde essa evidência permite chegar?'],
    ['Explique mudança e permanência', 'Formule uma interpretação sobre o que mudou e o que permaneceu. Apoie-a em um elemento da leitura.'],
  ],
  geografia: [
    ['Localize o fenômeno', 'Onde ele ocorre? Observe a escala e a distribuição no espaço antes de explicar as causas.'],
    ['Cruze escalas', 'Que fluxos ou decisões ligam o lugar estudado a outras regiões ou escalas?'],
    ['Compare territórios', 'O mecanismo se repetiria em outro lugar? Identifique uma condição que mudaria o resultado.'],
  ],
  filosofia: [
    ['Delimite o problema', 'Que pergunta o texto tenta responder? Identifique um termo cujo sentido seja decisivo.'],
    ['Reconstrua o argumento', 'Separe a conclusão das razões apresentadas para sustentá-la. Qual passo depende de uma premissa implícita?'],
    ['Formule uma objeção', 'Qual é a melhor objeção que você consegue formular? Indique exatamente a ideia que ela põe à prova.'],
  ],
  sociologia: [
    ['Identifique o contexto social', 'Qual prática ou relação está em foco? Quem pode agir de que maneira nesse contexto?'],
    ['Ligue ação e estrutura', 'Qual regra, instituição ou desigualdade ajuda a explicar as escolhas e suas consequências?'],
    ['Compare contextos', 'A explicação valeria para outro grupo ou época? Indique o que seria preciso observar para saber.'],
  ],
  literatura: [
    ['Observe a voz do texto', 'Quem fala, de que posição e com que efeito? Procure uma escolha de linguagem que dê uma pista.'],
    ['Ligue forma e sentido', 'Escolha um trecho ou recurso formal citado. Como ele sustenta ou complica a interpretação da obra?'],
    ['Sustente uma leitura', 'Formule uma interpretação em uma frase e indique a passagem ou o recurso que a sustenta.'],
  ],
  redacao: [
    ['Delimite o recorte', 'Que problema o texto se propõe a discutir? Identifique o recorte e a posição que precisa ficar clara.'],
    ['Acompanhe o argumento', 'Escolha uma afirmação. Que evidência ou raciocínio liga essa afirmação à tese?'],
    ['Revise a coerência', 'Se você aplicasse a estratégia ao seu texto, que trecho revisaria para sustentar melhor a tese?'],
  ],
  portugues: [
    ['Observe a língua em uso', 'Procure o contexto no qual o recurso linguístico aparece. Que papel ele cumpre na frase ou no texto?'],
    ['Compare duas versões', 'Mude uma palavra, uma ordem ou um sinal. Qual relação gramatical ou efeito de sentido se altera?'],
    ['Explique o efeito', 'Justifique a escolha linguística com um exemplo. Que diferença o leitor perceberia ao trocá-la?'],
  ],
  leitura: [
    ['Identifique a finalidade', 'O que o texto tenta fazer e a quem se dirige? Aponte uma pista que sustente sua leitura.'],
    ['Volte à passagem', 'Separe o que está explícito do que você inferiu. Que trecho autoriza essa inferência?'],
    ['Teste outra leitura', 'Pense em uma interpretação alternativa. Qual leitura encontra apoio mais preciso no texto?'],
  ],
  ingles: [
    ['Antecipe o sentido pelo contexto', 'Use o título, o gênero ou as palavras conhecidas para formular uma hipótese sobre o texto.'],
    ['Siga as pistas de sentido', 'Observe conectivos e pronomes. Que contraste, causa ou referência eles ajudam a localizar?'],
    ['Confirme a interpretação', 'Que palavras ou trechos sustentam o sentido que você atribuiu? Reveja a hipótese se a passagem apontar outra direção.'],
  ],
  atualidades: [
    ['Situe o acontecimento', 'O que aconteceu, quando e onde? Identifique quem apresentou a informação.'],
    ['Compare interesses e versões', 'O que os atores envolvidos buscam? Separe o fato descrito da interpretação de cada fonte.'],
    ['Avalie a consequência', 'Que desdobramento tem evidência no texto? Que dado novo você procuraria para acompanhar o caso?'],
  ],
};

const physiologyPaths = {
  combined: [
    ['Siga o oxigênio', 'Trace o caminho do oxigênio do ar inspirado até uma célula. Marque onde ele muda de meio e onde passa a ser transportado pelo sangue.'],
    ['Encontre a etapa que limita', 'Separe ventilação, troca gasosa e circulação. Se o ar chega aos alvéolos, mas o fluxo sanguíneo cai, em qual etapa está o problema?'],
    ['Compare dois mecanismos', 'Compare menor ventilação com menor fluxo sanguíneo. Em cada caso, diga qual etapa se altera primeiro e como isso afeta a oferta de oxigênio aos tecidos.'],
  ],
  circulation: [
    ['Reconstrua o trajeto do sangue', 'Escolha um ponto de partida e siga o sangue pelo coração, pulmões e tecidos até voltar ao início.'],
    ['Compare pressão e fluxo', 'Em dois pontos do trajeto, o que faz o sangue seguir adiante? Observe onde uma válvula evita o refluxo.'],
    ['Teste uma mudança no circuito', 'Se o fluxo por um vaso diminuir, qual região será afetada primeiro? Explique o que mudaria na oferta de oxigênio.'],
  ],
  respiration: [
    ['Separe as etapas da respiração', 'Identifique onde o ar se desloca, onde ocorrem trocas gasosas e como o oxigênio segue no sangue.'],
    ['Explique a troca gasosa', 'Escolha um trecho sobre alvéolos. Que diferença de pressão parcial favorece a passagem de oxigênio para o sangue?'],
    ['Compare ventilação e difusão', 'Como você distinguiria dificuldade para renovar o ar dos alvéolos de dificuldade para o oxigênio atravessar a superfície de troca?'],
  ],
} satisfies Record<string, ReadingPath>;

function physiologyPath(content: HTMLElement): ReadingPath | undefined {
  const contextRoot = content.hasAttribute('data-print-subject')
    ? content
    : content.querySelector<HTMLElement>('[data-print-subject]') ?? content;
  const { topic, subtopic } = readPrintCoverContext(contextRoot);
  const scope = [topic, subtopic].filter(Boolean).join(' ')
    .normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const integrated = /\bcirculacao e respiracao\b/.test(scope);
  const circulation = /\b(coracao e vasos sanguineos|circulacao sanguinea|fisiologia cardiovascular|sistema cardiovascular)\b/.test(scope);
  const respiration = /\b(fisiologia da respiracao|respiracao pulmonar|sistema respiratorio)\b/.test(scope);
  if (integrated || (circulation && respiration)) return physiologyPaths.combined;
  if (circulation) return physiologyPaths.circulation;
  if (respiration) return physiologyPaths.respiration;
  return undefined;
}

function createPrompt([label, question]: Prompt) {
  const note = document.createElement('aside');
  note.className = 'study-reader-prompt';
  note.setAttribute('role', 'note');
  const heading = document.createElement('strong');
  heading.textContent = label;
  const text = document.createElement('p');
  text.textContent = question;
  note.append(heading, text);
  return note;
}

/** Adds optional prompts to the reader's isolated copy, at stable points in the existing material. */
export function addReadingGuidance(content: HTMLElement, subject: ReadingSubjectKey) {
  const contextual = subject === 'biologia' ? physiologyPath(content) : undefined;
  const [opening, during, closing] = (contextual ?? paths[subject]).map(createPrompt);
  const stages = [...content.querySelectorAll<HTMLElement>('[data-reader-stage]')];
  const headings = stages.length ? stages : [...content.querySelectorAll('h1,h2,h3')].filter(heading =>
    !heading.closest('details, figure, blockquote, a, [hidden], [aria-hidden="true"], [data-review-answer-key]'),
  );
  const halfway = Math.floor(headings.length / 2);
  const middle = headings.length > 1
    ? stages.slice(halfway).find(heading => heading.dataset.readerStage === 'aplicacao') ?? headings[halfway]
    : undefined;
  const annex = content.querySelector('[data-reader-annex]');
  content.prepend(opening);
  middle?.after(during);
  if (annex) annex.before(closing);
  else content.append(closing);
  return () => [opening, during, closing].forEach(note => note.remove());
}
