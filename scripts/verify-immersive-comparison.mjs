// Compara a mesma jornada nas três cenas; as capturas não aprovam o conteúdo editorial.
// CRIVO_URL=http://127.0.0.1:3049 CHROMIUM_PATH=<chrome> node scripts/verify-immersive-comparison.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, expect } from '@playwright/test';

const base = process.env.CRIVO_URL ?? 'http://127.0.0.1:3049';
const membranePilot = process.env.CRIVO_MEMBRANE_PILOT === '1';
const output = process.env.CRIVO_COMPARISON_OUTPUT ?? (membranePilot ? 'docs/visual/piloto-transporte-membrana' : 'docs/visual/comparativo-imersivas-2026-11-29/depois');
const smoke = process.env.CRIVO_SMOKE === '1';
const scenes = membranePilot ? [
  { name: 'membrana', id: 'summary-biologia-membranas-celulares', alternate: 'Sem ATP', result: '0', wrongStep: 2, wrong: 'A difusão de O₂' },
] : [
  { name: 'pcr', id: 'summary-biologia-biotecnologia', alternate: 'Sem primers', result: '00', wrongStep: 0, wrong: 'Quebra cada fita em pedaços' },
  { name: 'lenz', id: 'summary-fisica-inducao-eletromagnetica-lei-de-lenz', alternate: 'Ímã parado', result: 'i = 0', wrongStep: 3, wrong: 'Máxima, porque o fluxo é máximo' },
  { name: 'molecula', id: 'summary-quimica-geometria-molecular', alternate: 'CO₂, linear', result: 'μ = 0', wrongStep: 2, wrong: 'Abre' },
];
const profiles = smoke ? [[360, 800], [1024, 900]] : [[360, 800], [390, 844], [834, 1112], [1024, 900], [1440, 1000]];
const modes = smoke ? [['light', 'reduce']] : [['light', 'no-preference'], ['dark', 'no-preference'], ['light', 'reduce']];
await fs.mkdir(output, { recursive: true });
// O servidor carrega os módulos antes de abrir a porta; uma corrida de partida
// não deve ser registrada como falha das seis cenas/larguras seguintes.
for (let attempt = 0; ; attempt++) {
  try {
    const health = await fetch(new URL('/api/health', base), { signal: AbortSignal.timeout(2000) });
    if (health.ok) break;
  } catch { /* repete somente a espera pela partida */ }
  if (attempt >= 29) throw new Error(`Servidor indisponível em ${base}`);
  await new Promise(resolve => setTimeout(resolve, 300));
}
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] });
const results = [];
const captureStyle = 'body *:not(.crivo-immersion, .crivo-immersion *, :has(.crivo-immersion)) { visibility: hidden !important; }';

async function settleScene(page) {
  // A medição segue a pintura e o ResizeObserver, inclusive sob carga no Windows.
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
  });
}

async function movingFrames(scene) {
  return scene.evaluate(async el => {
    const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d'), heights = new Set();
    let emptyFrames = 0;
    for (let frame = 0; frame < 300; frame++) {
      await new Promise(requestAnimationFrame);
      // O timer observa também o ResizeObserver que roda após os callbacks de RAF.
      await new Promise(resolve => setTimeout(resolve, 0));
      heights.add(canvas.height);
      const pixel = ctx.getImageData(1, 1, 1, 1).data;
      if (pixel[0] + pixel[1] + pixel[2] === 0) emptyFrames++;
    }
    return { frames: 300, emptyFrames, heights: [...heights] };
  });
}

// Instrumentação apenas da conferência: mede os polos e legendas que não têm DOM.
function recordCanvasText() {
  window.__crivoCanvasText = new Map();
  const originalFill = CanvasRenderingContext2D.prototype.fillRect;
  CanvasRenderingContext2D.prototype.fillRect = function (x, y, width, height) {
    if (x === 0 && y === 0 && width > 100 && height > 100) window.__crivoCanvasText.set(this.canvas, []);
    return originalFill.call(this, x, y, width, height);
  };
  const originalText = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (text, x, y, ...rest) {
    if (/^(N|S|B induzido|face [NS])$/.test(text)) {
      const m = this.measureText(text), entries = window.__crivoCanvasText.get(this.canvas) ?? [];
      entries.push({ name: text, x: x - m.actualBoundingBoxLeft, y: y - m.actualBoundingBoxAscent, width: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, height: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent });
      window.__crivoCanvasText.set(this.canvas, entries);
    }
    return originalText.call(this, text, x, y, ...rest);
  };
}

// Refaz somente as imagens existentes, sem repetir ou sobrescrever as medidas.
// A barra fixa atravessava o recorte do elemento nas capturas mais altas que a tela.
if (process.env.CRIVO_CAPTURE_ONLY === '1') {
  const groups = new Map();
  for (const file of await fs.readdir(output)) {
    const match = /^(pcr|lenz|molecula|membrana)-(\d+)-(light|dark)-etapa-(\d)\.png$/.exec(file);
    if (!match) continue;
    const [, name, width, theme, phase] = match;
    const key = `${name}-${width}-${theme}`;
    const group = groups.get(key) ?? { name, width: Number(width), theme, files: [] };
    group.files.push({ file, phase: Number(phase) }); groups.set(key, group);
  }
  try {
    for (const group of groups.values()) {
      const sceneSpec = scenes.find(scene => scene.name === group.name);
      if (!sceneSpec) continue;
      const context = await browser.newContext({ viewport: { width: group.width, height: group.width < 641 ? 844 : 1000 }, locale: 'pt-BR', reducedMotion: 'reduce' });
      await context.addInitScript(theme => { localStorage.setItem('juju_onboarding', 'true'); localStorage.setItem('crivo_theme', theme); }, group.theme);
      const page = await context.newPage();
      await page.goto(`${base}/visual?summary=${sceneSpec.id}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      const scene = page.locator('.crivo-immersion'); await scene.waitFor({ timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      for (const { file, phase } of group.files) {
        await scene.locator('.cr-step').nth(phase - 1).click(); await settleScene(page);
        await scene.screenshot({ path: path.join(output, file), style: captureStyle });
      }
      console.log(`Capturas: ${group.name} ${group.width} ${group.theme}`);
      await context.close();
    }
  } finally { await browser.close(); }
  process.exit(0);
}

async function layout(page) {
  return page.locator('.crivo-immersion').evaluate(scene => {
    const selectors = { titulo: 'h2', assunto: '.cr-eyebrow', indicador: '.cr-indicator', gesto: '.cr-view-note', leitura: '.cr-temp', etiqueta: '.cr-label', ferramentas: '.cr-tools', texto: '.cr-copy', previsao: '.cr-predict' };
    const boxes = Object.entries(selectors).flatMap(([name, selector]) => {
      const el = scene.querySelector(selector);
      if (!el?.getClientRects().length || getComputedStyle(el).display === 'none') return [];
      const r = el.getBoundingClientRect();
      return [{ name, x: r.x, y: r.y, right: r.right, bottom: r.bottom, width: r.width, height: r.height }];
    });
    const collisions = [];
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      const width = Math.min(a.right, b.right) - Math.max(a.x, b.x);
      const height = Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y);
      if (width > 2 && height > 2) collisions.push({ pair: `${a.name} × ${b.name}`, width: Math.round(width), height: Math.round(height) });
    }
    const canvas = scene.querySelector('canvas'), origin = canvas.getBoundingClientRect();
    const canvasText = (window.__crivoCanvasText?.get(canvas) ?? []).map(box => ({ ...box, x: box.x + origin.x, y: box.y + origin.y }));
    const label = boxes.find(box => box.name === 'etiqueta');
    for (const box of canvasText) {
      const width = Math.min(label.right, box.x + box.width) - Math.max(label.x, box.x);
      const height = Math.min(label.bottom, box.y + box.height) - Math.max(label.y, box.y);
      if (width > 2 && height > 2) collisions.push({ pair: `etiqueta × canvas ${box.name}`, width, height });
    }
    return { overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), collisions, boxes, canvasText, theme: scene.dataset.tema };
  });
}

try {
  for (const sceneSpec of scenes) for (const [width, height] of profiles) for (const [theme, reducedMotion] of modes) {
    const row = { scene: sceneSpec.name, width, height, theme, reducedMotion, phases: [], errors: [], network: [], issues: [] };
    const context = await browser.newContext({ viewport: { width, height }, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', hasTouch: width < 1024, reducedMotion });
    await context.addInitScript(recordCanvasText);
    await context.addInitScript(theme => {
      localStorage.setItem('juju_onboarding', 'true');
      localStorage.setItem('crivo_theme', theme);
    }, theme);
    const page = await context.newPage();
    page.on('pageerror', error => row.errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') row.errors.push(message.text()); });
    page.on('response', response => { if (response.status() >= 400) row.network.push(`${response.status()} ${response.url()}`); });
    try {
      await page.goto(`${base}/visual?summary=${sceneSpec.id}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      const scene = page.locator('.crivo-immersion');
      await scene.waitFor({ timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      const steps = scene.locator('.cr-step');
      if (sceneSpec.name === 'lenz' && width === 360 && theme === 'light' && reducedMotion === 'no-preference') {
        row.motion = [];
        for (const index of [0, 3]) {
          await steps.nth(index).click(); await settleScene(page);
          const sampled = await movingFrames(scene);
          row.motion.push({ phase: index + 1, ...sampled });
          if (sampled.emptyFrames) row.issues.push(`animação etapa ${index + 1}: ${sampled.emptyFrames} quadros vazios`);
        }
        row.animationResizeObserved = row.motion.some(sampled => sampled.heights.length > 1);
        if (!row.animationResizeObserved) row.issues.push('amostra animada não exercitou mudança de altura');
        await steps.nth(0).click(); await settleScene(page);
      }
      const pause = scene.locator('.cr-motion').first();
      if (membranePilot && reducedMotion !== 'reduce') {
        await steps.nth(3).click();
        await settleScene(page);
        const canvas = scene.locator('canvas');
        const firstFrame = await canvas.evaluate(el => el.toDataURL());
        await page.waitForTimeout(180);
        row.animatedTransport = firstFrame !== await canvas.evaluate(el => el.toDataURL());
        if (!row.animatedTransport) row.issues.push('o ciclo da bomba não altera o desenho');
      }
      if (reducedMotion === 'reduce') await expect(pause).toBeDisabled();
      else await pause.click();
      for (let index = 0; index < 5; index++) {
        await steps.nth(index).click();
        await settleScene(page);
        const measured = await layout(page);
        if (sceneSpec.name === 'lenz' && measured.canvasText.length < 2) row.issues.push(`etapa ${index + 1}: polos não medidos`);
        row.phases.push({ phase: index + 1, reading: await scene.locator('.cr-temp-number').innerText(), ...measured });
        row.issues.push(...measured.collisions.map(item => `etapa ${index + 1}: ${item.pair}`));
        if (measured.overflow) row.issues.push(`etapa ${index + 1}: estouro ${measured.overflow}px`);
        const pilotRoutes = membranePilot && width === 390 && theme === 'light' && reducedMotion === 'no-preference' && [1, 2].includes(index);
        if (pilotRoutes || ((smoke || ([390, 1440].includes(width) && reducedMotion !== 'reduce')) && [0, 3, 4].includes(index)) || measured.collisions.length || (width === 1024 && index === 3 && reducedMotion === 'reduce')) {
          const file = `${sceneSpec.name}-${width}-${theme}-etapa-${index + 1}.png`;
          await scene.screenshot({ path: path.join(output, file), style: captureStyle });
        }
      }
      const comparisonFrame = membranePilot ? await scene.locator('canvas').evaluate(el => el.toDataURL()) : null;
      const alternate = scene.getByRole('button', { name: sceneSpec.alternate, exact: true });
      await alternate.click();
      await expect(scene.locator('.cr-temp-number')).toHaveText(sceneSpec.result);
      if (membranePilot) {
        await expect(alternate).toHaveAttribute('aria-pressed', 'true');
        await settleScene(page);
        row.alternate = await layout(page);
        row.issues.push(...row.alternate.collisions.map(item => `sem ATP: ${item.pair}`));
        const alternateFrame = await scene.locator('canvas').evaluate(el => el.toDataURL());
        if (comparisonFrame === alternateFrame) row.issues.push('retirar ATP não altera o desenho');
        if (width === 390 && theme === 'dark') {
          await scene.screenshot({ path: path.join(output, 'membrana-390-dark-sem-atp.png'), style: captureStyle });
        }
        await scene.getByRole('button', { name: 'Com ATP', exact: true }).click();
        await expect(scene.locator('.cr-temp-number')).toHaveText('3 : 2');
        await alternate.click();
      }
      await scene.locator('.cr-label').click();
      await expect(scene.locator('.cr-detail')).toBeVisible();
      await settleScene(page);
      const detail = await layout(page);
      row.issues.push(...detail.collisions.map(item => `detalhe: ${item.pair}`));
      row.detail = detail;
      await steps.nth(sceneSpec.wrongStep).click();
      await scene.getByRole('button', { name: sceneSpec.wrong, exact: true }).click();
      await expect(scene.getByRole('status')).toContainText('Não foi isso.');
      await settleScene(page);
      const feedback = await layout(page);
      row.feedback = feedback;
      row.issues.push(...feedback.collisions.map(item => `previsão: ${item.pair}`));
      await scene.locator('.cr-label').click();
      await expect(scene.locator('.cr-detail')).toBeVisible();
      await settleScene(page);
      row.feedbackWithDetail = await layout(page);
      row.issues.push(...row.feedbackWithDetail.collisions.map(item => `previsão com detalhe: ${item.pair}`));
      await steps.nth(0).click();
      // O teclado chega à câmera, sem depender de um gesto de arraste.
      const turn = scene.locator('.cr-tools button').first();
      await turn.focus();
      await settleScene(page);
      const frameBeforeTurn = await scene.locator('canvas').evaluate(el => el.toDataURL());
      await page.keyboard.press('Enter');
      await settleScene(page);
      row.keyboardTurnChangedFrame = frameBeforeTurn !== await scene.locator('canvas').evaluate(el => el.toDataURL());
      if (!row.keyboardTurnChangedFrame) row.issues.push('giro pelo teclado não altera o desenho');
      row.turned = await layout(page);
      row.issues.push(...row.turned.collisions.map(item => `giro pelo teclado: ${item.pair}`));
      await page.keyboard.press('Tab');
      await expect(scene.locator('.cr-tools button').nth(1)).toBeFocused();
      row.focus = await page.evaluate(() => { const css = getComputedStyle(document.activeElement); return `${css.outlineStyle} ${css.outlineWidth}`; });
      if (row.focus.startsWith('none')) row.issues.push('foco sem contorno');
      await scene.evaluate(el => el.scrollIntoView({ block: 'end' }));
      row.controls = await scene.locator('.cr-rail button, .cr-foot button').evaluateAll(buttons => buttons.map(button => {
        const r = button.getBoundingClientRect();
        return { text: button.textContent.trim(), width: r.width, height: r.height, reachable: button.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) };
      }));
      if (row.controls.some(control => !control.reachable)) row.issues.push('controle coberto ou fora da área visível no fim da cena');
      const canvas = scene.locator('canvas');
      const before = await canvas.evaluate(el => el.toDataURL());
      await page.waitForTimeout(160);
      row.frozenFrame = before === await canvas.evaluate(el => el.toDataURL());
      if (!row.frozenFrame) row.issues.push('pausa ou movimento reduzido altera o quadro');
      row.fonts = await page.evaluate(() => [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family));
      if (membranePilot) {
        const views = page.getByRole('group', { name: 'Vista do capítulo' });
        await views.getByRole('button', { name: 'Esquema', exact: true }).click();
        await expect(scene).toHaveCount(0);
        const cases = page.getByRole('group', { name: 'Transporte pela membrana' });
        await expect(cases).toBeVisible();
        await cases.getByRole('button', { name: 'Osmose', exact: true }).click();
        await expect(cases.getByRole('button', { name: 'Osmose', exact: true })).toHaveAttribute('aria-pressed', 'true');
        const closeInspector = page.getByRole('button', { name: 'Fechar inspetor', exact: true });
        if (await closeInspector.isVisible()) await closeInspector.click();
        await views.getByRole('button', { name: 'Cena 3D', exact: true }).click();
        await expect(scene).toBeVisible();
        row.osmosisInScheme = true;
      }
      await page.getByRole('button', { name: 'Continuar na leitura', exact: true }).click();
      await expect(page.locator('#visual-chapter-reading')).toBeFocused();
      row.readingHandoff = true;
      const reading = page.locator('#visual-chapter-reading');
      await reading.getByRole('navigation', { name: 'Etapas do capítulo' }).getByRole('button').last().click();
      await reading.getByRole('button', { name: /Testar o que aprendi/ }).click();
      await expect(page.getByRole('tab', { name: 'Testar', exact: true })).toHaveAttribute('aria-selected', 'true');
      await expect(scene).toHaveCount(0);
      await page.getByRole('tab', { name: 'Reconstruir', exact: true }).click();
      await expect(page.getByRole('tab', { name: 'Reconstruir', exact: true })).toHaveAttribute('aria-selected', 'true');
      row.studyModes = ['explorar', 'testar', 'reconstruir'];
      if (row.errors.length) row.issues.push('erro de execução/console');
      if (row.network.length) row.issues.push('resposta HTTP de erro');
    } catch (error) {
      row.issues.push(error.message);
    } finally {
      results.push(row);
      await fs.writeFile(path.join(output, 'medidas.json'), JSON.stringify({ base, results }, null, 2) + '\n');
      console.log(`${row.scene} ${width} ${theme} ${reducedMotion}: ${row.issues.length ? row.issues.join('; ') : 'OK'}`);
      await context.close();
    }
  }
} finally { await browser.close(); }
assert.equal(results.filter(row => row.issues.length).length, 0, `Há achados em ${output}/medidas.json`);
