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
  'bioenergetica-fotossintese-e-quimiossintese': 'cloroplasto-corte',
  'bio-ecologia-ciclo-nitrogenio': 'nodulo-corte',
  'bio-ecologia-ciclo-carbono': 'floresta-carbono',
  'bio-ecologia-eutrofizacao': 'lago-limpo',
  'bio-ecologia-biomagnificacao': 'cadeia-toxica',
  'bio-ecologia-sucessao': 'rocha-liquens',
  'bio-ecologia-ciclo-hidrologico-poluicao-agua': 'bacia-mata',
  'bio-ecologia-introducao': 'campo-niveis',
  'bio-ecologia-dinamica-populacoes': 'raposa-lebres',
  'bio-ecologia-invasoras-controle-biologico': 'cactos-invasores',
  'bio-ecologia-poluicao-ar': 'vale-inversao',
  'bio-ecologia-aquecimento-global-pops-biorremediacao': 'terra-estufa',
  'evolucao-biologica-construcao-historica': 'mariposas-claro',
  'mecanismos-da-evolucao-biologica': 'gargalo-besouros',
  'biomas-brasileiros': 'biomas-umidos',
  'classificacao-biologica-nomenclatura-cientifica-e-nocoes-de-sistematica-filogenetica': 'cladograma-tetrapodes',
  'poriferos-e-cnidarios': 'polipo-medusa',
  'moluscos': 'lula-corte',
  'anelideos': 'minhoca-metameros',
  'artropodes-insetos-crustaceos-e-miriapodes': 'gafanhoto',
  'artropodes-aracnideos': 'aranha',
  'equinodermos': 'estrela-canais',
  'introducao-aos-cordados-e-os-peixes': 'peixe-corte',
  'cordados-tetrapodes': 'ovo-amniotico',
  'fungos': 'cogumelo-corte',
  'algas': 'fitoplancton',
  'ciclos-de-vida': 'soro-corte',
  'plantas-terrestres-i-briofitas-e-pteridofitas': 'samambaia',
  'plantas-terrestres-ii-gimnospermas-e-angiospermas': 'flor-corte',
  'fisiologia-vegetal-hormonios-vegetais': 'fototropismo',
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
