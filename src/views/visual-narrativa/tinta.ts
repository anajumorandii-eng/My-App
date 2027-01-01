import type { LuzDoAto, Narrativa } from './tipos';
import type { Mergulho } from '../visual-mergulho/tipos';

export type TemaDaNarrativa = 'noite' | 'caderno';
type Materia = Narrativa['materia'] | Mergulho['materia'];

/** Acento por matéria nos dois temas; o teste mede contraste contra o painel. */
export const ACENTO: Record<Materia, Record<TemaDaNarrativa, string>> = {
  historia: { noite: '#f0a08c', caderno: '#8c2f2a' },
  geografia: { noite: '#8fd0b4', caderno: '#24624c' },
  filosofia: { noite: '#c9b4ee', caderno: '#5b3f8c' },
  sociologia: { noite: '#efc27a', caderno: '#80500f' },
  atualidades: { noite: '#f5868a', caderno: '#a3321c' },
  literatura: { noite: '#eba4c4', caderno: '#8a2d58' },
  entendimento: { noite: '#9fd8cf', caderno: '#1f6a64' }, gramatica: { noite: '#e8b98a', caderno: '#8a4a1e' }, redacao: { noite: '#f2a8b0', caderno: '#98303e' }, ingles: { noite: '#a8c4f0', caderno: '#2a4a8a' },
  biologia: { noite: '#c5e58c', caderno: '#2c6847' }, quimica: { noite: '#eda57a', caderno: '#8c4519' }, fisica: { noite: '#93b9ff', caderno: '#2a55a5' }, matematica: { noite: '#ffd07a', caderno: '#7a5410' },
};
export const CASCA = {
  noite: { bg: '#14110f', painel: '#1e1a17', tinta: '#f6eee2', suave: '#c3b6a6', sobre: '#1d120d', linha: '#f6eee226' },
  caderno: { bg: '#f6f0e3', painel: '#fffaf0', tinta: '#2a2118', suave: '#65594a', sobre: '#fffaf0', linha: '#2a211826' },
} as const;

export function variaveis(materia: Materia, tema: TemaDaNarrativa): Record<string, string> {
  const c = CASCA[tema];
  return { '--nv-bg': c.bg, '--nv-painel': c.painel, '--nv-tinta': c.tinta, '--nv-suave': c.suave, '--nv-linha': c.linha, '--nv-sobre': c.sobre, '--nv-acento': ACENTO[materia][tema] };
}

export interface Ceu { alto: string; /** Névoa do horizonte: onde o chão, a foto e a distância se encontram. */ baixo: string; /** Cor sobre a foto do céu. */ tinge: string; sol: string; forcaSol: number; ambiente: string; sombra: string; forcaAmbiente: number; estrelas: boolean }
/** Céu e luz de cada ato. O sol é o da foto; aqui ficam a hora, a força e a névoa. */
export const CEU: Record<TemaDaNarrativa, Record<LuzDoAto, Ceu>> = {
  caderno: {
    dia: { alto: '#3f78c4', baixo: '#b3cbe2', tinge: '#c4dcfa', sol: '#ffedd0', forcaSol: 3.7, ambiente: '#d6e4f7', sombra: '#7d7458', forcaAmbiente: .62, estrelas: false },
    tarde: { alto: '#8fa4c0', baixo: '#dcb48a', tinge: '#ffd4a4', sol: '#ffab5c', forcaSol: 3.9, ambiente: '#ecd2ba', sombra: '#7a5c40', forcaAmbiente: .56, estrelas: false },
    noite: { alto: '#1d3357', baixo: '#5f7690', tinge: '#5e6f96', sol: '#a9c2f5', forcaSol: 1.7, ambiente: '#8fa8d6', sombra: '#2c2e3a', forcaAmbiente: .5, estrelas: true },
    guerra: { alto: '#8f8a84', baixo: '#a99c8c', tinge: '#d8c8b6', sol: '#ffcf9f', forcaSol: 2.2, ambiente: '#cfc6bb', sombra: '#5c4c3d', forcaAmbiente: .6, estrelas: false },
    inverno: { alto: '#b9c1c8', baixo: '#ccd3d8', tinge: '#eaf1f8', sol: '#f3f3f5', forcaSol: 1.9, ambiente: '#e3eaf1', sombra: '#8f979d', forcaAmbiente: .72, estrelas: false },
    espaco: { alto: '#04060f', baixo: '#080d1d', tinge: '#0a1020', sol: '#fff4e0', forcaSol: 3.2, ambiente: '#7d8fb8', sombra: '#10131f', forcaAmbiente: .55, estrelas: true },
  },
  noite: {
    dia: { alto: '#2b4168', baixo: '#5c6b7a', tinge: '#6f84a8', sol: '#ffe2b4', forcaSol: 2.2, ambiente: '#9fb4d2', sombra: '#3b3428', forcaAmbiente: .5, estrelas: false },
    tarde: { alto: '#2f3347', baixo: '#855a42', tinge: '#a5705a', sol: '#ff9a50', forcaSol: 2.5, ambiente: '#c79a80', sombra: '#3a2320', forcaAmbiente: .45, estrelas: false },
    noite: { alto: '#0b1526', baixo: '#22314a', tinge: '#26375c', sol: '#9db8f2', forcaSol: 1.15, ambiente: '#6f88ba', sombra: '#14141c', forcaAmbiente: .3, estrelas: true },
    guerra: { alto: '#2a2220', baixo: '#5a4234', tinge: '#6e564a', sol: '#ff9d5e', forcaSol: 1.6, ambiente: '#a5846f', sombra: '#2a1a14', forcaAmbiente: .45, estrelas: false },
    inverno: { alto: '#2c3a4a', baixo: '#5b6873', tinge: '#66788c', sol: '#dbe8ff', forcaSol: 1.4, ambiente: '#a3b5c6', sombra: '#2c343a', forcaAmbiente: .5, estrelas: false },
    espaco: { alto: '#04060f', baixo: '#080d1d', tinge: '#0a1020', sol: '#fff4e0', forcaSol: 3.2, ambiente: '#7d8fb8', sombra: '#10131f', forcaAmbiente: .55, estrelas: true },
  },
};

/** Cor em que o texto se dissolve: a sombra da própria luz do ato. Todas dão 5:1 ou mais com o texto claro. */
export const VEU: Record<LuzDoAto, string> = { dia: '#5a5140', tarde: '#7d4f2d', noite: '#18223a', guerra: '#4a3c31', inverno: '#47535f', espaco: '#0c1428' };
