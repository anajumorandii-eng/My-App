import { describe, expect, it } from 'vitest';
import { TINTAS, TINTAS_ANATOMICAS, tintaDaCena, type MateriaDaCena, type SistemaAnatomico, type TemaDaCena } from './immersivePalette';

const luminance = (hex: string) => [1, 3, 5]
  .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + .05) / (lo + .05);
};
const hue = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (!d) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};

const materias = Object.keys(TINTAS) as MateriaDaCena[];
const temas: TemaDaCena[] = ['noite', 'caderno'];

describe('tinta das cenas imersivas', () => {
  for (const materia of materias) for (const tema of temas) {
    const { casca, canvas } = TINTAS[materia][tema];
    it(`${materia}/${tema}: acento legível como texto e como botão`, () => {
      // O acento é o itálico do título, o rótulo da etapa e o trilho ativo.
      expect(contrast(casca.accent, casca.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(casca.onAccent, casca.accent)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(casca.ink, casca.bg)).toBeGreaterThanOrEqual(7);
      expect(contrast(casca.dim, casca.bg)).toBeGreaterThanOrEqual(4.5);
    });
    it(`${materia}/${tema}: canvas e casca usam o mesmo fundo e o mesmo acento`, () => {
      // Se divergissem, a faixa de baixo (casca) e a cena (canvas) mostrariam
      // uma emenda visível onde o degradê termina.
      expect(canvas.fundo).toBe(casca.bg);
      expect(canvas.acento).toBe(casca.accent);
    });
  }

  it('cada matéria tem acento de família de cor própria no tema noite', () => {
    // O defeito corrigido era justamente este: todas as matérias com o mesmo lima.
    const tons = materias.map(m => hue(TINTAS[m].noite.casca.accent));
    for (let i = 0; i < tons.length; i++) for (let j = i + 1; j < tons.length; j++) {
      const distancia = Math.min(Math.abs(tons[i] - tons[j]), 360 - Math.abs(tons[i] - tons[j]));
      expect(distancia, `${materias[i]} × ${materias[j]}`).toBeGreaterThanOrEqual(12);
    }
  });

  it.each(Object.keys(TINTAS_ANATOMICAS) as SistemaAnatomico[])('%s mantém contraste e sincroniza o palco com o fundo da cena', (system) => {
    const { casca, canvas } = tintaDaCena('biologia', 'noite', system);
    expect(canvas.fundo).toBe(casca.bg);
    expect(canvas.acento).toBe(casca.accent);
    expect(contrast(casca.bg, canvas.brilho[0])).toBeLessThan(1.5);
    expect(contrast(casca.onAccent, casca.accent)).toBeGreaterThanOrEqual(4.5);
    for (const surface of [casca.bg, casca.panel, canvas.brilho[0]]) {
      for (const text of [casca.ink, casca.dim, casca.accent]) {
        expect(contrast(text, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(tintaDaCena('biologia', 'caderno', system)).toBe(TINTAS.biologia.caderno);
  });
});
