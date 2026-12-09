# Coração 3D

`heart-3d.glb` é a cena do coração. Ele vem do modelo "Beating Heart", de
Dreamwasabducted (https://skfb.ly/owVVo), republicado no Sketchfab por jalmer
(https://sketchfab.com/3d-models/beating-heart-d9845afb1ee64ad094adc96320c67d98),
sob licença Creative Commons Attribution 4.0
(http://creativecommons.org/licenses/by/4.0/).

Alterações feitas no Crivo, por `scripts/montar-coracao-3d.py`: a textura de cor
foi repintada com a paleta da ilustração `heart-atlas-cutaway.webp`, os
folhetos das valvas foram pintados de creme, o material passou de
especular/brilho para metal/rugosidade e as texturas e coordenadas sem uso
foram retiradas. Depois, a Ana Júlia coloriu os vasos à mão, como na animação
de referência: aorta e veias pulmonares em vermelho, veias cavas e tronco
pulmonar em azul. Por isso o arquivo publicado não é mais a saída direta do
script. Na cena, as valvas e os átrios são movidos pelo ciclo cardíaco
do app, e não pela animação original.

# Coração em relevo (enquanto o modelo 3D carrega)

A ilustração do coração (`heart-atlas-cutaway.webp`) é um recurso do Crivo e
aparece em todas as etapas da cena. O mapa de profundidade que a transforma em
relevo 3D, `heart-atlas-cutaway-depth.webp`, foi calculado a partir dela.

Modelo de estimativa de profundidade: Depth Anything V2 Small, licença
Apache 2.0 — https://huggingface.co/depth-anything/Depth-Anything-V2-Small
(pesos ONNX: https://huggingface.co/onnx-community/depth-anything-v2-small).

O mapa guarda 16 bits em dois canais (R = byte alto, G = byte baixo), com o
contorno estendido para fora da silhueta e uma leve cúpula pela distância à
borda, para o relevo não dobrar para trás no contorno. A geometria e a luz da
cena estão em `src/views/visual-immersive/heartRelief.ts`.

O modelo de malha BodyParts3D usado antes na opção "Modelo 3D" foi retirado em
07/12/2026: a cena passou a ter um coração só.
