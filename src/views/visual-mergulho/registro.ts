import React, { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { Mergulho } from './tipos';
import { trazerOrgaos } from './orgaos';

type Cena = LazyExoticComponent<ComponentType>;
const cena = (carregar: () => Promise<Mergulho>): Cena => lazy(async () => {
  // Sem o modelo (rede caiu no meio), o erro subia pelo lazy e apagava a tela inteira.
  // Guardado aqui, ele só volta na montagem do palco, onde a história segue em texto.
  let semModelo: unknown;
  const [{ NarrativaImmersion }, { criarPalcoVivo }, narrativa] = await Promise.all([import('../visual-narrativa/NarrativaImmersion'), import('./palcoVivo'), carregar().then(async m => { await trazerOrgaos(m.orgaos).catch(e => { semModelo = e ?? new Error('modelo 3D não carregou'); }); return m; })]);
  const palcoDe = semModelo ? () => { throw semModelo; } : criarPalcoVivo;
  return { default: () => React.createElement(NarrativaImmersion, { narrativa, palcoDe: palcoDe as never }) };
});

/** Capítulos que abrem como mergulho: a câmera dentro do lugar, e o processo em volta dela. */
export const MERGULHOS: Record<string, Cena> = {
  'summary-biologia-divisao-celular': cena(() => import('./roteiros/divisaoCelular').then(m => m.divisaoCelular)),
  'summary-biologia-sangue-e-imunologia': cena(() => import('./roteiros/sangueEDefesa').then(m => m.sangueEDefesa)),
  'summary-biologia-membranas-celulares': cena(() => import('./roteiros/membranas').then(m => m.membranas)),
  'summary-biologia-fisiologia-da-coordenacao-nervosa-i': cena(() => import('./roteiros/neuronio').then(m => m.neuronioEm3D)),
  'summary-biologia-composicao-quimica-celular-compostos-inorganicos': cena(() => import('./roteiros/agua').then(m => m.agua)),
  'summary-biologia-acidos-nucleicos': cena(() => import('./roteiros/dna').then(m => m.dna)),
  'summary-biologia-coracao-e-vasos-sanguineos': cena(() => import('./roteiros/coracao').then(m => m.coracaoEVasos)),
  'summary-biologia-fisiologia-da-respiracao': cena(() => import('./roteiros/respiracao').then(m => m.respiracao)),
  'summary-biologia-fisiologia-da-digestao': cena(() => import('./roteiros/digestao').then(m => m.digestao)),
  'summary-biologia-fisiologia-da-excrecao': cena(() => import('./roteiros/excrecao').then(m => m.excrecao)),
  'summary-biologia-coordenacao-nervosa-ii': cena(() => import('./roteiros/nervosoDois').then(m => m.nervosoDois)),
  'summary-biologia-sistemas-sensoriais-visao-e-audicao': cena(() => import('./roteiros/sentidos').then(m => m.sentidos)),
  'summary-biologia-coordenacao-endocrina-i': cena(() => import('./roteiros/endocrinaUm').then(m => m.endocrinaUm)),
  'summary-biologia-coordenacao-endocrina-ii': cena(() => import('./roteiros/endocrinaDois').then(m => m.endocrinaDois)),
  'summary-biologia-reproducao-humana-e-metodos-contraceptivos': cena(() => import('./roteiros/reproducao').then(m => m.reproducao)),
  'summary-biologia-fisiologia-da-sustentacao-e-da-locomocao': cena(() => import('./roteiros/locomocao').then(m => m.locomocao)),
  'summary-biologia-embriologia-animal': cena(() => import('./roteiros/embriologia').then(m => m.embriologia)),
  'summary-biologia-citoplasma-estrutura-e-componentes-i': cena(() => import('./roteiros/citoplasmaUm').then(m => m.citoplasmaUm)),
  'summary-biologia-citoplasma-estrutura-e-componentes-ii': cena(() => import('./roteiros/citoplasmaDois').then(m => m.citoplasmaDois)),
  'summary-biologia-nucleo-celular': cena(() => import('./roteiros/nucleoCelular').then(m => m.nucleoCelular)),
  'summary-biologia-proteinas-enzimas': cena(() => import('./roteiros/enzimas').then(m => m.enzimas)),
  'summary-biologia-bioenergetica-fermentacao-e-respiracao': cena(() => import('./roteiros/respiracaoCelular').then(m => m.respiracaoCelular)),
  'summary-biologia-bioenergetica-fotossintese-e-quimiossintese': cena(() => import('./roteiros/fotossintese').then(m => m.fotossintese)),
  'summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios': cena(() => import('./roteiros/carboidratosELipidios').then(m => m.carboidratosELipidios)),
  'summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural': cena(() => import('./roteiros/proteinas').then(m => m.proteinas)),
  'summary-biologia-mutacoes-cromossomicas-e-gametogenese': cena(() => import('./roteiros/mutacoesCromossomicas').then(m => m.mutacoesCromossomicas)),
  'summary-biologia-introducao-a-genetica': cena(() => import('./roteiros/introducaoAGenetica').then(m => m.introducaoAGenetica)),
  'summary-biologia-alelos-multiplos-e-heranca-dos-grupos-sanguineos': cena(() => import('./roteiros/gruposSanguineos').then(m => m.gruposSanguineos)),
  'summary-biologia-heranca-sexual': cena(() => import('./roteiros/herancaSexual').then(m => m.herancaSexual)),
  'summary-biologia-segunda-lei-de-mendel': cena(() => import('./roteiros/segundaLeiDeMendel').then(m => m.segundaLeiDeMendel)),
  'summary-biologia-segunda-lei-de-mendel-e-interacao-genica': cena(() => import('./roteiros/interacaoGenica').then(m => m.interacaoGenica)),
  'summary-biologia-ligacao-genica': cena(() => import('./roteiros/ligacaoGenica').then(m => m.ligacaoGenica)),
  'summary-biologia-mutacoes-genicas': cena(() => import('./roteiros/mutacoesGenicas').then(m => m.mutacoesGenicas)),
  'summary-biologia-biotecnologia': cena(() => import('./roteiros/biotecnologia').then(m => m.biotecnologia)),
  'summary-biologia-evolucao-biologica-construcao-historica': cena(() => import('./roteiros/evolucaoHistorica').then(m => m.evolucaoHistorica)),
  'summary-biologia-mecanismos-da-evolucao-biologica': cena(() => import('./roteiros/mecanismosDaEvolucao').then(m => m.mecanismosDaEvolucao)),
  'bio-ecologia-sucessao': cena(() => import('./roteiros/sucessaoEcologica').then(m => m.sucessaoEcologica)),
  'bio-ecologia-ciclo-carbono': cena(() => import('./roteiros/cicloDoCarbono').then(m => m.cicloDoCarbono)),
  'bio-ecologia-ciclo-nitrogenio': cena(() => import('./roteiros/cicloDoNitrogenio').then(m => m.cicloDoNitrogenio)),
  'bio-ecologia-ciclo-hidrologico-poluicao-agua': cena(() => import('./roteiros/cicloDaAgua').then(m => m.cicloDaAgua)),
  'bio-ecologia-eutrofizacao': cena(() => import('./roteiros/eutrofizacao').then(m => m.eutrofizacao)),
  'bio-ecologia-poluicao-ar': cena(() => import('./roteiros/poluicaoDoAr').then(m => m.poluicaoDoAr)),
  'bio-ecologia-biomagnificacao': cena(() => import('./roteiros/biomagnificacao').then(m => m.biomagnificacao)),
  'bio-ecologia-aquecimento-global-pops-biorremediacao': cena(() => import('./roteiros/aquecimentoEBiorremediacao').then(m => m.aquecimentoEBiorremediacao)),
  'summary-biologia-biomas-brasileiros': cena(() => import('./roteiros/biomasBrasileiros').then(m => m.biomasBrasileiros)),
  'summary-biologia-classificacao-biologica-nomenclatura-cientifica-e-nocoes-de-sistematica-filogenetica': cena(() => import('./roteiros/classificacaoBiologica').then(m => m.classificacaoBiologica)),
  'summary-biologia-protozoarios-e-protozooses': cena(() => import('./roteiros/protozoarios').then(m => m.protozoarios)),
  'summary-biologia-poriferos-e-cnidarios': cena(() => import('./roteiros/poriferosECnidarios').then(m => m.poriferosECnidarios)),
  'summary-biologia-arquitetura-corporal-dos-animais-e-o-filo-dos-platelmintos-e-dos-nematodeos': cena(() => import('./roteiros/vermesParasitas').then(m => m.vermesParasitas)),
  'summary-biologia-moluscos': cena(() => import('./roteiros/moluscos').then(m => m.moluscos)),
  'summary-biologia-anelideos': cena(() => import('./roteiros/anelideos').then(m => m.anelideos)),
  'summary-biologia-artropodes-insetos-crustaceos-e-miriapodes': cena(() => import('./roteiros/artropodes').then(m => m.artropodes)),
  'summary-biologia-artropodes-aracnideos': cena(() => import('./roteiros/aracnideos').then(m => m.aracnideos)),
  'summary-biologia-equinodermos': cena(() => import('./roteiros/equinodermos').then(m => m.equinodermos)),
  'summary-biologia-introducao-aos-cordados-e-os-peixes': cena(() => import('./roteiros/peixes').then(m => m.peixes)),
  'summary-biologia-cordados-tetrapodes': cena(() => import('./roteiros/tetrapodes').then(m => m.tetrapodes)),
  'summary-biologia-fungos': cena(() => import('./roteiros/fungos').then(m => m.fungos)),
  'summary-biologia-algas': cena(() => import('./roteiros/algas').then(m => m.algas)),
  'summary-biologia-plantas-terrestres-i-briofitas-e-pteridofitas': cena(() => import('./roteiros/briofitasEPteridofitas').then(m => m.briofitasEPteridofitas)),
  'summary-biologia-plantas-terrestres-ii-gimnospermas-e-angiospermas': cena(() => import('./roteiros/gimnospermasEAngiospermas').then(m => m.gimnospermasEAngiospermas)),
  'summary-biologia-ciclos-de-vida': cena(() => import('./roteiros/ciclosDeVida').then(m => m.ciclosDeVida)),
  'summary-biologia-procariotos': cena(() => import('./roteiros/procariotos').then(m => m.procariotos)),
  'summary-biologia-histologia-e-morfologia-vegetal': cena(() => import('./roteiros/histologiaVegetal').then(m => m.histologiaVegetal)),
  'summary-biologia-morfofisiologia-vegetal-caules-e-folhas': cena(() => import('./roteiros/caulesEFolhas').then(m => m.caulesEFolhas)),
  'summary-biologia-traqueofitas-transpiracao-e-reposicao-rapida-de-agua': cena(() => import('./roteiros/transpiracao').then(m => m.transpiracao)),
  'summary-biologia-fisiologia-vegetal-transporte-no-floema': cena(() => import('./roteiros/transporteNoFloema').then(m => m.transporteNoFloema)),
  'summary-biologia-fisiologia-vegetal-hormonios-vegetais': cena(() => import('./roteiros/hormoniosVegetais').then(m => m.hormoniosVegetais)),
  'summary-quimica-evolucao-dos-modelos-atomicos': cena(() => import('./roteiros/modelosAtomicos').then(m => m.modelosAtomicos)),
  'summary-quimica-ligacoes-quimicas-e-alotropia': cena(() => import('./roteiros/ligacoesQuimicas').then(m => m.ligacoesQuimicas)),
  'summary-biologia-virus': cena(() => import('./roteiros/virus').then(m => m.virusEm3D)),
  'summary-biologia-origem-da-vida-e-as-primeiras-celulas': cena(() => import('./roteiros/origemDaVida').then(m => m.origemDaVida)),
};
