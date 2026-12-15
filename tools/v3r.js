// Atlas: segunda rodada das casas (15/12/2026).
// Resultado: Portland parecido; Seattle muito parecido, com dois tipos de casa (a de rua, como as de
// Wallingford, e a mais envolvida na floresta, com terreno grande); Tacoma parecido, mas mais "country";
// Astoria, a cidade na encosta do Oregon, "faz bastante sentido".
// Entram em "Onde eu moraria": as ruas de casas de Seattle e Astoria. A casa no meio da mata já está lá
// (Bainbridge, Mercer Island, North Bend, Seattle). Tacoma fica de fora.
// - tools/lugares-v3r.json: fotos e filtros conferidos no navegador (hash bb8959dd6cf3).
// Uso: node tools/v3r.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3r.json'), 'utf8'));
const trocar = (n) => { const i = A.lugares.findIndex((x) => x.id === n.id); if (i >= 0) A.lugares[i] = n; else A.lugares.push(n); };
const comFotos = (id, b) => { const p = Object.assign({ id }, b); ['busca', 'fotos', 'evitar', 'capa'].forEach((k) => { if (F[id][k]) p[k] = F[id][k]; }); return p; };

trocar(comFotos('seattle-ruas', {
  nome: 'Ruas de casas de Seattle', onde: 'Washington, EUA', clima: 'morar', tipo: 'voce', curto: 'Seattle (ruas)',
  wiki: ['Wallingford, Seattle', 'Phinney Ridge, Seattle'], lat: 47.665, lng: -122.345,
  nota: 'O primeiro tipo de casa de Seattle, o que você achou muito parecido: dentro da cidade, em bairros como Wallingford, Phinney Ridge e Queen Anne. Casa de madeira de frente para a rua, muitas vezes pintada de escuro, escada na frente, conífera do lado e café de bairro na esquina. O outro tipo, a casa envolvida na mata com terreno grande, é o de Bainbridge, Mercer Island e North Bend, que também estão aqui.'
}));
trocar(comFotos('astoria', {
  nome: 'Astoria', onde: 'Oregon, EUA', clima: 'morar', tipo: 'voce', curto: 'Astoria',
  wiki: ['Astoria, Oregon'], lat: 46.188, lng: -123.83,
  nota: 'A cidade na encosta que “faz bastante sentido”: casas de madeira empilhadas no morro, com mata densa e neblina, olhando o rio Columbia chegando no Pacífico. É onde gravaram Os Goonies.'
}));

const p = A.lugares.find((x) => x.id === 'portland-ruas');
p.nota = 'A primeira que chegou perto da sua rua americana: casa de madeira com varanda virada para a calçada, sem gramado enorme na frente, e árvore gigante por cima. É assim em bairros como Irvington, Laurelhurst e Ladd\'s Addition. O telhado de "trapézio" deve ser o do foursquare: a casa quadrada de dois andares com telhado de quatro águas.';

const morar = A.climas.find((c) => c.id === 'morar');
morar.descricao = 'A rua americana, que pelas duas rodadas de fotos é do Pacific Northwest: casa de frente para a rua em Portland e Seattle, e Astoria na encosta. Também a casa envolvida na mata, perto de Seattle, e o sul de Nova Jersey do David Laid.';

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('morar:', A.lugares.filter((x) => x.clima === 'morar' || (x.tambem || []).includes('morar')).map((x) => x.id).join(', '));
