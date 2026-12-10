# Fotos dos hotéis: como estão montadas (atualizado em 07/12/2026)

Ordem para remontar: `v3f` (fotos a partir dos arquivos abaixo) → `v3g` (buscas da região) → `v3h` (lugares do Oceano) → `v3i` (hotéis do Oceano) → `v3j` (fotos extras dos hotéis que tinham poucas). Todos rodam com `node tools/<script>.js ./data.js`. Arquivos usados:

- `fotos-picks.json`: `principal` = números da folha de contato (vídeos de `videos-hotel.json`, 3 quadros cada,
  depois os resultados do Openverse); `extra` = segunda rodada (4 quadros por vídeo de `videos-hotel-extra.json`);
  `diretos` = escolhas já resolvidas (quadro do vídeo ou arquivo do Commons); `commons` = arquivos acrescentados no fim.
- `fotos-ov.json`: os resultados do Openverse escolhidos, exportados do navegador: `[tipo, url ou título, autor, licença, página]`.
  Conferido por hash contra o navegador. Flickr sem sufixo de tamanho vira `_c` (800 px); `_m` (310 px) fica de fora.
- Cópias do Commons de fotos do Flickr já escolhidas são descartadas (lista `copias` no v3f).
- Máximo de 12 fotos por hotel. A galeria estica as últimas fotos para a grade não terminar com buraco.

Situação: 47 hotéis, todos com foto (403 no total: 219 quadros de vídeo, 137 do Flickr, 47 do Commons; 86 com licença NC).

Notas:
- A API do Openverse começou a recusar (limite de uso) depois de umas 60 buscas no mesmo dia. A busca do Commons
  (`generator=search`, com `origin=*`) funciona do navegador e aceita aspas e `intitle:`.
- Instagram oficial dos hotéis: sem login só aparecem os 12 posts mais recentes, quase todos propaganda com texto e gente.
  Não serve para a galeria.
- Fotos com licença NC (não comercial) só podem ficar enquanto o site não for comercial.
