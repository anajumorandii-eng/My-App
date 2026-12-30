import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown, ChevronsUp, Ellipsis, Maximize2, Moon, Pause, Play, RotateCcw, RotateCw, Sun, Volume2, VolumeX, Waypoints, Waves, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLiveReducedMotion } from '../../hooks/useLiveReducedMotion';
import { criarPalco, type Palco } from './palco';
import { criarAmbiente, sonsDoAto, type Ambiente } from './som';
import { letraDaLuz, LugarContext, pintarLugar } from './lugar';
import { ACENTO, VEU, variaveis, type TemaDaNarrativa } from './tinta';
import type { Ato, Narrativa, SomDoAto } from './tipos';
import type { AtoVivo, Mergulho } from '../visual-mergulho/tipos';
import { creditosDe } from '../visual-mergulho/orgaos';
import { TONS } from '../visual-mergulho/tom';
import './Narrativa.css';

const temaDoApp = (): TemaDaNarrativa => document.documentElement.classList.contains('dark') ? 'noite' : 'caderno';
const temSom = () => typeof window !== 'undefined' && typeof AudioContext !== 'undefined';
const temVoz = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
/** Tempo de leitura silenciosa: cerca de 180 palavras por minuto, com folga para olhar a cena. */
export const tempoDeLeitura = (texto: string) => Math.max(9000, texto.length * 62 + 2500);
const frases = (texto: string) => texto.match(/[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g) ?? [texto];

/**
 * A história do capítulo, contada em atos.
 *
 * A Ana Júlia pediu que a imersão de Humanas contasse a história, e não só
 * mostrasse objetos. Por isso o controle principal é "Contar a história": os
 * atos seguem sozinhos, com a narração em voz ou no tempo da leitura. Quem
 * prefere conduzir usa a linha do tempo ou o gancho de cada ato.
 */
/** A licença dos modelos exige o crédito visível onde eles aparecem. */
const CREDITOS = [
  ['Human Models Set', 'lzyassoul', '7311fcfdc03e4234900eeced42a1e669'], ['Realistic Human Body', 'fahad_khan', '764ea777dc9a4067a06d8355280f17e4'],
  ['Head_man_basemesh', 'mono', '0aa8cccf08624039b72a50ff7e2490b6'], ['Head_Woman_basemesh', 'mono', 'f62bfd9c3ad047e08cd932fef6c40dc6'], ['Free_basemesh_head_man', 'mono', '7a8eb467c52d4796919af35b0cc2cef8'],
  ['Low Poly Horse', 'chi3dmodel', '527c570af430404ba8458d473db8cc20'], ['Bull', 'stealth86', 'd0f2ff31252a4c9cb084b1ac3a2e4d8b'], ['Camel', 'local.yany', '4431e22e592c4cf1a126c11c3771a811'],
  ['Sheep', 'Odin Branigan', '6d103dd6847b4b0baf0807294b186054'], ['Caravel Ship', 'Ginny Sutton', 'c9819a0e8a57429f888b74978219fb7a'],
  ['jaguar', 'Ear.Rodriguez', '91c61c329d2a4668816f81f08dfcd492'], ['capybara', 'Ear.Rodriguez', '95f171f43a9149438988de80c30eaf35'], ['Fox', 'Alexei Ostapenko', '4e37c303f8a241aaa2511bd9f3019273'],
  ['Rabbit Rigged', 'FourthGreen', 'e7213589744d436b9d96e2dbb31198a5'], ['heron volando gaviota', 'Anginio.Torres.Rodriguez', 'a00a11504d694db59202fe7f981e2d61'],
  ['Cane Toad', 'RISD Nature Lab', '12fa30dcf033449e9ded127ab03903f6'], ['Green Peach Aphid', 'CMoth', '7965851eaaab44af9db80d1713859d54'],
] as const;

type Historia = Narrativa | Mergulho;
type FabricaDePalco = (raiz: HTMLElement, historia: never, rotulos: HTMLElement, inicial: { tema: TemaDaNarrativa; parado: boolean; pausado: boolean; ato: number; area?: HTMLElement }) => Palco;
/** O mergulho tem líquido em volta, e não céu e chão: a cor do véu e o som saem do tom do lugar. */
const vivo = (a: Ato | AtoVivo): a is AtoVivo => 'tom' in a;
const veuDo = (a: Ato | AtoVivo) => vivo(a) ? TONS[a.tom].veu : VEU[a.luz];
/** Quanto da primeira tela precisa rolar até a cena virar fundo de leitura. */
const ATE_O_FUNDO = .55;
const sons = (a: Ato | AtoVivo): readonly SomDoAto[] => vivo(a) ? a.tom === 'sangue' ? ['dentro', 'pulso'] : ['dentro'] : sonsDoAto(a);

export function NarrativaImmersion({ narrativa, palcoDe = criarPalco as FabricaDePalco }: { narrativa: Historia; /** Quem monta o mundo em volta da câmera. */ palcoDe?: FabricaDePalco }) {
  const { atos } = narrativa, creditos: readonly (readonly [string, string, string])[] = vivo(atos[0]) ? creditosDe((narrativa as Mergulho).orgaos ?? []) : CREDITOS;
  const [i, setI] = useState(0);
  const [contando, setContando] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [voz, setVoz] = useState(true);
  const [som, setSom] = useState(true);
  /** O navegador só libera áudio depois de um toque; antes disso nada soa. */
  const [tocou, setTocou] = useState(false);
  const [detalhe, setDetalhe] = useState<number | null>(null);
  const [perto, setPerto] = useState(false);
  const [semCena, setSemCena] = useState(false);
  /** Tela inteira: só a cena, com a narração como legenda. */
  const [dentro, setDentro] = useState(false);
  /** Texto recolhido deixa a cena livre. */
  // No celular o texto inteiro cobria a cena: ele começa em três linhas, e a seta abre o resto.
  const [celular] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(max-width: 620px)').matches);
  const [aberto, setAberto] = useState(!celular);
  const [menu, setMenu] = useState(false);
  const [trilha, setTrilha] = useState(false);
  const [escolhido, setEscolhido] = useState<TemaDaNarrativa | null>(null);
  const [doApp, setDoApp] = useState(temaDoApp);
  /** O que a estudante previu ao sair do ato anterior. Vale só nesta visita: a cena não é avaliação. */
  const [previu, setPreviu] = useState<{ certo: boolean; porque: string } | null>(null);
  const parado = useLiveReducedMotion();
  /** Com o lugar, a cena sai do quadro e vira o fundo da janela; ver `lugar.ts`. */
  const lugar = useContext(LugarContext), aFrente = !lugar || lugar.ativo;
  /** A estudante desceu para a leitura ou está respondendo: a cena para, desfoca e fica atrás do texto. */
  const [fundo, setFundo] = useState(false);
  const tema = escolhido ?? doApp, ato = atos[i], ultimo = i === atos.length - 1, previsao = vivo(ato) && !ultimo ? ato.previsao : undefined;
  const secao = useRef<HTMLElement>(null), botaoDaCena = useRef<HTMLButtonElement>(null), raiz = useRef<HTMLDivElement>(null), area = useRef<HTMLDivElement>(null), camada = useRef<HTMLDivElement>(null), rotulos = useRef<HTMLDivElement>(null), palco = useRef<Palco | null>(null);
  const audio = useRef<{ ctx: AudioContext; ambiente: Ambiente } | null>(null);

  useEffect(() => { const o = new MutationObserver(() => setDoApp(temaDoApp())); o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); return () => o.disconnect(); }, []);
  useEffect(() => {
    if (!raiz.current || !rotulos.current) return;
    // Sem WebGL a história continua inteira no texto e na linha do tempo.
    try { palco.current = palcoDe(raiz.current, narrativa as never, rotulos.current, { tema: temaDoApp(), parado, pausado: false, ato: 0, area: lugar ? area.current ?? undefined : undefined }); }
    catch (erro) { console.warn('Cena 3D indisponível', erro); setSemCena(true); }
    return () => { palco.current?.destruir(); palco.current = null; };
    // O palco nasce uma vez por capítulo; tema, pausa e ato chegam pelos efeitos abaixo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrativa]);
  // Atrás do texto, cena em movimento distrai e gasta bateria; contando a história, ela continua.
  const congelada = !!lugar && fundo && !contando;
  useEffect(() => { palco.current?.configurar({ tema, parado, pausado: pausado || congelada, passeio: contando }); }, [tema, parado, pausado, congelada, contando]);

  const cor = veuDo(ato), luz = vivo(ato) ? TONS[ato.tom].borda : ACENTO[narrativa.materia].noite, letra = vivo(ato) ? luz : letraDaLuz(luz), comLugar = !!lugar;
  useEffect(() => { if (comLugar) pintarLugar({ veu: cor, luz, letra }); }, [comLugar, cor, luz, letra]);
  useEffect(() => {
    if (!comLugar) return;
    let pedido = 0;
    const medir = () => {
      pedido = 0; const v = aFrente ? Math.min(1, window.scrollY / Math.max(1, window.innerHeight * ATE_O_FUNDO)) : 1;
      camada.current?.style.setProperty('--fundura', v.toFixed(3)); secao.current?.style.setProperty('--fundura', v.toFixed(3));
      setFundo(v > .92); document.documentElement.toggleAttribute('data-lugar-fundo', window.scrollY > 12);
    };
    const rolou = () => { if (!pedido) pedido = requestAnimationFrame(medir); };
    medir(); window.addEventListener('scroll', rolou, { passive: true }); window.addEventListener('resize', rolou);
    return () => { cancelAnimationFrame(pedido); window.removeEventListener('scroll', rolou); window.removeEventListener('resize', rolou); };
  }, [comLugar, aFrente]);

  useEffect(() => {
    if (!tocou || !som || pausado || !aFrente || !temSom()) { audio.current?.ambiente.parar(); return; }
    if (!audio.current) { const ctx = new AudioContext(); audio.current = { ctx, ambiente: criarAmbiente(ctx) }; }
    void audio.current.ctx.resume(); audio.current.ambiente.tocar(sons(ato));
  }, [tocou, som, pausado, aFrente, ato]);
  useEffect(() => { audio.current?.ambiente.baixar(contando && voz); }, [contando, voz, ato, som, pausado]);
  useEffect(() => () => { audio.current?.ambiente.parar(); void audio.current?.ctx.close(); audio.current = null; }, []);

  const entrar = () => { setDentro(true); setTocou(true); if (lugar) window.scrollTo({ top: 0 }); void (lugar ? document.documentElement : secao.current)?.requestFullscreen?.().catch(() => undefined); };
  const sair = useCallback(() => { setDentro(false); if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined); botaoDaCena.current?.focus({ preventScroll: true }); }, []);
  // A tela cheia é da página, e sobrevive à troca de tela: quem sai pela busca ficava preso nela, sem este botão.
  const aberta = useRef(false); useEffect(() => { aberta.current = dentro; }, [dentro]);
  useEffect(() => () => { if (aberta.current && document.fullscreenElement) void document.exitFullscreen().catch(() => undefined); }, []);
  // Na página inteira, entrar é tirar o app da frente: a cena já está em todo o fundo.
  useEffect(() => { if (comLugar) document.documentElement.toggleAttribute('data-lugar-dentro', dentro); }, [comLugar, dentro]);
  useEffect(() => {
    if (!dentro) return;
    // O iPhone não abre tela cheia para uma página: ali a cena cobre a janela, e Esc e a rolagem precisam ser tratados aqui.
    const tecla = (e: KeyboardEvent) => { if (e.key !== 'Escape') return; if (menu) setMenu(false); else sair(); }, mudou = () => { if (!document.fullscreenElement) setDentro(false); }, antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden'; window.addEventListener('keydown', tecla); document.addEventListener('fullscreenchange', mudou);
    return () => { document.documentElement.style.overflow = antes; window.removeEventListener('keydown', tecla); document.removeEventListener('fullscreenchange', mudou); };
  }, [dentro, sair, menu]);

  const ir = useCallback((n: number) => { setI(n); setPerto(false); setDetalhe(null); setPreviu(null); palco.current?.irPara(n); }, []);
  const parar = useCallback(() => { setContando(false); if (temVoz()) window.speechSynthesis.cancel(); }, []);
  const escolher = (n: number) => { setPausado(false); setTocou(true); ir(n); };
  const olhar = (n: number | null) => { if (contando) parar(); setTocou(true); setDetalhe(n); setPerto(false); palco.current?.focar(n); };

  useEffect(() => { if (!aFrente) { parar(); sair(); } }, [aFrente, parar, sair]);

  useEffect(() => {
    if (!contando) return;
    let vivo = true; const relogios: number[] = [];
    const seguir = () => { if (!vivo) return; vivo = false; if (i < atos.length - 1) ir(i + 1); else setContando(false); };
    const depois = (ms: number) => relogios.push(window.setTimeout(seguir, ms));
    if (voz && temVoz()) {
      const fala = new SpeechSynthesisUtterance(`${ato.titulo.join(' ')}. ${ato.texto}${ultimo ? ` ${narrativa.fecho}` : ''}`);
      fala.lang = 'pt-BR'; fala.rate = .98;
      const br = window.speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').toLowerCase() === 'pt-br'); if (br) fala.voice = br;
      fala.onend = () => { if (vivo) depois(1100); };
      // Aparelho sem voz instalada dispara erro na hora: segue no tempo da leitura.
      fala.onerror = () => { if (vivo) depois(tempoDeLeitura(ato.texto)); };
      relogios.push(window.setTimeout(() => { if (vivo) window.speechSynthesis.speak(fala); }, i ? 1500 : 500));
      // Há navegador que nunca avisa o fim da fala; sem este limite a história parava ali.
      depois(tempoDeLeitura(ato.texto) * 2 + 6000);
    } else depois(tempoDeLeitura(ato.texto));
    return () => { vivo = false; relogios.forEach(r => window.clearTimeout(r)); if (temVoz()) window.speechSynthesis.cancel(); };
  }, [contando, i, voz, ato, atos.length, ir, narrativa.fecho, ultimo]);

  const alternar = () => {
    if (contando) { parar(); setPausado(true); return; }
    setPausado(false); setTocou(true); if (ultimo) ir(0); else if (detalhe !== null) olhar(null); setContando(true);
  };

  const estilo = { ...variaveis(narrativa.materia, lugar ? 'noite' : tema), '--nv-veu': cor, ...(lugar && { '--nv-acento': luz, '--nv-letra': letra, '--nv-sobre': `color-mix(in srgb, ${cor} 45%, #050403)` }) } as React.CSSProperties;
  const curta = celular && !aberto && !contando && !semCena;
  return <section ref={secao} className="nv" data-lugar={comLugar || undefined} hidden={!aFrente} data-mergulho={vivo(ato) || undefined} data-dentro={dentro || undefined} data-trilha={trilha || undefined} data-tema={tema} data-narrativa={narrativa.id} aria-label={`História em cena: ${narrativa.nome}`} style={estilo}>
    {lugar && createPortal(<div className="nv-camada" ref={camada} aria-hidden="true" data-mergulho={vivo(ato) || undefined} data-congelada={congelada || undefined} data-limpa={(!aberto && !celular) || undefined} style={estilo}><div className="nv-tela" ref={raiz} /><div className="nv-bruma" /><div className="nv-leito" /></div>, document.querySelector('.ni-production-app') ?? document.body)}
    <div className="nv-palco" ref={lugar ? area : raiz} role="group" aria-label={`Cenário: ${ato.onde}, ${ato.quando}`} data-sem-cena={semCena || undefined}>
      <div className="nv-rotulos" ref={rotulos} role="group" aria-label="Detalhes da cena">
        {!semCena && (ato.rotulos ?? []).map((r, n) => <button type="button" className="nv-rotulo" key={`${i}-${n}`} aria-pressed={detalhe === n} onClick={() => olhar(detalhe === n ? null : n)}><ChevronsUp aria-hidden="true" />{r.t}</button>)}
      </div>
      <div className="nv-fala" data-nv-obstaculo="" data-fechada={(!aberto && !celular) || undefined} data-curta={curta || undefined}>
        <div className="nv-cabeca">
          <p className="nv-lugar"><strong>{ato.quando}</strong><span>{ato.onde}</span></p>
          <h2>{ato.titulo[0]} <em>{ato.titulo[1]}</em></h2>
          <button type="button" className="nv-recolher" aria-label={aberto ? 'Recolher o texto' : 'Abrir o texto'} aria-expanded={aberto} onClick={() => setAberto(!aberto)}><ChevronDown aria-hidden="true" /></button>
        </div>
        {(aberto || celular) && <div className="nv-texto" aria-live={contando && voz ? 'off' : 'polite'}>
          <p key={i} data-contando={(contando && !parado) || undefined}>{frases(ato.texto).map((f, n) => <span key={n} style={{ animationDelay: `${n * 1.5}s` }}>{f}</span>)}</p>
          {ultimo && <p className="nv-fecho"><strong>O que fica</strong>{narrativa.fecho}</p>}
          {!vivo(ato) && ato.chao === 'mapa' && !semCena && <p className="nv-nota">Fronteiras de hoje, para situar</p>}
        </div>}
      </div>
      {detalhe !== null && ato.rotulos?.[detalhe] && <aside className="nv-detalhe" data-nv-obstaculo="" aria-live="polite">
        <p><strong>{ato.rotulos[detalhe].t}</strong>{ato.rotulos[detalhe].nota}</p>
        <button type="button" aria-label="Voltar à cena inteira" onClick={() => olhar(null)}><X aria-hidden="true" /></button>
      </aside>}
      {semCena ? <p className="nv-aviso" role="status">Este aparelho não abriu a cena em 3D. A história continua completa no texto.</p>
        : <>
          {dentro && <button type="button" className="nv-atos" aria-label={trilha ? 'Esconder os atos' : 'Mostrar os atos'} aria-pressed={trilha} data-nv-obstaculo="" onClick={() => setTrilha(!trilha)}><Waypoints aria-hidden="true" /></button>}
          <div className="nv-camera" role="group" aria-label="Câmera" data-nv-obstaculo="">
            <button type="button" aria-label="Mais opções da cena" aria-expanded={menu} onClick={() => setMenu(!menu)}><Ellipsis aria-hidden="true" /></button>
            <button type="button" ref={botaoDaCena} className="nv-sair" aria-label={dentro ? 'Sair da tela inteira' : 'Entrar na cena em tela inteira'} onClick={() => dentro ? sair() : entrar()}>{dentro ? 'Sair' : 'Entrar'}{dentro ? <X aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}</button>
          </div>
          {menu && <div className="nv-menu" role="group" aria-label="Opções da cena" data-nv-obstaculo="">
            <button type="button" aria-label="Girar cenário para a esquerda" onClick={() => palco.current?.girar(-28)}><RotateCcw aria-hidden="true" />Girar à esquerda</button>
            <button type="button" aria-label="Girar cenário para a direita" onClick={() => palco.current?.girar(28)}><RotateCw aria-hidden="true" />Girar à direita</button>
            <button type="button" aria-label={perto ? 'Afastar câmera' : 'Aproximar câmera'} aria-pressed={perto} onClick={() => { palco.current?.aproximar(!perto); setPerto(!perto); }}>{perto ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}{perto ? 'Afastar' : 'Aproximar'}</button>
            <button type="button" aria-label={tema === 'noite' ? 'Ver cena clara' : 'Ver cena noturna'} onClick={() => setEscolhido(tema === 'noite' ? 'caderno' : 'noite')}>{tema === 'noite' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}{tema === 'noite' ? 'Cena clara' : 'Cena noturna'}</button>
            {!parado && !contando && <button type="button" aria-label={pausado ? 'Retomar movimento' : 'Pausar movimento'} aria-pressed={pausado} onClick={() => setPausado(!pausado)}>{pausado ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}{pausado ? 'Retomar movimento' : 'Pausar movimento'}</button>}
            {temVoz() && <button type="button" aria-pressed={voz} onClick={() => setVoz(!voz)}>{voz ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}{voz ? 'Com voz' : 'Sem voz'}</button>}
            {temSom() && <button type="button" aria-pressed={som} onClick={() => { setTocou(true); setSom(!som); }}><Waves aria-hidden="true" />{som ? 'Com ambiente' : 'Sem ambiente'}</button>}
          </div>}
        </>}
    </div>
    <nav className="nv-linha" aria-label="Linha do tempo da história"><ol>
      {atos.map((a, n) => <li key={a.trilho}><button type="button" aria-current={n === i ? 'step' : undefined} data-passado={n < i || undefined} onClick={() => escolher(n)}><i aria-hidden="true" /><small>{a.quando}</small><span>{a.trilho}</span></button></li>)}
    </ol></nav>
    <div className="nv-conto">
      {previu && <p className="nv-previu" role="status" data-certo={previu.certo || undefined}><strong>{previu.certo ? 'Você previu certo.' : 'Não foi isso.'}</strong> {previu.porque}</p>}
      {previsao && !contando && <div className="nv-previsao" role="group" aria-label="Antes de avançar, preveja"><p>{previsao.pergunta}</p>
        <div>{previsao.opcoes.map((o, n) => <button type="button" key={o} onClick={() => { escolher(i + 1); setPreviu({ certo: n === previsao.certa, porque: previsao.porque }); }}>{o}</button>)}</div></div>}
      <div className="nv-acoes">
        <button type="button" className="nv-contar" onClick={alternar}>{contando ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{contando ? 'Pausar a história' : ultimo ? 'Contar de novo' : i ? 'Contar daqui' : 'Contar a história'}</button>
        {lugar && <button type="button" className="nv-ler" aria-label="Continuar na leitura" onClick={lugar.aoLer}><span>Continuar na leitura</span><ArrowDown aria-hidden="true" /></button>}
        <span className="nv-passos">
          <button type="button" className="nv-voltar" disabled={!i} aria-label="Ato anterior" onClick={() => escolher(i - 1)}><ArrowLeft aria-hidden="true" /></button>
          {!ultimo && <button type="button" className="nv-gancho" onClick={() => escolher(i + 1)}><span>{ato.gancho}</span><ArrowRight aria-hidden="true" /></button>}
        </span>
      </div>
      {creditos.length > 0 && <details className="nv-creditos"><summary>Créditos dos modelos 3D</summary>
        <p>{creditos.map(([nome, autoria, id], n) => <span key={id}>{n ? '; ' : ''}<a href={`https://sketchfab.com/3d-models/${id}`} target="_blank" rel="noreferrer">{nome}</a>, de {autoria}</span>)}. Licença <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>; {vivo(ato) ? 'texturas, cores e luz foram adaptadas.' : 'todos foram adaptados e simplificados. Fotos de céu, materiais e folhagem: Poly Haven (CC0).'}</p>
      </details>}
    </div>
  </section>;
}
