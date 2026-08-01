const input = document.getElementById('passwordInput');
const barFill = document.getElementById('barFill');
const strengthLabel = document.getElementById('strengthLabel');
const percentage = document.getElementById('percentage');
const toggleBtn = document.querySelector('.toggle-btn');
const clearBtn = document.querySelector('.clear-btn');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const title = document.getElementById('title');

let isArabic = false;

const translations = {
    en: {
        title: 'Password Strength Checker',
        placeholder: 'Enter your password',
        length: 'Length',
        uppercase: 'Uppercase',
        lowercase: 'Lowercase',
        numbers: 'Numbers',
        special: 'Special Character',
        uncommon: 'Uncommon Password',
        strength: 'Strength',
        low: 'Low',
        medium: 'Medium',
        high: 'High',
        langBtn: '🌐 العربية',
        subtitle: 'All checks happen locally on your device. No data is sent to any server.',
    },
    ar: {
        title: 'فحص قوة كلمة المرور',
        placeholder: 'أدخل كلمة المرور',
        length: 'الطول',
        uppercase: 'حروف كبيرة',
        lowercase: 'حروف صغيرة',
        numbers: 'أرقام',
        special: 'رموز',
        uncommon: 'غير متداولة',
        strength: 'القوة',
        low: 'ضعيفة',
        medium: 'متوسطة',
        high: 'قوية',
        langBtn: '🌐 English',
        subtitle: 'جميع العمليات تتم محلياً على جهازك، لا تُرسل أي بيانات لأي خادم',
    }
};

let commonPasswords = [];

fetch('common-passwords.txt')
    .then(res => res.text())
    .then(text => {
        commonPasswords = text.split('\n').map(p => p.trim().toLowerCase());
    });

const criteria = {
    length: (p) => p.length >= 8,
    uppercase: (p) => /[A-Z]/.test(p),
    lowercase: (p) => /[a-z]/.test(p),
    numbers: (p) => /[0-9]/.test(p),
    special: (p) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(p),
    uncommon: (p) => !commonPasswords.includes(p.toLowerCase())
};

function applyLanguage() {
    const lang = isArabic ? 'ar' : 'en';
    const t = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

    title.textContent = t.title;
    input.placeholder = t.placeholder;
    langToggle.textContent = t.langBtn;

    document.getElementById('subtitle').textContent = t.subtitle;
    document.getElementById('strengthText').textContent = t.strength;
    document.getElementById('length').childNodes[0].textContent = t.length;
    document.getElementById('uppercase').childNodes[0].textContent = t.uppercase;
    document.getElementById('lowercase').childNodes[0].textContent = t.lowercase;
    document.getElementById('numbers').childNodes[0].textContent = t.numbers;
    document.getElementById('special').childNodes[0].textContent = t.special;
    document.getElementById('uncommon').childNodes[0].textContent = t.uncommon;

    const current = strengthLabel.textContent;
    if (current === translations['en'].low || current === translations['ar'].low)
        strengthLabel.textContent = t.low;
    else if (current === translations['en'].medium || current === translations['ar'].medium)
        strengthLabel.textContent = t.medium;
    else if (current === translations['en'].high || current === translations['ar'].high)
        strengthLabel.textContent = t.high;
}

input.addEventListener('input', () => {
    const val = input.value;
    const lang = isArabic ? 'ar' : 'en';
    const t = translations[lang];

    if (val === '') {
        document.querySelectorAll('.criteria li').forEach(el => {
            el.classList.remove('pass', 'fail');
        });
        barFill.style.width = '0%';
        barFill.style.backgroundColor = '#ccc';
        strengthLabel.textContent = 'XX';
        percentage.textContent = '0%';
        document.querySelector('.card').classList.remove('strength-low', 'strength-medium', 'strength-high');
        return;
    }

    let passed = 0;

    for (const [key, test] of Object.entries(criteria)) {
        const el = document.getElementById(key);
        if (test(val)) {
            el.classList.add('pass');
            el.classList.remove('fail');
            passed++;
        } else {
            el.classList.remove('pass');
            el.classList.add('fail');
        }
    }

    const percent = Math.round((passed / 6) * 100);
    percentage.textContent = percent + '%';
    barFill.style.width = percent + '%';

const card = document.querySelector('.card');
    card.classList.remove('strength-low', 'strength-medium', 'strength-high');

    if (percent <= 33) {
        barFill.style.backgroundColor = '#e53935';
        strengthLabel.textContent = t.low;
        card.classList.add('strength-low');
    } else if (percent <= 66) {
        barFill.style.backgroundColor = '#f9c700';
        strengthLabel.textContent = t.medium;
        card.classList.add('strength-medium');
    } else {
        barFill.style.backgroundColor = '#43a047';
        strengthLabel.textContent = t.high;
        card.classList.add('strength-high');
    }

});

toggleBtn.addEventListener('click', () => {
    input.type = input.type === 'password' ? 'text' : 'password';
});

clearBtn.addEventListener('click', () => {
    input.value = '';
    input.dispatchEvent(new Event('input'));
});

langToggle.addEventListener('click', () => {
    isArabic = !isArabic;
    applyLanguage();
    input.dispatchEvent(new Event('input'));
});
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeToggle.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
});
