// Atlas: SEYA Panoramic Hotel, Chongqing (28/12/2026). É o segundo hotel do vídeo do Ben Morris
// "I Stayed in Hotels that Broke the Internet" (de 10:55 a 18:50), confirmado pela placa que aparece no vídeo.
// videoInicio = segundo em que o vídeo começa. Uso: node tools/v3x.js ./data.js
const fs = require('fs'), path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {}; require(arq);
const A = window.ATLAS;
if (A.lugares.some((p) => p.id === 'seya-chongqing')) throw new Error('já existe');
A.lugares.push({
  id: 'seya-chongqing', nome: 'SEYA Panoramic Hotel', curto: 'SEYA', onde: 'Jiefangbei, Chongqing, China', clima: 'cidade', tipo: 'hotel', marca: 'SEYA',
  wiki: ['Chongqing'], lat: 29.557, lng: 106.574,
  nota: 'O segundo hotel do vídeo do Ben Morris: no 58º andar, com uma banheira do tamanho de uma piscina dentro do quarto, colada na janela, e a cidade acesa lá embaixo. A suíte dele é a Baroque Tower, com vista de 270°. O hotel também tem o Storm Spa, uma sala que simula uma tempestade, com chuva e raios. Escolha a unidade Jiefangbei: a rede tem outras na cidade.',
  busca: ['Chongqing night', 'Jiefangbei'], evitar: 'map|chart|metro|station|Shenzhen|campus|1988',
  video: 'RehlduY6Ynw', videoInicio: 655, videoDe: 'Ben Morris, já no trecho do SEYA',
  review: 'm-C6kFKQ9Xo', reviewDe: 'CantoBaiana, review do quarto',
  fotosHotel: [{ yt: 'm-C6kFKQ9Xo/maxresdefault', de: 'CantoBaiana' }, { yt: 'm-C6kFKQ9Xo/maxres1', de: 'CantoBaiana' }]
});
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
