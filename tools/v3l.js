// Atlas: reels de 13/12/2026.
// Dois climas novos (Nostalgia de 2013 e Fim de tarde de filme) e a parte "Onde eu moraria".
// - tools/musica-v3l.json: prévias do iTunes e o volume (dB) de cada uma, medidos no navegador
//   do mesmo jeito que as outras (conferido: leadwave -12,8 e mega-could-be-the-one -17,5 batem).
// - tools/lugares-v3l.json: fotos fixas, buscas e filtros de cada lugar novo, conferidos em folhas
//   de contato montadas com o mesmo filtro do app.
// Uso: node tools/v3l.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'musica-v3l.json'), 'utf8'));
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3l.json'), 'utf8'));
const volArq = path.join(__dirname, 'volume-faixas.json');
const VOL = JSON.parse(fs.readFileSync(volArq, 'utf8'));

const ALVO = -15, MIN = 0.35, MAX = 2;
const ganho = (db) => Math.round(Math.max(MIN, Math.min(MAX, Math.pow(10, (ALVO - db) / 20))) * 100) / 100;
function faixa(id, t, a, de) {
  const m = M[id];
  if (!m) throw new Error('sem prévia: ' + id);
  VOL[id] = m.db;
  return { id, t, a, sp: null, de, ap: m.ap, g: ganho(m.db) };
}

/* ---------- trilhas ---------- */
const novasListas = [
  {
    id: 'nostalgia',
    rot: 'a partir de quatro suas',
    titulo: 'I Could Be the One',
    subtitulo: 'e mais três de 2012 a 2014',
    nota: 'As quatro primeiras são as que você citou; Thinking About You é a que lembra Floripa. Depois vêm as versões que tocam nos reels: a instrumental de I Could Be the One (do surf e da villa), o remix do Kaskade de Runaway (São Francisco) e a Antent da rua de Vancouver.',
    climas: ['nostalgia'],
    ancora: null,
    ancoras: [
      faixa('nost-icbto', 'I Could Be the One', 'Avicii & Nicky Romero', 'sua'),
      faixa('nost-sweet-nothing', 'Sweet Nothing', 'Calvin Harris, Florence Welch', 'sua · reel de Big Sur'),
      faixa('nost-thinking-about-you', 'Thinking About You', 'Calvin Harris, Ayah Marar', 'sua · lembra Floripa'),
      faixa('nost-runaway', 'Runaway (U & I)', 'Galantis', 'sua')
    ],
    faixas: [
      faixa('nost-icbto-instr', 'I Could Be the One (Nicktim Instrumental Mix)', 'Avicii & Nicky Romero', 'reels do surf e da villa'),
      faixa('nost-runaway-kaskade', 'Runaway (U & I) [Kaskade Remix]', 'Galantis', 'reel de São Francisco'),
      faixa('nost-antent-reason', "i'll be your reason", 'Antent', 'reel da rua de Vancouver')
    ]
  },
  {
    id: 'nostalgia-teste',
    rot: 'o teste',
    titulo: 'Mesma época, mesmo estilo',
    simples: true,
    nota: 'Seis faixas de 2012 e 2013 no mesmo estilo das suas, que talvez você não tenha ouvido na época. Se baterem parecido, o que te pega é o estilo. Se só as suas baterem, a maior parte é memória.',
    climas: ['nostalgia'],
    ancora: null,
    faixas: [
      faixa('teste-language', 'Language', 'Porter Robinson', '2012'),
      faixa('teste-easy', 'Easy', 'Mat Zo & Porter Robinson', '2013'),
      faixa('teste-the-city', 'The City', 'Madeon', '2012'),
      faixa('teste-years', 'Years', 'Alesso, Matthew Koma', '2012'),
      faixa('teste-million-voices', 'Million Voices', 'Otto Knows', '2012'),
      faixa('teste-silhouettes', 'Silhouettes', 'Avicii', '2012')
    ]
  },
  {
    id: 'filme',
    rot: 'dos seus reels',
    titulo: 'Fim de tarde de filme',
    simples: true,
    nota: 'Turn Echo é a do reel do Albert Park e a que você vem ouvindo em vários vídeos. Marigold é a da chuva com sol na rua cheia de árvores. Shiny é a da villa do “we made it”.',
    climas: ['filme', 'morar'],
    ancora: null,
    faixas: [
      faixa('filme-turn-echo', 'Turn Echo (Slowed Version)', 'Kaikobad', 'reel do Albert Park'),
      faixa('filme-marigold', 'Marigold', 'Kevin McLellan', 'reel da chuva com sol'),
      faixa('filme-shiny', 'Shiny', 'stylaster', 'reel do “we made it”')
    ]
  }
];

/* ---------- climas ---------- */
const novosClimas = [
  {
    id: 'nostalgia',
    nome: 'Nostalgia de 2013',
    cor: '#c5c06a',
    descricao: 'Árvore verde e amarela, água no fundo, amigos no fim de tarde e um drop de 2012 tocando.',
    prints: 'a rua de Vancouver, o morro dourado de São Francisco, Big Sur e a quadra de Sausalito',
    printsRot: 'dos seus reels',
    listas: ['nostalgia', 'nostalgia-teste'],
    grupo: 'seus',
    capa: 'point-grey'
  },
  {
    id: 'filme',
    nome: 'Fim de tarde de filme',
    cor: '#e6a15c',
    descricao: 'Luz laranja entrando pela janela, skyline do outro lado da água e uma conversa sem pressa, como cena de filme americano.',
    prints: 'o reel da Turn Echo, o Spider-Man em Nova York e as suas viagens para Toronto',
    printsRot: 'de onde veio',
    listas: ['filme'],
    grupo: 'seus',
    capa: 'albert-park'
  },
  {
    id: 'morar',
    nome: 'Onde eu moraria',
    cor: '#b9a28c',
    descricao: 'Por enquanto: a casa de vidro no meio das coníferas, perto de Seattle, e o sul de Nova Jersey do David Laid. Falta a rua americana, com casas coladas, quintal, telhado inclinado e mata escura. Essa a gente acha pelas fotos.',
    prints: 'o clima Floresta escura, a região do David Laid e o Eastside de Seattle',
    printsRot: 'de onde veio',
    listas: ['filme'],
    grupo: 'morar',
    capa: 'seattle'
  }
];

/* ---------- lugares ---------- */
const base = {
  'point-grey': { nome: 'English Bay no outono', onde: 'Vancouver, Canadá', clima: 'nostalgia', tipo: 'reel', wiki: ['English Bay (Vancouver)'], lat: 49.28, lng: -123.17, curto: 'English Bay',
    nota: 'O penúltimo reel que você mandou (o da @gallendra) é uma rua descendo para essa água: pinheiro escuro, árvore amarela e montanha do outro lado. Um comentário chutou Tacoma, mas ela mora em Vancouver e grava as ruas de lá, então deve ser o lado de Point Grey.' },
  'marin': { nome: 'Morros de Marin e a Golden Gate', onde: 'Califórnia, EUA', clima: 'nostalgia', tipo: 'reel', wiki: ['Marin Headlands'], lat: 37.83, lng: -122.5, curto: 'Marin',
    nota: 'Os morros dourados do reel da Runaway, com uma árvore sozinha no alto e a Golden Gate no fundo. Um comentário no vídeo: “How 2016 felt”.' },
  'sausalito': { nome: 'Sausalito', onde: 'Califórnia, EUA', clima: 'nostalgia', tipo: 'reel', wiki: ['Sausalito, California'], lat: 37.859, lng: -122.485,
    nota: 'A quadra de basquete pendurada no morro, olhando a baía e São Francisco. Embaixo, na água, ficam as casas flutuantes.' },
  'big-sur': { nome: 'Big Sur', onde: 'Califórnia, EUA', clima: 'nostalgia', tipo: 'reel', wiki: ['Big Sur', 'McWay Falls'], lat: 36.158, lng: -121.672,
    nota: 'A cachoeira que cai direto na areia (McWay Falls) e a costa do reel da Sweet Nothing, que também passa por Point Reyes e Yosemite.' },
  'albert-park': { nome: 'Albert Park Lake', onde: 'Melbourne, Austrália', clima: 'filme', tipo: 'reel', wiki: ['Albert Park and Lake'], lat: -37.845, lng: 144.966, curto: 'Melbourne',
    nota: 'O lago do reel da Turn Echo: skyline refletido no fim de tarde, banco e galho pelado na frente. Não é nos EUA, mas tem a mesma cara de filme.' },
  'toronto': { nome: 'Toronto vista das ilhas', onde: 'Canadá', clima: 'filme', tipo: 'voce', fui: true, wiki: ['Toronto Islands'], lat: 43.62, lng: -79.38, curto: 'Toronto',
    nota: 'A Turn Echo lembra as suas viagens para Toronto. Daqui, das Toronto Islands, a cidade inteira fica do outro lado da água.' },
  'brooklyn-heights': { nome: 'Brooklyn Heights', onde: 'Nova York, EUA', clima: 'filme', tipo: 'procurar', wiki: ['Brooklyn Heights'], lat: 40.696, lng: -73.995, curto: 'Brooklyn',
    nota: 'Prédio de tijolo com escadinha na frente, árvore na calçada e o Promenade olhando Manhattan. É o apartamento de filme em Nova York.' },
  'forest-hills': { nome: 'Forest Hills Gardens', onde: 'Queens, Nova York, EUA', clima: 'filme', tipo: 'procurar', wiki: ['Forest Hills Gardens'], lat: 40.716, lng: -73.845, curto: 'Forest Hills',
    nota: 'O bairro do Peter Parker: casa de tijolo com telhado inclinado embaixo de árvore enorme. Também é candidata à sua rua americana.' },
  'south-jersey': { nome: 'Sul de Nova Jersey', onde: 'Nova Jersey, EUA', clima: 'morar', tipo: 'voce', wiki: ['Somers Point, New Jersey', 'Pine Barrens (New Jersey)'], lat: 39.33, lng: -74.6, curto: 'Sul de NJ',
    nota: 'A região do David Laid, que cresceu em Atlantic City. A água rasa que reflete o pôr do sol é o salt marsh, o pântano salgado entre o continente (Linwood, Somers Point) e as ilhas de praia (Ocean City, Margate, Brigantine). Para dentro ficam os Pine Barrens, um pinheiral enorme.' }
};
const novosLugares = Object.entries(base).map(([id, b]) => {
  const f = F[id];
  if (!f) throw new Error('sem fotos: ' + id);
  const p = Object.assign({ id }, b);
  if (f.busca) p.busca = f.busca;
  if (f.fotos) p.fotos = f.fotos;
  if (f.evitar) p.evitar = f.evitar;
  if (f.capa) p.capa = f.capa;
  return p;
});
// lugares que já existiam e entram também em "Onde eu moraria"
const TAMBEM = { seattle: 'morar', bainbridge: 'morar', mercer: 'morar', 'north-bend': 'morar', vancouver: 'morar' };

/* ---------- aplicar (pode rodar de novo sem duplicar) ---------- */
const trocar = (lista, novos) => novos.forEach((n) => { const i = lista.findIndex((x) => x.id === n.id); if (i >= 0) lista[i] = n; else lista.push(n); });
trocar(A.listas, novasListas);
trocar(A.climas, novosClimas);
trocar(A.lugares, novosLugares);
Object.entries(TAMBEM).forEach(([id, c]) => {
  const p = A.lugares.find((x) => x.id === id);
  if (!p) throw new Error('lugar não achado: ' + id);
  p.tambem = [...new Set((p.tambem || []).concat(c))];
});
// a ordem dos climas no início: os dois novos depois de Floresta escura; Onde eu moraria no fim
const ordem = A.climas.map((c) => c.id).filter((id) => !['nostalgia', 'filme', 'morar'].includes(id));
ordem.splice(ordem.indexOf('floresta') + 1, 0, 'nostalgia', 'filme');
ordem.push('morar');
A.climas.sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id));

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
fs.writeFileSync(volArq, JSON.stringify(VOL));
console.log('climas:', A.climas.length, '| lugares:', A.lugares.length, '| listas:', A.listas.length,
  '| faixas novas:', novasListas.reduce((s, l) => s + l.faixas.length + (l.ancoras || []).length, 0));
novasListas.forEach((l) => (l.ancoras || []).concat(l.faixas).forEach((f) => console.log('  ', f.id, f.g)));
