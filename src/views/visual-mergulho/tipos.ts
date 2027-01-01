import type { Vivo } from './vivo';
import type { NomeDoTom } from './tom';
import type { NomeDoOrgao } from './orgaos';

export type Ponto = readonly [number, number, number];

/** Um nome na cena que a câmera visita. `em` aceita um ponto fixo ou o nome de uma peça que se move. */
export interface Detalhe { t: string; em: Ponto | string; nota: string; /** Distância da câmera no plano fechado. */ d?: number }

/** Onde a câmera está (`de`) e para onde olha (`para`) num instante do ato; `u` vai de 0 a 1. */
export interface Plano { u: number; de: Ponto; para: Ponto }

/** Monta um lugar e devolve como ele muda. `fase` anda 0→1 no primeiro ato que usa o lugar, 1→2 no segundo. */
export type Lugar = (v: Vivo) => (tempo: number, fase: number, d: number) => void;

export interface AtoVivo {
  trilho: string;
  quando: string;
  onde: string;
  titulo: readonly [string, string];
  texto: string;
  /** Texto do botão que leva ao ato seguinte; vazio no último. */
  gancho: string;
  tom: NomeDoTom;
  /**
   * Atos vizinhos com a mesma função são o mesmo lugar: a câmera só muda de
   * plano e o processo continua de onde estava, em vez de recomeçar.
   */
  lugar: Lugar;
  /** Segundos em que a ação do ato se completa. */
  dura?: number;
  planos: readonly Plano[];
  /** Momento que melhor explica o ato, para quem pediu menos movimento. */
  retrato?: number;
  rotulos?: readonly Detalhe[];
  /** Pergunta sobre o que o próximo ato vai mostrar. */
  previsao?: { pergunta: string; opcoes: readonly [string, string]; certa: 0 | 1; porque: string };
}

export interface Mergulho {
  id: string;
  materia: 'biologia' | 'quimica' | 'fisica' | 'matematica' | 'atualidades';
  nome: string;
  /** Malhas de `public/visual/orgaos` que os lugares usam. */
  orgaos?: readonly NomeDoOrgao[];
  atos: readonly AtoVivo[];
  fecho: string;
}
