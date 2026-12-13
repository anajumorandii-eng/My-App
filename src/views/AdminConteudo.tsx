import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Database, HelpCircle, FlaskConical, Headphones, ShieldCheck } from 'lucide-react';
import { getFirebaseIdToken } from '../lib/auth';
import { mockTopics } from '../data/mockData';
import { questionTopics } from '../data/questionTopics';
import { Question, StudyMethod, PodcastEpisode, QuizOption } from '../types';
import { apiUrl } from '../lib/apiBase';

// Painel administrativo do banco de conteúdo compartilhado — questões,
// métodos de estudo e episódios de podcast, que antes só existiam
// hardcoded em src/data/mockData.ts e agora vivem no Firestore (ver
// server/content/contentAdminRoutes.ts). O botão "Semear" faz a migração
// inicial do conjunto embutido no código; depois disso, conteúdo novo pode
// ser cadastrado por aqui, sem deploy.

async function adminFetch<T>(path: string, token: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(apiUrl(`/api/admin/content${path}`), {
    ...options,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...options.headers },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = body.error || `Falha em ${path} (${response.status})`;
    throw new Error(body.detail ? `${message} — ${body.detail}` : message);
  }
  return body as T;
}

function linesToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? '').split('\n').map((s) => s.trim()).filter(Boolean);
}

function csvToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? '').split(',').map((s) => s.trim()).filter(Boolean);
}

export default function AdminConteudo() {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [studyMethods, setStudyMethods] = useState<StudyMethod[]>([]);
  const [episodes, setEpisodes] = useState<PodcastEpisode[]>([]);
  const [questionSearch, setQuestionSearch] = useState('');
  const [questionSubjectFilter, setQuestionSubjectFilter] = useState('Todas');
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editingMethod, setEditingMethod] = useState<StudyMethod | null>(null);
  const [editingEpisode, setEditingEpisode] = useState<PodcastEpisode | null>(null);

  const loadAll = useCallback(async (t: string) => {
    const [q, m, e] = await Promise.all([
      adminFetch<Question[]>('/questions', t),
      adminFetch<StudyMethod[]>('/study-methods', t),
      adminFetch<PodcastEpisode[]>('/podcast-episodes', t),
    ]);
    setQuestions(q);
    setStudyMethods(m);
    setEpisodes(e);
  }, []);

  useEffect(() => {
    getFirebaseIdToken().then(async (t) => {
      if (!t) throw new Error('Entre na conta administrativa.');
      setToken(t);
      await loadAll(t);
    }).catch((cause) => setError(cause.message));
  }, [loadAll]);

  async function withBusy(fn: () => Promise<void>) {
    setError('');
    setBusy(true);
    try { await fn(); } catch (cause) { setError((cause as Error).message); } finally { setBusy(false); }
  }

  function handleSeed() {
    withBusy(async () => {
      if (!token) return;
      const result = await adminFetch<{ questions: number; studyMethods: number; podcastEpisodes: number }>('/seed', token, { method: 'POST' });
      await loadAll(token);
      window.alert(`Semeado: ${result.questions} questões, ${result.studyMethods} métodos de estudo, ${result.podcastEpisodes} episódios de podcast.`);
    });
  }

  function handleSubmitQuestion(form: HTMLFormElement) {
    const data = new FormData(form);
    const optionTexts = [1, 2, 3, 4].map((n) => String(data.get(`option${n}`) ?? '').trim()).filter(Boolean);
    const options: QuizOption[] = optionTexts.map((text, i) => ({ id: `o${i + 1}`, text }));
    const correctIndex = Number(data.get('correctOption')) - 1;
    const payload = {
      topicId: data.get('topicId'),
      subject: data.get('subject'),
      prompt: data.get('prompt'),
      options,
      correctOptionId: options[correctIndex]?.id,
      explanation: data.get('explanation'),
      difficulty: data.get('difficulty'),
      chapter: data.get('chapter') || undefined,
    };
    withBusy(async () => {
      if (!token) return;
      if (editingQuestion) {
        await adminFetch(`/questions/${editingQuestion.id}`, token, { method: 'PATCH', body: JSON.stringify(payload) });
        setEditingQuestion(null);
      } else {
        await adminFetch('/questions', token, { method: 'POST', body: JSON.stringify(payload) });
      }
      await loadAll(token);
      form.reset();
    });
  }

  function handleSubmitStudyMethod(form: HTMLFormElement) {
    const data = new FormData(form);
    const payload = {
      name: data.get('name'),
      category: data.get('category'),
      summary: data.get('summary'),
      steps: linesToArray(data.get('steps')),
      bestFor: csvToArray(data.get('bestFor')),
    };
    withBusy(async () => {
      if (!token) return;
      if (editingMethod) {
        await adminFetch(`/study-methods/${editingMethod.id}`, token, { method: 'PATCH', body: JSON.stringify(payload) });
        setEditingMethod(null);
      } else {
        await adminFetch('/study-methods', token, { method: 'POST', body: JSON.stringify(payload) });
      }
      await loadAll(token);
      form.reset();
    });
  }

  function handleSubmitEpisode(form: HTMLFormElement) {
    const data = new FormData(form);
    const payload = {
      topicId: data.get('topicId'),
      title: data.get('title'),
      subject: data.get('subject'),
      durationMinutes: Number(data.get('durationMinutes')),
      script: data.get('script'),
    };
    withBusy(async () => {
      if (!token) return;
      if (editingEpisode) {
        await adminFetch(`/podcast-episodes/${editingEpisode.id}`, token, { method: 'PATCH', body: JSON.stringify(payload) });
        setEditingEpisode(null);
      } else {
        await adminFetch('/podcast-episodes', token, { method: 'POST', body: JSON.stringify(payload) });
      }
      await loadAll(token);
      form.reset();
    });
  }

  function handleDeleteQuestion(id: string) {
    withBusy(async () => {
      if (!token) return;
      await adminFetch(`/questions/${id}`, token, { method: 'DELETE' });
      await loadAll(token);
    });
  }

  function handleDeleteStudyMethod(id: string) {
    withBusy(async () => {
      if (!token) return;
      await adminFetch(`/study-methods/${id}`, token, { method: 'DELETE' });
      if (editingMethod?.id === id) setEditingMethod(null);
      await loadAll(token);
    });
  }

  function handleDeleteEpisode(id: string) {
    withBusy(async () => {
      if (!token) return;
      await adminFetch(`/podcast-episodes/${id}`, token, { method: 'DELETE' });
      if (editingEpisode?.id === id) setEditingEpisode(null);
      await loadAll(token);
    });
  }

  // Índice 1-based da alternativa correta dentro de options — o formulário
  // pré-preenchido reordena as alternativas na mesma ordem do array salvo,
  // então a posição (não o id original) é o que importa aqui.
  const editingQuestionCorrectPosition = editingQuestion
    ? editingQuestion.options.findIndex((o) => o.id === editingQuestion.correctOptionId) + 1
    : undefined;

  const QUESTION_PAGE_SIZE = 100;
  const [questionVisibleCount, setQuestionVisibleCount] = useState(QUESTION_PAGE_SIZE);
  useEffect(() => {
    setQuestionVisibleCount(QUESTION_PAGE_SIZE);
  }, [questionSearch, questionSubjectFilter]);

  const subjects = useMemo(() => ['Todas', ...new Set(questions.map((q) => q.subject))].sort(), [questions]);
  const matchingQuestions = useMemo(() => {
    let result = questionSubjectFilter === 'Todas' ? questions : questions.filter((q) => q.subject === questionSubjectFilter);
    const term = questionSearch.trim().toLowerCase();
    if (term) result = result.filter((q) => q.prompt.toLowerCase().includes(term));
    return result;
  }, [questions, questionSubjectFilter, questionSearch]);
  const filteredQuestions = useMemo(
    () => matchingQuestions.slice(0, questionVisibleCount),
    [matchingQuestions, questionVisibleCount]
  );

  return <div className="space-y-8">
    <header>
      <h1 className="text-3xl font-bold flex items-center"><ShieldCheck className="w-7 h-7 mr-3 text-indigo-500" />Conteúdo — Administração</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mt-2">Questões, métodos de estudo e episódios de podcast, administráveis sem deploy.</p>
    </header>
    {error && <div className="p-4 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">{error}</div>}

    <section className="min-w-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
      <h2 className="font-semibold flex items-center mb-1"><Database className="w-5 h-5 mr-2" />Migração inicial</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
        {questions.length} questões, {studyMethods.length} métodos, {episodes.length} episódios já no Firestore.
      </p>
      <button disabled={busy} onClick={handleSeed} className="bg-action-primary text-text-inverse rounded-lg px-3 py-1.5 text-sm disabled:opacity-50">
        Semear/atualizar com o conjunto embutido no código (idempotente)
      </button>
    </section>

    <section className="min-w-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
      <h2 className="font-semibold flex items-center mb-4"><HelpCircle className="w-5 h-5 mr-2" />Questões ({questions.length})</h2>
      <div className="flex flex-wrap gap-2 mb-3">
        <input value={questionSearch} onChange={(e) => setQuestionSearch(e.target.value)} placeholder="Buscar no enunciado..."
          className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 text-sm dark:bg-zinc-800 flex-1 basis-[200px]" />
        <select aria-label="Filtrar questões por matéria" value={questionSubjectFilter} onChange={(e) => setQuestionSubjectFilter(e.target.value)} className="min-w-0 max-w-full border rounded-lg px-2 py-1.5 text-sm dark:bg-zinc-800">
          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <ul className="text-sm space-y-1 max-h-64 overflow-y-auto mb-4">
        {filteredQuestions.map((q) => (
          <li key={q.id} className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 py-1.5">
            <span className="truncate">{q.subject} — {q.prompt}</span>
            <span className="shrink-0 flex gap-2">
              <button disabled={busy} onClick={() => setEditingQuestion(q)} className="text-xs text-indigo-500 hover:underline">editar</button>
              <button disabled={busy} onClick={() => handleDeleteQuestion(q.id)} className="text-xs text-rose-500 hover:underline">excluir</button>
            </span>
          </li>
        ))}
        {matchingQuestions.length > filteredQuestions.length && (
          <li className="pt-1">
            <button onClick={() => setQuestionVisibleCount((c) => c + QUESTION_PAGE_SIZE)} className="text-xs text-indigo-500 hover:underline">
              Mostrando {filteredQuestions.length} de {matchingQuestions.length} — carregar mais
            </button>
          </li>
        )}
      </ul>
      {editingQuestion && (
        <p className="text-xs text-indigo-500 mb-2">Editando questão — as alterações substituem a questão selecionada.</p>
      )}
      <form key={editingQuestion?.id ?? 'new-question'} onSubmit={(e) => { e.preventDefault(); handleSubmitQuestion(e.currentTarget); }} className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <select aria-label="Tópico da questão" name="topicId" required defaultValue={editingQuestion?.topicId} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2">
          {questionTopics.map((t) => <option key={t.id} value={t.id}>{t.subject} — {t.name}</option>)}
        </select>
        <input name="subject" placeholder="Matéria (ex.: Biologia)" required defaultValue={editingQuestion?.subject} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        <select aria-label="Dificuldade da questão" name="difficulty" required defaultValue={editingQuestion?.difficulty} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800">
          <option value="easy">easy</option>
          <option value="medium">medium</option>
          <option value="hard">hard</option>
        </select>
        <textarea name="prompt" placeholder="Enunciado" required defaultValue={editingQuestion?.prompt} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2" rows={2} />
        {[1, 2, 3, 4].map((n) => (
          <input key={n} name={`option${n}`} placeholder={`Alternativa ${n}${n > 2 ? ' (opcional)' : ''}`} required={n <= 2}
            defaultValue={editingQuestion?.options[n - 1]?.text} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        ))}
        <select aria-label="Alternativa correta da questão" name="correctOption" required defaultValue={editingQuestionCorrectPosition} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800">
          <option value="">Alternativa correta...</option>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>Alternativa {n}</option>)}
        </select>
        <input name="chapter" placeholder="Capítulo (opcional)" defaultValue={editingQuestion?.chapter} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        <textarea name="explanation" placeholder="Explicação da resposta" required defaultValue={editingQuestion?.explanation} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2" rows={2} />
        <div className="sm:col-span-2 flex gap-2">
          <button disabled={busy} className="flex-1 bg-indigo-600 text-white rounded-lg px-3 py-1.5 disabled:opacity-50">
            {editingQuestion ? 'Salvar alterações' : 'Cadastrar questão'}
          </button>
          {editingQuestion && (
            <button type="button" disabled={busy} onClick={() => setEditingQuestion(null)} className="px-3 py-1.5 rounded-lg border text-zinc-600 dark:text-zinc-400">Cancelar</button>
          )}
        </div>
      </form>
    </section>

    <section className="min-w-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
      <h2 className="font-semibold flex items-center mb-4"><FlaskConical className="w-5 h-5 mr-2" />Métodos de estudo ({studyMethods.length})</h2>
      <ul className="text-sm space-y-1 max-h-48 overflow-y-auto mb-4">
        {studyMethods.map((m) => (
          <li key={m.id} className="flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 py-1.5">
            <span>{m.name} <em className="text-zinc-400">({m.category})</em></span>
            <span className="shrink-0 flex gap-2">
              <button disabled={busy} onClick={() => setEditingMethod(m)} className="text-xs text-indigo-500 hover:underline">editar</button>
              <button disabled={busy} onClick={() => handleDeleteStudyMethod(m.id)} className="text-xs text-rose-500 hover:underline">excluir</button>
            </span>
          </li>
        ))}
      </ul>
      {editingMethod && (
        <p className="text-xs text-indigo-500 mb-2">Editando método — as alterações substituem o método selecionado.</p>
      )}
      <form key={editingMethod?.id ?? 'new-method'} onSubmit={(e) => { e.preventDefault(); handleSubmitStudyMethod(e.currentTarget); }} className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <input name="name" placeholder="Nome do método" required defaultValue={editingMethod?.name} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        <select aria-label="Categoria do método de estudo" name="category" required defaultValue={editingMethod?.category} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800">
          <option value="aquisicao">aquisição</option>
          <option value="retencao">retenção</option>
          <option value="aplicacao">aplicação</option>
          <option value="foco">foco</option>
        </select>
        <textarea name="summary" placeholder="Resumo" required defaultValue={editingMethod?.summary} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2" rows={2} />
        <textarea name="steps" placeholder="Passos (um por linha)" required defaultValue={editingMethod?.steps.join('\n')} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2" rows={3} />
        <input name="bestFor" placeholder="Bom para (separado por vírgula)" required defaultValue={editingMethod?.bestFor.join(', ')} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2" />
        <div className="sm:col-span-2 flex gap-2">
          <button disabled={busy} className="flex-1 bg-indigo-600 text-white rounded-lg px-3 py-1.5 disabled:opacity-50">
            {editingMethod ? 'Salvar alterações' : 'Cadastrar método'}
          </button>
          {editingMethod && (
            <button type="button" disabled={busy} onClick={() => setEditingMethod(null)} className="px-3 py-1.5 rounded-lg border text-zinc-600 dark:text-zinc-400">Cancelar</button>
          )}
        </div>
      </form>
    </section>

    <section className="min-w-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
      <h2 className="font-semibold flex items-center mb-4"><Headphones className="w-5 h-5 mr-2" />Episódios de podcast ({episodes.length})</h2>
      <ul className="text-sm space-y-1 max-h-48 overflow-y-auto mb-4">
        {episodes.map((ep) => (
          <li key={ep.id} className="flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 py-1.5">
            <span>{ep.title} <em className="text-zinc-400">({ep.subject}, {ep.durationMinutes} min)</em></span>
            <span className="shrink-0 flex gap-2">
              <button disabled={busy} onClick={() => setEditingEpisode(ep)} className="text-xs text-indigo-500 hover:underline">editar</button>
              <button disabled={busy} onClick={() => handleDeleteEpisode(ep.id)} className="text-xs text-rose-500 hover:underline">excluir</button>
            </span>
          </li>
        ))}
      </ul>
      {editingEpisode && (
        <p className="text-xs text-indigo-500 mb-2">Editando episódio — as alterações substituem o episódio selecionado.</p>
      )}
      <form key={editingEpisode?.id ?? 'new-episode'} onSubmit={(e) => { e.preventDefault(); handleSubmitEpisode(e.currentTarget); }} className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <select aria-label="Tópico do episódio" name="topicId" required defaultValue={editingEpisode?.topicId} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2">
          {mockTopics.map((t) => <option key={t.id} value={t.id}>{t.subject} — {t.name}</option>)}
        </select>
        <input name="title" placeholder="Título" required defaultValue={editingEpisode?.title} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        <input name="subject" placeholder="Matéria" required defaultValue={editingEpisode?.subject} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        <input name="durationMinutes" type="number" min={1} placeholder="Duração (min)" required defaultValue={editingEpisode?.durationMinutes} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800" />
        <textarea name="script" placeholder="Roteiro narrado" required defaultValue={editingEpisode?.script} className="min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 dark:bg-zinc-800 sm:col-span-2" rows={4} />
        <div className="sm:col-span-2 flex gap-2">
          <button disabled={busy} className="flex-1 bg-indigo-600 text-white rounded-lg px-3 py-1.5 disabled:opacity-50">
            {editingEpisode ? 'Salvar alterações' : 'Cadastrar episódio'}
          </button>
          {editingEpisode && (
            <button type="button" disabled={busy} onClick={() => setEditingEpisode(null)} className="px-3 py-1.5 rounded-lg border text-zinc-600 dark:text-zinc-400">Cancelar</button>
          )}
        </div>
      </form>
    </section>
  </div>;
}
