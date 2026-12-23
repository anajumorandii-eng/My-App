import React, { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { Narrativa } from './tipos';

type Cena = LazyExoticComponent<ComponentType>;
/** O texto e o cenário só chegam quando o capítulo abre; three.js vem junto. */
const cena = (carregar: () => Promise<Narrativa>): Cena => lazy(async () => {
  const [{ NarrativaImmersion }, narrativa] = await Promise.all([import('./NarrativaImmersion'), carregar()]);
  return { default: () => React.createElement(NarrativaImmersion, { narrativa }) };
});

const antiguidade = () => import('./narrativas/antiguidade');
const contemporaneo = () => import('./narrativas/mundoContemporaneo');

/** Capítulos de Humanas que abrem como história em 3D, pelo ID exato. */
export const NARRATIVAS: Record<string, Cena> = {
  'summary-historia-antiguidade-classica-o-mundo-grego': cena(() => antiguidade().then(m => m.mundoGrego)),
  'summary-historia-primeira-guerra-mundial-1914-1918': cena(() => contemporaneo().then(m => m.primeiraGuerra)),
  'summary-historia-guerra-fria': cena(() => contemporaneo().then(m => m.guerraFria)),
};
