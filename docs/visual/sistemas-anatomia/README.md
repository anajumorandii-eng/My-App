# Sistemas humanos no palco de anatomia

Onze capítulos de Fisiologia Animal e Humana abrem sua cena anatômica pelo ID exato na aba Visual. Cada cena usa a moldura, a pausa, a aproximação e o tema do palco do coração. O Esquema, Testar e Reconstruir continuam acessíveis pelo fluxo do capítulo.

| Capítulo | Movimento e inspeção |
| --- | --- |
| Fisiologia da Respiração | Ciclo ventilatório, expiração, troca alvéolo-capilar e controle de pressão parcial de O₂ |
| Fisiologia da Digestão | Deslocamento do bolo pelo esôfago, mistura no estômago, secreções no duodeno e absorção na vilosidade |
| Fisiologia da Excreção | Fluxo pelo ureter, filtração glomerular, reabsorção e secreção no néfron |
| Fisiologia da Sustentação e da Locomoção | Flexão e extensão, com destaque dos músculos antagonistas |
| Fisiologia da Coordenação Nervosa I | Condução ao longo do axônio mielinizado e chegada às terminações |
| Coordenação Nervosa II | Sinal aferente pela raiz dorsal e resposta eferente pela raiz ventral |
| Coordenação Endócrina I | Sinal entre hipotálamo e hipófise e retorno do feedback negativo |
| Coordenação Endócrina II | Comparação da liberação hormonal após refeição e durante jejum |
| Reprodução Humana e Métodos Contraceptivos | Caminho até a tuba e deslocamento do embrião inicial até o útero |
| Sangue e Imunologia | Percurso da linfa e comparação entre resposta primária e secundária |
| Sistemas Sensoriais: Visão e Audição | Foco na retina e transmissão da vibração à cóclea |

A respiração preserva a faixa de 40 a 105 mmHg do instrumento anterior. O gradiente exibido segue a função compartilhada com o Esquema. Quando a PO₂ alveolar chega a 40 mmHg, ela se iguala à do sangue que chega e os marcadores de transferência líquida de O₂ param.

## Peças móveis

Os pulmões e o cotovelo já movem a própria pintura (a caixa torácica se expande,
o antebraço dobra). No alvéolo, as três hemácias do capilar foram recortadas
como peças, no método de `public/visual-assets/RELEVO.md`: cada uma desliza um
trecho no sentido do fluxo, do lado venoso (azul) ao arterial (vermelho), e o
ciclo dissolve para o começo. O trecho é curto porque atrás delas só há cor
chapada, e o vaso é curvo e listrado; a média de cópias deslocadas do próprio
vaso foi testada e puxava pedaços da parede e das outras hemácias. Os
marcadores que corriam pelo vaso saíram, porque passavam por cima delas.

Ficaram sem peça, por ora: a cadeia de ossículos (no tamanho da cena, um giro
visível já enfiava o estribo na parede da janela oval) e os órgãos inteiriços
(rim, néfron, encéfalo, pâncreas, linfonodo, útero, medula, neurônio, olho),
em que nada se separa na própria pintura.

## Referências

A anatomia macroscópica e a inspeção seguem a consulta ao [SampleSize1/Anatomy-Atlas na revisão 6d0db00](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9) e à referência do [olho no Anatomy Atelier](https://github.com/thebuggeddev/anatomy/tree/8c0e6f3/public/models). As ilustrações do palco são autorais. A vilosidade é um desenho em Canvas com o trato digestório em segundo plano. As ampliações representam as relações discutidas no currículo em escala didática.

| Atlas | O que conferir na cena do My Crivo |
| --- | --- |
| [Heart Atlas][heart] | Câmaras, valvas e vasos; corte frontal e aproximação da mitral na [cena do coração](../coracao-atlas-animado/README.md). |
| [Organ Atlas][organ] | Posição dos órgãos e relações entre planos superficiais e profundos; contexto macroscópico para respiração, digestão, excreção, reprodução e coordenação endócrina. |
| [Brain Atlas][brain] e [Nerve Atlas][nerve] | Vista apropriada à região, destaque de estruturas profundas com o entorno visível e trajetos nervosos macroscópicos. |
| [Muscle Atlas][muscle] e [Joint Atlas][joint] | Camadas musculares e relações com a articulação nas cenas de sustentação e locomoção. |
| [Lymph Atlas][lymph] | Relação entre vasos, linfonodos e órgãos linfáticos na cena de sangue e imunologia. |

Use as vistas e camadas do atlas para conferir a anatomia. O movimento
fisiológico, os controles e a escala dos detalhes como alvéolo, vilosidade e
néfron seguem o mecanismo ensinado no capítulo. Antes de incorporar um modelo
externo, confira a licença e os créditos do arquivo específico no atlas de origem.

[heart]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/heart-atlas
[organ]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/organ-atlas
[brain]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/brain-atlas
[nerve]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/nerve-atlas
[muscle]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/muscle-atlas
[joint]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/joint-atlas
[lymph]: https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/lymph-atlas

## Conferência

Os [controles de cena e o tema escuro por sistema](controles-e-temas/README.md)
têm registro de interação e capturas da interface.

As 28 etapas foram abertas no Chromium, nas rotas reais da aba Visual. Na respiração, as verificações incluíram pausa e retomada do relógio, aproximação pelo botão, navegação pelo teclado, movimento reduzido, os extremos do controle de PO₂, troca para Esquema e os temas claro e escuro. Foram conferidos desktop, tablet e celulares de 360 e 390 px.

- [Vídeo de ventilação e hematose](respiracao.mp4)
- [Pulmões no desktop](pulmoes-desktop.png)
- [Gradiente de O₂ no desktop](gradiente-desktop.png)
- [Pulmões aproximados no celular](celular-pulmoes-zoom.png)
- [Alvéolo no tema escuro](celular-alveolo-noite.png)
- [Absorção na vilosidade](fisiologia-da-digestao.png)
- [Reabsorção e secreção no néfron](fisiologia-da-excrecao.png)


O [piloto de respiração de 05/12/2026](piloto-respiracao/README.md) registra os achados, as capturas comparativas e a sequência para o próximo lote.

O [lote de coração e circulação, digestão e excreção](lote-coracao-digestao-excrecao/README.md) registra a inspeção do corte e as passagens de escala da vilosidade e do néfron.

O [lote de locomoção e coordenação nervosa](lote-locomocao-coordenacao/README.md) registra a comparação de flexores e extensores, os nós da mielina e os sentidos do arco reflexo.

O [lote de coordenação endócrina I e II](lote-coordenacao-endocrina/README.md) registra a trajetória da hipófise sem cruzar o tronco encefálico, o feedback negativo no eixo e a distinção entre insulina na refeição e glucagon no jejum.

O [lote de reprodução humana, sangue e imunologia e sistemas sensoriais](lote-reproducao-imunologia-sensoriais/README.md) encerra os onze sistemas humanos, com o trajeto tubário, os vasos aferentes/eferentes e a memória imune no linfonodo, o foco óptico na retina e a transmissão pelos ossículos até a cóclea.
