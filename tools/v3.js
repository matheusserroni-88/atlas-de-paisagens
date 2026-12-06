// Reorganiza data.js do atlas para a versão em abas (v3), a partir do feedback de 06/12/2026.
// Uso: node tools/v3.js /home/claude/atlas-de-paisagens/data.js
const fs = require('fs');
const arq = process.argv[2];
global.window = {};
require(arq);
const A = window.ATLAS;

const porId = (lista, id) => lista.find((x) => x.id === id);

/* 1. sai: Brasil, Bariloche, Guanajuato */
const SAI = ['monte-verde', 'goncalves', 'bariloche', 'trancoso', 'arpoador', 'itacare', 'paraty', 'chapada', 'guanajuato'];
A.lugares = A.lugares.filter((p) => !SAI.includes(p.id));
A.lugares.forEach((p) => { delete p.agora; });

/* 2. climas: ajustes, grupos e trilhas */
const PL = { oneheart: '12HlvApURtwJcc0PO9W2G0', synthwave: '2XRZYqDetEOcRGVGpvhIez' };
A.climas.forEach((c) => { c.grupo = 'seus'; });
const tropical = porId(A.climas, 'tropical');
tropical.nome = 'Tropical de dia';
tropical.descricao = 'Sol alto, água turquesa, palmeira e um lounge aberto tocando house. Os lugares ficam de um lado e os resorts do outro.';
porId(A.climas, 'gelo').playlist = PL.oneheart;
porId(A.climas, 'laranja').playlist = PL.synthwave;
porId(A.climas, 'cidade').playlist = PL.synthwave;
porId(A.climas, 'floresta').playlist = PL.oneheart;
porId(A.climas, 'parques').playlist = PL.oneheart;

const novosClimas = [
  { id: 'americano', nome: 'Resort à americana', cor: '#ff8a65', grupo: 'seus', descricao: 'Tudo grande: parque aquático, marina, cassino e restaurante para todo lado. O Atlantis, onde você já ficou, é o modelo.', prints: 'o Atlantis, nas Bahamas, onde você já ficou', printsRot: 'de onde veio', listas: ['lounge'] },
  { id: 'oriente-natureza', nome: 'Oriente, natureza', cor: '#f0a6c0', grupo: 'seus', descricao: 'Montanha com névoa, bambu, água parada e o Fuji no fundo.', prints: 'Hakone e o Fuji, do Forza Horizon 6, que você quis numa categoria oriental', printsRot: 'de onde veio', listas: [], playlist: PL.oneheart },
  { id: 'oriente-templos', nome: 'Oriente, templos', cor: '#e2533f', grupo: 'seus', descricao: 'Portal vermelho, madeira antiga, pedra com musgo e silêncio.', prints: 'a sua ideia de separar o oriente em natureza e templos', printsRot: 'de onde veio', listas: [], playlist: PL.oneheart },
  { id: 'conto', nome: 'Conto de fadas', cor: '#c3a6ef', grupo: 'mega', descricao: 'Castelo, vilarejo de livro infantil e ovelha no pasto.', prints: 'o Mont-Saint-Michel do vídeo “a world far far away”', printsRot: 'do Mega', listas: ['mega'], playlist: PL.oneheart },
  { id: 'planeta', nome: 'Outro planeta', cor: '#e08a5b', grupo: 'mega', descricao: 'Chão que não parece da Terra: cânion branco, areia preta, sal até o horizonte.', prints: 'Mangystau, no Cazaquistão, e a Islândia', printsRot: 'do Mega', listas: ['mega'], playlist: PL.oneheart },
  { id: 'fiordes', nome: 'Fiordes escuros', cor: '#7f9bb5', grupo: 'mega', descricao: 'Paredão de pedra caindo no mar, nuvem baixa e água escura.', prints: 'Milford Sound, na Nova Zelândia', printsRot: 'do Mega', listas: ['mega'], playlist: PL.oneheart },
  { id: 'transparente', nome: 'Água transparente', cor: '#5fe0d0', grupo: 'mega', descricao: 'Água tão limpa que some: dá para ver cada pedra do fundo.', prints: 'as pedras coloridas do lago McDonald, no Glacier', printsRot: 'do Mega', listas: ['mega'], playlist: PL.oneheart }
];
// os novos de você entram depois de "parques"; os do Mega no fim
const iParques = A.climas.findIndex((c) => c.id === 'parques');
A.climas.splice(iParques + 1, 0, ...novosClimas.filter((c) => c.grupo === 'seus'));
A.climas.push(...novosClimas.filter((c) => c.grupo === 'mega'));

/* 3. mudanças de lugar */
porId(A.lugares, 'hakone').clima = 'oriente-natureza';
const foro = porId(A.lugares, 'forodhani');
foro.clima = 'jantar';
foro.nota = 'Toda tarde, na beira do mar de Stone Town, montam uma feira de comida que vai até a noite.';
porId(A.lugares, 'surfers-paradise').clima = 'tropical';
const kyoto = porId(A.lugares, 'h-kyoto');
kyoto.clima = 'oriente-templos';
const soneva = porId(A.lugares, 'soneva-jani');
Object.assign(soneva, { tipo: 'hotel', marca: 'Soneva', curto: 'Soneva Jani', nota: 'Bangalôs sobre a água, com escorregador direto para o mar, num atol das Maldivas.' });

/* 4. o que você já viveu */
Object.assign(porId(A.lugares, 'tulum'), { fui: true, nota: 'Você ficou numa cabaninha de frente para o mar, com o restaurante entre as mesas e a praia, e foi às pirâmides. Muita alga, mas uma vibe muito boa. É também a selva e o mar do Forza Horizon 5.' });
Object.assign(porId(A.lugares, 'punta-cana'), { fui: true, nota: 'Você já foi: um resort com uns sete restaurantes, buggies, um restaurante redondo perto da praia e suítes em blocos de três no meio da natureza, com aquário dentro. Ainda vou descobrir qual era.' });
Object.assign(porId(A.lugares, 'glacier'), { nota: 'Te lembrou o Mega. As pedras coloridas dos vídeos dele são do lago McDonald, aqui dentro.' });
Object.assign(porId(A.lugares, 'positano'), { nota: 'O Da Adolfo é um restaurante de praia: só se chega de barco, saindo do porto de Positano.' });

/* 5. lugares novos */
const L = (id, nome, onde, clima, tipo, lat, lng, extra) => Object.assign({ id, nome, onde, clima, tipo, wiki: [], lat, lng, nota: null }, extra || {});
A.lugares.push(
  L('seattle', 'Seattle', 'Washington, EUA', 'floresta', 'voce', 47.6062, -122.3321, { wiki: ['Seattle'], nota: 'A cidade no meio das coníferas, com o Rainier no fundo. Você sentiu falta dela aqui.' }),
  L('atlantis', 'Atlantis Paradise Island', 'Nassau, Bahamas', 'americano', 'hotel', 25.0866, -77.3217, { marca: 'Atlantis', curto: 'Atlantis', fui: true, wiki: ['Atlantis Paradise Island'], nota: 'Você já ficou aqui. Gostou bastante, mas sentiu uma estética mais americana que a dos resorts de Punta Cana.' }),
  L('baha-mar', 'Baha Mar', 'Nassau, Bahamas', 'americano', 'hotel', 25.0723, -77.4072, { marca: 'Baha Mar', curto: 'Baha Mar', wiki: ['Baha Mar'], nota: 'Vizinho do Atlantis, no mesmo estilo: três hotéis, parque aquático e cassino.' }),
  L('grand-wailea', 'Grand Wailea', 'Maui, Havaí', 'americano', 'hotel', 20.688, -156.443, { marca: 'Waldorf Astoria', curto: 'Grand Wailea', wiki: ['Grand Wailea'], nota: 'Um resort enorme com um rio de piscinas e toboáguas descendo até o mar.' }),
  L('arashiyama', 'Arashiyama', 'Kyoto, Japão', 'oriente-natureza', 'procurar', 35.0094, 135.6668, { wiki: ['Arashiyama'], nota: 'O bosque de bambu e o rio com as montanhas de Kyoto.' }),
  L('zhangjiajie', 'Zhangjiajie', 'Hunan, China', 'oriente-natureza', 'procurar', 29.3249, 110.4343, { wiki: ['Zhangjiajie National Forest Park'], nota: 'Pilares de pedra saindo da névoa. Fica na mesma província de Furong e Fenghuang.' }),
  L('ha-long', 'Baía de Ha Long', 'Vietnã', 'oriente-natureza', 'procurar', 20.9101, 107.1839, { wiki: ['Hạ Long Bay'], nota: 'Milhares de ilhas de pedra calcária saindo do mar verde.' }),
  L('kyoto-templos', 'Fushimi Inari e Kiyomizu-dera', 'Kyoto, Japão', 'oriente-templos', 'procurar', 34.9671, 135.7727, { curto: 'Templos de Kyoto', wiki: ['Fushimi Inari-taisha', 'Kiyomizu-dera'], nota: 'Os milhares de portais vermelhos subindo o morro e o templo de madeira sobre a encosta.' }),
  L('nikko-toshogu', 'Nikko Tosho-gu', 'Nikko, Japão', 'oriente-templos', 'procurar', 36.7581, 139.5988, { curto: 'Nikko', wiki: ['Nikkō Tōshō-gū'], nota: 'Santuário de madeira dourada no meio dos cedros. O Ritz-Carlton Nikko fica a meia hora, no lago Chuzenji.' }),
  L('angkor', 'Angkor Wat', 'Siem Reap, Camboja', 'oriente-templos', 'procurar', 13.4125, 103.867, { wiki: ['Angkor Wat'], nota: 'O maior templo do mundo, com o nascer do sol refletido no lago da frente.' }),
  L('mont-saint-michel', 'Mont-Saint-Michel', 'Normandia, França', 'conto', 'mega', 48.6361, -1.5115, { wiki: ['Mont-Saint-Michel'], nota: 'O “a world far far away” do Mega: a abadia na ilha, com ovelhas pastando na frente.' }),
  L('colmar', 'Colmar', 'Alsácia, França', 'conto', 'procurar', 48.0794, 7.3585, { wiki: ['Colmar'], nota: 'Casas de enxaimel coloridas na beira dos canais.' }),
  L('neuschwanstein', 'Neuschwanstein', 'Baviera, Alemanha', 'conto', 'procurar', 47.5576, 10.7498, { wiki: ['Neuschwanstein Castle'], nota: 'O castelo que inspirou o da Disney, no alto da floresta.' }),
  L('cesky-krumlov', 'Český Krumlov', 'Tchéquia', 'conto', 'procurar', 48.8127, 14.3175, { wiki: ['Český Krumlov'], nota: 'Cidade medieval inteira dentro da curva de um rio.' }),
  L('mangystau', 'Mangystau', 'Cazaquistão', 'planeta', 'mega', 43.402, 54.07, { wiki: ['Bozzhira', 'Mangystau Region'], nota: 'Do Mega: cânions brancos e mesas de pedra no meio do deserto, perto do mar Cáspio.' }),
  L('reynisfjara', 'Reynisfjara', 'Islândia', 'planeta', 'mega', 63.4044, -19.045, { wiki: ['Reynisfjara'], nota: 'Areia preta, colunas de basalto e pedras saindo do mar. O Mega gravou na Islândia.' }),
  L('wadi-rum', 'Wadi Rum', 'Jordânia', 'planeta', 'procurar', 29.573, 35.42, { wiki: ['Wadi Rum'], nota: 'Deserto vermelho onde filmaram várias cenas de Marte no cinema.' }),
  L('uyuni', 'Salar de Uyuni', 'Bolívia', 'planeta', 'procurar', -20.1338, -67.4891, { wiki: ['Salar de Uyuni'], nota: 'Sal até o horizonte. Na época da chuva, vira um espelho do céu.' }),
  L('milford-sound', 'Milford Sound', 'Nova Zelândia', 'fiordes', 'mega', -44.6414, 167.8974, { wiki: ['Milford Sound'], nota: 'Do Mega: o fiorde com o Mitre Peak saindo da água.' }),
  L('lofoten', 'Lofoten', 'Noruega', 'fiordes', 'procurar', 67.9327, 13.0887, { wiki: ['Reine', 'Lofoten'], nota: 'Casinhas vermelhas de pescador embaixo de montanhas pretas.' }),
  L('faroe', 'Ilhas Faroé', 'Atlântico Norte', 'fiordes', 'procurar', 62.1106, -7.4339, { wiki: ['Gásadalur', 'Faroe Islands'], nota: 'Cachoeira caindo do penhasco direto no oceano, em Gásadalur.' }),
  L('geiranger', 'Geirangerfjord', 'Noruega', 'fiordes', 'procurar', 62.1015, 7.094, { wiki: ['Geirangerfjord'], nota: 'Fiorde estreito com cachoeiras dos dois lados.' }),
  L('lake-mcdonald', 'Lago McDonald', 'Glacier, Montana, EUA', 'transparente', 'mega', 48.5303, -113.994, { wiki: ['Lake McDonald'], nota: 'As pedras coloridas no fundo da água transparente dos vídeos do Mega.' }),
  L('blue-lake-nz', 'Blue Lake', 'Nelson Lakes, Nova Zelândia', 'transparente', 'procurar', -42.0853, 172.6631, { wiki: ['Blue Lake (Nelson Lakes)'], nota: 'Considerado o lago de água mais transparente já medido.' }),
  L('verzasca', 'Vale do Verzasca', 'Ticino, Suíça', 'transparente', 'procurar', 46.258, 8.838, { wiki: ['Verzasca', 'Lavertezzo'], nota: 'Rio verde-esmeralda sobre pedra lisa, com uma ponte de pedra antiga.' }),
  L('soca', 'Rio Soča', 'Eslovênia', 'transparente', 'procurar', 46.3383, 13.552, { wiki: ['Soča'], nota: 'Rio azul-turquesa entre os Alpes Julianos.' })
);

/* 6. busca de fotos: o nome do lugar e o clima que a foto precisa ter */
const BUSCA = {
  zakynthos: ['Zakynthos harbour night', 'Navagio Zakynthos'], 'koh-samui': ['Ko Samui beach sunset', 'Chaweng beach'], uluwatu: ['Uluwatu cliff sunset', 'Uluwatu Temple'],
  milos: ['Klima Milos', 'Sarakiniko Milos'], folegandros: ['Folegandros Chora night', 'Folegandros'],
  'h-phulay': ['Phulay Bay', 'Krabi Andaman sea sunset'], 'h-samui': ['Ritz-Carlton Koh Samui', 'Choeng Mon beach'], 'h-bali': ['Ritz-Carlton Bali', 'Nusa Dua beach'],
  'punta-cana': ['Punta Cana beach palms', 'Bávaro beach'], 'byron-bay': ['Byron Bay beach', 'Cape Byron'], tulum: ['Tulum ruins beach', 'Tulum beach'],
  'surfers-paradise': ['Surfers Paradise beach', 'Gold Coast skyline'],
  'h-dorado': ['Dorado Beach Ritz-Carlton', 'Dorado Puerto Rico beach'], 'h-siari': ['Riviera Nayarit beach', 'La Peñita de Jaltemba'], 'h-nekajui': ['Peninsula Papagayo', 'Guanacaste beach'],
  'h-langkawi': ['Ritz-Carlton Langkawi', 'Langkawi beach'], 'h-okinawa': ['Ritz-Carlton Okinawa', 'Okinawa beach'], 'h-maui': ['Ritz-Carlton Kapalua', 'Kapalua Bay'], 'h-cayman': ['Ritz-Carlton Grand Cayman', 'Seven Mile Beach Grand Cayman'],
  lefkada: ['Porto Katsiki', 'Egremni beach'], 'soneva-jani': ['Soneva Jani', 'Maldives water villas'], 'cabo-sao-vicente': ['Cabo de São Vicente', 'Sagres cliffs'],
  'twelve-apostles': ['Twelve Apostles Victoria', 'Great Ocean Road sunset'], 'h-zadun': ['Zadún Ritz-Carlton', 'San José del Cabo beach'], 'h-nujuma': ['Nujuma Ritz-Carlton', 'Red Sea Global'],
  'h-maldivas': ['Ritz-Carlton Maldives Fari Islands', 'North Malé Atoll'], 'h-bacara': ['Bacara Resort', 'Santa Barbara coast sunset'],
  'alpe-di-siusi': ['Alpe di Siusi', 'Seiser Alm'], grindelwald: ['Grindelwald Eiger', 'Grindelwald'], burgenstock: ['Bürgenstock Lake Lucerne', 'Bürgenstock'], hallstatt: ['Hallstatt winter', 'Hallstatt'],
  'h-niseko': ['Niseko Yotei winter', 'Niseko'],
  hersonissos: ['Hersonissos sunset', 'Crete sunset sea'], elounda: ['Elounda sunset', 'Elounda'], amoudi: ['Ammoudi Bay sunset', 'Ammoudi Santorini'], positano: ['Positano sunset', 'Positano'],
  heraklion: ['Heraklion harbour sunset', 'Koules Heraklion'], nice: ['Nice sunset Promenade des Anglais', 'Villefranche-sur-Mer sunset'], forodhani: ['Forodhani Gardens', 'Stone Town sunset'],
  'h-laguna': ['Ritz-Carlton Laguna Niguel', 'Dana Point sunset'],
  chongqing: ['Hongyadong night', 'Chongqing night'], jemaa: ['Jemaa el-Fnaa night', 'Jemaa el-Fnaa'], karakoy: ['Karaköy night', 'Galata Bridge night'],
  furong: ['Furong Town waterfall', 'Furong Yongshun'], fenghuang: ['Fenghuang Ancient Town night', 'Tuojiang Fenghuang night'], 'hoi-an': ['Hoi An lanterns night', 'Hội An night'],
  ubud: ['Ubud night', 'Ubud'], yangshuo: ['Yangshuo night', 'Yangshuo West Street'], edinburgh: ['Edinburgh night', 'Edinburgh Old Town night'], toquio: ['Shinjuku night', 'Tokyo night skyline'],
  'h-mandapa': ['Mandapa Ritz-Carlton', 'Ayung River'],
  'h-kyoto': ['Ritz-Carlton Kyoto', 'Kamo River Kyoto night'], 'kyoto-templos': ['Fushimi Inari-taisha torii', 'Kiyomizu-dera'], 'nikko-toshogu': ['Nikko Tosho-gu', 'Shinkyo Nikko'], angkor: ['Angkor Wat sunrise', 'Angkor Wat'],
  hakone: ['Lake Ashi Mount Fuji', 'Mount Fuji Hakone'], arashiyama: ['Arashiyama bamboo grove', 'Arashiyama'], zhangjiajie: ['Zhangjiajie National Forest Park', 'Tianzi Mountain'], 'ha-long': ['Ha Long Bay', 'Halong Bay'],
  bainbridge: ['Bainbridge Island forest', 'Bainbridge Island'], seattle: ['Seattle skyline Mount Rainier', 'Seattle skyline'], mercer: ['Mercer Island', 'Lake Washington Mercer Island'],
  'north-bend': ['Mount Si North Bend', 'Snoqualmie Falls'], 'forest-park': ['Forest Park Portland trail', 'Forest Park Portland'], hoh: ['Hoh Rainforest', 'Hall of Mosses'],
  vancouver: ['Stanley Park forest', 'Vancouver skyline'], sonora: ['Sonora Resort', 'Discovery Islands British Columbia'], maroondah: ['Yarra Ranges forest', 'Maroondah'],
  'lake-district': ['Derwentwater', 'Lake District'], 'h-nikko': ['Lake Chuzenji autumn', 'Ritz-Carlton Nikko'],
  glacier: ['Glacier National Park Montana lake', 'Going-to-the-Sun Road'], 'grand-teton': ['Grand Teton Schwabacher', 'Grand Teton'], 'lake-louise': ['Moraine Lake', 'Lake Louise'],
  'north-cascades': ['Diablo Lake', 'North Cascades National Park'], 'torres-del-paine': ['Torres del Paine', 'Cuernos del Paine'], 'maroon-bells': ['Maroon Bells', 'Maroon Lake'],
  'glass-house': ['Glass House Mountains', 'Glass House Mountains sunset'], rannoch: ['Glen Coe', 'Rannoch Moor'],
  atlantis: ['Atlantis Paradise Island', 'Paradise Island Bahamas'], 'baha-mar': ['Baha Mar', 'Cable Beach Nassau'], 'grand-wailea': ['Grand Wailea', 'Wailea Maui'],
  'mont-saint-michel': ['Mont-Saint-Michel', 'Mont-Saint-Michel sheep'], colmar: ['Colmar Petite Venise', 'Colmar'], neuschwanstein: ['Neuschwanstein Castle', 'Neuschwanstein'], 'cesky-krumlov': ['Český Krumlov', 'Cesky Krumlov'],
  mangystau: ['Bozzhira', 'Mangystau'], reynisfjara: ['Reynisfjara', 'Reynisdrangar'], 'wadi-rum': ['Wadi Rum', 'Wadi Rum desert'], uyuni: ['Salar de Uyuni reflection', 'Salar de Uyuni'],
  'milford-sound': ['Milford Sound Mitre Peak', 'Milford Sound'], lofoten: ['Reine Lofoten', 'Lofoten'], faroe: ['Gásadalur', 'Faroe Islands cliffs'], geiranger: ['Geirangerfjord', 'Geiranger'],
  'lake-mcdonald': ['Lake McDonald rocks', 'Lake McDonald'], 'blue-lake-nz': ['Blue Lake Nelson Lakes', 'Rotomairewhenua'], verzasca: ['Verzasca Lavertezzo', 'Verzasca'], soca: ['Soča river', 'Soča']
};
const faltando = A.lugares.filter((p) => !BUSCA[p.id]).map((p) => p.id);
if (faltando.length) { console.error('sem busca:', faltando.join(', ')); process.exit(1); }
A.lugares.forEach((p) => { p.busca = BUSCA[p.id]; });

/* 7. a lista do Mega */
A.listas.push({
  id: 'mega', rot: 'do perfil do Mega', titulo: 'O que toca nos vídeos do Mega', simples: true, ancora: null,
  climas: ['conto', 'planeta', 'fiordes', 'transparente'],
  nota: 'Só as faixas que aparecem com nome nos vídeos dele. A maioria dos sons é “som original” de outros perfis, sem o nome da música: dê Shazam nos que você curtir e me mande.',
  faixas: [
    { id: 'mega-could-be-the-one', t: 'i could be the one (Ambient)', a: 'Inan, pandora.', sp: null, de: 'Mega' },
    { id: 'mega-time', t: 'Time', a: 'Hans Zimmer', sp: null, de: 'Mega' },
    { id: 'mega-clench', t: 'do i clench my fists? (slowed + reverb)', a: 'ridgeclub', sp: null, de: 'Mega' },
    { id: 'mega-hide', t: 'Hide (cover)', a: 'Moon in Virgo', sp: null, de: 'Mega' }
  ]
});
A.assistir.push({ grupo: 'paisagem em primeira pessoa', itens: [{ onde: 'TikTok', nome: 'Mega (@megaamerican)', url: 'https://www.tiktok.com/@megaamerican', texto: 'Vídeos em primeira pessoa encostando na natureza: água transparente, gelo, areia. Filmagem real, ele aparece nos bastidores.', comece: [['USA Sunset Tour', 'https://www.tiktok.com/@megaamerican/playlist/USA%20Sunset%20Tour-7560395616489097997']] }] });

/* 8. checagens */
const idsClima = new Set(A.climas.map((c) => c.id));
const ruins = A.lugares.filter((p) => !idsClima.has(p.clima));
if (ruins.length) { console.error('clima inexistente:', ruins.map((p) => p.id)); process.exit(1); }
const dup = A.lugares.map((p) => p.id).filter((id, i, s) => s.indexOf(id) !== i);
if (dup.length) { console.error('id duplicado:', dup); process.exit(1); }

const cab = '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\n';
fs.writeFileSync(arq, cab + 'window.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
const conta = {};
A.lugares.forEach((p) => { conta[p.clima] = (conta[p.clima] || 0) + 1; });
console.log('climas:', A.climas.length, '| lugares:', A.lugares.length, '| hotéis:', A.lugares.filter((p) => p.tipo === 'hotel').length);
console.log(A.climas.map((c) => c.id + ':' + (conta[c.id] || 0)).join(' '));
