const circle1 = document.getElementById('circle2');
const startBtn1 = document.getElementById('startBtn2');
const statusText = document.getElementById('circle2');

const inhaleTime = 1000; // ۱ ثانیه دم
const exhaleTime = 1000; // ۱ ثانیه بازدم
const totalDuration = 15000; // کل زمان = ۱۵ ثانیه

startBtn1.addEventListener('click', start);

function start() {
    startBtn1.disabled = true;
    let elapsed = 0;

    function runCycle() {
        if (elapsed >= totalDuration) {
            statusText.textContent = "";
            startBtn1.disabled = false;
            return;
        }

        // --- دم ---
        statusText.textContent = "Inhale";
        circle1.style.transition = `transform ${inhaleTime / 1000}s ease-in-out`;
        setTimeout(() => {
            circle1.style.transform = 'scale(1.5)';
        }, 20);

        // --- بازدم ---
        setTimeout(() => {
            statusText.textContent = "Exhale";
            circle1.style.transition = `transform ${exhaleTime / 1000}s ease-in-out`;
            setTimeout(() => {
                circle1.style.transform = 'scale(1)';
            }, 20);
        }, inhaleTime);

        // برو چرخه بعد
        elapsed += inhaleTime + exhaleTime;
        setTimeout(runCycle, inhaleTime + exhaleTime);
    }

    runCycle();
}

// document.addEventListener('DOMContentLoaded', () => {
//     const savedLang = localStorage.getItem('lang') || 'en';
//     loadLanguage(savedLang);
// });