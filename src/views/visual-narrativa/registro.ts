import React, { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { Narrativa } from './tipos';

type Cena = LazyExoticComponent<ComponentType>;
/** O texto e o cenário só chegam quando o capítulo abre; three.js vem junto. */
const cena = (carregar: () => Promise<Narrativa>): Cena => lazy(async () => {
  const [{ NarrativaImmersion }, narrativa] = await Promise.all([import('./NarrativaImmersion'), carregar()]);
  return { default: () => React.createElement(NarrativaImmersion, { narrativa }) };
});

const antiguidade = () => import('./narrativas/antiguidade');
const colonia = () => import('./narrativas/brasilColonia');
const imperios = () => import('./narrativas/coloniaEImperios');
const origens = () => import('./narrativas/origensESecXX');
const rupturas = () => import('./narrativas/revolucoesEGuerra');
const geoTerra = () => import('./narrativas/geoTerra');
const geoRelevo = () => import('./narrativas/geoRelevo');
const geoClima = () => import('./narrativas/geoClima');
const geoAguas = () => import('./narrativas/geoAguas');
const geoBiomas = () => import('./narrativas/geoBiomas');
const geoGente = () => import('./narrativas/geoGente');
const geoEnergia = () => import('./narrativas/geoEnergia');
const geoRedes = () => import('./narrativas/geoRedes');
const geoOriente = () => import('./narrativas/geoOriente');
const geoOrdem = () => import('./narrativas/geoOrdem');
const geoEconomia = () => import('./narrativas/geoEconomia');
const geoIndustria = () => import('./narrativas/geoIndustria');
const recente = () => import('./narrativas/brasilRecente');
const povos = () => import('./narrativas/povosEEstados');
const americas = () => import('./narrativas/americas');
const reformas = () => import('./narrativas/reformaERenascimento');
const medieval = () => import('./narrativas/romaEBaixaIdadeMedia');
const moderna = () => import('./narrativas/idadeModerna');
const imperio = () => import('./narrativas/brasilImperio');
const republica = () => import('./narrativas/primeiraRepublica');
const vargas = () => import('./narrativas/eraVargas');
const contemporaneo = () => import('./narrativas/mundoContemporaneo');

/** Capítulos de Humanas que abrem como história em 3D, pelo ID exato. */
export const NARRATIVAS: Record<string, Cena> = {
  'summary-historia-antiguidade-classica-o-mundo-grego': cena(() => antiguidade().then(m => m.mundoGrego)),
  'summary-historia-primeira-guerra-mundial-1914-1918': cena(() => contemporaneo().then(m => m.primeiraGuerra)),
  'summary-historia-guerra-fria': cena(() => contemporaneo().then(m => m.guerraFria)),
  'summary-historia-a-historia-e-o-brasil': cena(() => colonia().then(m => m.historiaEBrasil)),
  'summary-historia-a-montagem-da-colonizacao': cena(() => colonia().then(m => m.montagem)),
  'summary-historia-a-interiorizacao-da-colonizacao': cena(() => colonia().then(m => m.interiorizacao)),
  'summary-historia-a-mineracao-no-brasil-colonial': cena(() => colonia().then(m => m.mineracao)),
  'summary-historia-a-crise-do-antigo-sistema-colonial': cena(() => colonia().then(m => m.criseColonial)),
  'summary-historia-a-independencia-do-brasil': cena(() => colonia().then(m => m.independencia)),
  'summary-historia-a-republica-da-espada': cena(() => republica().then(m => m.republicaDaEspada)),
  'summary-historia-ascensao-e-dominio-das-oligarquias': cena(() => republica().then(m => m.oligarquias)),
  'summary-historia-a-primeira-republica-o-declinio-oligarquico-1889-1930': cena(() => republica().then(m => m.declinioOligarquico)),
  'summary-historia-a-era-vargas': cena(() => vargas().then(m => m.governoProvisorio)),
  'summary-historia-a-era-vargas-o-governo-constitucional-1934-1937': cena(() => vargas().then(m => m.governoConstitucional)),
  'summary-historia-a-era-vargas-o-estado-novo': cena(() => vargas().then(m => m.estadoNovo)),
  'summary-historia-brasil-imperio-formacao-do-estado-nacional-brasileiro': cena(() => imperio().then(m => m.primeiroReinado)),
  'summary-historia-brasil-imperio-o-periodo-regencial-1831-1840': cena(() => imperio().then(m => m.regencia)),
  'summary-historia-brasil-imperio-segundo-reinado-1840-1889': cena(() => imperio().then(m => m.segundoReinado)),
  'summary-historia-brasil-imperio-o-declinio-do-segundo-reinado': cena(() => imperio().then(m => m.declinioImperio)),
  'summary-historia-a-primeira-globalizacao': cena(() => moderna().then(m => m.primeiraGlobalizacao)),
  'summary-historia-absolutismo': cena(() => moderna().then(m => m.absolutismo)),
  'summary-historia-alta-idade-media-e-feudalismo': cena(() => moderna().then(m => m.feudalismo)),
  'summary-historia-america-espanhola': cena(() => moderna().then(m => m.americaEspanhola)),
  'summary-historia-antiguidade-classica-o-mundo-romano': cena(() => medieval().then(m => m.mundoRomano)),
  'summary-historia-baixa-idade-media': cena(() => medieval().then(m => m.baixaIdadeMedia)),
  'summary-historia-reforma-religiosa': cena(() => reformas().then(m => m.reforma)),
  'summary-historia-vida-urbana-e-renascimento-cultural': cena(() => reformas().then(m => m.renascimento)),
  'summary-historia-grandes-navegacoes-e-conquista-colonial': cena(() => reformas().then(m => m.grandesNavegacoes)),
  'summary-historia-america-no-seculo-xix': cena(() => americas().then(m => m.americaXIX)),
  'summary-historia-america-latina-no-seculo-xx': cena(() => americas().then(m => m.americaLatinaXX)),
  'summary-historia-descolonizacao-afro-asiatica': cena(() => povos().then(m => m.descolonizacao)),
  'summary-historia-europa-no-seculo-xix': cena(() => povos().then(m => m.europaXIX)),
  'summary-historia-grandes-revolucoes-do-seculo-xx': cena(() => povos().then(m => m.grandesRevolucoes)),
  'summary-historia-dinamica-interna-da-colonizacao': cena(() => imperios().then(m => m.dinamicaColonial)),
  'summary-historia-disputas-europeias-no-brasil-colonial': cena(() => imperios().then(m => m.disputasEuropeias)),
  'summary-historia-iluminismo': cena(() => imperios().then(m => m.iluminismo)),
  'summary-historia-imperialismo-e-belle-epoque': cena(() => imperios().then(m => m.imperialismo)),
  'summary-historia-introducao-a-historia-e-primeiras-civilizacoes': cena(() => origens().then(m => m.introducaoHistoria)),
  'summary-historia-o-fim-da-guerra-fria': cena(() => origens().then(m => m.fimGuerraFria)),
  'summary-historia-o-nazismo-na-alemanha': cena(() => origens().then(m => m.nazismo)),
  'summary-historia-o-periodo-entreguerras-1918-1939': cena(() => origens().then(m => m.entreguerras)),
  'summary-historia-revolucao-francesa': cena(() => rupturas().then(m => m.revolucaoFrancesa)),
  'summary-historia-revolucao-industrial': cena(() => rupturas().then(m => m.revolucaoIndustrial)),
  'summary-historia-segunda-guerra-mundial-1939-1945': cena(() => rupturas().then(m => m.segundaGuerra)),
  'summary-historia-republica-liberal-1945-1964-democracia-em-tempos-de-guerra-fria': cena(() => recente().then(m => m.democraciaGuerraFria)),
  'summary-historia-republica-liberal-1945-1964-desenvolvimentismo-e-populismo': cena(() => recente().then(m => m.desenvolvimentismo)),
  'summary-historia-regime-militar-1964-1985-i': cena(() => recente().then(m => m.regimeMilitarI)),
  'summary-historia-regime-militar-1964-1985-ii': cena(() => recente().then(m => m.regimeMilitarII)),
  'summary-historia-o-brasil-atual': cena(() => recente().then(m => m.brasilAtual)),
  'summary-geografia-movimentos-da-terra': cena(() => geoTerra().then(m => m.movimentosDaTerra)),
  'summary-geografia-coordenadas-geograficas': cena(() => geoTerra().then(m => m.coordenadas)),
  'summary-geografia-sistema-de-fusos-horarios': cena(() => geoTerra().then(m => m.fusosHorarios)),
  'summary-geografia-projecoes-cartograficas': cena(() => geoTerra().then(m => m.projecoes)),
  'summary-geografia-geologia-e-geomorfologia': cena(() => geoRelevo().then(m => m.geologia)),
  'summary-geografia-geomorfologia-mundial': cena(() => geoRelevo().then(m => m.geomorfologiaMundial)),
  'summary-geografia-relevo-brasileiro': cena(() => geoRelevo().then(m => m.relevoBrasileiro)),
  'summary-geografia-pedologia': cena(() => geoRelevo().then(m => m.pedologia)),
  'summary-geografia-dinamica-climatica': cena(() => geoClima().then(m => m.dinamicaClimatica)),
  'summary-geografia-clima-mundial': cena(() => geoClima().then(m => m.climaMundial)),
  'summary-geografia-climatologia-do-brasil': cena(() => geoClima().then(m => m.climatologiaBrasil)),
  'summary-geografia-agua-na-superficie-terrestre': cena(() => geoAguas().then(m => m.agua)),
  'summary-geografia-hidrogeografia-mundial': cena(() => geoAguas().then(m => m.hidroMundial)),
  'summary-geografia-hidrogeografia-do-brasil': cena(() => geoAguas().then(m => m.hidroBrasil)),
  'summary-geografia-geopolitica-dos-recursos-hidricos': cena(() => geoAguas().then(m => m.recursosHidricos)),
  'summary-geografia-biogeografia-mundial': cena(() => geoBiomas().then(m => m.biogeoMundial)),
  'summary-geografia-biogeografia-do-brasil-i': cena(() => geoBiomas().then(m => m.biogeoBrasilI)),
  'summary-geografia-biogeografia-do-brasil-ii': cena(() => geoBiomas().then(m => m.biogeoBrasilII)),
  'summary-geografia-dominios-morfoclimaticos': cena(() => geoBiomas().then(m => m.dominios)),
  'summary-geografia-dinamica-demografica': cena(() => geoGente().then(m => m.demografia)),
  'geo-bonus-demografico': cena(() => geoGente().then(m => m.populacaoAtiva)),
  'summary-geografia-estrutura-etnica-e-fluxos-migratorios': cena(() => geoGente().then(m => m.etnias)),
  'summary-geografia-mobilidade-populacional': cena(() => geoGente().then(m => m.mobilidade)),
  'summary-geografia-geografia-das-religioes': cena(() => geoGente().then(m => m.religioes)),
  'summary-geografia-geografia-do-turismo': cena(() => geoGente().then(m => m.turismo)),
  'summary-geografia-combustiveis-fosseis-e-biocombustiveis-no-brasil': cena(() => geoEnergia().then(m => m.combustiveis)),
  'summary-geografia-energia-eletrica-no-brasil': cena(() => geoEnergia().then(m => m.energiaBrasil)),
  'summary-geografia-energia-eletrica-no-mundo': cena(() => geoEnergia().then(m => m.energiaMundo)),
  'summary-geografia-matriz-energetica': cena(() => geoEnergia().then(m => m.matriz)),
  'summary-geografia-desafios-ambientais-do-seculo-xxi': cena(() => geoEnergia().then(m => m.desafios)),
  'summary-geografia-as-redes-de-transportes': cena(() => geoRedes().then(m => m.transportes)),
  'summary-geografia-geografia-das-redes-mundiais': cena(() => geoRedes().then(m => m.redesMundiais)),
  'summary-geografia-blocos-economicos': cena(() => geoRedes().then(m => m.blocos)),
  'summary-geografia-conflitos-no-mundo-arabe': cena(() => geoOriente().then(m => m.mundoArabe)),
  'summary-geografia-geografia-do-oriente-medio': cena(() => geoOriente().then(m => m.orienteMedio)),
  'summary-geografia-questao-palestina': cena(() => geoOriente().then(m => m.palestina)),
  'summary-geografia-terrorismo-internacional': cena(() => geoOriente().then(m => m.terrorismo)),
  'summary-geografia-do-mundo-bipolar-ao-multipolar': cena(() => geoOrdem().then(m => m.bipolar)),
  'summary-geografia-gedeconomia-mundial': cena(() => geoOrdem().then(m => m.geoeconomia)),
  'summary-geografia-unilateralismo-e-multilateralismo': cena(() => geoOrdem().then(m => m.unimulti)),
  'summary-geografia-uniao-europeia': cena(() => geoOrdem().then(m => m.uniaoEuropeia)),
  'summary-geografia-desigualdades-globais': cena(() => geoEconomia().then(m => m.desigualdades)),
  'summary-geografia-geopolitica-e-geoeconomia-da-america-latina': cena(() => geoEconomia().then(m => m.americaLatina)),
  'summary-geografia-geopolitica-e-geoeconomia-da-asia': cena(() => geoEconomia().then(m => m.asia)),
  'summary-geografia-globalizacao-e-processos-economicos-atuais': cena(() => geoEconomia().then(m => m.globalizacao)),
  'summary-geografia-industria-i': cena(() => geoIndustria().then(m => m.industria1)),
  'summary-geografia-industria-ii': cena(() => geoIndustria().then(m => m.industria2)),
  'summary-geografia-cartografia-digital': cena(() => geoIndustria().then(m => m.cartografiaDigital)),
  'summary-geografia-linguagem-cartografica': cena(() => geoIndustria().then(m => m.linguagemCartografica)),
};
