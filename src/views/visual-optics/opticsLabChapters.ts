import type { ExperimentoId } from './opticsLabModel';

export type OpticsLabKey =
  | 'fundamentos' | 'espelhoPlano' | 'espelhoEsferico' | 'refracao' | 'lentesGrafico'
  | 'lentesGauss' | 'fabricante' | 'visao' | 'instrumentos';

export interface OpticsLabChapter {
  id: string;
  titulo: string;
  experimentos: ExperimentoId[];
  /** Mostra a equação com os números do estado (Gauss, Halley, i/o = p′/p). */
  equacao: boolean;
}

/**
 * Cada capítulo de óptica abre os experimentos que tratam do mecanismo dele, e
 * só esses: "Lentes — estudo gráfico" e "Estudo analítico" usam o mesmo par de
 * lentes, mas o analítico mostra a equação de Gauss com os números da tela,
 * porque é ela o assunto do capítulo.
 */
export const OPTICS_LAB_CHAPTERS: Record<OpticsLabKey, OpticsLabChapter> = {
  fundamentos: { id: 'summary-fisica-fundamentos-da-optica-geometrica', titulo: 'Fundamentos da óptica geométrica', experimentos: ['sombra', 'camaraEscura', 'cor'], equacao: true },
  espelhoPlano: { id: 'summary-fisica-reflexao-em-superficies-planas', titulo: 'Reflexão em superfícies planas', experimentos: ['reflexao', 'espelhoPlano', 'espelhoMinimo'], equacao: false },
  espelhoEsferico: { id: 'summary-fisica-reflexao-em-superficies-esfericas', titulo: 'Espelhos esféricos', experimentos: ['espelhoConcavo', 'espelhoConvexo'], equacao: true },
  refracao: { id: 'summary-fisica-refracao-fundamentos-leis-e-aplicacoes', titulo: 'Refração', experimentos: ['refracao', 'dioptro', 'prisma'], equacao: false },
  lentesGrafico: { id: 'summary-fisica-lentes-esfericas-estudo-grafico', titulo: 'Lentes: estudo gráfico', experimentos: ['lenteConvergente', 'lenteDivergente'], equacao: false },
  lentesGauss: { id: 'summary-fisica-estudo-analitico-das-lentes-esfericas', titulo: 'Lentes: estudo analítico', experimentos: ['lenteConvergente', 'lenteDivergente'], equacao: true },
  fabricante: { id: 'summary-fisica-equacao-do-fabricante-de-lentes-e-associacao-de-lentes', titulo: 'Fabricante e associação de lentes', experimentos: ['fabricante', 'associacao'], equacao: true },
  visao: { id: 'summary-fisica-optica-da-visao', titulo: 'Óptica da visão', experimentos: ['olho'], equacao: false },
  instrumentos: { id: 'summary-fisica-microscopio-e-luneta-astronomica-ou-telescopio-refrator-nocoes-basicas', titulo: 'Microscópio e luneta', experimentos: ['microscopio', 'luneta'], equacao: true },
};
