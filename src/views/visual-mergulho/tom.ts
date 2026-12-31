import * as THREE from 'three';
import type { TemaDaNarrativa } from '../visual-narrativa/tinta';

/**
 * A luz de cada lugar. No mundo microscópico não existe céu nem hora do dia:
 * o que diz onde se está é a cor do líquido em volta. Por isso o fundo, a
 * névoa e o contorno das peças saem do mesmo tom, e só o protagonista foge dele.
 */
export interface Tom {
  /** Fundo em cima e embaixo: é também a cor da névoa que engole o que está longe. */
  alto: string; baixo: string;
  /** Clarão atrás da cena, de onde vem a contraluz. */
  clarao: string;
  /** Luz principal, à frente e no alto. */
  chave: string; forca: number;
  /** Contorno aceso das peças. */
  borda: string;
  /** Alcance da vista: distância em que a névoa toma metade da cor. */
  vista: number;
  /** Cor em que o texto se dissolve. Todas dão 5:1 ou mais com o texto claro. */
  veu: string;
}

export const TONS = {
  /** Dentro da célula: azul-petróleo fundo com luz âmbar. */
  citosol: { alto: '#123540', baixo: '#050f17', clarao: '#2f7a86', chave: '#ffe6c4', forca: 1.25, borda: '#9fe4e0', vista: 17, veu: '#0a1c26' },
  /** Dentro do vaso: vermelho denso, luz quente ao fundo do túnel. */
  sangue: { alto: '#5a1218', baixo: '#1d0508', clarao: '#d9603f', chave: '#ffdcc2', forca: 1.35, borda: '#ff9a7d', vista: 19, veu: '#2a090d' },
  /** Dentro do peito: vinho escuro, com o calor vindo de trás. */
  torax: { alto: '#3b1f33', baixo: '#0f0710', clarao: '#b9574a', chave: '#ffe3cc', forca: 1.4, borda: '#ffb59c', vista: 30, veu: '#220f1c' },
  /** Tecido nervoso: índigo, para o impulso dourado ser a única luz quente. */
  nervo: { alto: '#131a40', baixo: '#05071a', clarao: '#33489a', chave: '#dbe4ff', forca: 1.1, borda: '#8fb0ff', vista: 18, veu: '#0c102a' },
  /** Núcleo e DNA: ameixa com luz de ouro velho. */
  nucleo: { alto: '#251838', baixo: '#0b0612', clarao: '#5f3f74', chave: '#ffe7c8', forca: 1.2, borda: '#e2b6ea', vista: 17, veu: '#1a0e22' },
  /** Linfa e infecção: verde-garrafa. */
  linfa: { alto: '#143a35', baixo: '#04120f', clarao: '#4f9a80', chave: '#fff0cf', forca: 1.2, borda: '#c3efb7', vista: 18, veu: '#0b2018' },
  /** Água aberta: azul-turquesa com sol vindo de cima. */
  agua: { alto: '#155d73', baixo: '#031c28', clarao: '#5fbcc4', chave: '#f4fbff', forca: 1.25, borda: '#bdf2f2', vista: 18, veu: '#07303c' },
  /** Entre moléculas: a mesma água, com a vista curta, para as de trás se dissolverem. */
  gota: { alto: '#0f4c66', baixo: '#021722', clarao: '#3f9fb4', chave: '#f4fbff', forca: 1.2, borda: '#bdf2f2', vista: 8.5, veu: '#062a36' },
  /** Dentro do vaso da planta: luz de sol filtrada pela madeira. */
  seiva: { alto: '#4b4a1e', baixo: '#15160a', clarao: '#c9a94e', chave: '#fff3cf', forca: 1.35, borda: '#f0e2a0', vista: 11, veu: '#1c1c0c' },
  /** Bancada de laboratório à luz de lampião. */
  bancada: { alto: '#2b2a2c', baixo: '#0d0b0c', clarao: '#a9713a', chave: '#ffe2b8', forca: 1.3, borda: '#ffe9c4', vista: 26, veu: '#17120f' },
  /** Terra antes da vida: céu de tempestade sobre mar morno. */
  tempestade: { alto: '#2a2638', baixo: '#15131c', clarao: '#a8583a', chave: '#ffdcc0', forca: 1.1, borda: '#e8b08a', vista: 34, veu: '#1c1720' },
  /** Fundo do mar sem sol: azul-noite, para o fumo preto e a pluma vermelha se destacarem. */
  profundo: { alto: '#0c2c46', baixo: '#030a16', clarao: '#2a7090', chave: '#dcecff', forca: 1.2, borda: '#8cc8ea', vista: 17, veu: '#081622' },
  /** Campo aberto de manhã: céu claro ao fundo e luz quente rente ao chão. */
  campo: { alto: '#3a6d8c', baixo: '#1c2b22', clarao: '#eec48a', chave: '#fff0d2', forca: 1.55, borda: '#ffe9c0', vista: 36, veu: '#12242b' },
  /** Dentro da mata: verde fundo com o sol furando a copa. */
  mata: { alto: '#2a5a4a', baixo: '#0b1b14', clarao: '#cdbb6e', chave: '#fff2cc', forca: 1.5, borda: '#e6f2b4', vista: 26, veu: '#0c2019' },
  /** Estrada ao meio-dia: ar limpo, para se ver o fim da reta. Na Mecânica a névoa curta apagava o carro. */
  ceu: { alto: '#3f86b8', baixo: '#20384a', clarao: '#b8dcee', chave: '#fff6e2', forca: 1.6, borda: '#e2f4ff', vista: 44, veu: '#0e2738' },
  /** Fim de tarde: sol baixo atrás das coisas em movimento. */
  tarde: { alto: '#7a4660', baixo: '#2a1a24', clarao: '#ffae62', chave: '#ffe4c0', forca: 1.55, borda: '#ffd2a0', vista: 42, veu: '#2a1520' },
  /** Noite clara: céu azul-marinho, com os vetores como a luz mais forte. */
  noite: { alto: '#1c2f5c', baixo: '#0a1020', clarao: '#4a6fae', chave: '#e4ecff', forca: 1.35, borda: '#b4ccff', vista: 40, veu: '#0c1630' },
  /** Amanhecer: lilás em cima, rosa no horizonte. */
  aurora: { alto: '#54568e', baixo: '#1e1c34', clarao: '#f0a8a0', chave: '#fff0e4', forca: 1.5, borda: '#ffd8d0', vista: 42, veu: '#1c1a34' },
} as const satisfies Record<string, Tom>;
export type NomeDoTom = keyof typeof TONS;

/** Som e véu saem do tom; o tema claro abre a névoa sem trocar a cor do lugar. */
export function luzDoTom(nome: NomeDoTom, tema: TemaDaNarrativa) {
  const t: Tom = TONS[nome], c = (h: string) => new THREE.Color(h), abre = tema === 'caderno';
  const clarao = c(t.clarao), alto = c(t.alto), baixo = c(t.baixo);
  if (abre) { alto.lerp(clarao, .08); baixo.lerp(alto, .1); } else { clarao.multiplyScalar(.7); alto.multiplyScalar(.7); }
  return { alto, baixo, clarao, chave: c(t.chave).multiplyScalar(t.forca * (abre ? 1 : .88)), borda: c(t.borda), vista: t.vista * (abre ? 1.1 : 1) };
}
