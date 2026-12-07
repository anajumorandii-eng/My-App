# Coração em corte na cena imersiva

Em `/visual?summary=summary-biologia-coracao-e-vasos-sanguineos`, a cena imersiva
abre com a ilustração em corte frontal do acervo do Crivo. O desenho mostra
textura do músculo, câmaras abertas, valvas, cordas tendíneas e grandes vasos.
Selecionar uma câmara ou valva muda o ponto de interesse e abre sua explicação.
A cena conserva as etapas, previsões, aproximação e tintas de Biotecnologia.
Marcadores animados mostram o sentido do fluxo pelos grandes vasos nas etapas
de circulação. Na comparação de capilares, oito ou quatro canais representam
duas áreas transversais à mesma vazão.

**Relevo 3D (07/12/2026).** A opção "Modelo 3D", com a malha do BodyParts3D,
foi retirada a pedido da Ana Júlia: a malha não parecia realista, e a cena
mostrava dois corações diferentes sem explicar por quê. No lugar, as duas
ilustrações ganharam profundidade calculada a partir da própria pintura
(Depth Anything V2 Small, Apache 2.0). Vasos ficam à frente, paredes no meio e
cavidades ao fundo; o arraste gira o coração em até cerca de 0,5 rad, com luz
própria que corre pela superfície. O desenho não muda: rótulos, mitral, fluxo,
batimento e aproximação são pintados na ilustração plana, e essa pintura é a
textura do relevo. O limite é o do desenho — só há frente, então não há volta
completa. Sem WebGL a cena usa a lâmina em perspectiva anterior.

**Um coração em todas as etapas (07/12/2026).** Pulmões, Tecidos e Capilares
abriam outra pintura, de cores saturadas. A Ana Júlia pediu o mesmo coração de
Câmaras em tudo, e a segunda ilustração saiu. Cada etapa muda só o ponto
indicado (tronco pulmonar, arco da aorta, miocárdio) e qual lado do fluxo fica
em primeiro plano. A ilustração não desenha as coronárias, então a etapa dos
capilares indica o miocárdio que elas irrigam em vez de um vaso que não está lá.

- [Ilustração do acervo do Crivo](../../../public/visual-assets/heart-anatomy/heart-atlas-cutaway.webp)
- [Origem dos mapas de profundidade](../../../public/visual-assets/heart-anatomy/ATTRIBUTION.md)
- [Relevo girado no desktop](relevo-desktop-arraste.jpg) · [Relevo no celular](relevo-celular.jpg) · [Etapa Pulmões](relevo-pulmoes.jpg) · [Etapa Capilares](relevo-capilares.jpg)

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

**Relevo em todas as cenas de atlas e correção (07/12/2026).** As outras 16
cenas de Biologia que usam ilustração ganharam o mesmo relevo
([método](../../../public/visual-assets/RELEVO.md)). A conferência dessa leva
achou um defeito da PR #539: o uniforme `rotation` estava declarado no vértice
e no fragmento com precisões diferentes. O programa WebGL não ligava, e o
coração aparecia na lâmina plana de reserva, sem erro nenhum. As capturas
anteriores não tinham como distinguir uma da outra. O fragmento passou a ter
uniforme próprio, e `atlasRelief.test.ts` recusa uniforme repetido nos dois
estágios. Capturas com o relevo ativo: [pulmões](relevo-pulmoes-atlas.jpg), [DNA](relevo-dna.jpg), [coração](relevo-coracao-ativo.jpg).
