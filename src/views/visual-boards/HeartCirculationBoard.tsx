import BoardShell from './BoardShell';
import HeartMechanism from './HeartMechanism';
import { boardPair } from './pair';
import type { BoardProps } from './types';
import './HeartCirculationBoard.css';

export default function HeartCirculationBoard(props: BoardProps) {
  const pair = boardPair(props);
  return (
    <div className="vs-heart-board">
      <BoardShell
        title="O caminho do sangue"
        subtitle="Duas passagens pelo coração, com trajetos separados para pulmões e corpo."
        condition={{ label: 'circuitos', value: '2' }}
        ariaLabel="Prancha ilustrada do coração e da circulação humana"
        scene={<HeartMechanism stage={props.activeStep === undefined ? undefined : props} />}
        sceneFirst
        emphasis={pair.emphasis}
        left={{ label: 'Pequena circulação · pulmonar', headline: 'Do coração aos pulmões e de volta.', detail: 'Ventrículo direito → artérias pulmonares → capilares dos pulmões → veias pulmonares → átrio esquerdo.', formula: 'VD → pulmões → AE' }}
        right={{ label: 'Grande circulação · sistêmica', headline: 'Do coração ao corpo e de volta.', detail: 'Ventrículo esquerdo → aorta → capilares dos tecidos → veias cavas → átrio direito.', formula: 'VE → corpo → AD' }}
        leftState={pair.leftState}
        rightState={pair.rightState}
        leftSelected={pair.leftSelected}
        rightSelected={pair.rightSelected}
        onSelectLeft={pair.selectLeft}
        onSelectRight={pair.selectRight}
        equation={{ label: 'Regra dos vasos', general: 'artéria sai do coração', condition: 'direção, não cor', reduced: 'veia chega ao coração' }}
        supports={<>
          <section className="vs-formula-note"><span className="vs-note-title">Nos pulmões</span><strong>O sangue ganha O₂</strong><p>A artéria pulmonar sai do ventrículo direito com sangue menos oxigenado. As veias pulmonares retornam ao átrio esquerdo com sangue mais oxigenado.</p></section>
          <section className="vs-formula-note"><span className="vs-note-title">Nos tecidos</span><strong>O sangue entrega O₂</strong><p>A aorta distribui o sangue que sai do ventrículo esquerdo. Depois das trocas nos capilares dos tecidos, as veias cavas o devolvem ao átrio direito.</p></section>
        </>}
        closing="artérias saem do coração e veias retornam; o sangue passa pelo lado direito rumo aos pulmões e pelo esquerdo rumo ao corpo."
      />
    </div>
  );
}
