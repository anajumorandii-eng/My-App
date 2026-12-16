// Física nas discursivas da Unifesp (questões 11 a 15 do 2º dia), por tema
// recorrente nos cadernos de 2021 a 2026. A ordem da prova quase não muda:
// 11 mecânica, 12 termologia, 13 óptica ou estática, 14 ondas, 15
// eletricidade. Cada item pede um ou dois números com unidade dada: a
// resolução no espaço é obrigatória, sem ela a resposta não é considerada.

import type { DiscursiveTheme } from '../types';

const md = String.raw;

export const unifespFisica: DiscursiveTheme[] = [
  {
    id: 'unifesp-fis-mecanica',
    subject: 'Física',
    title: 'Mecânica: cinemática, dinâmica, energia e colisões',
    years: [2021, 2022, 2023, 2025],
    howItFalls: md`A questão 11 é mecânica em quase todos os anos: queda de um gato do telhado (2021), jipe puxando reboque (2021), avião freando na área de escape (2022), cápsula suborbital (2022), bola chutada numa encosta (2023), colisão elástica na sinuca (2025). Pede **energia, velocidade, tempo e força** em sequência.`,
    explanation: md`### Cinemática
- MU: $s = s_0 + vt$.
- MUV: $v = v_0 + at$, $s = s_0 + v_0t + \tfrac{at^2}{2}$, **Torricelli** $v^2 = v_0^2 + 2a\Delta s$ (quando o tempo não aparece).
- Conversão: km/h ÷ 3,6 = m/s.
- **Queda livre** de altura $h$: $v = \sqrt{2gh}$, $t = \sqrt{2h/g}$.
- **Lançamento oblíquo**: decomponha. Horizontal com velocidade constante $v_0\cos\theta$; vertical com aceleração $g$ e $v_{0y} = v_0\sin\theta$.

### Dinâmica
2ª lei: $F_R = m\,a$. Para um conjunto puxado (jipe + reboque), primeiro a aceleração do **conjunto** ($a = F/(m_1+m_2)$), depois isole o corpo que interessa: a tração no engate é a força que acelera **só o reboque**: $T = m_{\text{reboque}}\cdot a$.

Frenagem só por forças resistivas: $F = m\,|a|$, com $a$ tirado de Torricelli.

### Energia
- $E_c = \tfrac{mv^2}{2}$, $E_p = mgh$.
- Sem atrito, $E_m = E_c + E_p$ se conserva.
- **Teorema da energia cinética**: $\tau_{\text{total}} = \Delta E_c$.
- Trabalho do peso: $\tau_P = \pm mgh$ (positivo descendo, negativo subindo), independente da trajetória.

### Quantidade de movimento e colisões
$\vec{Q} = m\vec{v}$ se conserva em colisões (forças internas). **Elástica** também conserva energia cinética. Caso clássico: massas iguais, uma parada, colisão elástica **oblíqua** → as bolas saem **perpendiculares** entre si, e as velocidades obedecem $v_B^2 = v_1^2 + v_2^2$ e $\vec{v}_B = \vec{v}_1 + \vec{v}_2$ (triângulo retângulo). Colisão frontal elástica com massas iguais: as velocidades **trocam**.

### Resolver com o tempo
Velocidade constante após a colisão: $t = d/v$. Reflexão elástica numa tabela mantém o módulo da velocidade.`,
    formulas: [
      { tex: md`v^2 = v_0^2 + 2a\Delta s`, meaning: md`Torricelli: MUV sem tempo.` },
      { tex: md`\tau_{\text{total}} = \Delta E_c`, meaning: md`Teorema da energia cinética.` },
      { tex: md`m_1\vec{v}_1 + m_2\vec{v}_2 = m_1\vec{v}_1\,' + m_2\vec{v}_2\,'`, meaning: md`Conservação da quantidade de movimento.` },
    ],
    applications: [
      md`**Segurança**: área de escape, cinto e airbag (impulso).`,
      md`**Esporte**: lançamentos e colisões.`,
      md`**Biologia**: energia e potência metabólica.`,
    ],
    strategy: [
      md`Desenhe as forças e escolha o sistema antes de escrever $F = ma$.`,
      md`Prefira energia quando não pedem tempo; cinemática quando pedem.`,
      md`Escreva a resposta com a unidade pedida no enunciado.`,
    ],
    examples: [
      {
        title: 'Frenagem',
        prompt: md`Um carro de 1 000 kg a 72 km/h para em 40 m. Qual a força de frenagem média?`,
        steps: [md`72 km/h = 20 m/s.`, md`$0 = 400 + 2a\cdot40$ ⇒ $a = -5$ m/s².`, md`$F = 1\,000\cdot5 = 5\,000$ N.`],
      },
      {
        title: 'Colisão a 90°',
        prompt: md`Uma bola a 5 m/s bate de raspão numa igual parada (elástica). A parada sai a 3 m/s. E a outra?`,
        steps: [md`Saem perpendiculares: $25 = 9 + v^2$.`, md`$v = 4$ m/s.`],
      },
    ],
    discursive: {
      prompt: md`Um caminhão de 4 000 kg puxa um trailer de 1 000 kg com força motora de 10 000 N, sem atrito. a) Qual a aceleração do conjunto e a tração no engate? b) Partindo do repouso, que velocidade o conjunto atinge após 50 m, e qual a energia cinética do trailer nesse instante?`,
      modelAnswer: [
        md`a) $a = 10\,000/5\,000 = 2$ m/s²; $T = 1\,000\cdot2 = 2\,000$ N.`,
        md`b) $v^2 = 0 + 2\cdot2\cdot50 = 200$ ⇒ $v \approx 14{,}1$ m/s; $E_c = \tfrac{1\,000\cdot200}{2} = 1{,}0\cdot10^5$ J.`,
      ],
      scoring: [
        md`Aceleração do conjunto.`,
        md`Tração isolando o trailer.`,
        md`Torricelli e energia cinética com unidade.`,
      ],
    },
    traps: [
      { trap: md`Calcular a tração com a massa do conjunto.`, fix: md`A tração acelera só o corpo puxado.` },
      { trap: md`Somar módulos de velocidades na colisão oblíqua.`, fix: md`Some vetores: em ângulo reto, Pitágoras.` },
      { trap: md`Esquecer de converter km/h.`, fix: md`Divida por 3,6.` },
    ],
    patterns: [
      {
        title: 'Energia e trabalho do peso',
        questions: ['2021 q11', '2022 q12', '2023 q11'],
        asks: md`Corpo que cai, sobe ou é lançado: energia potencial ou cinética em dois pontos, velocidade de chegada, trabalho do peso e tempo de voo.`,
        solve: [
          md`$E_p = mgh$ e $E_c = mv^2/2$ nos pontos pedidos.`,
          md`Conservação da energia mecânica sem atrito.`,
          md`$\tau_P = mgh$ com sinal.`,
          md`Tempo pela componente vertical.`,
        ],
        distractors: md`A correção desconta energia sem unidade e sinal do trabalho trocado.`,
      },
      {
        title: 'Segunda lei e frenagem',
        questions: ['2021 q12', '2022 q11'],
        asks: md`Conjunto de corpos acelerado por uma força, ou veículo que freia numa distância: aceleração, tração e força resistiva.`,
        solve: [
          md`$a$ do conjunto ou por Torricelli.`,
          md`Tração: isole o corpo puxado.`,
          md`Força resistiva = $m|a|$.`,
        ],
        distractors: md`Respostas sem conversão de unidade ou com a massa errada no sistema perdem o item.`,
      },
      {
        title: 'Colisão e movimento após o choque',
        questions: ['2025 q11'],
        asks: md`Colisão elástica de massas iguais com saída perpendicular e cálculo de tempos até pontos da mesa.`,
        solve: [
          md`Conservação vetorial da quantidade de movimento.`,
          md`Ângulo de 90° entre as saídas; decomponha.`,
          md`$t = d/v$ em cada trecho.`,
        ],
        distractors: md`A banca desconta velocidades somadas como escalares.`,
      },
    ],
  },

  {
    id: 'unifesp-fis-estatica-hidro',
    subject: 'Física',
    title: 'Estática e hidrostática: torque, pressão e empuxo',
    years: [2023, 2024, 2026],
    howItFalls: md`Pessoa sobre tábua presa por um pino na borda de um tanque (2023), caixa sobre barra articulada presa por corrente (2024), densidade da água do mar que muda com a pressão, profundidade e empuxo num submarino (2026).`,
    explanation: md`### Equilíbrio de corpo extenso
Duas condições: **soma das forças nula** e **soma dos momentos (torques) nula** em relação a qualquer ponto.
$$M = F\cdot d$$
$d$ é o **braço**: a distância **perpendicular** do ponto de giro à linha de ação da força. Escolha o polo no ponto onde há força desconhecida (pino, articulação): o momento dela é zero e a equação fica com uma incógnita.

Exemplo: pessoa de 700 N a 2 m do pino; a tábua apoia-se num suporte a 0,5 m do pino. Momentos no pino: $N\cdot0{,}5 = 700\cdot2$ ⇒ $N = 2\,800$ N. Forças: o pino faz $2\,800 - 700 = 2\,100$ N para baixo.

Barra inclinada: o braço do peso é a distância **horizontal** do ponto de apoio até a vertical do peso ($d = L\cos\theta$).

### Hidrostática
- Pressão: $p = F/A$; numa coluna de líquido, **Stevin**: $p = p_0 + d\,g\,h$. A pressão só da água é $dgh$.
- **Empuxo** (Arquimedes): $E = d_{\text{líq}}\cdot g\cdot V_{\text{submerso}}$.
- Flutuação em equilíbrio: $E = P$.
- Se a densidade do líquido varia com a pressão, leia no gráfico a densidade correspondente e use-a no empuxo.

Densidade da água do mar ≈ 1 025 a 1 035 kg/m³; 1 atm ≈ $10^5$ Pa ≈ 10 m de água.`,
    formulas: [
      { tex: md`\sum \vec{F} = 0,\quad \sum M = 0`, meaning: md`Equilíbrio de corpo extenso.` },
      { tex: md`p = p_0 + d\,g\,h`, meaning: md`Lei de Stevin.` },
      { tex: md`E = d_{\text{líq}}\,g\,V_{\text{sub}}`, meaning: md`Empuxo de Arquimedes.` },
    ],
    applications: [
      md`**Corpo humano**: músculos como alavancas (bíceps).`,
      md`**Medicina**: pressão arterial e mergulho.`,
      md`**Química**: densidade e unidades de pressão.`,
    ],
    strategy: [
      md`Desenhe todas as forças, inclusive a do pino, com o ponto de aplicação.`,
      md`Polo no ponto de força desconhecida.`,
      md`Use o braço perpendicular, não o comprimento da barra.`,
    ],
    examples: [
      {
        title: 'Gangorra',
        prompt: md`Uma criança de 300 N senta a 2 m do apoio. Onde deve sentar outra de 400 N para equilibrar?`,
        steps: [md`$300\cdot2 = 400\cdot d$.`, md`$d = 1{,}5$ m do outro lado.`],
      },
    ],
    discursive: {
      prompt: md`Um mergulhador está a 30 m de profundidade no mar (densidade 1 030 kg/m³, g = 10 m/s²). a) Qual a pressão exercida só pela água? b) Qual o empuxo sobre um cilindro de ar de 0,012 m³ totalmente submerso?`,
      modelAnswer: [
        md`a) $p = dgh = 1\,030\cdot10\cdot30 \approx 3{,}1\cdot10^5$ Pa.`,
        md`b) $E = 1\,030\cdot10\cdot0{,}012 \approx 124$ N.`,
      ],
      scoring: [
        md`Stevin sem a pressão atmosférica.`,
        md`Empuxo com volume submerso e unidade.`,
      ],
    },
    traps: [
      { trap: md`Usar o comprimento da barra inclinada como braço.`, fix: md`Braço é a distância perpendicular à linha de ação.` },
      { trap: md`Somar a pressão atmosférica quando se pede só a da água.`, fix: md`Leia: "pressão hidrostática" é $dgh$.` },
      { trap: md`Usar a densidade do corpo no empuxo.`, fix: md`Empuxo usa a densidade do líquido.` },
    ],
    patterns: [
      {
        title: 'Torques em barra com apoio',
        questions: ['2023 q13', '2024 q11'],
        asks: md`Corpo sobre tábua ou barra presa por pino ou articulação: força do corpo, tração da corrente e força do pino, na horizontal e depois inclinada.`,
        solve: [
          md`Soma dos momentos em torno do pino.`,
          md`Soma das forças para achar a reação do pino.`,
          md`Na barra inclinada, recalcule os braços com cosseno.`,
        ],
        distractors: md`A banca desconta força do pino com sentido errado e braço tomado como comprimento.`,
      },
      {
        title: 'Pressão, profundidade e empuxo',
        questions: ['2026 q11'],
        asks: md`Gráfico de densidade da água em função da pressão: profundidade para uma densidade e empuxo num submarino submetido a uma pressão.`,
        solve: [
          md`Leia a pressão no gráfico e use $p = dgh$ (com a densidade média adequada).`,
          md`Leia a densidade na pressão dada e calcule $E = dgV$.`,
        ],
        distractors: md`Usar 1 000 kg/m³ fixo quando o gráfico dá outro valor é o erro cobrado.`,
      },
    ],
  },

  {
    id: 'unifesp-fis-gases',
    subject: 'Física',
    title: 'Termodinâmica: diagrama P × V, trabalho e 1ª lei',
    years: [2021, 2023, 2025],
    howItFalls: md`Diagrama P × V com ciclo ou dois caminhos entre os mesmos estados em 2021, 2023 e 2025. Pede **temperatura num estado**, **trabalho** (área), **variação de energia interna** e às vezes **número de mols**.`,
    explanation: md`### Equação de estado
$$PV = nRT \qquad \frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$$
Use $R = 8{,}3$ J/(mol·K) com P em Pa e V em m³ (1 L = $10^{-3}$ m³; 1 atm ≈ $10^5$ Pa).

### Trabalho
**Área sob a curva** no diagrama P × V. Expansão: trabalho do gás **positivo**; compressão, negativo. Isobárica: $\tau = P\Delta V$. Isocórica: $\tau = 0$. Num **ciclo**, o trabalho líquido é a **área interna**: horário (no P × V) = positivo, motor.

### Energia interna
Depende **só da temperatura** (gás ideal). Gás monoatômico: $U = \tfrac{3}{2}nRT$ e $\Delta U = \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}\Delta(PV)$.
- Isotérmica: $\Delta U = 0$.
- Ciclo completo: $\Delta U = 0$.
- Mesmo estado inicial e final por caminhos diferentes: **mesmo ΔU**, trabalho e calor diferentes.

### 1ª lei
$$Q = \tau + \Delta U$$
Q positivo: o gás recebe calor. Numa isocórica, $Q = \Delta U$. Numa adiabática, $Q = 0$ e $\Delta U = -\tau$.

### Exemplo de caminhos
Estado A a 450 K. AD isotérmica: $\Delta U_{AD} = 0$. Em BC o gás recebe 1 250 J; se BC é isobárica com $\tau = P\Delta V$ lido no gráfico, $\Delta U_{BC} = 1\,250 - \tau_{BC}$. T em C sai de $PV/T$ constante a partir de A.`,
    formulas: [
      { tex: md`Q = \tau + \Delta U`, meaning: md`1ª lei da termodinâmica.` },
      { tex: md`\Delta U = \tfrac{3}{2}\,n\,R\,\Delta T`, meaning: md`Gás ideal monoatômico.` },
      { tex: md`\tau = P\,\Delta V`, meaning: md`Trabalho em transformação isobárica.` },
    ],
    applications: [
      md`**Química**: PV = nRT e gases reais em estequiometria.`,
      md`**Motores**: ciclo e rendimento $\eta = \tau/Q_{\text{quente}}$.`,
      md`**Biologia**: respiração e variação de volume pulmonar.`,
    ],
    strategy: [
      md`Escreva P e V de cada estado lidos no gráfico, com unidades no SI.`,
      md`Calcule T pela razão PV/T antes de qualquer energia.`,
      md`Trabalho pela área; ΔU pela temperatura; Q pela 1ª lei.`,
    ],
    examples: [
      {
        title: 'Isobárica',
        prompt: md`Um gás monoatômico a $2\cdot10^5$ Pa se expande de 2 L para 5 L. Trabalho, ΔU e Q?`,
        steps: [
          md`$\tau = 2\cdot10^5\cdot3\cdot10^{-3} = 600$ J.`,
          md`$\Delta U = \tfrac{3}{2}P\Delta V = 900$ J.`,
          md`$Q = 600 + 900 = 1\,500$ J.`,
        ],
      },
    ],
    discursive: {
      prompt: md`Um gás ideal monoatômico vai de A (1 atm, 2 L, 300 K) a B (1 atm, 6 L) e depois a C (3 atm, 6 L). a) Qual a temperatura em B e em C? b) Qual o trabalho em AB e o calor recebido em BC (1 atm = $10^5$ Pa)?`,
      modelAnswer: [
        md`a) AB isobárica: $T_B = 300\cdot6/2 = 900$ K. BC isocórica: $T_C = 900\cdot3 = 2\,700$ K.`,
        md`b) $\tau_{AB} = 10^5\cdot4\cdot10^{-3} = 400$ J. BC: $\tau = 0$, $Q = \Delta U = \tfrac{3}{2}(P_CV_C - P_BV_B) = \tfrac{3}{2}(1\,800 - 600) = 1\,800$ J.`,
      ],
      scoring: [
        md`Temperaturas pela lei geral.`,
        md`Trabalho como área com SI.`,
        md`ΔU e 1ª lei em BC.`,
      ],
    },
    traps: [
      { trap: md`Achar que isotérmica não troca calor.`, fix: md`Isotérmica tem ΔU = 0, mas $Q = \tau$.` },
      { trap: md`Usar litros e atm com R = 8,3.`, fix: md`Converta para Pa e m³ ou use R = 0,082 com atm e L.` },
      { trap: md`Dar ΔU diferente para caminhos com os mesmos estados.`, fix: md`ΔU é função de estado.` },
    ],
    patterns: [
      {
        title: 'Diagrama P × V',
        questions: ['2021 q13', '2023 q12', '2025 q12'],
        asks: md`Ciclo ou dois caminhos no P × V: temperatura num estado, trabalho em trechos, ΔU num trecho ou no ciclo, número de mols e pressão.`,
        solve: [
          md`PV/T constante para temperatura.`,
          md`Área para trabalho, com sinal.`,
          md`ΔU = 0 em isotérmica e no ciclo.`,
          md`1ª lei para o trecho com calor dado.`,
        ],
        distractors: md`Trabalho sem sinal, ΔU ≠ 0 no ciclo e unidades misturadas são os descontos frequentes.`,
      },
    ],
  },

  {
    id: 'unifesp-fis-calor',
    subject: 'Física',
    title: 'Calorimetria e dilatação',
    years: [2022, 2024, 2026],
    howItFalls: md`Glicerina aquecida em recipiente de vidro (massa, calor e dilatação, 2022), água a 40 °C resfriada com cubos de gelo a −12 °C e vazão de torneira (2024), proveta que transborda com dilatação do vidro e do líquido e conversão para K⁻¹ e °F⁻¹ (2026).`,
    explanation: md`### Calor sensível e latente
$$Q = m\,c\,\Delta T \qquad Q = m\,L$$
Gelo a −12 °C até virar água a $T$: três etapas — aquecer o gelo até 0 °C ($m\cdot0{,}5\cdot12$), fundir ($m\cdot80$), aquecer a água de 0 a $T$ ($m\cdot1\cdot T$).

### Equilíbrio térmico
Sistema isolado: $\sum Q = 0$ (calor cedido = calor recebido). Monte cada termo com $\Delta T = T_{\text{final}} - T_{\text{inicial}}$ e a soma dá zero. Confira se o gelo derrete todo: calcule primeiro o calor para fundir tudo e compare com o calor que a água pode ceder até 0 °C.

### Dilatação
- Linear $\Delta L = L_0\alpha\Delta T$; volumétrica $\Delta V = V_0\gamma\Delta T$ ($\gamma = 3\alpha$).
- **Aparente**: o recipiente também dilata. O que transborda é a dilatação aparente: $\gamma_{\text{real}} = \gamma_{\text{aparente}} + \gamma_{\text{recipiente}}$.
  Proveta de 500 cm³ de 15 °C a 75 °C, transbordam 6 cm³: $\gamma_{\text{ap}} = \frac{6}{500\cdot60} = 2\cdot10^{-4}$ °C⁻¹; $\gamma_{\text{real}} = 2\cdot10^{-4} + 0{,}27\cdot10^{-4} = 2{,}27\cdot10^{-4}$ °C⁻¹.
- **Conversão de coeficientes**: variação de 1 °C = 1 K, então o valor em K⁻¹ é **igual**. Como 1 °C = 1,8 °F, o coeficiente em °F⁻¹ é o valor em °C⁻¹ **÷ 1,8**.

### Vazão
$Z = V/t$. 4,5 L/min = $\frac{4{,}5\cdot10^{-3}}{60} = 7{,}5\cdot10^{-5}$ m³/s; 3 L levam 40 s.`,
    formulas: [
      { tex: md`Q = m\,c\,\Delta T`, meaning: md`Calor sensível.` },
      { tex: md`Q = m\,L`, meaning: md`Calor latente; L de fusão do gelo = 80 cal/g.` },
      { tex: md`\gamma_{\text{real}} = \gamma_{\text{ap}} + \gamma_{\text{rec}}`, meaning: md`Dilatação de líquido em recipiente.` },
    ],
    applications: [
      md`**Química**: energia de alimentos e calor específico.`,
      md`**Medicina**: hipotermia e regulação térmica.`,
      md`**Engenharia**: juntas de dilatação.`,
    ],
    strategy: [
      md`Faça uma tabela: massa, c ou L, temperatura inicial e final de cada corpo.`,
      md`Teste se a fusão é completa antes de montar a equação final.`,
    ],
    examples: [
      {
        title: 'Gelo na água',
        prompt: md`200 g de água a 30 °C recebem 50 g de gelo a 0 °C. Temperatura final?`,
        steps: [
          md`Fundir o gelo: $50\cdot80 = 4\,000$ cal. A água cede até 0 °C: $200\cdot30 = 6\,000$ cal. Funde tudo.`,
          md`$200(T-30) + 4\,000 + 50(T - 0) = 0$ ⇒ $250T = 2\,000$ ⇒ $T = 8$ °C.`,
        ],
      },
    ],
    discursive: {
      prompt: md`Um frasco de vidro ($\gamma = 2{,}7\cdot10^{-5}$ °C⁻¹) de 1 000 cm³ está cheio de álcool a 20 °C. Aquecido a 50 °C, transbordam 31,5 cm³. a) Qual o coeficiente aparente do álcool? b) Qual o real, em °C⁻¹ e em °F⁻¹?`,
      modelAnswer: [
        md`a) $\gamma_{\text{ap}} = \frac{31{,}5}{1\,000\cdot30} = 1{,}05\cdot10^{-3}$ °C⁻¹.`,
        md`b) $\gamma_{\text{real}} = 1{,}05\cdot10^{-3} + 0{,}027\cdot10^{-3} \approx 1{,}08\cdot10^{-3}$ °C⁻¹; em °F⁻¹: $1{,}08\cdot10^{-3}/1{,}8 = 6{,}0\cdot10^{-4}$ °F⁻¹.`,
      ],
      scoring: [
        md`Aparente pelo volume transbordado.`,
        md`Real somando o do recipiente.`,
        md`Conversão de escala correta.`,
      ],
    },
    traps: [
      { trap: md`Multiplicar por 1,8 ao converter o coeficiente para °F⁻¹.`, fix: md`O grau Fahrenheit é menor; o coeficiente por °F é ÷ 1,8.` },
      { trap: md`Esquecer a etapa de aquecer o gelo até 0 °C.`, fix: md`Gelo abaixo de 0 °C tem calor sensível antes de fundir.` },
      { trap: md`Tomar o volume transbordado como dilatação real.`, fix: md`Transborda o aparente; some a dilatação do frasco.` },
    ],
    patterns: [
      {
        title: 'Mistura com gelo e vazão',
        questions: ['2024 q12'],
        asks: md`Vazão em m³/s e tempo de enchimento; número de cubos de gelo para atingir uma temperatura.`,
        solve: [
          md`Converta L/min para m³/s.`,
          md`Calor por cubo: sensível do gelo + latente + sensível da água.`,
          md`Calor cedido pela água ÷ calor por cubo.`,
        ],
        distractors: md`A correção desconta conversões erradas e esquecimento do calor do gelo abaixo de zero.`,
      },
      {
        title: 'Dilatação de líquido em recipiente',
        questions: ['2022 q13', '2026 q12'],
        asks: md`Líquido aquecido em recipiente: massa pela densidade, calor absorvido, volume que transborda, coeficiente real e conversão de unidades.`,
        solve: [
          md`Massa = densidade × volume.`,
          md`$Q = mc\Delta T$.`,
          md`Aparente = transbordado; real = aparente + recipiente.`,
          md`K⁻¹ igual a °C⁻¹; °F⁻¹ = ÷ 1,8.`,
        ],
        distractors: md`Respostas que confundem dilatação real e aparente perdem o item b.`,
      },
    ],
  },

  {
    id: 'unifesp-fis-ondas',
    subject: 'Física',
    title: 'Ondas: equação fundamental, cordas, tubos e MHS',
    years: [2022, 2023, 2024, 2025, 2026],
    howItFalls: md`A questão 14 é de ondas em quase todos os anos: tubos sonoros (2022), banhista no mar com onda senoidal (2023), onda que passa de uma corda a outra (2024), laser com comprimento de onda no ar e no humor vítreo (2025), barco que sobe e desce com as ondas (2026).`,
    explanation: md`### Equação fundamental
$$v = \lambda\,f \qquad f = \frac{1}{T}$$
Comprimento de onda $\lambda$: distância entre duas cristas. Frequência: oscilações por segundo — se um ponto faz 4 oscilações em 2 s, $f = 2$ Hz.

### Refração de onda
Ao mudar de meio, **a frequência não muda** (é a da fonte); mudam $v$ e $\lambda$ na mesma proporção.
- Corda: $v = \sqrt{T/\mu}$. Com $\mu_2 = 3\mu_1$ e mesma tração: $v_2 = v_1/\sqrt{3}$, $\lambda_2 = \lambda_1/\sqrt{3}$.
- Luz: $n = c/v$, então $\lambda_{\text{meio}} = \lambda_{\text{ar}}/n$. Laser de $3{,}75\cdot10^{14}$ Hz: $\lambda = \frac{3\cdot10^8}{3{,}75\cdot10^{14}} = 8\cdot10^{-7}$ m; no humor vítreo ($n = 1{,}25$): $6{,}4\cdot10^{-7}$ m.

### Energia de pulso
$E = P\cdot t$: 200 mW por 1,5 ms dá $0{,}2\cdot1{,}5\cdot10^{-3} = 3\cdot10^{-4}$ J.

### Tubos sonoros
- Aberto nas duas pontas: $L = n\frac{\lambda}{2}$.
- **Fechado** numa ponta: só harmônicos ímpares, fundamental $L = \frac{\lambda}{4}$. Som de 170 Hz a 340 m/s: $\lambda = 2$ m, tubo fechado de 0,5 m.

### Corpo que boia na onda
Um barco ou banhista **sobe e desce** (oscila na vertical) com a frequência da onda; não é levado junto. A **amplitude** do movimento é metade da distância entre a altura mínima e a máxima. Trabalho do peso de baixo para cima: $\tau = -mg\,\Delta h$. Velocidade máxima no MHS: $v_{\max} = \omega A = 2\pi f A$.`,
    formulas: [
      { tex: md`v = \lambda f`, meaning: md`Equação fundamental da ondulatória.` },
      { tex: md`v = \sqrt{\frac{T}{\mu}}`, meaning: md`Velocidade de onda em corda tracionada.` },
      { tex: md`\lambda_{\text{meio}} = \frac{\lambda_{\text{ar}}}{n}`, meaning: md`Luz ao entrar num meio de índice $n$; a frequência se mantém.` },
      { tex: md`v_{\max} = 2\pi f A`, meaning: md`Velocidade máxima no movimento harmônico simples.` },
    ],
    applications: [
      md`**Medicina**: laser oftalmológico, ultrassom.`,
      md`**Música**: instrumentos de sopro e corda.`,
      md`**Matemática**: função seno modelando ondas (2023 q18).`,
    ],
    strategy: [
      md`Leia o gráfico: no eixo do tempo tire o período; no do espaço, o comprimento de onda.`,
      md`Ao trocar de meio, fixe a frequência e recalcule $v$ e $\lambda$.`,
    ],
    examples: [
      {
        title: 'Gráfico h × t',
        prompt: md`A altura de uma boia varia entre 2 m e 3 m a cada 4 s (de um mínimo ao próximo). Frequência e amplitude?`,
        steps: [md`$T = 4$ s ⇒ $f = 0{,}25$ Hz.`, md`$A = (3-2)/2 = 0{,}5$ m.`],
      },
    ],
    discursive: {
      prompt: md`Uma onda passa de uma corda grossa para uma fina (densidade linear 4 vezes menor), com a mesma tração. Na grossa, $v = 6$ m/s e $\lambda = 2$ m. a) Qual a frequência? Ela muda na corda fina? b) Quais a velocidade e o comprimento de onda na corda fina?`,
      modelAnswer: [
        md`a) $f = 6/2 = 3$ Hz; não muda, porque é determinada pela fonte.`,
        md`b) $v = \sqrt{T/\mu}$: $\mu$ 4 vezes menor dá $v$ 2 vezes maior, 12 m/s; $\lambda = 12/3 = 4$ m.`,
      ],
      scoring: [
        md`Frequência e sua invariância.`,
        md`Velocidade pela raiz.`,
        md`Comprimento de onda.`,
      ],
    },
    traps: [
      { trap: md`Mudar a frequência na refração.`, fix: md`A frequência é da fonte e se mantém.` },
      { trap: md`Tomar a distância entre crista e vale como λ.`, fix: md`Isso é λ/2.` },
      { trap: md`Usar a altura total como amplitude.`, fix: md`Amplitude é metade da variação pico a pico.` },
    ],
    patterns: [
      {
        title: 'Onda no mar e corpo que oscila',
        questions: ['2023 q14', '2026 q14'],
        asks: md`Gráfico de altura de um corpo na onda em função do tempo: frequência, velocidade de propagação, trabalho do peso, amplitude e velocidade máxima.`,
        solve: [
          md`Período no gráfico, $f = 1/T$.`,
          md`$v = \lambda f$ com λ do enunciado.`,
          md`Amplitude = metade da variação; $\tau_P = -mg\Delta h$ subindo.`,
          md`$v_{\max} = 2\pi f A$.`,
        ],
        distractors: md`A correção desconta amplitude igual à variação total e trabalho do peso positivo na subida.`,
      },
      {
        title: 'Onda que muda de meio',
        questions: ['2024 q14', '2025 q14'],
        asks: md`Onda passando entre cordas de densidades diferentes ou luz entrando no olho: frequência, velocidade e comprimento de onda em cada meio, e energia de um pulso.`,
        solve: [
          md`Frequência constante.`,
          md`Corda: $v = \sqrt{T/\mu}$. Luz: $v = c/n$.`,
          md`$\lambda = v/f$; energia $= P\,t$.`,
        ],
        distractors: md`Mudar a frequência na passagem é o erro mais punido.`,
      },
      {
        title: 'Tubo sonoro',
        questions: ['2022 q14'],
        asks: md`Instrumento de tubos fechados numa ponta: comprimento de onda e comprimento do tubo pela frequência fundamental.`,
        solve: [md`$\lambda = v/f$.`, md`Fechado: $L = \lambda/4$ no fundamental.`],
        distractors: md`Usar $L = \lambda/2$ (tubo aberto) é o erro cobrado.`,
      },
    ],
  },

  {
    id: 'unifesp-fis-optica',
    subject: 'Física',
    title: 'Óptica: refração, reflexão total, lentes e espelhos',
    years: [2021, 2024, 2025, 2026],
    howItFalls: md`Blocos empilhados com índices de refração (2021), laser num aquário de glicerina com reflexão total (2024), lente convergente projetando um slide (2025), espelhos planos perpendiculares e espelho convexo (2026).`,
    explanation: md`### Refração
$n = c/v$ e lei de Snell: $n_1\sin\theta_1 = n_2\sin\theta_2$. Ao entrar num meio **mais refringente** (maior $n$), o raio se aproxima da normal. Incidência **perpendicular** à superfície não desvia.

### Reflexão total
Só do meio **mais** refringente para o **menos**, com ângulo maior que o limite: $\sin L = \frac{n_{\text{menor}}}{n_{\text{maior}}}$.

### Espelhos
- **Plano**: imagem virtual, simétrica, mesmo tamanho, à mesma distância. Dois espelhos perpendiculares formam $\frac{360°}{90°} - 1 = 3$ imagens.
- **Esférico**: equação de Gauss com a mesma forma da lente. **Convexo** tem foco virtual ($f < 0$) e imagem sempre virtual, direita e menor. Raio que incide paralelo ao eixo reflete passando (no prolongamento) pelo foco; raio que incide na direção do foco sai paralelo.

### Lentes (Gauss)
$$\frac{1}{f} = \frac{1}{p} + \frac{1}{p'} \qquad A = \frac{i}{o} = -\frac{p'}{p}$$
Convergente: $f > 0$. **Imagem projetável** (num anteparo) é **real**: $p' > 0$, invertida.
Exemplo: $f = 40$ cm, slide de 5 cm a 120 cm: $\frac{1}{p'} = \frac{1}{40} - \frac{1}{120} = \frac{2}{120}$ ⇒ $p' = 60$ cm; $A = -0{,}5$ ⇒ imagem de 2,5 cm, invertida.
Imagem **duas vezes maior e real**: $p' = 2p$; $\frac{1}{40} = \frac{1}{p} + \frac{1}{2p} = \frac{3}{2p}$ ⇒ $p = 60$, $p' = 120$; distância slide–anteparo = 180 cm.`,
    formulas: [
      { tex: md`n_1\sin\theta_1 = n_2\sin\theta_2`, meaning: md`Lei de Snell.` },
      { tex: md`\frac{1}{f} = \frac{1}{p} + \frac{1}{p'}`, meaning: md`Equação de Gauss para lentes e espelhos esféricos.` },
      { tex: md`A = -\frac{p'}{p}`, meaning: md`Aumento linear; negativo = imagem invertida.` },
    ],
    applications: [
      md`**Medicina**: olho como lente, fibra óptica em endoscopia.`,
      md`**Ondas**: comprimento de onda na refração.`,
      md`**Matemática**: semelhança de triângulos nos raios.`,
    ],
    strategy: [
      md`Faça o esquema dos raios mesmo quando só pedem número: o sinal sai do desenho.`,
      md`Para "imagem nítida num anteparo", use imagem real ($p' > 0$).`,
    ],
    examples: [
      {
        title: 'Ângulo limite',
        prompt: md`Água ($n = 4/3$) para o ar. Qual o seno do ângulo limite?`,
        steps: [md`$\sin L = 1/(4/3) = 0{,}75$.`, md`Acima desse ângulo, reflexão total.`],
      },
    ],
    discursive: {
      prompt: md`Uma lupa (convergente, f = 10 cm) projeta numa parede a imagem nítida de uma lâmpada a 15 cm dela. a) A que distância da lente fica a parede? A imagem é direita ou invertida? b) Se a lâmpada tem 4 cm, qual o tamanho da imagem?`,
      modelAnswer: [
        md`a) $\frac{1}{p'} = \frac{1}{10} - \frac{1}{15} = \frac{1}{30}$ ⇒ $p' = 30$ cm; real e invertida.`,
        md`b) $A = -30/15 = -2$; imagem de 8 cm, invertida.`,
      ],
      scoring: [
        md`Gauss com sinais corretos.`,
        md`Natureza da imagem.`,
        md`Tamanho pelo aumento.`,
      ],
    },
    traps: [
      { trap: md`Dar reflexão total indo do ar para o vidro.`, fix: md`Só do meio de maior índice para o de menor.` },
      { trap: md`Usar $f > 0$ em espelho convexo.`, fix: md`Convexo tem foco virtual: $f < 0$.` },
      { trap: md`Somar $p$ e $p'$ errado na distância objeto–anteparo.`, fix: md`Com imagem real, distância = $p + p'$.` },
    ],
    patterns: [
      {
        title: 'Refração e reflexão total',
        questions: ['2021 q14', '2024 q13'],
        asks: md`Raio atravessando meios empilhados ou um aquário com espelhos: velocidade da luz num meio, índice de outro, ângulos e condição de reflexão total.`,
        solve: [
          md`$v = c/n$.`,
          md`Snell em cada interface.`,
          md`Reflexão total: do maior para o menor índice, acima do limite.`,
        ],
        distractors: md`Inverter a condição de reflexão total e esquecer que incidência normal não desvia são os erros cobrados.`,
      },
      {
        title: 'Lentes e espelhos',
        questions: ['2025 q13', '2026 q13'],
        asks: md`Projeção com lente convergente (posição e tamanho da imagem, distância para ampliação dada) ou espelhos planos e convexo (imagens e trajetória de raio).`,
        solve: [
          md`Gauss e aumento com sinais.`,
          md`Ampliação real: $p' = |A|\,p$.`,
          md`Espelho plano: simetria; convexo: raios notáveis com foco virtual.`,
        ],
        distractors: md`Respostas que dão imagem virtual para projeção em anteparo perdem o item.`,
      },
    ],
  },

  {
    id: 'unifesp-fis-eletricidade',
    subject: 'Física',
    title: 'Eletricidade e magnetismo: circuitos, resistividade e força magnética',
    years: [2021, 2022, 2023, 2024, 2025, 2026],
    howItFalls: md`A questão 15 é de **circuito em todos os anos**: espira com campo magnético (2021), bateria com resistência interna (2022), circuito com chave e carga (2023), boneco de cilindros condutores com resistividade (2024), circuito retangular e fio com força magnética entre correntes (2025), circuito com chave, amperímetro e voltímetro (2026).`,
    explanation: md`### Leis básicas
- $U = R\,i$ (1ª lei de Ohm); $P = U\,i = R\,i^2 = U^2/R$.
- Carga: $Q = i\,t$.
- **2ª lei de Ohm**: $R = \rho\frac{L}{A}$. Cilindro com área 9 vezes maior e comprimento 1,5 vez maior tem $R$ multiplicado por $1{,}5/9$.

### Associações
- Série: mesma corrente, $R_{eq} = R_1 + R_2 + \dots$
- Paralelo: mesma tensão, $\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}$; dois iguais: $R/2$.
- Chave fechada sobre um resistor o põe em **curto** (sai do circuito).

### Gerador real
$U = \varepsilon - r\,i$ e $i = \frac{\varepsilon}{R_{\text{ext}} + r}$.

### Instrumentos ideais
Amperímetro ideal: resistência zero, em série. Voltímetro ideal: resistência infinita, em paralelo; não passa corrente por ele.

### Magnetismo
- Fio longo: $B = \frac{\mu_0 i}{2\pi d}$. Centro de espira: $B = \frac{\mu_0 i}{2R}$.
- Força sobre fio com corrente num campo: $F = B\,i\,L$ (fio perpendicular ao campo).
- Entre dois fios paralelos: $F = \frac{\mu_0 i_1 i_2 L}{2\pi d}$. Correntes no **mesmo sentido se atraem**; opostas se repelem. Num circuito retangular ao lado de um fio, os dois lados paralelos têm correntes opostas: as forças têm sentidos opostos e a resultante é a **diferença** (o lado mais próximo domina).`,
    formulas: [
      { tex: md`R = \rho\,\frac{L}{A}`, meaning: md`2ª lei de Ohm.` },
      { tex: md`i = \frac{\varepsilon}{R + r}`, meaning: md`Circuito com gerador real.` },
      { tex: md`F = \frac{\mu_0\, i_1\, i_2\, L}{2\pi d}`, meaning: md`Força magnética entre fios paralelos.` },
    ],
    applications: [
      md`**Medicina**: eletrocardiograma e bioimpedância.`,
      md`**Química**: carga na eletrólise ($Q = it$).`,
      md`**Cotidiano**: potência de aparelhos e disjuntores.`,
    ],
    strategy: [
      md`Redesenhe o circuito com a chave na posição pedida e elimine o que está em curto ou aberto.`,
      md`Calcule $R_{eq}$ por partes, de dentro para fora.`,
      md`Para força magnética, calcule cada lado e combine pelos sentidos.`,
    ],
    examples: [
      {
        title: 'Gerador real',
        prompt: md`Bateria de 12 V e 1 Ω liga um resistor de 5 Ω. Corrente e tensão no resistor?`,
        steps: [md`$i = 12/6 = 2$ A.`, md`$U = 5\cdot2 = 10$ V.`],
      },
    ],
    discursive: {
      prompt: md`Dois resistores de 30 Ω em paralelo estão em série com um de 15 Ω, ligados a 60 V (gerador ideal). a) Qual a resistência equivalente e a corrente total? b) Qual a potência dissipada no resistor de 15 Ω e a corrente em cada resistor de 30 Ω?`,
      modelAnswer: [
        md`a) Paralelo: 15 Ω; total $15 + 15 = 30$ Ω; $i = 60/30 = 2$ A.`,
        md`b) $P = 15\cdot2^2 = 60$ W; a corrente se divide igualmente: 1 A em cada.`,
      ],
      scoring: [
        md`Associação correta.`,
        md`Corrente total.`,
        md`Potência e divisão de corrente.`,
      ],
    },
    traps: [
      { trap: md`Pôr corrente pelo voltímetro ideal.`, fix: md`Ele não deixa passar corrente.` },
      { trap: md`Esquecer a resistência interna.`, fix: md`Some $r$ à resistência externa.` },
      { trap: md`Somar as forças dos dois lados do circuito como se tivessem o mesmo sentido.`, fix: md`Correntes opostas dão forças opostas.` },
    ],
    patterns: [
      {
        title: 'Circuito com chave e instrumentos',
        questions: ['2022 q15', '2023 q15', '2026 q15'],
        asks: md`Circuito com gerador, chave, amperímetro e voltímetro: leitura dos instrumentos, potência num resistor, carga num intervalo e resistência para uma equivalente dada.`,
        solve: [
          md`Redesenhe com a chave aberta ou fechada.`,
          md`Ohm em cada trecho e $R_{eq}$.`,
          md`Potência $Ri^2$; carga $it$.`,
          md`Para $R_x$, iguale a expressão de $R_{eq}$ ao valor dado.`,
        ],
        distractors: md`A correção desconta curto-circuito ignorado e voltímetro tratado como resistor comum.`,
      },
      {
        title: 'Resistividade e geometria do condutor',
        questions: ['2024 q15'],
        asks: md`Cilindros de mesmo material com áreas e comprimentos diferentes, ligados entre si: resistência de cada um e do caminho entre dois eletrodos.`,
        solve: [md`$R = \rho L/A$ com as razões da tabela.`, md`Associe os cilindros do caminho em série ou paralelo.`],
        distractors: md`Usar a área no numerador é o erro mais frequente.`,
      },
      {
        title: 'Campo e força magnética',
        questions: ['2021 q15', '2025 q15'],
        asks: md`Espira em circuito com campo no centro, ou circuito retangular ao lado de um fio: ddp, resistência equivalente, campo e força resultante entre o fio e os lados.`,
        solve: [
          md`Circuito primeiro (ddp, corrente).`,
          md`Campo de espira ou fio.`,
          md`Força entre fios para cada lado; combine pelos sentidos das correntes.`,
        ],
        distractors: md`Respostas que somam forças de sentidos opostos perdem o item b.`,
      },
    ],
  },
];
