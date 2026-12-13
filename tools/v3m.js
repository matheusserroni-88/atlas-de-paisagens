// Atlas: "a Floripa de fora" e a villa do reel "You wake up in Paradise" (13/12/2026).
// - Oahu e Mallorca entram no clima Nostalgia de 2013: são ilhas com muitas praias diferentes
//   e várias culturas num lugar só, o que ele disse sentir em Floripa com Thinking About You.
//   Floripa não entra porque o atlas não tem lugar do Brasil.
// - JOALI Maldives entra no Oceano tranquilo: a busca reversa da capa do reel bateu com fotos do
//   resort em vários sites. Fotos = quadros de vídeos do YouTube (com crédito), escolhidos numa
//   folha de contato sem pessoas.
// - tools/lugares-v3m.json: buscas e filtros conferidos no navegador (hash 13ba8977cb68).
// Uso: node tools/v3m.js ./data.js
const fs = require('fs');
const path = require('path');
const arq = path.resolve(process.argv[2]);
global.window = {};
require(arq);
const A = window.ATLAS;
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'lugares-v3m.json'), 'utf8'));

const comFotos = (id, b) => {
  const f = F[id];
  if (!f) throw new Error('sem fotos: ' + id);
  const p = Object.assign({ id }, b);
  ['busca', 'fotos', 'evitar', 'capa'].forEach((k) => { if (f[k]) p[k] = f[k]; });
  return p;
};

const novos = [
  comFotos('oahu', { nome: 'Oahu', onde: 'Havaí, EUA', clima: 'nostalgia', tipo: 'procurar', wiki: ['Oahu'], lat: 21.47, lng: -157.98,
    nota: 'A Floripa de lá: numa ilha só tem água turquesa (Lanikai), cidade com prédio na areia (Waikiki), onda grande (North Shore) e montanha de filme (Kualoa). E cada canto come uma cultura: havaiana, japonesa, filipina e até portuguesa, com as malasadas que os açorianos levaram, como em Floripa.' }),
  comFotos('mallorca', { nome: 'Mallorca', onde: 'Espanha', clima: 'nostalgia', tipo: 'procurar', wiki: ['Mallorca'], lat: 39.62, lng: 2.98,
    nota: 'A outra Floripa: mais de duzentas praias e calas, uma diferente da outra, a Serra de Tramuntana caindo no mar em Sa Calobra, vilarejo de pedra em Deià e a cidade em Palma, com a catedral na beira da água.' }),
  { id: 'joali', nome: 'JOALI Maldives', curto: 'JOALI', onde: 'Atol de Raa, Maldivas', clima: 'oceano', tipo: 'hotel', marca: 'JOALI',
    wiki: ['Raa Atoll', 'Maldives'], lat: 5.58, lng: 72.98,
    nota: 'A villa sobre a água com piscina de borda infinita do reel “You wake up in Paradise”. O vídeo não marca o lugar; a busca pela imagem bateu com fotos do JOALI em vários sites.',
    busca: ['Maldives water villas', 'Raa Atoll'], evitar: 'Radisson',
    video: '0VIhza1IyE0', videoDe: 'CL Kung, tour completo',
    review: 'z7mUOmsxXGE', reviewDe: 'Adore Maldives, review em 4K',
    site: 'https://www.joali.com/',
    fotosHotel: [
      { yt: '0VIhza1IyE0/maxresdefault', de: 'CL Kung' },
      { yt: 'Faw3SAKbsqo/maxresdefault', de: 'Luxury Resort Hopper' },
      { yt: '9uMMJVJXiIk/maxresdefault', de: 'ST Travel' },
      { yt: 'ttf5jW9HqCE/maxresdefault', de: 'JOALI Maldives' },
      { yt: 'ttf5jW9HqCE/maxres1', de: 'JOALI Maldives' },
      { yt: 'ttf5jW9HqCE/maxres2', de: 'JOALI Maldives' },
      { yt: 'Faw3SAKbsqo/maxres2', de: 'Luxury Resort Hopper' },
      { yt: '0VIhza1IyE0/maxres2', de: 'CL Kung' }
    ] }
];
novos.forEach((n) => { const i = A.lugares.findIndex((x) => x.id === n.id); if (i >= 0) A.lugares[i] = n; else A.lugares.push(n); });

const nost = A.climas.find((c) => c.id === 'nostalgia');
nost.prints = 'a rua de Vancouver, o morro dourado de São Francisco, Big Sur e a quadra de Sausalito; Oahu e Mallorca são a Floripa de fora';

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('lugares:', A.lugares.length, '| nostalgia:', A.lugares.filter((p) => p.clima === 'nostalgia').map((p) => p.id).join(', '), '| oceano hotéis:', A.lugares.filter((p) => p.clima === 'oceano' && p.tipo === 'hotel').length);
