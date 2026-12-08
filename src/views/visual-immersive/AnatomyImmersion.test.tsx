import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnatomyImmersion } from './AnatomyImmersion';
import {
  aboBloodGroupsBiology,
  brazilianBiomesBiology,
  arachnidsBiology,
  echinodermsBiology,
  chordatesFishBiology,
  tetrapodsBiology,
  prokaryotesBiology,
  fungiBiology,
  algaeBiology,
  lifeCyclesBiology,
  bryophytesPteridophytesBiology,
  seedPlantsBiology,
  plantHistologyBiology,
  stemsLeavesBiology,
  transpirationBiology,
  phloemBiology,
  plantHormonesBiology,
  phylogeneticSystematicsBiology,
  poriferaCnidariaBiology,
  molluscaBiology,
  annelidaBiology,
  arthropodsBiology,
  nondisjunctionBiology,
  epistasisBiology,
  geneMutationBiology,
  historicalEvolutionBiology,
  evolutionaryMechanismsBiology,
  airPollutionBiology,
  climateBioremediationBiology,
  ecologyLevelsBiology,
  invasiveControlBiology,
  populationDynamicsBiology,
  biomagnificationBiology,
  carbonCycleBiology,
  cellDivisionBiology,
  ecologicalSuccessionBiology,
  embryologyBiology,
  eutrophicationBiology,
  flatwormsNematodesBiology,
  geneticLinkageBiology,
  mendelFirstLawBiology,
  mendelSecondLawBiology,
  nitrogenCycleBiology,
  nucleicAcidsBiology,
  photosynthesisBiology,
  protozoaDiseasesBiology,
  sexLinkedBiology,
  virusBiology,
  waterCyclePollutionBiology,
} from './biologyAtlasChapters';
import {
  bloodSugarAnatomy,
  endocrineAxisAnatomy,
  immuneAnatomy,
  reproductionAnatomy,
  sensoryAnatomy,
} from './coordinatedAnatomy';
import { hasAnatomyImmersion, immersiveSceneFor } from './registry';
import { respiratoryAnatomy } from './respiratoryAnatomy';

describe('visuais de anatomia humana', () => {
  it('registra a cena anatômica no capítulo exato', () => {
    const id = 'summary-biologia-fisiologia-da-respiracao';
    expect(hasAnatomyImmersion(id)).toBe(true);
    expect(immersiveSceneFor(id)).not.toBeNull();
    expect(hasAnatomyImmersion('summary-biologia-bioenergetica-fermentacao-e-respiracao')).toBe(false);
    expect(hasAnatomyImmersion('summary-fisica-ondulatoria-som-e-suas-propriedades')).toBe(false);
    expect(hasAnatomyImmersion('summary-biologia-coracao-e-vasos-sanguineos')).toBe(false);
  });

  it('identifica a ampliação do alvéolo e a etapa aberta', () => {
    render(<AnatomyImmersion chapter={respiratoryAnatomy} />);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    const expiration = steps.getByRole('button', { name: /Expiração/ });
    fireEvent.click(expiration);
    expect(expiration).toHaveAttribute('aria-current', 'step');
    fireEvent.click(screen.getByRole('button', { name: 'Ampliar o alvéolo' }));
    expect(expiration).not.toHaveAttribute('aria-current');
    expect(steps.getByRole('button', { name: /Alvéolo/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('button', { name: 'Aproximar alvéolo' })).toBeInTheDocument();
    // O relevo gira pouco, então o ↻ de 60° saiu; o giro por teclado ficou nos dois passos curtos.
    expect(screen.queryByRole('button', { name: /^Girar alvéolo$/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Girar alvéolo para a esquerda' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Girar alvéolo para a direita' })).toBeInTheDocument();
  });

  it('mantém a leitura do gradiente ao alternar entre o tórax e o alvéolo', () => {
    render(<AnatomyImmersion chapter={respiratoryAnatomy} />);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    fireEvent.click(steps.getByRole('button', { name: /Gradiente/ }));
    const input = screen.getByRole('slider', { name: /PO₂ do alvéolo/ });
    expect(input).toHaveValue('100');
    fireEvent.change(input, { target: { value: '40' } });
    expect(input).toHaveAttribute('aria-valuetext', '40 mmHg');
    expect(screen.getByText('0', { exact: true })).toBeInTheDocument();
    fireEvent.click(steps.getByRole('button', { name: /Ventilação/ }));
    expect(screen.getByRole('img')).toHaveAccessibleName(/Pulmões inteiros/);
    fireEvent.click(steps.getByRole('button', { name: /Gradiente/ }));
    expect(screen.getByRole('slider')).toHaveValue('40');
  });

  it('distingue comando e feedback negativo em Coordenação Endócrina I', () => {
    expect(hasAnatomyImmersion('summary-biologia-coordenacao-endocrina-i')).toBe(true);
    render(<AnatomyImmersion chapter={endocrineAxisAnatomy} />);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    expect(steps.getByRole('button', { name: /Comando/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText('TSH ↑')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar hipófise/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver o feedback negativo' }));
    expect(steps.getByRole('button', { name: /Feedback/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText('TSH ↓')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar hipotálamo/i })).toBeInTheDocument();
  });

  it('distingue insulina na refeição e glucagon no jejum em Coordenação Endócrina II', () => {
    expect(hasAnatomyImmersion('summary-biologia-coordenacao-endocrina-ii')).toBe(true);
    render(<AnatomyImmersion chapter={bloodSugarAnatomy} />);
    const steps = within(screen.getByRole('navigation', { name: 'Etapas da experiência' }));
    expect(steps.getByRole('button', { name: /Refeição/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText('Insulina')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar células beta \(insulina\)/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Comparar com o jejum' }));
    expect(steps.getByRole('button', { name: /Jejum/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText('Glucagon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar células alfa \(glucagon\)/i })).toBeInTheDocument();
  });

  it('distingue fecundação e implantação em Reprodução Humana', () => {
    expect(hasAnatomyImmersion('summary-biologia-reproducao-humana-e-metodos-contraceptivos')).toBe(true);
    render(<AnatomyImmersion chapter={reproductionAnatomy} />);
    expect(screen.getByText('Ampola')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver a implantação' }));
    expect(screen.getByText('Nidação')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar endométrio/i })).toBeInTheDocument();
  });

  it('percorre filtração, resposta primária e memória em Sangue e Imunologia', () => {
    expect(hasAnatomyImmersion('summary-biologia-sangue-e-imunologia')).toBe(true);
    render(<AnatomyImmersion chapter={immuneAnatomy} />);
    expect(screen.getByText('Filtração')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver a resposta primária' }));
    expect(screen.getByText('1º contato')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Comparar com a memória' }));
    expect(screen.getByText('2º contato')).toBeInTheDocument();
  });

  it('distingue foco na retina e transdução na cóclea em Sistemas Sensoriais', () => {
    expect(hasAnatomyImmersion('summary-biologia-sistemas-sensoriais-visao-e-audicao')).toBe(true);
    render(<AnatomyImmersion chapter={sensoryAnatomy} />);
    expect(screen.getByText('Foco dos raios luminosos')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar retina/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver a audição' }));
    expect(screen.getByText('Transdução sonora')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar cóclea/i })).toBeInTheDocument();
  });

  it('separa cromátides na mitose e mostra crossing-over na meiose I em Divisão Celular', () => {
    expect(immersiveSceneFor('summary-biologia-divisao-celular')).not.toBeNull();
    expect(hasAnatomyImmersion('summary-biologia-divisao-celular')).toBe(false);
    render(<AnatomyImmersion chapter={cellDivisionBiology} />);
    expect(screen.getByText('2n → 2n')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar cromátides irmãs/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver meiose I' }));
    expect(screen.getByText('2n → n')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar crossing-over/i })).toBeInTheDocument();
  });

  it('mostra blastocele na blástula e folhetos no blastóporo em Embriologia Animal', () => {
    expect(immersiveSceneFor('summary-biologia-embriologia-animal')).not.toBeNull();
    expect(hasAnatomyImmersion('summary-biologia-embriologia-animal')).toBe(false);
    render(<AnatomyImmersion chapter={embryologyBiology} />);
    expect(screen.getByText('Camada única · clivagem')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar blastocele/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver gastrulação' }));
    expect(screen.getByText('3 folhetos')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar blastóporo/i })).toBeInTheDocument();
  });

  it('percorre replicação do DNA e transcrição em RNAm em Ácidos Nucleicos', () => {
    expect(immersiveSceneFor('summary-biologia-acidos-nucleicos')).not.toBeNull();
    render(<AnatomyImmersion chapter={nucleicAcidsBiology} />);
    expect(screen.getByText('A–T · C–G')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar forquilha de replicação/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver transcrição' }));
    expect(screen.getByText('A–U · C–G')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar RNA polimerase/i })).toBeInTheDocument();
  });

  it('compara geração F1 uniforme e proporção 3 : 1 na F2 na 1ª Lei de Mendel', () => {
    expect(immersiveSceneFor('summary-biologia-introducao-a-genetica')).not.toBeNull();
    render(<AnatomyImmersion chapter={mendelFirstLawBiology} />);
    expect(screen.getByText('100% Aa')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar polinização cruzada/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver geração F2' }));
    expect(screen.getByText('3 : 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar fenótipo recessivo/i })).toBeInTheDocument();
  });

  it('percorre fixação, nitrificação e desnitrificação no Ciclo do Nitrogênio', () => {
    expect(immersiveSceneFor('bio-ecologia-ciclo-nitrogenio')).not.toBeNull();
    render(<AnatomyImmersion chapter={nitrogenCycleBiology} />);
    expect(screen.getByText('N₂ → NH₃')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar nódulos de rhizobium/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver nitrificação' }));
    expect(screen.getByText('NH₄⁺ → NO₃⁻')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar rizosfera nitrificante/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver desnitrificação' }));
    expect(screen.getByText('NO₃⁻ → N₂')).toBeInTheDocument();
  });

  it('separa fase clara nos tilacoides e Ciclo de Calvin no estroma em Fotossíntese', () => {
    expect(immersiveSceneFor('summary-biologia-bioenergetica-fotossintese-e-quimiossintese')).not.toBeNull();
    render(<AnatomyImmersion chapter={photosynthesisBiology} />);
    expect(screen.getByText('H₂O → O₂')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar tilacoides/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver Ciclo de Calvin' }));
    expect(screen.getByText('CO₂ → Glicose')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar estroma/i })).toBeInTheDocument();
  });

  it('mostra codominância na membrana e aglutinação no Sistema ABO', () => {
    expect(immersiveSceneFor('summary-biologia-alelos-multiplos-e-heranca-dos-grupos-sanguineos')).not.toBeNull();
    render(<AnatomyImmersion chapter={aboBloodGroupsBiology} />);
    expect(screen.getByText('Iᴬ · Iᴮ · i')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar hemácia ab/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver aglutinação' }));
    expect(screen.getByText('Antígeno + Ig')).toBeInTheDocument();
  });

  it('percorre captura, respiração e reservatórios no Ciclo do Carbono', () => {
    expect(immersiveSceneFor('bio-ecologia-ciclo-carbono')).not.toBeNull();
    render(<AnatomyImmersion chapter={carbonCycleBiology} />);
    expect(screen.getByText('CO₂ → Orgânico')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver respiração' }));
    expect(screen.getByText('Orgânico → CO₂')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver reservatórios' }));
    expect(screen.getByText('Fósseis → CO₂')).toBeInTheDocument();
  });

  it('compara lago equilibrado e floração com hipóxia em Eutrofização', () => {
    expect(immersiveSceneFor('bio-ecologia-eutrofizacao')).not.toBeNull();
    render(<AnatomyImmersion chapter={eutrophicationBiology} />);
    expect(screen.getByText('O₂ alto')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar macrófitas/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver eutrofização' }));
    expect(screen.getByText('DBO ↑ · O₂ ↓')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar floração de algas/i })).toBeInTheDocument();
  });

  it('mostra segregação independente e proporção 9:3:3:1 na Segunda Lei de Mendel', () => {
    expect(immersiveSceneFor('summary-biologia-segunda-lei-de-mendel')).not.toBeNull();
    render(<AnatomyImmersion chapter={mendelSecondLawBiology} />);
    expect(screen.getByText('1 : 1 : 1 : 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar par independente/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver proporção 9:3:3:1' }));
    expect(screen.getByText('9 : 3 : 3 : 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar duplo recessivo/i })).toBeInTheDocument();
  });

  it('distingue hemizigose no par XY e transmissão ligada ao X em Herança Sexual', () => {
    expect(immersiveSceneFor('summary-biologia-heranca-sexual')).not.toBeNull();
    render(<AnatomyImmersion chapter={sexLinkedBiology} />);
    expect(screen.getByText('XY · hemizigoto')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar região exclusiva do x/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver transmissão' }));
    expect(screen.getByText('50% dos filhos XY')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar filho xy afetado/i })).toBeInTheDocument();
  });

  it('compara ligação sem permuta e crossing-over no quiasma em Ligação Gênica', () => {
    expect(immersiveSceneFor('summary-biologia-ligacao-genica')).not.toBeNull();
    render(<AnatomyImmersion chapter={geneticLinkageBiology} />);
    expect(screen.getByText('50% · 50%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar loci próximos/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver crossing-over' }));
    expect(screen.getByText('UR ≤ 50%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar quiasma/i })).toBeInTheDocument();
  });

  it('distingue bioacumulação no tecido e salto trófico em Biomagnificação', () => {
    expect(immersiveSceneFor('bio-ecologia-biomagnificacao')).not.toBeNull();
    render(<AnatomyImmersion chapter={biomagnificationBiology} />);
    expect(screen.getByText('Absorção > saída')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar tecido adiposo/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver cadeia trófica' }));
    expect(screen.getByText('×10 por nível')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar predador de topo/i })).toBeInTheDocument();
  });

  it('compara pioneiras na rocha e floresta clímax em Sucessão Ecológica', () => {
    expect(immersiveSceneFor('bio-ecologia-sucessao')).not.toBeNull();
    render(<AnatomyImmersion chapter={ecologicalSuccessionBiology} />);
    expect(screen.getByText('Rocha → solo')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar liquens pioneiros/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver comunidade clímax' }));
    expect(screen.getByText('PPB ≈ R')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar dossel e húmus/i })).toBeInTheDocument();
  });

  it('contrasta infiltração florestal e escoamento com esgoto no Ciclo Hidrológico', () => {
    expect(immersiveSceneFor('bio-ecologia-ciclo-hidrologico-poluicao-agua')).not.toBeNull();
    render(<AnatomyImmersion chapter={waterCyclePollutionBiology} />);
    expect(screen.getByText('Solo permeável')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar lençol freático/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver solo urbano' }));
    expect(screen.getByText('Escoamento ↑')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar efluente e dbo/i })).toBeInTheDocument();
  });

  it('distingue malária nas hemácias e Trypanosoma cruzi em Protozoários e Protozooses', () => {
    expect(immersiveSceneFor('summary-biologia-protozoarios-e-protozooses')).not.toBeNull();
    render(<AnatomyImmersion chapter={protozoaDiseasesBiology} />);
    expect(screen.getByText('Plasmodium')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar lise das hemácias/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver Doença de Chagas' }));
    expect(screen.getByText('T. cruzi')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar trypanosoma cruzi/i })).toBeInTheDocument();
  });

  it('compara acelomado e pseudocelomado em Platelmintos e Nematódeos', () => {
    expect(immersiveSceneFor('summary-biologia-arquitetura-corporal-dos-animais-e-o-filo-dos-platelmintos-e-dos-nematodeos')).not.toBeNull();
    render(<AnatomyImmersion chapter={flatwormsNematodesBiology} />);
    expect(screen.getByText('Acelomado')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar parênquima maciço/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver nematódeo' }));
    expect(screen.getByText('Pseudoceloma')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar cavidade fluida/i })).toBeInTheDocument();
  });

  it('separa adsorção por gp120 e transcrição reversa em Vírus', () => {
    expect(immersiveSceneFor('summary-biologia-virus')).not.toBeNull();
    render(<AnatomyImmersion chapter={virusBiology} />);
    expect(screen.getByText('Acelular')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar espículas gp120/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver transcriptase reversa' }));
    expect(screen.getByText('RNA → DNA')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar transcriptase reversa/i })).toBeInTheDocument();
  });
});


describe('atlas de Ecologia do lote 8', () => {
  it.each([
    ['bio-ecologia-introducao', ecologyLevelsBiology, 'População de gafanhotos', 'Seguir a energia', 'Gramínea, gafanhoto e rã'],
    ['bio-ecologia-dinamica-populacoes', populationDynamicsBiology, 'Lebres na área', 'Ver a predação', 'Raposa e lebres'],
    ['bio-ecologia-invasoras-controle-biologico', invasiveControlBiology, 'Mancha de cactos', 'Ver o controle', 'Colônia de cochonilhas'],
    ['bio-ecologia-poluicao-ar', airPollutionBiology, 'Poluentes no vale', 'Ver a chuva ácida', 'Precipitação sobre a mata'],
    ['bio-ecologia-aquecimento-global-pops-biorremediacao', climateBioremediationBiology, 'Camada atmosférica', 'Ver a biorremediação', 'Micro-organismos e solo'],
  ] as const)('registra e abre as duas etapas de %s', (id, chapter, first, action, second) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${first}`, 'i') })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: action }));
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${second}`, 'i') })).toBeInTheDocument();
  });
});


describe('atlas de Genética e Evolução do lote 9', () => {
  it.each([
    ['summary-biologia-mutacoes-cromossomicas-e-gametogenese', nondisjunctionBiology, 'Cromossomos na meiose', 'Comparar os gametas', 'Produtos da gametogênese'],
    ['summary-biologia-segunda-lei-de-mendel-e-interacao-genica', epistasisBiology, 'Pelagens dos labradores', 'Ver o gradiente', 'Amostras de pigmentação'],
    ['summary-biologia-mutacoes-genicas', geneMutationBiology, 'Sequência e hemácias', 'Ver o quadro de leitura', 'Agrupamento em códons'],
    ['summary-biologia-evolucao-biologica-construcao-historica', historicalEvolutionBiology, 'Mariposas claras e escuras', 'Ver a seleção', 'Contraste com a casca'],
    ['summary-biologia-mecanismos-da-evolucao-biologica', evolutionaryMechanismsBiology, 'Grupos de peixes', 'Ver o isolamento', 'Trechos de água separados'],
  ] as const)('registra e abre as duas etapas de %s', (id, chapter, first, action, second) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${first}`, 'i') })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: action }));
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${second}`, 'i') })).toBeInTheDocument();
  });
});

describe('atlas de Biomas, Sistemática e Invertebrados I do lote 10', () => {
  it.each([
    ['summary-biologia-biomas-brasileiros', brazilianBiomesBiology, 'Florestas e semiárido', 'Ver fogo, cheia e campo', 'Cerrado, Pantanal e Pampa'],
    ['summary-biologia-classificacao-biologica-nomenclatura-cientifica-e-nocoes-de-sistematica-filogenetica', phylogeneticSystematicsBiology, 'Lagarto e ave', 'Ver os tetrápodes', 'Os três tetrápodes'],
    ['summary-biologia-poriferos-e-cnidarios', poriferaCnidariaBiology, 'Esponja em corte', 'Ver pólipo e medusa', 'Pólipo e medusa'],
    ['summary-biologia-moluscos', molluscaBiology, 'Caramujo e mexilhão', 'Ver a propulsão a jato', 'Lula em corte'],
    ['summary-biologia-anelideos', annelidaBiology, 'Corte longitudinal', 'Ver o celoma', 'Corte transversal'],
    ['summary-biologia-artropodes-insetos-crustaceos-e-miriapodes', arthropodsBiology, 'Gafanhoto, lagostim e lacraia', 'Ver a metamorfose', 'Lagarta, pupa e borboleta'],
  ] as const)('registra e abre as duas etapas de %s', (id, chapter, first, action, second) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${first}`, 'i') })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: action }));
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${second}`, 'i') })).toBeInTheDocument();
  });
});

describe('atlas de Aracnídeos, Equinodermos, Peixes e Tetrápodes do lote 11', () => {
  it.each([
    ['summary-biologia-artropodes-aracnideos', arachnidsBiology, 'Aranha vista de cima', 'Ver a respiração', 'Filotraqueia e fiandeiras'],
    ['summary-biologia-equinodermos', echinodermsBiology, 'Canais radiais', 'Ver a simetria', 'Estrela e larva'],
    ['summary-biologia-introducao-aos-cordados-e-os-peixes', chordatesFishBiology, 'Anfioxo em corte', 'Ver as brânquias', 'Brânquias e coração'],
    ['summary-biologia-cordados-tetrapodes', tetrapodsBiology, 'Ovo em corte', 'Ver os corações', 'Corações comparados'],
  ] as const)('registra e abre as duas etapas de %s', (id, chapter, first, action, second) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${first}`, 'i') })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: action }));
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${second}`, 'i') })).toBeInTheDocument();
  });
});

describe('atlas de Procariotos, Fungos, Algas e Ciclos de vida do lote 12', () => {
  it.each([
    ['summary-biologia-procariotos', prokaryotesBiology, 'Bactéria em corte', 'Ver a bipartição', 'Células-filhas'],
    ['summary-biologia-fungos', fungiBiology, 'Cogumelo e esporos', 'Ver o micélio', 'Micélio e raiz'],
    ['summary-biologia-algas', algaeBiology, 'Diatomáceas e dinoflagelados', 'Ver a alga parda', 'Alga parda'],
    ['summary-biologia-ciclos-de-vida', lifeCyclesBiology, 'Fronde com soros', 'Ver o protalo', 'Protalo e jovem esporófito'],
  ] as const)('registra e abre as duas etapas de %s', (id, chapter, first, action, second) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${first}`, 'i') })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: action }));
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${second}`, 'i') })).toBeInTheDocument();
  });
});

describe('atlas de Botânica do lote 13', () => {
  it.each([
    ['summary-biologia-plantas-terrestres-i-briofitas-e-pteridofitas', bryophytesPteridophytesBiology, 'Musgo e cápsula', 'Ver a samambaia', 'Samambaia e protalo'],
    ['summary-biologia-plantas-terrestres-ii-gimnospermas-e-angiospermas', seedPlantsBiology, 'Pinha e sementes', 'Ver a flor', 'Flor e fruto'],
    ['summary-biologia-histologia-e-morfologia-vegetal', plantHistologyBiology, 'Ápice do caule e da raiz', 'Ver o caule em corte', 'Caule em corte'],
    ['summary-biologia-morfofisiologia-vegetal-caules-e-folhas', stemsLeavesBiology, 'Folha em corte', 'Ver os estômatos', 'Estômato aberto e fechado'],
    ['summary-biologia-traqueofitas-transpiracao-e-reposicao-rapida-de-agua', transpirationBiology, 'Vasos e folha', 'Ver a raiz', 'Raiz em corte'],
    ['summary-biologia-fisiologia-vegetal-transporte-no-floema', phloemBiology, 'Folha-fonte', 'Ver o dreno', 'Caule anelado e raiz'],
    ['summary-biologia-fisiologia-vegetal-hormonios-vegetais', plantHormonesBiology, 'Plântula curvada', 'Ver o amadurecimento', 'Frutos e estômato'],
  ] as const)('registra e abre as duas etapas de %s', (id, chapter, first, action, second) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${first}`, 'i') })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: action }));
    expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${second}`, 'i') })).toBeInTheDocument();
  });
});
