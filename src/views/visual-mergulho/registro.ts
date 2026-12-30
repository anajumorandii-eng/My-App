import React, { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { Mergulho } from './tipos';
import { trazerOrgaos } from './orgaos';

type Cena = LazyExoticComponent<ComponentType>;
const cena = (carregar: () => Promise<Mergulho>): Cena => lazy(async () => {
  const [{ NarrativaImmersion }, { criarPalcoVivo }, narrativa] = await Promise.all([import('../visual-narrativa/NarrativaImmersion'), import('./palcoVivo'), carregar().then(async m => { await trazerOrgaos(m.orgaos); return m; })]);
  return { default: () => React.createElement(NarrativaImmersion, { narrativa, palcoDe: criarPalcoVivo as never }) };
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
  'summary-biologia-virus': cena(() => import('./roteiros/virus').then(m => m.virusEm3D)),
  'summary-biologia-origem-da-vida-e-as-primeiras-celulas': cena(() => import('./roteiros/origemDaVida').then(m => m.origemDaVida)),
};
