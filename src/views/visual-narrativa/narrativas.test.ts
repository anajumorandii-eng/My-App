// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { interactiveSummaries } from '../../data/interactiveSummaries';
import curriculo from '../../data/deepSummaryContent.json';
import { molde, usarGente } from './gente';
import { montarAto } from './palco';
import { ACENTO, CASCA, type TemaDaNarrativa } from './tinta';
import { NARRATIVAS } from './registro';
import type { Narrativa } from './tipos';

const moldes = (f: string) => new Uint8Array(readFileSync(`public/visual-assets/narrativas/${f}`)).buffer;
usarGente(moldes('gente.bin'), moldes('gente-longe.bin'), moldes('bichos.bin'), moldes('bichos-longe.bin'));
const modulos = import.meta.glob<Record<string, Narrativa>>('./narrativas/*.ts', { eager: true });
const todas = Object.values(modulos).flatMap(m => Object.values(m)).filter(n => Array.isArray(n?.atos));
const lum = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const contraste = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

it('toda narrativa escrita está registrada, e vice-versa', () => {
  expect(todas.map(n => n.id).sort()).toEqual(Object.keys(NARRATIVAS).sort());
  expect((curriculo as unknown[]).length).toBeGreaterThan(600);
});

// O registro aceita qualquer texto como id: um id inventado deixava a cena pronta e nunca exibida.
it('todo id registrado é de um capítulo que existe', () => {
  const ids = new Set(interactiveSummaries.map(s => s.id));
  expect(Object.keys(NARRATIVAS).filter(id => !ids.has(id))).toEqual([]);
});

it('os acentos têm contraste de texto e de botão nos dois temas', () => {
  for (const m of Object.values(ACENTO)) for (const t of ['noite', 'caderno'] as TemaDaNarrativa[]) {
    expect(contraste(m[t], CASCA[t].painel)).toBeGreaterThanOrEqual(4.5); expect(contraste(m[t], CASCA[t].sobre)).toBeGreaterThanOrEqual(4.5); expect(contraste(CASCA[t].suave, CASCA[t].painel)).toBeGreaterThanOrEqual(4.5);
  }
});

describe.each(todas.map(n => [n.id, n] as const))('%s', (_id, n) => {
  it('conta uma história com começo, elos e fecho', () => {
    expect(n.atos.length).toBeGreaterThanOrEqual(4); expect(n.atos.length).toBeLessThanOrEqual(7);
    expect(n.fecho.length).toBeGreaterThan(60);
    expect(new Set(n.atos.map(a => a.trilho)).size).toBe(n.atos.length);
    expect(new Set(n.atos.map(a => a.titulo.join(' '))).size).toBe(n.atos.length);
    n.atos.forEach((a, i) => {
      expect(a.texto.length, a.trilho).toBeGreaterThan(170); expect(a.texto.length, a.trilho).toBeLessThan(460);
      // O gancho é o botão que leva ao ato seguinte: só o último fica sem.
      if (i < n.atos.length - 1) expect(a.gancho.length, a.trilho).toBeGreaterThan(8); else expect(a.gancho).toBe('');
      expect(a.rotulos?.length ?? 0, a.trilho).toBeLessThanOrEqual(4); expect(a.rotulos?.length ?? 0, a.trilho).toBeGreaterThanOrEqual(2);
      // Tocar num detalhe precisa ensinar algo: rótulo sem nota seria só um nome.
      for (const r of a.rotulos ?? []) { expect(r.nota.length, r.t).toBeGreaterThan(40); expect(r.nota.length, r.t).toBeLessThan(190); expect(r.t.length, r.t).toBeLessThanOrEqual(28); }
      expect(a.trilho.length).toBeLessThanOrEqual(18);
    });
  });
  it('monta cada cenário e o anima sem posição inválida', () => {
    for (const a of n.atos) {
      const c = montarAto(a); expect(c.triangulos, a.trilho).toBeGreaterThan(300); expect(c.triangulos, a.trilho).toBeLessThan(420000);
      for (const [t, p] of [[-.4, 0], [0, 0], [2.2, .4], [40, 1]] as const) {
        c.atualizar(t, p);
        c.grupo.traverse((o: THREE.Object3D) => { for (const v of [...o.position.toArray(), ...o.scale.toArray(), o.rotation.x, o.rotation.y, o.rotation.z]) if (!Number.isFinite(v)) throw new Error(`${a.trilho}: posição inválida`); });
      }
    }
  });
});

// Marchar de saia ou túnica pedia um molde que não existe, e a figura saía só com cabeça e mãos.
it('tem corpo para cada roupa, braço e perna que uma cena pode pedir', () => {
  const faltam: string[] = [];
  for (const simples of [true, false]) for (const traje of ['calca', 'saia', 'tunica']) for (const braco of ['baixo', 'frente', 'alto'])
    for (const perna of braco === 'alto' ? ['parado'] : ['parado', 'passo']) if (!molde(`${traje}-${braco}-${perna}`, simples) && !molde(`${traje}-${braco}-parado`, simples)) faltam.push(`${traje}-${braco}-${perna}`);
  expect(faltam).toEqual([]);
});
