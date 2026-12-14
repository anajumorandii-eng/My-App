import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import OpticsLab from './OpticsLab';
import { OPTICS_LAB_CHAPTERS, type OpticsLabKey } from './opticsLabChapters';
import {
  EXPERIMENTOS, acomodar, cauchyIndex, criticalAngle, gaussImage, hyperopiaLens, lensmakerFocal, magnification,
  mirrorMinHeight, myopiaLens, reflectedRotation, shadowRadius, snellAngle, telescopeGain, tracarElemento, vergence,
  type Estado, type ExperimentoId, type Vec, type Vista,
} from './opticsLabModel';
import { hasOpticsLab, immersiveSceneFor } from '../visual-immersive/registry';

const leitura = (id: ExperimentoId, estado: Partial<Estado>, rotulo: string, equacao = true) => {
  const exp = EXPERIMENTOS[id];
  const cena = exp.montar({ ...exp.inicial, ...estado } as Estado, { equacao });
  const l = cena.leituras.find(x => x.rotulo === rotulo);
  if (!l) throw new Error(`sem leitura "${rotulo}" em ${id}`);
  return l.valor;
};

describe('Laboratório de óptica: fórmulas', () => {
  it('sombra de 0,75 m, espelho mínimo de 0,85 m e raio refletido girando o dobro', () => {
    expect(shadowRadius(0.3, 2, 5)).toBeCloseTo(0.75, 10);
    expect(mirrorMinHeight(1.7)).toBeCloseTo(0.85, 10);
    expect(reflectedRotation(10)).toBe(20);
  });

  it("f = 20 e p = 30: p' = 60 e A = −2; com f = −20: p' = −12 e A = +0,4", () => {
    expect(gaussImage(20, 30)).toBeCloseTo(60, 8);
    expect(magnification(30, 60)).toBeCloseTo(-2, 8);
    expect(gaussImage(-20, 30)).toBeCloseTo(-12, 8);
    expect(magnification(30, -12)).toBeCloseTo(0.4, 8);
    expect(vergence(0.2)).toBeCloseTo(5, 8);
  });

  it('Snell ar → vidro a 60°: 35°; saindo do vidro a 60°, reflexão total; ângulo limite 41,8°', () => {
    expect(snellAngle(1, 60, 1.5)).toBeCloseTo(35.26, 1);
    expect(snellAngle(1.5, 30, 1)).toBeCloseTo(48.59, 1);
    expect(snellAngle(1.5, 60, 1)).toBeNull();
    expect(criticalAngle(1.5, 1)).toBeCloseTo(41.81, 1);
  });

  it('Halley: R₁ = +20, R₂ = −30, n = 1,5 dá f = 24 cm no ar e 96 cm na água', () => {
    expect(lensmakerFocal(1.5, 1, 20, -30)).toBeCloseTo(24, 8);
    expect(lensmakerFocal(1.5, 4 / 3, 20, -30)).toBeCloseTo(96, 6);
  });

  it('visão e instrumentos: −2 di para o míope, +2 di para o hipermétrope, luneta 100/5 = 20×', () => {
    expect(myopiaLens(0.5)).toBeCloseTo(-2, 8);
    expect(hyperopiaLens(0.5)).toBeCloseTo(2, 8);
    expect(telescopeGain(100, 5)).toBe(20);
  });

  it('Cauchy do vidro: violeta ≈ 1,531 e vermelho ≈ 1,513', () => {
    expect(cauchyIndex(400)).toBeCloseTo(1.5309, 3);
    expect(cauchyIndex(700)).toBeCloseTo(1.5132, 3);
  });
});

/** Distância do ponto `q` à reta que passa por `a` e `b`. */
const distReta = (q: Vec, a: Vec, b: Vec) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  return Math.abs(dy * (q[0] - a[0]) - dx * (q[1] - a[1])) / Math.hypot(dx, dy);
};

describe('Laboratório de óptica: os raios cruzam onde Gauss manda', () => {
  const vista: Vista = { xMin: -60, xMax: 60, yMin: -40, yMax: 40, passo: 5, unidade: 'cm' };
  const casos: [string, number, number, boolean][] = [
    ['lente convergente, objeto além de 2F', 25, 10, false],
    ['lente convergente, objeto entre F e a lente (lupa)', 6, 10, false],
    ['lente divergente', 24, -12, false],
    ['espelho côncavo, imagem real', 30, 12, true],
    ['espelho côncavo, imagem virtual', 8, 12, true],
    ['espelho convexo', 30, -12, true],
  ];
  it.each(casos)('%s', (_nome, p, f, espelho) => {
    const h = 5;
    const t = tracarElemento(p, h, f, vista, espelho);
    const pi = gaussImage(f, p);
    expect(t.pImagem).toBeCloseTo(pi, 8);
    const imagem: Vec = [espelho ? -pi : pi, magnification(p, pi) * h];
    expect(t.raios.length).toBe(3);
    for (const r of t.raios) {
      // A saída (real) ou o prolongamento (virtual) passa pela ponta da imagem.
      const [a, b] = r.saida;
      expect(distReta(imagem, a, b)).toBeLessThan(1e-6);
      if (pi < 0) expect(r.virtual).toBeDefined();
    }
  });

  it('objeto no foco: sem imagem e só dois raios notáveis', () => {
    const t = tracarElemento(10, 5, 10, vista, false);
    expect(Number.isFinite(t.pImagem)).toBe(false);
    expect(t.raios).toHaveLength(2);
  });
});

describe('Laboratório de óptica: leituras dos experimentos', () => {
  it('lente convergente da referência: p = 25, f = 10 dá p\' = 16,7 cm e A = −0,67', () => {
    expect(leitura('lenteConvergente', { p: 25, h: 5, f: 10 }, "Distância da imagem p'")).toBe('16,7 cm');
    expect(leitura('lenteConvergente', { p: 25, h: 5, f: 10 }, 'Aumento A')).toBe('−0,67');
    expect(leitura('lenteConvergente', { p: 25, h: 5, f: 10 }, 'Imagem')).toBe('Real, invertida, reduzida');
    expect(leitura('lenteConvergente', { p: 6, h: 5, f: 10 }, 'Imagem')).toBe('Virtual, direita, ampliada');
    expect(leitura('lenteConvergente', { p: 20, h: 5, f: 10 }, 'Imagem')).toBe('Real, invertida, mesmo tamanho');
  });

  it('anteparo (mecanismo do exemplo B): borrão fora de p′, nítida quando o anteparo está em p′', () => {
    expect(leitura('lenteConvergente', { p: 14, f: 10, a: 20 }, 'No anteparo')).toMatch(/^Borrão de \d+,\d cm$/);
    expect(leitura('lenteConvergente', { p: 20, f: 10, a: 20 }, 'No anteparo')).toBe('Nítida');
    expect(leitura('lenteConvergente', { p: 25, f: 10, a: 16.5 }, 'No anteparo')).toBe('Nítida');
    expect(leitura('lenteConvergente', { p: 6, f: 10, a: 20 }, 'No anteparo')).toBe('Nada: a imagem é virtual');
    const exp = EXPERIMENTOS.lenteConvergente;
    const nitida = exp.montar({ ...exp.inicial, p: 20, a: 20 }, { equacao: false });
    expect(nitida.pecas.some(p => p.tipo === 'mancha')).toBe(false);
    expect(nitida.pecas.some(p => p.tipo === 'seta' && p.papel === 'imagem' && p.x === 20)).toBe(true);
    const borrada = exp.montar({ ...exp.inicial, p: 14, a: 20 }, { equacao: false });
    expect(borrada.pecas.some(p => p.tipo === 'mancha')).toBe(true);
    expect(borrada.pecas.some(p => p.tipo === 'seta' && p.papel === 'imagem')).toBe(false);
  });

  it('lente divergente: sempre virtual, direita e reduzida', () => {
    for (const p of [3, 12, 40]) expect(leitura('lenteDivergente', { p }, 'Imagem')).toBe('Virtual, direita, reduzida');
  });

  it('a equação de Gauss só aparece com os números quando o capítulo a pede', () => {
    const exp = EXPERIMENTOS.lenteConvergente;
    expect(exp.montar(exp.inicial, { equacao: true }).equacao).toContain("1/f = 1/p + 1/p'");
    expect(exp.montar(exp.inicial, { equacao: false }).equacao).toBeUndefined();
  });

  it('sombra: fonte pontual dá 0,75 m; fonte larga encolhe a sombra e abre penumbra', () => {
    expect(leitura('sombra', { s: 0, d: 2, D: 5 }, 'Raio da sombra')).toBe('0,75 m');
    expect(leitura('sombra', { s: 0, d: 2, D: 5 }, 'Raio externo da penumbra')).toBe('sem penumbra');
    expect(leitura('sombra', { s: 0.1, d: 2, D: 5 }, 'Raio da sombra')).toBe('0,60 m');
    expect(leitura('sombra', { s: 0.1, d: 2, D: 5 }, 'Raio externo da penumbra')).toBe('0,90 m');
  });

  it('refração: vidro → ar a 60° é reflexão total; ar → vidro nunca tem ângulo limite', () => {
    expect(leitura('refracao', { cima: 'vidro', baixo: 'ar', t: 60 }, 'Ângulo de refração θ₂')).toBe('não há');
    expect(leitura('refracao', { cima: 'vidro', baixo: 'ar', t: 60 }, 'Luz refletida')).toBe('100 %');
    expect(leitura('refracao', { cima: 'ar', baixo: 'vidro', t: 60 }, 'Ângulo de refração θ₂')).toBe('35,3°');
    expect(leitura('refracao', { cima: 'vidro', baixo: 'ar', t: 10 }, 'Ângulo limite L')).toBe('41,8°');
  });

  it('prisma: o violeta desvia mais que o vermelho', () => {
    const exp = EXPERIMENTOS.prisma;
    const cena = exp.montar(exp.inicial, { equacao: false });
    const graus = (r: string) => Number(cena.leituras.find(l => l.rotulo === r)!.valor.replace('°', '').replace(',', '.'));
    expect(graus('Desvio do violeta')).toBeGreaterThan(graus('Desvio do vermelho'));
    expect(graus('Desvio do vermelho')).toBeGreaterThan(30);
  });

  it('fabricante: f = 24 cm no ar e ≈ 94 cm na água (n = 1,33) para R₁ = 20 e R₂ = −30', () => {
    expect(leitura('fabricante', { c1: 1 / 20, c2: -1 / 30, n: 1.5, meio: 'ar' }, 'Distância focal f')).toBe('24,0 cm');
    expect(leitura('fabricante', { c1: 1 / 20, c2: -1 / 30, n: 1.5, meio: 'agua' }, 'Distância focal f')).toBe('93,9 cm');
    expect(leitura('fabricante', { c1: -1 / 20, c2: 1 / 30, n: 1.5, meio: 'ar' }, 'Comportamento')).toBe('Divergente');
  });

  it('associação: +4 di com −4 di justapostas zeram a vergência', () => {
    expect(leitura('associacao', { v1: 4, v2: -4, d: 0 }, 'Vergência do conjunto V')).toBe('0,00 di');
    expect(leitura('associacao', { v1: 4, v2: 2, d: 0 }, 'Foco do conjunto')).toBe('16,7 cm');
  });

  it('olho: o míope não foca de longe e a lente de −2 di corrige; o hipermétrope, de perto, com +2 di', () => {
    expect(acomodar('normal', Infinity).foco).toBe('na retina');
    expect(acomodar('normal', 25).foco).toBe('na retina');
    expect(acomodar('miopia', Infinity).foco).toBe('antes da retina');
    expect(acomodar('hipermetropia', 25).foco).toBe('depois da retina');
    expect(leitura('olho', { defeito: 'miopia', lente: 'sem', x: 600 }, 'Imagem')).toBe('antes da retina');
    expect(leitura('olho', { defeito: 'miopia', lente: 'com', x: 600 }, 'Imagem')).toBe('na retina');
    expect(leitura('olho', { defeito: 'hipermetropia', lente: 'sem', x: 25 }, 'Imagem')).toBe('depois da retina');
    expect(leitura('olho', { defeito: 'hipermetropia', lente: 'com', x: 25 }, 'Imagem')).toBe('na retina');
  });

  it('luneta: G = f_ob/f_oc', () => {
    expect(leitura('luneta', { fob: 40, foc: 8 }, 'Aumento angular G')).toBe('5,0×');
  });

  it('microscópio: aumento total é o produto dos dois', () => {
    // p = 1,8 e f_ob = 1,5: I₁ a 9 cm, A_ob = −5. Ocular a 12 cm com f = 4: p₂ = 3, A_oc = 4. Total −20×.
    expect(leitura('microscopio', { p: 1.8, fob: 1.5, foc: 4 }, 'Aumento total')).toBe('−20×');
    expect(leitura('microscopio', { p: 1.8, fob: 1.5, foc: 4 }, 'Imagem final')).toBe('Virtual, invertida, ampliada');
  });

  // Cada controle nos dois extremos, combinados: nenhuma peça pode sair com NaN,
  // que o SVG desenharia como nada (o defeito do .webp transparente, de novo).
  it.each(Object.keys(EXPERIMENTOS) as ExperimentoId[])('%s monta sem NaN em todos os extremos dos controles', id => {
    const exp = EXPERIMENTOS[id];
    const extremos = exp.deslizadores.map(d => [d.min, d.max, (d.min + d.max) / 2]);
    const combos: Estado[] = [exp.inicial];
    const rec = (i: number, acc: Estado) => {
      if (i === exp.deslizadores.length) { combos.push(acc); return; }
      for (const v of extremos[i]) rec(i + 1, { ...acc, [exp.deslizadores[i].id]: v });
    };
    rec(0, { ...exp.inicial });
    for (const esc of exp.escolhas ?? []) for (const op of esc.opcoes) combos.push({ ...exp.inicial, [esc.id]: op.valor });
    for (const estado of combos) {
      const cena = exp.montar(estado, { equacao: true });
      const nums = JSON.stringify(cena.pecas, (_k, v) => (typeof v === 'number' && !Number.isFinite(v) ? '__NaN__' : v));
      expect(nums, JSON.stringify(estado)).not.toContain('__NaN__');
      expect(cena.leituras.length).toBeGreaterThan(0);
      expect(cena.descricao).not.toMatch(/NaN|undefined/);
      for (const l of cena.leituras) expect(l.valor, l.rotulo).not.toMatch(/NaN|undefined/);
    }
  });
});

const CAPITULOS = Object.entries(OPTICS_LAB_CHAPTERS) as [OpticsLabKey, (typeof OPTICS_LAB_CHAPTERS)[OpticsLabKey]][];

describe('Laboratório de óptica: registro e tela', () => {
  it('os nove capítulos de óptica abrem o laboratório', () => {
    expect(CAPITULOS).toHaveLength(9);
    for (const [, c] of CAPITULOS) {
      expect(immersiveSceneFor(c.id)).not.toBeNull();
      expect(hasOpticsLab(c.id)).toBe(true);
    }
    expect(hasOpticsLab('summary-fisica-imas-campo-de-inducao-magnetico-devido-a-imas-e-campo-magnetico-terrestre')).toBe(false);
  });

  it('todo experimento tem texto de "Como funciona" e um "Experimente" próprios', () => {
    const textos = new Set<string>();
    for (const exp of Object.values(EXPERIMENTOS)) {
      expect(exp.comoFunciona.length).toBeGreaterThan(120);
      expect(exp.experimente.length).toBeGreaterThan(60);
      expect(textos.has(exp.comoFunciona)).toBe(false);
      textos.add(exp.comoFunciona);
    }
  });

  it.each(CAPITULOS)('%s: alterna experimentos e o controle muda a leitura', (key, capitulo) => {
    const { container } = render(<OpticsLab kind={key} />);
    for (const id of capitulo.experimentos) {
      if (capitulo.experimentos.length > 1) fireEvent.click(screen.getByRole('button', { name: EXPERIMENTOS[id].nome }));
      const painel = container.querySelector('.olab-painel') as HTMLElement;
      expect(within(painel).getByRole('heading', { name: EXPERIMENTOS[id].nome })).toBeInTheDocument();
      const svg = container.querySelector('svg.olab-svg')!;
      expect(svg.getAttribute('aria-label')).toBeTruthy();
      const slider = painel.querySelector('input[type="range"]') as HTMLInputElement | null;
      if (slider) {
        const antes = svg.getAttribute('aria-label');
        fireEvent.change(slider, { target: { value: slider.value === slider.max ? slider.min : slider.max } });
        expect(svg.getAttribute('aria-label')).not.toBe(antes);
      }
    }
  });

  it('câmara escura: arrastar a ponta sem mexer na vertical não muda a altura do objeto', () => {
    // O pé do objeto fica em y = −3; a ponta de 8 cm está em y = 5. O arraste
    // gravava y = 5 como altura e a ponta pulava 3 cm abaixo do ponteiro.
    const { container } = render(<OpticsLab kind="fundamentos" />);
    fireEvent.click(screen.getByRole('button', { name: 'Câmara escura' }));
    const svg = container.querySelector('svg.olab-svg') as SVGSVGElement;
    // Vista de x −32…17 e y −10…12: 10 px por cm.
    svg.getBoundingClientRect = () => ({ left: 0, top: 0, width: 490, height: 220, right: 490, bottom: 220, x: 0, y: 0, toJSON: () => ({}) });
    fireEvent.pointerDown(container.querySelector('.olab-alca')!);
    fireEvent.pointerMove(window, { clientX: (-20 + 32) * 10, clientY: (12 - 5) * 10 });
    fireEvent.pointerUp(window);
    const [altura, distancia] = Array.from(container.querySelectorAll('.olab-painel input[type="range"]')) as HTMLInputElement[];
    expect(distancia.value).toBe('20');
    expect(altura.value).toBe('8');
  });

  it('Restaurar devolve o estado inicial do experimento', () => {
    const { container } = render(<OpticsLab kind="lentesGrafico" />);
    const slider = container.querySelector('.olab-painel input[type="range"]') as HTMLInputElement;
    fireEvent.change(slider, { target: { value: '6' } });
    expect(slider.value).toBe('6');
    fireEvent.click(screen.getByRole('button', { name: 'Restaurar' }));
    expect(slider.value).toBe('14');
  });
});
