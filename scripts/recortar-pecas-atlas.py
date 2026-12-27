#!/usr/bin/env python3
"""Recorta as peças móveis das ilustrações de atlas.

Cada ilustração listada em `scripts/pecas-atlas.json` vira:

- `<pasta>/pieces/<nome>/plate.webp`: a ilustração sem as peças. Onde a peça
  ficava sobre fundo transparente, o buraco fica transparente. Onde ficava
  sobre outra pintura (cromossomos dentro da célula), o buraco é preenchido
  por inpainting. Sem isso, a cópia parada continuaria visível embaixo da peça
  que se move.
- `<pasta>/pieces/<nome>/<peça>.webp`: cada peça recortada na própria caixa.
- `<pasta>/pieces/<nome>/plate-depth.webp`: o mapa de profundidade do fundo,
  no formato de `public/visual-assets/RELEVO.md`, sem o relevo das peças.
- `src/views/visual-immersive/atlasPieces.data.json`: a caixa de cada peça, em
  coordenadas 0..1 da ilustração, que a cena usa para encaixar o recorte.

Modos de máscara (campo `mask` de cada peça):

- `seed`: o componente opaco que contém o ponto `at`. Com `open`, uma abertura
  morfológica desse raio corta as linhas finas (fibras do fuso) antes de
  separar o componente, e o recorte é refeito por dentro do alfa original.
- `ink`: dentro do polígono `area`, o que tem cor fora da faixa quente do fundo
  creme e das fibras (`warm`, `sat`) ou é escuro (`val`), com a mesma abertura
  opcional `open` para descartar fibras. `extra` acrescenta círculos `[x, y, r]`
  para partes da peça que têm a cor do fundo, como o centrômero. Serve para peças
  pintadas sobre outra pintura, como os cromossomos dentro da célula.
- `polygon`: o alfa dentro do polígono `area`. Corte geométrico, para peças
  que continuam outra pintura (os ramos da forquilha do DNA).
- `hue`: dentro do polígono `area`, a cor na faixa de matiz `hue: [de, até]`
  (escala 0..180 do OpenCV; `de > até` dá a volta pelo vermelho), com `sat` e
  `val` mínimos, `satmax` (o líquen pálido, que o musgo saturado não é) e
  `valmax` (a pluma de esgoto, mais escura que o rio). Para peças de uma cor
  espalhadas pela pintura, como as gotículas de poluente na gordura ou os
  liquens na rocha.

Com `split`, cada mancha da máscara vira uma peça própria, `<nome>0`, `<nome>1`,
..., da esquerda para a direita; manchas menores que `min` (fração da
ilustração) ficam no fundo, e com `round` também as que não são redondas
(circularidade abaixo do valor).

Com `keep`, a peça é recortada mas continua no fundo: para peças que só crescem
a partir do próprio lugar (a gotícula que incha), que sempre cobrem a cópia
parada. Não há buraco a preencher, e preencher o buraco da gordura deixava
manchas lisas onde estavam as gotículas.

Com `inpaint` na ilustração, o buraco de cada peça é preenchido, salvo a peça
com `"inpaint": false`, que estava sobre o vazio. `fill` também vale numa peça,
só em volta dela. `fill: [r, g, b]` troca o
preenchimento pela vizinhança por uma cor (o húmus no lugar do tronco) e
`grain` escala o grão do preenchimento.

Duas correções servem a peças entrelaçadas, como os homólogos que se cruzam
no quiasma. `drop: {hue, sat, own, keep}` tira da peça a cor do outro homólogo (as
lascas da borda do braço vizinho), salvo dentro dos polígonos `keep`: a ponta
trocada no crossing-over é da outra cor e pertence a esta peça. O contorno
escuro vai para a cor mais próxima, e `own` é a saturação mínima da cor da
própria peça. `bridge: [{area,
shift}]` completa o trecho do braço que o outro cobria no desenho com o próprio
tubo deslocado de `shift` ao longo do eixo, só na peça: sem isso, o homólogo
que se afasta mostra o braço amputado onde o outro passava por cima. A ordem
das peças no JSON é a ordem de pintura; a de cima vem por último.

Requer numpy, pillow e opencv-python-headless. Uso:

    python3 scripts/recortar-pecas-atlas.py            # todas
    python3 scripts/recortar-pecas-atlas.py mendel     # só as que contêm o nome
"""
import json
import re
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / 'scripts' / 'pecas-atlas.json'
MANIFEST = ROOT / 'src' / 'views' / 'visual-immersive' / 'atlasPieces.data.json'


def disk(radius):
    size = 2 * radius + 1
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (size, size))


def polygon_mask(shape, area):
    h, w = shape
    mask = np.zeros(shape, np.uint8)
    points = np.array([[x * w, y * h] for x, y in area], np.int32)
    cv2.fillPoly(mask, [points], 1)
    return mask


def drop_hue(rgba, mask, rule):
    hsv = cv2.cvtColor(np.ascontiguousarray(rgba[..., :3]), cv2.COLOR_RGB2HSV)
    low, high = rule['hue']
    band = (hsv[..., 0] >= low) & (hsv[..., 0] <= high) if low <= high else (hsv[..., 0] >= low) | (hsv[..., 0] <= high)
    saturation = hsv[..., 1] / 255
    other = band & (saturation >= rule.get('sat', .2))
    # A cor da própria peça tem limiar próprio: o azul do homólogo paterno é
    # pálido (saturação perto de .16) e, com o limiar do vermelho, todo o
    # contorno dele ia para o outro lado.
    own = ~band & (saturation >= rule.get('own', rule.get('sat', .2)))
    colored = other | own
    # O contorno escuro entre os dois braços não tem cor: fica com a cor mais
    # próxima. Pelo matiz só, o contorno da lasca sobrava grudado na peça.
    near_other = cv2.distanceTransform((1 - other).astype(np.uint8), cv2.DIST_L2, 3)
    near_own = cv2.distanceTransform((1 - own).astype(np.uint8), cv2.DIST_L2, 3)
    drop = other | (~colored & (near_other < near_own))
    for area in rule.get('keep', []):
        drop &= polygon_mask(mask.shape, area) == 0
    mask = mask & (1 - drop.astype(np.uint8))
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, disk(1))
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    minimum = rule.get('min', .0005) * mask.size
    keep = np.zeros_like(mask)
    for label in range(1, count):
        if stats[label, cv2.CC_STAT_AREA] >= minimum:
            keep[labels == label] = 1
    return keep


def bridge(rgba, mask, spans):
    h, w = mask.shape
    out = rgba.copy()
    grown = mask.copy()
    for span in spans:
        dx, dy = round(span['shift'][0] * w), round(span['shift'][1] * h)
        shifted_rgba = np.roll(rgba, (dy, dx), axis=(0, 1))
        shifted_mask = np.roll(mask, (dy, dx), axis=(0, 1))
        area = polygon_mask(mask.shape, span['area'])
        # O tubo escondido fica entre as duas pontas visíveis do braço: o
        # envoltório delas. Sem esse limite, o braço deslocado, que é curvo,
        # transbordava para fora do contorno.
        ends = np.argwhere(mask & cv2.dilate(area, disk(12)))[:, ::-1].astype(np.int32)
        tube = np.zeros_like(mask)
        cv2.fillConvexPoly(tube, cv2.convexHull(ends), 1)
        target = (area == 1) & (tube == 1) & (grown == 0) & (shifted_mask == 1)
        out[target] = shifted_rgba[target]
        grown[target] = 1
    return out, grown


def seed_mask(alpha, piece):
    solid = (alpha > 40).astype(np.uint8)
    radius = piece.get('open', 0)
    work = cv2.morphologyEx(solid, cv2.MORPH_OPEN, disk(radius)) if radius else solid
    if 'area' in piece:
        work &= polygon_mask(alpha.shape, piece['area'])
    count, labels = cv2.connectedComponents(work, connectivity=8)
    h, w = alpha.shape
    x, y = int(piece['at'][0] * w), int(piece['at'][1] * h)
    label = labels[y, x]
    if label == 0:
        ys, xs = np.nonzero(labels)
        nearest = np.argmin((xs - x) ** 2 + (ys - y) ** 2)
        label = labels[ys[nearest], xs[nearest]]
    mask = (labels == label).astype(np.uint8)
    if radius:
        mask = cv2.dilate(mask, disk(radius + 1)) & solid
    return mask


def ink_mask(rgba, piece):
    hsv = cv2.cvtColor(np.ascontiguousarray(rgba[..., :3]), cv2.COLOR_RGB2HSV)
    hue = hsv[..., 0]
    sat = hsv[..., 1] / 255
    val = hsv[..., 2] / 255
    # O fundo dessas pinturas é creme e as fibras são castanhas: as duas ficam na
    # faixa quente de matiz. A peça é o que tem cor fora dela ou é escuro.
    warm_low, warm_high = piece.get('warm', [8, 30])
    colored = (sat > piece.get('sat', .1)) & ((hue < warm_low) | (hue > warm_high))
    ink = (colored | (val < piece.get('val', .62))) & (rgba[..., 3] > 40)
    ink = ink.astype(np.uint8) & polygon_mask(ink.shape, piece['area'])
    if piece.get('open'):
        ink = cv2.morphologyEx(ink, cv2.MORPH_OPEN, disk(piece['open']))
    ink = cv2.morphologyEx(ink, cv2.MORPH_CLOSE, disk(piece.get('close', 2)))
    count, labels, stats, _ = cv2.connectedComponentsWithStats(ink, connectivity=8)
    minimum = piece.get('min', .002) * ink.size
    keep = np.zeros_like(ink)
    for label in range(1, count):
        if stats[label, cv2.CC_STAT_AREA] >= minimum:
            keep[labels == label] = 1
    # Furos pequenos são brilho da própria peça; furos grandes são fundo cercado
    # (o vão entre os braços do cromossomo) e continuam fora.
    contours, _ = cv2.findContours(keep, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    filled = np.zeros_like(keep)
    cv2.drawContours(filled, contours, -1, 1, cv2.FILLED)
    holes = filled & (1 - keep)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(holes, connectivity=4)
    for label in range(1, count):
        if stats[label, cv2.CC_STAT_AREA] < piece.get('hole', .0004) * ink.size:
            keep[labels == label] = 1
    h, w = keep.shape
    # Partes da peça da mesma cor do fundo (o centrômero claro) entram como círculo.
    for x, y, r in piece.get('extra', []):
        cv2.circle(keep, (int(x * w), int(y * h)), int(r * w), 1, cv2.FILLED)
    return keep


def write_plate_depth(source, folder, removed):
    """Mapa de profundidade do fundo, sem o relevo das peças.

    O relevo da cena é fixo, mas as peças andam: com o mapa original, a luz
    rasante desenhava o contorno do cromossomo onde ele estava antes, e a peça
    que chegava ficava com sombra de outra forma. A cena monta o relevo de cada
    quadro com este fundo mais a profundidade da peça levada junto com ela.
    """
    depth_file = source.with_name(source.stem + '-depth.webp')
    encoded = np.array(Image.open(depth_file).convert('RGB')).astype(np.uint16)
    depth = encoded[..., 0] * 256 + encoded[..., 1]
    dh, dw = depth.shape
    hole = cv2.resize(removed, (dw, dh), interpolation=cv2.INTER_NEAREST)
    hole = cv2.dilate(hole, disk(3))
    filled = cv2.inpaint(depth.astype(np.uint16), hole, 7, cv2.INPAINT_TELEA).astype(np.float32)
    smooth = cv2.GaussianBlur(filled, (0, 0), 4)
    soft = cv2.GaussianBlur(hole.astype(np.float32), (0, 0), 2)
    result = np.clip(np.round(smooth * soft + depth * (1 - soft)), 0, 65535).astype(np.uint16)
    out = np.zeros((dh, dw, 3), np.uint8)
    out[..., 0] = result >> 8
    out[..., 1] = result & 255
    Image.fromarray(out).save(folder / 'plate-depth.webp', lossless=True)


def hue_mask(rgba, piece):
    hsv = cv2.cvtColor(np.ascontiguousarray(rgba[..., :3]), cv2.COLOR_RGB2HSV)
    hue = hsv[..., 0]
    low, high = piece['hue']
    band = (hue >= low) & (hue <= high) if low <= high else (hue >= low) | (hue <= high)
    keep = band & (hsv[..., 1] / 255 >= piece.get('sat', .3)) & (hsv[..., 1] / 255 <= piece.get('satmax', 1)) & (hsv[..., 2] / 255 >= piece.get('val', 0)) & (hsv[..., 2] / 255 <= piece.get('valmax', 1)) & (rgba[..., 3] > 40)
    keep = keep.astype(np.uint8) & polygon_mask(keep.shape, piece['area'])
    if piece.get('open'):
        keep = cv2.morphologyEx(keep, cv2.MORPH_OPEN, disk(piece['open']))
    if piece.get('close'):
        keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, disk(piece['close']))
    return keep


def split_mask(mask, piece):
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    minimum = piece.get('min', .0002) * mask.size
    parts = [label for label in range(1, count) if stats[label, cv2.CC_STAT_AREA] >= minimum]
    if 'round' in piece:
        # Só as manchas redondas: a gotícula de poluente é um círculo, e o
        # sombreado da gordura, da mesma faixa de cor, é uma mancha comprida.
        def roundness(label):
            contours, _ = cv2.findContours((labels == label).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
            perimeter = cv2.arcLength(max(contours, key=cv2.contourArea), True)
            return 4 * np.pi * stats[label, cv2.CC_STAT_AREA] / max(perimeter * perimeter, 1)
        parts = [label for label in parts if roundness(label) >= piece['round']]
    parts.sort(key=lambda label: stats[label, cv2.CC_STAT_LEFT] + stats[label, cv2.CC_STAT_WIDTH] / 2)
    return [(f"{piece['name']}{index}", (labels == label).astype(np.uint8)) for index, label in enumerate(parts)]


def save_piece(rgba, mask, folder, name):
    h, w = mask.shape
    alpha = rgba[..., 3]
    soft = cv2.GaussianBlur(mask.astype(np.float32), (0, 0), .8)
    out = rgba.copy()
    out[..., 3] = (alpha * np.clip(soft * 1.4, 0, 1)).astype(np.uint8)
    ys, xs = np.nonzero(out[..., 3] > 0)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    Image.fromarray(out[y0:y1, x0:x1]).save(folder / f"{name}.webp", lossless=False, quality=92, alpha_quality=100, method=6)
    return [round(x0 / w, 5), round(y0 / h, 5), round((x1 - x0) / w, 5), round((y1 - y0) / h, 5)]


def cut(entry):
    source = ROOT / 'public' / entry['art'].lstrip('/')
    rgba = np.array(Image.open(source).convert('RGBA'))
    h, w = rgba.shape[:2]
    alpha = rgba[..., 3]
    folder = source.parent / 'pieces' / source.stem
    folder.mkdir(parents=True, exist_ok=True)
    removed = np.zeros((h, w), np.uint8)
    # Peças com `"inpaint": false` estavam sobre o vazio (a nuvem acima da
    # floresta), mesmo numa ilustração que tem outras peças sobre pintura.
    painted = np.zeros((h, w), np.uint8)
    pieces = {}
    colored = []
    for piece in entry['pieces']:
        kind = piece['mask']
        if kind == 'seed':
            mask = seed_mask(alpha, piece)
        elif kind == 'ink':
            mask = ink_mask(rgba, piece)
        elif kind == 'polygon':
            mask = (alpha > 0).astype(np.uint8) & polygon_mask((h, w), piece['area'])
        elif kind == 'hue':
            mask = hue_mask(rgba, piece)
        else:
            raise SystemExit(f"{entry['art']}: modo de máscara desconhecido: {kind}")
        if 'drop' in piece:
            mask = drop_hue(rgba, mask, piece['drop'])
        if not mask.any():
            raise SystemExit(f"{entry['art']}: a peça {piece['name']} saiu vazia")
        source_rgba, piece_drawn = rgba, mask
        if 'bridge' in piece:
            source_rgba, mask = bridge(rgba, mask, piece['bridge'])
        for name, part in split_mask(mask, piece) if piece.get('split') else [(piece['name'], mask)]:
            pieces[name] = save_piece(source_rgba, cv2.dilate(part, disk(piece.get('grow', 1))), folder, name)
            if piece.get('keep'):
                continue
            # O trecho completado pela ponte não existe no desenho: lá está o
            # outro homólogo, que sai na própria peça.
            drawn = part & piece_drawn if 'bridge' in piece else part
            removed |= cv2.dilate(drawn, disk(piece.get('grow', 1)))
            if piece.get('inpaint', True):
                painted |= cv2.dilate(drawn, disk(piece.get('grow', 1)))
            if 'fill' in piece:
                colored.append((cv2.dilate(part, disk(piece.get('grow', 1) + 8)), piece['fill']))

    if not removed.any():
        # Só peças `keep`: o fundo é a própria ilustração, sem cópia.
        write_plate_depth(source, folder, removed)
        (folder / 'plate.webp').unlink(missing_ok=True)
        return {'plate': entry['art'], 'pieces': pieces}
    plate = rgba.copy()
    hole = cv2.dilate(removed, disk(2))
    if entry.get('inpaint'):
        # Só se preenche onde havia pintura atrás: fora dela o buraco é transparente.
        behind = cv2.erode((alpha > 200).astype(np.uint8), disk(3))
        fill = hole & behind & cv2.dilate(painted, disk(2))
        # O inpainting na resolução cheia esticava as fibras para dentro do buraco
        # e deixava borrões em forma de seta. Em 1/6 da resolução as fibras somem
        # e sobra só a cor do citoplasma, que volta ampliada. O pontilhado do papel
        # é ruído com a mesma amplitude do grão em volta: copiar o grão de uma
        # faixa vizinha trazia junto pedaços de fibra.
        small = cv2.resize(np.ascontiguousarray(rgba[..., :3]), (w // 6, h // 6), interpolation=cv2.INTER_AREA)
        small_hole = cv2.resize(cv2.dilate(fill, disk(6)), (w // 6, h // 6), interpolation=cv2.INTER_NEAREST)
        small = cv2.inpaint(small, small_hole, 5, cv2.INPAINT_TELEA)
        rgb = cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC).astype(np.float32)
        if 'fill' in entry:
            # Cor fixa no lugar da peça, quando o que fica no lugar dela é outra
            # coisa: o tronco decomposto vira húmus. Sobre folhagem densa, o
            # preenchimento pela vizinhança saía como mancha verde lisa.
            rgb[:] = entry['fill']
        # `fill` na peça vale só em volta dela: as duas enzimas do vírus estão
        # sobre marrons diferentes, e uma cor única deixava uma das duas como mancha.
        for region, color in colored:
            rgb[region == 1] = color
        gray = rgba[..., :3].astype(np.float32).mean(axis=2)
        ring = cv2.dilate(fill, disk(14)) & (1 - cv2.dilate(fill, disk(4))) & behind
        # Desvio robusto (MAD): o desvio padrão simples somava as fibras ao grão
        # e o remendo saía como areia.
        detail = (gray - cv2.GaussianBlur(gray, (0, 0), 2))[ring == 1]
        amplitude = 1.4826 * float(np.median(np.abs(detail - np.median(detail)))) if detail.size else 2
        noise = cv2.GaussianBlur(np.random.default_rng(7).normal(0, 1, (h, w)).astype(np.float32), (0, 0), .7)
        # `grain` abaixo de 1 serve a pinturas de detalhe miúdo (folhagem): ali o
        # desvio mede o contraste das linhas, e o grão nessa amplitude saía como
        # chuvisco de televisão.
        noise *= entry.get('grain', 1) * amplitude / max(float(noise.std()), 1e-6)
        rgb = np.clip(rgb + noise[..., None], 0, 255).astype(np.uint8)
        soft = cv2.GaussianBlur(fill.astype(np.float32), (0, 0), 2)[..., None]
        plate[..., :3] = (rgb * soft + rgba[..., :3] * (1 - soft)).astype(np.uint8)
        plate[..., 3] = np.where((hole == 1) & (fill == 0), 0, alpha)
    else:
        plate[..., 3] = np.where(hole == 1, 0, alpha)
    write_plate_depth(source, folder, removed)
    plate_file = folder / 'plate.webp'
    if not (plate[..., 3] > 8).any():
        # Tudo o que havia na ilustração virou peça: não há fundo a baixar.
        plate_file.unlink(missing_ok=True)
        return {'plate': None, 'pieces': pieces}
    Image.fromarray(plate).save(plate_file, lossless=False, quality=92, alpha_quality=100, method=6)
    return {'plate': f"{entry['art'].rsplit('/', 1)[0]}/pieces/{source.stem}/plate.webp", 'pieces': pieces}


def main():
    config = json.loads(CONFIG.read_text())
    only = sys.argv[1:]
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    for entry in config:
        if only and not any(name in entry['art'] for name in only):
            continue
        manifest[entry['art']] = cut(entry)
        print(entry['art'], ', '.join(manifest[entry['art']]['pieces']))
    known = {entry['art'] for entry in config}
    # As peças de `cell-atlas` saem do Blender (scripts/blender/publicar.py), não daqui.
    manifest = {art: manifest[art] for art in sorted(manifest) if art in known or '/cell-atlas/' in art}
    # Uma caixa por linha: o arquivo é lido em revisão, e quatro números
    # empilhados um por linha escondiam qual peça é qual.
    text = json.dumps(manifest, indent=2, ensure_ascii=False)
    text = re.sub(r'\[\s*([-\d.e]+),\s*([-\d.e]+),\s*([-\d.e]+),\s*([-\d.e]+)\s*\]', r'[\1, \2, \3, \4]', text)
    MANIFEST.write_text(text + '\n')


if __name__ == '__main__':
    main()
