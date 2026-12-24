"""Junta as fotos das plantas em duas folhas de 2048 e imprime a tabela de celas."""
import json, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
PASTA = Path(sys.argv[1]); SAIDA = Path(__file__).resolve().parents[2] / 'public/visual-assets/narrativas'; L = 2048
# nome no app: (foto, altura maxima na folha, luminancia media desejada)
CELAS = {
    'copada': ('island_tree_01', 620, 92), 'oliveira': ('island_tree_02', 560, 96), 'larga': ('jacaranda_tree', 560, 84), 'esguia': ('tree_small_02', 620, 84),
    'abeto1': ('fir_sapling_medium_a', 600, 70), 'abeto2': ('fir_sapling_medium_b', 600, 70), 'abeto3': ('fir_sapling_medium_c', 560, 70),
    'arbusto1': ('searsia_lucida_a', 330, 92), 'arbusto2': ('searsia_lucida_c', 330, 92), 'arbusto3': ('searsia_lucida_e', 330, 96),
    'samambaia1': ('fern_02_b', 190, 86), 'samambaia2': ('fern_02_c', 190, 86), 'folhao1': ('anthurium_botany_01_b', 230, 70), 'folhao2': ('anthurium_botany_01_a', 230, 70),
    'capim1': ('grass_medium_01_large_a', 180, 100), 'capim2': ('grass_medium_01_large_b', 200, 100), 'capim3': ('grass_medium_01_large_c', 180, 100), 'capim4': ('grass_medium_01_mid_a', 260, 100), 'capim5': ('grass_medium_01_mid_b', 260, 100), 'capim6': ('grass_medium_02_d', 260, 118), 'capim7': ('grass_medium_02_e', 300, 118),
}
cor, rel = np.zeros((L, L, 4), np.uint8), np.zeros((L, L, 3), np.uint8); rel[:] = (128, 128, 255)
itens = []
for nome, (foto, alto, alvo) in CELAS.items():
    a, b = (np.array(Image.open(PASTA / f'{foto}.{q}.png').convert('RGBA')) for q in ('cor', 'relevo'))
    k = alto / a.shape[0]
    if a.shape[1] * k > 640: k = 640 / a.shape[1]
    t = (max(1, round(a.shape[1] * k)), max(1, round(a.shape[0] * k)))
    def menor(x):  # reduz com alfa pre-multiplicado: sem isso a borda da folha escurece
        f = x.astype(np.float32); f[..., :3] *= f[..., 3:] / 255; f = cv2.resize(f, t, interpolation=cv2.INTER_AREA); f[..., :3] /= np.maximum(f[..., 3:] / 255, 1e-3); return np.clip(f, 0, 255)
    a, b = menor(a), menor(b); m = a[..., 3] > 128
    a[..., :3] = np.clip(a[..., :3] * alvo / max(1, a[..., :3][m].mean()), 0, 255)
    # Alastra a cor para fora do recorte, para a versao reduzida nao puxar preto.
    for x in (a, b):
        fora = (x[..., 3] < 100).astype(np.uint8); _, rot = cv2.distanceTransformWithLabels(fora, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
        ys, xs = np.where(fora == 0); tab = np.zeros((rot.max() + 1, 3), np.float32); tab[rot[ys, xs]] = x[ys, xs, :3]; x[..., :3] = np.where(fora[..., None] > 0, tab[rot], x[..., :3])
    itens.append((nome, a.astype(np.uint8), b[..., :3].astype(np.uint8), json.load(open(PASTA / f'{foto}.json'))))
x = y = linha = 0; tabela = {}; F = 8
for nome, a, b, d in sorted(itens, key=lambda i: -i[1].shape[0]):
    h, w = a.shape[:2]
    if x + w + F > L: x, y, linha = 0, y + linha + F, 0
    assert y + h <= L, 'folha cheia'
    cor[y:y + h, x:x + w] = a; rel[y:y + h, x:x + w] = b; tabela[nome] = [x, y, w, h]; x += w + F; linha = max(linha, h)
Image.fromarray(cor).save(SAIDA / 'mata.webp', quality=78, method=6, exact=True, alpha_quality=80); Image.fromarray(rel).save(SAIDA / 'mata-relevo.webp', quality=72, method=6)
print('usado', y + linha, 'de', L); print(json.dumps(tabela).replace('"', ''))
for f in ('mata', 'mata-relevo'): print(f, (SAIDA / f'{f}.webp').stat().st_size // 1024, 'KB')
