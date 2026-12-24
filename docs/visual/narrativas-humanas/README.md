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

Fotos de materiais, céu e folhagem: Poly Haven (CC0). Geradores em
`scripts/gerar-*-narrativas*`.

## Estado

História: 49 de 49. Geografia: 19 de 63 (Terra e cartografia, relevo, clima,
águas, biomas e domínios). A lista por ID está em
`src/views/visual-narrativa/registro.ts`. Prontos: o piloto (O Mundo Grego,
Primeira Guerra Mundial e Guerra Fria), os seis capítulos do Brasil Colônia e
da Independência, os quatro do Império, os três da Primeira República, os três
da Era Vargas e nove de Roma à Idade Moderna (Mundo Romano, feudalismo, Baixa
Idade Média, Renascimento, Reforma, Grandes Navegações, primeira globalização,
América Espanhola e absolutismo).
