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
};
