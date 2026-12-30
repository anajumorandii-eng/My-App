import type { Ato, SomDoAto } from './tipos';

/**
 * Som ambiente das narrativas, gerado no aparelho.
 *
 * Nada de arquivo de áudio: vento, mar e multidão são ruído filtrado, e sino e
 * tambor são osciladores curtos. Assim funciona sem rede, não pesa no
 * carregamento e não depende de licença de gravação.
 */
export function sonsDoAto(a: Ato): readonly SomDoAto[] {
  if (a.som) return a.som;
  if (a.chao === 'mapa' || a.chao === 'espaco' || a.chao === 'palco') return ['vento'];
  const s: SomDoAto[] = a.luz === 'guerra' ? ['artilharia', 'fogo'] : a.luz === 'noite' ? ['grilos', 'vento'] : a.chao === 'mar' ? ['mar'] : a.chao === 'mata' ? ['mata'] : a.chao === 'cidade' ? ['multidao'] : ['vento'];
  if (a.luz === 'dia' && a.chao !== 'neve' && a.chao !== 'areia') s.push('passaros');
  return s;
}

export interface Ambiente { tocar(sons: readonly SomDoAto[]): void; baixar(falando: boolean): void; parar(): void }

/** `null` quando o aparelho não tem Web Audio: a história segue sem som. */
export function criarAmbiente(ctx: BaseAudioContext): Ambiente {
  const geral = ctx.createGain(); geral.gain.value = 0; geral.connect(ctx.destination);
  const dur = 4, ruido = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), r = ruido.getChannelData(0); let b = 0, semente = 12345;
  const sorte = () => { semente = (semente * 16807) % 2147483647; return semente / 2147483647; };
  // Ruído marrom de leve: o branco puro soa como chiado de rádio.
  for (let i = 0; i < r.length; i++) { b = b * .96 + (sorte() * 2 - 1) * .28; r[i] = b; }
  for (let i = 0; i < 2000; i++) { const u = i / 2000; r[r.length - 2000 + i] = r[r.length - 2000 + i] * (1 - u) + r[i] * u; }
  let volume = 0, atual: { saida: GainNode; fontes: AudioScheduledSourceNode[]; relogio: number } | null = null;
  const vai = (g: AudioParam, v: number, s: number) => { g.cancelScheduledValues(ctx.currentTime); g.setTargetAtTime(v, ctx.currentTime, s); };

  function montar(sons: readonly SomDoAto[]) {
    const saida = ctx.createGain(); saida.gain.value = 0; saida.connect(geral);
    const fontes: AudioScheduledSourceNode[] = [], golpes: { a: number; b: number; fn: (t: number) => void; em: number }[] = [];
    const cama = (tipo: BiquadFilterType, f: number, q: number, ganho: number, lfo = 0, fundo = 0) => {
      const s = ctx.createBufferSource(); s.buffer = ruido; s.loop = true; s.playbackRate.value = .9 + sorte() * .2; const l = ctx.createBiquadFilter(); l.type = tipo; l.frequency.value = f; l.Q.value = q; const g = ctx.createGain(); g.gain.value = ganho; s.connect(l).connect(g).connect(saida); s.start(0, sorte() * dur); fontes.push(s);
      if (lfo) { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = lfo; og.gain.value = ganho * fundo; o.connect(og).connect(g.gain); o.start(); fontes.push(o); }
    };
    const nota = (t: number, f0: number, f1: number, d: number, g0: number, forma: OscillatorType = 'sine') => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = forma; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(g0, t + Math.min(.02, d * .2)); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(saida); o.start(t); o.stop(t + d + .05); };
    const sopro = (t: number, f: number, d: number, g0: number) => { const s = ctx.createBufferSource(); s.buffer = ruido; const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = f; const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(g0, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l).connect(g).connect(saida); s.start(t, sorte() * 2, d + .1); };
    const cada = (a: number, b2: number, fn: (t: number) => void) => golpes.push({ a, b: b2, fn, em: ctx.currentTime + .3 + sorte() * a });
    for (const s of sons) switch (s) {
      case 'vento': cama('bandpass', 420, .7, .5, .11, .6); cama('lowpass', 190, .4, .4, .07, .4); break;
      case 'mar': cama('lowpass', 520, .3, .75, .12, .7); cama('highpass', 1500, .3, .1, .12, .9); cada(6, 13, t => { nota(t, 1500, 950, .35, .05, 'triangle'); nota(t + .42, 1450, 900, .3, .04, 'triangle'); }); break;
      case 'mata': cama('bandpass', 900, .5, .2, .09, .5); cama('highpass', 3400, .4, .06, 6, .6); cada(1.6, 5, t => { const f = 1700 + sorte() * 1600; for (let i = 0; i < 3; i++) nota(t + i * .13, f, f * 1.25, .1, .045); }); break;
      case 'passaros': cada(1.4, 5, t => { const f = 2300 + sorte() * 1500, n = 2 + Math.floor(sorte() * 4); for (let i = 0; i < n; i++) nota(t + i * .12, f, f * (i % 2 ? .82 : 1.2), .09, .035); }); break;
      case 'grilos': cada(.7, 1.3, t => { for (let i = 0; i < 4; i++) nota(t + i * .06, 4300, 4250, .04, .018); }); break;
      case 'multidao': cama('bandpass', 480, 1.1, .42, .31, .35); cama('bandpass', 1050, 1.4, .2, .47, .5); cada(2, 6, t => nota(t, 210 + sorte() * 90, 170 + sorte() * 60, .28, .03, 'triangle')); break;
      case 'fogo': cama('lowpass', 300, .4, .28, .7, .4); cada(.08, .5, t => sopro(t, 3500, .04, .22 * sorte() + .03)); break;
      case 'artilharia': cama('lowpass', 130, .5, .5, .09, .5); cada(1.8, 5.5, t => { sopro(t, 170, 1.7, 1.1); nota(t, 72, 30, .9, .32); }); break;
      case 'chuva': cama('highpass', 1300, .2, .32, .06, .2); cama('lowpass', 700, .3, .25); break;
      case 'sino': cada(4.5, 7, t => { for (const [m, g] of [[1, .1], [2.01, .055], [2.76, .04], [5.4, .015]] as const) nota(t, 262 * m, 261 * m, 3.4 / Math.sqrt(m), g); }); break;
      case 'maquinas': cama('lowpass', 240, .8, .55, 2.1, .7); cada(.95, .96, t => { sopro(t, 1400, .1, .2); sopro(t + .47, 800, .13, .16); }); break;
      case 'trem': cama('lowpass', 210, .5, .45); cada(.78, .8, t => { sopro(t, 1700, .06, .2); sopro(t + .17, 1500, .06, .15); }); cada(11, 19, t => { nota(t, 620, 600, 1.1, .05, 'triangle'); nota(t, 740, 720, 1.1, .04, 'triangle'); }); break;
      case 'dentro': cama('lowpass', 150, .7, .75, .09, .45); cama('bandpass', 330, 2.2, .12, .17, .7); cada(3, 9, t => nota(t, 190 + sorte() * 80, 320 + sorte() * 160, .22, .03)); break;
      case 'pulso': cada(1.02, 1.04, t => { nota(t, 62, 40, .22, .34); nota(t + .3, 54, 36, .18, .2); }); break;
      case 'tambor': cada(1.18, 1.2, t => { nota(t, 120, 55, .34, .3); nota(t + .3, 130, 60, .2, .17); nota(t + .6, 120, 55, .3, .24); }); break;
    }
    // Os golpes são agendados pouco antes da hora: fila longa soaria depois do ato trocar.
    const agendar = () => { const ate = ctx.currentTime + 1.2; for (const g of golpes) while (g.em < ate) { g.fn(g.em); g.em += g.a + sorte() * (g.b - g.a); } };
    agendar(); vai(saida.gain, 1, .7);
    return { saida, fontes, relogio: typeof window === 'undefined' ? 0 : window.setInterval(agendar, 500) };
  }
  const soltar = (x: NonNullable<typeof atual>, s: number) => { if (typeof window !== 'undefined') window.clearInterval(x.relogio); vai(x.saida.gain, 0, s / 3); const f = ctx.currentTime + s; for (const n of x.fontes) n.stop(f); };
  return {
    tocar(sons) { if (atual) soltar(atual, 2); atual = montar(sons); volume = .5; vai(geral.gain, volume, .5); },
    // A voz vem primeiro: o ambiente recua enquanto ela fala.
    baixar(f) { if (atual) vai(geral.gain, f ? volume * .32 : volume, .5); },
    parar() { if (atual) soltar(atual, .8); atual = null; vai(geral.gain, 0, .25); },
  };
}
