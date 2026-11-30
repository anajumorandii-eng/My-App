# Tinta das cenas imersivas por matéria

As 47 cenas imersivas usavam a mesma tinta: o verde-noite com acento lima da
cena da PCR. Matemática, Física, Química e Atualidades abriam com o mesmo
fundo, o mesmo botão e o mesmo itálico. A tela não indicava a matéria, e o
aplicativo ignorava o perfil de cada uma em `src/design-system/crivoSubjects.ts`.

Agora cada matéria tem a sua tinta, definida em
`src/views/visual-immersive/immersivePalette.ts`, e uma textura de fundo
parada e quase transparente:

| Matéria | Noite | Caderno | Textura |
| --- | --- | --- | --- |
| Biologia | verde-noite e lima (sem mudança) | verde-folha (antes vinho) | nenhuma |
| Física | azul-marinho e azul elétrico | azul-tinta | frentes de campo |
| Química | verde-ardósia e cobre | cobre | rede hexagonal |
| Matemática | grafite e latão | latão | papel quadriculado |
| Atualidades | carvão e vermelho de sinal | vermelho-ferrugem | meridianos e paralelos |

O conteúdo de cada desenho (água, calor, vetores, organelas) mantém as cores
semânticas que já tinha. Só mudam o palco, o acento e a casca. No caderno, o
vinho que servia a todas as matérias se confundia com o vermelho de Atualidades.
Por isso a Biologia passou para verde-folha, inclusive na PCR.

`immersivePalette.test.ts` confere três pontos em cada matéria e tema:
contraste de texto (acento ≥ 4,5:1, texto ≥ 7:1), contraste do botão, e
acentos noturnos em famílias de cor distintas. Na primeira versão, o cobre de
Química e o coral de Atualidades ficaram a 11° de matiz, e o teste recusou.

- [Tema escuro](grid-dark.webp): PA, MU, Lenz, geometria molecular, ENSO e núcleo.
- [Tema claro](grid-light.webp): os mesmos capítulos.

As capturas foram feitas em Chromium a 1280 px, com movimento reduzido e sem
erros de console.

## Conferência nas medidas do iPad

Cada uma das 49 cenas do registro abriu em 834 × 1112 (retrato) e 1366 × 900
(paisagem), nos temas claro e escuro, com toque e agente de usuário do Safari.
Foram 196 aberturas. O roteiro mediu cinco pontos: erro de console, rolagem
horizontal, texto cortado ou vazando da cena, e o botão de avançar coberto
pela barra inferior fixa. Nenhuma abertura falhou.

A inspeção visual achou um defeito. No retrato, a rede hexagonal de Química
competia com a molécula, porque tem cerca de três vezes mais traço por área que
o quadriculado da Matemática. A opacidade da rede caiu para 55% da dos outros
motivos. Veja [como ficou nos dois temas](ipad-quimica-depois.webp).

Nas folhas de contato, a barra superior fixa aparece sobre o topo de algumas
cenas em paisagem. Isso vem da rolagem do roteiro, e não da tela, que não rola
sozinha até a cena. Com o foco do teclado, o botão de girar vai para o meio da
tela nas duas orientações.

- [Retrato, escuro](ipad-folha-retrato-dark-2.webp), [paisagem, claro](ipad-folha-paisagem-light-1.webp) e [paisagem, escuro](ipad-folha-paisagem-dark-4.webp).

O motor do Safari não foi testado, porque o ambiente só tem o Chromium. Para
fechar a conferência, falta abrir as cenas num iPad de verdade. O ponto mais
sensível é `color-mix`, que a casca usa e que exige o iPadOS 16.2 ou posterior.
