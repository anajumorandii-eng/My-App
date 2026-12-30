import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

/**
 * Órgãos de modelos anatômicos prontos, em `public/visual/orgaos`, com o
 * crédito em ATTRIBUTION.md. O coração chegou a ser modelado por fórmula aqui
 * mesmo, e a Ana Júlia recusou: órgão que ela conhece de foto não aceita
 * bolas e canos. O roteiro diz em `orgaos` quais precisa, e a cena só abre com
 * eles prontos.
 */
export type NomeDoOrgao = 'coracao' | 'coracao-aberto' | 'pulmoes' | 'torax' | 'diafragma' | 'alveolos' | 'cerebro' | 'abdome' | 'estomago' | 'rim-aberto' | 'rins' | 'corpusculo' | 'peixe' | 'capivara' | 'galinha' | 'nervos' | 'vertebra' | 'mao' | 'olho' | 'olho-corte' | 'orelha' | 'ouvido' | 'hipofise' | 'tireoide' | 'pancreas' | 'adrenal-corte' | 'utero' | 'caranguejo' | 'corpo' | 'braco' | 'joelho' | 'embriao' | 'figado' | 'vagem' | 'drosofila' | 'drosofila-leve' | 'gata' | 'coelho' | 'ovelha' | 'labrador' | 'ervilha-de-cheiro' | 'girafa' | 'acacia' | 'trilobita' | 'amonite' | 'tentilhao' | 'braco-humano' | 'asa-morcego' | 'nadadeira-baleia' | 'pata-cavalo' | 'mariposa' | 'mariposa-escura' | 'tronco' | 'montanha' | 'arvore' | 'muda' | 'arbusto' | 'samambaia' | 'butia' | 'arvore-seca' | 'cacto' | 'palma' | 'folhas-secas' | 'toco' | 'vaca' | 'garca' | 'aguia' | 'pedra-musgo' | 'capim-seco' | 'chamines' | 'coral' | 'galpao' | 'milho' | 'tremoco' | 'carro' | 'ninfeia' | 'cidade' | 'copepode' | 'atum' | 'ovo' | 'geleira' | 'terra' | 'barris' | 'jacare' | 'tatu' | 'arara' | 'tucano' | 'arvore-torta' | 'orelha-de-pau' | 'ovo-pintado' | 'lagarto' | 'cagado' | 'perereca' | 'cacao' | 'libelula' | 'morcego' | 'esqueleto-morcego' | 'beija-flor' | 'gaivota' | 'barbeiro' | 'mosquito' | 'esponja' | 'agua-viva-juba' | 'agua-viva-lua' | 'coral-galho' | 'coral-cerebro' | 'perna' | 'carne' | 'porco' | 'caracol' | 'nautilo' | 'nautilo-corte' | 'polvo' | 'lula' | 'mexilhoes' | 'gafanhoto' | 'borboleta' | 'besouro-larva' | 'besouro-pupa' | 'besouro' | 'exuvia' | 'cigarra' | 'caranguejo-de-rio' | 'lacraia' | 'piolho-de-cobra' | 'camarao' | 'tatuzinho' | 'caranguejeira' | 'vinagreiro' | 'escorpiao' | 'aranha' | 'aranha-teia' | 'mosca' | 'entulho' | 'barata' | 'estrela-do-mar' | 'testa-ourico' | 'estrela-linckia' | 'estrela-areia' | 'pepino-do-mar' | 'bolacha-do-mar' | 'tubarao-azul' | 'raia' | 'pargo' | 'carpa' | 'esqueleto-peixe' | 'planorbideo' | 'ra' | 'girino' | 'serpente' | 'lagartixa' | 'esqueleto-ave' | 'canguru' | 'tiranossauro' | 'amanita' | 'cantarelos' | 'liquen' | 'tronco-shiitake' | 'tronco-podre' | 'pao-fatiado' | 'alga-parda' | 'alga-parda-baixa' | 'pedra-alga' | 'alga-calcaria';
/** Título, autoria e endereço no Sketchfab. A licença exige o crédito visível onde o modelo aparece. */
export const CREDITO_DO_ORGAO: Record<NomeDoOrgao, readonly [string, string, string]> = {
  coracao: ['Realistic Human Heart', 'neshallads', '3f8072336ce94d18b3d0d055a1ece089'],
  'coracao-aberto': ['Beating Heart', 'Dreamwasabducted', 'd9845afb1ee64ad094adc96320c67d98'],
  pulmoes: ['Realistic Human Lungs', 'neshallads', 'ce09f4099a68467880f46e61eb9a3531'],
  torax: ['Human Thorax', 'lissiecowley', '4aba9b2ced344bdf8f09656c6a298b50'],
  diafragma: ['Human Diaphragm', 'Devden', 'b62b76467c6948fbb735c78c0c428d65'],
  alveolos: ['Alveoli Model', 'odesypt', 'bb1526fdcd204973ba5128b948eefc26'],
  cerebro: ['Human Brain', 'agher08', 'c9c9d4d671b94345952d012cc2ea7a24'],
  abdome: ['Digestive and Respiratory Systems Model', 'jumishat', '57baee09c451429888117c4cc43edb02'],
  estomago: ['Stomach', 'SAIKIRAN PANDHINA', '29b78b9373c943a8bb6c5c2cf4592967'],
  'rim-aberto': ['Kidney', 'cgmac', '686992c2a7fb456eaa8997b0366f4062'],
  rins: ['Human Kidney', 'neshallads', 'e1476ceb1e3b4412af5418eee9c5ed08'],
  corpusculo: ['The Nephron: Renal Corpuscle and PCT', 'iqcenter', 'da6df55ddab040ff993742de56f6892f'],
  peixe: ['Goldfish/ crucian carp', 'Usagijin', 'd68d50e2a5e54ec8ac8634ada064417d'],
  capivara: ['Capybara', 'artoire', '56845a31b9ec41f6b4124b9a7ecb64b8'],
  galinha: ['Black Australorp Hen', 'Evan Beasley-Muller', 'f1e9d1004440424383b3fe86843fc284'],
  nervos: ['Nervous System', 'brianj.seely', 'b4c0239fe0a34bbb92606f8a5248d0fa'],
  vertebra: ['Fourth Cervical Vertebra', 'UNCG Imaging Lab', '7c5e902085294a6fa9fda5cc775e0e17'],
  mao: ['Women\'s Hand (Right)', 'Sept', '99d8b27459614a2b96b1f1dcd34d92a2'],
  olho: ['Eyeball - Photorealistic', 'TrentPierce', '5c4565daf20e488fad8e0e4335c5c60a'],
  'alga-calcaria': ['Algue rouge actuelle', 'yannhautevelle', '0297d4e5727d45bd990dbdd884627f54'],
  'pedra-alga': ['Photogrammetry - Rock 01', 'Antoine Bassin', '42bb00287d5b488291380e2e37a224d7'],
  'alga-parda-baixa': ['Claret Asset Base Seaweed', 'Ben Laret', '11a9d94b143346c899487ab34976cc9c'],
  'alga-parda': ['Claret Tall Seaweed', 'Ben Laret', '6a07131b52b34d8992861d3c3ba82a29'],
  'pao-fatiado': ['Sourdough bread- sliced', 'vmastilovic', '0d2d4b879e8d40fa9aadb483f2abef1b'],
  'tronco-podre': ['Rotten tree trunk with moss, fungi and ground', 'ZiemniaQ', 'd4f11fc30fb54f5bbadc8bf6cd7b8740'],
  'tronco-shiitake': ['CC0 シイタケ 🍄 クヌギ原木栽培, Shiitake Mushroom', 'ffish.asia / floraZia.com', '6731c369f1f34f39bc399a46cd01420d'],
  liquen: ['CC0 クロミキゴケ 🍄 Foam Lichen, Stereocaulon nigrum', 'ffish.asia / floraZia.com', 'c63978d64a0c49adb7a90a80cc14bd7a'],
  cantarelos: ['Xixahori familia Aralaren', 'yelizegi - PUNTTULANBRO', '073647d84dac4b46a328a77567c24dcd'],
  amanita: ['Musmirė  - Amanita muscaria', 'Mantas Talmantas', '8b804eac1165473fbf80a57caf82b8cb'],
  tiranossauro: ['Tyrannosaurus Rex skeleton', 'Rigsters', '77e21c4e5d65468bbe11780ae0557b95'],
  canguru: ['Kangaroo', 'Devilmaryart', '580f30f0910948d8bd757109379f52d6'],
  'esqueleto-ave': ['Mounted Loon Skeleton', 'RISD Nature Lab', 'a784da638bf4450e8703819a1d14f2cb'],
  lagartixa: ['CC0 ニホンヤモリ 🦎 Japanese Gecko Lizard', 'ffish.asia / floraZia.com', 'af459d1d6a1640038ceb9bf70af93b70'],
  serpente: ['CC0 シマヘビ 🐍 Striped Snake, Elaphe quadrivirgata', 'ffish.asia / floraZia.com', 'c7794ef4124e450dbfbfb1206fe6b9b2'],
  girino: ['CC0 トノサマガエル 🐸 Black-spotted Pond Frog', 'ffish.asia / floraZia.com', 'fa980b0e38b643849ae396ec6e30a815'],
  ra: ['CC0 トノサマガエル 🐸 ♂ Black-spotted Pond Frog', 'ffish.asia / floraZia.com', 'ef8d05d060a9442297fa7b4542e6d86e'],
  planorbideo: ['Biomphalaria alexandrina (Ehrenberg, 1831)', 'NHM_Imaging', 'cd5c60b1ea114b629d58cefd64cf43f1'],
  'esqueleto-peixe': ['Sea Bass Skeleton', 'Chenchanchong', '46184dc2ccc244138948a69d8c73a2a2'],
  carpa: ['CC0 コイ 🐟 Carp, Cyprinus carpio', 'ffish.asia / floraZia.com', '6b404d20bab34fa99fba848060c42ca7'],
  pargo: ['CC0 マダイ 🐟 Red Seabream, Pagrus major', 'ffish.asia / floraZia.com', '7b27c8bfd19449eb83d35b497f02bf2d'],
  raia: ['CC0 シビレエイ 🦈 ♂ Japanese Sleeper Ray, N. japonica', 'ffish.asia / floraZia.com', '31f1dfb42d7840afb2d896219ea4a593'],
  'tubarao-azul': ['CC0 ヨシキリザメ 🦈 ♀ Blue Shark, Prionace glauca', 'ffish.asia / floraZia.com', 'f2af470413744d109c5e1d6fad8fe992'],
  'bolacha-do-mar': ['Keyhole Arrowhead Sand Dollar', 'RISD Nature Lab', '45f6acb2ce0d477d8547dd20353b4fe7'],
  'pepino-do-mar': ['CC0 アカナマコ Japanese Spiky Sea Cucumber', 'ffish.asia / floraZia.com', '6f011a5c78cf4a1296d537156bd2769b'],
  'estrela-areia': ['CC0 モミジガイ Sand Sea Star, Astropecten scoparius', 'ffish.asia / floraZia.com', '0a9e1faf6a024323991cdcd3f04ed1c6'],
  'estrela-linckia': ['Linckia Laevigata', 'The Smithsonian Institution', 'bb908c03334d47f493955f579fb4313c'],
  'testa-ourico': ['Echinoid: Strongylocentrotus (PRI 78783)', 'Digital Atlas of Ancient Life', 'ff7eca213f1b4afcb22ec5457f244c1b'],
  'estrela-do-mar': ['CC0 イトマキヒトデ Blue Bat Star, Patiria pectinifera', 'ffish.asia / floraZia.com', '14319712a5f445fe8a1eb461eadf6527'],
  barata: ['Cockroach', 'CK', 'cead55b8aa8643d48d67240bad028592'],
  entulho: ['Dirt brick pile', 'axonite', '5a35d7918bb04a1bb21043b1915c0413'],
  mosca: ['Musca domestica', 'Digital Archive of Natural History', '157900941156422fbd9dcdfc38a3be19'],
  'aranha-teia': ['CC0 ナガコガネグモ 🕷️ Orb-weaver Spider, A. bruennichi', 'ffish.asia / floraZia.com', '66bdf27a9f3e4cb49844472b51c96f90'],
  aranha: ['CC0 スジボソハシリグモ 🕷️ Fishing Spider', 'ffish.asia / floraZia.com', '3d62e79f7f4a46bfa6383a9c9311b598'],
  escorpiao: ['Scorpion', 'gozdemrl', '32836c44c370455da53d489d55a508ea'],
  vinagreiro: ['CC0 タイワンサソリモドキ Taiwan Whip Scorpion', 'ffish.asia / floraZia.com', 'f3032885d2cb47e58f8a55496d305faf'],
  caranguejeira: ['Tarantula', 'victorberdugo1', '85703cf5fb2f43b2924724a96fbe076c'],
  tatuzinho: ['Woodlouse', '.hapto GmbH', 'fae04aa296f844c18675f6ae50aefe77'],
  camarao: ['CC0 ホッコクアカエビ 🦐 Alaskan Pink Shrimp, P. eous', 'ffish.asia / floraZia.com', '7bf09478c7f94b419f1b90261c538e65'],
  'piolho-de-cobra': ['CC0 ヤットコアマビコヤスデ Yattoko Amabiko Millipede', 'ffish.asia / floraZia.com', '3144a284a13b41b196d64d0dd72f345b'],
  lacraia: ['CC0 トビズムカデ Chinese Red-headed Centipede', 'ffish.asia / floraZia.com', '8f8d1c0305d04637b7abaf4cb54d25a8'],
  'caranguejo-de-rio': ['CC0 サワガニ 🦀 ♂ Japanese Freshwater Crab', 'ffish.asia / floraZia.com', '48dc404d5d444769955148c893dbb9ad'],
  cigarra: ['CC0 クマゼミ ♀ Black Giant Cicada, C. facialis', 'ffish.asia / floraZia.com', 'b86213db973145ba95badd70131c0611'],
  exuvia: ['CC0 ヒグラシ 抜け殻 Evening Cicada, Tanna japonensis', 'ffish.asia / floraZia.com', 'bf6acfd6a581451a8678321c6665e1f6'],
  besouro: ['CC0 カブトムシ ♂ Japanese Rhinoceros Beetle', 'ffish.asia / floraZia.com', '6395f798f7d243e19975a55b76608a8b'],
  'besouro-pupa': ['CC0 カブトムシ ♂ 蛹 Japanese Rhinoceros Beetle, Pupa', 'ffish.asia / floraZia.com', 'b06a2975b0d14444b18533afead49bb5'],
  'besouro-larva': ['CC0 カブトムシ幼虫 Japanese Rhinoceros Beetle, Larvae', 'ffish.asia / floraZia.com', '53e2710bc9bd4c369549c4d9318d5178'],
  borboleta: ['CC0 アゲハ 🦋 Swallowtail Butterfly, Papilio xuthus', 'ffish.asia / floraZia.com', '4e7170d4d13d4eeebd53fadfcec1cee6'],
  gafanhoto: ['CC0 クルマバッタ 🦗 ♂ Band-winged Grasshopper', 'ffish.asia / floraZia.com', '5b03047578e44f879e2ea6db393b19bf'],
  mexilhoes: ['Mussels at Wilder Ranch', 'Abby Crawford', '6b1c5b9378e44cde8dca4a89eebdfdbb'],
  lula: ['CC0 アオリイカ Bigfin Reef Squid, S. lessoniana', 'ffish.asia / floraZia.com', '8457fc5fb9bc4db8a00fdec43a3f4456'],
  polvo: ['CC0 マダコ 🐙 Common Octopus, Octopus vulgaris', 'ffish.asia / floraZia.com', 'eb98c72af58447fdb72d480e6e741555'],
  'nautilo-corte': ['Chambered Nautilus', 'RISD Nature Lab', 'ad379c7c5ca345ac801bd249d864c94f'],
  nautilo: ['Nautilus Shell', 'RISD Nature Lab', '9b4acc4a177c41e984a0199c6fdcf90e'],
  caracol: ['Snail', 'Jungle Jim', 'dbf11eaef4574ad8ad8b1b3e57d33bf9'],
  porco: ['lowpoly pig', 'fabiotambone', '26ae14bd0d2b4650b4bf878ca85ad06a'],
  carne: ['Meat raw Rib  game ready model', 'KIMMEN_AWIP', '7239ceff0bbf4510afe08656553978e0'],
  perna: ['Leg foot', 'thunk3d.scanner', 'c045c1887ebe4521a8e51a967cb9818f'],
  'coral-cerebro': ['Photorealistic Brain Coral', 'Patric Lengacher', 'b474815522af41cdb609899d6e520fac'],
  'coral-galho': ['Staghorn coral', 'RISD Nature Lab', '8c14ba2dddcb48cb9650e84fb60260e5'],
  'agua-viva-lua': ['Moon jellyfish', 'wiwei', '5d16a811845e451ea6fc19a4e84a1159'],
  'agua-viva-juba': ['Jellyfish_001', 'n-', 'd89af687535340609df38ef3325b285a'],
  esponja: ['#9: Aplysina fistularis', 'Lauren Olinger', 'e927c82f433b42f08d12f7e72d1c8e85'],
  mosquito: ['Aedes aegypti - Adult female - CT Scan', 'etainproject', '23e2e8fc30ea43599dd1711f541394bf'],
  barbeiro: ['CC0 ヨコヅナサシガメ Yokozuna Assassin Bug, A. dohrni', 'ffish.asia / floraZia.com', '7e3d97733da045ae8633906d99aae99c'],
  gaivota: ['seagull v1', 'Julian Johnson-Mortimer', 'f3fa166ff6bd4ffe8133f6f6eed74d64'],
  'beija-flor': ['Swallow-tailed Hummingbird', 'gelmi.com.br', 'db761226ef2b41b5b6dbdae5a80e715b'],
  'esqueleto-morcego': ['Flying Fox Skeleton', 'westerly', '41657ab5cc78442889de5a72cfd6814d'],
  morcego: ['Bat | Kelelawar', 'denys4624', '01a0487f34fd4c6598159d2c55259dca'],
  libelula: ['CC0 オニヤンマ ♀ Golden-ringed Dragonfly', 'ffish.asia / floraZia.com', 'a2b49d2142c1498cb91566bd0841200b'],
  cacao: ['CC0 ネコザメ 🦈 Japanese Bullhead Shark', 'ffish.asia / floraZia.com', '022bd5232edd43329ea9267b74dfb4ac'],
  perereca: ['CC0 ヒガシニホンアマガエル 🐸 Japanese Eastern Tree Frog', 'ffish.asia / floraZia.com', 'f0e348fa1b694fc5b49f990d8f1e3324'],
  cagado: ['CC0 ニホンイシガメ 🐢 ♀ Japanese Pond Turtle', 'ffish.asia / floraZia.com', 'f9dbea5a423543a9a38dc0ec0c30a7a9'],
  lagarto: ['CC0 ニホンカナヘビ 🦎 Japanese Grass Lizard', 'ffish.asia / floraZia.com', '8ec4811184f34fc5b6699eca34008f68'],
  'ovo-pintado': ['Razorbill Egg', 'Scarborough Museums Trust', 'da21d5007d2149f6b558ed53ca430783'],
  'orelha-de-pau': ['Shelf Mushroom', 'RISD Nature Lab', '99d4e8471c9e48b189e1dc69f8251d6e'],
  'arvore-torta': ['Old Tree', 'gelmi.com.br', '5793911821d04f73926ac4ab1d46727a'],
  tucano: ['"Jungle" (Day 22 of SculptJanuary2019)', 'Artifizzual', 'a313530e34bc4b5ab152df14775e58aa'],
  arara: ['Blue and Yellow Macaw (Ara ararauna)', 'The Watt Institution', '027e6f37b2124bcab6a41635f6b5c699'],
  tatu: ['Armadillo', 'RISD Nature Lab', '1d86c64b646048d38e8a74fc18fa7e4d'],
  jacare: ['Черный кайман | Black caiman', 'darwinmuseum.ru', 'fe345a7b30a7452b976fd1f43262dbea'],
  barris: ['Oil Drums', 'Oliver Triplett', 'f98003d19cd247f8aa4daad50c28512a'],
  terra: ['Earth | Terra - Downloadable model', 'murilo.kleine', '30fd7e9c4e6946ddb6fcae7a97b2b0d4'],
  geleira: ['Svalbard Ausfonna Glacier Wall', 'Sircher', '5e85cea18e0d453d878ce089da4b0a92'],
  ovo: ['S**t happens', 'Loïc Norgeot', '9df0cb94b17a4221bd48ba9d8f225b11'],
  atum: ['CC0 キハダ 🐟 Yellowfin Tuna, Thunnus albacares', 'ffish.asia / floraZia.com', 'd4eeea976932414d91fc786ce6cec547'],
  copepode: ['Plankton #3DSM4', 'JuanG3D', 'ff5c552cf5d94454b76894b07b3f2698'],
  cidade: ['City', 'Mateusz Woliński', '1f50f0d6ec5a493d8e91d7db1106b324'],
  ninfeia: ['Water Lily (Nymphaea Odorata)', 'Valery.Li', '4c793ce129424a1aa8e05aef5838e269'],
  carro: ['Old Car - VAZ 2107', 'Arkady Gribachev', '91270dab9d1a47c7ba7ffaaf8c8b0beb'],
  tremoco: ['Realistic HD Large-leaved lupine (13/18)', 'PlantCatalog', '7db21dd207144f73889c5baa6f0e388f'],
  milho: ['corn_plant', 'boyceojinta', '773c4a1bd7fc44049b59c177aa162566'],
  galpao: ['Old Industrial Storage Building', 'Оrрндп ЯТG', 'e1eb47d707ef4b559533b0c3df64bfd3'],
  coral: ['Rainbow Haven Reef - coral', 'Brian Trepanier', '5b55156920cf4a5dbb8af86a18279d22'],
  chamines: ['Industrial Smoke Stacks', 'FrodoUndead', 'ffaf6bfbd8b84eb985dee2a35ba79440'],
  'capim-seco': ['Dry grass', 'Pixel-bit', 'd1484537470441b999d37077aeb9b47a'],
  'pedra-musgo': ['Mossy wet stone 1', '3dhdscan', '2a8274b2560c4c679891ff6db496877e'],
  aguia: ['African Fish-eagle', 'The Watt Institution', '1042f70899c043df86cccb19b6260e04'],
  garca: ['Grey Heron – Standing Rigged Bird', 'Pigcraft', '0b1f566f0caf4522ad3c87fa5bbb275e'],
  vaca: ['Cow frame test', 'Nyilonelycompany', 'c5782e43dcf442718a25b49bed00f582'],
  toco: ['Realistic HD Colorado Blue spruce (43/43)', 'PlantCatalog', '5a875389428a43d38a051c5acba156c0'],
  'folhas-secas': ['Realistic HD Red oak leaf litter (13/36)', 'PlantCatalog', '09adf72b55df4a3ca32de73d456e6091'],
  palma: ['Realistic HD Barbary fig (8/54)', 'PlantCatalog', 'e50ee2d6280a4e738a69a62dc4f262f4'],
  cacto: ['Realistic HD Candelabra tree (1/40)', 'PlantCatalog', '0ecb4a905ebb438fa989edae8de9c5dc'],
  'arvore-seca': ['Realistic HD Northern red oak (126/138)', 'PlantCatalog', '43f238c3c4c74a23a172920c8adaba94'],
  butia: ['Realistic HD Jelly palm (10/15)', 'PlantCatalog', '20d1ff43f17647f1885c26964d171d0a'],
  samambaia: ['Realistic HD Male fern (10/50)', 'PlantCatalog', '5b2ca5a034be4a0cac63fa4e213e9589'],
  arbusto: ['Realistic HD Common fig tree (27/30)', 'PlantCatalog', 'a7f5dbc225bf46859cfb20adb052ae7f'],
  muda: ['Realistic HD Northern red oak seedlings (7/12)', 'PlantCatalog', 'ed3a12b9bdfd44e8a498801f5beb9704'],
  arvore: ['Realistic HD Northern red oak (1/138)', 'PlantCatalog', '27273f13d90a45e5b88365d12aa8934f'],
  montanha: ['Snowy Mountain V1', 'JayT3D', 'cf9d16b2889a4efcae4960ba3ba9ec9c'],
  tronco: ['Flavoparmelia caperata Lichen Scan', 'James', '67d27b7f85eb4d42817175d1a9dd7e9c'],
  'mariposa-escura': ['Peppered moth var. carbonaria', 'The Watt Institution', '1137e106b18047218e869d39b712d560'],
  mariposa: ['Peppered Moth - Biston Betularia', 'The Watt Institution', '67fb9bcd3bc94bd89089430e0590a3d4'],
  'pata-cavalo': ['Horse Skeleton', 'Diego Luján García', 'eaca504567604e879b8ab2cf2763025e'],
  'nadadeira-baleia': ['ザトウクジラ　Humpback whale', '大阪市立自然史博物館　Osaka Museum of Natural History', '9a35c91babc947909a633d83222e8031'],
  'asa-morcego': ['Flying Fox Skeleton', 'westerly', '41657ab5cc78442889de5a72cfd6814d'],
  'braco-humano': ['Arm\'s Bones', 'yudipoxd', '4909fa2459d84d9a88baa3a05f236af7'],
  tentilhao: ['Medium Ground-Finch - Geospiza fortis', 'MooreLab', 'c91530c706254db88224dcd16c3e3822'],
  amonite: ['Ammonite, Science Zone UK', 'Thomas Flynn', 'd0c620986bf142bd9ccdae83bc83a59e'],
  trilobita: ['Trilobite Fossil Model - Grand Canyon Arizona', 'Nate Loper  🗺️ ⛏🏺', 'efb7fc9afd98424ba000ac23357276b6'],
  acacia: ['Acacia tree', 'evolveduk', 'bb14c2bb679b4d0bb1c578a27e2ddabf'],
  girafa: ['Giraffe camelopardalis', 'Stephengury', '4b78a5ed77b84305a588194e1f6e2ef5'],
  'ervilha-de-cheiro': ['swpea1-230120', 'ncssdus', 'adf6ce7bbb3b4cb7975707744cc4d86d'],
  labrador: ['Labrador Dog', 'kenchoo', '1f56cfbab07e4fe49b5d9e521c82073a'],
  ovelha: ['Realistic Woolly Sheep - Thick Curled Fleece', 'Pigcraft', '7e3af9a88cb14eb3851c9f4871bb063b'],
  coelho: ['Rabbit', 'KJ', '8ae76fb72f0e45d0bbe970f9c372f866'],
  gata: ['Sleeping Cat On The Bed 1 - 3D scan', 'Alben Tan', 'ae07a741be6944e8ba5e2657069d3aaf'],
  'drosofila-leve': ['Drosophila - Adult Fruit Fly - CT Scan', 'etainproject', 'ad29b897bd2b4e27bb04ab9d31baa117'],
  drosofila: ['Drosophila - Adult Fruit Fly - CT Scan', 'etainproject', 'ad29b897bd2b4e27bb04ab9d31baa117'],
  vagem: ['CC0 エンドウ Green Peas, Pisum sativum', 'ffish.asia / floraZia.com', '05908c8d65fa47eda081f96bdb35e07a'],
  figado: ['Human Liver', 'hdyuan', 'e1a051624fa54d72a50c8186b44a0d31'],
  embriao: ['Human Embryo 4 Week', 'aellis43', 'ab17a7cde30047c9897753a0440ef770'],
  joelho: ['Knee Anatomy', 'arloopa', 'bd50aacad58b488ea80ed973b4874a08'],
  braco: ['Male Full Body Ecorche', 'Diego Luján García', 'ab11ebff89224f03bd75efede1164cf6'],
  corpo: ['Male Full Body Ecorche', 'Diego Luján García', 'ab11ebff89224f03bd75efede1164cf6'],
  caranguejo: ['Asian Paddle Crab, C. japonica', 'ffish.asia / floraZia.com', '4915ee5a2d9f46af9a24d3b8da505d00'],
  utero: ['Female Reproductive Organs-X Section', 'CVallance', '6c89dc45574c40b3981e8de6310d28d4'],
  'adrenal-corte': ['Kidney Cross-section', 'Medulla', 'b59cc02d4e964af7a2c1fcb0001919d8'],
  pancreas: ['Pancreas', 'CAPTAAINRO', '393c64c5d3644a5ea9a598354ce6e749'],
  tireoide: ['Thyroid', 'ShapeShiftingBlob', 'b7e522c4f5dc4cea97d04a3d6773e96f'],
  hipofise: ['Limbic System - AP Psychology', 'shojig', '042b7c37263f4309bc8b4e18dc989102'],
  'olho-corte': ['Cross Section of Eye - Anatomy', 'Erik Ao', '4bf3236c8fe2407ea3f494a93b8f5aa2'],
  orelha: ['Human Ear Model', 'ssavish274', 'e1f0f4b6fae54d59bdc3c6b2534eb411'],
  ouvido: ['Ear', 'osuecampus', '92d3fe7b76214170a59875a5d656d595'],
};
/** Modelos montados com duas fontes: os ossos do corpo ao meio e o úmero do braço vêm de outro autor, que também pede crédito. */
const OSSOS = ['Male Human Skeleton', 'Ruslan Gadzhiev', '665890c542be433fb18ef235cf987cef'] as const;
export const creditosDe = (nomes: readonly NomeDoOrgao[]) => [...new Map(nomes.flatMap(n => [CREDITO_DO_ORGAO[n], ...(n === 'corpo' || n === 'braco' ? [OSSOS] : [])]).map(c => [c[2], c])).values()];
export interface Orgao { cena: THREE.Object3D; poses: readonly THREE.AnimationClip[] }
const prontos = new Map<string, Orgao>();
export const receberOrgao = (nome: string, o: Orgao) => { prontos.set(nome, o); };
export async function trazerOrgaos(nomes: readonly NomeDoOrgao[] = []) {
  const faltam = nomes.filter(n => !prontos.has(n)); if (!faltam.length) return;
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js'), l = new GLTFLoader();
  await Promise.all(faltam.map(async n => { const g = await l.loadAsync(`/visual/orgaos/${n}.glb`); receberOrgao(n, { cena: g.scene, poses: g.animations }); }));
}
/** Uma cópia do órgão centrada na origem, com a diagonal da caixa no tamanho pedido. */
export function orgao(nome: NomeDoOrgao, diagonal: number): Orgao {
  const o = prontos.get(nome); if (!o) throw new Error(`Órgão ${nome} pedido antes de chegar: declare-o em orgaos no roteiro`);
  const cena = clone(o.cena); cena.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(cena), k = diagonal / b.getSize(new THREE.Vector3()).length(), g = new THREE.Group(), meio = b.getCenter(new THREE.Vector3());
  g.add(cena); cena.position.sub(meio); g.scale.setScalar(k); g.updateMatrixWorld(true); return { cena: g, poses: o.poses };
}
/** As malhas de um órgão parado, já no espaço da cena: assim a `forma` de cada peça fala na mesma medida do roteiro. */
export function malhasDoOrgao(nome: NomeDoOrgao, diagonal: number) {
  const r: { g: THREE.BufferGeometry; m: THREE.MeshStandardMaterial }[] = [];
  orgao(nome, diagonal).cena.traverse(o => {
    const x = o as THREE.Mesh; if (!x.isMesh) return; const g = x.geometry.clone(), n = g.attributes.normal, q = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) q.set([n.getX(i), n.getY(i), n.getZ(i)], i * 3);
    g.setAttribute('normal', new THREE.BufferAttribute(q, 3)); g.applyMatrix4(x.matrixWorld); r.push({ g, m: x.material as THREE.MeshStandardMaterial });
  });
  return r;
}
