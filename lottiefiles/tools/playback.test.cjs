// pnpm test:playback packages the test build. Set LOTTIEFILES_TEST_ZIP to check an existing release ZIP.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const test = require('node:test');
const JSZip = require('jszip');
const postcss = require('postcss');
const puppeteer = require('puppeteer-core');

async function openBrowser(t) {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_BIN || 'google-chrome',
    headless: true,
    args: ['--disable-dev-shm-usage'],
  });
  t.after(() => browser.close());
  return browser;
}

test('the packaged editor stylesheet confines plugin and UI kit styles to LottieFiles', async t => {
  const zipPath = process.env.LOTTIEFILES_TEST_ZIP || '@lottiefiles/plugin-wordpress-test.zip';
  const release = await JSZip.loadAsync(fs.readFileSync(zipPath));
  const css = await release.file('lottiefiles/build/index.css').async('string');
  assert.match(css, /\.lf-avatar\b/u, 'the UI kit stylesheet ships in the editor CSS');
  assert.match(css, /\.lf-_lf-btn\.lf-primary\b/u, 'runtime button modifiers survive CSS pruning');
  assert.ok(css.includes('group-hover\\:lf-block'), 'the hover variant used by animation tiles survives');
  assert.doesNotMatch(css, /\.(?:lf-)?skew-y-12\b/u, 'unused plugin and UI kit utilities are pruned');
  postcss.parse(css).walkRules(rule => {
    if (rule.parent.type === 'atrule' && rule.parent.name.endsWith('keyframes')) return;
    for (const selector of rule.selectors) {
      assert.match(
        selector,
        /^:where\(\.lottiefiles-ui\)(?:\s|$)|^:where\(\.lottiefiles-ui,\s*\.lottiefiles-ui \*\)\./u,
        `Editor style escaped its scope: ${selector}`,
      );
    }
  });
  const browser = await openBrowser(t);
  const page = await browser.newPage();
  const picker = '<div class="picker_wrapper no_alpha"><div class="picker_alpha"></div></div>';
  await page.setContent(`
    <div class="lottiefiles-ui lf-flex"><div class="lf-flex"></div>${picker}</div>
    <div class="lf-flex"></div>${picker}
  `);
  await page.addStyleTag({ content: css });
  const displays = await page.$$eval('.lf-flex', elements => elements.map(el => getComputedStyle(el).display));
  assert.deepEqual(displays, ['flex', 'flex', 'block'], 'the same utility applies to the wrapper and its child only');

  const alphaControls = await page.$$eval('.picker_alpha', elements => elements.map(el => getComputedStyle(el).display));
  assert.deepEqual(alphaControls, ['none', 'block'], 'picker CSS is available inside the plugin only');
  for (const entry of ['index', 'lottiefiles-admin-settings-page']) {
    const js = await release.file(`lottiefiles/build/${entry}.js`).async('string');
    assert.ok(!js.includes('.picker_wrapper.no_alpha'), `${entry} contains the self-injecting picker stylesheet`);
  }
});

test('only registered blocks play, with local WASM and expressions disabled', async t => {
  const fixture = {
    v: '5.7.4',
    fr: 30,
    ip: 0,
    op: 60,
    w: 64,
    h: 64,
    assets: [],
    layers: [
      {
        ty: 1,
        ind: 1,
        ip: 0,
        op: 60,
        st: 0,
        sr: 1,
        sw: 64,
        sh: 64,
        sc: '#00cc33',
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
        },
      },
    ],
  };
  const expression = JSON.parse(JSON.stringify(fixture));
  const layer = expression.layers.find(item => item.ks?.o?.k > 0);
  assert.ok(layer, 'fixture has a visible layer');
  // A benign opacity expression would hide this layer if expressions were enabled.
  layer.ks.o.x = '$bm_rt = 0;';
  const zip = new JSZip();
  zip.file('manifest.json', JSON.stringify({ version: '1.0', animations: [{ id: 'test' }] }));
  zip.file('animations/test.json', JSON.stringify(fixture));
  const archive = await zip.generateAsync({ type: 'nodebuffer' });
  // This harmless state machine selects a red animation if activated. The block should show green.
  const machine = new JSZip();
  const red = { ...fixture, layers: [{ ...fixture.layers[0], sc: '#ff0000' }] };
  machine.file('manifest.json', JSON.stringify({
    version: '2', animations: [{ id: 'green' }, { id: 'red' }], stateMachines: [{ id: 'switchColor' }],
  }));
  machine.file('a/green.json', JSON.stringify(fixture));
  machine.file('a/red.json', JSON.stringify(red));
  machine.file('s/switchColor.json', JSON.stringify({
    initial: 'red', states: [{ name: 'red', type: 'PlaybackState', animation: 'red', autoplay: true, loop: true, transitions: [] }],
    inputs: [], interactions: [],
  }));
  const colorArchive = await machine.generateAsync({ type: 'nodebuffer' });
  // The image is a separate archive entry. Only the dotLottie asset resolver can supply its pixels.
  const imageAnimation = {
    ...fixture,
    w: 2,
    h: 2,
    assets: [{ id: 'square', w: 2, h: 2, u: 'images/', p: 'square.png', e: 0 }],
    layers: [{ ty: 2, ind: 1, ip: 0, op: 60, refId: 'square', ks: fixture.layers[0].ks }],
  };
  zip.file('animations/test.json', JSON.stringify(imageAnimation));
  zip.file('images/square.png', 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEElEQVR4nGP4z8AARAwQCgAf7gP9i18U1AAAAABJRU5ErkJggg==', { base64: true });
  const imageArchive = await zip.generateAsync({ type: 'nodebuffer' });
  const mounts = {
    original: { jsonSrc: fixture },
    expression: { jsonSrc: expression },
    archive: { src: '/animation.lottie' },
    passiveArchive: { src: '/colors.lottie', stateMachineId: 'switchColor' },
    remote: { src: '/animation.json' },
    hiddenControls: { src: '/animation.json', loopHack: '{"controls":null}' },
    click: { src: '/animation.json', interactivitymode: 'cursor', interactivitytype: 'click' },
    hover: { src: '/animation.json', interactivitymode: 'cursor', interactivitytype: 'hold' },
    scroll: { src: '/animation.json', interactivitymode: 'scroll', interactivitytype: 'seek' },
    imageArchive: { src: '/image.lottie' },
    broken: { src: '/missing.json' },
    bounce: { jsonSrc: fixture, loop: false, mode: 'bounce', speed: 3 },
    reverseBounce: { jsonSrc: fixture, loop: false, mode: 'bounce', direction: -1, speed: 3 },
  };
  const html =
    '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/plugin/src/player/controls.css"><lottie-player src="/unused.json"></lottie-player>' +
    '<div class="lottie" data-animation-path="/unused.json"></div><div class="bodymovin" data-animation-path="/unused.json"></div>' +
    Object.entries(mounts)
      .map(([id, config]) => {
        const settings = JSON.stringify({ width: 128, height: 128, autoplay: false, ...config })
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/</g, '&lt;');
        return `<div id="${id}" data-lottiefiles="${settings}"></div>`;
      })
      .join('') +
    '<div style="height:150vh"></div><script>window.lottieFilesMounts=' +
    JSON.stringify(Object.keys(mounts)) +
    ';</script><script src="/plugin/build/frontend-helper.js"></script>';
  const zipPath = process.env.LOTTIEFILES_TEST_ZIP || '@lottiefiles/plugin-wordpress-test.zip';
  const release = await JSZip.loadAsync(fs.readFileSync(zipPath));
  const wasm = release.file(/^lottiefiles\/build\/dotlottie-player\.[a-f0-9]+\.wasm$/);
  assert.equal(wasm.length, 1, 'the ZIP contains one compiled renderer in build/');
  const assets = new Map();
  for (const [entry, type] of [
    [release.file('lottiefiles/src/player/controls.css'), 'text/css'],
    [release.file('lottiefiles/build/frontend-helper.js'), 'application/javascript'],
    [wasm[0], 'application/wasm'],
  ]) {
    assert.ok(entry, 'required playback asset is present in the ZIP');
    assets.set(entry.name.replace('lottiefiles/', '/plugin/'), { type, bytes: await entry.async('nodebuffer') });
  }
  const requests = [];
  const server = http.createServer((req, res) => {
    requests.push(req.url);
    if (req.url === '/') return res.end(html);
    if (req.url === '/empty-registry') {
      return res.end('<!doctype html><script>window.lottieFilesMounts = {};</script><script src="/plugin/build/frontend-helper.js"></script>');
    }
    const asset = assets.get(req.url);
    if (asset) {
      res.setHeader('Content-Type', asset.type);
      return res.end(asset.bytes);
    }
    if (req.url === '/image.lottie') return res.end(imageArchive);
    if (req.url === '/colors.lottie') return res.end(colorArchive);
    if (req.url === '/animation.lottie') return res.end(archive);
    if (req.url === '/animation.json') return res.end(JSON.stringify(fixture));
    res.writeHead(404).end();
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const browser = await openBrowser(t);
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const external = [];
  page.on('request', req => {
    if (!req.url().startsWith('http://127.0.0.1:')) external.push(req.url());
  });
  await page.goto('http://127.0.0.1:' + server.address().port);
  const frames = Math.round(fixture.op - fixture.ip - 1);
  await page.waitForFunction(
    max =>
      ['original', 'expression', 'remote', 'archive', 'click', 'hover', 'scroll'].every(
        id => Number(document.querySelector('#' + id + ' input')?.max) === max,
      ),
    {},
    frames,
  );
  await page.waitForSelector('#broken [role=status]');
  const pixels = await page.evaluate(() =>
    ['original', 'expression', 'remote', 'archive'].map(id => {
      const canvas = document.querySelector('#' + id + ' canvas');
      const context = canvas.getContext('2d');
      return {
        image: canvas.toDataURL(),
        visible: context.getImageData(0, 0, canvas.width, canvas.height).data.some(x => x),
      };
    }),
  );
  assert.ok(pixels.every(result => result.visible && result.image === pixels[0].image));
  await page.$eval('#passiveArchive', node => node.scrollIntoView());
  await page.waitForFunction(() => Number(document.querySelector('#passiveArchive input')?.max) > 0);
  const defaultColor = await page.$eval('#passiveArchive canvas', async canvas => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const [red, green] = canvas.getContext('2d').getImageData(canvas.width / 2, canvas.height / 2, 1, 1).data;
    return { red, green };
  });
  assert.ok(defaultColor.green > defaultColor.red, 'the archive keeps its default animation');
  await page.$eval('#imageArchive', node => node.scrollIntoView());
  await page.waitForFunction(() => {
    const canvas = document.querySelector('#imageArchive canvas');
    if (!canvas?.width || !canvas.height) return false;
    const [r, g, b, a] = canvas.getContext('2d').getImageData(canvas.width / 2, canvas.height / 2, 1, 1).data;
    return r === 255 && g === 0 && b === 0 && a === 255;
  });
  await page.click('#click canvas');
  await page.waitForFunction(() => Number(document.querySelector('#click input').value) > 0);
  await page.hover('#hover canvas');
  await page.waitForFunction(() => Number(document.querySelector('#hover input').value) > 0);
  assert.equal(await page.$('#hiddenControls button'), null);
  const control = label => '#original button[aria-label="' + label + '"]';
  const icon = label => page.$eval(control(label) + ' svg path', node => node.getAttribute('d'));
  const playIcon = await icon('Play');
  await page.click(control('Play'));
  await page.waitForSelector(control('Pause'));
  assert.notEqual(await icon('Pause'), playIcon);
  await page.click(control('Pause'));
  await page.focus('#original input');
  await page.keyboard.press('End');
  assert.equal(await page.$eval('#original input', input => Number(input.value)), frames);
  assert.equal(await page.$eval('#original input', input => input.style.getPropertyValue('--lottiefiles-progress')), '100%');
  await page.focus(control('Stop'));
  await page.keyboard.press('Enter');
  assert.equal(await page.$eval('#original input', input => input.value), '0');
  assert.equal(await icon('Play'), playIcon);
  assert.equal(await page.$eval(control('Loop'), button => button.getAttribute('aria-pressed')), 'true');
  await page.click(control('Loop'));
  assert.equal(await page.$eval(control('Loop'), button => button.getAttribute('aria-pressed')), 'false');
  assert.equal(await page.$eval('#original [role="group"]', bar => getComputedStyle(bar).display), 'flex');
  await page.$eval('#scroll', node => node.scrollIntoView());
  await page.waitForFunction(() => Number(document.querySelector('#scroll input').value) > 0);
  for (const [id, reverse] of [['bounce', false], ['reverseBounce', true]]) {
    await page.$eval('#' + id, node => node.scrollIntoView({ block: 'center' }));
    await page.click('#' + id + ' button[aria-label="Play"]');
    await page.waitForFunction((id, reverse) => {
      const slider = document.querySelector('#' + id + ' input');
      return reverse ? slider.valueAsNumber < 10 : slider.valueAsNumber > 49;
    }, {}, id, reverse);
    await page.waitForSelector('#' + id + ' button[aria-label="Play"]');
    assert.equal(await page.$eval('#' + id + ' input', slider => slider.valueAsNumber), reverse ? frames : 0);
  }
  assert.ok(requests.some(url => /^\/plugin\/build\/dotlottie-player\..*\.wasm$/.test(url)));
  assert.ok(!requests.includes('/unused.json'));
  await page.goto('http://127.0.0.1:' + server.address().port + '/empty-registry');
  assert.equal(await page.$('canvas'), null);
  assert.deepEqual(external, []);
  assert.deepEqual(errors, []);
});
