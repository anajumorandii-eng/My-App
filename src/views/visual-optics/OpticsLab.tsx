import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useLiveReducedMotion } from '../../hooks/useLiveReducedMotion';
import { OPTICS_LAB_CHAPTERS, type OpticsLabKey } from './opticsLabChapters';
import { EXPERIMENTOS, fmt, type Cena, type Estado, type Experimento, type ExperimentoId, type Peca, type Vec, type Vista } from './opticsLabModel';
import './OpticsLab.css';

/**
 * Laboratório de óptica: as nove cenas de óptica da aba Visual.
 *
 * Substitui o banco óptico 3D, que a Ana Júlia recusou. A referência escolhida
 * é a de um simulador: perfil plano sobre quadriculado, objeto que se arrasta,
 * imagem que se forma no lugar exato e leitura numérica ao lado. Este arquivo
 * só desenha; toda a física (e o texto que a explica) está em
 * `opticsLabModel.ts`.
 *
 * O SVG usa um viewBox do tamanho real em pixels (medido), e não um viewBox
 * fixo escalado: assim traço e rótulo têm a mesma espessura e o mesmo corpo em
 * qualquer largura, em vez de ficarem finos no celular e grossos no desktop.
 */

type Mundo = { k: number; W: number; H: number; X: (x: number) => number; Y: (y: number) => number };

function mundo(v: Vista, W: number): Mundo {
  const largura = v.xMax - v.xMin, altura = v.yMax - v.yMin;
  const k = W / largura;
  return { k, W, H: altura * k, X: x => (x - v.xMin) * k, Y: y => (v.yMax - y) * k };
}

const caminho = (m: Mundo, pts: Vec[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${m.X(p[0]).toFixed(1)} ${m.Y(p[1]).toFixed(1)}`).join(' ');

function Grade({ v, m }: { v: Vista; m: Mundo }) {
  const linhas: React.ReactNode[] = [];
  for (let x = Math.ceil(v.xMin / v.passo) * v.passo; x <= v.xMax + 1e-9; x += v.passo) linhas.push(<line key={`x${x}`} x1={m.X(x)} x2={m.X(x)} y1={0} y2={m.H} />);
  for (let y = Math.ceil(v.yMin / v.passo) * v.passo; y <= v.yMax + 1e-9; y += v.passo) linhas.push(<line key={`y${y}`} y1={m.Y(y)} y2={m.Y(y)} x1={0} x2={m.W} />);
  return <g className="olab-grade" aria-hidden="true">{linhas}</g>;
}

function Seta({ p, m, onArrastar }: { p: Extract<Peca, { tipo: 'seta' }>; m: Mundo; onArrastar?: (e: React.PointerEvent) => void }) {
  const x = m.X(p.x), y0 = m.Y(p.base), y1 = m.Y(p.topo);
  const dir = y1 < y0 ? -1 : 1;
  const cabeca = 9;
  const classe = `olab-seta olab-seta--${p.papel}${p.virtual ? ' is-virtual' : ''}`;
  return (
    <g className={classe}>
      <line x1={x} x2={x} y1={y0} y2={y1 - dir * cabeca * 0.6} />
      <path d={`M${x} ${y1} L${x - 6} ${y1 - dir * cabeca} L${x + 6} ${y1 - dir * cabeca} Z`} />
      {p.rotulo && <text x={x} y={dir < 0 ? y1 - 16 : y1 + 24} textAnchor="middle" className="olab-rotulo">{p.rotulo}</text>}
      {p.arrastavel && onArrastar && (
        <circle className="olab-alca" cx={x} cy={y1} r={8} onPointerDown={onArrastar} aria-hidden="true" />
      )}
    </g>
  );
}

function Lente({ p, m }: { p: Extract<Peca, { tipo: 'lente' }>; m: Mundo }) {
  if (p.perfil) return <path className="olab-lente" d={`${caminho(m, p.perfil)} Z`} />;
  const x = m.X(p.x), top = m.Y(p.meia), bot = m.Y(-p.meia);
  const meio = (top + bot) / 2, meiaPx = (bot - top) / 2;
  const pts: string[] = [];
  const passos = 24;
  // Perfil em pixels: largura constante na tela, qualquer que seja a escala do mundo.
  const larg = (t: number) => (p.convergente ? 2 + 7 * (1 - t * t) : 2.5 + 6 * t * t);
  for (let i = 0; i <= passos; i++) { const t = -1 + (2 * i) / passos; pts.push(`${(x - larg(t)).toFixed(1)} ${(meio + t * meiaPx).toFixed(1)}`); }
  for (let i = passos; i >= 0; i--) { const t = -1 + (2 * i) / passos; pts.push(`${(x + larg(t)).toFixed(1)} ${(meio + t * meiaPx).toFixed(1)}`); }
  return <path className="olab-lente" d={`M${pts.join(' L')} Z`} />;
}

function Espelho({ p, m }: { p: Extract<Peca, { tipo: 'espelho' }>; m: Mundo }) {
  const x = m.X(p.x), top = m.Y(p.meia), bot = m.Y(-p.meia);
  const meio = (top + bot) / 2, meiaPx = (bot - top) / 2;
  const pts: Vec[] = [];
  for (let i = 0; i <= 30; i++) { const t = -1 + i / 15; pts.push([x + p.curva * 12 * t * t, meio + t * meiaPx]); }
  const hach: React.ReactNode[] = [];
  for (let i = 1; i < 30; i += 2) { const [hx, hy] = pts[i]; hach.push(<line key={i} x1={hx + 1} y1={hy} x2={hx + 9} y2={hy + 7} />); }
  return (
    <g className="olab-espelho">
      <g className="olab-hachura">{hach}</g>
      <path d={pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} />
    </g>
  );
}

function Superficie({ p, m }: { p: Extract<Peca, { tipo: 'superficie' }>; m: Mundo }) {
  const a: Vec = [m.X(p.de[0]), m.Y(p.de[1])], b: Vec = [m.X(p.ate[0]), m.Y(p.ate[1])];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const t: Vec = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const n: Vec = [t[1], -t[0]];
  const s = p.hachura ?? 0;
  const hach: React.ReactNode[] = [];
  if (s) for (let d = 6; d < len; d += 11) {
    const q: Vec = [a[0] + t[0] * d, a[1] + t[1] * d];
    hach.push(<line key={d} x1={q[0]} y1={q[1]} x2={q[0] + s * n[0] * 8 + t[0] * 6} y2={q[1] + s * n[1] * 8 + t[1] * 6} />);
  }
  return <g className="olab-superficie"><g className="olab-hachura">{hach}</g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /></g>;
}

function Arco({ p, m }: { p: Extract<Peca, { tipo: 'arco' }>; m: Mundo }) {
  const cx = m.X(p.centro[0]), cy = m.Y(p.centro[1]), r = p.raio * m.k;
  let de = p.de, ate = p.ate;
  while (ate - de > Math.PI) ate -= 2 * Math.PI;
  while (de - ate > Math.PI) ate += 2 * Math.PI;
  const pt = (a: number): Vec => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  const [x0, y0] = pt(de), [x1, y1] = pt(ate);
  const varre = ate > de ? 0 : 1;
  const meio = (de + ate) / 2;
  const [lx, ly] = [cx + (r + 16) * Math.cos(meio), cy - (r + 16) * Math.sin(meio)];
  if (Math.abs(ate - de) < 0.01) return null;
  return (
    <g className="olab-arco">
      <path d={`M${x0} ${y0} A${r} ${r} 0 0 ${varre} ${x1} ${y1}`} />
      {p.rotulo && <text x={lx} y={ly + 4} textAnchor="middle">{p.rotulo}</text>}
    </g>
  );
}

function Selo({ p, m }: { p: Extract<Peca, { tipo: 'selo' }>; m: Mundo }) {
  const w = p.texto.length * 6.6 + 22;
  const x = Math.max(4, Math.min(m.W - w - 4, m.X(p.x) - w / 2));
  const y = Math.max(4, Math.min(m.H - 26, m.Y(p.y) - 11));
  return (
    <g className={`olab-selo olab-selo--${p.papel}`}>
      <rect x={x} y={y} width={w} height={22} rx={11} />
      <text x={x + w / 2} y={y + 15} textAnchor="middle">{p.texto}</text>
    </g>
  );
}

const COR_MEIO: Record<string, string> = { ar: 'transparent', agua: 'var(--olab-agua)', vidro: 'var(--olab-vidro)', diamante: 'var(--olab-diamante)' };

function Pecas({ cena, m, arrastar, fluxo }: { cena: Cena; m: Mundo; arrastar?: (e: React.PointerEvent) => void; fluxo: boolean }) {
  const regioes: React.ReactNode[] = [], fundo: React.ReactNode[] = [], raios: React.ReactNode[] = [], frente: React.ReactNode[] = [];
  cena.pecas.forEach((p, i) => {
    switch (p.tipo) {
      case 'regiao': {
        const fill = p.papel === 'meio' ? COR_MEIO[p.cor ?? ''] ?? p.cor : p.papel === 'luz' && p.cor ? p.cor : undefined;
        regioes.push(<path key={i} className={`olab-regiao olab-regiao--${p.papel}`} d={`${caminho(m, p.pontos)} Z`} style={fill ? { fill } : undefined} />);
        break;
      }
      case 'raio': {
        const d = caminho(m, p.pontos);
        const estilo: React.CSSProperties = { opacity: p.alfa, stroke: p.cor, strokeWidth: p.largura };
        raios.push(<path key={i} className={`olab-raio olab-raio--${p.tinta ?? 'cor'}${p.tracejado ? ' is-tracejado' : ''}`} d={d} style={estilo} />);
        if (fluxo && !p.tracejado && p.tinta !== 'guia' && p.tinta !== 'fraco') raios.push(<path key={`${i}f`} className="olab-fluxo" d={d} />);
        break;
      }
      case 'lente': fundo.push(<Lente key={i} p={p} m={m} />); break;
      case 'espelho': fundo.push(<Espelho key={i} p={p} m={m} />); break;
      case 'superficie': fundo.push(<Superficie key={i} p={p} m={m} />); break;
      case 'marca':
        fundo.push(
          <g key={i} className={`olab-marca${p.forte ? ' is-forte' : ''}`}>
            <circle cx={m.X(p.x)} cy={m.Y(p.y ?? 0)} r={p.forte ? 4.5 : 3} />
            <text x={m.X(p.x)} y={m.Y(p.y ?? 0) + 19} textAnchor="middle">{p.rotulo}</text>
          </g>,
        );
        break;
      case 'texto':
        frente.push(<text key={i} className={`olab-texto${p.fraco ? ' is-fraco' : ''}`} x={m.X(p.x)} y={m.Y(p.y)} textAnchor={p.ancora ?? 'start'}>{p.texto}</text>);
        break;
      case 'ponto': {
        const r = p.raio !== undefined ? p.raio * m.k : p.papel === 'olho' ? 7 : 5;
        frente.push(p.papel === 'olho'
          ? <g key={i} className="olab-olho"><ellipse cx={m.X(p.x)} cy={m.Y(p.y)} rx={r * 1.6} ry={r} /><circle cx={m.X(p.x) + r * 0.5} cy={m.Y(p.y)} r={r * 0.5} /></g>
          : <circle key={i} className={`olab-ponto olab-ponto--${p.papel}`} cx={m.X(p.x)} cy={m.Y(p.y)} r={r} style={p.cor ? { fill: p.cor } : undefined} />);
        break;
      }
      case 'seta': frente.push(<Seta key={i} p={p} m={m} onArrastar={p.arrastavel ? arrastar : undefined} />); break;
      case 'selo': frente.push(<Selo key={i} p={p} m={m} />); break;
      case 'arco': frente.push(<Arco key={i} p={p} m={m} />); break;
      case 'mancha': {
        const y0 = m.Y(p.ate), y1 = m.Y(p.de), cy = (y0 + y1) / 2, ry = Math.max(6, (y1 - y0) / 2 + 8);
        regioes.push(<ellipse key={i} className="olab-mancha" cx={m.X(p.x)} cy={cy} rx={12} ry={ry} style={{ opacity: p.alfa }} />);
        break;
      }
    }
  });
  const temEixo = cena.pecas.some(p => p.tipo === 'marca' || p.tipo === 'lente' || p.tipo === 'espelho');
  const v = cena.vista;
  return (
    <>
      {regioes}
      {temEixo && v.yMin < 0 && v.yMax > 0 && <line className="olab-eixo" x1={0} x2={m.W} y1={m.Y(0)} y2={m.Y(0)} />}
      {fundo}
      {raios}
      {frente}
    </>
  );
}

function useLargura(ref: React.RefObject<HTMLElement | null>, inicial = 760) {
  const [w, setW] = useState(inicial);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => { const nw = Math.round(e.contentRect.width); if (nw > 0) setW(nw); });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

const arredonda = (v: number, passo: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(v / passo) * passo));

export default function OpticsLab({ kind }: { kind: OpticsLabKey }) {
  const capitulo = OPTICS_LAB_CHAPTERS[kind];
  const [expId, setExpId] = useState<ExperimentoId>(capitulo.experimentos[0]);
  const exp: Experimento = EXPERIMENTOS[expId];
  const [estados, setEstados] = useState<Partial<Record<ExperimentoId, Estado>>>({});
  const estado = estados[expId] ?? exp.inicial;
  const reduzido = useLiveReducedMotion();
  const [animando, setAnimando] = useState(false);
  const palco = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const largura = useLargura(palco);
  const uid = useId();

  const cena = useMemo(() => exp.montar(estado, { equacao: capitulo.equacao }), [exp, estado, capitulo.equacao]);
  const m = mundo(cena.vista, largura);

  const mudar = (id: string, valor: number | string, deUsuario = true) => {
    if (deUsuario) setAnimando(false);
    setEstados(prev => ({ ...prev, [expId]: { ...(prev[expId] ?? exp.inicial), [id]: valor } }));
  };

  // Animar: varre o controle principal de um extremo ao outro e volta. Com
  // movimento reduzido, o mesmo percurso em seis paradas, sem deslizar.
  useEffect(() => {
    if (!animando || !exp.varrer) return;
    const { id, de, ate } = exp.varrer;
    const desl = exp.deslizadores.find(d => d.id === id);
    const passo = desl?.passo ?? 0.1;
    const periodo = 7000;
    const inicio = performance.now();
    const posicao = (t: number) => { const fase = (t % periodo) / periodo; return 0.5 - 0.5 * Math.cos(fase * 2 * Math.PI); };
    if (reduzido) {
      let k = 0;
      const timer = window.setInterval(() => { k += 1; mudar(id, arredonda(de + (ate - de) * ((k % 7) / 6), passo, Math.min(de, ate), Math.max(de, ate)), false); }, 900);
      return () => window.clearInterval(timer);
    }
    let raf = 0;
    const tique = (agora: number) => {
      mudar(id, arredonda(de + (ate - de) * posicao(agora - inicio), passo, Math.min(de, ate), Math.max(de, ate)), false);
      raf = requestAnimationFrame(tique);
    };
    raf = requestAnimationFrame(tique);
    return () => cancelAnimationFrame(raf);
    // `mudar` é recriada a cada render e só escreve no experimento corrente.
  }, [animando, expId, reduzido]);

  const escolherExperimento = (id: ExperimentoId) => { setAnimando(false); setExpId(id); };
  const restaurar = () => { setAnimando(false); setEstados(prev => ({ ...prev, [expId]: exp.inicial })); };

  const arrastar = (ev: React.PointerEvent) => {
    const alvo = svg.current;
    if (!alvo || !exp.arraste) return;
    ev.preventDefault();
    setAnimando(false);
    const { x: idX, y: idY, sinalX, base = 0 } = exp.arraste;
    const dx = exp.deslizadores.find(d => d.id === idX)!, dy = exp.deslizadores.find(d => d.id === idY)!;
    const mover = (e: PointerEvent) => {
      const r = alvo.getBoundingClientRect();
      const v = cena.vista;
      const wx = v.xMin + ((e.clientX - r.left) / r.width) * (v.xMax - v.xMin);
      const wy = v.yMax - ((e.clientY - r.top) / r.height) * (v.yMax - v.yMin);
      setEstados(prev => ({
        ...prev,
        [expId]: { ...(prev[expId] ?? exp.inicial), [idX]: arredonda(sinalX * wx, dx.passo, dx.min, dx.max), [idY]: arredonda(wy - base, dy.passo, dy.min, dy.max) },
      }));
    };
    const soltar = () => { window.removeEventListener('pointermove', mover); window.removeEventListener('pointerup', soltar); window.removeEventListener('pointercancel', soltar); };
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
  };

  return (
    // A consulta de contêiner só enxerga ancestrais: a caixa externa é o que
    // mede a largura para a grade de `.olab` trocar de arranjo.
    <div className="olab-caixa">
    <section className="olab" aria-label={`Laboratório de óptica: ${capitulo.titulo}`} data-optics-lab={kind}>
      {capitulo.experimentos.length > 1 && (
        <nav className="olab-exps" aria-label="Experimentos">
          <h3>Experimentos</h3>
          <ul>
            {capitulo.experimentos.map(id => (
              <li key={id}>
                <button type="button" aria-pressed={id === expId} onClick={() => escolherExperimento(id)}>{EXPERIMENTOS[id].nome}</button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="olab-palco" ref={palco}>
        <svg ref={svg} className="olab-svg" viewBox={`0 0 ${m.W} ${m.H.toFixed(0)}`} width={m.W} height={Math.round(m.H)} role="img" aria-label={cena.descricao}>
          <Grade v={cena.vista} m={m} />
          <Pecas cena={cena} m={m} arrastar={exp.arraste ? arrastar : undefined} fluxo={!reduzido} />
        </svg>
        <div className="olab-barra">
          <p className="olab-dica" aria-hidden="true">{exp.arraste ? 'Arraste a ponta do objeto' : ''}</p>
          <div className="olab-acoes">
            {exp.varrer && (
              <button type="button" onClick={() => setAnimando(a => !a)} aria-pressed={animando}>
                {animando ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{animando ? 'Pausar' : 'Animar'}
              </button>
            )}
            <button type="button" onClick={restaurar}><RotateCcw aria-hidden="true" />Restaurar</button>
          </div>
        </div>
      </div>

      <div className="olab-painel">
        <h3>{exp.nome}</h3>
        {exp.escolhas?.map(esc => (
          <fieldset key={esc.id} className="olab-escolha">
            <legend>{esc.rotulo}</legend>
            <div>
              {esc.opcoes.map(op => (
                <button key={op.valor} type="button" aria-pressed={String(estado[esc.id]) === op.valor} onClick={() => mudar(esc.id, op.valor)}>{op.rotulo}</button>
              ))}
            </div>
          </fieldset>
        ))}
        {exp.deslizadores.map(d => {
          const v = Number(estado[d.id]);
          const texto = d.formato ? d.formato(v) : `${fmt(v, d.passo < 0.1 ? 2 : 1)}${d.unidade ? ` ${d.unidade}` : ''}`;
          const id = `${uid}-${d.id}`;
          return (
            <div key={d.id} className="olab-desl">
              <label htmlFor={id}>{d.rotulo}{d.simbolo && <i> {d.simbolo}</i>}</label>
              <output htmlFor={id}>{texto}</output>
              <input id={id} type="range" min={d.min} max={d.max} step={d.passo} value={v} aria-valuetext={texto}
                onChange={e => mudar(d.id, Number(e.target.value))} />
            </div>
          );
        })}
        {cena.legenda && (
          <ul className="olab-legenda" aria-label="Raios notáveis">
            {cena.legenda.map(l => <li key={l.tinta}><span className={`olab-amostra olab-amostra--${l.tinta}`} aria-hidden="true" />{l.texto}</li>)}
          </ul>
        )}
        <dl className="olab-leituras" aria-live="polite">
          {cena.leituras.map(l => (
            <div key={l.rotulo} className={l.destaque ? 'is-destaque' : undefined}><dt>{l.rotulo}</dt><dd>{l.valor}</dd></div>
          ))}
        </dl>
        {cena.equacao && <p className="olab-equacao">{cena.equacao}</p>}
      </div>

      <div className="olab-como">
        <h3>Como funciona</h3>
        <p>{exp.comoFunciona}</p>
        <p className="olab-experimente"><strong>Experimente:</strong> {exp.experimente}</p>
      </div>
    </section>
    </div>
  );
}
