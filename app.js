/* Atlas de Paisagens, versão em abas. Todo o conteúdo vem de data.js.
   Cada aba tem o seu endereço (#/clima/gelo, #/lugar/hallstatt...). Trocar de aba não recarrega
   a página, então o player do Spotify continua tocando. */
(() => {
  'use strict';
  const A = window.ATLAS;
  if (!A) return;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (const k of kids.flat(Infinity)) {
      if (k === null || k === undefined || k === false) continue;
      el.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return el;
  }

  const SVG = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M8 5.4v13.2L18.6 12z" fill="currentColor"/></svg>',
    coracao: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    xis: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 5h5v5M19 5l-8.5 8.5M17 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ant: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prox: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',
    video: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M8 5.4v13.2L18.6 12z" fill="currentColor"/></svg>',
    som: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    mudo: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };
  const ic = (n) => { const t = document.createElement('template'); t.innerHTML = SVG[n]; return t.content.firstElementChild; };

  /* ---------- o que fica salvo neste aparelho ---------- */
  const ls = {
    ler(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* armazenamento cheio ou bloqueado */ } }
  };
  const K = { votos: 'atlas.votos.v1', lugares: 'atlas.lugares.v1', fotos: 'atlas.fotos.v4', fora: 'atlas.fotosfora.v1', capas: 'atlas.capas.v1', som: 'atlas.som.v1' };
  let votos = ls.ler(K.votos, {}) || {};
  let marcados = ls.ler(K.lugares, {}) || {};
  let foraUser = ls.ler(K.fora, {}) || {};
  let capasUser = ls.ler(K.capas, {}) || {};

  const climaPor = {}, listaPor = {}, lugarPor = {};
  A.climas.forEach((c) => { climaPor[c.id] = c; });
  A.listas.forEach((l) => { listaPor[l.id] = l; });
  A.lugares.forEach((p) => { lugarPor[p.id] = p; });
  const lugaresDo = (id) => A.lugares.filter((p) => p.clima === id || (p.tambem || []).includes(id));
  const playlists = A.playlists || {};
  const ancorasDe = (l) => l.ancoras || (l.ancora ? [l.ancora] : []);
  const nomeForza = (id) => { const g = (A.forza || []).find((x) => x.id === id); return g ? g.nome : id; };
  const nomePlaylist = (id) => { const pl = (A.explorar || []).find((x) => x.id === id); return pl ? pl.nome : 'playlist'; };
  // status do lugar: o que você marcou neste aparelho vale mais que o "já fui" que veio no atlas
  const status = (p) => { const s = marcados[p.id]; if (s === 'quero' || s === 'fui') return s; if (s === 'nada') return ''; return p.fui ? 'fui' : ''; };

  /* ---------- player: as prévias de 30 s tocam aqui mesmo; playlists inteiras e faixa completa pelo Spotify ---------- */
  const P = {
    el: $('#player'), frame: $('#player-frame'), rot: $('#player-rot'), titulo: $('#player-titulo'),
    sp: $('#sp-bloco'), baixo: $('#pv-baixo'), botoes: $('#pv-botoes'), capa: $('#pv-capa'),
    play: $('#pv-play'), ant: $('#pv-ant'), prox: $('#pv-prox'), barra: $('#pv-barra'), feito: $('#pv-feito'),
    tempo: $('#pv-tempo'), link: $('#pv-sp'), audio: $('#pv-audio'),
    vol: $('#pv-vol'), mudo: $('#pv-mudo'), nivel: $('#pv-nivel')
  };
  function ajustarPlayer() {
    document.documentElement.style.setProperty('--player-h', P.el.hidden ? '0px' : P.el.offsetHeight + 'px');
  }
  P.capa.addEventListener('error', () => { P.capa.hidden = true; });
  const buscaSp = (q) => 'https://open.spotify.com/search/' + encodeURIComponent(q);
  const urlFaixa = (f) => (f.sp ? 'https://open.spotify.com/track/' + f.sp : buscaSp(f.a.replace(/,/g, '') + ' ' + f.t));
  const ITUNES = 'https://audio-ssl.itunes.apple.com/itunes-assets/';
  const MZ = 'https://is1-ssl.mzstatic.com/image/thumb/';
  // 20 ms de silêncio: um toque destrava o áudio do celular antes de uma prévia que ainda precisa ser buscada
  const SILENCIO = 'data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
  const temPrevia = (f) => Boolean(f && (f.ap || f.dz));
  const capaFaixa = (f, px) => (f.ap ? MZ + f.ap[1] + '/' + px + 'x' + px + 'bb.jpg' : f.dzArt ? f.dzArt.replace(/\/\d+x\d+-/, '/' + px + 'x' + px + '-') : '');
  function jsonp(url, ms = 9000) {
    return new Promise((ok, falha) => {
      const cb = '__atlas' + Math.random().toString(36).slice(2);
      const s = document.createElement('script');
      const fim = () => { clearTimeout(t); delete window[cb]; s.remove(); };
      const t = setTimeout(() => { fim(); falha(new Error('tempo')); }, ms);
      window[cb] = (d) => { fim(); ok(d); };
      s.onerror = () => { fim(); falha(new Error('rede')); };
      s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb;
      document.head.append(s);
    });
  }
  const renovadas = {};
  const doDeezer = {}; // o endereço da prévia do Deezer vale por alguns minutos
  async function fonteFaixa(f, renovar) {
    if (f.ap && !renovar) return renovadas[f.id] || ITUNES + f.ap[0];
    if (f.ap) {
      const d = await jsonp('https://itunes.apple.com/lookup?id=' + f.ap[2]);
      const x = d && d.results && d.results[0];
      if (!x || !x.previewUrl) throw new Error('sem prévia');
      renovadas[f.id] = x.previewUrl;
      return x.previewUrl;
    }
    if (f.dz) {
      const r = doDeezer[f.id];
      if (r && !renovar && Date.now() - r.t < 8 * 60 * 1000) return r.src;
      const d = await jsonp('https://api.deezer.com/track/' + f.dz + '?output=jsonp');
      if (!d || !d.preview) throw new Error('sem prévia');
      doDeezer[f.id] = { src: d.preview, t: Date.now() };
      return d.preview;
    }
    throw new Error('sem prévia');
  }

  /* volume: começa mais baixo, fica salvo neste aparelho, e cada prévia entra e sai em fade
     (sem o corte seco a cada 30 s). No iPhone e no iPad o site não consegue mexer no volume,
     só os botões do aparelho, então lá o controle não aparece e o fade não acontece. */
  const volumeMuda = (() => { try { const a = document.createElement('audio'); a.volume = 0.5; return Math.abs(a.volume - 0.5) < 0.01; } catch (e) { return false; } })();
  const somSalvo = ls.ler(K.som, null) || {};
  const S = { nivel: typeof somSalvo.nivel === 'number' ? Math.max(0, Math.min(1, somSalvo.nivel)) : 0.7, mudo: Boolean(somSalvo.mudo) };
  const ENTRA = 1.5, SAI = 3; // segundos de fade
  function envelope() {
    if (document.hidden) return 1; // com a aba escondida o relógio atrasa: melhor tocar cheio do que travar no fade
    const a = P.audio, d = a.duration, t = a.currentTime || 0;
    const ini = Math.min(1, t / ENTRA);
    const fim = isFinite(d) && d > SAI * 2 ? (d - t) / SAI : 1;
    return Math.max(0, Math.min(1, ini, fim));
  }
  function aplicarVolume() {
    if (!volumeMuda) return;
    // g: ajuste medido de cada prévia, para uma faixa não soar bem mais alta que a outra
    const f = Q.fila[Q.i];
    const g = f && typeof f.g === 'number' ? f.g : 1;
    // curva quadrática: o meio do controle soa como meio volume
    P.audio.volume = S.mudo ? 0 : Math.max(0, Math.min(1, S.nivel * S.nivel * g * envelope()));
  }
  function pintarVolume() {
    const calado = S.mudo || S.nivel === 0;
    P.mudo.replaceChildren(ic(calado ? 'mudo' : 'som'));
    P.mudo.setAttribute('aria-label', calado ? 'Voltar o som' : 'Tirar o som');
    P.nivel.value = String(Math.round(S.nivel * 100));
    P.nivel.style.setProperty('--nivel', Math.round(S.nivel * 100) + '%');
  }
  const guardarSom = () => ls.gravar(K.som, { nivel: S.nivel, mudo: S.mudo });
  let relogioFade = null;
  function vigiarFade() {
    clearInterval(relogioFade);
    relogioFade = null;
    if (volumeMuda && !P.audio.paused) relogioFade = setInterval(aplicarVolume, 50);
  }
  if (volumeMuda) {
    P.vol.hidden = false;
    pintarVolume();
    P.nivel.addEventListener('input', () => { S.nivel = Number(P.nivel.value) / 100; S.mudo = false; pintarVolume(); aplicarVolume(); });
    P.nivel.addEventListener('change', guardarSom);
    P.mudo.addEventListener('click', () => {
      if (S.nivel === 0) { S.nivel = 0.5; S.mudo = false; } else S.mudo = !S.mudo;
      pintarVolume(); aplicarVolume(); guardarSom();
    });
  }

  // a próxima faixa já vai sendo baixada enquanto esta toca, para a troca não engasgar
  const aquecedor = new Audio();
  aquecedor.preload = 'auto';
  aquecedor.muted = true;
  let aquecida = '';
  async function aquecerProxima() {
    if (Q.fila.length < 2) return;
    const f = Q.fila[(Q.i + 1) % Q.fila.length];
    if (!f || aquecida === f.id || Q.ruins.has(f.id)) return;
    aquecida = f.id;
    try {
      const src = await fonteFaixa(f, false);
      if (aquecida === f.id) { aquecedor.src = src; aquecedor.load(); }
    } catch (e) { /* a próxima se resolve na hora de tocar */ }
  }
  function esfriar() {
    aquecida = '';
    aquecedor.removeAttribute('src');
    try { aquecedor.load(); } catch (e) { /* nada a soltar */ }
  }

  const Q = { fila: [], i: -1, rotulo: '', vez: 0, renovou: false, liberado: false, ruins: new Set() };
  const atual = () => (P.sp.hidden ? Q.fila[Q.i] : null);
  const mmss = (s) => (isFinite(s) && s > 0 ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00');
  function modo(m) {
    const pv = m === 'pv';
    P.sp.hidden = pv;
    P.baixo.hidden = !pv;
    P.botoes.hidden = !pv;
    P.capa.hidden = !pv || !P.capa.getAttribute('src');
    P.el.hidden = false;
    ajustarPlayer();
  }
  function marcarTocando() {
    const f = atual();
    const pausado = P.audio.paused;
    $$('[data-faixa]').forEach((el) => {
      const sim = Boolean(f) && el.dataset.faixa === f.id;
      el.classList.toggle('tocando', sim);
      el.classList.toggle('pausado', sim && pausado);
    });
  }
  function pintarPlay() {
    const pausado = P.audio.paused;
    P.play.replaceChildren(ic(pausado ? 'play' : 'pausa'));
    P.play.setAttribute('aria-label', pausado ? 'Tocar' : 'Pausar');
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = pausado ? 'paused' : 'playing';
    marcarTocando();
  }
  function avisarCena(f) {
    const el = $('#cena-trilha');
    if (el && !C.el.hidden) el.textContent = 'tocando ' + f.t + ' · ' + f.a;
  }
  function sessao(f) {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    const art = capaFaixa(f, 512);
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: f.t, artist: f.a, album: Q.rotulo, artwork: art ? [{ src: art, sizes: '512x512', type: 'image/jpeg' }] : [] });
    } catch (e) { /* navegador sem suporte completo */ }
  }
  function pararPrevia() {
    Q.vez++;
    P.audio.pause();
    marcarTocando();
  }
  async function tocarIndice(i, gesto) {
    const n = Q.fila.length;
    if (!n) return;
    Q.i = ((i % n) + n) % n;
    const f = Q.fila[Q.i];
    const vez = ++Q.vez;
    P.frame.src = 'about:blank';
    P.titulo.textContent = f.t + ' · ' + f.a;
    P.rot.textContent = Q.rotulo + (n > 1 ? ' · ' + (Q.i + 1) + ' de ' + n : '');
    const art = capaFaixa(f, 160);
    if (art) P.capa.src = art; else P.capa.removeAttribute('src');
    P.link.href = urlFaixa(f);
    P.feito.style.width = '0%';
    P.tempo.textContent = '0:30';
    modo('pv');
    sessao(f);
    avisarCena(f);
    const pronta = f.ap && true;
    if (gesto && !pronta && !Q.liberado) { P.audio.src = SILENCIO; P.audio.play().catch(() => {}); }
    P.el.classList.add('carregando');
    let src;
    try { src = await fonteFaixa(f, false); } catch (e) { if (vez === Q.vez) pularRuim(f); return; }
    if (vez !== Q.vez) return;
    Q.renovou = false;
    if (volumeMuda) P.audio.volume = 0; // a faixa nova entra em fade, sem estouro
    P.audio.src = src;
    P.audio.play().then(() => { Q.liberado = true; }).catch((e) => { if (e && e.name === 'NotAllowedError') { P.el.classList.remove('carregando'); pintarPlay(); } });
    marcarTocando();
  }
  function pularRuim(f) {
    Q.ruins.add(f.id);
    if (Q.fila.every((x) => Q.ruins.has(x.id))) { P.el.classList.remove('carregando'); P.titulo.textContent = 'As prévias não carregaram agora. Tente de novo daqui a pouco.'; pintarPlay(); return; }
    tocarIndice(Q.i + 1);
  }
  P.audio.addEventListener('error', async () => {
    const src = P.audio.getAttribute('src') || '';
    const f = Q.fila[Q.i];
    if (!f || !src || src.startsWith('data:')) return;
    const vez = Q.vez;
    if ((f.ap || f.dz) && !Q.renovou) {
      Q.renovou = true;
      try {
        const novo = await fonteFaixa(f, true);
        if (vez !== Q.vez) return;
        P.audio.src = novo;
        P.audio.play().catch(() => {});
        return;
      } catch (e) { if (vez !== Q.vez) return; }
    }
    pularRuim(f);
  });
  P.audio.addEventListener('ended', () => { if (!(P.audio.getAttribute('src') || '').startsWith('data:')) tocarIndice(Q.i + 1); });
  P.audio.addEventListener('play', () => { pintarPlay(); aplicarVolume(); vigiarFade(); });
  P.audio.addEventListener('pause', () => { pintarPlay(); vigiarFade(); });
  // carregando: o botão pulsa enquanto a prévia baixa, em vez de parecer travado
  P.audio.addEventListener('waiting', () => P.el.classList.add('carregando'));
  ['playing', 'pause', 'ended', 'emptied', 'error'].forEach((ev) => P.audio.addEventListener(ev, () => P.el.classList.remove('carregando')));
  P.audio.addEventListener('seeked', aplicarVolume);
  document.addEventListener('visibilitychange', aplicarVolume);
  P.audio.addEventListener('timeupdate', () => {
    const d = P.audio.duration;
    aplicarVolume();
    if (P.audio.currentTime > 6) aquecerProxima();
    if (!isFinite(d) || d <= 0) return;
    P.feito.style.width = (100 * P.audio.currentTime / d).toFixed(1) + '%';
    P.tempo.textContent = mmss(d - P.audio.currentTime);
    P.barra.setAttribute('aria-valuenow', String(Math.round(P.audio.currentTime)));
    P.barra.setAttribute('aria-valuemax', String(Math.round(d)));
  });
  const pular = (d) => { if (Q.fila.length) tocarIndice(Q.i + d, true); };
  P.play.addEventListener('click', () => {
    if (!Q.fila.length) return;
    if (P.audio.paused) {
      if ((P.audio.getAttribute('src') || '').startsWith('data:') || !P.audio.getAttribute('src')) tocarIndice(Q.i, true);
      else P.audio.play().catch(() => {});
    } else P.audio.pause();
  });
  P.ant.addEventListener('click', () => { if (P.audio.currentTime > 4) P.audio.currentTime = 0; else pular(-1); });
  P.prox.addEventListener('click', () => pular(1));
  P.barra.addEventListener('click', (e) => {
    const d = P.audio.duration;
    if (!isFinite(d) || d <= 0) return;
    const r = P.barra.getBoundingClientRect();
    P.audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * d;
  });
  P.barra.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') P.audio.currentTime = Math.min(P.audio.duration || 0, P.audio.currentTime + 5);
    else if (e.key === 'ArrowLeft') P.audio.currentTime = Math.max(0, P.audio.currentTime - 5);
  });
  if ('mediaSession' in navigator) {
    const acao = (a, fn) => { try { navigator.mediaSession.setActionHandler(a, fn); } catch (e) { /* ação não suportada */ } };
    acao('play', () => P.audio.play().catch(() => {}));
    acao('pause', () => P.audio.pause());
    acao('previoustrack', () => pular(-1));
    acao('nexttrack', () => pular(1));
  }

  // playlists inteiras (e faixa sem prévia) continuam no player do Spotify
  function carregar(tipo, id, rotulo, titulo) {
    pararPrevia();
    P.audio.removeAttribute('src');
    P.frame.src = 'https://open.spotify.com/embed/' + tipo + '/' + encodeURIComponent(id) + '?utm_source=generator&theme=0';
    P.rot.textContent = rotulo;
    P.titulo.textContent = titulo;
    modo('sp');
  }
  $('#player-fechar').addEventListener('click', () => {
    pararPrevia();
    esfriar();
    P.audio.removeAttribute('src');
    P.audio.load();
    Q.fila = [];
    Q.i = -1;
    P.frame.src = 'about:blank';
    P.el.hidden = true;
    marcarTocando();
    ajustarPlayer();
  });
  addEventListener('resize', ajustarPlayer);

  const primeiraComSom = (l) => ancorasDe(l).concat(l.faixas).find((x) => x && x.sp);
  // a lista toca na ordem, pulando o que você marcou com o xis
  const tocaveis = (l) => ancorasDe(l).concat(l.faixas).filter((f) => temPrevia(f) && votos[f.id] !== -1);
  const temSom = (l) => Boolean(tocaveis(l).length || playlists[l.id] || primeiraComSom(l));
  function tocarFila(fila, inicio, rotulo) {
    Q.fila = fila;
    Q.rotulo = rotulo;
    Q.ruins = new Set();
    tocarIndice(Math.max(0, fila.indexOf(inicio)), true);
  }
  function tocarFaixa(f, l) {
    if (atual() === f) { P.play.click(); return; }
    if (temPrevia(f)) {
      let fila = l ? tocaveis(l) : [];
      if (!fila.includes(f)) fila = [f].concat(fila);
      tocarFila(fila, f, l ? l.titulo : 'faixa');
      return;
    }
    if (f.sp) { carregar('track', f.sp, l ? l.titulo : 'faixa', f.t + ' · ' + f.a); return; }
    open(urlFaixa(f), '_blank', 'noopener');
  }
  function tocarLista(l) {
    const fila = tocaveis(l);
    if (fila.length) { tocarFila(fila, fila[0], l.titulo); return; }
    if (playlists[l.id]) { carregar('playlist', playlists[l.id], 'lista', l.titulo); return; }
    const f = primeiraComSom(l);
    if (f) carregar('track', f.sp, l.titulo, f.t + ' · ' + f.a);
  }
  function botaoPlay(f, l) {
    if (temPrevia(f) || f.sp) return h('button', { class: 'play', type: 'button', 'aria-label': 'Tocar ' + f.t, onclick: () => tocarFaixa(f, l) }, ic('play'), ic('pausa'));
    return h('a', { class: 'play sem-previa', href: urlFaixa(f), target: '_blank', rel: 'noopener', title: 'Sem prévia: abre no Spotify', 'aria-label': f.t + ': sem prévia, abrir no Spotify' }, ic('ext'));
  }
  function acaoLista(l, texto) {
    if (temSom(l)) return h('button', { class: 'btn primario', type: 'button', onclick: () => tocarLista(l) }, ic('play'), texto);
    const a0 = ancorasDe(l)[0];
    return h('a', { class: 'btn', href: a0 ? urlFaixa(a0) : buscaSp(l.titulo), target: '_blank', rel: 'noopener' }, 'Procurar no Spotify', ic('ext'));
  }
  // a trilha de um clima: a lista dele, se já toca, senão a playlist sugerida
  function tocarClima(c) {
    const l = (c.listas || []).map((id) => listaPor[id]).find((x) => x && temSom(x));
    if (l) { tocarLista(l); return true; }
    if (c.playlist) { carregar('playlist', c.playlist, c.nome, nomePlaylist(c.playlist)); return true; }
    return false;
  }
  const climaTemSom = (c) => (c.listas || []).some((id) => listaPor[id] && temSom(listaPor[id])) || Boolean(c.playlist);

  /* ---------- fotos livres do Wikimedia Commons ---------- */
  const COMMONS = 'https://commons.wikimedia.org/w/api.php';
  const VALIDADE = 30 * 24 * 3600 * 1000;
  const cacheFotos = ls.ler(K.fotos, {}) || {};
  const doCache = (k) => { const v = cacheFotos[k]; return v && Date.now() - v.t < VALIDADE ? v.d : null; };
  const noCache = (k, d) => { cacheFotos[k] = { t: Date.now(), d }; ls.gravar(K.fotos, cacheFotos); };

  async function api(params) {
    const u = new URL(COMMONS);
    const tudo = Object.assign({ format: 'json', formatversion: '2', origin: '*' }, params);
    Object.entries(tudo).forEach(([k, v]) => u.searchParams.set(k, v));
    const r = await fetch(u.toString());
    if (!r.ok) throw new Error('Commons respondeu ' + r.status);
    return r.json();
  }
  function textoPuro(html) {
    if (!html) return '';
    const d = new DOMParser().parseFromString(String(html), 'text/html');
    return (d.body.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  }
  const RUIM = /\b(map|maps|mapa|karte|carte|plan|plano|logo|flag|seal|icon|chart|symbol|emblem|stamp|sign|signs|poster|menu|ticket|banner|screenshot|diagram|drawing|painting|engraving|postcard|scan)\b|locator|location|coat of arms|wappen|signature|collage|montage|\.svg|\b(sketch|sketches|illustration|illustrations|artwork|rendering|render|watercolou?r|aquarelle|cartoon|comic|vector|clipart|caricature|lineart|pencil|graphite|mural|graffiti|infographic)\b/i;
  const NAO_FOTO = /painting|ukiyo|woodblock|engraving|lithograph|etching|drawing|illustrat|maps of|postcards|posters|sketch|watercolou?r|aquarel|artworks?\b|digital art|pen and ink|graphite|charcoal|pastels|comics|cartoons|renderings|3d models|clip art|vector|murals|graffiti|caricature|\bin art\b/i;
  const LIVRE = /cc|creative commons|public domain|pd|gfdl|attribution|no restrictions/i;
  const ARGS_INFO = { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1600', iiextmetadatafilter: 'Artist|LicenseShortName|Categories' };
  function foto(pg, fixa) {
    const ii = pg.imageinfo && pg.imageinfo[0];
    if (!ii || !/jpe?g|webp|png/i.test(ii.mime || '')) return null;
    if (!fixa) {
      if (!/jpe?g|webp/i.test(ii.mime || '')) return null;
      if ((ii.width || 0) < 1400 || (ii.height || 0) < 700) return null;
      const r = ii.width / ii.height;
      if (r < 1.2 || r > 2.4 || RUIM.test(pg.title)) return null;
    }
    const em = ii.extmetadata || {};
    // quadro, gravura e mapa escaneados também são JPEG: as categorias da foto entregam
    if (!fixa && NAO_FOTO.test((em.Categories && em.Categories.value) || '')) return null;
    const licenca = (em.LicenseShortName && em.LicenseShortName.value) || '';
    if (licenca && !LIVRE.test(licenca)) return null;
    return { arquivo: pg.title, src: ii.thumburl || ii.url, autor: textoPuro(em.Artist && em.Artist.value), licenca, pagina: ii.descriptionurl };
  }
  async function buscar(q) {
    const j = await api(Object.assign({ action: 'query', generator: 'search', gsrnamespace: '6', gsrlimit: '30', gsrsearch: q + ' filetype:bitmap filew:>1400' }, ARGS_INFO));
    const pgs = ((j.query && j.query.pages) || []).slice().sort((a, b) => (a.index || 0) - (b.index || 0));
    return pgs.map((pg) => foto(pg, false)).filter(Boolean);
  }
  async function porTitulos(titulos) {
    if (!titulos.length) return [];
    const j = await api(Object.assign({ action: 'query', titles: titulos.join('|') }, ARGS_INFO));
    const por = {};
    ((j.query && j.query.pages) || []).forEach((pg) => { const f = foto(pg, true); if (f) por[pg.title] = f; });
    const norm = (s) => s.replace(/_/g, ' ');
    return titulos.map((t) => por[norm(t)]).filter(Boolean);
  }
  const emAndamento = {};
  function fotosBrutas(p) {
    const chave = p.id + '|' + (p.busca || []).join('/') + '|' + (p.fotos || []).join('/');
    const salvo = doCache(chave);
    if (salvo) return Promise.resolve(salvo);
    if (emAndamento[chave]) return emAndamento[chave];
    emAndamento[chave] = (async () => {
      const [fixas, ...listas] = await Promise.all([porTitulos(p.fotos || []).catch(() => [])].concat((p.busca || []).map((q) => buscar(q).catch(() => []))));
      const vistas = new Set();
      const todas = [];
      const por = (f) => { if (f && !vistas.has(f.arquivo)) { vistas.add(f.arquivo); todas.push(f); } };
      fixas.forEach(por);
      for (let i = 0; i < 30 && todas.length < 24; i++) listas.forEach((l) => por(l[i]));
      if (todas.length) noCache(chave, todas);
      delete emAndamento[chave];
      return todas;
    })();
    return emAndamento[chave];
  }
  function visiveis(p, fotos) {
    const fora = new Set([].concat(p.fora || [], foraUser[p.id] || []));
    const evitar = p.evitar ? new RegExp(p.evitar, 'i') : null;
    const v = fotos.filter((f) => !fora.has(f.arquivo) && !(evitar && evitar.test(f.arquivo)));
    const capa = capasUser[p.id] || p.capa;
    if (capa) { const i = v.findIndex((f) => f.arquivo === capa); if (i > 0) v.unshift(v.splice(i, 1)[0]); }
    return v.slice(0, 18);
  }
  const fotosDoLugar = async (p) => visiveis(p, await fotosBrutas(p));
  // fotos do próprio hotel: quadros dos vídeos de tour (com o link do vídeo) e fotos com licença livre (Flickr, Commons)
  const FLICKR = /^https:\/\/live\.staticflickr\.com\//;
  const cmProntas = {};
  async function resolverHotel(p) {
    const faltam = (p.fotosHotel || []).filter((x) => x.cm && !cmProntas[x.cm]).map((x) => x.cm);
    if (!faltam.length) return false;
    const chave = 'hotel|' + p.id + '|' + faltam.join('/');
    let fs = doCache(chave);
    if (!fs) { fs = await porTitulos(faltam).catch(() => []); if (fs.length) noCache(chave, fs); }
    fs.forEach((f) => { cmProntas[f.arquivo] = f; });
    return fs.length > 0;
  }
  function fotoHotel(x) {
    if (x.cm) {
      const f = cmProntas[x.cm];
      return f ? Object.assign({}, f, { autor: x.autor || f.autor, licenca: x.lic || f.licenca }) : null;
    }
    if (x.yt) {
      const [vid, q] = x.yt.split('/');
      return { arquivo: 'yt:' + x.yt, src: 'https://i.ytimg.com/vi/' + vid + '/' + (q || 'maxresdefault') + '.jpg', autor: 'quadro do vídeo de ' + (x.de || 'YouTube'), licenca: '', pagina: 'https://www.youtube.com/watch?v=' + vid };
    }
    return { arquivo: x.arquivo || x.src, src: x.src, th: FLICKR.test(x.src) ? x.src.replace(/_[a-z]\.jpg$/, '_z.jpg') : x.th, autor: x.autor, licenca: x.lic || '', pagina: x.pagina };
  }
  const fotosHotel = (p) => {
    const fora = foraUser[p.id] || [];
    const fs = (p.fotosHotel || []).map(fotoHotel).filter((f) => f && !fora.includes(f.arquivo));
    const capa = capasUser[p.id];
    const i = capa ? fs.findIndex((f) => f.arquivo === capa) : -1;
    if (i > 0) fs.unshift(fs.splice(i, 1)[0]);
    return fs;
  };
  const ytCapa = (id) => 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';
  const creditoTexto = (f) => (f.autor || 'Wikimedia Commons') + (f.licenca ? ' · ' + f.licenca : '');

  /* ---------- carrega só o que aparece na tela ---------- */
  const tarefas = new WeakMap();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const fn = tarefas.get(e.target);
      tarefas.delete(e.target);
      if (fn) fn();
    });
  }, { rootMargin: '500px 0px' }) : null;
  const quandoVisivel = (el, fn) => { if (!io) { fn(); return; } tarefas.set(el, fn); io.observe(el); };

  // põe a capa de um lugar dentro de uma moldura (o gradiente do clima fica embaixo enquanto carrega)
  function capaEm(moldura, p) {
    quandoVisivel(moldura, async () => {
      let src = null, alt = p.nome;
      if (p.tipo === 'hotel' && (p.fotosHotel || []).some((x) => x.cm)) await resolverHotel(p).catch(() => false);
      const doHotel = p.tipo === 'hotel' ? fotosHotel(p) : [];
      const escolhida = capasUser[p.id] && doHotel.find((f) => f.arquivo === capasUser[p.id]);
      if (escolhida) src = escolhida.src;
      else if (p.capaYT) src = 'https://i.ytimg.com/vi/' + p.capaYT + '.jpg';
      else if (doHotel.length) src = doHotel[0].src;
      else if (!p.capaFoto && (p.video || p.review)) src = ytCapa(p.video || p.review);
      else {
        try { const fs = await fotosDoLugar(p); if (fs[0]) src = fs[0].src; } catch (e) { /* fica o gradiente */ }
      }
      if (!src) return;
      const img = h('img', { src, alt, loading: 'lazy', decoding: 'async' });
      img.addEventListener('error', () => {
        // quadro em alta não existe em todo vídeo: cai para a versão menor do mesmo quadro
        if (/maxres/.test(img.src) && !img.dataset.tentou) { img.dataset.tentou = '1'; img.src = img.src.replace('maxresdefault', 'hqdefault').replace(/maxres(\d)/, 'hq$1'); } else img.remove();
      });
      img.addEventListener('load', () => moldura.classList.add('com-foto'));
      moldura.append(img);
    });
  }
  // capa de um clima: o lugar escolhido como capa, ou o primeiro lugar que não é hotel
  const lugarCapa = (c) => lugarPor[c.capa] || lugaresDo(c.id).find((p) => p.tipo !== 'hotel') || lugaresDo(c.id)[0];

  /* ---------- rótulos ---------- */
  const ROT_TIPO = { print: 'dos seus prints', reel: 'do seu reel', voce: 'você pediu', musica: 'da sua música', procurar: 'sugestão minha', aposta: 'sugestão minha', forza: 'do Forza', mega: 'do Mega', hotel: 'hotel' };
  function selos(p) {
    const s = status(p);
    return h('span', { class: 'selos' },
      s === 'fui' ? h('span', { class: 'selo fui' }, 'já fui') : null,
      s === 'quero' ? h('span', { class: 'selo quero' }, 'quero ir') : null,
      p.tipo === 'hotel' ? h('span', { class: 'selo hotel' + (p.marca === 'Ritz-Carlton Reserve' ? ' reserve' : '') }, p.marca || 'hotel') : h('span', { class: 'selo' }, ROT_TIPO[p.tipo] || p.tipo),
      p.pediu ? h('span', { class: 'selo' }, 'você pediu') : null,
      p.sugerido ? h('span', { class: 'selo' }, 'sugestão minha') : null,
      p.veredito ? h('span', { class: 'selo visto' }, 'você viu') : null,
      p.forza ? h('span', { class: 'selo forza' }, nomeForza(p.forza)) : null,
      p.video || p.review ? h('span', { class: 'selo' }, ic('video'), 'vídeo') : null);
  }
  function cardLugar(p) {
    const c = climaPor[p.clima];
    const moldura = h('span', { class: 'foto luz-' + c.id });
    capaEm(moldura, p);
    return h('a', { class: 'card-lugar', href: '#/lugar/' + p.id, style: '--cor:' + c.cor, 'data-lugar': p.id },
      moldura,
      h('span', { class: 'tx' }, h('span', { class: 't' }, p.curto || p.nome), h('span', { class: 'a' }, p.onde), selos(p)));
  }
  // troca a capa de um lugar em todos os cards já desenhados
  function recapar(p) {
    $$('.card-lugar[data-lugar="' + p.id + '"] .foto').forEach((m) => {
      m.classList.remove('com-foto');
      $$('img', m).forEach((im) => im.remove());
      capaEm(m, p);
    });
  }
  function atualizarCards() {
    $$('.card-lugar[data-lugar]').forEach((a) => {
      const p = lugarPor[a.dataset.lugar];
      const velho = $('.selos', a);
      if (velho) velho.replaceWith(selos(p));
    });
  }

  /* ---------- início ---------- */
  function cardClima(c) {
    const doClima = lugaresDo(c.id);
    const nH = doClima.filter((p) => p.tipo === 'hotel').length;
    const moldura = h('span', { class: 'foto luz-' + c.id });
    const lc = lugarCapa(c);
    if (lc) capaEm(moldura, lc);
    return h('a', { class: 'card-clima', href: '#/clima/' + c.id, style: '--cor:' + c.cor },
      moldura,
      h('span', { class: 'tx' },
        h('span', { class: 't' }, c.nome),
        h('span', { class: 'd' }, c.descricao),
        h('span', { class: 'rot' }, (doClima.length - nH) + ' lugares' + (nH ? ' · ' + nH + (nH === 1 ? ' hotel' : ' hotéis') : ''))));
  }
  $('#climas-seus').append(...A.climas.filter((c) => c.grupo !== 'mega' && c.grupo !== 'morar').map(cardClima));
  $('#climas-morar').append(...A.climas.filter((c) => c.grupo === 'morar').map(cardClima));
  $('#climas-mega').append(...A.climas.filter((c) => c.grupo === 'mega').map(cardClima));
  function pintarJaFui() {
    const fui = A.lugares.filter((p) => status(p) === 'fui');
    $('#ja-fui').replaceChildren(fui.length ? h('div', null,
      h('h2', { class: 'grupo-h' }, 'Onde você já esteve'),
      h('div', { class: 'grade-lugares' }, fui.map(cardLugar))) : '');
  }

  /* ---------- trilhas e votos ---------- */
  function linhaFaixa(f, l) {
    const voto = (valor, rot, icone, cls) => h('button', { class: 'v ' + cls, type: 'button', 'aria-pressed': 'false', 'aria-label': rot + ': ' + f.t + ', ' + f.a, onclick: () => votar(f.id, valor) }, ic(icone));
    const toca = temPrevia(f) || f.sp;
    const miolo = [h('span', { class: 't' }, f.t), h('span', { class: 'a' }, f.a), f.de ? h('span', { class: 'de' }, f.de) : null,
      toca ? null : h('span', { class: 'de sem' }, 'sem prévia: abre no Spotify')];
    const info = toca
      ? h('button', { class: 'info', type: 'button', onclick: () => tocarFaixa(f, l) }, miolo)
      : h('a', { class: 'info', href: urlFaixa(f), target: '_blank', rel: 'noopener' }, miolo);
    return h('li', { 'data-id': f.id, 'data-faixa': f.id },
      botaoPlay(f, l), info,
      voto(1, 'Curti', 'coracao', 's'), voto(-1, 'Não é isso', 'xis', 'n'),
      h('a', { class: 'ext', href: urlFaixa(f), target: '_blank', rel: 'noopener', 'aria-label': 'Abrir ' + f.t + ' no Spotify' }, ic('ext')));
  }
  function blocoLista(l) {
    const ancs = ancorasDe(l);
    return h('div', { class: 'bloco', id: 't-' + l.id },
      h('p', { class: 'rot' }, l.rot),
      h('h3', null, l.simples ? l.titulo : h('i', null, l.titulo), l.subtitulo ? (l.subtitulo.startsWith('e ') ? ' ' : ', ') + l.subtitulo : null),
      ancs.map((a) => h('p', { class: 'quem', 'data-faixa': a.id }, botaoPlay(a, l), h('span', null, ancs.length > 1 ? 'sua: ' + a.t + ', de ' + a.a : 'sua faixa, de ' + a.a))),
      l.climas.length ? h('div', { class: 'chips' }, l.climas.filter((id) => climaPor[id]).map((id) => h('a', { class: 'chip', href: '#/clima/' + id, style: '--cor:' + climaPor[id].cor }, h('span', { class: 'ponto' }), climaPor[id].nome))) : null,
      h('p', { class: 'n' }, l.nota),
      h('div', { class: 'acoes' }, acaoLista(l, 'Tocar a lista'),
        playlists[l.id] ? h('a', { class: 'btn', href: 'https://open.spotify.com/playlist/' + playlists[l.id], target: '_blank', rel: 'noopener' }, 'Playlist no Spotify', ic('ext')) : null),
      h('ul', { class: 'faixas' }, l.faixas.map((f) => linhaFaixa(f, l))),
      h('p', { class: 'msg-vazio' }, 'Nenhuma faixa desta lista neste filtro.'));
  }
  $('#listas').append(...A.listas.map(blocoLista));
  $('#explorar-el').append(...(A.explorar || []).map((pl) => h('li', null,
    h('div', { class: 'pl-info' },
      h('span', { class: 't' }, pl.nome),
      h('span', { class: 'a' }, 'de ' + pl.dono),
      h('span', { class: 'de' + (pl.ok ? ' ok' : '') }, pl.ok ? 'você aprovou' : 'para testar')),
    h('button', { class: 'btn primario', type: 'button', onclick: () => carregar('playlist', pl.id, 'playlist', pl.nome) }, ic('play'), 'Tocar'),
    h('a', { class: 'ext', href: 'https://open.spotify.com/playlist/' + pl.id, target: '_blank', rel: 'noopener', 'aria-label': 'Abrir ' + pl.nome + ' no Spotify' }, ic('ext')))));

  let filtro = 'todas';
  function votar(id, valor) {
    if (votos[id] === valor) delete votos[id];
    else votos[id] = valor;
    ls.gravar(K.votos, votos);
    pintarVotos();
  }
  function pintarVotos() {
    $$('.faixas li[data-id]').forEach((li) => {
      const v = votos[li.dataset.id] || 0;
      li.querySelector('.v.s').setAttribute('aria-pressed', String(v === 1));
      li.querySelector('.v.n').setAttribute('aria-pressed', String(v === -1));
      li.classList.toggle('fora', v === -1);
      const noFiltro = filtro === 'todas' || (filtro === 'curtidas' && v === 1) || (filtro === 'sem' && v === 0) || (filtro === 'fora' && v === -1);
      li.hidden = li.closest('#listas') ? !noFiltro : false;
    });
    $$('#listas .bloco').forEach((b) => b.classList.toggle('vazio', !b.querySelector('.faixas li:not([hidden])')));
    atualizarVeredito();
  }
  $$('.filtro button').forEach((b) => b.addEventListener('click', () => {
    filtro = b.dataset.f;
    $$('.filtro button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    pintarVotos();
  }));

  /* ---------- página de um clima ---------- */
  function trilhaDoClima(c) {
    const itens = [];
    (c.listas || []).forEach((id) => {
      const l = listaPor[id];
      if (!l) return;
      itens.push(h('div', { class: 'trilha-clima' },
        h('div', { class: 'trilha-topo' },
          h('div', null, h('p', { class: 'rot' }, l.rot), h('h3', null, l.titulo)),
          acaoLista(l, 'Tocar')),
        h('details', null, h('summary', null, l.faixas.length + ' faixas · ver e votar'),
          h('ul', { class: 'faixas' }, ancorasDe(l).concat(l.faixas).map((f) => linhaFaixa(f, l))))));
    });
    if (c.playlist) {
      itens.push(h('div', { class: 'trilha-clima' },
        h('div', { class: 'trilha-topo' },
          h('div', null, h('p', { class: 'rot' }, 'playlist sugerida'), h('h3', null, nomePlaylist(c.playlist))),
          h('button', { class: 'btn primario', type: 'button', onclick: () => carregar('playlist', c.playlist, c.nome, nomePlaylist(c.playlist)) }, ic('play'), 'Tocar'))));
    }
    return itens.length ? itens : [h('p', { class: 'sem' }, 'Trilha em aberto. Quando você achar a música deste clima, ela entra aqui.')];
  }
  function verClima(id) {
    const c = climaPor[id];
    if (!c) return false;
    const doClima = lugaresDo(c.id);
    const lugares = doClima.filter((p) => p.tipo !== 'hotel');
    const hoteis = doClima.filter((p) => p.tipo === 'hotel');
    const heroi = h('div', { class: 'heroi-foto luz-' + c.id });
    const lc = lugarCapa(c);
    if (lc) capaEm(heroi, lc);
    // "Onde eu moraria" fica fora da roda dos climas (anterior/próximo)
    const roda = A.climas.filter((x) => (x.grupo === 'morar') === (c.grupo === 'morar'));
    const i = roda.indexOf(c);
    const ant = roda[(i - 1 + roda.length) % roda.length];
    const prox = roda[(i + 1) % roda.length];
    $('#v-clima').replaceChildren(
      h('header', { class: 'heroi', style: '--cor:' + c.cor }, heroi,
        h('div', { class: 'col larga heroi-tx' },
          h('a', { class: 'volta', href: '#/' }, ic('ant'), 'Todos os climas'),
          h('p', { class: 'rot' }, c.grupo === 'mega' ? 'clima · do perfil do Mega' : c.grupo === 'morar' ? 'lugares para morar' : 'clima'),
          h('h1', { tabindex: '-1' }, c.nome),
          h('p', { class: 'd' }, c.descricao),
          c.prints ? h('p', { class: 'origem' }, h('span', { class: 'rot' }, c.printsRot || 'dos seus prints'), ' ', c.prints) : null,
          h('div', { class: 'acoes' },
            climaTemSom(c) ? h('button', { class: 'btn primario', type: 'button', onclick: () => tocarClima(c) }, ic('play'), 'Tocar o clima') : null,
            h('button', { class: 'btn', type: 'button', onclick: () => abrirCena(c) }, 'Modo cena')))),
      h('div', { class: 'col larga' },
        h('section', { class: 'bloco-clima' }, h('h2', null, 'Trilha'), trilhaDoClima(c)),
        lugares.length ? h('section', { class: 'bloco-clima' }, h('h2', null, 'Lugares'), h('div', { class: 'grade-lugares' }, lugares.map(cardLugar))) : null,
        hoteis.length ? h('section', { class: 'bloco-clima' }, h('h2', null, 'Onde ficar'), h('div', { class: 'grade-lugares' }, hoteis.map(cardLugar))) : null,
        roda.length > 1 ? h('nav', { class: 'vizinhos', 'aria-label': 'Outros climas' },
          h('a', { href: '#/clima/' + ant.id }, ic('ant'), ant.nome),
          h('a', { href: '#/clima/' + prox.id }, prox.nome, ic('prox'))) : null));
    pintarVotos();
    document.title = c.nome + ' · Atlas de Paisagens';
    return true;
  }

  /* ---------- página de um lugar ---------- */
  let lugarAtual = null;
  let fotosAtuais = [];
  function botaoStatus(p, s, texto) {
    return h('button', { class: 'btn', type: 'button', 'aria-pressed': String(status(p) === s), 'data-st': s, onclick: (e) => {
      marcados[p.id] = status(p) === s ? 'nada' : s;
      ls.gravar(K.lugares, marcados);
      $$('[data-st]', e.currentTarget.parentNode).forEach((b) => b.setAttribute('aria-pressed', String(status(p) === b.dataset.st)));
      atualizarCards();
      atualizarVeredito();
    } }, texto);
  }
  const menorYT = (src) => src.replace('maxresdefault', 'hqdefault').replace(/maxres(\d)/, 'hq$1');
  function galeria(p, fotos, qual) {
    if (!qual) fotosAtuais = fotos;
    if (!fotos.length) return h('p', { class: 'aviso' }, 'Não achei fotos livres boas deste lugar ainda. O link Mais fotos abre a busca de imagens.');
    // A primeira foto ocupa 2x2; as últimas esticam para a grade não terminar com buraco
    // (4 colunas no computador, 2 no celular).
    const n = fotos.length;
    const extra = (i) => {
      const c = [];
      const doFim = n - 1 - i;
      if (i > 0 && (n - 1) % 2 === 1 && doFim === 0) c.push('largo-m');
      if (i > 0) {
        if (n === 2) c.push('largo-d', 'alto-d');
        else if (n === 3) c.push('alto-d');
        else if (n === 4 && doFim === 0) c.push('largo-d');
        else if (n >= 5) {
          const r = (n - 5) % 4;
          // sobra 1: as cinco últimas viram duas linhas (2+1+1 e 2+2)
          if (r === 1 && (doFim <= 1 || doFim === 4)) c.push('largo-d');
          else if (r === 2 && doFim <= 1) c.push('largo-d');
          else if (r === 3 && doFim === 0) c.push('largo-d');
        }
      }
      return c.length ? ' ' + c.join(' ') : '';
    };
    return h('div', { class: 'galeria' + (qual ? ' galeria-' + qual : '') }, fotos.map((f, i) => {
      const img = h('img', { src: f.th || f.src, alt: p.nome + ', foto ' + (i + 1), loading: i < 4 ? 'eager' : 'lazy', decoding: 'async' });
      const bt = h('button', { class: 'quadro' + (i === 0 ? ' capa' : '') + extra(i), type: 'button', 'aria-label': 'Ampliar a foto ' + (i + 1), onclick: () => { fotosAtuais = fotos; visorQual = qual || 'regiao'; abrirVisor(i); } }, img);
      img.addEventListener('error', () => {
        if (/maxres/.test(img.src) && !img.dataset.tentou) { img.dataset.tentou = '1'; img.src = menorYT(img.src); } else bt.remove();
      });
      return bt;
    }));
  }
  async function encherGaleria(p, alvo) {
    alvo.replaceChildren(h('p', { class: 'aviso' }, 'Buscando fotos…'));
    try {
      const fotos = await fotosDoLugar(p);
      if (lugarAtual !== p) return;
      alvo.replaceChildren(galeria(p, fotos));
    } catch (e) {
      if (lugarAtual === p) alvo.replaceChildren(h('p', { class: 'aviso' }, 'Não deu para carregar as fotos agora. Tente de novo mais tarde.'));
    }
  }
  function videoYT(id, titulo, legenda, inicio) {
    return h('figure', { class: 'video-fig' },
      h('div', { class: 'video' }, h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0' + (inicio ? '&start=' + inicio : ''), title: titulo, loading: 'lazy', allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' })),
      h('figcaption', { class: 'legenda-video' }, legenda));
  }
  function verLugar(id) {
    const p = lugarPor[id];
    if (!p) return false;
    lugarAtual = p;
    const c = climaPor[p.clima];
    const irmaos = lugaresDo(c.id);
    const i = irmaos.indexOf(p);
    const ant = irmaos[(i - 1 + irmaos.length) % irmaos.length];
    const prox = irmaos[(i + 1) % irmaos.length];
    const q = encodeURIComponent(p.tipo === 'hotel' ? p.nome : p.nome + ', ' + p.onde);
    const alvoFotos = h('div', { class: 'alvo-fotos' });
    const doHotel = p.tipo === 'hotel' ? fotosHotel(p) : [];
    const temFotosHotel = p.tipo === 'hotel' && (p.fotosHotel || []).length > 0;
    const links = [
      h('a', { href: 'https://www.google.com/maps/search/?api=1&query=' + q, target: '_blank', rel: 'noopener' }, 'Google Maps'),
      h('a', { href: 'https://www.google.com/search?tbm=isch&q=' + q, target: '_blank', rel: 'noopener' }, 'Mais fotos'),
      p.site ? h('a', { href: p.site, target: '_blank', rel: 'noopener' }, 'Site oficial') : null,
      p.tipo === 'hotel' && !p.site ? h('a', { href: 'https://www.google.com/search?q=' + q, target: '_blank', rel: 'noopener' }, 'Procurar o hotel') : null,
      p.wiki && p.wiki[0] && p.tipo !== 'hotel' ? h('a', { href: 'https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(p.wiki[0]), target: '_blank', rel: 'noopener' }, 'Wikipedia') : null];
    $('#v-lugar').replaceChildren(h('div', { class: 'col larga pagina-lugar', style: '--cor:' + c.cor },
      h('a', { class: 'volta', href: '#/clima/' + c.id }, ic('ant'), c.nome),
      h('header', { class: 'lugar-topo' },
        h('p', { class: 'rot' }, p.onde),
        h('h1', { tabindex: '-1' }, p.nome),
        selos(p)),
      p.tipo === 'hotel' && p.video ? videoYT(p.video, 'Tour de ' + p.nome, 'Tour: ' + (p.videoDe || 'YouTube'), p.videoInicio) : null,
      temFotosHotel ? h('section', { class: 'fotos-hotel' },
        h('p', { class: 'rot galeria-rot' }, 'fotos do hotel'),
        h('div', { class: 'alvo-hotel' }, galeria(p, doHotel, 'hotel')),
        h('p', { class: 'credito-hotel' }, 'Quadros dos vídeos de tour e fotos de hóspedes com licença livre. Toque numa foto para ver quem fez.')) : null,
      p.tipo === 'hotel' && p.review ? videoYT(p.review, 'Review de ' + p.nome, 'Review: ' + (p.reviewDe || 'YouTube')) : null,
      p.tipo === 'hotel' && (p.video || p.review || temFotosHotel)
        ? h('details', { class: 'fotos-regiao' }, h('summary', { class: 'rot' }, 'fotos livres da região, não do hotel'), alvoFotos)
        : [p.tipo === 'hotel' ? h('p', { class: 'rot galeria-rot' }, 'fotos livres da região, não do hotel') : null, alvoFotos],
      // num lugar que não é hotel, as fotos vêm primeiro e o vídeo fica logo abaixo delas
      p.tipo !== 'hotel' && p.video ? videoYT(p.video, 'Vídeo de ' + p.nome, 'Vídeo: ' + (p.videoDe || 'YouTube')) : null,
      p.tipo !== 'hotel' && p.review ? videoYT(p.review, 'Outro vídeo de ' + p.nome, 'Vídeo: ' + (p.reviewDe || 'YouTube')) : null,
      h('div', { class: 'lugar-corpo' },
        h('div', { class: 'lugar-texto' },
          p.veredito ? h('section', { class: 'veredito' },
            h('h2', null, 'Seu veredito'),
            h('div', { class: 'vv' },
              p.veredito.sim ? h('div', { class: 'vv-sim' }, h('p', { class: 'rot' }, 'te pegou'), h('p', null, p.veredito.sim)) : null,
              p.veredito.nao ? h('div', { class: 'vv-nao' }, h('p', { class: 'rot' }, 'não te pegou'), h('p', null, p.veredito.nao)) : null),
            p.veredito.de ? h('p', { class: 'vv-de' }, 'De: ' + p.veredito.de) : null) : null,
          p.nota ? h('p', { class: 'nota' }, p.nota) : null,
          p.comer && p.comer.length ? h('section', { class: 'comer' }, h('h2', null, 'Onde comer'),
            h('ul', null, p.comer.map((r) => h('li', null, h('span', { class: 't' }, r.link ? h('a', { href: r.link, target: '_blank', rel: 'noopener' }, r.nome) : r.nome), r.nota ? h('span', { class: 'a' }, r.nota) : null)))) : null,
          h('div', { class: 'acoes', role: 'group', 'aria-label': 'Marcar este lugar' }, botaoStatus(p, 'quero', 'Quero ir'), botaoStatus(p, 'fui', 'Já fui')),
          h('p', { class: 'links' }, links)),
        h('aside', { class: 'lugar-lado' },
          h('a', { class: 'chip', href: '#/clima/' + c.id, style: '--cor:' + c.cor }, h('span', { class: 'ponto' }), c.nome),
          climaTemSom(c) ? h('button', { class: 'btn primario', type: 'button', onclick: () => tocarClima(c) }, ic('play'), 'Tocar a trilha do clima') : null)),
      irmaos.length > 1 ? h('nav', { class: 'vizinhos', 'aria-label': 'Outros lugares deste clima' },
        h('a', { href: '#/lugar/' + ant.id }, ic('ant'), ant.curto || ant.nome),
        h('a', { href: '#/lugar/' + prox.id }, prox.curto || prox.nome, ic('prox'))) : null));
    encherGaleria(p, alvoFotos);
    if (temFotosHotel && (p.fotosHotel || []).some((x) => x.cm)) {
      resolverHotel(p).then((ok) => {
        const alvoH = $('#v-lugar .alvo-hotel');
        if (ok && lugarAtual === p && alvoH) alvoH.replaceChildren(galeria(p, fotosHotel(p), 'hotel'));
      }).catch(() => {});
    }
    document.title = p.nome + ' · Atlas de Paisagens';
    return true;
  }

  /* ---------- visor de fotos ---------- */
  const V = { el: $('#visor'), img: $('#visor-img'), i: 0 };
  let visorQual = 'regiao';
  V.img.addEventListener('error', () => { if (/maxres/.test(V.img.src)) V.img.src = menorYT(V.img.src); });
  function mostrarVisor(i) {
    const n = fotosAtuais.length;
    if (!n) { V.el.close(); return; }
    V.i = ((i % n) + n) % n;
    const f = fotosAtuais[V.i];
    V.img.src = f.src;
    V.img.alt = lugarAtual ? lugarAtual.nome : '';
    const cred = $('#visor-cred');
    cred.textContent = 'Foto: ' + creditoTexto(f);
    cred.href = f.pagina;
    $('#visor-n').textContent = (V.i + 1) + ' de ' + n;
    const ehCapa = lugarAtual && (capasUser[lugarAtual.id] || lugarAtual.capa) === f.arquivo;
    $('#visor-capa').setAttribute('aria-pressed', String(Boolean(ehCapa) || V.i === 0));
  }
  function abrirVisor(i) { mostrarVisor(i); if (!V.el.open) V.el.showModal(); }
  function regaleria() {
    if (!lugarAtual) return;
    if (visorQual === 'hotel') {
      const alvoH = $('#v-lugar .alvo-hotel');
      fotosAtuais = fotosHotel(lugarAtual);
      if (alvoH) alvoH.replaceChildren(galeria(lugarAtual, fotosAtuais, 'hotel'));
      recapar(lugarAtual);
      return;
    }
    const alvo = $('#v-lugar .alvo-fotos');
    if (alvo) { alvo.replaceChildren(galeria(lugarAtual, visiveis(lugarAtual, doCacheLugar(lugarAtual) || fotosAtuais))); }
  }
  const doCacheLugar = (p) => doCache(p.id + '|' + (p.busca || []).join('/') + '|' + (p.fotos || []).join('/'));
  $('#visor-fechar').addEventListener('click', () => V.el.close());
  $('#visor-ant').addEventListener('click', () => mostrarVisor(V.i - 1));
  $('#visor-prox').addEventListener('click', () => mostrarVisor(V.i + 1));
  V.el.addEventListener('click', (e) => { if (e.target === V.el) V.el.close(); });
  V.el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') mostrarVisor(V.i + 1);
    if (e.key === 'ArrowLeft') mostrarVisor(V.i - 1);
  });
  $('#visor-capa').addEventListener('click', () => {
    const p = lugarAtual;
    const f = fotosAtuais[V.i];
    if (!p || !f) return;
    capasUser[p.id] = f.arquivo;
    ls.gravar(K.capas, capasUser);
    regaleria();
    mostrarVisor(0);
    atualizarVeredito();
  });
  $('#visor-tirar').addEventListener('click', () => {
    const p = lugarAtual;
    const f = fotosAtuais[V.i];
    if (!p || !f) return;
    foraUser[p.id] = (foraUser[p.id] || []).concat(f.arquivo);
    if (capasUser[p.id] === f.arquivo) delete capasUser[p.id];
    ls.gravar(K.fora, foraUser);
    ls.gravar(K.capas, capasUser);
    const i = V.i;
    regaleria();
    mostrarVisor(Math.min(i, fotosAtuais.length - 1));
    atualizarVeredito();
  });

  /* ---------- hotéis ---------- */
  function montarHoteis() {
    const raiz = $('#hoteis-el');
    const grupos = [
      ['Ritz-Carlton Reserve', 'Os Reserve abertos hoje, os mais raros da marca.', (p) => p.marca === 'Ritz-Carlton Reserve'],
      ['Ritz-Carlton', 'Os Ritz-Carlton que combinam com os seus climas, incluindo o de Hong Kong, que você viu.', (p) => p.marca === 'Ritz-Carlton' && !p.barco],
      ['Do mesmo naipe', 'Sugestões minhas, cada uma com vídeo para você assistir e julgar, incluindo as dos climas do Mega. Os que te pegarem ficam; os outros saem.', (p) => p.tipo === 'hotel' && p.sugerido],
      ['Outros resorts', 'Os que entraram pelos climas: o Four Seasons Papagayo, que você viu, os dois Atlantis (o de Dubai tem o Cloud 22), os vizinhos e o Soneva Jani.', (p) => p.tipo === 'hotel' && !/^Ritz-Carlton/.test(p.marca || '') && !p.sugerido && !p.barco],
      ['No mar', 'Os iates das marcas de hotel: o Four Seasons I, que aparece na sua propaganda, e os da Ritz-Carlton.', (p) => p.barco]
    ];
    grupos.forEach(([titulo, sub, filtroH]) => {
      const lista = A.lugares.filter(filtroH);
      if (!lista.length) return;
      raiz.append(h('section', { class: 'bloco-clima' },
        h('h2', null, titulo, h('span', { class: 'conta' }, ' · ' + lista.length)),
        h('p', { class: 'sub' }, sub),
        h('div', { class: 'grade-lugares' }, lista.map(cardLugar))));
    });
  }
  montarHoteis();

  /* ---------- Forza ---------- */
  function montarForza() {
    const raiz = $('#forza-el');
    (A.forza || []).forEach((g) => {
      const lugares = A.lugares.filter((p) => p.forza === g.id);
      if (!lugares.length) return;
      raiz.append(h('section', { class: 'bloco-clima jogo' + (g.destaque ? ' destaque' : '') },
        h('p', { class: 'rot' }, g.ano + (g.destaque ? ' · ' + g.destaque : '')),
        h('h2', null, g.nome),
        h('p', { class: 'sub' }, g.onde),
        h('div', { class: 'grade-lugares' }, lugares.map(cardLugar))));
    });
  }
  montarForza();

  /* ---------- mapa ---------- */
  let mapa = null;
  function montarMapa() {
    const el = $('#mapa-el');
    if (!window.L) { el.replaceChildren(h('p', { class: 'aviso' }, 'O mapa não carregou. Confira a conexão e recarregue a página.')); return; }
    mapa = L.map(el, { scrollWheelZoom: false, worldCopyJump: true });
    // Mapa base do OpenStreetMap, escurecido por CSS (.mapa-escuro). A CARTO passou a exigir chave.
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19, className: 'mapa-escuro'
    }).addTo(mapa);
    const grupos = {};
    const todos = [];
    const juntar = (k, m) => { (grupos[k] = grupos[k] || []).push(m); };
    A.lugares.filter((p) => !p.barco).forEach((p) => {
      const c = climaPor[p.clima];
      const fui = status(p) === 'fui';
      const m = p.tipo === 'hotel'
        ? L.marker([p.lat, p.lng], { title: p.nome, icon: L.divIcon({ className: 'pin-hotel' + (p.marca === 'Ritz-Carlton Reserve' ? ' reserve' : '') + (fui ? ' fui' : ''), html: '<span style="background:' + c.cor + '"></span>', iconSize: [18, 18], iconAnchor: [9, 9] }) })
        : L.circleMarker([p.lat, p.lng], { radius: 7, color: fui ? '#ffd27a' : p.forza ? '#ffffff' : '#0a141d', weight: fui ? 3 : 2, fillColor: c.cor, fillOpacity: 0.95, bubblingMouseEvents: false });
      m.bindTooltip(p.curto || p.nome, { direction: 'top', offset: [0, -8] });
      m.on('click', () => { irPara('#/lugar/' + p.id); });
      m.addTo(mapa);
      todos.push(m);
      juntar(c.id, m);
      if (p.tipo === 'hotel') juntar('_hoteis', m);
      if (p.forza) juntar('_forza', m);
      if (p.tipo === 'mega') juntar('_mega', m);
      if (fui) juntar('_fui', m);
    });
    const ver = (lista) => { if (lista && lista.length) mapa.fitBounds(L.featureGroup(lista).getBounds(), { padding: [30, 30], maxZoom: 7 }); };
    ver(todos);
    $('#legenda').append(
      h('button', { class: 'chip', type: 'button', onclick: () => ver(todos) }, 'Todos'),
      h('button', { class: 'chip', type: 'button', onclick: () => ver(grupos._fui) }, 'Já fui'),
      h('button', { class: 'chip', type: 'button', onclick: () => ver(grupos._hoteis) }, 'Hotéis'),
      h('button', { class: 'chip', type: 'button', onclick: () => ver(grupos._forza) }, 'Forza'),
      h('button', { class: 'chip', type: 'button', onclick: () => ver(grupos._mega) }, 'Do Mega'),
      ...A.climas.map((c) => h('button', { class: 'chip', type: 'button', style: '--cor:' + c.cor, onclick: () => ver(grupos[c.id]) }, h('span', { class: 'ponto' }), c.nome)));
  }

  /* ---------- para assistir ---------- */
  (function montarAssistir() {
    const raiz = $('#assistir-el');
    const link = (texto, url) => h('a', { href: url, target: '_blank', rel: 'noopener' }, texto);
    A.assistir.forEach((g) => {
      raiz.append(h('h2', { class: 'rot grupo' }, g.grupo), h('ul', { class: 'ver' }, g.itens.map((it) => h('li', null,
        h('p', { class: 'rot' }, it.onde),
        h('h3', null, it.url2 ? [link(it.nome.split(' e ')[0], it.url), ' e ', link(it.url2[0], it.url2[1])] : link(it.nome, it.url)),
        h('p', null, it.texto),
        it.extra ? h('p', { class: 'por' }, it.extra) : null,
        it.comece ? h('p', { class: 'por' }, 'Comece por ', it.comece.map((c, i) => [i ? (i === it.comece.length - 1 ? ' e ' : ', ') : '', link(c[0], c[1])]), '.') : null))));
    });
  })();

  /* ---------- seu gosto: o que te ganha e o que te perde ---------- */
  (function montarGosto() {
    const g = A.gosto;
    if (!g || !g.dimensoes) return;
    const fonte = (x) => (x.lugar && lugarPor[x.lugar] ? h('a', { href: '#/lugar/' + x.lugar }, x.de) : x.clima && climaPor[x.clima] ? h('a', { href: '#/clima/' + x.clima }, x.de) : x.de);
    const item = (x) => h('li', null, h('p', { class: 't' }, x.t), x.de ? h('p', { class: 'de' }, 'de: ', fonte(x)) : null);
    const coluna = (cls, rot, xs, vazio) => h('div', { class: 'g-col ' + cls }, h('p', { class: 'rot' }, rot), xs.length ? h('ul', null, xs.map(item)) : h('p', { class: 'vazio' }, vazio));
    $('#gosto-el').append(
      h('p', { class: 'rot g-data' }, 'atualizado em ' + g.atualizado),
      ...g.dimensoes.map((d) => h('section', { class: 'dimensao' },
        h('h2', null, d.nome),
        h('div', { class: 'g-cols' },
          coluna('g-sim', 'te ganha', d.ganha, 'Nada ainda.'),
          coluna('g-nao', 'te perde', d.perde, 'Nada ainda.')),
        d.lacunas.length ? h('div', { class: 'g-lacunas' }, h('p', { class: 'rot' }, 'ainda não sei'), h('ul', null, d.lacunas.map((t) => h('li', null, t)))) : null)));
  })();

  /* ---------- veredito e backup ---------- */
  function nomeFaixa(id) {
    for (const l of A.listas) {
      const f = ancorasDe(l).concat(l.faixas).find((x) => x.id === id);
      if (f) return f.t + ' (' + f.a + ')';
    }
    return null;
  }
  function resumo() {
    const sim = [], nao = [], quero = [], fui = [], fotosFora = [], capas = [];
    Object.entries(votos).forEach(([id, v]) => { const n = nomeFaixa(id); if (n) (v === 1 ? sim : nao).push(n); });
    A.lugares.forEach((p) => { const s = status(p); if (s === 'quero') quero.push(p.nome); if (s === 'fui') fui.push(p.nome); });
    Object.entries(foraUser).forEach(([id, xs]) => { const p = lugarPor[id]; if (p && xs.length) fotosFora.push(p.id + ': ' + xs.join(', ')); });
    Object.entries(capasUser).forEach(([id, a]) => { if (lugarPor[id]) capas.push(id + ': ' + a); });
    const linha = (rot, xs, sep) => rot + ': ' + (xs.length ? xs.join(sep || '; ') : 'nada ainda');
    return { sim, nao, quero, fui, fotosFora, capas,
      texto: ['Meu veredito do atlas', linha('Curti', sim), linha('Não é isso', nao), linha('Quero ir', quero), linha('Já fui', fui), linha('Fotos que tirei', fotosFora, '\n  '), linha('Capas que escolhi', capas, '\n  ')].join('\n') };
  }
  function atualizarVeredito() {
    const r = resumo();
    const total = A.listas.reduce((s, l) => s + l.faixas.length + ancorasDe(l).length, 0);
    const nHoteis = A.lugares.filter((p) => p.tipo === 'hotel').length;
    const nFotos = Object.values(foraUser).reduce((s, xs) => s + xs.length, 0);
    $('#contagem').replaceChildren(...[['curtidas', r.sim.length], ['fora', r.nao.length], ['quero ir', r.quero.length], ['já fui', r.fui.length], ['fotos tiradas', nFotos], ['capas', r.capas.length]]
      .map(([k, v]) => h('div', null, h('dt', { class: 'rot' }, k), h('dd', null, String(v)))));
    $('#resumo').textContent = A.climas.length + ' climas · ' + (A.lugares.length - nHoteis) + ' lugares · ' + nHoteis + ' hotéis · ' + total + ' faixas';
    $('#v-copiar').disabled = !(r.sim.length || r.nao.length || r.quero.length || r.fui.length || nFotos || r.capas.length);
  }
  $('#v-copiar').addEventListener('click', () => {
    const area = $('#v-texto');
    const estado = $('#v-estado');
    area.value = resumo().texto;
    area.hidden = false;
    const manual = () => { estado.textContent = 'Selecione o texto abaixo e copie.'; try { area.focus(); area.select(); } catch (e) { /* nada */ } };
    try {
      navigator.clipboard.writeText(area.value).then(() => { estado.textContent = 'Copiado. Agora é só colar no chat do Claude.'; }, manual);
    } catch (e) { manual(); }
  });
  $('#v-baixar').addEventListener('click', () => {
    const dados = { app: 'atlas-de-paisagens', versao: 3, data: new Date().toISOString(), votos, lugares: marcados, fotosFora: foraUser, capas: capasUser };
    const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(dados, null, 1)], { type: 'application/json' })), download: 'atlas-backup.json' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    $('#v-estado').textContent = 'Backup baixado.';
  });
  $('#v-importar').addEventListener('click', () => $('#v-arquivo').click());
  $('#v-arquivo').addEventListener('change', async (e) => {
    const arq = e.target.files && e.target.files[0];
    if (!arq) return;
    try {
      const j = JSON.parse(await arq.text());
      if (!j || typeof j.votos !== 'object' || typeof j.lugares !== 'object') throw new Error('formato');
      votos = {};
      Object.entries(j.votos || {}).forEach(([k, v]) => { if (v === 1 || v === -1) votos[k] = v; });
      marcados = {};
      Object.entries(j.lugares || {}).forEach(([k, v]) => { if (v === 'quero' || v === 'fui' || v === 'nada') marcados[k] = v; });
      foraUser = j.fotosFora && typeof j.fotosFora === 'object' ? j.fotosFora : {};
      capasUser = j.capas && typeof j.capas === 'object' ? j.capas : {};
      ls.gravar(K.votos, votos);
      ls.gravar(K.lugares, marcados);
      ls.gravar(K.fora, foraUser);
      ls.gravar(K.capas, capasUser);
      pintarVotos();
      atualizarCards();
      $('#v-estado').textContent = 'Backup importado.';
    } catch (err) {
      $('#v-estado').textContent = 'Esse arquivo não é um backup do atlas. Use o arquivo que o botão Baixar backup gera.';
    }
    e.target.value = '';
  });

  /* ---------- modo cena ---------- */
  const C = { el: $('#cena'), imgs: $$('#cena .cena-fotos img'), fotos: [], i: 0, camada: 0, timer: 0, relogio: 0, quieto: 0, trava: null, voltar: null };
  const hora = () => { $('#cena-hora').textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
  function mostrarFoto(i) {
    const n = C.fotos.length;
    if (!n) return;
    C.i = ((i % n) + n) % n;
    const f = C.fotos[C.i];
    const prox = C.imgs[C.camada ^ 1];
    prox.onload = () => { prox.classList.add('on'); C.imgs[C.camada].classList.remove('on'); C.camada ^= 1; };
    prox.onerror = () => { C.fotos.splice(C.i, 1); if (C.fotos.length) mostrarFoto(C.i); };
    prox.src = f.src;
    $('#cena-lugar').textContent = f.nome + ' · foto: ' + creditoTexto(f);
  }
  async function travarTela() {
    try { if ('wakeLock' in navigator) C.trava = await navigator.wakeLock.request('screen'); } catch (e) { C.trava = null; }
  }
  function acordar() {
    C.el.classList.remove('quieto');
    clearTimeout(C.quieto);
    C.quieto = setTimeout(() => C.el.classList.add('quieto'), 3500);
  }
  async function fotosDoClima(c) {
    const lugares = lugaresDo(c.id).filter((p) => p.tipo !== 'hotel');
    const porLugar = await Promise.all(lugares.map((p) => fotosDoLugar(p).then((fs) => fs.slice(0, 3).map((f) => Object.assign({ nome: p.nome }, f))).catch(() => [])));
    const out = [];
    for (let i = 0; i < 3; i++) porLugar.forEach((fs) => { if (fs[i]) out.push(fs[i]); });
    return out.slice(0, 30);
  }
  async function abrirCena(c) {
    C.voltar = document.activeElement;
    C.el.className = 'cena luz-' + c.id;
    C.el.hidden = false;
    document.body.classList.add('em-cena');
    $('#cena-nome').textContent = c.nome;
    $('#cena-lugar').textContent = 'Buscando fotos…';
    C.fotos = [];
    C.imgs.forEach((im) => { im.classList.remove('on'); im.removeAttribute('src'); });
    hora();
    clearInterval(C.relogio);
    C.relogio = setInterval(hora, 15000);
    $('#cena-trilha').textContent = '';
    const toca = tocarClima(c);
    if (!toca) $('#cena-trilha').textContent = 'trilha em aberto';
    else if (!P.sp.hidden) $('#cena-trilha').textContent = 'aperte o play do Spotify embaixo';
    $('#cena-sair').focus();
    acordar();
    travarTela();
    try {
      const fotos = await fotosDoClima(c);
      if (C.el.hidden) return;
      C.fotos = fotos;
      if (C.fotos.length) {
        mostrarFoto(0);
        clearInterval(C.timer);
        C.timer = setInterval(() => mostrarFoto(C.i + 1), reduz ? 15000 : 9000);
      } else {
        $('#cena-lugar').textContent = 'Sem fotos agora. Fica a luz do clima.';
      }
    } catch (e) {
      $('#cena-lugar').textContent = 'Sem fotos agora. Fica a luz do clima.';
    }
  }
  function fecharCena() {
    if (C.el.hidden) return;
    C.el.hidden = true;
    document.body.classList.remove('em-cena');
    clearInterval(C.timer);
    clearInterval(C.relogio);
    clearTimeout(C.quieto);
    if (C.trava) { C.trava.release().catch(() => {}); C.trava = null; }
    if (C.voltar && C.voltar.focus) C.voltar.focus();
  }
  $('#cena-sair').addEventListener('click', fecharCena);
  $('#cena-ant').addEventListener('click', () => mostrarFoto(C.i - 1));
  $('#cena-prox').addEventListener('click', () => mostrarFoto(C.i + 1));
  ['mousemove', 'touchstart', 'keydown'].forEach((ev) => C.el.addEventListener(ev, acordar, { passive: true }));
  document.addEventListener('keydown', (e) => {
    if (C.el.hidden) return;
    if (e.key === 'Escape') fecharCena();
    else if (e.key === 'ArrowRight') mostrarFoto(C.i + 1);
    else if (e.key === 'ArrowLeft') mostrarFoto(C.i - 1);
  });
  document.addEventListener('visibilitychange', () => { if (!C.el.hidden && document.visibilityState === 'visible') travarTela(); });

  /* ---------- abas ---------- */
  const TITULOS = { inicio: 'Atlas de Paisagens', hoteis: 'Hotéis', forza: 'Paisagens do Forza', mapa: 'Mapa', trilhas: 'Trilhas', assistir: 'Para assistir', veredito: 'Seu veredito', gosto: 'Seu gosto' };
  const ANTIGOS = { climas: 'inicio', '': 'inicio', sobre: 'gosto' };
  const posicoes = {};
  let navegacaoNova = false;
  function irPara(hash) { posicoes[location.hash || '#/'] = scrollY; navegacaoNova = true; location.hash = hash; }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    posicoes[location.hash || '#/'] = scrollY;
    navegacaoNova = true;
  });
  function lerRota() {
    const bruto = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [nome, arg] = bruto.split('/');
    if (nome in ANTIGOS) return { nome: ANTIGOS[nome] };
    if (/^t-/.test(nome)) return { nome: 'trilhas', arg: nome.slice(2) };
    if (!/^[a-z-]+$/.test(nome)) return { nome: 'inicio' };
    return { nome, arg: arg && /^[a-z0-9-]+$/.test(arg) ? arg : undefined };
  }
  function rotear() {
    let { nome, arg } = lerRota();
    if (!$('[data-view="' + nome + '"]')) nome = 'inicio';
    let ok = true;
    if (nome === 'clima') ok = verClima(arg);
    else if (nome === 'lugar') ok = verLugar(arg);
    if (!ok) nome = 'inicio';
    if (nome !== 'lugar') lugarAtual = null;
    $$('.view').forEach((v) => { v.hidden = v.dataset.view !== nome; });
    const aba = nome === 'clima' && arg === 'morar' ? 'morar' : nome === 'clima' || nome === 'lugar' ? 'inicio' : nome;
    $$('.abas a').forEach((a) => { if (a.dataset.aba === aba) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (TITULOS[nome]) document.title = nome === 'inicio' ? TITULOS.inicio : TITULOS[nome] + ' · Atlas de Paisagens';
    if (nome === 'inicio') pintarJaFui();
    if (nome === 'mapa') { if (!mapa) montarMapa(); else setTimeout(() => mapa.invalidateSize(), 0); }
    const chave = location.hash || '#/';
    const alvoTrilha = nome === 'trilhas' && arg ? document.getElementById('t-' + arg) : null;
    if (alvoTrilha) alvoTrilha.scrollIntoView({ block: 'start' });
    else if (navegacaoNova || !(chave in posicoes)) scrollTo(0, 0);
    else scrollTo(0, posicoes[chave]);
    navegacaoNova = false;
    const tit = $('[data-view="' + nome + '"] h1');
    if (tit && document.activeElement && document.activeElement !== document.body) tit.focus({ preventScroll: true });
  }
  addEventListener('hashchange', rotear);

  /* ---------- início ---------- */
  pintarVotos();
  rotear();
})();
