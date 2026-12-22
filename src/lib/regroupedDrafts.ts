// Duas questões da Unifesp 2025 foram refeitas pelo caderno oficial e os itens
// mudaram de comando: o antigo "b" da trilinoleína (éster) cairia embaixo da
// pergunta sobre hidrogenação, e o antigo "c" sumiria da tela e da correção.
// O rascunho por item escrito para o enunciado anterior passa, rotulado, para o
// campo de resposta inteira; os itens novos começam vazios.

/** Questões refeitas que mantiveram o id para preservar as tentativas. */
const REGROUPED = new Set(['disc_unifesp_qui_2025_trilinoleina', 'disc_unifesp_bio_2025_digestao']);

export const itemDraftScope = (id: string | undefined) =>
  `discursiva:${id}:item-answers${id && REGROUPED.has(id) ? ':caderno' : ''}`;

const keyOf = (uid: string, scope: string) =>
  `crivo_study_draft_v1:${encodeURIComponent(uid)}:${encodeURIComponent(scope)}`;

/** O rascunho antigo continua gravado; a migração só acontece uma vez. */
export function migrateRegroupedDraft(uid: string, id: string | undefined) {
  if (!id || !REGROUPED.has(id)) return;
  try {
    // Com o armazenamento bloqueado, só ler `localStorage` já lança: por isso
    // a leitura fica aqui dentro, e não em quem chama.
    const storage = localStorage;
    const newKey = keyOf(uid, itemDraftScope(id));
    if (storage.getItem(newKey) !== null) return;
    const old = JSON.parse(storage.getItem(keyOf(uid, `discursiva:${id}:item-answers`)) ?? 'null');
    const written = Object.entries(old?.responses ?? {})
      .filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim() !== '')
      .sort(([a], [b]) => a.localeCompare(b));
    if (!written.length) return;
    const answerKey = keyOf(uid, `discursiva:${id}:answer`);
    const whole: unknown = JSON.parse(storage.getItem(answerKey) ?? '""');
    const moved = written.map(([letter, text]) => `Item ${letter} do enunciado anterior: ${text.trim()}`);
    storage.setItem(answerKey, JSON.stringify([typeof whole === 'string' ? whole.trim() : '', ...moved].filter(Boolean).join('\n\n')));
    storage.setItem(newKey, JSON.stringify({ enabled: false, responses: {} }));
  } catch { /* sem armazenamento ou rascunho ilegível: não há o que mover */ }
}
