// ===== Portfolio Application =====

// Global Variables
let radarChart = null;
let portfolioData = {};

// Function to check data in localStorage (for debugging) - defined early
function checkData() {
    const saved = localStorage.getItem('footballPortfolio');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            console.log('=== ДАННЫЕ В LOCALSTORAGE ===');
            console.log('Полные данные:', data);
            console.log('Профиль:', data.profile);
            console.log('Имя игрока:', data.profile?.playerName || data.profile?.name || 'НЕТ');
            console.log('Позиция:', data.profile?.playerPosition || data.profile?.position || 'НЕТ');
            console.log('Leadership:', data.leadership || 'НЕТ', 'длина:', data.leadership?.length || 0);
            if (data.leadership) {
                console.log('Leadership текст (первые 100 символов):', data.leadership.substring(0, 100));
            }
            console.log('Размер данных:', (saved.length / 1024).toFixed(2) + ' KB');
            
            // Show in alert for user
            const profileInfo = data.profile ? 
                `Имя: ${data.profile.playerName || data.profile.name || 'НЕТ'}\n` +
                `Позиция: ${data.profile.playerPosition || data.profile.position || 'НЕТ'}\n` +
                `Клуб: ${data.profile.currentClub || 'НЕТ'}\n` +
                `Дата рождения: ${data.profile.birthDate || 'НЕТ'}`
                : 'Нет данных профиля';
            
            alert('Данные найдены в localStorage!\n\n' + profileInfo + '\n\nПодробности в консоли (F12)');
        } catch (err) {
            console.error('Ошибка парсинга данных:', err);
            alert('Ошибка чтения данных: ' + err.message);
        }
    } else {
        console.log('Нет данных в localStorage');
        alert('Нет сохраненных данных в localStorage');
    }
}

// Explicitly attach to window for HTML onclick handlers
if (typeof window !== 'undefined') {
    window.checkData = checkData;
}

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initPhotoUpload();
    initVideoUpload();
    initRadarChart();
    initHeatmap();
    initBirthDateCalculation();
    initSliderUpdates();
    initAutoResizeTextarea();
    createPdfPreviewModal();
    
    // Восстанавливаем textarea для leadership, если он был заменен на div
    setTimeout(() => {
        const leadershipInput = document.getElementById('leadership');
        if (leadershipInput && leadershipInput.tagName === 'DIV') {
            console.log('DOMContentLoaded: обнаружен div вместо textarea, восстанавливаю textarea');
            const value = leadershipInput.textContent || '';
            const className = leadershipInput.className.replace(' leadership-text-display', '').trim();
            const placeholder = leadershipInput.getAttribute('placeholder') || 'Капитан молодёжки / Вице-капитан / Youth Captain / Vice-Captain';
            
            const textarea = document.createElement('textarea');
            textarea.className = className;
            textarea.id = 'leadership';
            textarea.value = value;
            textarea.setAttribute('placeholder', placeholder);
            
            if (leadershipInput.parentNode) {
                leadershipInput.parentNode.replaceChild(textarea, leadershipInput);
                // Применяем стили переноса
                textarea.style.setProperty('white-space', 'pre-wrap', 'important');
                textarea.style.setProperty('word-wrap', 'break-word', 'important');
                textarea.style.setProperty('word-break', 'break-word', 'important');
                textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
                textarea.style.setProperty('overflow-x', 'hidden', 'important');
                // Инициализируем авто-изменение размера
                if (typeof initAutoResizeTextarea === 'function') {
                    initAutoResizeTextarea();
                }
                console.log('DOMContentLoaded: textarea восстановлен');
            }
        }
        
        // Вставляем текст по умолчанию, если поле пустое
        const leadershipEl = document.getElementById('leadership');
        if (leadershipEl) {
            // Если это div, восстанавливаем textarea
            if (leadershipEl.tagName === 'DIV') {
                const value = leadershipEl.textContent || '';
                const className = leadershipEl.className.replace(' leadership-text-display', '').trim();
                const placeholder = leadershipEl.getAttribute('placeholder') || 'Капитан молодёжки / Вице-капитан / Youth Captain / Vice-Captain';
                
                const textarea = document.createElement('textarea');
                textarea.className = className;
                textarea.id = 'leadership';
                textarea.value = value;
                textarea.setAttribute('placeholder', placeholder);
                
                if (leadershipEl.parentNode) {
                    leadershipEl.parentNode.replaceChild(textarea, leadershipEl);
                    // Применяем стили переноса
                    textarea.style.setProperty('white-space', 'pre-wrap', 'important');
                    textarea.style.setProperty('word-wrap', 'break-word', 'important');
                    textarea.style.setProperty('word-break', 'break-word', 'important');
                    textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
                    textarea.style.setProperty('overflow-x', 'hidden', 'important');
                    // Инициализируем авто-изменение размера
                    if (typeof initAutoResizeTextarea === 'function') {
                        initAutoResizeTextarea();
                    }
                    console.log('DOMContentLoaded: textarea восстановлен из div');
                }
            }
            
            // Теперь вставляем текст, если поле пустое
            const finalLeadershipEl = document.getElementById('leadership');
            if (finalLeadershipEl && finalLeadershipEl.tagName === 'TEXTAREA' && !finalLeadershipEl.value.trim()) {
                const defaultText = 'Проявляет лидерские качества через личный пример, находя нестандартные решения для взлома обороны соперника. Вдохновляет команду на активные действия в финальной трети поля и мотивирует партнеров играть до конца.';
                finalLeadershipEl.value = defaultText;
                // Auto-resize
                setTimeout(() => {
                    if (finalLeadershipEl.value) {
                        finalLeadershipEl.style.height = 'auto';
                        finalLeadershipEl.style.height = finalLeadershipEl.scrollHeight + 'px';
                    }
                    if (typeof initAutoResizeTextarea === 'function') {
                        initAutoResizeTextarea();
                    }
                }, 100);
                // Сохраняем в localStorage
                setTimeout(() => {
                    const data = collectAllData();
                    localStorage.setItem('footballPortfolio', JSON.stringify(data));
                    console.log('DOMContentLoaded: текст leadership вставлен и сохранен, длина:', finalLeadershipEl.value.length);
                }, 200);
            }
        }
    }, 500);
    
    // Привязываем авто-расширение к полю Амплуа (contenteditable div)
    const pos = document.getElementById("playerPosition");
    if (pos) {
        pos.addEventListener("input", () => autoExpandDiv(pos));
        pos.addEventListener("paste", () => {
            setTimeout(() => autoExpandDiv(pos), 10);
        });
        window.addEventListener("load", () => autoExpandDiv(pos));
        // Вызываем при загрузке страницы
        setTimeout(() => autoExpandDiv(pos), 200);
    }
    
    // Привязываем авто-адаптацию текста к полю "Владение ногами"
    const footBalance = document.querySelector('.foot-balance-input');
    if (footBalance) {
        footBalance.addEventListener('input', () => autoFitInputText(footBalance));
        window.addEventListener('load', () => autoFitInputText(footBalance));
        // Вызываем после загрузки данных
        setTimeout(() => autoFitInputText(footBalance), 300);
    }

    // Загружаем данные после небольшой задержки, чтобы все элементы были готовы
    setTimeout(() => {
        console.log('Загружаю сохраненные данные...');
        loadSavedData();
        // После загрузки данных также применяем авто-расширение
        if (pos) {
            setTimeout(() => autoExpandDiv(pos), 100);
        }
        // После загрузки данных также применяем авто-адаптацию для footBalance
        if (footBalance) {
            setTimeout(() => autoFitInputText(footBalance), 100);
        }
        
        // Проверяем, есть ли уже URL видео и генерируем QR
        setTimeout(() => {
            const highlightsUrl = document.getElementById('highlightsUrl');
            if (highlightsUrl && highlightsUrl.value) {
                console.log('Найден сохраненный URL видео, генерирую QR...');
                generateVideoQR(highlightsUrl.value);
            }
        }, 500);
    }, 100);
});

// ===== Photo Upload =====
function initPhotoUpload() {
    const photoInput = document.getElementById('photoInput');
    const photoFrame = document.getElementById('photoFrame');
    const photoPlaceholder = document.getElementById('photoPlaceholder');
    const playerPhoto = document.getElementById('playerPhoto');

    photoFrame.addEventListener('click', () => {
        photoInput.click();
    });

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                playerPhoto.src = event.target.result;
                playerPhoto.style.display = 'block';
                photoPlaceholder.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
}

// ===== Video Upload =====
function initVideoUpload() {
    const highlightsFile = document.getElementById('highlightsFile');
    const highlightsVideo = document.getElementById('highlightsVideo');
    const highlightsPreview = document.getElementById('highlightsPreview');

    highlightsFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            highlightsVideo.src = url;
            highlightsVideo.style.display = 'block';
            highlightsVideo.controls = true;
            highlightsPreview.classList.add('has-video');
            
            // Store video file name for PDF
            highlightsVideo.dataset.filename = file.name;
            
            // Update video cover for PDF
            setTimeout(() => updateVideoCover(), 500);
        }
    });

    // Handle video URL inputs
    const urlInputs = ['highlightsUrl'];
    urlInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (!input) return;
        
        input.addEventListener('change', () => {
            const url = input.value;
            if (url) {
                // Convert YouTube/Vimeo URLs to embed format
                const embedUrl = getEmbedUrl(url);
                console.log(`Video URL set: ${embedUrl}`);
                
                // Show thumbnail for YouTube videos
                updateVideoThumbnail(inputId, url);
                
                // Update video cover for PDF
                updateVideoCover();
                
                // 🔥 Генерация QR по ссылке
                setTimeout(() => {
                    generateVideoQR(url);
                }, 100);
            } else {
                // Если URL пустой, скрываем QR и мотивационный текст
                const container = document.getElementById("videoQrContainer");
                if (container) {
                    container.innerHTML = '';
                    if (container._qrCode) {
                        delete container._qrCode;
                    }
                }
                const qrMotivation = document.querySelector(".qr-motivation");
                if (qrMotivation) {
                    qrMotivation.classList.remove("visible");
                }
            }
        });
        
        // Также генерируем QR при вводе (input event)
        input.addEventListener('input', () => {
            const url = input.value;
            if (url && url.length > 10) { // Минимальная длина URL
                setTimeout(() => {
                    generateVideoQR(url);
                }, 300);
            }
        });
    });
}

// Функция для нормализации YouTube URL для QR-кода
function normalizeUrlForQR(url) {
    if (!url || url.trim() === '') return url;
    
    url = url.trim();
    
    // Если URL уже начинается с http:// или https://, оставляем как есть
    if (url.startsWith('http://') || url.startsWith('https://')) {
        // Конвертируем youtu.be в youtube.com/watch
        url = url.replace(/youtu\.be\/([a-zA-Z0-9_-]+)/, 'youtube.com/watch?v=$1');
        
        // Убираем параметры embed и другие лишние параметры, оставляем только v
        if (url.includes('youtube.com/embed/')) {
            const videoId = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
            if (videoId && videoId[1]) {
                url = `https://www.youtube.com/watch?v=${videoId[1]}`;
            }
        } else if (url.includes('youtube.com/watch')) {
            // Оставляем только параметр v, убираем остальные
            const match = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
            if (match && match[1]) {
                url = `https://www.youtube.com/watch?v=${match[1]}`;
            }
        }
        
        return url;
    } else {
        // Если URL не начинается с http, добавляем https://
        // Предполагаем, что это короткая ссылка youtu.be
        if (url.includes('youtu.be/')) {
            const videoId = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
            if (videoId && videoId[1]) {
                return `https://www.youtube.com/watch?v=${videoId[1]}`;
            }
        }
        return `https://${url}`;
    }
}

function generateVideoQR(url) {
    if (!url || url.trim() === '') {
        console.log('generateVideoQR: URL пустой, пропускаю генерацию');
        return;
    }
    
    const container = document.getElementById("videoQrContainer");
    if (!container) {
        console.warn('generateVideoQR: контейнер не найден');
        return;
    }

    // Нормализуем URL для QR-кода (должен быть обычный URL, не embed)
    const normalizedUrl = normalizeUrlForQR(url);
    console.log('generateVideoQR: оригинальный URL:', url);
    console.log('generateVideoQR: нормализованный URL для QR:', normalizedUrl);

    // Генерация QR
    if (typeof QRCode !== 'undefined') {
        try {
            // Очищаем контейнер перед созданием нового QR
            container.innerHTML = '';
            
            // Создаем новый QR-код с нормализованным URL
            const qrCode = new QRCode(container, {
                text: normalizedUrl,
                width: 130,
                height: 130,
                correctLevel: QRCode.CorrectLevel.H,
                colorDark: '#000000',
                colorLight: '#FFFFFF'
            });
            
            // Сохраняем ссылку для возможной очистки
            container._qrCode = qrCode;
            
            // Делаем QR код кликабельным - добавляем обработчик клика после создания
            // Используем setTimeout, так как canvas создается асинхронно
            setTimeout(() => {
                // Делаем контейнер кликабельным
                container.style.cursor = 'pointer';
                container.title = 'Нажмите, чтобы открыть видео';
                container.onclick = function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(normalizedUrl, '_blank');
                };
                
                // Также делаем кликабельным canvas внутри контейнера
                const canvas = container.querySelector('canvas');
                if (canvas) {
                    canvas.style.cursor = 'pointer';
                    canvas.onclick = function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(normalizedUrl, '_blank');
                    };
                }
                
                // Также делаем кликабельным img, если он есть (некоторые версии библиотеки создают img)
                const img = container.querySelector('img');
                if (img) {
                    img.style.cursor = 'pointer';
                    img.onclick = function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(normalizedUrl, '_blank');
                    };
                }
            }, 100);
            
            console.log('generateVideoQR: QR-код успешно сгенерирован для URL:', normalizedUrl);
            
            // Показываем мотивационный текст
            const qrMotivation = document.querySelector(".qr-motivation");
            if (qrMotivation) {
                qrMotivation.classList.add("visible");
            }
        } catch (error) {
            console.error('generateVideoQR: ошибка при генерации QR:', error);
            console.error('Stack:', error.stack);
        }
    } else {
        console.warn('QRCode library not loaded. Проверьте подключение библиотеки qrcodejs');
    }
}

function updateVideoThumbnail(inputId, url) {
    const previewMap = {
        'highlightsUrl': 'highlightsPreview'
    };
    
    const previewId = previewMap[inputId];
    if (!previewId) return;
    
    const preview = document.getElementById(previewId);
    if (!preview) return;
    
    // For YouTube, show thumbnail
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
        if (videoId) {
            const thumbnailUrl = `https://img.youtube.com/vi/${videoId[1]}/hqdefault.jpg`;
            let thumb = preview.querySelector('.video-thumbnail');
            if (!thumb) {
                thumb = document.createElement('img');
                thumb.className = 'video-thumbnail';
                preview.appendChild(thumb);
            }
            thumb.src = thumbnailUrl;
            thumb.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;';
            preview.classList.add('has-video');
        }
    }
}

function getEmbedUrl(url) {
    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
        if (videoId) {
            return `https://www.youtube.com/embed/${videoId[1]}`;
        }
    }
    // Vimeo
    if (url.includes('vimeo.com')) {
        const videoId = url.match(/vimeo\.com\/(\d+)/);
        if (videoId) {
            return `https://player.vimeo.com/video/${videoId[1]}`;
        }
    }
    return url;
}

// ===== Radar Chart =====
function initRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    const data = {
        labels: ['Атака', 'Оборона', 'Пас', 'Техника', 'Физика', 'Скорость'],
        datasets: [{
            label: 'Навыки игрока',
            data: [70, 40, 80, 85, 65, 75],
            backgroundColor: 'rgba(108, 171, 221, 0.35)',
            borderColor: '#003E8C',
            borderWidth: 3,
            pointBackgroundColor: '#4A90E2',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#003E8C',
            pointRadius: 5,
            pointHoverRadius: 7
        }]
    };

    const config = {
        type: 'radar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            aspectRatio: 1,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    pointLabels: {
                        font: {
                            size: 10,
                            family: 'Montserrat',
                            weight: '600'
                        },
                        color: '#4A5568'
                    },
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: {
                        stepSize: 20,
                        font: {
                            size: 8
                        },
                        color: '#718096',
                        backdropColor: 'transparent'
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        font: {
                            family: 'Montserrat',
                            size: 9
                        },
                        padding: 8,
                        usePointStyle: true,
                        boxWidth: 10
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 58, 95, 0.9)',
                    titleFont: {
                        family: 'Montserrat',
                        size: 10
                    },
                    bodyFont: {
                        family: 'Montserrat',
                        size: 9
                    },
                    padding: 8,
                    cornerRadius: 6
                }
            },
            elements: {
                line: {
                    tension: 0.1
                }
            }
        }
    };

    radarChart = new Chart(ctx, config);
}

function initSliderUpdates() {
    const sliders = document.querySelectorAll('.skill-slider');
    
    sliders.forEach(slider => {
        slider.addEventListener('input', (e) => {
            const value = e.target.value;
            e.target.nextElementSibling.textContent = value;
            updateRadarChart();
        });
    });
}

function updateRadarChart() {
    if (!radarChart) return;
    
    const skills = ['attack', 'defense', 'passing', 'technique', 'physical', 'speed'];
    const values = skills.map(skill => {
        const slider = document.querySelector(`[data-skill="${skill}"]`);
        return slider ? parseInt(slider.value) : 50;
    });
    
    radarChart.data.datasets[0].data = values;
    radarChart.update();
}

// ===== Heatmap =====
function initHeatmap() {
    const zones = document.querySelectorAll('.zone');
    
    zones.forEach(zone => {
        zone.dataset.intensity = '0';
        
        zone.addEventListener('click', () => {
            let intensity = parseInt(zone.dataset.intensity) || 0;
            intensity = (intensity + 1) % 6;
            zone.dataset.intensity = intensity.toString();
        });
        
        // Reset on double-click
        zone.addEventListener('dblclick', () => {
            zone.dataset.intensity = '0';
        });
    });
}

// ===== Birth Date Calculation =====
function initBirthDateCalculation() {
    const birthDateInput = document.getElementById('birthDate');
    const ageInput = document.getElementById('age');
    
    birthDateInput.addEventListener('change', () => {
        const birthDate = new Date(birthDateInput.value);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        ageInput.value = `${age} лет / ${age} years`;
    });
}

// ===== Auto-resize Textarea =====
function initAutoResizeTextarea() {
    const leadershipInput = document.getElementById('leadership');
    
    // Function to auto-resize textarea
    function autoResize(textarea) {
        // Принудительно применяем стили переноса текста перед расчетом высоты
        textarea.style.setProperty('white-space', 'pre-wrap', 'important');
        textarea.style.setProperty('word-wrap', 'break-word', 'important');
        textarea.style.setProperty('word-break', 'break-word', 'important');
        textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
        textarea.style.setProperty('overflow-x', 'hidden', 'important');
        textarea.style.setProperty('width', '100%', 'important');
        textarea.style.setProperty('box-sizing', 'border-box', 'important');
        
        // Убираем атрибут rows, если он есть
        if (textarea.hasAttribute('rows')) {
            textarea.removeAttribute('rows');
        }
        
        // Устанавливаем высоту на auto для правильного расчета scrollHeight
        textarea.style.setProperty('height', 'auto', 'important');
        
        // Теперь рассчитываем высоту на основе содержимого
        const scrollHeight = textarea.scrollHeight;
        if (scrollHeight > 0) {
            textarea.style.setProperty('height', scrollHeight + 'px', 'important');
        } else {
            textarea.style.setProperty('min-height', '120px', 'important');
        }
    }
    
    // Auto-resize leadership textarea
    if (leadershipInput) {
        // Убираем атрибут rows навсегда
        if (leadershipInput.hasAttribute('rows')) {
            leadershipInput.removeAttribute('rows');
        }
        
        // Устанавливаем стили переноса текста сразу с important
        leadershipInput.style.setProperty('white-space', 'pre-wrap', 'important');
        leadershipInput.style.setProperty('word-wrap', 'break-word', 'important');
        leadershipInput.style.setProperty('word-break', 'break-word', 'important');
        leadershipInput.style.setProperty('overflow-wrap', 'break-word', 'important');
        leadershipInput.style.setProperty('overflow-x', 'hidden', 'important');
        leadershipInput.style.setProperty('width', '100%', 'important');
        leadershipInput.style.setProperty('max-width', '100%', 'important');
        leadershipInput.style.setProperty('box-sizing', 'border-box', 'important');
        leadershipInput.style.setProperty('min-width', '0', 'important');
        leadershipInput.style.setProperty('display', 'block', 'important');
        
        // Применяем стили также через setAttribute для максимальной приоритетности
        const existingStyle = leadershipInput.getAttribute('style') || '';
        leadershipInput.setAttribute('style', 
            existingStyle + 
            'white-space: pre-wrap !important; ' +
            'word-wrap: break-word !important; ' +
            'word-break: break-word !important; ' +
            'overflow-wrap: break-word !important; ' +
            'overflow-x: hidden !important; ' +
            'width: 100% !important; ' +
            'max-width: 100% !important; ' +
            'box-sizing: border-box !important; ' +
            'min-width: 0 !important; ' +
            'display: block !important;'
        );
        
        leadershipInput.addEventListener('input', () => {
            // Убираем rows при каждом вводе на всякий случай
            if (leadershipInput.hasAttribute('rows')) {
                leadershipInput.removeAttribute('rows');
            }
            autoResize(leadershipInput);
        });
        
        // Применяем стили при загрузке страницы
        setTimeout(() => {
            if (leadershipInput.hasAttribute('rows')) {
                leadershipInput.removeAttribute('rows');
            }
            // Принудительно применяем стили переноса
            leadershipInput.style.setProperty('white-space', 'pre-wrap', 'important');
            leadershipInput.style.setProperty('word-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('word-break', 'break-word', 'important');
            leadershipInput.style.setProperty('overflow-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('overflow-x', 'hidden', 'important');
            leadershipInput.style.setProperty('width', '100%', 'important');
            leadershipInput.style.setProperty('max-width', '100%', 'important');
            leadershipInput.style.setProperty('min-width', '0', 'important');
            
            // Применяем стили к родительским контейнерам
            const container = leadershipInput.closest('.leadership-container');
            if (container) {
                container.style.setProperty('width', '100%', 'important');
                container.style.setProperty('max-width', '100%', 'important');
                container.style.setProperty('overflow', 'hidden', 'important');
            }
            
            if (leadershipInput.value) {
                autoResize(leadershipInput);
            }
        }, 100);
        
        // Применяем стили также при изменении размера окна
        window.addEventListener('resize', () => {
            if (leadershipInput.hasAttribute('rows')) {
                leadershipInput.removeAttribute('rows');
            }
            leadershipInput.style.setProperty('white-space', 'pre-wrap', 'important');
            leadershipInput.style.setProperty('word-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('word-break', 'break-word', 'important');
            leadershipInput.style.setProperty('overflow-wrap', 'break-word', 'important');
            autoResize(leadershipInput);
        });
        
        // Применяем стили при каждом изменении значения
        leadershipInput.addEventListener('input', () => {
            leadershipInput.style.setProperty('white-space', 'pre-wrap', 'important');
            leadershipInput.style.setProperty('word-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('word-break', 'break-word', 'important');
            leadershipInput.style.setProperty('overflow-wrap', 'break-word', 'important');
        });
    }
}

// ===== Career Table =====
function addCareerRow() {
    const tbody = document.getElementById('careerTableBody');
    const newRow = document.createElement('tr');
    newRow.className = 'career-row';
    newRow.innerHTML = `
        <td><input type="text" class="table-input" placeholder="2023/24"></td>
        <td><input type="text" class="table-input" placeholder="Клуб (Лига) / Club (League)"></td>
        <td><input type="number" class="table-input small" placeholder="0"></td>
        <td><input type="number" class="table-input small" placeholder="0"></td>
        <td><input type="number" class="table-input small" placeholder="0"></td>
        <td><input type="text" class="table-input" placeholder="Достижения / Achievements"></td>
        <td><button class="remove-row-btn" onclick="removeCareerRow(this)">×</button></td>
    `;
    tbody.appendChild(newRow);
}

function removeCareerRow(btn) {
    const row = btn.closest('tr');
    if (document.querySelectorAll('.career-row').length > 1) {
        row.remove();
    }
}

// ===== Languages =====
function addLanguage() {
    const list = document.getElementById('languagesList');
    const newItem = document.createElement('div');
    newItem.className = 'language-item';
    newItem.innerHTML = `
        <input type="text" class="lang-name" placeholder="Язык / Language">
        <select class="lang-level">
            <option value="native">Родной / Native</option>
            <option value="c2">C2</option>
            <option value="c1">C1</option>
            <option value="b2">B2</option>
            <option value="b1" selected>B1</option>
            <option value="a2">A2</option>
            <option value="a1">A1</option>
        </select>
        <button class="remove-lang-btn" onclick="removeLanguage(this)">×</button>
    `;
    list.appendChild(newItem);
}

function removeLanguage(btn) {
    const item = btn.closest('.language-item');
    if (document.querySelectorAll('.language-item').length > 1) {
        item.remove();
    }
}

// ===== Data Save/Load =====
function saveData() {
    try {
        const data = collectAllData();
        localStorage.setItem('footballPortfolio', JSON.stringify(data));
        
        // Also offer download
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'portfolio-data.json';
        a.click();
        URL.revokeObjectURL(url);
        
        showNotification('Данные сохранены!', 'success');
    } catch (error) {
        console.error('Ошибка сохранения данных:', error);
        showNotification('Ошибка сохранения данных: ' + error.message, 'error');
    }
}

function loadData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    console.log('Загружаемые данные из файла:', data);
                    // Remove old strengths/weaknesses data if present
                    if (data.strengths) {
                        console.log('Удаление strengths из загружаемых данных');
                        delete data.strengths;
                    }
                    if (data.weaknesses) {
                        console.log('Удаление weaknesses из загружаемых данных');
                        delete data.weaknesses;
                    }
                    console.log('Применяю данные...');
                    applyData(data);
                    // Also save to localStorage
                    localStorage.setItem('footballPortfolio', JSON.stringify(data));
                    console.log('Данные сохранены в localStorage');
                    showNotification('Данные загружены и сохранены!', 'success');
                } catch (err) {
                    console.error('Ошибка загрузки данных:', err);
                    console.error('Стек ошибки:', err.stack);
                    showNotification('Ошибка загрузки данных: ' + err.message, 'error');
                }
            };
            reader.onerror = () => {
                console.error('Ошибка чтения файла');
                showNotification('Ошибка чтения файла', 'error');
            };
            reader.readAsText(file, 'UTF-8');
        }
    };
    
    input.click();
}

function loadSavedData() {
    try {
        const saved = localStorage.getItem('footballPortfolio');
        if (saved) {
            console.log('Найдены сохраненные данные в localStorage');
            console.log('Сырые данные:', saved.substring(0, 200) + '...');
            const data = JSON.parse(saved);
            console.log('Парсинг данных успешен:', data);
            console.log('Структура данных:', Object.keys(data));
            
            // Remove old strengths/weaknesses data if present (for backward compatibility)
            if (data.strengths) {
                console.log('Удаление устаревших данных strengths');
                delete data.strengths;
            }
            if (data.weaknesses) {
                console.log('Удаление устаревших данных weaknesses');
                delete data.weaknesses;
            }
            
            // Wait a bit to ensure DOM is fully ready
            setTimeout(() => {
                console.log('Применяю данные через setTimeout...');
                applyData(data);
                console.log('Данные применены успешно');
                showNotification('Данные загружены из автосохранения', 'success');
            }, 100);
        } else {
            console.log('Нет сохраненных данных в localStorage');
        }
    } catch (err) {
        console.error('Ошибка загрузки данных из localStorage:', err);
        console.error('Стек ошибки:', err.stack);
        showNotification('Ошибка загрузки сохраненных данных: ' + err.message, 'error');
    }
}

function collectAllData() {
    const getValue = (id) => {
        const el = document.getElementById(id);
        if (!el) {
            console.log('collectAllData: элемент не найден:', id);
            return '';
        }
        // Для contenteditable div используем textContent или innerText
        if (el.contentEditable === 'true' || el.hasAttribute('contenteditable')) {
            const value = el.textContent.trim() || el.innerText.trim() || '';
            console.log('collectAllData: contenteditable элемент', id, 'значение:', value);
            return value;
        }
        // Для textarea используем value
        if (el.tagName === 'TEXTAREA') {
            const value = el.value || '';
            console.log('collectAllData: textarea элемент', id, 'значение:', value.substring(0, 50), '... длина:', value.length);
            return value;
        }
        // Для div используем textContent
        if (el.tagName === 'DIV') {
            const value = el.textContent.trim() || el.innerText.trim() || '';
            console.log('collectAllData: div элемент', id, 'значение:', value.substring(0, 50), '... длина:', value.length);
            return value;
        }
        const value = el.value || '';
        console.log('collectAllData: элемент', id, 'tagName:', el.tagName, 'значение:', value.substring(0, 50), '... длина:', value.length);
        return value;
    };
    
    const getSelectValue = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return '';
        // Для contenteditable div используем textContent или innerText
        if (el.contentEditable === 'true' || el.hasAttribute('contenteditable')) {
            return el.textContent.trim() || el.innerText.trim() || '';
        }
        return el.value || '';
    };
    
    const data = {
        // Page 1: Profile
        profile: {
            playerName: getValue('playerName'),
            playerPosition: getValue('playerPosition'),
            birthDate: getValue('birthDate'),
            citizenship: getValue('citizenship'),
            height: getValue('height'),
            weight: getValue('weight'),
            preferredFoot: getValue('preferredFoot'),
            footBalance: getValue('footBalance'),
            currentClub: getValue('currentClub'),
            league: getValue('league'),
            contractStatus: getValue('contractStatus'),
            contractEnd: getValue('contractEnd')
        },
        // Page 1: Stats Season 2023/24
        stats2324: {
            matches: getValue('matchesPlayed2324'),
            minutes: getValue('minutesPlayed2324'),
            goals: getValue('goals2324'),
            assists: getValue('assists2324')
        },
        // Page 1: Stats Season 2024/25
        stats2425: {
            matches: getValue('matchesPlayed2425'),
            minutes: getValue('minutesPlayed2425'),
            goals: getValue('goals2425'),
            assists: getValue('assists2425')
        },
        // Page 2: Skills
        skills: {
            attack: getSelectValue('[data-skill="attack"]'),
            defense: getSelectValue('[data-skill="defense"]'),
            passing: getSelectValue('[data-skill="passing"]'),
            technique: getSelectValue('[data-skill="technique"]'),
            physical: getSelectValue('[data-skill="physical"]'),
            speed: getSelectValue('[data-skill="speed"]')
        },
        // Page 2: Detailed Stats
        detailedStats: {
            keyPasses90: getValue('keyPasses90'),
            finalThirdAccuracy: getValue('finalThirdAccuracy'),
            bigChancesCreated: getValue('bigChancesCreated'),
            shotsOnTarget: getValue('shotsOnTarget'),
            dribbleSuccess: getValue('dribbleSuccess'),
            passAccuracy: getValue('passAccuracy'),
            ballLosses: getValue('ballLosses'),
            boxTouches: getValue('boxTouches')
        },
        // Page 2: Heatmap
        heatmap: Array.from(document.querySelectorAll('.zone')).map(z => z.dataset.intensity),
        // Page 3: Videos
        videos: {
            highlightsUrl: getValue('highlightsUrl')
        },
        // Page 3: Career
        career: Array.from(document.querySelectorAll('.career-row')).map(row => {
            const inputs = row.querySelectorAll('input');
            return {
                season: inputs[0].value,
                club: inputs[1].value,
                matches: inputs[2].value,
                goals: inputs[3].value,
                assists: inputs[4].value,
                achievements: inputs[5].value
            };
        }),
        // Page 4: Fitness
        fitness: {
            topSpeed: getValue('topSpeed'),
            totalDistance: getValue('totalDistance'),
            jumpHeight: getValue('jumpHeight'),
            sprint30m: getValue('sprint30m'),
            illinoisTest: getValue('illinoisTest'),
            longJump: getValue('longJump'),
            pushUps: getValue('pushUps'),
            pullUps: getValue('pullUps')
        },
        // Page 4: Health
        health: {
            injuryHistory: getValue('injuryHistory'),
            status: document.querySelector('input[name="healthStatus"]:checked')?.value || ''
        },
        // Page 4: Languages
        languages: Array.from(document.querySelectorAll('.language-item')).map(item => {
            const nameEl = item.querySelector('.lang-name');
            const levelEl = item.querySelector('.lang-level');
            return {
                name: nameEl ? nameEl.value : '',
                level: levelEl ? levelEl.value : ''
            };
        }),
        leadership: getValue('leadership'),
        // Page 4: Contacts
        contacts: {
            playerPhone: getValue('playerPhone')
        },
        // Photo (base64)
        photo: document.getElementById('playerPhoto')?.src || ''
    };
    
    return data;
}

function applyData(data) {
    if (!data) {
        console.log('applyData: нет данных для применения');
        return;
    }
    
    console.log('applyData: начинаю применение данных', data);
    console.log('applyData: проверка наличия элементов в DOM...');
    
    // Check if key elements exist
    const nameEl = document.getElementById('playerName');
    const positionEl = document.getElementById('playerPosition');
    console.log('playerName элемент найден:', !!nameEl);
    console.log('playerPosition элемент найден:', !!positionEl);
    
    try {
    
    // Profile
    if (data.profile) {
        console.log('applyData: применяю profile данные', data.profile);
        // Handle name and position with backward compatibility
        if (nameEl) {
            if (data.profile.playerName !== undefined) {
                console.log('Устанавливаю playerName:', data.profile.playerName);
                nameEl.value = data.profile.playerName || '';
                console.log('playerName установлен, текущее значение:', nameEl.value);
            } else if (data.profile.name !== undefined) {
                // Backward compatibility with old data format
                console.log('Устанавливаю name (старый формат):', data.profile.name);
                nameEl.value = data.profile.name || '';
                console.log('name установлен, текущее значение:', nameEl.value);
            } else {
                console.log('Нет данных для playerName/name');
            }
        } else {
            console.error('Элемент playerName не найден в DOM!');
        }
        
        if (positionEl) {
            const value = data.profile.playerPosition || data.profile.position || '';
            if (value) {
                console.log('Устанавливаю playerPosition:', value);
                // Для contenteditable div используем textContent
                if (positionEl.contentEditable === 'true' || positionEl.hasAttribute('contenteditable')) {
                    positionEl.textContent = value;
                    autoExpandDiv(positionEl);
                    console.log('playerPosition установлен (contenteditable), текущее значение:', positionEl.textContent);
                } else {
                    positionEl.value = value;
                    console.log('playerPosition установлен (select), текущее значение:', positionEl.value);
                }
            } else {
                console.log('Нет данных для playerPosition/position');
            }
        } else {
            console.error('Элемент playerPosition не найден в DOM!');
        }
        
        // Handle other profile fields
        const profileFields = {
            birthDate: 'birthDate',
            citizenship: 'citizenship',
            height: 'height',
            weight: 'weight',
            preferredFoot: 'preferredFoot',
            footBalance: 'footBalance',
            currentClub: 'currentClub',
            league: 'league',
            contractStatus: 'contractStatus',
            contractEnd: 'contractEnd'
        };
        
        Object.keys(profileFields).forEach(key => {
            const elementId = profileFields[key];
            if (data.profile[key] !== undefined) {
                const el = document.getElementById(elementId);
                if (el) {
                    el.value = data.profile[key] || '';
                    // Применяем авто-адаптацию текста для поля footBalance
                    if (key === 'footBalance' && el.classList.contains('foot-balance-input')) {
                        setTimeout(() => autoFitInputText(el), 50);
                    }
                }
            }
        });
        
        // Trigger age calculation
        const birthDateEl = document.getElementById('birthDate');
        if (birthDateEl && data.profile.birthDate) {
            birthDateEl.dispatchEvent(new Event('change'));
        }
    }
    
    // Stats Season 2023/24
    if (data.stats2324) {
        console.log('applyData: применяю stats2324 данные');
        const setValue = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.value = value || '';
        };
        setValue('matchesPlayed2324', data.stats2324.matches);
        setValue('minutesPlayed2324', data.stats2324.minutes);
        setValue('goals2324', data.stats2324.goals);
        setValue('assists2324', data.stats2324.assists);
    }
    
    // Stats Season 2024/25
    if (data.stats2425) {
        console.log('applyData: применяю stats2425 данные');
        const setValue = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.value = value || '';
        };
        setValue('matchesPlayed2425', data.stats2425.matches);
        setValue('minutesPlayed2425', data.stats2425.minutes);
        setValue('goals2425', data.stats2425.goals);
        setValue('assists2425', data.stats2425.assists);
    }
    
    // Skills
    if (data.skills) {
        Object.keys(data.skills).forEach(skill => {
            const slider = document.querySelector(`[data-skill="${skill}"]`);
            if (slider) {
                slider.value = data.skills[skill];
                slider.nextElementSibling.textContent = data.skills[skill];
            }
        });
        updateRadarChart();
    }
    
    // Detailed Stats
    if (data.detailedStats) {
        Object.keys(data.detailedStats).forEach(key => {
            const el = document.getElementById(key);
            if (el) el.value = data.detailedStats[key];
        });
    }
    
    // Heatmap
    if (data.heatmap) {
        const zones = document.querySelectorAll('.zone');
        zones.forEach((zone, i) => {
            if (data.heatmap[i]) {
                zone.dataset.intensity = data.heatmap[i];
            }
        });
    }
    
    // Videos
    if (data.videos) {
        Object.keys(data.videos).forEach(key => {
            const el = document.getElementById(key);
            if (el) el.value = data.videos[key];
        });
        
        // Генерируем QR-код для видео, если URL есть
        if (data.videos.highlightsUrl) {
            setTimeout(() => {
                generateVideoQR(data.videos.highlightsUrl);
            }, 200);
        }
    }
    
    // Career
    if (data.career && data.career.length > 0) {
        const tbody = document.getElementById('careerTableBody');
        tbody.innerHTML = '';
        data.career.forEach(row => {
            const tr = document.createElement('tr');
            tr.className = 'career-row';
            tr.innerHTML = `
                <td><input type="text" class="table-input" value="${row.season || ''}"></td>
                <td><input type="text" class="table-input" value="${row.club || ''}"></td>
                <td><input type="number" class="table-input small" value="${row.matches || ''}"></td>
                <td><input type="number" class="table-input small" value="${row.goals || ''}"></td>
                <td><input type="number" class="table-input small" value="${row.assists || ''}"></td>
                <td><input type="text" class="table-input" value="${row.achievements || ''}"></td>
                <td><button class="remove-row-btn" onclick="removeCareerRow(this)">×</button></td>
            `;
            tbody.appendChild(tr);
        });
    }
    
    // Fitness
    if (data.fitness) {
        Object.keys(data.fitness).forEach(key => {
            const el = document.getElementById(key);
            if (el) el.value = data.fitness[key];
        });
    }
    
    // Health
    if (data.health) {
        console.log('applyData: применяю health данные');
        const injuryHistoryEl = document.getElementById('injuryHistory');
        if (injuryHistoryEl) {
            injuryHistoryEl.value = data.health.injuryHistory || '';
        }
        if (data.health.status) {
            const radio = document.querySelector(`input[name="healthStatus"][value="${data.health.status}"]`);
            if (radio) radio.checked = true;
        }
    }
    
    // Languages
    if (data.languages && data.languages.length > 0) {
        console.log('applyData: применяю languages данные', data.languages);
        const list = document.getElementById('languagesList');
        if (list) {
            list.innerHTML = '';
            data.languages.forEach(lang => {
                const item = document.createElement('div');
                item.className = 'language-item';
                // Escape HTML to prevent XSS
                const name = (lang.name || '').replace(/"/g, '&quot;');
                const level = lang.level || '';
                item.innerHTML = `
                    <input type="text" class="lang-name" value="${name}">
                    <select class="lang-level">
                        <option value="native" ${level === 'native' ? 'selected' : ''}>Родной</option>
                        <option value="c2" ${level === 'c2' ? 'selected' : ''}>C2</option>
                        <option value="c1" ${level === 'c1' ? 'selected' : ''}>C1</option>
                        <option value="b2" ${level === 'b2' ? 'selected' : ''}>B2</option>
                        <option value="b1" ${level === 'b1' ? 'selected' : ''}>B1</option>
                        <option value="a2" ${level === 'a2' ? 'selected' : ''}>A2</option>
                        <option value="a1" ${level === 'a1' ? 'selected' : ''}>A1</option>
                    </select>
                    <button class="remove-lang-btn" onclick="removeLanguage(this)">×</button>
                `;
                list.appendChild(item);
            });
        }
    }
    
    // Leadership
    if (data.leadership !== undefined) {
        console.log('applyData: применяю leadership данные, значение:', data.leadership, 'длина:', data.leadership?.length || 0);
        let leadershipInput = document.getElementById('leadership');
        if (leadershipInput) {
            console.log('applyData: найден элемент leadership, tagName:', leadershipInput.tagName, 'текущее значение:', leadershipInput.value || leadershipInput.textContent || 'пусто');
            // Если это div (был заменен), восстанавливаем textarea
            if (leadershipInput.tagName === 'DIV') {
                console.log('applyData: обнаружен div вместо textarea, восстанавливаю textarea');
                const value = data.leadership || '';
                const className = leadershipInput.className.replace(' leadership-text-display', '').trim();
                const placeholder = leadershipInput.getAttribute('placeholder') || 'Капитан молодёжки / Вице-капитан / Youth Captain / Vice-Captain';
                
                const textarea = document.createElement('textarea');
                textarea.className = className;
                textarea.id = 'leadership';
                textarea.value = value;
                textarea.setAttribute('placeholder', placeholder);
                
                if (leadershipInput.parentNode) {
                    leadershipInput.parentNode.replaceChild(textarea, leadershipInput);
                    leadershipInput = textarea; // Обновляем ссылку
                    console.log('applyData: textarea восстановлен, значение:', textarea.value, 'длина:', textarea.value.length);
                }
            }
            
            // Теперь устанавливаем значение (если это textarea)
            if (leadershipInput.tagName === 'TEXTAREA') {
                leadershipInput.value = data.leadership || '';
                console.log('applyData: установлено значение в textarea:', leadershipInput.value, 'длина:', leadershipInput.value.length);
                // Auto-resize after setting value
                setTimeout(() => {
                    if (leadershipInput.value) {
                        leadershipInput.style.height = 'auto';
                        leadershipInput.style.height = leadershipInput.scrollHeight + 'px';
                    }
                    // Инициализируем авто-изменение размера
                    if (typeof initAutoResizeTextarea === 'function') {
                        initAutoResizeTextarea();
                    }
                }, 50);
            } else if (leadershipInput.tagName === 'DIV') {
                // Если это div (был заменен), восстанавливаем textarea
                const value = data.leadership || '';
                const className = leadershipInput.className.replace(' leadership-text-display', '').trim();
                const placeholder = leadershipInput.getAttribute('placeholder') || 'Капитан молодёжки / Вице-капитан / Youth Captain / Vice-Captain';
                
                const textarea = document.createElement('textarea');
                textarea.className = className;
                textarea.id = 'leadership';
                textarea.value = value;
                textarea.setAttribute('placeholder', placeholder);
                
                if (leadershipInput.parentNode) {
                    leadershipInput.parentNode.replaceChild(textarea, leadershipInput);
                    // Применяем стили переноса
                    textarea.style.setProperty('white-space', 'pre-wrap', 'important');
                    textarea.style.setProperty('word-wrap', 'break-word', 'important');
                    textarea.style.setProperty('word-break', 'break-word', 'important');
                    textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
                    textarea.style.setProperty('overflow-x', 'hidden', 'important');
                    // Auto-resize after setting value
                    setTimeout(() => {
                        if (textarea.value) {
                            textarea.style.height = 'auto';
                            textarea.style.height = textarea.scrollHeight + 'px';
                        }
                        // Инициализируем авто-изменение размера
                        if (typeof initAutoResizeTextarea === 'function') {
                            initAutoResizeTextarea();
                        }
                    }, 50);
                }
            }
        }
    }
    
    // Contacts
    if (data.contacts) {
        console.log('applyData: применяю contacts данные');
        if (data.contacts.playerPhone !== undefined) {
            const el = document.getElementById('playerPhone');
            if (el) el.value = data.contacts.playerPhone || '';
        }
    }
    
    // Photo
    if (data.photo && data.photo !== '' && !data.photo.includes('undefined')) {
        console.log('applyData: применяю photo данные');
        const playerPhoto = document.getElementById('playerPhoto');
        const photoPlaceholder = document.getElementById('photoPlaceholder');
        if (playerPhoto && photoPlaceholder) {
            playerPhoto.src = data.photo;
            playerPhoto.style.display = 'block';
            photoPlaceholder.style.display = 'none';
        }
    }
    
    console.log('applyData: данные применены успешно');
    
    } catch (error) {
        console.error('Ошибка применения данных:', error);
        console.error('Стек ошибки:', error.stack);
        showNotification('Ошибка загрузки данных: ' + error.message, 'error');
    }
}

/* =====================================================
    СЕРВИСНАЯ ФУНКЦИЯ ОЖИДАНИЯ КАРТИНКИ
===================================================== */
async function waitForImageLoad(img) {
    if (!img) return;
    if (img.complete) return;
    return new Promise(resolve => {
        img.onload = resolve;
        img.onerror = resolve;
    });
}

/* =====================================
   VIDEO COVER LOGIC FOR PDF MODE
===================================== */
function updateVideoCover() {
    const url = document.getElementById('highlightsUrl')?.value;
    const video = document.getElementById('highlightsVideo');
    const cover = document.getElementById('videoCover');
    const img = document.getElementById('videoCoverImg');

    if (!cover || !img) return;

    // YouTube URL → превью из YouTube
    if (url && (url.includes("youtube.com") || url.includes("youtu.be"))) {
        const videoId = url.match(/(?:v=|youtu\.be\/|embed\/)([^&]+)/)?.[1];
        if (videoId) {
            img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
            return;
        }
    }

    // Локальный файл → взять первый кадр
    if (video && video.src && video.src.startsWith("blob")) {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        video.currentTime = 0.1;

        video.onloadeddata = () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0);
            img.src = canvas.toDataURL("image/jpeg");
        };
        return;
    }

    // Фолбек — SVG обложка
    img.src =
        "data:image/svg+xml;base64," +
        btoa(`
            <svg width="600" height="300" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#1e293b"/>
                <text x="50%" y="50%" fill="white" font-size="26"
                    font-family="Montserrat" text-anchor="middle">
                    VIDEO PREVIEW
                </text>
            </svg>
        `);
}

window.updateVideoCover = updateVideoCover;

/* =====================================
   AUTO FIT TEXT FOR POSITION FIELD
===================================== */
function autoFitText(input, minSize = 10, maxSize = 16) {
    if (!input) return;

    // Для select элементов нужно работать с выбранным option
    if (input.tagName === 'SELECT') {
        const selectedOption = input.options[input.selectedIndex];
        if (!selectedOption || !selectedOption.text) return;
        
        // Создаем временный элемент для измерения текста
        const temp = document.createElement('span');
        temp.style.visibility = 'hidden';
        temp.style.position = 'absolute';
        temp.style.fontSize = maxSize + 'px';
        temp.style.fontFamily = window.getComputedStyle(input).fontFamily;
        temp.style.fontWeight = window.getComputedStyle(input).fontWeight;
        temp.textContent = selectedOption.text;
        document.body.appendChild(temp);
        
        let size = maxSize;
        input.style.fontSize = size + "px";
        
        while (temp.offsetWidth > input.clientWidth && size > minSize) {
            size--;
            input.style.fontSize = size + "px";
            temp.style.fontSize = size + "px";
        }
        
        document.body.removeChild(temp);
    } else {
        // Для обычных input
        let size = maxSize;
        input.style.fontSize = size + "px";

        while (input.scrollWidth > input.clientWidth && size > minSize) {
            size--;
            input.style.fontSize = size + "px";
        }
    }
}

/* Auto expand textarea-like inputs */
function autoExpand(input) {
    if (!input) return;
    input.style.height = "auto";
    // Для select элементов используем scrollHeight опции
    if (input.tagName === 'SELECT') {
        const selectedOption = input.options[input.selectedIndex];
        if (selectedOption && selectedOption.text) {
            // Создаем временный элемент для измерения
            const temp = document.createElement('div');
            temp.style.visibility = 'hidden';
            temp.style.position = 'absolute';
            temp.style.width = input.offsetWidth + 'px';
            temp.style.fontSize = window.getComputedStyle(input).fontSize;
            temp.style.fontFamily = window.getComputedStyle(input).fontFamily;
            temp.style.fontWeight = window.getComputedStyle(input).fontWeight;
            temp.style.lineHeight = window.getComputedStyle(input).lineHeight;
            temp.style.padding = window.getComputedStyle(input).padding;
            temp.style.whiteSpace = 'normal';
            temp.style.wordWrap = 'break-word';
            temp.textContent = selectedOption.text;
            document.body.appendChild(temp);
            const height = temp.offsetHeight;
            document.body.removeChild(temp);
            input.style.height = Math.max(height, 48) + "px";
        }
    } else {
        input.style.height = input.scrollHeight + "px";
    }
}

/* Auto expand для contenteditable div */
function autoExpandDiv(el) {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
}

/* Auto-fit input text — уменьшение шрифта до тех пор, пока текст помещается */
function autoFitInputText(input, min = 10, max = 16) {
    if (!input) return;
    let size = max;
    input.style.fontSize = size + "px";

    while (input.scrollWidth > input.clientWidth && size > min) {
        size--;
        input.style.fontSize = size + "px";
    }
}

/* Auto-fit text for PDF (one-line compact mode) */
function autoFitSingleLine(input, minSize = 8, maxSize = 15) {
    if (!input) return;
    
    input.style.whiteSpace = "nowrap";
    
    // Для select элементов
    if (input.tagName === 'SELECT') {
        const selectedOption = input.options[input.selectedIndex];
        if (!selectedOption || !selectedOption.text) return;
        
        // Создаем временный элемент для измерения текста
        const temp = document.createElement('span');
        temp.style.visibility = 'hidden';
        temp.style.position = 'absolute';
        temp.style.fontSize = maxSize + 'px';
        temp.style.fontFamily = window.getComputedStyle(input).fontFamily;
        temp.style.fontWeight = window.getComputedStyle(input).fontWeight;
        temp.style.whiteSpace = 'nowrap';
        temp.textContent = selectedOption.text;
        document.body.appendChild(temp);
        
        let size = maxSize;
        input.style.fontSize = size + "px";
        
        while (temp.offsetWidth > input.clientWidth && size > minSize) {
            size--;
            input.style.fontSize = size + "px";
            temp.style.fontSize = size + "px";
        }
        
        document.body.removeChild(temp);
    } else {
        // Для обычных input и contenteditable div
        let size = maxSize;
        input.style.fontSize = size + "px";

        while (input.scrollWidth > input.clientWidth && size > minSize) {
            size--;
            input.style.fontSize = size + "px";
        }
    }
}

/* Auto-fit для поля позиции в PDF режиме */
function autoFitPositionPDF(el, min = 9, max = 15) {
    if (!el) return;
    el.style.whiteSpace = "nowrap";
    let size = max;
    el.style.fontSize = size + "px";

    while (el.scrollWidth > el.clientWidth && size > min) {
        size--;
        el.style.fontSize = size + "px";
    }
}

/* Генерация статичных слайдеров для pdf-mode */
function freezeSlidersForPDF() {
    // убрать старые статичные (если уже были)
    document.querySelectorAll('.slider-print').forEach(n => n.remove());

    document.querySelectorAll('.skill-input-group').forEach(group => {
        const range = group.querySelector('input[type="range"]');
        if (!range) return;

        const value = Math.max(0, Math.min(100, parseInt(range.value, 10) || 0));
        const sliderPrint = document.createElement('div');
        sliderPrint.className = 'slider-print';

        const fill = document.createElement('div');
        fill.className = 'slider-print-fill';
        fill.style.width = value + '%';

        const thumb = document.createElement('div');
        thumb.className = 'slider-print-thumb';
        thumb.style.left = value + '%';

        sliderPrint.appendChild(fill);
        sliderPrint.appendChild(thumb);
        range.insertAdjacentElement('afterend', sliderPrint);
    });
}

/**
 * Восстановление 4-й страницы после экспорта (объединение 4.1 и 4.2 обратно в 04)
 */
function restoreAttributesPage() {
    try {
        const page4 = document.getElementById('page4');
        const page4_2 = document.getElementById('page4-2');
        
        if (!page4_2) return; // Если второй страницы нет, ничего не делаем
        
        // Восстанавливаем номер первой страницы
        const numberEl = page4.querySelector('.page-number');
        if (numberEl && numberEl.dataset.originalText) {
            numberEl.textContent = numberEl.dataset.originalText;
        } else if (numberEl) {
            numberEl.textContent = '04';
        }
        
        // Переносим блоки обратно на первую страницу
        const attributesGrid = page4.querySelector('.attributes-grid');
        const secondGrid = page4_2.querySelector('.attributes-grid');
        
        if (attributesGrid && secondGrid) {
            const blocksToRestore = Array.from(secondGrid.querySelectorAll('.attribute-block'));
            blocksToRestore.forEach(block => {
                attributesGrid.appendChild(block);
            });
        }
        
        // Удаляем вторую страницу
        page4_2.remove();
        
        console.log('restoreAttributesPage: страница 4 восстановлена');
    } catch (err) {
        console.error('restoreAttributesPage: ошибка при восстановлении страницы 4:', err);
    }
}

/**
 * Применяет стили переноса текста и видимости для элементов на странице 4.2
 * Вызывается перед рендерингом html2canvas
 */
function applyPage42Styles(clonedDoc) {
    if (!clonedDoc) clonedDoc = document;
    
    console.log('applyPage42Styles: начало, clonedDoc:', !!clonedDoc, 'is main document:', clonedDoc === document);
    
    const page42 = clonedDoc.getElementById('page4-2');
    if (!page42) {
        console.log('applyPage42Styles: страница 4.2 не найдена');
        return;
    }
    
    console.log('applyPage42Styles: страница 4.2 найдена');
    
    // Применяем стили переноса для всех textarea, включая те, что внутри attribute-block
    const allTextareas = page42.querySelectorAll('textarea, .leadership-input, #leadership');
    console.log('applyPage42Styles: найдено textarea:', allTextareas.length);
    
    allTextareas.forEach(textarea => {
        // Заменяем textarea на div ТОЛЬКО в клонированном документе для html2canvas
        // В основном документе оставляем textarea как есть
        if (clonedDoc === document) {
            // В основном документе просто применяем стили переноса
            textarea.style.setProperty('white-space', 'pre-wrap', 'important');
            textarea.style.setProperty('word-wrap', 'break-word', 'important');
            textarea.style.setProperty('word-break', 'break-word', 'important');
            textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
            textarea.style.setProperty('overflow-x', 'hidden', 'important');
            textarea.style.setProperty('width', '100%', 'important');
            textarea.style.setProperty('max-width', '100%', 'important');
            textarea.style.setProperty('min-width', '0', 'important');
            console.log('applyPage42Styles: применены стили переноса в основном документе для textarea:', textarea.id || textarea.className);
        } else {
            // В клонированном документе заменяем textarea на div для правильного рендеринга
            const value = textarea.value || textarea.textContent || '';
            const className = textarea.className;
            const id = textarea.id;
            
            // Создаем div для замены
            const div = clonedDoc.createElement('div');
            div.className = className + ' leadership-text-display';
            if (id) div.id = id;
            div.textContent = value;
            
            // Применяем все стили для правильного отображения и переноса
            div.setAttribute('style', 
                'white-space: pre-wrap !important; ' +
                'word-wrap: break-word !important; ' +
                'word-break: break-word !important; ' +
                'overflow-wrap: break-word !important; ' +
                'overflow-x: hidden !important; ' +
                'overflow-y: visible !important; ' +
                'width: 100% !important; ' +
                'max-width: 100% !important; ' +
                'min-width: 0 !important; ' +
                'box-sizing: border-box !important; ' +
                'display: block !important; ' +
                'min-height: 120px !important; ' +
                'padding: 16px 24px !important; ' +
                'border: 1px solid #E2E8F0 !important; ' +
                'border-radius: 6px !important; ' +
                'font-size: 0.875rem !important; ' +
                'font-family: "Montserrat", sans-serif !important; ' +
                'line-height: 1.6 !important; ' +
                'background: #FFFFFF !important; ' +
                'color: #1A202C !important;'
            );
            
            // Заменяем textarea на div
            if (textarea.parentNode) {
                textarea.parentNode.replaceChild(div, textarea);
                console.log('applyPage42Styles: textarea заменен на div в клонированном документе для правильного переноса, value length:', value.length);
            }
        }
    });
    
    // Применяем стили к родительским контейнерам
    const leadershipContainers = page42.querySelectorAll('.leadership-container, .skills-block, .attribute-block');
    leadershipContainers.forEach(container => {
        container.style.setProperty('width', '100%', 'important');
        container.style.setProperty('max-width', '100%', 'important');
        container.style.setProperty('box-sizing', 'border-box', 'important');
        container.style.setProperty('overflow', 'hidden', 'important');
        container.style.setProperty('min-width', '0', 'important');
    });
    
    // Применяем стили видимости для контактов
    const contactsBlock = page42.querySelector('.contacts-block');
    if (contactsBlock) {
        console.log('applyPage42Styles: найден блок контактов');
        contactsBlock.style.setProperty('display', 'block', 'important');
        contactsBlock.style.setProperty('visibility', 'visible', 'important');
        contactsBlock.style.setProperty('opacity', '1', 'important');
        contactsBlock.style.setProperty('position', 'relative', 'important');
        contactsBlock.style.setProperty('overflow', 'visible', 'important');
        contactsBlock.style.setProperty('height', 'auto', 'important');
        contactsBlock.style.setProperty('min-height', 'auto', 'important');
        contactsBlock.style.setProperty('max-height', 'none', 'important');
        contactsBlock.style.setProperty('margin-top', '0', 'important');
        contactsBlock.style.setProperty('padding-top', '24px', 'important');
        contactsBlock.style.setProperty('margin-bottom', '24px', 'important');
        
        const contactsGrid = contactsBlock.querySelector('.contacts-grid');
        if (contactsGrid) {
            contactsGrid.style.setProperty('display', 'grid', 'important');
            contactsGrid.style.setProperty('visibility', 'visible', 'important');
            contactsGrid.style.setProperty('opacity', '1', 'important');
            contactsGrid.style.setProperty('margin-top', '0', 'important');
            contactsGrid.style.setProperty('padding-top', '0', 'important');
        }
        
        const contactSections = contactsBlock.querySelectorAll('.contact-section');
        contactSections.forEach(section => {
            section.style.setProperty('display', 'block', 'important');
            section.style.setProperty('visibility', 'visible', 'important');
            section.style.setProperty('opacity', '1', 'important');
            section.style.setProperty('margin-top', '0', 'important');
            section.style.setProperty('padding-top', '0', 'important');
        });
        
        const contactItems = contactsBlock.querySelectorAll('.contact-item, input, label');
        console.log('applyPage42Styles: найдено элементов контактов:', contactItems.length);
        contactItems.forEach(item => {
            item.style.setProperty('display', 'block', 'important');
            item.style.setProperty('visibility', 'visible', 'important');
            item.style.setProperty('opacity', '1', 'important');
        });
    } else {
        console.log('applyPage42Styles: блок контактов не найден');
    }
    
    // Применяем стили к attributes-grid на странице 4.2
    const attributesGrid = page42.querySelector('.attributes-grid');
    if (attributesGrid) {
        attributesGrid.style.setProperty('padding-top', '32px', 'important');
        attributesGrid.style.setProperty('margin-top', '0', 'important');
        attributesGrid.style.setProperty('display', 'grid', 'important');
    }
    
    console.log('applyPage42Styles: завершено');
}

/**
 * Разбиение 4-й страницы (Атрибуты и контакты) на 4.1 и 4.2,
 * если контент не помещается на один лист A4.
 */
async function splitAttributesPageIfNeeded() {
    try {
        console.log('splitAttributesPageIfNeeded: начало выполнения');
        const page4 = document.getElementById('page4');
        if (!page4) {
            console.log('splitAttributesPageIfNeeded: page4 не найден');
            return;
        }

        // Не дублируем, если вторая страница уже создана
        if (document.getElementById('page4-2')) {
            console.log('splitAttributesPageIfNeeded: страница 4.2 уже существует');
            return;
        }

        const attributesGrid = page4.querySelector('.attributes-grid');
        const header = page4.querySelector('.page-header');
        const footer = page4.querySelector('.page-footer');

        if (!attributesGrid) {
            console.log('splitAttributesPageIfNeeded: attributes-grid не найден');
            return;
        }
        if (!header) {
            console.log('splitAttributesPageIfNeeded: page-header не найден');
            return;
        }

        // Используем фиксированную высоту A4 (297mm)
        // Конвертируем 297mm в пиксели: 1mm = 3.779527559px при 96dpi
        const A4_HEIGHT_MM = 297;
        const MM_TO_PX = 3.779527559;
        const pageHeightPx = A4_HEIGHT_MM * MM_TO_PX; // ≈ 1123px
        
        const pageStyle = window.getComputedStyle(page4);
        const paddingTop = parseFloat(pageStyle.paddingTop) || 0;
        const paddingBottom = parseFloat(pageStyle.paddingBottom) || 0;
        
        // Получаем реальные высоты элементов
        const headerHeight = header.getBoundingClientRect().height || 0;
        const footerHeight = footer ? footer.getBoundingClientRect().height : 0;
        
        const safetyMargin = 20; // небольшой запас
        const availableHeight =
            pageHeightPx - paddingTop - paddingBottom - headerHeight - footerHeight - safetyMargin;

        console.log('splitAttributesPageIfNeeded: проверка размеров');
        console.log('  pageHeightPx (A4):', pageHeightPx);
        console.log('  attributesGrid.scrollHeight:', attributesGrid.scrollHeight);
        console.log('  availableHeight:', availableHeight);
        console.log('  paddingTop:', paddingTop, 'paddingBottom:', paddingBottom);
        console.log('  headerHeight:', headerHeight, 'footerHeight:', footerHeight);
        console.log('  Нужно разбить?', attributesGrid.scrollHeight > availableHeight);

        // Если всё и так помещается — выходим
        if (attributesGrid.scrollHeight <= availableHeight || availableHeight <= 0) {
            console.log('splitAttributesPageIfNeeded: контент помещается, разбиение не требуется');
            return;
        }

        console.log('splitAttributesPageIfNeeded: контент не помещается, начинаем разбиение');

        // Собираем блоки атрибутов
        const blocks = Array.from(attributesGrid.querySelectorAll('.attribute-block'));
        console.log('splitAttributesPageIfNeeded: найдено блоков:', blocks.length);
        
        if (blocks.length <= 1) {
            // Нечего переносить — лучше не трогать верстку
            console.log('splitAttributesPageIfNeeded: недостаточно блоков для переноса');
            return;
        }

        const blocksToMove = [];

        // Переносим блоки снизу, пока первая страница не станет помещаться
        // Начинаем с последнего блока и идем вверх
        let currentBlocks = [...blocks]; // Копия для работы
        let iterations = 0;
        const maxIterations = blocks.length + 1; // Защита от бесконечного цикла (+1 для случая, когда нужно перенести все)
        
        // Продолжаем переносить блоки, пока контент не поместится
        // Убираем условие currentBlocks.length > 1, чтобы переносить все блоки, которые не помещаются
        while (attributesGrid.scrollHeight > availableHeight && currentBlocks.length > 0 && iterations < maxIterations) {
            iterations++;
            const block = currentBlocks.pop();
            if (!block || !block.parentNode) {
                console.log('splitAttributesPageIfNeeded: блок не найден или уже удален');
                break;
            }
            
            blocksToMove.unshift(block); // порядок сохраняем сверху вниз
            attributesGrid.removeChild(block);
            
            // Небольшая задержка для пересчета высоты DOM
            await new Promise(resolve => setTimeout(resolve, 20));
            
            // Принудительно пересчитываем высоту
            const currentHeight = attributesGrid.scrollHeight;
            currentBlocks = Array.from(attributesGrid.querySelectorAll('.attribute-block')); // Обновляем список
            
            console.log('splitAttributesPageIfNeeded: перенесен блок, осталось блоков:', currentBlocks.length);
            console.log('  текущая высота grid:', currentHeight, 'доступная:', availableHeight);
            
            // Если после удаления блока высота все еще больше доступной, продолжаем
            if (currentHeight <= availableHeight) {
                console.log('splitAttributesPageIfNeeded: контент теперь помещается, останавливаем перенос');
                break;
            }
        }

        if (!blocksToMove.length) {
            console.log('splitAttributesPageIfNeeded: нечего переносить');
            return;
        }

        console.log('splitAttributesPageIfNeeded: будет перенесено блоков:', blocksToMove.length);

        // Обновляем номер первой страницы: 04 → 04.1
        const numberEl = page4.querySelector('.page-number');
        let baseNumberText = '04';
        if (numberEl) {
            const original =
                numberEl.dataset.originalText || numberEl.textContent.trim() || '04';
            baseNumberText = original.replace(/\s+/g, '');
            numberEl.dataset.originalText = original;

            // Если уже есть ".1"/".2", не дублируем
            if (!numberEl.textContent.includes('.')) {
                numberEl.textContent = baseNumberText + '.1';
            }
        }

        // Создаем вторую страницу 4.2
        const secondPage = document.createElement('div');
        secondPage.className = 'page page-4-2';
        secondPage.id = 'page4-2';

        // Копируем заголовок
        if (header) {
            const headerClone = header.cloneNode(true);
            const headerNumber = headerClone.querySelector('.page-number');
            if (headerNumber) {
                headerNumber.textContent = baseNumberText + '.2';
            }
            secondPage.appendChild(headerClone);
        }

        // Новый контейнер для перенесённых блоков
        const newGrid = document.createElement('div');
        newGrid.className = 'attributes-grid';
        blocksToMove.forEach(block => {
            newGrid.appendChild(block);
            console.log('splitAttributesPageIfNeeded: добавлен блок:', block.className, block.id);
        });
        secondPage.appendChild(newGrid);
        
        // Вставляем вторую страницу в DOM
        const parent = page4.parentNode;
        if (parent) {
            parent.insertBefore(secondPage, page4.nextSibling);
        }
        
        // Ждем, пока страница будет добавлена в DOM, затем применяем стили
        await new Promise(resolve => setTimeout(resolve, 50));
        
        // Теперь применяем стили ко всем элементам на странице 4.2
        blocksToMove.forEach(block => {
            // Принудительно применяем стили переноса для textarea в перенесенных блоках
            const allTextareas = block.querySelectorAll('textarea, .leadership-input, #leadership');
            allTextareas.forEach(textarea => {
                // Убираем атрибуты rows и cols, если они есть
                if (textarea.hasAttribute('rows')) {
                    textarea.removeAttribute('rows');
                }
                if (textarea.hasAttribute('cols')) {
                    textarea.removeAttribute('cols');
                }
                
                // Полностью перезаписываем style для гарантии
                textarea.setAttribute('style', 
                    'white-space: pre-wrap !important; ' +
                    'word-wrap: break-word !important; ' +
                    'word-break: break-word !important; ' +
                    'overflow-wrap: break-word !important; ' +
                    'overflow-x: hidden !important; ' +
                    'overflow-y: auto !important; ' +
                    'width: 100% !important; ' +
                    'max-width: 100% !important; ' +
                    'min-width: 0 !important; ' +
                    'box-sizing: border-box !important; ' +
                    'display: block !important; ' +
                    'min-height: 120px !important; ' +
                    'height: auto !important; ' +
                    'max-height: none !important; ' +
                    'resize: vertical !important; ' +
                    'line-height: 1.6 !important; ' +
                    'flex-shrink: 1 !important; ' +
                    'flex-grow: 1 !important;'
                );
                
                console.log('splitAttributesPageIfNeeded: применены стили переноса для textarea:', textarea.id || textarea.className, 'value:', textarea.value?.substring(0, 50) || '', 'rows attr:', textarea.getAttribute('rows'), 'cols attr:', textarea.getAttribute('cols'));
            });
            
            // Применяем стили к родительским контейнерам leadership
            const leadershipContainers = block.querySelectorAll('.leadership-container, .skills-block');
            leadershipContainers.forEach(container => {
                container.style.setProperty('width', '100%', 'important');
                container.style.setProperty('max-width', '100%', 'important');
                container.style.setProperty('box-sizing', 'border-box', 'important');
            });
            
            // Убеждаемся, что контакты видны и правильно расположены
            if (block.classList.contains('contacts-block')) {
                // Принудительно устанавливаем все стили для видимости
                block.style.setProperty('display', 'block', 'important');
                block.style.setProperty('visibility', 'visible', 'important');
                block.style.setProperty('opacity', '1', 'important');
                block.style.setProperty('position', 'relative', 'important');
                block.style.setProperty('top', 'auto', 'important');
                block.style.setProperty('margin-top', '0', 'important');
                block.style.setProperty('padding-top', '24px', 'important');
                block.style.setProperty('margin-bottom', '24px', 'important');
                block.style.setProperty('height', 'auto', 'important');
                block.style.setProperty('min-height', 'auto', 'important');
                block.style.setProperty('max-height', 'none', 'important');
                block.style.setProperty('overflow', 'visible', 'important');
                console.log('splitAttributesPageIfNeeded: контакты найдены и сделаны видимыми');
                
                const contactsGrid = block.querySelector('.contacts-grid');
                if (contactsGrid) {
                    contactsGrid.style.setProperty('display', 'grid', 'important');
                    contactsGrid.style.setProperty('visibility', 'visible', 'important');
                    contactsGrid.style.setProperty('opacity', '1', 'important');
                    contactsGrid.style.setProperty('margin-top', '0', 'important');
                    contactsGrid.style.setProperty('padding-top', '0', 'important');
                }
                
                const contactSections = block.querySelectorAll('.contact-section');
                contactSections.forEach(section => {
                    section.style.setProperty('display', 'block', 'important');
                    section.style.setProperty('visibility', 'visible', 'important');
                    section.style.setProperty('opacity', '1', 'important');
                });
                
                // Убеждаемся, что все элементы контактов видны
                const contactItems = block.querySelectorAll('.contact-item, input, label');
                contactItems.forEach(item => {
                    item.style.setProperty('display', 'block', 'important');
                    item.style.setProperty('visibility', 'visible', 'important');
                    item.style.setProperty('opacity', '1', 'important');
                });
                console.log('splitAttributesPageIfNeeded: применены стили для', contactItems.length, 'элементов контактов');
            }
        });
        
        // Применяем стили к attributes-grid на странице 4.2
        if (newGrid) {
            newGrid.style.setProperty('padding-top', '32px', 'important');
            newGrid.style.setProperty('margin-top', '0', 'important');
            newGrid.style.setProperty('display', 'grid', 'important');
        }
        
        console.log('splitAttributesPageIfNeeded: перенесенные блоки:', blocksToMove.map(b => b.className));
        console.log('splitAttributesPageIfNeeded: создана страница 4.2 с', blocksToMove.length, 'блоками');

        // Копируем футер (QR и т.п.), если есть
        if (footer) {
            const footerClone = footer.cloneNode(true);
            secondPage.appendChild(footerClone);
        }

        // Страница уже вставлена выше

        console.log(
            'splitAttributesPageIfNeeded: создана страница 4.2, перенесено блоков:',
            blocksToMove.length
        );
    } catch (err) {
        console.error(
            'splitAttributesPageIfNeeded: ошибка при разбиении страницы 4:',
            err
        );
    }
}

function prepareForPDF() {
    // Сохраняем клубы перед PDF
    if (typeof saveClubs === 'function') saveClubs();
    
    const positionInput = document.querySelector('.player-position-input');
    if (positionInput) {
        autoFitSingleLine(positionInput);
    }
    // Подготовка поля "Владение ногами" для PDF
    const footBalance = document.querySelector('.foot-balance-input');
    if (footBalance) {
        autoFitInputText(footBalance, 9, 15);
    }
    // Подготовка видео обложки
    if (typeof updateVideoCover === 'function') updateVideoCover();
    
    // Принудительно устанавливаем стили переноса текста для leadership textarea
    const leadershipInputs = document.querySelectorAll('.leadership-input, textarea');
    leadershipInputs.forEach(textarea => {
        // Убираем атрибут rows для leadership textarea
        if (textarea.id === 'leadership' && textarea.hasAttribute('rows')) {
            textarea.removeAttribute('rows');
        }
        
        textarea.style.setProperty('white-space', 'pre-wrap', 'important');
        textarea.style.setProperty('word-wrap', 'break-word', 'important');
        textarea.style.setProperty('word-break', 'break-word', 'important');
        textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
        textarea.style.setProperty('overflow-x', 'hidden', 'important');
        textarea.style.setProperty('width', '100%', 'important');
        textarea.style.setProperty('max-width', '100%', 'important');
        textarea.style.setProperty('box-sizing', 'border-box', 'important');
        textarea.style.setProperty('min-height', 'auto', 'important');
        textarea.style.setProperty('height', 'auto', 'important');
        textarea.style.setProperty('max-height', 'none', 'important');
        textarea.style.setProperty('resize', 'vertical', 'important');
    });
    // Подготовка позиции
    if (typeof preparePositionForPDF === 'function') preparePositionForPDF();
    // Замораживаем слайдеры для PDF
    freezeSlidersForPDF();
}

function preparePositionForPDF() {
    const el = document.getElementById("playerPosition");
    if (el) autoFitPositionPDF(el);
}

window.autoFitText = autoFitText;
window.autoExpand = autoExpand;
window.autoExpandDiv = autoExpandDiv;
window.autoFitInputText = autoFitInputText;
window.autoFitSingleLine = autoFitSingleLine;
window.autoFitPositionPDF = autoFitPositionPDF;
window.freezeSlidersForPDF = freezeSlidersForPDF;
window.prepareForPDF = prepareForPDF;
window.preparePositionForPDF = preparePositionForPDF;

/* ==========================
   Persist "Club" column robustly
========================== */

/* Селектор ячеек "Клуб" — 2-я колонка в .career-table */
function getClubInputs() {
    return document.querySelectorAll('.career-table tbody tr td:nth-child(2) .table-input');
}

/* Сохраняем все клубы */
function saveClubs() {
    const inputs = getClubInputs();
    const data = Array.from(inputs).map(inp => inp.value ?? inp.textContent ?? '');
    localStorage.setItem('career_clubs_v1', JSON.stringify(data));
}

/* Восстанавливаем клубы (без разрушения текущих значений, только если пусто) */
function restoreClubs() {
    try {
        const saved = JSON.parse(localStorage.getItem('career_clubs_v1') || '[]');
        const inputs = getClubInputs();
        inputs.forEach((inp, i) => {
            const cur = inp.value ?? inp.textContent ?? '';
            if ((cur === '' || cur === 'ФК') && saved[i]) {
                if ('value' in inp) inp.value = saved[i];
                else inp.textContent = saved[i];
            }
        });
    } catch (e) {
        console.error('Ошибка восстановления клубов:', e);
    }
}

/* Подписываемся на ввод в колонке "Клуб" */
function bindClubListeners() {
    getClubInputs().forEach(inp => {
        if (inp.__clubSaveHandler) {
            inp.removeEventListener('input', inp.__clubSaveHandler);
            inp.removeEventListener('change', inp.__clubSaveHandler);
        }
        inp.__clubSaveHandler = () => saveClubs();
        inp.addEventListener('input', inp.__clubSaveHandler);
        inp.addEventListener('change', inp.__clubSaveHandler);
    });
}

/* Восстанавливаем после ЛЮБОЙ перерисовки таблицы */
const careerTable = document.querySelector('.career-table tbody');
if (careerTable) {
    const mo = new MutationObserver(() => {
        restoreClubs();
        bindClubListeners();
    });
    mo.observe(careerTable, { childList: true, subtree: true });
}

/* Первичная инициализация */
window.addEventListener('load', () => {
    restoreClubs();
    bindClubListeners();
});

/* Перед Preview/PDF тоже подстрахуемся */
if (typeof window.prepareForPDF !== 'function') {
    window.prepareForPDF = function () {};
}
const __oldPrepareForPDF = window.prepareForPDF;
window.prepareForPDF = function () {
    saveClubs();
    __oldPrepareForPDF && __oldPrepareForPDF();
};

/* =====================================================
    1) ЭКСПОРТ PDF (качественный + уменьшенный вес)
===================================================== */
async function exportToPDF() {
    showNotification('Генерация PDF...', 'info');
    
    const playerPhoto = document.getElementById("playerPhoto");
    await waitForImageLoad(playerPhoto);

    // подготовка верстки под экспорт
    prepareForPDF();
    document.body.classList.add("pdf-mode");
    
    // Небольшая задержка для стабилизации DOM перед разбиением страницы
    await new Promise(r => setTimeout(r, 100));
    await splitAttributesPageIfNeeded();

    const pages = document.querySelectorAll(".page");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4" });

    // URL видео, который пойдёт и в QR, и в кликабельную область PDF
    const highlightsUrlInput = document.getElementById('highlightsUrl');
    const videoUrl = highlightsUrlInput && highlightsUrlInput.value
        ? normalizeUrlForQR(highlightsUrlInput.value)
        : null;

    for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        showNotification(`Генерация страницы ${i + 1} из ${pages.length}...`, 'info');
        await new Promise(r => setTimeout(r, 80));

        const canvas = await html2canvas(p, {
            scale: 2.3,
            useCORS: true,
            allowTaint: false,
            onclone: (clonedDoc) => {
                // Применяем стили для страницы 4.2 перед рендерингом
                applyPage42Styles(clonedDoc);
            }
        });

        const img = canvas.toDataURL("image/jpeg", 0.88);

        if (i > 0) pdf.addPage();
        pdf.addImage(img, "JPEG", 0, 0, 210, 297);

        // Страница с видео — добавляем кликабельную область поверх QR
        if (videoUrl && p.id === 'page3') {
            const qrContainer = p.querySelector('#videoQrContainer');
            if (qrContainer) {
                // Ждем немного, чтобы DOM обновился
                await new Promise(r => setTimeout(r, 50));
                
                const rect = qrContainer.getBoundingClientRect();
                const pageRect = p.getBoundingClientRect();

                // размеры страницы в пикселях
                const pageWidthPx  = p.offsetWidth  || pageRect.width;
                const pageHeightPx = p.offsetHeight || pageRect.height;

                // коэффициенты перевода px → mm (A4: 210×297 мм)
                const mmPerPxX = 210 / pageWidthPx;
                const mmPerPxY = 297 / pageHeightPx;

                // координаты QR-блока относительно страницы в мм
                const x = (rect.left - pageRect.left) * mmPerPxX;
                const y = (rect.top  - pageRect.top)  * mmPerPxY;
                const w = rect.width  * mmPerPxX;
                const h = rect.height * mmPerPxY;

                console.log(`QR контейнер найден. Координаты: x=${x.toFixed(2)}mm, y=${y.toFixed(2)}mm, размер: ${w.toFixed(2)}x${h.toFixed(2)}mm`);
                console.log(`URL для ссылки: ${videoUrl}`);

                try {
                    // Добавляем только кликабельную область поверх QR-кода
                    // Текст уже есть в HTML и попадет в изображение, поэтому не добавляем его в PDF
                    if (typeof pdf.link === 'function') {
                        try {
                            pdf.link(x, y, w, h, { url: videoUrl });
                            console.log('✅ Кликабельная ссылка добавлена поверх QR-кода');
                        } catch (linkErr) {
                            console.log('⚠️ pdf.link() не поддерживается:', linkErr);
                        }
                    }
                    
                    console.log(`✅ Кликабельная ссылка успешно добавлена: ${videoUrl}`);
                    console.log(`📐 Область QR: ${x.toFixed(1)}x${y.toFixed(1)} размером ${w.toFixed(1)}x${h.toFixed(1)}mm`);
                } catch (e) {
                    console.error('❌ Ошибка при добавлении ссылки:', e);
                    console.error('Stack:', e.stack);
                }
            } else {
                console.warn('QR контейнер не найден на странице page3');
            }
        }
    }

    document.body.classList.remove("pdf-mode");
    restoreAttributesPage(); // Восстанавливаем страницу 4 после экспорта

    pdf.save(generateFileName());
    showNotification('PDF успешно создан!', 'success');
}

window.exportToPDF = exportToPDF;

function generateFileName() {
    const name = document.getElementById('playerName').value || 'Football-Portfolio';
    const cleanName = name.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_');
    const date = new Date().toISOString().slice(0, 10);
    return `${cleanName}_${date}.pdf`;
}

function generatePageFileName(pageNumber, pageTitle) {
    const name = document.getElementById('playerName').value || 'Football-Portfolio';
    const cleanName = name.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_');
    const date = new Date().toISOString().slice(0, 10);
    const cleanTitle = pageTitle.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_').substring(0, 30);
    return `${cleanName}_${date}_Page${pageNumber}_${cleanTitle}.png`;
}

/* =====================================================
    2) ЭКСПОРТ PNG (каждая страница → отдельный файл)
===================================================== */
async function exportPagesAsPNG() {
    showNotification('Генерация изображений страниц...', 'info');
    
    const controls = document.querySelector('.controls-panel');
    const originalControlsDisplay = controls ? controls.style.display : '';
    if (controls) controls.style.display = 'none';
    
    // Convert inputs to text
    restoreInputs();
    convertInputsToText();
    await new Promise(resolve => setTimeout(resolve, 300));
    
    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        showNotification(`Генерация страницы ${i + 1} из ${pages.length}...`, 'info');

        const canvas = await html2canvas(page, {
            scale: 3,
            useCORS: true,
            allowTaint: true,
            onclone: (clonedDoc) => {
                // Применяем стили для страницы 4.2 перед рендерингом
                applyPage42Styles(clonedDoc);
            }
        });

        const img = canvas.toDataURL("image/png");

        const a = document.createElement("a");
        a.href = img;
        a.download = `portfolio_page_${i + 1}.png`;
        a.click();
    }
    
    showNotification(`Все ${pages.length} страниц сохранены как PNG!`, 'success');
    
    // Restore controls
    if (controls) controls.style.display = originalControlsDisplay;
    restoreInputs();
}

window.exportPagesAsPNG = exportPagesAsPNG;

// Convert inputs to static text for PDF
function convertInputsToText() {
    // Convert all input fields - simple replacement approach
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"], input[type="tel"], input[type="email"], input[type="date"]');
    
    inputs.forEach(input => {
        if (!input || !input.parentNode) return;
        
        // Skip if already converted
        if (input.dataset.pdfConverted === 'true') return;
        
        // Skip hidden inputs and buttons
        if (input.type === 'file' || input.type === 'button') return;
        
        const value = input.value || '';
        const displayText = value || input.placeholder || '';
        
        // Create wrapper div - use innerText for better text handling
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-input-value';
        wrapper.innerText = displayText; // Use innerText instead of textContent for better rendering
        
        // Copy essential styles with explicit color
        const computedStyle = window.getComputedStyle(input);
        const textColor = computedStyle.color;
        const finalColor = (textColor && textColor !== 'rgba(0, 0, 0, 0)' && textColor !== 'transparent') 
            ? textColor 
            : '#000000';
        
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.fontWeight = computedStyle.fontWeight;
        wrapper.style.color = finalColor;
        wrapper.style.padding = computedStyle.padding;
        wrapper.style.margin = computedStyle.margin;
        wrapper.style.display = 'inline-block';
        wrapper.style.width = '100%';
        wrapper.style.minHeight = computedStyle.height || 'auto';
        wrapper.style.lineHeight = computedStyle.lineHeight || '1.5';
        wrapper.style.border = 'none';
        wrapper.style.background = 'transparent';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        wrapper.style.position = 'relative';
        wrapper.style.zIndex = '10';
        
        // Mark as converted
        input.dataset.pdfConverted = 'true';
        
        // Replace input with wrapper
        input.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        input.parentNode.insertBefore(wrapper, input);
    });
    
    // Handle selects
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        if (!select || !select.parentNode) return;
        
        // Skip if already converted
        if (select.dataset.pdfConverted === 'true') return;
        
        const selectedOption = select.options[select.selectedIndex];
        const value = selectedOption ? selectedOption.text : '';
        
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-select-value';
        wrapper.innerText = value; // Use innerText for better rendering
        
        const computedStyle = window.getComputedStyle(select);
        const textColor = computedStyle.color;
        const finalColor = (textColor && textColor !== 'rgba(0, 0, 0, 0)' && textColor !== 'transparent') 
            ? textColor 
            : '#000000';
        
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.fontWeight = computedStyle.fontWeight;
        wrapper.style.color = finalColor;
        wrapper.style.padding = computedStyle.padding;
        wrapper.style.display = 'inline-block';
        wrapper.style.width = '100%';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        wrapper.style.position = 'relative';
        wrapper.style.zIndex = '10';
        
        // Mark as converted
        select.dataset.pdfConverted = 'true';
        
        // Replace select with wrapper
        select.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        select.parentNode.insertBefore(wrapper, select);
    });
    
    // Handle textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        if (!textarea || !textarea.parentNode) return;
        
        // Skip if already converted
        if (textarea.dataset.pdfConverted === 'true') return;
        
        const value = textarea.value || '';
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-textarea-value';
        wrapper.innerText = value; // Use innerText for better rendering
        
        const computedStyle = window.getComputedStyle(textarea);
        const textColor = computedStyle.color;
        const finalColor = (textColor && textColor !== 'rgba(0, 0, 0, 0)' && textColor !== 'transparent') 
            ? textColor 
            : '#000000';
        
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.color = finalColor;
        wrapper.style.padding = computedStyle.padding;
        wrapper.style.display = 'block';
        wrapper.style.whiteSpace = 'pre-wrap';
        wrapper.style.minHeight = computedStyle.height || 'auto';
        wrapper.style.width = '100%';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        wrapper.style.position = 'relative';
        wrapper.style.zIndex = '10';
        
        // Mark as converted
        textarea.dataset.pdfConverted = 'true';
        
        // Replace textarea with wrapper
        textarea.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        textarea.parentNode.insertBefore(wrapper, textarea);
    });
    
    // Handle table inputs - convert them to text
    document.querySelectorAll('.table-input').forEach(tableInput => {
        if (!tableInput || !tableInput.parentNode) return;
        if (tableInput.dataset.pdfConverted === 'true') return;
        
        const value = tableInput.value || '';
        const wrapper = document.createElement('span');
        wrapper.className = 'pdf-table-value';
        wrapper.innerText = value;
        
        const computedStyle = window.getComputedStyle(tableInput);
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.color = computedStyle.color || '#000000';
        wrapper.style.padding = '0';
        wrapper.style.margin = '0';
        wrapper.style.display = 'inline';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        
        tableInput.dataset.pdfConverted = 'true';
        tableInput.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        tableInput.parentNode.insertBefore(wrapper, tableInput);
    });
    
    // Handle video previews for PDF - show link info instead of video
    convertVideosForPDF();
    
    // Hide buttons and controls (use opacity instead of display: none)
    document.querySelectorAll('.photo-btn, .upload-btn, .add-row-btn, .add-lang-btn, .remove-row-btn, .remove-lang-btn, .skill-slider, .skill-value').forEach(el => {
        if (el) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            el.style.position = 'absolute';
        }
    });
    
    // Hide heatmap controls
    const heatmapControls = document.querySelector('.heatmap-controls');
    const radarControls = document.querySelector('.radar-controls');
    if (heatmapControls) {
        heatmapControls.style.opacity = '0';
        heatmapControls.style.pointerEvents = 'none';
    }
    if (radarControls) {
        radarControls.style.opacity = '0';
        radarControls.style.pointerEvents = 'none';
    }
    
    // Ensure canvas charts are visible
    const charts = document.querySelectorAll('canvas');
    charts.forEach(canvas => {
        if (canvas) {
            canvas.style.display = 'block';
            canvas.style.visibility = 'visible';
            canvas.style.opacity = '1';
        }
    });
    
    // Ensure all images are loaded and visible
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img && img.src && img.src !== window.location.href && !img.src.includes('data:image/svg')) {
            img.style.display = 'block';
            img.style.visibility = 'visible';
            img.style.opacity = '1';
        }
    });
    
    // Ensure all pages have content visible
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'block';
        page.style.visibility = 'visible';
        page.style.opacity = '1';
        page.style.height = 'auto';
        page.style.minHeight = 'auto';
    });
    
    // Force layout recalculation
    void document.body.offsetHeight;
}

// Convert videos to PDF-friendly format (show links instead of embedded videos)
function convertVideosForPDF() {
    const videoMappings = [
        { previewId: 'highlightsPreview', urlId: 'highlightsUrl', videoId: 'highlightsVideo', title: 'Highlights' }
    ];
    
    videoMappings.forEach(mapping => {
        const preview = document.getElementById(mapping.previewId);
        if (!preview) return;
        
        const urlInput = document.getElementById(mapping.urlId);
        const videoEl = mapping.videoId ? document.getElementById(mapping.videoId) : null;
        const url = urlInput?.value || '';
        const hasUploadedVideo = videoEl && videoEl.src && videoEl.style.display !== 'none';
        
        // Hide the actual video element
        if (videoEl) {
            videoEl.style.display = 'none';
        }
        
        // Hide video thumbnail if exists
        const thumb = preview.querySelector('.video-thumbnail');
        if (thumb) thumb.style.display = 'none';
        
        // Show placeholder with link info
        const placeholder = preview.querySelector('.video-placeholder');
        if (placeholder) {
            placeholder.style.display = 'flex';
            
            // Add link info overlay
            let linkInfo = preview.querySelector('.pdf-video-link');
            if (!linkInfo) {
                linkInfo = document.createElement('div');
                linkInfo.className = 'pdf-video-link pdf-text';
                linkInfo.style.cssText = `
                    position: absolute;
                    bottom: 10px;
                    left: 10px;
                    right: 10px;
                    background: rgba(0,0,0,0.8);
                    color: white;
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 10px;
                    text-align: center;
                    word-break: break-all;
                `;
                preview.appendChild(linkInfo);
            }
            
            if (url) {
                linkInfo.innerHTML = `<strong>🔗 Ссылка:</strong><br>${url}`;
            } else if (hasUploadedVideo) {
                const filename = videoEl.dataset.filename || 'video.mp4';
                linkInfo.innerHTML = `<strong>📹 Файл:</strong><br>${filename}`;
            } else {
                linkInfo.style.display = 'none';
            }
        }
    });
}

function restoreInputs() {
    // Remove all temporary PDF wrappers
    document.querySelectorAll('.pdf-input-value, .pdf-select-value, .pdf-textarea-value, .pdf-table-value').forEach(wrapper => {
        if (wrapper && wrapper.parentNode) {
            wrapper.remove();
        }
    });
    
    // Restore all inputs, selects, and textareas
    document.querySelectorAll('input, select, textarea').forEach(el => {
        if (el) {
            // Remove conversion flag
            delete el.dataset.pdfConverted;
            
            // Restore all styles
            el.style.cssText = '';
        }
    });
    
    // Show buttons and controls
    document.querySelectorAll('.photo-btn, .upload-btn, .add-row-btn, .add-lang-btn, .remove-row-btn, .remove-lang-btn, .skill-slider, .skill-value').forEach(el => {
        if (el) {
            el.style.opacity = '';
            el.style.pointerEvents = '';
            el.style.position = '';
        }
    });
    
    // Show heatmap controls
    const heatmapControls = document.querySelector('.heatmap-controls');
    const radarControls = document.querySelector('.radar-controls');
    if (heatmapControls) {
        heatmapControls.style.opacity = '';
        heatmapControls.style.pointerEvents = '';
    }
    if (radarControls) {
        radarControls.style.opacity = '';
        radarControls.style.pointerEvents = '';
    }
    
    // Restore video elements
    restoreVideos();
    
    // Restore page styles
    document.querySelectorAll('.page').forEach(page => {
        page.style.height = '';
        page.style.minHeight = '';
    });
}

function restoreVideos() {
    // Restore highlights video
    const highlightsVideo = document.getElementById('highlightsVideo');
    const highlightsPreview = document.getElementById('highlightsPreview');
    
    if (highlightsVideo && highlightsVideo.src) {
        highlightsVideo.style.display = 'block';
        const placeholder = highlightsPreview?.querySelector('.video-placeholder');
        if (placeholder) placeholder.style.display = 'none';
    }
    
    // Restore video thumbnails
    document.querySelectorAll('.video-thumbnail').forEach(thumb => {
        thumb.style.display = '';
    });
    
    // Hide placeholders for videos with thumbnails
    document.querySelectorAll('.video-preview.has-video .video-placeholder').forEach(placeholder => {
        placeholder.style.display = 'none';
    });
}

// ===== Notifications =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 12px 24px;
        background: ${type === 'success' ? '#48BB78' : type === 'error' ? '#E53E3E' : '#4299E1'};
        color: white;
        border-radius: 8px;
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Add animation styles if not exists
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Auto remove
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== QR Code Generation (placeholder) =====
function generateQRCodes() {
    const highlightsUrl = document.getElementById('highlightsUrl').value;
    
    // In production, you would use a QR code library like qrcode.js
    // For now, we'll just indicate that QR codes would be generated
    console.log('QR codes would be generated for:', highlightsUrl);
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Auto-save on input changes (debounced)
const autoSave = debounce(() => {
    const data = collectAllData();
    localStorage.setItem('footballPortfolio', JSON.stringify(data));
}, 2000);

// Attach auto-save to all inputs
document.addEventListener('input', autoSave);
document.addEventListener('change', autoSave);

// ===== Preview Functions =====
let previewState = {
    isActive: false,
    originalContainer: null
};

/* =====================================================
    3) ПРЕДПРОСМОТР PDF (модальное окно)
===================================================== */
async function showPreview() {
    showNotification('Генерация предпросмотра PDF...', 'info');
    
    const page = document.querySelector(".page-1");
    const playerPhoto = document.getElementById("playerPhoto");

    // ждём загрузки фото
    await waitForImageLoad(playerPhoto);

    prepareForPDF();
    // включаем PDF-режим
    document.body.classList.add("pdf-mode");
    
    // Небольшая задержка для стабилизации DOM перед разбиением страницы
    await new Promise(resolve => setTimeout(resolve, 100));
    await splitAttributesPageIfNeeded();

    const pages = document.querySelectorAll(".page");
    const canvases = [];

    for (const p of pages) {
        await new Promise(resolve => setTimeout(resolve, 100)); // дать DOM стабилизироваться

        const canvas = await html2canvas(p, {
            scale: 2,
            useCORS: true,
            allowTaint: false,
            onclone: (clonedDoc) => {
                // Применяем стили для страницы 4.2 перед рендерингом
                applyPage42Styles(clonedDoc);
            }
        });

        canvases.push(canvas);
    }

    document.body.classList.remove("pdf-mode");
    restoreAttributesPage(); // Восстанавливаем страницу 4 после предпросмотра

    // создаём PDF для предпросмотра
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4" });

    // Получаем URL видео для QR-кода
    const highlightsUrlInput = document.getElementById('highlightsUrl');
    const videoUrl = highlightsUrlInput && highlightsUrlInput.value 
        ? normalizeUrlForQR(highlightsUrlInput.value) 
        : null;

    // Находим индекс страницы 3 среди всех страниц
    let page3Index = -1;
    pages.forEach((p, idx) => {
        if (p.id === 'page3') {
            page3Index = idx;
        }
    });

    canvases.forEach((c, i) => {
        const img = c.toDataURL("image/jpeg", 0.9);
        if (i > 0) pdf.addPage();
        pdf.addImage(img, "JPEG", 0, 0, 210, 297);
    });

    // Добавляем кликабельную ссылку на QR-код для страницы 3 после добавления всех страниц
    if (videoUrl && page3Index >= 0) {
        const page3 = document.getElementById('page3');
        if (page3) {
            // Переключаемся на нужную страницу в PDF
            if (page3Index > 0) {
                pdf.setPage(page3Index + 1); // jsPDF страницы начинаются с 1
            }
            
            const qrContainer = page3.querySelector('#videoQrContainer');
            if (qrContainer) {
                // Ждем немного, чтобы DOM обновился
                await new Promise(r => setTimeout(r, 50));
                
                const rect = qrContainer.getBoundingClientRect();
                const pageRect = page3.getBoundingClientRect();

                // размеры страницы в пикселях
                const pageWidthPx  = page3.offsetWidth  || pageRect.width;
                const pageHeightPx = page3.offsetHeight || pageRect.height;

                // коэффициенты перевода px → mm (A4: 210×297 мм)
                const mmPerPxX = 210 / pageWidthPx;
                const mmPerPxY = 297 / pageHeightPx;

                // координаты QR-блока относительно страницы в мм
                const x = (rect.left - pageRect.left) * mmPerPxX;
                const y = (rect.top  - pageRect.top)  * mmPerPxY;
                const w = rect.width  * mmPerPxX;
                const h = rect.height * mmPerPxY;

                console.log(`[Preview] QR контейнер найден. Координаты: x=${x.toFixed(2)}mm, y=${y.toFixed(2)}mm, размер: ${w.toFixed(2)}x${h.toFixed(2)}mm`);
                console.log(`[Preview] URL для ссылки: ${videoUrl}`);

                try {
                    // Добавляем кликабельную область поверх QR-кода
                    if (typeof pdf.link === 'function') {
                        try {
                            pdf.link(x, y, w, h, { url: videoUrl });
                            console.log('[Preview] ✅ Кликабельная ссылка добавлена поверх QR-кода');
                        } catch (linkErr) {
                            console.log('[Preview] ⚠️ pdf.link() не поддерживается:', linkErr);
                        }
                    }
                } catch (e) {
                    console.error('[Preview] ❌ Ошибка при добавлении ссылки:', e);
                }
            } else {
                console.warn('[Preview] QR контейнер не найден на странице page3');
            }
        }
    }

    const pdfUrl = URL.createObjectURL(pdf.output("blob"));
    const previewFrame = document.getElementById("pdfPreviewFrame");
    if (previewFrame) {
        previewFrame.src = pdfUrl;
    }
    
    const previewModal = document.getElementById("pdfPreviewModal");
    if (previewModal) {
        previewModal.style.display = "flex";
    }
    
    showNotification('Предпросмотр готов', 'success');
}

function redrawChartsInPreview(container) {
    // Перерисовываем радарную диаграмму, если она есть
    const radarCanvas = container.querySelector('#radarChart');
    if (radarCanvas && radarChart) {
        try {
            // Получаем данные из оригинального графика
            const originalCanvas = document.getElementById('radarChart');
            if (originalCanvas && radarChart.data) {
                // Создаем новый график в клонированном canvas
                const ctx = radarCanvas.getContext('2d');
                const chartData = radarChart.data;
                const chartOptions = radarChart.options;
                
                // Удаляем старый график если есть
                if (radarCanvas.chart) {
                    radarCanvas.chart.destroy();
                }
                
                // Создаем новый график
                radarCanvas.chart = new Chart(ctx, {
                    type: 'radar',
                    data: chartData,
                    options: chartOptions
                });
            }
        } catch (error) {
            console.error('Ошибка перерисовки радарной диаграммы:', error);
        }
    }
}

function closePreview() {
    const modal = document.getElementById('previewModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
    previewState.isActive = false;
}

function preparePreviewContent(container) {
    // Скрыть все интерактивные элементы
    const elementsToHide = container.querySelectorAll(
        '.controls-panel, ' +
        '.photo-btn, ' +
        '.upload-btn, ' +
        '.add-row-btn, ' +
        '.add-lang-btn, ' +
        '.remove-row-btn, ' +
        '.remove-lang-btn, ' +
        'input[type="file"], ' +
        '.skill-slider, ' +
        '.skill-value, ' +
        '.heatmap-controls, ' +
        '.radar-controls, ' +
        'button[onclick*="click()"], ' +
        'button[onclick*="remove"], ' +
        'button[onclick*="add"]'
    );
    
    // Дополнительно скрываем кнопки по тексту
    const allButtons = container.querySelectorAll('button');
    allButtons.forEach(btn => {
        const text = btn.textContent || btn.innerText || '';
        if (text.includes('Изменить фото') || 
            text.includes('Change photo') ||
            text.includes('Загрузить фото') ||
            text.includes('Upload photo') ||
            text.includes('Загрузить файл') ||
            text.includes('Upload file')) {
            btn.style.display = 'none';
            btn.style.visibility = 'hidden';
            btn.style.opacity = '0';
            btn.style.position = 'absolute';
            btn.style.pointerEvents = 'none';
        }
    });
    
    elementsToHide.forEach(el => {
        if (el) {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            el.style.position = 'absolute';
            el.style.pointerEvents = 'none';
        }
    });
    
    // Конвертировать inputs в текст (используем существующую функцию, но для клонированного контейнера)
    convertInputsToTextForPreview(container);
    
    // Скрыть placeholder тексты и элементы, если нет загруженного контента
    const photoPlaceholders = container.querySelectorAll('.photo-placeholder');
    photoPlaceholders.forEach(placeholder => {
        const photo = placeholder.parentElement.querySelector('.player-photo');
        if (photo && (!photo.src || photo.style.display === 'none')) {
            placeholder.style.display = 'none';
        }
    });
    
    const videoPlaceholders = container.querySelectorAll('.video-placeholder');
    videoPlaceholders.forEach(placeholder => {
        const video = placeholder.parentElement.querySelector('video');
        const hasVideo = video && video.src && video.style.display !== 'none';
        if (!hasVideo) {
            placeholder.style.display = 'none';
        }
    });
    
    // Скрыть все тексты с "Загрузить", "Выберите" и т.д.
    const allTextElements = container.querySelectorAll('span, p, div');
    allTextElements.forEach(el => {
        const text = el.textContent || '';
        if (text.includes('Нажмите для загрузки') || 
            text.includes('Загрузить фото') ||
            text.includes('Загрузить файл') ||
            text.includes('Выберите файл') ||
            text.includes('Click to upload') ||
            text.includes('Upload file') ||
            text.includes('Select file')) {
            el.style.display = 'none';
        }
    });
    
    // Убедиться, что все страницы видны и правильно отображаются
    const pages = container.querySelectorAll('.page');
    console.log('Найдено страниц в предпросмотре:', pages.length);
    
    pages.forEach((page, index) => {
        page.style.display = 'block';
        page.style.visibility = 'visible';
        page.style.opacity = '1';
        page.style.position = 'relative';
        page.style.transform = 'none';
        page.style.left = 'auto';
        page.style.right = 'auto';
        page.style.margin = '0 auto var(--space-xl) auto';
        page.style.width = '210mm';
        page.style.minWidth = '210mm';
        page.style.maxWidth = '210mm';
        page.style.height = 'auto';
        page.style.minHeight = '297mm';
        page.style.maxHeight = 'none';
        console.log(`Страница ${index + 1} настроена:`, page.id || page.className);
    });
    
    // Убедиться, что все секции видны
    const sections = container.querySelectorAll('.profile-section, .analytics-section, .video-section, .career-section, .attributes-section');
    console.log('Найдено секций:', sections.length);
    sections.forEach(section => {
        section.style.display = 'block';
        section.style.visibility = 'visible';
        section.style.opacity = '1';
        section.style.position = 'relative';
    });
    
    // Убедиться, что все блоки статистики видны
    const statsBlocks = container.querySelectorAll('.stats-block, .flash-stats, .detailed-stats, .radar-section, .skill-radar-section');
    console.log('Найдено блоков статистики:', statsBlocks.length);
    statsBlocks.forEach(block => {
        block.style.display = 'block';
        block.style.visibility = 'visible';
        block.style.opacity = '1';
        block.style.position = 'relative';
    });
    
    // Убедиться, что таблицы видны
    const tables = container.querySelectorAll('table, .career-table-container, .languages-table-container');
    console.log('Найдено таблиц:', tables.length);
    tables.forEach(table => {
        table.style.display = 'table';
        table.style.visibility = 'visible';
        table.style.opacity = '1';
        table.style.position = 'relative';
    });
    
    // Убедиться, что все контейнеры видны
    const containers = container.querySelectorAll('.info-grid, .stats-grid, .video-grid, .fitness-stats, .health-info, .contacts-block');
    console.log('Найдено контейнеров:', containers.length);
    containers.forEach(cont => {
        cont.style.display = 'grid';
        cont.style.visibility = 'visible';
        cont.style.opacity = '1';
        cont.style.position = 'relative';
    });
    
    // Убедиться, что все заголовки и тексты видны
    const headings = container.querySelectorAll('h1, h2, h3, .section-title, .page-title');
    headings.forEach(heading => {
        heading.style.display = 'block';
        heading.style.visibility = 'visible';
        heading.style.opacity = '1';
    });
}

function convertInputsToTextForPreview(container) {
    // Конвертировать inputs
    const inputs = container.querySelectorAll('input[type="text"], input[type="number"], input[type="tel"], input[type="email"], input[type="date"]');
    
    inputs.forEach(input => {
        if (!input || !input.parentNode) return;
        if (input.type === 'file' || input.type === 'button') return;
        if (input.dataset.previewConverted === 'true') return;
        
        const value = input.value || '';
        const displayText = value || input.placeholder || '';
        
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-input-value';
        wrapper.innerText = displayText;
        
        const computedStyle = window.getComputedStyle(input);
        const textColor = computedStyle.color;
        const finalColor = (textColor && textColor !== 'rgba(0, 0, 0, 0)' && textColor !== 'transparent') 
            ? textColor 
            : '#000000';
        
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.fontWeight = computedStyle.fontWeight;
        wrapper.style.color = finalColor;
        wrapper.style.padding = computedStyle.padding;
        wrapper.style.margin = computedStyle.margin;
        wrapper.style.display = 'inline-block';
        wrapper.style.width = '100%';
        wrapper.style.minHeight = computedStyle.height || 'auto';
        wrapper.style.lineHeight = computedStyle.lineHeight || '1.5';
        wrapper.style.border = 'none';
        wrapper.style.background = 'transparent';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        wrapper.style.position = 'relative';
        wrapper.style.zIndex = '10';
        
        input.dataset.previewConverted = 'true';
        input.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        input.parentNode.insertBefore(wrapper, input);
    });
    
    // Конвертировать selects
    const selects = container.querySelectorAll('select');
    selects.forEach(select => {
        if (!select || !select.parentNode) return;
        if (select.dataset.previewConverted === 'true') return;
        
        const selectedOption = select.options[select.selectedIndex];
        const value = selectedOption ? selectedOption.text : '';
        
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-select-value';
        wrapper.innerText = value;
        
        const computedStyle = window.getComputedStyle(select);
        const textColor = computedStyle.color;
        const finalColor = (textColor && textColor !== 'rgba(0, 0, 0, 0)' && textColor !== 'transparent') 
            ? textColor 
            : '#000000';
        
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.fontWeight = computedStyle.fontWeight;
        wrapper.style.color = finalColor;
        wrapper.style.padding = computedStyle.padding;
        wrapper.style.display = 'inline-block';
        wrapper.style.width = '100%';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        wrapper.style.position = 'relative';
        wrapper.style.zIndex = '10';
        
        select.dataset.previewConverted = 'true';
        select.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        select.parentNode.insertBefore(wrapper, select);
    });
    
    // Конвертировать textareas
    const textareas = container.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        if (!textarea || !textarea.parentNode) return;
        if (textarea.dataset.previewConverted === 'true') return;
        
        const value = textarea.value || '';
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-textarea-value';
        wrapper.innerText = value;
        
        const computedStyle = window.getComputedStyle(textarea);
        const textColor = computedStyle.color;
        const finalColor = (textColor && textColor !== 'rgba(0, 0, 0, 0)' && textColor !== 'transparent') 
            ? textColor 
            : '#000000';
        
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.color = finalColor;
        wrapper.style.padding = computedStyle.padding;
        wrapper.style.display = 'block';
        wrapper.style.whiteSpace = 'pre-wrap';
        wrapper.style.minHeight = computedStyle.height || 'auto';
        wrapper.style.width = '100%';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        wrapper.style.position = 'relative';
        wrapper.style.zIndex = '10';
        
        textarea.dataset.previewConverted = 'true';
        textarea.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        textarea.parentNode.insertBefore(wrapper, textarea);
    });
    
    // Конвертировать table inputs
    container.querySelectorAll('.table-input').forEach(tableInput => {
        if (!tableInput || !tableInput.parentNode) return;
        if (tableInput.dataset.previewConverted === 'true') return;
        
        const value = tableInput.value || '';
        const wrapper = document.createElement('span');
        wrapper.className = 'pdf-table-value';
        wrapper.innerText = value;
        
        const computedStyle = window.getComputedStyle(tableInput);
        wrapper.style.fontFamily = computedStyle.fontFamily;
        wrapper.style.fontSize = computedStyle.fontSize;
        wrapper.style.color = computedStyle.color || '#000000';
        wrapper.style.padding = '0';
        wrapper.style.margin = '0';
        wrapper.style.display = 'inline';
        wrapper.style.opacity = '1';
        wrapper.style.visibility = 'visible';
        
        tableInput.dataset.previewConverted = 'true';
        tableInput.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        tableInput.parentNode.insertBefore(wrapper, tableInput);
    });
}

// Make functions globally available
window.showPreview = showPreview;
window.closePreview = closePreview;
window.printClean = printClean;

/* =====================================================
    3.1) Создание модального окна предпросмотра
===================================================== */
function createPdfPreviewModal() {
    // Проверяем, не создано ли уже модальное окно
    if (document.getElementById("pdfPreviewModal")) {
        return;
    }
    
    const modal = document.createElement("div");
    modal.id = "pdfPreviewModal";
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(4px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 99999;
    `;

    modal.innerHTML = `
        <div style="
            background:white;
            width:80%;
            height:85%;
            border-radius:14px;
            box-shadow:0 10px 40px rgba(0,0,0,0.3);
            display:flex;
            flex-direction:column;
        ">
            <div style="padding:10px; text-align:right;">
                <button onclick="closePreview()" style="
                    background:#e53e3e;
                    color:white;
                    padding:8px 16px;
                    border:none;
                    border-radius:8px;
                    cursor:pointer;
                    font-weight:600;
                ">Закрыть</button>
            </div>

            <iframe id="pdfPreviewFrame" style="width:100%; height:100%; border:none;"></iframe>
        </div>
    `;

    document.body.appendChild(modal);
}

function closePreview() {
    const previewModal = document.getElementById("pdfPreviewModal");
    if (previewModal) {
        previewModal.style.display = "none";
    }
    
    // Также закрываем старое модальное окно, если оно есть
    const oldModal = document.getElementById('previewModal');
    if (oldModal) {
        oldModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    previewState.isActive = false;
}

/* =====================================================
    4) РЕЖИМ "ПЕЧАТЬ БЕЗ КНОПОК"
===================================================== */
function printClean() {
    document.body.classList.add("print-clean");

    window.print();

    setTimeout(() => {
        document.body.classList.remove("print-clean");
    }, 500);
}

// Close modal on outside click
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('previewModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closePreview();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && previewState.isActive) {
                closePreview();
            }
        });
    }
});

