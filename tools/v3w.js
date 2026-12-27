// Atlas: limpeza das galerias do lote de 26/12 depois da conferência no ar.
// Mo'orea puxava uma imagem de satélite (Sentinel) e a foto de um navio (Tara Pacific); Khao Sok, a de uma cobra;
// o Dinarobin, a de um estacionamento no Le Morne.
// Uso: node tools/v3w.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const p = (id) => A.lugares.find((x) => x.id === id);
p('moorea').evitar = 'NASA|ISS0|journal|map|chart|stamp|Sentinel|Tara_Pacific|Tara Pacific';
p('khao-sok').evitar += '|Dendrelaphis';
p('dinarobin').evitar = 'map|chart|Car Park|Car_Park';
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('ok');
