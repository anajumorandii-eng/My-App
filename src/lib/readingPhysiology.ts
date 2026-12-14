import type { PrintCoverContext } from './printCoverSpec';

export const physiologyEditorial = {
  combined: {
    title: 'Circulação e respiração',
    deck: 'Do ar inspirado ao oxigênio nos tecidos.',
    art: '/reading/editorial/fisiologia-cardiopulmonar.webp',
    mapTitle: 'O caminho do oxigênio',
    steps: [
      ['Ventilação', 'O ar chega aos alvéolos.'],
      ['Difusão', 'O oxigênio passa dos alvéolos para o sangue.'],
      ['Transporte', 'O sangue leva o oxigênio aos tecidos.'],
    ],
  },
  circulation: {
    title: 'Coração e vasos sanguíneos',
    deck: 'Como o sangue circula entre o coração, os pulmões e os tecidos.',
    art: '/reading/editorial/fisiologia-circulacao.webp',
    mapTitle: 'Os trajetos do sangue',
    steps: [
      ['Do coração aos pulmões', 'O sangue sai do ventrículo direito e segue pelas artérias pulmonares.'],
      ['Dos pulmões ao coração', 'O sangue oxigenado volta ao átrio esquerdo pelas veias pulmonares.'],
      ['Do coração aos tecidos', 'O ventrículo esquerdo bombeia sangue para a aorta.'],
    ],
  },
  respiration: {
    title: 'Fisiologia da respiração',
    deck: 'Da renovação do ar à troca de gases nos pulmões.',
    art: '/reading/editorial/fisiologia-respiracao.webp',
    mapTitle: 'Do ar ao sangue',
    steps: [
      ['Inspiração', 'O ar entra pelas vias respiratórias.'],
      ['Alvéolos', 'O ar chega à superfície onde ocorrem as trocas gasosas.'],
      ['Capilares', 'O oxigênio passa para o sangue e o dióxido de carbono passa para os alvéolos.'],
    ],
  },
} as const;

export type ReadingPhysiology = keyof typeof physiologyEditorial;

function normalizedScope({ topic, subtopic }: PrintCoverContext) {
  return [topic, subtopic].filter(Boolean).join(' ')
    .normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function readingPhysiology(context: PrintCoverContext): ReadingPhysiology | undefined {
  const scope = normalizedScope(context);
  const combined = /\bcirculacao e respiracao\b/.test(scope);
  const circulation = /\b(coracao e vasos sanguineos|circulacao sanguinea|fisiologia cardiovascular|sistema cardiovascular)\b/.test(scope);
  const respiration = /\b(fisiologia da respiracao|respiracao pulmonar|sistema respiratorio)\b/.test(scope);
  if (combined || (circulation && respiration)) return 'combined';
  if (circulation) return 'circulation';
  if (respiration) return 'respiration';
  return undefined;
}

export function isBotanicalReading(context: PrintCoverContext) {
  return /\b(botanic[ao]|plantas?|vegetal|vegetais|folhas?|seiva|estomatos?)\b/.test(normalizedScope(context));
}
