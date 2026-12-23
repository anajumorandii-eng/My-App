import { LiteraryStudyMethod } from '../components/LiteraryStudyMethod';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { BookOpen, Loader2, Search } from 'lucide-react';
import { LiteraryWork, ExamBoard, ExamRequirement } from '../types/literaryWorks';
import { getLiteraryWorks, getAllExamRequirements } from '../lib/literaryCatalog';
import { Panel } from '../components/ui/Panel';
import { SUBJECT_ICONS } from './Dashboard';
import { useUserProfile } from '../hooks/useUserProfile';
import { KNOWN_EXAM_CYCLES, ExamCycle, resolveExamCycle } from '../lib/examCycle';

type BoardFilter = 'todas' | ExamBoard;


export default function Obras() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const uid = user?.uid ?? null;
  const signedOut = !uid && !authLoading;
  const [works, setWorks] = useState<LiteraryWork[] | null>(null);
  const [requirementsByWork, setRequirementsByWork] = useState<Record<string, ExamRequirement[]>>({});
  const [loadError, setLoadError] = useState<string | null>(null);
  const [boardFilter, setBoardFilter] = useState<BoardFilter>('todas');
  const [search, setSearch] = useState('');
  const { profile } = useUserProfile();
  const profileCycle = resolveExamCycle(profile.targetExamYear);
  // Trocar o ano aqui é consulta (ver a lista do ano seguinte), não muda o
  // Perfil; sem escolha local, acompanha o Perfil.
  const [cycleChoice, setCycleChoice] = useState<ExamCycle | null>(null);
  const cycle = cycleChoice ?? profileCycle;

  useEffect(() => {
    setWorks(null);
    setLoadError(null);
    // O catálogo mora no Firestore, que recusa a leitura sem conta. Esperar o uid
    // também cobre quem tem conta: a consulta saía antes de a sessão ser
    // restaurada, era recusada e o erro ficava na tela.
    if (!uid) return;
    let cancelled = false;
    getLiteraryWorks()
      .then(async (ws) => {
        const requirements = await getAllExamRequirements(ws.map((w) => w.id));
        if (cancelled) return;
        setRequirementsByWork(requirements);
        setWorks(ws);
      })
      .catch((error) => {
        if (cancelled) return;
        console.error('Failed to load literary catalog:', error);
        setLoadError('Não foi possível carregar o catálogo de obras. Tente recarregar a página.');
      });
    return () => { cancelled = true; };
  }, [uid]);

  const filtered = useMemo(() => {
    if (!works) return [];
    const term = search.trim().toLowerCase();
    return works.filter((w) => {
      const reqs = (requirementsByWork[w.id] ?? []).filter((r) => r.active && r.examCycle === cycle);
      if (reqs.length === 0) return false;
      const boardMatch = boardFilter === 'todas' || reqs.some((r) => r.board === boardFilter);
      const searchMatch = !term || w.title.toLowerCase().includes(term) || w.author.toLowerCase().includes(term);
      return boardMatch && searchMatch;
    });
  }, [works, requirementsByWork, boardFilter, search, cycle]);

  const LitIcon = SUBJECT_ICONS['Literatura'] ?? BookOpen;

  return (
    <div className="ni-main">
      {/* Breadcrumb */}
      <div className="ni-route">
        <span>Biblioteca</span>
        <i />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[var(--action-primary)] text-[var(--text-inverse)]">
            <LitIcon className="w-3 h-3" />
          </span>
          LITERATURA
        </span>
        <i />
        <b>OBRAS OBRIGATÓRIAS</b>
      </div>

      {/* Main Title */}
      <div className="ni-title">
        <div>
          <h1>Dossiê literário do ciclo {cycle}.</h1>
          <p>Leitura guiada, análise analítica e treino de prova para FUVEST e Unicamp/Comvest.</p>
        </div>
        <div className="ni-state">
          <i /> {signedOut ? 'catálogo disponível com a conta' : works === null ? (loadError ? 'catálogo indisponível' : 'carregando catálogo') : `${filtered.length} ${filtered.length === 1 ? 'obra' : 'obras'} no ciclo ${cycle}`}
        </div>
      </div>

      <LiteraryStudyMethod />

      {signedOut && (
        <EmptyState
          className="mt-4"
          icon={BookOpen}
          title="As obras do seu vestibular, uma a uma"
          description="Com a conta conectada, cada obra da Fuvest e da Unicamp abre um dossiê com leitura guiada, análise e treino de prova."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button onClick={() => navigate('/conexoes')}>Conectar conta</Button>
              <Button variant="secondary" onClick={() => navigate('/obras-obrigatorias')}>Ver obras obrigatórias</Button>
            </div>
          }
        />
      )}

      {/* Sem catálogo não há o que filtrar. */}
      {!signedOut && <>
      <div className="ni-subjects" role="group" aria-label="Ano do vestibular">
        {KNOWN_EXAM_CYCLES.map((y) => {
          const active = cycle === y;
          return (
            <button
              key={y}
              aria-pressed={active}
              onClick={() => setCycleChoice(y)}
              style={active ? { backgroundColor: 'color-mix(in srgb, var(--primary) 18%, transparent)', color: 'var(--text)', borderRadius: '4px', padding: '2px 8px' } : { display: 'inline-flex', alignItems: 'center' }}
            >
              Vestibular {y}{y === profileCycle ? ' · seu ano' : ''}
            </button>
          );
        })}
      </div>
      <div className="ni-subjects">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar obra ou autor..."
            className="w-full pl-8 pr-3 py-1 rounded bg-[var(--surface2)] text-[var(--text)] text-xs border border-[var(--line)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
          />
        </div>
        {(['todas', 'FUVEST', 'UNICAMP'] as const).map((b) => {
          const active = boardFilter === b;
          return (
            <button
              key={b}
              onClick={() => setBoardFilter(b)}
              style={
                active
                  ? { backgroundColor: 'color-mix(in srgb, var(--primary) 18%, transparent)', color: 'var(--text)', borderRadius: '4px', padding: '2px 8px' }
                  : { display: 'inline-flex', alignItems: 'center' }
              }
            >
              {b === 'todas' ? 'Todas' : b}
            </button>
          );
        })}
      </div>

      </>}

      {/* Error */}
      {loadError && (
        <div role="alert" className="ni-panel rounded-xl p-4 text-sm">{loadError}</div>
      )}

      {/* Loading */}
      {!signedOut && !works && !loadError && (
        <div className="flex items-center justify-center py-16 text-[var(--dim)]">
          <Loader2 className="w-6 h-6 animate-spin mr-2" /> Carregando catálogo...
        </div>
      )}

      {/* Empty */}
      {works && filtered.length === 0 && (
        <div className="text-center py-16 text-[var(--dim)]">
          {/* Com o catálogo vazio, culpar o filtro mandava a estudante mexer num
              filtro que não tinha nada a ver com o problema. */}
          {works.length === 0 ? 'O catálogo de obras ainda está vazio.' : search.trim() === '' && boardFilter === 'todas' ? `O catálogo ainda não tem as obras do Vestibular ${cycle}.` : 'Nenhuma obra encontrada com esse filtro.'}
        </div>
      )}

      {/* Grid */}
      {works && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
          {filtered.map((w) => {
            const reqs = (requirementsByWork[w.id] ?? []).filter((r) => r.active && r.examCycle === cycle);
            return (
              <Link key={w.id} to={`/obras/${w.slug}`} className="block h-full">
                <Panel
                  subject="Literatura"
                  interactive
                  className="ni-panel p-5 h-full flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex gap-1.5 flex-wrap">
                      {reqs.map((r) => (
                        <span
                          key={r.id}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 18%, transparent)', color: 'var(--text)' }}
                        >
                          {r.board}
                        </span>
                      ))}
                      {reqs.length === 0 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--surface2)] text-[var(--dim)]">—</span>
                      )}
                    </div>
                    <LitIcon className="w-4 h-4 subject-text shrink-0" />
                  </div>
                  <p className="font-display text-base font-semibold text-[var(--text)] leading-snug">{w.title}</p>
                  <p className="text-[11px] font-mono text-[var(--dim)] mt-1">{w.author} · {w.genre}</p>
                  {reqs[0]?.requiredScope && reqs[0].requiredScope !== 'obra completa' && (
                    <p className="text-[11px] subject-text mt-auto pt-3 border-t border-[var(--line)] line-clamp-2">
                      {reqs[0].requiredScope}
                    </p>
                  )}
                </Panel>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
