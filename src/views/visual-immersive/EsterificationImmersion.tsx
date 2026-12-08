import React, { useEffect, useRef, useState } from 'react';
import { makeChemistryPainter } from './chemistry3d';
import {
  esterificationSceneAt,
  type EsterificationScenario,
} from './esterificationModel';
import {
  ImmersiveShell, useImmersiveCanvas, useImmersiveState,
  type ImmersivePhase, type TemaDaCena,
} from './immersiveStage';
import { measureVolumetricStage } from './physics3d';

/**
 * Piloto 3D de Química Orgânica — Ácidos Graxos e Esterificação
 * (`summary-quimica-acidos-graxos-e-esterificacao`).
 *
 * Mostra em 3D a aproximação real do álcool à carbonila, a abertura da ligação π,
 * a saída de H₂O formada pelo –OH do ácido carboxílico com o –H do álcool, a
 * união dos fragmentos na ponte éster (C–O) e o contraste direto com a
 * saponificação (quebra básica gerando sabão + álcool).
 */

export const ESTERIFICATION_PHASES: readonly ImmersivePhase[] = [
  {
    title: ['Carboxila', 'e álcool.'],
    kicker: '01 / Os reagentes',
    rail: 'Ácido',
    text: 'O ácido carboxílico traz o grupo –COOH (como na ponta polar de um ácido graxo) e o álcool traz a hidroxila –OH. Em meio ácido (H⁺), os dois se aproximam para condensar.',
    number: 'R–COOH',
    unit: 'Ácido + álcool',
    action: 'Iniciar o ataque',
    label: 'Hidroxila do ácido',
    detail: 'Em ácidos graxos, uma longa cauda carbônica apolar termina nessa carboxila polar. O oxigênio da hidroxila do ácido (destacado em âmbar) é o que vai sair na molécula de água.',
    predict: {
      question: 'Na esterificação, de onde sai o grupo –OH que forma a água?',
      options: ['Do ácido carboxílico', 'Do álcool'],
      right: 0,
      why: 'Experimentos com oxigênio-18 provam que o –OH vem do ácido carboxílico e o –H vem do álcool; o oxigênio do álcool permanece na ponte do éster.',
    },
  },
  {
    title: ['Ataque à', 'carbonila.'],
    kicker: '02 / Aproximação nucleofílica',
    rail: 'Ataque',
    text: 'O par de elétrons do oxigênio do álcool ataca o carbono carbonílico (δ+). A ligação π do C=O se abre parcialmente enquanto começa a surgir a nova ligação C–O.',
    number: 'C=O → C–O',
    unit: 'Abertura da ligação π',
    action: 'Eliminar a água',
    label: 'Carbono carbonílico',
    detail: 'O oxigênio carbonílico puxa densidade eletrônica e deixa o carbono deficiente (δ+). O catalisador H⁺ reforça essa polaridade, facilitando o ataque do oxigênio do álcool.',
    predict: {
      question: 'Qual subproduto se separa da molécula quando o éster se fecha?',
      options: ['Água (H₂O)', 'Gás carbônico (CO₂)'],
      right: 0,
      why: 'A esterificação é uma condensação com desidratação: o –OH do ácido e o –H do álcool se combinam formando uma molécula de H₂O.',
    },
  },
  {
    title: ['A água', 'se separa.'],
    kicker: '03 / Condensação (− H₂O)',
    rail: 'Água',
    text: 'A ligação C–OH do ácido e a O–H do álcool se rompem ao mesmo tempo. Os átomos destacados se juntam em uma H₂O angular (104,5°) que sobe, enquanto os fragmentos fecham o éster.',
    number: '− H₂O',
    unit: 'Quebra e junção reais',
    action: 'Ver o éster formado',
    label: 'Água liberada',
    detail: 'Observe o anel no oxigênio vindo do álcool: é ele quem agora faz a ponte C–O–C do éster. Em triglicerídeos, essa mesma condensação ocorre três vezes no glicerol.',
    predict: {
      question: 'Como a esterificação é reversível, retirar H₂O do meio desloca o equilíbrio para…',
      options: ['Formar mais éster', 'Voltar aos reagentes'],
      right: 0,
      why: 'Pelo princípio de Le Chatelier, remover um produto (H₂O) ou usar excesso de álcool desloca o equilíbrio no sentido direto, aumentando o rendimento do éster.',
    },
  },
  {
    title: ['O éster', 'em equilíbrio.'],
    kicker: '04 / Produto e reversibilidade',
    rail: 'Éster',
    text: 'O etanoato de etila (R–COO–R′) perde o hidrogênio ácido da carboxila e fica menos polar. A água permanece no meio em equilíbrio reversível (⇌) com o éster.',
    number: 'R–COO–R′',
    unit: 'Éster · equilíbrio ⇌',
    action: 'Comparar com saponificação',
    label: 'Ponte éster (C–O–C)',
    detail: 'Sem o –OH livre, ésteres de cadeias curtas têm ponto de ebulição menor que o ácido original e respondem por aromas de frutas; os de ácidos graxos + glicerol formam óleos e gorduras.',
    predict: {
      question: 'Esterificação e saponificação são a mesma reação?',
      options: ['Não: saponificação quebra o éster em sabão e álcool', 'Sim: apenas muda o catalisador'],
      right: 0,
      why: 'Esterificação constrói um éster (ácido + álcool ⇌ éster + H₂O); saponificação faz o caminho oposto em base forte, quebrando o éster em sal de ácido graxo (sabão) e álcool.',
    },
  },
  {
    title: ['Construir', 'ou quebrar?'],
    kicker: '05 / Compare as reações',
    rail: 'Sabão',
    text: 'Na esterificação (meio ácido, ⇌), ácido carboxílico e álcool se unem formando éster e liberando H₂O — reação de síntese reversível.',
    number: 'Síntese ⇌',
    unit: 'Ácido + Álcool → Éster + H₂O',
    action: 'Rever a experiência',
    label: 'Síntese do éster',
    detail: 'Em prova, o contraste é decisivo: esterificação une ácido + álcool e gera éster + água (reversível); saponificação ataca o éster com NaOH/KOH e gera sal orgânico (sabão) + álcool (praticamente irreversível).',
  },
];

const CENARIO_SAPONIFICACAO = {
  text: 'Na saponificação (NaOH, →), o íon OH⁻ ataca a carbonila e rompe a ponte éster: libera o álcool e forma o sal carboxilato R–COO⁻ Na⁺ (sabão), de cabeça iônica polar e cauda apolar.',
  detail: 'É essa cabeça aniônica (–COO⁻) ligada à cauda apolar que permite ao sabão formar micelas e remover gordura em água — reação praticamente irreversível porque o carboxilato não sofre ataque do álcool.',
  reading: { number: 'Clivagem →', unit: 'Éster + NaOH → Sabão + Álcool' },
  label: 'Cabeça iônica (sabão)',
};

export default function EsterificationImmersion({ temaInicial }: { temaInicial?: TemaDaCena; onPractice?: () => void }) {
  const state = useImmersiveState(ESTERIFICATION_PHASES, temaInicial, 'quimica');
  const [scenario, setScenario] = useState<EsterificationScenario>('esterificacao');
  const hotspot = useRef<HTMLButtonElement>(null);
  const painter = useRef<ReturnType<typeof makeChemistryPainter> | null>(null);
  if (!painter.current) painter.current = makeChemistryPainter();
  const clockRef = useRef({ phaseStart: 0 });

  const fase = state.phase;
  useEffect(() => {
    if (fase !== ESTERIFICATION_PHASES.length - 1) setScenario('esterificacao');
  }, [fase]);

  const sapon = fase === ESTERIFICATION_PHASES.length - 1 && scenario === 'saponificacao';
  const live = useRef({ phase: fase, scenario });
  live.current.phase = fase;
  live.current.scenario = scenario;

  const refs = useImmersiveCanvas({
    state,
    variant: `${fase}:${scenario}`,
    camera: { rotation: 0.24, tilt: 0.16, tiltLimit: 0.72 },
    draw: frame => {
      if (frame.changed) clockRef.current.phaseStart = frame.elapsed;
      const localElapsed = Math.max(0, frame.elapsed - clockRef.current.phaseStart);
      const stage = measureVolumetricStage(refs.shell.current, frame);
      const snapshot = esterificationSceneAt(live.current.phase, live.current.scenario, localElapsed, frame.still, frame.tema);
      painter.current!(frame, snapshot, stage, hotspot.current);
    },
  });

  const descricao = sapon
    ? 'Modelo molecular 3D da saponificação: o íon OH⁻ do NaOH ataca o éster, rompe a ligação C–O e separa o álcool livre do sal carboxilato de sódio (sabão, R–COO⁻ Na⁺).'
    : `Modelo molecular 3D da esterificação entre ácido carboxílico e etanol: ataque do oxigênio do álcool à carbonila, liberação de água (–OH do ácido + –H do álcool) e formação da ponte éster C–O–C.`;

  return (
    <ImmersiveShell
      state={state}
      phases={ESTERIFICATION_PHASES}
      refs={{ ...refs, hotspot }}
      sectionLabel="Cena imersiva 3D: esterificação e saponificação"
      canvasLabel={descricao}
      eyebrow="Química orgânica · Esterificação"
      indicator="Exploração molecular 3D"
      watermark="R–COO"
      objeto="molécula"
      reading={sapon ? CENARIO_SAPONIFICACAO.reading : undefined}
      label={sapon ? CENARIO_SAPONIFICACAO.label : undefined}
      text={sapon ? CENARIO_SAPONIFICACAO.text : undefined}
      detailText={sapon ? CENARIO_SAPONIFICACAO.detail : undefined}
      hotspotHint={fase === 4 ? 'Compare as reações' : 'Toque para explorar'}
      footNote="Cores CPK editoriais · C grafite · O coral · H claro · Na violeta"
    >
      {fase === 4 && (
        <div className="cr-compare" role="group" aria-label="Reação comparada">
          <button
            type="button"
            className="cr-choice"
            aria-pressed={scenario === 'esterificacao'}
            onClick={() => setScenario('esterificacao')}
          >
            Esterificação (síntese, H⁺)
          </button>
          <button
            type="button"
            className="cr-choice"
            aria-pressed={scenario === 'saponificacao'}
            onClick={() => setScenario('saponificacao')}
          >
            Saponificação (NaOH → sabão)
          </button>
        </div>
      )}
    </ImmersiveShell>
  );
}
