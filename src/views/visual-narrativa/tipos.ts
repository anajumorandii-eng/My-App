import type { Kit } from './kit';

/** Hora e clima do ato. Muda céu, neblina, luz e cor da cena. */
export type LuzDoAto = 'dia' | 'tarde' | 'noite' | 'guerra' | 'inverno';
export type ChaoDoAto = 'grama' | 'areia' | 'neve' | 'lama' | 'cidade' | 'mata' | 'mar' | 'palco' | 'mapa';
export type Ponto = readonly [number, number, number];

/** Um lugar e um momento da história, montado como cenário em miniatura. */
export interface Ato {
  /** Nome curto no trilho de atos. */
  trilho: string;
  quando: string;
  onde: string;
  titulo: readonly [string, string];
  /** Narração. Sai do conteúdo do capítulo; nada de fato que ele não sustente. */
  texto: string;
  /** Pergunta ou deixa que leva ao ato seguinte; é o texto do botão. */
  gancho: string;
  luz: LuzDoAto;
  chao: ChaoDoAto;
  /** `ang` em graus, 0 olhando de frente (sul); `alt` é a elevação em graus. */
  camera?: { ang?: number; alt?: number; dist?: number; alvo?: Ponto };
  /** Nomes na cena. No máximo quatro: acima disso eles disputam o espaço. */
  rotulos?: readonly { t: string; em: Ponto }[];
  cena: (k: Kit) => void;
}

export interface Narrativa {
  id: string;
  materia: 'historia' | 'geografia' | 'filosofia' | 'sociologia' | 'atualidades';
  /** Nome da história, dito no convite para assistir. */
  nome: string;
  atos: readonly Ato[];
  /** A tese do capítulo em uma frase, mostrada quando o último ato termina. */
  fecho: string;
}
