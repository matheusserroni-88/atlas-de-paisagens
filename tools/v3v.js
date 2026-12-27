// Atlas: lote de 16 reels de 26/12/2026.
// Lugares novos: Mo'orea, Costa Nāpali, lago Cheow Lan (Khao Sok), Diamond Beach, Cape Flattery, Gexian Village,
// Fujikawaguchiko e o hotel Dinarobin Beachcomber (Maurício, achado pela busca por imagem).
// Kelingking ganhou mais três reels (agora são cinco) e deixa de puxar fotos de Diamond Beach, que virou lugar próprio.
// Ficaram de fora: o reel de praia na Flórida (sem lugar marcado), a villa com piscina do @faizanarran (não achei onde é)
// e a lagoa transparente do @lilythackray (provavelmente Bora Bora, sem confirmação), que entra só pela música.
// Músicas (musica-v3v.json conferido no navegador, hash ad6bc12a7854):
//  - God's promise (Speed Up), Innerbloom, Pass The Dutchie, Wicked Game e Parfum d'étoiles: as versões dos reels;
//  - Don't Let Me Down: a do reel (MSiC) não tem prévia; entra a desacelerada mais próxima (Slo, Twilight & Tazzy),
//    escolhida comparando andamento e altura com o tools/feicoes-audio.js;
//  - We Don't Talk Anymore: os reels usavam uma versão em espanhol e uma paródia, nenhuma com prévia; entra a original.
// Uso: node tools/v3v.js ./data.js && node tools/v3k.js ./data.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'musica-v3v.json'), 'utf8'));
const h = crypto.createHash('sha256').update(JSON.stringify(M)).digest('hex').slice(0, 12);
if (h !== 'ad6bc12a7854') throw new Error('musica-v3v.json mudou: ' + h);
const volArq = path.join(__dirname, 'volume-faixas.json');
const VOL = JSON.parse(fs.readFileSync(volArq, 'utf8'));

const novos = [
  {
    id: 'moorea', nome: "Mo'orea", onde: 'Polinésia Francesa', clima: 'tropical', tambem: ['oceano'], tipo: 'reel',
    wiki: ['Moorea'], lat: -17.535, lng: -149.835, curto: "Mo'orea",
    nota: "A ilha do reel \"60 segundos de Mo'orea\", do @jonanthonyjames. Tem picos verdes que seguram as nuvens, uma laguna turquesa, baleias jubarte, arraias no raso e bangalôs sobre a água no pôr do sol. Fica a uns 17 km de Taiti.",
    busca: ['Moorea', 'Opunohu Bay', 'Moorea lagoon'], evitar: 'NASA|ISS0|journal|map|chart|stamp'
  },
  {
    id: 'napali', nome: 'Costa Nāpali', onde: 'Kauaʻi, Havaí, EUA', clima: 'tropical', tambem: ['oceano'], tipo: 'reel',
    wiki: ['Nā Pali Coast State Wilderness Park'], lat: 22.17, lng: -159.64, curto: 'Nāpali',
    nota: 'Os paredões verdes e pontudos do reel do @holoholocharters, vistos do barco. O texto do reel dizia que o litoral mais bonito que ele já viu não foi Big Sur nem a costa do Oregon, e sim este. Nenhuma estrada chega a esses penhascos: dá para ver de barco, de helicóptero ou pela trilha Kalalau.',
    busca: ['Na Pali Coast', 'Kalalau Valley'], evitar: 'map|chart'
  },
  {
    id: 'khao-sok', nome: 'Lago Cheow Lan', onde: 'Khao Sok, Tailândia', clima: 'oriente-natureza', tipo: 'reel',
    wiki: ['Khao Sok National Park'], lat: 8.9767, lng: 98.8044, curto: 'Khao Sok',
    nota: 'O barco cortando a água verde-esmeralda entre paredões de calcário, do reel do @virtusiojames, com a I Could Be the One instrumental de novo. O lago é uma represa no meio do parque nacional de Khao Sok, cercado de floresta tropical, e dá para dormir em bangalôs flutuantes.',
    busca: ['Cheow Lan Lake', 'Khao Sok National Park'], evitar: 'sign|Rhacophorus|frog|gecko|snake|spider|insect|butterfly|Rafflesia|moth|lizard'
  },
  {
    id: 'diamond-beach', nome: 'Diamond Beach', onde: 'Nusa Penida, Bali, Indonésia', clima: 'oceano', tipo: 'reel',
    wiki: ['Nusa Penida'], lat: -8.7753, lng: 115.6195, curto: 'Diamond Beach',
    nota: 'A praia da escada esculpida na falésia, com corda de corrimão, pináculos de pedra no mar e areia branca. Apareceu em dois reels seus, do @zhetpisbaybjj e do @kiwikiam, e o do @dian.explorer parece ser da mesma costa. Fica no leste de Nusa Penida, a mesma ilha de Kelingking, ao lado da praia de Atuh.',
    busca: ['Diamond Beach Nusa Penida', 'Atuh beach'], evitar: 'Iceland|Jökulsárlón|Diamond On The Beach|Kelingking'
  },
  {
    id: 'cape-flattery', nome: 'Cape Flattery', onde: 'Washington, EUA', clima: 'floresta', tipo: 'reel',
    wiki: ['Cape Flattery (Washington)'], lat: 48.386, lng: -124.7269, curto: 'Cape Flattery',
    nota: 'Onde a floresta encontra o oceano: uma passarela de madeira molhada atravessa a floresta escura e termina num mirante sobre o mar, com ilhotas na neblina azul. É o ponto mais a noroeste dos Estados Unidos continentais, dentro da reserva Makah. O reel do @_tyler_travel tinha só barulho de chuva.',
    busca: ['Cape Flattery', 'Tatoosh Island'], evitar: 'Cape York|Queensland|Australia|chart|map|1853'
  },
  {
    id: 'gexian', nome: 'Gexian Village', onde: 'Shangrao, Jiangxi, China', clima: 'cidade', tambem: ['conto'], tipo: 'reel',
    wiki: ['Mount Gexian'], lat: 28.08, lng: 117.69, curto: 'Gexian',
    nota: 'A vila das lanternas, com neblina subindo do lago, do reel do @faizanarran. É um resort novo, construído no estilo da China antiga ao pé do monte Gexian, uma montanha taoista. A neblina e as luzes acendem no fim da tarde, e à noite há shows de projeção e um desfile de lanternas. Quase não há foto livre de lá, então a página leva dois vídeos.',
    video: 'KfFqlzQKmh0', videoDe: 'ChinaVista, um dia na vila', review: 'qbh468waQ70', reviewDe: 'Discover Jiangxi, a noite das lanternas',
    capaYT: 'KfFqlzQKmh0/maxres3'
  },
  {
    id: 'kawaguchiko', nome: 'Fujikawaguchiko de bicicleta', onde: 'Yamanashi, Japão', clima: 'oriente-natureza', tipo: 'reel',
    wiki: ['Lake Kawaguchi'], lat: 35.4973, lng: 138.7549, curto: 'Kawaguchiko',
    nota: 'O reel "peace of mind", do @florianywhere: pedalando numa estrada vazia no outono, entre folhas vermelhas e amarelas e uma casa antiga, com o Monte Fuji inteiro no fim da rua. Fica no lado norte do Fuji, na beira do lago Kawaguchi. Hakone, que já está no Atlas, fica do outro lado da montanha.',
    busca: ['Lake Kawaguchi Fuji', 'Fujikawaguchiko autumn'], evitar: 'map|chart'
  },
  {
    id: 'dinarobin', nome: 'Dinarobin Beachcomber Golf Resort & Spa', curto: 'Dinarobin', onde: 'Le Morne, Maurício', clima: 'tropical', tipo: 'hotel',
    marca: 'Beachcomber', wiki: ['Le Morne Brabant'], lat: -20.463, lng: 57.317,
    nota: 'O hotel do reel "POV: você acorda no melhor hotel de Maurício". Tem suítes com teto de palha entre coqueiros, uma piscina atrás da outra e o morro Le Morne Brabant, patrimônio da UNESCO, logo atrás. O reel não marca o hotel; a busca pela imagem bateu com o Dinarobin em vários sites.',
    busca: ['Le Morne Brabant', 'Le Morne Mauritius'], evitar: 'map|chart',
    video: 'HE65VSSGjMs', videoDe: 'POV Mauritius, caminhada pelo hotel', review: '9i17hq-V5wY', reviewDe: 'ADonde Next, review em 4K',
    fotosHotel: [
      { cm: 'File:MAURITIUS DINAROBIN HOTEL 10 - panoramio.jpg' },
      { yt: 'smhqtbG8Xuk/maxres1', de: 'Hotels & Resorts All Around the World' },
      { yt: 'HE65VSSGjMs/maxres3', de: 'POV Mauritius' },
      { cm: 'File:Dinarobin Hotel - panoramio.jpg' },
      { yt: 'smhqtbG8Xuk/maxres2', de: 'Hotels & Resorts All Around the World' },
      { cm: 'File:MAURITIUS DINAROBIN HOTEL 5 - panoramio.jpg' },
      { cm: 'File:MAURITIUS DINAROBIN HOTEL 9 - panoramio.jpg' },
      { yt: 'smhqtbG8Xuk/maxres3', de: 'Hotels & Resorts All Around the World' },
      { cm: 'File:MAURITIUS DINAROBIN HOTEL 3 - panoramio.jpg' },
      { cm: 'File:DINAROBIN HOTEL IN MAURITIUS ISLAND 10 - panoramio.jpg' },
      { yt: 'HE65VSSGjMs/maxres1', de: 'POV Mauritius' },
      { cm: 'File:Dinarobin Hotel - panoramio (1).jpg' },
      { cm: 'File:MAURITIUS DINAROBIN HOTEL 1 - panoramio.jpg' }
    ]
  }
];
for (const p of novos) {
  if (A.lugares.some((x) => x.id === p.id)) throw new Error('já existe ' + p.id);
  A.lugares.push(p);
}

const k = A.lugares.find((p) => p.id === 'kelingking');
k.busca = ['Kelingking Beach', 'Nusa Penida cliffs'];
k.evitar = 'Iceland|Jökulsárlón|Diamond|Angels Billabong|Atuh';
k.nota = 'O penhasco em forma de T-Rex, o lugar que mais aparece nos seus reels: já são cinco. Fica numa ilha a meia hora de barco de Bali. Lá de cima, a água turquesa bate na falésia e há uma faixa de areia branca lá embaixo. Dois reels descem a trilha (longa e íngreme) até essa areia e mostram a praia por dentro, debaixo da rocha, um deles no pôr do sol.';

// músicas
const faixa = (id, m, extra) => Object.assign({ id, t: m.t, a: m.a, sp: null }, extra, { ap: m.ap });
const mar = A.listas.find((l) => l.id === 'reels-mar');
const novasMar = [
  faixa('mar-gods-promise', M.gods, { de: "reel de Mo'orea" }),
  faixa('mar-innerbloom', M.innerbloom, { de: 'reel da costa Nāpali (no reel, um pouco acelerada)' }),
  faixa('mar-dontletmedown', M.dontlet, { t: "Don't Let Me Down (Slowed + Reverb)", a: 'The Chainsmokers & Daya', de: 'reel de Kelingking na luz dourada, na versão desacelerada de Slo, Twilight & Tazzy' }),
  faixa('mar-wedonttalk', M.puth, { a: 'Charlie Puth & Selena Gomez', t: "We Don't Talk Anymore", de: 'reels de Kelingking e de Diamond Beach, que usavam uma versão em espanhol e uma paródia dela' }),
  faixa('mar-dutchie', M.dutchie, { de: 'reel de Diamond Beach' }),
  faixa('mar-wicked', M.wicked, { de: 'reel de Nusa Penida do @dian.explorer (versão instrumental da música do Chris Isaak)' }),
  faixa('mar-ichiko', M.ichiko, { t: "Parfum d'étoiles", de: 'reel da lagoa transparente na Polinésia, provavelmente Bora Bora' })
];
for (const f of novasMar) if (!mar.faixas.some((x) => x.id === f.id)) mar.faixas.push(f);
mar.nota = 'As músicas dos reels de mar que você mandou. Cada faixa diz de qual reel veio.';
VOL['mar-gods-promise'] = M.gods.db; VOL['mar-innerbloom'] = M.innerbloom.db; VOL['mar-dontletmedown'] = M.dontlet.db;
VOL['mar-wedonttalk'] = M.puth.db; VOL['mar-dutchie'] = M.dutchie.db; VOL['mar-wicked'] = M.wicked.db; VOL['mar-ichiko'] = M.ichiko.db;

const icbto = mar.faixas.find((f) => f.id === 'mar-icbto-instr');
if (!A.listas.some((l) => l.id === 'reels-natureza')) {
  A.listas.push({
    id: 'reels-natureza', rot: 'dos seus reels', titulo: 'Oriente, natureza', simples: true,
    nota: 'A instrumental de I Could Be the One é a do reel do lago Cheow Lan, em Khao Sok (e de novo a de um reel de praia na Flórida).',
    climas: ['oriente-natureza'], ancora: null,
    faixas: [{ id: 'nat-icbto-instr', t: icbto.t, a: icbto.a, sp: null, de: 'reel do lago Cheow Lan, em Khao Sok', ap: icbto.ap }]
  });
}
const on = A.climas.find((c) => c.id === 'oriente-natureza');
if (!on.listas.includes('reels-natureza')) on.listas.push('reels-natureza');
VOL['nat-icbto-instr'] = VOL['mar-icbto-instr'];

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
fs.writeFileSync(volArq, JSON.stringify(VOL));
console.log('lugares:', A.lugares.length, '| reels-mar:', mar.faixas.length, 'faixas | oriente-natureza:', on.listas.join(','));
