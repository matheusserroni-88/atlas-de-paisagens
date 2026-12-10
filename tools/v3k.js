// Atlas: volume parecido entre as faixas (09/12/2026).
// tools/volume-faixas.json tem o RMS (dB) de cada prévia do iTunes, medido no navegador
// (do segundo 3 até 3 s antes do fim). As faixas iam de -25 dB (ambient) a -7 dB (house): 18 dB de diferença.
// Cada faixa ganha um fator g: as altas descem até o alvo e as baixas sobem até +6 dB
// (o controle começa em 70%, que dá volume 0,49, então ainda sobra espaço para subir).
// Uso: node tools/v3k.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const rms = JSON.parse(fs.readFileSync(path.join(__dirname, 'volume-faixas.json'), 'utf8'));
const ALVO = -15, MIN = 0.35, MAX = 2;
let n = 0;
A.listas.forEach((l) => (l.ancoras || []).concat(l.faixas || []).forEach((f) => {
  if (!f) return;
  if (typeof rms[f.id] !== 'number') { delete f.g; return; }
  f.g = Math.round(Math.max(MIN, Math.min(MAX, Math.pow(10, (ALVO - rms[f.id]) / 20))) * 100) / 100;
  n++;
}));
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
const gs = [...new Set(A.listas.flatMap((l) => (l.ancoras || []).concat(l.faixas || [])).filter((f) => f && f.g).map((f) => f.g))].sort((a, b) => a - b);
console.log('faixas com ajuste:', n, '| menor', gs[0], '| maior', gs[gs.length - 1]);
