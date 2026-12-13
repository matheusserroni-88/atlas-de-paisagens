// Atlas: mais dois reels (13/12/2026, fim da tarde).
// - Kelingking Beach (Nusa Penida) entra no Oceano tranquilo; a música do reel (Ellie Chang,
//   Chasing Tomorrow) só existe no Deezer, então vai com dz (a prévia é resolvida na hora, como as outras do Deezer).
// - A curva de Panxi no lago Erhai (Dali, China) entra na Nostalgia de 2013: a busca reversa da capa
//   apontou o lugar; o áudio do reel não foi reconhecido.
// - Lista nova "reels-mar" no Oceano tranquilo: Chasing Tomorrow e a I Could Be the One instrumental
//   (a da villa do JOALI). Volume medido no navegador como as outras (-23,4 e -11,6 dB).
// - tools/lugares-v3n.json: buscas e filtros conferidos no navegador (hash 59581e3b76c5).
// Uso: node tools/v3n.js ./data.js && node tools/v3k.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3n.json'), 'utf8'));
const volArq = path.join(__dirname, 'volume-faixas.json');
const VOL = JSON.parse(fs.readFileSync(volArq, 'utf8'));

const comFotos = (id, b) => {
  const f = F[id];
  if (!f) throw new Error('sem fotos: ' + id);
  const p = Object.assign({ id }, b);
  ['busca', 'fotos', 'evitar', 'capa'].forEach((k) => { if (f[k]) p[k] = f[k]; });
  return p;
};
const novos = [
  comFotos('kelingking', { nome: 'Kelingking Beach', onde: 'Nusa Penida, Bali, Indonésia', clima: 'oceano', tipo: 'reel', wiki: ['Nusa Penida'], lat: -8.75, lng: 115.474, curto: 'Kelingking',
    nota: 'O penhasco em forma de T-Rex do reel com o macaco, numa ilha a meia hora de barco de Bali. Água turquesa batendo na falésia e uma faixa de areia branca lá embaixo; a trilha até a areia é longa e íngreme.' }),
  comFotos('erhai', { nome: 'Curva de Panxi, lago Erhai', onde: 'Dali, Yunnan, China', clima: 'nostalgia', tipo: 'reel', wiki: ['Erhai Lake'], lat: 25.78, lng: 100.17, curto: 'Erhai',
    nota: 'A estrada em S do reel, no corredor que contorna o lago Erhai: casa com luz acesa, bicicleta na beira da água e o pôr do sol atrás das montanhas. Nos comentários, o povo lembrando de 2016 e 2018.' })
];
novos.forEach((n) => { const i = A.lugares.findIndex((x) => x.id === n.id); if (i >= 0) A.lugares[i] = n; else A.lugares.push(n); });

const icbto = A.listas.find((l) => l.id === 'nostalgia').faixas.find((f) => f.id === 'nost-icbto-instr');
const lista = {
  id: 'reels-mar',
  rot: 'dos seus reels',
  titulo: 'O que toca nos seus reels do mar',
  simples: true,
  nota: 'Chasing Tomorrow é a do reel de Kelingking. A versão instrumental de I Could Be the One é a da villa do JOALI.',
  climas: ['oceano'],
  ancora: null,
  faixas: [
    { id: 'mar-chasing-tomorrow', t: 'Chasing Tomorrow', a: 'Ellie Chang', sp: null, de: 'reel de Kelingking', dz: 4153908392,
      dzArt: 'https://cdn-images.dzcdn.net/images/cover/657ffc22f0d5ed1cd81dfd2c4b03ed18/1000x1000-000000-80-0-0.jpg' },
    { id: 'mar-icbto-instr', t: icbto.t, a: icbto.a, sp: null, de: 'reel da villa do JOALI', ap: icbto.ap }
  ]
};
const j = A.listas.findIndex((l) => l.id === lista.id);
if (j >= 0) A.listas[j] = lista; else A.listas.push(lista);
VOL['mar-chasing-tomorrow'] = -23.4;
VOL['mar-icbto-instr'] = -11.6;

const oceano = A.climas.find((c) => c.id === 'oceano');
oceano.listas = [...new Set((oceano.listas || []).concat('reels-mar'))];
const nost = A.climas.find((c) => c.id === 'nostalgia');
nost.prints = 'a rua de Vancouver, o morro dourado de São Francisco, Big Sur, a quadra de Sausalito e a curva do lago Erhai; Oahu e Mallorca são a Floripa de fora';

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
fs.writeFileSync(volArq, JSON.stringify(VOL));
console.log('lugares:', A.lugares.length, '| oceano listas:', oceano.listas.join(','), '| listas:', A.listas.length);
