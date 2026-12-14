import { unifesp2026Sources, unifespWorkedExamples } from '../data/unifespWorkedExamples';

export function UnifespSubjectGuide() {
  return (
    <section aria-label="Como cai na UNIFESP por matéria" className="space-y-3 border-y border-[var(--line)] py-4">
      <h3 className="font-display text-lg">Como cai na UNIFESP por matéria</h3>
      <p className="text-sm">Incidência nas edições de 2022 a 2026, estratégias de resolução e exemplos comentados da prova de 2026.</p>
      {unifespWorkedExamples.map((example) => (
        <details key={example.subject} className="rounded-lg border border-[var(--line)] p-3">
          <summary className="cursor-pointer text-sm font-semibold">{example.subject}</summary>
          <div className="mt-3 space-y-3 text-sm leading-relaxed">
            <p>{example.incidence}</p>
            <h4 className="font-semibold">Estratégia de resolução</h4>
            <p>{example.approach}</p>
            <h4 className="font-semibold">UNIFESP 2026 · {example.item}</h4>
            <p>{example.problem}</p>
            <div className="flex flex-wrap gap-3">
              <a className="underline" href={`${unifesp2026Sources[example.paper]}#page=${example.page}`} target="_blank" rel="noreferrer">Abrir enunciado e material de apoio</a>
              {example.paper === 'languages' && example.subject !== 'Redação' && (
                <a className="underline" href={unifesp2026Sources.answerKey} target="_blank" rel="noreferrer">Consultar gabarito oficial</a>
              )}
            </div>
            <details className="border-t border-[var(--line)] pt-3">
              <summary className="cursor-pointer font-semibold">Ver resolução comentada</summary>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                {example.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <p className="mt-3 font-semibold">{example.answer}</p>
            </details>
          </div>
        </details>
      ))}
    </section>
  );
}
