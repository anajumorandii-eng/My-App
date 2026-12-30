// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it, vi } from 'vitest';
import { lerEspecie, PESO, type Bicho } from './fauna';
import { Kit } from './cenario';
import { montarAto } from './palco';
import type { Narrativa } from './tipos';

const PASTA = 'public/visual-assets/narrativas/fauna/';
const ler = (b: Bicho) => { const d = gunzipSync(readFileSync(`${PASTA}${b}.bin`)); return lerEspecie(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) as ArrayBuffer); };
const especies = new Map((Object.keys(PESO) as Bicho[]).map(b => [b, ler(b)]));

describe.each([...especies])('%s', (b, e) => {
  it('chega inteiro: malha com o peso declarado, pele e poses dentro da textura', () => {
    expect(existsSync(`${PASTA}${b}.webp`)).toBe(true);
    e.corpos.forEach((c, i) => {
      expect(c.geo.index!.count / 3).toBe(PESO[b][i]);
      const p = c.geo.attributes.position; expect([...c.geo.index!.array].every(v => v < p.count)).toBe(true);
      expect([...p.array].every(v => Number.isFinite(v) && Math.abs(v) <= 1.6)).toBe(true);
      const quadros = c.pos.image.height! / c.linhas; for (const [de, n] of Object.values(e.clipes)) expect(de + n).toBeLessThanOrEqual(quadros);
    });
  });
  it('pisa no chão e tem comprimento 1, para a cena decidir o tamanho', () => {
    const g = e.corpos[0].geo; g.computeBoundingBox(); const t = g.boundingBox!;
    expect(t.max.x - t.min.x).toBeGreaterThan(.8); expect(t.max.x - t.min.x).toBeLessThan(1.3); if (b !== 'garca') expect(Math.abs(t.min.y)).toBeLessThan(.09);
  });
});

it('nenhuma cena pede um jeito que o bicho não sabe fazer', () => {
  const erros: string[] = [], original = Kit.prototype.fauna;
  const espia = vi.spyOn(Kit.prototype, 'fauna').mockImplementation(function (this: Kit, b, lugares) {
    for (const l of lugares ?? []) if (l.jeito && !especies.get(b)!.clipes[l.jeito]) erros.push(`${b}: ${l.jeito}`); return original.call(this, b, lugares) as Kit;
  });
  const modulos = import.meta.glob<Record<string, Narrativa>>('./narrativas/bio*.ts', { eager: true });
  for (const n of Object.values(modulos).flatMap(m => Object.values(m))) for (const a of n.atos ?? []) montarAto(a);
  expect(espia).toHaveBeenCalled(); espia.mockRestore(); expect(erros).toEqual([]);
});
