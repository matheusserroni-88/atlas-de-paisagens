// Atlas: clima "Expediente com vista" e a série "How X must feel like" em Para assistir (15/12/2026).
// - O vídeo do home office em Melbourne (@latershifts) e o de Vancouver (@alex_animate) são feitos com IA;
//   ele quer usá-los como referência de sensação, não de lugar. Os lugares do clima são reais:
//   Kamakura/Enoshima (trem na beira do mar), Del Mar (trem na falésia), Brighton e St Kilda (Melbourne,
//   as casinhas do vídeo) e a Sheikh Zayed Road, em Dubai (o reel "View from the office", de verdade).
// - Trilha: a versão ambient acelerada de I Could Be the One (a dos vídeos de IA) e Missing, no remix
//   do Todd Terry (a do escritório em Dubai). Volume medido no navegador como as outras.
// - tools/lugares-v3p.json (hash 93708bc390c0) e tools/musica-v3p.json (hash 1fa291082c9b).
// Uso: node tools/v3p.js ./data.js && node tools/v3k.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3p.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'musica-v3p.json'), 'utf8'));
const volArq = path.join(__dirname, 'volume-faixas.json');
const VOL = JSON.parse(fs.readFileSync(volArq, 'utf8'));
const trocar = (lista, n) => { const i = lista.findIndex((x) => x.id === n.id); if (i >= 0) lista[i] = n; else lista.push(n); };

/* trilha */
const faixa = (id, t, a, de) => { VOL[id] = M[id].db; return { id, t, a, sp: null, de, ap: M[id].ap }; };
trocar(A.listas, {
  id: 'expediente', rot: 'dos seus reels', titulo: 'Expediente com vista', simples: true,
  nota: 'A versão ambient acelerada de I Could Be the One é a dos vídeos de home office feitos com IA (e do de Vancouver). Missing, no remix do Todd Terry, é a do reel do escritório em Dubai.',
  climas: ['expediente'], ancora: null,
  faixas: [
    faixa('exp-inan-sped', 'i could be the one (Ambient) [sped up]', 'Inan & Pandora', 'vídeos de home office'),
    faixa('exp-missing', 'Missing (Todd Terry Club Mix)', 'Everything But the Girl & Todd Terry', 'reel “View from the office”')
  ]
});

/* clima */
trocar(A.climas, {
  id: 'expediente', nome: 'Expediente com vista', cor: '#d9c3a0',
  descricao: 'Trabalhar de casa, ou do alto de um prédio, num lugar onde a pausa do café e o fim do expediente têm vista: trem passando na beira do mar, pôr do sol e a cafeteria do lado.',
  prints: 'o vídeo do home office em Melbourne, o “View from the office” em Dubai e a série “How X must feel like”, que está em Para assistir',
  printsRot: 'de onde veio', listas: ['expediente'], grupo: 'seus', capa: 'kamakura'
});
const ordem = A.climas.map((c) => c.id).filter((id) => id !== 'expediente');
ordem.splice(ordem.indexOf('filme') + 1, 0, 'expediente');
A.climas.sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id));

/* lugares */
const lugar = (id, b) => Object.assign({ id }, b, { fotos: F[id].fotos, capa: F[id].capa });
[
  lugar('kamakura', { nome: 'Kamakura e Enoshima', onde: 'Japão', clima: 'expediente', tipo: 'procurar', wiki: ['Enoshima Electric Railway', 'Kamakura'], lat: 35.3066, lng: 139.5016, curto: 'Kamakura',
    nota: 'O trenzinho verde do Enoden passa entre as casas e colado no mar. No fim da tarde o sol desce atrás de Enoshima e, nos dias limpos de inverno, atrás do Monte Fuji. Cidade de café pequeno e surfista: dá para trabalhar de manhã e ver o pôr do sol em Shichirigahama.' }),
  lugar('del-mar', { nome: 'Del Mar', onde: 'Califórnia, EUA', clima: 'expediente', tipo: 'procurar', wiki: ['Del Mar, California'], lat: 32.96, lng: -117.27,
    nota: 'O trem passa em cima da falésia, colado no mar, na hora do pôr do sol. Cidade pequena de café e surf, entre San Diego e Los Angeles, com as falésias de Torrey Pines logo ao sul.' }),
  lugar('brighton-mel', { nome: 'Brighton e St Kilda', onde: 'Melbourne, Austrália', clima: 'expediente', tipo: 'reel', wiki: ['Brighton, Victoria', 'St Kilda, Victoria'], lat: -37.92, lng: 144.985, curto: 'Brighton',
    nota: 'As casinhas coloridas de praia do vídeo do home office, com a estação de trem pertinho da areia. Melbourne é a cidade do café: a pausa de 15 minutos na cafeteria do lado é a cara de lá. Em St Kilda, o pôr do sol tem o skyline atrás.' }),
  lugar('dubai-escritorio', { nome: 'Sheikh Zayed Road, a vista do escritório', onde: 'Dubai, Emirados Árabes', clima: 'expediente', tipo: 'reel', wiki: ['Sheikh Zayed Road', 'Dubai International Financial Centre'], lat: 25.213, lng: 55.279, curto: 'Dubai',
    nota: 'O reel “View from the office”: mesa com planilha num andar alto, a avenida lá embaixo e o Burj Khalifa no horizonte no nascer do sol. É o lado escritório do clima; o centro financeiro de Dubai (DIFC) fica nessa avenida.' })
].forEach((p) => trocar(A.lugares, p));

/* para assistir: a sensação */
const ig = (id) => 'https://www.instagram.com/reel/' + id + '/';
const grupo = {
  grupo: 'como deve ser a sensação',
  itens: [
    { onde: 'Instagram', nome: '@alex_animate', url: 'https://www.instagram.com/alex_animate/',
      texto: 'A série “How [lugar] must feel like...”: cidades recriadas com IA, no visual de jogo de PS2. Não é como o lugar é, é como deveria ser a sensação: luz de fim de tarde, gente andando devagar e a música por cima. O de Vancouver que você mandou é dele.',
      comece: [['Vancouver', ig('DgtCNPFBLWz')], ['Califórnia', ig('Dgvmz7uhufw')], ['Colorado', ig('Dgw5Wevty3Z')], ['Londres', ig('DgkBgBxuIvs')], ['Madri', ig('DgqAObeB3D3')], ['Roma', ig('DgsvK2-P5q4')], ['Malta', ig('DgqAKAFIsxT')], ['Phuket', ig('DgcdZkLP5hp')], ['Gotemburgo', ig('DguwImpuqPS')], ['Cracóvia', ig('Dgsm700BHxG')], ['um subúrbio do Leste Europeu', ig('DgdyIPZhVjJ')]] },
    { onde: 'Instagram', nome: '@byhato_', url: 'https://www.instagram.com/byhato_/',
      texto: 'A mesma ideia, “what [cidade] must feel like...”, também feita com IA. É a série que o vídeo do home office em Melbourne cita como inspiração.',
      comece: [['São Francisco', ig('DgssZtlx5kO')], ['Los Angeles', ig('Dgz0TC9oWfc')], ['Miami', ig('Dg1ADq7ITbc')], ['Porto', ig('Dg7-t6CIrNw')], ['Estocolmo', ig('Dg2XBYTIw7Q')], ['Veneza', ig('Dguqk26N3QX')]] }
  ]
};
const gi = A.assistir.findIndex((g) => g.grupo === grupo.grupo);
if (gi >= 0) A.assistir[gi] = grupo; else A.assistir.push(grupo);

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
fs.writeFileSync(volArq, JSON.stringify(VOL));
console.log('climas:', A.climas.map((c) => c.id).join(' > '));
console.log('expediente:', A.lugares.filter((p) => p.clima === 'expediente').map((p) => p.id).join(', '), '| assistir grupos:', A.assistir.length);
