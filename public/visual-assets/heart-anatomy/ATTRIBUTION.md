# Coração em relevo

As duas ilustrações do coração (`heart-atlas-cutaway.webp` e
`../heart-circulation-atlas.webp`) são recursos do Crivo. Os mapas de
profundidade que as transformam em relevo 3D foram calculados a partir delas:

- `heart-atlas-cutaway-depth.png`
- `heart-circulation-atlas-depth.png`

Modelo de estimativa de profundidade: Depth Anything V2 Small, licença
Apache 2.0 — https://huggingface.co/depth-anything/Depth-Anything-V2-Small
(pesos ONNX: https://huggingface.co/onnx-community/depth-anything-v2-small).

O mapa guarda 16 bits em dois canais (R = byte alto, G = byte baixo), com o
contorno estendido para fora da silhueta e uma leve cúpula pela distância à
borda, para o relevo não dobrar para trás no contorno. A geometria e a luz da
cena estão em `src/views/visual-immersive/heartRelief.ts`.

O modelo de malha BodyParts3D usado antes na opção "Modelo 3D" foi retirado em
07/12/2026: a cena passou a ter um coração só.
