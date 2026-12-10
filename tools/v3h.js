// Atlas: mais lugares no clima Oceano tranquilo (08/12/2026).
// "Mar aberto, pouca gente, quase nenhum som": água transparente, pedra ou falésia em volta, areia branca.
// As fotos vêm da busca do Commons na hora (termos entre aspas para não puxar homônimos).
// Uso: node tools/v3h.js ./data.js   (pode rodar de novo: troca o que já existir com o mesmo id)
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;

const novos = [
  { id: 'anse-source-dargent', nome: "Anse Source d'Argent", onde: 'La Digue, Seychelles', clima: 'oceano', tipo: 'aposta',
    wiki: ["Anse Source d'Argent"], lat: -4.3712, lng: 55.8278,
    nota: 'Pedras enormes de granito saindo de uma água rasa e turquesa, com areia branca e fina. De manhã cedo fica quase vazia.',
    busca: ['"Anse Source d\'Argent"', '"La Digue" beach'], evitar: 'Bikini Bottom' },
  { id: 'sarakiniko', nome: 'Sarakiniko e Kleftiko', curto: 'Sarakiniko', onde: 'Milos, Grécia', clima: 'oceano', tipo: 'aposta',
    wiki: ['Sarakiniko', 'Milos'], lat: 36.7464, lng: 24.4467,
    nota: 'Rocha vulcânica branca e lisa, parecendo a Lua, descendo direto num mar azul-claro. Do outro lado da ilha, Kleftiko tem arcos e grutas que só se alcançam de barco.',
    busca: ['Sarakiniko beach', 'intitle:Sarakiniko', '"Kleftiko" Milos'], evitar: 'Gavdos|Mytakas|lamb|dish|food|recipe' },
  { id: 'whitehaven', nome: 'Whitehaven Beach e Hill Inlet', curto: 'Whitehaven', onde: 'Whitsundays, Austrália', clima: 'oceano', tipo: 'aposta',
    wiki: ['Whitehaven Beach'], lat: -20.275, lng: 149.04,
    nota: 'Areia quase só de sílica, branca e fina, que na maré baixa faz redemoinhos com a água turquesa em Hill Inlet. Só se chega de barco, hidroavião ou helicóptero.',
    busca: ['"Hill Inlet"', '"Whitehaven Beach"'], evitar: 'Varanus|Tropical Depression' },
  { id: 'luskentyre', nome: 'Luskentyre', onde: 'Ilha de Harris, Escócia', clima: 'oceano', tipo: 'aposta',
    wiki: ['Luskentyre'], lat: 57.885, lng: -6.935,
    nota: 'Água turquesa e areia branca debaixo das montanhas de Harris, quase sem ninguém e sem barulho além do vento. A água é gelada.',
    busca: ['Luskentyre', '"Seilebost"', '"Isle of Harris" beach'], evitar: 'cemetery|graveyard|church|Oystercatcher|tractor|Blackface|sheep|Washed Up|Salt marsh|Grassland|Welcome' },
  { id: 'bora-bora', nome: 'Laguna de Bora Bora', curto: 'Bora Bora', onde: 'Polinésia Francesa', clima: 'oceano', tipo: 'aposta',
    wiki: ['Bora Bora'], lat: -16.5004, lng: -151.7415,
    nota: 'A laguna em volta do Monte Otemanu, cheia de bangalôs sobre a água. Vista de cima, o azul muda de tom a cada banco de areia.',
    busca: ['"Bora Bora" lagoon', 'Otemanu'], evitar: 'cruise|ship|ferry|junk|Refugee|Evacuation|ISS0' },
  { id: 'aitutaki', nome: 'Laguna de Aitutaki', curto: 'Aitutaki', onde: 'Ilhas Cook', clima: 'oceano', tipo: 'aposta',
    wiki: ['Aitutaki'], lat: -18.86, lng: -159.78,
    nota: 'Laguna rasa e turquesa no meio do Pacífico, cercada de ilhotas desertas, com bancos de areia que aparecem na maré baixa.',
    busca: ['"Aitutaki" lagoon', '"One Foot Island"', 'Aitutaki'], evitar: 'Hospital|Hauptstra|ISS0' },
  { id: 'el-nido', nome: 'El Nido e a baía de Bacuit', curto: 'El Nido', onde: 'Palawan, Filipinas', clima: 'oceano', tipo: 'aposta',
    wiki: ['El Nido, Palawan', 'Bacuit Bay'], lat: 11.18, lng: 119.39,
    nota: 'Paredões de calcário saindo de um mar calmo e verde-azulado, com lagoas escondidas que se atravessam de caiaque.',
    busca: ['"El Nido" Palawan', '"Bacuit"', '"Miniloc"'], evitar: 'tricycle|jeepney|church|market' },
  { id: 'balos', nome: 'Balos e Gramvousa', curto: 'Balos', onde: 'Creta, Grécia', clima: 'oceano', tipo: 'aposta',
    wiki: ['Balos', 'Gramvousa'], lat: 35.5826, lng: 23.5891,
    nota: 'Laguna rasíssima entre a península de Gramvousa e o cabo Tigani, com a água indo do azul-claro ao turquesa e areia com tons de rosa. No verão lota de barco; cedo ou fora de temporada é outra coisa. Fica no oeste de Creta, a mesma ilha do Nana Princess.',
    busca: ['"Balos" lagoon', '"Balos" Crete', 'Gramvousa'] },
  { id: 'goloritze', nome: 'Cala Goloritzé', onde: 'Sardenha, Itália', clima: 'oceano', tipo: 'aposta',
    wiki: ['Cala Goloritzé'], lat: 40.1094, lng: 9.6931,
    nota: 'Enseada de seixos brancos debaixo de paredões de calcário, com uma agulha de pedra enorme na ponta e água azul-turquesa. Só se chega por trilha ou de barco, e a entrada é limitada a 250 pessoas.',
    busca: ['Goloritzè', '"Goloritze"', '"Golfo di Orosei"'] },
  { id: 'lord-howe', nome: 'Ilha de Lord Howe', curto: 'Lord Howe', onde: 'Mar da Tasmânia, Austrália', clima: 'oceano', tipo: 'aposta',
    wiki: ['Lord Howe Island'], lat: -31.5553, lng: 159.0821,
    nota: 'Laguna calma com o recife de coral mais ao sul do mundo, debaixo dos montes Gower e Lidgbird. Só 400 turistas podem estar na ilha ao mesmo tempo.',
    busca: ['"Lord Howe Island"', '"Mount Gower"', '"Mount Lidgbird"', '"Ball\'s Pyramid"'],
    evitar: 'LordHoweIsland MtGower|Sea grapes|Calcarenite|Cryptocarya|Ochrosia|Alyxia|Urchin|Halophila|Melaleuca|Howea|Shopping|breccia|Basalt|feldspar|Noddy|Anous|Barringtonia|Herring|crystals|Hymenophyllum|Grammitis|Asplenium|Dracophyllum|Pandanus' }
];

const BICHOS = 'shark|stingray|turtle|tortoise|petrel|shearwater|woodhen|booby|boobies|frigatebird|heron|seagull|crab|insect|phasmid|skink|gecko|fish\\b|stamp'; // sem 'bird' solto, que pegaria as fotos aéreas (bird's-eye view)
novos.forEach((p) => { p.evitar = p.evitar ? p.evitar + '|' + BICHOS : BICHOS; });
const ids = new Set(novos.map((p) => p.id));
const resto = A.lugares.filter((p) => !ids.has(p.id));
// entram logo depois do último lugar do Oceano, para os dados ficarem agrupados
let fim = -1;
resto.forEach((p, i) => { if (p.clima === 'oceano') fim = i; });
resto.splice(fim + 1, 0, ...novos);
A.lugares = resto;
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('Oceano tranquilo agora tem', A.lugares.filter((p) => p.clima === 'oceano').length, 'lugares; total', A.lugares.length);
