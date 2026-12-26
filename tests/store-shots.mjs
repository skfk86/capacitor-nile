// لقطات متجر Google Play (1080×1920) من التطبيق الحقيقي → store-screens/
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { serve, mockScript, seed } from './common.mjs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const DIR = path.resolve(process.argv[2] || 'www'), OUT = path.resolve(process.env.OUT || 'store-screens'); fs.mkdirSync(OUT, { recursive: true });
const { srv, base } = serve(DIR);
const browser = await chromium.launch();
const app = await browser.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2.4 });
app.on('pageerror', e => console.log('PAGEERR', e.message));
await app.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
await app.addInitScript(mockScript('ok')); await app.addInitScript(seed);
await app.goto(base + '/index.html'); await app.waitForTimeout(2200);
const SCENES = [
  { id: '01-home', title: 'ابنِ تطبيق Android', sub: 'من هاتفك، خطوة بخطوة بالعربي', go: "tab(0);refresh();scrollTo(0,0)" },
  { id: '02-route', title: 'رحلة من 41 محطة', sub: 'من أول ملف HTML حتى النشر', go: "scrollTo(0,520)" },
  { id: '03-lesson', title: 'دروس قصيرة بكود جاهز', sub: 'انسخ الكود وجرّبه فوراً', go: "scrollTo(0,0);history.pushState({l:1},'');open(16)", wait: 1300 },
  { id: '04-paths', title: 'مسارات منظّمة', sub: 'الويب وCapacitor والبناء والأتمتة', go: "history.back();setTimeout(()=>{tab(2);refresh()},450)", wait: 1400 },
  { id: '05-stats', title: 'تابع تقدّمك يومياً', sub: 'سلسلة أيام وإنجازات ورتبة', go: "tab(1);refresh()" },
  { id: '06-drawer', title: 'أدوات المطوّر في جيبك', sub: 'ملعب الكود ومسرد المصطلحات ومشروعك', go: "tab(0);refresh();scrollTo(0,0);drawer(true)" },
  { id: '07-pro', title: 'Capacitor Nile Pro', sub: 'الأتمتة الكاملة وشهادة التخرج', go: "drawer(false);CNPro.open()", wait: 1500 },
];
const frame = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
for (const sc of SCENES) {
  await app.evaluate(c => (0, eval)(c), sc.go); await app.waitForTimeout(sc.wait || 900);
  const shot = (await app.screenshot()).toString('base64');
  await frame.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
html,body{margin:0;width:1080px;height:1920px;overflow:hidden}
body{background:linear-gradient(165deg,#041f25 0%,#0b5d66 55%,#0b7a85 100%);font-family:'IBM Plex Sans Arabic','Noto Sans Arabic',sans-serif;color:#fff;position:relative}
.sun{position:absolute;width:520px;height:520px;border-radius:50%;left:-120px;top:-160px;background:radial-gradient(circle,#f0a81e55,transparent 70%)}
h1{margin:0;position:absolute;top:110px;left:70px;right:70px;text-align:center;font-weight:700;font-size:82px;line-height:1.3}
p{margin:0;position:absolute;top:244px;left:80px;right:80px;text-align:center;font-size:40px;color:#cfe8e8;line-height:1.5}
.phone{position:absolute;left:50%;top:420px;transform:translateX(-50%);width:780px;height:1560px;border-radius:86px;background:#03141a;padding:22px;box-sizing:border-box;box-shadow:0 40px 120px -20px #000c,0 0 0 3px #ffffff22}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:66px;display:block}
</style></head><body><div class="sun"></div><h1>${sc.title}</h1><p>${sc.sub}</p><div class="phone"><img src="data:image/png;base64,${shot}"></div></body></html>`);
  await frame.evaluate(async () => { await document.fonts.ready; await new Promise(r => setTimeout(r, 300)); });
  await frame.screenshot({ path: path.join(OUT, sc.id + '.png') }); console.log('✓', sc.id);
}
await browser.close(); srv.close();
