// Session 36 (7 December 2026): the re-runs da-review-s35.md asked for. F5: a later ping and a second click on a
// revoked site. F6: the gesture rule switched on by pref, with a no-gesture control and openPopup before and after
// an await. The error-popup path's console errors with their source attribution.
import { open, install, newTab, switchTo, probe, results, reset, clickToolbar, pageInfo, log, sleep, WEB } from './lib.mjs';
const m = await open();
log('version', m.version);
await m.navigate('about:blank');
const A = (await m.cmd('WebDriver:GetWindowHandle')).value;
const B = await newTab(m);
const inB = async (fn) => { await switchTo(m, B); const r = await fn(); await switchTo(m, A); return r; };
const last = (arr) => (arr || [])[arr?.length - 1];
const PREF = 'extensions.openPopupWithoutUserGesture.enabled';
const pref = (v) => m.chrome(`const [p, v] = arguments; if (v === 'clear') Services.prefs.clearUserPref(p); else if (v !== null) Services.prefs.setBoolPref(p, v); return { value: Services.prefs.getBoolPref(p), userSet: Services.prefs.prefHasUserValue(p) };`, [PREF, v]);
const panels = () => m.chrome(`return [...document.querySelectorAll('panel')].filter((p) => p.state === 'open' || p.state === 'showing').map((p) => ({ id: p.id, state: p.state, page: (p.querySelector('browser')?.currentURI?.spec ?? '').split('/').pop() }));`);
const closePanels = () => m.chrome(`for (const p of document.querySelectorAll('panel')) if (p.state === 'open' || p.state === 'showing') p.hidePopup(); return 'closed';`);
const consoleSince = (since) => m.chrome(`
  const since = arguments[0];
  return Services.console.getMessageArray().filter((x) => x.timeStamp >= since).map((x) => {
    let e = null; try { e = x.QueryInterface(Ci.nsIScriptError); } catch {}
    return e ? { msg: (e.errorMessage || '').slice(0, 220), src: (e.sourceName || '').split('/').slice(-2).join('/'), line: e.lineNumber, stack: e.stack ? String(e.stack).slice(0, 300) : null } : { msg: (x.message || '').slice(0, 220) };
  }).slice(-8);
`, [since]);
const click = async (ms = 1500) => { const t0 = Date.now(); const r = await clickToolbar(m); await sleep(ms); return { t0, r }; };
const clickRec = async () => { const r = await inB(() => results(m)); const c = last(r.results.clicks) || {}; return { tabId: c.tabId, tabUrl: c.tabUrl, ping: c.ping, pingMs: c.pingMs, capture: c.capture, mode: c.mode, modeOpen: c.modeOpen }; };
const pingTab = (tabId) => inB(() => probe(m, `do=msg&type=probe-ping-tab&tabId=${tabId}`));

// ---- F5
await inB(() => install(m, 'ext-manifest')); await inB(() => reset(m));
log('pref at start', await pref(null));
await m.navigate(WEB); await sleep(500);
await click(); const a0 = await pageInfo(m); const rec0 = await clickRec();
log('F5 granted baseline', { hasIframe: a0.hasIframe, ping: rec0.ping, tabId: rec0.tabId });
const tabId = rec0.tabId;
const revoke = await inB(() => probe(m, 'do=msg&type=probe-revoke'));
const perms = await inB(() => probe(m, 'do=msg&type=probe-perms'));
await m.navigate(WEB + '?fresh=1'); await sleep(800);
const noClick = await pingTab(tabId);
const c1 = await click(); const a1 = await pageInfo(m); const p1 = await panels(); await closePanels();
const rec1 = await clickRec();
const later = await pingTab(tabId); const a1b = await pageInfo(m);
const c2 = await click(); const a2 = await pageInfo(m); const p2 = await panels(); await closePanels();
const rec2 = await clickRec();
log('F5 revoked', { revoke, origins: perms.origins, pingBeforeAnyClick: noClick, click1: { hasIframe: a1.hasIframe, panels: p1, ping: rec1.ping, capture: rec1.capture }, laterPing: later, hasIframeAfterLaterPing: a1b.hasIframe, click2: { hasIframe: a2.hasIframe, padding: a2.bodyPadding, panels: p2, ping: rec2.ping } });
log('F5 console', await consoleSince(c1.t0 - 500));

// ---- F6 and the error-popup path
await inB(() => install(m, 'ext-manifest')); await inB(() => reset(m));
await m.navigate('about:blank'); await sleep(300);
const ca = await click(2000);
log('F6a about:blank, pref default', { pref: await pref(null), panels: await panels(), console: await consoleSince(ca.t0 - 500) });
await closePanels(); log('F6a rec', await clickRec());
log('pref off', await pref(false));
const ctrl = await inB(async () => { const t0 = Date.now(); const r = await probe(m, 'do=msg&type=probe-openpopup', 8000); return { r, panels: await panels(), console: await consoleSince(t0 - 500) }; });
await closePanels(); log('F6b control: no gesture, pref off', ctrl);
for (const mode of ['await-open', 'sync-open']) {
  await m.navigate(WEB + '?m=' + mode); await sleep(500);
  const armed = await inB(() => probe(m, 'do=msg&type=probe-mode&mode=' + mode));
  const c = await click(); const p = await panels(); await closePanels();
  log(`F6 ${mode}, pref off`, { armed, panels: p, rec: await clickRec(), console: await consoleSince(c.t0 - 500) });
}
await m.navigate('about:blank'); await sleep(300);
const ce = await click(2000); const pe = await panels(); const le = await consoleSince(ce.t0 - 500); await closePanels();
log('F6e about:blank, pref off', { panels: pe, console: le, rec: await clickRec() });
log('pref restored', await pref('clear'));
for (const mode of ['await-open', 'sync-open']) {
  await m.navigate(WEB + '?on=' + mode); await sleep(500);
  await inB(() => probe(m, 'do=msg&type=probe-mode&mode=' + mode));
  await click(); const p = await panels(); await closePanels();
  log(`F6 ${mode}, pref default`, { panels: p, rec: await clickRec() });
}
process.exit(0);
