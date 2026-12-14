// Ferramentas do app dentro do caderno (calculadora, foco, atalhos). No
// Notas+ a gaveta traz calculadora, cronômetro e temporizador; aqui ela traz
// também o que o Crivo já tem sobre o assunto do caderno. Módulo puro.

/**
 * Calculadora sem eval: análise recursiva de + − × ÷ ^, parênteses, vírgula
 * decimal, % e funções comuns da prova (raiz, log, ln, sen, cos, tg, em
 * graus). Devolve null em vez de lançar quando a expressão não fecha.
 */
export function calculate(input: string): number | null {
  const src = input.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/π/g, 'pi');
  let i = 0;
  const peek = () => src[i];
  const eat = (c: string) => (src[i] === c ? (i++, true) : false);
  const FUNCS: Record<string, (x: number) => number> = {
    raiz: Math.sqrt, sqrt: Math.sqrt, log: Math.log10, ln: Math.log,
    sen: (x) => Math.sin((x * Math.PI) / 180), sin: (x) => Math.sin((x * Math.PI) / 180),
    cos: (x) => Math.cos((x * Math.PI) / 180), tg: (x) => Math.tan((x * Math.PI) / 180), tan: (x) => Math.tan((x * Math.PI) / 180),
  };
  const primary = (): number => {
    if (eat('(')) { const v = expr(); if (!eat(')')) throw new Error(); return v; }
    if (eat('-')) return -primary();
    if (eat('+')) return primary();
    const word = /^[a-z]+/.exec(src.slice(i))?.[0];
    if (word) {
      i += word.length;
      if (word === 'pi') return Math.PI;
      if (word === 'e') return Math.E;
      // hasOwn: sem ele, "constructor(1)" acharia Object no protótipo.
      const fn = Object.hasOwn(FUNCS, word) ? FUNCS[word] : undefined;
      if (!fn || !eat('(')) throw new Error();
      const v = expr(); if (!eat(')')) throw new Error();
      return fn(v);
    }
    const num = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(src.slice(i))?.[0];
    if (!num) throw new Error();
    i += num.length;
    let v = Number(num);
    if (eat('%')) v /= 100;
    return v;
  };
  const power = (): number => { const b = primary(); return eat('^') ? b ** power() : b; };
  const term = (): number => {
    let v = power();
    for (;;) {
      if (eat('*')) v *= power();
      else if (eat('/')) v /= power();
      else return v;
    }
  };
  const expr = (): number => {
    let v = term();
    for (;;) {
      if (eat('+')) v += term();
      else if (eat('-')) v -= term();
      else return v;
    }
  };
  if (!src) return null;
  try {
    const v = expr();
    return i === src.length && Number.isFinite(v) && peek() === undefined ? v : null;
  } catch {
    return null;
  }
}

/** Resultado com vírgula e sem ruído de ponto flutuante (0,1 + 0,2 = 0,3). */
export function formatResult(v: number): string {
  const rounded = Number.parseFloat(v.toPrecision(12));
  return rounded.toLocaleString('pt-BR', { maximumFractionDigits: 10 });
}

/** mm:ss do temporizador de foco. */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

const fold = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Tópico do banco que o caderno trata: o de mesma matéria cujo título mais
 * se parece com o do caderno. Sem palavra em comum, nenhum — abrir questões
 * de outro assunto seria pior que abrir a lista geral.
 */
export function topicForNotebook<T extends { id: string; name: string; subject: string }>(nb: { title: string; subject: string }, topics: readonly T[]): T | null {
  if (!nb.subject) return null;
  const words = new Set(fold(nb.title).split(/[^a-z0-9]+/).filter((w) => w.length > 3));
  let best: T | null = null, bestScore = 0;
  for (const t of topics) {
    if (t.subject !== nb.subject) continue;
    const score = fold(t.name).split(/[^a-z0-9]+/).filter((w) => words.has(w)).length;
    if (score > bestScore) { best = t; bestScore = score; }
  }
  return best;
}
