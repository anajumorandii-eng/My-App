import React, { useEffect, useMemo, useState } from 'react';
import { Panel } from '../ui/Panel';
import { Button } from '../ui/Button';
import { useUserProfile } from '../../hooks/useUserProfile';
import { COURSES, courseFromText, courseInfo, type CourseId } from '../../lib/courses';
import {
  UFMS_COMPONENTS, UFMS_EXAM, UFMS_WEIGHTS, componentShare, cutoffRange, cutoffsForCourse, ufmsFinalScore,
  type UfmsWeights,
} from '../../lib/ufmsPsv';

const fmt = (value: number) => value.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pct = (value: number) => `${Math.round(value * 100)}%`;

const START: UfmsWeights = { redacao: 500, linguagens: 500, humanas: 500, natureza: 500, matematica: 500 };

// A nota da UFMS depende do curso, então o painel abre no curso do perfil e
// deixa comparar com o outro: quem presta os dois precisa ver que o mesmo
// desempenho dá notas finais diferentes.
export function UfmsScorePanel() {
  const { profile } = useUserProfile();
  const profileCourse = courseFromText(profile.targetCourse);
  const [course, setCourse] = useState<CourseId>(profileCourse);
  useEffect(() => setCourse(profileCourse), [profileCourse]);
  const [scores, setScores] = useState<UfmsWeights>(START);

  const weights = UFMS_WEIGHTS[course];
  const share = componentShare(weights);
  const finalScore = ufmsFinalScore(scores, weights);
  const series = useMemo(() => cutoffsForCourse(course), [course]);
  const label = courseInfo(course).label;

  return (
    <Panel className="p-5 space-y-4" aria-labelledby="ufms-nota">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="ufms-nota" className="text-lg font-semibold">Como sai a sua nota em {label}</h2>
        <div role="group" aria-label="Curso da conta" className="flex gap-2">
          {COURSES.map((c) => (
            <Button key={c.id} size="sm" variant={course === c.id ? 'primary' : 'secondary'} aria-pressed={course === c.id} onClick={() => setCourse(c.id)}>{c.label}</Button>
          ))}
        </div>
      </div>

      <p className="text-sm">
        Cada área vira um escore padronizado: 500 é a média dos inscritos e cada desvio padrão acima soma 100. A nota final é a média
        desses escores e da redação (0 a 1000), ponderada pelos pesos de {label}.
      </p>

      <ul className="space-y-2" aria-label={`Peso de cada parte em ${label}`}>
        {UFMS_COMPONENTS.map(({ id, label: part }) => (
          <li key={id} className="text-sm">
            <div className="flex justify-between gap-3"><span>{part}</span><span className="font-mono whitespace-nowrap shrink-0">peso {weights[id]} · {pct(share[id])} da nota</span></div>
            <div className="h-2 rounded-full bg-[var(--surface2)] overflow-hidden" aria-hidden>
              <div className="h-full" style={{ width: pct(share[id]), backgroundColor: 'var(--action-primary)' }} />
            </div>
          </li>
        ))}
      </ul>

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold">Simule com escores que você estima</legend>
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-5">
          {UFMS_COMPONENTS.map(({ id, label: part }) => (
            <label key={id} className="text-xs block">
              {part}
              <input
                type="number" inputMode="numeric" min={0} max={1000} step={10}
                className="block w-full mt-1 px-3 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] text-sm text-[var(--text)] font-mono outline-none focus:border-[var(--action-primary)]"
                value={scores[id]}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  setScores((prev) => ({ ...prev, [id]: Number.isFinite(value) ? Math.min(1000, Math.max(0, value)) : 0 }));
                }}
              />
            </label>
          ))}
        </div>
        <p className="text-sm" aria-live="polite">Nota final em {label}: <strong className="font-mono">{fmt(finalScore)}</strong></p>
        <p className="text-xs">O simulador pede escores, não acertos: a conversão depende da média e do desvio de cada ano, que a UFMS só conhece depois da prova.</p>
      </fieldset>

      <div className="space-y-2">
        <h3 className="font-semibold text-sm">Nota mínima da ampla concorrência</h3>
        <ul className="text-sm space-y-1">
          {series.map((s) => {
            const range = cutoffRange(s);
            const gap = finalScore - range.latest;
            return (
              <li key={s.code}>
                <span className="font-medium">{s.label}</span>: {fmt(range.latest)} em {range.latestYear} (entre {fmt(range.min)} e {fmt(range.max)} desde 2021).{' '}
                {gap >= 0 ? `A simulação passa ${fmt(gap)} pontos acima.` : `A simulação fica ${fmt(-gap)} pontos abaixo.`}
              </li>
            );
          })}
        </ul>
        <p className="text-xs">
          Fontes: <a className="underline underline-offset-2" href={UFMS_EXAM.edital} target="_blank" rel="noreferrer">Edital 344/2026, itens 12, 13, 17 e Anexo II</a> e
          os relatórios de pontuação mínima em <a className="underline underline-offset-2" href={UFMS_EXAM.pastExams} target="_blank" rel="noreferrer">ingresso.ufms.br</a>.
          A nota mínima de um ano não garante a do seguinte.
        </p>
      </div>
    </Panel>
  );
}
