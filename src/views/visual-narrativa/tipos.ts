import type { Kit } from './cenario';

/** Hora e clima do ato. Muda céu, neblina, luz e cor da cena. */
export type LuzDoAto = 'dia' | 'tarde' | 'noite' | 'guerra' | 'inverno' | 'espaco';
export type ChaoDoAto = 'grama' | 'areia' | 'neve' | 'lama' | 'cidade' | 'mata' | 'mar' | 'palco' | 'mapa' | 'pedra' | 'espaco';
/** O que se vê além da ação. Em `palco`, é a sala em volta. */
export type FundoDoAto = 'colinas' | 'campos' | 'dunas' | 'montanhas' | 'serra' | 'sertao' | 'andes' | 'floresta' | 'devastado' | 'casario' | /** O casario de hoje, sem carroça nem poço. */ 'bairro' | /** Casas de barro e palmeiras do Oriente Médio, sem templo grego. */ 'oriente' | 'metropole' | 'fabricas' | 'antiga' | 'mar' | 'costa' | 'nada' | 'gabinete' | 'palacio' | 'nave' | 'moderno' | 'galpao' | 'pedra';
export type SomDoAto = 'vento' | 'mar' | 'passaros' | 'grilos' | 'multidao' | 'fogo' | 'artilharia' | 'chuva' | 'sino' | 'maquinas' | 'trem' | 'tambor' | 'mata' | /** Dentro do corpo: líquido abafado. */ 'dentro' | /** O coração, ouvido de dentro do vaso. */ 'pulso';
/** Um ponto da cena que a câmera visita e que se toca para saber mais. */
export interface Detalhe { t: string; em: Ponto; /** O que olhar ali e o que aquilo significa no capítulo. */ nota: string; /** Distância da câmera no plano fechado. */ d?: number }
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
  /** Retângulo sem mato (x, z, meia largura, meia profundidade): escavação, pátio, roça. */
  limpo?: readonly [number, number, number, number];
  luz: LuzDoAto;
  chao: ChaoDoAto;
  fundo?: FundoDoAto;
  /** Sons do lugar; sem isto, saem do chão e da luz. */
  som?: readonly SomDoAto[];
  /** `ang` em graus, 0 olhando de frente (sul); `alt` é a elevação em graus. */
  camera?: { ang?: number; alt?: number; dist?: number; alvo?: Ponto };
  /** Nomes na cena. No máximo quatro: acima disso eles disputam o espaço. */
  rotulos?: readonly Detalhe[];
  cena: (k: Kit) => void;
}

export interface Narrativa {
  id: string;
  materia: 'historia' | 'geografia' | 'filosofia' | 'sociologia' | 'atualidades' | 'literatura' | 'entendimento' | 'gramatica' | 'redacao' | 'ingles' | 'biologia';
  /** Nome da história, dito no convite para assistir. */
  nome: string;
  atos: readonly Ato[];
  /** A tese do capítulo em uma frase, mostrada quando o último ato termina. */
  fecho: string;
}
