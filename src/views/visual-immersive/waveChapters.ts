import type { ImmersivePhase } from './immersiveStage';

export type WaveKey = 'som' | 'eco' | 'pulsos' | 'difracao' | 'interferencia' | 'corda' | 'tubo' | 'doppler';

type WavePhase = ImmersivePhase & { model: number; diagram: string };
type Comparison = Pick<WavePhase, 'model' | 'number' | 'unit' | 'text' | 'detail' | 'diagram'> & { label: string; option: string };
export interface WaveChapter {
  eyebrow: string;
  phases: WavePhase[];
  comparison: Comparison;
  initialOption: string;
}

type PhaseInput = Pick<WavePhase, 'title' | 'rail' | 'text' | 'detail' | 'number' | 'unit' | 'model' | 'diagram' | 'predict'> & { label: string };
function chapter(eyebrow: string, phases: PhaseInput[], initialOption: string, comparison: Comparison): WaveChapter {
  return {
    eyebrow, initialOption, comparison,
    phases: phases.map((item, index) => ({
      ...item, kicker: `${String(index + 1).padStart(2, '0')} / ${item.rail}`,
      action: index === phases.length - 1 ? 'Rever a cena' : index === phases.length - 2 ? 'Comparar os casos' : 'Avançar',
    })),
  };
}

export const WAVE_CHAPTERS: Record<WaveKey, WaveChapter> = {
  som: chapter('Som e suas propriedades', [
    { title: ['O ar', 'oscila.'], rail: 'Propagação', number: '340', unit: 'm/s · neste exemplo', model: 1, label: 'Compressão',
      diagram: 'Uma membrana vibra no início de um tubo. Regiões com maior e menor densidade de partículas se propagam pelo ar.',
      text: 'A membrana empurra o ar e volta. As partículas oscilam na direção da propagação, formando compressões e rarefações.',
      detail: 'As regiões comprimidas avançam. As partículas de ar oscilam em torno de suas posições médias.',
      predict: { question: 'Se apenas a frequência dobrar, o que acontece à distância entre compressões?', options: ['Cai pela metade', 'Dobra'], right: 0, why: 'No mesmo meio a velocidade se mantém. Por v = λf, dobrar f divide λ por dois.' } },
    { title: ['Mais ciclos,', 'menos espaço.'], rail: 'Frequência', number: '0,50 m', unit: 'λ a 680 Hz', model: 2, label: 'Frentes mais próximas',
      diagram: 'A mesma membrana emite o dobro de ciclos por segundo. A distância entre regiões de alta densidade cai pela metade.',
      text: 'A fonte passou de 340 para 680 Hz. No mesmo ar, o som ficou mais agudo e as compressões se aproximaram.',
      detail: 'A altura do som depende da frequência. A amplitude de oscilação é outra grandeza.' },
    { title: ['Grave', 'ou agudo?'], rail: 'Compare', number: '1,00 m', unit: 'λ a 340 Hz', model: 1, label: 'Distância entre frentes',
      diagram: 'Com 340 Hz, o espaço entre duas compressões equivalentes é um metro.',
      text: 'A 340 Hz, o comprimento de onda é 1 m. Troque a frequência mantendo o meio e a velocidade.',
      detail: 'Para ler λ, compare as posições de duas compressões consecutivas.' },
  ], '340 Hz', { option: '680 Hz', label: 'Distância entre frentes', model: 2, number: '0,50 m', unit: 'λ a 680 Hz',
    diagram: 'Com 680 Hz, as compressões ficam separadas por meio metro.',
    text: 'A 680 Hz, as compressões chegam com o dobro da frequência e ficam separadas por 0,50 m.',
    detail: 'O aumento da frequência mudou a altura e o comprimento de onda. O ar continua o mesmo.' }),

  eco: chapter('Reflexão, eco e reverberação', [
    { title: ['O som', 'vai e volta.'], rail: 'Trajeto', number: '68 m', unit: 'Ida e volta', model: 34, label: 'Parede refletora',
      diagram: 'A fonte e o ouvinte estão juntas à esquerda. Um sinal vai até a parede à direita e retorna.',
      text: 'O ouvinte emite um pulso perto da fonte. Com a parede a 34 m, o caminho até o obstáculo e de volta tem 68 m.',
      detail: 'O atraso compara a chegada direta com a refletida. Aqui, fonte e ouvinte estão na mesma posição.',
      predict: { question: 'Com o som a 340 m/s, qual é o atraso do retorno?', options: ['0,10 s', '0,20 s'], right: 1, why: 'O pulso percorre 2 × 34 m. O retorno chega 68 ÷ 340 = 0,20 s depois.' } },
    { title: ['O retorno', 'se separa.'], rail: 'Atraso', number: '0,20 s', unit: 'Retorno da parede', model: 34, label: 'Parede refletora',
      diagram: 'Duas marcas separam emissão e retorno por dois décimos de segundo.',
      text: 'O atraso de 0,20 s permite distinguir o retorno como eco no exemplo. O atraso depende do percurso total.',
      detail: 'O limite perceptivo é aproximado. Em exercícios, 0,10 s é um valor de referência frequente.' },
    { title: ['Aproxime', 'a parede.'], rail: 'Compare', number: '0,20 s', unit: 'Parede a 34 m', model: 34, label: 'Percurso do pulso',
      diagram: 'A parede mais distante produz um retorno mais tardio.',
      text: 'Compare duas distâncias com a mesma velocidade do som e a mesma posição de escuta.',
      detail: 'Múltiplas reflexões próximas podem prolongar a sensação de som em um ambiente. Aqui se observa uma única reflexão.' },
  ], 'Parede a 34 m', { option: 'Parede a 8,5 m', label: 'Percurso do pulso', model: 8.5, number: '0,05 s', unit: 'Parede a 8,5 m',
    diagram: 'A parede próxima produz um retorno de cinco centésimos de segundo, perto do sinal direto.',
    text: 'O percurso cai para 17 m. Com 0,05 s de atraso, o retorno tende a se misturar ao som direto.',
    detail: 'À mesma velocidade, diminuir a distância da parede diminui o tempo de ida e volta na mesma proporção.' }),

  pulsos: chapter('Reflexão em cordas', [
    { title: ['Um pulso', 'chega ao fim.'], rail: 'Incidência', number: '↑', unit: 'Pulso incidente', model: 0, label: 'Extremidade fixa',
      diagram: 'Um pulso para cima avança em direção ao suporte rígido na ponta direita da corda.',
      text: 'O pulso carrega uma deformação. No suporte rígido, a ponta permanece na posição de equilíbrio.',
      detail: 'A ponta fixa impõe deslocamento zero durante a reflexão.',
      predict: { question: 'Como o pulso volta de uma extremidade fixa?', options: ['Invertido', 'Para cima'], right: 0, why: 'A reflexão inverte a deformação, mantendo o deslocamento da ponta igual a zero.' } },
    { title: ['A ponta fixa', 'inverte.'], rail: 'Reflexão', number: '↓', unit: 'Pulso refletido', model: 1, label: 'Pulso invertido',
      diagram: 'O pulso volta para a esquerda com deformação para baixo após encontrar a extremidade fixa.',
      text: 'O movimento do pulso se inverte e a deformação volta para baixo. O meio continua sendo a mesma corda.',
      detail: 'Na reflexão ideal da ponta fixa, as deformações incidente e refletida se cancelam na extremidade.' },
    { title: ['Mude', 'a extremidade.'], rail: 'Compare', number: '↓', unit: 'Ponta fixa', model: 1, label: 'Pulso invertido',
      diagram: 'O pulso refletido na ponta fixa é invertido.',
      text: 'Compare o suporte rígido com um anel livre que pode deslizar para cima e para baixo.',
      detail: 'Na ponta livre, a corda pode se deslocar. Isso altera a simetria do pulso refletido.' },
  ], 'Ponta fixa', { option: 'Ponta livre', label: 'Anel móvel', model: 2, number: '↑', unit: 'Ponta livre',
    diagram: 'Um anel deslizante deixa a extremidade mover-se. O pulso volta para a esquerda sem inversão.',
    text: 'O pulso retorna para cima no anel livre. O sentido de propagação muda e o sinal da deformação se mantém.',
    detail: 'Na reflexão ideal em uma extremidade livre, as deformações incidente e refletida se somam no extremo no instante da reflexão.' }),

  difracao: chapter('Difração de ondas', [
    { title: ['Frentes', 'na fenda.'], rail: 'Barreira', number: '4λ', unit: 'Largura da fenda', model: 4, label: 'Abertura larga',
      diagram: 'Frentes quase retas chegam a uma barreira com uma abertura larga. Após a abertura, as frentes continuam mais concentradas para a frente.',
      text: 'Frentes de onda na água chegam à barreira. Parte da onda passa pela abertura.',
      detail: 'A razão entre a abertura e o comprimento de onda controla quanto a onda se espalha.',
      predict: { question: 'Com a mesma onda, o que acontece ao estreitar a abertura até perto de λ?', options: ['Espalha mais', 'Espalha menos'], right: 0, why: 'Uma abertura da ordem de λ torna a difração mais evidente.' } },
    { title: ['A onda', 'se espalha.'], rail: 'Difração', number: 'λ', unit: 'Largura da fenda', model: 1, label: 'Abertura estreita',
      diagram: 'Ao passar por uma abertura estreita, as frentes se curvam e se espalham para mais direções.',
      text: 'A abertura tem largura da ordem de λ. No outro lado, as frentes se espalham mais pela superfície.',
      detail: 'O meio e a fonte continuam iguais. A forma das frentes muda com a geometria da abertura.' },
    { title: ['O que muda', 'com a fenda?'], rail: 'Compare', number: '4λ', unit: 'Abertura mais larga', model: 4, label: 'Fenda de 4λ',
      diagram: 'A abertura mais larga concentra a propagação em um setor menor.',
      text: 'Compare o espalhamento mantendo a frequência e o meio constantes.',
      detail: 'A curvatura desenhada representa a tendência do espalhamento. O quadro é qualitativo.' },
  ], 'Abertura de 4λ', { option: 'Abertura de λ', label: 'Fenda de λ', model: 1, number: 'λ', unit: 'Abertura estreita',
    diagram: 'A abertura de um comprimento de onda espalha as frentes em um setor maior.',
    text: 'Com abertura de λ, a onda ocupa um setor mais amplo depois da barreira.',
    detail: 'Sem mudar meio nem frequência, a forma da abertura alterou a distribuição espacial da onda.' }),

  interferencia: chapter('Interferência de ondas', [
    { title: ['As ondas', 'se encontram.'], rail: 'Superposição', number: '2 cm', unit: 'Amplitude de cada onda', model: 0, label: 'Ondas em fase',
      diagram: 'Duas ondas de mesma amplitude têm cristas alinhadas. A terceira curva mostra a soma.',
      text: 'As duas ondas têm 2 cm de amplitude. Em cada ponto, seus deslocamentos se somam.',
      detail: 'O desenho separa as duas ondas da resultante para mostrar a soma ponto a ponto.',
      predict: { question: 'Quando uma crista encontra um vale de mesma amplitude, qual é a amplitude resultante?', options: ['0 cm', '4 cm'], right: 0, why: 'Em oposição de fase, cada deslocamento é cancelado pelo outro, de mesmo módulo.' } },
    { title: ['Crista e vale', 'se cancelam.'], rail: 'Cancelamento', number: '0 cm', unit: 'Amplitude resultante', model: 180, label: 'Resultante nula',
      diagram: 'Os deslocamentos das duas ondas são opostos e a linha resultante fica no equilíbrio.',
      text: 'As ondas estão em oposição de fase. Onde uma sobe, a outra desce a mesma quantidade.',
      detail: 'O cancelamento total neste caso depende de amplitudes iguais.' },
    { title: ['Compare', 'as fases.'], rail: 'Compare', number: '4 cm', unit: 'Amplitude em fase', model: 0, label: 'Amplitude da soma',
      diagram: 'Em fase, a resultante tem duas vezes a amplitude de cada onda.',
      text: 'Em fase, cristas se somam com cristas. Ao trocar só a fase relativa, a resultante muda.',
      detail: 'Uma diferença de percurso de meio comprimento de onda produz oposição de fase se as fontes emitem em fase.' },
  ], 'Em fase', { option: 'Em oposição', label: 'Amplitude da soma', model: 180, number: '0 cm', unit: 'Amplitude em oposição',
    diagram: 'A fase relativa é 180 graus. A curva resultante é uma reta.',
    text: 'A diferença de fase passou para 180°. A amplitude resultante se anulou.',
    detail: 'Cada onda mantém a sua amplitude. A curva inferior mostra apenas a soma.' }),

  corda: chapter('Ondas estacionárias em cordas', [
    { title: ['Duas pontas', 'ficam paradas.'], rail: 'Fundamental', number: '4 Hz', unit: 'Primeiro harmônico', model: 1, label: 'Nós fixos',
      diagram: 'Uma corda presa nas duas pontas tem um ventre no centro e nós nas extremidades.',
      text: 'As pontas obrigam a corda a ter nós nos extremos. No modo fundamental, cabe meio comprimento de onda entre elas.',
      detail: 'Para uma corda de 1,5 m e velocidade de 12 m/s, a frequência fundamental é 4 Hz.',
      predict: { question: 'No segundo harmônico, o que acontece ao centro da corda?', options: ['Vira nó', 'Continua ventre'], right: 0, why: 'Com dois ventres, o ponto central fica entre as duas regiões que vibram e é um nó.' } },
    { title: ['Cabem', 'dois ventres.'], rail: 'Segundo modo', number: '8 Hz', unit: 'Segundo harmônico', model: 2, label: 'Nó no centro',
      diagram: 'A corda forma dois ventres em sentidos opostos, separados por um nó no centro.',
      text: 'O novo modo tem dois ventres e um nó interno. As pontas continuam fixas.',
      detail: 'Os dois ventres vizinhos oscilam em oposição de fase.' },
    { title: ['Uma corda,', 'vários modos.'], rail: 'Compare', number: '4 Hz', unit: 'Um ventre', model: 1, label: 'Forma do modo',
      diagram: 'A corda no primeiro harmônico tem um ventre.',
      text: 'Compare os harmônicos com o mesmo comprimento e a mesma velocidade de propagação.',
      detail: 'Cada harmônico acrescenta uma meia onda entre as extremidades.' },
  ], 'Primeiro harmônico', { option: 'Terceiro harmônico', label: 'Forma do modo', model: 3, number: '12 Hz', unit: 'Três ventres',
    diagram: 'O terceiro harmônico tem três ventres e dois nós internos, além dos nós das extremidades.',
    text: 'Com três ventres, cabem três meias ondas. A frequência é três vezes a fundamental.',
    detail: 'O comprimento de onda diminui por um fator três, pois a velocidade na corda é a mesma.' }),

  tubo: chapter('Ondas estacionárias em tubos', [
    { title: ['O ar oscila', 'dentro do tubo.'], rail: 'Tubo aberto', number: '200 Hz', unit: 'Fundamental aberto', model: 0, label: 'Bocas abertas',
      diagram: 'No tubo aberto dos dois lados, as bocas são ventres de deslocamento e o centro é um nó.',
      text: 'Num tubo aberto nas duas pontas, o ar se desloca mais junto às bocas. No modo fundamental, o meio do tubo é nó de deslocamento.',
      detail: 'Com L = 0,85 m e v = 340 m/s, meio comprimento de onda cabe no tubo e f = 200 Hz.',
      predict: { question: 'Que ponto de deslocamento surge ao fechar uma das bocas?', options: ['Um nó', 'Um ventre'], right: 0, why: 'Na tampa, o ar não pode se deslocar para dentro da parede.' } },
    { title: ['A tampa', 'muda o modo.'], rail: 'Uma ponta fechada', number: '100 Hz', unit: 'Fundamental fechado', model: 1, label: 'Nó na tampa',
      diagram: 'A tampa à esquerda é nó de deslocamento. A boca à direita é ventre.',
      text: 'Com uma ponta fechada, o modo fundamental tem um nó na tampa e um ventre na boca. Cabe um quarto de onda.',
      detail: 'Como λ = 4L, a frequência fundamental é 100 Hz neste mesmo tubo.' },
    { title: ['Abra', 'e feche.'], rail: 'Compare', number: '200 Hz', unit: 'Duas bocas abertas', model: 0, label: 'Deslocamento do ar',
      diagram: 'Duas bocas abertas são dois ventres de deslocamento, separados pelo nó central.',
      text: 'Compare a frequência fundamental e os nós de deslocamento com o mesmo comprimento.',
      detail: 'No desenho, os rótulos de nó e ventre se referem ao deslocamento do ar.' },
  ], 'Duas pontas abertas', { option: 'Uma ponta fechada', label: 'Deslocamento do ar', model: 1, number: '100 Hz', unit: 'Uma boca aberta',
    diagram: 'A ponta esquerda fechada tem deslocamento nulo e a direita aberta é um ventre.',
    text: 'A tampa troca um ventre por um nó. Para o mesmo comprimento, a frequência fundamental cai pela metade.',
    detail: 'No tubo ideal fechado em uma ponta, as frequências permitidas são múltiplos ímpares da fundamental.' }),

  doppler: chapter('Efeito Doppler', [
    { title: ['A fonte', 'emite frentes.'], rail: 'Fonte parada', number: '500 Hz', unit: 'Frequência percebida', model: 0, label: 'Fonte sonora',
      diagram: 'Uma fonte parada emite frentes concêntricas com espaçamento igual em todas as direções.',
      text: 'A fonte emite 500 Hz. Com o observador e a fonte parados no ar, chegam 500 frentes por segundo.',
      detail: 'Cada frente se propaga desde a posição em que foi emitida.',
      predict: { question: 'O observador ouve uma frequência maior ou menor quando a fonte se aproxima?', options: ['Maior', 'Menor'], right: 0, why: 'Cada frente nasce mais perto do observador. O espaço entre chegadas diminui.' } },
    { title: ['As frentes', 'se comprimem.'], rail: 'Aproximação', number: '566,7 Hz', unit: 'Fonte a 40 m/s', model: 40, label: 'Observador à frente',
      diagram: 'A fonte move-se para a direita. As frentes ficam próximas do observador, à direita, e mais espaçadas atrás.',
      text: 'A fonte se aproxima a 40 m/s. À frente, as frentes chegam com mais frequência ao observador parado.',
      detail: 'Com velocidade do som de 340 m/s, o cálculo é 500 × 340 / (340 − 40). A emissão continua em 500 Hz.' },
    { title: ['Inverta', 'o movimento.'], rail: 'Compare', number: '566,7 Hz', unit: 'Fonte se aproxima', model: 40, label: 'Observador',
      diagram: 'O observador fica do lado em que as frentes se comprimem, à direita.',
      text: 'Troque o sentido da velocidade da fonte. O observador permanece à direita.',
      detail: 'O comprimento de onda à frente da fonte é menor que atrás dela.' },
  ], 'Aproximando', { option: 'Afastando', label: 'Observador', model: -40, number: '447,4 Hz', unit: 'Fonte se afasta',
    diagram: 'Com a fonte indo para a esquerda, as frentes que chegam ao observador da direita ficam mais espaçadas.',
    text: 'Ao se afastar a 40 m/s, a fonte emite cada frente mais longe do observador. A frequência ouvida cai.',
    detail: 'A fórmula passa a ter 340 + 40 no denominador. A frequência da fonte segue em 500 Hz.' }),
};
