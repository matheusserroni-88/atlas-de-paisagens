// Atlas: acerto das fotos das Ilhas Banggai (15/12/2026).
// A v3s achou pouca foto livre e completou a página com dois vídeos. Procurando pelas categorias do Commons
// (Banggai Laut Regency, Banggai Islands Regency) e pelo nome Paisu Pok, apareceram fotos de verdade das ilhas:
// a praia Pasir Panjang em Mbuang-Mbuang, o lago Paisupok, as praias de Palam e as vilas de palafita.
// Saem as fotos que não são das ilhas: o peixe-cardeal fotografado no zoológico de Chester, Pulau Bang e
// Muara Minahaki (as duas ficam no continente, na regência de Banggai) e o amanhecer na Câmara de Banggai Laut.
// Fica um vídeo só, o filme de drone (sem apresentador), que o app agora põe embaixo das fotos.
// Uso: node tools/v3t.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;

const p = A.lugares.find((x) => x.id === 'banggai');
if (!p) throw new Error('rode antes a v3s');
p.fotos = [
  'File:Pantai Pasir Panjang - Banggai Laut.jpg',
  'File:Stand-up paddler above sunken palm tree at Paisu Pok, Indonesia (cropped).jpg',
  'File:Tanjung Gundul.jpg',
  'File:Settlement Infrastructure District Kalumbatang, Bangka Kepulauan - panoramio (3).jpg',
  'File:Beach at Palam, Banggai Islands Regency, Indonesia.jpg',
  'File:Stand-up paddler at Paisu Pok, Indonesia.jpg',
  'File:PERMOHONAN TERUMBU KARANG.jpg',
  'File:Settlement Infrastructure District Lolantang, Bangka Kepulauan - panoramio (1).jpg',
  'File:Pantai Desa Palam.jpg',
  'File:Hutan Mangrove in the Bokan Kepulauan (Minanga).jpg',
  'File:Settlement Infrastructure District Patukuki, Bangka Kepulauan - panoramio (3).jpg',
  'File:Letarikan Hutan Mangrove.jpg',
  'File:Settlement Infrastructure District Lumbi Lumbia, Bangka Kepulauan - panoramio (1).jpg'
];
p.capa = 'File:Pantai Pasir Panjang - Banggai Laut.jpg';
p.capaFoto = true;
p.videoDe = 'The Souls of Travel, filme de drone em 4K que passa pelo lago Paisupok e por Mbuang-Mbuang';
delete p.review;
delete p.reviewDe;

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('banggai:', p.fotos.length, 'fotos fixas | capa', p.capa, '| vídeo', p.video);
