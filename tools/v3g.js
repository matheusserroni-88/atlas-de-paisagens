// Atlas: busca de fotos da região mais precisa para os lugares novos (07/12/2026).
// A busca do Commons casa palavra solta ("Sonora" trazia o México e um carro; "Ornos" trazia uma ilha sueca),
// então os termos vão entre aspas e cada lugar ganha um filtro de títulos a evitar.
// Uso: node tools/v3g.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const por = Object.fromEntries(A.lugares.map((p) => [p.id, p]));
const mudar = {
  sonora: { busca: ['"Sonora Island"', '"Discovery Islands"', 'Desolation Sound', '"Quadra Island"'],
    evitar: 'Census|ISS0|Wolf|Mastocarpus|Lepofsky|Fisherman|Campbell River|Llimona|DESOLATION DE LA|estampe|Cloudscape|Blue Hour' },
  'na-xamena': { busca: ['Benirras', '"Cala de Portinatx"', 'Portinatx'], evitar: 'MTN25|Graffiti|Abandoned|Actuació' },
  'santa-marina': { busca: ['"Ornos" Mykonos', 'Psarou', 'Mykonos'], evitar: 'Ornö|Nikos Gallop' },
  'atlantis-royal': { busca: ['"Atlantis The Royal"', '"Palm Jumeirah"'], evitar: 'Paradise Island|Bahamas|Monorail|construction|Trump|ISS|SAOCOM|Skydiving|station' },
  scorpios: { busca: ['Psarou', 'Mykonos sunset'], evitar: 'Costa Victoria|Seabourn|Nikos Gallop' },
  'cala-dhort': { evitar: 'Begraafplaats|Fake' },
  'cala-salada': { evitar: 'Font Celada|Möwen' },
  'cala-comte': { evitar: 'Industar|Pentax|Motorschirm|Jump' },
  imerovigli: { busca: ['Imerovigli', '"Skaros" Santorini'], evitar: 'Slovakia' },
  'little-venice': { evitar: 'Selfie|Shop for' },
  'chevre-dor': { evitar: 'Fruits' },
  'ashford-castle': { evitar: 'Memorabilia|Home' },
  amangiri: { evitar: 'Signage|Sundial|iss0|ASTER' },
  juvet: { evitar: 'Fjordhotell|MSC' },
  manshausen: { evitar: 'cloudberries' },
  'castello-del-sole': { evitar: 'Taxi' },
  vancouver: { evitar: 'owl' },
  hoh: { evitar: 'elk|deer|cervus|wapiti|slug|bird|squirrel|owl|frog|Audlem' },
  mercer: { evitar: 'Metro|Police|cyclist|runner|1937|Crystal Lake|ca\\. 1910' },
  bainbridge: { evitar: 'Electric fence|Houses' }
};
const avisos = [];
Object.entries(mudar).forEach(([id, d]) => { if (!por[id]) avisos.push('sem lugar: ' + id); else Object.assign(por[id], d); });
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('ajustados:', Object.keys(mudar).length - avisos.length, avisos.length ? avisos : '');
