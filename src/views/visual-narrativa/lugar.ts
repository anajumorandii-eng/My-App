import { createContext, useLayoutEffect } from 'react';

/**
 * A tela inteira como lugar do capítulo.
 *
 * A Ana Júlia recusou a cena em cartão: "não quero que seja um bloco na tela,
 * quero que tudo faça parte". Com este contexto, a cena sai do cartão e vira o
 * fundo da janela, e o topo, o menu, a barra e os textos leem a cor do ato em
 * `--lugar-veu` e `--lugar-luz`. Sem ele (teste, componente solto), a cena
 * continua no próprio quadro.
 */
export interface Lugar {
  /** A cena está em primeiro plano. Em Testar, Reconstruir e Esquema ela segue atrás, desfocada e sem texto. */
  ativo: boolean;
  aoLer: () => void;
}
export const LugarContext = createContext<Lugar | null>(null);

/** Cor de partida, enquanto a cena carrega: a tela não pode abrir creme e escurecer depois. */
const PARTIDA = { veu: '#14110f', luz: '#efe2c9' };

/** A cor da matéria para texto. Sobre céu claro o tom cheio dava 2,6:1; o do mergulho já nasce claro o bastante. */
export const letraDaLuz = (luz: string) => '#' + [[1, 255], [3, 250], [5, 240]].map(([n, branco]) => Math.round(parseInt(luz.slice(n, n + 2), 16) * .34 + branco * .66).toString(16).padStart(2, '0')).join('');

export function pintarLugar({ veu, luz, letra = luz }: { veu: string; luz: string; letra?: string }) {
  const estilo = document.documentElement.style;
  estilo.setProperty('--lugar-veu', veu); estilo.setProperty('--lugar-luz', luz); estilo.setProperty('--lugar-letra', letra);
  document.getElementById('theme-color-meta')?.setAttribute('content', veu);
}

/** Veste o app com o lugar enquanto o capítulo estiver aberto e devolve tudo ao sair. */
export function useVestirLugar(id: string | null) {
  // De layout, para vir antes do efeito da cena: com o capítulo já baixado, a cor de partida cobria a do ato.
  useLayoutEffect(() => {
    if (!id) return;
    const raiz = document.documentElement, meta = document.getElementById('theme-color-meta'), antes = meta?.getAttribute('content');
    raiz.dataset.lugar = ''; pintarLugar(PARTIDA);
    return () => {
      delete raiz.dataset.lugar; delete raiz.dataset.lugarFundo; delete raiz.dataset.lugarDentro;
      raiz.style.removeProperty('--lugar-veu'); raiz.style.removeProperty('--lugar-luz'); raiz.style.removeProperty('--lugar-letra');
      if (antes) meta?.setAttribute('content', antes);
    };
  }, [id]);
}

/** O pedaço da tela onde a cena pode escrever: no cartão, ela toda; na página inteira, o que sobra do menu e do topo. */
export function quadroLivre(tela: HTMLElement, area?: HTMLElement) {
  const t = tela.getBoundingClientRect(), a = area?.getBoundingClientRect() ?? t;
  return { esq: a.left - t.left, dir: a.right - t.left, topo: a.top - t.top, base: a.bottom - t.top, telaEsq: t.left, telaTopo: t.top };
}
/** Desvio que leva o assunto ao centro do pedaço livre. A rolagem não conta: a cena não anda com a página. */
export function desvioDoQuadro(tela: HTMLElement, area?: HTMLElement) {
  if (!area || !area.clientWidth) return { x: 0, y: 0, largura: tela.clientWidth, altura: tela.clientHeight };
  const q = quadroLivre(tela, area), rolou = window.scrollY;
  return { x: tela.clientWidth / 2 - (q.esq + q.dir) / 2, y: tela.clientHeight / 2 - (q.topo + q.base) / 2 - rolou, largura: area.clientWidth, altura: area.clientHeight };
}
