import React, { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { Mergulho } from './tipos';

type Cena = LazyExoticComponent<ComponentType>;
const cena = (carregar: () => Promise<Mergulho>): Cena => lazy(async () => {
  const [{ NarrativaImmersion }, { criarPalcoVivo }, narrativa] = await Promise.all([import('../visual-narrativa/NarrativaImmersion'), import('./palcoVivo'), carregar()]);
  return { default: () => React.createElement(NarrativaImmersion, { narrativa, palcoDe: criarPalcoVivo as never }) };
});

/** Capítulos que abrem como mergulho: a câmera dentro do lugar, e o processo em volta dela. */
export const MERGULHOS: Record<string, Cena> = {
  'summary-biologia-divisao-celular': cena(() => import('./roteiros/divisaoCelular').then(m => m.divisaoCelular)),
};
