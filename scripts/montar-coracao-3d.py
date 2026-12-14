#!/usr/bin/env python3
"""Monta o coração 3D da cena a partir do modelo "Beating Heart" (CC BY 4.0).

Uso: python3 scripts/montar-coracao-3d.py <beating-heart.glb>

O modelo original sai do Sketchfab em vermelho e azul saturados, com material
de especular/brilho (KHR_materials_pbrSpecularGlossiness), que o three.js não
lê mais: carregado como veio, o coração aparecia branco. A Ana Júlia pediu a
estética da pintura antiga, então este script:

- repinta a textura de cor com a paleta medida na própria pintura
  (`heart-atlas-cutaway.webp`): músculo cor de tijolo, vasos de retorno em
  azul-ardósia, tecido claro em creme;
- pinta de creme os folhetos das valvas, achados pelos ossos da malha (os
  vértices presos às articulações das valvas), como na pintura;
- troca o material por metal/rugosidade fosco e descarta as texturas que o
  material novo não usa e as cinco coordenadas de textura extras.

Atenção: o `heart-3d.glb` publicado tem os vasos coloridos à mão depois deste
script (aorta e veias pulmonares em vermelho, cavas e tronco pulmonar em azul).
Rodar o script de novo sobrescreve essa pintura.
"""
import io, json, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/visual-assets/heart-anatomy/heart-3d.glb'
VALVE_JOINTS = ('mitral', 'tricuspid', 'aortic', 'pulmonary')


def read_glb(path):
    data = Path(path).read_bytes()
    length = struct.unpack('<I', data[12:16])[0]
    gltf = json.loads(data[20:20 + length])
    return gltf, data[20 + length + 8:]


def accessor(gltf, binary, index):
    item = gltf['accessors'][index]
    view = gltf['bufferViews'][item['bufferView']]
    width = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[item['type']]
    kind = {5126: '<f4', 5123: '<u2', 5121: 'u1', 5125: '<u4'}[item['componentType']]
    start = view.get('byteOffset', 0) + item.get('byteOffset', 0)
    size = item['count'] * width * np.dtype(kind).itemsize
    return np.frombuffer(binary[start:start + size], dtype=kind).reshape(item['count'], width)


def ramp(stops, t):
    stops = np.array(stops, float) / 255
    t = np.clip(t, 0, 1)[..., None]
    return np.where(t < .5, stops[0] + (stops[1] - stops[0]) * (t / .5), stops[1] + (stops[2] - stops[1]) * ((t - .5) / .5))


def stretch(x, lo, hi):
    return (x - lo) / (hi - lo)


# Paletas medidas na pintura: tom escuro, médio e claro de cada classe.
MUSCLE = [[66, 18, 10], [146, 62, 44], [196, 100, 76]]
VEIN = [[52, 62, 72], [106, 119, 134], [165, 177, 190]]
CREAM = [[150, 128, 112], [212, 194, 176], [244, 226, 206]]


def repaint(image, valve_mask):
    rgb = np.asarray(image.convert('RGB')).astype(float) / 255
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    high, low = rgb.max(-1), rgb.min(-1)
    saturation = np.where(high > 0, (high - low) / np.maximum(high, 1e-6), 0)
    light = .3 * r + .59 * g + .11 * b
    blue = np.clip((b - np.maximum(r, g)) * 4, 0, 1)
    cream = np.clip((.3 - saturation) * 5, 0, 1) * (1 - blue)
    cream = np.maximum(cream, valve_mask * (1 - blue))
    red = np.clip(1 - blue - cream, 0, 1)
    out = (red[..., None] * ramp(MUSCLE, stretch(light, .06, .85))
           + blue[..., None] * ramp(VEIN, stretch(light, .05, .55))
           + cream[..., None] * ramp(CREAM, stretch(light, .15, .8)))
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))


def valve_mask(gltf, binary, size):
    primitive = gltf['meshes'][0]['primitives'][0]
    names = [gltf['nodes'][j]['name'] for j in gltf['skins'][0]['joints']]
    valves = [i for i, name in enumerate(names) if any(key in name for key in VALVE_JOINTS)]
    joints = accessor(gltf, binary, primitive['attributes']['JOINTS_0'])
    weights = accessor(gltf, binary, primitive['attributes']['WEIGHTS_0'])
    uv = accessor(gltf, binary, primitive['attributes']['TEXCOORD_0'])
    faces = accessor(gltf, binary, primitive['indices']).reshape(-1, 3)
    valve_weight = (weights * np.isin(joints, valves)).sum(1)
    mask = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(mask)
    for face in faces[valve_weight[faces].mean(1) > .3]:
        draw.polygon([tuple(uv[v] * size) for v in face], fill=255)
    blurred = mask.filter(ImageFilter.GaussianBlur(2))
    return np.asarray(blurred).astype(float) / 255


def encode(image, fmt, **options):
    buffer = io.BytesIO()
    image.save(buffer, fmt, **options)
    return buffer.getvalue()


def main(source):
    gltf, binary = read_glb(source)
    material = gltf['materials'][0]
    gloss = material['extensions']['KHR_materials_pbrSpecularGlossiness']
    textures = gltf['textures']
    image_bytes = lambda texture: (lambda view: binary[view.get('byteOffset', 0):view.get('byteOffset', 0) + view['byteLength']])(
        gltf['bufferViews'][gltf['images'][textures[texture]['source']]['bufferView']])
    diffuse = Image.open(io.BytesIO(image_bytes(gloss['diffuseTexture']['index'])))
    normal = Image.open(io.BytesIO(image_bytes(material['normalTexture']['index']))).convert('RGB')
    occlusion = Image.open(io.BytesIO(image_bytes(material['occlusionTexture']['index']))).convert('RGB')
    color = repaint(diffuse, valve_mask(gltf, binary, diffuse.size[0]))

    # Malha: só as coordenadas de textura que o material usa.
    primitive = gltf['meshes'][0]['primitives'][0]
    for key in [k for k in primitive['attributes'] if k.startswith('TEXCOORD_') and k != 'TEXCOORD_0']:
        del primitive['attributes'][key]

    images = [encode(color, 'JPEG', quality=88), encode(normal, 'PNG', optimize=True), encode(occlusion, 'JPEG', quality=85)]
    mimes = ['image/jpeg', 'image/png', 'image/jpeg']

    # Recompacta o buffer só com o que ainda é referenciado.
    used = set()
    for mesh in gltf['meshes']:
        for prim in mesh['primitives']:
            used.update(prim['attributes'].values())
            if 'indices' in prim: used.add(prim['indices'])
    for skin in gltf.get('skins', []):
        if 'inverseBindMatrices' in skin: used.add(skin['inverseBindMatrices'])
    for animation in gltf.get('animations', []):
        for sampler in animation['samplers']: used.update((sampler['input'], sampler['output']))
    used = sorted(used)
    out, views, remap = bytearray(), [], {}
    for index in used:
        item = dict(gltf['accessors'][index])
        view = gltf['bufferViews'][item['bufferView']]
        chunk = binary[view.get('byteOffset', 0):view.get('byteOffset', 0) + view['byteLength']]
        while len(out) % 4: out.append(0)
        entry = {'buffer': 0, 'byteOffset': len(out), 'byteLength': len(chunk)}
        for key in ('byteStride', 'target'):
            if key in view: entry[key] = view[key]
        out += chunk
        item['bufferView'] = len(views)
        views.append(entry)
        remap[index] = item
    accessors = [remap[index] for index in used]
    position = {old: new for new, old in enumerate(used)}
    for mesh in gltf['meshes']:
        for prim in mesh['primitives']:
            prim['attributes'] = {k: position[v] for k, v in prim['attributes'].items()}
            if 'indices' in prim: prim['indices'] = position[prim['indices']]
    for skin in gltf.get('skins', []):
        if 'inverseBindMatrices' in skin: skin['inverseBindMatrices'] = position[skin['inverseBindMatrices']]
    for animation in gltf.get('animations', []):
        for sampler in animation['samplers']:
            sampler['input'], sampler['output'] = position[sampler['input']], position[sampler['output']]
    gltf['images'] = []
    for data, mime in zip(images, mimes):
        while len(out) % 4: out.append(0)
        gltf['images'].append({'bufferView': len(views), 'mimeType': mime})
        views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(data)})
        out += data
    gltf['accessors'], gltf['bufferViews'] = accessors, views
    gltf['textures'] = [{'sampler': 0, 'source': i} for i in range(3)]
    gltf['materials'] = [{
        'name': 'coracao', 'doubleSided': True,
        'pbrMetallicRoughness': {'baseColorTexture': {'index': 0}, 'metallicFactor': 0, 'roughnessFactor': .62},
        'normalTexture': {'index': 1}, 'occlusionTexture': {'index': 2},
    }]
    for key in ('extensionsUsed', 'extensionsRequired'):
        gltf.pop(key, None)
    while len(out) % 4: out.append(0)
    gltf['buffers'] = [{'byteLength': len(out)}]
    text = json.dumps(gltf, separators=(',', ':')).encode()
    text += b' ' * (-len(text) % 4)
    body = struct.pack('<I', len(text)) + b'JSON' + text + struct.pack('<I', len(out)) + b'BIN\x00' + bytes(out)
    OUT.write_bytes(b'glTF' + struct.pack('<II', 2, 12 + len(body)) + body)
    print(f'{OUT.relative_to(ROOT)}: {OUT.stat().st_size / 1e6:.2f} MB')


if __name__ == '__main__':
    main(sys.argv[1])
