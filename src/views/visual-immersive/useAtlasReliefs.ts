import { useEffect, useRef } from 'react';
import { createReliefRenderer, type AtlasRelief } from './atlasReliefRenderer';
import { NO_WARP, type ReliefWarp } from './atlasRelief';
import { ATLAS_CUTS, pieceUrl } from './atlasPieces';

/** O mapa de profundidade mora ao lado da ilustração: `x.webp` → `x-depth.webp`. */
export function depthMapFor(art: string) {
  return art.replace(/\.webp$/, '-depth.webp');
}

/**
 * Carrega o relevo de cada ilustração da cena num contexto WebGL só. O mapa
 * chega depois da pintura: até lá, e em navegador sem WebGL, a ilustração
 * aparece como lâmina em perspectiva, com os mesmos rótulos. A chave do mapa
 * devolvido é o endereço da ilustração.
 */
export function useAtlasReliefs(arts: readonly string[], warp: ReliefWarp = NO_WARP) {
  const reliefs = useRef(new Map<string, AtlasRelief>());
  const key = [...new Set(arts)].join('|');
  useEffect(() => {
    const renderer = createReliefRenderer();
    if (!renderer) return;
    const controller = new AbortController();
    const loaded = new Map<string, AtlasRelief>();
    reliefs.current = loaded;
    for (const art of key.split('|').filter(Boolean)) {
      // Ilustração com peças móveis: o relevo do fundo vem sem elas.
      const plate = ATLAS_CUTS[art] ? pieceUrl(art, 'plate-depth') : undefined;
      void renderer.load(depthMapFor(art), warp, controller.signal, plate)
        .then(relief => { loaded.set(art, relief); }, () => undefined);
    }
    return () => {
      controller.abort();
      renderer.dispose();
      reliefs.current = new Map();
    };
  }, [key, warp]);
  return reliefs;
}
