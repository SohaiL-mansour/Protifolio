// English is the default. The header button switches the visible interface to Arabic.
const languageButton = document.querySelector('#language-toggle');
const copy = {
  en: {
    nav: ['Work', 'Skills', 'Contact'], talk: 'Let’s talk ↗',
    eyebrow: 'VIDEO EDITOR & MOTION DESIGNER', hero: 'Stories that<br>stay <i>with you.</i>',
    intro: 'I turn raw footage into cinematic moments, sharp reels, and stories worth watching.',
    workEyebrow: 'SELECTED WORK / PORTFOLIO', workTitle: 'Made to <i>move.</i>',
    filters: ['All', 'Football', 'Pharma', 'Web', 'Motion'],
    skillsEyebrow: 'WHAT I DO', skillsTitle: 'Crafted from <i>the first frame.</i>', tools: 'TOOLS',
    skillNames: ['Motion graphics', 'Talking-head reels', 'Documentary editing', 'Storytelling videos', 'Gaming edits', 'Website promos'],
    skillDescriptions: ['Motion-led videos built from scratch.', 'Focused edits with rhythm and clarity.', 'Thoughtful cuts that let real stories unfold.', 'Footage shaped into a compelling narrative.', 'Dynamic edits made to match the action.', 'Promotional videos that bring websites to life.'],
    contactEyebrow: 'HAVE A STORY IN MIND?', contactTitle: 'Let’s make<br>something <i>matter.</i>',
    contacts: ['WhatsApp ↗', 'Phone ↗', 'Instagram ↗'], footer: 'VIDEO EDITOR & MOTION DESIGNER'
  },
  ar: {
    nav: ['الأعمال', 'المهارات', 'تواصل'], talk: 'تواصل معي ↗',
    eyebrow: 'محرر فيديو ومصمم موشن جرافيك', hero: 'حكايات<br>تفضل <i>معك.</i>',
    intro: 'أحوّل اللقطات الخام إلى مشاهد سينمائية وريلز وقصص تستحق المشاهدة.',
    workEyebrow: 'أعمال مختارة / معرض الأعمال', workTitle: 'حركة <i>تحكي.</i>',
    filters: ['الكل', 'كرة القدم', 'الأدوية', 'ويب', 'موشن'],
    skillsEyebrow: 'ماذا أقدم', skillsTitle: 'حرفة تبدأ <i>من أول لقطة.</i>', tools: 'الأدوات',
    skillNames: ['موشن جرافيك', 'ريلز حوارية', 'مونتاج وثائقي', 'فيديوهات قصصية', 'مونتاج ألعاب', 'بروموهات مواقع'],
    skillDescriptions: ['فيديوهات موشن جرافيك من الصفر.', 'مونتاج بإيقاع واضح وحضور قوي.', 'قصص حقيقية بمونتاج متقن.', 'نحوّل اللقطات إلى قصة مؤثرة.', 'مونتاج حيوي يواكب الحركة.', 'فيديوهات ترويجية تعرض المواقع بحيوية.'],
    contactEyebrow: 'لديك قصة تستحق أن تُروى؟', contactTitle: 'لنصنع<br>شيئًا <i>يترك أثرًا.</i>',
    contacts: ['واتساب ↗', 'الهاتف ↗', 'إنستغرام ↗'], footer: 'محرر فيديو ومصمم موشن جرافيك'
  }
};
let pageLanguage = 'en';
languageButton?.addEventListener('click', () => {
  pageLanguage = pageLanguage === 'en' ? 'ar' : 'en';
  const t = copy[pageLanguage];
  document.documentElement.lang = pageLanguage;
  document.documentElement.dir = pageLanguage === 'ar' ? 'rtl' : 'ltr';
  languageButton.textContent = pageLanguage === 'ar' ? 'English' : 'العربية';
  [...document.querySelectorAll('header nav a')].forEach((el, i) => el.textContent = t.nav[i]);
  document.querySelector('.talk').textContent = t.talk;
  document.querySelector('.hero .eyebrow').textContent = t.eyebrow;
  document.querySelector('.hero h1').innerHTML = t.hero;
  document.querySelector('.hero-sub').textContent = t.intro;
  document.querySelector('#work .head .eyebrow').textContent = t.workEyebrow;
  document.querySelector('#work .head h2').innerHTML = t.workTitle;
  document.querySelectorAll('.filters button').forEach((el, i) => el.textContent = t.filters[i]);
  document.querySelector('#skills .service-grid>.eyebrow').textContent = t.skillsEyebrow;
  document.querySelector('#skills .service-grid>h2').innerHTML = t.skillsTitle;
  document.querySelectorAll('#skills .service-grid>.service-grid article').forEach((el, i) => {
    el.querySelector('h3').textContent = t.skillNames[i];
    el.querySelector('p').textContent = t.skillDescriptions[i];
  });
  document.querySelector('#skills .tools-row>.eyebrow').textContent = t.tools;
  document.querySelector('#contact>.eyebrow').textContent = t.contactEyebrow;
  document.querySelector('#contact>h2').innerHTML = t.contactTitle;
  document.querySelectorAll('#contact .contacts a span').forEach((el, i) => el.textContent = t.contacts[i]);
  document.querySelector('footer>span:nth-child(2)').textContent = t.footer;
  document.querySelectorAll('.video-card h3').forEach(el => {
    const card = el.closest('.video-card');
    if (card.classList.contains('v-neystory')) el.textContent = pageLanguage === 'ar' ? 'قصة نيمار' : 'Ney Story';
    if (card.classList.contains('v-reel4')) el.textContent = pageLanguage === 'ar' ? 'ريل تشوكويزي' : 'Chukwueze Reel';
  });
});
