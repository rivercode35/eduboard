const i18n = {
    vi: {
        start: 'Bắt đầu',
        pause: 'Tạm dừng',
        reset: 'Đặt lại',
        set: 'Cài đặt',
        set_time: 'Cài đặt thời gian',
        minutes: 'Phút',
        seconds: 'Giây',
        ok: 'OK',
        cancel: 'Hủy'
    },
    en: {
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        set: 'Set',
        set_time: 'Set time',
        minutes: 'Minutes',
        seconds: 'Seconds',
        ok: 'OK',
        cancel: 'Cancel'
    }
};

const shell = document.getElementById('timerShell');
const timeDisplay = document.getElementById('timeDisplay');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const setBtn = document.getElementById('setBtn');
const closeBtn = document.getElementById('closeBtn');
const setDialog = document.getElementById('setDialog');
const minutesInput = document.getElementById('minutesInput');
const secondsInput = document.getElementById('secondsInput');
const applyBtn = document.getElementById('applyBtn');
const cancelBtn = document.getElementById('cancelBtn');

let lang = 'vi';
let defaultSeconds = 5 * 60;
let remainingSeconds = defaultSeconds;
let deadline = 0;
let timerId = 0;
let running = false;
let dragPointerId = null;

function t(key) {
    return i18n[lang]?.[key] || i18n.en[key] || key;
}

function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.ceil(totalSeconds));
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function renderTime() {
    timeDisplay.textContent = formatTime(remainingSeconds);
}

function refreshLanguage(nextLang = lang) {
    lang = nextLang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
}

function setTheme(theme = 'dark') {
    document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
}

function startTimer() {
    if (running || remainingSeconds <= 0) return;
    running = true;
    deadline = performance.now() + remainingSeconds * 1000;
    tick();
}

function pauseTimer() {
    if (!running) return;
    running = false;
    clearTimeout(timerId);
    remainingSeconds = Math.max(0, (deadline - performance.now()) / 1000);
    renderTime();
}

function resetTimer() {
    running = false;
    clearTimeout(timerId);
    remainingSeconds = defaultSeconds;
    renderTime();
}

function tick() {
    if (!running) return;
    remainingSeconds = Math.max(0, (deadline - performance.now()) / 1000);
    renderTime();
    if (remainingSeconds <= 0) {
        running = false;
        return;
    }
    timerId = setTimeout(tick, 150);
}

function openSetDialog() {
    pauseTimer();
    minutesInput.value = Math.floor(defaultSeconds / 60);
    secondsInput.value = defaultSeconds % 60;
    setDialog.showModal();
    minutesInput.focus();
}

function applyTime(event) {
    event.preventDefault();
    const minutes = Math.max(0, Math.min(999, Number(minutesInput.value || 0)));
    const seconds = Math.max(0, Math.min(59, Number(secondsInput.value || 0)));
    defaultSeconds = Math.max(1, Math.floor(minutes) * 60 + Math.floor(seconds));
    remainingSeconds = defaultSeconds;
    renderTime();
    setDialog.close();
}

function postToParent(message) {
    window.parent?.postMessage?.(message, '*');
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
setBtn.addEventListener('click', openSetDialog);
closeBtn.addEventListener('click', () => postToParent({ type: 'timer-close' }));
applyBtn.addEventListener('click', applyTime);
cancelBtn.addEventListener('click', () => setDialog.close());

shell.addEventListener('pointerdown', event => {
    if (event.target.closest('button') || event.target.closest('dialog')) return;
    dragPointerId = event.pointerId;
    shell.setPointerCapture?.(event.pointerId);
    postToParent({ type: 'timer-drag-start', x: event.clientX, y: event.clientY, screenX: event.screenX, screenY: event.screenY });
});

shell.addEventListener('pointermove', event => {
    if (dragPointerId !== event.pointerId) return;
    postToParent({ type: 'timer-drag-move', x: event.clientX, y: event.clientY, screenX: event.screenX, screenY: event.screenY });
});

shell.addEventListener('pointerup', event => {
    if (dragPointerId !== event.pointerId) return;
    shell.releasePointerCapture?.(event.pointerId);
    dragPointerId = null;
    postToParent({ type: 'timer-drag-end' });
});

window.addEventListener('message', event => {
    if (event.data?.type !== 'timer-sync') return;
    refreshLanguage(event.data.lang);
    setTheme(event.data.theme);
});

refreshLanguage('vi');
setTheme('dark');
renderTime();
