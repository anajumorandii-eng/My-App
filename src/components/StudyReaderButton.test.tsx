import { afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { StudyReaderButton } from './StudyReaderButton';
import { prepareStudyReading, summaryReadingContent } from '../lib/studyReading';
import type { InteractiveSummary } from '../types/summary';
import { coverContextKey, readPrintCoverContext } from '../lib/printCoverContext';

const descriptors = [
  [HTMLDialogElement.prototype, 'showModal'], [HTMLDialogElement.prototype, 'close'],
].map(([object, name]) => ({ object: object as object, name: name as string, descriptor: Object.getOwnPropertyDescriptor(object, name as string) }));
beforeAll(async () => {
  // O limite das consultas mede a abertura do diálogo, não a transformação do módulo pelo Vitest.
  await import('./StudyReader');
});
beforeEach(() => {
  localStorage.setItem('crivo_reading_appearance_v1', JSON.stringify({theme:'paper',fontSize:20,showIndex:true}));
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: vi.fn(function (this: HTMLDialogElement) { this.setAttribute('open', ''); }) });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', { configurable: true, value: vi.fn(function (this: HTMLDialogElement) { this.removeAttribute('open'); }) });
});
afterEach(() => {
  cleanup(); vi.restoreAllMocks(); document.body.style.overflow = ''; localStorage.removeItem('crivo_reading_appearance_v1');
  for (const { object, name, descriptor } of descriptors) { if (descriptor) Object.defineProperty(object, name, descriptor); else Reflect.deleteProperty(object, name); }
});

it('preserva fórmulas, imagens e respostas escritas, sem alterar o material nem revelar o gabarito', () => {
  const source = document.createElement('article');
  source.innerHTML = '<h2 id="conceito">Conceito</h2><p><math><mi>x</mi></math></p><img src="/figura.svg" alt="Diagrama"><svg><defs><clipPath id="recorte"></clipPath></defs><path clip-path="url(#recorte)" /></svg><textarea></textarea><details data-review-answer-key open><summary>Gabarito</summary><h3>Critérios</h3><p>Resposta reservada</p></details><button>Marcar como lida</button><div data-print-exclude>Controles de PDF</div>';
  source.querySelector('textarea')!.value = 'Meu raciocínio independente';
  const result = prepareStudyReading(source, 'teste');
  expect(result.content.querySelector('math mi')?.textContent).toBe('x');
  expect(result.content.querySelector('img')?.getAttribute('src')).toBe('/figura.svg');
  expect(result.content.querySelector('path')?.getAttribute('clip-path')).toBe('url(#teste-id-1)');
  expect(result.content.textContent).toContain('Meu raciocínio independente');
  expect(result.content.querySelector('details')?.open).toBe(false);
  expect(result.sections.map(s => s.label)).toEqual(['Conceito']);
  expect(result.content.querySelector('button')).toBeNull();
  expect(result.content.textContent).not.toContain('Controles de PDF');
  expect(source.querySelector('details')?.open).toBe(true);
  expect(source.querySelector('h2')?.id).toBe('conceito');
});

it('monta todas as seções do resumo, sem antecipar os critérios de correção', () => {
  const summary: InteractiveSummary = { id: 'teste', title: 'Capítulo de teste', subject: 'Matemática', topic: 'Funções', priority: 'media', boards: [], prerequisites: ['Álgebra'], overview: 'Visão geral', sources: [], sections: [
    { id: 'a', title: 'Primeira seção', stage: 'conceito', depth: 'rapida', content: 'Conteúdo inicial.' },
    { id: 'b', title: 'Seção aprofundada', stage: 'aplicacao', depth: 'aprofundamento', content: 'Conteúdo completo, mesmo sem expansão na tela.', evidenceKind: 'interpretacao' },
  ], retrieval: [{ id: 'q', prompt: 'Explique a relação.', expectedElements: [{ label: 'CRITÉRIO RESERVADO', keywords: ['segredo'] }], hint: 'Pista', transferPrompt: 'Transferência' }] };
  const content = summaryReadingContent(summary);
  expect(content.textContent).toContain('Conteúdo completo, mesmo sem expansão na tela.');
  expect(content.textContent).toContain('Interpretação sustentada');
  expect(content.textContent).toContain('Explique a relação.');
  expect(content.textContent).not.toContain('CRITÉRIO RESERVADO');
});

it('abre o guia com índice e fecha pelo botão ou Escape, devolvendo o foco ao material', async () => {
  const content = document.createElement('article'); content.innerHTML = '<h2>Conceito central</h2><p>Texto da explicação.</p>';
  render(<StudyReaderButton title="Minha revisão" getContent={() => content} />);
  const open = screen.getByRole('button', { name: 'Leitura Crivo' });
  fireEvent.click(open);
  const dialog = await screen.findByRole('dialog', { name: 'Minha revisão' });
  expect(within(dialog).getByRole('navigation', { name: 'Seções da leitura' })).toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole('link', { name: 'Conceito central' }));
  expect(within(dialog).getByRole('heading', { name: 'Conceito central' })).toHaveFocus();
  fireEvent.click(within(dialog).getByRole('button', { name: 'CRIVO · voltar ao material' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); expect(open).toHaveFocus();
  fireEvent.click(open); const second = await screen.findByRole('dialog'); fireEvent(second, new Event('cancel', { bubbles: true, cancelable: true }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); expect(document.body.style.overflow).toBe('');
});

it('acompanha a rolagem para frente e para trás sem mover o foco', async () => {
  const content = document.createElement('article');
  content.innerHTML = '<h2>Primeira seção</h2><p>Texto</p><h2>Segunda seção</h2><p>Texto</p><h2>Última seção</h2>';
  render(<StudyReaderButton title="Minha revisão" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const reader = await screen.findByRole('dialog');
  const nav = within(reader).getByRole('navigation', { name: 'Seções da leitura' });
  const button = within(reader).getByRole('button', { name: 'CRIVO · voltar ao material' });
  button.focus();
  Object.defineProperties(reader, { scrollHeight: { value: 2400 }, clientHeight: { value: 600 } });
  vi.spyOn(reader.querySelector('header')!, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 90));
  ['Primeira seção', 'Segunda seção', 'Última seção'].forEach((label, position) => {
    const heading = within(reader).getByRole('heading', { name: label });
    const rect = () => new DOMRect(0, [350, 950, 2050][position] - reader.scrollTop, 600, 32);
    vi.spyOn(heading, 'getBoundingClientRect').mockImplementation(rect);
    vi.spyOn(heading, 'getClientRects').mockImplementation(() => [rect()] as unknown as DOMRectList);
  });
  const scrollTo = async (top: number, current: string) => {
    reader.scrollTop = top;
    fireEvent.scroll(reader);
    await waitFor(() => expect(within(nav).getByRole('link', { current: 'location' })).toHaveTextContent(current));
    expect(button).toHaveFocus();
  };
  await scrollTo(410, 'Primeira seção');
  await scrollTo(940, 'Segunda seção');
  await scrollTo(1800, 'Última seção');
  await scrollTo(410, 'Primeira seção');
  await scrollTo(0, 'Visão geral');
});

it('espera a formatação do texto antes de congelar a cópia para leitura', async () => {
  const content = document.createElement('article'); content.innerHTML = '<div data-ai-text-pending>Carregando</div>';
  render(<StudyReaderButton title="Guia formatado" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  expect(screen.getByRole('button', { name: 'Preparando leitura…' })).toBeDisabled();
  content.innerHTML = '<h2>Seção formatada</h2><p>Explicação pronta.</p>';
  expect(await screen.findByRole('dialog', { name: 'Guia formatado' })).toHaveTextContent('Explicação pronta.');
});

it('permite tentar novamente quando o conteúdo ainda não está disponível', async () => {
  const get = vi.fn<() => HTMLElement | null>().mockReturnValueOnce(null).mockReturnValue(document.createElement('article'));
  render(<StudyReaderButton title="Guia" getContent={get} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Tente novamente.');
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  expect(await screen.findByRole('dialog', { name: 'Guia' })).toBeInTheDocument();
});


it('ocultar os núcleos remove a coluna e preserva o texto; preferências sobrevivem à reabertura', async () => {
 const content=document.createElement('article');content.innerHTML='<h2>Primeiro núcleo</h2><p>Texto integral preservado.</p>';
 render(<StudyReaderButton title="Leitura extensa" getContent={()=>content}/>);
 fireEvent.click(screen.getByRole('button',{name:'Leitura Crivo'}));
 const dialog=await screen.findByRole('dialog');
 fireEvent.click(within(dialog).getByRole('button',{name:'Somente texto'}));
 expect(within(dialog).queryByRole('navigation',{name:'Seções da leitura'})).toBeNull();
 expect(dialog.querySelector('.study-reader-layout')).toHaveClass('is-full-width');
 expect(dialog).toHaveTextContent('Texto integral preservado.');
 fireEvent.click(within(dialog).getByRole('button',{name:'Ajustar aparência da leitura'}));
 fireEvent.click(within(dialog).getByRole('button',{name:'Noturno'}));
 fireEvent.click(within(dialog).getByRole('button',{name:'Aumentar tamanho do texto'}));
 expect(dialog).toHaveAttribute('data-theme','night');expect(dialog.style.getPropertyValue('--reading-size')).toBe('21px');
 fireEvent(dialog,new Event('cancel',{bubbles:true,cancelable:true}));
 expect(screen.getByRole('dialog')).toBeInTheDocument();expect(within(dialog).queryByRole('group',{name:'Preferências de leitura'})).toBeNull();
 fireEvent(dialog,new Event('cancel',{bubbles:true,cancelable:true}));
 fireEvent.click(screen.getByRole('button',{name:'Leitura Crivo'}));
 const reopened=await screen.findByRole('dialog');expect(reopened).toHaveAttribute('data-theme','night');
 expect(reopened.style.getPropertyValue('--reading-size')).toBe('21px');
 expect(within(reopened).getByRole('button',{name:'Mostrar núcleos'})).toHaveAttribute('aria-expanded','false');
 fireEvent.click(within(reopened).getByRole('button',{name:'Mostrar núcleos'}));
 expect(within(reopened).getByRole('navigation',{name:'Seções da leitura'})).toBeInTheDocument();
});

it('a leitura usa o título do recorte e retira somente cabeçalhos bibliográficos repetidos da cópia',async()=>{
 const content=document.createElement('article');Object.assign(content.dataset,{printSubject:'Literatura',printTopic:'Literatura Contemporânea',printPurpose:'Revisão aprofundada'});
 content.innerHTML='<h2 data-reader-cover-title>Literatura · Literatura Contemporânea</h2><p data-reader-meta>Salvo em uma edição anterior</p><h2>CRIVO — Literatura Contemporânea: revisão estratégica</h2><h2>Voz social e memória</h2><p>Explicação original completa.</p>';
 render(<StudyReaderButton title="Revisão — Literatura — Literatura Contemporânea" getContent={()=>content}/>);
 fireEvent.click(screen.getByRole('button',{name:'Leitura Crivo'}));const dialog=await screen.findByRole('dialog');
 expect(within(dialog).getByRole('heading',{level:1,name:'Literatura Contemporânea'})).toBeInTheDocument();
 expect(within(dialog).getByRole('heading',{name:'Voz social e memória'})).toBeInTheDocument();
 expect(dialog).not.toHaveTextContent('CRIVO — Literatura Contemporânea: revisão estratégica');
 expect(dialog).toHaveTextContent('Salvo em uma edição anterior');
 expect(content.querySelectorAll('h2')).toHaveLength(3);
});

it('mantém destaque, frase, verbos e nota do índice com a nova capa', async () => {
  // Antes, toda leitura abria com o mesmo caderno, "Seu caderno de leitura." e
  // "Recordar · Conectar · Aplicar"; só Literatura trocava a imagem.
  const content = document.createElement('article');
  Object.assign(content.dataset, { printSubject: 'Química', printTopic: 'Estrutura atômica' });
  content.innerHTML = '<h2>Entalpia</h2><p>Texto.</p>';
  render(<StudyReaderButton title="Química" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const dialog = await screen.findByRole('dialog');
  expect(dialog).toHaveAttribute('data-subject', 'quimica');
  expect(dialog.style.getPropertyValue('--subject-accent')).toBe('#1D6352');
  expect(dialog).toHaveTextContent('Do que se vê ao que reage.');
  expect(dialog).toHaveTextContent('Identificar · Equacionar · Proporcionar');
  expect(dialog).toHaveTextContent('Conservar a massa.');
});

it('Literatura e a leitura sem matéria mantêm as artes aprovadas', async () => {
  for (const [subject, image, verbs] of [['Literatura', '/reading/literature.png', 'Contexto · Forma · Sentido'], ['', '/reading/notebook.png', 'Recordar · Conectar · Aplicar']]) {
    const content = document.createElement('article');
    if (subject) Object.assign(content.dataset, { printSubject: subject, printTopic: 'A Arte e suas Linguagens' });
    content.innerHTML = '<h2>Seção</h2><p>Texto.</p>';
    const view = render(<StudyReaderButton title="Manual do CRIVO" getContent={() => content} />);
    fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
    const dialog = await screen.findByRole('dialog');
    expect(dialog.querySelector('img.study-reader-hero-art')).toHaveAttribute('src', image);
    expect(Boolean(dialog.querySelector('.study-reader-hero-editorial'))).toBe(Boolean(subject));
    expect(Boolean(dialog.querySelector('.study-reader-content[data-reading-editorial]'))).toBe(Boolean(subject));
    expect(dialog).toHaveTextContent(verbs);
    view.unmount();
  }
});

it.each([
  ['Matemática', 'Função Constante e Função Afim', 'matematica'],
  ['Física', 'Calor, temperatura e mudanças de estado', 'termologia'],
  ['Química', 'Termoquímica I', 'termoquimica'],
  ['Biologia', 'Morfofisiologia Vegetal: Caules e Folhas', 'biologia'],
  ['História', 'Revolução Industrial', 'revolucao-industrial'],
  ['Geografia', 'Coordenadas Geográficas', 'coordenadas'],
  ['Filosofia', 'O Nascimento da Filosofia: do Mito ao Logos', 'filosofia'],
  ['Sociologia', 'O Contexto Histórico do Surgimento da Sociologia', 'sociologia'],
  ['Literatura', 'A Arte e suas Linguagens', 'literature'],
  ['Redação', 'A Dissertação no Vestibular: Mitos e Verdades', 'redacao'],
  ['Gramática', 'Língua: um Sistema Complexo', 'portugues'],
  ['Entendimento de Texto', 'Fatores de Textualidade', 'leitura'],
  ['Língua Inglesa', 'Text Comprehension: Taxonomy and Terminology', 'ingles'],
  ['Atualidades', 'COP30 em Belém: avanços, limites e leitura de prova', 'cop30'],
])('abre a arte e o mapa de %s no recorte %s', async (subject, topic, asset) => {
  const content = document.createElement('article');
  Object.assign(content.dataset, { printSubject: subject, printSubtopic: topic });
  const art = asset === 'literature' ? '/reading/literature.png' : `/reading/editorial/${asset}.webp`;
  content.innerHTML = '<h2>Seção do material</h2>';
  render(<StudyReaderButton title="Resumo" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const dialog = await screen.findByRole('dialog');
  const cover = dialog.querySelector('.study-reader-hero-editorial');
  expect(cover?.querySelector('img')).toHaveAttribute('src', art);
  expect(cover?.querySelector('img')).toHaveAttribute('alt', '');
  const body = dialog.querySelector<HTMLElement>('.study-reader-content[data-reading-editorial]');
  expect(body?.style.getPropertyValue('--reading-art')).toBe(`url("${art}")`);
  expect(dialog.querySelectorAll(".study-reader-mechanism:not(nav) li")).toHaveLength(3);
  expect(within(dialog).getByRole('heading', { name: 'Seção do material' })).toBeVisible();
});

it('abre com a ilustração do próprio capítulo quando ela existe', async () => {
  const content = document.createElement('article');
  Object.assign(content.dataset, { printChapter: 'summary-literatura-simbolismo', printSubject: 'Literatura', printTopic: 'Simbolismo' });
  content.innerHTML = '<h2>Seção</h2>';
  render(<StudyReaderButton title="Simbolismo" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const dialog = await screen.findByRole('dialog');
  expect(dialog.querySelector('.study-reader-hero-editorial img')).toHaveAttribute('src', '/reading/aquarelas/summary-literatura-simbolismo.webp');
});

it('a capa preparada para o material continua vencendo a capa da matéria', async () => {
  const content = document.createElement('article');
  Object.assign(content.dataset, { printSubject: 'História', printTopic: 'Revolução Industrial' });
  const art = 'data:image/png;base64,iVBORw0KGgo=';
  content.dataset.printGeneratedArt = art;
  content.dataset.printGeneratedContext = coverContextKey(readPrintCoverContext(content));
  content.innerHTML = '<h2>Fábricas</h2><p>Texto.</p>';
  render(<StudyReaderButton title="História" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const dialog = await screen.findByRole('dialog');
  expect(dialog.querySelector('img.study-reader-hero-art')).toHaveAttribute('src', art);
  expect(dialog.querySelector('.study-reader-hero-editorial')).toBeNull();
  expect(dialog).toHaveTextContent('Contexto · Processo · Permanência');
});

it('distribui as orientações pelo capítulo e lembra a escolha sem mudar o material', async () => {
  const content = document.createElement('article');
  content.dataset.printSubject = 'História';
  content.innerHTML = '<p>Introdução original</p><h2 data-reader-stage="conceito">Contexto</h2><p>Primeira seção.</p><h2 data-reader-stage="aplicacao">Análise</h2><p>Segunda seção.</p><h2 data-reader-annex>Fontes</h2>';
  const original = content.outerHTML;
  render(<StudyReaderButton title="Capítulo de História" getContent={() => content} />);
  const open = screen.getByRole('button', { name: 'Leitura Crivo' });
  fireEvent.click(open);
  const dialog = await screen.findByRole('dialog');
  const toggle = within(dialog).getByRole('button', { name: 'Leitura guiada' });
  const prompts = [...dialog.querySelectorAll('.study-reader-prompt')];
  expect(prompts.map(prompt => prompt.querySelector('strong')?.textContent))
    .toEqual(['Situe o processo', 'Pese a evidência', 'Explique mudança e permanência']);
  expect(prompts[0]?.nextElementSibling?.textContent).toBe('Introdução original');
  expect(prompts[1]?.previousElementSibling?.textContent).toBe('Análise');
  expect(prompts[2]?.nextElementSibling?.textContent).toBe('Fontes');
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(dialog.querySelector('main')).toHaveAttribute('data-guided', 'false');
  fireEvent.click(within(dialog).getByRole('button', { name: 'CRIVO · voltar ao material' }));
  fireEvent.click(open);
  expect(within(await screen.findByRole('dialog')).getByRole('button', { name: 'Leitura guiada' })).toHaveAttribute('aria-pressed', 'false');
  expect(content.outerHTML).toBe(original);
});

it.each([
  ['Fisiologia Animal e Humana: Coração e Vasos Sanguíneos + Fisiologia da Respiração', 'Siga o oxigênio', 'Encontre a etapa que limita', '/reading/editorial/fisiologia-cardiopulmonar.webp', 'O caminho do oxigênio'],
  ['Coração e Vasos Sanguíneos', 'Reconstrua o trajeto do sangue', 'Compare pressão e fluxo', '/reading/editorial/fisiologia-circulacao.webp', 'Os trajetos do sangue'],
  ['Fisiologia da Respiração', 'Separe as etapas da respiração', 'Explique a troca gasosa', '/reading/editorial/fisiologia-respiracao.webp', 'Do ar ao sangue'],
  ['Fisiologia da Excreção', 'Relacione estrutura e função', 'Siga o mecanismo', '/reading/notebook.png', null],
  ['Circulação de seiva', 'Relacione estrutura e função', 'Siga o mecanismo', '/reading/editorial/biologia.webp', null],
])('escolhe arte e orientações do recorte %s no leitor de revisões', async (subtopic, opening, middle, image, mapTitle) => {
  const content = document.createElement('div');
  Object.assign(content.dataset, {
    printSubject: 'Biologia',
    printTopic: 'Fisiologia Animal e Humana',
    printSubtopic: subtopic,
    printPurpose: 'Revisão aprofundada',
  });
  content.innerHTML = '<h2>Visão geral</h2><p>Introdução.</p><h2>Mecanismos</h2><p>Desenvolvimento.</p>';
  render(<StudyReaderButton title="Revisão · Fisiologia Animal e Humana" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const dialog = await screen.findByRole('dialog');
  expect(within(dialog).getAllByRole('note').map(note => note.querySelector('strong')?.textContent).slice(0, 2))
    .toEqual([opening, middle]);
  expect(dialog.querySelector('.study-reader-hero-art')).toHaveAttribute('src', image);
  expect(dialog.querySelector<HTMLElement>('.study-reader-content')?.style.getPropertyValue('--reading-art')).toBe(image === "/reading/notebook.png" ? "" : `url("${image}")`);
  const map = dialog.querySelector('.study-reader-mechanism:not(nav)');
  expect(map?.querySelector('h2')?.textContent ?? null).toBe(mapTitle);
  if (map) expect(map.querySelectorAll('li')).toHaveLength(3);
  expect(content.querySelector('aside')).toBeNull();
});

it('usa as seções reais de um recorte sem arte cadastrada, sem aplicar a imagem de outro capítulo', async () => {
  const content = document.createElement('article');
  Object.assign(content.dataset, { printSubject: 'Física', printTopic: 'Calor, temperatura e mudanças de estado', printSubtopic: 'Cinemática' });
  content.innerHTML = '<h2>Velocidade</h2><p>Texto.</p><h2>Aceleração</h2><p>Exemplo.</p><h2 data-reader-annex>Fontes</h2>';
  render(<StudyReaderButton title="Cinemática" getContent={() => content} />);
  fireEvent.click(screen.getByRole('button', { name: 'Leitura Crivo' }));
  const dialog = await screen.findByRole('dialog');
  expect(dialog.querySelector('.study-reader-hero-art')).toHaveAttribute('src', '/reading/notebook.png');
  expect(dialog.querySelector('.study-reader-content')).not.toHaveAttribute('data-reading-art');
  const route = within(dialog).getByRole('navigation', { name: 'Percurso deste capítulo' });
  expect(within(route).getAllByRole('link').map(link => link.textContent)).toEqual(['Velocidade', 'Aceleração']);
  fireEvent.click(within(route).getByRole('link', { name: 'Aceleração' }));
  expect(within(dialog).getByRole('heading', { name: 'Aceleração' })).toHaveFocus();
});
