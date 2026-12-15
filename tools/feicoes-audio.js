// Feições de áudio para comparar versões de uma mesma música (ex.: o "slowed" de um reel com a original).
// Roda no navegador: window.__feats(arrayBuffer) -> { dur, bpm: [[bpm, força]...], perfil: [96 números] }.
// bpm: pulsos mais fortes por autocorrelação do fluxo espectral (de 0,1 em 0,1 BPM).
// perfil: classes de altura em 1/8 de semitom (96 por oitava), a partir dos picos do espectro entre 200 e 3000 Hz.
// Uma versão desacelerada por um fator s tem BPM multiplicado por s e o perfil girado 96*log2(s) posições;
// a música certa é a que bate nas duas coisas ao mesmo tempo.
window.__feats = async (ab) => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const buf = await ctx.decodeAudioData(ab.slice(0));
  const sr = 22050;
  const off = new OfflineAudioContext(1, Math.ceil(buf.duration * sr), sr);
  const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
  const x = (await off.startRendering()).getChannelData(0);
  const fft = (re, im) => {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang), m = len >> 1;
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < m; k++) {
          const a = i + k, b = a + m;
          const br = re[b] * cr - im[b] * ci, bi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - br; im[b] = im[a] - bi; re[a] += br; im[a] += bi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  };
  const espectros = (N, H, fn) => {
    const win = new Float32Array(N).map((_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N));
    const re = new Float32Array(N), im = new Float32Array(N), mag = new Float32Array(N / 2);
    for (let s = 0; s + N <= x.length; s += H) {
      for (let i = 0; i < N; i++) { re[i] = x[s + i] * win[i]; im[i] = 0; }
      fft(re, im);
      for (let k = 0; k < N / 2; k++) mag[k] = Math.hypot(re[k], im[k]);
      fn(mag);
    }
  };
  // 1) pulso
  const Ho = 128, fps = sr / Ho, kmax = Math.floor(8000 / (sr / 1024));
  const env = []; let ant = null;
  espectros(1024, Ho, (mag) => {
    const lg = new Float32Array(kmax); let f = 0;
    for (let k = 1; k < kmax; k++) { lg[k] = Math.log(1 + 100 * mag[k]); if (ant) f += Math.max(0, lg[k] - ant[k]); }
    env.push(f); ant = lg;
  });
  const W = Math.round(fps * 0.5);
  const oe = env.map((v, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - W); j <= Math.min(env.length - 1, i + W); j++) { s += env[j]; n++; } return Math.max(0, v - s / n); });
  const ac = (lag) => { const L0 = Math.floor(lag), fr = lag - L0; let s = 0; for (let i = 0; i + L0 + 1 < oe.length; i++) s += oe[i] * (oe[i + L0] * (1 - fr) + oe[i + L0 + 1] * fr); return s; };
  const curva = [];
  for (let b = 55; b <= 190; b += 0.1) { let s = 0; for (let k = 1; k <= 4; k++) { const lag = k * 60 * fps / b; if (lag < oe.length - 2) s += ac(lag) / k; } curva.push([+b.toFixed(1), s]); }
  const mx = Math.max(...curva.map((c) => c[1]));
  const picos = curva.filter((c, i) => i > 0 && i < curva.length - 1 && c[1] >= curva[i - 1][1] && c[1] >= curva[i + 1][1]).sort((a, b) => b[1] - a[1]).slice(0, 4).map((c) => [c[0], +(c[1] / mx).toFixed(2)]);
  // 2) perfil de alturas em 96 partes por oitava
  const Np = 8192, perfil = new Float64Array(96), df = sr / Np;
  espectros(Np, 2048, (mag) => {
    let fmx = 0; for (let k = 1; k < Np / 2; k++) if (mag[k] > fmx) fmx = mag[k];
    for (let k = Math.ceil(200 / df); k < 3000 / df; k++) {
      const a = mag[k - 1], b = mag[k], c = mag[k + 1];
      if (b < a || b < c || b < fmx * 0.03) continue;
      const d = 0.5 * (a - c) / (a - 2 * b + c || 1e-9);
      const p = 96 * Math.log2((k + d) * df / 440);
      const q = ((p % 96) + 96) % 96, i0 = Math.floor(q), fr = q - i0;
      perfil[i0 % 96] += Math.sqrt(b) * (1 - fr); perfil[(i0 + 1) % 96] += Math.sqrt(b) * fr;
    }
  });
  const pm = Math.max(...perfil);
  return { dur: +buf.duration.toFixed(2), bpm: picos, perfil: [...perfil].map((v) => Math.round(99 * v / pm)) };
};
