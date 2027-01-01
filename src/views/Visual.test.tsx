
import { act, fireEvent, render as renderBase, screen, within, waitFor } from '@testing-library/react';
import { Link, MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { interactiveSummaries } from '../data/interactiveSummaries';
import { buildVisualMap } from '../lib/visualStudy';
import type { RetrievalAttempt, SummaryProgress, SummaryProgressMap } from '../types/summary';
import Visual from './Visual';
import { resolveVisualRepresentation } from './visualRepresentation';
import { findBoard } from './visual-boards/registry';
import { temLugar } from './visual-immersive/registry';
import { OPTICS_LAB_CHAPTERS } from './visual-optics/opticsLabChapters';

// O palco 3D abre primeiro em Explorar; o esquema plano, que estes testes
// cobrem, fica a um toque dele. Abrir aqui mantém cada teste falando do que
// ele verifica, sem repetir o clique em todos.
const render: typeof renderBase = ((...args: Parameters<typeof renderBase>) => {
  const result = renderBase(...args);
  const esquema = screen.queryByRole('button', { name: 'Esquema' });
  if (esquema) fireEvent.click(esquema);
  return result;
}) as typeof renderBase;

import { findInstrument } from './visual-instruments/registry';

const capitulo = interactiveSummaries.find(
  (item) => item.id === 'summary-fisica-primeira-lei-da-termodinamica-aplicada-a-algumas-transformacoes-particulares',
)!;
const mapa = buildVisualMap(capitulo);
const rota = '/visual?summary=' + capitulo.id;
// Capítulo sem cena autoral E sem instrumento — o estado em que a tela tem de
// mostrar o aviso sem perder o resto de si.
const semPrancha = interactiveSummaries.find(
  (item) => !findBoard(item) && !findInstrument(item),
)!;
// Capítulo que o instrumento representa de fato: a parábola é o assunto dele.
const comInstrumento = interactiveSummaries.find((item) => item.topic === 'Função Quadrática')!;

let progress: SummaryProgressMap = {};
const update = vi.fn();

vi.mock('../hooks/useSummaryProgress', () => ({
  useSummaryProgress: () => ({ progress, update, loading: false, syncError: null, isCloudSynced: false }),
}));

function comProgresso(answers: RetrievalAttempt[]): SummaryProgress {
  return {
    readSectionIds: capitulo.sections.map((section) => section.id),
    status: 'em-revisao',
    important: false,
    answers,
  };
}

function tentativa(matched: string[], missing: string | null): RetrievalAttempt {
  return {
    questionId: capitulo.retrieval[0].id,
    answer: '…',
    matchedElements: matched,
    firstMissingElement: missing,
    date: '2026-09-13',
  };
}

beforeEach(() => {
  progress = {};
  update.mockReset();
});

it('mantém a rodada e seu feedback quando a correção atualiza a evidência do capítulo', () => {
  update.mockImplementation((id, apply) => { progress = { ...progress, [id]: apply(progress[id] ?? comProgresso([])) }; });
  const { container } = renderBase(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);
  fireEvent.click(screen.getByRole('tab', { name: 'Reconstruir' }));
  const firstGap = container.querySelector('.vs-gap') as HTMLElement;
  fireEvent.click(within(firstGap).getAllByRole('button')[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Conferir reconstrução' }));
  expect(update).toHaveBeenCalledWith(capitulo.id, expect.any(Function));
  expect(container.querySelector('.vs-gap [role="status"]')).toBeInTheDocument();
  expect(container.querySelector('.vs-gap button[aria-pressed="true"]')).toBeInTheDocument();
});

it.each([
  'summary-fisica-primeira-lei-da-termodinamica-aplicada-a-algumas-transformacoes-particulares',
  'summary-matematica-potencias-e-radicais',
  'summary-historia-introducao-a-historia-e-primeiras-civilizacoes',
])('organiza o estudo de %s com exercício primeiro e referência sob demanda', async (id) => {
  renderBase(<MemoryRouter initialEntries={['/visual?summary=' + id]}><Visual /></MemoryRouter>);
  // Com lugar, a passagem para a leitura está na própria cena; nos demais, na faixa abaixo dela.
  if (temLugar(id)) expect(await screen.findAllByRole('button', { name: 'Continuar na leitura' }, { timeout: 15_000 })).toHaveLength(1);
  else expect(screen.getByRole('region', { name: 'Continuar o estudo' }).querySelectorAll('button')).toHaveLength(1);
  fireEvent.click(screen.getByRole('tab', { name: 'Testar' }));
  expect(screen.getByRole('heading', { name: 'Teste sua compreensão' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Reconstruir' }));
  expect(screen.getByRole('heading', { name: 'Reconstrução ativa' })).toBeInTheDocument();
  expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
  expect(screen.queryByLabelText('Cadeia de conceitos do capítulo')).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('Consultar cena e mapa do capítulo'));
  expect(await screen.findByLabelText('Cadeia de conceitos do capítulo')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Testar' }));
  fireEvent.click(screen.getByRole('tab', { name: 'Reconstruir' }));
  expect(screen.queryByLabelText('Cadeia de conceitos do capítulo')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Voltar à biblioteca visual' }));
  expect(screen.getByRole('combobox')).toBeInTheDocument();
});

it('Biotecnologia concentra a reconstrução no exercício e preserva a resposta entre modos', async () => {
  const route = '/visual?summary=summary-biologia-biotecnologia';
  renderBase(<MemoryRouter initialEntries={[route]}><Visual /></MemoryRouter>);
  fireEvent.click(screen.getByRole('tab', { name: 'Testar' }));
  expect(screen.getByRole('heading', { name: 'Teste sua compreensão' })).toBeInTheDocument();
  fireEvent.change(screen.getByRole('textbox', { name: 'Sua resposta' }), { target: { value: 'DNA recombinante e transferência de genes.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar para correção' }));
  fireEvent.click(screen.getByRole('button', { name: 'Reconstruir relações' }));
  expect(screen.getByRole('heading', { name: 'Reconstrução ativa' })).toBeInTheDocument();
  expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
  const map = screen.getByText('Consultar mapa do capítulo').closest('details');
  expect(map).not.toHaveAttribute('open');
  expect(screen.getByRole('button', { name: 'Conferir reconstrução' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Testar' }));
  expect(screen.getByRole('textbox', { name: 'Sua resposta' })).toHaveValue('DNA recombinante e transferência de genes.');
  expect(screen.getByText('Você preservou:')).toBeInTheDocument();
});

it('substitui mapa e leitura ao trocar de capítulo, sem deixar cópias anteriores', async () => {
  const next = interactiveSummaries.find(s => s.id === 'summary-matematica-porcentagem')!;
  const { container } = render(<MemoryRouter initialEntries={[rota]}><Link to={'/visual?summary=' + next.id}>Trocar capítulo</Link><Visual /></MemoryRouter>);
  fireEvent.click(screen.getByRole('link', { name: 'Trocar capítulo' }));
  await waitFor(() => expect(container.querySelector('.vs-map-root strong')).toHaveTextContent(next.title));
  expect(screen.getByRole('heading', { level: 1, name: next.title })).toBeInTheDocument();
  expect(container.querySelectorAll('.vs-branch-map')).toHaveLength(1);
  expect(container.querySelectorAll('.vs-journey')).toHaveLength(1);
  expect(container.querySelectorAll('.vs-map-branches .vs-chain-link')).toHaveLength(next.sections.length);
});

describe('Visual aprovado', () => {
  it('mantém o percurso de Humanas restrito a Explorar e abre o diagnóstico real', async () => {
    const user = userEvent.setup();
    const chapter = interactiveSummaries.find(s => s.id === 'summary-geografia-relevo-brasileiro')!;
    const { container } = render(<MemoryRouter initialEntries={['/visual?summary=' + chapter.id]}><Visual /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Explorar em foco' }));
    await user.click(screen.getByText('Conceitos do capítulo'));
    const concepts = within(screen.getByRole('navigation', { name: 'Conceitos do capítulo' }));
    const button = concepts.getAllByRole('button')[1];
    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('.vs-inspector')).toHaveTextContent(chapter.sections[1].title);
    expect(within(screen.getByRole('navigation', { name: 'Etapas do capítulo' })).getAllByRole('button')[1]).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('region', { name: 'Continuar o estudo' })).toHaveTextContent(chapter.sections[1].title);
    expect(screen.queryByRole('dialog', { name: chapter.title })).toBeNull();
    expect(update).not.toHaveBeenCalled();
    await user.click(screen.getByRole('tab', { name: 'Testar' }));
    expect(container.querySelector('.hu-concepts')).toBeNull();
    expect(container.querySelector('[data-chapter-scene]')).toBeNull();
    await user.click(screen.getByRole('tab', { name: 'Reconstruir' }));
    expect(container.querySelector('.hu-concepts')).toBeNull();
    expect(update).not.toHaveBeenCalled();
  });
  it('retoma a etapa ao voltar de Testar sem revelar a prancha durante o teste', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas do capítulo' })).getAllByRole('button');
    await user.click(steps[2]);
    await user.click(screen.getByRole('tab', { name: 'Testar' }));
    expect(screen.queryByRole('region', { name: 'Percurso do capítulo' })).not.toBeInTheDocument();
    expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
    expect(screen.getByText('Responda sem consultar a leitura.')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Explorar' }));
    const resumed = within(screen.getByRole('navigation', { name: 'Etapas do capítulo' })).getAllByRole('button');
    expect(resumed[2]).toHaveAttribute('aria-current', 'step');
  });
  it('mantém a prancha ilustrada como centro da experiência', () => {
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    expect(screen.getByTestId('visual-study-board')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Transformação adiabática' })).toBeInTheDocument();
    expect(screen.getByText('Prancha ilustrada')).toBeInTheDocument();
    expect(screen.getByText('Q = 0')).toBeInTheDocument();
    expect(screen.queryByText('Mapa de relações')).not.toBeInTheDocument();
  });

  it('mantém os três modos com logística estável', () => {
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    const modos = screen.getByRole('tablist', { name: 'Modo de estudo' });
    expect(within(modos).getByRole('tab', { name: 'Explorar' })).toBeInTheDocument();
    expect(within(modos).getByRole('tab', { name: 'Testar' })).toBeInTheDocument();
    expect(within(modos).getByRole('tab', { name: 'Reconstruir' })).toBeInTheDocument();
  });

  it('abre e fecha o inspetor contextual sem cobrir permanentemente a prancha', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    const card = screen.getByText('Expansão adiabática').closest('button');
    expect(card).not.toBeNull();
    await user.click(card!);

    expect(screen.getByRole('complementary', { name: 'Conceito selecionado' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fechar inspetor' }));
    expect(screen.queryByRole('complementary', { name: 'Conceito selecionado' })).not.toBeInTheDocument();
  });

  it('fecha o inspetor ao mudar de modo', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    await user.click(screen.getByText('Compressão adiabática').closest('button')!);
    expect(screen.getByRole('complementary', { name: 'Conceito selecionado' })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Testar' }));
    expect(screen.queryByRole('complementary', { name: 'Conceito selecionado' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Teste sua compreensão' })).toBeInTheDocument();
  });

  it('usa a mesma evidência da recuperação ativa no modo Testar', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    await user.click(screen.getByRole('tab', { name: 'Testar' }));
    const enviar = screen.getByRole('button', { name: /Enviar para correção/ });
    expect(enviar).toBeDisabled();

    await user.type(screen.getByLabelText('Sua resposta'), capitulo.retrieval[0].expectedElements[0].keywords[0]);
    await user.click(enviar);

    expect(update).toHaveBeenCalledWith(capitulo.id, expect.any(Function));
    // Pelo texto, e não por getByRole('status'): a prancha tem sete live
    // regions e o papel sozinho não é mais único. Mas o closest() continua
    // exigindo que o retorno esteja dentro de uma delas — sem isso, remover o
    // role deixaria de anunciar o resultado e o teste seguiria verde.
    expect(screen.getByText(/Você preservou:/).closest('[role="status"]')).toBeInTheDocument();
  });

  it('prioriza relações frágeis no modo Reconstruir', async () => {
    const user = userEvent.setup();
    progress = {
      [capitulo.id]: comProgresso([
        tentativa([mapa.relations[0].label], mapa.relations[1].label),
      ]),
    };
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    await user.click(screen.getByRole('tab', { name: 'Reconstruir' }));
    expect(screen.getByRole('heading', { name: 'Reconstrução ativa' })).toBeInTheDocument();
    expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
    await user.click(screen.getByText('Consultar cena e mapa do capítulo'));
    expect(screen.getByTestId('visual-study-board')).toBeInTheDocument();
    expect(screen.getByTestId('visual-study-board').closest('[data-visual-representation="board"]')).toHaveAttribute('data-study-artifact-mode', 'reconstruir');
    await user.click(screen.getByRole('button', { name: /Por que estas/ }));
    expect(screen.getByRole('button', { name: /Por que estas/ })).toHaveAttribute('aria-expanded', 'true');
  });

  it('não reaproveita a prancha de Termodinâmica em capítulos sem material autoral', () => {
    render(
      <MemoryRouter initialEntries={['/visual?summary=' + semPrancha.id]}>
        <Visual />
      </MemoryRouter>,
    );

    expect(screen.getByRole('region', { name: 'Percurso do capítulo' })).toBeInTheDocument();
    expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
    expect(screen.queryByText('Transformação adiabática')).not.toBeInTheDocument();
  });

  it('mantém mapa, modos e diagnóstico no capítulo que só tem o aviso', () => {
    // O aviso já foi um `return` antecipado que descartava a tela inteira: o
    // capítulo perdia o mapa, os três modos e o diagnóstico junto com a
    // ilustração, em 576 dos 613 capítulos. O aviso é uma peça da tela, não a
    // tela.
    render(
      <MemoryRouter initialEntries={['/visual?summary=' + semPrancha.id]}>
        <Visual />
      </MemoryRouter>,
    );

    const modos = screen.getByRole('tablist', { name: 'Modo de estudo' });
    for (const modo of ['Explorar', 'Testar', 'Reconstruir']) {
      expect(within(modos).getByRole('tab', { name: modo })).toBeInTheDocument();
    }
  });

  it('dá prancha manipulável ao capítulo cujo objeto é a curva', async () => {
    render(
      <MemoryRouter initialEntries={['/visual?summary=' + comInstrumento.id]}>
        <Visual />
      </MemoryRouter>,
    );

    await act(async () => { await vi.dynamicImportSettled(); });
    await waitFor(() => expect(screen.getByTestId('visual-study-board')).toBeInTheDocument());
    // Com o vértice em −3 e concavidade para cima, a parábola corta duas vezes.
    expect(screen.getByText('duas')).toBeInTheDocument();

    // Subir o vértice acima do eixo apaga as raízes — é o que a manipulação
    // existe para mostrar, e o que trava a leitura ligada ao controle.
    const vertice = screen.getByLabelText(/altura do vértice/i);
    fireEvent.change(vertice, { target: { value: '3' } });
    expect(screen.getByText('nenhuma real')).toBeInTheDocument();
  });

  it('mostra o domínio do capítulo inteiro, com a legenda junto', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    const interruptor = screen.getByRole('button', { name: /Mostrar domínio/i });
    expect(interruptor).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByLabelText(/Domínio de cada conceito/i)).not.toBeInTheDocument();

    await user.click(interruptor);
    const painel = screen.getByLabelText(/Domínio de cada conceito/i);
    expect(interruptor).toHaveAttribute('aria-pressed', 'true');

    // Um item por nó do mapa, e a legenda dos sete estados junto — cor sozinha
    // não diz nada para quem abriu a tela pela primeira vez.
    expect(within(painel).getAllByRole('listitem')).toHaveLength(mapa.nodes.length + 7);
    expect(within(painel).getByText('Possível regressão')).toBeInTheDocument();
  });

  it('continua distinguindo hipótese de fato no inspetor', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    await user.click(screen.getByText('Expansão adiabática').closest('button')!);
    const inspector = screen.getByRole('complementary', { name: 'Conceito selecionado' });
    expect(within(inspector).getAllByText(/hipótese, não fato/i).length).toBeGreaterThan(0);
  });
});

describe('cadeia de conceitos', () => {
  it('mostra os cinco elos em qualquer capítulo, inclusive no que só tem aviso', () => {
    render(
      <MemoryRouter initialEntries={['/visual?summary=' + semPrancha.id]}>
        <Visual />
      </MemoryRouter>,
    );
    // Um elo por nó, e não um número fixo: 612 capítulos têm cinco seções, mas
    // um tem seis — e foi ele que este teste sorteou ao procurar um capítulo sem
    // cena e sem instrumento.
    const cadeia = screen.getByLabelText('Cadeia de conceitos do capítulo');
    const nos = buildVisualMap(semPrancha).nodes.length;
    expect(within(cadeia).getAllByRole('listitem')).toHaveLength(nos);
  });

  it('marca na cadeia o elo que o diagnóstico escondeu', async () => {
    const user = userEvent.setup();
    progress = {
      [capitulo.id]: comProgresso([tentativa([mapa.relations[0].label], mapa.relations[1].label)]),
    };
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    const cadeia = screen.getByLabelText('Cadeia de conceitos do capítulo');
    // Em Explorar nada está escondido: o `?` só faz sentido em Reconstruir.
    expect(within(cadeia).queryByText('elo a reconstruir')).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Reconstruir' }));
    await user.click(screen.getByText('Consultar cena e mapa do capítulo'));
    expect(within(screen.getByLabelText('Cadeia de conceitos do capítulo')).getAllByText('elo a reconstruir').length).toBeGreaterThan(0);
  });
});

describe('zoom da cena', () => {
  it('amplia, informa a escala e volta ao natural', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    const escala = screen.getByLabelText('Ampliação da cena');
    expect(escala).toHaveTextContent('100%');
    expect(screen.getByLabelText('Voltar ao tamanho natural')).toBeDisabled();
    // Em 100% não há excedente para arrastar, então a dica ensina a ampliar.
    expect(screen.getByText(/pinça ou \+ para ampliar/)).toBeInTheDocument();

    await user.click(screen.getByLabelText('Ampliar a cena'));
    expect(escala).toHaveTextContent('125%');
    expect(screen.getByText('arraste para navegar')).toBeInTheDocument();

    await user.click(screen.getByLabelText('Voltar ao tamanho natural'));
    expect(escala).toHaveTextContent('100%');
    expect(screen.getByLabelText('Voltar ao tamanho natural')).toBeDisabled();
  });

  it('não passa do teto nem do piso de ampliação', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);

    const mais = screen.getByLabelText('Ampliar a cena');
    for (let i = 0; i < 12; i += 1) if (!(mais as HTMLButtonElement).disabled) await user.click(mais);
    expect(screen.getByLabelText('Ampliação da cena')).toHaveTextContent('300%');
    expect(mais).toBeDisabled();
  });
});

describe('prancha no celular', () => {
  // O breakpoint do projeto. O stub de teste devolve `matches: false`, então a
  // prancha completa é o padrão; aqui a consulta é forçada a casar.
  function comLarguraDeCelular() {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query.includes('900px'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
    return () => { window.matchMedia = original; };
  }

  // A prancha adiabática foi migrada para o palco: cena e painel já são duas
  // áreas, então ela não se divide de novo em faces; a tira de equação, que
  // ficava abaixo da cena, aparece na faixa da etapa a que pertence.
  it('no palco, a equação entra na faixa da etapa em vez de ficar abaixo da cena', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);
    expect(await screen.findByText('Expansão adiabática')).toBeInTheDocument();
    expect(screen.queryByRole('tablist', { name: 'Seções da prancha' })).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Primeira lei aplicada/i)).not.toBeInTheDocument();
    expect(screen.getByText('Relações úteis')).toBeInTheDocument();

    const lente = screen.getByRole('region', { name: 'Etapa 1 na cena' });
    await user.click(within(lente).getByRole('button', { name: 'Próxima etapa' }));
    const conceito = screen.getByRole('region', { name: 'Etapa 2 na cena' });
    expect(within(conceito).getByText('ΔU = Q − W')).toBeInTheDocument();
    // A etapa do palco e a do percurso são a mesma.
    expect(within(screen.getByRole('navigation', { name: 'Etapas do capítulo' })).getAllByRole('button')[1]).toHaveAttribute('aria-current', 'step');
  });

  it('no celular, a prancha do palco não esconde a cena atrás de uma aba', async () => {
    const restaurar = comLarguraDeCelular();
    try {
      render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);
      expect(await screen.findByText('Expansão adiabática')).toBeInTheDocument();
      expect(screen.queryByRole('tablist', { name: 'Seções da prancha' })).not.toBeInTheDocument();
      expect(screen.getByText('Relações úteis')).toBeInTheDocument();
    } finally {
      restaurar();
    }
  });
});

describe('biblioteca do Visual lembra a matéria', () => {
  beforeEach(() => { progress = {}; localStorage.removeItem('crivo_materia_visual'); });

  // A Ana Júlia escolhia Matemática, abria um capítulo e, ao voltar, a lista
  // tinha caído em "Todas".
  it('volta do capítulo para a mesma matéria', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={['/visual']}><Visual /></MemoryRouter>);
    await user.selectOptions(screen.getByRole('combobox'), 'Matemática');
    const primeiro = interactiveSummaries.find((item) => item.subject === 'Matemática')!;
    await user.click(screen.getByRole('button', { name: new RegExp(primeiro.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    await user.click(screen.getByRole('button', { name: 'Voltar à biblioteca visual' }));
    expect(screen.getByRole('combobox')).toHaveValue('Matemática');
  });
});

it('volta à explicação autoral do desafio sem perder a resposta ou o feedback', async () => {
  render(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Continuar na leitura' }));
  const section = capitulo.sections.find(s => s.id === capitulo.retrieval[0].sectionId)!;
  await waitFor(() => expect(screen.getByRole('region', { name: 'Percurso do capítulo' })).toHaveFocus());
  expect(within(screen.getByRole('navigation', { name: 'Etapas do capítulo' })).getAllByRole('button')[0]).toHaveAttribute('aria-current', 'step');
  fireEvent.click(screen.getByRole('tab', { name: 'Testar' }));
  expect(screen.getByLabelText('Sua resposta')).toHaveAccessibleDescription(capitulo.retrieval[0].prompt);
  fireEvent.change(screen.getByLabelText('Sua resposta'), { target: { value: 'Minha hipótese preservada' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar para correção' }));
  fireEvent.click(screen.getByRole('button', { name: 'Revisar a leitura' }));
  await waitFor(() => expect(screen.getByRole('region', { name: 'Percurso do capítulo' })).toHaveFocus());
  expect(within(screen.getByRole('navigation', { name: 'Etapas do capítulo' })).getByRole('button', { name: new RegExp(section.title) })).toHaveAttribute('aria-current', 'step');
  fireEvent.click(screen.getByRole('tab', { name: 'Testar' }));
  expect(screen.getByLabelText('Sua resposta')).toHaveValue('Minha hipótese preservada');
  expect(screen.getByText(/Você preservou:/)).toBeInTheDocument();
});

describe('palco único', () => {
  // A página empilhava esquema plano, modelo 3D, conceitos e mapa. Em Explorar
  // a cena 3D abre sozinha; o esquema ocupa o mesmo lugar quando pedido.
  it('abre a cena 3D primeiro e troca pelo esquema no mesmo lugar', async () => {
    // Capítulo em tela inteira não tem palco: a cena continua atrás do esquema.
    // O laboratório de Óptica também fica de fora: ele tem moldura própria, sem
    // estas classes, e virou "o primeiro da lista" quando Eletricidade migrou.
    const comPalco = interactiveSummaries.find((item) => resolveVisualRepresentation(item) === 'board' && !temLugar(item.id) && !Object.values(OPTICS_LAB_CHAPTERS).some((lab) => lab.id === item.id))!;
    const { container } = renderBase(<MemoryRouter initialEntries={['/visual?summary=' + comPalco.id]}><Visual /></MemoryRouter>);
    await waitFor(() => expect(container.querySelector('.vs-palco, .crivo-immersion')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Cena 3D' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
    expect(container.querySelector('.vs-mapa-recolhido')).not.toHaveAttribute('open');
    fireEvent.click(screen.getByRole('button', { name: 'Esquema' }));
    expect(await screen.findByTestId('visual-study-board')).toBeInTheDocument();
    expect(container.querySelector('.vs-palco, .crivo-immersion')).not.toBeInTheDocument();
  });

  it('em Reconstruir a consulta abre a cena e o mapa sem antecipar o exercício', async () => {
    const { container } = renderBase(<MemoryRouter initialEntries={[rota]}><Visual /></MemoryRouter>);
    fireEvent.click(screen.getByRole('tab', { name: /Reconstruir/ }));
    expect(screen.queryByRole('button', { name: 'Cena 3D' })).not.toBeInTheDocument();
    expect(screen.queryByTestId('visual-study-board')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('Consultar cena e mapa do capítulo'));
    expect(screen.getByTestId('visual-study-board')).toBeInTheDocument();
    expect(container.querySelector('.vs-mapa-recolhido')).not.toBeInTheDocument();
    expect(container.querySelectorAll('.vs-chain-link').length).toBeGreaterThan(0);
  });
});

describe('navegação entre capítulos no topo do Visual', () => {
  const fisica = interactiveSummaries.filter((item) => item.subject === 'Física');

  it('avança e volta dentro da mesma disciplina sem pular para outra matéria e limpa o estado do modo', async () => {
    const user = userEvent.setup();
    const { container } = renderBase(
      <MemoryRouter initialEntries={['/visual?summary=' + fisica[0].id]}>
        <Visual />
      </MemoryRouter>,
    );

    const nav = screen.getByRole('navigation', { name: 'Navegação entre capítulos' });
    const anterior = within(nav).getByRole('button', { name: /^Anterior/ });
    const proximo = within(nav).getByRole('button', { name: /^Próximo/ });

    expect(anterior).toBeDisabled();
    expect(proximo).toBeEnabled();
    expect(proximo).toHaveAccessibleName(`Próximo: ${fisica[1].title}`);
    expect(within(nav).getByText(`1 / ${fisica.length}`)).toBeInTheDocument();
    expect(within(nav).getByText(`Capítulo 1 de ${fisica.length} em Física`)).toBeInTheDocument();

    // Sai de Explorar e digita rascunho para garantir que trocar de capítulo limpa a mesa.
    await user.click(screen.getByRole('tab', { name: 'Testar' }));
    await user.type(screen.getByLabelText('Sua resposta'), 'Rascunho temporário');

    await user.click(proximo);
    await waitFor(() => expect(container.querySelector('.vs-topic-identity strong')).toHaveTextContent(fisica[1].title));
    // O título troca antes de o efeito que limpa a mesa rodar.
    await waitFor(() => expect(screen.getByRole('tab', { name: 'Explorar' })).toHaveAttribute('aria-selected', 'true'));
    expect(within(nav).getByText(`2 / ${fisica.length}`)).toBeInTheDocument();
    expect(within(nav).getByRole('button', { name: /^Anterior/ })).toBeEnabled();
    expect(within(nav).getByRole('button', { name: /^Anterior/ })).toHaveAccessibleName(`Anterior: ${fisica[0].title}`);

    await user.click(within(nav).getByRole('button', { name: /^Anterior/ }));
    await waitFor(() => expect(container.querySelector('.vs-topic-identity strong')).toHaveTextContent(fisica[0].title));
    expect(within(nav).getByRole('button', { name: /^Anterior/ })).toBeDisabled();
    expect(within(nav).getByText(`1 / ${fisica.length}`)).toBeInTheDocument();
  });

  it('desabilita Próximo no último capítulo da disciplina', () => {
    const ultimo = fisica[fisica.length - 1];
    renderBase(
      <MemoryRouter initialEntries={['/visual?summary=' + ultimo.id]}>
        <Visual />
      </MemoryRouter>,
    );

    const nav = screen.getByRole('navigation', { name: 'Navegação entre capítulos' });
    expect(within(nav).getByRole('button', { name: /^Anterior/ })).toBeEnabled();
    expect(within(nav).getByRole('button', { name: /^Próximo/ })).toBeDisabled();
    expect(within(nav).getByText(`${fisica.length} / ${fisica.length}`)).toBeInTheDocument();
  });
});
