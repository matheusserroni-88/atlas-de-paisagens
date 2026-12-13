// Atlas: a rua americana entra em "Onde eu moraria" (13/12/2026).
// No jogo das fotos ele escolheu a de Portland ("chega muito mais próximo"): casa de frente para a
// rua, sem gramado enorme, mata densa e verde-escura. Nova Jersey, Atlanta, Illinois (espaço demais
// até a casa) e Forest Hills (outra vibe, a do filme) ficaram de fora.
// - tools/lugares-v3o.json: fotos e filtros conferidos no navegador (hash bc3e87a0e1f1).
// Uso: node tools/v3o.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3o.json'), 'utf8')).portland;

const p = {
  id: 'portland-ruas', nome: 'Ruas de casas de Portland', onde: 'Oregon, EUA', clima: 'morar', tipo: 'voce',
  wiki: ['Irvington, Portland, Oregon', 'Laurelhurst, Portland, Oregon'], lat: 45.535, lng: -122.645, curto: 'Portland',
  nota: 'A que mais chegou perto da sua rua americana: casa de madeira com varanda virada para a calçada, sem gramado enorme na frente, e árvore gigante por cima. É assim em bairros como Irvington, Laurelhurst e Ladd\'s Addition. O telhado de "trapézio" deve ser o do foursquare: a casa quadrada de dois andares com telhado de quatro águas. Ainda falta escolher o bairro.',
  busca: F.busca, fotos: F.fotos, evitar: F.evitar, capa: F.capa
};
const i = A.lugares.findIndex((x) => x.id === p.id);
if (i >= 0) A.lugares[i] = p; else A.lugares.push(p);

const morar = A.climas.find((c) => c.id === 'morar');
morar.descricao = 'A rua americana, que pelo jogo das fotos é do Pacific Northwest, com casa de frente para a rua e mata escura; a casa de vidro no meio das coníferas, perto de Seattle; e o sul de Nova Jersey do David Laid.';
morar.capa = 'portland-ruas';

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('morar:', A.lugares.filter((x) => x.clima === 'morar' || (x.tambem || []).includes('morar')).map((x) => x.id).join(', '));
