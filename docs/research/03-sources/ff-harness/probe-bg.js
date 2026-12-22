// ---- experiment probe (appended; not part of the product) ----
globalThis.__cc = globalThis.__cc || { log: [] };
const __kind = (v) => (v && typeof v.then === 'function') ? (v instanceof Promise ? 'Promise' : 'thenable') : typeof v;
const __race = (p, ms) => Promise.race([
	p.then((v) => ({ settled: 'resolved', value: v === undefined ? 'undefined' : (typeof v === 'string' ? v.slice(0, 40) : JSON.stringify(v)?.slice(0, 200)) }), (e) => ({ settled: 'rejected', error: String(e?.message ?? e) })),
	new Promise((r) => setTimeout(() => r({ settled: 'never (timeout ' + ms + 'ms)' }), ms)),
]);
chrome.storage.local.get('results').then(({ results }) => { __cc.results = results || {}; });
async function __save() { await chrome.storage.local.set({ results: __cc.results }); }
// Session 36: the console's "uncaught exception: Object { message }" carries no source, so record the background page's own unhandled rejections and errors.
self.addEventListener('unhandledrejection', (e) => { __cc.results = __cc.results || {}; (__cc.results.unhandled = __cc.results.unhandled || []).push({ at: Date.now(), isError: e.reason instanceof Error, message: String(e.reason?.message ?? e.reason).slice(0, 200), stack: e.reason?.stack ? String(e.reason.stack).slice(0, 300) : null }); __save(); });
self.addEventListener('error', (e) => { __cc.results = __cc.results || {}; (__cc.results.errors = __cc.results.errors || []).push({ at: Date.now(), message: String(e.message).slice(0, 200), file: (e.filename || '').split('/').pop(), line: e.lineno }); __save(); });
// F1: promise-ness of callback-less calls, outside any click.
(() => {
	const r = {};
	try { const p = chrome.tabs.sendMessage(999999, { type: 'nothing' }); r.tabsSendMessage = __kind(p); p?.catch?.(() => {}); } catch (e) { r.tabsSendMessage = 'threw: ' + e.message; }
	try { const p = chrome.action.setPopup({ popup: '' }); r.actionSetPopup = __kind(p); p?.catch?.(() => {}); } catch (e) { r.actionSetPopup = 'threw: ' + e.message; }
	try { const p = chrome.action.getPopup({}); r.actionGetPopup = __kind(p); p?.catch?.(() => {}); } catch (e) { r.actionGetPopup = 'threw: ' + e.message; }
	r.actionOpenPopupType = typeof chrome.action.openPopup;
	r.browserIsChrome = (typeof browser !== 'undefined') ? (browser === chrome) : 'no browser global';
	r.isServiceWorker = typeof ServiceWorkerGlobalScope !== 'undefined';
	r.hasDocument = typeof document !== 'undefined';
	__cc.F1 = r;
})();
// Record every click: tab.url presence, the ping, and captureVisibleTab under the grant.
chrome.action.onClicked.addListener(async (tab) => {
	const rec = { at: Date.now(), tabUrl: tab.url ?? null, tabId: tab.id };
	// Session 36 (F6): the next click calls openPopup itself, with no await before it ('sync-open') or after an awaited setPopup ('await-open').
	if (__cc.mode === 'quiet') { __cc.mode = null; rec.mode = 'quiet'; (__cc.results.clicks = __cc.results.clicks || []).push(rec); await __save(); return; } // no ping, no capture: the product's listener alone
	if (__cc.mode) {
		const mode = __cc.mode; __cc.mode = null; rec.mode = mode;
		let p;
		try {
			if (mode === 'sync-open') { chrome.action.setPopup({ tabId: tab.id, popup: 'error.html' }).catch(() => {}); p = chrome.action.openPopup(); }
			else { await chrome.action.setPopup({ tabId: tab.id, popup: 'error.html' }); p = chrome.action.openPopup(); }
		} catch (e) { rec.modeOpen = 'threw: ' + e.message; }
		if (p) rec.modeOpen = await __race(p, 3000);
		setTimeout(() => chrome.action.setPopup({ tabId: tab.id, popup: '' }).catch(() => {}), 500);
	}
	const t0 = performance.now();
	rec.ping = await __race(chrome.tabs.sendMessage(tab.id, { type: 'probe-ping' }), 3000);
	rec.pingMs = Math.round(performance.now() - t0);
	let cap; try { cap = chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' }); rec.captureKind = __kind(cap); } catch (e) { rec.captureKind = 'threw: ' + e.message; }
	if (cap?.then) {
		const c = await __race(cap, 5000);
		rec.capture = c.settled; if (c.settled === 'resolved') { rec.captureDataUrl = (await cap); rec.captureLen = rec.captureDataUrl.length; } else rec.captureError = c.error;
	}
	__cc.results = __cc.results || {}; (__cc.results.clicks = __cc.results.clicks || []).push(rec);
	await __save();
});
chrome.runtime.onMessage.addListener((r, sender, sendResponse) => {
	if (!r || typeof r.type !== 'string' || !r.type.startsWith('probe-')) return undefined;
	const senderInfo = { hasTab: 'tab' in sender, tabId: sender.tab?.id ?? null, windowId: sender.tab?.windowId ?? null, frameId: sender.frameId ?? null, url: sender.url ?? null, origin: sender.origin ?? null };
	if (r.type === 'probe-sender') { (__cc.results.senders = __cc.results.senders || []).push({ from: r.from, ...senderInfo }); __save().then(() => sendResponse(senderInfo)); return true; }
	if (r.type === 'probe-results') { sendResponse({ F1: __cc.F1, results: __cc.results, log: __cc.log }); return true; }
	if (r.type === 'probe-reset') { __cc.results = {}; __save().then(() => sendResponse('ok')); return true; }
	if (r.type === 'probe-revoke') { chrome.permissions.remove({ origins: ['<all_urls>'] }).then((ok) => sendResponse({ removed: ok }), (e) => sendResponse({ error: String(e?.message ?? e) })); return true; }
	if (r.type === 'probe-perms') { chrome.permissions.getAll().then((p) => sendResponse(p)); return true; }
	if (r.type === 'probe-inject') { // used by F8 step 2/3: explicit extra injections
		chrome.scripting.executeScript({ target: { tabId: r.tabId }, files: ['app/content.js'] }).then((res) => sendResponse({ ok: true, res: JSON.stringify(res.map((x) => ({ ...x, error: x.error ? String(x.error.message ?? x.error) : undefined }))).slice(0, 300) }), (e) => sendResponse({ ok: false, error: String(e?.message ?? e) })); return true;
	}
	// Session 36: a ping at a tab outside any click (F5: did the click's activateScripts inject the manifest script afterwards?)
	if (r.type === 'probe-ping-tab') { __race(chrome.tabs.sendMessage(r.tabId, { type: 'probe-ping' }), 3000).then(sendResponse); return true; }
	// Session 36: arm the next click's openPopup mode (F6).
	if (r.type === 'probe-mode') { __cc.mode = r.mode || null; sendResponse({ mode: __cc.mode }); return true; }
	// Session 36: setPopup then openPopup from a message handler, with no click near it (F6's control: is the gesture rule on?)
	if (r.type === 'probe-openpopup') {
		(async () => {
			const out = {};
			try { await chrome.action.setPopup({ popup: 'error.html' }); await chrome.action.openPopup(); out.openPopup = 'resolved'; } catch (e) { out.openPopup = 'rejected: ' + (e?.message ?? e); }
			setTimeout(() => chrome.action.setPopup({ popup: '' }).catch(() => {}), 500);
			sendResponse(out);
		})();
		return true;
	}
	// Session 36: the positive control for the unhandledrejection listener above.
	if (r.type === 'probe-reject') { Promise.reject({ message: 'probe control rejection' }); sendResponse('rejected one'); return true; }
	// Session 40 (F2's return leg): the background sends the tab a colorPicked, to every frame or, with frameId, to one.
	if (r.type === 'probe-send-tab') { __race(chrome.tabs.sendMessage(r.tabId, { type: 'colorPicked', key: 'background', rgb: [1, 2, 3] }, r.mode === 'top-only' ? { frameId: 0 } : {}), 3000).then(sendResponse); return true; }
	if (r.type === 'probe-close') { chrome.tabs.sendMessage(r.tabId, { type: 'closeChecker' }).then(() => sendResponse('sent'), (e) => sendResponse('rejected: ' + e.message)); return true; }
	return undefined;
});
