// Atlas: Ilhas Banggai (15/12/2026, reel do @beautifuldestinations filmado por @seter_nomad).
// Entram no Oceano tranquilo e aparecem também na Água transparente, pelo lago Paisupok.
// Quase não há foto livre da paisagem das ilhas, então a página leva dois vídeos (um filme de drone sem
// apresentador e um vlog no lago Paisupok) e as poucas fotos livres que existem, conferidas no navegador
// (sem pessoas em primeiro plano).
// A música do reel é de novo a I Could Be the One ambient acelerada: entra na lista dos reels do mar.
// Uso: node tools/v3s.js ./data.js && node tools/v3k.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const volArq = path.join(__dirname, 'volume-faixas.json');
const VOL = JSON.parse(fs.readFileSync(volArq, 'utf8'));

const p = {
  id: 'banggai', nome: 'Ilhas Banggai', onde: 'Sulawesi, Indonésia', clima: 'oceano', tambem: ['transparente'], tipo: 'reel',
  wiki: ['Banggai Islands'], lat: -1.45, lng: 123.25, curto: 'Banggai',
  nota: 'O arquipélago remoto do reel, que tocava de novo a I Could Be the One ambient: praia de areia branca, recife de coral, as vilas de palafita do povo Bajau e o lago Paisupok, de água tão limpa que os galhos lá no fundo parecem flutuar. Também é o habitat natural do peixe-cardeal-de-Banggai, que está ameaçado.',
  fotos: ['File:Tanjung Gundul.jpg', 'File:Pulau Bang.jpg', 'File:Banggai cardinal fish at chester zoo.jpg', 'File:6-00 am.jpg', 'File:Muara Minahaki.jpg', 'File:Hutan Mangrove in the Bokan Kepulauan (Minanga).jpg', 'File:Letarikan Hutan Mangrove.jpg'],
  capa: 'File:Tanjung Gundul.jpg',
  video: 'E7XtWH37ayg', videoDe: 'The Souls of Travel, drone em 4K',
  review: '5v4b2TGEHCU', reviewDe: 'Joel and Emilia, no lago Paisupok'
};
const i = A.lugares.findIndex((x) => x.id === p.id);
if (i >= 0) throw new Error('já existe um lugar com id banggai');
A.lugares.push(p);

const lista = A.listas.find((l) => l.id === 'reels-mar');
const base = A.listas.find((l) => l.id === 'expediente').faixas.find((f) => f.id === 'exp-inan-sped');
if (!lista.faixas.some((f) => f.id === 'mar-inan-sped')) {
  lista.faixas.push({ id: 'mar-inan-sped', t: base.t, a: base.a, sp: null, de: 'reel das ilhas Banggai', ap: base.ap });
}
lista.nota = 'Chasing Tomorrow é a do reel de Kelingking. A versão instrumental de I Could Be the One é a da villa do JOALI, e a ambient acelerada é a das ilhas Banggai.';
VOL['mar-inan-sped'] = VOL['exp-inan-sped'];

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
fs.writeFileSync(volArq, JSON.stringify(VOL));
console.log('oceano:', A.lugares.filter((x) => x.clima === 'oceano' && x.tipo !== 'hotel').length, 'lugares | reels-mar:', lista.faixas.map((f) => f.id).join(', '));
