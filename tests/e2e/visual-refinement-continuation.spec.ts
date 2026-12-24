import { readFileSync } from 'node:fs';
const challengeLinks: Array<{ id: string; sectionTitle: string }> = JSON.parse(readFileSync('docs/refinamento-visual-613-desafio/challenge-links.json', 'utf8'));
import { expect, test } from '@playwright/test';
import { temNarrativa } from './fixtures/narrativas';

const chapters = [
  ['Linguagens', 'summary-gramatica-concordancia'],
  ['Filosofia', 'summary-filosofia-o-metodo-socratico-e-a-maieutica'],
  ['Geografia', 'summary-geografia-dinamica-climatica'],
  ['História', 'summary-historia-introducao-a-historia-e-primeiras-civilizacoes'],
] as const;

for (const [subject, id] of chapters.filter(([, id]) => !temNarrativa(id))) {
  test(`${subject}: condições comparáveis e câmera sob controle manual`, async ({ page }, testInfo) => {
    test.setTimeout(90_000);
    const activate = testInfo.project.name === 'ipad-webkit' ? 'tap' : 'click';
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('juju_onboarding', 'true'));
    await page.goto(`/visual?summary=${id}`, { waitUntil: 'domcontentloaded' });
    const lab = page.locator('.vs-chapter-spatial-supplement .vs-spatial-lab');
    await expect(lab).toBeVisible({ timeout: 90_000 });
    await lab.getByRole('button', { name: 'Guardar para comparar' }).click();
    const saved = lab.getByLabel('Condições guardadas');
    const current = lab.getByLabel('Condições atuais');
    const initial = await saved.innerText();
    const frozen = await lab.locator('.vs-spatial-reference-figure svg').innerHTML();
    const control = lab.getByRole('slider').first();
    await control.fill((await control.getAttribute('max'))!);
    await expect(current).toContainText('Alterado');
    await expect(saved).toHaveText(initial, { useInnerText: true });
    expect(await lab.locator('.vs-spatial-reference-figure svg').innerHTML()).toBe(frozen);

    await lab.getByRole('button', { name: 'Atualizar referência' }).click();
    await expect(current).not.toContainText('Alterado');
    const condition = await current.innerText();
    const reading = await lab.getByRole('status', { name: 'Leitura do modelo espacial' }).innerText();
    await lab.getByRole('img').focus();
    await page.keyboard.press('ArrowRight');
    await expect(lab.locator('.vs-spatial-comparison-guide')).toContainText('Somente o ponto de vista');
    await expect(current).toHaveText(condition, { useInnerText: true });
    await expect(lab.getByRole('status', { name: 'Leitura do modelo espacial' })).toHaveText(reading);

    // A rotação automática é testada sem movimento reduzido. A ação manual
    // precisa prevalecer também depois de callbacks de quadros subsequentes.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await lab.getByRole('button', { name: 'Girar o modelo' }).click();
    await expect(lab.getByRole('button', { name: 'Pausar giro' })).toHaveAttribute('aria-pressed', 'true');
    // Os controles de ponto de vista moram em "Personalizar cena", recolhido por padrão.
    await lab.getByRole('button', { name: 'Personalizar cena' }).click();
    await lab.getByRole('slider', { name: /Girar a vista/ }).fill('140');
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await expect(lab.getByRole('img')).toHaveAttribute('data-view-yaw', '140');
    await expect(lab.getByRole('button', { name: 'Girar o modelo' })).toHaveAttribute('aria-pressed', 'false');
    await expect(current).toHaveText(condition, { useInnerText: true });
    await lab.getByRole('button', { name: 'Reproduzir movimento' }).click();
    await expect(lab.getByRole('button', { name: 'Pausar movimento' })).toBeVisible();
    await lab.getByRole('button', { name: 'Girar o modelo' }).click();
    await expect(lab.getByRole('button', { name: 'Pausar giro' })).toHaveAttribute('aria-pressed', 'true');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(lab.getByRole('button', { name: 'Girar o modelo' })).toHaveAttribute('aria-pressed', 'false');
    await expect(lab.getByRole('button', { name: 'Reproduzir movimento' })).toBeVisible();
    const progress = lab.getByRole('region', { name: 'Manipular e observar' }).getByRole('slider').last();
    const paused = await progress.inputValue();
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await expect(progress).toHaveValue(paused);
    for (const width of [1440, 834, 390, 360]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
    await lab.getByRole('button', { name: 'Limpar comparação' }).click();
    await expect(lab.getByRole('button', { name: 'Guardar para comparar' })).toBeFocused();
    const section = challengeLinks.find(link => link.id === id)!;
    await page.getByRole('button', { name: 'Continuar na leitura' })[activate]();
    await expect(page.locator('#visual-chapter-reading')).toBeFocused();
    await page.getByRole('tab', { name: 'Testar', exact: true })[activate]();
    await page.getByLabel('Sua resposta', { exact: true }).fill('Hipótese para revisar');
    await page.getByRole('button', { name: 'Enviar para correção' }).click();
    await page.getByRole('button', { name: 'Revisar a leitura' })[activate]();
    await expect(page.locator('#visual-chapter-reading')).toBeFocused();
    await expect(page.getByRole('navigation', { name: 'Etapas do capítulo' }).locator('[aria-current="step"]')).toContainText(section.sectionTitle);
    await page.getByRole('tab', { name: 'Testar', exact: true }).click();
    await expect(page.getByLabel('Sua resposta', { exact: true })).toHaveValue('Hipótese para revisar');
    await expect(page.getByText('Você preservou:', { exact: true })).toBeVisible();
  });
}

// A história em atos ocupa o lugar do laboratório nesses capítulos: não há
// condição para guardar, mas a câmera manual, a largura e a volta à leitura
// continuam prometidas e são conferidas aqui.
for (const [subject, id] of chapters.filter(([, id]) => temNarrativa(id))) {
  test(`${subject}: história em atos sob controle manual`, async ({ page }, testInfo) => {
    test.setTimeout(150_000);
    const activate = testInfo.project.name === 'ipad-webkit' ? 'tap' : 'click';
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('juju_onboarding', 'true'));
    await page.goto(`/visual?summary=${id}`, { waitUntil: 'domcontentloaded' });
    const historia = page.locator(`[data-narrativa="${id}"]`);
    await expect(historia).toBeVisible({ timeout: 90_000 });
    const atos = historia.getByRole('navigation', { name: 'Linha do tempo da história' }).getByRole('button');
    const titulo = historia.locator('.nv-cabeca h2'), primeiro = await titulo.innerText();
    expect(await atos.count()).toBeGreaterThanOrEqual(4);

    // Mexer na câmera não troca de ato.
    await historia.getByRole('button', { name: 'Mais opções da cena' }).click();
    await historia.getByRole('button', { name: 'Girar cenário para a direita' }).click();
    await historia.getByRole('button', { name: 'Aproximar câmera' }).click();
    await expect(historia.getByRole('button', { name: 'Afastar câmera' })).toHaveAttribute('aria-pressed', 'true');
    await expect(titulo).toHaveText(primeiro, { useInnerText: true });

    await atos.nth(1).click();
    await expect(atos.nth(1)).toHaveAttribute('aria-current', 'step');
    await expect(titulo).not.toHaveText(primeiro, { useInnerText: true });
    await atos.last().click();
    await expect(historia.locator('.nv-fecho')).toBeVisible();

    for (const width of [1440, 834, 390, 360]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
    const section = challengeLinks.find(link => link.id === id)!;
    await page.getByRole('button', { name: 'Continuar na leitura' })[activate]();
    await expect(page.locator('#visual-chapter-reading')).toBeFocused();
    await page.getByRole('tab', { name: 'Testar', exact: true })[activate]();
    await page.getByLabel('Sua resposta', { exact: true }).fill('Hipótese para revisar');
    await page.getByRole('button', { name: 'Enviar para correção' }).click();
    await page.getByRole('button', { name: 'Revisar a leitura' })[activate]();
    await expect(page.locator('#visual-chapter-reading')).toBeFocused();
    await expect(page.getByRole('navigation', { name: 'Etapas do capítulo' }).locator('[aria-current="step"]')).toContainText(section.sectionTitle);
    await page.getByRole('tab', { name: 'Testar', exact: true }).click();
    await expect(page.getByLabel('Sua resposta', { exact: true })).toHaveValue('Hipótese para revisar');
    await expect(page.getByText('Você preservou:', { exact: true })).toBeVisible();
  });
}
