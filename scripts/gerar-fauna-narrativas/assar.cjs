// node assar.cjs <pasta com os .glb> <three> <meshoptimizer> <saida> [nomes]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [, , GL, TRES, MO, SAIDA, quais] = process.argv;
const html = `<script type=importmap>{"imports":{"three":"/three/build/three.module.js","three/":"/three/"}}</script><body style=margin:0><script type=module src=/pagina.js></script>`;
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { s.setHeader('content-type', 'text/html'); return s.end(html); } const f = u.startsWith('/three/') ? path.join(TRES, u.slice(7)) : u.startsWith('/mo/') ? path.join(MO, u.slice(4)) : u.startsWith('/gl/') ? path.join(GL, u.slice(4)) : path.join(__dirname, u); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); } if (f.endsWith('.js')) s.setHeader('content-type', 'text/javascript'); s.end(fs.readFileSync(f)); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const n of quais ? quais.split(',') : ['onca', 'raposa', 'capivara', 'coelho', 'garca', 'sapo', 'joaninha', 'pulgao']) {
    const p = await b.newPage({ viewport: { width: 1800, height: 440 } }); p.on('pageerror', e => console.log(n, e.message)); await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForFunction(() => window.assa);
    try {
      const r = await p.evaluate(async n => { const r = window.r = await window.assa(n); const w = Math.max(120, Math.min(400, Math.floor(1800 / Math.min(r.quadros, 14)))); await window.mostra(r, 0, w, 220); if (r.niveis[1]) await window.mostra(r, 1, w, 220); return r; }, n);
      await p.screenshot({ path: path.join(SAIDA, `ver-${n}.png`) });
      // Cada quadro guarda só o que mudou desde o anterior, byte alto separado do baixo: comprime para um terço.
      const partes = [], onde = []; let o = 0; const por = b => { partes.push(b); const i = o; o += b.length; return i; };
      const planos = a => { const b = Buffer.alloc(a.length * 2); for (let i = 0; i < a.length; i++) { b[i] = a[i] & 255; b[a.length + i] = (a[i] >> 8) & 255; } return b; };
      const deltas = (a, passo) => { const d = new Int16Array(a.length); for (let i = 0; i < a.length; i++) d[i] = i < passo ? (i < 3 ? a[i] : a[i] - a[i - 3]) : a[i] - a[i - passo]; return d; };
      for (const g of r.niveis) { const pos = Int16Array.from(g.pos, x => Math.round(Math.max(-1, Math.min(1, x / 1.6)) * 8191)), nor = Int16Array.from(g.nor, x => Math.round(x * 60)); onde.push({ v: g.v, t: g.tri.length / 3, i: por(planos(Uint16Array.from(g.tri))), u: por(planos(Uint16Array.from(g.uv, x => Math.round(Math.min(1, Math.max(0, x)) * 65535)))), p: por(planos(deltas(pos, g.v * 3))), n: por(planos(deltas(nor, g.v * 3))) }); }
      const cab = Buffer.from(JSON.stringify({ clipes: r.clipes, quadros: r.quadros, niveis: onde })), tam = Buffer.alloc(4); tam.writeUInt32LE(cab.length);
      fs.writeFileSync(path.join(SAIDA, `${n}.bin`), require('zlib').gzipSync(Buffer.concat([tam, cab, ...partes]), { level: 9 })); fs.writeFileSync(path.join(SAIDA, `${n}.png`), Buffer.from(r.foto.split(',')[1], 'base64')); fs.writeFileSync(path.join(SAIDA, `${n}.json`), JSON.stringify(r.credito ?? null));
      console.log(n, JSON.stringify(r.clipes), r.niveis.map(g => `v${g.v} t${g.tri.length / 3}`).join(' | '), 'alto', r.alto.toFixed(2), fs.statSync(path.join(SAIDA, `${n}.bin`)).size);
    } catch (e) { console.log(n, 'ERRO', e.message.slice(0, 900)); }
    await p.close();
  }
  await b.close(); srv.close();
});
