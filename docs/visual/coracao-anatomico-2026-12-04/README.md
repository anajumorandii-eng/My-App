# Coração em corte na cena imersiva

Em `/visual?summary=summary-biologia-coracao-e-vasos-sanguineos`, a cena imersiva
abre com a ilustração em corte frontal do acervo do Crivo. O desenho mostra
textura do músculo, câmaras abertas, valvas, cordas tendíneas e grandes vasos.
Selecionar uma câmara ou valva muda o ponto de interesse e abre sua explicação.
A cena conserva as etapas, previsões, aproximação e tintas de Biotecnologia.
Marcadores animados mostram o sentido do fluxo pelos grandes vasos nas etapas
de circulação. Na comparação de capilares, oito ou quatro canais representam
duas áreas transversais à mesma vazão.

**Modelo 3D** carrega, sob demanda, a malha do BodyParts3D, um atlas construído
com base na ressonância magnética de um voluntário e refinado por ilustradores
anatômicos. É possível girar o órgão, aproximar e tornar a parede muscular
translúcida para revelar as cavidades ventriculares. A ilustração inicial e a
malha têm origens distintas. O corte interativo continua disponível em
navegadores sem WebGL.

- [Ilustração do acervo do Crivo](../../../public/visual-assets/heart-circulation-atlas.webp)
- [Método de criação do atlas](https://doi.org/10.1093/nar/gkn613)
- [Licença e atribuição da malha](../../../public/visual-assets/heart-anatomy/ATTRIBUTION.md)

## Conferência no Chromium

A conferência abrangeu 360, 390, 834 e 1366 px, as duas tintas, seleção das
estruturas por teclado, giro, aproximação, pausa, movimento reduzido, a comparação
capilar, Esquema, Testar e Reconstruir. O corte foi exercitado também com WebGL
desativado.

- [Corte no celular](celular.png)
- [Corte no tablet no tema escuro](tablet-noite.png)
- [Corte no desktop](desktop.png)
- [Valva mitral no celular](mitral-celular.png)
- [Tronco pulmonar em destaque](tronco-pulmonar-desktop.png)
- [Ventrículos no modelo 3D](ventriculos-tablet.png)
- [Resultados no navegador](browser-results.json)
