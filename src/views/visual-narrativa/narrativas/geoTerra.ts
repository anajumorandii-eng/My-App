import type { Narrativa } from '../tipos';

const PELES = ['#c98f66', '#8a5a3c', '#e0b08a', '#5a3a28'];
const ROUPAS = ['#c98a2e', '#3f6c94', '#a8433a', '#5b8a5c', '#efe6d2'];
const gente = (i: number) => ({ pele: PELES[i % 4], cor: ROUPAS[(i * 3) % 5], saia: i % 3 === 1 ? ROUPAS[(i + 2) % 5] : undefined, cabelo: i % 3 === 1 ? 'longo' as const : undefined });

export const movimentosDaTerra: Narrativa = {
  id: 'summary-geografia-movimentos-da-terra', materia: 'geografia', nome: 'Uma volta por dia, outra por ano',
  fecho: 'A rotação faz o dia. A translação sozinha não faz verão: quem faz é o eixo inclinado, apontando sempre para o mesmo lado enquanto a Terra dá a volta. Inclinação mais translação, e pronto, há estações.',
  atos: [
    {
      trilho: 'Rotação', quando: '24 horas', onde: 'Sistema Terra-Sol', titulo: ['O planeta', 'vira o rosto'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'A Terra gira em torno do próprio eixo em cerca de 24 horas. O lado virado para o Sol tem dia; o outro, noite. Nada se acende nem se apaga: é você que passa da luz para a sombra. O giro exato leva 23 horas, 56 minutos e 4 segundos, o dia sideral.',
      gancho: 'E enquanto gira, ela fica parada?', camera: { ang: 10, alt: 16, dist: 12.5, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Dia', em: [-1.7, 2.5, 1.6], nota: 'A face voltada ao Sol num dado momento recebe luz: ali é dia.' }, { t: 'Noite', em: [2, 1.4, 1.4], nota: 'A face oposta fica na sombra do próprio planeta: ali é noite.' }, { t: 'O eixo', em: [1.2, 4.3, 0], nota: 'Linha imaginária em torno da qual a Terra completa a rotação.' }],
      cena: k => { k.estrela([-9.5, 2.6, 1.5], 1.1); k.terra([0, 1.4, 0], 2.3, { frente: -45, vel: .28, eixo: 23.5, sol: [-9.5, 2.6, 1.5], nuvens: true, haste: true }); for (let i = 0; i < 4; i++) k.fluxo('#ffd873', [[-7.6, .4 + i * .7, 1.2], [-5, .4 + i * .7, .8], [-2.7, .5 + i * .66, .4]], { n: 3, r: .06, laco: 5, brilho: true }); k.em([5.2, 3, -4], () => k.com('rocha', () => k.esfera('#c9c6bf', [0, 0, 0], .5))); },
    },
    {
      trilho: 'Translação', quando: '365 dias e 6 horas', onde: 'Órbita da Terra', titulo: ['A volta', 'mais longa'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'Além de girar, a Terra anda em volta do Sol: cerca de 365 dias e 6 horas por volta. As sobras de horas pedem o ano bissexto. A órbita é uma elipse, com o Sol num dos focos. Mas segure o impulso: a distância muda pouco e não é ela que faz verão ou inverno.',
      gancho: 'Então quem faz as estações?', camera: { ang: 0, alt: 35, dist: 16.5, alvo: [0, .6, 0] },
      rotulos: [{ t: 'O Sol, num foco', em: [1, 1.8, 0], nota: 'A órbita é elíptica: o Sol ocupa um dos focos, não o centro.' }, { t: 'A órbita', em: [-3.6, .9, 2], nota: 'Percorrida em cerca de 365,2422 dias, no ciclo das estações.' }, { t: 'Longe ou perto', em: [4.3, .9, 1.2], nota: 'Entre periélio e afélio a diferença é pequena e não explica as estações.' }],
      cena: k => { k.estrela([.8, .7, 0], .85); k.orbita([0, .7, 0], 4.6, 4.1); k.vivo(() => k.terra([0, 0, 0], .55, { vel: 1.6, eixo: 23.5, sol: [.8, .7, 0], noite: .16, haste: true }), (g, t) => { const a = t * .22; g.position.set(Math.cos(a) * 4.6, .7, -Math.sin(a) * 4.1); }); },
    },
    {
      trilho: 'O eixo torto', quando: 'Ao longo do ano', onde: 'Quatro pontos da órbita', titulo: ['Inclinado', 'e teimoso'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'O eixo é inclinado cerca de 23,5 graus e aponta sempre para o mesmo lado, perto da estrela Polar. Por isso, num trecho da órbita o Hemisfério Norte fica virado para o Sol; seis meses depois, é o Sul. Nos equinócios, nenhum dos dois leva vantagem.',
      gancho: 'Como isso se sente na pele?', camera: { ang: 0, alt: 35, dist: 17, alvo: [0, .7, 0] },
      rotulos: [{ t: 'Junho', em: [-4.4, 2, 0], nota: 'Solstício de cerca de 21 de junho: verão no Norte e inverno no Sul.' }, { t: 'Dezembro', em: [4.4, 2, 0], nota: 'Solstício de cerca de 21 de dezembro: verão no Sul e inverno no Norte.' }, { t: 'Março', em: [0, 1.9, -3.8], nota: 'Equinócio por volta de 20 de março: dia e noite com duração quase igual.' }, { t: 'Setembro', em: [0, 1.7, 3.7], nota: 'Equinócio por volta de 22 ou 23 de setembro, sem hemisfério favorecido.' }],
      cena: k => { k.estrela([0, .8, 0], .8); k.orbita([0, .7, 0], 4.3, 3.8); for (const [x, z] of [[-4.3, 0], [4.3, 0], [0, -3.8], [0, 3.8]] as const) k.terra([x, .8, z], .72, { vel: .8, eixo: 23.5, sol: [0, .8, 0], noite: .16, haste: true, linhas: 'zonas' }); k.fluxo('#f0dcae', [[-2.9, .7, 3], [0, .7, 4.5], [2.9, .7, 3]], { n: 3, r: .07, laco: 6, brilho: true }); },
    },
    {
      trilho: 'Verão e inverno', quando: 'Dezembro', onde: 'Hemisférios Sul e Norte', titulo: ['Mesmo dia,', 'dois casacos'], luz: 'dia', chao: 'areia', fundo: 'nada', som: ['mar', 'vento'],
      texto: 'Dezembro. No Sul, o Sol bate de frente e fica mais horas no céu: praia. No Norte, os raios chegam deitados e o dia é curto: neve. Mesma data, mesma distância do Sol. O que muda é o ângulo da luz e o tempo que ela dura. Em junho, troque os casacos.',
      gancho: 'Dá para dividir o planeta por luz?', camera: { ang: 6, alt: 21, dist: 14.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Sul: luz direta', em: [-2.8, 2.6, .4], nota: 'Hemisfério inclinado para o Sol: raios mais diretos e mais horas de luz.' }, { t: 'Norte: luz oblíqua', em: [2.6, 1.9, .8], nota: 'Hemisfério inclinado para longe: a mesma luz se espalha e o dia encurta.' }],
      cena: k => {
        k.agua([-4, .03, 3.4], 7.6, 2.6, true, '#4a9aa8'); for (const [x, z, c] of [[-4, .3, '#c9412c'], [-1.8, .8, '#3f8a9a']] as const) { k.viga('#efe6d2', [x, 0, z], [x + .1, 1.5, z], .03); k.cone(c, [x + .1, 1.3, z], .95, .38, 10); } for (let i = 0; i < 9; i++) k.pessoa([-4.8 + (i % 5) * .85, 0, .9 + Math.floor(i / 5) * .8 + (i % 2) * .3], { ...gente(i), saia: undefined, calca: ['#c9412c', '#e3b83a', '#3f8a9a'][i % 3], descalco: true, sentada: i % 4 === 1, chapeu: i % 4 === 2 ? 'palha' : undefined, rot: i * 1.3, esc: 1.15 }); k.bosque(4, [-4.2, -1.6], 1.3, 'palmeira'); k.estrela([-3.4, 3.7, -3], .42, '#fff3c8'); for (let i = 0; i < 4; i++) k.fluxo('#ffcf5a', [[-3.9 + i * .5, 3.8, -1.8], [-3.8 + i * .5, 2.4, -1], [-3.7 + i * .5, 1.2, -.2]], { n: 2, r: .07, laco: 4, brilho: true });
        k.com('neve', () => k.esfera('#f1f5f7', [4.6, 0, 0], 4.3, [1, .018, 1.15])); k.em([3, .08, -1.8], () => { k.casa([0, 0, 0], { esc: 1.5, parede: '#8a5a3c', teto: '#f4f7f8', luz: true }); }); k.bosque(6, [4.6, -1.8], 1.4, 'pinheiro'); for (let i = 0; i < 6; i++) k.pessoa([1.6 + (i % 3) * .95, .08, .6 + Math.floor(i / 3) * .9], { ...gente(i), cor: ['#5b4a3c', '#3f5870', '#7a3a34'][i % 3], saia: undefined, calca: '#2f3a4a', chapeu: i % 2 ? 'capuz' : 'boina', rot: i, esc: i === 4 ? .85 : 1.15 }); k.esfera('#ffffff', [4.3, .38, 1.6], .36); k.esfera('#ffffff', [4.3, .88, 1.6], .25); k.esfera('#ffffff', [4.3, 1.24, 1.6], .17); k.cone('#d9822e', [4.3, 1.2, 1.78], .03, .16); k.nuvem([2.3, 3.1, -.2], 1.2, { neve: true }); k.fluxo('#ffe7a8', [[7, 1.9, -1], [4.8, 1.2, .3], [2.4, .5, 1.6]], { n: 3, r: .06, laco: 5, brilho: true });
      },
    },
    {
      trilho: 'Zonas de luz', quando: 'Média do ano', onde: 'Planeta Terra', titulo: ['Cinco faixas,', 'três climas de luz'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'O ângulo da luz divide o planeta em faixas. Entre os trópicos, a cerca de 23,5° de latitude, fica a Zona Tropical, com raios mais diretos. Entre os trópicos e os círculos polares, a 66,5°, as Temperadas, onde a luz varia mais entre as estações. Além dos círculos, as Polares.',
      gancho: 'O que acontece lá no extremo?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Zona Tropical', em: [.6, 1.5, 2.5], nota: 'Entre Câncer e Capricórnio: raios mais diretos e maiores temperaturas médias.' }, { t: 'Zona Temperada', em: [1.2, 3, 1.7], nota: 'Entre trópicos e círculos polares: maior variação da insolação no ano.' }, { t: 'Zona Polar', em: [-.4, 3.9, .5], nota: 'Além dos círculos polares: sol da meia-noite e noite polar.' }],
      cena: k => { k.terra([0, 1.4, 0], 2.45, { frente: -30, vel: .06, linhas: 'zonas', noite: .5, faixas: [[-23.5, 23.5, '#e8743c'], [23.5, 66.5, '#6fb06a'], [-66.5, -23.5, '#6fb06a'], [66.5, 90, '#dff0f8'], [-90, -66.5, '#dff0f8']], haste: true }); k.estrela([-9, 3, 5], .9); },
    },
    {
      trilho: 'Meia-noite clara', quando: 'Solstício de junho', onde: 'Além do Círculo Polar Ártico', titulo: ['O Sol', 'esquece de se pôr'], luz: 'tarde', chao: 'neve', fundo: 'montanhas', som: ['vento'],
      texto: 'Além do Círculo Polar, há dias de verão em que o Sol roda pelo horizonte e não se põe: é o sol da meia-noite. No inverno vem o troco, a noite polar, sem Sol por dias seguidos. Quanto mais perto do polo, mais longos os dois. Tudo efeito daquele eixo inclinado.',
      gancho: '', camera: { ang: 10, alt: 17, dist: 13.5, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O Sol', em: [0, 2.6, -4], nota: 'No verão local, o polo inclinado para o Sol recebe luz contínua.' }, { t: 'O acampamento', em: [-2, 1.7, .6], nota: 'A meia-noite tem claridade. No inverno, o mesmo lugar vive a noite polar.' }, { t: 'O gelo', em: [3.2, 1.3, 1], nota: 'Mesmo com muitas horas de Sol, os raios chegam muito inclinados.' }],
      cena: k => {
        k.vivo(() => { k.estrela([0, 0, 0], .42); }, (g, t) => { const a = -.5 + t * .07; g.position.set(Math.sin(a) * 9, 2.2, -Math.cos(a) * 8); }); k.com('pano', () => { k.barracaDeCampanha([-2.6, 0, -.2]); k.barracaDeCampanha([-.7, 0, -1.4]); }); k.fogo([-1.4, 0, 1.1], .32); for (const [x, z, r] of [[-2.1, 1.5, 1], [-.7, 1.4, -1], [-1.5, 2, Math.PI]] as const) k.pessoa([x, 0, z], { pele: '#c98f66', cor: '#7a3a34', calca: '#2f3a4a', chapeu: 'capuz', rot: r, esc: 1.25 }); k.relogio([.7, 1.1, .5], .42, 12, { cor: '#5a3c28' }); k.viga('#5a3c28', [.7, 0, .46], [.7, .7, .46], .05, 8); for (const [x, z, r] of [[3.2, .8, .8], [4.4, -.8, 1.1], [2.8, 2.6, .5]] as const) k.iceberg([x, 0, z], r); k.percurso(() => { k.bloco('#7a5232', [0, .1, 0], [1.1, .06, .42]); k.sacos(3, [0, 0], .25, '#c9b48a'); k.pessoa([-.45, .14, 0], { pele: '#c98f66', cor: '#3f5870', chapeu: 'capuz', rot: Math.PI / 2, esc: 1.15 }); }, [[-6, 0, 3], [4, 0, 3.4]], { laco: 18, balanco: .01 });
      },
    },
  ],
};

export const coordenadas: Narrativa = {
  id: 'summary-geografia-coordenadas-geograficas', materia: 'geografia', nome: 'Um endereço para cada ponto da Terra',
  fecho: 'Latitude diz quanto você está ao norte ou ao sul do equador. Longitude, quanto está a leste ou a oeste de Greenwich. Juntas, dão posição. Distância em quilômetros é outra conta.',
  atos: [
    {
      trilho: 'Paralelos', quando: '0° a 90°', onde: 'Do equador aos polos', titulo: ['A pilha', 'de anéis'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'Paralelos são círculos imaginários, paralelos ao equador. Eles medem a latitude: 0° no equador, até 90° em cada polo, sempre com norte ou sul no fim. Um grau de latitude vale quase a mesma distância em qualquer lugar do planeta: cerca de 111 quilômetros.',
      gancho: 'E as linhas de pé?', camera: { ang: 0, alt: 18, dist: 12, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Equador, 0°', em: [.8, 1.4, 2.4], nota: 'Referência da latitude: separa Hemisfério Norte e Hemisfério Sul.' }, { t: 'Polo Norte, 90° N', em: [0, 4.1, 0], nota: 'Maior latitude possível. No polo oposto, 90° sul.' }, { t: '1° ≈ 111 km', em: [2.3, 2.6, 1], nota: 'A distância entre paralelos vizinhos é quase constante no planeta inteiro.' }],
      cena: k => { k.terra([0, 1.4, 0], 2.4, { frente: -35, vel: .1, linhas: 'paralelos', noite: .55, haste: true }); for (const [y, r] of [[1.4, 2.75], [2.63, 2.42], [.17, 2.42], [3.45, 1.52], [-.65, 1.52]] as const) k.orbita([0, y, 0], r, r, y === 1.4 ? '#ff8f6a' : '#ffe2a8', 80); },
    },
    {
      trilho: 'Meridianos', quando: '0° a 180°', onde: 'De polo a polo', titulo: ['Os gomos', 'se encontram'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'Meridianos são semicírculos que ligam um polo ao outro. Medem a longitude, de 0° a 180° para leste ou oeste de Greenwich, referência fixada por convenção. Repare lá em cima: eles se aproximam até se encontrar. No polo, a longitude nem se define.',
      gancho: 'Um grau vale sempre o mesmo?', camera: { ang: 0, alt: 35, dist: 12, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Greenwich, 0°', em: [0, 1.8, 2.5], nota: 'Meridiano de referência: separa os hemisférios leste e oeste.' }, { t: 'Todos no polo', em: [0, 4, .2], nota: 'Os meridianos convergem nos polos, onde a longitude é indeterminada.' }, { t: 'Rumo a 180°', em: [2.4, 1.2, .4], nota: 'A Linha Internacional de Data acompanha o antimeridiano, com desvios políticos.' }],
      cena: k => { k.terra([0, 1.4, 0], 2.45, { frente: 0, linhas: 'meridianos', noite: .55, eixo: 0, haste: true }); k.fluxo('#ffd766', [[.4, 1.4, 2.75], [1.6, 1.4, 2.2], [2.6, 1.4, .8]], { n: 3, r: .09, brilho: true }); k.fluxo('#8fd0ff', [[-.4, 1.4, 2.75], [-1.6, 1.4, 2.2], [-2.6, 1.4, .8]], { n: 3, r: .09, brilho: true }); },
    },
    {
      trilho: 'Grau não é km', quando: 'Qualquer latitude', onde: 'Equador e altas latitudes', titulo: ['A mesma medida,', 'dois tamanhos'], luz: 'dia', chao: 'pedra', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Duas duplas esticam uma corda entre dois meridianos separados pelo mesmo ângulo. No equador, a corda é comprida. Perto do polo, curtinha, porque os meridianos já estão se juntando. Coordenada mede ângulo, não distância. É a troca que mais derruba gente nesse assunto.',
      gancho: 'Como se lê um endereço desses?', camera: { ang: 0, alt: 35, dist: 14.8, alvo: [0, .5, 0] },
      rotulos: [{ t: 'No equador', em: [1.9, .9, 2.6], nota: 'Um grau de longitude tem aqui sua maior distância linear.' }, { t: 'Perto do polo', em: [-1.5, 1, -1.8], nota: 'O mesmo grau de longitude cobre uma distância bem menor.' }, { t: 'O encontro', em: [0, 1.1, -3.6], nota: 'No polo, a distância entre meridianos chega a zero.' }],
      cena: k => {
        for (let i = -3; i <= 3; i++) for (let j = 0; j < 14; j++) { const u = j / 14, v = (j + .72) / 14, f = (q: number) => [i * 1.35 * (1 - q) ** .8, .05, 3.4 - q * 7] as const; k.viga(i ? '#efe6d2' : '#c9412c', [...f(u)], [...f(v)], i ? .035 : .055, 6); } for (const z of [2.6, .2, -1.8]) { const l = 4.05 * (1 - (3.4 - z) / 7) ** .8; k.viga('#3f6c94', [-l, .06, z], [l, .06, z], .03, 6); } k.esfera('#c9412c', [0, .2, -3.6], .2);
        const dupla = (z: number, l: number) => { for (const s of [-1, 1]) k.pessoa([s * l, 0, z], { ...gente(s + 2), saia: undefined, rot: -s * Math.PI / 2, esc: 1.35 }); k.viga('#c98a2e', [-l + .2, .55, z], [l - .2, .55, z], .035, 8); for (const s of [-1, 1]) k.esfera('#c98a2e', [s * (l - .2), .55, z], .07); }; dupla(2.6, 1.21); dupla(-1.8, .36); k.placa('1° no equador: 111 km', [-2.75, .5, 2], { w: 2, h: .5, rot: .25, pes: true }); k.placa('1° perto do polo: menos', [2.6, .5, -1.6], { w: 2.3, h: .5, rot: -.2, pes: true });
      },
    },
    {
      trilho: '23° S, 46° O', quando: 'Leitura resolvida', onde: 'São Paulo', titulo: ['Desce 23,', 'anda 46 para oeste'], luz: 'dia', chao: 'mapa', som: ['vento'],
      texto: 'Leia 23°S, 46°O em dois passos. Do ponto zero, no Golfo da Guiné, onde equador e Greenwich se cruzam, desça 23 graus ao sul. Depois ande 46 graus para oeste. Chegou perto de São Paulo. Número sem a letra da direção cabe em mais de um lugar do mapa.',
      gancho: 'E no celular, cadê as letras?', camera: { ang: 0, alt: 48, dist: 14.5, alvo: [0, 0, 0] },
      rotulos: [{ t: 'O ponto zero', em: [2.88, .7, -1.62], nota: 'Cruzamento do equador com o Meridiano de Greenwich, no Oceano Atlântico.' }, { t: 'São Paulo', em: [-1.6, .9, .9], nota: 'Aproximadamente 23° ao sul do equador e 46° a oeste de Greenwich.' }],
      cena: k => { k.mapa({ oeste: -90, leste: 40, sul: -45, norte: 28, largura: 12, destaque: [{ paises: ['Brazil'], cor: '#8fae6a', alto: .2 }] }); const l = (a: readonly [number, number], b: readonly [number, number], c: string, r: number) => k.viga(c, k.geo(a[0], a[1], .26), k.geo(b[0], b[1], .26), r, 6); l([-90, 0], [40, 0], '#c9412c', .03); l([0, -45], [0, 28], '#c9412c', .03); for (const x of [-75, -60, -45, -30, -15, 15, 30]) l([x, -45], [x, 28], '#f4ecda', .012); for (const y of [-30, -15, 15]) l([-90, y], [40, y], '#f4ecda', .012); k.fluxo('#e3b83a', [k.geo(0, 0, .42), k.geo(0, -12, .42), k.geo(0, -23, .42)], { n: 3, r: .1, laco: 3.4 }); k.fluxo('#fff6dc', [k.geo(0, -23, .42), k.geo(-23, -23, .42), k.geo(-46, -23, .42)], { n: 4, r: .1, laco: 4.4 }); k.alfinete(-46, -23, '#c9412c', .8); k.alfinete(0, 0, '#e3b83a', .5); },
    },
    {
      trilho: 'No aplicativo', quando: 'Hoje', onde: 'Cidade brasileira', titulo: ['Dois sinais', 'de menos'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: 'O aplicativo troca letras por sinais: norte e leste são positivos; sul e oeste, negativos. Então 23°S, 46°O vira algo como −23, −46. Também troca minutos e segundos por casas decimais. A informação é a mesma, só muda a roupa. Esqueceu um sinal? Mudou de hemisfério.',
      gancho: '', camera: { ang: 14, alt: 19, dist: 13.6, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A tela', em: [0, 3.1, 0], nota: 'Graus decimais com sinal: negativo para sul e oeste, positivo para norte e leste.' }, { t: 'O satélite', em: [2.8, 4.2, -1], nota: 'Navegação digital usa a mesma latitude e longitude, em outra notação.' }, { t: 'Quem procura', em: [-1.6, 1.5, 1.4], nota: 'Conferir valor, unidade e direção evita erro de hemisfério.' }],
      cena: k => {
        k.em([0, .1, -.4], () => { k.bloco('#22262a', [0, 0, 0], [1.7, 3.1, .16]); k.bloco('#e9eee6', [0, .16, .06], [1.5, 2.76, .06]); for (const x of [-.45, .15]) k.bloco('#c9d3c4', [x, .2, .1], [.12, 2.6, .01]); for (const y of [.8, 1.7]) k.bloco('#c9d3c4', [0, y, .1], [1.46, .12, .01]); k.bloco('#8fc0d4', [.5, .22, .1], [.44, .52, .01]); k.bloco('#a9c98f', [-.63, 1.9, .1], [.2, .8, .01]); k.vivo(() => { k.esfera('#c9412c', [0, .22, 0], .17); k.cone('#c9412c', [0, -.16, 0], .001, .001); k.viga('#c9412c', [0, 0, 0], [0, .16, 0], .03, 8, .12); }, (g, t) => { g.position.set(.15, 1.72 + Math.abs(Math.sin(t * 2)) * .08, .2); }); }); k.placa('−23, −46', [0, 2.35, -.17], { w: 1.3, h: .36 }); k.vivo(() => k.satelite(.8), (g, t) => { g.position.set(2.6 + Math.sin(t * .2) * .6, 3.9, -1.2); g.rotation.y = t * .15; }); for (let i = 0; i < 9; i++) k.pessoa([-3.2 + (i % 5) * 1.05, 0, 1.2 + Math.floor(i / 5) * .9 + (i % 2) * .3], { ...gente(i), mao: i % 4 === 1 ? 'mala' : undefined, rot: i % 2 ? Math.PI : .6 * i, esc: 1.2 }); k.percurso(() => k.carro('#c98a2e'), [[-7, 0, 3.4], [7, 0, 3.4]], { laco: 10, balanco: .01 }); k.percurso(() => k.carro('#3f6c94'), [[7, 0, -2], [-7, 0, -2]], { laco: 12, balanco: .01 }); for (const x of [-3.4, 3.4]) k.poste([x, 0, -1], 2.7);
      },
    },
  ],
};

export const fusosHorarios: Narrativa = {
  id: 'summary-geografia-sistema-de-fusos-horarios', materia: 'geografia', nome: 'Que horas são, e onde?',
  fecho: 'Quinze graus, uma hora. Para leste, o relógio adianta; para oeste, atrasa. Em viagem, some primeiro o tempo de voo e só depois troque o fuso. Misturar as duas contas é o erro clássico.',
  atos: [
    {
      trilho: 'Quinze graus', quando: '360° em 24 horas', onde: 'Planeta Terra', titulo: ['Uma fatia', 'por hora'], luz: 'espaco', chao: 'espaco', som: ['vento'],
      texto: 'A Terra completa 360 graus em 24 horas. Divida: 15 graus por hora. O modelo teórico fatia o planeta em 24 gomos de 15 graus. Enquanto é meio-dia num ponto, é meia-noite do lado oposto. Como o giro vai de oeste para leste, o Sol aparece antes para quem está a leste.',
      gancho: 'Qual gomo é o zero?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Meio-dia', em: [-2.2, 1.7, 1], nota: 'Meridiano voltado ao Sol. No ponto diametralmente oposto é meia-noite.' }, { t: 'Um fuso, 15°', em: [.4, 2.2, 2.3], nota: 'No modelo teórico: 360 graus divididos por 24 horas.' }, { t: 'O giro', em: [1.6, .2, 1.8], nota: 'De oeste para leste: por isso o leste tem horário adiantado.' }],
      cena: k => { k.estrela([-9.5, 2.2, 2], 1.1); k.terra([0, 1.4, 0], 2.4, { frente: -30, vel: .22, linhas: 'fusos', sol: [-9.5, 2.2, 2], noite: .22, haste: true }); k.fluxo('#ffd766', [[-1.8, .7, 2.1], [0, .6, 2.85], [1.8, .7, 2.1]], { n: 3, r: .1, laco: 4, brilho: true }); },
    },
    {
      trilho: 'O marco zero', quando: '1884', onde: 'Conferência Internacional do Meridiano', titulo: ['O zero', 'foi votado'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['multidao', 'sino'],
      texto: 'Em 1884, a Conferência Internacional do Meridiano adota Greenwich, na Inglaterra, como longitude zero. A hora oficial de cada país veio depois, por decisão nacional. Hoje a referência é o UTC, baseado em relógios atômicos. GMT é ligado à rotação da Terra: não é tradução de UTC.',
      gancho: 'E como se faz a conta?', camera: { ang: -8, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Greenwich', em: [0, 3, -1.4], nota: 'Referência de longitude zero desde a conferência de 1884.' }, { t: 'Os delegados', em: [-2.4, 1.6, .8], nota: 'A adoção dos horários civis ocorreu por decisões de cada país.' }, { t: 'O globo', em: [2.7, 2.3, .2], nota: 'Fusos oficiais seguem decisões políticas e podem fugir dos meridianos.' }],
      cena: k => { k.mesa([-.4, 0, 0], 3.4, 1.1, { papeis: 9, h: .56 }); for (let i = 0; i < 6; i++) k.pessoa([-1.9 + i * .62, 0, -.95], { pele: PELES[i % 3 === 1 ? 2 : i % 3], cor: ['#2f3a4a', '#3a3632', '#5b4a3c'][i % 3], barba: i % 2 === 0, braco: i === 3 ? 'alto' : 'baixo', esc: 1.35 }); for (let i = 0; i < 5; i++) k.pessoa([-1.7 + i * .7, 0, 1.05], { pele: '#e0b08a', cor: ['#3a3632', '#4a5a6a'][i % 2], chapeu: i === 1 ? 'cartola' : undefined, rot: Math.PI, esc: 1.3 }); k.planisferio([0, 1.35, -2.2], 3.1, 'simples'); k.viga('#c9412c', [0, 1.36, -2.16], [0, 2.9, -2.16], .02, 6); k.cilindro('#7a5232', [2.8, 0, 0], .5, .55); k.terra([2.8, 1.35, 0], .72, { frente: 0, vel: .2, linhas: 'meridianos', noite: .6, haste: true }); k.relogio([-3.3, 1.9, -1.8], .5, 12); k.viga('#5a3c28', [-3.3, 0, -1.86], [-3.3, 1.5, -1.86], .07, 8); },
    },
    {
      trilho: 'Destino − origem', quando: 'Conta resolvida', onde: 'Brasília e Tóquio', titulo: ['Nove menos', 'menos três'], luz: 'dia', chao: 'mapa', som: ['vento'],
      texto: 'Brasília está em UTC−3; Tóquio, em UTC+9. Faça destino menos origem: 9 − (−3) = 12. Resultado positivo, some à hora de Brasília: Tóquio está 12 horas à frente. A regra protege você do famoso “acho que aqui subtrai”, frase que já custou muita questão.',
      gancho: 'E se houver um voo no meio?', camera: { ang: 0, alt: 50, dist: 14.5, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Brasília, UTC−3', em: [-3.6, .9, 1.1], nota: 'Três horas atrás do UTC: fuso a oeste de Greenwich.' }, { t: 'UTC', em: [-1.3, .8, -1.9], nota: 'Tempo Universal Coordenado: escala baseada em relógios atômicos.' }, { t: 'Tóquio, UTC+9', em: [4.6, .9, -1.3], nota: 'Nove horas à frente do UTC, a leste. Diferença total: 12 horas.' }],
      cena: k => { k.mapa({ oeste: -100, leste: 160, sul: -42, norte: 62, largura: 12.4, destaque: [{ paises: ['Brazil'], cor: '#8fae6a', alto: .2 }, { paises: ['Japan'], cor: '#c9743e', alto: .2 }] }); for (let l = -97.5; l < 160; l += 15) k.viga('#f4ecda', k.geo(l, -42, .2), k.geo(l, 62, .2), .01, 5); k.viga('#c9412c', k.geo(0, -42, .24), k.geo(0, 62, .24), .028, 6); k.alfinete(-47.9, -15.8, '#c9412c', .5); k.alfinete(139.7, 35.7, '#c9412c', .5); k.rota('#e3b83a', k.geo(-47.9, -15.8), k.geo(139.7, 35.7), { alto: 1.1, ate: .6 }); const [bx, , bz] = k.geo(-16, -24), [tx, , tz] = k.geo(88, -16); k.relogio([bx, .62, bz], .42, 8); k.relogio([tx, .62, tz], .42, 8, { cor: '#1f2a3a' }); },
    },
    {
      trilho: 'O voo', quando: '22h, São Paulo', onde: 'Atlântico', titulo: ['Onze horas', 'dentro do avião'], luz: 'noite', chao: 'mapa', som: ['vento', 'maquinas'],
      texto: 'O avião sai de São Paulo às 22h e voa 11 horas até Londres. Primeira conta, só tempo decorrido, sem trocar de fuso: 22 + 11 = 33, ou seja, 9h do dia seguinte. Mas atenção: 9h no relógio de São Paulo. Lá em Londres, ninguém está olhando para ele.',
      gancho: 'E no relógio de lá?', camera: { ang: 0, alt: 46, dist: 14, alvo: [0, .2, 0] },
      rotulos: [{ t: 'São Paulo, 22h', em: [-2.2, .9, 2.3], nota: 'Partida no fuso UTC−3. A duração do voo não depende de fuso.' }, { t: 'Londres', em: [2.4, .9, -2.7], nota: 'Destino em UTC+0, desconsiderando o horário de verão europeu.' }],
      cena: k => { k.mapa({ oeste: -85, leste: 45, sul: -36, norte: 62, largura: 10.4, destaque: [{ paises: ['Brazil'], cor: '#8fae6a', alto: .2 }, { paises: ['United Kingdom'], cor: '#c9743e', alto: .2 }] }); k.alfinete(-46.6, -23.5, '#c9412c', .4); k.alfinete(0, 51.5, '#c9412c', .4); const a = k.geo(-46.6, -23.5, .5), b = k.geo(0, 51.5, .5); k.rota('#ffd766', a, b, { alto: .55, ate: .5 }); k.percurso(() => k.jato(1, '#e8e6de', '#3f6c94'), [a, [(a[0] + b[0]) / 2, 1.3, (a[2] + b[2]) / 2], b], { laco: 11, balanco: 0 }); k.relogio([a[0] + 2.1, .7, a[2] + .1], .45, 10); },
    },
    {
      trilho: 'A chegada', quando: '12h, Londres', onde: 'Aeroporto', titulo: ['Acerte', 'o relógio'], luz: 'inverno', chao: 'palco', fundo: 'moderno', som: ['multidao', 'maquinas'],
      texto: 'Segunda conta, agora sim o fuso: 0 − (−3) = 3 horas. Nove mais três, 12h. Você pousa ao meio-dia do dia seguinte, hora local. Dois passos separados: tempo de voo primeiro, fuso depois. Trocar o passo não dói no avião; dói na prova.',
      gancho: '', camera: { ang: 6, alt: 20, dist: 12.6, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'São Paulo: 9h', em: [-1.8, 3.1, -1.4], nota: 'Hora de partida somada às 11 horas de voo, ainda em UTC−3.' }, { t: 'Londres: 12h', em: [1.8, 3.1, -1.4], nota: 'Mais 3 horas de diferença entre os fusos: horário local de chegada.' }, { t: 'Quem chega', em: [0, 1.6, 1.4], nota: 'Primeiro a duração, depois a conversão entre origem e destino.' }],
      cena: k => { k.relogio([-1.8, 2.2, -1.6], .7, 9); k.relogio([1.8, 2.2, -1.6], .7, 12, { cor: '#1f2a3a' }); for (const x of [-1.8, 1.8]) k.viga('#6f7a7c', [x, 0, -1.68], [x, 1.5, -1.68], .06, 10); k.placa('SÃO PAULO', [-1.8, 1.05, -1.55], { w: 1.4, h: .32 }); k.placa('LONDRES', [1.8, 1.05, -1.55], { w: 1.4, h: .32 }); k.fluxo('#c98a2e', [[-.9, 2.2, -1.5], [0, 2.55, -1.5], [.9, 2.2, -1.5]], { n: 2, r: .09, laco: 3 }); k.bloco('#4a4d50', [0, .28, 1], [6.4, .1, .8]); k.bloco('#8a9197', [0, 0, 1], [6.2, .28, .6]); for (let i = 0; i < 6; i++) k.percurso(() => { k.bloco(ROUPAS[i % 5], [0, 0, 0], [.42, .34, .3]); k.bloco('#2b2927', [0, .34, 0], [.16, .05, .05]); }, [[-3.1, .38, 1], [3.1, .38, 1]], { laco: 12, fase: i / 6, balanco: 0 }); for (let i = 0; i < 9; i++) k.pessoa([-3 + (i % 5) * 1.45, 0, i < 5 ? 1.9 : -.2 + (i % 2) * .3], { ...gente(i), mao: i % 2 ? 'mala' : undefined, rot: i < 5 ? Math.PI + (i - 2) * .2 : i, esc: 1.3 }); },
    },
  ],
};

export const projecoes: Narrativa = {
  id: 'summary-geografia-projecoes-cartograficas', materia: 'geografia', nome: 'Todo mapa mente em alguma coisa',
  fecho: 'Não existe projeção certa. Existe a que preserva o que você precisa: ângulo para navegar, área para comparar territórios, distância a partir de um centro. Pergunte sempre o que o mapa sacrificou.',
  atos: [
    {
      trilho: 'A casca', quando: 'Problema geométrico', onde: 'Da esfera ao plano', titulo: ['Tente achatar', 'uma laranja'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Abra a casca de uma laranja sobre a mesa: ou rasga, ou estica. Com a Terra é igual. É impossível passar uma esfera para o plano sem deformar área, forma, distância ou direção. Os círculos vermelhos têm todos o mesmo tamanho no globo. Fique de olho neles.',
      gancho: 'E se eu quiser só navegar?', camera: { ang: 4, alt: 21, dist: 13, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'A esfera', em: [-2.7, 2.9, 0], nota: 'Superfície curva: não se abre no plano sem deformação.' }, { t: 'Os gomos', em: [1.3, 3, -.8], nota: 'Cortar em fatias reduz o estiramento, mas rasga oceanos e continentes.' }, { t: 'A laranja', em: [-.6, 1.3, 1.5], nota: 'Mesma dificuldade em miniatura: a casca só fica plana se rasgar.' }],
      cena: k => { k.cilindro('#7a5232', [-2.8, 0, 0], .6, .5); k.terra([-2.8, 1.75, 0], 1.05, { frente: -45, vel: .15, linhas: 'todas', noite: .6, haste: true }); k.planisferio([1.4, .9, -1], 4.2, 'gomos', { circulos: true, inclinar: .12 }); k.mesa([-.5, 0, 1.4], 1.9, .8, { h: .5 }); k.esfera('#e08a2e', [-1, .72, 1.4], .22); for (let i = 0; i < 6; i++) k.por(k.gomoDeCasca(), '#e08a2e', [-.25 + i * .13, .53, 1.4]); k.pessoa([2.9, 0, 1.3], { ...gente(1), rot: -2.4, esc: 1.4 }); k.pessoa([-3.4, 0, 1.6], { ...gente(2), rot: 2.6, esc: 1.35 }); },
    },
    {
      trilho: 'Mercator', quando: '1569', onde: 'Rotas marítimas', titulo: ['Linha reta,', 'rumo constante'], luz: 'dia', chao: 'mar', fundo: 'mar', som: ['mar', 'vento'],
      texto: 'Em 1569, Gerardus Mercator, cartógrafo flamengo, cria uma projeção conforme: preserva ângulos e formas locais. Para quem navega é ouro, porque o rumo constante vira uma linha reta no mapa. O preço aparece nos círculos: quanto mais longe do equador, mais as áreas crescem.',
      gancho: 'Quanto o mapa exagera?', camera: { ang: 10, alt: 18, dist: 13.4, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Os círculos incham', em: [.8, 3.8, -.6], nota: 'Mesmo tamanho na Terra, tamanhos diferentes no mapa: a área cresce com a latitude.' }, { t: 'A caravela', em: [-3.2, 2.4, .8], nota: 'Rotas de rumo constante aparecem como retas, vantagem prática para navegar.' }],
      cena: k => { k.em([1.2, .1, -.6], () => { k.com('madeira', () => k.bloco('#8a6240', [0, 0, 0], [4.6, .16, 2.4])); for (const s of [-1, 1]) k.barris(2, [s * 1.9, .6], .2); k.planisferio([0, .45, -.2], 3.4, 'mercator', { circulos: true, inclinar: .1 }); k.pessoa([-1.6, .16, .7], { pele: '#e0b08a', cor: '#5b3a34', barba: true, chapeu: 'boina', braco: 'alto', rot: 2.6, esc: 1.35 }); k.pessoa([1.2, .16, .9], { ...gente(0), rot: -2.7, esc: 1.25 }); }); k.percurso(() => k.caravela(1, '#a8332c'), [[-6, 0, 2.2], [-2.6, 0, 1.2]], { ate: .8, balanco: .03 }); },
    },
    {
      trilho: 'O gigante falso', quando: 'Comparação de áreas', onde: 'Groenlândia e África', titulo: ['Catorze vezes', 'menor'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Na Mercator, a Groenlândia parece do tamanho da África. Na realidade, a África é cerca de catorze vezes maior. O mapa virou padrão de sala de aula por inércia, e a crítica veio: ele aumenta países de latitude alta, em geral do Norte rico, e encolhe os tropicais.',
      gancho: 'Dá para corrigir a área?', camera: { ang: 0, alt: 20, dist: 12.8, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Groenlândia no mapa', em: [-2.4, 3.7, -1], nota: 'Muito ampliada por estar em latitude alta, efeito da projeção.' }, { t: 'África de verdade', em: [1.8, 2.7, .3], nota: 'Área cerca de catorze vezes maior que a da Groenlândia.' }, { t: 'Groenlândia de verdade', em: [3, 1.4, 1.6], nota: 'Aqui, desenhada na mesma escala de área da África ao lado.' }],
      cena: k => { const af = ['Algeria', 'Libya', 'Egypt', 'Sudan', 'S. Sudan', 'Chad', 'Niger', 'Mali', 'Mauritania', 'Morocco', 'W. Sahara', 'Tunisia', 'Senegal', 'Gambia', 'Guinea', 'Guinea-Bissau', 'Sierra Leone', 'Liberia', "Côte d'Ivoire", 'Ghana', 'Togo', 'Benin', 'Burkina Faso', 'Nigeria', 'Cameroon', 'Central African Rep.', 'Ethiopia', 'Eritrea', 'Djibouti', 'Somalia', 'Somaliland', 'Kenya', 'Uganda', 'Rwanda', 'Burundi', 'Tanzania', 'Dem. Rep. Congo', 'Congo', 'Gabon', 'Eq. Guinea', 'Angola', 'Zambia', 'Malawi', 'Mozambique', 'Zimbabwe', 'Botswana', 'Namibia', 'South Africa', 'Lesotho', 'eSwatini', 'Madagascar']; k.planisferio([-2.1, .7, -1.2], 3.9, 'mercator', { destaque: [{ paises: ['Greenland'], cor: '#c9412c' }, { paises: af, cor: '#d99a3a' }] }); k.silhueta(af, '#d99a3a', [1.85, .55, .1], 23); k.silhueta(['Greenland'], '#c9412c', [3.15, .5, 1.5], 23); for (let i = 0; i < 4; i++) k.pessoa([-3.2 + i * .85, 0, 1.5 + (i % 2) * .4], { ...gente(i), rot: Math.PI + .3 * (1 - i), esc: 1.3 }); },
    },
    {
      trilho: 'Equivalente', quando: 'Comparar territórios', onde: 'Projeção de Peters', titulo: ['Área certa,', 'forma esticada'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Projeções equivalentes, como a de Peters, conservam a proporção das áreas. A África volta a ser enorme. Em troca, os continentes ficam compridos: a forma pagou a conta. Olhe os círculos: agora têm todos a mesma área, mas uns esticam e outros achatam.',
      gancho: 'E a distância, quem preserva?', camera: { ang: -6, alt: 20, dist: 12.4, alvo: [0, 1.3, 0] },
      rotulos: [{ t: 'Mesma área', em: [.4, 2.5, -.8], nota: 'Os círculos ocupam áreas iguais no mapa, embora mudem de formato.' }, { t: 'Forma alongada', em: [-1.5, 3.4, -.8], nota: 'Para manter a área, a projeção distorce o contorno dos continentes.' }, { t: 'A turma', em: [1.6, 1.5, 1.6], nota: 'Boa escolha para comparar o tamanho real de países e regiões.' }],
      cena: k => { k.planisferio([0, .75, -1], 4.6, 'equivalente', { circulos: true, inclinar: .06 }); for (let i = 0; i < 9; i++) k.pessoa([-2.8 + (i % 5) * 1.35, 0, 1.4 + Math.floor(i / 5) * .8], { ...gente(i), mao: i % 2 ? 'livro' : undefined, rot: Math.PI, esc: 1.1 }); k.pessoa([-3, 0, -.2], { ...gente(5), braco: 'alto', rot: .9, esc: 1.45 }); },
    },
    {
      trilho: 'Equidistante', quando: 'A partir de um centro', onde: 'Azimutal, centrada em São Paulo', titulo: ['Tudo medido', 'daqui'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: 'Na azimutal equidistante, a distância do centro a qualquer ponto está correta. Coloque São Paulo no meio e meça dali para onde quiser. Mas só dali: entre dois outros pontos, a medida não vale. Nenhuma projeção preserva distância entre todos os pares.',
      gancho: '', camera: { ang: 4, alt: 20, dist: 12.4, alvo: [0, 1.6, 0] },
      rotulos: [{ t: 'O centro', em: [0, 2.6, -.7], nota: 'As distâncias a partir deste ponto são corretas em qualquer direção.' }, { t: 'Os anéis', em: [1.4, 3.7, -.7], nota: 'Cada anel reúne pontos à mesma distância do centro escolhido.' }, { t: 'A borda', em: [-1.9, 1.3, -.7], nota: 'Longe do centro, forma e área ficam muito deformadas.' }],
      cena: k => { k.planisferio([0, .55, -1], 3.7, 'azimutal', { centro: [-46.6, -23.5], inclinar: .06 }); for (const s of [-1, 1]) { k.mesa([s * 3, 0, .9], 1.4, .7, { h: .52, papeis: 3 }); k.bloco('#22262a', [s * 3, .56, .75], [.7, .44, .05]); k.luzinha('#7fc0d8', [s * 3, .79, .785], .001); k.bloco('#8fc6d8', [s * 3, .6, .782], [.62, .36, .01]); k.pessoa([s * 3, 0, 1.6], { ...gente(s + 2), rot: Math.PI, esc: 1.35 }); } k.pessoa([-1.2, 0, 1.2], { ...gente(6), braco: 'alto', rot: 2.8, esc: 1.4 }); k.foco = { em: [0, 2.6, .8], forca: 14, cor: '#dff0ff' }; },
    },
  ],
};
