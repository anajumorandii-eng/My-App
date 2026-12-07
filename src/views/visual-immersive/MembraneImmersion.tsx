import { useRef, useState } from 'react';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState, type ImmersivePhase,
} from './immersiveStage';
import { paintMembrane, type Transport } from './membraneCanvas';

const CHOICES = [
  {
    title: ['Uma barreira', 'seletiva.'], kicker: '01 / Bicamada', rail: 'Barreira',
    text: 'As cabeças dos fosfolipídios ficam em contato com a água dos dois lados. As caudas se voltam para o interior da bicamada.',
    number: '2', unit: 'Camadas de lipídios', action: 'Ver a passagem de O₂', label: 'Bicamada',
    detail: 'O núcleo hidrofóbico dificulta a passagem direta de íons e de muitas moléculas polares. A permeabilidade depende das propriedades da substância.',
    predict: { question: 'Qual pode cruzar diretamente a bicamada?', options: ['O₂', 'Na⁺'], right: 0, why: 'O₂ é pequeno e apolar. Um íon como Na⁺ precisa de uma via proteica.' },
  },
  {
    title: ['O oxigênio', 'atravessa.'], kicker: '02 / Difusão simples', rail: 'O₂',
    text: 'O O₂ atravessa a bicamada diretamente. Há passagens nos dois sentidos, com saldo do lado mais concentrado para o menos concentrado.',
    number: 'O₂', unit: 'Passagem direta', action: 'Ver a passagem de glicose', label: 'Difusão simples',
    detail: 'Quando as concentrações se igualam, as moléculas continuam se movendo. O que se anula é o fluxo líquido.',
    predict: { question: 'A glicose pode passar a favor do gradiente por um transportador sem consumir ATP diretamente?', options: ['Sim', 'Não'], right: 0, why: 'O transportador facilita a passagem. O gradiente já favorece o fluxo de glicose.' },
  },
  {
    title: ['A glicose', 'tem uma via.'], kicker: '03 / Difusão facilitada', rail: 'Glicose',
    text: 'Um transportador liga a glicose e muda de forma para liberá-la do outro lado. Neste exemplo, o saldo é do exterior para o citoplasma.',
    number: 'GLUT', unit: 'Transportador de glicose', action: 'Ver a bomba', label: 'Transportador',
    detail: 'A proteína muda de conformação. O sítio de ligação alterna entre os lados da membrana e a glicose se move a favor do gradiente.',
    predict: { question: 'O que fornece energia diretamente à bomba de Na⁺ e K⁺?', options: ['A hidrólise de ATP', 'A difusão de O₂'], right: 0, why: 'A bomba usa energia da hidrólise de ATP para transportar íons contra seus gradientes eletroquímicos.' },
  },
  {
    title: ['A bomba', 'troca íons.'], kicker: '04 / Transporte ativo primário', rail: 'Bomba',
    text: 'A cada ciclo, a bomba usa um ATP para levar três Na⁺ para fora e dois K⁺ para dentro, contra seus gradientes eletroquímicos.',
    number: '3 : 2', unit: 'Na⁺ sai · K⁺ entra', action: 'Comparar com e sem ATP', label: 'Bomba Na⁺/K⁺',
    detail: 'As três cargas positivas que saem e as duas que entram deixam um saldo de uma carga positiva para fora a cada ciclo da bomba.',
  },
  {
    title: ['E se faltar', 'ATP?'], kicker: '05 / Compare as condições', rail: 'ATP',
    text: 'Com ATP disponível, a bomba completa seus ciclos e ajuda a manter as diferenças de concentração de Na⁺ e K⁺ entre os dois lados.',
    number: '3 : 2', unit: 'Na⁺ sai · K⁺ entra', action: 'Rever a bicamada', label: 'Bomba com ATP',
    detail: 'A bomba mantém os gradientes ao longo do tempo. O efeito imediato de retirar o ATP pode ser observado trocando a condição abaixo.',
  },
] satisfies readonly ImmersivePhase[];

const WITHOUT_ATP = {
  number: '0', unit: 'Ciclos completos sem ATP',
  label: 'Bomba sem ATP',
  text: 'Sem ATP, a bomba deixa de completar ciclos. Os gradientes que já existem ainda podem sustentar fluxos passivos por outras vias.',
  detail: 'A falta de ATP não iguala as concentrações no instante em que a bomba para. As diferenças tendem a diminuir ao longo do tempo, conforme a permeabilidade da membrana.',
};

const TRANSPORTS: readonly Transport[] = ['barreira', 'oxigenio', 'glicose', 'bomba', 'bomba'];
const DIAGRAM_LABELS = [
  'Corte da bicamada. As cabeças voltam-se para a água e as caudas para o interior.',
  'Oxigênio cruza diretamente a bicamada. O fluxo líquido aponta para o citoplasma.',
  'Glicose cruza por um transportador em dois sentidos, com saldo para o citoplasma.',
  'A bomba exporta três íons sódio e importa dois íons potássio por ciclo.',
];

export default function MembraneImmersion() {
  const state = useImmersiveState(CHOICES, undefined, 'biologia', 'citologia');
  const [withAtp, setWithAtp] = useState(true);
  const hotspot = useRef<HTMLButtonElement>(null);
  const comparing = state.phase === 4;
  const stopped = comparing && !withAtp;
  const refs = useImmersiveCanvas({
    state,
    variant: stopped ? 'sem-atp' : 'com-atp',
    draw: frame => paintMembrane(frame, refs.shell.current, hotspot.current, TRANSPORTS[state.phase], stopped),
  });
  const scenario = stopped ? WITHOUT_ATP : undefined;

  return <ImmersiveShell
    state={state}
    phases={CHOICES}
    refs={{ ...refs, hotspot }}
    sectionLabel="Cena imersiva de transporte pela membrana"
    canvasLabel={stopped ? 'A bomba não completa ciclos sem ATP. Os gradientes iniciais continuam presentes.' : DIAGRAM_LABELS[Math.min(state.phase, 3)]}
    eyebrow="Membranas celulares"
    indicator="Transporte pela membrana"
    watermark=""
    objeto="bicamada"
    reading={scenario}
    label={scenario?.label}
    text={scenario?.text}
    detailText={scenario?.detail}
    footNote="Representação do fluxo líquido e da estrutura, sem escala"
  >
    {comparing && <div className="cr-compare" role="group" aria-label="Disponibilidade de ATP">
      <button type="button" className="cr-choice" aria-pressed={withAtp} onClick={() => setWithAtp(true)}>Com ATP</button>
      <button type="button" className="cr-choice" aria-pressed={!withAtp} onClick={() => setWithAtp(false)}>Sem ATP</button>
    </div>}
  </ImmersiveShell>;
}
