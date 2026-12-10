// Atlas: mais fotos nos hotéis que tinham poucas (09/12/2026).
// Quadros de vídeos novos, escolhidos olhando as folhas de contato (sem gente, sem texto, sem marca d'água).
// Rodar depois do v3f (que monta as fotos a partir de fotos-picks.json): node tools/v3j.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;

const mais = {
  'h-nekajui': [
    { yt: 'tKCwrvjHdus/maxres2', de: 'Unscripted Luxury' },
    { yt: 'mrArqnZg3S0/maxres2', de: 'BunnellBeachClub' },
    { yt: 'mrArqnZg3S0/maxres3', de: 'BunnellBeachClub' }],
  'h-langkawi': [
    { yt: 'Yr9rzahcF5k/maxres2', de: 'Travel Ho Productions' },
    { yt: 's8z2P6-4QZ8/maxres2', de: 'World dream trips' },
    { yt: 'PtQHv_Uls6w/maxres1', de: 'Captain Global' },
    { yt: 'YpbTPDWi9ok/maxres2', de: 'Living like the WIND' },
    { yt: 'Yr9rzahcF5k/maxres3', de: 'Travel Ho Productions' }],
  'rosewood-mayakoba': [
    { yt: 'RjtHxE109zg/maxres1', de: 'Rosewood Mayakoba' },
    { yt: 'Uv_tCCvgq3w/maxres2', de: 'Unscripted Luxury' },
    { yt: 'Uv_tCCvgq3w/maxres1', de: 'Unscripted Luxury' },
    { yt: 'RjtHxE109zg/maxres2', de: 'Rosewood Mayakoba' },
    { yt: 'Y8m1OkmRpu0/maxres1', de: 'Luxury Latin America' },
    { yt: 'Y8m1OkmRpu0/maxres3', de: 'Luxury Latin America' }],
  'h-zadun': [
    { yt: 'ef90QfBs9Bo/maxres3', de: 'Luxury Los Cabos' },
    { yt: 'VyR19Bvdjxg/maxresdefault', de: 'The Oppenheim Group' },
    { yt: 'ef90QfBs9Bo/maxres2', de: 'Luxury Los Cabos' },
    { yt: 'PmM2QC5QHug/maxres1', de: 'Luxury Los Cabos' },
    { yt: '1oDGDpbyQ2k/maxres2', de: 'Luxury Los Cabos' }],
  'h-nujuma': [
    { yt: 'i1fvGw5m6sc/maxres1', de: 'Engineering Marvels' },
    { yt: 'i1fvGw5m6sc/maxres2', de: 'Engineering Marvels' },
    { yt: 'oZn_50eLkhU/maxres2', de: 'Bellhatria' },
    { yt: 'oZn_50eLkhU/maxres3', de: 'Bellhatria' },
    { yt: 'oZn_50eLkhU/maxres1', de: 'Bellhatria' }]
};

// fotos que saem (marca d'água no canto) e fotos que passam a abrir a galeria (viram a capa do card)
const tirar = new Set(['v9JP5pfDj8o/maxres1']);
const primeiro = { 'h-nujuma': 'i1fvGw5m6sc/maxres1' };

const chave = (x) => x.yt || x.cm || x.src;
Object.entries(mais).forEach(([id, l]) => {
  const p = A.lugares.find((x) => x.id === id);
  if (!p) { console.log('sem hotel:', id); return; }
  const antes = (p.fotosHotel || []).length;
  const vistos = new Set();
  let fotos = (p.fotosHotel || []).concat(l).filter((x) => !tirar.has(chave(x)));
  if (primeiro[id]) { const i = fotos.findIndex((x) => chave(x) === primeiro[id]); if (i > 0) fotos.unshift(fotos.splice(i, 1)[0]); }
  p.fotosHotel = fotos.filter((x) => { const k = chave(x); if (vistos.has(k)) return false; vistos.add(k); return true; }).slice(0, 12);
  console.log(id, antes, '→', p.fotosHotel.length);
});
fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
