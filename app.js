/* Atlas de Paisagens. Todo o conteúdo vem de data.js. */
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
    ant: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prox: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const ic = (n) => { const t = document.createElement('template'); t.innerHTML = SVG[n]; return t.content.firstElementChild; };

  /* ---------- o que fica salvo neste aparelho ---------- */
  const ls = {
    ler(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* armazenamento cheio ou bloqueado */ } }
  };
  const K = { votos: 'atlas.votos.v1', lugares: 'atlas.lugares.v1', fotos: 'atlas.fotos.v2' };
  let votos = ls.ler(K.votos, {}) || {};
  let marcados = ls.ler(K.lugares, {}) || {};

  const climaPor = {}, listaPor = {}, lugarPor = {};
  A.climas.forEach((c) => { climaPor[c.id] = c; });
  A.listas.forEach((l) => { listaPor[l.id] = l; });
  A.lugares.forEach((p) => { lugarPor[p.id] = p; });
  const playlists = A.playlists || {};
  const ancorasDe = (l) => l.ancoras || (l.ancora ? [l.ancora] : []);
  const nomeForza = (id) => { const g = (A.forza || []).find((x) => x.id === id); return g ? g.nome : id; };

  /* ---------- player do Spotify ---------- */
  const P = { el: $('#player'), frame: $('#player-frame'), rot: $('#player-rot'), titulo: $('#player-titulo') };
  function ajustarPlayer() {
    document.documentElement.style.setProperty('--player-h', P.el.hidden ? '0px' : P.el.offsetHeight + 'px');
  }
  function carregar(tipo, id, rotulo, titulo) {
    P.frame.src = 'https://open.spotify.com/embed/' + tipo + '/' + encodeURIComponent(id) + '?utm_source=generator&theme=0';
    P.rot.textContent = rotulo;
    P.titulo.textContent = titulo;
    P.el.hidden = false;
    ajustarPlayer();
  }
  $('#player-fechar').addEventListener('click', () => { P.frame.src = 'about:blank'; P.el.hidden = true; ajustarPlayer(); });
  addEventListener('resize', ajustarPlayer);

  const buscaSp = (q) => 'https://open.spotify.com/search/' + encodeURIComponent(q);
  const urlFaixa = (f) => (f.sp ? 'https://open.spotify.com/track/' + f.sp : buscaSp(f.a.replace(/,/g, '') + ' ' + f.t));
  const tocarFaixa = (f, rotulo) => carregar('track', f.sp, rotulo, f.t + ' · ' + f.a);
  const primeiraComSom = (l) => ancorasDe(l).concat(l.faixas).find((x) => x && x.sp);
  const temSom = (l) => Boolean(playlists[l.id] || primeiraComSom(l));
  function tocarLista(l) {
    if (playlists[l.id]) { carregar('playlist', playlists[l.id], 'lista', l.titulo); return; }
    const f = primeiraComSom(l);
    if (f) tocarFaixa(f, l.titulo);
  }
  function botaoPlay(f, rotulo) {
    if (f.sp) return h('button', { class: 'play', type: 'button', 'aria-label': 'Tocar ' + f.t, onclick: () => tocarFaixa(f, rotulo) }, ic('play'));
    return h('a', { class: 'play', href: urlFaixa(f), target: '_blank', rel: 'noopener', 'aria-label': 'Procurar ' + f.t + ' no Spotify' }, ic('play'));
  }
  function acaoLista(l, texto) {
    if (temSom(l)) return h('button', { class: 'btn primario', type: 'button', onclick: () => tocarLista(l) }, ic('play'), texto);
    const a0 = ancorasDe(l)[0];
    return h('a', { class: 'btn', href: a0 ? urlFaixa(a0) : buscaSp(l.titulo), target: '_blank', rel: 'noopener' }, 'Procurar no Spotify', ic('ext'));
  }

  /* ---------- fotos do Wikimedia Commons, via API da Wikipedia ---------- */
  const API = 'https://en.wikipedia.org/w/api.php';
  const VALIDADE = 30 * 24 * 3600 * 1000;
  const cacheFotos = ls.ler(K.fotos, {}) || {};
  const doCache = (k) => { const v = cacheFotos[k]; return v && Date.now() - v.t < VALIDADE ? v.d : null; };
  const noCache = (k, d) => { cacheFotos[k] = { t: Date.now(), d }; ls.gravar(K.fotos, cacheFotos); };

  async function wiki(params) {
    const u = new URL(API);
    const tudo = Object.assign({ format: 'json', formatversion: '2', origin: '*', redirects: '1' }, params);
    Object.entries(tudo).forEach(([k, v]) => u.searchParams.set(k, v));
    const r = await fetch(u.toString());
    if (!r.ok) throw new Error('Wikipedia respondeu ' + r.status);
    return r.json();
  }
  function mapaTitulos(q, pedidos) {
    const m = {};
    pedidos.forEach((t) => { m[t] = t; });
    (q.normalized || []).forEach((n) => { m[n.to] = m[n.from] || n.from; });
    (q.redirects || []).forEach((n) => { m[n.to] = m[n.from] || n.from; });
    return m;
  }
  function textoPuro(html) {
    if (!html) return '';
    const d = new DOMParser().parseFromString(String(html), 'text/html');
    return (d.body.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  }
  const paginaArquivo = (arquivo) => 'https://commons.wikimedia.org/wiki/' + encodeURIComponent(arquivo.replace(/ /g, '_'));

  async function capas(titulos) {
    const out = {};
    for (let i = 0; i < titulos.length; i += 20) {
      const lote = titulos.slice(i, i + 20);
      const j = await wiki({ action: 'query', titles: lote.join('|'), prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: '1280', pilicense: 'free' });
      const q = j.query || {};
      const m = mapaTitulos(q, lote);
      (q.pages || []).forEach((p) => {
        if (p.missing || !p.thumbnail || !p.pageimage) return;
        out[m[p.title] || p.title] = { arquivo: 'File:' + p.pageimage, src: p.thumbnail.source };
      });
    }
    return out;
  }
  async function creditos(arquivos) {
    const out = {};
    for (let i = 0; i < arquivos.length; i += 40) {
      const lote = arquivos.slice(i, i + 40);
      const j = await wiki({ action: 'query', titles: lote.join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName' });
      const q = j.query || {};
      const m = mapaTitulos(q, lote);
      (q.pages || []).forEach((p) => {
        const ii = p.imageinfo && p.imageinfo[0];
        if (!ii) return;
        const em = ii.extmetadata || {};
        out[m[p.title] || p.title] = { autor: textoPuro(em.Artist && em.Artist.value), licenca: (em.LicenseShortName && em.LicenseShortName.value) || '', pagina: ii.descriptionurl };
      });
    }
    return out;
  }
  async function capasDosLugares(lugares) {
    const achadas = {};
    let pendentes = lugares.map((p) => ({ p, i: 0 }));
    for (let rodada = 0; rodada < 3 && pendentes.length; rodada++) {
      const res = await capas(pendentes.map((x) => x.p.wiki[x.i]));
      const prox = [];
      pendentes.forEach((x) => {
        const r = res[x.p.wiki[x.i]];
        if (r) achadas[x.p.id] = r;
        else if (x.p.wiki[x.i + 1]) prox.push({ p: x.p, i: x.i + 1 });
      });
      pendentes = prox;
    }
    return achadas;
  }
  async function fotosDoClima(c) {
    const chave = 'clima:' + c.id;
    const salvo = doCache(chave);
    if (salvo) return salvo;
    const lugares = A.lugares.filter((p) => p.clima === c.id).sort((a, b) => (a.tipo === 'hotel') - (b.tipo === 'hotel'));
    const achadas = await capasDosLugares(lugares);
    let cred = {};
    try { cred = await creditos(Object.values(achadas).map((a) => a.arquivo)); } catch (e) { /* segue sem créditos detalhados */ }
    const vistas = new Set();
    const fotos = lugares.filter((p) => achadas[p.id] && !vistas.has(achadas[p.id].src) && vistas.add(achadas[p.id].src)).map((p) => {
      const a = achadas[p.id];
      const cr = cred[a.arquivo] || {};
      return { src: a.src, lugar: p.id, nome: p.nome, autor: cr.autor || '', licenca: cr.licenca || '', pagina: cr.pagina || paginaArquivo(a.arquivo) };
    });
    if (fotos.length) noCache(chave, fotos);
    return fotos;
  }

  const RUIM = /\b(map|maps|plan|logo|flag|seal|icon|chart|symbol|emblem|stamp|sign)\b|locator|location|coat of arms|wappen|diagram|signature|collage|montage|\.svg/i;
  const LIVRE = /cc|creative commons|public domain|pd|gfdl|attribution|no restrictions/i;
  async function fotosDoLugar(p) {
    const chave = 'lugar:' + p.id;
    const salvo = doCache(chave);
    if (salvo) return salvo;
    let fotos = [];
    for (const titulo of p.wiki) {
      try {
        const [capa, j] = await Promise.all([
          capas([titulo]).catch(() => ({})),
          wiki({ action: 'query', generator: 'images', gimlimit: '60', titles: titulo, prop: 'imageinfo', iiprop: 'url|mime|size|extmetadata', iiurlwidth: '1280', iiextmetadatafilter: 'Artist|LicenseShortName' })
        ]);
        const paginas = (j.query && j.query.pages) || [];
        const itens = paginas.map((pg) => {
          const ii = pg.imageinfo && pg.imageinfo[0];
          if (!ii || !/jpe?g|webp/i.test(ii.mime || '')) return null;
          if ((ii.width || 0) < 900 || (ii.height || 0) < 500) return null;
          const r = ii.width / ii.height;
          if (r < 1.15 || r > 2.6 || RUIM.test(pg.title)) return null;
          const em = ii.extmetadata || {};
          const licenca = (em.LicenseShortName && em.LicenseShortName.value) || '';
          if (!LIVRE.test(licenca)) return null;
          return { arquivo: pg.title, src: ii.thumburl || ii.url, autor: textoPuro(em.Artist && em.Artist.value), licenca, pagina: ii.descriptionurl, lugar: p.id, nome: p.nome };
        }).filter(Boolean);
        const cv = capa[titulo];
        if (cv) {
          const norm = (s) => s.replace(/_/g, ' ').toLowerCase();
          const i = itens.findIndex((x) => norm(x.arquivo) === norm(cv.arquivo));
          if (i > 0) itens.unshift(itens.splice(i, 1)[0]);
          else if (i < 0) itens.unshift({ arquivo: cv.arquivo, src: cv.src, autor: '', licenca: '', pagina: paginaArquivo(cv.arquivo), lugar: p.id, nome: p.nome });
        }
        fotos = itens.slice(0, 12);
        if (fotos.length >= 3) break;
      } catch (e) { /* tenta o próximo título */ }
    }
    if (fotos.length) noCache(chave, fotos);
    return fotos;
  }

  /* ---------- carrossel ---------- */
  const creditoTexto = (f) => (f.autor || 'Wikimedia Commons') + (f.licenca ? ' · ' + f.licenca : '');
  function carrossel(fotos, rotulo) {
    const trilho = h('div', { class: 'trilho', tabindex: '0', 'aria-label': rotulo });
    const pontos = h('div', { class: 'pontos', 'aria-hidden': 'true' });
    const wrap = h('div', { class: 'carrossel', role: 'region', 'aria-roledescription': 'carrossel', 'aria-label': rotulo }, trilho);
    const ir = (d) => trilho.scrollBy({ left: d * trilho.clientWidth, behavior: reduz ? 'auto' : 'smooth' });
    const ant = h('button', { class: 'nav ant', type: 'button', 'aria-label': 'Foto anterior', onclick: () => ir(-1) }, ic('ant'));
    const prox = h('button', { class: 'nav prox', type: 'button', 'aria-label': 'Próxima foto', onclick: () => ir(1) }, ic('prox'));
    function atualizar() {
      const n = trilho.children.length;
      if (!n) { wrap.remove(); return; }
      const i = Math.round(trilho.scrollLeft / Math.max(1, trilho.clientWidth));
      if (pontos.children.length !== n) pontos.replaceChildren(...Array.from({ length: n }, () => h('span')));
      Array.from(pontos.children).forEach((s, k) => s.classList.toggle('on', k === i));
      ant.disabled = i <= 0;
      prox.disabled = i >= n - 1;
      wrap.classList.toggle('unica', n < 2);
    }
    fotos.forEach((f, i) => {
      const img = h('img', { src: f.src, alt: f.nome, loading: i === 0 ? 'eager' : 'lazy', decoding: 'async' });
      const fig = h('figure', { class: 'slide' }, img,
        h('figcaption', null, h('span', { class: 'onde' }, f.nome),
          h('a', { href: f.pagina, target: '_blank', rel: 'noopener', title: 'Foto: ' + creditoTexto(f) }, creditoTexto(f))));
      img.addEventListener('error', () => { fig.remove(); atualizar(); });
      trilho.append(fig);
    });
    wrap.append(ant, prox, pontos);
    trilho.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); }
    });
    let espera = 0;
    trilho.addEventListener('scroll', () => { clearTimeout(espera); espera = setTimeout(atualizar, 80); }, { passive: true });
    requestAnimationFrame(atualizar);
    return wrap;
  }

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
  }, { rootMargin: '400px 0px' }) : null;
  const quandoVisivel = (el, fn) => { if (!io) { fn(); return; } tarefas.set(el, fn); io.observe(el); };

  /* ---------- climas e lugares ---------- */
  const ROT_TIPO = { print: 'dos seus prints', procurar: 'para procurar', aposta: 'aposta, sem veredito', musica: 'da sua música', forza: 'paisagem real', hotel: 'hotel' };
  const rotuloLugar = (p) => p.nome + (marcados[p.id] === 'quero' ? ', quero ir' : marcados[p.id] === 'fui' ? ', já fui' : '');
  const classeChip = (p) => 'chip' + (p.tipo === 'hotel' ? ' hotel' + (p.marca === 'Ritz-Carlton Reserve' ? ' reserve' : '') : '');
  const chipLugar = (p) => h('button', { class: classeChip(p), type: 'button', 'data-lugar': p.id, 'data-st': marcados[p.id] || '', 'aria-label': rotuloLugar(p), onclick: () => abrirLugar(p) }, p.curto || p.nome);
  function atualizarChips() {
    $$('[data-lugar]').forEach((b) => {
      const p = lugarPor[b.dataset.lugar];
      b.dataset.st = marcados[p.id] || '';
      b.setAttribute('aria-label', rotuloLugar(p));
    });
  }

  function cardClima(c) {
    const doClima = A.lugares.filter((p) => p.clima === c.id);
    const lugares = doClima.filter((p) => p.tipo !== 'hotel');
    const hoteis = doClima.filter((p) => p.tipo === 'hotel');
    const l = c.listas.length ? listaPor[c.listas[0]] : null;
    const a0 = l ? ancorasDe(l)[0] : null;
    const midia = h('div', { class: 'midia luz-' + c.id });
    const art = h('article', { class: 'clima', id: 'clima-' + c.id, style: '--cor:' + c.cor },
      midia,
      h('div', { class: 'cx' },
        h('h3', null, c.nome),
        h('p', { class: 'd' }, c.descricao),
        h('dl', null,
          h('div', null, h('dt', { class: 'rot' }, c.printsRot || 'dos seus prints'), h('dd', null, c.prints)),
          h('div', null, h('dt', { class: 'rot' }, 'lugares'), h('dd', null, h('div', { class: 'chips' }, lugares.map(chipLugar)))),
          hoteis.length ? h('div', null, h('dt', { class: 'rot' }, 'hotéis'), h('dd', null, h('div', { class: 'chips' }, hoteis.map(chipLugar)))) : null,
          l ? h('div', null, h('dt', { class: 'rot' }, 'trilha'), h('dd', null, h('a', { href: '#t-' + l.id }, a0 ? a0.t + ', de ' + a0.a : l.titulo))) : null),
        h('div', { class: 'acoes' },
          l ? acaoLista(l, 'Tocar o clima') : h('span', { class: 'sem' }, 'Trilha em aberto'),
          h('button', { class: 'btn', type: 'button', onclick: () => abrirCena(c) }, 'Modo cena'))));
    quandoVisivel(art, async () => {
      try {
        const fotos = await fotosDoClima(c);
        if (fotos.length) midia.append(carrossel(fotos, 'Fotos de ' + c.nome));
      } catch (e) { /* fica a luz do clima */ }
    });
    return art;
  }
  $('#grade-climas').append(...A.climas.map(cardClima));
  $('#agora-chips').append(...A.lugares.filter((p) => p.agora).map(chipLugar));

  /* ---------- trilhas e votos ---------- */
  function linhaFaixa(f, l) {
    const voto = (valor, rot, icone, cls) => h('button', { class: 'v ' + cls, type: 'button', 'aria-pressed': 'false', 'aria-label': rot + ': ' + f.t + ', ' + f.a, onclick: () => votar(f.id, valor) }, ic(icone));
    const miolo = [h('span', { class: 't' }, f.t), h('span', { class: 'a' }, f.a), f.de ? h('span', { class: 'de' }, f.de) : null];
    const info = f.sp
      ? h('button', { class: 'info', type: 'button', onclick: () => tocarFaixa(f, l.titulo) }, miolo)
      : h('a', { class: 'info', href: urlFaixa(f), target: '_blank', rel: 'noopener' }, miolo);
    return h('li', { 'data-id': f.id },
      botaoPlay(f, l.titulo), info,
      voto(1, 'Curti', 'coracao', 's'), voto(-1, 'Não é isso', 'xis', 'n'),
      h('a', { class: 'ext', href: urlFaixa(f), target: '_blank', rel: 'noopener', 'aria-label': 'Abrir ' + f.t + ' no Spotify' }, ic('ext')));
  }
  function blocoLista(l) {
    const ancs = ancorasDe(l);
    return h('div', { class: 'bloco', id: 't-' + l.id },
      h('p', { class: 'rot' }, l.rot),
      h('h3', null, l.simples ? l.titulo : h('i', null, l.titulo), l.subtitulo ? (l.subtitulo.startsWith('e ') ? ' ' : ', ') + l.subtitulo : null),
      ancs.map((a) => h('p', { class: 'quem' }, botaoPlay(a, 'sua faixa'), h('span', null, ancs.length > 1 ? 'sua: ' + a.t + ', de ' + a.a : 'sua faixa, de ' + a.a))),
      l.climas.length ? h('div', { class: 'chips' }, l.climas.map((id) => h('a', { class: 'chip', href: '#clima-' + id, style: '--cor:' + climaPor[id].cor }, h('span', { class: 'ponto' }), climaPor[id].nome))) : null,
      h('p', { class: 'n' }, l.nota),
      h('div', { class: 'acoes' }, acaoLista(l, 'Tocar a lista'),
        playlists[l.id] ? h('a', { class: 'btn', href: 'https://open.spotify.com/playlist/' + playlists[l.id], target: '_blank', rel: 'noopener' }, 'Playlist no Spotify', ic('ext')) : null),
      h('ul', { class: 'faixas' }, l.faixas.map((f) => linhaFaixa(f, l))),
      h('p', { class: 'msg-vazio' }, 'Nenhuma faixa desta lista neste filtro.'));
  }
  $('#listas').append(...A.listas.map(blocoLista));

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
      li.hidden = !(filtro === 'todas' || (filtro === 'curtidas' && v === 1) || (filtro === 'sem' && v === 0) || (filtro === 'fora' && v === -1));
    });
    $$('.bloco').forEach((b) => b.classList.toggle('vazio', !b.querySelector('.faixas li:not([hidden])')));
    atualizarVeredito();
  }
  $$('.filtro button').forEach((b) => b.addEventListener('click', () => {
    filtro = b.dataset.f;
    $$('.filtro button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    pintarVotos();
  }));

  /* ---------- veredito e backup ---------- */
  function nomeFaixa(id) {
    for (const l of A.listas) {
      const f = l.faixas.find((x) => x.id === id);
      if (f) return f.t + ' (' + f.a + ')';
    }
    return null;
  }
  function resumo() {
    const sim = [], nao = [], quero = [], fui = [];
    Object.entries(votos).forEach(([id, v]) => { const n = nomeFaixa(id); if (n) (v === 1 ? sim : nao).push(n); });
    Object.entries(marcados).forEach(([id, s]) => { const p = lugarPor[id]; if (p) (s === 'quero' ? quero : fui).push(p.nome); });
    const linha = (rot, xs) => rot + ': ' + (xs.length ? xs.join('; ') : 'nada ainda');
    return { sim, nao, quero, fui, texto: ['Meu veredito do atlas', linha('Curti', sim), linha('Não é isso', nao), linha('Quero ir', quero), linha('Já fui', fui)].join('\n') };
  }
  function atualizarVeredito() {
    const r = resumo();
    const total = A.listas.reduce((s, l) => s + l.faixas.length + ancorasDe(l).length, 0);
    const nHoteis = A.lugares.filter((p) => p.tipo === 'hotel').length;
    $('#contagem').replaceChildren(...[['curtidas', r.sim.length], ['fora', r.nao.length], ['quero ir', r.quero.length], ['já fui', r.fui.length]]
      .map(([k, v]) => h('div', null, h('dt', { class: 'rot' }, k), h('dd', null, String(v)))));
    $('#resumo').textContent = (A.lugares.length - nHoteis) + ' lugares · ' + nHoteis + ' hotéis · ' + total + ' faixas · ' + r.sim.length + (r.sim.length === 1 ? ' curtida' : ' curtidas');
    $('#v-copiar').disabled = !(r.sim.length || r.nao.length || r.quero.length || r.fui.length);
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
    const dados = { app: 'atlas-de-paisagens', versao: 1, data: new Date().toISOString(), votos, lugares: marcados };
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
      Object.entries(j.lugares || {}).forEach(([k, v]) => { if (v === 'quero' || v === 'fui') marcados[k] = v; });
      ls.gravar(K.votos, votos);
      ls.gravar(K.lugares, marcados);
      pintarVotos();
      atualizarChips();
      $('#v-estado').textContent = 'Backup importado.';
    } catch (err) {
      $('#v-estado').textContent = 'Esse arquivo não é um backup do atlas. Use o arquivo que o botão Baixar backup gera.';
    }
    e.target.value = '';
  });

  /* ---------- ficha do lugar ---------- */
  const D = $('#lugar');
  let lugarAberto = null;
  function pintarStatus() {
    const s = lugarAberto && marcados[lugarAberto.id];
    $('#st-quero').setAttribute('aria-pressed', String(s === 'quero'));
    $('#st-fui').setAttribute('aria-pressed', String(s === 'fui'));
  }
  function marcar(s) {
    if (!lugarAberto) return;
    if (marcados[lugarAberto.id] === s) delete marcados[lugarAberto.id];
    else marcados[lugarAberto.id] = s;
    ls.gravar(K.lugares, marcados);
    pintarStatus();
    atualizarChips();
    atualizarVeredito();
  }
  $('#st-quero').addEventListener('click', () => marcar('quero'));
  $('#st-fui').addEventListener('click', () => marcar('fui'));
  $('#lugar-fechar').addEventListener('click', () => D.close());
  D.addEventListener('click', (e) => { if (e.target === D) D.close(); });
  D.addEventListener('close', () => { lugarAberto = null; });

  async function abrirLugar(p) {
    const c = climaPor[p.clima];
    lugarAberto = p;
    $('#lugar-nome').textContent = p.nome;
    $('#lugar-onde').textContent = p.onde;
    const nota = $('#lugar-nota');
    nota.textContent = p.nota || '';
    nota.hidden = !p.nota;
    $('#lugar-tipo').textContent = [p.tipo === 'hotel' ? p.marca : ROT_TIPO[p.tipo], p.forza ? nomeForza(p.forza) : null, p.agora ? 'dá para ver este ano' : null].filter(Boolean).join(' · ');
    const cc = $('#lugar-clima');
    cc.replaceChildren(h('span', { class: 'ponto' }), c.nome);
    cc.style.setProperty('--cor', c.cor);
    cc.onclick = () => {
      D.close();
      const alvo = document.getElementById('clima-' + c.id);
      if (alvo) alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    };
    const q = encodeURIComponent(p.tipo === 'hotel' ? p.nome : p.nome + ', ' + p.onde);
    $('#lk-mapa').href = 'https://www.google.com/maps/search/?api=1&query=' + q;
    $('#lk-img').href = 'https://www.google.com/search?tbm=isch&q=' + q;
    const wk = $('#lk-wiki');
    if (p.tipo === 'hotel') { wk.textContent = 'Procurar o hotel'; wk.href = 'https://www.google.com/search?q=' + q; }
    else { wk.textContent = 'Wikipedia'; wk.href = 'https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(p.wiki[0]); }
    pintarStatus();
    const midia = $('#lugar-midia');
    midia.className = 'lugar-midia luz-' + c.id;
    midia.replaceChildren(h('p', { class: 'aviso' }, 'Buscando fotos…'));
    if (!D.open) D.showModal();
    try {
      const fotos = await fotosDoLugar(p);
      if (lugarAberto !== p) return;
      midia.replaceChildren(fotos.length
        ? carrossel(fotos, 'Fotos de ' + p.nome)
        : h('p', { class: 'aviso' }, 'Não achei fotos livres deste lugar. O link Mais fotos abre a busca de imagens.'));
    } catch (e) {
      if (lugarAberto === p) midia.replaceChildren(h('p', { class: 'aviso' }, 'Não deu para carregar as fotos agora. Tente de novo mais tarde.'));
    }
  }

  /* ---------- mapa ---------- */
  function montarMapa() {
    const el = $('#mapa-el');
    if (!window.L) { el.replaceChildren(h('p', { class: 'aviso' }, 'O mapa não carregou. Confira a conexão e recarregue a página.')); return; }
    const mapa = L.map(el, { scrollWheelZoom: false, worldCopyJump: true });
    // Mapa base do OpenStreetMap, escurecido por CSS (.mapa-escuro). A CARTO passou a exigir chave.
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19, className: 'mapa-escuro'
    }).addTo(mapa);
    const grupos = {};
    const todos = [];
    const juntar = (k, m) => { (grupos[k] = grupos[k] || []).push(m); };
    A.lugares.forEach((p) => {
      const c = climaPor[p.clima];
      const m = p.tipo === 'hotel'
        ? L.marker([p.lat, p.lng], { title: p.nome, icon: L.divIcon({ className: 'pin-hotel' + (p.marca === 'Ritz-Carlton Reserve' ? ' reserve' : ''), html: '<span style="background:' + c.cor + '"></span>', iconSize: [18, 18], iconAnchor: [9, 9] }) })
        : L.circleMarker([p.lat, p.lng], { radius: 7, color: p.forza ? '#ffffff' : '#0a141d', weight: 2, fillColor: c.cor, fillOpacity: 0.95, bubblingMouseEvents: false });
      m.bindTooltip(p.curto || p.nome, { direction: 'top', offset: [0, -8] });
      m.on('click', () => abrirLugar(p));
      m.addTo(mapa);
      todos.push(m);
      juntar(c.id, m);
      if (p.tipo === 'hotel') juntar('_hoteis', m);
      if (p.forza) juntar('_forza', m);
    });
    const ver = (lista) => { if (lista && lista.length) mapa.fitBounds(L.featureGroup(lista).getBounds(), { padding: [30, 30], maxZoom: 7 }); };
    ver(todos);
    $('#legenda').append(
      h('button', { class: 'chip', type: 'button', onclick: () => ver(todos) }, 'Todos'),
      h('button', { class: 'chip hotel reserve', type: 'button', onclick: () => ver(grupos._hoteis) }, 'Hotéis'),
      h('button', { class: 'chip forza', type: 'button', onclick: () => ver(grupos._forza) }, 'Forza'),
      ...A.climas.map((c) => h('button', { class: 'chip', type: 'button', style: '--cor:' + c.cor, onclick: () => ver(grupos[c.id]) }, h('span', { class: 'ponto' }), c.nome)));
  }
  quandoVisivel($('#mapa'), montarMapa);

  /* ---------- para assistir ---------- */
  function montarAssistir() {
    const raiz = $('#assistir-el');
    const link = (texto, url) => h('a', { href: url, target: '_blank', rel: 'noopener' }, texto);
    A.assistir.forEach((g) => {
      raiz.append(h('p', { class: 'rot grupo' }, g.grupo), h('ul', { class: 'ver' }, g.itens.map((it) => h('li', null,
        h('p', { class: 'rot' }, it.onde),
        h('h3', null, it.url2 ? [link(it.nome.split(' e ')[0], it.url), ' e ', link(it.url2[0], it.url2[1])] : link(it.nome, it.url)),
        h('p', null, it.texto),
        it.extra ? h('p', { class: 'por' }, it.extra) : null,
        it.comece ? h('p', { class: 'por' }, 'Comece por ', it.comece.map((c, i) => [i ? (i === it.comece.length - 1 ? ' e ' : ', ') : '', link(c[0], c[1])]), '.') : null))));
    });
  }
  montarAssistir();

  /* ---------- playlists para tocar direto ---------- */
  function montarExplorar() {
    const raiz = $('#explorar-el');
    if (!raiz || !A.explorar) return;
    raiz.append(...A.explorar.map((pl) => h('li', null,
      h('div', { class: 'pl-info' },
        h('span', { class: 't' }, pl.nome),
        h('span', { class: 'a' }, 'de ' + pl.dono),
        h('span', { class: 'de' + (pl.ok ? ' ok' : '') }, pl.ok ? 'você aprovou' : 'para testar')),
      h('button', { class: 'btn primario', type: 'button', onclick: () => carregar('playlist', pl.id, 'playlist', pl.nome) }, ic('play'), 'Tocar'),
      h('a', { class: 'ext', href: 'https://open.spotify.com/playlist/' + pl.id, target: '_blank', rel: 'noopener', 'aria-label': 'Abrir ' + pl.nome + ' no Spotify' }, ic('ext')))));
  }
  montarExplorar();

  /* ---------- hotéis ---------- */
  function montarHoteis() {
    const raiz = $('#hoteis-el');
    if (!raiz) return;
    [['Ritz-Carlton Reserve', 'Os Reserve abertos hoje, os mais raros da marca.'], ['Ritz-Carlton', 'Os Ritz-Carlton que combinam com os seus climas.']].forEach(([marca, sub]) => {
      const lista = A.lugares.filter((p) => p.marca === marca);
      raiz.append(h('div', { class: 'grupo-hotel' },
        h('p', { class: 'rot' }, marca + ' · ' + lista.length),
        h('p', { class: 'sub' }, sub),
        h('ul', { class: 'hoteis' }, lista.map((p) => {
          const c = climaPor[p.clima];
          return h('li', null, h('button', { class: 'cartao-hotel', type: 'button', style: '--cor:' + c.cor, 'data-lugar': p.id, 'data-st': marcados[p.id] || '', 'aria-label': rotuloLugar(p), onclick: () => abrirLugar(p) },
            h('span', { class: 't' }, p.curto || p.nome),
            h('span', { class: 'a' }, p.onde),
            h('span', { class: 'clima-mini' }, h('span', { class: 'ponto' }), c.nome)));
        }))));
    });
  }
  montarHoteis();

  /* ---------- paisagens do Forza ---------- */
  function montarForza() {
    const raiz = $('#forza-el');
    if (!raiz || !A.forza) return;
    A.forza.forEach((g) => {
      const lugares = A.lugares.filter((p) => p.forza === g.id);
      raiz.append(h('div', { class: 'jogo' + (g.destaque ? ' destaque' : '') },
        h('p', { class: 'rot' }, g.ano + (g.destaque ? ' · ' + g.destaque : '')),
        h('h3', null, g.nome),
        h('p', { class: 'onde' }, g.onde),
        h('div', { class: 'chips' }, lugares.map(chipLugar))));
    });
  }
  montarForza();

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
    const l = c.listas.length ? listaPor[c.listas[0]] : null;
    if (l && temSom(l)) tocarLista(l);
    $('#cena-trilha').textContent = l ? (temSom(l) ? 'aperte o play do Spotify embaixo' : 'trilha: ' + (l.ancora ? l.ancora.t : l.titulo)) : 'trilha em aberto';
    $('#cena-sair').focus();
    acordar();
    travarTela();
    try {
      const extras = A.lugares.filter((p) => p.clima === c.id).flatMap((p) => doCache('lugar:' + p.id) || []);
      const vistas = new Set();
      const fotos = (await fotosDoClima(c)).concat(extras).filter((f) => !vistas.has(f.src) && vistas.add(f.src));
      if (C.el.hidden) return;
      C.fotos = fotos.slice(0, 30);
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

  /* ---------- início ---------- */
  pintarVotos();
  atualizarChips();
})();
