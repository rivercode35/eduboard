document.addEventListener('DOMContentLoaded', function() {
    const wheelCanvas = document.getElementById('wheelCanvas');
    const spinButton = document.getElementById('spinButton');
    const nameInput = document.getElementById('nameInput');
    const addButton = document.getElementById('addButton');
    const namesList = document.getElementById('namesList');
    const itemCount = document.getElementById('itemCount');
    const sampleButton = document.getElementById('sampleButton');
    const clearButton = document.getElementById('clearButton');
    const spinTime = document.getElementById('spinTime');
    const spinTimeValue = document.getElementById('spinTimeValue');
    const wheelTheme = document.getElementById('wheelTheme');
    const soundToggle = document.getElementById('soundToggle');
    const settingsToggle = document.getElementById('settingsToggle');
    const settingsMenu = document.getElementById('settingsMenu');
    const resultsSidebar = document.getElementById('resultsSidebar');
    const resultsToggle = document.getElementById('resultsToggle');
    const closeSidebar = document.getElementById('closeSidebar');
    const resultsList = document.getElementById('resultsList');
    const resultsBadge = document.getElementById('resultsBadge');
    const resultModal = document.getElementById('resultModal');
    const winnerName = document.getElementById('winnerName');
    const spinAgain = document.getElementById('spinAgain');
    const removeWinner = document.getElementById('removeWinner');
    const removeAndSpin = document.getElementById('removeAndSpin');
    const closeModal = document.getElementById('closeModal');
    const numberListModal = document.getElementById('numberListModal');
    const numberFrom = document.getElementById('numberFrom');
    const numberTo = document.getElementById('numberTo');
    const confirmNumberList = document.getElementById('confirmNumberList');
    const cancelNumberList = document.getElementById('cancelNumberList');
    const exportResults = document.getElementById('exportResults');
    const clearResults = document.getElementById('clearResults');

    const i18n = {
        vi: {
            app_title: 'Gọi tên ngẫu nhiên',
            name_placeholder: 'Thêm tên hoặc dán danh sách, mỗi dòng một mục',
            add: 'Thêm',
            create_number_list: 'Danh sách số',
            clear_all: 'Xóa tất cả',
            items_to_spin: 'Danh sách quay',
            settings: 'Cài đặt',
            spin_duration: 'Thời gian quay (giây)',
            wheel_theme: 'Màu vòng quay',
            theme_vibrant: 'Màu rực rỡ',
            theme_pastel: 'Màu pastel',
            theme_monochrome: 'Đơn sắc',
            theme_rainbow: 'Cầu vồng',
            sound_effects: 'Hiệu ứng âm thanh',
            results_history: 'Lịch sử kết quả',
            export: 'Xuất',
            clear: 'Xóa',
            winner_title: 'Người được chọn là...',
            spin_again: 'Quay lại',
            remove: 'Xóa',
            remove_and_spin: 'Xóa và quay tiếp',
            close: 'Đóng',
            from: 'Từ',
            to: 'Đến',
            to_placeholder: 'Nhập số cuối',
            cancel: 'Hủy',
            empty_line_1: 'Thêm mục để bắt đầu',
            empty_line_2: 'Có thể dán nhiều dòng vào ô nhập',
            number_required: 'Vui lòng nhập số bắt đầu và số kết thúc.',
            number_order: 'Số kết thúc phải lớn hơn hoặc bằng số bắt đầu.',
            large_list_confirm: count => `Tạo ${count} số? Danh sách lớn có thể làm vòng quay chậm hơn.`,
            clear_items_confirm: 'Bạn có chắc muốn xóa tất cả mục?',
            no_results_export: 'Chưa có kết quả để xuất.',
            clear_results_confirm: 'Bạn có chắc muốn xóa lịch sử kết quả?',
            csv_name: 'Tên',
            csv_time: 'Thời gian'
        },
        en: {
            app_title: 'Random name',
            name_placeholder: 'Add names or paste a list, one item per line',
            add: 'Add',
            create_number_list: 'Number list',
            clear_all: 'Clear all',
            items_to_spin: 'Items to spin',
            settings: 'Settings',
            spin_duration: 'Spin duration (seconds)',
            wheel_theme: 'Wheel theme',
            theme_vibrant: 'Vibrant Colors',
            theme_pastel: 'Pastel Colors',
            theme_monochrome: 'Monochrome',
            theme_rainbow: 'Rainbow',
            sound_effects: 'Sound effects',
            results_history: 'Results History',
            export: 'Export',
            clear: 'Clear',
            winner_title: 'And the winner is...',
            spin_again: 'Spin Again',
            remove: 'Remove',
            remove_and_spin: 'Remove and Spin',
            close: 'Close',
            from: 'From',
            to: 'To',
            to_placeholder: 'Enter end number',
            cancel: 'Cancel',
            empty_line_1: 'Add items to begin',
            empty_line_2: 'Paste multiple lines into the input',
            number_required: 'Please enter both start and end numbers.',
            number_order: 'The end number must be greater than or equal to the start number.',
            large_list_confirm: count => `Create ${count} numbers? A large list can make the wheel slower.`,
            clear_items_confirm: 'Are you sure you want to clear all items?',
            no_results_export: 'No results to export.',
            clear_results_confirm: 'Are you sure you want to clear all results?',
            csv_name: 'Name',
            csv_time: 'Time'
        }
    };

    let currentLang = 'vi';
    let items = [];
    let results = [];
    let isSpinning = false;
    let lastWinnerIndex = -1;
    let currentAngle = 0;
    let lastTickStep = -1;
    let audioContext = null;
    const ctx = wheelCanvas.getContext('2d');
    let wheelSize = 500;
    let center = 250;
    let radius = 230;

    const themes = {
        vibrant: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFBE0B', '#FB5607', '#8338EC', '#3A86FF'],
        pastel: ['#FFD3B6', '#FFAAA5', '#FF8B94', '#D4A5A5', '#9CECDB', '#A0E7E5', '#B5F2EA'],
        monochrome: ['#F8F9FA', '#E9ECEF', '#DEE2E6', '#CED4DA', '#ADB5BD', '#6C757D', '#495057'],
        rainbow: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3']
    };

    function t(key, ...args) {
        const value = i18n[currentLang]?.[key] ?? i18n.en[key] ?? key;
        return typeof value === 'function' ? value(...args) : value;
    }

    function refreshLanguage(lang = currentLang) {
        currentLang = lang === 'en' ? 'en' : 'vi';
        document.documentElement.lang = currentLang;
        document.title = t('app_title');
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t(el.dataset.i18n);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = t(el.dataset.i18nPlaceholder);
        });
        renderWheel();
    }

    function refreshTheme(theme = 'light') {
        document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    }

    function getPreferredLanguage() {
        try {
            const parentLang = window.parent?.document?.documentElement?.lang;
            if (parentLang === 'en' || parentLang === 'vi') return parentLang;
        } catch {}
        return 'vi';
    }

    function init() {
        loadFromLocalStorage();
        setupEventListeners();
        refreshLanguage(getPreferredLanguage());
        updateItemCount();
        updateResultsBadge();
    }

    function setupEventListeners() {
        spinButton.addEventListener('click', startSpin);
        addButton.addEventListener('click', addItemsFromInput);
        nameInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) addItemsFromInput();
        });
        nameInput.addEventListener('paste', function() {
            setTimeout(() => {
                if (nameInput.value.includes('\n')) addItemsFromInput();
            }, 0);
        });

        sampleButton.addEventListener('click', openNumberListModal);
        clearButton.addEventListener('click', clearItems);
        spinTime.addEventListener('input', function() {
            spinTimeValue.textContent = this.value;
            saveToLocalStorage();
        });
        wheelTheme.addEventListener('change', () => {
            renderWheel();
            saveToLocalStorage();
        });
        soundToggle.addEventListener('change', saveToLocalStorage);
        settingsToggle.addEventListener('click', toggleSettingsMenu);
        document.addEventListener('click', closeSettingsMenuOnOutsideClick);
        resultsToggle.addEventListener('click', toggleSidebar);
        closeSidebar.addEventListener('click', toggleSidebar);
        spinAgain.addEventListener('click', function() {
            resultModal.classList.remove('open');
            startSpin();
        });
        removeWinner.addEventListener('click', removeWinningItem);
        removeAndSpin.addEventListener('click', function() {
            if (removeWinningItem()) startSpin();
        });
        closeModal.addEventListener('click', function() {
            resultModal.classList.remove('open');
        });
        confirmNumberList.addEventListener('click', createNumberList);
        cancelNumberList.addEventListener('click', function() {
            numberListModal.classList.remove('open');
        });
        numberListModal.addEventListener('click', function(e) {
            if (e.target === numberListModal) numberListModal.classList.remove('open');
        });
        numberTo.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') createNumberList();
        });
        exportResults.addEventListener('click', exportResultsToFile);
        clearResults.addEventListener('click', clearResultsHistory);

        const resizeObserver = new ResizeObserver(() => renderWheel());
        resizeObserver.observe(wheelCanvas);
    }

    function renderWheel() {
        syncCanvasResolution();
        if (items.length === 0) {
            drawEmptyWheel();
            return;
        }

        ctx.clearRect(0, 0, wheelSize, wheelSize);
        const selectedTheme = themes[wheelTheme.value] || themes.vibrant;
        const segmentAngle = (2 * Math.PI) / items.length;
        const fontSize = getWheelFontSize(items.length);

        for (let i = 0; i < items.length; i++) {
            const startAngle = i * segmentAngle + currentAngle;
            const endAngle = (i + 1) * segmentAngle + currentAngle;

            ctx.fillStyle = selectedTheme[i % selectedTheme.length];
            ctx.beginPath();
            ctx.moveTo(center, center);
            ctx.arc(center, center, radius, startAngle, endAngle);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = items.length > 80 ? 1 : 2;
            ctx.stroke();

            if (fontSize >= 6) {
                ctx.save();
                ctx.translate(center, center);
                ctx.rotate(startAngle + segmentAngle / 2);
                ctx.textAlign = 'right';
                ctx.fillStyle = '#333';
                ctx.font = `bold ${fontSize}px Inter, Arial, sans-serif`;

                const maxTextWidth = Math.max(28, radius * 0.72);
                let displayText = items[i].name;
                let textWidth = ctx.measureText(displayText).width;

                while (textWidth > maxTextWidth && displayText.length > 2) {
                    displayText = displayText.substring(0, displayText.length - 1);
                    textWidth = ctx.measureText(`${displayText}...`).width;
                }

                if (displayText.length < items[i].name.length) displayText += '...';
                ctx.fillText(displayText, radius - 10, Math.max(3, fontSize * 0.3));
                ctx.restore();
            }
        }

        ctx.beginPath();
        ctx.arc(center, center, 20, 0, 2 * Math.PI);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    function syncCanvasResolution() {
        const rect = wheelCanvas.getBoundingClientRect();
        const nextSize = Math.max(1, Math.round(Math.min(rect.width, rect.height)));
        const dpr = Math.max(1, window.devicePixelRatio || 1);
        const pixelSize = Math.round(nextSize * dpr);

        if (wheelCanvas.width !== pixelSize || wheelCanvas.height !== pixelSize) {
            wheelCanvas.width = pixelSize;
            wheelCanvas.height = pixelSize;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        wheelSize = nextSize;
        center = wheelSize / 2;
        radius = Math.max(10, center - Math.max(14, wheelSize * 0.04));
    }

    function getWheelFontSize(count) {
        if (count <= 12) return 20;
        if (count <= 24) return 17;
        if (count <= 40) return 13;
        if (count <= 70) return 10;
        if (count <= 110) return 8;
        return 6;
    }

    function drawEmptyWheel() {
        ctx.clearRect(0, 0, wheelSize, wheelSize);
        ctx.beginPath();
        ctx.arc(center, center, radius, 0, 2 * Math.PI);
        ctx.fillStyle = '#f5f5f5';
        ctx.fill();
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#999';
        ctx.font = 'bold 20px Inter, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(t('empty_line_1'), center, center - 10);
        ctx.font = '16px Inter, Arial, sans-serif';
        ctx.fillText(t('empty_line_2'), center, center + 20);
    }

    function startSpin() {
        if (isSpinning || items.length < 2) return;

        ensureAudioContext();
        isSpinning = true;
        lastTickStep = -1;
        spinButton.classList.add('pulse');
        spinButton.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i>';
        playSpinStartSound();

        const spinDuration = parseInt(spinTime.value, 10) * 1000;
        const startTime = performance.now();
        const rotations = 5 + Math.random() * 3;
        const segmentAngle = (2 * Math.PI) / items.length;
        const winningSegment = Math.floor(Math.random() * items.length);
        
        // Align the winningSegment (middle of the segment) under the top triangle pointer (3 * Math.PI / 2)
        const pointerAngle = 3 * Math.PI / 2;
        const winningSegmentAngle = (winningSegment + 0.5) * segmentAngle;
        let baseTargetAngle = pointerAngle - winningSegmentAngle;
        baseTargetAngle = (baseTargetAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const currentAngleMod = (currentAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        let angleDiff = baseTargetAngle - currentAngleMod;
        if (angleDiff <= 0) {
            angleDiff += 2 * Math.PI;
        }
        
        const targetAngle = currentAngle + (rotations * 2 * Math.PI) + angleDiff;
        const initialAngle = currentAngle;

        function animateSpin(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / spinDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            currentAngle = initialAngle + (easeOut * (targetAngle - initialAngle));
            maybePlayTick(currentAngle, segmentAngle);
            renderWheel();

            if (progress < 1) {
                requestAnimationFrame(animateSpin);
            } else {
                finishSpin(winningSegment);
            }
        }

        requestAnimationFrame(animateSpin);
    }

    function finishSpin(ignoredWinningSegment) {
        isSpinning = false;
        currentAngle = (currentAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        
        // Determine the winner index dynamically based on the final angle under the pointer
        const segmentAngle = (2 * Math.PI) / items.length;
        const pointerAngle = 3 * Math.PI / 2;
        const theta_wheel = pointerAngle - currentAngle;
        const normalizedWheelAngle = (theta_wheel % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const winningSegment = Math.floor(normalizedWheelAngle / segmentAngle) % items.length;
        
        lastWinnerIndex = winningSegment;
        spinButton.classList.remove('pulse');
        spinButton.innerHTML = '<i class="fas fa-play"></i>';
        playWinSound();

        const winner = items[winningSegment];
        showWinner(winner.name);
        addResult(winner.name);
        createConfetti();
    }

    function showWinner(name) {
        winnerName.textContent = name;
        resultModal.classList.add('open');
    }

    function addItemsFromInput() {
        const names = parseItems(nameInput.value);
        if (!names.length) return;

        items.push(...names.map(name => ({ name })));
        lastWinnerIndex = -1;
        renderWheel();
        updateItemList();
        nameInput.value = '';
        nameInput.focus();
        saveToLocalStorage();
    }

    function parseItems(text) {
        return String(text || '')
            .split(/\r?\n|[,;]/)
            .map(name => name.trim())
            .filter(Boolean);
    }

    function removeItem(index) {
        items.splice(index, 1);
        lastWinnerIndex = -1;
        renderWheel();
        updateItemList();
        saveToLocalStorage();
    }

    function removeWinningItem() {
        if (lastWinnerIndex < 0 || lastWinnerIndex >= items.length) {
            resultModal.classList.remove('open');
            return false;
        }

        items.splice(lastWinnerIndex, 1);
        lastWinnerIndex = -1;
        resultModal.classList.remove('open');
        renderWheel();
        updateItemList();
        saveToLocalStorage();
        return items.length >= 2;
    }

    function updateItemList() {
        namesList.innerHTML = '';

        items.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'name-item';
            itemElement.innerHTML = `
                <span>${escapeHtml(item.name)}</span>
                <button class="remove-item" data-index="${index}" aria-label="${t('remove')}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            namesList.appendChild(itemElement);
        });

        updateItemCount();
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                removeItem(parseInt(this.dataset.index, 10));
            });
        });
    }

    function updateItemCount() {
        itemCount.textContent = items.length;
        spinButton.style.backgroundColor = items.length < 2 ? '#ccc' : 'var(--primary-color)';
    }

    function openNumberListModal() {
        numberFrom.value = numberFrom.value || 1;
        numberTo.value = '';
        numberListModal.classList.add('open');
        numberTo.focus();
    }

    function createNumberList() {
        const from = parseInt(numberFrom.value, 10);
        const to = parseInt(numberTo.value, 10);

        if (!Number.isInteger(from) || !Number.isInteger(to)) {
            alert(t('number_required'));
            return;
        }

        if (to < from) {
            alert(t('number_order'));
            return;
        }

        const total = to - from + 1;
        if (total > 1000 && !confirm(t('large_list_confirm', total))) return;

        items = Array.from({ length: total }, (_, index) => ({ name: String(from + index) }));
        lastWinnerIndex = -1;
        numberListModal.classList.remove('open');
        renderWheel();
        updateItemList();
        saveToLocalStorage();
    }

    function clearItems() {
        if (items.length === 0 || confirm(t('clear_items_confirm'))) {
            items = [];
            lastWinnerIndex = -1;
            renderWheel();
            updateItemList();
            saveToLocalStorage();
        }
    }

    function addResult(name) {
        results.unshift({
            name,
            time: new Date().toLocaleTimeString()
        });
        updateResultsList();
        updateResultsBadge();
        saveToLocalStorage();
    }

    function updateResultsList() {
        resultsList.innerHTML = '';
        results.forEach(result => {
            const resultElement = document.createElement('div');
            resultElement.className = 'result-item';
            resultElement.innerHTML = `
                <div class="result-name">${escapeHtml(result.name)}</div>
                <div class="result-time">${escapeHtml(result.time)}</div>
            `;
            resultsList.appendChild(resultElement);
        });
    }

    function updateResultsBadge() {
        resultsBadge.textContent = results.length;
    }

    function exportResultsToFile() {
        if (results.length === 0) {
            alert(t('no_results_export'));
            return;
        }

        let csvContent = 'data:text/csv;charset=utf-8,';
        csvContent += `${t('csv_name')},${t('csv_time')}\n`;
        results.forEach(result => {
            csvContent += `${result.name},${result.time}\n`;
        });

        const link = document.createElement('a');
        link.setAttribute('href', encodeURI(csvContent));
        link.setAttribute('download', 'random_name_results.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function clearResultsHistory() {
        if (results.length === 0 || confirm(t('clear_results_confirm'))) {
            results = [];
            updateResultsList();
            updateResultsBadge();
            saveToLocalStorage();
        }
    }

    function toggleSidebar() {
        resultsSidebar.classList.toggle('open');
    }

    function toggleSettingsMenu() {
        settingsMenu.hidden = !settingsMenu.hidden;
        settingsToggle.classList.toggle('active', !settingsMenu.hidden);
    }

    function closeSettingsMenuOnOutsideClick(event) {
        if (settingsMenu.hidden) return;
        if (settingsMenu.contains(event.target) || settingsToggle.contains(event.target)) return;
        settingsMenu.hidden = true;
        settingsToggle.classList.remove('active');
    }

    function createConfetti() {
        const colors = ['#FF6B6B', '#FFBE0B', '#3A86FF', '#8338EC', '#4ECDC4'];

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    function ensureAudioContext() {
        if (!soundToggle.checked) return null;
        if (!audioContext) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return null;
            audioContext = new AudioContext();
        }
        if (audioContext.state === 'suspended') audioContext.resume();
        return audioContext;
    }

    function playTone(frequency, duration = 0.08, type = 'sine', volume = 0.045) {
        const audio = ensureAudioContext();
        if (!audio) return;

        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, audio.currentTime);
        gain.gain.setValueAtTime(0.0001, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(volume, audio.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + duration);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start();
        oscillator.stop(audio.currentTime + duration + 0.02);
    }

    function playSpinStartSound() {
        playTone(220, 0.09, 'triangle', 0.04);
        setTimeout(() => playTone(330, 0.09, 'triangle', 0.035), 80);
    }

    function maybePlayTick(angle, segmentAngle) {
        if (!soundToggle.checked) return;
        const step = Math.floor(angle / segmentAngle);
        if (step === lastTickStep) return;
        lastTickStep = step;
        playTone(560, 0.025, 'square', 0.018);
    }

    function playWinSound() {
        playTone(523.25, 0.12, 'sine', 0.055);
        setTimeout(() => playTone(659.25, 0.12, 'sine', 0.055), 110);
        setTimeout(() => playTone(783.99, 0.18, 'sine', 0.055), 220);
    }

    function saveToLocalStorage() {
        const appState = {
            items,
            results,
            settings: {
                spinTime: spinTime.value,
                wheelTheme: wheelTheme.value,
                soundEnabled: soundToggle.checked
            }
        };

        localStorage.setItem('spinPickerApp', JSON.stringify(appState));
    }

    function loadFromLocalStorage() {
        const savedState = localStorage.getItem('spinPickerApp');
        if (!savedState) return;

        try {
            const appState = JSON.parse(savedState);
            if (appState.items) {
                items = appState.items;
                updateItemList();
            }
            if (appState.results) {
                results = appState.results;
                updateResultsList();
                updateResultsBadge();
            }
            if (appState.settings) {
                spinTime.value = appState.settings.spinTime || 8;
                spinTimeValue.textContent = spinTime.value;
                wheelTheme.value = appState.settings.wheelTheme || 'vibrant';
                soundToggle.checked = appState.settings.soundEnabled !== false;
            }
        } catch (e) {
            console.error('Failed to load saved state:', e);
        }
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    window.RandomNameApp = { refreshLanguage, refreshTheme };
    window.addEventListener('message', event => {
        if (event.data?.type === 'random-name-language') refreshLanguage(event.data.lang);
        if (event.data?.type === 'random-name-theme') refreshTheme(event.data.theme);
    });

    refreshTheme('light');
    init();
});
