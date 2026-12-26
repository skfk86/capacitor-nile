import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
export function serve(DIR) {
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const srv = http.createServer((q, r) => { const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  return { srv, base: `http://localhost:${srv.address().port}` };
}
// محاكاة إضافة PlayBilling الأصلية: ok | unavailable | hang | shots
export const mockScript = mode => `(() => {
  const L = {}; const fire = (e, d) => (L[e] || []).forEach(f => f(d));
  const offers = [
    { basePlanId: 'monthly', offerId: null, offerToken: 'tm', phases: [{ price: 'US$1.99', micros: 1990000, currency: 'USD', period: 'P1M' }] },
    { basePlanId: 'yearly', offerId: null, offerToken: 'ty', phases: [{ price: 'US$14.99', micros: 14990000, currency: 'USD', period: 'P1Y' }] },
    { basePlanId: 'yearly', offerId: 'trial7d', offerToken: 'ty7', phases: [{ price: 'Free', micros: 0, currency: 'USD', period: 'P1W' }, { price: 'US$14.99', micros: 14990000, currency: 'USD', period: 'P1Y' }] }];
  let owned = JSON.parse(sessionStorage.getItem('mockOwned') || '[]');
  window.__bought = null;
  const PB = {
    addListener: (e, f) => { (L[e] = L[e] || []).push(f); return Promise.resolve({ remove() {} }); },
    connect: () => ${mode === 'hang' ? 'new Promise(() => {})' : 'Promise.resolve({ code: "OK", responseCode: 0 })'},
    getProducts: ({ ids }) => Promise.resolve(${mode === 'unavailable'
      ? '{ code: "BILLING_UNAVAILABLE", responseCode: 3, debugMessage: "Billing Unavailable", products: [], unfetched: [] }'
      : '{ code: "OK", responseCode: 0, products: [{ productId: ids[0], offers }], unfetched: [] }'}),
    getPurchases: () => Promise.resolve({ code: "OK", purchases: owned }),
    purchase: ({ productId, offerToken }) => { window.__bought = offerToken; owned = [{ products: [productId], state: 1, acknowledged: false, token: 'x' }]; sessionStorage.setItem('mockOwned', JSON.stringify(owned));
      const r = { code: "OK", responseCode: 0, purchases: owned }; setTimeout(() => fire('purchasesUpdated', r), 10); return Promise.resolve(r); },
    manage: () => Promise.resolve()
  };
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android', Plugins: { PlayBilling: PB } };
})();`;
export const seed = () => { const act = {}; for (let i = 0; i < 6; i++) { const d = new Date(); d.setDate(d.getDate() - i); act[d.toLocaleDateString('sv-SE')] = 3; }
  if (!localStorage.getItem('cn2')) { localStorage.setItem('cn', JSON.stringify([...Array(14)].map((_, i) => i))); localStorage.setItem('cnv', '2');
    localStorage.setItem('cn2', JSON.stringify({ ob: 1, copies: 8, act, theme: 'light', fz: 1, name: 'سارة' })); } };
