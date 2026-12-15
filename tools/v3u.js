// Atlas: segundo reel de Kelingking (15/12/2026, @dian.explorer), agora visto lá de baixo, da areia.
// O áudio do reel ("áudio original" de @tuckrl) é Let Me Love You, do DJ Snake com o Justin Bieber, desacelerada.
// O AudD achou "Let Me Love You Slowed (Remix)", do selo Music Factory, que já saiu do Deezer.
// Para saber qual Let Me Love You era (DJ Snake ou Mario), o tools/feicoes-audio.js comparou BPM e perfil de alturas:
// o reel é a do DJ Snake a uns 86,5 BPM (13,5% mais lenta e 2,5 semitons abaixo). A do Mario não fecha.
// A versão que entra é a "Slowed + Reverb" da Fantastique no Deezer (a do DJ Snake a 85,2 BPM), a mais próxima do reel.
// musica-v3u.json foi conferido no navegador (hash 26b2c7022af1).
// Uso: node tools/v3u.js ./data.js && node tools/v3k.js ./data.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'musica-v3u.json'), 'utf8'));
const h = crypto.createHash('sha256').update(JSON.stringify(M)).digest('hex').slice(0, 12);
if (h !== '26b2c7022af1') throw new Error('musica-v3u.json mudou: ' + h);
const volArq = path.join(__dirname, 'volume-faixas.json');
const VOL = JSON.parse(fs.readFileSync(volArq, 'utf8'));

const lista = A.listas.find((l) => l.id === 'reels-mar');
if (!lista.faixas.some((f) => f.id === 'mar-letmeloveyou-slowed')) {
  lista.faixas.push({ id: 'mar-letmeloveyou-slowed', t: M.t, a: 'DJ Snake & Justin Bieber', sp: null, de: 'segundo reel de Kelingking, na versão desacelerada da Fantastique', dz: M.dz, dzArt: M.dzArt });
}
lista.nota = 'Chasing Tomorrow e Let Me Love You desacelerada são dos dois reels de Kelingking. A versão instrumental de I Could Be the One é a da villa do JOALI, e a ambient acelerada é a das ilhas Banggai.';
VOL['mar-letmeloveyou-slowed'] = M.db;

const k = A.lugares.find((p) => p.id === 'kelingking');
k.nota = 'O penhasco em forma de T-Rex dos seus dois reels, numa ilha a meia hora de barco de Bali. Lá de cima, água turquesa batendo na falésia e uma faixa de areia branca lá embaixo. O segundo reel desce até essa areia e mostra a praia vista de dentro, debaixo da rocha. A trilha até lá embaixo é longa e íngreme.';

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
fs.writeFileSync(volArq, JSON.stringify(VOL));
console.log('reels-mar:', lista.faixas.map((f) => f.id).join(', '));
