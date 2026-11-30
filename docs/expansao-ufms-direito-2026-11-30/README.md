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

1. **Banco de questões UFMS.** Transcrever as provas oficiais 2018–2026
   (cadernos públicos em ingresso.ufms.br/vestibular; cerca de 540 objetivas),
   com o gabarito definitivo de cada ano. Questão sem gabarito oficial
   localizado não entra. Figuras recortadas da prova oficial passam por
   `scripts/conferir-marca-dagua.py` mesmo sem marca esperada.
   Com isso a UFMS ganha `questionBoard`, Simulado e Prioridades.
2. **Estratégia da UFMS** (`examPlaybooks`): tese, plano do dia e como cada
   área cobra, escritos a partir das questões transcritas, como na Famerp.
   Precisa dizer o que muda entre Medicina e Direito, porque os pesos mudam.
3. **Obras literárias da UFMS**: lista do conteúdo programático do Vestibular
   2027 e as obras que aparecem nas provas (2026: *Água funda*, *Fiandeira*,
   Manoel de Barros).
4. **Redação UFMS**: os cinco tópicos de correção do Anexo Único do Edital
   295/2026 no ateliê de redação.
5. **Incidência e teoria** (`incidence/ufms.json`, `examTheory/ufms`), depois
   do banco.
6. **Direito nas outras bancas**: carreira de Direito da Fuvest (recorte da 2ª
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
