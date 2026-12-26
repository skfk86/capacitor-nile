/* ═══════════ Capacitor Nile Pro — اشتراك Google Play (Billing 8 مباشرة عبر إضافة PlayBilling) ═══════════
   المجاني: أول 4 مسارات (24 محطة) وكل الأدوات.
   Pro: مسارا الأتمتة الكاملة والمتقدمة (17 محطة) + شهادة التخرج الموثّقة + دعم التطوير بلا إعلانات. */
(function(){
const PRO_PRODUCT='capnile_pro',APP_VERSION='1.'+(window.APP_BUILD||0);
const PRO_PATHS=[4,5];
const PRO_LESSONS=new Set(PRO_PATHS.flatMap(k=>PT[k].l));
let plan='yearly',busy=false,slow=false,slowT=0,reason='';
const nat=()=>PlayBill.native();
const isPro=()=>nat()?PlayBill.active:!!S.proDemo;
window.CNPro={isPro,open:openPaywall,support,restore,manage};
Object.assign(IC,{
gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/>',
lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
share2:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'});
const toast=window.toast||(t=>{let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ── القفل على المحطات والمسارات والشهادة ── */
const _open=window.open;
window.open=function(i){if(typeof i==='number'&&PRO_LESSONS.has(i)&&!isPro()){history.back();setTimeout(()=>openPaywall('lesson'),380);return}return _open.apply(this,arguments)};
const _cert=window.pgCert;
window.pgCert=function(pv){if(!pv&&!isPro()&&done.length>=L.length-PRO_LESSONS.size)return openPaywall('cert');return _cert.apply(this,arguments)};
const _home=window.home;
window.home=function(){_home();if(isPro())return;document.querySelectorAll('#route .st').forEach(b=>{if(PRO_LESSONS.has(+b.dataset.i)){b.classList.add('prost');const t=b.querySelector('.card small');if(t&&!t.querySelector('.ptag'))t.insertAdjacentHTML('beforeend',` <em class="ptag">${ic('gem',11)}PRO</em>`)}})};
const _paths=window.paths;
window.paths=function(){_paths();if(isPro())return;PRO_PATHS.forEach(k=>{const b=document.querySelector(`#paths .pt[data-p="${k}"] h3`);if(b&&!b.querySelector('.ptag'))b.insertAdjacentHTML('beforeend',` <em class="ptag">${ic('gem',11)}PRO</em>`)})};
const _settings=window.settings;
window.settings=function(){_settings();const s=document.getElementById('sets');if(!s)return;
  const on=isPro();
  s.insertAdjacentHTML('afterbegin',`<div class="row prow">${on
    ?`<div class="pro-on">${ic('gem',22)}<div><b>Capacitor Nile Pro مفعّل</b><small>شكراً لدعمك 💛</small></div><button class="go2" data-pro="manage">إدارة</button></div>`
    :`<button class="pro-cta" data-pro="open">${ic('gem',22)}<span><b>ترقية إلى Pro</b><small>${PRO_LESSONS.size} محطة متقدمة في الأتمتة + شهادة التخرج</small></span>${ic('next',18)}</button>`}
    <div class="pro-links"><button data-pro="restore">${ic('refresh',16)} استعادة المشتريات</button>${nat()?`<button data-pro="support">${ic('info',16)} تفاصيل للدعم</button>`:''}</div></div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pro]');if(!b)return;e.stopPropagation();
  ({open:()=>openPaywall(),manage,restore,support,buy:()=>buy(),retry:()=>{slow=false;PlayBill.retry();paint()},yearly:()=>pick('yearly'),monthly:()=>pick('monthly'),copy:copySupport})[b.dataset.pro]?.()},true);

/* ── القائمة الجانبية ── */
const drawerPro=()=>{document.getElementById('drpro')?.remove();
  dr.querySelector('.dh').insertAdjacentHTML('afterend',`<div id="drpro">${isPro()
    ?`<div class="dr-on">${ic('gem',20)} Pro مفعّل</div>`
    :`<button class="dr-pro" data-pro="open">${ic('gem',22)}<span><b>اشترك في Pro</b><small>المسارات المتقدمة والشهادة</small></span></button>`}</div>`)};
dr.insertAdjacentHTML('beforeend',`<div class="dx"><button data-pro="restore">${ic('refresh')}<span>استعادة المشتريات</span></button><button data-dz="rate">${ic('star')}<span>قيّم التطبيق</span></button><button data-dz="share">${ic('share2')}<span>شارك التطبيق</span></button></div><p class="dr-ver">Capacitor Nile ${APP_VERSION}</p>`);
const PLAY='https://play.google.com/store/apps/details?id=com.nile.capacitor';
dr.addEventListener('click',e=>{const b=e.target.closest('[data-dz],[data-pro]');if(!b)return;drawer(false);
  if(b.dataset.dz==='rate')_open.call(window,PLAY,'_system');
  if(b.dataset.dz==='share'){const t='تعلّم بناء تطبيقات Android من هاتفك مع Capacitor Nile\n'+PLAY;if(navigator.share)navigator.share({title:'Capacitor Nile',text:t}).catch(()=>{});else navigator.clipboard?.writeText(t).then(()=>toast('تم نسخ الرابط'))}},true);

/* ── شاشة الاشتراك ── */
function openPaywall(r){reason=r||'';sheet('Capacitor Nile Pro','<div class="pw" id="pwbox"></div>');paint();
  clearTimeout(slowT);slowT=setTimeout(()=>{if(document.getElementById('pwbox')&&nat()&&PlayBill.status==='loading'){slow=true;paint()}},12000)}
function pick(p){plan=p;paint()}
const FEATS=[['flow',`${PRO_LESSONS.size} محطة في الأتمتة`,'ملف YAML واحد يبني وينشر تطبيقك تلقائياً بعد كل رفع'],
  ['sliders','الأتمتة المتقدمة','المحفزات والأسرار والتوقيع والإصدارات وحل أخطاء البناء'],
  ['award','شهادة التخرج الموثّقة','شهادة باسمك برمز تحقق تشاركها في سيرتك الذاتية'],
  ['rocket','تحديثات ودروس جديدة','كل محطة جديدة نضيفها تصلك أولاً'],
  ['zap','ادعم مطوراً سودانياً','اشتراكك يخلي التطبيق مستمر وبدون إعلانات']];
function paint(){
  const box=document.getElementById('pwbox');if(!box)return;
  const st=nat()?PlayBill.status:'web',m=PlayBill.plan('monthly'),y=PlayBill.plan('yearly');
  const ready=!nat()||st==='ready',loading=nat()&&st==='loading'&&!slow,fail=nat()&&(st==='unavailable'||(st==='loading'&&slow));
  const pY=nat()?(y?y.price:(loading?'<i class="skel"></i>':'—')):'14.99 $',pM=nat()?(m?m.price:(loading?'<i class="skel"></i>':'—')):'1.99 $';
  const trial=nat()?(y&&y.trialDays):7,off=(m&&y&&m.micros)?Math.round((1-y.micros/(m.micros*12))*100):(nat()?0:37);
  const per=y&&y.micros?(y.micros/12e6).toLocaleString('en-US',{style:'currency',currency:y.currency,maximumFractionDigits:2}):'';
  const sel=plan==='yearly'?y:m,why={lesson:'هذه المحطة من مسارات Pro المتقدمة 🚀',cert:'شهادة التخرج متاحة لمشتركي Pro 🎓'}[reason];
  let cta=plan==='yearly'&&trial?`${ic('gem',20)} ابدأ ${trial} أيام مجاناً`:`${ic('gem',20)} اشترك الآن`;
  if(busy)cta='<span class="spn"></span> جارٍ فتح Google Play…';
  if(loading)cta='<span class="spn"></span> جارٍ تحميل الأسعار…';
  box.innerHTML=`<div class="pw-hero"><span class="sun2 big pw-sun"></span><h2 dir="ltr">Capacitor Nile <span class="gold">Pro</span></h2><p>${why||'أكمل الرحلة حتى تطبيق يُبنى ويُنشر وحده'}</p></div>
  <div class="pw-f">${FEATS.map((f,i)=>`<div style="--d:${i*50}ms"><span class="pfi">${ic(f[0],20)}</span><span><b>${f[1]}</b><small>${f[2]}</small></span></div>`).join('')}</div>
  <div class="plans"><button class="plan${plan==='yearly'?' on':''}" data-pro="yearly"><span class="save">${off>0?'وفّر '+off+'%':'الأوفر'}</span><b>سنوي</b><span class="pp">${pY}</span><small>${per?per+' / شهر':(trial?trial+' أيام مجاناً':'الأوفر')}</small></button>
  <button class="plan${plan==='monthly'?' on':''}" data-pro="monthly"><b>شهري</b><span class="pp">${pM}</span><small>ألغِ متى شئت</small></button></div>
  ${fail?`<div class="pw-err">${ic('info',20)}<div><b>الأسعار لم تصل من Google Play</b><span>${PlayBill.friendly(PlayBill.errCode||'TIMEOUT')}</span><div class="pw-err-a"><button data-pro="retry">${ic('refresh',15)} إعادة المحاولة</button><button data-pro="support">تفاصيل للدعم</button></div></div></div>`:''}
  <button class="go pw-cta" data-pro="buy" ${(!ready||busy||(nat()&&!sel))?'disabled':''}>${cta}</button>
  <p class="pw-legal">${plan==='yearly'&&trial?`مجاناً ${trial} أيام ثم ${String(pY).replace(/<[^>]+>/g,'')} سنوياً. `:''}يتجدد الاشتراك تلقائياً ويمكنك إلغاؤه في أي وقت من Google Play.${nat()?'':'<br><b>وضع التجربة في المتصفح — لن يُخصم أي مبلغ.</b>'}</p>
  <div class="pro-links c"><button data-pro="restore">استعادة المشتريات</button>${nat()?'<button data-pro="support">تفاصيل للدعم</button>':''}</div>`;
}
async function buy(){
  if(!nat()){S.proDemo=true;sv();history.back();setTimeout(()=>{refreshAll();confetti();toast('وضع التجربة: تم تفعيل Pro')},380);return}
  if(busy)return;busy=true;paint();
  const r=await PlayBill.buy(plan);busy=false;
  if(r.ok){history.back();setTimeout(()=>{refreshAll();confetti();toast('مرحباً بك في Pro! 💎')},380);return}
  if(r.code!=='USER_CANCELED')toast(PlayBill.friendly(r.code));paint();
}
async function restore(){
  if(!nat()){toast(S.proDemo?'Pro مفعّل (وضع التجربة)':'لا توجد مشتريات في وضع التجربة');return}
  toast('جارٍ البحث عن اشتراكك…');const r=await PlayBill.restore();
  toast(r.code!=='OK'?PlayBill.friendly(r.code):r.ok?'تمت استعادة Pro ✓':'لا يوجد اشتراك نشط على حساب Google Play هذا');refreshAll();
}
function manage(){if(!nat()){if(confirm('وضع التجربة: إلغاء Pro؟')){S.proDemo=false;sv();refreshAll()}return}PlayBill.manage()}
function support(){const t=PlayBill.supportText('Capacitor Nile '+APP_VERSION);
  sheet('تفاصيل للدعم',`<p class="pi">انسخ النص وأرسله لنا لنعرف سبب المشكلة. لا يحتوي على أي بيانات دفع.</p><pre class="sup">${esc(t)}</pre><button class="go" data-pro="copy">${ic('copy',20)} نسخ التفاصيل</button>`)}
function copySupport(){const t=PlayBill.supportText('Capacitor Nile '+APP_VERSION);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('تم النسخ ✓'),()=>{if(navigator.share)navigator.share({text:t}).catch(()=>{})})}
function refreshAll(){render();drawerPro()}
PlayBill.init({product:PRO_PRODUCT,version:APP_VERSION,onChange:()=>{refreshAll();paint()}});
refreshAll();
})();
