// Atlas v3, parte 2: vídeos dos hotéis, vereditos do Matheus (06/12/2026), Ryan Walker e o "seu gosto".
const fs = require('fs');
const arq = process.argv[2];
global.window = {};
require(arq);
const A = window.ATLAS;
const porId = (id) => A.lugares.find((p) => p.id === id);
const RW = 'Ryan Walker, review com nota de 0 a 50';

/* vídeos: os do Ryan Walker primeiro; os outros são tours de outros canais */
const VIDEOS = {
  'h-zadun': ['8lRH0o0ubX8', RW], 'h-niseko': ['219sLCGw5FQ', RW], 'h-langkawi': ['u3aF5qZGq8E', RW], 'h-nekajui': ['gjdlIXd1P8g', RW], 'h-dorado': ['WMmbg73rHEM', RW],
  'h-phulay': ['_EN61jKGv60', 'review no YouTube'], 'h-mandapa': ['TBISNcZIlL0', 'tour no YouTube'], 'h-nujuma': ['TPVKKFub03A', 'tour em 4K no YouTube'],
  'h-maldivas': ['Bf7WOfZ4l5A', 'tour completo no YouTube'], 'soneva-jani': ['P2eKSeWyfvE', 'The Luxury Travel Expert, tour em 4K'], atlantis: ['wfWUwUhpd1c', 'tour a pé em 4K no YouTube']
};
Object.entries(VIDEOS).forEach(([id, [v, de]]) => { const p = porId(id); if (!p) throw new Error('sem ' + id); p.video = v; p.videoDe = de; });

/* o que você achou dos vídeos que viu */
Object.assign(porId('h-langkawi'), {
  veredito: { sim: 'A estética do hotel: modernismo, vidro, as vistas para o mar.', nao: 'A praia. Parece uma praia qualquer da Bahia.', de: 'vídeo do Ryan Walker, 06/12/2026' }
});

/* hotéis novos: os que você viu e os do mesmo naipe que têm review do Ryan Walker */
const H = (id, nome, curto, onde, clima, marca, lat, lng, video, extra) => Object.assign({ id, nome, curto, onde, clima, tipo: 'hotel', marca, wiki: [], lat, lng, nota: null, video, videoDe: RW }, extra || {});
A.lugares.push(
  H('fs-papagayo', 'Four Seasons Resort Costa Rica at Peninsula Papagayo', 'Four Seasons Papagayo', 'Guanacaste, Costa Rica', 'tropical', 'Four Seasons', 10.6346, -85.6789, 'DrArY_Tv4k0', {
    busca: ['Four Seasons Peninsula Papagayo', 'Peninsula Papagayo'], nota: 'Na mesma península do Nekajui.',
    veredito: { sim: 'Muito sólido e muito bonito.', nao: 'Visto de cima é mais bonito do que estar lá de verdade.', de: 'vídeo do Ryan Walker, 06/12/2026' } }),
  H('h-hongkong', 'The Ritz-Carlton, Hong Kong', 'Ritz-Carlton Hong Kong', 'Hong Kong', 'cidade', 'Ritz-Carlton', 22.3033, 114.1602, 'M6zUmF18B6g', {
    busca: ['International Commerce Centre Hong Kong night', 'Victoria Harbour night'], nota: 'O hotel mais alto do mundo, do 102º ao 118º andar.',
    veredito: { sim: 'A vista. É um plus.', nao: 'A estética de dentro. Você achou horrível.', de: 'vídeo do Ryan Walker, 06/12/2026' } }),
  H('rosewood-mayakoba', 'Rosewood Mayakoba', 'Rosewood Mayakoba', 'Riviera Maya, México', 'tropical', 'Rosewood', 20.683, -87.027, 'CtnI9dVEqgg', {
    sugerido: true, busca: ['Mayakoba', 'Riviera Maya beach'], nota: 'Suítes em volta de lagoas e canais, entre Playa del Carmen e Tulum, onde você já foi.' }),
  H('fs-anguilla', 'Four Seasons Resort and Residences Anguilla', 'Four Seasons Anguilla', 'Anguilla, Caribe', 'tropical', 'Four Seasons', 18.166, -63.167, 'GNrrcVBGV7k', {
    sugerido: true, busca: ['Four Seasons Anguilla', 'Meads Bay Anguilla'], nota: 'Arquitetura moderna e branca, de frente para um mar azul-claro.' }),
  H('fs-lanai', "Four Seasons Resort Lana'i", "Four Seasons Lana'i", "Lana'i, Havaí", 'tropical', 'Four Seasons', 20.7445, -156.8878, 'K6uhrj-kSJI', {
    sugerido: true, busca: ['Hulopoe Bay', "Manele Bay Lana'i"], nota: 'O hotel favorito do Ryan Walker nos Estados Unidos.' }),
  H('wa-pedregal', 'Waldorf Astoria Los Cabos Pedregal', 'Waldorf Pedregal', 'Cabo San Lucas, México', 'oceano', 'Waldorf Astoria', 22.873, -109.923, 'mdwNfkGWW9Y', {
    sugerido: true, busca: ['Pedregal Cabo San Lucas', 'Cabo San Lucas Pacific'], nota: 'Escondido atrás de um túnel na rocha, com cada quarto virado para o Pacífico.' }),
  H('oo-moonlight', 'One&Only Moonlight Basin', 'One&Only Moonlight Basin', 'Big Sky, Montana, EUA', 'gelo', 'One&Only', 45.286, -111.43, 'hL1LLZ2Z-as', {
    sugerido: true, busca: ['Lone Peak Big Sky winter', 'Big Sky Montana'], nota: 'Hotel alpino de madeira e vidro, na neve, de frente para o Lone Peak.' }),
  H('aman-tokyo', 'Aman Tokyo', 'Aman Tokyo', 'Tóquio, Japão', 'cidade', 'Aman', 35.687, 139.765, '7gFf_X0xGuc', {
    sugerido: true, busca: ['Otemachi night', 'Tokyo Imperial Palace night'], nota: 'Lobby de pé-direito altíssimo, com a cidade acesa em volta, no alto de um prédio em Otemachi.' }),
  H('aulani', 'Aulani, a Disney Resort', 'Aulani', "O'ahu, Havaí", 'americano', 'Disney', 21.34, -158.122, 'rqQfglUDqqI', {
    sugerido: true, busca: ['Aulani', 'Ko Olina'], nota: 'Resort à americana no Havaí, com rio lento e piscinas, no estilo do Atlantis.' }),
  H('fs-yacht', 'Four Seasons Yachts, o Four Seasons I', 'Four Seasons I', 'Caribe e Mediterrâneo', 'oceano', 'Four Seasons Yachts', 0, 0, '7yRwznmw3Qc', {
    barco: true, busca: ['superyacht Mediterranean', 'yacht Caribbean sea'], nota: 'A marca de barcos que aparece toda hora na sua propaganda. O Ryan Walker fez um review bem honesto da primeira viagem.' }),
  H('rc-yacht', 'The Ritz-Carlton Yacht Collection', 'Ritz-Carlton Yacht Collection', 'Caribe, Mediterrâneo e norte da Europa', 'oceano', 'Ritz-Carlton', 0, 0, null, {
    barco: true, videoDe: null, site: 'https://www.ritzcarltonyachtcollection.com/', busca: ['Evrima yacht', 'superyacht Mediterranean'], nota: 'Três iates da Ritz-Carlton: Evrima, Ilma e Luminara.' })
);
A.lugares.forEach((p) => { if (!p.video) { delete p.video; delete p.videoDe; } });

/* o que você procura, com as suas palavras */
A.gosto = {
  sim: [
    { t: 'Arquitetura moderna, com vidro e vista para o mar.', de: 'Ritz-Carlton Langkawi', lugar: 'h-langkawi' },
    { t: 'Vista alta, de cima da cidade.', de: 'Ritz-Carlton Hong Kong', lugar: 'h-hongkong' },
    { t: 'Resort sólido, bonito por inteiro.', de: 'Four Seasons Papagayo', lugar: 'fs-papagayo' },
    { t: 'Casa midcentury moderna no meio das coníferas, não cabana rústica.', de: 'a casa do primeiro lote de fotos', clima: 'floresta' },
    { t: 'Estar dentro de um lugar, com o pôr do sol e a comida.', de: 'o Jantar no pôr do sol', clima: 'jantar' },
    { t: 'Um lugar inteiro aceso, visto de fora, à noite.', de: 'Furong e Fenghuang', clima: 'cidade' },
    { t: 'Montanha, neve e água quente fumegando.', de: 'o clima que eu mais acertei', clima: 'gelo' }
  ],
  nao: [
    { t: 'Interior que não combina com a vista. A estética de dentro do Ritz-Carlton Hong Kong, você achou horrível.', de: 'Ritz-Carlton Hong Kong', lugar: 'h-hongkong' },
    { t: 'Praia comum, que parece uma praia qualquer da Bahia.', de: 'Ritz-Carlton Langkawi', lugar: 'h-langkawi' },
    { t: 'Lugares no Brasil.', de: 'a revisão do atlas' },
    { t: 'Guanajuato. Uma das poucas coisas que você não curtiu no Forza Horizon 5.', de: 'a revisão do atlas' }
  ]
};

/* Ryan Walker no Assistir */
const hoteisLuxo = A.assistir.find((g) => /hotéis de luxo/.test(g.grupo));
const yt = (id) => 'https://www.youtube.com/watch?v=' + id;
hoteisLuxo.itens.unshift({ onde: 'YouTube', nome: 'Ryan Walker', url: 'https://www.youtube.com/@ryanwalkerT5', texto: 'Reviews longos e honestos de hotel de luxo, com nota de 0 a 50 em quarto, ambiente, comida, serviço e “it-factor”. Ele narra, então foge da regra do sem apresentador, mas é o melhor canal para decidir onde ficar.', comece: [['Ritz-Carlton Langkawi', yt('u3aF5qZGq8E')], ['Zadún', yt('8lRH0o0ubX8')], ['Higashiyama Niseko', yt('219sLCGw5FQ')], ['Four Seasons I', yt('7yRwznmw3Qc')]] });

fs.writeFileSync(arq, '/* Dados do Atlas de Paisagens. Para acrescentar um lugar, um hotel ou uma faixa, edite este arquivo. */\nwindow.ATLAS = ' + JSON.stringify(A, null, 1) + ';\n');
console.log('lugares:', A.lugares.length, '| hotéis:', A.lugares.filter((p) => p.tipo === 'hotel').length, '| com vídeo:', A.lugares.filter((p) => p.video).length);
