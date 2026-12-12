/* Arabic edition — localises the shared navigation, footer and floating actions */
(() => {
  const T = {
    'Portfolio':'المحفظة','Experience':'الخبرة','Projects':'المشروعات','Architecture':'المعمارية',
    'Recognition':'التكريم','More':'المزيد','Technology Capabilities':'القدرات التقنية',
    'National Contributions':'المساهمات الوطنية','Evidence Registry':'سجل الأدلة','FAQ':'الأسئلة الشائعة',
    'Executive Brief':'الملخص التنفيذي','Insights':'رؤى','Digital Business Card':'بطاقة العمل الرقمية',
    "LET'S TALK →":'لنتحدث',"LET'S TALK":"لنتحدث",'Menu':'القائمة','Start a conversation →':'ابدأ حواراً',
    'Skip to content':'تخطَّ إلى المحتوى','Skip to main content':'تخطَّ إلى المحتوى الرئيسي',
    'Search':'بحث','CV Center':'مركز السيرة الذاتية','Email':'البريد',
    'Recruiter Start':'ابدأ من هنا','Mahmoud Salama':'محمود سلامة',
    'Mahmoud Salama · Cairo, Egypt':'محمود سلامة · القاهرة، مصر',
    'Systems · Architecture · Delivery · Impact':'أنظمة · معمارية · تسليم · أثر',
    'VIEW BY TARGET ROLE':'الاختيار حسب الدور المستهدف',
    'CV PDF':'السيرة PDF','Cover Letter':'خطاب التقديم','Executive Portfolio':'الملف التنفيذي',
    'CV PDF ↗':'السيرة PDF','Cover Letter ↗':'خطاب التقديم','Executive Portfolio ↗':'الملف التنفيذي',
    'CTO / CDTO':'CTO / CDTO','CIO / IT Director':'CIO / مدير تقنية المعلومات',
    'Enterprise Architecture':'المعمارية المؤسسية','Program Director / Head of Delivery':'مدير برامج / رئيس التسليم',
    'Software Engineering & Applications':'هندسة البرمجيات والتطبيقات'
  };
  const ar = (s) => {
    const k = s.replace(/\s+/g,' ').trim();
    return T[k] || null;
  };
  const toAr = (href) => {
    if (!href) return href;
    if (href === '/' || href === '/index.html') return '/ar/index.html';
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/ar/')) return href;
    const m = href.match(/^\/([a-z0-9._-]+\.html)(#.*)?$/i);
    if (m) return `/ar/${m[1]}${m[2] || ''}`;
    if (href.startsWith('#')) return href;
    if (href.startsWith('/')) return href;
    const m2 = href.match(/^([a-z0-9._-]+\.html)(#.*)?$/i);
    if (m2) return `/ar/${m2[1]}${m2[2] || ''}`;
    return href;
  };
  const localise = (root) => {
    if (!root) return;
    root.querySelectorAll('a, summary, span, div, p, strong, small, button').forEach((el) => {
      if (el.children.length) return;
      const t = ar(el.textContent);
      if (t) el.textContent = t;
    });
    root.querySelectorAll('a[href]').forEach((a) => {
      const h = toAr(a.getAttribute('href'));
      if (h) a.setAttribute('href', h);
    });
    root.querySelectorAll('img').forEach((img) => {
      const src = img.getAttribute('src') || '';
      if (src && !src.startsWith('http') && !src.startsWith('/')) img.setAttribute('src', '/' + src);
    });
  };
  const run = () => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    localise(document.querySelector('.site-global-nav'));
    localise(document.querySelector('.ms-global-footer'));
    localise(document.querySelector('footer'));
    const brand = document.querySelector('.site-brand span');
    if (brand) brand.textContent = 'محمود سلامة';
    const brandImg = document.querySelector('.site-brand img, .mark img');
    if (brandImg) brandImg.setAttribute('src','/kms-logo-original.png');
    const skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = 'تخطَّ إلى المحتوى';
    const fixHeadline = () => {
      document.querySelectorAll('.ms-global-footer div, footer div, .ms-global-footer span, footer span').forEach((d) => {
        if (d.children.length > 1) return;
        const t = d.textContent.replace(/\s+/g, ' ').trim();
        if (t === 'Technology leadership grounded in real delivery.') {
          d.innerHTML = 'قيادة تقنية قائمة على <em>تسليم حقيقي.</em>';
        }
      });
    };
    fixHeadline();
    setTimeout(() => { localise(document.querySelector('.ms-global-footer')); localise(document.querySelector('footer')); fixHeadline(); }, 700);
    setTimeout(() => { localise(document.querySelector('.ms-global-footer')); localise(document.querySelector('footer')); localise(document.querySelector('.ms-role-switcher')); fixHeadline(); }, 1800);
    localise(document.querySelector('.ms-role-switcher'));
    const trigger = document.querySelector('.ms-cmd-trigger');
    if (trigger) trigger.textContent = 'بحث';
    // re-run once the shared components finish rendering
    setTimeout(() => {
      localise(document.querySelector('.site-global-nav'));
      localise(document.querySelector('.ms-global-footer'));
    }, 600);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once:true});
  else run();
  window.addEventListener('load', run, {once:true});
})();
