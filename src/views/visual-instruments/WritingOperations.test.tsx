import React from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { interactiveSummaries } from '../../data/interactiveSummaries';
import chapters from '../../data/deepSummaryContent.json';
import { buildVisualMap } from '../../lib/visualStudy';
import { visualCandidates } from '../visualRepresentation';
import { findInstrument } from './registry';
import { WRITING_OPERATIONS, WritingOperation, type WritingOperationId } from './WritingOperations';

vi.mock('../topic-scenes/useSceneMotion', () => ({ useSceneMotion: () => ({ duration: 0 }) }));
afterEach(cleanup);
const ids = Object.keys(WRITING_OPERATIONS) as WritingOperationId[];
const summaryOf = (id: WritingOperationId) => interactiveSummaries.find(item => item.subject === 'Redação' && item.topic === WRITING_OPERATIONS[id].topic)!;

describe('Redação R1 e R2: oficina com o caso do próprio capítulo', () => {
  it.each(ids)('%s abre a oficina própria e mantém o par dos nós 1 e 2', async id => {
    const summary = summaryOf(id);
    const candidate = visualCandidates(summary)[0];
    expect(candidate.kind).toBe('instrument');
    const instrument = findInstrument(summary)!;
    const map = buildVisualMap(summary);
    const onSelect = vi.fn();
    const view = render(<instrument.Component map={map} states={{}} selectedId={map.nodes[1].id} onSelect={onSelect} hiddenEdgeIds={[]} mode="explorar"/>);
    await act(async () => { await vi.dynamicImportSettled(); });
    await waitFor(() => expect(view.container.querySelector('[data-operation]')?.getAttribute('data-operation')).toBe(id));
    const left = view.container.querySelector('.vs-concept-card--expansion')!;
    expect(left.textContent).toContain(map.nodes[1].label);
    fireEvent.click(left);
    expect(onSelect).toHaveBeenCalledWith(map.nodes[1].id);
  });

  it.each(ids)('%s ancora cada estado no texto e muda o desenho', id => {
    const summary = summaryOf(id);
    const view = render(<WritingOperation id={id}/>);
    const drawings = new Set<string>();
    for (const state of WRITING_OPERATIONS[id].states) {
      const section = summary.sections.find(item => item.title === state.section)!;
      expect(section.content, state.anchor).toContain(state.anchor);
      fireEvent.click(screen.getByRole('button', { name: state.label }));
      expect(view.container.querySelector('.lf-reading')!.textContent).toContain(state.conclusion);
      drawings.add(view.container.querySelector('svg')!.innerHTML);
    }
    expect(drawings.size).toBe(WRITING_OPERATIONS[id].states.length);
  });

  it('o conceito escolhido redesenha o mesmo caso', () => {
    const view = render(<WritingOperation id="rep-environment"/>);
    const before = view.container.querySelector('svg')!.innerHTML;
    fireEvent.click(screen.getByRole('button', { name: 'Justiça ambiental' }));
    // Trocar só o ícone do domínio foi o achado: a leitura do caso tem de mudar.
    expect(view.container.querySelector('svg')!.innerHTML).not.toBe(before);
    expect(screen.getByText('o dano cai nos mais pobres')).toBeInTheDocument();
  });

  it('cada elemento retirado da intervenção aparece como vaga vazia', () => {
    const view = render(<WritingOperation id="theme-violence"/>);
    fireEvent.click(screen.getByRole('button', { name: 'Intervenção' }));
    expect(screen.getByText('Cinco elementos válidos: proposta completa.')).toBeInTheDocument();
    const before = view.container.querySelector('svg')!.innerHTML;
    fireEvent.click(screen.getByRole('button', { name: 'Agente' }));
    fireEvent.click(screen.getByRole('button', { name: 'Meio' }));
    expect(view.container.querySelector('svg')!.innerHTML).not.toBe(before);
    expect(screen.getByText(/3 de 5: falta agente, meio/)).toBeInTheDocument();
  });

  it('os capítulos da oficina estão revisados no padrão do aprofundamento', () => {
    for (const config of Object.values(WRITING_OPERATIONS)) {
      const chapter = chapters.find(item => item.subject === 'Redação' && item.topic === config.topic)!;
      expect(chapter.rev).toBe(2);
      for (const section of chapter.sections) {
        expect(section.content.length).toBeGreaterThanOrEqual(900);
        expect(section.content.length).toBeLessThanOrEqual(1100);
      }
      expect(chapter.sections[3].content).toMatch(/6\./);
      expect(chapter.sections[4].content.match(/Resolução:/g)).toHaveLength(2);
    }
  });

  it('cidadania regulada é atribuída a Wanderley Guilherme dos Santos', () => {
    const chapter = chapters.find(item => item.topic === 'Incrementando o Repertório: Cidadania e Poder')!;
    // O texto antigo creditava o conceito a José Murilo de Carvalho, que o usa
    // na leitura histórica mas não o formulou.
    expect(chapter.sections[4].content).toContain('descrito por Wanderley Guilherme dos Santos');
  });

  it('o R2 inteiro está na oficina, e o Projeto de Texto deixou o experimento antigo', () => {
    const r2 = ['banca-rules', 'competency-score', 'idea-cut', 'text-project', 'repertoire-link', 'axis-to-cut', 'fit-levels', 'theme-border', 'genre-voice', 'classic-blocks', 'thesis-promise', 'context-door', 'closing-synthesis', 'closing-effect', 'model-marks'] as const;
    expect(r2.filter(id => id in WRITING_OPERATIONS)).toHaveLength(15);
    const project = summaryOf('text-project');
    // A fila registrava uma lista de parágrafos que só mudava de destaque; o
    // experimento exato vencia o instrumento na resolução e escondia a oficina.
    expect(visualCandidates(project)[0].kind).toBe('instrument');
  });

  it('o R3 inteiro saiu do laboratório de fatores para a oficina', () => {
    // A fila registrava que as cenas do R3 nomeavam fatores ou acendiam
    // cartões, sem mostrar o efeito de uma decisão sobre um trecho.
    const r3 = ['quasi-logic', 'external-coherence', 'internal-coherence', 'audience', 'cohesion-diagnosis', 'source-sense', 'source-visual', 'source-authorship', 'source-dialogue', 'rights-generations', 'rights-social', 'intervention-agents', 'intervention-coherence', 'intervention-rights', 'intervention-feasibility', 'data-examples', 'current-affairs', 'intertextuality', 'domains', 'repertoire-bank', 'prestigious-voices', 'language-clarity', 'reference-cohesion', 'sequential-cohesion', 'media-revision', 'refutation', 'concession'] as const;
    expect(r3.filter(id => id in WRITING_OPERATIONS)).toHaveLength(27);
    for (const id of r3) expect(visualCandidates(summaryOf(id))[0].kind).toBe('instrument');
  });

  it('autor citado sem aplicação não conta como repertório cumprido', () => {
    // A revisão automática da PR apontou que a cena marcava a competência 2
    // como cumprida só pela citação, contra a pegadinha do próprio capítulo.
    const view = render(<WritingOperation id="competency-score"/>);
    const drawing = view.container.querySelector('svg')!.textContent!;
    expect(drawing).toContain('citado, sem aplicação');
    expect(drawing).toContain('1 de 4 cumpridos');
  });

  it('corrigir um defeito devolve os pontos só da competência dele', () => {
    render(<WritingOperation id="competency-score"/>);
    fireEvent.click(screen.getByRole('button', { name: 'Soma' }));
    expect(screen.getByText(/Total 720 de 1000/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'proposta sem meio nem fim' }));
    expect(screen.getByText(/Total 840 de 1000/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '2º argumento repete o 1º' }));
    expect(screen.getByText(/Total 920 de 1000/)).toBeInTheDocument();
  });

  it('o critério de corte risca as ideias com o motivo e ordena os ramos', () => {
    const view = render(<WritingOperation id="idea-cut"/>);
    fireEvent.click(screen.getByRole('button', { name: 'Seleção' }));
    expect(view.container.querySelector('svg')!.textContent).not.toContain('sai:');
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar o critério' }));
    const drawing = view.container.querySelector('svg')!.textContent!;
    expect(drawing).toContain('sai: outro recorte');
    expect(drawing).toContain('2º ramo');
  });

  it('retirar a explicação deixa a vaga vazia no parágrafo', () => {
    const view = render(<WritingOperation id="classic-blocks"/>);
    fireEvent.click(screen.getByRole('button', { name: 'Tempos' }));
    fireEvent.click(screen.getByRole('button', { name: 'Retirar a explicação' }));
    expect(view.container.querySelector('svg')!.textContent).not.toContain('urgência, não hábito');
    expect(screen.getByText(/nada diz por que ele importa/)).toBeInTheDocument();
  });

  it('cada versão do trecho redesenha o efeito, e a escolha não vaza para o estado seguinte', () => {
    const view = render(<WritingOperation id="thesis-promise"/>);
    fireEvent.click(screen.getByRole('button', { name: 'Formulação' }));
    fireEvent.click(screen.getByRole('button', { name: 'Afirmação' }));
    expect(view.container.querySelector('svg')!.textContent).toContain('sim: há o que provar');
    // O terceiro botão do estado anterior não existe no seguinte, de duas versões.
    fireEvent.click(screen.getByRole('button', { name: 'Anúncio' }));
    expect(screen.getByRole('button', { name: 'Cumpre' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Desvia' }));
    expect(view.container.querySelector('svg')!.textContent).toContain('projeto abandonado');
  });
});
