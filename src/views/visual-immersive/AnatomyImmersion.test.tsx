import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnatomyImmersion, type AnatomyChapter } from './AnatomyImmersion';
import { annelidaBiology, arachnidsBiology, arthropodsBiology, echinodermsBiology, molluscaBiology, poriferaCnidariaBiology } from './animalAtlasChapters';
import { airPollutionBiology, biomagnificationBiology, brazilianBiomesBiology, carbonCycleBiology, climateBioremediationBiology, ecologicalSuccessionBiology, ecologyLevelsBiology, eutrophicationBiology, evolutionaryMechanismsBiology, historicalEvolutionBiology, invasiveControlBiology, nitrogenCycleBiology, photosynthesisBiology, phylogeneticSystematicsBiology, populationDynamicsBiology, waterCyclePollutionBiology } from './ecoAtlasChapters';
import { algaeBiology, bryophytesPteridophytesBiology, fungiBiology, lifeCyclesBiology, plantHormonesBiology, seedPlantsBiology } from './greenAtlasChapters';
import { chordatesFishBiology, tetrapodsBiology } from './vertebrateAtlasChapters';
import { aboBloodGroupsBiology, epistasisBiology, geneMutationBiology, geneticLinkageBiology, mendelFirstLawBiology, mendelSecondLawBiology, nondisjunctionBiology, nucleicAcidsBiology, sexLinkedBiology } from './heredityAtlasChapters';
import { embryologyBiology, protozoaDiseasesBiology, virusBiology } from './microAtlasChapters';
import { phloemBiology, plantHistologyBiology } from './tissueAtlasChapters';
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

  it('mostra blastocele, folhetos e tubo neural em Embriologia Animal', () => {
    expect(immersiveSceneFor('summary-biologia-embriologia-animal')).not.toBeNull();
    expect(hasAnatomyImmersion('summary-biologia-embriologia-animal')).toBe(false);
    render(<AnatomyImmersion chapter={embryologyBiology} />);
    expect(screen.getByText('Cavidade cheia de líquido')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar blastocele/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver gastrulação' }));
    expect(screen.getByText('3 folhetos')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar blastóporo/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver o tubo neural' }));
    expect(screen.getByRole('button', { name: /Inspecionar tubo neural/i })).toBeInTheDocument();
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
    expect(screen.getByRole('button', { name: /Inspecionar pólen levado à outra flor/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver geração F2' }));
    expect(screen.getByText('3 : 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar fenótipo recessivo/i })).toBeInTheDocument();
  });

  it('mostra codominância na membrana e aglutinação no Sistema ABO', () => {
    expect(immersiveSceneFor('summary-biologia-alelos-multiplos-e-heranca-dos-grupos-sanguineos')).not.toBeNull();
    render(<AnatomyImmersion chapter={aboBloodGroupsBiology} />);
    expect(screen.getByText('Iᴬ · Iᴮ · i')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar hemácia ab/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver aglutinação' }));
    expect(screen.getByText('Antígeno + Ig')).toBeInTheDocument();
  });

  it('mostra segregação independente e proporção 9:3:3:1 na Segunda Lei de Mendel', () => {
    expect(immersiveSceneFor('summary-biologia-segunda-lei-de-mendel')).not.toBeNull();
    render(<AnatomyImmersion chapter={mendelSecondLawBiology} />);
    expect(screen.getByText('1 : 1 : 1 : 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar par independente/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver proporção 9:3:3:1' }));
    expect(screen.getByText('9 : 3 : 3 : 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar verde e rugosa/i })).toBeInTheDocument();
  });

  it('distingue hemizigose no par XY e transmissão ligada ao X em Herança Sexual', () => {
    expect(immersiveSceneFor('summary-biologia-heranca-sexual')).not.toBeNull();
    render(<AnatomyImmersion chapter={sexLinkedBiology} />);
    expect(screen.getByText('XY')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar região exclusiva do x/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver transmissão' }));
    expect(screen.getByText('1 em 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar filho afetado/i })).toBeInTheDocument();
  });

  it('compara ligação sem permuta e crossing-over no quiasma em Ligação Gênica', () => {
    expect(immersiveSceneFor('summary-biologia-ligacao-genica')).not.toBeNull();
    render(<AnatomyImmersion chapter={geneticLinkageBiology} />);
    expect(screen.getByText('50% · 50%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar genes próximos/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver crossing-over' }));
    expect(screen.getByText('Até 50%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar cromátides recombinantes/i })).toBeInTheDocument();
  });

  it('distingue malária nas hemácias e Trypanosoma cruzi em Protozoários e Protozooses', () => {
    expect(immersiveSceneFor('summary-biologia-protozoarios-e-protozooses')).not.toBeNull();
    render(<AnatomyImmersion chapter={protozoaDiseasesBiology} />);
    expect(screen.getByText('Plasmodium')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar hemácia rompida/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver Doença de Chagas' }));
    expect(screen.getByText('T. cruzi')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar ninho de amastigotas/i })).toBeInTheDocument();
  });

  it('separa adsorção por gp120 e transcrição reversa em Vírus', () => {
    expect(immersiveSceneFor('summary-biologia-virus')).not.toBeNull();
    render(<AnatomyImmersion chapter={virusBiology} />);
    expect(screen.getByText('Acelular')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar espícula/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver transcriptase reversa' }));
    expect(screen.getByText('RNA → DNA')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspecionar transcriptase reversa/i })).toBeInTheDocument();
  });
});

describe('capítulos do atlas de Biologia', () => {
  // Rótulo de cada etapa intercalado com o botão que leva à seguinte.
  it.each([
    ['summary-biologia-mutacoes-cromossomicas-e-gametogenese', nondisjunctionBiology, ['Par que ficou junto', 'Comparar os gametas', 'Gameta feminino']],
    ['summary-biologia-segunda-lei-de-mendel-e-interacao-genica', epistasisBiology, ['Grãos de pigmento', 'Ver a soma de genes', 'Melanina nas células']],
    ['summary-biologia-mutacoes-genicas', geneMutationBiology, ['Par novo', 'Ver o efeito na hemácia', 'Fibras de hemoglobina S']],
    ['summary-biologia-histologia-e-morfologia-vegetal', plantHistologyBiology, ['Meristema apical', 'Ver o tronco em corte', 'Câmbio vascular']],
    ['summary-biologia-fisiologia-vegetal-transporte-no-floema', phloemBiology, ['Tubo crivado', 'Ver o anel de Malpighi', 'Inchaço acima do anel']],
    ['summary-biologia-poriferos-e-cnidarios', poriferaCnidariaBiology, ['Coanócitos', 'Ver pólipo e medusa', 'Cavidade gastrovascular']],
    ['summary-biologia-moluscos', molluscaBiology, ['Manto', 'Ver o mexilhão', 'Brânquias', 'Ver a lula', 'Sifão']],
    ['summary-biologia-anelideos', annelidaBiology, ['Segmentos separados', 'Ver o corte transversal', 'Celoma']],
    ['summary-biologia-artropodes-insetos-crustaceos-e-miriapodes', arthropodsBiology, ['Tórax', 'Ver crustáceo e lacraia', 'Cefalotórax', 'Ver a metamorfose', 'Pupa']],
    ['summary-biologia-artropodes-aracnideos', arachnidsBiology, ['Quelíceras', 'Ver a respiração', 'Lâminas']],
    ['summary-biologia-equinodermos', echinodermsBiology, ['Canal circular', 'Ver o pé por dentro', 'Ventosa presa', 'Ver a larva', 'Larva bilateral']],
    ['summary-biologia-introducao-aos-cordados-e-os-peixes', chordatesFishBiology, ['Notocorda', 'Ver o peixe', 'Coração']],
    ['summary-biologia-cordados-tetrapodes', tetrapodsBiology, ['Âmnio', 'Ver os corações', 'Ventrículo com mistura']],
    ['summary-biologia-fungos', fungiBiology, ['Micélio', 'Ver os esporos', 'Basídio', 'Ver a micorriza', 'Hifas na raiz']],
    ['summary-biologia-algas', algaeBiology, ['Diatomácea', 'Ver a alga parda', 'Flutuadores']],
    ['summary-biologia-ciclos-de-vida', lifeCyclesBiology, ['Esporângio', 'Ver o protalo', 'Arquegônios']],
    ['summary-biologia-plantas-terrestres-i-briofitas-e-pteridofitas', bryophytesPteridophytesBiology, ['Cápsula aberta', 'Ver a samambaia', 'Vasos']],
    ['summary-biologia-plantas-terrestres-ii-gimnospermas-e-angiospermas', seedPlantsBiology, ['Semente', 'Ver a flor', 'Óvulo', 'Ver o fruto', 'Semente']],
    ['summary-biologia-fisiologia-vegetal-hormonios-vegetais', plantHormonesBiology, ['Lado sombreado', 'Ver o etileno', 'Etileno', 'Ver o ácido abscísico', 'Estômato fechado']],
    ['summary-biologia-bioenergetica-fotossintese-e-quimiossintese', photosynthesisBiology, ['Granum', 'Ver a fase clara', 'Fotossistema II', 'Ver o ciclo de Calvin', 'Estroma']],
    ['bio-ecologia-ciclo-nitrogenio', nitrogenCycleBiology, ['Nódulos', 'Abrir um nódulo', 'Célula com bactérias', 'Ver o solo', 'Desnitrificantes']],
    ['bio-ecologia-ciclo-carbono', carbonCycleBiology, ['Copa', 'Ver a volta', 'Decompositores', 'Ver os fósseis', 'Petróleo']],
    ['bio-ecologia-eutrofizacao', eutrophicationBiology, ['Plantas submersas', 'Ver o lago com esgoto', 'Tapete de algas']],
    ['bio-ecologia-biomagnificacao', biomagnificationBiology, ['Gordura', 'Ver a cadeia', 'Predador de topo']],
    ['bio-ecologia-sucessao', ecologicalSuccessionBiology, ['Liquens', 'Ver a floresta', 'Dossel']],
    ['bio-ecologia-ciclo-hidrologico-poluicao-agua', waterCyclePollutionBiology, ['Lençol freático', 'Ver a encosta com asfalto', 'Enxurrada']],
    ['bio-ecologia-introducao', ecologyLevelsBiology, ['População', 'Ver quem come quem', 'Decompositores']],
    ['bio-ecologia-dinamica-populacoes', populationDynamicsBiology, ['População', 'Ver a raposa', 'Predador']],
    ['bio-ecologia-invasoras-controle-biologico', invasiveControlBiology, ['Cacto invasor', 'Ver o controle', 'Cochonilha']],
    ['bio-ecologia-poluicao-ar', airPollutionBiology, ['Ar quente', 'Ver a chuva ácida', 'Mata atingida']],
    ['bio-ecologia-aquecimento-global-pops-biorremediacao', climateBioremediationBiology, ['Gases de efeito estufa', 'Ver a limpeza do solo', 'Bactérias']],
    ['summary-biologia-evolucao-biologica-construcao-historica', historicalEvolutionBiology, ['Mariposa escura', 'Ver o tronco escuro', 'Mariposa clara']],
    ['summary-biologia-mecanismos-da-evolucao-biologica', evolutionaryMechanismsBiology, ['Sobreviventes', 'Ver a barreira', 'Barreira']],
    ['summary-biologia-biomas-brasileiros', brazilianBiomesBiology, ['Amazônia', 'Ver os biomas secos', 'Raiz profunda', 'Ver os campos', 'Pantanal']],
    ['summary-biologia-classificacao-biologica-nomenclatura-cientifica-e-nocoes-de-sistematica-filogenetica', phylogeneticSystematicsBiology, ['Nó: ancestral comum', 'Ver quem é parente', 'Nó do lagarto e da ave']],
  ] as [string, AnatomyChapter, string[]][])('percorre as etapas de %s', (id, chapter, path) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    path.forEach((name, step) => {
      if (step % 2) fireEvent.click(screen.getByRole('button', { name }));
      else expect(screen.getByRole('button', { name: new RegExp(`Inspecionar ${name}`, 'i') })).toBeInTheDocument();
    });
  });
});
