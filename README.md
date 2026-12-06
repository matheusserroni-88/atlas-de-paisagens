# Atlas de Paisagens

Site pessoal com oito climas de paisagem, as músicas de cada um e os lugares onde eles existem de verdade.

## O que o site faz

- **Climas**: cada um com carrossel de fotos dos lugares, os prints que deram origem a ele e a trilha.
- **Trilhas**: seis listas, cada uma partindo de uma faixa minha. Cada faixa carrega no player do Spotify, e dá para votar com coração ou xis e filtrar.
- **Playlists para tocar direto**: playlists do Spotify que tocam inteiras no player.
- **Hotéis**: os Ritz-Carlton Reserve abertos e os Ritz-Carlton que combinam com cada clima.
- **Paisagens do Forza**: os lugares reais por trás dos mapas do Forza Horizon 1 ao 6.
- **Mapa**: todos os lugares, na cor do clima de cada um. Losango é hotel, borda branca é Forza.
- **Modo cena**: fotos do clima em tela cheia, trocando devagar, com a trilha tocando e a tela sem apagar.
- **Lugares**: ficha com fotos, link do Google Maps e marcação de "quero ir" ou "já fui".
- **Para assistir**: canais e séries de hotel e paisagem sem apresentador.
- **Veredito**: resumo dos votos para copiar e backup em arquivo para levar a outro aparelho.

## Como editar

Todo o conteúdo fica em `data.js`. Não há etapa de build: editou, publicou.

- `climas`: nome, cor, descrição, os prints de origem e as listas que tocam nele.
- `lugares`: `wiki` é uma lista de títulos de artigos da Wikipedia em inglês, do mais específico ao mais geral. O site tenta um por um até achar fotos. `tipo` pode ser `print`, `procurar` ou `aposta`, e `agora: true` põe o lugar em "Dá para ver este ano".
- `listas[].faixas`: `t` é o título, `a` o artista e `sp` o ID da faixa no Spotify (o trecho depois de `/track/` no link da faixa). Sem `sp`, o botão abre a busca do Spotify.
- `playlists`: o ID de uma playlist do Spotify para cada lista. Com ele, "Tocar a lista" carrega a playlist inteira.

Votos, marcações e o cache das fotos ficam no navegador (localStorage) e não saem dele.

## Publicação

GitHub Pages, branch `main`, pasta raiz. O arquivo `.nojekyll` evita o processamento do Jekyll.

## Créditos

- Fotos: Wikimedia Commons, carregadas pela API da Wikipedia, com autor e licença em cada foto.
- Mapa: Leaflet, com mapa base do OpenStreetMap escurecido por CSS.
- Player: Spotify Embed.
- Trilhas montadas com as listas de faixas e artistas similares do Last.fm, Shazam, Chosic, Musicstax e Tunebat e com uma playlist do YouTube Music, consultadas em dezembro de 2026.
