// Química nas discursivas da Unifesp (questões 06 a 10 do 2º dia), por
// tema recorrente nos cadernos de 2021 a 2026. Padrão da banca: um item
// conceitual curto (função, ligação, geometria, Nox) e um item de conta com
// unidade pedida. A questão 10 é quase sempre orgânica, a partir de um
// fármaco, alimento ou produto natural.

import type { DiscursiveTheme } from '../types';

const md = String.raw;

export const unifespQuimica: DiscursiveTheme[] = [
  {
    id: 'unifesp-qui-equilibrio-termo',
    subject: 'Química',
    title: 'Equilíbrio gasoso, Kp, Le Chatelier e lei de Hess',
    years: [2025, 2026],
    howItFalls: md`Caiu nos dois anos mais recentes com **a mesma estrutura**: uma reação de equilíbrio (metanol em 2025; ferro e vapor de água em 2026), a tabela de entalpias de formação e quatro pedidos — **expressão de Kp**, **efeito da pressão**, **ΔH pela lei de Hess** e **efeito da temperatura no rendimento**. Em 2026 veio junto a variação do Nox do hidrogênio. É o tema mais provável de 2027.`,
    explanation: md`### Expressão de Kp
Entram só as espécies **gasosas**, cada pressão parcial elevada ao seu coeficiente; sólidos e líquidos puros ficam fora (sua "concentração" é constante).
$$\mathrm{CO(g) + 2H_2(g) \rightleftharpoons CH_3OH(g)} \quad\Rightarrow\quad K_p = \frac{p_{\mathrm{CH_3OH}}}{p_{\mathrm{CO}}\cdot p_{\mathrm{H_2}}^{2}}$$
$$\mathrm{3Fe(s) + 4H_2O(g) \rightleftharpoons Fe_3O_4(s) + 4H_2(g)} \quad\Rightarrow\quad K_p = \frac{p_{\mathrm{H_2}}^{4}}{p_{\mathrm{H_2O}}^{4}}$$

### Pressão
Aumentar a pressão (diminuindo o volume) desloca o equilíbrio para o lado com **menos mols de gás**. No metanol: 3 mols de gás à esquerda, 1 à direita → desloca para o metanol. No ferro: 4 = 4 → **não desloca**. Contar só os gases é o ponto que a banca testa.

### Lei de Hess com entalpias de formação
$$\Delta H = \sum n\,\Delta H_f^{\circ}(\text{produtos}) - \sum n\,\Delta H_f^{\circ}(\text{reagentes})$$
Substância simples no estado padrão (H₂, O₂, Fe) tem $\Delta H_f^{\circ} = 0$.
- Metanol: $\Delta H = -201{,}0 - (-110{,}5 + 0) = -90{,}5$ kJ/mol: exotérmica.
- Ferro: $\Delta H = (-1117 + 0) - (0 + 4\cdot(-242)) = -1117 + 968 = -149$ kJ: exotérmica.

### Temperatura
É a única perturbação que **muda o valor de K**. Aquecer favorece o sentido **endotérmico**. Se a formação do produto é exotérmica, aquecer **diminui o rendimento** (desloca para os reagentes e K diminui). Catalisador não desloca: só faz o equilíbrio ser atingido mais depressa.

### Concentração
Adicionar reagente desloca para os produtos; retirar produto também. Adicionar sólido não desloca.

### Nox no mesmo item
No ferro com vapor de água, o H vai de $+1$ (em H₂O) a $0$ (em H₂): **variação de 1** por átomo; o H se reduz e o Fe se oxida (0 → +8/3 médio no Fe₃O₄).`,
    formulas: [
      { tex: md`\Delta H = \sum n\,\Delta H_f^{\circ}(\mathrm{prod}) - \sum n\,\Delta H_f^{\circ}(\mathrm{reag})`, meaning: md`Lei de Hess com entalpias de formação; substância simples padrão vale zero.` },
      { tex: md`K_p = K_c\,(RT)^{\Delta n}`, meaning: md`$\Delta n$ = mols de gás dos produtos menos dos reagentes.` },
    ],
    applications: [
      md`**Indústria**: síntese do metanol e da amônia (Haber-Bosch) com pressão alta e temperatura de compromisso.`,
      md`**Equilíbrio iônico**: o mesmo Le Chatelier explica hidrólise e efeito do íon comum.`,
      md`**Física**: pressão parcial e lei dos gases.`,
    ],
    strategy: [
      md`Escreva a expressão de K antes de qualquer conta, riscando sólidos e líquidos.`,
      md`Conte mols de gás dos dois lados para a pressão.`,
      md`Calcule ΔH com sinal e diga "exotérmica" ou "endotérmica" na resposta.`,
      md`Use o sinal do ΔH para responder à temperatura, sempre dizendo o efeito no rendimento.`,
    ],
    examples: [
      {
        title: 'Síntese da amônia',
        prompt: md`$\mathrm{N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)}$, $\Delta H_f^{\circ}(\mathrm{NH_3}) = -46$ kJ/mol. Calcule ΔH e diga o efeito de aumentar a pressão e a temperatura.`,
        steps: [
          md`$\Delta H = 2\cdot(-46) - 0 = -92$ kJ: exotérmica.`,
          md`Pressão: 4 mols de gás → 2; desloca para a amônia.`,
          md`Temperatura: favorece o sentido endotérmico (decomposição); o rendimento cai.`,
        ],
      },
    ],
    discursive: {
      prompt: md`$\mathrm{C(s) + H_2O(g) \rightleftharpoons CO(g) + H_2(g)}$. Entalpias de formação (kJ/mol): H₂O(g) = −242; CO(g) = −110. a) Escreva Kp e diga o efeito de aumentar a pressão. b) Calcule ΔH e diga o efeito de aumentar a temperatura no rendimento de H₂.`,
      modelAnswer: [
        md`a) $K_p = \dfrac{p_{\mathrm{CO}}\cdot p_{\mathrm{H_2}}}{p_{\mathrm{H_2O}}}$ (o carbono sólido não entra). À esquerda há 1 mol de gás, à direita 2: aumentar a pressão desloca para a esquerda e diminui o rendimento.`,
        md`b) $\Delta H = (-110 + 0) - (0 - 242) = +132$ kJ: endotérmica. Aumentar a temperatura favorece o sentido endotérmico, a formação de CO e H₂: o rendimento aumenta.`,
      ],
      scoring: [
        md`Kp sem o sólido.`,
        md`Contagem de mols de gás e sentido do deslocamento.`,
        md`ΔH com sinal e classificação.`,
        md`Efeito da temperatura ligado ao ΔH e ao rendimento.`,
      ],
    },
    traps: [
      { trap: md`Pôr sólido (Fe, C, Fe₃O₄) na expressão de K.`, fix: md`Só gases em Kp; sólidos e líquidos puros ficam fora.` },
      { trap: md`Dizer que a pressão desloca quando os mols de gás são iguais.`, fix: md`Com $\Delta n_{\text{gás}} = 0$ não há deslocamento.` },
      { trap: md`Esquecer os coeficientes no cálculo de Hess.`, fix: md`Multiplique cada ΔHf pelo coeficiente.` },
      { trap: md`Dizer que o catalisador aumenta o rendimento.`, fix: md`Ele só acelera; K e o rendimento não mudam.` },
    ],
    patterns: [
      {
        title: 'Kp, pressão, Hess e temperatura',
        questions: ['2025 q09', '2026 q06'],
        asks: md`Equação de equilíbrio gasoso com tabela de entalpias de formação: expressão de Kp, efeito da pressão (ou Nox), ΔH no sentido pedido e efeito da temperatura no rendimento.`,
        solve: [
          md`Kp só com gases e expoentes iguais aos coeficientes.`,
          md`Pressão: lado com menos mols de gás; se iguais, não desloca.`,
          md`Hess: produtos menos reagentes, com coeficientes, simples = 0.`,
          md`Exotérmica: aquecer reduz rendimento e K. Endotérmica: aumenta.`,
        ],
        distractors: md`Os pontos perdidos mais comuns: sólido na expressão, ΔH sem sinal e efeito da temperatura sem dizer o que acontece com o rendimento.`,
      },
    ],
  },

  {
    id: 'unifesp-qui-ionico',
    subject: 'Química',
    title: 'Equilíbrio iônico: pH, hidrólise, Kps e indicadores',
    years: [2021, 2022, 2023, 2024, 2026],
    howItFalls: md`Aparece quase todo ano sob formas diferentes: Kps do oxalato de cálcio (2021) e do sulfato de bário (2023), indicador azul de bromotimol com gases ácidos e básicos (2022), hidrólise do benzoato com cálculo de pH (2024), faixa de pH de um fármaco e "quantas vezes varia a concentração de H⁺" (2026).`,
    explanation: md`### pH
$\mathrm{pH} = -\log[\mathrm{H^+}]$ e $\mathrm{pH + pOH = 14}$ a 25 °C. Cada unidade de pH é um fator **10** em $[\mathrm{H^+}]$: ir de pH 1,5 a 2,5 diminui $[\mathrm{H^+}]$ **10 vezes**; de 2 a 5, 1 000 vezes.

### Hidrólise de sal
Sal de **ácido fraco e base forte** (benzoato de sódio, acetato de sódio) deixa a solução **básica**: o ânion capta H⁺ da água.
$$\mathrm{C_6H_5COO^- + H_2O \rightleftharpoons C_6H_5COOH + OH^-} \qquad K_h = \frac{K_w}{K_a}$$
Para concentração $C$ do sal: $[\mathrm{OH^-}] \approx \sqrt{K_h\cdot C}$. Com $K_h = 2\cdot10^{-10}$ e $C = 0{,}05$ mol/L: $[\mathrm{OH^-}] = \sqrt{10^{-11}} \approx 3{,}2\cdot10^{-6}$, pOH ≈ 5,5, pH ≈ 8,5.

Gotas de HCl consomem OH⁻: o equilíbrio desloca para a direita e **aumenta** o ácido benzoico.

### Indicadores e gases
Gás que forma ácido com a água (CO₂, SO₂, NO₂) baixa o pH; NH₃ forma base e sobe o pH; O₂ e N₂ não mudam. O azul de bromotimol fica **amarelo** em ácido, **verde** perto de 7 e **azul** em base.

### Produto de solubilidade
Para $\mathrm{A_xB_y(s) \rightleftharpoons xA^{y+} + yB^{x-}}$: $K_{ps} = [\mathrm{A^{y+}}]^x[\mathrm{B^{x-}}]^y$ (o sólido não entra).
- 1:1 (BaSO₄, CaC₂O₄): solubilidade $s = \sqrt{K_{ps}}$. Para $K_{ps} = 1{,}0\cdot10^{-10}$, $s = 1{,}0\cdot10^{-5}$ mol/L.
- Íon comum (sulfato adicionado) **diminui** a solubilidade: é como se trata efluente com bário.

### Conversões de concentração
mg/L → g/L: ÷ 1 000. g/L → mol/L: ÷ massa molar. Ex.: 5 mg/L de Ba²⁺ = $5\cdot10^{-3}$ g/L = $\frac{5\cdot10^{-3}}{137} \approx 3{,}6\cdot10^{-5}$ mol/L.`,
    formulas: [
      { tex: md`\mathrm{pH} = -\log[\mathrm{H^+}]`, meaning: md`Uma unidade de pH = fator 10 em $[\mathrm{H^+}]$.` },
      { tex: md`K_h = \frac{K_w}{K_a}`, meaning: md`Constante de hidrólise do ânion de ácido fraco; $K_w = 10^{-14}$ a 25 °C.` },
      { tex: md`s = \sqrt{K_{ps}}`, meaning: md`Solubilidade molar de sal 1:1.` },
    ],
    applications: [
      md`**Biologia**: tampões no sangue e pH do estômago.`,
      md`**Ambiente**: limites do CONAMA para metais em efluentes.`,
      md`**Farmácia**: forma ionizada e não ionizada de fármacos.`,
    ],
    strategy: [
      md`Escreva a equação de dissociação ou hidrólise antes de montar K.`,
      md`Converta tudo para mol/L e dê o resultado com a unidade pedida.`,
      md`Para log sem calculadora, use $\log 2 \approx 0{,}3$ e $\log 3 \approx 0{,}48$.`,
    ],
    examples: [
      {
        title: 'Variação de [H⁺]',
        prompt: md`Um suco tem pH 3 e outro pH 5. Quantas vezes o primeiro é mais ácido?`,
        steps: [md`$[\mathrm{H^+}]$: $10^{-3}$ e $10^{-5}$.`, md`Razão $= 10^{2} = 100$ vezes.`],
      },
      {
        title: 'Kps de sal 1:2',
        prompt: md`$K_{ps}(\mathrm{CaF_2}) = 4\cdot10^{-11}$. Qual a solubilidade?`,
        steps: [md`$K_{ps} = s\cdot(2s)^2 = 4s^3$.`, md`$s^3 = 10^{-11} = 10\cdot10^{-12} \Rightarrow s = \sqrt[3]{10\cdot10^{-12}} \approx 2{,}2\cdot10^{-4}$ mol/L.`],
      },
    ],
    discursive: {
      prompt: md`O acetato de sódio é usado em bolsas térmicas. a) Escreva a equação de hidrólise do acetato e diga se a solução é ácida ou básica. b) Para $K_h = 5{,}6\cdot10^{-10}$ e solução 0,1 mol/L, calcule o pOH aproximado.`,
      modelAnswer: [
        md`a) $\mathrm{CH_3COO^- + H_2O \rightleftharpoons CH_3COOH + OH^-}$: básica, pela formação de OH⁻.`,
        md`b) $[\mathrm{OH^-}] = \sqrt{5{,}6\cdot10^{-10}\cdot 0{,}1} = \sqrt{5{,}6\cdot10^{-11}} \approx 7{,}5\cdot10^{-6}$ mol/L; $\mathrm{pOH} \approx 5{,}1$.`,
      ],
      scoring: [
        md`Equação com OH⁻ como produto.`,
        md`Caráter básico justificado.`,
        md`Cálculo com raiz e pOH.`,
      ],
    },
    traps: [
      { trap: md`Achar que o sal de sódio é neutro sempre.`, fix: md`Depende do ânion: de ácido fraco, a solução é básica.` },
      { trap: md`Dizer que 1 unidade de pH é o dobro de acidez.`, fix: md`É 10 vezes.` },
      { trap: md`Pôr o sólido na expressão de Kps.`, fix: md`Só os íons em solução.` },
    ],
    patterns: [
      {
        title: 'Hidrólise, pH e Le Chatelier',
        questions: ['2024 q08', '2026 q10'],
        asks: md`Sal ou fármaco em água: equação de dissociação ou hidrólise, efeito de adicionar ácido, pH por $K_h$, quantas vezes varia $[\mathrm{H^+}]$ numa faixa de pH e concentração em mol/L.`,
        solve: [
          md`Dissociação do sal e hidrólise do ânion.`,
          md`Ácido adicionado consome OH⁻ → desloca para o ácido fraco.`,
          md`$[\mathrm{OH^-}] = \sqrt{K_h C}$ → pOH → pH.`,
          md`Faixa de pH: $10^{\Delta \mathrm{pH}}$ vezes.`,
        ],
        distractors: md`Respostas que deixam a concentração em g/L quando se pede mol/L, ou que calculam pH como se o sal fosse ácido, perdem o item.`,
      },
      {
        title: 'Kps e concentração-limite',
        questions: ['2021 q09', '2023 q08'],
        asks: md`Expressão do Kps de um sal pouco solúvel, solubilidade em mol/L e conversão de limite legal entre mg/L, g/L e mol/L.`,
        solve: [
          md`Kps com os íons elevados aos coeficientes.`,
          md`Sal 1:1: $s = \sqrt{K_{ps}}$.`,
          md`Conversões com massa molar e potências de 10.`,
        ],
        distractors: md`Erros frequentes: confundir mg com g e esquecer de elevar ao coeficiente.`,
      },
      {
        title: 'Indicador e caráter de gases',
        questions: ['2022 q08'],
        asks: md`Gases borbulhados em água com indicador: qual gás deu qual cor, fórmula estrutural do gás linear e qual tem moléculas polares.`,
        solve: [
          md`Óxido ácido (CO₂) → amarelo; NH₃ → azul; gás neutro → cor não muda.`,
          md`CO₂ é linear ($\mathrm{O{=}C{=}O}$) e apolar; NH₃ é piramidal e polar.`,
        ],
        distractors: md`Troca de cor ácido/base no indicador e "CO₂ polar" por ter ligações polares são os erros cobrados.`,
      },
    ],
  },

  {
    id: 'unifesp-qui-estequiometria',
    subject: 'Química',
    title: 'Estequiometria, gases, pureza e rendimento',
    years: [2022, 2023, 2024, 2025, 2026],
    howItFalls: md`A conta mais repetida da Química da Unifesp. Volume molar no ácido nítrico (2022), etilenoglicol com rendimento (2023), tungstênio da scheelita com rendimento e pureza de carbonato por volume de gás com PV = nRT (2024), pressão parcial e densidade do ar em La Paz e porcentagem de selênio num sal (2025), volume de oxigênio na combustão do acetileno (2026).`,
    explanation: md`### O roteiro
1. **Equação balanceada.**
2. Converta o dado para **mol** (massa ÷ massa molar; gás por $PV = nRT$ ou volume molar).
3. Use a **proporção** dos coeficientes.
4. Volte para a unidade pedida.
5. Corrija por **rendimento** e **pureza**.

### Rendimento e pureza
- Rendimento de 75%: a massa real de produto é $0{,}75\times$ a teórica. Para obter uma massa **desejada**, a massa de reagente necessária é a teórica **÷ 0,75**.
- Pureza: massa do componente útil ÷ massa da amostra.

### Gases
$PV = nRT$, com $R = 0{,}082$ atm·L/(mol·K) e T em kelvin. Volume molar a 0 °C e 1 atm ≈ 22,4 L; nas CATP (25 °C, 1 bar) ≈ 25 L.
- **Pressão parcial**: $p_i = x_i\cdot P$ (fração em mol = fração em volume para gases). O₂ com 21% em La Paz (0,67 atm): $p = 0{,}21\cdot 0{,}67 \approx 0{,}14$ atm.
- **Densidade**: $d = \frac{PM}{RT}$. A densidade cai com a pressão: um motor em La Paz precisa de um volume de ar maior (razão $1/0{,}67 \approx 1{,}5$) para queimar o mesmo combustível.

### Composição percentual
% do elemento = (massa do elemento na fórmula ÷ massa molar) × 100. No Na₂SeO₃ (M = 173): Se = 79 → 45,7%. Para 60 µg de Se: $60/0{,}457 \approx 131$ µg de sal.

### Exemplo de pureza por gás
0,25 g de CaCO₃ impuro liberam 48 mL de CO₂ a 1 atm e 300 K. $n = \frac{PV}{RT} = \frac{1\cdot 0{,}048}{0{,}082\cdot 300} \approx 1{,}95\cdot10^{-3}$ mol = mol de CaCO₃ → 0,195 g → pureza ≈ 78%.`,
    formulas: [
      { tex: md`PV = nRT`, meaning: md`Gás ideal; T em kelvin, $R = 0{,}082$ atm·L·mol⁻¹·K⁻¹.` },
      { tex: md`d = \frac{P\,M}{R\,T}`, meaning: md`Densidade de um gás em g/L.` },
      { tex: md`p_i = x_i\,P`, meaning: md`Pressão parcial pela fração em mol (ou volume).` },
    ],
    applications: [
      md`**Biologia**: pressão parcial de O₂ em altitude e hemoglobina.`,
      md`**Nutrição**: teor de micronutriente em suplemento.`,
      md`**Indústria**: metalurgia e custo de matéria-prima com rendimento.`,
    ],
    strategy: [
      md`Escreva a regra de três com as unidades ao lado de cada número.`,
      md`Decida antes: rendimento divide (quero produto) ou multiplica (tenho reagente)?`,
      md`Mantenha potências de 10 e arredonde só no fim.`,
    ],
    examples: [
      {
        title: 'Rendimento ao contrário',
        prompt: md`Quer-se 56 kg de ferro por $\mathrm{Fe_2O_3 + 3CO \to 2Fe + 3CO_2}$ com rendimento de 80%. Que massa de Fe₂O₃ (160 g/mol)?`,
        steps: [
          md`56 kg de Fe = 1 000 mol → 500 mol de Fe₂O₃ (teórico) = 80 kg.`,
          md`Com 80%: $80/0{,}8 = 100$ kg.`,
        ],
      },
    ],
    discursive: {
      prompt: md`Num balão, 2,0 g de magnésio reagem com HCl em excesso: $\mathrm{Mg + 2HCl \to MgCl_2 + H_2}$. a) Que volume de H₂ se forma a 27 °C e 1 atm (Mg = 24)? b) Se o volume medido foi 1,8 L, qual o rendimento?`,
      modelAnswer: [
        md`a) $n(\mathrm{Mg}) = 2/24 \approx 0{,}083$ mol = $n(\mathrm{H_2})$. $V = \frac{nRT}{P} = 0{,}083\cdot0{,}082\cdot300 \approx 2{,}05$ L.`,
        md`b) Rendimento $= 1{,}8/2{,}05 \approx 88\%$.`,
      ],
      scoring: [
        md`Proporção 1:1 pela equação.`,
        md`Uso de PV = nRT com T em kelvin.`,
        md`Rendimento como real ÷ teórico.`,
      ],
    },
    traps: [
      { trap: md`Usar temperatura em °C em PV = nRT.`, fix: md`Some 273.` },
      { trap: md`Multiplicar por 0,75 quando se pede o reagente para uma massa desejada.`, fix: md`Para produzir mais com perdas, divida pelo rendimento.` },
      { trap: md`Usar 22,4 L fora de 0 °C e 1 atm.`, fix: md`Use PV = nRT ou o volume molar das condições dadas.` },
    ],
    patterns: [
      {
        title: 'Massa com rendimento ou pureza',
        questions: ['2023 q07', '2024 q06', '2024 q07'],
        asks: md`Processo industrial ou análise de amostra: equação, massa de reagente para uma massa de produto com rendimento, ou pureza a partir do gás liberado, com Nox ou geometria no item a.`,
        solve: [
          md`Balanceie e passe a mol.`,
          md`Use a proporção dos coeficientes.`,
          md`Rendimento: divida para "necessário"; multiplique para "obtido".`,
          md`Pureza = massa pura calculada ÷ massa da amostra.`,
        ],
        distractors: md`A correção exige a conta montada no espaço; resultado sem resolução não pontua.`,
      },
      {
        title: 'Gases: volume, pressão parcial e densidade',
        questions: ['2022 q07', '2025 q06', '2026 q07'],
        asks: md`Volume de gás numa reação com volume molar dado, pressão parcial e densidade do ar em altitude, volume de O₂ numa combustão.`,
        solve: [
          md`Em reação só de gases nas mesmas condições, volumes estão na proporção dos coeficientes.`,
          md`$p_i = x_iP$; $d = PM/(RT)$.`,
          md`Redutor: o que tem o Nox aumentado.`,
        ],
        distractors: md`Unidades trocadas (mL e L) e R com unidade incompatível são os descontos frequentes.`,
      },
      {
        title: 'Composição percentual e microgramas',
        questions: ['2025 q07'],
        asks: md`Função inorgânica e ligação de um sal, porcentagem em massa de um elemento e massa do sal para uma dose diária em µg.`,
        solve: [
          md`Sal: cátion de base + ânion de ácido; ligação covalente dentro do ânion.`,
          md`% = massa do elemento ÷ massa molar.`,
          md`Massa de sal = dose ÷ fração.`,
        ],
        distractors: md`Respostas que dizem "ligação iônica" para o interior do ânion selenito perdem a parte conceitual.`,
      },
    ],
  },

  {
    id: 'unifesp-qui-organica',
    subject: 'Química',
    title: 'Orgânica: funções, isomeria, carbono quiral e reações',
    years: [2021, 2022, 2023, 2024, 2025, 2026],
    howItFalls: md`É a questão 10 de **todos os anos**: vitamina C (2021), benzocaína e PABA (2022), curcumina (2023), miconazol (2024), trilinoleína (2025), acetilcisteína (2026). A estrutura vem desenhada e a banca pede **funções orgânicas**, **classificação de carbono** (terciário, quiral), **pares de elétrons**, **isomeria** e uma **reação** (esterificação, hidrogenação, hidrólise).`,
    explanation: md`### Funções que mais caem
| Grupo | Função |
|---|---|
| $\mathrm{-OH}$ em C saturado | álcool |
| $\mathrm{-OH}$ no anel aromático | fenol |
| $\mathrm{-COOH}$ | ácido carboxílico |
| $\mathrm{-COO-}$ entre carbonos | éster |
| $\mathrm{C{=}O}$ no meio da cadeia | cetona |
| $\mathrm{-CHO}$ | aldeído |
| $\mathrm{-O-}$ entre carbonos | éter |
| $\mathrm{-NH_2}$ ligado a C | amina |
| $\mathrm{-CO-N}$ | amida |
| $\mathrm{-SH}$ | tiol |
| halogênio ligado a C | haleto |

Atenção: **amida** é C=O ligado a N; se o N está ligado só a carbono sem C=O vizinho, é **amina**. Na acetilcisteína: ácido carboxílico, amida e tiol.

### Classificação de carbono
Primário, secundário, terciário e quaternário: número de **carbonos** ligados a ele (1, 2, 3, 4). **Quiral (assimétrico)**: quatro ligantes diferentes, sempre sp³. Molécula com 1 carbono quiral tem 2 isômeros ópticos (enantiômeros).

### Pares de elétrons não ligantes
O tem 2 pares, N tem 1, halogênio (Cl) tem 3, S tem 2. Conte átomo por átomo.

### Isomeria
- **Plana**: mesma fórmula molecular, estruturas diferentes (de cadeia, posição, função; tautomeria cetona–enol na curcumina).
- **Geométrica (cis/trans)**: dupla C=C com dois ligantes diferentes em cada carbono.
- **Óptica**: carbono quiral.

### Reações cobradas
- **Esterificação**: ácido + álcool → éster + água. PABA + etanol → benzocaína + H₂O.
- **Hidrogenação** de óleo: cada C=C consome 1 H₂. Trilinoleína (6 duplas C=C nas cadeias): $\mathrm{C_{57}H_{98}O_6 + 6H_2 \to C_{57}H_{110}O_6}$.
- **Hidrólise** de triglicerídeo: triéster + 3 H₂O → 3 ácidos graxos + **glicerol** ($\mathrm{C_3H_8O_3}$). Confira pelo balanço de átomos.
- **Oxirredução**: perda de H ou ganho de O = oxidação; ganho de H = redução.`,
    applications: [
      md`**Biologia**: lipídios na dieta e saponificação; vitaminas.`,
      md`**Farmacologia**: grupos funcionais explicam solubilidade e ação.`,
      md`**Equilíbrio iônico**: ácido carboxílico e pH do fármaco.`,
    ],
    strategy: [
      md`Circule cada grupo na estrutura antes de nomear; amida e éster primeiro, porque escondem C=O.`,
      md`Para carbono quiral, confira os quatro ligantes, incluindo H implícito.`,
      md`Em reação, confira o balanço de C, H e O.`,
    ],
    examples: [
      {
        title: 'Hidrólise de triglicerídeo',
        prompt: md`Um triglicerídeo $\mathrm{C_{51}H_{98}O_6}$ sofre hidrólise formando 3 mols de ácido palmítico $\mathrm{C_{16}H_{32}O_2}$. Qual o outro produto?`,
        steps: [
          md`Reagentes: $\mathrm{C_{51}H_{98}O_6} + 3\,\mathrm{H_2O} = \mathrm{C_{51}H_{104}O_9}$.`,
          md`Menos $3\cdot\mathrm{C_{16}H_{32}O_2} = \mathrm{C_{48}H_{96}O_6}$.`,
          md`Sobra $\mathrm{C_3H_8O_3}$: glicerol.`,
        ],
      },
    ],
    discursive: {
      prompt: md`O ibuprofeno tem um anel benzênico, um grupo $\mathrm{-CH(CH_3)COOH}$ e um grupo isobutila. a) Qual a função oxigenada? Ele tem carbono quiral? Indique. b) Escreva a reação de esterificação dele com metanol, nomeando o produto orgânico pela função.`,
      modelAnswer: [
        md`a) Ácido carboxílico. Sim: o carbono do $\mathrm{-CH(CH_3)COOH}$, ligado a H, CH₃, COOH e ao anel (quatro ligantes diferentes).`,
        md`b) $\mathrm{R{-}COOH + CH_3OH \rightleftharpoons R{-}COOCH_3 + H_2O}$; produto: éster (éster metílico do ibuprofeno).`,
      ],
      scoring: [
        md`Função correta.`,
        md`Carbono quiral com os quatro ligantes.`,
        md`Reação balanceada com água.`,
      ],
    },
    traps: [
      { trap: md`Chamar amida de amina.`, fix: md`N ligado a carbonila é amida.` },
      { trap: md`Esquecer a água na esterificação ou na hidrólise.`, fix: md`Esterificação libera água; hidrólise consome.` },
      { trap: md`Contar a C=O do éster na hidrogenação.`, fix: md`Só as duplas C=C das cadeias recebem H₂.` },
    ],
    patterns: [
      {
        title: 'Funções e classificação de carbonos num fármaco',
        questions: ['2024 q10', '2026 q10'],
        asks: md`Estrutura de um fármaco: função oxigenada ou todas as funções, carbonos terciários, carbono assimétrico, pares não ligantes.`,
        solve: [
          md`Varra a estrutura grupo por grupo com a tabela de funções.`,
          md`Terciário: ligado a 3 carbonos. Quiral: 4 ligantes diferentes.`,
          md`Pares não ligantes: O 2, N 1, Cl 3, S 2.`,
        ],
        distractors: md`A correção desconta "cetona" para C=O de amida ou éster e quiral marcado em carbono com dois H.`,
      },
      {
        title: 'Reação orgânica e isomeria',
        questions: ['2021 q10', '2022 q10', '2023 q10', '2025 q10'],
        asks: md`Rota de síntese ou molécula natural: função de cada substância, isômeros, quem sofre redução, reagente de uma esterificação, hidrogenação e hidrólise com fórmula molecular.`,
        solve: [
          md`Isômeros: mesma fórmula molecular.`,
          md`Redução: ganho de H ou perda de O.`,
          md`Esterificação: ácido + álcool; ache o álcool pelo pedaço que entra no éster.`,
          md`Hidrogenação: 1 H₂ por C=C; hidrólise de triglicerídeo dá glicerol.`,
        ],
        distractors: md`Fórmula sem balanço de átomos e reagente trocado (álcool no lugar do ácido) perdem o item.`,
      },
    ],
  },

  {
    id: 'unifesp-qui-solucoes',
    subject: 'Química',
    title: 'Soluções, misturas e propriedades coligativas',
    years: [2021, 2022, 2025],
    howItFalls: md`Rótulo de refrigerante com sódio em mol/L e energia (2021), substância pura e destilação de misturas e solubilidade da sacarose em g/L e mol/kg (2022), etilenoglicol como anticongelante com molalidade e crioscopia (2025).`,
    explanation: md`### Unidades de concentração
- **g/L**: massa de soluto por litro de **solução**.
- **mol/L** (molaridade): mol de soluto por litro de solução.
- **mol/kg** (molalidade, $m$): mol de soluto por **kg de solvente**. Não depende da temperatura: é a usada nas propriedades coligativas.

### Crioscopia
$$\Delta t = K_c \cdot m \cdot i$$
$i$ é o fator de van't Hoff: 1 para soluto molecular (etilenoglicol, sacarose); para iônicos, o número de íons (NaCl ≈ 2). Etilenoglicol 6,2 g (0,1 mol) em 28 g de água: $m = 0{,}1/0{,}028 \approx 3{,}57$ mol/kg; $\Delta t = 1{,}86\cdot3{,}57 \approx 6{,}6$ °C; congela a −6,6 °C. Mesma lógica: ebulioscopia (sobe o ponto de ebulição) e osmoscopia.

### Solubilidade e condutividade
"Semelhante dissolve semelhante": a sacarose e o etilenoglicol têm muitos **OH** e fazem **ligações de hidrogênio** com a água. A sacarose é molecular: dissolve sem formar íons, por isso a solução **quase não conduz** eletricidade.

### Misturas
Substância pura tem composição fixa e mudança de estado em temperatura constante (etanol anidro). Etanol 70% é mistura; **destilação simples** separa sólido dissolvido de líquido (salmoura); líquidos miscíveis pedem destilação **fracionada**. Etanol e água formam **azeótropo** (~96%).

### Energia de alimento
Energia = $m\,c\,\Delta T$. Com 613 kJ e 1 kg de água ($c = 4{,}18$ kJ/kg°C): $\Delta T \approx 147$ °C (teórico).`,
    formulas: [
      { tex: md`\Delta t = K_c\cdot m\cdot i`, meaning: md`Abaixamento do ponto de congelamento; $m$ em mol/kg de solvente.` },
      { tex: md`m = \frac{n_{\text{soluto}}}{m_{\text{solvente}}\,(\mathrm{kg})}`, meaning: md`Molalidade.` },
    ],
    applications: [
      md`**Biologia**: osmose e soro fisiológico.`,
      md`**Cotidiano**: sal na estrada congelada, anticongelante de motor.`,
      md`**Física**: calor sensível na energia de alimentos.`,
    ],
    strategy: [
      md`Veja se a pergunta é por litro de solução ou por kg de solvente.`,
      md`Converta gramas de solvente para kg antes de dividir.`,
    ],
    examples: [
      {
        title: 'Sal na estrada',
        prompt: md`Quanto congela a água com 58,5 g de NaCl em 1 kg ($K_c = 1{,}86$)?`,
        steps: [md`1 mol de NaCl, $i = 2$.`, md`$\Delta t = 1{,}86\cdot1\cdot2 = 3{,}72$ °C → −3,72 °C.`],
      },
    ],
    discursive: {
      prompt: md`Dissolvem-se 18 g de glicose (180 g/mol) em 200 g de água ($K_c = 1{,}86$). a) Por que a glicose é solúvel e a solução não conduz eletricidade? b) Calcule a molalidade e a temperatura de congelamento.`,
      modelAnswer: [
        md`a) Tem vários grupos OH que fazem ligações de hidrogênio com a água; é molecular e não se ioniza, então não há íons livres.`,
        md`b) $n = 0{,}1$ mol; $m = 0{,}1/0{,}2 = 0{,}5$ mol/kg; $\Delta t = 1{,}86\cdot0{,}5 = 0{,}93$ °C; congela a −0,93 °C.`,
      ],
      scoring: [
        md`Ligação de hidrogênio.`,
        md`Ausência de íons.`,
        md`Molalidade com kg de solvente.`,
        md`Temperatura negativa final.`,
      ],
    },
    traps: [
      { trap: md`Dividir pela massa da solução na molalidade.`, fix: md`É por kg de solvente.` },
      { trap: md`Responder +6,6 °C como ponto de congelamento.`, fix: md`É abaixamento: a temperatura final é negativa.` },
      { trap: md`Usar $i = 2$ para soluto molecular.`, fix: md`Molecular que não ioniza tem $i = 1$.` },
    ],
    patterns: [
      {
        title: 'Concentrações e coligativas',
        questions: ['2021 q08', '2022 q09', '2025 q08'],
        asks: md`Rótulo ou tabela de solubilidade: concentração em mol/L ou mol/kg, solubilidade justificada pelas interações, crioscopia com molalidade e temperatura final.`,
        solve: [
          md`Escolha a unidade (solução ou solvente).`,
          md`Ligações de hidrogênio para solubilidade; ausência de íons para condutividade.`,
          md`$\Delta t = K_c m$ e subtraia de 0 °C.`,
        ],
        distractors: md`A banca desconta temperatura final positiva e molalidade com massa de solução.`,
      },
      {
        title: 'Substância pura e separação',
        questions: ['2022 q06'],
        asks: md`Entre materiais líquidos, qual é substância pura e qual se separa por destilação simples, e uma cromatografia em papel.`,
        solve: [
          md`Pura: composição fixa (etanol anidro).`,
          md`Destilação simples: sólido dissolvido em líquido (salmoura).`,
          md`Cromatografia: componentes sobem com velocidades diferentes conforme a afinidade com o papel e o solvente.`,
        ],
        distractors: md`Confundir etanol 70% com substância pura e propor destilação simples para dois líquidos são os erros cobrados.`,
      },
    ],
  },

  {
    id: 'unifesp-qui-eletro-nuclear',
    subject: 'Química',
    title: 'Eletroquímica e radioatividade',
    years: [2023, 2024, 2026],
    howItFalls: md`Pilha com polo negativo e troca de padrão de potencial (2023), enxofre-35 com emissão beta e meia-vida (2024), eletrólise de cromo com cálculo de carga e do número x do íon (2026), amerício-241 com nêutrons, meia-vida por gráfico e equação nuclear (2026).`,
    explanation: md`### Pilha
O **ânodo** é onde ocorre **oxidação** e é o **polo negativo**; o **cátodo**, redução, polo positivo. Elétrons fluem pelo fio do ânodo para o cátodo. Quem tem **maior potencial de redução** reduz.
$$\Delta E^{\circ} = E^{\circ}_{\text{red}}(\text{cátodo}) - E^{\circ}_{\text{red}}(\text{ânodo})$$
Mudar o padrão de referência (por exemplo, dar 0 V a outro eletrodo) desloca todos os potenciais do mesmo valor: **o ΔE da pilha não muda**.

### Eletrólise e Faraday
Na eletrólise o cátodo também é onde ocorre redução, mas é o **polo negativo** (ligado ao negativo do gerador). Metal se deposita no **cátodo**: $\mathrm{Cr^{x+} + x\,e^- \to Cr}$.
$$Q = i\cdot t \qquad n_{e^-} = \frac{Q}{96\,500}$$
0,5 A por 2 h: $Q = 0{,}5\cdot7\,200 = 3\,600$ C → $n_{e^-} = 0{,}0373$ mol. 0,65 g de Cr (52 g/mol) = 0,0125 mol. $x = 0{,}0373/0{,}0125 \approx 3$: $\mathrm{Cr^{3+}}$.

### Radioatividade
- **Alfa** $\left({}^{4}_{2}\alpha\right)$: número de massa −4, atômico −2.
- **Beta** $\left({}^{\;0}_{-1}\beta\right)$: massa igual, número atômico +1 (um nêutron vira próton). $\,{}^{35}_{16}\mathrm{S} \to {}^{35}_{17}\mathrm{Cl} + {}^{\;0}_{-1}\beta$: reagente e produto são **isóbaros**.
- Nêutrons $= A - Z$. Am-241 ($Z = 95$): 146 nêutrons.
- **Meia-vida**: tempo para a quantidade (ou atividade) cair à metade. Depois de $n$ meias-vidas: $A = A_0/2^n$. S-35, 87 dias; 348 dias = 4 meias-vidas; $A_0 = 10\cdot2^4 = 160$ MBq.
- Em equação nuclear, a soma dos números de massa e a soma dos atômicos se conservam.`,
    formulas: [
      { tex: md`Q = i\,t`, meaning: md`Carga em coulombs; t em segundos.` },
      { tex: md`A = \frac{A_0}{2^{n}}`, meaning: md`$n$ = número de meias-vidas transcorridas.` },
      { tex: md`\Delta E^{\circ} = E^{\circ}_{\text{cát}} - E^{\circ}_{\text{ân}}`, meaning: md`Diferença de potencial da pilha, com potenciais de redução.` },
    ],
    applications: [
      md`**Medicina**: radioisótopos em diagnóstico e terapia.`,
      md`**Indústria**: cromagem e galvanoplastia.`,
      md`**Física**: corrente e carga elétrica.`,
    ],
    strategy: [
      md`Na pilha, escreva as duas semirreações e decida pelo maior potencial de redução.`,
      md`Em Faraday, passe tempo para segundos e conte elétrons por mol de metal.`,
      md`Em equação nuclear, confira as somas em cima e embaixo.`,
    ],
    examples: [
      {
        title: 'Iodo-131',
        prompt: md`O I-131 tem meia-vida de 8 dias. Quanto resta de 80 mg depois de 24 dias?`,
        steps: [md`24/8 = 3 meias-vidas.`, md`$80/2^3 = 10$ mg.`],
      },
    ],
    discursive: {
      prompt: md`Na prateação de uma peça, uma corrente de 2 A passa por 1 930 s numa solução de Ag⁺. a) Em qual eletrodo a prata se deposita? Escreva a semirreação. b) Calcule a massa de prata depositada (Ag = 108; F = 96 500 C/mol).`,
      modelAnswer: [
        md`a) No cátodo, polo negativo: $\mathrm{Ag^+ + e^- \to Ag}$.`,
        md`b) $Q = 2\cdot1\,930 = 3\,860$ C → $n_{e^-} = 0{,}04$ mol = mol de Ag → $0{,}04\cdot108 = 4{,}32$ g.`,
      ],
      scoring: [
        md`Cátodo e semirreação.`,
        md`Carga e mol de elétrons.`,
        md`Massa com unidade.`,
      ],
    },
    traps: [
      { trap: md`Dizer que o cátodo é positivo na eletrólise.`, fix: md`Na eletrólise o cátodo é negativo; na pilha, positivo. Em ambos, é redução.` },
      { trap: md`Usar o tempo em horas na fórmula de Faraday.`, fix: md`Segundos.` },
      { trap: md`Achar que a emissão beta muda o número de massa.`, fix: md`Muda só o número atômico (+1).` },
    ],
    patterns: [
      {
        title: 'Pilha e eletrólise',
        questions: ['2023 q09', '2026 q08'],
        asks: md`Semirreação do polo negativo e sentido dos elétrons numa pilha (com troca de referência de potencial), ou eletrólise com depósito de metal, carga e carga do íon.`,
        solve: [
          md`Ânodo = oxidação; menor potencial de redução.`,
          md`Mudar a referência não altera o ΔE.`,
          md`$Q = it$, mol de elétrons ÷ mol de metal = carga do íon.`,
        ],
        distractors: md`A correção desconta polos invertidos e tempo sem conversão.`,
      },
      {
        title: 'Decaimento e meia-vida',
        questions: ['2024 q09', '2026 q09'],
        asks: md`Partícula emitida, equação nuclear balanceada, relação entre reagente e produto (isóbaros, isótopos), nêutrons e meia-vida lida em gráfico ou usada para achar a atividade inicial.`,
        solve: [
          md`Conservação das somas de A e Z.`,
          md`Beta: isóbaros. Alfa: A −4, Z −2.`,
          md`Meia-vida: leia onde a curva cai à metade; $A_0 = A\cdot2^n$.`,
        ],
        distractors: md`Respostas que chamam reagente e produto beta de isótopos e que somam meias-vidas em vez de dividir perdem o item.`,
      },
    ],
  },

  {
    id: 'unifesp-qui-estrutura',
    subject: 'Química',
    title: 'Ligações, Lewis, geometria e polaridade',
    years: [2021, 2023],
    howItFalls: md`Aparece como item a de muitas questões e sozinho em: silvita (ligação iônica e distribuição do K⁺, 2021), irídio (nêutrons e ligação metálica, 2021), atmosfera de Marte (Lewis e geometria do CO₂, organização das moléculas nos estados físicos, 2023). Também nos itens a de 2024 q07, 2025 q07 e 2026 q07.`,
    explanation: md`### Tipos de ligação
- **Iônica**: metal + ametal, com transferência de elétrons (KCl, NaCl). O cátion K⁺ tem distribuição 2-8-8 (perdeu o elétron da 4ª camada).
- **Covalente**: ametais compartilhando pares (CO₂, H₂O, interior de ânions como $\mathrm{SeO_3^{2-}}$).
- **Metálica**: cátions num "mar" de **elétrons livres** (deslocalizados), que explicam a condução elétrica e térmica.

### Lewis e geometria (VSEPR)
Conte os domínios (nuvens eletrônicas) ao redor do átomo central — ligação simples, dupla ou tripla conta como 1 domínio, e cada par livre conta como 1:
| Domínios no central | Pares livres | Geometria | Exemplo |
|---|---|---|---|
| 2 | 0 | linear | CO₂, C₂H₂ |
| 3 | 0 | trigonal plana | BF₃ |
| 4 | 0 | tetraédrica | CH₄ |
| 4 | 1 | piramidal | NH₃ |
| 4 | 2 | angular | H₂O |

Acetileno: $\mathrm{H{-}C{\equiv}C{-}H}$, linear; CO₂: $\mathrm{O{=}C{=}O}$, linear.

### Polaridade
Molécula é **polar** se os vetores das ligações não se cancelam: CO₂ tem ligações polares mas é **apolar** (linear e simétrica); H₂O e NH₃ são polares.

### Forças intermoleculares
Ligação de hidrogênio (H ligado a F, O, N) > dipolo–dipolo > dipolo induzido (London). CO₂ só tem forças de London: por isso é gás e sublima (gelo-seco). **Não existe ligação intermolecular "dentro" de uma molécula**: dentro é ligação covalente.

### Estados físicos
Sólido: partículas organizadas e próximas; líquido: próximas e desordenadas; gás: afastadas e em movimento livre.`,
    applications: [
      md`**Orgânica**: geometria de carbonos sp, sp² e sp³.`,
      md`**Soluções**: polaridade decide solubilidade.`,
      md`**Biologia**: ligação de hidrogênio na água e no DNA.`,
    ],
    strategy: [
      md`Desenhe a estrutura de Lewis com todos os pares antes de decidir a geometria.`,
      md`Polaridade: geometria primeiro, depois veja se os vetores se anulam.`,
    ],
    examples: [
      {
        title: 'HCN',
        prompt: md`Qual a geometria e a polaridade do HCN?`,
        steps: [md`$\mathrm{H{-}C{\equiv}N{:}}$; carbono com 2 domínios, sem par livre: linear.`, md`Extremos diferentes (H e N): vetores não se anulam, polar.`],
      },
    ],
    discursive: {
      prompt: md`O SO₂, gás liberado por vulcões, é angular. a) Por que o SO₂ é polar e o CO₂ não, se os dois têm ligações polares? b) Que tipo de força une moléculas de CO₂ no gelo-seco?`,
      modelAnswer: [
        md`a) No SO₂, o par livre do enxofre deixa a molécula angular, e os vetores das ligações não se cancelam. O CO₂ é linear e simétrico, e os dois vetores se anulam.`,
        md`b) Forças de dipolo induzido (London), porque a molécula é apolar.`,
      ],
      scoring: [
        md`Geometria ligada à soma dos vetores.`,
        md`Força intermolecular correta.`,
      ],
    },
    traps: [
      { trap: md`Dizer que CO₂ é polar por ter ligações polares.`, fix: md`A geometria linear anula os vetores.` },
      { trap: md`Chamar a ligação dentro do CO₂ de intermolecular.`, fix: md`Dentro da molécula é covalente; intermolecular é entre moléculas.` },
    ],
    patterns: [
      {
        title: 'Ligação, distribuição e estrutura de Lewis',
        questions: ['2021 q06', '2021 q07', '2023 q06'],
        asks: md`Tipo de ligação de um mineral ou metal, distribuição do íon, nêutrons, o que explica a condução elétrica, Lewis e geometria de uma molécula e desenho das moléculas em dois estados físicos.`,
        solve: [
          md`Metal + ametal: iônica; metal puro: elétrons livres.`,
          md`Distribuição do íon, não do átomo.`,
          md`Lewis com pares livres → geometria.`,
          md`Desenho: sólido organizado e próximo; gás afastado.`,
        ],
        distractors: md`A correção desconta distribuição do átomo neutro no lugar do íon e "ligação iônica" em metal.`,
      },
    ],
  },
];
