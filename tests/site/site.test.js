import assert from 'node:assert/strict';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url)).replace(/\/$/, '');
const types = new Map([
  ['.html', 'text/html'], ['.css', 'text/css'], ['.js', 'text/javascript'],
  ['.jpg', 'image/jpeg'], ['.png', 'image/png'], ['.svg', 'image/svg+xml'],
  ['.json', 'application/json'], ['.woff2', 'font/woff2'], ['.pdf', 'application/pdf'],
]);
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = resolve(root, `.${pathname}`);
    if (file !== root && !file.startsWith(root + sep)) return res.writeHead(404).end();
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    if (!(await stat(file)).isFile()) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': types.get(extname(file)) ?? 'application/octet-stream' });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
});
let browser;
let base;

before(async () => {
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE });
});

after(async () => {
  await browser?.close();
  await new Promise((done) => server.close(done));
});

test('metadatos, casos y enlaces internos', async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  try {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`${base}/?lang=en`);
    await page.locator('.project-case summary').first().waitFor();
    assert.match(await page.title(), /Apple platforms developer/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    assert.equal(canonical, 'https://kisnner26.github.io/');
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), canonical);
    assert.equal(await page.locator('meta[name="twitter:title"]').getAttribute('content'), await page.title());
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.equal(schema['@graph'][0].jobTitle, 'Apple platforms developer');
    assert.equal(await page.locator('.project-case').count(), 6);

    const hrefs = await page.locator('a[href]').evaluateAll((links) => links.map((link) => link.href));
    for (const href of new Set(hrefs)) {
      const url = new URL(href);
      if (url.origin !== base) continue;
      const response = await page.request.head(url.href);
      assert.equal(response.status(), 200, url.pathname);
      if (url.pathname === '/' && url.hash) {
        assert.ok(await page.evaluate((id) => document.getElementById(id) !== null, url.hash.slice(1)), url.hash);
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test('navegación por teclado y foco móvil', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  try {
    await page.goto(`${base}/?lang=en`);
    const menu = page.locator('.nav-menu');
    await menu.focus();
    await page.keyboard.press('Enter');
    assert.equal(await menu.getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    assert.equal(await menu.evaluate((element) => element === document.activeElement), true);

    await page.keyboard.press('Enter');
    await page.locator('#nav-links a[href="#proyectos"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => location.hash === '#proyectos');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'proyectos');

    const lang = page.locator('.nav-btn--lang');
    await lang.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('html').getAttribute('lang'), 'es');
    assert.equal(await lang.evaluate((element) => element === document.activeElement), true);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'dark');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  } finally {
    await page.close();
  }
});
