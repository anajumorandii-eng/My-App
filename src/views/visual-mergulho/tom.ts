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
  /** Tecido nervoso: índigo, para o impulso dourado ser a única luz quente. */
  nervo: { alto: '#1b2555', baixo: '#080a1e', clarao: '#4a63b8', chave: '#dbe4ff', forca: 1.1, borda: '#8fb0ff', vista: 18, veu: '#0c102a' },
  /** Núcleo e DNA: ameixa com luz de ouro velho. */
  nucleo: { alto: '#2b1a3c', baixo: '#0d0714', clarao: '#74477f', chave: '#ffe7c8', forca: 1.2, borda: '#e2b6ea', vista: 17, veu: '#1a0e22' },
  /** Linfa e infecção: verde-garrafa. */
  linfa: { alto: '#143a35', baixo: '#04120f', clarao: '#4f9a80', chave: '#fff0cf', forca: 1.2, borda: '#c3efb7', vista: 18, veu: '#0b2018' },
  /** Água aberta: azul-turquesa com sol vindo de cima. */
  agua: { alto: '#155d73', baixo: '#031c28', clarao: '#5fbcc4', chave: '#f4fbff', forca: 1.25, borda: '#bdf2f2', vista: 18, veu: '#07303c' },
  /** Fonte hidrotermal: quase breu, com calor embaixo. */
  abismo: { alto: '#0f2230', baixo: '#1c0f0d', clarao: '#c4602c', chave: '#ffd2a0', forca: 1.15, borda: '#ffb27a', vista: 16, veu: '#160f12' },
} as const satisfies Record<string, Tom>;
export type NomeDoTom = keyof typeof TONS;

/** Som e véu saem do tom; o tema claro abre a névoa sem trocar a cor do lugar. */
export function luzDoTom(nome: NomeDoTom, tema: TemaDaNarrativa) {
  const t: Tom = TONS[nome], c = (h: string) => new THREE.Color(h), abre = tema === 'caderno';
  const clarao = c(t.clarao), alto = c(t.alto), baixo = c(t.baixo);
  if (abre) { alto.lerp(clarao, .14); baixo.lerp(alto, .16); } else { clarao.multiplyScalar(.7); alto.multiplyScalar(.7); }
  return { alto, baixo, clarao, chave: c(t.chave).multiplyScalar(t.forca * (abre ? 1 : .88)), borda: c(t.borda), vista: t.vista * (abre ? 1.1 : 1) };
}
