import painted from './readingChapterArt.data.json';

const PAINTED = new Set<string>(painted);

/**
 * Capítulos de Biologia abrem com a escultura da própria cena: ela já é a
 * ilustração do capítulo, e passá-la por aquarela apagaria a textura do tecido.
 */
export const SCULPTED: Readonly<Record<string, string>> = {
  'nucleo-celular': 'nucleo',
  'citoplasma-estrutura-e-componentes-i': 'celula',
  'citoplasma-estrutura-e-componentes-ii': 'lisossomo',
  'membranas-celulares': 'membrana',
  'bioenergetica-fermentacao-e-respiracao': 'mitocondria',
  'origem-da-vida-e-as-primeiras-celulas': 'protocelula',
  'composicao-quimica-celular-compostos-inorganicos': 'agua-cation',
  'composicao-quimica-celular-carboidratos-e-lipidios': 'adiposo',
  'composicao-quimica-celular-proteinas-e-sua-funcao-estrutural': 'hemoglobina',
  'proteinas-enzimas': 'enzima-ajustada',
  'divisao-celular': 'mitose-anafase',
  'procariotos': 'bacteria',
  'arquitetura-corporal-dos-animais-e-o-filo-dos-platelmintos-e-dos-nematodeos': 'verme-cilindrico',
  'virus': 'hiv-corte',
  'protozoarios-e-protozooses': 'malaria-hemacias',
  'embriologia-animal': 'gastrula-corte',
  'acidos-nucleicos': 'dna-replica',
  'introducao-a-genetica': 'ervilha-cruza',
  'segunda-lei-de-mendel': 'ervilha-vagens',
  'segunda-lei-de-mendel-e-interacao-genica': 'pelo-pigmento',
  'ligacao-genica': 'genes-ligados',
  'heranca-sexual': 'par-xy',
  'mutacoes-genicas': 'hemacia-falciforme',
  'mutacoes-cromossomicas-e-gametogenese': 'nao-disjuncao',
  'alelos-multiplos-e-heranca-dos-grupos-sanguineos': 'abo-antigenos',
  'histologia-e-morfologia-vegetal': 'tronco-aneis',
  'fisiologia-vegetal-transporte-no-floema': 'floema-tubo',
  'morfofisiologia-vegetal-caules-e-folhas': 'folha-corte',
  'traqueofitas-transpiracao-e-reposicao-rapida-de-agua': 'xilema',
};

/**
 * Ilustração de abertura do capítulo na Leitura Crivo. Vem do id do resumo, e
 * não do título: capítulos de nomes parecidos abririam com a arte um do outro.
 * `readingChapterArt.data.json` lista as aquarelas geradas por `scripts/aquarelas/`.
 */
export function readingChapterArt(summaryId: string | undefined): string | undefined {
  if (!summaryId) return undefined;
  if (PAINTED.has(summaryId)) return `/reading/aquarelas/${summaryId}.webp`;
  const sculpture = SCULPTED[summaryId.replace(/^summary-biologia-/, '')];
  return sculpture && `/visual-assets/cell-atlas/${sculpture}.webp`;
}
