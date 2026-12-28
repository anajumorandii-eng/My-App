import type { AtlasMark } from './atlasMarks';

/**
 * Etiquetas por ilustração. Moram aqui, e não em cada etapa, porque 78 artes
 * atendem 127 etapas: repetidas na etapa, corrigir uma âncora exigiria achar
 * todas as cópias. A etapa que precisa de outra leitura declara `marks`.
 */
const label = (text: string, atX: number, atY: number, toX: number, toY: number): AtlasMark => ({ text, at: [atX, atY], to: [toX, toY] });

export const ATLAS_LABELS: Readonly<Record<string, readonly AtlasMark[]>> = {
  '/visual-assets/photosynthesis-atlas.webp': [
    label('CO₂', .12, .49, .06, .3),
    label('Água', .1, .77, .06, .97),
    label('Tilacoide', .55, .6, .52, .97),
    label('Estroma', .34, .72, .3, .95),
    label('Glicose', .91, .6, .94, .38),
    label('O₂', .9, .84, .92, .97),
  ],
  '/visual-assets/anatomy-atlas/elbow.webp': [
    label('Bíceps', .42, .16, .7, .05),
    label('Tríceps', .1, .2, .06, .72),
    label('Úmero', .26, .3, .1, .92),
    label('Tendão', .46, .54, .74, .38),
    label('Ulna', .5, .74, .34, .98),
  ],
  '/visual-assets/anatomy-atlas/neuron.webp': [
    label('Dendrito', .22, .24, .28, -.3),
    label('Corpo celular', .15, .48, .1, 1.3),
    label('Bainha de mielina', .51, .51, .5, -.3),
    label('Nó de Ranvier', .656, .51, .6, 1.3),
    label('Terminal', .955, .35, .9, -.3),
  ],
  '/visual-assets/anatomy-atlas/reflex.webp': [
    label('Substância cinzenta', .2, .45, .14, -.12),
    label('Substância branca', .32, .18, .4, -.12),
    label('Gânglio sensitivo', .65, .4, .72, -.02),
    label('Raiz ventral', .52, .72, .56, 1.08),
    label('Nervo misto', .78, .6, .86, 1.04),
  ],
  '/visual-assets/anatomy-atlas/brain.webp': [
    label('Córtex', .2, .25, .1, .04),
    label('Corpo caloso', .48, .33, .84, .04),
    label('Hipotálamo', .43, .57, .12, .8),
    label('Hipófise', .38, .74, .22, .97),
    label('Cerebelo', .72, .7, .88, .94),
  ],
  '/visual-assets/anatomy-atlas/pancreas.webp': [
    label('Duodeno', .06, .5, .08, -.1),
    label('Ilhotas pancreáticas', .6, .4, .5, -.04),
    label('Cauda', .94, .2, .86, -.04),
    label('Cabeça do pâncreas', .25, .62, .7, .9),
  ],
  '/visual-assets/anatomy-atlas/reproductive.webp': [
    label('Tuba uterina', .14, .19, .14, .04),
    label('Ovário', .82, .45, .9, .66),
    label('Endométrio', .42, .28, .54, .02),
    label('Miométrio', .36, .42, .14, .66),
    label('Colo do útero', .5, .7, .78, .84),
  ],
  '/visual-assets/anatomy-atlas/lymph.webp': [
    label('Vaso aferente', .36, .08, .22, .02),
    label('Folículo linfoide', .3, .315, .06, .1),
    label('Medula', .48, .68, .3, 1.04),
    label('Vaso eferente', .82, .9, .92, .74),
  ],
  '/visual-assets/anatomy-atlas/eye.webp': [
    label('Córnea', .04, .5, .08, .08),
    label('Íris', .13, .42, .08, .94),
    label('Cristalino', .24, .52, .3, 1.06),
    label('Retina', .7, .26, .84, .1),
    label('Nervo óptico', .88, .56, .88, .84),
  ],
  '/visual-assets/anatomy-atlas/ear.webp': [
    label('Tímpano', .47, .5, .4, .92),
    label('Ossículos', .52, .34, .48, .02),
    label('Cóclea', .83, .46, .86, .94),
    label('Canais semicirculares', .7, .22, .76, -.05),
    label('Nervo coclear', .93, .3, .94, .1),
  ],
  '/visual-assets/anatomy-atlas/lungs.webp': [
    label('Traqueia', .5, .16, .28, .02),
    label('Brônquio', .57, .4, .74, .03),
    label('Bronquíolos', .33, .7, .06, .98),
    label('Diafragma', .5, .86, .5, 1.03),
  ],
  '/visual-assets/anatomy-atlas/alveolus.webp': [
    label('Bronquíolo', .2, .14, .42, .03),
    label('Ar alveolar', .5, .45, .84, .06),
    label('Capilar', .7, .88, .92, .96),
    label('Hemácia', .22, .815, .1, .97),
    label('Epitélio fino', .765, .3, .94, .28),
  ],
  '/visual-assets/anatomy-atlas/digestion.webp': [
    label('Esôfago', .56, .08, .86, .02),
    label('Fígado', .24, .2, -.2, .1),
    label('Estômago', .74, .24, 1.22, .2),
    label('Vesícula biliar', .25, .315, -.26, .36),
    label('Pâncreas', .56, .425, 1.24, .42),
    label('Intestino grosso', .13, .6, -.28, .62),
    label('Intestino delgado', .62, .64, 1.28, .66),
    label('Reto', .47, .88, 1, .92),
  ],
  '/visual-assets/anatomy-atlas/kidney.webp': [
    label('Córtex', .22, .3, -.02, .12),
    label('Pirâmide renal', .5, .15, .86, .02),
    label('Cálice', .505, .25, 1.08, .22),
    label('Pelve renal', .62, .5, -.06, .92),
    label('Artéria renal', .82, .42, 1.18, .38),
    label('Veia renal', .85, .49, 1.18, .56),
    label('Ureter', .73, .82, 1.08, .84),
  ],
  '/visual-assets/anatomy-atlas/nephron.webp': [
    label('Artéria', .085, .2, .02, .62),
    label('Glomérulo', .22, .27, .16, -.04),
    label('Cápsula de Bowman', .31, .34, .22, .6),
    label('Túbulo proximal', .45, .16, .5, 0),
    label('Alça de Henle', .56, .93, .3, .97),
    label('Túbulo distal', .7, .16, .74, .02),
    label('Ducto coletor', .905, .55, .8, .8),
  ],
};

export const atlasLabels = (art: string): readonly AtlasMark[] | undefined => ATLAS_LABELS[art];
