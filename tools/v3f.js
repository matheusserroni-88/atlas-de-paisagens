// Atlas: fotos dos hotéis (quadros dos vídeos de tour), hotéis do Mega, lugares novos e ajustes da Floresta (07/12/2026).
// Uso: node tools/v3f.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const T = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));
const V = T('videos-hotel.json');
const V2 = T('videos-hotel-extra.json');
const P = T('fotos-picks.json');
const OV = T('fotos-ov.json'); // resultados do Openverse escolhidos, exportados do navegador: [tipo, url ou título, autor, licença, página]
const por = Object.fromEntries(A.lugares.map((p) => [p.id, p]));
const avisos = [];

/* ---------- 1. lugares e hotéis novos ---------- */
const novos = [
  // hotéis para as categorias do Mega (sugestões minhas)
  { id: 'chevre-dor', nome: "Château de la Chèvre d'Or", curto: "Chèvre d'Or", onde: "Èze, Côte d'Azur, França", clima: 'conto', tipo: 'hotel', marca: 'Relais & Châteaux', sugerido: true, lat: 43.7277, lng: 7.3616,
    nota: 'Um vilarejo medieval inteiro pendurado num penhasco sobre o Mediterrâneo; o hotel ocupa as casas de pedra lá de cima.',
    busca: ['Èze village', "Èze Côte d'Azur"], video: 'qdK_N0YRO2g', videoDe: 'Wildluxe, tour curto', site: 'https://www.chevredor.com' },
  { id: 'ashford-castle', nome: 'Ashford Castle', onde: 'Cong, County Mayo, Irlanda', clima: 'conto', tipo: 'hotel', marca: 'Red Carnation', sugerido: true, lat: 53.5376, lng: -9.2847,
    nota: 'Castelo de verdade, do século XIII, na beira do Lough Corrib, com bosque, falcoaria e ovelha no pasto em volta.',
    busca: ['Ashford Castle', 'Lough Corrib'], video: 'mT8xYsN1S7Y', videoDe: 'BBC, Amazing Hotels', site: 'https://ashfordcastle.com' },
  { id: 'retreat-blue-lagoon', nome: 'The Retreat at Blue Lagoon', curto: 'The Retreat', onde: 'Grindavík, Islândia', clima: 'planeta', tipo: 'hotel', sugerido: true, lat: 63.8804, lng: -22.4495,
    nota: 'Suítes de concreto e vidro enterradas no campo de lava, com a lagoa azul-leitosa passando na porta. A península teve várias erupções desde 2023: vale conferir se está aberto antes de planejar.',
    busca: ['Blue Lagoon Iceland', 'Reykjanes lava field'], video: 'GlhIF2UzVTY', videoDe: 'Dezeen, a arquitetura', site: 'https://www.bluelagoon.com' },
  { id: 'amangiri', nome: 'Amangiri', onde: 'Canyon Point, Utah, EUA', clima: 'planeta', tipo: 'hotel', marca: 'Aman', sugerido: true, lat: 37.0153, lng: -111.6125,
    nota: 'Concreto da cor da rocha, encaixado entre mesas de arenito; a piscina contorna um paredão.',
    busca: ['Amangiri', 'Lake Powell'], video: 'CwqFGjAi3sU', videoDe: 'Aman, filme do hotel', site: 'https://www.aman.com/resorts/amangiri' },
  { id: 'juvet', nome: 'Juvet Landscape Hotel', curto: 'Juvet', onde: 'Valldal, Noruega', clima: 'fiordes', tipo: 'hotel', sugerido: true, lat: 62.2415, lng: 7.3036,
    nota: 'Cabanas de vidro em cima do rio, no meio da mata; é o hotel do filme Ex Machina, perto do Geirangerfjord.',
    busca: ['Valldal', 'Geirangerfjord'], video: 'XTHe-2uXZ8k', videoDe: 'tour completo', site: 'https://juvet.com' },
  { id: 'manshausen', nome: 'Manshausen', onde: 'Steigen, Nordland, Noruega', clima: 'fiordes', tipo: 'hotel', sugerido: true, lat: 67.9786, lng: 15.0583,
    nota: 'Cabanas de vidro na beira das pedras de uma ilha no Ártico, olhando os picos e o mar escuro.',
    busca: ['Steigen Nordland', 'Nordland mountains sea'], video: 'VVgSjxQ1iMM', videoDe: 'The Better Beyond, curto', site: 'https://manshausen.no' },
  { id: 'hisa-franko', nome: 'Hiša Franko', onde: 'Kobarid, vale do Soča, Eslovênia', clima: 'transparente', tipo: 'hotel', sugerido: true, lat: 46.2478, lng: 13.5527,
    nota: 'Restaurante três estrelas Michelin da Ana Roš, com quartos, a minutos da água verde-esmeralda do Soča. É menu degustação, do jeito que você gosta.',
    busca: ['Kobarid', 'Soča valley'], video: 'Y1zAlju83vc', videoDe: 'Feel Slovenia, a chef Ana Roš', site: 'https://hisafranko.com' },
  { id: 'castello-del-sole', nome: 'Castello del Sole', onde: 'Ascona, Lago Maggiore, Suíça', clima: 'transparente', tipo: 'hotel', marca: 'Relais & Châteaux', sugerido: true, lat: 46.153, lng: 8.7795,
    nota: 'Resort na beira do Lago Maggiore, a meia hora do Verzasca, onde a água é tão clara que some.',
    busca: ['Ascona Lago Maggiore', 'Lago Maggiore'], video: 'G-9ngaAB_78', videoDe: 'filme do hotel', site: 'https://www.castellodelsole.com' },

  // o que você mandou: Cloud 22, Ibiza, Santorini e Mykonos
  { id: 'atlantis-royal', nome: 'Atlantis The Royal', onde: 'Palm Jumeirah, Dubai', clima: 'americano', tipo: 'hotel', marca: 'Atlantis', pediu: true, lat: 25.1381, lng: 55.1278,
    nota: 'O Cloud 22 fica aqui: a piscina de borda infinita no 22º andar, olhando a Palm e o mar. É o primo de Dubai do Atlantis onde você ficou, ainda maior.',
    busca: ['Atlantis The Royal', 'Palm Jumeirah'], video: 'A8p4t_YuZkU', videoDe: 'Luxury Travel Expert, tour completo (o Cloud 22 começa aos 19 min)', site: 'https://www.atlantis.com/atlantistheroyal' },
  { id: 'cala-dhort', nome: "Cala d'Hort e Es Vedrà", curto: "Cala d'Hort", onde: 'Ibiza, Espanha', clima: 'jantar', tipo: 'voce', lat: 38.8893, lng: 1.2228,
    nota: 'A pedra de Es Vedrà saindo do mar no pôr do sol, vista da mesa dos restaurantes na areia.', busca: ['Es Vedrà sunset', "Cala d'Hort"], wiki: ['Es Vedrà'] },
  { id: 'sa-pedrera', nome: 'Sa Pedrera, a "Atlantis" de Ibiza', curto: 'Sa Pedrera', onde: 'Ibiza, Espanha', clima: 'planeta', tipo: 'voce', lat: 38.8735, lng: 1.2365,
    nota: 'Pedreira antiga escondida na costa: rocha cortada em blocos e poças de água transparente. A trilha até lá é íngreme.', busca: ['Sa Pedrera Ibiza', 'Atlantis Ibiza'] },
  { id: 'cala-salada', nome: 'Cala Salada e Saladeta', curto: 'Cala Salada', onde: 'Ibiza, Espanha', clima: 'transparente', tipo: 'voce', lat: 39.011, lng: 1.295,
    nota: 'Água tão transparente que os barcos parecem flutuar, com pedra e pinheiro em volta.', busca: ['Cala Salada', 'Cala Saladeta'] },
  { id: 'cala-comte', nome: 'Cala Comte', onde: 'Ibiza, Espanha', clima: 'transparente', tipo: 'voce', lat: 38.964, lng: 1.22,
    nota: 'Mar raso turquesa entre ilhotas, e um dos pores do sol mais famosos da ilha.', busca: ['Cala Comte', 'Platges de Comte'] },
  { id: 'na-xamena', nome: 'Hacienda Na Xamena', curto: 'Na Xamena', onde: 'Ibiza, Espanha', clima: 'jantar', tipo: 'hotel', sugerido: true, lat: 39.0836, lng: 1.4089,
    nota: 'Pendurado 180 m acima do mar, no norte de Ibiza, com quartos e piscinas em cascata virados para o pôr do sol.',
    busca: ['Na Xamena Ibiza', 'Ibiza north coast'], video: 'Ea10vZ_3YjM', videoDe: 'tour completo em 4K', site: 'https://www.hotelhacienda-ibiza.com' },
  { id: 'imerovigli', nome: 'Imerovigli e Skaros', curto: 'Imerovigli', onde: 'Santorini, Grécia', clima: 'jantar', tipo: 'voce', lat: 36.433, lng: 25.4223,
    nota: 'O ponto mais alto da caldeira: casas brancas na borda do penhasco e a rocha de Skaros entrando no mar.', busca: ['Imerovigli', 'Skaros Rock'], wiki: ['Imerovigli'] },
  { id: 'canaves-epitome', nome: 'Canaves Oia Epitome', curto: 'Canaves Epitome', onde: 'Oia, Santorini', clima: 'jantar', tipo: 'hotel', sugerido: true, lat: 36.4609, lng: 25.3742,
    nota: 'Suítes com piscina própria acima da Amoudi Bay, de frente para o pôr do sol de Oia.',
    busca: ['Oia Santorini', 'Ammoudi Santorini'], video: '-3BbH30pyTE', videoDe: 'tour completo', site: 'https://www.canaves.com' },
  { id: 'little-venice', nome: 'Little Venice', onde: 'Mykonos, Grécia', clima: 'jantar', tipo: 'voce', lat: 37.4458, lng: 25.3262,
    nota: 'Casas e bares com a varanda em cima da água, de frente para os moinhos, cheios na hora do pôr do sol.', busca: ['Little Venice Mykonos', 'Mykonos windmills'] },
  { id: 'scorpios', nome: 'Scorpios', onde: 'Paraga, Mykonos', clima: 'jantar', tipo: 'voce', lat: 37.41, lng: 25.3455,
    nota: 'Beach club na pedra de Paraga, com DJ e o ritual do pôr do sol. É a versão com gente do seu jantar no pôr do sol.', busca: ['Paraga Mykonos', 'Mykonos sunset'] },
  { id: 'santa-marina', nome: 'Santa Marina, a Luxury Collection Resort', curto: 'Santa Marina', onde: 'Ornos, Mykonos', clima: 'jantar', tipo: 'hotel', marca: 'Luxury Collection', sugerido: true, lat: 37.4249, lng: 25.3194,
    nota: 'Vilas brancas numa enseada calma, com praia privativa, a dez minutos da vila.',
    busca: ['Ornos Mykonos', 'Mykonos'], video: 'Efqw3D5SaKo', videoDe: 'tour pelo resort', site: 'https://www.santa-marina.gr' }
];
novos.forEach((n) => {
  if (por[n.id]) { Object.assign(por[n.id], n); return; }
  A.lugares.push(n);
  por[n.id] = n;
});

/* ---------- 2. vídeo de tour para os hotéis que ainda não tinham ---------- */
const tours = {
  'h-siari': ['8Wjnge5zstE', 'GSC World Travel, tour exclusivo'],
  'h-samui': ['Je9vH3opxyY', 'Luxury Travel Journeys, tour'],
  'h-okinawa': ['Fhvoy8v24tY', 'Need For Break, tour completo'],
  'h-bali': ['_MKfbf_e63I', 'Luxury Travel Host, tour em 4K'],
  'h-maui': ['2vDftYkQzxY', 'The Tranquil Traveller, tour em 4K'],
  'h-laguna': ['cVV5w_TLWNs', 'JICKS TV, tour'],
  'h-bacara': ['l3J84PpxktM', 'Mandy Roams, tour'],
  'h-cayman': ['jtQKfUeWXWM', 'Ben Hedges, tour'],
  'baha-mar': ['dHg2n7OlhfA', 'Golden Dusk Photography, imagens em 4K'],
  'grand-wailea': ['aIxoHcs15dk', 'Journey With Ris, tour em 4K'],
  'h-hongkong': ['TBMbEd3k-gM', 'ST Travel, tour completo'],
  'fs-lanai': ['dwFEVkFOrV4', 'Luxury Travel Expert, tour'],
  'wa-pedregal': ['hx8STCK21Hc', 'Jet Set DNA, tour completo'],
  'oo-moonlight': ['pWVtV4gl5WE', 'One&Only, filme do hotel'],
  'aman-tokyo': ['T5y-WFBsnsA', 'Luxefarer, tour em 4K'],
  'h-kyoto': ['4XiI3lPmu5E', 'Luxury Travel Expert, tour completo'],
  'h-nikko': ['ZdKaQvHBQzo', "Arthur's Luxury Escape, tour em 4K"],
  'rc-yacht': ['72TSot_3lKw', 'The Maxwells Travel, tour completo do Evrima'],
  'fs-papagayo': ['yDrbP21dJkc', 'Luxury Travel Expert, tour completo']
};
Object.entries(tours).forEach(([id, [v, de]]) => {
  const p = por[id];
  if (!p) { avisos.push('sem lugar: ' + id); return; }
  if (!p.video) { p.video = v; p.videoDe = de; }
});

/* ---------- 3. fotos do hotel: quadros dos vídeos escolhidos nas folhas de contato ---------- */
const montar = {};
Object.entries(P.principal).forEach(([id, ns]) => {
  const vs = V[id];
  if (!vs) { avisos.push('sem vídeos: ' + id); return; }
  const nyt = vs.length * 3;
  const ov = OV[id] || {};
  montar[id] = ns.map((n) => {
    if (n > nyt) {
      const r = ov[String(n)];
      if (!r) { avisos.push('sem dado do Openverse: ' + id + ' ' + n); return null; }
      const [tipo, alvo, autor0, lic, pagina] = r;
      const autor = autor0.replace(/^Original uploader was user:(.+?) at (.+)$/, '$1 ($2)').split(' / ')[0].replace(/\s*\([^)]*views?\)\s*$/i, '').trim();
      if (tipo === 'cm') return { cm: alvo, autor, lic };
      if (/_m\.jpg$/.test(alvo)) return null; // o original só tem 310 px
      // sem sufixo de tamanho = 500 px; o _c traz 800 px
      const src = /_[a-z]\.jpg$/.test(alvo) ? alvo : alvo.replace(/\.jpg$/, '_c.jpg');
      return { src, autor, lic, pagina };
    }
    const [vid, de] = vs[Math.floor((n - 1) / 3)].split('~');
    return { yt: vid + '/maxres' + (((n - 1) % 3) + 1), de: de.trim() };
  }).filter(Boolean);
});
Object.entries(P.extra).forEach(([id, ns]) => {
  const vs = V2[id];
  ns.forEach((n) => {
    const [vid, de] = vs[Math.floor((n - 1) / 4)].split('~');
    const q = ['maxres1', 'maxres2', 'maxres3', 'maxresdefault'][(n - 1) % 4];
    (montar[id] = montar[id] || []).push({ yt: vid + '/' + q, de: de.trim() });
  });
});
Object.entries(P.diretos || {}).forEach(([id, l]) => {
  l.forEach((x) => (montar[id] = montar[id] || []).push(Object.assign({}, x)));
});
Object.entries(P.commons || {}).forEach(([id, l]) => {
  l.forEach(([cm, autor, lic]) => (montar[id] = montar[id] || []).push(Object.assign({ cm }, autor ? { autor } : {}, lic ? { lic } : {})));
});
let total = 0;
Object.entries(montar).forEach(([id, l]) => {
  const p = por[id];
  if (!p) { avisos.push('sem lugar p/ fotos: ' + id); return; }
  // arquivos do Commons que são cópia de uma foto do Flickr já escolhida para o mesmo hotel
  const copias = new Set(["File:Ritz-Carlton Laguna Niguel (4381430278).jpg", "File:Chateau de la Chevre d'Or, Eze-Village.jpg", 'File:Amangiri Resort, Utah.jpg', 'File:Amangiri Pool.jpg']);
  const vistos = new Set();
  p.fotosHotel = l.filter((x) => { const k = x.yt || x.cm || x.src; if (vistos.has(k) || copias.has(x.cm)) return false; vistos.add(k); return true; }).slice(0, 12);
  total += p.fotosHotel.length;
});

/* ---------- 4. Floresta ---------- */
const floresta = {
  sonora: { tipo: 'hotel', marca: 'Relais & Châteaux', curto: 'Sonora Resort', sugerido: true,
    nota: 'Não é floresta à parte: é um resort de luxo isolado numa ilha da Colúmbia Britânica, só de barco ou hidroavião, no meio da mata e dos canais.',
    busca: ['Sonora Island', 'Discovery Islands British Columbia'], video: 'xgEZ_TrQTQs', videoDe: 'tour completo em 4K', site: 'https://www.sonoraresort.com' },
  vancouver: { nome: 'Vancouver e os lagos de montanha', curto: 'Vancouver',
    nota: 'Lago verde-escuro com a montanha caindo nele: o Buntzen fica a meia hora da cidade, e o Garibaldi, a uma hora e meia.',
    fotos: ['File:Buntzen Lake Port Moody.jpg', 'File:Garibaldi Lake seen from Panorama Ridge.jpg', 'File:Buntzen Lake as seen from swimming area..jpg', 'File:Mount Garibaldi and the lake - Flickr - VinceTraveller.jpg', 'File:Buntzen Lake Recreation Area, Anmore, Canada (Unsplash).jpg', 'File:Garibaldi Lake BC.jpg'],
    busca: ['Buntzen Lake', 'Garibaldi Lake', 'Stanley Park forest'], wiki: ['Buntzen Lake', 'Garibaldi Lake'] },
  hoh: { fotos: ['File:Hall of Mosses, Hoh Rainforest, Olympic National Park, Washington (2015).jpg', 'File:Hoh Rain Forest, Olympic National Park, Washington State, 1992.JPG', 'File:Forks WA Hoh National Forest Trail.JPG', 'File:Hoh National Rainforest.jpg'],
    busca: ['Hall of Mosses', 'Hoh River'], evitar: 'elk|deer|cervus|wapiti|slug|bird|squirrel|owl|frog' },
  mercer: { fotos: ['File:Aerial photo of Mercer Island, Washington.jpg', 'File:Mercer Island from Golf Club.JPG'],
    busca: ['Mercer Island Lake Washington', 'Lake Washington Mount Rainier'] },
  seattle: { fotos: ['File:Kerry Park view of Seattle, Mt Rainier (28356722347).jpg', 'File:MV Suquamish, Mount Rainier, and the Seattle skyline.jpg', 'File:Seattle Skyline Kerry Park.jpg', 'File:MV Puyallup and the Olympics at dusk 01.jpg', 'File:Golden Gardens 2014-03-22 03 (13366176775).jpg', 'File:Rainier over Seattle (17951463983).jpg'],
    busca: ['Seattle skyline Mount Rainier', 'Puget Sound Olympic Mountains'] },
  bainbridge: { busca: ['Bainbridge Island forest', 'Bainbridge Island', 'Puget Sound Olympic Mountains'] }
};
Object.entries(floresta).forEach(([id, d]) => { if (!por[id]) avisos.push('sem lugar: ' + id); else Object.assign(por[id], d); });

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('lugares:', A.lugares.length, '| hotéis:', A.lugares.filter((p) => p.tipo === 'hotel').length, '| fotos de hotel:', total, '| sem foto do hotel:', A.lugares.filter((p) => p.tipo === 'hotel' && !(p.fotosHotel || []).length).map((p) => p.id).join(', '));
if (avisos.length) console.log('AVISOS', avisos);
