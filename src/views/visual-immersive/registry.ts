import { NARRATIVAS } from '../visual-narrativa/registro';
import { OPTICS_LAB_CHAPTERS, type OpticsLabKey } from '../visual-optics/opticsLabChapters';
import { createElement, lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { AnatomyChapter } from './AnatomyImmersion';
import type { WaveKey } from './waveChapters';
import type { CurrentAffairsSceneId } from './currentAffairsChapters';
import type { CellSceneId } from './cellChapters';
import type { MotionSceneId } from './motionChapters';
import type { ARITHMETIC_CHAPTERS, ArithmeticKey } from './arithmeticChapters';
import type { OrganicReactionKey } from './organicReactionModels';
import type { OrganicFullKey } from './ChemistryOrganicImmersion';
import type { ChemistryQ14Key } from './ChemistryGeneralQ14Immersion';
import type { ChemistryQ2Key } from './ChemistryQ2Immersion';
import type { ChemistryQ5Key } from './chemistryQ5Chapters';
import type { PhysicsF5Key } from './PhysicsF5Immersion';
import type { MathKey } from './MathImmersion';
import type { DynamicsChapterKey } from './dynamicsChapters';
import type { DynamicsExtKey } from './dynamicsExtChapters';
import type { FluidsKey } from './fluidsChapters';
import type { MechanicsF2Key } from './PhysicsMechanicsF2Immersion';
import type { PhysicsF36Key } from './PhysicsThermoQuantumImmersion';
import type { PhysicsF4Key } from './PhysicsElectricityImmersion';

export interface ImmersiveSceneProps { onPractice?: () => void }

function organicReactionScene(kind: OrganicReactionKey) {
  return lazy(async () => {
    const { default: ChemistryReactionImmersion } = await import('./ChemistryReactionImmersion');
    return { default: function ChapterOrganicReactionScene() { return createElement(ChemistryReactionImmersion, { kind }); } };
  });
}

function organicFullScene(kind: OrganicFullKey) {
  return lazy(async () => {
    const { default: ChemistryOrganicImmersion } = await import('./ChemistryOrganicImmersion');
    return { default: function ChapterOrganicFullScene() { return createElement(ChemistryOrganicImmersion, { kind }); } };
  });
}

function chemistryQ14Scene(kind: ChemistryQ14Key) {
  return lazy(async () => {
    const { default: ChemistryGeneralQ14Immersion } = await import('./ChemistryGeneralQ14Immersion');
    return { default: function ChapterChemistryQ14Scene() { return createElement(ChemistryGeneralQ14Immersion, { kind }); } };
  });
}

function chemistryQ2Scene(kind: ChemistryQ2Key) {
  return lazy(async () => {
    const { default: ChemistryQ2Immersion } = await import('./ChemistryQ2Immersion');
    return { default: function ChapterChemistryQ2Scene() { return createElement(ChemistryQ2Immersion, { kind }); } };
  });
}

function chemistryQ5Scene(kind: ChemistryQ5Key) {
  return lazy(async () => {
    const { default: ChemistryQ5Immersion } = await import('./ChemistryQ5Immersion');
    return { default: function ChapterChemistryQ5Scene() { return createElement(ChemistryQ5Immersion, { kind }); } };
  });
}

function opticsLabScene(kind: OpticsLabKey) {
  return lazy(async () => {
    const { default: OpticsLab } = await import('../visual-optics/OpticsLab');
    return { default: function ChapterOpticsLab() { return createElement(OpticsLab, { kind }); } };
  });
}

function physicsF5Scene(kind: PhysicsF5Key) {
  return lazy(async () => {
    const { default: PhysicsF5Immersion } = await import('./PhysicsF5Immersion');
    return { default: function ChapterPhysicsF5Scene() { return createElement(PhysicsF5Immersion, { kind }); } };
  });
}

function mathScene(kind: MathKey) {
  return lazy(async () => {
    const { default: MathImmersion } = await import('./MathImmersion');
    return { default: function ChapterMathScene() { return createElement(MathImmersion, { kind }); } };
  });
}

function dynamicsScene(kind: DynamicsChapterKey) {
  return lazy(async () => {
    const { default: PhysicsDynamicsImmersion } = await import('./PhysicsDynamicsImmersion');
    return { default: function ChapterDynamicsScene() { return createElement(PhysicsDynamicsImmersion, { kind }); } };
  });
}

function dynamicsExtScene(kind: DynamicsExtKey) {
  return lazy(async () => {
    const { default: PhysicsDynamicsExtImmersion } = await import('./PhysicsDynamicsExtImmersion');
    return { default: function ChapterDynamicsExtScene() { return createElement(PhysicsDynamicsExtImmersion, { kind }); } };
  });
}

function fluidsScene(kind: FluidsKey) {
  return lazy(async () => {
    const { default: PhysicsFluidsImmersion } = await import('./PhysicsFluidsImmersion');
    return { default: function ChapterFluidsScene() { return createElement(PhysicsFluidsImmersion, { kind }); } };
  });
}

function mechanicsF2Scene(kind: MechanicsF2Key) {
  return lazy(async () => {
    const { default: PhysicsMechanicsF2Immersion } = await import('./PhysicsMechanicsF2Immersion');
    return { default: function ChapterMechanicsF2Scene() { return createElement(PhysicsMechanicsF2Immersion, { kind }); } };
  });
}

function thermoQuantumScene(kind: PhysicsF36Key) {
  return lazy(async () => {
    const { default: PhysicsThermoQuantumImmersion } = await import('./PhysicsThermoQuantumImmersion');
    return { default: function ChapterThermoQuantumScene() { return createElement(PhysicsThermoQuantumImmersion, { kind }); } };
  });
}

function electricityF4Scene(kind: PhysicsF4Key) {
  return lazy(async () => {
    const { default: PhysicsElectricityImmersion } = await import('./PhysicsElectricityImmersion');
    return { default: function ChapterElectricityF4Scene() { return createElement(PhysicsElectricityImmersion, { kind }); } };
  });
}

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

function motionScene(id: MotionSceneId) {
  return lazy(async () => {
    const { default: MotionImmersion } = await import('./MotionImmersion');
    return { default: function ChapterMotionScene() { return createElement(MotionImmersion, { id }); } };
  });
}

const motionScenes = {
  'summary-fisica-cinematica-escalar-conceitos-fundamentais': motionScene('summary-fisica-cinematica-escalar-conceitos-fundamentais'),
  'summary-fisica-movimento-uniforme': motionScene('summary-fisica-movimento-uniforme'),
  'summary-fisica-movimento-uniformemente-variado': motionScene('summary-fisica-movimento-uniformemente-variado'),
  'summary-fisica-o-movimento-circular': motionScene('summary-fisica-o-movimento-circular'),
  'summary-fisica-grandezas-fisicas-e-operacoes-com-vetores': motionScene('summary-fisica-grandezas-fisicas-e-operacoes-com-vetores'),
  'summary-fisica-velocidade-vetorial': motionScene('summary-fisica-velocidade-vetorial'),
  'summary-fisica-composicao-de-movimentos': motionScene('summary-fisica-composicao-de-movimentos'),
  'summary-fisica-aceleracao-vetorial': motionScene('summary-fisica-aceleracao-vetorial'),
} satisfies Record<MotionSceneId, ReturnType<typeof motionScene>>;

function arithmeticScene(kind: ArithmeticKey) {
  return lazy(async () => {
    const { default: ArithmeticImmersion } = await import('./ArithmeticImmersion');
    return { default: function ChapterArithmeticScene() { return createElement(ArithmeticImmersion, { kind }); } };
  });
}

const arithmeticScenes = {
  'summary-matematica-o-sistema-de-numeracao-decimal': arithmeticScene('decimal'),
  'summary-matematica-introducao-a-teoria-dos-numeros-inteiros': arithmeticScene('inteiros'),
  'summary-matematica-razao-e-proporcao': arithmeticScene('razao'),
  'summary-matematica-porcentagem': arithmeticScene('porcentagem'),
  'summary-matematica-potencias-e-radicais': arithmeticScene('potencias'),
  'summary-matematica-introducao-as-sequencias': arithmeticScene('primeirosTermos'),
  'summary-matematica-sequencias': arithmeticScene('recorrencia'),
  'summary-matematica-progressao-aritmetica': arithmeticScene('pa'),
  'summary-matematica-progressao-geometrica': arithmeticScene('pg'),
  'summary-matematica-tabelas-e-matrizes': arithmeticScene('matrizes'),
  'summary-matematica-sistemas-de-equacoes': arithmeticScene('sistemas'),
} satisfies Record<keyof typeof ARITHMETIC_CHAPTERS, ReturnType<typeof arithmeticScene>>;

const mathScenes = {
  'summary-matematica-trigonometria-no-triangulo-retangulo': mathScene('trianguloRetangulo'),
  'summary-matematica-relacoes-trigonometricas-em-poligonos': mathScene('poligonos'),
  'summary-matematica-a-trigonometria-dos-numeros-reais': mathScene('numerosReais'),
  'summary-matematica-outras-razoes-trigonometricas': mathScene('outrasRazoes'),
  'summary-matematica-a-relacao-fundamental-da-trigonometria': mathScene('relacaoFundamental'),
  'summary-matematica-transformacoes-trigonometricas': mathScene('transformacoes'),
  'summary-matematica-funcoes-trigonometricas': mathScene('funcoesTrig'),
  'summary-matematica-o-universo-tridimensional': mathScene('universo'),
  'summary-matematica-cubos-e-paralelepipedos': mathScene('paralelepipedo'),
  'summary-matematica-prismas': mathScene('prismas'),
  'summary-matematica-piramides': mathScene('piramides'),
  'summary-matematica-solidos-de-revolucao': mathScene('revolucao'),
  'summary-matematica-razoes-entre-volumes-de-solidos': mathScene('razoesVolumes'),
  'summary-matematica-introducao-a-geometria-analitica': mathScene('introAnalitica'),
  'summary-matematica-lugar-geometrico-e-equacao-da-circunferencia': mathScene('circunferencia'),
  'summary-matematica-estudo-analitico-da-reta': mathScene('reta'),
  'summary-matematica-posicoes-relativas-entre-duas-retas': mathScene('duasRetas'),
  'summary-matematica-distancia-entre-um-ponto-e-uma-reta': mathScene('distanciaPR'),
  'summary-matematica-posicoes-relativas-entre-uma-reta-e-uma-circunferencia': mathScene('retaCirc'),
  'summary-matematica-introducao-ao-estudo-analitico-das-conicas': mathScene('conicas'),
  'summary-matematica-representacao-geometrica-de-inequacoes': mathScene('inequacoes'),
  'summary-matematica-introducao-a-geometria-plana': mathScene('introPlana'),
  'summary-matematica-angulos-em-triangulos': mathScene('angTriangulos'),
  'summary-matematica-angulos-em-poligonos': mathScene('angPoligonos'),
  'summary-matematica-angulos-e-circunferencias': mathScene('angCircunferencia'),
  'summary-matematica-a-geometria-metrica-plana': mathScene('metricaPlana'),
  'summary-matematica-triangulo-retangulo': mathScene('relacoesMetricas'),
  'summary-matematica-o-ponto-medio-e-o-baricentro-de-um-triangulo': mathScene('baricentro'),
  'summary-matematica-a-geometria-da-proporcionalidade': mathScene('proporcionalidade'),
  'summary-matematica-semelhanca-de-triangulos': mathScene('semelhanca'),
  'summary-matematica-razoes-entre-areas-de-figuras-planas': mathScene('razoesAreas'),
  'summary-matematica-area-do-circulo-e-de-suas-partes': mathScene('areaCirculo'),
  'summary-matematica-areas-de-figuras-planas': mathScene('areasFiguras'),
  'summary-matematica-areas-de-poligonos': mathScene('areasPoligonos'),
  'summary-matematica-identificacao-de-simetrias-i': mathScene('simetriasI'),
  'summary-matematica-identificacao-de-simetrias-ii': mathScene('simetriasII'),
  'summary-matematica-simetrias-e-congruencias': mathScene('congruencias'),
  'summary-matematica-igualdades': mathScene('igualdades'),
  'summary-matematica-desigualdades': mathScene('desigualdades'),
  'summary-matematica-equacoes-do-2-grau': mathScene('segundoGrau'),
  'summary-matematica-tecnicas-algebricas': mathScene('tecnicasAlgebricas'),
  'summary-matematica-modelagem-algebrica-de-problemas-i': mathScene('modelagemLinear'),
  'summary-matematica-modelagem-algebrica-de-problemas-ii': mathScene('modelagemQuadratica'),
  'summary-matematica-introducao-as-funcoes': mathScene('fnIntro'),
  'summary-matematica-funcao-constante-e-funcao-afim': mathScene('fnAfim'),
  'summary-matematica-funcao-quadratica': mathScene('fnQuadratica'),
  'summary-matematica-estudo-do-sinal-de-funcoes': mathScene('fnSinal'),
  'summary-matematica-funcoes-bijetoras': mathScene('fnBijetora'),
  'summary-matematica-composicao-de-funcoes': mathScene('fnComposicao'),
  'summary-matematica-inversao-de-funcoes': mathScene('fnInversa'),
  'summary-matematica-transformacoes-em-graficos-de-funcoes': mathScene('fnTransformacoes'),
  'summary-matematica-introducao-ao-modelo-exponencial': mathScene('expModelo'),
  'summary-matematica-introducao-aos-logaritmos': mathScene('logIntro'),
  'summary-matematica-equacoes-e-funcoes-logaritmicas': mathScene('logFuncoes'),
  'summary-matematica-modelagem-exponencial-de-problemas': mathScene('expModelagem'),
  'summary-matematica-modulo-de-um-numero-real': mathScene('moduloReal'),
  'summary-matematica-numeros-complexos': mathScene('cxIntro'),
  'summary-matematica-a-geometria-dos-numeros-complexos': mathScene('cxGeometria'),
  'summary-matematica-polinomios': mathScene('polinomios'),
  'summary-matematica-equacoes-polinomiais': mathScene('polEquacoes'),
  'summary-matematica-introducao-as-tecnicas-de-contagem': mathScene('ctIntro'),
  'summary-matematica-o-problema-da-fila': mathScene('ctFila'),
  'summary-matematica-o-problema-do-grupo': mathScene('ctGrupo'),
  'summary-matematica-tecnicas-de-contagem': mathScene('ctTecnicas'),
  'mat-probabilidade-contagem': mathScene('pbIntro'),
  'summary-matematica-eventos-disjuntos-e-eventos-independentes': mathScene('pbEventos'),
  'summary-matematica-operacoes-com-probabilidades': mathScene('pbOperacoes'),
  'summary-matematica-estatistica-descritiva': mathScene('esDescritiva'),
  'summary-matematica-medias': mathScene('esMedias'),
  'summary-matematica-multiplicacao-de-matrizes': mathScene('mxProduto'),
  'summary-matematica-determinantes': mathScene('mxDet'),
  'summary-matematica-discussao-de-sistemas-lineares': mathScene('mxSistemas'),
};

function anatomyScene(load: () => Promise<AnatomyChapter>) {
  return lazy(async () => {
    const [{ AnatomyImmersion }, chapter] = await Promise.all([import('./AnatomyImmersion'), load()]);
    return { default: function ChapterAnatomyScene() { return createElement(AnatomyImmersion, { chapter }); } };
  });
}

const anatomyScenes = {
  'summary-biologia-fisiologia-da-respiracao': anatomyScene(() => import('./respiratoryAnatomy').then(m => m.respiratoryAnatomy)),
  'summary-biologia-fisiologia-da-digestao': anatomyScene(() => import('./visceralAnatomy').then(m => m.digestiveAnatomy)),
  'summary-biologia-fisiologia-da-excrecao': anatomyScene(() => import('./visceralAnatomy').then(m => m.urinaryAnatomy)),
  'summary-biologia-fisiologia-da-sustentacao-e-da-locomocao': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.movementAnatomy)),
  'summary-biologia-fisiologia-da-coordenacao-nervosa-i': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.neuralAnatomy)),
  'summary-biologia-coordenacao-nervosa-ii': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.reflexAnatomy)),
  'summary-biologia-coordenacao-endocrina-i': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.endocrineAxisAnatomy)),
  'summary-biologia-coordenacao-endocrina-ii': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.bloodSugarAnatomy)),
  'summary-biologia-reproducao-humana-e-metodos-contraceptivos': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.reproductionAnatomy)),
  'summary-biologia-sangue-e-imunologia': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.immuneAnatomy)),
  'summary-biologia-sistemas-sensoriais-visao-e-audicao': anatomyScene(() => import('./coordinatedAnatomy').then(m => m.sensoryAnatomy)),
};

const biologyAtlasScenes = {
  'summary-biologia-artropodes-aracnideos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.arachnidsBiology)),
  'summary-biologia-equinodermos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.echinodermsBiology)),
  'summary-biologia-introducao-aos-cordados-e-os-peixes': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.chordatesFishBiology)),
  'summary-biologia-cordados-tetrapodes': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.tetrapodsBiology)),
  'summary-biologia-procariotos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.prokaryotesBiology)),
  'summary-biologia-fungos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.fungiBiology)),
  'summary-biologia-algas': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.algaeBiology)),
  'summary-biologia-ciclos-de-vida': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.lifeCyclesBiology)),
  'summary-biologia-plantas-terrestres-i-briofitas-e-pteridofitas': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.bryophytesPteridophytesBiology)),
  'summary-biologia-plantas-terrestres-ii-gimnospermas-e-angiospermas': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.seedPlantsBiology)),
  'summary-biologia-histologia-e-morfologia-vegetal': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.plantHistologyBiology)),
  'summary-biologia-morfofisiologia-vegetal-caules-e-folhas': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.stemsLeavesBiology)),
  'summary-biologia-traqueofitas-transpiracao-e-reposicao-rapida-de-agua': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.transpirationBiology)),
  'summary-biologia-fisiologia-vegetal-transporte-no-floema': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.phloemBiology)),
  'summary-biologia-fisiologia-vegetal-hormonios-vegetais': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.plantHormonesBiology)),
  'summary-biologia-biomas-brasileiros': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.brazilianBiomesBiology)),
  'summary-biologia-classificacao-biologica-nomenclatura-cientifica-e-nocoes-de-sistematica-filogenetica': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.phylogeneticSystematicsBiology)),
  'summary-biologia-poriferos-e-cnidarios': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.poriferaCnidariaBiology)),
  'summary-biologia-moluscos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.molluscaBiology)),
  'summary-biologia-anelideos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.annelidaBiology)),
  'summary-biologia-artropodes-insetos-crustaceos-e-miriapodes': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.arthropodsBiology)),
  'summary-biologia-mutacoes-cromossomicas-e-gametogenese': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.nondisjunctionBiology)),
  'summary-biologia-segunda-lei-de-mendel-e-interacao-genica': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.epistasisBiology)),
  'summary-biologia-mutacoes-genicas': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.geneMutationBiology)),
  'summary-biologia-evolucao-biologica-construcao-historica': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.historicalEvolutionBiology)),
  'summary-biologia-mecanismos-da-evolucao-biologica': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.evolutionaryMechanismsBiology)),
  'bio-ecologia-dinamica-populacoes': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.populationDynamicsBiology)),
  'bio-ecologia-invasoras-controle-biologico': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.invasiveControlBiology)),
  'bio-ecologia-poluicao-ar': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.airPollutionBiology)),
  'bio-ecologia-aquecimento-global-pops-biorremediacao': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.climateBioremediationBiology)),
  'bio-ecologia-introducao': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.ecologyLevelsBiology)),
  'summary-biologia-divisao-celular': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.cellDivisionBiology)),
  'summary-biologia-embriologia-animal': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.embryologyBiology)),
  'summary-biologia-acidos-nucleicos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.nucleicAcidsBiology)),
  'summary-biologia-introducao-a-genetica': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.mendelFirstLawBiology)),
  'bio-ecologia-ciclo-nitrogenio': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.nitrogenCycleBiology)),
  'summary-biologia-bioenergetica-fotossintese-e-quimiossintese': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.photosynthesisBiology)),
  'summary-biologia-alelos-multiplos-e-heranca-dos-grupos-sanguineos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.aboBloodGroupsBiology)),
  'bio-ecologia-ciclo-carbono': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.carbonCycleBiology)),
  'bio-ecologia-eutrofizacao': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.eutrophicationBiology)),
  'summary-biologia-segunda-lei-de-mendel': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.mendelSecondLawBiology)),
  'summary-biologia-heranca-sexual': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.sexLinkedBiology)),
  'summary-biologia-ligacao-genica': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.geneticLinkageBiology)),
  'bio-ecologia-biomagnificacao': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.biomagnificationBiology)),
  'bio-ecologia-sucessao': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.ecologicalSuccessionBiology)),
  'bio-ecologia-ciclo-hidrologico-poluicao-agua': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.waterCyclePollutionBiology)),
  'summary-biologia-protozoarios-e-protozooses': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.protozoaDiseasesBiology)),
  'summary-biologia-arquitetura-corporal-dos-animais-e-o-filo-dos-platelmintos-e-dos-nematodeos': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.flatwormsNematodesBiology)),
  'summary-biologia-virus': anatomyScene(() => import('./biologyAtlasChapters').then(m => m.virusBiology)),
};

export const hasAnatomyImmersion = (chapterId: string) => Object.hasOwn(anatomyScenes, chapterId);

/** Cenas autorais em canvas, carregadas sob demanda pelo ID exato do capítulo. */
export const IMMERSIVE_SCENES: Record<string, LazyExoticComponent<ComponentType<ImmersiveSceneProps>>> = {
  'summary-biologia-biotecnologia': lazy(() => import('./PcrImmersion')),
  'summary-biologia-coracao-e-vasos-sanguineos': lazy(() => import('./HeartImmersion')),
  // Segunda cena, para testar a linguagem fora da Biologia. Aqui a cena é o
  // capítulo inteiro: fluxo, sentido da corrente e o caso do ímã parado.
  'summary-fisica-inducao-eletromagnetica-lei-de-lenz': lazy(() => import('./LenzImmersion')),
  // Piloto 3D volumétrico de Física (F1): rampa 3D, decomposição vetorial, MRUV e atrito.
  'summary-fisica-plano-inclinado': lazy(() => import('./InclinedPlaneImmersion')),
  // Bloco F1 de Física (Dinâmica, Gravitação, Circular, Órbitas, Balística e MHS 3D — 100% completo).
  'summary-fisica-forca-e-seus-tipos': dynamicsScene('forcaTipos'),
  'summary-fisica-resultante-de-um-sistema-de-forcas': dynamicsScene('resultante'),
  'summary-fisica-as-leis-de-newton': dynamicsScene('leisNewton'),
  'summary-fisica-a-forca-de-contato': dynamicsScene('forcaContato'),
  'summary-fisica-sistema-de-corpos-interagindo-e-os-elementos-transmissores-de-forca': dynamicsExtScene('atwood'),
  'summary-fisica-leis-da-gravitacao': dynamicsExtScene('gravitacao'),
  'summary-fisica-dinamica-do-movimento-circular': dynamicsExtScene('circular'),
  'summary-fisica-analisando-movimentos-contidos-em-um-plano-vertical': dynamicsExtScene('planoVertical'),
  'summary-fisica-orbitas': dynamicsExtScene('orbitas'),
  'summary-fisica-balistica': dynamicsExtScene('balistica'),
  'summary-fisica-movimento-harmonico-simples-mhs': dynamicsExtScene('mhs'),
  'summary-fisica-hidrostatica-densidade-e-pressao': fluidsScene('hidrostatica'),
  // Bloco F2 de Física completo (Impulso, Conservação de Q, Colisões, Trabalho, Energia, Potência, Usinas, Massa-Energia e Estática 3D).
  'summary-fisica-impulso-e-quantidade-de-movimento': mechanicsF2Scene('impulso'),
  'summary-fisica-sistemas-isolados-e-a-conservacao-da-quantidade-de-movimento': mechanicsF2Scene('conservacaoQ'),
  'summary-fisica-colisoes': mechanicsF2Scene('colisoes'),
  'summary-fisica-trabalho-e-energia-trabalho-de-uma-forca': mechanicsF2Scene('trabalhoForca'),
  'summary-fisica-trabalho-e-energia-teorema-da-energia-cinetica': mechanicsF2Scene('teoremaEc'),
  'summary-fisica-trabalho-e-energia-o-teorema-da-energia-potencial': mechanicsF2Scene('teoremaEp'),
  'summary-fisica-sistemas-conservativos-e-sistemas-nao-conservativos': mechanicsF2Scene('conservativos'),
  'summary-fisica-potencia-maquina-e-rendimento': mechanicsF2Scene('potenciaRendimento'),
  'summary-fisica-a-fisica-por-tras-da-obtencao-de-energia-eletrica-das-quedas-d-agua-aos-reatores-nucleares': mechanicsF2Scene('usinasEnergia'),
  'summary-fisica-equivalencia-massa-energia': mechanicsF2Scene('massaEnergia'),
  'summary-fisica-estatica': mechanicsF2Scene('estatica'),
  // Blocos F3 e F6 completos de Física 3D (14 capítulos: Termologia, Gases, Termodinâmica, Carnot, Ondulatória Complementar e Física Quântica).
  'fis-termologia-calor': thermoQuantumScene('calorTemp'),
  'summary-fisica-dilatacao-ou-contracao-termica-dos-solidos-e-liquidos': thermoQuantumScene('dilatacao'),
  'summary-fisica-calor-sensivel-e-calor-latente': thermoQuantumScene('sensivelLatente'),
  'summary-fisica-gases-ideais-variaveis-de-estado-e-as-transformacoes-gasosas': thermoQuantumScene('gasesIdeais'),
  'summary-fisica-trabalho-da-forca-de-pressao-do-gas': thermoQuantumScene('trabalhoGas'),
  'summary-fisica-primeira-lei-da-termodinamica': thermoQuantumScene('primeiraLei'),
  'summary-fisica-primeira-lei-da-termodinamica-aplicada-a-algumas-transformacoes-particulares': thermoQuantumScene('transformacoesGas'),
  'summary-fisica-maquinas-termicas-e-ciclo-de-carnot': thermoQuantumScene('carnot'),
  'summary-fisica-conceitos-basicos': thermoQuantumScene('ondaBasico'),
  'summary-fisica-equacao-fundamental-da-ondulatoria': thermoQuantumScene('eqOndulatoria'),
  'summary-fisica-ondulatoria-ondas-eletromagneticas': thermoQuantumScene('ondasEM'),
  'summary-fisica-intensidade-sonora': thermoQuantumScene('intensidadeSonora'),
  'summary-fisica-um-caso-particular-de-interferencia-onda-estacionaria': thermoQuantumScene('ondaEstacionaria'),
  'summary-fisica-nocoes-basicas-de-fisica-quantica': thermoQuantumScene('fisicaQuantica'),
  // Bloco F4 completo de Física 3D (16 capítulos: Eletrostática e Eletrodinâmica).
  'summary-fisica-eletrostatica-processos-de-eletrizacao-e-aplicacoes': electricityF4Scene('eletrizacao'),
  'summary-fisica-forca-eletrica-lei-de-coulomb': electricityF4Scene('coulomb'),
  'summary-fisica-campo-eletrico': electricityF4Scene('campoEletrico'),
  'summary-fisica-energia-potencial-e-potencial-eletrico': electricityF4Scene('potencialEletrico'),
  'summary-fisica-mapeamento-do-campo-eletrico-linhas-de-forca-e-superficies-equipotenciais': electricityF4Scene('equipotenciais'),
  'summary-fisica-campo-eletrico-uniforme-abordagem-escalar-e-abordagem-vetorial': electricityF4Scene('campoUniforme'),
  'summary-fisica-dinamica-das-cargas-eletricas': electricityF4Scene('dinamicaCargas'),
  'summary-fisica-corrente-eletrica': electricityF4Scene('correnteEletrica'),
  'summary-fisica-potencia-eletrica': electricityF4Scene('potenciaEletrica'),
  'summary-fisica-resistores': electricityF4Scene('resistores'),
  'summary-fisica-medidores-eletricos': electricityF4Scene('medidores'),
  'summary-fisica-geradores': electricityF4Scene('geradores'),
  'summary-fisica-receptores': electricityF4Scene('receptores'),
  'summary-fisica-circuitos-de-malha-unica': electricityF4Scene('malhaUnica'),
  'summary-fisica-eletrodinamica-as-leis-de-kirchhoff': electricityF4Scene('kirchhoff'),
  'summary-fisica-capacitores': electricityF4Scene('capacitores'),
  // Bloco F5 de Física 3D (14 capítulos: eletromagnetismo e óptica).
  'summary-fisica-imas-campo-de-inducao-magnetico-devido-a-imas-e-campo-magnetico-terrestre': physicsF5Scene('imas'),
  'summary-fisica-campo-magnetico-devido-a-corrente-em-fio-reto-e-espira-descricao-vetorial-e-aplicacoes': physicsF5Scene('campoCorrente'),
  'summary-fisica-forca-magnetica-e-analise-de-lancamentos-de-cargas-em-um-campo-magnetico-uniforme': physicsF5Scene('forcaCarga'),
  'summary-fisica-analise-de-forca-magnetica-em-fios-percorridos-por-correntes-continuas': physicsF5Scene('forcaFio'),
  'summary-fisica-inducao-eletromagnetica-analise-da-corrente-induzida-em-geradores': physicsF5Scene('geradores'),
  'summary-fisica-fundamentos-da-optica-geometrica': opticsLabScene('fundamentos'),
  'summary-fisica-reflexao-em-superficies-planas': opticsLabScene('espelhoPlano'),
  'summary-fisica-reflexao-em-superficies-esfericas': opticsLabScene('espelhoEsferico'),
  'summary-fisica-refracao-fundamentos-leis-e-aplicacoes': opticsLabScene('refracao'),
  'summary-fisica-lentes-esfericas-estudo-grafico': opticsLabScene('lentesGrafico'),
  'summary-fisica-estudo-analitico-das-lentes-esfericas': opticsLabScene('lentesGauss'),
  'summary-fisica-equacao-do-fabricante-de-lentes-e-associacao-de-lentes': opticsLabScene('fabricante'),
  'summary-fisica-optica-da-visao': opticsLabScene('visao'),
  'summary-fisica-microscopio-e-luneta-astronomica-ou-telescopio-refrator-nocoes-basicas': opticsLabScene('instrumentos'),
  // A geometria molecular segue a referência da PCR em Canvas 2D, com
  // repulsão entre nuvens, pares livres e comparação de polaridade.
  'summary-quimica-geometria-molecular': lazy(() => import('./MoleculeImmersion')),
  // Piloto 3D de Química Orgânica (Q3): quebra/junção real na esterificação e saponificação.
  'summary-quimica-acidos-graxos-e-esterificacao': lazy(() => import('./EsterificationImmersion')),
  // Lote Q3b-1 de Química Orgânica 3D: adição, substituição, oxidação e polímeros.
  'summary-quimica-reacoes-de-adicao': organicReactionScene('adicao'),
  'summary-quimica-reacoes-de-substituicao': organicReactionScene('substituicao'),
  'summary-quimica-reacoes-de-oxidacao-em-hidrocarbonetos': organicReactionScene('oxidacao'),
  'summary-quimica-polimeros': organicReactionScene('polimeros'),
  // Bloco Q3 completo de Química Orgânica 3D (10 capítulos restantes — fecha 100% de Orgânica).
  'summary-quimica-introducao-a-quimica-organica': organicFullScene('introOrg'),
  'summary-quimica-nomenclatura-de-compostos-organicos': organicFullScene('nomenclaturaHc'),
  'summary-quimica-nomenclatura-de-compostos-organicos-oxigenados-e-nitrogenados': organicFullScene('nomenclaturaOx'),
  'summary-quimica-reconhecimento-de-funcoes-organicas-e-algumas-de-suas-propriedades': organicFullScene('funcoesOrg'),
  'summary-quimica-isomeria': organicFullScene('isomeria'),
  'summary-quimica-combustiveis-fosseis': organicFullScene('combustiveis'),
  'summary-quimica-interpretando-reacoes-organicas': organicFullScene('interpretando'),
  'summary-quimica-alcoois': organicFullScene('alcoois'),
  'summary-quimica-transesterificacao-alcoolise': organicFullScene('transesterificacao'),
  'summary-quimica-acidez-e-basicidade-pka': organicFullScene('acidezPka'),
  // Blocos Q1 e Q4 completos de Química 3D (11 capítulos: Atomística, Tabela, Radioatividade, Ligações/Alotropia, Polaridade, Intermoleculares, Dispersões, Coligativas, Termoquímica I/II e Cinética).
  'summary-quimica-evolucao-dos-modelos-atomicos': chemistryQ14Scene('modelosAtomicos'),
  'summary-quimica-organizacao-da-tabela-periodica-dos-elementos': chemistryQ14Scene('tabelaPeriodica'),
  'summary-quimica-radioatividade-o-estudo-das-radiacoes': chemistryQ14Scene('radioatividade'),
  'summary-quimica-ligacoes-quimicas-e-alotropia': chemistryQ14Scene('ligacoesAlotropia'),
  'summary-quimica-polaridade-das-ligacoes-e-das-moleculas': chemistryQ14Scene('polaridade'),
  'summary-quimica-interacoes-intermoleculares': chemistryQ14Scene('intermoleculares'),
  'summary-quimica-dispersoes': chemistryQ14Scene('dispersoes'),
  'summary-quimica-efeitos-coligativos': chemistryQ14Scene('coligativos'),
  'summary-quimica-termoquimica-i': chemistryQ14Scene('termoquimicaI'),
  'summary-quimica-termoquimica-ii': chemistryQ14Scene('termoquimicaII'),
  'summary-quimica-cinetica-quimica': chemistryQ14Scene('cinetica'),
  // Bloco Q2 completo de Química 3D (13 capítulos: Estados Físicos, Gases I/II, Separação, Balanceamento, Mol, Fórmulas, Leis Ponderais, Estequiometria, Inorgânica, Ácido-Base, Oxirredução e Ambiental).
  'summary-quimica-composicao-da-materia-estados-fisicos': chemistryQ2Scene('estadosFisicos'),
  'summary-quimica-o-estado-gasoso': chemistryQ2Scene('estadoGasoso'),
  'summary-quimica-estudo-dos-gases-ii': chemistryQ2Scene('gasesII'),
  'summary-quimica-separacao-de-misturas': chemistryQ2Scene('separacaoMisturas'),
  'summary-quimica-transformacoes-fisicas-e-quimicas-e-balanceamento-de-equacoes': chemistryQ2Scene('transformacoesBalanceamento'),
  'summary-quimica-massa-atomica-mol-e-massa-molar': chemistryQ2Scene('massaMol'),
  'summary-quimica-determinacao-de-formulas-quimicas': chemistryQ2Scene('formulasQuimicas'),
  'summary-quimica-estequiometria-leis-ponderais': chemistryQ2Scene('leisPonderais'),
  'summary-quimica-calculos-estequiometricos': chemistryQ2Scene('calculosEstequiometricos'),
  'summary-quimica-quimica-inorganica': chemistryQ2Scene('quimicaInorganica'),
  'summary-quimica-equacoes-ionicas-e-outras-teorias-para-acidos-e-bases': chemistryQ2Scene('equacoesIonicas'),
  'summary-quimica-processos-de-oxirreducao': chemistryQ2Scene('oxirreducao'),
  'summary-quimica-quimica-ambiental': chemistryQ2Scene('quimicaAmbiental'),
  'summary-quimica-introducao-ao-estudo-das-pilhas-e-baterias': chemistryQ5Scene('pilhas'),
  'summary-quimica-eletroquimica-de-processos-espontaneos': chemistryQ5Scene('daniell'),
  'summary-quimica-eletroquimica-de-processos-nao-espontaneos': chemistryQ5Scene('eletrolise'),
  'summary-quimica-aspectos-quantitativos-da-eletroquimica-e-metalurgia': chemistryQ5Scene('faraday'),
  'summary-quimica-deslocamento-de-equilibrio': chemistryQ5Scene('leChatelier'),
  'summary-quimica-equilibrios-ionicos': chemistryQ5Scene('ionicos'),
  'summary-quimica-equilibrios-ionicos-ii': chemistryQ5Scene('ionicosII'),
  'qui-equilibrio-acidificacao': chemistryQ5Scene('acidificacao'),
  'summary-biologia-membranas-celulares': lazy(() => import('./MembraneImmersion')),
  'summary-fisica-ondulatoria-som-e-suas-propriedades': waveScene('som'),
  'summary-fisica-reflexao-eco-reverberacao-e-refracao-de-ondas': waveScene('eco'),
  'summary-fisica-fenomenos-ondulatorios-analise-de-refracao-e-reflexao-em-cordas': waveScene('pulsos'),
  'summary-fisica-fenomenos-ondulatorios-difracao-polarizacao-e-ressonancia': waveScene('difracao'),
  'summary-fisica-interferencia-de-ondas-analise-quantitativa-aplicacoes-e-batimento': waveScene('interferencia'),
  'summary-fisica-ondas-estacionarias-em-cordas': waveScene('corda'),
  'summary-fisica-ondas-estacionarias-em-tubos': waveScene('tubo'),
  'summary-fisica-efeito-doppler-descricao-e-estudo-quantitativo': waveScene('doppler'),
  ...anatomyScenes,
  ...currentAffairsScenes,
  ...cellScenes,
  ...biologyAtlasScenes,
  ...motionScenes,
  ...arithmeticScenes,
  ...mathScenes,
  // Humanas: a cena é uma história em atos, em `visual-narrativa/`.
  ...NARRATIVAS,
};

/** Capítulos de óptica: o palco é um laboratório 2D, não uma cena 3D. */
export const hasOpticsLab = (chapterId: string) => Object.values(OPTICS_LAB_CHAPTERS).some(c => c.id === chapterId);

export const immersiveSceneFor = (chapterId: string) => IMMERSIVE_SCENES[chapterId] ?? null;
