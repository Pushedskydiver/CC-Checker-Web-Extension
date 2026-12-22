// Session 40 (22 December 2026): has a message crossed background.js's relay on Firefox? (F2, da-review-s37.md MATERIAL 1.)
// On each build: a listener page embedded in the tab beside the open checker, the background's own tabs.sendMessage
// (every frame, then frameId 0 as the control), getScreenshot sent by the embedded page, then two real picks through
// the product's own UI, updateScreenShot, and closeChecker. A second listener, in a top-level extension tab, is the
// control on `hasTab`: it hears the content script's direct copy, whose sender has a tab, where one is delivered.
import { open, install, newTab, switchTo, probe, results, reset, clickToolbar, log, sleep, WEB } from './lib.mjs';
const EL = 'element-6066-11e4-a52e-4f735466cecf';
const m = await open();
log('version', m.version);
await m.navigate('about:blank');
const A = (await m.cmd('WebDriver:GetWindowHandle')).value;
const B = await newTab(m);
const C = await newTab(m); await switchTo(m, A);
const inC = async (fn) => { await switchTo(m, C); const r = await fn(); await switchTo(m, A); return r; };
const inB = async (fn) => { await switchTo(m, B); const r = await fn(); await switchTo(m, A); return r; };
const find = async (value) => (await m.cmd('WebDriver:FindElement', { using: 'css selector', value })).value[EL];
const inFrame = async (css, fn) => { await m.cmd('WebDriver:SwitchToFrame', { element: await find(css) }); try { return await fn(); } finally { await m.cmd('WebDriver:SwitchToFrame', { id: null }); } };
const until = async (fn, ms = 3000) => { const t = Date.now(); for (;;) { const v = await fn(); if (v || Date.now() - t > ms) return v; await sleep(50); } };
const heard = () => inFrame('#pf', async () => JSON.parse(await m.exec(`return document.getElementById('out').textContent`)));
const app = () => inFrame('[data-cc-checker]', () => m.exec(`return { background: document.querySelector('input#background')?.value, foreground: document.querySelector('input#foreground')?.value }`));
const loupe = () => m.exec(`const w = document.querySelector('[data-cc-canvas-wrapper]'); return w ? getComputedStyle(w).display : 'no loupe'`);
const isLoupe = (v) => until(async () => (await loupe()) === v);
// What was heard since the last look.
let seen = 0;
const fresh = async (ms = 400) => { await sleep(ms); const h = await heard(); const r = h.slice(seen); seen = h.length; return r; };
const pointer = (x, y) => m.cmd('WebDriver:PerformActions', { actions: [{ type: 'pointer', id: 'mouse', parameters: { pointerType: 'mouse' }, actions: [
  { type: 'pointerMove', x: x - 5, y: y - 5, duration: 0 }, { type: 'pointerMove', x, y, duration: 50 }, { type: 'pause', duration: 100 }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }] }] });
// A Marionette click on a button of the checker; if it does nothing, a scripted click, and the log says which one worked.
const press = async (label, worked) => {
  const css = `button[aria-label="${label}"]`;
  const marionette = await inFrame('[data-cc-checker]', async () => m.cmd('WebDriver:ElementClick', { id: await find(css) }).then(() => 'sent', (e) => e.message));
  if (await worked()) return 'ElementClick';
  await inFrame('[data-cc-checker]', () => m.exec(`document.querySelector(arguments[0]).click()`, [css]));
  return (await worked()) ? `scripted click (ElementClick: ${marionette}, no effect)` : `neither worked (ElementClick: ${marionette})`;
};

for (const build of ['ext-manifest', 'ext-inject']) {
  console.log(`# ${build}`); seen = 0;
  await inC(() => m.navigate('about:blank')); // the uninstall in install() would destroy this tab
  await inB(() => install(m, build)); await inB(() => reset(m));
  await inC(() => m.navigate(`${m.extUrl}probe.html?do=listen`));
  // Start from the default colours. A reinstall changes the origin (F9), so this should already be empty.
  await m.navigate(`${m.extUrl}probe.html`); await m.exec(`localStorage.clear()`);
  log('permissions', await inB(() => probe(m, 'do=msg&type=probe-perms')));
  await m.navigate(WEB); await sleep(500);
  await clickToolbar(m);
  const opened = await until(() => m.exec(`return !!document.querySelector('[data-cc-checker]')`));
  await sleep(1000);
  const tabId = (await inB(() => results(m))).results.clicks.at(-1).tabId;
  await m.exec(`const f = document.createElement('iframe'); f.id = 'pf'; f.src = arguments[0] + 'probe.html?do=listen'; f.style.cssText = 'position:fixed;top:0;right:0;width:475px;height:100px'; document.body.appendChild(f);`, [m.extUrl]);
  await sleep(800);
  log('start', { opened, tabId, app: await app(), loupe: await loupe(), heard: await fresh() });

  // The return leg alone: tabs.sendMessage from the background, no relay. The control addresses the top frame only.
  const ctl = await inB(() => probe(m, `do=msg&type=probe-send-tab&tabId=${tabId}&mode=top-only`));
  log('control: colorPicked to frameId 0 only', { reply: ctl, heard: await fresh(), app: await app() });
  const ret = await inB(() => probe(m, `do=msg&type=probe-send-tab&tabId=${tabId}`));
  log('return leg: colorPicked to the tab', { reply: ret, heard: await fresh(), app: await app() });

  // The relay's getScreenshot case, asked for by the embedded page.
  const before = await loupe();
  await inFrame('#pf', () => m.exec(`window.postMessage({ send: { type: 'getScreenshot', key: 'background' } }, '*')`));
  await isLoupe('block');
  log('getScreenshot from the embedded page', { loupeBefore: before, loupeAfter: await loupe(), heard: await fresh() });
  await inFrame('#pf', () => m.exec(`window.postMessage({ send: { type: 'closeColorPicker' } }, '*')`));
  await isLoupe('none');
  log('closeColorPicker from the embedded page', { loupe: await loupe(), heard: await fresh() });

  // Two whole picks through the product's UI: its button, the loupe, a pointer click on the page, the app's input.
  for (const [key, x, y, what] of [['background', 50, 50, 'red'], ['foreground', 300, 300, 'blue']]) {
    const pressed = await press(`Pick ${key} colour`, () => isLoupe('block'));
    await sleep(300); // the loupe draws an <img> loaded from the data URL
    if (key === 'foreground') {
      await m.exec(`window.dispatchEvent(new Event('resize'))`); await sleep(100);
      const hidden = await loupe(); await isLoupe('block');
      log('updateScreenShot after a dispatched resize', { hidden, loupe: await loupe(), heard: await fresh() }); await sleep(300);
    } else log('getScreenshot from the checker', { heard: await fresh() });
    await pointer(x, y); await isLoupe('none');
    log(`pick ${key} on ${what} (${x}, ${y})`, { pressed, heard: await fresh(), app: await app(), loupe: await loupe() });
  }
  const closed = await press('Close Colour Contrast Checker', () => until(() => m.exec(`return !document.querySelector('[data-cc-checker]')`)));
  log('closeChecker', { pressed: closed, checker: await m.exec(`return !!document.querySelector('[data-cc-checker]')`), loupe: await loupe(), heard: await fresh() });
  const topHeard = await inC(async () => JSON.parse(await m.exec(`return document.getElementById('out').textContent`)));
  log('top-level listener tab, whole run', topHeard.map(({ type, key, rgb, hasTab, tabId, url }) => ({ type, key, rgb, hasTab, tabId, url })));
}
await m.quit().catch(() => {});
process.exit(0);
