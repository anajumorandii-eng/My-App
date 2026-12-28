"""Leva os renders do Blender para o atlas: `<arte>.webp` e `<arte>-depth.webp`.

A profundidade vem da própria escultura (distância à câmera), e não de um
modelo que a estima da pintura. O formato é o de `public/visual-assets/RELEVO.md`.

Uso: python3 scripts/blender/publicar.py <pasta-dos-renders> <pasta-do-atlas> nome [...]
"""
import itertools
import json
import re
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

LADO, PISO = 512, .2
MANIFESTO = Path(__file__).resolve().parents[2] / 'src/views/visual-immersive/atlasPieces.data.json'


def publica(origem, destino, nome):
    arte = Image.open(f'{origem}/{nome}.png').convert('RGBA')
    arte.save(f'{destino}/{nome}.webp', quality=86, alpha_quality=90, method=6)
    faixa = relevo(f'{origem}/{nome}-z.png', f'{destino}/{nome}-depth.webp', arte.size)
    if Path(f'{origem}/{nome}').is_dir():
        pecas(origem, destino, nome, arte.size, faixa)


def sobrepoe(fundo, peca):
    alfa = peca[..., 3:]
    return fundo * (1 - alfa) + peca[..., :3] * alfa


def encaixa(arte, fundo, soltas, profundidade, profundidade_fundo):
    """
    Ordem e recorte que devolvem a cena inteira. Cada peça é renderizada sozinha,
    então a de trás cobriria a da frente (o mesoderma sobre o endoderma da
    gástrula) e a ervilha cobriria a borda da vagem. A cena inteira diz quem
    está na frente: vence a ordem de menor diferença, e some da peça o que lá
    aparece coberto.
    """
    def dados(imagem, tamanho=None):
        return np.asarray(imagem.resize(tamanho, Image.LANCZOS) if tamanho else imagem).astype(np.float32) / 255

    def distancia(caminho):
        bruto = cv2.imread(str(caminho), cv2.IMREAD_UNCHANGED).astype(np.float32) / 65535
        return bruto[..., 0], bruto[..., 3]

    z, alfa = distancia(profundidade)
    z_fundo, alfa_fundo = distancia(profundidade_fundo)

    pequeno = (240, round(240 * arte.height / arte.width))
    cinza = np.full((pequeno[1], pequeno[0], 3), .5, np.float32)
    alvo, base = sobrepoe(cinza, dados(arte, pequeno)), sobrepoe(cinza, dados(fundo, pequeno))
    minis = {n: dados(i, pequeno) for n, i in soltas.items()}

    def erro(ordem):
        cena = base
        for n in ordem:
            cena = sobrepoe(cena, minis[n])
        return float((np.abs(cena - alvo).max(-1) > .18).mean())

    ordem = list(soltas)
    if len(ordem) <= 7:
        melhor = min(itertools.permutations(ordem), key=erro)
        if erro(melhor) < erro(ordem) - .0005:
            ordem = list(melhor)

    # Onde a cena inteira tem a mesma distância do fundo sem peças, é o fundo que
    # aparece. Comparar cores ali não serve: a sombra morderia a própria peça.
    na_frente = (alfa > .98) & (alfa_fundo > .98) & (np.abs(z - z_fundo) < .0015)
    disco = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    na_frente = cv2.morphologyEx(cv2.morphologyEx(na_frente.astype(np.uint8), cv2.MORPH_OPEN, disco), cv2.MORPH_CLOSE, disco)
    fica = 1 - cv2.GaussianBlur(na_frente.astype(np.float32), (0, 0), .8)
    prontas = {}
    for n in ordem:
        peca = np.asarray(soltas[n]).copy()
        peca[..., 3] = (peca[..., 3] * fica).round().astype(np.uint8)
        prontas[n] = Image.fromarray(peca, 'RGBA')
    return prontas


def pecas(origem, destino, nome, tamanho, faixa):
    """Fundo e peças soltas, já renderizados em separado, e a caixa de cada uma no manifesto."""
    pasta = Path(destino) / 'pieces' / nome
    pasta.mkdir(parents=True, exist_ok=True)
    Image.open(f'{origem}/{nome}/plate.png').convert('RGBA').save(pasta / 'plate.webp', quality=88, alpha_quality=95, method=6)
    relevo(f'{origem}/{nome}/plate-z.png', pasta / 'plate-depth.webp', tamanho, faixa)
    largura, altura = tamanho
    caixas = {}
    soltas = {a.stem: Image.open(a).convert('RGBA') for a in sorted(Path(f'{origem}/{nome}').glob('*.png')) if not a.stem.startswith('plate')}
    soltas = encaixa(Image.open(f'{origem}/{nome}.png').convert('RGBA'), Image.open(f'{origem}/{nome}/plate.png').convert('RGBA'), soltas, f'{origem}/{nome}-z.png', f'{origem}/{nome}/plate-z.png')
    for peca, imagem in soltas.items():
        x0, y0, x1, y1 = imagem.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
        imagem.crop((x0, y0, x1, y1)).save(pasta / f'{peca}.webp', quality=90, alpha_quality=100, method=6)
        caixas[peca] = [round(v, 5) for v in (x0 / largura, y0 / altura, (x1 - x0) / largura, (y1 - y0) / altura)]
    dados = json.loads(MANIFESTO.read_text())
    base = '/' + str(Path(destino).resolve().relative_to(MANIFESTO.parents[3] / 'public'))
    dados[f'{base}/{nome}.webp'] = {'plate': f'{base}/pieces/{nome}/plate.webp', 'pieces': caixas}
    texto = json.dumps(dict(sorted(dados.items())), indent=2, ensure_ascii=False)
    texto = re.sub(r'\[\s*([^\[\]{}]*?)\s*\]', lambda c: '[' + re.sub(r'\s+', ' ', c[1]) + ']', texto)
    MANIFESTO.write_text(texto + '\n')


def relevo(entrada, saida, tamanho_arte, faixa=None):
    """Distância à câmera no formato do atlas. `faixa` mantém o fundo na mesma escala da cena inteira."""
    bruto = cv2.imread(str(entrada), cv2.IMREAD_UNCHANGED).astype(np.float32)
    z, alfa = bruto[..., 0] / 65535, bruto[..., 3] / 65535
    escala = LADO / max(tamanho_arte)
    tamanho = (round(tamanho_arte[0] * escala), round(tamanho_arte[1] * escala))
    dentro = alfa > .98
    _, (iy, ix) = ndimage.distance_transform_edt(~dentro, return_indices=True)
    z = cv2.resize(z[iy, ix], tamanho, interpolation=cv2.INTER_AREA)
    dentro = cv2.resize(dentro.astype(np.float32), tamanho, interpolation=cv2.INTER_AREA) > .5
    lo, hi = faixa or np.percentile(z[dentro], [1, 99])
    z = PISO + (1 - PISO) * np.clip((z - lo) / max(hi - lo, 1e-6), 0, 1)
    # Degrau abrupto entre a peça da frente e o fundo estica a pintura no giro:
    # a mediana tira o grão e o borrão curto transforma o degrau em rampa.
    z = cv2.GaussianBlur(cv2.medianBlur(z.astype(np.float32), 5), (0, 0), 2.2)
    d = np.round(np.clip(z, 0, 1) * 65535).astype(np.uint16)
    rgb = np.dstack([d >> 8, d & 255, np.zeros_like(d)]).astype(np.uint8)
    Image.fromarray(rgb, 'RGB').save(saida, lossless=True, quality=100, method=6)
    return lo, hi


if __name__ == '__main__':
    for nome in sys.argv[3:]:
        publica(sys.argv[1], sys.argv[2], nome)
        print(nome)
