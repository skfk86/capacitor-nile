// فحص شامل لـ Capacitor Nile في متصفح حقيقي، يشمل الاشتراك بمحاكاة إضافة PlayBilling
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { serve, mockScript, seed } from './common.mjs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const DIR = path.resolve(process.argv[2] || 'www'), OUT = path.resolve(process.env.SHOTS || 'e2e-screens'); fs.mkdirSync(OUT, { recursive: true });
const { srv, base } = serve(DIR); const fails = []; let n = 0;
const check = (ok, msg) => { console.log(ok ? '  ✓' : '  ✗', msg); if (!ok) fails.push(msg); };
const browser = await chromium.launch();
async function newApp(mode) {
  const pg = await browser.newPage({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 });
  pg.on('pageerror', e => { if (!/fetch|network/i.test(e.message)) fails.push(`[${mode}] pageerror: ${e.message}`); });
  pg.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FAILED|net::|fetch|404/i.test(m.text())) fails.push(`[${mode}] console: ${m.text()}`); });
  await pg.route('**/*', r => r.request().url().startsWith('http://localhost') ? r.continue() : r.abort());
  if (mode !== 'web') await pg.addInitScript(mockScript(mode));
  await pg.addInitScript(seed);
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1500); return pg;
}
const shot = async (pg, name) => { await pg.waitForTimeout(450); await pg.screenshot({ path: path.join(OUT, `${String(++n).padStart(2, '0')}-${name}.png`) }); };
const ev = (pg, js) => pg.evaluate(js);
const proLesson = 'PT[4].l[0]';

console.log('▶ web');
let pg = await newApp('web');
check(await pg.locator('#route .st').count() > 30, 'المحطات تظهر في الرئيسية');
check(await pg.locator('#route .st.prost').count() === 17, '17 محطة متقدمة عليها PRO');
await shot(pg, 'home');
for (const [k, t] of [[1, 'الإحصائيات'], [2, 'المسارات'], [3, 'الإعدادات']]) { await pg.locator(`#nav button[data-t="${k}"]`).click(); await pg.waitForTimeout(300); check((await pg.locator('.tab.on').innerText()).length > 40, `تبويب ${t}`); await shot(pg, 'tab' + k); }
check(await pg.locator('#sets .pro-cta').count() === 1, 'زر الترقية في الإعدادات');
check(await pg.locator('#paths .ptag').count() === 2, 'مسارا Pro عليهما شارة');
await pg.locator('#nav button[data-t="0"]').click(); await pg.waitForTimeout(300);
await pg.locator('.hb [data-menu]').click(); await pg.waitForTimeout(400); check(await pg.locator('#dr.on').count() === 1, 'القائمة الجانبية تفتح'); check(await pg.locator('#dr .dr-pro').count() === 1, 'زر Pro في القائمة'); await shot(pg, 'drawer');
await pg.mouse.click(20, 400); await pg.waitForTimeout(400); check(await pg.locator('#dr.on').count() === 0, 'القائمة تتقفل بالضغط برّه');
await pg.locator('#route .st[data-i="0"]').click(); await pg.waitForTimeout(500); check(await pg.locator('#lv.on').count() === 1, 'المحطة المجانية تفتح'); check(await pg.locator('#lv .lfig svg').count() === 1, 'المحطة فيها رسم توضيحي'); await shot(pg, 'lesson');
const fi = await ev(pg, `(()=>{let ok=0;for(let i=0;i<L.length;i++)if(lessonFig(i).includes('<svg'))ok++;return ok})()`);
check(fi === 41, `رسم لكل المحطات (${fi}/41)`);
await pg.goBack(); await pg.waitForTimeout(500);
await pg.locator(`#route .st[data-i="${await ev(pg, proLesson)}"]`).click(); await pg.waitForTimeout(1000);
check(await pg.locator('#pwbox .plan').count() === 2, 'المحطة المتقدمة تفتح شاشة الاشتراك'); await shot(pg, 'paywall-web');
await pg.locator('#pwbox [data-pro="buy"]').click(); await pg.waitForTimeout(900);
check(await ev(pg, 'CNPro.isPro()'), 'وضع التجربة يفعّل Pro'); check(await pg.locator('#route .st.prost').count() === 0, 'الأقفال اتشالت بعد Pro');
await pg.close();

console.log('▶ native ok');
pg = await newApp('ok'); await pg.waitForTimeout(300);
check(await ev(pg, 'PlayBill.status') === 'ready', 'الأسعار وصلت (محاكاة)');
await ev(pg, 'CNPro.open()'); await pg.waitForTimeout(500);
const t = await pg.locator('#pwbox').innerText();
check(t.includes('US$14.99') && t.includes('US$1.99'), 'أسعار Google Play ظاهرة'); check(t.includes('7 أيام'), 'التجربة المجانية تظهر');
await shot(pg, 'paywall-native');
await pg.locator('#pwbox [data-pro="buy"]').click(); await pg.waitForTimeout(900);
check(await ev(pg, 'window.__bought') === 'ty7', 'الشراء بعرض التجربة'); check(await ev(pg, 'CNPro.isPro()'), 'Pro اتفعّل');
check(await pg.locator('#route .st.prost').count() === 0, 'المحطات المتقدمة اتفتحت'); await shot(pg, 'after-buy');
await pg.locator(`#route .st[data-i="${await ev(pg, proLesson)}"]`).click(); await pg.waitForTimeout(500); check(await pg.locator('#lv.on').count() === 1, 'المحطة المتقدمة تفتح للمشترك'); await pg.goBack(); await pg.waitForTimeout(400);
await pg.reload(); await pg.waitForTimeout(1700); check(await ev(pg, 'CNPro.isPro()'), 'Pro باقي بعد إعادة الفتح');
await pg.locator('#nav button[data-t="3"]').click(); await pg.waitForTimeout(300); check(await pg.locator('#sets .pro-on').count() === 1, 'الإعدادات تعرض Pro مفعّل'); await shot(pg, 'settings-pro');
await pg.close();

console.log('▶ native unavailable');
pg = await newApp('unavailable'); await ev(pg, 'CNPro.open()'); await pg.waitForTimeout(600);
const t2 = await pg.locator('#pwbox').innerText();
check(t2.includes('الأسعار لم تصل') && t2.includes('تفاصيل للدعم'), 'رسالة واضحة + تفاصيل للدعم'); check(await pg.locator('.pw-cta[disabled]').count() === 1, 'زر الشراء مقفول');
await shot(pg, 'paywall-unavailable');
await ev(pg, 'CNPro.support()'); await pg.waitForTimeout(500); const sup = await pg.locator('pre.sup').innerText();
check(sup.includes('BILLING_UNAVAILABLE') && sup.includes('capnile_pro'), 'تفاصيل الدعم فيها رمز الخطأ'); await shot(pg, 'support');
await pg.close();

console.log('▶ native hang');
pg = await newApp('hang'); await ev(pg, 'CNPro.open()'); await pg.waitForTimeout(1200);
check((await pg.locator('#pwbox').innerText()).includes('جارٍ تحميل الأسعار'), 'حالة التحميل');
await pg.waitForTimeout(12500); check((await pg.locator('#pwbox').innerText()).includes('الأسعار لم تصل'), 'رسالة بعد 12 ثانية'); await shot(pg, 'paywall-timeout');
await pg.close();
for (const th of ['light', 'dark']) {
  const g = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  g.on('pageerror', e => { if (!/fetch/i.test(e.message)) fails.push('[gallery] ' + e.message); });
  await g.route('**/*', r => r.request().url().startsWith('http://localhost') ? r.continue() : r.abort());
  await g.addInitScript(t => localStorage.setItem('cn2', JSON.stringify({ ob: 1, theme: t })), th);
  await g.goto(base + '/index.html'); await g.waitForTimeout(1500);
  await g.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;top:0;left:0;right:0;z-index:99999;background:var(--bg);display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px';
    d.innerHTML = L.map((_, i) => lessonFig(i).replace('<figcaption>', '<figcaption>' + i + ': ')).join(''); document.querySelectorAll('body>*').forEach(e => e.style.display = 'none'); document.body.appendChild(d); });
  await g.waitForTimeout(2500); await g.screenshot({ path: path.join(OUT, `00-figs-${th}.png`), fullPage: true }); await g.close();
}
await browser.close(); srv.close();
console.log(fails.length ? `\n✗ ${fails.length} مشكلة:\n- ` + fails.join('\n- ') : '\n✓ كل الفحوصات نجحت'); process.exit(fails.length ? 1 : 0);
