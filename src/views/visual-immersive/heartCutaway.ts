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
  { label: 'Tricúspide', point: [.272, .547], detail: 'Valva atrioventricular direita (3 cúspides). Abre no enchimento e fecha na contração ventricular para impedir o refluxo ao átrio direito.' },
  { label: 'Mitral', point: mitralPoint, detail: 'Valva atrioventricular esquerda (bicúspide). Abre no enchimento e fecha na contração ventricular; as cordas tendíneas evitam que seus folhetos se invertam.' },
  { label: 'Pulmonar', point: [.462, .426], detail: 'Valva semilunar de saída do ventrículo direito. Abre na ejeção para o sangue subir ao tronco pulmonar e fecha no relaxamento para impedir retorno.' },
  { label: 'Aórtica', point: [.564, .464], detail: 'Valva semilunar de saída do ventrículo esquerdo. Abre quando a pressão ventricular supera a da aorta e fecha no relaxamento.' },
  { label: 'Cordas tendíneas', point: [.712, .619], detail: 'Ligam os folhetos das valvas atrioventriculares aos músculos papilares. Ao tensionar as cordas durante a sístole, mantêm a vedação.' },
];
