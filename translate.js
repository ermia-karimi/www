// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {
//     try {
//         const basePath = window.location.pathname.includes('/')
//             ? './lang/'
//             : '../lang/';

//         const [commonRes, langRes] = await Promise.all([
//             fetch(`${basePath}common.json`).then(res => res.json()).catch(() => ({})),
//             fetch(`${basePath}${lang}.json`).then(res => res.json())
//         ]);

//         translations = { ...commonRes, ...langRes };
//         currentLang = lang;

//         // تغییر جهت متن و زبان HTML
//         document.documentElement.setAttribute('lang', lang);
//         document.documentElement.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');

//         applyTranslations();
//     } catch (err) {
//         console.error(`Error loading language file: ${lang}`, err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         if (translations[key]) {
//             el.textContent = translations[key];
//         } else {
//             console.warn(`Missing translation for key: ${key}`);
//         }
//     });
// }

// function setLanguage(lang) {
//     localStorage.setItem('lang', lang);
//     loadLanguage(lang);
// }




// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {
//     try {
//         const basePath = './lang/';
//         const res = await fetch(`${basePath}${lang}.json`);
//         translations = await res.json();

//         currentLang = lang;
//         document.documentElement.lang = lang;
//         document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

//         applyTranslations();
//     } catch (err) {
//         console.error('Error loading language:', err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         if (translations[key]) {
//             el.textContent = translations[key];
//         }
//     });
// }

// function setLanguage(lang) {
//     localStorage.setItem('lang', lang);
//     loadLanguage(lang);
// }

// // این بخش حیاتی است 👇
// window.loadLanguage = loadLanguage;
// window.setLanguage = setLanguage;














































// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {


//     try {
//         const res = await fetch(`${lang}.json`); // 👈 مسیر جدید
//         translations = await res.json();
//         // currentLang = lang;
//         applyLanguageStyle(lang);

//         // document.documentElement.lang = lang;
//         // document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
//         // document.body.classList.toggle('rtl', lang === 'fa');
//         function applyLanguageStyle(lang) {
//             document.body.classList.toggle('rtl', lang === 'fa');
//             document.body.style.direction = lang === 'fa' ? 'rtl' : 'ltr';
//             document.documentElement.lang = lang;
//         }


//         applyTranslations();
//     } catch (err) {
//         console.error('Error loading language:', err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         el.textContent = translations[key] || '';
//     });
// }

// function setLanguage(lang) {
//     localStorage.setItem('lang', lang);
//     loadLanguage(lang);
// }

// window.loadLanguage = loadLanguage;
// window.setLanguage = setLanguage;
























// translate.js
// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {
//     try {
//         console.log(`[DEBUG] Trying to fetch: ${lang}.json`);

//         const res = await fetch(`${lang}.json`);
//         if (!res.ok) throw new Error(`File ${lang}.json not found`);
//         translations = await res.json();
//         currentLang = lang;
//         document.documentElement.lang = lang;
//         applyTranslations();
//     } catch (err) {
//         console.error('Error loading language:', err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         el.textContent = translations[key] || '';
//     });
// }

// function toggleLanguage() {
//     const newLang = currentLang === 'en' ? 'fa' : 'en';
//     localStorage.setItem('lang', newLang);
//     loadLanguage(newLang);
// }

// window.loadLanguage = loadLanguage;
// window.toggleLanguage = toggleLanguage;




















let translations = {};
let currentLang = 'en';

async function loadLanguage(lang) {
    try {
        console.log(`[DEBUG] Loading ${lang}.json`);
        const res = await fetch(`./${lang}.json`);
        if (!res.ok) throw new Error(`Missing ${lang}.json`);
        translations = await res.json();
        currentLang = lang;
        document.documentElement.lang = lang;
        applyTranslations();
    } catch (err) {
        console.error('Error loading language:', err);
    }
}

function applyTranslations() {
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        el.textContent = translations[key] || '';
    });
}

function setLanguage(lang) {
    localStorage.setItem('lang', lang);
    loadLanguage(lang);
}

// برای فراخوانی از دکمه‌ها
window.setLanguage = setLanguage;
window.loadLanguage = loadLanguage;






























// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {
//     try {
//         const res = await fetch(`${lang}.json`);
//         if (!res.ok) throw new Error('File not found');
//         translations = await res.json();
//         currentLang = lang;

//         // زبان و جهت صفحه
//         document.documentElement.lang = lang;

//         // 👇 جهت رو فعلاً دست نمی‌زنیم تا layout نترکه
//         // document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

//         applyTranslations();
//     } catch (err) {
//         console.error('Error loading language:', err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         el.textContent = translations[key] || '';
//     });
// }

// function setLanguage(lang) {
//     localStorage.setItem('lang', lang);
//     loadLanguage(lang);
// }

// window.loadLanguage = loadLanguage;
// window.setLanguage = setLanguage;














// translate.js
// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {
//     try {
//         const res = await fetch(`${lang}.json`);
//         translations = await res.json();
//         currentLang = lang;

//         // فقط متن‌ها تغییر کنه، layout دست نخورده
//         document.documentElement.lang = lang;

//         applyTranslations();
//     } catch (err) {
//         console.error('Error loading language:', err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         el.textContent = translations[key] || '';
//     });
// }

// function setLanguage(lang) {
//     localStorage.setItem('lang', lang);
//     loadLanguage(lang);
// }

// // در سطح global قرار دادن
// window.loadLanguage = loadLanguage;
// window.setLanguage = setLanguage;
























// let translations = {};
// let currentLang = 'en';

// async function loadLanguage(lang) {
//     try {
//         const res = await fetch(`${lang}.json`);
//         translations = await res.json();
//         currentLang = lang;

//         // 👇 فقط زبان HTML رو ست می‌کنیم؛ نه dir و نه راست‌چین
//         document.documentElement.lang = lang;

//         applyTranslations();
//     } catch (err) {
//         console.error('Error loading language:', err);
//     }
// }

// function applyTranslations() {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//         const key = el.getAttribute('data-translate');
//         el.textContent = translations[key] || '';
//     });
// }

// function setLanguage(lang) {
//     localStorage.setItem('lang', lang);
//     loadLanguage(lang);
// }

// window.loadLanguage = loadLanguage;
// window.setLanguage = setLanguage;

