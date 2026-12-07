// Atlas v3, parte 3: capas de hotel sem texto (tour + review), e o mapa do que te ganha e do que te perde.
const fs = require('fs');
const arq = process.argv[2];
global.window = {};
require(arq);
const A = window.ATLAS;
const porId = (id) => { const p = A.lugares.find((x) => x.id === id); if (!p) throw new Error('sem ' + id); return p; };
const RW = 'Ryan Walker, review com nota de 0 a 50';

/* tour = vídeo sem narração para ver o lugar; review = alguém avaliando (o Ryan, quando existe);
   capaYT = qual quadro do YouTube vira capa (sem letreiro por cima); capaFoto = a capa vem das fotos livres */
const H = {
  'h-dorado': { video: 'tdh9JIf_Yjg', videoDe: 'tour em 4K, de bicicleta pelo resort', review: 'WMmbg73rHEM', capaYT: 'tdh9JIf_Yjg/maxresdefault' },
  'h-zadun': { video: 'O_pnj4yNCE8', videoDe: 'tour em 4K', review: '8lRH0o0ubX8', capaYT: 'O_pnj4yNCE8/maxresdefault' },
  'h-niseko': { video: 'dNqDs81F22A', videoDe: 'tour pelo hotel', review: '219sLCGw5FQ', capaYT: 'dNqDs81F22A/maxresdefault' },
  'h-nekajui': { video: 'rfg7rG9AhIA', videoDe: 'vídeo do próprio hotel', review: 'gjdlIXd1P8g', capaYT: 'rfg7rG9AhIA/maxres2' },
  'h-langkawi': { video: 'DKOuTdXoDV4', videoDe: 'tour completo em 4K', review: 'u3aF5qZGq8E', capaYT: 'DKOuTdXoDV4/maxres1' },
  'h-hongkong': { video: null, review: 'M6zUmF18B6g', capaFoto: true },
  'h-phulay': { video: 'cs2XSKnXNcc', videoDe: 'tour pelo resort', review: '_EN61jKGv60', reviewDe: 'review no YouTube', capaYT: 'cs2XSKnXNcc/maxresdefault' },
  'rosewood-mayakoba': { video: 'HA2Dfq-Rttg', videoDe: 'tour pelo resort', review: 'CtnI9dVEqgg', capaYT: 'HA2Dfq-Rttg/maxresdefault' },
  'fs-anguilla': { video: 'y5qOhS193aY', videoDe: 'The Luxury Travel Expert, tour completo', review: 'GNrrcVBGV7k', capaYT: 'y5qOhS193aY/maxresdefault' },
  'oo-moonlight': { video: null, review: 'hL1LLZ2Z-as', capaFoto: true },
  aulani: { video: 'qS9Ajl3PHhQ', videoDe: 'tour a pé em 4K', review: 'rqQfglUDqqI', capaYT: 'qS9Ajl3PHhQ/maxres2' },
  'fs-yacht': { video: 'cFhSnspSfhs', videoDe: 'o Four Seasons I chegando em Split', review: '7yRwznmw3Qc', capaYT: 'cFhSnspSfhs/maxresdefault' },
  atlantis: { video: 'xg25AtmRO7A', videoDe: 'tour pelo resort inteiro', capaYT: 'xg25AtmRO7A/maxresdefault' },
  'wa-pedregal': { video: null, review: 'mdwNfkGWW9Y', capaFoto: true },
  'aman-tokyo': { video: null, review: '7gFf_X0xGuc', capaFoto: true },
  'fs-papagayo': { video: null, review: 'DrArY_Tv4k0', capaYT: 'DrArY_Tv4k0/maxresdefault' },
  'fs-lanai': { video: null, review: 'K6uhrj-kSJI', capaYT: 'K6uhrj-kSJI/maxresdefault' }
};
Object.entries(H).forEach(([id, v]) => {
  const p = porId(id);
  delete p.video; delete p.videoDe;
  if (v.video) { p.video = v.video; p.videoDe = v.videoDe; }
  if (v.review) { p.review = v.review; p.reviewDe = v.reviewDe || RW; }
  if (v.capaYT) p.capaYT = v.capaYT;
  if (v.capaFoto) p.capaFoto = true;
});

/* o mapa do que te ganha e do que te perde */
const g = (t, de, ref) => Object.assign({ t, de }, ref || {});
const R = 'sua resposta, 06/12/2026';
A.gosto = {
  atualizado: '06/12/2026',
  dimensoes: [
    { nome: 'Luz', ganha: [
      g('Luz quente acesa com o céu ainda azul atrás.', 'Luz amarela', { clima: 'amarela' }),
      g('Pôr do sol de dentro de um lugar, com a comida na mesa.', 'Jantar no pôr do sol', { clima: 'jantar' }),
      g('Céu laranja que tinge tudo, com gente em volta.', 'o hotpot em Chongqing', { lugar: 'chongqing' }),
      g('Um lugar inteiro aceso no escuro, visto de fora.', 'Furong e Fenghuang', { clima: 'cidade' }),
      g('Luz alta de dia só quando a escala é enorme: lago turquesa e montanha.', 'Parques e água de geleira', { clima: 'parques' })
    ], perde: [], lacunas: ['Céu nublado e cinza: só combina com a floresta, ou te ganha em outros lugares?'] },
    { nome: 'Paisagem', ganha: [
      g('Floresta de coníferas escura, com neblina.', 'Floresta escura', { clima: 'floresta' }),
      g('Montanha com neve e água quente fumegando.', 'o clima que eu mais acertei', { clima: 'gelo' }),
      g('Lago turquesa de geleira, em escala enorme.', 'Glacier, Lake Louise e Grand Teton', { clima: 'parques' }),
      g('Mar aberto e calmo, com pouca gente.', 'Oceano tranquilo', { clima: 'oceano' }),
      g('Cenário dourado do Mediterrâneo.', 'Luz amarela', { clima: 'amarela' }),
      g('As paisagens do Forza Horizon 3: floresta, praia e pedra.', 'o Forza que mais te marcou')
    ], perde: [g('Lugares no Brasil.', 'a revisão do atlas')],
    lacunas: ['Deserto e paisagem de outro planeta, como Wadi Rum e Uyuni?', 'Selva quente e úmida, como Ubud e a Costa Rica?'] },
    { nome: 'Praia', ganha: [
      g('Água transparente ou turquesa.', R), g('Pedra, falésia ou montanha em volta.', R), g('Areia branca e fina.', R)
    ], perde: [
      g('Praia comum, que parece uma praia qualquer da Bahia.', 'Ritz-Carlton Langkawi', { lugar: 'h-langkawi' }),
      g('Muita alga. Em Tulum, a vibe compensou.', 'Tulum', { lugar: 'tulum' })
    ], lacunas: [] },
    { nome: 'Cidade', ganha: [
      g('Metrópole à noite.', 'Tóquio', { lugar: 'toquio' }),
      g('Cidade antiga acesa contra o vale ou a mata.', 'Fenghuang', { lugar: 'fenghuang' }),
      g('Praça cheia de gente e comida.', 'Jemaa el-Fnaa', { lugar: 'jemaa' })
    ], perde: [g('Guanajuato, uma das poucas coisas que você não curtiu no Forza Horizon 5.', 'a revisão do atlas')],
    lacunas: ['Cidade antiga europeia de conto de fadas, como Mont-Saint-Michel e Colmar?', 'Karaköy à noite: tem o laranja meio cyberpunk que você imaginou?'] },
    { nome: 'Arquitetura e interior', ganha: [
      g('Modernismo, vidro e vista para o mar.', 'Ritz-Carlton Langkawi', { lugar: 'h-langkawi' }),
      g('Casa midcentury moderna emoldurando a floresta, de vidro no meio das árvores.', 'a casa do primeiro lote de fotos', { clima: 'floresta' }),
      g('A vibe dos Ritz-Carlton Reserve.', 'os Reserve'),
      g('Resort sólido, bonito por inteiro.', 'Four Seasons Papagayo', { lugar: 'fs-papagayo' })
    ], perde: [
      g('Cabana rústica.', 'a casa do primeiro lote de fotos'),
      g('Interior clássico demais, escuro e pesado, que não conversa com a vista.', 'Ritz-Carlton Hong Kong e ' + R, { lugar: 'h-hongkong' })
    ], lacunas: ['Que interior te ganha: japonês minimalista, tropical moderno com pedra e madeira, escandinavo, midcentury?'] },
    { nome: 'Vista', ganha: [
      g('Vista alta, de cima da cidade.', 'Ritz-Carlton Hong Kong', { lugar: 'h-hongkong' }),
      g('Mar visto de dentro do quarto.', 'Ritz-Carlton Langkawi', { lugar: 'h-langkawi' }),
      g('Vista e interior bons juntos: você não troca um pelo outro.', R)
    ], perde: [g('Lugar que é mais bonito no drone do que estando lá.', 'Four Seasons Papagayo', { lugar: 'fs-papagayo' })], lacunas: [] },
    { nome: 'Energia do hotel', ganha: [
      g('Depende da viagem: calmo e exclusivo como os Reserve, ou cheio de coisa para fazer como o Atlantis, que você curtiu bastante.', R, { lugar: 'atlantis' }),
      g('Resort com vários restaurantes, buggy e suíte no meio da natureza.', 'o resort de Punta Cana', { lugar: 'punta-cana' }),
      g('Cabaninha de frente para o mar, com o restaurante entre as mesas e a praia.', 'Tulum', { lugar: 'tulum' })
    ], perde: [], lacunas: ['O que é a “estética mais americana” do Atlantis, que o separa dos resorts de Punta Cana?', 'Festa e agito, tipo beach club com DJ: ganha ou perde?', 'Quarto: villa com piscina privada, quarto alto com vista ou bangalô sobre a água?'] },
    { nome: 'Comida', ganha: [
      g('Jantar à beira-mar no pôr do sol, como o sushi do Nana Princess.', 'o seu print', { lugar: 'hersonissos' }),
      g('O Da Adolfo, em Positano.', 'a revisão do atlas', { lugar: 'positano' }),
      g('Hotpot com o céu laranja.', 'Chongqing', { lugar: 'chongqing' }),
      g('Comida americana.', 'você'),
      g('Coreano e japonês contemporâneo: frito, agridoce e levemente picante.', 'você')
    ], perde: [], lacunas: ['Menu degustação ou lugar casual com vista?', 'Comida de rua e feira, como Jemaa el-Fnaa e Forodhani?'] },
    { nome: 'Música', ganha: [
      g('Sem vocal, quase sempre.', 'você'),
      g('Ambient como o Øneheart, lofi, house e tech house (PAWSA, Franky Rizardo) e synthwave.', 'você'),
      g('Deep In Paris, a exceção com vocal.', 'você'),
      g('Fleet Foxes, Bon Iver, Grouper, Hiroshi Yoshimura e Khruangbin.', 'você')
    ], perde: [g('Vocal na maioria das faixas.', 'você')], lacunas: [] }
  ]
};

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
const n = A.gosto.dimensoes.reduce((s, d) => [s[0] + d.ganha.length, s[1] + d.perde.length, s[2] + d.lacunas.length], [0, 0, 0]);
console.log('ganha', n[0], '| perde', n[1], '| lacunas', n[2], '| hotéis com capa escolhida', A.lugares.filter((p) => p.capaYT || p.capaFoto).length);
