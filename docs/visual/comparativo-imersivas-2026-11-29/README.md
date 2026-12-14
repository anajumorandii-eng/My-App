# Comparativo das cenas imersivas — PCR, Lei de Lenz e Geometria Molecular

Base: `3ee3634a797dd57c3a3ea6103d665716f6123fe5`, conferida no GitHub em 29/11/2026. O lote examina as três experiências existentes; não acrescenta capítulos nem altera as evidências de estudo ou o conteúdo dos resumos.

## Referência e critérios

A PCR é a referência de composição desta rodada: o objeto científico ocupa a cena e muda com o mecanismo explicado. Foram consultados `CENA-IMERSIVA-PCR.md`, `PADRAO-VISUAL-OBRIGATORIO.md` e as cinco imagens de `docs/visual-personalizado/referencias-aprovadas/`.

| Cena | Mecanismo próprio preservado | Comparação final | Relação com a leitura |
| --- | --- | --- | --- |
| PCR | Separação das fitas, primers e síntese progressiva | Com e sem primers; contador de novas fitas | Recorte de Biotecnologia; a leitura também aborda DNA recombinante e outras técnicas |
| Lei de Lenz | Fluxo e sentido da corrente determinados por `lenzPhysics.ts` | Ímã em movimento ou parado | Percurso de indução eletromagnética |
| Geometria Molecular | Arranjos VSEPR, pares livres e ângulos dos dados canônicos | H₂O polar e CO₂ apolar | Percurso de geometria e polaridade |

As três mantêm perguntas de previsão, explicação após erro, inspeção do objeto, câmera, pausa, duas tintas e apresentação estática com movimento reduzido. A passagem para a leitura e os modos Testar/Reconstruir continuam independentes das previsões locais. Não se cria um segundo histórico de domínio.

## Achados reproduzidos na versão publicada

O roteiro `scripts/verify-immersive-comparison.mjs` foi executado contra `https://mycrivo.com`, em 360×800 e 1024×900, tema claro e movimento reduzido: seis combinações. As medidas e capturas ficam em `antes/`.

| Cena/largura | Achado |
| --- | --- |
| PCR / 360 | Etiqueta sobre a legenda da leitura numérica, nas cinco etapas e após interações |
| PCR / 1024 | Título da etapa de extensão sobre a leitura; retorno de previsão sobre a leitura numérica |
| Lenz / 360 | Etiqueta sobre a leitura e sobre os controles da câmera |
| Lenz / 1024 | Sem colisão entre as caixas medidas |
| Geometria / 360 e 1024 | Sem colisão entre as caixas medidas |

As colisões são interseções de mais de 2 px em ambos os eixos. O roteiro inclui título, assunto, indicador, dica de gesto, leitura completa, etiqueta, câmera, texto e previsão. Medir só o número, sem a legenda, deixava passar parte das colisões do celular.

## Ajustes

- A etiqueta considera sua caixa visível e os obstáculos reais da cena, incluindo o indicador e a dica de gesto. O lugar livre mais próximo da posição preferida substitui os limites fixos que invadiam as legendas e os botões. O fio de chamada acompanha a nova posição, inclusive depois de girar a cena pelo teclado.
- Em Lenz, a revisão da primeira correção encontrou a etiqueta sobre os polos do ímã, apesar de as caixas HTML estarem separadas. O posicionamento agora considera também o ímã, a espira e as legendas projetadas do canvas. No celular, a casca cresce pela folga medida quando falta espaço entre o objeto e a leitura; a reserva é recalculada ao mudar de etapa ou abrir uma explicação.
- O redimensionamento do canvas comum ocorre no início do quadro, antes do desenho. O `ResizeObserver` agenda essa atualização: mudar o bitmap depois do desenho o apagava por um quadro quando a altura variava durante a animação de Lenz.
- O tamanho e a largura do título passam a considerar o contêiner da cena. Na largura intermediária, usar apenas `7vw` e 46% da cena para o texto fazia o título da PCR ocupar quatro linhas.
- A casca reserva espaço adicional quando a previsão ou o detalhe acrescentam texto. Isso impede a explicação de subir sobre a leitura numérica.
- Geometrias, valores físicos, textos científicos, catálogo, revisões dos capítulos e chaves de progresso não foram modificados.

## Validação desta rodada

Os testes específicos de componentes e posicionamento passaram: 43 testes em quatro arquivos. O build de produção e `npm run lint` também passaram.

A execução integral de `npm test -- -- --pool=threads --maxWorkers=2` passou no código final: 1.457 testes de servidor e bibliotecas e 3.564 testes de interface (285 arquivos), sem falhas nem testes pulados. Nesta máquina de 8 GB foram usados dois workers, com o servidor local e os navegadores de conferência fechados. O teste `ReviewSummaryText.test.tsx` aguarda explicitamente o fim do carregamento assíncrono do Markdown por até 5 s antes das verificações de rótulos e de ocultação do gabarito; essas asserções e o limite global de 15 s foram preservados. Para os testes de PDF, `CHROMIUM_PATH` aponta para o Chrome instalado e o PATH da sessão inclui o Poppler 26.09.0 portátil.

O roteiro final passou nas 45 combinações no Chromium no Windows, com largura e toque emulados nos perfis mobile: três cenas × cinco larguras (360, 390, 834, 1024 e 1440 px) × três condições (claro, escuro e claro com movimento reduzido). Em todas elas:

- cinco etapas, cenário alternativo, detalhe e uma previsão incorreta representativa, também com detalhe aberto, sem colisão entre as caixas medidas;
- nenhum estouro horizontal, erro de execução/console ou resposta HTTP de erro;
- pausa ou movimento reduzido conservando o quadro, giro pelo teclado alterando o desenho, foco visível e controles alcançáveis;
- passagem para a leitura e abertura de Testar e Reconstruir;
- fontes reais carregadas, incluindo Inter, Newsreader e Kalam.

A continuidade da animação foi conferida em 600 quadros de Lenz no perfil mobile de 360×800, em tema claro: 300 nas etapas 1 e 4. A altura do canvas mudou durante as duas amostras, sem quadro vazio. A coleta lê um pixel do fundo após os callbacks de renderização e as notificações de redimensionamento; os dados ficam no campo `motion` do mesmo JSON de medidas.

As medidas completas estão em [`depois/medidas.json`](depois/medidas.json). A coleta aguarda as fontes e três quadros de renderização para acompanhar o reposicionamento que usa `ResizeObserver`. Além das caixas HTML, o roteiro mede os textos `N`, `S`, `B induzido` e `face N/S` desenhados em Lenz e verifica se a etiqueta os encobre. Isso não substitui a inspeção visual do desenho. Os casos com movimento normal são pausados para medir a composição sem depender do instante da animação. As imagens mostram estados estáticos, com movimento pausado ou reduzido. O recorte isola a cena: os demais elementos da página ficam invisíveis somente durante a captura, pois a navegação fixa atravessava a imagem. As medidas e a conferência de alcance dos controles usam a página sem essa alteração.

### Exemplo: extensão da PCR em 1024 px

| Antes | Depois |
| --- | --- |
| ![Título sobre a leitura da temperatura](antes/pcr-1024-light-etapa-4.png) | ![Título em duas linhas, separado da leitura](depois/pcr-1024-light-etapa-4.png) |

Outras capturas: [Lenz no celular](depois/lenz-390-dark-etapa-5.png), [Geometria Molecular no desktop](depois/molecula-1440-light-etapa-1.png) e [Geometria Molecular no celular](depois/molecula-390-dark-etapa-4.png).

Comandos de conferência (Chromium já instalado, sem baixar navegador):

```powershell
$env:CHROMIUM_PATH = '<caminho-do-chrome>'
$env:NODE_ENV = 'production'
$env:PORT = '3049'
npm run build
npm start
# Em outro terminal, com CHROMIUM_PATH definido:
$env:CRIVO_URL = 'http://127.0.0.1:3049'
node scripts/verify-immersive-comparison.mjs
```

Ocorrências do ambiente que não constituem aprovação:

- O servidor Vite respondeu à API, mas demorou a servir a página; a conferência final usa o build de produção local.
- A primeira execução de `npm test` parou nos testes de Node: 1.452 aprovados, três falhas e dois pulados, por `spawnSync pdftotext ENOENT`. O executável foi localizado em `C:/Program Files/Git/ucrt64/bin/` para uso no PATH da sessão.
- O executável do Git é Xpdf 4.06; com ele duas das falhas desapareceram, mas a extração não preservou o `ΔG` exigido pelo terceiro teste. Com Poppler 26.09.0 portátil, instalado fora do repositório e colocado no PATH da sessão, os 13 testes de `bookletPdf.test.ts` passaram. Nenhum teste ou conteúdo foi alterado para contornar a falha.
- Build e checagem de tipos simultâneos pressionaram a memória da máquina de 8 GB. A checagem foi interrompida para refazer as verificações pesadas em sequência.
- Uma execução de interface excedeu o limite de 15 s em `ProvaBanca.test.tsx`; esse limite foi preservado nas rodadas seguintes. Em `ReviewSummaryText.test.tsx`, a espera implícita de 1 s falhou de forma intermitente durante o carregamento do renderizador Markdown. O teste agora aguarda o fim desse carregamento antes de conferir o conteúdo, usando o renderizador real e mantendo as verificações de rótulos e gabarito.

## Limites e próxima decisão

Esta rodada foi validada no Chromium no Windows; a conferência no Safari de um iPad físico permanece pendente. A revisão cobre composição e funcionamento das interações medidas; a aprovação científica e editorial integral das cenas é uma etapa própria. O recorte PCR continua deliberadamente menor que o capítulo de Biotecnologia; alinhar cada etapa da cena com um trecho da leitura é uma decisão posterior de navegação.

Para revisar uma próxima cena nesta linguagem:

1. O objeto, as grandezas e a sequência precisam explicar o mecanismo do assunto; a quantidade de etapas segue a explicação.
2. A estudante deve poder prever uma consequência, observar a mudança no objeto e receber uma explicação quando errar. O cenário final precisa contrastar situações relevantes para o conteúdo.
3. Título, leitura, etiquetas e controles precisam permanecer separados nas cinco larguras, nos dois temas e com movimento reduzido. A inspeção também precisa conferir o objeto desenhado; caixas HTML sem colisão não certificam o canvas.
4. O vínculo com a leitura deve deixar explícito qual parte do capítulo é representada. Explorar não grava uma avaliação paralela à de Testar/Reconstruir.
5. Entregar capturas, medidas reproduzíveis e limites da revisão; a aprovação científica/editorial continua sendo uma decisão explícita.

Uma próxima cena deve preservar a estrutura de experiência, perguntas e acessibilidade, com um objeto e relações próprios do assunto. Não copiar a hélice, o ímã ou a molécula para preencher outro capítulo. O piloto de transporte pela membrana permanece fora deste primeiro lote.
