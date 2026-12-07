# Próxima sessão com o navegador do PC (fotos de hóspedes)

As escolhas estão em `tools/fotos-picks.json`: números = posição na folha de contato
(vídeos de `videos-hotel.json`, 3 quadros cada; depois os 20 resultados do Openverse).
Os do YouTube e os do Commons já estão no ar. Faltam os do Flickr (marcados só por número).

1. Se a aba antiga ainda existir (tab-5, origem github.io), exportar direto:
   `JSON.stringify(Object.fromEntries(Object.entries(window.__picks).map(([h, ns]) => [h, ns.map(n => window.__cand[h][n-1]).filter(c => c && c.tipo === 'ov').map(c => ({n: window.__cand[h].indexOf(c)+1, src: c.big, autor: c.autor, lic: c.lic, pagina: c.pagina, titulo: c.titulo, fonte: c.fonte}))])))`
2. Se não existir: refazer as buscas do Openverse com `tools/openverse-queries.json`
   (`https://api.openverse.org/v1/images/?q=...&page_size=20`, 3 s entre chamadas) e
   aplicar os números; conferir pelos títulos anotados na conversa (Anguilla = David Jones, Mandapa = Trey Ratcliff etc.).
3. Hotéis sem foto nenhuma ainda: sonora (xgEZ_TrQTQs), na-xamena (Ea10vZ_3YjM), canaves-epitome (-3BbH30pyTE, yFyDR6EsFQU),
   santa-marina (Efqw3D5SaKo, M_8Qv3zCh4A). Também: atlantis-royal (A8p4t_YuZkU, 2nozp02vi5M, LqqnvjXZtJc).
   Montar folha de contato com maxres1-3 + maxresdefault e buscar no Openverse.
4. Rodar `node tools/v3f.js ./data.js` depois de completar o JSON, subir a versão do data.js e publicar.
