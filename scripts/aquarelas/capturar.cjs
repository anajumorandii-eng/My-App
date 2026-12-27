/**
 * Fotografa um ato das cenas 3D de Humanas e Linguagens, sem interface, para virar
 * aquarela em `pintar.sh`.
 *
 * node scripts/aquarelas/capturar.cjs <endereço do app> <pasta> <lista.txt>
 * Cada linha da lista: `<id do resumo> [ato, a partir de 0]`. Sem ato, usa o do meio;
 * com `todos`, grava cada ato em `<id>@<ato>.png`, para escolher o mais bonito.
 */
const { readFileSync, existsSync } = require('node:fs');
const { chromium } = require('playwright');

const [, , base, pasta, lista] = process.argv;
const fila = readFileSync(lista, 'utf8').trim().split('\n').map(linha => linha.trim().split(/\s+/));

async function operario() {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await context.addInitScript(() => localStorage.setItem('juju_onboarding', 'true'));
  for (let item; (item = fila.shift());) {
    const [id, ato] = item;
    const saida = `${pasta}/${id}.png`;
    if (ato !== 'todos' && existsSync(saida)) continue;
    const page = await context.newPage();
    page.setDefaultTimeout(60_000);
    page.on('pageerror', erro => console.log(id, 'ERRO', erro.message));
    try {
      await page.goto(`${base}/visual?summary=${id}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.nv-palco canvas');
      const atos = page.locator('.nv-linha button');
      const total = await atos.count();
      const escolhidos = ato === 'todos' ? [...Array(total).keys()] : [ato === undefined ? Math.floor(total / 2) : +ato];
      for (const n of escolhidos) {
        await atos.nth(n).click();
        await page.waitForTimeout(4500);
        const limpa = await page.addStyleTag({ content: 'body *{visibility:hidden!important} .nv-palco canvas{visibility:visible!important}' });
        await page.locator('.nv-palco canvas').screenshot({ path: ato === 'todos' ? `${pasta}/${id}@${n}.png` : saida });
        await limpa.evaluate(estilo => estilo.remove());
      }
      console.log(id, 'ok');
    } catch (erro) { console.log(id, 'FALHOU', erro.message.slice(0, 200)); }
    await page.close();
  }
  await browser.close();
}
Promise.all(Array.from({ length: +(process.env.OPERARIOS ?? 2) }, operario));
