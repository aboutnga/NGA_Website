import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { projects } from '../src/data/community-projects.ts';

const playwright = await import(process.env.NGA_PLAYWRIGHT_MODULE
  ? pathToFileURL(process.env.NGA_PLAYWRIGHT_MODULE).href
  : 'playwright');
const stateFile = resolve('public/data/project-previews.json');
const state = JSON.parse(await readFile(stateFile, 'utf8'));
const browser = await playwright.chromium.launch({
  headless: true,
  executablePath: process.env.NGA_CHROME_PATH || undefined,
});

try {
  for (const [name, url, filename] of projects) {
    const old = state[filename] || {};
    const checkedAt = new Date().toISOString();

    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    try {
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (!response?.ok()) throw Error('Website returned an error');
      await page.locator('body').waitFor({ timeout: 10000 });
      await page.waitForFunction(() => document.body.innerText.trim().length > 120, undefined, { timeout: 12000 });
      await page.evaluate(async () => {
        await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 3000))]);
        const visible = [...document.images].filter(img => {
          const rect = img.getBoundingClientRect();
          return rect.top < window.innerHeight && rect.bottom > 0;
        });
        await Promise.race([Promise.allSettled(visible.map(img => img.decode())), new Promise(resolve => setTimeout(resolve, 4000))]);
      });
      const content = await page.locator('body').innerText();
      if (/domain (?:is )?for sale|domain has expired|checking your browser|verify you are human|access denied/i.test(content)) {
        throw Error('Website is parked, blocked or unavailable');
      }
      if (filename === 'hallyu-apparel-latest.png' && !/hallyu/i.test(await page.title())) {
        throw Error('Hallyu website identity could not be verified');
      }
      // HumanityOverAI's homepage starts with an animated wordmark; capture the actual article images below it.
      if (filename === 'humanity-over-ai-latest.png') {
        const section = page.getByText('The cloud has a physical footprint.', { exact: false }).first();
        if (await section.count()) await section.scrollIntoViewIfNeeded();
      }
      await page.waitForTimeout(1800);
      const screenshot = await page.screenshot({ animations: 'disabled', timeout: 10000 });
      if (screenshot.length < 18000) throw Error('Preview appears blank');
      await writeFile(resolve('public/images/projects', filename), screenshot);
      state[filename] = { status: 'available', checkedAt, capturedAt: checkedAt };
      console.log(`${name}: refreshed`);
    } catch (error) {
      state[filename] = { status: 'unavailable', checkedAt, capturedAt: old.capturedAt || null };
      console.warn(`${name}: retained previous preview (${error.message})`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
await writeFile(stateFile, JSON.stringify(state, null, 2) + '\n');
