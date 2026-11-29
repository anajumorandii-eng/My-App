# Piloto de transporte pela membrana

O piloto abre em **Visual → Membranas Celulares → Cena 3D**. A bicamada funciona como referência espacial nas cinco etapas. Em **Esquema**, a prancha anterior continua disponível, incluindo os casos de osmose e tonicidade de células animais e vegetais.

| Etapa | O que a cena permite observar |
| --- | --- |
| Barreira | As cabeças dos fosfolipídios se voltam para a água nos dois lados. As caudas delimitam o núcleo hidrofóbico. |
| O₂ | O oxigênio atravessa diretamente a bicamada. As duas setas distinguem o movimento em ambos os sentidos do saldo conforme o gradiente de concentração. |
| Glicose | A glicose passa por uma proteína transportadora. Durante a animação, a abertura alterna entre as faces da membrana. |
| Bomba | As setas de Na⁺ e K⁺ têm sentidos opostos. A leitura mostra 3 Na⁺ para fora e 2 K⁺ para dentro por ATP hidrolisado. |
| ATP | Ao retirar o ATP, as setas da bomba somem e a leitura passa a zero ciclos completos. As partículas dos dois compartimentos continuam no desenho, representando os gradientes iniciais. |

O desenho representa direções, proporções do ciclo da bomba e a organização da bicamada. As posições das partículas e a velocidade da animação são esquemáticas. A passagem de O₂ e glicose usa um exemplo com maior concentração no exterior. O mecanismo da bomba usa gradientes eletroquímicos. O efeito da retirada de ATP é mostrado imediatamente após a troca.

O piloto segue a moldura das cenas imersivas de PCR, Lei de Lenz e Geometria Molecular, com tipografia, tintas e controles compartilhados. A ilustração foi desenhada para este capítulo. As previsões dão retorno durante a exploração, e Testar e Reconstruir registram evidências pelos fluxos do capítulo.

## Conferência no navegador

Com o build de produção servido na porta 3049 e o Chromium já instalado, execute:

```powershell
$env:CRIVO_MEMBRANE_PILOT = '1'
$env:CHROMIUM_PATH = '<caminho do Chrome>'
node scripts/verify-immersive-comparison.mjs
```

O roteiro verifica as cinco etapas, a escolha de ATP, o detalhe, uma previsão incorreta, a câmera pelo teclado, a pausa e o movimento reduzido. Também abre Osmose no Esquema e confirma a chegada à leitura, a Testar e a Reconstruir. Os resultados ficam em `medidas.json`.

As 15 combinações passaram no Chromium no Windows. Foram cinco larguras (360, 390, 834, 1024 e 1440 px) em tema claro, escuro e claro com movimento reduzido. As caixas medidas ficaram separadas, sem rolagem horizontal nem erros de console ou rede. O desenho mudou nos dez casos com movimento ativo e permaneceu estável após a pausa ou com movimento reduzido nos 15 casos. Os perfis de toque foram emulados.

Das 16 capturas, estas mostram as diferenças essenciais:

- [Bicamada em desktop claro](membrana-1440-light-etapa-1.png).
- [O₂ cruzando diretamente](membrana-390-light-etapa-2.png) e [glicose passando pelo transportador](membrana-390-light-etapa-3.png).
- [Bomba com ATP](membrana-390-dark-etapa-5.png) e [a mesma bomba sem ATP](membrana-390-dark-sem-atp.png) no celular em tema escuro.

A revisão das imagens levou a ajustar as setas da glicose para que apontem pela proteína e a distinguir os íons das cabeças dos fosfolipídios. O Safari em iPad físico e a aprovação editorial ficam para revisão.
