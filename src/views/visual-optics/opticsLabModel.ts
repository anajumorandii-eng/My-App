/**
 * Laboratório de óptica: o modelo puro por trás das nove cenas de óptica da
 * aba Visual. Sem React e sem DOM, para rodar em `node:test`/vitest.
 *
 * A Ana Júlia recusou as cenas 3D anteriores (banco inclinado, traço fino,
 * fórmula fantasma ao fundo) e escolheu a linguagem de simulador: perfil plano
 * sobre quadriculado, objeto que se arrasta, imagem que se forma no lugar
 * certo e uma leitura numérica que acompanha. Para isso a geometria tem de ser
 * a de verdade: os raios saem da posição do objeto e cruzam exatamente no
 * ponto que a equação de Gauss dá, porque é a coincidência dos dois que ensina.
 *
 * Cada experimento é `controles + montar(estado) → cena`. A cena é uma lista
 * de peças em coordenadas do mundo (cm ou m, y para cima); quem desenha é
 * `OpticsLab.tsx`, que não sabe física nenhuma.
 */

export const DEG = Math.PI / 180;

// ---------------------------------------------------------------- fórmulas

export const shadowRadius = (r: number, dDisc: number, dScreen: number) => (r * dScreen) / dDisc;
export const mirrorMinHeight = (h: number) => h / 2;
export const reflectedRotation = (alphaDeg: number) => 2 * alphaDeg;
/** 1/f = 1/p + 1/p' resolvida para p'. Objeto no foco: imagem no infinito. */
export const gaussImage = (f: number, p: number) => 1 / (1 / f - 1 / p);
export const magnification = (p: number, pImage: number) => -pImage / p;
export function snellAngle(n1: number, thetaDeg: number, n2: number): number | null {
  const s = (n1 / n2) * Math.sin(thetaDeg * DEG);
  return Math.abs(s) > 1 ? null : Math.asin(s) / DEG;
}
export const criticalAngle = (nDense: number, nLight: number) => Math.asin(nLight / nDense) / DEG;
/** Halley: 1/f = (n_lente/n_meio − 1)(1/R₁ − 1/R₂); R infinito entra como 1/R = 0. */
export const lensmakerFocal = (nLens: number, nMedium: number, r1: number, r2: number) => 1 / ((nLens / nMedium - 1) * (1 / r1 - 1 / r2));
export const vergence = (fMeters: number) => 1 / fMeters;
export const myopiaLens = (farPointM: number) => -1 / farPointM;
export const hyperopiaLens = (nearPointM: number, normalNear = 0.25) => 1 / normalNear - 1 / nearPointM;
export const telescopeGain = (fObj: number, fOc: number) => fObj / fOc;

/** Reflectância de Fresnel para luz natural (média das duas polarizações). */
export function fresnelReflectance(n1: number, n2: number, thetaDeg: number): number {
  const t2 = snellAngle(n1, thetaDeg, n2);
  if (t2 === null) return 1;
  const ci = Math.cos(thetaDeg * DEG), ct = Math.cos(t2 * DEG);
  const rs = ((n1 * ci - n2 * ct) / (n1 * ci + n2 * ct)) ** 2;
  const rp = ((n1 * ct - n2 * ci) / (n1 * ct + n2 * ci)) ** 2;
  return (rs + rp) / 2;
}

/** Cauchy para um vidro óptico comum: n(λ) = A + B/λ², λ em nm. */
export const cauchyIndex = (lambdaNm: number) => 1.5046 + 4200 / lambdaNm ** 2;

// ---------------------------------------------------------------- formato

const nf = (digits: number) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
/** Número em pt-BR com sinal de menos tipográfico. */
export function fmt(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return '∞';
  const text = nf(digits).format(Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value);
  return text.replace('-', '−');
}
const cm = (v: number, d = 1) => `${fmt(v, d)} cm`;
const graus = (v: number, d = 1) => `${fmt(v, d)}°`;

// ---------------------------------------------------------------- cena

export type Vec = [number, number];
export type Tinta = 'raio' | 'raio2' | 'raio3' | 'imagem' | 'objeto' | 'guia' | 'fraco';

export type Peca =
  | { tipo: 'raio'; pontos: Vec[]; tinta?: Tinta; cor?: string; tracejado?: boolean; alfa?: number; largura?: number }
  | { tipo: 'seta'; x: number; base: number; topo: number; papel: 'objeto' | 'imagem'; virtual?: boolean; rotulo?: string; arrastavel?: boolean }
  | { tipo: 'lente'; x: number; meia: number; convergente: boolean; perfil?: Vec[] }
  | { tipo: 'espelho'; x: number; meia: number; curva: number }
  | { tipo: 'superficie'; de: Vec; ate: Vec; hachura?: 1 | -1 }
  | { tipo: 'marca'; x: number; y?: number; rotulo: string; forte?: boolean }
  | { tipo: 'regiao'; pontos: Vec[]; papel: 'vidro' | 'agua' | 'meio' | 'sombra' | 'penumbra' | 'olho' | 'caixa' | 'luz'; cor?: string }
  | { tipo: 'texto'; x: number; y: number; texto: string; ancora?: 'start' | 'middle' | 'end'; fraco?: boolean }
  | { tipo: 'ponto'; x: number; y: number; papel: 'fonte' | 'foco' | 'imagem' | 'olho'; cor?: string; raio?: number }
  | { tipo: 'selo'; x: number; y: number; texto: string; papel: 'imagem' | 'alerta' | 'neutro' }
  | { tipo: 'arco'; centro: Vec; raio: number; de: number; ate: number; rotulo?: string }
  /** Borrão de luz no anteparo: a faixa que os raios iluminam fora de foco. */
  | { tipo: 'mancha'; x: number; de: number; ate: number; alfa: number };

export interface Vista { xMin: number; xMax: number; yMin: number; yMax: number; passo: number; unidade: 'cm' | 'm' }

export interface Leitura { rotulo: string; valor: string; destaque?: boolean }

export interface Cena {
  vista: Vista;
  pecas: Peca[];
  leituras: Leitura[];
  /** Frase para leitor de tela: o que a cena mostra neste estado. */
  descricao: string;
  /** Equação com os números do estado, quando o capítulo a pede. */
  equacao?: string;
  /** Nome de cada raio pela sua tinta, para a legenda. */
  legenda?: { tinta: Tinta; texto: string }[];
}

export interface Deslizador {
  id: string; rotulo: string; simbolo?: string; min: number; max: number; passo: number; unidade: string;
  /** Texto do valor; sem ele, `fmt(v)` + unidade. */
  formato?: (v: number) => string;
}
export interface Escolha { id: string; rotulo: string; opcoes: { valor: string; rotulo: string }[] }
export type Estado = Record<string, number | string>;

export interface Experimento {
  id: ExperimentoId;
  nome: string;
  deslizadores: Deslizador[];
  escolhas?: Escolha[];
  inicial: Estado;
  /** Deslizador varrido pelo botão Animar: o movimento que forma a imagem. */
  varrer?: { id: string; de: number; ate: number };
  /** Arrastar o objeto mexe nestes dois controles (x → distância, y → altura). */
  /** `base`: altura do pé do objeto; o controle `y` guarda a altura acima dele. */
  arraste?: { x: string; y: string; sinalX: 1 | -1; base?: number };
  comoFunciona: string;
  experimente: string;
  montar: (e: Estado, opcoes: { equacao: boolean }) => Cena;
}

export type ExperimentoId =
  | 'lenteConvergente' | 'lenteDivergente' | 'espelhoConcavo' | 'espelhoConvexo'
  | 'espelhoPlano' | 'reflexao' | 'espelhoMinimo'
  | 'refracao' | 'dioptro' | 'prisma'
  | 'sombra' | 'camaraEscura' | 'cor'
  | 'fabricante' | 'associacao' | 'olho' | 'microscopio' | 'luneta';

const num = (e: Estado, k: string) => Number(e[k]);
const str = (e: Estado, k: string) => String(e[k]);

/** Prolonga a semirreta de `a` na direção de `b` até a borda da vista. */
export function ateBorda(a: Vec, b: Vec, v: Vista): Vec {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  let t = Infinity;
  if (dx > 1e-9) t = Math.min(t, (v.xMax - a[0]) / dx);
  if (dx < -1e-9) t = Math.min(t, (v.xMin - a[0]) / dx);
  if (dy > 1e-9) t = Math.min(t, (v.yMax - a[1]) / dy);
  if (dy < -1e-9) t = Math.min(t, (v.yMin - a[1]) / dy);
  if (!Number.isFinite(t)) return b;
  return [a[0] + dx * t, a[1] + dy * t];
}

/** Natureza da imagem nas palavras da prova: real/virtual, direita/invertida, maior/menor/igual. */
export function natureza(pImagem: number, aumento: number): string {
  if (!Number.isFinite(pImagem)) return 'Imprópria (no infinito)';
  const tipo = pImagem > 0 ? 'Real' : 'Virtual';
  const sentido = aumento < 0 ? 'invertida' : 'direita';
  const a = Math.abs(aumento);
  const tamanho = Math.abs(a - 1) < 0.005 ? 'mesmo tamanho' : a > 1 ? 'ampliada' : 'reduzida';
  return `${tipo}, ${sentido}, ${tamanho}`;
}
const selo = (pImagem: number, aumento: number) => {
  if (!Number.isFinite(pImagem)) return 'Imagem no infinito';
  return `${pImagem > 0 ? 'Real' : 'Virtual'} · ${aumento < 0 ? 'invertida' : 'direita'}`;
};

// ---------------------------------------------------------------- lentes e espelhos esféricos

/**
 * Traça os três raios notáveis de um elemento delgado em x = 0. A lente e o
 * espelho têm a mesma álgebra (1/f = 1/p + 1/p'); no espelho a parte que sai do
 * elemento é refletida em torno de x = 0. Por isso um único traçador serve aos
 * quatro experimentos, e o ponto de encontro dos raios é exatamente (−p', ·)
 * ou (p', ·) que a equação dá.
 */
export function tracarElemento(p: number, h: number, f: number, vista: Vista, espelho: boolean) {
  const pi = Math.abs(p - f) < 1e-6 ? Infinity : gaussImage(f, p);
  const m = Number.isFinite(pi) ? magnification(p, pi) : Infinity;
  const hi = Number.isFinite(pi) ? m * h : NaN;
  const objeto: Vec = [-p, h];
  // Vista "desdobrada": a saída sempre para +x, como numa lente.
  const desdobrada: Vista = espelho ? { ...vista, xMin: -vista.xMax, xMax: -vista.xMin } : vista;
  const saidas: { entrada: Vec[]; saida: Vec[]; virtual?: Vec[] }[] = [];
  const imagem: Vec = [pi, hi];

  const emergente = (hit: Vec, rumo: Vec) => {
    // Rumo da luz depois do elemento, garantido para +x.
    const fim = ateBorda(hit, [hit[0] + rumo[0], hit[1] + rumo[1]], desdobrada);
    const virtual: Vec[] | undefined = Number.isFinite(pi) && pi < 0 ? [hit, imagem] : undefined;
    return { fim, virtual };
  };

  // 1. Paralelo ao eixo → passa (ou parece passar) pelo foco imagem (f, 0).
  {
    const hit: Vec = [0, h];
    // Convergente: rumo a F' = (f, 0). Divergente: afastando-se de (f, 0).
    const { fim, virtual } = emergente(hit, [Math.abs(f), -h * Math.sign(f)]);
    saidas.push({ entrada: [objeto, hit], saida: [hit, fim], virtual });
  }
  // 2. Pelo centro óptico (vértice no espelho): segue sem desvio.
  {
    const hit: Vec = [0, 0];
    const { fim, virtual } = emergente(hit, [p, -h]);
    saidas.push({ entrada: [objeto, hit], saida: [hit, fim], virtual });
  }
  // 3. Pelo foco objeto (−f, 0) → sai paralelo. Objeto no foco: não existe.
  if (Math.abs(p - f) > 1e-6) {
    const y0 = (-h * f) / (p - f);
    const hit: Vec = [0, y0];
    const { fim, virtual } = emergente(hit, [1, 0]);
    if (Math.abs(y0) <= Math.max(vista.yMax, -vista.yMin) * 1.1) saidas.push({ entrada: [objeto, hit], saida: [hit, fim], virtual });
  }

  const dobra = (pt: Vec): Vec => (espelho ? [-pt[0], pt[1]] : pt);
  const raios = saidas.map(r => ({
    entrada: r.entrada,
    saida: r.saida.map(dobra),
    virtual: r.virtual?.map(dobra),
  }));
  return { pImagem: pi, aumento: m, hImagem: hi, imagemX: Number.isFinite(pi) ? dobra(imagem)[0] : NaN, raios };
}

const VISTA_LENTE: Vista = { xMin: -46, xMax: 46, yMin: -21, yMax: 21, passo: 5, unidade: 'cm' };

function cenaElemento(e: Estado, tipo: 'lente' | 'espelho', divergente: boolean, opcoes: { equacao: boolean }): Cena {
  const p = num(e, 'p'), h = num(e, 'h');
  const f = (divergente ? -1 : 1) * Math.abs(num(e, 'f'));
  const espelho = tipo === 'espelho';
  const vista = espelho ? { ...VISTA_LENTE, xMin: -62, xMax: 30 } : VISTA_LENTE;
  const t = tracarElemento(p, h, f, vista, espelho);
  const pecas: Peca[] = [];
  // Pontos notáveis: na lente, F e 2F dos dois lados; no espelho, F e C na frente.
  if (espelho) {
    const af = Math.abs(f);
    const ladoF = f > 0 ? -1 : 1;
    pecas.push({ tipo: 'marca', x: ladoF * af, rotulo: 'F', forte: true }, { tipo: 'marca', x: ladoF * 2 * af, rotulo: 'C' });
  } else {
    const af = Math.abs(f);
    pecas.push(
      { tipo: 'marca', x: -2 * af, rotulo: f > 0 ? '2F' : "2F'" },
      { tipo: 'marca', x: -af, rotulo: f > 0 ? 'F' : "F'", forte: f < 0 },
      { tipo: 'marca', x: af, rotulo: f > 0 ? "F'" : 'F', forte: f > 0 },
      { tipo: 'marca', x: 2 * af, rotulo: f > 0 ? "2F'" : '2F' },
    );
  }
  if (espelho) pecas.push({ tipo: 'espelho', x: 0, meia: 17, curva: f > 0 ? -1 : 1 });
  else pecas.push({ tipo: 'lente', x: 0, meia: 17, convergente: f > 0 });

  const tintas: Tinta[] = ['raio', 'raio2', 'raio3'];
  const leituras: Leitura[] = [
    { rotulo: 'Distância do objeto p', valor: cm(p) },
    { rotulo: 'Distância focal f', valor: cm(f) },
  ];
  const anteparo = !espelho && f > 0 && e.a !== undefined ? num(e, 'a') : null;
  let noAnteparo = '';
  if (anteparo !== null) {
    // O mecanismo do exemplo B que a Ana Júlia aprovou: o anteparo fica parado,
    // os raios terminam nele e só quando chegam ao mesmo ponto a imagem aparece
    // nítida. Fora disso, o que se vê no anteparo é o borrão entre os toques.
    const toques: number[] = [];
    t.raios.forEach((r, i) => {
      const [a, b] = r.saida;
      const yA = a[1] + ((b[1] - a[1]) * (anteparo - a[0])) / (b[0] - a[0] || 1e-9);
      toques.push(yA);
      pecas.push({ tipo: 'raio', pontos: [...r.entrada, [anteparo, yA]], tinta: tintas[i] });
      if (r.virtual) pecas.push({ tipo: 'raio', pontos: r.virtual, tinta: tintas[i], tracejado: true, alfa: 0.75 });
    });
    pecas.push({ tipo: 'superficie', de: [anteparo, vista.yMin + 1], ate: [anteparo, vista.yMax - 3.5], hachura: 1 });
    pecas.push({ tipo: 'texto', x: anteparo, y: vista.yMax - 2, texto: 'Anteparo', ancora: 'middle', fraco: true });
    const lo = Math.max(vista.yMin, Math.min(...toques)), hi = Math.min(vista.yMax, Math.max(...toques));
    const espalhamento = Math.max(...toques) - Math.min(...toques);
    const nitida = Number.isFinite(t.pImagem) && t.pImagem > 0 && espalhamento < 0.6;
    if (!nitida) pecas.push({ tipo: 'mancha', x: anteparo, de: lo, ate: hi, alfa: Math.max(0.25, Math.min(0.8, 4 / (espalhamento + 4))) });
    toques.forEach((y, i) => pecas.push({ tipo: 'ponto', x: anteparo, y: Math.max(vista.yMin, Math.min(vista.yMax, y)), papel: 'imagem', cor: `var(--olab-${tintas[i]})`, raio: 0.35 }));
    if (nitida) {
      pecas.push({ tipo: 'seta', x: anteparo, base: 0, topo: Math.max(vista.yMin * 0.98, t.hImagem), papel: 'imagem' });
      pecas.push({ tipo: 'selo', x: anteparo, y: Math.max(vista.yMin * 0.9, t.hImagem - 3), texto: 'Nítida · real e invertida', papel: 'imagem' });
      noAnteparo = 'Nítida';
    } else if (Number.isFinite(t.pImagem) && t.pImagem < 0) {
      pecas.push({ tipo: 'seta', x: t.imagemX, base: 0, topo: t.hImagem, papel: 'imagem', virtual: true });
      pecas.push({ tipo: 'selo', x: anteparo, y: vista.yMin * 0.82, texto: 'Virtual: não se projeta', papel: 'alerta' });
      noAnteparo = 'Nada: a imagem é virtual';
    } else {
      pecas.push({ tipo: 'selo', x: anteparo, y: vista.yMin * 0.82, texto: 'Fora de foco', papel: 'alerta' });
      noAnteparo = `Borrão de ${cm(espalhamento)}`;
    }
    leituras.push({ rotulo: 'Anteparo a', valor: cm(anteparo) });
  } else {
    t.raios.forEach((r, i) => {
      pecas.push({ tipo: 'raio', pontos: [...r.entrada, r.saida[1]], tinta: tintas[i] });
      if (r.virtual) pecas.push({ tipo: 'raio', pontos: r.virtual, tinta: tintas[i], tracejado: true, alfa: 0.75 });
    });
  }
  pecas.push({ tipo: 'seta', x: -p, base: 0, topo: h, papel: 'objeto', rotulo: 'Objeto', arrastavel: true });
  if (Number.isFinite(t.pImagem)) {
    const visivel = t.imagemX > vista.xMin && t.imagemX < vista.xMax;
    if (anteparo !== null) { /* a imagem é lida no anteparo, acima */ } else if (visivel) {
      pecas.push({ tipo: 'seta', x: t.imagemX, base: 0, topo: Math.max(vista.yMin * 0.98, Math.min(vista.yMax * 0.98, t.hImagem)), papel: 'imagem', virtual: t.pImagem < 0 });
      // Imagem direita fica rente ao objeto e aos raios: o selo vai para baixo do eixo.
      const yselo = t.hImagem > 0 ? -3.2 : Math.max(vista.yMin * 0.9, t.hImagem - 3);
      pecas.push({ tipo: 'selo', x: t.imagemX, y: yselo, texto: selo(t.pImagem, t.aumento), papel: 'imagem' });
    } else {
      pecas.push({ tipo: 'selo', x: (t.imagemX > 0 ? vista.xMax : vista.xMin) * 0.8, y: vista.yMax * 0.82, texto: 'Imagem fora do quadro →', papel: 'neutro' });
    }
    leituras.push(
      { rotulo: "Distância da imagem p'", valor: cm(t.pImagem) },
      { rotulo: 'Altura da imagem i', valor: cm(t.hImagem) },
      { rotulo: 'Aumento A', valor: fmt(t.aumento, 2) },
      { rotulo: 'Imagem', valor: natureza(t.pImagem, t.aumento), destaque: anteparo === null },
    );
  } else {
    if (anteparo === null) pecas.push({ tipo: 'selo', x: 14 * (espelho ? -1 : 1), y: vista.yMax * 0.82, texto: 'Raios paralelos: imagem no infinito', papel: 'alerta' });
    else noAnteparo = 'Borrão: raios paralelos';
    leituras.push({ rotulo: 'Imagem', valor: 'Imprópria: o objeto está no foco', destaque: anteparo === null });
  }
  if (anteparo !== null) leituras.push({ rotulo: 'No anteparo', valor: noAnteparo, destaque: true });
  const nome = espelho ? (f > 0 ? 'espelho côncavo' : 'espelho convexo') : (f > 0 ? 'lente convergente' : 'lente divergente');
  const equacao = opcoes.equacao && Number.isFinite(t.pImagem)
    ? `1/f = 1/p + 1/p'  →  1/${fmt(f)} = 1/${fmt(p)} + 1/${fmt(t.pImagem)}`
    : undefined;
  const legenda: Cena['legenda'] = espelho
    ? [{ tinta: 'raio', texto: 'paralelo → volta por F' }, { tinta: 'raio2', texto: 'no vértice → simétrico' }, { tinta: 'raio3', texto: 'por F → volta paralelo' }]
    : [{ tinta: 'raio', texto: f > 0 ? "paralelo → sai por F'" : "paralelo → parece vir de F'" }, { tinta: 'raio2', texto: 'pelo centro → segue reto' }, { tinta: 'raio3', texto: f > 0 ? 'por F → sai paralelo' : 'rumo a F → sai paralelo' }];
  return {
    vista, pecas, leituras, equacao, legenda,
    descricao: `${anteparo !== null ? `Anteparo a ${cm(anteparo)} da lente; nele: ${noAnteparo.toLowerCase()}. ` : ''}Objeto de ${cm(h)} a ${cm(p)} de uma ${nome} de foco ${cm(f)}. ${Number.isFinite(t.pImagem) ? `Imagem ${natureza(t.pImagem, t.aumento).toLowerCase()}, a ${cm(Math.abs(t.pImagem))} do ${espelho ? 'espelho' : 'centro da lente'}.` : 'Os raios saem paralelos e a imagem vai para o infinito.'}`,
  };
}

const D_P: Deslizador = { id: 'p', rotulo: 'Distância do objeto', simbolo: 'p', min: 2, max: 44, passo: 0.5, unidade: 'cm' };
const D_H: Deslizador = { id: 'h', rotulo: 'Altura do objeto', simbolo: 'o', min: 1, max: 10, passo: 0.5, unidade: 'cm' };
const D_F: Deslizador = { id: 'f', rotulo: 'Distância focal', simbolo: '|f|', min: 4, max: 18, passo: 0.5, unidade: 'cm' };

// ---------------------------------------------------------------- traçador vetorial (refração e reflexão exatas)

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1]];
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1]];
const mul = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1];
const unit = (a: Vec): Vec => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
const rot = (a: Vec, ang: number): Vec => [a[0] * Math.cos(ang) - a[1] * Math.sin(ang), a[0] * Math.sin(ang) + a[1] * Math.cos(ang)];

/** Refração vetorial de Snell; `n` é a normal unitária contra o raio. `null` = reflexão total. */
export function refratar(d: Vec, n: Vec, n1: number, n2: number): Vec | null {
  const eta = n1 / n2;
  const cosi = -dot(n, d);
  const k = 1 - eta * eta * (1 - cosi * cosi);
  if (k < 0) return null;
  return unit(add(mul(d, eta), mul(n, eta * cosi - Math.sqrt(k))));
}
export const refletir = (d: Vec, n: Vec): Vec => sub(d, mul(n, 2 * dot(d, n)));

/** Interseção da semirreta o + t·d (t > ε) com o segmento ab. */
function cruza(o: Vec, d: Vec, a: Vec, b: Vec): { t: number; ponto: Vec } | null {
  const e = sub(b, a);
  const den = d[0] * e[1] - d[1] * e[0];
  if (Math.abs(den) < 1e-12) return null;
  const w = sub(a, o);
  const t = (w[0] * e[1] - w[1] * e[0]) / den;
  const u = (w[0] * d[1] - w[1] * d[0]) / den;
  if (t <= 1e-7 || u < -1e-9 || u > 1 + 1e-9) return null;
  return { t, ponto: add(o, mul(d, t)) };
}

/** Raio atravessando um polígono convexo de índice `n` imerso no ar. */
export function atravessarPoligono(o: Vec, d: Vec, poli: Vec[], n: number, vista: Vista): Vec[] {
  const pts: Vec[] = [o];
  let pos = o, dir = unit(d), dentro = false;
  for (let passo = 0; passo < 8; passo++) {
    let melhor: { t: number; ponto: Vec; i: number } | null = null;
    for (let i = 0; i < poli.length; i++) {
      const c = cruza(pos, dir, poli[i], poli[(i + 1) % poli.length]);
      if (c && (!melhor || c.t < melhor.t)) melhor = { ...c, i };
    }
    if (!melhor) break;
    const a = poli[melhor.i], b = poli[(melhor.i + 1) % poli.length];
    let nor = unit([b[1] - a[1], -(b[0] - a[0])]);
    if (dot(nor, dir) > 0) nor = mul(nor, -1);
    pts.push(melhor.ponto);
    const nova = dentro ? refratar(dir, nor, n, 1) : refratar(dir, nor, 1, n);
    if (nova) { dir = nova; dentro = !dentro; } else dir = refletir(dir, nor);
    pos = melhor.ponto;
  }
  pts.push(ateBorda(pos, add(pos, dir), vista));
  return pts;
}

// ---------------------------------------------------------------- experimentos

const MEIOS = [
  { valor: 'ar', rotulo: 'Ar', n: 1.0 },
  { valor: 'agua', rotulo: 'Água', n: 1.33 },
  { valor: 'vidro', rotulo: 'Vidro', n: 1.5 },
  { valor: 'diamante', rotulo: 'Diamante', n: 2.42 },
] as const;
const indice = (v: string) => MEIOS.find(m => m.valor === v)?.n ?? 1;
const nomeMeio = (v: string) => MEIOS.find(m => m.valor === v)?.rotulo ?? v;

const ESPECTRO: { nm: number; cor: string }[] = [
  { nm: 700, cor: '#e0302b' }, { nm: 620, cor: '#f07a1c' }, { nm: 580, cor: '#e8c21a' },
  { nm: 530, cor: '#3aa548' }, { nm: 480, cor: '#2a8fd6' }, { nm: 440, cor: '#3f4fc4' }, { nm: 400, cor: '#8a3fc2' },
];

const CORES_LUZ: Record<string, [number, number, number]> = {
  branca: [1, 1, 1], vermelha: [1, 0, 0], verde: [0, 1, 0], azul: [0, 0, 1], amarela: [1, 1, 0],
};
const CORES_CORPO: Record<string, [number, number, number]> = {
  vermelho: [1, 0, 0], verde: [0, 1, 0], azul: [0, 0, 1], branco: [1, 1, 1], preto: [0, 0, 0], amarelo: [1, 1, 0],
};
const NOME_REFLETIDA = (c: [number, number, number]) => {
  const k = c.join('');
  return ({ '111': 'branca', '100': 'vermelha', '010': 'verde', '001': 'azul', '110': 'amarela', '000': 'nenhuma (o corpo parece preto)', '101': 'magenta', '011': 'ciano' } as Record<string, string>)[k] ?? '—';
};

/** Olho reduzido: córnea + cristalino como uma lente a 2,0 cm da retina. */
export const OLHO = { retina: 2.0 } as const;
export const DEFEITOS = {
  normal: { nome: 'Emétrope', proximo: 25, remoto: Infinity },
  miopia: { nome: 'Míope', proximo: 12, remoto: 50 },
  hipermetropia: { nome: 'Hipermétrope', proximo: 50, remoto: Infinity },
} as const;
export type Defeito = keyof typeof DEFEITOS;

/**
 * Acomodação: o cristalino escolhe a distância focal, dentro do intervalo que
 * os pontos próximo e remoto permitem, que põe a imagem mais perto da retina.
 * `objeto` é a distância (cm) do objeto que chega ao olho; Infinity = estrela.
 * O hipermétrope relaxado foca o infinito atrás da retina e acomoda para longe
 * também; o intervalo de f dele vai de "ponto próximo" até um pouco além de 2 cm.
 */
export function acomodar(defeito: Defeito, objeto: number) {
  const d = DEFEITOS[defeito];
  const L = OLHO.retina;
  const fDe = (o: number) => 1 / (1 / L + (Number.isFinite(o) ? 1 / o : 0));
  const fMin = fDe(d.proximo);
  const fMax = defeito === 'hipermetropia' ? 1 / (1 / L - 1 / 100) : fDe(d.remoto);
  const ideal = fDe(objeto);
  const f = Math.min(fMax, Math.max(fMin, ideal));
  const imagem = Number.isFinite(objeto) ? 1 / (1 / f - 1 / objeto) : f;
  return { f, imagem, foco: Math.abs(imagem - L) < 0.004 ? 'na retina' : imagem < L ? 'antes da retina' : 'depois da retina' };
}

/** Pé do objeto da câmara escura abaixo do furo, para a imagem não ficar presa ao eixo. */
const BASE_CAMARA = -3;

export const EXPERIMENTOS: Record<ExperimentoId, Experimento> = {
  lenteConvergente: {
    id: 'lenteConvergente', nome: 'Lente convergente',
    deslizadores: [D_P, D_H, D_F, { id: 'a', rotulo: 'Posição do anteparo', simbolo: 'a', min: 6, max: 44, passo: 0.5, unidade: 'cm' }],
    inicial: { p: 14, h: 5, f: 10, a: 20 },
    varrer: { id: 'p', de: 13, ate: 32 }, arraste: { x: 'p', y: 'h', sinalX: -1 },
    comoFunciona: 'Três raios bastam: o que chega paralelo ao eixo sai pelo foco F′, o que passa pelo centro óptico segue reto e o que passa por F sai paralelo. Eles terminam no anteparo. Se tocam pontos diferentes, o anteparo mostra um borrão; quando tocam o mesmo ponto, a imagem aparece nítida, real e invertida, exatamente em p′ de 1/f = 1/p + 1/p′.',
    experimente: 'Deixe o anteparo em 20 cm e afaste o objeto: com ele em 20 cm (2F), os três toques coincidem e a imagem fica nítida e do mesmo tamanho. Depois traga o objeto para dentro de F: a imagem vira virtual e nenhum anteparo a recebe.',
    montar: (e, o) => cenaElemento(e, 'lente', false, o),
  },
  lenteDivergente: {
    id: 'lenteDivergente', nome: 'Lente divergente',
    deslizadores: [D_P, D_H, D_F], inicial: { p: 24, h: 6, f: 12 },
    varrer: { id: 'p', de: 42, ate: 3 }, arraste: { x: 'p', y: 'h', sinalX: -1 },
    comoFunciona: 'A lente divergente espalha a luz: o raio paralelo sai como se viesse do foco F′, do mesmo lado do objeto. Os prolongamentos tracejados se cruzam antes da lente, e por isso a imagem de um objeto real é sempre virtual, direita e menor. Aqui f é negativo.',
    experimente: 'Leve o objeto para longe e depois encoste-o na lente: a imagem fica sempre entre a lente e F′ e nunca se inverte.',
    montar: (e, o) => cenaElemento(e, 'lente', true, o),
  },
  espelhoConcavo: {
    id: 'espelhoConcavo', nome: 'Espelho côncavo',
    deslizadores: [{ ...D_P, max: 58 }, D_H, D_F], inicial: { p: 30, h: 5, f: 12 },
    varrer: { id: 'p', de: 54, ate: 4 }, arraste: { x: 'p', y: 'h', sinalX: -1 },
    comoFunciona: 'O espelho côncavo devolve para o foco F, a meio caminho do centro de curvatura C (f = R/2), a luz que chega paralela. O raio que bate no vértice volta com o mesmo ângulo, e o que passa por F volta paralelo. A equação é a mesma das lentes: 1/f = 1/p + 1/p′, com a imagem real na frente do espelho.',
    experimente: 'Aproxime o objeto até ficar entre F e o espelho: a imagem passa para trás dele, direita e ampliada, como num espelho de maquiagem.',
    montar: (e, o) => cenaElemento(e, 'espelho', false, o),
  },
  espelhoConvexo: {
    id: 'espelhoConvexo', nome: 'Espelho convexo',
    deslizadores: [{ ...D_P, max: 58 }, D_H, D_F], inicial: { p: 30, h: 6, f: 12 },
    varrer: { id: 'p', de: 54, ate: 4 }, arraste: { x: 'p', y: 'h', sinalX: -1 },
    comoFunciona: 'No espelho convexo o foco fica atrás da superfície e f é negativo. A luz refletida diverge, e os prolongamentos se encontram atrás do espelho: a imagem é sempre virtual, direita e menor, o que amplia o campo visual.',
    experimente: 'Mova o objeto para longe: a imagem encolhe e se aproxima de F. É por isso que o retrovisor diz "os objetos estão mais perto do que parecem".',
    montar: (e, o) => cenaElemento(e, 'espelho', true, o),
  },

  espelhoPlano: {
    id: 'espelhoPlano', nome: 'Imagem no espelho plano',
    deslizadores: [{ ...D_P, max: 28, min: 3 }, { ...D_H, max: 12 }, { id: 'olho', rotulo: 'Altura do observador', min: -8, max: 14, passo: 0.5, unidade: 'cm' }],
    inicial: { p: 14, h: 8, olho: 3 }, varrer: { id: 'p', de: 26, ate: 4 }, arraste: { x: 'p', y: 'h', sinalX: -1 },
    comoFunciona: 'Cada raio que sai do objeto reflete com ângulo igual ao de incidência. Para quem olha, os raios refletidos parecem vir de um ponto atrás do espelho: é lá que está a imagem, virtual, direita, do mesmo tamanho e à mesma distância do espelho que o objeto.',
    experimente: 'Mude a altura do observador: os pontos em que a luz bate no espelho mudam, mas a imagem não sai do lugar. Ela depende só do objeto.',
    montar: e => {
      const p = num(e, 'p'), h = num(e, 'h'), oy = num(e, 'olho');
      const vista: Vista = { xMin: -34, xMax: 34, yMin: -12, yMax: 18, passo: 5, unidade: 'cm' };
      const olho: Vec = [-30, oy];
      const pecas: Peca[] = [{ tipo: 'superficie', de: [0, -11], ate: [0, 17], hachura: 1 }];
      const alvo = (y: number): Vec[] => {
        // Reflexão em x = 0: o raio que chega ao olho vem, prolongado, da imagem em (+p, y).
        const t = (0 - olho[0]) / (p - olho[0]);
        const hit: Vec = [0, olho[1] + (y - olho[1]) * t];
        return [[-p, y], hit, olho];
      };
      const topo = alvo(h), pe = alvo(0);
      pecas.push(
        { tipo: 'raio', pontos: topo, tinta: 'raio' }, { tipo: 'raio', pontos: pe, tinta: 'raio2' },
        { tipo: 'raio', pontos: [topo[1], [p, h]], tinta: 'raio', tracejado: true, alfa: 0.7 },
        { tipo: 'raio', pontos: [pe[1], [p, 0]], tinta: 'raio2', tracejado: true, alfa: 0.7 },
        { tipo: 'seta', x: -p, base: 0, topo: h, papel: 'objeto', rotulo: 'Objeto', arrastavel: true },
        { tipo: 'seta', x: p, base: 0, topo: h, papel: 'imagem', virtual: true },
        { tipo: 'selo', x: p, y: h + 2.6, texto: 'Virtual · direita', papel: 'imagem' },
        { tipo: 'ponto', x: olho[0], y: olho[1], papel: 'olho' },
        { tipo: 'texto', x: olho[0], y: olho[1] - 2.4, texto: 'Observador', ancora: 'middle', fraco: true },
        { tipo: 'raio', pontos: [[-p, -1.2], [0, -1.2]], tinta: 'guia', tracejado: true, alfa: 0.5 },
        { tipo: 'raio', pontos: [[0, -1.2], [p, -1.2]], tinta: 'guia', tracejado: true, alfa: 0.5 },
        { tipo: 'texto', x: -p / 2, y: -3, texto: `p = ${cm(p)}`, ancora: 'middle', fraco: true },
        { tipo: 'texto', x: p / 2, y: -3, texto: `p′ = ${cm(p)}`, ancora: 'middle', fraco: true },
      );
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Distância do objeto p', valor: cm(p) },
          { rotulo: "Distância da imagem p'", valor: cm(-p) },
          { rotulo: 'Altura da imagem', valor: cm(h) },
          { rotulo: 'Aumento A', valor: fmt(1, 2) },
          { rotulo: 'Imagem', valor: 'Virtual, direita, mesmo tamanho', destaque: true },
        ],
        descricao: `Objeto a ${cm(p)} de um espelho plano; a imagem virtual fica ${cm(p)} atrás dele, com a mesma altura de ${cm(h)}.`,
      };
    },
  },

  reflexao: {
    id: 'reflexao', nome: 'Leis da reflexão',
    deslizadores: [
      { id: 'i', rotulo: 'Ângulo de incidência', simbolo: 'i', min: 0, max: 80, passo: 1, unidade: '°', formato: v => graus(v, 0) },
      { id: 'alfa', rotulo: 'Giro do espelho', simbolo: 'α', min: -20, max: 20, passo: 1, unidade: '°', formato: v => graus(v, 0) },
    ],
    inicial: { i: 40, alfa: 0 }, varrer: { id: 'alfa', de: -15, ate: 15 },
    comoFunciona: 'O raio incidente, a normal e o raio refletido ficam no mesmo plano, e o ângulo de reflexão é igual ao de incidência. Os dois são medidos a partir da normal, a reta perpendicular ao espelho. Com o raio incidente fixo, girar o espelho de α gira o refletido de 2α.',
    experimente: 'Deixe o ângulo de incidência fixo e gire o espelho 10°: a linha clara marca onde o refletido estava, e o novo raio se afasta dela 20°.',
    montar: e => {
      const i0 = num(e, 'i'), a = num(e, 'alfa');
      const vista: Vista = { xMin: -20, xMax: 20, yMin: -6, yMax: 16, passo: 2, unidade: 'cm' };
      const L = 15;
      // O incidente é fixo no mundo: faz i0 com a normal do espelho sem giro.
      const din: Vec = [Math.sin(i0 * DEG), -Math.cos(i0 * DEG)];
      const normal: Vec = rot([0, 1], a * DEG);
      const r = refletir(din, normal);
      const r0 = refletir(din, [0, 1]);
      const iEf = Math.acos(Math.min(1, -dot(din, normal))) / DEG;
      const tang = rot([1, 0], a * DEG);
      const pecas: Peca[] = [
        { tipo: 'superficie', de: mul(tang, -14), ate: mul(tang, 14), hachura: -1 },
        { tipo: 'raio', pontos: [[0, 0], mul(normal, 12)], tinta: 'guia', tracejado: true },
        { tipo: 'texto', x: normal[0] * 13, y: normal[1] * 13, texto: 'normal', ancora: 'middle', fraco: true },
      ];
      if (Math.abs(a) > 0.5) pecas.push({ tipo: 'raio', pontos: [[0, 0], mul(r0, L)], tinta: 'fraco', alfa: 0.45 });
      const angN = Math.atan2(normal[1], normal[0]);
      pecas.push(
        { tipo: 'raio', pontos: [mul(din, -L), [0, 0]], tinta: 'raio' },
        { tipo: 'raio', pontos: [[0, 0], mul(r, L)], tinta: 'imagem' },
        { tipo: 'arco', centro: [0, 0], raio: 4, de: angN, ate: Math.atan2(-din[1], -din[0]), rotulo: `i = ${graus(iEf, 0)}` },
        { tipo: 'arco', centro: [0, 0], raio: 5.2, de: angN, ate: Math.atan2(r[1], r[0]), rotulo: `r = ${graus(iEf, 0)}` },
      );
      if (Math.abs(a) > 0.5) pecas.push({ tipo: 'arco', centro: [0, 0], raio: 9, de: Math.atan2(r0[1], r0[0]), ate: Math.atan2(r[1], r[0]), rotulo: `2α = ${graus(2 * Math.abs(a), 0)}` });
      pecas.push({ tipo: 'ponto', x: 0, y: 0, papel: 'foco' });
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Ângulo de incidência i', valor: graus(iEf, 0) },
          { rotulo: 'Ângulo de reflexão r', valor: graus(iEf, 0) },
          { rotulo: 'Giro do espelho α', valor: graus(a, 0) },
          { rotulo: 'Giro do raio refletido', valor: graus(reflectedRotation(a), 0), destaque: Math.abs(a) > 0.5 },
        ],
        descricao: `Raio incide a ${graus(iEf, 0)} da normal e reflete a ${graus(iEf, 0)}.${Math.abs(a) > 0.5 ? ` O espelho girou ${graus(a, 0)} e o refletido girou ${graus(2 * a, 0)}.` : ''}`,
      };
    },
  },

  espelhoMinimo: {
    id: 'espelhoMinimo', nome: 'Espelho mínimo',
    deslizadores: [
      { id: 'H', rotulo: 'Altura da pessoa', simbolo: 'H', min: 120, max: 200, passo: 1, unidade: 'cm', formato: v => cm(v, 0) },
      { id: 'd', rotulo: 'Distância ao espelho', simbolo: 'd', min: 40, max: 160, passo: 5, unidade: 'cm', formato: v => cm(v, 0) },
    ],
    inicial: { H: 170, d: 90 }, varrer: { id: 'd', de: 150, ate: 50 },
    comoFunciona: 'Para se ver de corpo inteiro, a luz do alto da cabeça e a dos pés precisam refletir para o olho. Cada uma bate no espelho a meio caminho, na altura média entre o olho e o ponto de onde saiu. A distância entre esses dois pontos é H/2, seja qual for a distância ao espelho.',
    experimente: 'Afaste a pessoa do espelho: os raios mudam de inclinação, mas o trecho usado do espelho continua com metade da altura dela.',
    montar: e => {
      const H = num(e, 'H'), d = num(e, 'd');
      const olho = H - 10;
      const vista: Vista = { xMin: -250, xMax: 190, yMin: -10, yMax: 215, passo: 20, unidade: 'cm' };
      const topo = (olho + H) / 2, base = olho / 2;
      const x = -d;
      const pecas: Peca[] = [
        { tipo: 'superficie', de: [0, 0], ate: [0, 205], hachura: 1 },
        { tipo: 'regiao', papel: 'luz', pontos: [[-3, base], [0, base], [0, topo], [-3, topo]] },
        { tipo: 'seta', x, base: 0, topo: H, papel: 'objeto', rotulo: 'Pessoa' },
        { tipo: 'ponto', x, y: olho, papel: 'olho' },
        { tipo: 'raio', pontos: [[x, H], [0, topo], [x, olho]], tinta: 'raio' },
        { tipo: 'raio', pontos: [[x, 0], [0, base], [x, olho]], tinta: 'raio2' },
        { tipo: 'seta', x: d, base: 0, topo: H, papel: 'imagem', virtual: true },
        { tipo: 'raio', pontos: [[0, topo], [d, H]], tinta: 'raio', tracejado: true, alfa: 0.6 },
        { tipo: 'raio', pontos: [[0, base], [d, 0]], tinta: 'raio2', tracejado: true, alfa: 0.6 },
        { tipo: 'texto', x: 6, y: (topo + base) / 2, texto: `${cm(topo - base, 0)} = H/2`, ancora: 'start' },
      ];
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Altura da pessoa H', valor: cm(H, 0) },
          { rotulo: 'Altura dos olhos', valor: cm(olho, 0) },
          { rotulo: 'Espelho mínimo', valor: cm(mirrorMinHeight(H), 0), destaque: true },
          { rotulo: 'Borda de baixo a', valor: cm(base, 0) },
        ],
        descricao: `Pessoa de ${cm(H, 0)} a ${cm(d, 0)} do espelho precisa de ${cm(H / 2, 0)} de espelho, com a borda de baixo a ${cm(base, 0)} do chão.`,
      };
    },
  },

  refracao: {
    id: 'refracao', nome: 'Refração e reflexão total',
    escolhas: [
      { id: 'cima', rotulo: 'Meio de cima', opcoes: MEIOS.map(m => ({ valor: m.valor, rotulo: m.rotulo })) },
      { id: 'baixo', rotulo: 'Meio de baixo', opcoes: MEIOS.map(m => ({ valor: m.valor, rotulo: m.rotulo })) },
    ],
    deslizadores: [{ id: 't', rotulo: 'Ângulo de incidência', simbolo: 'θ₁', min: 0, max: 89, passo: 0.5, unidade: '°', formato: v => graus(v) }],
    inicial: { cima: 'ar', baixo: 'vidro', t: 40 }, varrer: { id: 't', de: 0, ate: 85 },
    comoFunciona: 'Na fronteira entre dois meios, parte da luz reflete e parte refrata, seguindo n₁ · sen θ₁ = n₂ · sen θ₂. Entrando num meio mais refringente, o raio se aproxima da normal; saindo para um menos refringente, se afasta. Acima do ângulo limite, sen L = n₂/n₁, nada refrata: é a reflexão total.',
    experimente: 'Ponha vidro em cima e ar embaixo e aumente o ângulo: perto de 41,8° o raio refratado rasteja pela fronteira e, acima disso, toda a luz volta.',
    montar: e => {
      const n1 = indice(str(e, 'cima')), n2 = indice(str(e, 'baixo')), t1 = num(e, 't');
      const vista: Vista = { xMin: -20, xMax: 20, yMin: -12, yMax: 12, passo: 2, unidade: 'cm' };
      const L = 13;
      const din: Vec = [Math.sin(t1 * DEG), -Math.cos(t1 * DEG)];
      const t2 = snellAngle(n1, t1, n2);
      const R = fresnelReflectance(n1, n2, t1);
      const pecas: Peca[] = [
        { tipo: 'regiao', papel: 'meio', pontos: [[vista.xMin, 0], [vista.xMax, 0], [vista.xMax, vista.yMin], [vista.xMin, vista.yMin]], cor: str(e, 'baixo') },
        { tipo: 'regiao', papel: 'meio', pontos: [[vista.xMin, 0], [vista.xMax, 0], [vista.xMax, vista.yMax], [vista.xMin, vista.yMax]], cor: str(e, 'cima') },
        { tipo: 'texto', x: vista.xMax - 1, y: vista.yMax - 1.6, texto: `${nomeMeio(str(e, 'cima'))} · n₁ = ${fmt(n1, 2)}`, ancora: 'end' },
        { tipo: 'texto', x: vista.xMin + 1, y: vista.yMin + 1.2, texto: `${nomeMeio(str(e, 'baixo'))} · n₂ = ${fmt(n2, 2)}`, ancora: 'start' },
        { tipo: 'raio', pontos: [[0, 10], [0, -10]], tinta: 'guia', tracejado: true },
        { tipo: 'raio', pontos: [mul(din, -L), [0, 0]], tinta: 'raio' },
        { tipo: 'raio', pontos: [[0, 0], mul(refletir(din, [0, 1]), L)], tinta: 'raio', alfa: Math.max(0.12, Math.min(1, R * 1.6)) },
        { tipo: 'arco', centro: [0, 0], raio: 4, de: Math.PI / 2, ate: Math.PI / 2 + t1 * DEG, rotulo: 'θ₁' },
      ];
      if (t2 !== null) {
        const dout: Vec = [Math.sin(t2 * DEG), -Math.cos(t2 * DEG)];
        pecas.push(
          { tipo: 'raio', pontos: [[0, 0], mul(dout, L)], tinta: 'imagem', alfa: Math.max(0.25, 1 - R) },
          { tipo: 'arco', centro: [0, 0], raio: 4, de: -Math.PI / 2, ate: -Math.PI / 2 + t2 * DEG, rotulo: 'θ₂' },
        );
      } else pecas.push({ tipo: 'selo', x: 7, y: -5, texto: 'Reflexão total', papel: 'alerta' });
      pecas.push({ tipo: 'ponto', x: 0, y: 0, papel: 'foco' });
      const lim = n1 > n2 ? criticalAngle(n1, n2) : null;
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'n₁', valor: fmt(n1, 2) },
          { rotulo: 'n₂', valor: fmt(n2, 2) },
          { rotulo: 'Ângulo de incidência θ₁', valor: graus(t1) },
          { rotulo: 'Ângulo de refração θ₂', valor: t2 === null ? 'não há' : graus(t2), destaque: true },
          { rotulo: 'Ângulo limite L', valor: lim === null ? 'não há (n₁ ≤ n₂)' : graus(lim) },
          { rotulo: 'Luz refletida', valor: `${fmt(R * 100, 0)} %` },
        ],
        descricao: t2 === null
          ? `Luz saindo de ${nomeMeio(str(e, 'cima'))} para ${nomeMeio(str(e, 'baixo'))} a ${graus(t1)}: acima do ângulo limite, reflexão total.`
          : `Luz passa de ${nomeMeio(str(e, 'cima'))} para ${nomeMeio(str(e, 'baixo'))}: incide a ${graus(t1)} e refrata a ${graus(t2)}.`,
      };
    },
  },

  dioptro: {
    id: 'dioptro', nome: 'Profundidade aparente',
    escolhas: [{ id: 'meio', rotulo: 'Líquido', opcoes: [{ valor: 'agua', rotulo: 'Água' }, { valor: 'vidro', rotulo: 'Vidro' }, { valor: 'diamante', rotulo: 'Diamante' }] }],
    deslizadores: [
      { id: 'p', rotulo: 'Profundidade real', simbolo: 'p', min: 4, max: 14, passo: 0.5, unidade: 'cm' },
      { id: 'v', rotulo: 'Ângulo de visada', simbolo: 'θ', min: 2, max: 45, passo: 1, unidade: '°', formato: v => graus(v, 0) },
    ],
    inicial: { meio: 'agua', p: 12, v: 8 }, varrer: { id: 'v', de: 2, ate: 45 },
    comoFunciona: 'A luz que sai da água se afasta da normal. Prolongados para trás, os raios refratados parecem vir de um ponto mais raso que o objeto: perto da vertical, p′ = p · n_ar/n_líquido. É por isso que a piscina parece menos funda do que é.',
    experimente: 'Aumente o ângulo de visada: olhando mais de lado, o objeto parece ainda mais raso, e a fórmula de p′ deixa de valer, porque ela supõe olhar quase de cima.',
    montar: e => {
      const n = indice(str(e, 'meio')), p = num(e, 'p'), v = num(e, 'v');
      const vista: Vista = { xMin: -16, xMax: 22, yMin: -16, yMax: 12, passo: 2, unidade: 'cm' };
      const obj: Vec = [0, -p];
      // Raio que sai pela superfície fazendo θ com a normal no ar.
      const tAgua = Math.asin(Math.sin(v * DEG) / n);
      const hit: Vec = [p * Math.tan(tAgua), 0];
      const fora: Vec = [Math.sin(v * DEG), Math.cos(v * DEG)];
      const aparente = hit[0] / Math.tan(v * DEG); // profundidade do prolongamento sobre a vertical do objeto
      const pecas: Peca[] = [
        { tipo: 'regiao', papel: 'meio', pontos: [[vista.xMin, 0], [vista.xMax, 0], [vista.xMax, vista.yMin], [vista.xMin, vista.yMin]], cor: str(e, 'meio') },
        { tipo: 'texto', x: vista.xMin + 1, y: vista.yMin + 1, texto: `${nomeMeio(str(e, 'meio'))} · n = ${fmt(n, 2)}`, ancora: 'start' },
        { tipo: 'texto', x: vista.xMin + 1, y: vista.yMax - 1.6, texto: 'Ar · n = 1,00', ancora: 'start' },
        { tipo: 'raio', pontos: [obj, [0, 10]], tinta: 'raio2' },
        { tipo: 'raio', pontos: [obj, hit, add(hit, mul(fora, 12))], tinta: 'raio' },
        { tipo: 'raio', pontos: [hit, [0, -aparente]], tinta: 'raio', tracejado: true, alfa: 0.7 },
        { tipo: 'ponto', x: obj[0], y: obj[1], papel: 'fonte' },
        { tipo: 'ponto', x: 0, y: -aparente, papel: 'imagem' },
        { tipo: 'texto', x: -0.8, y: obj[1], texto: 'objeto', ancora: 'end' },
        { tipo: 'texto', x: -0.8, y: -aparente, texto: 'imagem', ancora: 'end' },
        { tipo: 'ponto', x: hit[0] + fora[0] * 11, y: fora[1] * 11, papel: 'olho' },
      ];
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Profundidade real p', valor: cm(p) },
          { rotulo: "p' perto da vertical", valor: cm(p / n), destaque: true },
          { rotulo: "p' neste ângulo", valor: cm(aparente) },
          { rotulo: 'Ângulo no líquido', valor: graus(tAgua / DEG) },
        ],
        descricao: `Objeto a ${cm(p)} de profundidade em ${nomeMeio(str(e, 'meio')).toLowerCase()} parece estar a ${cm(aparente)} quando visto a ${graus(v, 0)} da vertical.`,
      };
    },
  },

  prisma: {
    id: 'prisma', nome: 'Dispersão num prisma',
    deslizadores: [
      { id: 'i', rotulo: 'Ângulo de incidência', simbolo: 'θ₁', min: 20, max: 80, passo: 0.5, unidade: '°', formato: v => graus(v) },
      { id: 'A', rotulo: 'Ângulo do prisma', simbolo: 'A', min: 40, max: 70, passo: 1, unidade: '°', formato: v => graus(v, 0) },
    ],
    inicial: { i: 48, A: 60 }, varrer: { id: 'i', de: 30, ate: 75 },
    comoFunciona: 'O índice de refração do vidro depende da cor: é maior para o violeta (≈ 1,531) do que para o vermelho (≈ 1,513). Cada cor dobra um pouco diferente nas duas faces, e a luz branca se abre num espectro. O violeta é o mais desviado.',
    experimente: 'Varie o ângulo de incidência e procure o desvio mínimo: nele, o feixe atravessa o vidro paralelo à base e o desvio para de diminuir.',
    montar: e => {
      const i1 = num(e, 'i'), A = num(e, 'A');
      const vista: Vista = { xMin: -22, xMax: 26, yMin: -12, yMax: 12, passo: 2, unidade: 'cm' };
      const lado = 14, alturaP = lado * Math.cos((A / 2) * DEG);
      const meia = lado * Math.sin((A / 2) * DEG);
      const apice: Vec = [0, alturaP - 5];
      const poli: Vec[] = [apice, [meia, -5], [-meia, -5]];
      // A normal interna da face esquerda aponta para baixo e para a direita,
      // a −A/2 da horizontal; girá-la de θ₁ dá o rumo do raio que sobe até a face.
      const faceE = unit(sub(poli[2], apice));
      const alvo: Vec = add(apice, mul(faceE, lado * 0.45));
      const dirIn = rot([Math.cos((A / 2) * DEG), -Math.sin((A / 2) * DEG)], i1 * DEG);
      const origem = sub(alvo, mul(dirIn, 14));
      const pecas: Peca[] = [{ tipo: 'regiao', papel: 'vidro', pontos: poli }];
      pecas.push({ tipo: 'raio', pontos: [origem, alvo], cor: 'var(--olab-tinta)', largura: 2.6 });
      const desvios: number[] = [];
      for (const c of ESPECTRO) {
        const pts = atravessarPoligono(origem, dirIn, poli, cauchyIndex(c.nm), vista);
        pecas.push({ tipo: 'raio', pontos: pts.slice(1), cor: c.cor, largura: 1.8 });
        const dFinal = unit(sub(pts[pts.length - 1], pts[pts.length - 2]));
        desvios.push(Math.acos(Math.min(1, dot(dirIn, dFinal))) / DEG);
      }
      pecas.push({ tipo: 'ponto', x: origem[0], y: origem[1], papel: 'fonte' }, { tipo: 'texto', x: origem[0], y: origem[1] - 1.8, texto: 'Luz branca', ancora: 'middle', fraco: true });
      const dv = desvios[desvios.length - 1], dr = desvios[0];
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'n do violeta (400 nm)', valor: fmt(cauchyIndex(400), 4) },
          { rotulo: 'n do vermelho (700 nm)', valor: fmt(cauchyIndex(700), 4) },
          { rotulo: 'Desvio do violeta', valor: graus(dv) },
          { rotulo: 'Desvio do vermelho', valor: graus(dr) },
          { rotulo: 'Abertura do espectro', valor: graus(dv - dr, 2), destaque: true },
        ],
        descricao: `Luz branca entra a ${graus(i1)} num prisma de ${graus(A, 0)} e sai aberta em cores: o violeta desvia ${graus(dv)} e o vermelho ${graus(dr)}.`,
      };
    },
  },

  sombra: {
    id: 'sombra', nome: 'Sombra e penumbra',
    deslizadores: [
      { id: 's', rotulo: 'Raio da fonte', simbolo: 's', min: 0, max: 0.6, passo: 0.02, unidade: 'm', formato: v => (v < 0.01 ? 'pontual' : `${fmt(v, 2)} m`) },
      { id: 'd', rotulo: 'Fonte até o disco', simbolo: 'd', min: 1, max: 4, passo: 0.1, unidade: 'm', formato: v => `${fmt(v, 1)} m` },
      { id: 'D', rotulo: 'Fonte até o anteparo', simbolo: 'D', min: 3, max: 6, passo: 0.1, unidade: 'm', formato: v => `${fmt(v, 1)} m` },
    ],
    inicial: { s: 0, d: 2, D: 5 }, varrer: { id: 's', de: 0, ate: 0.5 },
    comoFunciona: 'A luz anda em linha reta, então os raios que passam rente à borda do disco desenham a sombra. Com fonte pontual, os triângulos semelhantes dão R/r = D/d. Com fonte extensa, cada ponto dela projeta sua própria sombra: onde nenhum ponto chega há sombra, onde só parte chega há penumbra. Um eclipse é exatamente isso, com o Sol, a Lua e a Terra.',
    experimente: 'Comece com a fonte pontual (disco de 0,3 m a 2 m, anteparo a 5 m: sombra de 0,75 m) e depois alargue a fonte: a sombra encolhe e um anel de penumbra aparece em volta.',
    montar: e => {
      const s = num(e, 's'), d = num(e, 'd'), D = Math.max(num(e, 'D'), num(e, 'd') + 0.5), r = 0.3;
      const vista: Vista = { xMin: -0.4, xMax: 6.4, yMin: -2.4, yMax: 2.4, passo: 0.5, unidade: 'm' };
      const sombraR = s + ((r - s) * D) / d; // borda da sombra: topo da fonte → topo do disco
      const penR = -s + ((r + s) * D) / d; // borda da penumbra: base da fonte → topo do disco
      const pecas: Peca[] = [];
      const clamp = (y: number) => Math.max(vista.yMin, Math.min(vista.yMax, y));
      if (s > 0.01) {
        pecas.push({ tipo: 'regiao', papel: 'penumbra', pontos: [[d, r], [D, clamp(penR)], [D, clamp(-penR)], [d, -r]] });
      }
      if (sombraR > 0) pecas.push({ tipo: 'regiao', papel: 'sombra', pontos: [[d, r], [D, clamp(sombraR)], [D, clamp(-sombraR)], [d, -r]] });
      else {
        const xc = d + (r * d) / (s - r); // onde a sombra fecha num ponto
        pecas.push({ tipo: 'regiao', papel: 'sombra', pontos: [[d, r], [xc, 0], [d, -r]] });
      }
      for (const sy of [1, -1]) {
        pecas.push({ tipo: 'raio', pontos: [[0, sy * s], [d, sy * r], [D, clamp(sy * sombraR)]], tinta: 'raio' });
        if (s > 0.01) pecas.push({ tipo: 'raio', pontos: [[0, -sy * s], [d, sy * r], [D, clamp(sy * penR)]], tinta: 'raio2', alfa: 0.8 });
      }
      if (s <= 0.01) pecas.push({ tipo: 'ponto', x: 0, y: 0, papel: 'fonte' });
      pecas.push(
        { tipo: 'regiao', papel: 'luz', pontos: s > 0.01 ? [[-0.08, -s], [0.08, -s], [0.08, s], [-0.08, s]] : [[-0.06, -0.06], [0.06, -0.06], [0.06, 0.06], [-0.06, 0.06]] },
        { tipo: 'superficie', de: [d, -r], ate: [d, r] },
        { tipo: 'superficie', de: [D, -2.3], ate: [D, 1.85], hachura: 1 },
        { tipo: 'texto', x: 0, y: 2.1, texto: 'Fonte', ancora: 'middle', fraco: true },
        { tipo: 'texto', x: d, y: 2.1, texto: 'Disco r = 0,3 m', ancora: 'middle', fraco: true },
        { tipo: 'texto', x: D, y: 2.1, texto: 'Anteparo', ancora: 'middle', fraco: true },
      );
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Raio do disco r', valor: '0,30 m' },
          { rotulo: 'Raio da sombra', valor: sombraR > 0 ? `${fmt(sombraR, 2)} m` : 'não chega ao anteparo', destaque: true },
          { rotulo: 'Raio externo da penumbra', valor: s > 0.01 ? `${fmt(penR, 2)} m` : 'sem penumbra' },
          { rotulo: 'Razão D/d', valor: fmt(D / d, 2) },
        ],
        descricao: s > 0.01
          ? `Fonte extensa de raio ${fmt(s, 2)} m: sombra de raio ${fmt(Math.max(0, sombraR), 2)} m cercada de penumbra até ${fmt(penR, 2)} m.`
          : `Fonte pontual: a sombra do disco de 0,3 m tem raio ${fmt(sombraR, 2)} m no anteparo a ${fmt(D, 1)} m.`,
      };
    },
  },

  camaraEscura: {
    id: 'camaraEscura', nome: 'Câmara escura',
    deslizadores: [
      { id: 'o', rotulo: 'Altura do objeto', simbolo: 'o', min: 2, max: 10, passo: 0.5, unidade: 'cm' },
      { id: 'p', rotulo: 'Objeto até o furo', simbolo: 'p', min: 8, max: 30, passo: 0.5, unidade: 'cm' },
      { id: 'q', rotulo: 'Profundidade da câmara', simbolo: "p'", min: 4, max: 14, passo: 0.5, unidade: 'cm' },
    ],
    inicial: { o: 8, p: 24, q: 10 }, varrer: { id: 'p', de: 30, ate: 9 }, arraste: { x: 'p', y: 'o', sinalX: -1, base: BASE_CAMARA },
    comoFunciona: 'Num furo pequeno, só um raio de cada ponto do objeto entra. Os raios se cruzam no furo, e por isso a imagem no fundo sai invertida. Os triângulos são semelhantes: i/o = p′/p.',
    experimente: 'Aproxime o objeto do furo: a imagem cresce. Uma câmara mais funda também aumenta a imagem.',
    montar: e => {
      const o = num(e, 'o'), p = num(e, 'p'), q = num(e, 'q');
      const i = (o * q) / p;
      const vista: Vista = { xMin: -32, xMax: 17, yMin: -10, yMax: 12, passo: 2, unidade: 'cm' };
      const base = BASE_CAMARA;
      const topo = base + o;
      const pecas: Peca[] = [
        { tipo: 'regiao', papel: 'caixa', pontos: [[0, -8], [q, -8], [q, 9], [0, 9]] },
        { tipo: 'raio', pontos: [[-p, topo], [0, 0], [q, -topo * q / p]], tinta: 'raio' },
        { tipo: 'raio', pontos: [[-p, base], [0, 0], [q, -base * q / p]], tinta: 'raio2' },
        { tipo: 'seta', x: -p, base, topo, papel: 'objeto', rotulo: 'Objeto', arrastavel: true },
        { tipo: 'seta', x: q, base: -base * q / p, topo: -topo * q / p, papel: 'imagem' },
        { tipo: 'ponto', x: 0, y: 0, papel: 'foco' },
        { tipo: 'texto', x: 0, y: 9.8, texto: 'furo', ancora: 'middle', fraco: true },
      ];
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Altura do objeto o', valor: cm(o) },
          { rotulo: 'Objeto até o furo p', valor: cm(p) },
          { rotulo: "Profundidade p'", valor: cm(q) },
          { rotulo: 'Altura da imagem i', valor: cm(i), destaque: true },
          { rotulo: 'Imagem', valor: 'Real, invertida' },
        ],
        equacao: `i/o = p′/p  →  i = ${fmt(o)} × ${fmt(q)}/${fmt(p)} = ${fmt(i)} cm`,
        descricao: `Objeto de ${cm(o)} a ${cm(p)} do furo forma no fundo, a ${cm(q)}, uma imagem invertida de ${cm(i)}.`,
      };
    },
  },

  cor: {
    id: 'cor', nome: 'Cor dos corpos',
    escolhas: [
      { id: 'luz', rotulo: 'Luz', opcoes: [{ valor: 'branca', rotulo: 'Branca' }, { valor: 'vermelha', rotulo: 'Vermelha' }, { valor: 'verde', rotulo: 'Verde' }, { valor: 'azul', rotulo: 'Azul' }] },
      { id: 'corpo', rotulo: 'Corpo', opcoes: [{ valor: 'vermelho', rotulo: 'Vermelho' }, { valor: 'verde', rotulo: 'Verde' }, { valor: 'amarelo', rotulo: 'Amarelo' }, { valor: 'branco', rotulo: 'Branco' }, { valor: 'preto', rotulo: 'Preto' }] },
    ],
    deslizadores: [], inicial: { luz: 'branca', corpo: 'vermelho' },
    comoFunciona: 'Um corpo opaco tem a cor da luz que ele reflete; o resto ele absorve. A maçã vermelha devolve o vermelho e absorve as outras cores. Se a luz que chega não tem vermelho, não há o que devolver, e ela parece escura.',
    experimente: 'Ilumine o corpo vermelho com luz azul: ele escurece. Depois troque para um corpo branco: ele toma a cor da luz.',
    montar: e => {
      const luz = CORES_LUZ[str(e, 'luz')], corpo = CORES_CORPO[str(e, 'corpo')];
      const ref: [number, number, number] = [luz[0] * corpo[0], luz[1] * corpo[1], luz[2] * corpo[2]];
      const hex = (c: [number, number, number]) => `#${c.map(v => (v ? 'e8' : '22')).join('')}`;
      // Luz branca desenhada em branco sumiria no papel: vai na cor da lâmpada.
      const pinta = (c: [number, number, number]) => (c.every(Boolean) ? 'var(--olab-luz)' : hex(c));
      const corLuz = pinta(luz), corRef = ref.some(Boolean) ? pinta(ref) : '#3a3a3a';
      const vista: Vista = { xMin: -16, xMax: 16, yMin: -8, yMax: 10, passo: 2, unidade: 'cm' };
      const corCorpo = `#${corpo.map(v => (v ? 'd8' : '30')).join('')}`;
      const pecas: Peca[] = [
        { tipo: 'regiao', papel: 'luz', pontos: [[-13, 7], [-11, 7], [-11, 9], [-13, 9]], cor: corLuz },
        { tipo: 'raio', pontos: [[-11, 7.6], [-2.2, 1.6]], cor: corLuz, largura: 4 },
        { tipo: 'raio', pontos: [[-11, 8.4], [-1.4, 2.4]], cor: corLuz, largura: 4 },
        { tipo: 'ponto', x: 0, y: 0, papel: 'fonte', cor: ref.some(Boolean) ? `#${ref.map((v, k) => (v ? 'd8' : corpo[k] ? '30' : '24')).join('')}` : '#2a2522', raio: 3.2 },
        { tipo: 'regiao', papel: 'meio', cor: corCorpo, pontos: [[-0.4, 3.1], [0.4, 3.1], [0.4, 4.1], [-0.4, 4.1]] },
        { tipo: 'ponto', x: 13, y: 6, papel: 'olho' },
        { tipo: 'texto', x: 13, y: 3.8, texto: 'Observador', ancora: 'middle', fraco: true },
      ];
      if (ref.some(Boolean)) pecas.push({ tipo: 'raio', pontos: [[2.4, 1.6], [12, 5.6]], cor: corRef, largura: 4 });
      else pecas.push({ tipo: 'selo', x: 7, y: 4.5, texto: 'Nada é refletido', papel: 'alerta' });
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Luz que chega', valor: str(e, 'luz') },
          { rotulo: 'Corpo reflete', valor: NOME_REFLETIDA(corpo) },
          { rotulo: 'Luz que volta', valor: NOME_REFLETIDA(ref), destaque: true },
        ],
        descricao: `Corpo ${str(e, 'corpo')} sob luz ${str(e, 'luz')}: devolve luz ${NOME_REFLETIDA(ref)}.`,
      };
    },
  },

  fabricante: {
    id: 'fabricante', nome: 'Equação do fabricante',
    escolhas: [{ id: 'meio', rotulo: 'Meio externo', opcoes: [{ valor: 'ar', rotulo: 'Ar' }, { valor: 'agua', rotulo: 'Água' }] }],
    deslizadores: [
      { id: 'c1', rotulo: 'Curvatura da 1ª face', simbolo: 'R₁', min: -0.12, max: 0.12, passo: 0.002, unidade: '', formato: v => (Math.abs(v) < 0.001 ? 'plana' : cm(1 / v)) },
      { id: 'c2', rotulo: 'Curvatura da 2ª face', simbolo: 'R₂', min: -0.12, max: 0.12, passo: 0.002, unidade: '', formato: v => (Math.abs(v) < 0.001 ? 'plana' : cm(1 / v)) },
      { id: 'n', rotulo: 'Índice da lente', simbolo: 'n', min: 1.3, max: 1.9, passo: 0.01, unidade: '', formato: v => fmt(v, 2) },
    ],
    inicial: { meio: 'ar', c1: 0.05, c2: -1 / 30, n: 1.5 }, varrer: { id: 'n', de: 1.35, ate: 1.85 },
    comoFunciona: 'A forma e o material decidem o foco: 1/f = (n_lente/n_meio − 1)(1/R₁ − 1/R₂). R é positivo quando o centro de curvatura fica depois da face. Com bordas finas e n_lente > n_meio a lente converge; dentro de um meio mais refringente que ela, a mesma lente diverge.',
    experimente: 'Com R₁ = 20 cm, R₂ = −30 cm e n = 1,5, f dá 24 cm no ar. Mude o meio para água (n = 1,33): a mesma lente passa a ter f ≈ 94 cm, quase quatro vezes mais longo.',
    montar: e => {
      const c1 = num(e, 'c1'), c2 = num(e, 'c2'), n = num(e, 'n');
      const nMeio = indice(str(e, 'meio'));
      const k = (n / nMeio - 1) * (c1 - c2);
      const f = Math.abs(k) < 1e-6 ? Infinity : 1 / k;
      const vista: Vista = { xMin: -30, xMax: 50, yMin: -16, yMax: 16, passo: 5, unidade: 'cm' };
      // Perfil da lente: cada face é um arco de raio 1/c; a espessura central cresce
      // até que a lente tenha 0,6 cm na parte mais fina.
      const meia = 7;
      const sag = (c: number, y: number) => (Math.abs(c) < 1e-6 ? 0 : (1 - Math.sqrt(Math.max(0, 1 - c * c * y * y))) / c);
      let tc = 0.6;
      for (let y = 0; y <= meia; y += 0.25) tc = Math.max(tc, sag(c1, y) - sag(c2, y) + 0.6);
      const frente: Vec[] = [], tras: Vec[] = [];
      for (let y = -meia; y <= meia + 1e-9; y += 0.5) { frente.push([-tc / 2 + sag(c1, y), y]); tras.push([tc / 2 + sag(c2, y), y]); }
      const perfil = [...frente, ...tras.reverse()];
      const pecas: Peca[] = [];
      if (nMeio > 1) pecas.push({ tipo: 'regiao', papel: 'meio', cor: 'agua', pontos: [[vista.xMin, vista.yMin], [vista.xMax, vista.yMin], [vista.xMax, vista.yMax], [vista.xMin, vista.yMax]] });
      pecas.push({ tipo: 'lente', x: 0, meia, convergente: f > 0, perfil });
      const ys = [-5, -2.5, 2.5, 5];
      ys.forEach((y, j) => {
        const tinta: Tinta = j % 2 ? 'raio2' : 'raio';
        // Sai rumo a F' (convergente) ou afastando-se dele (divergente).
        const saida: Vec = Number.isFinite(f) ? ateBorda([0, y], [Math.abs(f), y - y * Math.sign(f)], vista) : [vista.xMax, y];
        pecas.push({ tipo: 'raio', pontos: [[vista.xMin, y], [0, y], saida], tinta });
        if (f < 0) pecas.push({ tipo: 'raio', pontos: [[0, y], [f, 0]], tinta, tracejado: true, alfa: 0.6 });
      });
      if (Number.isFinite(f) && f > vista.xMin && f < vista.xMax) pecas.push({ tipo: 'marca', x: f, rotulo: "F'", forte: true });
      const fmtR = (c: number) => (Math.abs(c) < 0.001 ? '∞' : fmt(1 / c));
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'R₁', valor: Math.abs(c1) < 0.001 ? 'plana (∞)' : cm(1 / c1) },
          { rotulo: 'R₂', valor: Math.abs(c2) < 0.001 ? 'plana (∞)' : cm(1 / c2) },
          { rotulo: 'n_lente / n_meio', valor: `${fmt(n, 2)} / ${fmt(nMeio, 2)}` },
          { rotulo: 'Distância focal f', valor: Number.isFinite(f) ? cm(f) : '∞', destaque: true },
          { rotulo: 'Vergência V', valor: Number.isFinite(f) ? `${fmt(100 / f, 2)} di` : '0 di' },
          { rotulo: 'Comportamento', valor: !Number.isFinite(f) ? 'não desvia' : f > 0 ? 'Convergente' : 'Divergente' },
        ],
        equacao: `1/f = (${fmt(n, 2)}/${fmt(nMeio, 2)} − 1)(1/${fmtR(c1)} − 1/${fmtR(c2)})  →  f = ${Number.isFinite(f) ? fmt(f) : '∞'} cm`,
        descricao: `Lente de índice ${fmt(n, 2)} no ${nMeio > 1 ? 'meio aquoso' : 'ar'}: f = ${Number.isFinite(f) ? cm(f) : 'infinito'}.`,
      };
    },
  },

  associacao: {
    id: 'associacao', nome: 'Associação de lentes',
    deslizadores: [
      { id: 'v1', rotulo: 'Vergência da 1ª lente', simbolo: 'V₁', min: -8, max: 10, passo: 0.5, unidade: 'di', formato: v => `${fmt(v, 1)} di` },
      { id: 'v2', rotulo: 'Vergência da 2ª lente', simbolo: 'V₂', min: -8, max: 10, passo: 0.5, unidade: 'di', formato: v => `${fmt(v, 1)} di` },
      { id: 'd', rotulo: 'Distância entre elas', simbolo: 'd', min: 0, max: 12, passo: 0.5, unidade: 'cm' },
    ],
    inicial: { v1: 4, v2: 2, d: 0 }, varrer: { id: 'd', de: 0, ate: 12 },
    comoFunciona: 'Lentes encostadas (justapostas) somam vergências: V = V₁ + V₂, com V = 1/f em dioptrias e f em metros. Separadas por d, a associação vale V = V₁ + V₂ − d·V₁·V₂, e o feixe paralelo converge onde a segunda lente manda.',
    experimente: 'Junte uma lente de +4 di com uma de −4 di: o feixe sai paralelo, V = 0. Depois afaste as duas e veja o conjunto voltar a convergir.',
    montar: e => {
      const v1 = num(e, 'v1'), v2 = num(e, 'v2'), d = num(e, 'd');
      const f1 = v1 === 0 ? Infinity : 100 / v1, f2 = v2 === 0 ? Infinity : 100 / v2;
      const vista: Vista = { xMin: -24, xMax: 70, yMin: -14, yMax: 14, passo: 5, unidade: 'cm' };
      const x1 = -d / 2, x2 = d / 2;
      const V = v1 + v2 - (d / 100) * v1 * v2;
      const pecas: Peca[] = [
        { tipo: 'lente', x: x1, meia: 9, convergente: v1 >= 0 },
        { tipo: 'lente', x: x2, meia: 9, convergente: v2 >= 0 },
        { tipo: 'texto', x: x1 - 1, y: 10.5, texto: 'L₁', ancora: 'end', fraco: true },
        { tipo: 'texto', x: x2 + 1, y: 10.5, texto: 'L₂', ancora: 'start', fraco: true },
      ];
      [-6, -3, 3, 6].forEach((y, j) => {
        // Traçado paraxial pelas duas lentes delgadas: u' = u − y/f.
        const u1 = Number.isFinite(f1) ? -y / f1 : 0;
        const y2 = y + u1 * d;
        const u2 = u1 + (Number.isFinite(f2) ? -y2 / f2 : 0);
        const fim = ateBorda([x2, y2], [x2 + 1, y2 + u2], vista);
        pecas.push({ tipo: 'raio', pontos: [[vista.xMin, y], [x1, y], [x2, y2], fim], tinta: j % 2 ? 'raio2' : 'raio' });
        if (u2 > 1e-6 && y2 > 0 || u2 < -1e-6 && y2 < 0) {
          const xv = x2 - y2 / u2;
          if (xv > vista.xMin) pecas.push({ tipo: 'raio', pontos: [[x2, y2], [xv, 0]], tinta: j % 2 ? 'raio2' : 'raio', tracejado: true, alfa: 0.55 });
        }
      });
      // Foco imagem do conjunto (medido a partir de L₂), pelo mesmo traçado.
      const y = 1, u1 = Number.isFinite(f1) ? -y / f1 : 0, y2 = y + u1 * d, u2 = u1 + (Number.isFinite(f2) ? -y2 / f2 : 0);
      const xf = Math.abs(u2) < 1e-9 ? Infinity : x2 - y2 / u2;
      if (Number.isFinite(xf) && xf > vista.xMin && xf < vista.xMax) pecas.push({ tipo: 'marca', x: xf, rotulo: "F'", forte: true });
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'f₁', valor: Number.isFinite(f1) ? cm(f1) : '∞' },
          { rotulo: 'f₂', valor: Number.isFinite(f2) ? cm(f2) : '∞' },
          { rotulo: 'Vergência do conjunto V', valor: `${fmt(V, 2)} di`, destaque: true },
          { rotulo: 'Foco do conjunto', valor: Math.abs(V) < 1e-9 ? '∞ (feixe sai paralelo)' : cm(100 / V) },
          { rotulo: 'Arranjo', valor: d < 0.25 ? 'Justapostas: V = V₁ + V₂' : 'Separadas' },
        ],
        equacao: d < 0.25 ? `V = V₁ + V₂ = ${fmt(v1, 1)} + ${fmt(v2, 1)} = ${fmt(V, 1)} di` : `V = V₁ + V₂ − d·V₁·V₂ = ${fmt(V, 2)} di`,
        descricao: `Duas lentes de ${fmt(v1, 1)} di e ${fmt(v2, 1)} di ${d < 0.25 ? 'justapostas' : `a ${cm(d)}`}: o conjunto tem ${fmt(V, 2)} di.`,
      };
    },
  },

  olho: {
    id: 'olho', nome: 'Olho e correção',
    escolhas: [
      { id: 'defeito', rotulo: 'Olho', opcoes: [{ valor: 'normal', rotulo: 'Emétrope' }, { valor: 'miopia', rotulo: 'Míope' }, { valor: 'hipermetropia', rotulo: 'Hipermétrope' }] },
      { id: 'lente', rotulo: 'Lente corretora', opcoes: [{ valor: 'sem', rotulo: 'Sem' }, { valor: 'com', rotulo: 'Com' }] },
    ],
    deslizadores: [{ id: 'x', rotulo: 'Distância do objeto', simbolo: 'p', min: 10, max: 600, passo: 5, unidade: 'cm', formato: v => (v >= 600 ? 'muito longe' : cm(v, 0)) }],
    inicial: { defeito: 'miopia', lente: 'sem', x: 600 }, varrer: { id: 'x', de: 600, ate: 15 },
    comoFunciona: 'O cristalino muda de forma (acomodação) para pôr a imagem na retina, mas só entre o ponto próximo e o ponto remoto. O míope tem o olho longo: de longe, a imagem se forma antes da retina, e a lente divergente de V = −1/PR corrige. O hipermétrope não foca de perto: a imagem cai depois da retina, e a correção é convergente, V = 1/0,25 − 1/PP.',
    experimente: 'No olho míope (ponto remoto a 50 cm), afaste o objeto: a imagem sai da retina. Ponha a lente de −2 di e veja voltar ao foco. No hipermétrope (ponto próximo a 50 cm), aproxime o objeto e use a de +2 di.',
    montar: e => {
      const defeito = str(e, 'defeito') as Defeito, com = str(e, 'lente') === 'com';
      const xObj = num(e, 'x') >= 600 ? Infinity : num(e, 'x');
      const correcao = defeito === 'miopia' ? myopiaLens(0.5) : defeito === 'hipermetropia' ? hyperopiaLens(0.5) : 0;
      const usar = com && defeito !== 'normal';
      // Óculos encostados ao olho: o objeto que o olho vê é a imagem da lente corretora.
      const fC = 100 / correcao;
      const efetivo = !usar ? xObj : Number.isFinite(xObj) ? -gaussImage(fC, xObj) : -fC;
      const ef = efetivo > 0 ? efetivo : Infinity;
      const ac = acomodar(defeito, ef);
      const L = OLHO.retina;
      const vista: Vista = { xMin: -3.4, xMax: 3.2, yMin: -1.5, yMax: 1.5, passo: 0.25, unidade: 'cm' };
      const pupila = 0.42;
      const pecas: Peca[] = [
        { tipo: 'regiao', papel: 'olho', pontos: Array.from({ length: 40 }, (_, k) => { const a = (k / 40) * 2 * Math.PI; return [1.05 + 1.2 * Math.cos(a), 1.22 * Math.sin(a)] as Vec; }) },
        { tipo: 'superficie', de: [L, -0.75], ate: [L, 0.75] },
        { tipo: 'texto', x: L + 0.12, y: 0.85, texto: 'retina', ancora: 'start', fraco: true },
        { tipo: 'lente', x: 0, meia: 0.62, convergente: true },
        { tipo: 'texto', x: 0, y: -0.85, texto: 'cristalino', ancora: 'middle', fraco: true },
      ];
      const xOc = -1.2;
      if (usar) pecas.push({ tipo: 'lente', x: xOc, meia: 0.8, convergente: correcao > 0 }, { tipo: 'texto', x: xOc, y: 1.0, texto: `${correcao > 0 ? '+' : ''}${fmt(correcao, 0)} di`, ancora: 'middle' });
      // Inclinação real dos raios que chegam (y/p) é invisível num olho de 2 cm;
      // o desenho a multiplica por 12, igual para todos os casos, só para que a
      // diferença entre perto e longe apareça. As posições no eixo são exatas.
      const EXAG = 12;
      // O erro de foco do míope (0,08 cm) daria 8 px na tela: ele também é
      // ampliado, 6 vezes, só no desenho. As leituras usam o valor real.
      const focoDesenhado = Math.max(1.3, Math.min(vista.xMax - 0.1, L + (ac.imagem - L) * 6));
      for (const s of [1, -1]) {
        const y = s * pupila;
        const tinta: Tinta = s > 0 ? 'raio' : 'raio2';
        // O raio diverge do objeto: à esquerda ele está mais perto do eixo.
        const pts: Vec[] = [];
        if (usar) {
          const sOlho = Number.isFinite(ef) ? (EXAG * y) / ef : 0;
          const yG = y - sOlho * -xOc;
          const sObj = Number.isFinite(xObj) ? (EXAG * yG) / xObj : 0;
          pts.push([vista.xMin, yG + sObj * (vista.xMin - xOc)], [xOc, yG], [0, y]);
        } else {
          const sObj = Number.isFinite(xObj) ? (EXAG * y) / xObj : 0;
          pts.push([vista.xMin, y + sObj * vista.xMin], [0, y]);
        }
        const fim: Vec = [focoDesenhado, 0];
        if (focoDesenhado <= L) {
          pts.push(ateBorda([0, y], fim, { ...vista, xMax: L }));
          pecas.push({ tipo: 'raio', pontos: pts, tinta });
        } else {
          // Chega à retina antes de convergir: o resto é o caminho que a luz faria.
          const naRetina: Vec = [L, y * (1 - L / focoDesenhado)];
          pecas.push({ tipo: 'raio', pontos: [...pts, naRetina], tinta }, { tipo: 'raio', pontos: [naRetina, fim], tinta, tracejado: true, alfa: 0.6 });
        }
      }
      pecas.push({ tipo: 'ponto', x: focoDesenhado, y: 0, papel: 'imagem' });
      const nitida = ac.foco === 'na retina';
      pecas.push({ tipo: 'selo', x: 1.4, y: 1.33, texto: nitida ? 'Imagem nítida na retina' : `Foco ${ac.foco}`, papel: nitida ? 'imagem' : 'alerta' });
      const dz = DEFEITOS[defeito];
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Ponto próximo', valor: cm(dz.proximo, 0) },
          { rotulo: 'Ponto remoto', valor: Number.isFinite(dz.remoto) ? cm(dz.remoto, 0) : 'infinito' },
          { rotulo: 'Lente corretora', valor: defeito === 'normal' ? 'dispensável' : `${correcao > 0 ? '+' : ''}${fmt(correcao, 1)} di` },
          { rotulo: 'Foco do olho', valor: `${fmt(ac.f, 2)} cm` },
          { rotulo: 'Imagem', valor: ac.foco, destaque: true },
        ],
        descricao: `Olho ${dz.nome.toLowerCase()}${usar ? ' com lente corretora' : ''}, objeto ${Number.isFinite(xObj) ? `a ${cm(xObj, 0)}` : 'muito longe'}: a imagem se forma ${ac.foco}.`,
      };
    },
  },

  microscopio: {
    id: 'microscopio', nome: 'Microscópio',
    deslizadores: [
      { id: 'p', rotulo: 'Objeto até a objetiva', simbolo: 'p₁', min: 1.65, max: 2.5, passo: 0.01, unidade: 'cm', formato: v => cm(v, 2) },
      { id: 'fob', rotulo: 'Foco da objetiva', simbolo: 'f_ob', min: 1, max: 2, passo: 0.05, unidade: 'cm', formato: v => cm(v, 2) },
      { id: 'foc', rotulo: 'Foco da ocular', simbolo: 'f_oc', min: 2.5, max: 6, passo: 0.1, unidade: 'cm' },
    ],
    inicial: { p: 1.78, fob: 1.5, foc: 4 }, varrer: { id: 'p', de: 1.95, ate: 1.73 },
    comoFunciona: 'A objetiva, de foco curto, faz do objeto uma imagem real, invertida e ampliada. Essa imagem cai entre a ocular e o foco dela, e a ocular funciona como lupa: dá uma imagem final virtual e ainda maior. O aumento total é o produto dos dois: A = A_ob · A_oc.',
    experimente: 'Aproxime o objeto do foco da objetiva: a imagem intermediária se afasta e cresce. Quando ela passa do foco da ocular, a lupa deixa de funcionar.',
    montar: e => {
      const p = num(e, 'p'), fob = num(e, 'fob'), foc = num(e, 'foc');
      const L = 12; // distância fixa entre objetiva e ocular
      const h = 0.35;
      const i1 = gaussImage(fob, p), A1 = magnification(p, i1);
      const p2 = L - i1;
      const i2 = gaussImage(foc, p2), A2 = magnification(p2, i2);
      const vista: Vista = { xMin: -4, xMax: 30, yMin: -9, yMax: 9, passo: 2, unidade: 'cm' };
      const pecas: Peca[] = [
        { tipo: 'lente', x: 0, meia: 3, convergente: true }, { tipo: 'lente', x: L, meia: 6.5, convergente: true },
        { tipo: 'texto', x: 0, y: 3.8, texto: 'objetiva', ancora: 'middle', fraco: true },
        { tipo: 'texto', x: L, y: 7.3, texto: 'ocular', ancora: 'middle', fraco: true },
        { tipo: 'marca', x: fob, rotulo: 'F_ob' }, { tipo: 'marca', x: L - foc, rotulo: 'F_oc' },
        { tipo: 'seta', x: -p, base: 0, topo: h, papel: 'objeto' },
      ];
      const hi1 = A1 * h;
      const ok = p2 > 0 && i1 > 0;
      if (ok) {
        pecas.push({ tipo: 'seta', x: i1, base: 0, topo: hi1, papel: 'imagem', rotulo: 'I₁' });
        // Traçado paraxial pelas duas lentes (u' = u − y/f): os raios passam
        // exatamente pela ponta de I₁ e, prolongados, pela ponta da imagem final.
        const hi2 = A2 * hi1;
        // Raios escolhidos pela altura em que tocam a objetiva: com objeto de
        // 0,35 cm, o paralelo e o central quase se sobrepunham até a ocular.
        const raio = (y0: number, tinta: Tinta) => {
          const u0 = (y0 - h) / p;
          const u1 = u0 - y0 / fob;
          const yOc = y0 + u1 * L;
          const u2 = u1 - yOc / foc;
          const hit: Vec = [L, yOc];
          pecas.push({ tipo: 'raio', pontos: [[-p, h], [0, y0], hit, ateBorda(hit, [L + 1, yOc + u2], vista)], tinta });
          if (Number.isFinite(i2) && i2 < 0) pecas.push({ tipo: 'raio', pontos: [hit, [L + i2, hi2]], tinta, tracejado: true, alfa: 0.6 });
        };
        raio(2.2, 'raio');
        raio(0, 'raio2');
        raio(-2.2, 'raio3');
        if (Number.isFinite(i2) && i2 < 0 && L + i2 > vista.xMin) pecas.push({ tipo: 'seta', x: L + i2, base: 0, topo: Math.max(vista.yMin * 0.95, Math.min(vista.yMax * 0.95, hi2)), papel: 'imagem', virtual: true, rotulo: 'Imagem final' });
      }
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Imagem da objetiva', valor: ok ? cm(i1) : '—' },
          { rotulo: 'Aumento da objetiva', valor: fmt(A1, 1) },
          { rotulo: 'Aumento da ocular', valor: ok && Number.isFinite(A2) ? fmt(A2, 1) : '—' },
          { rotulo: 'Aumento total', valor: ok && Number.isFinite(A2) ? `${fmt(A1 * A2, 0)}×` : '—', destaque: true },
          { rotulo: 'Imagem final', valor: ok && i2 < 0 ? 'Virtual, invertida, ampliada' : 'Ocular não forma imagem virtual' },
        ],
        equacao: ok && Number.isFinite(A2) ? `A = A_ob · A_oc = (${fmt(A1, 1)}) · (${fmt(A2, 1)}) = ${fmt(A1 * A2, 0)}` : undefined,
        descricao: `Microscópio: a objetiva amplia ${fmt(Math.abs(A1), 1)} vezes e a ocular ${ok ? fmt(Math.abs(A2), 1) : '—'} vezes.`,
      };
    },
  },

  luneta: {
    id: 'luneta', nome: 'Luneta astronômica',
    deslizadores: [
      { id: 'fob', rotulo: 'Foco da objetiva', simbolo: 'f_ob', min: 20, max: 50, passo: 1, unidade: 'cm', formato: v => cm(v, 0) },
      { id: 'foc', rotulo: 'Foco da ocular', simbolo: 'f_oc', min: 3, max: 12, passo: 0.5, unidade: 'cm' },
      { id: 'a', rotulo: 'Inclinação da estrela', simbolo: 'α', min: 1, max: 6, passo: 0.1, unidade: '°', formato: v => graus(v) },
    ],
    inicial: { fob: 40, foc: 8, a: 3 }, varrer: { id: 'a', de: 1, ate: 6 },
    comoFunciona: 'A luz de uma estrela chega paralela. A objetiva, de foco longo, junta esse feixe no plano focal; a ocular, com o foco no mesmo ponto, devolve um feixe paralelo, agora muito mais inclinado. O aumento angular é G = f_ob/f_oc, e o tubo mede f_ob + f_oc.',
    experimente: 'Troque a ocular por uma de foco menor: o tubo encurta e o feixe que sai fica mais inclinado, isto é, a estrela parece mais afastada do centro do campo.',
    montar: e => {
      const fob = num(e, 'fob'), foc = num(e, 'foc'), a = num(e, 'a');
      const L = fob + foc;
      const vista: Vista = { xMin: -12, xMax: 72, yMin: -12, yMax: 12, passo: 4, unidade: 'cm' };
      const t = Math.tan(a * DEG);
      const yf = -fob * t; // ponto do plano focal comum
      const pecas: Peca[] = [
        { tipo: 'lente', x: 0, meia: 8, convergente: true }, { tipo: 'lente', x: L, meia: 4, convergente: true },
        { tipo: 'texto', x: 0, y: 9, texto: 'objetiva', ancora: 'middle', fraco: true },
        { tipo: 'texto', x: L, y: 5, texto: 'ocular', ancora: 'middle', fraco: true },
        { tipo: 'marca', x: fob, rotulo: 'F comum', forte: true },
      ];
      const tOut = fob * t / foc; // tangente do ângulo de saída
      [-5, 0, 5].forEach((y0, j) => {
        const tinta: Tinta = (['raio', 'raio3', 'raio2'] as Tinta[])[j];
        // Chega com inclinação descendente α; cruza o plano focal em yf.
        const entrada: Vec = [vista.xMin, y0 - t * vista.xMin];
        const hit1: Vec = [0, y0];
        const yOc = yf + (yf - y0) / fob * foc;
        const hit2: Vec = [L, yOc];
        const fim = ateBorda(hit2, [L + 1, yOc + tOut], vista);
        pecas.push({ tipo: 'raio', pontos: [entrada, hit1, [fob, yf], hit2, fim], tinta });
      });
      const G = telescopeGain(fob, foc);
      return {
        vista, pecas,
        leituras: [
          { rotulo: 'Aumento angular G', valor: `${fmt(G, 1)}×`, destaque: true },
          { rotulo: 'Ângulo de chegada α', valor: graus(a) },
          { rotulo: 'Ângulo de saída', valor: graus(Math.atan(tOut) / DEG) },
          { rotulo: 'Comprimento do tubo', valor: cm(L, 1) },
        ],
        equacao: `G = f_ob / f_oc = ${fmt(fob, 0)} / ${fmt(foc, 1)} = ${fmt(G, 1)}`,
        descricao: `Luneta com objetiva de ${cm(fob, 0)} e ocular de ${cm(foc)}: aumento angular de ${fmt(G, 1)} vezes.`,
      };
    },
  },
};
