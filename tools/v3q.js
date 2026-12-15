// Atlas: Milos entra na Nostalgia de 2013 (15/12/2026).
// O reel (Jan Schmidtchen) aparece no Instagram com o áudio "liamfawell · keep dreaming", mas o
// reconhecimento de áudio identificou Thinking About You (Calvin Harris), a música que ele liga a Floripa.
// Milos já estava no atlas (Luz amarela, sugestão minha, sem nota). Continua lá e passa a aparecer também na
// Nostalgia de 2013, como mais uma "Floripa de fora", ao lado de Oahu e Mallorca. O Sarakiniko já está no Oceano tranquilo.
// - tools/lugares-v3q.json: buscas e filtros conferidos no navegador (hash e800f8fab221).
// Uso: node tools/v3q.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3q.json'), 'utf8')).milos;

const p = {
  id: 'milos', nome: 'Milos', onde: 'Cíclades, Grécia', clima: 'amarela', tambem: ['nostalgia'], tipo: 'reel', wiki: ['Milos'], lat: 36.69, lng: 24.42,
  nota: 'A ilha do reel que toca Thinking About You: no Instagram a música aparece como “keep dreaming”, mas é uma edição dela. É mais uma Floripa de fora: umas setenta praias diferentes numa ilha só, vilarejos de pescadores com as casas-garagem coloridas na beira da água (Klima, Mandrakia, Firopotamos) e o pôr do sol de Plaka. O Sarakiniko, que já está no Oceano tranquilo, fica aqui.',
  busca: F.busca, evitar: F.evitar, capa: F.capa
};
const i = A.lugares.findIndex((x) => x.id === p.id);
if (i >= 0) A.lugares[i] = p; else A.lugares.push(p);

const nost = A.climas.find((c) => c.id === 'nostalgia');
nost.prints = 'a rua de Vancouver, o morro dourado de São Francisco, Big Sur, a quadra de Sausalito e a curva do lago Erhai; Oahu, Mallorca e Milos são a Floripa de fora';

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
const em = (c) => A.lugares.filter((x) => x.clima === c || (x.tambem || []).includes(c)).map((x) => x.id).join(', ');
console.log('amarela:', em('amarela'));
console.log('nostalgia:', em('nostalgia'));
