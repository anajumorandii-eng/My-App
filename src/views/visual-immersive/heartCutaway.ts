export type HeartView = 'chambers' | 'lungs' | 'tissues' | 'valves' | 'wideBed' | 'narrowBed';
type Point = readonly [number, number];
/** Pontos de 0 a 1 na ilustração em corte (`heart-atlas-cutaway.webp`). */
export interface Landmark { label: string; point: Point; detail: string }

export const mitralPoint: Point = [.703, .475];

export const chambers: readonly Landmark[] = [
  { label: 'Átrio direito', point: [.225, .425], detail: 'Recebe pelas veias cavas o sangue que volta do corpo e o encaminha ao ventrículo direito.' },
  { label: 'Ventrículo direito', point: [.315, .678], detail: 'Envia sangue ao tronco pulmonar. Na vista de frente, aparece do lado esquerdo da imagem.' },
  { label: 'Átrio esquerdo', point: [.705, .358], detail: 'Recebe o sangue oxigenado pelas veias pulmonares e o encaminha ao ventrículo esquerdo.' },
  { label: 'Ventrículo esquerdo', point: [.706, .706], detail: 'Envia sangue à aorta. Observe a parede muscular espessa em volta da cavidade.' },
];

export const valves: readonly Landmark[] = [
  { label: 'Tricúspide', point: [.272, .547], detail: 'Separa o átrio e o ventrículo direitos. Fecha na contração do ventrículo para impedir o retorno ao átrio.' },
  { label: 'Mitral', point: mitralPoint, detail: 'Separa o átrio e o ventrículo esquerdos. As cordas tendíneas ajudam a impedir que seus folhetos se invertam durante a contração.' },
  { label: 'Cordas tendíneas', point: [.712, .619], detail: 'Ligam os folhetos das valvas atrioventriculares aos músculos papilares. Ao tensionar as cordas, os músculos ajudam a manter a vedação.' },
];
