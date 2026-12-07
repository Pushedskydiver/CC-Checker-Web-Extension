// Session 36, second pass: whose is the "uncaught exception" on the error-popup path, and does sync-open with the pref at its default open a panel?
import { open, install, newTab, switchTo, probe, results, reset, clickToolbar, log, sleep, WEB } from './lib.mjs';
const m = await open();
await m.navigate('about:blank');
const A = (await m.cmd('WebDriver:GetWindowHandle')).value;
const B = await newTab(m);
const inB = async (fn) => { await switchTo(m, B); const r = await fn(); await switchTo(m, A); return r; };
const panels = () => m.chrome(`return [...document.querySelectorAll('panel')].filter((p) => p.state === 'open' || p.state === 'showing').map((p) => ({ state: p.state, page: (p.querySelector('browser')?.currentURI?.spec ?? '').split('/').pop() }));`);
const closePanels = () => m.chrome(`for (const p of document.querySelectorAll('panel')) if (p.state === 'open' || p.state === 'showing') p.hidePopup(); return 'closed';`);
const uncaught = (since) => m.chrome(`return Services.console.getMessageArray().filter((x) => x.timeStamp >= arguments[0] && /uncaught exception/.test(x.message || '')).length;`, [since]);
const bg = async () => { const r = await inB(() => results(m)); return { unhandled: r.results.unhandled ?? [], errors: r.results.errors ?? [] }; };
await inB(() => install(m, 'ext-manifest')); await inB(() => reset(m));
await m.navigate('about:blank'); await sleep(300);
let t0 = Date.now(); await clickToolbar(m);
const samples = []; for (const ms of [200, 400, 700, 1200, 2000]) { await sleep(ms - (samples.at(-1)?.ms ?? 0)); samples.push({ ms, uncaught: await uncaught(t0 - 200), panels: (await panels()).length }); }
await closePanels();
log('error path, about:blank', { samples, bg: await bg() });
// the popup still bound after the 500 ms reset? A second click on about:blank: onClicked fires only if it was unbound.
await inB(() => reset(m)); await m.navigate('about:blank'); await sleep(300);
await clickToolbar(m); await sleep(1500); await closePanels(); await clickToolbar(m); await sleep(1500);
const r2 = await inB(() => results(m)); await closePanels();
log('two clicks on about:blank', { onClickedFired: (r2.results.clicks ?? []).length });
for (const n of [1, 2]) {
  await inB(() => reset(m)); await m.navigate(WEB + '?sync=' + n); await sleep(500);
  await inB(() => probe(m, 'do=msg&type=probe-mode&mode=sync-open'));
  t0 = Date.now(); await clickToolbar(m);
  const s = []; for (const ms of [150, 400, 800, 1500]) { await sleep(ms - (s.at(-1)?.ms ?? 0)); s.push({ ms, panels: await panels() }); }
  await closePanels();
  const r = await inB(() => results(m)); const c = (r.results.clicks ?? []).at(-1) ?? {};
  log(`sync-open, pref default, run ${n}`, { samples: s, modeOpen: c.modeOpen });
}
process.exit(0);
