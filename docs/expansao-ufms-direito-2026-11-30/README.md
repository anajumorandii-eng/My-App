# Expansão: UFMS e curso de Direito

Pedido da Ana Júlia em 30/11/2026: fazer pela UFMS (Universidade Federal de Mato
Grosso do Sul) o que foi feito pela Famerp e tornar o app multi-curso, com
Medicina ou Direito escolhido no Perfil. As provas vêm das fontes oficiais da
UFMS, transcritas e conferidas uma a uma.

## Entrega 1 — curso no perfil e UFMS como banca (esta PR)

- `src/lib/courses.ts`: curso como conceito (`medicina`, `direito`). O perfil
  continua gravando o rótulo em `targetCourse`; texto antigo ou desconhecido
  é lido como Medicina.
- Perfil: o campo livre vira escolha entre Medicina e Direito. UFMS entra nas
  listas de vestibulares e universidades.
- `examBoards.courses`: cada banca diz quais cursos oferece. Provas e bancas
  destaca as do curso do perfil; as outras ficam recolhidas, não somem.
- UFMS na área Provas: prova de 06/12/2026 no calendário, formato no perfil de
  banca e o painel "Como sai a sua nota", com pesos do curso, simulador de
  nota final e notas mínimas de 2021 a 2025 (`src/lib/ufmsPsv.ts`).
- IA: o curso vai em toda chamada (`aiClient` + `AiCourseSync`), passa pela
  validação e o servidor adapta o prompt (`server/ai/course.ts`). Um teste lê
  `prompts.ts` inteiro e falha se alguma menção a Medicina escapar.

### Fontes conferidas

| Dado | Fonte |
| --- | --- |
| Data, horário, 60 questões (15 por área), 2 pontos cada, 5 horas | Edital 344/2026 Prograd/UFMS, itens 11 e 12 |
| Redação de 0 a 1000, 15 a 30 linhas, cinco tópicos | Edital 344/2026, item 13 |
| EP = 500 + 100·(A − M)/D e fórmula da nota final | Edital 344/2026, itens 17.2 e 17.3 (fórmula em imagem, conferida na página 14) |
| Pesos Medicina 2/1/2/2/3, Direito 2/2/2/2/1 (RED/MAT/LIN/HUM/NAT) | Edital 344/2026, Anexo II |
| Notas mínimas AC 2021–2025 | Relatórios de pontuação mínima em ingresso.ufms.br/vestibular |

## Próximas entregas

1. **Banco de questões UFMS.** Em andamento. A prova de 2026 entrou inteira
   (59 questões: Inglês 01–05, Português e Literatura 06–15, Matemática
   17–30, Natureza 31–45 e Humanas 46–60) pelo sistema de lotes oficiais
   (`scripts/data/ufms-2026-source.json`, formato `ufms` em
   `officialAnswerKeys.ts`). A 16 foi anulada no gabarito definitivo e as
   cinco de Espanhol ficam fora porque o currículo não tem a matéria. A de 2025 entrou com 59 questões (a 20 foi anulada) e a de 2024 com 55
   (24, 32, 41, 53 e 57 anuladas). A de 2023 entrou com 55: 13, 40, 57 e 59
   foram anuladas, e a 38 ficou fora porque a chave (27 °C) não sai dos
   dados impressos por nenhuma leitura. A de 2022 entrou com 57 (15, 22 e 58 anuladas). A de 2021 entrou com 58:
   a 26 foi anulada, e a 48 ficou fora porque a chave lê a figura com os
   eixos trocados em relação à rosa dos ventos. A de 2020 entrou com 55 (21, 33, 35, 46 e 57
   anuladas). A de 2019 entrou com 55: 8, 20, 22 e 40 foram anuladas, e a 43 ficou fora
   porque a chave (pH 2) não sai da concentração impressa. A de 2018 ficou fora por decisão da Ana Júlia (01/12/2026): oito
   provas bastam para a incidência. Para reimportar ou estender:
   `npx tsx scripts/importar-expansao-oficial.ts scripts/data/ufms-<ano>-source.json <prova.pdf> <gabarito.pdf> [--write]`.
   Com dois anos ou mais no banco, a aba Prioridades passa a ter o que
   comparar.
2. **Estratégia da UFMS** (`examPlaybooks`): feita. Tese, plano do dia,
   como cada matéria cobra (contagens das oito provas no banco) e
   `courseFocus` com o que muda entre Medicina e Direito; a tela põe o curso
   do perfil primeiro. Sem discursivas na UFMS, a aba vira "Redação", com os
   cinco tópicos do Edital 295/2026.
3. **Obras literárias da UFMS**: lista do conteúdo programático do Vestibular
   2027 e as obras que aparecem nas provas (2026: *Água funda*, *Fiandeira*,
   Manoel de Barros).
4. **Redação UFMS**: os cinco tópicos de correção do Anexo Único do Edital
   295/2026 no ateliê de redação.
5. **Teoria da objetiva da UFMS** (`examTheory/ufms`): seis capítulos
   selecionados pela incidência de 2019 a 2026, calculada a partir do banco
   pelo mesmo critério de “O que mais cai”. Os tipos de cobrança citam as 35
   questões oficiais desses capítulos. Cada capítulo traz teoria, estratégia,
   exemplo resolvido e armadilhas.
   A Teoria por matéria também inclui um capítulo complementar de Biologia,
   Física, História, Inglês, Sociologia e Filosofia. Os anos vêm do banco
   oficial e esses capítulos ampliam a cobertura da Teoria sem alterar o
   critério da aba “O que mais cai”.
   A seção **Redação** reutiliza a estrutura da Famerp e traz cinco modelos
   autorais anotados pelos critérios da UFMS. Propostas conferidas nos
   cadernos oficiais de [2022](https://ingresso.ufms.br/files/2022/08/prova_vestibular_ufms_2022.pdf),
   [2023](https://ingresso.ufms.br/files/2022/12/PSV-UFMS-2023.pdf),
   [2024](https://ingresso.ufms.br/files/2023/12/PSV_UFMS_PB.pdf),
   [2025](https://ingresso.ufms.br/files/2025/05/Caderno-de-Prova-Vestibular-PSV-UFMS.pdf)
   e [2026](https://ingresso.ufms.br/files/2026/08/Vestibular_PSV_UFMS_2026.pdf).
6. **Fuvest, 2ª fase de Direito**: pedido da Ana Júlia em 01/12/2026, fazer
   pela 2ª fase da carreira de Direito o mesmo que foi feito pela Famerp
   (provas oficiais transcritas, estratégia, teoria, treino de discursivas).
   O caderno de Direito é Português no 1º dia e G01–G04, H01–H04 e M01–M04
   no 2º (Guia de Carreiras 2027).
   - 2026: as 22 discursivas no Treino de 2ª Fase
     (`discursiveFuvest2026.ts`, quatro delas já existentes em
     `discursiveQuestions.ts`), com critérios do corretor
     (`fuvestExpectedChecks.ts`) e nota de 0 a 5 (`discursiveScale.ts`).
   - Estratégia (`examPlaybooks`, banca Fuvest): regras do Guia de Provas
     2027, plano dos dois dias, foco por curso, o que cai em Português, G, H
     e M de 2023 a 2026 e os critérios da redação.
   - 2025: as 22 discursivas (`discursiveFuvest2025.ts`); o guia da banca
     diz quanto vale cada item em várias delas, registrado no `note`.
   - 2024: as 22 discursivas (`discursiveFuvest2024.ts`). M02 tem dado
     impossível na própria prova (preferências somam 110%); o enunciado diz
     isso e a resposta mostra as duas saídas que a banca aceitou.
   - 2023: as 22 discursivas (`discursiveFuvest2023.ts`). O caderno de
     abordagens esperadas desse ano traz as respostas como imagem; foram
     lidas por OCR e conferidas à vista.
   - Teoria (`examTheory/fuvest`): 11 temas das discursivas (Português,
     Geografia, História, Matemática), com os tipos de cobrança citando as
     88 questões. A objetiva da 1ª fase ainda não tem teoria por capítulo,
     e as redações-modelo da Fuvest (gêneros variados) ficam para depois.
7. **Direito nas outras bancas**: carreira de Direito da Fuvest (recorte da 2ª
   fase), Unesp Franca e pesos do ENEM/SISU. Revisar textos de tela que ainda
   dizem "Medicina" quando o perfil é Direito, a começar pelo recorte
   "Medicina" das Prioridades da Fuvest.

## Limites desta entrega

- O simulador pede escores, não acertos: média e desvio de cada área só são
  conhecidos depois da prova, e converter acertos com média inventada daria
  precisão falsa.
- Notas mínimas só de ampla concorrência: as modalidades de reserva mudaram
  de nome entre 2024 e 2025, sem tabela oficial de correspondência.
- Unifesp segue sem `courses`: não foi conferido se oferece Direito pela prova
  citada, e por isso aparece para os dois cursos.
