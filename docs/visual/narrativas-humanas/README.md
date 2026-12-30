# Narrativas em 3D de Humanas

Pedido da Ana Júlia em 23/12/2026: a aba Visual tinha cenas imersivas em
Exatas e Biologia, e Humanas seguia com esferas e blocos rotulados. O pedido
foi uma imersão que **conte a história**.

## Situação encontrada

Cenas imersivas por matéria: Biologia, Física, Matemática e Química completas;
Atualidades com 8 de 22; História, Geografia, Filosofia, Sociologia e todas as
de Linguagens com zero.

## Como funciona

- `src/views/visual-narrativa/kit.ts`: peças de cenário em three.js (gente,
  construções, transporte, natureza, mapa em relevo com costa real). O que não
  se mexe vira uma malha só, com cor por vértice.
- `palco.ts`: cada ato é um lugar no mundo e a câmera viaja entre eles. O céu e
  a luz mudam com o ato.
- `NarrativaImmersion.tsx`: "Contar a história" conduz os atos sozinho, com voz
  do aparelho ou no tempo da leitura; linha do tempo e ganchos conduzem à mão.
- `narrativas/*.ts`: texto e cenário por capítulo. `registro.ts` liga ao ID.

## Regras

- A narração sai do texto do capítulo. Nada de fato que ele não sustente.
- De 4 a 7 atos, até 4 rótulos por ato. O gancho leva à causa ou consequência
  seguinte; o fecho traz a tese do capítulo.
- Nenhum cenário é emprestado de outro capítulo.
- Mapa usa fronteiras atuais (Natural Earth, domínio público) e a tela avisa.
- Movimento reduzido mostra o estado final de cada ato, sem voo de câmera.
- Sem WebGL, a história continua no texto e na linha do tempo.

## Realismo

Pedido de 23/12/2026: "mais realista". O motor trocou formas de brinquedo por:

- **Materiais fotográficos** (`materia.ts`): cor e relevo por foto em telha,
  pedra, madeira, reboco, relva e outros; céu fotográfico, que também ilumina.
- **Gente** (`gente.ts`): corpo, roupa, rosto e cabelo em malha humana, com
  poses e dois níveis de detalhe. Pessoa histórica nomeada recebe aparência
  explícita na cena; só a multidão é sorteada.
- **Bichos e caravela** em malha própria; copa, capim e lavoura em cartões de
  folhagem; fumaça e fogo desenhados no shader.
- `limpo` em um ato tira o mato de escavação, pátio ou roça.

Todo modelo entra pelos `.bin` antes do primeiro ato. Sem eles a cena abre sem
gente, nunca com o boneco antigo.

### Cenário fotografado e tela inteira

Pedidos seguintes: "quero o cenário mais realista, uma imersão mesmo" e "as
casas também, quero todos os detalhes".

- **Paisagem em 360 graus** (`paisagem-*.webp`, `alto-*.webp`): a foto do lugar
  fecha o horizonte e ilumina a cena; o chão se dissolve nela entre 15 e 27
  unidades. Substitui os morros de malha simples. Gerador:
  `scripts/gerar-paisagens-narrativas.py`.
- **Plantas fotografadas** (`mata.ts`, `mata.webp`): árvore, arbusto e capim em
  cartões com relevo. Gerador: `scripts/gerar-mata-narrativas/`.
- **Imagem de cinema** (`imagem.ts`): sombra de contato, desfoque de
  profundidade, brilho e curva de filme. Aparelho lento cai sozinho para o modo
  `leve`, sem esses passos.
- **Câmera na altura de quem está no lugar.** Mapa segue visto de cima.
- **Escala de gente:** 1 unidade vale cerca de 2,7 m. Porta, janela, andar e
  veículo seguem essa medida, com telha, caixilho, sacada, roda e degrau
  desenhados um a um.
- **Texto na cena:** título e narração ficam no canto inferior esquerdo, dissolvidos
  na cor de sombra da luz do ato (`VEU`, em `tinta.ts`), e podem ser recolhidos.
  Câmera, tema, voz e som ambiente ficam no menu "⋯". A referência foi
  enviada pela Ana Júlia em dezembro de 2026.
- **Uma luz só:** a passada final (`imagem.ts`) põe ar entre a câmera e o fundo
  e aproxima as cores da luz do ato. Mapa e espaço ficam fora, porque ali a cor
  é informação.
- **Entrar na cena:** botão que leva a narrativa à tela inteira, com a narração
  como legenda. Sai pelo mesmo botão ou por Esc. Onde o navegador não oferece
  tela inteira (iPhone), a cena ocupa a janela.

Armadilhas que custaram retrabalho: normal zerada na malha vira risco branco;
teto que faz sombra apaga a sala; profundidade lida em meia resolução precisa
ser alinhada ao texel, senão risca faixas no mapa.

### Créditos (CC BY 4.0, com crédito também na tela)

| Modelo | Autoria | Sketchfab |
| --- | --- | --- |
| Human Models Set - Male/Female (Rigged) | lzyassoul | 7311fcfdc03e4234900eeced42a1e669 |
| Realistic Human Body 3D Model | fahad_khan | 764ea777dc9a4067a06d8355280f17e4 |
| Head_man_basemesh | mono | 0aa8cccf08624039b72a50ff7e2490b6 |
| Head_Woman_basemesh | mono | f62bfd9c3ad047e08cd932fef6c40dc6 |
| Free_basemesh_head_man | mono | 7a8eb467c52d4796919af35b0cc2cef8 |
| Low Poly Horse | chi3dmodel | 527c570af430404ba8458d473db8cc20 |
| Bull | stealth86 | d0f2ff31252a4c9cb084b1ac3a2e4d8b |
| Camel | local.yany | 4431e22e592c4cf1a126c11c3771a811 |
| Sheep | Odin Branigan | 6d103dd6847b4b0baf0807294b186054 |
| Caravel Ship | Ginny Sutton | c9819a0e8a57429f888b74978219fb7a |
| jaguar (onça) | Ear.Rodriguez | 91c61c329d2a4668816f81f08dfcd492 |
| capybara (capivara) | Ear.Rodriguez | 95f171f43a9149438988de80c30eaf35 |
| Fox (raposa) | Alexei Ostapenko | 4e37c303f8a241aaa2511bd9f3019273 |
| Rabbit Rigged (coelho) | FourthGreen | e7213589744d436b9d96e2dbb31198a5 |
| heron volando gaviota (garça) | Anginio.Torres.Rodriguez | a00a11504d694db59202fe7f981e2d61 |
| Cane Toad (sapo-cururu) | RISD Nature Lab | 12fa30dcf033449e9ded127ab03903f6 |
| Green Peach Aphid (pulgão) | CMoth | 7965851eaaab44af9db80d1713859d54 |

Fotos de materiais, céu, paisagens e plantas: Poly Haven (CC0). Geradores em
`scripts/gerar-*-narrativas*`.

## Estado

História: 49 de 49. Geografia: 63 de 63 (Terra e cartografia, relevo, clima,
águas, biomas e domínios, população, energia, redes, blocos, geopolítica,
economia mundial, indústria, campo, cidade e comércio brasileiros, meio
ambiente e representações). Filosofia: 35 de 35 (`filGrecia`, `filModerna`,
`filRazao`, `filMarx` e `filHoje`; peças comuns em `pecasFil.ts`).
Sociologia: 27 de 27 (`socBase`, `socTrabalho` e `socMetodo`; peças comuns em
`pecasSoc.ts`: sala de aula, celular, moto de entrega, posto de trabalho e
fórum). Atualidades: os 14 que faltavam (`atuPoder` e `atuConflitos`; peças em
`pecasMundo.ts`, com `noMapa` para o rótulo cair no ponto do mapa); os outros 8
seguem nas cenas de `visual-immersive`. Linguagens: Literatura, 37 de 37
(`letOrigens`, `letRomantica`, `letVirada`, `letModerna`, `letMeio` e
`letHoje`; peças em `pecasLet.ts`: tela pintada, palco, bonde, violão, máquina
de escrever e trajes por século). As frases entre aspas dos atos são os
exemplos autorais do resumo; nenhum verso protegido é transcrito. Entendimento
de Texto, 12 de 12 (`entTexto` e `entLeitura`; peças em `pecasLing.ts`: a frase
em placas sobre trilho, o fio que liga palavras e o balão de fala, feitas para
servir também a Gramática, Redação e Inglês). Gramática, 26 de 26 (`graBase`,
`graFrase`, `graPonto` e `graOracao`). Redação, 58 de 58 (`redBase`, `redColet`, `redEixos`, `redPoder`, `redArgA`, `redArgB`, `redFim` e `redLingua`;
peças em `pecasRed.ts`: folha de prova, alvo do recorte, colunas das competências
e mesa de correção). Inglês, 17 de 17 (`ingTerra` e `ingVida`; peças em
`pecasIng.ts`: lousa, bactéria, vírus, célula, cérebro e bancada). A lista por ID está em
`src/views/visual-narrativa/registro.ts`. Prontos: o piloto (O Mundo Grego,
Primeira Guerra Mundial e Guerra Fria), os seis capítulos do Brasil Colônia e
da Independência, os quatro do Império, os três da Primeira República, os três
da Era Vargas e nove de Roma à Idade Moderna (Mundo Romano, feudalismo, Baixa
Idade Média, Renascimento, Reforma, Grandes Navegações, primeira globalização,
América Espanhola e absolutismo).
