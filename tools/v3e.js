// Atlas: prévias de 30 s para tocar dentro do site (06/12/2026).
// ap = [caminho da prévia no iTunes, caminho da capa, id da faixa no iTunes]; dz = id da faixa no Deezer.
// Uso: node tools/v3e.js ./data.js tools/musica.json
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
const mus = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
global.window = {};
require(arq);
const A = window.ATLAS;
let com = 0, sem = [];
const marca = (f) => {
  if (!f || !f.id) return;
  const m = mus[f.id];
  delete f.ap; delete f.dz; delete f.dzArt;
  if (Array.isArray(m)) { f.ap = m; com++; }
  else if (m && m.dz) { f.dz = m.dz; f.dzArt = m.art; com++; }
  else sem.push(f.id + ' (' + f.t + ' — ' + f.a + ')');
};
A.listas.forEach((l) => {
  (l.ancoras || []).forEach(marca);
  if (l.ancora) marca(l.ancora);
  (l.faixas || []).forEach(marca);
});
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('com prévia:', com, '| sem:', sem.length, sem);
