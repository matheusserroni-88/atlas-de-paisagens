// Atlas: hotéis do Oceano tranquilo com fotos e vídeo (09/12/2026).
// Fotos escolhidas olhando as folhas de contato: quadros dos vídeos de tour e arquivos do Commons.
// Uso: node tools/v3i.js ./data.js   (pode rodar de novo: troca o que já existir com o mesmo id)
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const BICHOS = 'shark|stingray|turtle|tortoise|petrel|shearwater|woodhen|booby|boobies|frigatebird|heron|seagull|crab|insect|phasmid|skink|gecko|fish\\b|stamp';

const novos = [
  { id: 'fs-bora-bora', nome: 'Four Seasons Resort Bora Bora', curto: 'Four Seasons Bora Bora', onde: 'Motu Tehotu, Bora Bora',
    clima: 'oceano', tipo: 'hotel', marca: 'Four Seasons', sugerido: true, wiki: ['Four Seasons Resort Bora Bora', 'Bora Bora'],
    lat: -16.472, lng: -151.7073,
    nota: 'Bangalôs sobre a água numa ilhota da laguna, de frente para o Monte Otemanu; parte deles tem piscina privativa.',
    busca: ['"Bora Bora" lagoon', 'Otemanu'], evitar: 'cruise|ship|ferry|' + BICHOS,
    video: 'iBMPbrja1tM', videoDe: 'The Luxury Travel Expert, tour em 4K',
    review: 'vSMPGzq5z5E', reviewDe: 'The Lovers Passport, Four Seasons x St. Regis',
    site: 'https://www.fourseasons.com/borabora/',
    fotosHotel: [
      { yt: 'iBMPbrja1tM/maxresdefault', de: 'Luxury Travel Expert' },
      { yt: 'iBMPbrja1tM/maxres3', de: 'Luxury Travel Expert' },
      { cm: 'File:DL2A Four Seasons Bora Bora 20.jpg', autor: 'Didierlefort', lic: 'CC BY-SA 3.0' },
      { yt: '9rf4weNvcHU/maxres2', de: 'LuxuryHotelTour' },
      { cm: 'File:DL2A Four Seasons Bora Bora 9.jpg', autor: 'Didierlefort', lic: 'CC BY-SA 3.0' },
      { yt: 'iBMPbrja1tM/maxres2', de: 'Luxury Travel Expert' },
      { yt: '9rf4weNvcHU/maxres3', de: 'LuxuryHotelTour' },
      { yt: 'OWdnxFvRtuc/maxres1', de: 'MyWonderful world' },
      { cm: 'File:FPO BOR 130.jpg', autor: 'Didierlefort', lic: 'CC BY-SA 3.0' },
      { cm: 'File:FPO BOR 175.jpg', autor: 'Didierlefort', lic: 'CC BY-SA 3.0' },
      { yt: 'iBMPbrja1tM/maxres1', de: 'Luxury Travel Expert' }
    ] },
  { id: 'the-brando', nome: 'The Brando', curto: 'The Brando', onde: 'Tetiaroa, Polinésia Francesa',
    clima: 'oceano', tipo: 'hotel', marca: 'The Brando', sugerido: true, wiki: ['The Brando Resort', 'Tetiaroa'],
    lat: -17.02, lng: -149.58,
    nota: 'Vilas escondidas na mata de um atol que foi do Marlon Brando, uns 40 km ao norte do Taiti. Só se chega de avião pequeno, e lá dentro é bicicleta e carrinho elétrico.',
    busca: ['Tetiaroa', 'Onetahi'], evitar: 'ISS0|Atoll research|Oiseau|solaire|' + BICHOS,
    video: 'mdDBCtkWt9A', videoDe: 'The Luxury Travel Expert, tour em 4K',
    review: 'UuyNxI6FDlw', reviewDe: 'Carioca NoMundo, em português',
    site: 'https://thebrando.com',
    fotosHotel: [
      { yt: '6BFL27b9nQw/maxres2', de: 'Holiday Destinations' },
      { yt: 'OWq8R6NW15A/maxres1', de: 'Wells Travel' },
      { yt: 'Dk9osnbKnyA/maxres3', de: 'Holiday Luxury' },
      { yt: 'QP47vZqS9Cw/maxres2', de: 'Tahiti By Carl' },
      { yt: '09x9A-bvYiI/maxres2', de: 'Amazing Planet' },
      { yt: 'mdDBCtkWt9A/maxres3', de: 'Luxury Travel Expert' },
      { cm: 'File:Îlot Onetahi.jpg', autor: 'Saga70', lic: 'CC BY-SA 4.0' },
      { cm: 'File:Tetiaroa from sky.JPG', autor: 'Supertoff', lic: 'CC BY-SA 3.0' },
      { cm: 'File:Onetahi.jpg', autor: 'Tom Dhaene', lic: 'CC BY-SA 3.0' }
    ] }
];

const ids = new Set(novos.map((p) => p.id));
const resto = A.lugares.filter((p) => !ids.has(p.id));
// entram junto dos outros hotéis do Oceano
let fim = -1;
resto.forEach((p, i) => { if (p.clima === 'oceano' && p.tipo === 'hotel') fim = i; });
resto.splice(fim + 1, 0, ...novos);
A.lugares = resto;
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
const oc = A.lugares.filter((p) => p.clima === 'oceano');
console.log('Oceano:', oc.length, '(' + oc.filter((p) => p.tipo === 'hotel').length + ' hotéis); total', A.lugares.length);
