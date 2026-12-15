// Matemática nas discursivas da Unifesp (questões 16 a 20 do 2º dia), por
// tema recorrente nos cadernos de 2021 a 2026. A Unifesp gosta de contexto
// (streaming, apostas, palmeiras, aniversários) e de pedir **argumento**:
// "explique com argumentos lógicos", "prove que", "exiba um sistema". A
// resolução no espaço é obrigatória; resposta sem conta não é considerada.

import type { DiscursiveTheme } from '../types';

const md = String.raw;

export const unifespMatematica: DiscursiveTheme[] = [
  {
    id: 'unifesp-mat-probabilidade',
    subject: 'Matemática',
    title: 'Contagem, probabilidade e princípio da casa dos pombos',
    years: [2021, 2023, 2024, 2025, 2026],
    howItFalls: md`Caiu em cinco dos seis anos: sorteio de cartas com fórmula geral (2021), banda com quatro instrumentos e crescimento percentual das combinações (2023), probabilidade condicional numa tabela de turistas (2024), aniversariantes numa escola com 1 099 alunos (2025), caixa de prismas com quatro características (2026).`,
    explanation: md`### Princípio multiplicativo
Escolhas independentes em etapas: multiplique. Prismas com 2 materiais, 4 alturas, 4 cores e 5 bases: $2\cdot4\cdot4\cdot5 = 160$ prismas.

### Permutação, arranjo e combinação
- $P_n = n!$: ordenar todos.
- $A_{n,p} = \frac{n!}{(n-p)!}$: a ordem importa.
- $C_{n,p} = \binom{n}{p} = \frac{n!}{p!(n-p)!}$: a ordem não importa (comissões, sorteio de cartas).

Quatro músicos em quatro instrumentos distintos: $4! = 24$. Se um quinto instrumento entra e um músico pode ficar de fora, recalcule e compare: crescimento percentual $= \frac{\text{novo} - \text{antigo}}{\text{antigo}}\cdot100\%$.

### Probabilidade
$P = \frac{\text{casos favoráveis}}{\text{casos possíveis}}$, com casos equiprováveis.
- "Plástico mas não azul": $P(\text{plástico})\cdot P(\text{não azul}) = \tfrac{1}{2}\cdot\tfrac{3}{4}$ se as características são independentes.
- **Condicional**: $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$. "Sabendo que não é italiano": o espaço passa a ser só os não italianos. Na tabela, some a linha ou coluna que restou.
- Cartas: $P(\text{carta 1 entre as } m \text{ sorteadas de } n) = \frac{\binom{n-1}{m-1}}{\binom{n}{m}} = \frac{m}{n}$.

### Princípio da casa dos pombos
Se $N$ objetos vão para $k$ caixas, alguma caixa tem pelo menos $\lceil N/k \rceil$ objetos. 1 099 alunos em 366 dias: $1\,099 = 3\cdot366 + 1$, então algum dia tem pelo menos **4** aniversariantes. Para garantir 6 num dia: $5\cdot366 + 1 = 1\,831$ alunos. O argumento: "se cada dia tivesse no máximo 5, caberiam no máximo $5\cdot366 = 1\,830$ alunos".

### Escrever o argumento
A banca pede "argumentos lógicos": diga a hipótese contrária, mostre que ela leva a um número máximo menor que o real, e conclua.`,
    formulas: [
      { tex: md`C_{n,p} = \frac{n!}{p!\,(n-p)!}`, meaning: md`Combinação: escolhas sem ordem.` },
      { tex: md`P(A\mid B) = \frac{n(A\cap B)}{n(B)}`, meaning: md`Probabilidade condicional por contagem.` },
      { tex: md`\left\lceil \frac{N}{k} \right\rceil`, meaning: md`Casa dos pombos: mínimo garantido numa das $k$ caixas.` },
    ],
    applications: [
      md`**Genética**: probabilidade de genótipos é a mesma regra do produto.`,
      md`**Estatística**: tabelas de dupla entrada.`,
      md`**Computação**: contagem de senhas e combinações.`,
    ],
    strategy: [
      md`Decida se a ordem importa antes de escolher a fórmula.`,
      md`Em condicional, reescreva o espaço amostral restrito.`,
      md`Em "explique", escreva a frase do argumento, não só a conta.`,
    ],
    examples: [
      {
        title: 'Senhas',
        prompt: md`Quantas senhas de 3 letras distintas (26 letras) e 2 algarismos quaisquer?`,
        steps: [md`Letras: $26\cdot25\cdot24 = 15\,600$.`, md`Algarismos: $10\cdot10 = 100$.`, md`Total: $1\,560\,000$.`],
      },
      {
        title: 'Condicional',
        prompt: md`Numa turma, 12 meninas e 8 meninos; 5 meninas e 3 meninos usam óculos. Sorteado alguém de óculos, qual a chance de ser menina?`,
        steps: [md`Com óculos: 8.`, md`Meninas entre eles: 5.`, md`$P = 5/8$.`],
      },
    ],
    discursive: {
      prompt: md`Uma escola tem 800 alunos. a) Explique, com argumentos lógicos, por que pelo menos 3 fazem aniversário no mesmo dia (ano de 366 dias). b) Qual o número mínimo de alunos para garantir 4 aniversariantes no mesmo dia?`,
      modelAnswer: [
        md`a) Se cada dia tivesse no máximo 2 aniversariantes, caberiam no máximo $2\cdot366 = 732$ alunos. Como há 800 > 732, algum dia tem pelo menos 3.`,
        md`b) Com no máximo 3 por dia cabem $3\cdot366 = 1\,098$ alunos; o 1 099º obriga algum dia a ter 4. Mínimo: 1 099.`,
      ],
      scoring: [
        md`Argumento por contradição com o máximo.`,
        md`Comparação numérica explícita.`,
        md`Mínimo como máximo + 1.`,
      ],
    },
    traps: [
      { trap: md`Responder "por probabilidade é provável" num argumento de garantia.`, fix: md`Casa dos pombos dá certeza, não probabilidade.` },
      { trap: md`Usar arranjo quando a ordem não importa.`, fix: md`Sorteio de cartas e comissões são combinações.` },
      { trap: md`Usar o total da tabela no denominador da condicional.`, fix: md`O denominador é o grupo dado na condição.` },
    ],
    patterns: [
      {
        title: 'Contagem e probabilidade com características',
        questions: ['2021 q20', '2023 q20', '2026 q16'],
        asks: md`Conjunto formado por combinações de características ou sorteio: total de objetos, probabilidade de uma combinação, e uma fórmula ou um crescimento percentual quando algo muda.`,
        solve: [
          md`Princípio multiplicativo para o total.`,
          md`Casos favoráveis ÷ possíveis, ou produto de probabilidades independentes.`,
          md`Para fórmula geral, troque números por $n$, $m$, $k$ em combinações.`,
        ],
        distractors: md`A correção desconta fórmula sem justificativa e porcentagem calculada sobre o valor novo.`,
      },
      {
        title: 'Condicional e casa dos pombos',
        questions: ['2024 q20', '2025 q19'],
        asks: md`Tabela de dupla entrada com probabilidade simples e condicional, ou garantia de um mínimo de coincidências.`,
        solve: [
          md`Condicional: restrinja o espaço.`,
          md`Casa dos pombos: suponha o máximo por caixa e compare com o total.`,
        ],
        distractors: md`Resposta numérica sem o argumento não pontua o "explique".`,
      },
    ],
  },

  {
    id: 'unifesp-mat-geometria-plana',
    subject: 'Matemática',
    title: 'Geometria plana e trigonometria no triângulo',
    years: [2021, 2022, 2023, 2025, 2026],
    howItFalls: md`Polígonos regulares em sequência com seno tabelado (2021), círculo com cordas paralelas (2022), fio dobrado em ângulos retos (2023), lago cuja base é o polígono "UNIFESP" com ângulos dados (2025), segmento que corta um quadrado e quadrados na diagonal com tangente (2026).`,
    explanation: md`### Ferramentas
- **Pitágoras**: $a^2 = b^2 + c^2$.
- **Trigonometria no triângulo retângulo**: $\sin\theta = \frac{\text{op}}{\text{hip}}$, $\cos\theta = \frac{\text{adj}}{\text{hip}}$, $\tan\theta = \frac{\text{op}}{\text{adj}}$. Valores de 30°, 45°, 60° de cor.
- **Lei dos cossenos**: $a^2 = b^2 + c^2 - 2bc\cos A$; **lei dos senos**: $\frac{a}{\sin A} = 2R$.
- **Semelhança**: ângulos iguais ⇒ lados proporcionais; a razão das áreas é o **quadrado** da razão de semelhança.

### Círculo e cordas
A perpendicular do centro a uma corda a divide ao meio. Corda de 8 cm a 3 cm do centro: $R^2 = 4^2 + 3^2 = 25$, $R = 5$, área $25\pi$. Duas cordas paralelas: use um triângulo retângulo para cada corda com o mesmo $R$ e relacione as distâncias.

### Polígonos regulares
Ângulo interno: $\frac{(n-2)\cdot180°}{n}$. Apótema e raio saem de um triângulo isósceles central com ângulo $\frac{360°}{n}$.

### Áreas
Triângulo $\frac{b\,h}{2}$ ou $\frac{1}{2}ab\sin C$; trapézio $\frac{(B+b)h}{2}$; polígono irregular: **divida em triângulos e retângulos**.

### Quadrados na diagonal
Se a diagonal do quadrado ABCD passa pelo vértice comum de dois quadrados internos $Q_1$ e $Q_2$, os lados dos quadrados ficam em proporção com os segmentos determinados nos lados, e $\tan\alpha$ sai da razão entre lados. Área $Q_2 = 2\cdot$ área $Q_1$ ⇒ lados na razão $\sqrt{2}$.`,
    formulas: [
      { tex: md`a^2 = b^2 + c^2 - 2bc\cos A`, meaning: md`Lei dos cossenos.` },
      { tex: md`A = \tfrac{1}{2}\,a\,b\sin C`, meaning: md`Área de triângulo com dois lados e o ângulo entre eles.` },
      { tex: md`\frac{A_1}{A_2} = k^2`, meaning: md`Razão de áreas de figuras semelhantes, com $k$ a razão de semelhança.` },
    ],
    applications: [
      md`**Física**: decomposição de vetores e óptica geométrica.`,
      md`**Geometria espacial**: base de prismas e pirâmides.`,
      md`**Cotidiano**: terrenos, telhados, rampas.`,
    ],
    strategy: [
      md`Refaça a figura grande no rascunho e marque todas as medidas dadas.`,
      md`Procure o triângulo retângulo escondido (altura, apótema, perpendicular à corda).`,
      md`Dê a resposta com a unidade e o arredondamento pedidos.`,
    ],
    examples: [
      {
        title: 'Corda',
        prompt: md`Num círculo de raio 13, uma corda está a 5 do centro. Quanto mede?`,
        steps: [md`Metade: $\sqrt{169 - 25} = 12$.`, md`Corda: 24.`],
      },
      {
        title: 'Semelhança',
        prompt: md`Num triângulo de base 12 e altura 9, traça-se uma paralela à base a 3 do vértice. Área do triângulo pequeno?`,
        steps: [md`Razão de semelhança $3/9 = 1/3$.`, md`Área grande 54; pequena $54/9 = 6$.`],
      },
    ],
    discursive: {
      prompt: md`Um terreno tem a forma de um trapézio retângulo com bases 10 m e 16 m e lado oblíquo de 10 m. a) Qual a altura do terreno? b) Qual a área e o ângulo agudo do lado oblíquo com a base maior (use $\cos\theta$)?`,
      modelAnswer: [
        md`a) A diferença das bases é 6 m; com o lado oblíquo de 10: $h = \sqrt{100 - 36} = 8$ m.`,
        md`b) Área $= \frac{(16+10)\cdot8}{2} = 104$ m²; $\cos\theta = 6/10 = 0{,}6$ ⇒ $\theta \approx 53°$.`,
      ],
      scoring: [
        md`Triângulo retângulo destacado.`,
        md`Altura por Pitágoras.`,
        md`Área e ângulo com unidade.`,
      ],
    },
    traps: [
      { trap: md`Usar a razão de semelhança direto nas áreas.`, fix: md`Áreas: razão ao quadrado.` },
      { trap: md`Somar lados de polígono sem verificar o ângulo.`, fix: md`Ângulos dados mudam a projeção: use trigonometria.` },
      { trap: md`Arredondar no meio da conta.`, fix: md`Arredonde só no fim, com as casas pedidas.` },
    ],
    patterns: [
      {
        title: 'Figura com ângulos dados',
        questions: ['2021 q18', '2025 q17', '2026 q20'],
        asks: md`Polígonos com ângulos indicados ou quadrados apoiados numa diagonal: medidas de lados, distâncias, tangente de um ângulo, perímetro.`,
        solve: [
          md`Decomponha em triângulos retângulos.`,
          md`Use seno, cosseno e tangente dos ângulos dados.`,
          md`Relacione áreas e lados por razão de semelhança.`,
        ],
        distractors: md`A correção desconta valor aproximado sem as casas pedidas e uso de ângulo errado.`,
      },
      {
        title: 'Círculo, quadrados e segmentos',
        questions: ['2022 q16', '2023 q17', '2026 q18'],
        asks: md`Cordas num círculo, fio dobrado formando segmentos perpendiculares, segmento cortando um quadrado: raio, área, medidas e área de triângulo.`,
        solve: [
          md`Perpendicular do centro à corda e Pitágoras.`,
          md`Semelhança de triângulos formados pelo segmento.`,
          md`Áreas por decomposição.`,
        ],
        distractors: md`Respostas sem a figura auxiliar raramente chegam ao triângulo certo.`,
      },
    ],
  },

  {
    id: 'unifesp-mat-espacial',
    subject: 'Matemática',
    title: 'Geometria espacial: prismas, pirâmides e planificação',
    years: [2022, 2024, 2025],
    howItFalls: md`Prisma triangular regular com áreas da base e lateral (2022), pirâmide oblíqua com volume e planificação desenhada (2024), lago em forma de prisma com volume dado e altura pedida em centímetros (2025).`,
    explanation: md`### Prisma
$V = A_{\text{base}}\cdot h$. Área lateral: soma dos retângulos laterais (perímetro da base × altura, no prisma reto). Base triangular equilátera de lado $\ell$: $A = \frac{\ell^2\sqrt{3}}{4}$, altura do triângulo $\frac{\ell\sqrt3}{2}$.

### Pirâmide
$V = \frac{1}{3}A_{\text{base}}\cdot h$, com $h$ a distância **perpendicular** do vértice ao plano da base — vale também para a **oblíqua**. Base quadrada de lado 4 e altura 3 (dada por um ponto H fora do centro): $V = \frac{1}{3}\cdot16\cdot3 = 16$ cm³.

A **altura de cada face** (apótema da face) sai de um triângulo retângulo entre $h$ e a distância do pé da altura H à aresta da base. Numa pirâmide oblíqua, cada face tem altura diferente: calcule uma por uma.

### Planificação
Desenhe a base e, colada a cada aresta da base, a face lateral correspondente. A área da planificação é a **área total** da superfície.

### Unidades
1 m³ = 1 000 L; 1 m = 100 cm. Lago de volume em m³ com base em m²: $h = V/A$ em metros, depois converta.`,
    formulas: [
      { tex: md`V_{\text{prisma}} = A_b\,h`, meaning: md`Volume do prisma.` },
      { tex: md`V_{\text{pirâmide}} = \tfrac{1}{3}A_b\,h`, meaning: md`Volume da pirâmide, reta ou oblíqua.` },
      { tex: md`A_{\triangle\text{eq}} = \frac{\ell^2\sqrt{3}}{4}`, meaning: md`Área do triângulo equilátero.` },
    ],
    applications: [
      md`**Física**: densidade, empuxo e volume deslocado.`,
      md`**Química**: volume de recipientes e concentrações.`,
      md`**Engenharia**: reservatórios e telhados.`,
    ],
    strategy: [
      md`Ache a área da base com geometria plana antes do volume.`,
      md`Para alturas das faces, desenhe o triângulo retângulo com a altura da pirâmide.`,
    ],
    examples: [
      {
        title: 'Caixa d’água',
        prompt: md`Uma caixa em forma de prisma de base 2 m × 1,5 m contém 4 500 L. Qual a altura da água?`,
        steps: [md`4 500 L = 4,5 m³.`, md`$h = 4{,}5/3 = 1{,}5$ m.`],
      },
    ],
    discursive: {
      prompt: md`Uma pirâmide regular tem base quadrada de lado 6 cm e altura 4 cm. a) Calcule o volume. b) Calcule a altura de uma face lateral e a área total da planificação.`,
      modelAnswer: [
        md`a) $V = \tfrac{1}{3}\cdot36\cdot4 = 48$ cm³.`,
        md`b) Apótema da face: $\sqrt{4^2 + 3^2} = 5$ cm; cada face $= \tfrac{6\cdot5}{2} = 15$ cm²; total $= 36 + 4\cdot15 = 96$ cm².`,
      ],
      scoring: [
        md`Volume com 1/3.`,
        md`Apótema por Pitágoras com metade do lado.`,
        md`Área total somando base e faces.`,
      ],
    },
    traps: [
      { trap: md`Esquecer o 1/3 na pirâmide.`, fix: md`Pirâmide e cone têm 1/3 do prisma e cilindro.` },
      { trap: md`Usar a aresta lateral como altura.`, fix: md`Altura é perpendicular à base.` },
      { trap: md`Converter m³ para cm com fator 100.`, fix: md`Converta a altura em metros para centímetros (×100); volumes usam ×10⁶.` },
    ],
    patterns: [
      {
        title: 'Volume e áreas de sólidos',
        questions: ['2022 q20', '2024 q18', '2025 q17'],
        asks: md`Prisma ou pirâmide (inclusive oblíqua) com medidas da base: áreas das bases e lateral, volume, altura a partir do volume e planificação desenhada.`,
        solve: [
          md`Área da base com geometria plana.`,
          md`Volume: prisma $A_bh$; pirâmide $\tfrac13 A_bh$.`,
          md`Alturas das faces por Pitágoras com a altura do sólido.`,
          md`Planificação: base + faces coladas às arestas.`,
        ],
        distractors: md`A correção desconta volume sem 1/3 e planificação com faces soltas.`,
      },
    ],
  },

  {
    id: 'unifesp-mat-analitica',
    subject: 'Matemática',
    title: 'Geometria analítica: retas, circunferência e parábola',
    years: [2021, 2022, 2024],
    howItFalls: md`Quadrados no plano cartesiano com áreas e circunferência pelo centro e raio (2021), duas retas que formam 30° com equação da reta (2022), parábola definida por foco e diretriz $y = x$ (2024).`,
    explanation: md`### Reta
Coeficiente angular $m = \tan\theta = \frac{\Delta y}{\Delta x}$. Equação pelo ponto $(x_0, y_0)$: $y - y_0 = m(x - x_0)$. Retas paralelas: mesmo $m$; perpendiculares: $m_1 m_2 = -1$. Se uma reta tem inclinação $\theta$ e a outra forma 30° com ela, a outra tem inclinação $\theta \pm 30°$.

### Distâncias
Entre pontos: $d = \sqrt{(\Delta x)^2 + (\Delta y)^2}$. Ponto médio: média das coordenadas. De ponto a reta $ax + by + c = 0$:
$$d = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}$$

### Circunferência
$(x - a)^2 + (y - b)^2 = r^2$, centro $(a, b)$. Por três pontos: o centro é a interseção das mediatrizes.

### Parábola por foco e diretriz
Lugar dos pontos equidistantes do foco $F$ e da diretriz $d$: $d_{P,F} = d_{P,d}$. O **vértice** é o ponto médio entre o foco e o pé da perpendicular do foco à diretriz. Com $F = (4, -4)$ e $d: y = x$, o pé da perpendicular é a origem, e $V = (2, -2)$.
Para a equação, iguale $\sqrt{(x-4)^2 + (y+4)^2} = \frac{|x - y|}{\sqrt2}$, eleve ao quadrado e simplifique.

### Área por coordenadas
Polígono com vértices conhecidos: decompor em retângulos e triângulos ou usar o determinante $\frac{1}{2}|\det|$.`,
    formulas: [
      { tex: md`y - y_0 = m(x - x_0)`, meaning: md`Equação da reta por ponto e coeficiente angular.` },
      { tex: md`d_{P,r} = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2+b^2}}`, meaning: md`Distância de ponto a reta.` },
      { tex: md`(x-a)^2 + (y-b)^2 = r^2`, meaning: md`Circunferência de centro $(a,b)$ e raio $r$.` },
    ],
    applications: [
      md`**Física**: gráficos de movimento e trajetórias parabólicas.`,
      md`**Funções**: interseção de gráficos (2026 q19).`,
      md`**Óptica**: foco de espelho parabólico.`,
    ],
    strategy: [
      md`Marque no plano todos os pontos dados antes de calcular.`,
      md`Use a definição (distâncias iguais) quando a curva é dada por propriedade.`,
    ],
    examples: [
      {
        title: 'Reta a 30°',
        prompt: md`Uma reta passa por $(2, 4)$ e tem inclinação 60°. Qual a equação de outra reta pelo mesmo ponto que forma 30° com ela e tem inclinação menor?`,
        steps: [md`Inclinação $60° - 30° = 30°$, $m = \tfrac{\sqrt3}{3}$.`, md`$y - 4 = \tfrac{\sqrt3}{3}(x - 2)$.`],
      },
    ],
    discursive: {
      prompt: md`Uma parábola tem foco $F = (0, 2)$ e diretriz $y = -2$. a) Determine o vértice. b) Determine a equação da parábola pela definição.`,
      modelAnswer: [
        md`a) O vértice é o ponto médio entre o foco e a diretriz na vertical: $V = (0, 0)$.`,
        md`b) $\sqrt{x^2 + (y-2)^2} = |y + 2|$ ⇒ $x^2 + y^2 - 4y + 4 = y^2 + 4y + 4$ ⇒ $x^2 = 8y$, ou $y = \frac{x^2}{8}$.`,
      ],
      scoring: [
        md`Vértice como ponto médio.`,
        md`Igualdade de distâncias montada.`,
        md`Equação simplificada.`,
      ],
    },
    traps: [
      { trap: md`Esquecer o módulo na distância à reta.`, fix: md`Distância é sempre positiva.` },
      { trap: md`Achar o vértice no ponto médio entre foco e origem sem conferir.`, fix: md`É o ponto médio entre o foco e o pé da perpendicular à diretriz.` },
    ],
    patterns: [
      {
        title: 'Retas, circunferência e parábola no plano',
        questions: ['2021 q17', '2022 q17', '2024 q17'],
        asks: md`Figuras no plano cartesiano: áreas de triângulos por coordenadas, centro e raio de circunferência, equação de reta com ângulo dado, vértice e equação de parábola por foco e diretriz.`,
        solve: [
          md`Coordenadas de cada ponto relevante.`,
          md`Reta: $m = \tan\theta$ e ponto.`,
          md`Circunferência: centro e raio.`,
          md`Parábola: $d_{P,F} = d_{P,d}$ ao quadrado.`,
        ],
        distractors: md`A correção desconta equação sem simplificação e confusão entre ângulo da reta e ângulo entre retas.`,
      },
    ],
  },

  {
    id: 'unifesp-mat-funcoes',
    subject: 'Matemática',
    title: 'Funções, equações e inequações',
    years: [2021, 2022, 2023, 2025, 2026],
    howItFalls: md`Lei de Kleiber, função potência (2021), fios de cabelo ao longo do tempo, função exponencial (2022), onda modelada por seno e compra de figurinhas com sistema e equação do 2º grau (2023), planos de streaming com inequação afim e quadrática e função trigonométrica com identidade e mínimo (2025), função definida por partes com imagem e valor (2026).`,
    explanation: md`### Afim e comparação de planos
Plano com taxa fixa + valor por uso: $f(n) = a + bn$. "Plano I mais vantajoso": monte $f_I(n) < f_{II}(n)$ e resolva. Com $286 + 9n < 16{,}5n$: $n > 38{,}1$, ou seja, a partir de 39 filmes.

### Quadrática
$ax^2 + bx + c = 0$, $\Delta = b^2 - 4ac$, $x = \frac{-b \pm \sqrt\Delta}{2a}$. Vértice $x_v = -\frac{b}{2a}$. Inequação: estude o sinal da parábola entre as raízes. "Gasto maior que $n^2$": $286 + 9n > n^2$ ⇒ $n^2 - 9n - 286 < 0$ ⇒ entre as raízes $-13$ e $22$ ⇒ $n < 22$ (com $n \geq 0$).

### Sistemas de enunciado
Traduza cada frase em uma equação. "Se custasse 35 centavos a menos, compraria 4 a mais com o mesmo dinheiro": $xy = (x+4)(y - 0{,}35)$.

### Exponencial e potência
- Exponencial: $N(t) = N_0\cdot q^t$ (perde 10% ao ano: $q = 0{,}9$).
- Potência: $T = k\,M^{p}$ (Kleiber, $p = 3/4$). Ache $k$ substituindo um par conhecido: $600 = k\cdot16^{3/4} = 8k$ ⇒ $k = 75$.
- Logaritmo para isolar o expoente: $\log(a^b) = b\log a$.

### Trigonométrica
$f(x) = m + A\sin(nx)$: $m$ desloca verticalmente (linha média), $A$ é a amplitude, período $= \frac{2\pi}{n}$. Crista $= m + A$; comprimento da onda = período. Identidades: $\sin^2 + \cos^2 = 1$, $\sin 2x = 2\sin x\cos x$, $\cos 2x = 1 - 2\sin^2 x$.

### Definida por partes
Cada trecho vale num intervalo. A **imagem** é a união das imagens dos trechos; para achar constantes, use os dados ($f(9) = 3$) e a continuidade no ponto de troca, se houver. Interseção de $g(x) = -x + 2$ e $h(x) = x - 6$: $-x + 2 = x - 6$ ⇒ $x = 4$.`,
    formulas: [
      { tex: md`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, meaning: md`Raízes da equação do 2º grau.` },
      { tex: md`N(t) = N_0\,q^{t}`, meaning: md`Função exponencial; $q = 1 + i$ ou $1 - i$.` },
      { tex: md`T = \frac{2\pi}{n}`, meaning: md`Período de $\sin(nx)$.` },
    ],
    applications: [
      md`**Física**: ondas (seno) e decaimento (exponencial).`,
      md`**Biologia**: taxa metabólica e crescimento de populações.`,
      md`**Economia**: comparação de planos e tarifas.`,
    ],
    strategy: [
      md`Escreva a função ou a equação com nome das variáveis e unidade.`,
      md`Em inequação com contexto, interprete a resposta (número inteiro de filmes, tempo positivo).`,
      md`Em "prove que", parta de um lado e chegue ao outro com identidades.`,
    ],
    examples: [
      {
        title: 'Tarifas',
        prompt: md`Táxi A: R$ 5 + R$ 3/km. Táxi B: R$ 2 + R$ 3,50/km. A partir de quantos km A é mais barato?`,
        steps: [md`$5 + 3d < 2 + 3{,}5d$.`, md`$3 < 0{,}5d$ ⇒ $d > 6$ km.`],
      },
      {
        title: 'Seno',
        prompt: md`$f(x) = 2 + 3\sin\left(\tfrac{\pi}{4}x\right)$. Crista e período?`,
        steps: [md`Crista: $2 + 3 = 5$.`, md`Período: $\frac{2\pi}{\pi/4} = 8$.`],
      },
    ],
    discursive: {
      prompt: md`Uma academia cobra R$ 120 de matrícula e R$ 60 por mês; outra não cobra matrícula e cobra R$ 80 por mês. a) A partir de quantos meses a primeira é mais vantajosa? b) Por quantos meses o gasto total na primeira é maior que $10$ vezes o quadrado do número de meses?`,
      modelAnswer: [
        md`a) $120 + 60n < 80n$ ⇒ $n > 6$: a partir de 7 meses.`,
        md`b) $120 + 60n > 10n^2$ ⇒ $n^2 - 6n - 12 < 0$; raízes $3 \pm \sqrt{21}$, a positiva ≈ 7,6. Para $n$ inteiro positivo: até 7 meses.`,
      ],
      scoring: [
        md`Inequação afim montada e resolvida.`,
        md`Inequação quadrática com estudo de sinal.`,
        md`Interpretação inteira no contexto.`,
      ],
    },
    traps: [
      { trap: md`Dar a resposta não inteira num contexto de contagem.`, fix: md`Arredonde conforme a desigualdade (a partir de 39 filmes, não 38,1).` },
      { trap: md`Estudar o sinal da parábola de fora para dentro.`, fix: md`Com $a > 0$, a expressão é negativa entre as raízes.` },
      { trap: md`Confundir amplitude com crista no seno deslocado.`, fix: md`Crista = linha média + amplitude.` },
    ],
    patterns: [
      {
        title: 'Inequações e equações de contexto',
        questions: ['2023 q19', '2025 q16'],
        asks: md`Situação de compra ou de planos: montar sistema, chegar à equação do 2º grau, resolver inequação afim e quadrática e interpretar.`,
        solve: [
          md`Traduza cada frase em equação.`,
          md`Isole e resolva; estude o sinal da quadrática.`,
          md`Interprete com números inteiros e positivos.`,
        ],
        distractors: md`A correção desconta sistema sem as duas equações e resposta sem interpretação.`,
      },
      {
        title: 'Modelos: exponencial, potência, seno e por partes',
        questions: ['2021 q19', '2022 q19', '2023 q18', '2025 q20', '2026 q19'],
        asks: md`Fenômeno modelado por função: constante a partir de um par de valores, valor num instante, parâmetros de seno pelo gráfico, prova de identidade e valor mínimo, imagem e valor de função por partes.`,
        solve: [
          md`Substitua o par conhecido para a constante.`,
          md`Seno: linha média, amplitude e período lidos no gráfico.`,
          md`Identidades para a prova; mínimo pelo gráfico ou pelo vértice.`,
          md`Por partes: imagem de cada trecho e união.`,
        ],
        distractors: md`Respostas que trocam período por frequência ou ignoram o domínio de cada trecho perdem o item.`,
      },
    ],
  },

  {
    id: 'unifesp-mat-aritmetica',
    subject: 'Matemática',
    title: 'Porcentagem, notação científica, estimativa, sequências e estatística',
    years: [2021, 2022, 2023, 2024, 2025, 2026],
    howItFalls: md`Todo ano há uma questão de **número no mundo real**: custos de leitos de UTI (2021), composição do preço da gasolina (2022), massa do coração do beija-flor com balança de precisão (2023), jardineiro regando palmeiras e função em linguagem de programação (2024), gasto com apostas em notação científica (2025), pontos de um time com média e progressão aritmética (2026).`,
    explanation: md`### Porcentagem
$p\%$ de $x$ = $\frac{p}{100}x$. Aumento de $i$: $\times(1+i)$; desconto: $\times(1-i)$. Parte de um total: $\frac{\text{parte}}{\text{total}}\cdot100\%$.

### Notação científica
$a\cdot10^n$ com $1 \leq a < 10$. 68 bilhões em 365 dias: $\frac{6{,}8\cdot10^{10}}{3{,}65\cdot10^{2}} \approx 1{,}86\cdot10^{8}$ reais/dia. 0,22% de 10,8 trilhões: $2{,}2\cdot10^{-3}\cdot1{,}08\cdot10^{13} \approx 2{,}38\cdot10^{10}$.

### Estimativa e precisão
Uma balança com leitura de 0,1 g tem incerteza: a diferença entre duas pesagens pode estar entre a diferença mínima e a máxima. "Maior valor possível" = considerar o extremo das incertezas a favor.

### Sequências
- PA: $a_n = a_1 + (n-1)r$; soma $S_n = \frac{(a_1 + a_n)n}{2}$.
- PG: $a_n = a_1 q^{n-1}$.
Total dos 10 últimos jogos em PA de razão 6 igual ao total dos 10 primeiros: $S = 10a_1 + 45\cdot6$; iguale e ache $a_1$.

### Estatística
Média $= \frac{\text{soma}}{n}$; mediana: valor do meio ordenado; moda: o mais frequente.

### Algoritmos
Leia o código como uma receita: simule passo a passo com um exemplo pequeno, anotando o valor de cada variável em cada linha. A função "Leia" conta repetições consecutivas: $511155$ → "um 5, três 1, dois 5" → $153125$.

### Otimização por padrão
Jardineiro com balde que rega até 3 palmeiras: liste os casos pequenos (4 palmeiras, 5 palmeiras), ache o padrão e generalize.`,
    formulas: [
      { tex: md`S_n = \frac{(a_1 + a_n)\,n}{2}`, meaning: md`Soma de PA.` },
      { tex: md`V_{\text{final}} = V_0\,(1 \pm i)`, meaning: md`Aumento ou desconto percentual.` },
    ],
    applications: [
      md`**Química e Física**: notação científica e algarismos significativos.`,
      md`**Biologia**: proporções e estimativas de massa.`,
      md`**Redação**: dados numéricos como repertório.`,
    ],
    strategy: [
      md`Escreva os números em notação científica antes de dividir ou multiplicar.`,
      md`Em sequência ou algoritmo, teste casos pequenos.`,
      md`Arredonde só no fim, nas casas pedidas.`,
    ],
    examples: [
      {
        title: 'Notação científica',
        prompt: md`Um país gasta 3,6 bilhões de reais por ano com um programa. Quanto por dia (365 dias)?`,
        steps: [md`$\frac{3{,}6\cdot10^9}{3{,}65\cdot10^2} \approx 0{,}986\cdot10^7$.`, md`$\approx 9{,}9\cdot10^6$ reais/dia.`],
      },
      {
        title: 'PA',
        prompt: md`Um atleta corre 2 km no 1º dia e aumenta 0,5 km por dia. Total em 10 dias?`,
        steps: [md`$a_{10} = 2 + 9\cdot0{,}5 = 6{,}5$.`, md`$S = \frac{(2 + 6{,}5)\cdot10}{2} = 42{,}5$ km.`],
      },
    ],
    discursive: {
      prompt: md`Em 10 jogos um time fez 60, 72, 58, 80, 75, 64, 90, 55, 70 e 76 pontos. a) Qual a média? Em quantos jogos fez mais que a média? b) Nos 10 jogos seguintes os pontos formaram uma PA de razão 4 com o mesmo total. Quantos pontos fez no 11º jogo?`,
      modelAnswer: [
        md`a) Soma 700, média 70. Mais que 70: 72, 80, 75, 90, 76 — 5 jogos.`,
        md`b) $10a_1 + 45\cdot4 = 700$ ⇒ $10a_1 = 520$ ⇒ $a_1 = 52$ pontos.`,
      ],
      scoring: [
        md`Média e contagem.`,
        md`Soma da PA montada.`,
        md`Primeiro termo.`,
      ],
    },
    traps: [
      { trap: md`Esquecer de ajustar a mantissa para ficar entre 1 e 10.`, fix: md`$18{,}6\cdot10^7 = 1{,}86\cdot10^8$.` },
      { trap: md`Contar "maior ou igual" quando se pede "maior".`, fix: md`Leia a desigualdade do enunciado.` },
      { trap: md`Somar porcentagens de bases diferentes.`, fix: md`Converta para valores antes de somar.` },
    ],
    patterns: [
      {
        title: 'Números do mundo real',
        questions: ['2021 q16', '2022 q18', '2023 q16', '2025 q18'],
        asks: md`Tabela, infográfico ou notícia: porcentagens, valores com casas decimais pedidas, estimativa com precisão de instrumento, notação científica.`,
        solve: [
          md`Extraia os números com unidade.`,
          md`Porcentagem como fração do total certo.`,
          md`Notação científica com mantissa entre 1 e 10.`,
          md`Arredonde nas casas pedidas.`,
        ],
        distractors: md`A correção desconta resposta fora da notação pedida e porcentagem sobre a base errada.`,
      },
      {
        title: 'Sequências, estatística e algoritmos',
        questions: ['2024 q16', '2024 q19', '2026 q17'],
        asks: md`Padrão numérico (caminhada mínima, pontos em PA), média de um conjunto e a saída de uma função escrita em linguagem de programação.`,
        solve: [
          md`Teste casos pequenos e generalize.`,
          md`PA: termo geral e soma.`,
          md`Algoritmo: simule linha por linha com variáveis anotadas.`,
        ],
        distractors: md`Respostas sem a simulação ou sem o padrão explicado perdem o item b.`,
      },
    ],
  },
];
