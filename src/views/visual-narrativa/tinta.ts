import type { LuzDoAto, Narrativa } from './tipos';

export type TemaDaNarrativa = 'noite' | 'caderno';
type Materia = Narrativa['materia'];

/** Acento por matéria nos dois temas; o teste mede contraste contra o painel. */
export const ACENTO: Record<Materia, Record<TemaDaNarrativa, string>> = {
  historia: { noite: '#f0a08c', caderno: '#8c2f2a' },
  geografia: { noite: '#8fd0b4', caderno: '#24624c' },
  filosofia: { noite: '#c9b4ee', caderno: '#5b3f8c' },
  sociologia: { noite: '#efc27a', caderno: '#80500f' },
  atualidades: { noite: '#f5868a', caderno: '#a3321c' },
};
export const CASCA = {
  noite: { bg: '#14110f', painel: '#1e1a17', tinta: '#f6eee2', suave: '#c3b6a6', sobre: '#1d120d', linha: '#f6eee226' },
  caderno: { bg: '#f6f0e3', painel: '#fffaf0', tinta: '#2a2118', suave: '#65594a', sobre: '#fffaf0', linha: '#2a211826' },
} as const;

export function variaveis(materia: Materia, tema: TemaDaNarrativa): Record<string, string> {
  const c = CASCA[tema];
  return { '--nv-bg': c.bg, '--nv-painel': c.painel, '--nv-tinta': c.tinta, '--nv-suave': c.suave, '--nv-linha': c.linha, '--nv-sobre': c.sobre, '--nv-acento': ACENTO[materia][tema] };
}

export interface Ceu { alto: string; baixo: string; sol: string; forcaSol: number; ambiente: string; sombra: string; forcaAmbiente: number; estrelas: boolean }
/**
 * Céu e luz de cada ato. O caderno mantém céu claro mesmo à noite, porque o
 * título fica por cima em tinta escura; a hora aparece na cor da luz.
 */
export const CEU: Record<TemaDaNarrativa, Record<LuzDoAto, Ceu>> = {
  caderno: {
    dia: { alto: '#b9d3dc', baixo: '#f6ead0', sol: '#fff1d2', forcaSol: 2.5, ambiente: '#fff8e8', sombra: '#c9b48c', forcaAmbiente: 1.35, estrelas: false },
    tarde: { alto: '#eac79a', baixo: '#f8dfb8', sol: '#ffc784', forcaSol: 2.7, ambiente: '#ffedd0', sombra: '#b98f68', forcaAmbiente: 1.1, estrelas: false },
    noite: { alto: '#a9b7cf', baixo: '#e6d9cb', sol: '#c9d8ff', forcaSol: 1.7, ambiente: '#dfe6f5', sombra: '#8d8496', forcaAmbiente: 1.05, estrelas: false },
    guerra: { alto: '#c9b7a0', baixo: '#ecd2ad', sol: '#ffb983', forcaSol: 2, ambiente: '#efe0c9', sombra: '#8a6d55', forcaAmbiente: .95, estrelas: false },
    inverno: { alto: '#c3d2dc', baixo: '#eef0ec', sol: '#f3f7ff', forcaSol: 2.1, ambiente: '#f4f8fb', sombra: '#a9b0b5', forcaAmbiente: 1.3, estrelas: false },
  },
  noite: {
    dia: { alto: '#12283a', baixo: '#3c5d68', sol: '#ffe5b8', forcaSol: 2.2, ambiente: '#b9d2de', sombra: '#3b3428', forcaAmbiente: .85, estrelas: false },
    tarde: { alto: '#2a1826', baixo: '#8a4b34', sol: '#ffab66', forcaSol: 2.4, ambiente: '#e9b89a', sombra: '#3a2320', forcaAmbiente: .75, estrelas: false },
    noite: { alto: '#070c1a', baixo: '#1f2f4a', sol: '#a9c2ff', forcaSol: 1.35, ambiente: '#8ea6d2', sombra: '#1b1a22', forcaAmbiente: .7, estrelas: true },
    guerra: { alto: '#160d0c', baixo: '#5c2a1c', sol: '#ff9d5e', forcaSol: 1.8, ambiente: '#c89a80', sombra: '#2a1a14', forcaAmbiente: .7, estrelas: false },
    inverno: { alto: '#101a26', baixo: '#48606f', sol: '#dbe8ff', forcaSol: 1.8, ambiente: '#bcd0de', sombra: '#2c343a', forcaAmbiente: .85, estrelas: true },
  },
};
