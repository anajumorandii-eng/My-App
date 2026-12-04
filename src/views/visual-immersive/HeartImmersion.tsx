import ComparisonImmersion from './ComparisonImmersion';
import { diagramChapter } from './comparisonChapter';
import { paintHeart, type HeartView } from './heartDrawing';

const chapter = diagramChapter<HeartView>('Coração e vasos sanguíneos', [
  {
    model: 'chambers',
    title: ['O coração', 'em circuito.'],
    rail: 'Câmaras',
    text: 'Os átrios recebem o sangue. Os ventrículos o impulsionam para fora do coração. Siga a hemácia entre as câmaras.',
    number: '4', unit: 'Câmaras cardíacas',
    label: 'Septo cardíaco',
    detail: 'O septo separa os lados do coração. Na vista de frente, o lado direito aparece à esquerda de quem olha. Azul indica menos O₂ e vinho indica mais O₂.',
    diagram: 'Coração em vista frontal, com os átrios acima dos ventrículos, separados pelo septo.',
    predict: { question: 'Para onde vai o sangue que sai do ventrículo direito?', options: ['Para os pulmões', 'Para os tecidos do corpo'], right: 0, why: 'As artérias pulmonares levam o sangue do ventrículo direito aos pulmões.' },
  },
  {
    model: 'lungs',
    title: ['O caminho', 'até os pulmões.'],
    rail: 'Pulmões',
    text: 'O sangue sai do ventrículo direito, ganha O₂ nos capilares pulmonares e volta pelas veias pulmonares ao átrio esquerdo.',
    number: 'O₂', unit: 'Entra no sangue',
    label: 'Capilares pulmonares',
    detail: 'Nos capilares que passam pelos alvéolos, o O₂ entra no sangue e o CO₂ passa para o ar alveolar.',
    diagram: 'Circuito pulmonar do ventrículo direito aos pulmões e dos pulmões ao átrio esquerdo.',
    predict: { question: 'Que vaso leva o sangue do ventrículo esquerdo aos tecidos?', options: ['A veia cava', 'A aorta'], right: 1, why: 'A aorta é a primeira artéria da circulação sistêmica. As veias cavas retornam ao átrio direito.' },
  },
  {
    model: 'tissues',
    title: ['Do coração', 'aos tecidos.'],
    rail: 'Tecidos',
    text: 'O ventrículo esquerdo envia sangue à aorta. Depois de entregar O₂ aos tecidos, ele volta pelas veias cavas ao átrio direito.',
    number: 'O₂', unit: 'Passa para os tecidos',
    label: 'Capilares dos tecidos',
    detail: 'Nos capilares sistêmicos, o sangue entrega O₂ aos tecidos e recebe CO₂ antes de retornar ao coração.',
    diagram: 'Circuito sistêmico do ventrículo esquerdo aos tecidos e dos tecidos ao átrio direito.',
    predict: { question: 'Quando um ventrículo contrai, o que impede o refluxo para o átrio?', options: ['A valva entre as duas câmaras', 'O septo entre os dois ventrículos'], right: 0, why: 'A pressão ventricular fecha a valva atrioventricular. O septo separa os lados do coração.' },
  },
  {
    model: 'valves',
    title: ['As valvas', 'fecham a volta.'],
    rail: 'Valvas',
    text: 'Na contração dos ventrículos, a tricúspide e a mitral fecham. O sangue segue para as artérias quando as valvas de saída abrem.',
    number: 'AV', unit: 'Valvas atrioventriculares',
    label: 'Tricúspide e mitral',
    detail: 'A tricúspide fica entre o átrio e o ventrículo direitos. A mitral fica entre o átrio e o ventrículo esquerdos. A diferença de pressão abre ou fecha as valvas.',
    diagram: 'Valvas tricúspide e mitral fechadas, com fluxo de saída dos ventrículos.',
    predict: { question: 'Com a mesma vazão, o que acontece com a velocidade média se a área total cair à metade?', options: ['Cai à metade', 'Dobra'], right: 1, why: 'Com vazão constante, a velocidade média é a vazão dividida pela área transversal total.' },
  },
  {
    model: 'wideBed',
    title: ['Nos capilares,', 'a área importa.'],
    rail: 'Capilares',
    text: 'Os capilares são estreitos, mas juntos formam uma grande área transversal. Com a mesma vazão, o sangue passa mais devagar pela rede mais ampla.',
    number: '1×', unit: 'Velocidade de referência',
    label: 'Área transversal total',
    detail: 'Os canais têm a mesma seção no desenho. Com oito canais em paralelo, a área total é o dobro da área em quatro canais.',
    diagram: 'Oito canais capilares em paralelo, com a velocidade de referência.',
  },
], 'Área 8×', {
  model: 'narrowBed', option: 'Área 4×',
  number: '2×', unit: 'Velocidade relativa',
  text: 'Com quatro canais em vez de oito, a área total cai à metade. Mantida a vazão, a velocidade média dobra.',
  label: 'Área reduzida à metade',
  detail: 'A comparação isola o efeito da área sobre a velocidade média: v = Q/A, com Q constante.',
  diagram: 'Quatro canais capilares em paralelo, com o dobro da velocidade média à mesma vazão.',
});

export default function HeartImmersion() {
  return <ComparisonImmersion
    chapter={chapter}
    draw={paintHeart}
    indicator="Sistema circulatório"
    materia="biologia"
    object="coração"
    footNote="Azul: menos O₂ · vinho: mais O₂"
  />;
}
