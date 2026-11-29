import { createElement, lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { WaveKey } from './waveChapters';
import type { CurrentAffairsSceneId } from './currentAffairsChapters';
import type { CellSceneId } from './cellChapters';

export interface ImmersiveSceneProps { onPractice?: () => void }

function waveScene(kind: WaveKey) {
  return lazy(async () => {
    const { default: WaveImmersion } = await import('./WaveImmersion');
    return { default: function ChapterWaveScene() { return createElement(WaveImmersion, { kind }); } };
  });
}

function currentAffairsScene(id: CurrentAffairsSceneId) {
  return lazy(async () => {
    const { default: CurrentAffairsImmersion } = await import('./CurrentAffairsImmersion');
    return { default: function ChapterCurrentAffairsScene() { return createElement(CurrentAffairsImmersion, { id }); } };
  });
}

const currentAffairsScenes = {
  'atu-desastres-socioclimaticos': currentAffairsScene('atu-desastres-socioclimaticos'),
  'atu-enso': currentAffairsScene('atu-enso'),
  'atu-desastres-antropicos': currentAffairsScene('atu-desastres-antropicos'),
  'atu-foz-amazonas': currentAffairsScene('atu-foz-amazonas'),
  'atu-petroleo-opep': currentAffairsScene('atu-petroleo-opep'),
  'atu-cop30-belem': currentAffairsScene('atu-cop30-belem'),
  'atu-povos-tradicionais': currentAffairsScene('atu-povos-tradicionais'),
  'atu-trabalho-america-latina': currentAffairsScene('atu-trabalho-america-latina'),
} satisfies Record<CurrentAffairsSceneId, ReturnType<typeof currentAffairsScene>>;
function cellScene(id: CellSceneId) {
  return lazy(async () => {
    const { default: CellImmersion } = await import('./CellImmersion');
    return { default: function ChapterCellScene() { return createElement(CellImmersion, { id }); } };
  });
}

const cellScenes = {
  'summary-biologia-origem-da-vida-e-as-primeiras-celulas': cellScene('summary-biologia-origem-da-vida-e-as-primeiras-celulas'),
  'summary-biologia-composicao-quimica-celular-compostos-inorganicos': cellScene('summary-biologia-composicao-quimica-celular-compostos-inorganicos'),
  'summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios': cellScene('summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios'),
  'summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural': cellScene('summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural'),
  'summary-biologia-citoplasma-estrutura-e-componentes-i': cellScene('summary-biologia-citoplasma-estrutura-e-componentes-i'),
  'summary-biologia-citoplasma-estrutura-e-componentes-ii': cellScene('summary-biologia-citoplasma-estrutura-e-componentes-ii'),
  'summary-biologia-nucleo-celular': cellScene('summary-biologia-nucleo-celular'),
  'summary-biologia-proteinas-enzimas': cellScene('summary-biologia-proteinas-enzimas'),
  'summary-biologia-bioenergetica-fermentacao-e-respiracao': cellScene('summary-biologia-bioenergetica-fermentacao-e-respiracao'),
  'summary-biologia-bioenergetica-fotossintese-e-quimiossintese': cellScene('summary-biologia-bioenergetica-fotossintese-e-quimiossintese'),
} satisfies Record<CellSceneId, ReturnType<typeof cellScene>>;
/** Cenas autorais em canvas, carregadas sob demanda pelo ID exato do capítulo. */
export const IMMERSIVE_SCENES: Record<string, LazyExoticComponent<ComponentType<ImmersiveSceneProps>>> = {
  'summary-biologia-biotecnologia': lazy(() => import('./PcrImmersion')),
  // Segunda cena, para testar a linguagem fora da Biologia. Aqui a cena é o
  // capítulo inteiro: fluxo, sentido da corrente e o caso do ímã parado.
  'summary-fisica-inducao-eletromagnetica-lei-de-lenz': lazy(() => import('./LenzImmersion')),
  // A geometria molecular segue a referência da PCR em Canvas 2D, com
  // repulsão entre nuvens, pares livres e comparação de polaridade.
  'summary-quimica-geometria-molecular': lazy(() => import('./MoleculeImmersion')),
  'summary-biologia-membranas-celulares': lazy(() => import('./MembraneImmersion')),
  'summary-fisica-ondulatoria-som-e-suas-propriedades': waveScene('som'),
  'summary-fisica-reflexao-eco-reverberacao-e-refracao-de-ondas': waveScene('eco'),
  'summary-fisica-fenomenos-ondulatorios-analise-de-refracao-e-reflexao-em-cordas': waveScene('pulsos'),
  'summary-fisica-fenomenos-ondulatorios-difracao-polarizacao-e-ressonancia': waveScene('difracao'),
  'summary-fisica-interferencia-de-ondas-analise-quantitativa-aplicacoes-e-batimento': waveScene('interferencia'),
  'summary-fisica-ondas-estacionarias-em-cordas': waveScene('corda'),
  'summary-fisica-ondas-estacionarias-em-tubos': waveScene('tubo'),
  'summary-fisica-efeito-doppler-descricao-e-estudo-quantitativo': waveScene('doppler'),
  ...currentAffairsScenes,
  ...cellScenes,
};

export const immersiveSceneFor = (chapterId: string) => IMMERSIVE_SCENES[chapterId] ?? null;
