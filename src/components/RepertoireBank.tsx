import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Ban, BookMarked, Shuffle, Target } from 'lucide-react';
import { Panel } from './ui/Panel';
import { Button } from './ui/Button';
import { EssayModelCard } from './provas/EssayModelsView';
import { medicineEssayGuides } from '../data/vunespMedicineEssayGuide';
import { examBoards } from '../data/examBoards';
import {
  REPERTOIRE_BOARDS, jokerEssays, pocketRepertoire, repertoireForTheme, repertoires,
  type Repertoire, type RepertoireBoard,
} from '../data/essayRepertoire';

const LINK = 'text-sm underline underline-offset-2 hover:text-[var(--action-primary)]';

/** Temas reais conhecidos por banca: os guias de Famerp e Unifesp, mais 2021 da Unifesp. */
function realThemes(board: RepertoireBoard): { year: number; theme: string }[] {
  const guide = board === 'Unifesp' || board === 'Famerp' ? medicineEssayGuides[board].themes.map((t) => ({ year: t.year, theme: t.theme })) : [];
  if (board === 'Unifesp') guide.push({ year: 2021, theme: 'A engenharia genética ameaça a dignidade humana?' });
  return guide.sort((a, b) => b.year - a.year);
}

export function RepertoireBank({ initialBoard }: { initialBoard?: RepertoireBoard }) {
  const [board, setBoard] = useState<RepertoireBoard>(initialBoard ?? 'Unifesp');
  const slug = examBoards.find((b) => b.name === board)?.slug;
  const themes = realThemes(board);
  const jokers = repertoires.filter((r) => r.kind === 'coringa' && r.fits.some((f) => f.board === board));
  const pertinent = repertoires.filter((r) => r.kind === 'pertinente' && r.fits.some((f) => f.board === board));
  const models = jokerEssays.filter((e) => e.board === board);

  return (
    <div className="space-y-4 mt-4">
      <Panel className="p-5 space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2"><BookMarked className="w-5 h-5" aria-hidden />Repertórios que provam, não que enfeitam</h2>
        <p className="text-sm">Cada repertório traz o fato preciso, o que ele demonstra e os temas em que entra, com a frase de uso. <b>Pertinente</b> é o que encaixa forte num tema; <b>coringa</b> serve a vários, mas em cada um prova uma coisa diferente. Repertório de bolso (aquele que cabe em qualquer tema porque não prova nada) ficou de fora.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Banca">
          {REPERTOIRE_BOARDS.map((b) => (
            <Button key={b} size="sm" variant={b === board ? 'primary' : 'secondary'} aria-pressed={b === board} onClick={() => setBoard(b)}>{b}</Button>
          ))}
        </div>
        {slug && <Link className={LINK} to={`/provas/${slug}`}>Ver {board} em Provas e bancas</Link>}
      </Panel>

      {themes.length > 0 && (
        <Panel className="p-5 space-y-3">
          <h3 className="font-semibold flex items-center gap-2"><Target className="w-4 h-4" aria-hidden />Temas reais da {board} e o repertório que encaixa</h3>
          {themes.map((t) => {
            const fit = repertoireForTheme(board, t.year);
            return (
              <div key={t.year} className="border-t border-[var(--line)] pt-3">
                <p className="text-sm"><span className="text-xs mr-2">{t.year}</span><b>{t.theme}</b></p>
                {fit.length ? (
                  <ul className="text-sm list-disc pl-5 space-y-1 mt-1">
                    {fit.map((r) => <li key={r.id}><a className="underline underline-offset-2" href={`#rep-${r.id}`} onClick={() => (document.getElementById(`rep-${r.id}`) as HTMLDetailsElement | null)?.setAttribute('open', '')}>{r.title}</a> — {r.fits.find((f) => f.board === board && f.year === t.year)!.use}</li>)}
                  </ul>
                ) : <p className="text-sm text-[var(--dim)]">Sem repertório próprio ainda.</p>}
              </div>
            );
          })}
          {slug && (board === 'Unifesp' || board === 'Famerp') && <Link className={LINK} to={`/provas/${slug}/teoria?parte=redacao`}>Redações-modelo dos temas reais da {board}</Link>}
        </Panel>
      )}

      <section className="space-y-3" aria-labelledby="rep-cards">
        <h3 id="rep-cards" className="font-semibold">Pertinentes</h3>
        {pertinent.length ? pertinent.map((r) => <RepertoireCard key={r.id} r={r} board={board} />) : <p className="text-sm">Os temas desta banca pedem sobretudo os coringas abaixo.</p>}
        <h3 className="font-semibold flex items-center gap-2"><Shuffle className="w-4 h-4" aria-hidden />Coringas para {board}</h3>
        {jokers.length ? jokers.map((r) => <RepertoireCard key={r.id} r={r} board={board} />) : <p className="text-sm">Ainda sem coringa com encaixe nesta banca.</p>}
      </section>

      {models.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-semibold">Modelos coringa: {board}</h3>
          <p className="text-sm">Redações em temas inéditos plausíveis, feitas com os repertórios acima. Estude a decisão (tese, função de cada repertório), não o texto: a Vunesp zera redação muito semelhante a modelo.</p>
          {models.map((m) => (
            <div key={m.theme} className="space-y-1">
              <EssayModelCard boardName={board} essay={m} label="Coringa" />
              <p className="text-xs pl-1"><b>Por que é provável:</b> {m.why}</p>
              <ul className="text-xs list-disc pl-6">{m.transpose.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </section>
      )}

      <Panel className="p-5 space-y-2">
        <h3 className="font-semibold flex items-center gap-2"><Ban className="w-4 h-4" aria-hidden />Repertório de bolso: o que não usar</h3>
        <ul className="text-sm list-disc pl-5 space-y-1">{pocketRepertoire.map((p) => <li key={p.item}><b>{p.item}.</b> {p.why}</li>)}</ul>
      </Panel>
    </div>
  );
}

function RepertoireCard({ r, board }: { r: Repertoire; board: RepertoireBoard }) {
  const here = r.fits.filter((f) => f.board === board);
  const elsewhere = r.fits.filter((f) => f.board !== board);
  return (
    <details id={`rep-${r.id}`} className="ni-panel p-4">
      <summary className="cursor-pointer flex flex-wrap items-baseline gap-2">
        <span className="text-xs">{r.kind === 'coringa' ? 'Coringa' : 'Pertinente'} · {r.area}</span>
        <span className="font-semibold">{r.title}</span>
      </summary>
      <div className="space-y-2 mt-3 text-sm" data-print-subject="Redação" data-print-subtopic={r.title}>
        <p><b>O que é:</b> {r.what}</p>
        <p><b>O que prova:</b> {r.proves}</p>
        <div>
          <p className="font-semibold">Onde encaixa</p>
          <ul className="list-disc pl-5 space-y-1">
            {[...here, ...elsewhere].map((f) => <li key={`${f.board}${f.year ?? ''}${f.theme}`}><span className="text-xs">{f.board}{f.year ? ` ${f.year}` : ' (modelo coringa)'}</span> · <i>{f.theme}</i> — {f.use}</li>)}
          </ul>
        </div>
        <blockquote className="border-l-2 border-[var(--line)] pl-3 italic">{r.excerpt}</blockquote>
        <p><b>Como vira de bolso:</b> {r.misuse}</p>
      </div>
    </details>
  );
}
