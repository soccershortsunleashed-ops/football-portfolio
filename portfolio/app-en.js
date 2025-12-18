// ===== English Portfolio Application =====

// Global Variables
let radarChart = null;
let portfolioData = {};

// Function to check data in localStorage (for debugging)
function checkData() {
    const saved = localStorage.getItem('footballPortfolioEN');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            console.log('=== DATA IN LOCALSTORAGE ===');
            console.log('Full data:', data);
            console.log('Profile:', data.profile);
            console.log('Player name:', data.profile?.playerName || data.profile?.name || 'NONE');
            console.log('Position:', data.profile?.playerPosition || data.profile?.position || 'NONE');
            console.log('Leadership:', data.leadership || 'NONE', 'length:', data.leadership?.length || 0);
            if (data.leadership) {
                console.log('Leadership text (first 100 chars):', data.leadership.substring(0, 100));
            }
            console.log('Data size:', (saved.length / 1024).toFixed(2) + ' KB');
            
            // Show in alert for user
            const profileInfo = data.profile ? 
                `Name: ${data.profile.playerName || data.profile.name || 'NONE'}\n` +
                `Position: ${data.profile.playerPosition || data.profile.position || 'NONE'}\n` +
                `Club: ${data.profile.currentClub || 'NONE'}\n` +
                `Date of birth: ${data.profile.birthDate || 'NONE'}`
                : 'No profile data';
            
            alert('Data found in localStorage!\n\n' + profileInfo + '\n\nDetails in console (F12)');
        } catch (err) {
            console.error('Data parsing error:', err);
            alert('Data reading error: ' + err.message);
        }
    } else {
        console.log('No data in localStorage');
        alert('No saved data in localStorage');
    }
}

// Explicitly attach to window for HTML onclick handlers
if (typeof window !== 'undefined') {
    window.checkData = checkData;
    window.testQR = testQR;
}

// Test function for QR generation
function testQR() {
    const testUrl = 'https://youtu.be/dQw4w9WgXcQ';
    console.log('Testing QR generation with URL:', testUrl);
    generateVideoQR(testUrl);
}

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initPhotoUpload();
    initVideoUpload();
    initRadarChart();
    initBirthDateCalculation();
    initSliderUpdates();
    initAutoResizeTextarea();
    createPdfPreviewModal();
    
    // Start monitoring for file path display
    startFilePathMonitoring();
    
    // Load saved data first, then fallback to default English data
    setTimeout(() => {
        console.log('Loading saved data...');
        const saved = localStorage.getItem('footballPortfolioEN');
        if (saved) {
            loadSavedData();
        } else {
            console.log('No saved data found, loading default English data...');
            loadEnglishData();
        }
    }, 500);
});

// Function to continuously monitor and hide file path displays
function startFilePathMonitoring() {
    setInterval(() => {
        hideFilePathElements();
    }, 1000); // Check every second
}

function hideFilePathElements() {
    // Find and hide any elements containing file paths
    const allElements = document.querySelectorAll('*');
    allElements.forEach(el => {
        if (el.textContent && (
            el.textContent.includes('C:') || 
            el.textContent.includes('fakepath') || 
            el.textContent.includes('Коваленко Егор.png') ||
            (el.textContent.includes('.png') && !el.closest('#videoQrContainer')) ||
            (el.textContent.includes('.jpg') && !el.closest('#videoQrContainer')) ||
            (el.textContent.includes('.jpeg') && !el.closest('#videoQrContainer'))
        )) {
            // Don't hide important elements including QR container and its children
            if (!el.classList.contains('photo-frame') && 
                !el.classList.contains('photo-placeholder') && 
                !el.classList.contains('player-photo') && 
                !el.classList.contains('photo-btn') &&
                el.id !== 'playerPhoto' &&
                el.id !== 'photoFrame' &&
                el.id !== 'photoPlaceholder' &&
                el.id !== 'videoQrContainer' &&
                !el.closest('#videoQrContainer')) {
                
                el.style.display = 'none';
                el.style.visibility = 'hidden';
                el.style.opacity = '0';
                console.log('Hidden file path element:', el.textContent);
            }
        }
    });
}

// ===== Load English Data from JSON =====
function loadEnglishData() {
    fetch('portfolio-data-en.json')
        .then(response => response.json())
        .then(data => {
            console.log('Loading English data:', data);
            populateFormWithData(data);
        })
        .catch(error => {
            console.error('Error loading English data:', error);
        });
}

function populateFormWithData(data) {
    // Profile data
    if (data.profile) {
        setInputValue('playerName', data.profile.playerName);
        setInputValue('playerPosition', data.profile.playerPosition);
        setInputValue('birthDate', data.profile.birthDate);
        setInputValue('citizenship', data.profile.citizenship);
        setInputValue('height', data.profile.height);
        setInputValue('weight', data.profile.weight);
        setInputValue('preferredFoot', data.profile.preferredFoot);
        setInputValue('footBalance', data.profile.footBalance);
        setInputValue('currentClub', data.profile.currentClub);
        setInputValue('league', data.profile.league);
        setInputValue('contractStatus', data.profile.contractStatus);
        setInputValue('contractEnd', data.profile.contractEnd);
        
        // Calculate age
        if (data.profile.birthDate) {
            const birthDate = new Date(data.profile.birthDate);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            
            setInputValue('age', `${age} years`);
        }
    }
    
    // Stats data
    if (data.stats2324) {
        setInputValue('matchesPlayed2324', data.stats2324.matches);
        setInputValue('minutesPlayed2324', data.stats2324.minutes);
        setInputValue('goals2324', data.stats2324.goals);
        setInputValue('assists2324', data.stats2324.assists);
    }
    
    if (data.stats2425) {
        setInputValue('matchesPlayed2425', data.stats2425.matches);
        setInputValue('minutesPlayed2425', data.stats2425.minutes);
        setInputValue('goals2425', data.stats2425.goals);
        setInputValue('assists2425', data.stats2425.assists);
    }
    
    // Skills data
    if (data.skills) {
        setSliderValue('attack', data.skills.attack);
        setSliderValue('defense', data.skills.defense);
        setSliderValue('passing', data.skills.passing);
        setSliderValue('technique', data.skills.technique);
        setSliderValue('physical', data.skills.physical);
        setSliderValue('speed', data.skills.speed);
        updateRadarChart();
    }
    
    // Detailed stats
    if (data.detailedStats) {
        setInputValue('keyPasses90', data.detailedStats.keyPasses90);
        setInputValue('finalThirdAccuracy', data.detailedStats.finalThirdAccuracy);
        setInputValue('bigChancesCreated', data.detailedStats.bigChancesCreated);
        setInputValue('shotsOnTarget', data.detailedStats.shotsOnTarget);
        setInputValue('dribbleSuccess', data.detailedStats.dribbleSuccess);
        setInputValue('passAccuracy', data.detailedStats.passAccuracy);
        setInputValue('ballLosses', data.detailedStats.ballLosses);
        setInputValue('boxTouches', data.detailedStats.boxTouches);
    }
    
    // Fitness data
    if (data.fitness) {
        setInputValue('topSpeed', data.fitness.topSpeed);
        setInputValue('totalDistance', data.fitness.totalDistance);
        setInputValue('jumpHeight', data.fitness.jumpHeight);
        setInputValue('sprint30m', data.fitness.sprint30m);
        setInputValue('illinoisTest', data.fitness.illinoisTest);
        setInputValue('longJump', data.fitness.longJump);
        setInputValue('pushUps', data.fitness.pushUps);
        setInputValue('pullUps', data.fitness.pullUps);
    }
    
    // Health data
    if (data.health) {
        setInputValue('injuryHistory', data.health.injuryHistory);
        setInputValue('healthStatus', data.health.status);
    }
    
    // Leadership
    if (data.leadership) {
        setInputValue('leadership', data.leadership);
    }
    
    // Languages
    if (data.languages && data.languages.length > 0) {
        populateLanguages(data.languages);
    }
    
    // Career history
    if (data.career && data.career.length > 0) {
        populateCareerHistory(data.career);
    }
}

function setInputValue(id, value) {
    const element = document.getElementById(id);
    if (element) {
        if (element.tagName === 'SELECT') {
            element.value = value;
        } else if (element.contentEditable === 'true') {
            element.textContent = value;
        } else {
            element.value = value;
        }
    }
}

function setSliderValue(skill, value) {
    const slider = document.querySelector(`[data-skill="${skill}"]`);
    if (slider) {
        slider.value = value;
        const valueSpan = slider.nextElementSibling;
        if (valueSpan) {
            valueSpan.textContent = value;
        }
    }
}

function populateLanguages(languages) {
    const container = document.getElementById('languagesList');
    if (!container) return;
    
    // Clear existing languages
    container.innerHTML = '';
    
    languages.forEach(lang => {
        addLanguage(lang.name, lang.level);
    });
}

function populateCareerHistory(career) {
    const tbody = document.getElementById('careerTableBody');
    if (!tbody) return;
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    career.forEach(season => {
        if (season.season) { // Only add non-empty seasons
            addCareerRow(season);
        }
    });
}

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
                
                // Clear any file path display that might appear
                clearFilePathDisplay();
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Function to clear any file path display
    function clearFilePathDisplay() {
        // Remove any elements that might display file path
        const pathElements = document.querySelectorAll('[class*="file"], [class*="path"], [id*="file"], [id*="path"]');
        pathElements.forEach(el => {
            if (el.textContent && (el.textContent.includes('C:') || el.textContent.includes('fakepath') || el.textContent.includes('.png') || el.textContent.includes('.jpg') || el.textContent.includes('.jpeg'))) {
                el.style.display = 'none';
                el.textContent = '';
            }
        });
        
        // Also check for any text nodes that might contain file paths
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );
        
        let node;
        const nodesToHide = [];
        while (node = walker.nextNode()) {
            if (node.textContent && (node.textContent.includes('C:') || node.textContent.includes('fakepath') || node.textContent.includes('Коваленко Егор.png'))) {
                nodesToHide.push(node);
            }
        }
        
        nodesToHide.forEach(node => {
            if (node.parentElement) {
                node.parentElement.style.display = 'none';
            }
        });
    }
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
            
            highlightsVideo.dataset.filename = file.name;
            setTimeout(() => updateVideoCover(), 500);
        }
    });

    // Handle video URL inputs
    const urlInputs = ['highlightsUrl'];
    urlInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (!input) return;
        
        // Debounce QR generation to prevent duplicates
        let qrTimeout;
        
        const handleUrlChange = () => {
            const url = input.value;
            
            // Clear existing timeout
            if (qrTimeout) {
                clearTimeout(qrTimeout);
            }
            
            if (url && url.trim()) {
                const embedUrl = getEmbedUrl(url);
                console.log(`Video URL set: ${embedUrl}`);
                
                updateVideoThumbnail(inputId, url);
                updateVideoCover();
                
                // Debounced QR generation
                qrTimeout = setTimeout(() => {
                    generateVideoQR(url);
                }, 500); // Increased delay to prevent rapid calls
            } else {
                // Clear QR code when URL is empty - more aggressive cleanup
                const container = document.getElementById("videoQrContainer");
                if (container) {
                    // Clear all content and reset
                    container.innerHTML = '';
                    container.className = '';
                    container.dataset.currentUrl = '';
                    container.style.cursor = '';
                    container.title = '';
                    container.onclick = null;
                    
                    if (container._qrCode) {
                        try {
                            container._qrCode.clear();
                        } catch (e) {
                            console.log('Could not clear QR code:', e);
                        }
                        delete container._qrCode;
                    }
                    
                    // Force DOM cleanup
                    const newContainer = container.cloneNode(false);
                    newContainer.id = 'videoQrContainer';
                    container.parentNode.replaceChild(newContainer, container);
                }
                const qrMotivation = document.querySelector(".qr-motivation");
                if (qrMotivation) {
                    qrMotivation.classList.remove("visible");
                }
            }
        };
        
        // Use the same handler for both events to prevent duplicates
        input.addEventListener('change', handleUrlChange);
        input.addEventListener('input', handleUrlChange);
    });
}

function normalizeUrlForQR(url) {
    if (!url || url.trim() === '') return url;
    
    url = url.trim();
    
    if (url.startsWith('http://') || url.startsWith('https://')) {
        url = url.replace(/youtu\.be\/([a-zA-Z0-9_-]+)/, 'youtube.com/watch?v=$1');
        
        if (url.includes('youtube.com/embed/')) {
            const videoId = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
            if (videoId && videoId[1]) {
                url = `https://www.youtube.com/watch?v=${videoId[1]}`;
            }
        } else if (url.includes('youtube.com/watch')) {
            const match = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
            if (match && match[1]) {
                url = `https://www.youtube.com/watch?v=${match[1]}`;
            }
        }
        
        return url;
    } else {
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
        console.log('generateVideoQR: URL empty, skipping generation');
        return;
    }
    
    const container = document.getElementById("videoQrContainer");
    if (!container) {
        console.warn('generateVideoQR: container not found');
        return;
    }

    const normalizedUrl = normalizeUrlForQR(url);
    
    // Check if QR code already exists for this exact URL
    if (container.dataset.currentUrl === normalizedUrl) {
        console.log('generateVideoQR: QR code already exists for this URL, skipping');
        return;
    }

    console.log('generateVideoQR: original URL:', url);
    console.log('generateVideoQR: normalized URL for QR:', normalizedUrl);

    if (typeof QRCode !== 'undefined') {
        try {
            // Clear container completely
            container.innerHTML = '';
            
            // Remove any existing QR code instance
            if (container._qrCode) {
                try {
                    container._qrCode.clear();
                } catch (e) {
                    console.log('Could not clear existing QR code:', e);
                }
                delete container._qrCode;
            }
            
            console.log('generateVideoQR: Container cleaned, creating new QR code...');
            
            // Create QR code directly in container - simplified approach
            const qrCode = new QRCode(container, {
                text: normalizedUrl,
                width: 130,
                height: 130,
                correctLevel: QRCode.CorrectLevel.H,
                colorDark: '#000000',
                colorLight: '#FFFFFF'
            });
            
            // Store reference and URL
            container._qrCode = qrCode;
            container.dataset.currentUrl = normalizedUrl;
            
            // Add click functionality after a short delay
            setTimeout(() => {
                container.style.cursor = 'pointer';
                container.title = 'Click to open video';
                container.onclick = function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(normalizedUrl, '_blank');
                };
                
                // Add click to QR elements
                const qrElements = container.querySelectorAll('canvas, img, table');
                qrElements.forEach(el => {
                    el.style.cursor = 'pointer';
                    el.onclick = function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(normalizedUrl, '_blank');
                    };
                });
                
                console.log('generateVideoQR: QR code successfully generated');
                
                // Show motivation text
                const qrMotivation = document.querySelector(".qr-motivation");
                if (qrMotivation) {
                    qrMotivation.classList.add("visible");
                }
                
                // Check for duplicates and remove if any
                const allQrElements = container.querySelectorAll('canvas, img, table');
                if (allQrElements.length > 1) {
                    console.warn(`Found ${allQrElements.length} QR elements, removing duplicates`);
                    for (let i = 1; i < allQrElements.length; i++) {
                        allQrElements[i].remove();
                    }
                }
                
                console.log(`generateVideoQR: Final check - container has ${container.children.length} children`);
                
            }, 100);
            
        } catch (error) {
            console.error('generateVideoQR: error generating QR:', error);
            console.error('Stack:', error.stack);
        }
    } else {
        console.warn('QRCode library not loaded. Check library connection');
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
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
        if (videoId) {
            return `https://www.youtube.com/embed/${videoId[1]}`;
        }
    }
    if (url.includes('vimeo.com')) {
        const videoId = url.match(/vimeo\.com\/(\d+)/);
        if (videoId) {
            return `https://player.vimeo.com/video/${videoId[1]}`;
        }
    }
    return url;
}

function updateVideoCover() {
    // Implementation for video cover update
}

// ===== Radar Chart =====
function initRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    const data = {
        labels: ['Attack', 'Defense', 'Passing', 'Technique', 'Physical', 'Speed'],
        datasets: [{
            label: 'Player Skills',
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
        
        ageInput.value = `${age} years`;
    });
}

// ===== Auto-resize Textarea =====
function initAutoResizeTextarea() {
    const leadershipInput = document.getElementById('leadership');
    
    function autoResize(textarea) {
        textarea.style.setProperty('white-space', 'pre-wrap', 'important');
        textarea.style.setProperty('word-wrap', 'break-word', 'important');
        textarea.style.setProperty('word-break', 'break-word', 'important');
        textarea.style.setProperty('overflow-wrap', 'break-word', 'important');
        textarea.style.setProperty('overflow-x', 'hidden', 'important');
        textarea.style.setProperty('width', '100%', 'important');
        textarea.style.setProperty('box-sizing', 'border-box', 'important');
        
        if (textarea.hasAttribute('rows')) {
            textarea.removeAttribute('rows');
        }
        
        textarea.style.setProperty('height', 'auto', 'important');
        
        const scrollHeight = textarea.scrollHeight;
        if (scrollHeight > 0) {
            textarea.style.setProperty('height', scrollHeight + 'px', 'important');
        } else {
            textarea.style.setProperty('min-height', '120px', 'important');
        }
    }
    
    if (leadershipInput) {
        if (leadershipInput.hasAttribute('rows')) {
            leadershipInput.removeAttribute('rows');
        }
        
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
        
        leadershipInput.addEventListener('input', () => {
            if (leadershipInput.hasAttribute('rows')) {
                leadershipInput.removeAttribute('rows');
            }
            autoResize(leadershipInput);
        });
        
        setTimeout(() => {
            if (leadershipInput.hasAttribute('rows')) {
                leadershipInput.removeAttribute('rows');
            }
            leadershipInput.style.setProperty('white-space', 'pre-wrap', 'important');
            leadershipInput.style.setProperty('word-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('word-break', 'break-word', 'important');
            leadershipInput.style.setProperty('overflow-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('overflow-x', 'hidden', 'important');
            leadershipInput.style.setProperty('width', '100%', 'important');
            leadershipInput.style.setProperty('max-width', '100%', 'important');
            leadershipInput.style.setProperty('min-width', '0', 'important');
            
            if (leadershipInput.value) {
                autoResize(leadershipInput);
            }
        }, 100);
        
        window.addEventListener('resize', () => {
            if (leadershipInput.hasAttribute('rows')) {
                leadershipInput.removeAttribute('rows');
            }
            leadershipInput.style.setProperty('white-space', 'pre-wrap', 'important');
            leadershipInput.style.setProperty('word-wrap', 'break-word', 'important');
            leadershipInput.style.setProperty('word-break', 'break-word', 'important');
            if (leadershipInput.value) {
                autoResize(leadershipInput);
            }
        });
    }
}

// ===== Languages Management =====
function addLanguage(name = '', level = '') {
    const container = document.getElementById('languagesList');
    if (!container) return;
    
    const languageItem = document.createElement('div');
    languageItem.className = 'language-item';
    
    languageItem.innerHTML = `
        <input type="text" class="language-name" placeholder="Language" value="${name}">
        <select class="language-level">
            <option value="">Level</option>
            <option value="native" ${level === 'native' ? 'selected' : ''}>Native</option>
            <option value="c2" ${level === 'c2' ? 'selected' : ''}>C2 - Proficient</option>
            <option value="c1" ${level === 'c1' ? 'selected' : ''}>C1 - Advanced</option>
            <option value="b2" ${level === 'b2' ? 'selected' : ''}>B2 - Upper Intermediate</option>
            <option value="b1" ${level === 'b1' ? 'selected' : ''}>B1 - Intermediate</option>
            <option value="a2" ${level === 'a2' ? 'selected' : ''}>A2 - Elementary</option>
            <option value="a1" ${level === 'a1' ? 'selected' : ''}>A1 - Beginner</option>
        </select>
        <button class="remove-language-btn" onclick="removeLanguage(this)">×</button>
    `;
    
    container.appendChild(languageItem);
}

function removeLanguage(button) {
    const languageItem = button.closest('.language-item');
    if (languageItem) {
        languageItem.remove();
    }
}

// ===== Career History Management =====
function addCareerRow(data = null) {
    const tbody = document.getElementById('careerTableBody');
    if (!tbody) return;
    
    const row = document.createElement('tr');
    row.className = 'career-row';
    
    row.innerHTML = `
        <td><input type="text" class="table-input" placeholder="2023/24" value="${data?.season || ''}"></td>
        <td><input type="text" class="table-input" placeholder="Club (League)" value="${data?.club || ''}"></td>
        <td><input type="number" class="table-input small" placeholder="0" value="${data?.matches || ''}"></td>
        <td><input type="number" class="table-input small" placeholder="0" value="${data?.goals || ''}"></td>
        <td><input type="number" class="table-input small" placeholder="0" value="${data?.assists || ''}"></td>
        <td><input type="text" class="table-input" placeholder="Achievements" value="${data?.achievements || ''}"></td>
        <td><button class="remove-row-btn" onclick="removeCareerRow(this)">×</button></td>
    `;
    
    tbody.appendChild(row);
}

function removeCareerRow(button) {
    const row = button.closest('tr');
    if (row) {
        row.remove();
    }
}

// ===== Data Management =====
function collectAllData() {
    const data = {
        profile: {
            playerName: document.getElementById('playerName')?.value || '',
            playerPosition: document.getElementById('playerPosition')?.textContent || '',
            birthDate: document.getElementById('birthDate')?.value || '',
            citizenship: document.getElementById('citizenship')?.value || '',
            height: document.getElementById('height')?.value || '',
            weight: document.getElementById('weight')?.value || '',
            preferredFoot: document.getElementById('preferredFoot')?.value || '',
            footBalance: document.getElementById('footBalance')?.value || '',
            currentClub: document.getElementById('currentClub')?.value || '',
            league: document.getElementById('league')?.value || '',
            contractStatus: document.getElementById('contractStatus')?.value || '',
            contractEnd: document.getElementById('contractEnd')?.value || ''
        },
        stats2324: {
            matches: document.getElementById('matchesPlayed2324')?.value || '',
            minutes: document.getElementById('minutesPlayed2324')?.value || '',
            goals: document.getElementById('goals2324')?.value || '',
            assists: document.getElementById('assists2324')?.value || ''
        },
        stats2425: {
            matches: document.getElementById('matchesPlayed2425')?.value || '',
            minutes: document.getElementById('minutesPlayed2425')?.value || '',
            goals: document.getElementById('goals2425')?.value || '',
            assists: document.getElementById('assists2425')?.value || ''
        },
        skills: {
            attack: document.querySelector('[data-skill="attack"]')?.value || '70',
            defense: document.querySelector('[data-skill="defense"]')?.value || '40',
            passing: document.querySelector('[data-skill="passing"]')?.value || '80',
            technique: document.querySelector('[data-skill="technique"]')?.value || '85',
            physical: document.querySelector('[data-skill="physical"]')?.value || '65',
            speed: document.querySelector('[data-skill="speed"]')?.value || '75'
        },
        detailedStats: {
            keyPasses90: document.getElementById('keyPasses90')?.value || '',
            finalThirdAccuracy: document.getElementById('finalThirdAccuracy')?.value || '',
            bigChancesCreated: document.getElementById('bigChancesCreated')?.value || '',
            shotsOnTarget: document.getElementById('shotsOnTarget')?.value || '',
            dribbleSuccess: document.getElementById('dribbleSuccess')?.value || '',
            passAccuracy: document.getElementById('passAccuracy')?.value || '',
            ballLosses: document.getElementById('ballLosses')?.value || '',
            boxTouches: document.getElementById('boxTouches')?.value || ''
        },
        fitness: {
            topSpeed: document.getElementById('topSpeed')?.value || '',
            totalDistance: document.getElementById('totalDistance')?.value || '',
            jumpHeight: document.getElementById('jumpHeight')?.value || '',
            sprint30m: document.getElementById('sprint30m')?.value || '',
            illinoisTest: document.getElementById('illinoisTest')?.value || '',
            longJump: document.getElementById('longJump')?.value || '',
            pushUps: document.getElementById('pushUps')?.value || '',
            pullUps: document.getElementById('pullUps')?.value || ''
        },
        health: {
            injuryHistory: document.getElementById('injuryHistory')?.value || '',
            status: document.getElementById('healthStatus')?.value || ''
        },
        leadership: document.getElementById('leadership')?.value || '',
        languages: collectLanguages(),
        career: collectCareerHistory(),
        videos: {
            highlightsUrl: document.getElementById('highlightsUrl')?.value || ''
        },
        contacts: {
            playerPhone: document.getElementById('playerPhone')?.value || '',
            agentPhone: document.getElementById('agentPhone')?.value || '',
            playerEmail: document.getElementById('playerEmail')?.value || '',
            socialMedia: document.getElementById('socialMedia')?.value || ''
        }
    };
    
    return data;
}

function collectLanguages() {
    const languages = [];
    const languageItems = document.querySelectorAll('.language-item');
    
    languageItems.forEach(item => {
        const name = item.querySelector('.language-name')?.value || '';
        const level = item.querySelector('.language-level')?.value || '';
        
        if (name.trim()) {
            languages.push({ name, level });
        }
    });
    
    return languages;
}

function collectCareerHistory() {
    const career = [];
    const careerRows = document.querySelectorAll('.career-row');
    
    careerRows.forEach(row => {
        const inputs = row.querySelectorAll('.table-input');
        if (inputs.length >= 6) {
            const season = inputs[0].value || '';
            const club = inputs[1].value || '';
            const matches = inputs[2].value || '';
            const goals = inputs[3].value || '';
            const assists = inputs[4].value || '';
            const achievements = inputs[5].value || '';
            
            if (season.trim() || club.trim()) {
                career.push({ season, club, matches, goals, assists, achievements });
            }
        }
    });
    
    return career;
}

function saveData() {
    const data = collectAllData();
    localStorage.setItem('footballPortfolioEN', JSON.stringify(data));
    alert('Data saved successfully!');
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
                    populateFormWithData(data);
                    alert('Data loaded successfully!');
                } catch (error) {
                    alert('Error loading data: ' + error.message);
                }
            };
            reader.readAsText(file);
        }
    };
    
    input.click();
}

function loadSavedData() {
    const saved = localStorage.getItem('footballPortfolioEN');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            populateFormWithData(data);
            console.log('Saved data loaded successfully');
        } catch (error) {
            console.error('Error loading saved data:', error);
        }
    }
}

// ===== PDF and Export Functions =====
function createPdfPreviewModal() {
    // Create PDF preview modal if it doesn't exist
    if (document.getElementById('pdfPreviewModal')) return;
    
    const modal = document.createElement('div');
    modal.id = 'pdfPreviewModal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        justify-content: center;
        align-items: center;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 8px;
            padding: 20px;
            max-width: 90%;
            max-height: 90%;
            display: flex;
            flex-direction: column;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <h3 style="margin: 0; font-family: Montserrat, sans-serif;">PDF Preview</h3>
                <button onclick="closePdfPreview()" style="
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">&times;</button>
            </div>
            <iframe id="pdfPreviewFrame" style="
                width: 800px;
                height: 600px;
                border: 1px solid #ddd;
                border-radius: 4px;
            "></iframe>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePdfPreview();
        }
    });
}

function closePdfPreview() {
    const modal = document.getElementById('pdfPreviewModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

async function waitForImageLoad(img) {
    if (!img || !img.src || img.complete) return;
    
    return new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
        setTimeout(resolve, 1000); // Fallback timeout
    });
}

function prepareForPDF() {
    // Hide controls and prepare layout for PDF generation
    const controls = document.querySelector('.controls-panel');
    if (controls) controls.style.display = 'none';
    
    // Hide languages, leadership and contacts blocks from PDF
    const blocksToHide = [
        '.languages-block',
        '.leadership-block', 
        '.contacts-block'
    ];
    
    blocksToHide.forEach(selector => {
        const block = document.querySelector(selector);
        if (block) {
            block.style.display = 'none';
            block.style.visibility = 'hidden';
            block.style.height = '0';
            block.style.overflow = 'hidden';
        }
    });
    
    // Convert inputs to text for better PDF rendering
    convertInputsToText();
}

async function splitAttributesPageIfNeeded() {
    // Implementation for splitting attributes page if needed
    // This is a placeholder for complex page splitting logic
}

function applyPage42Styles(clonedDoc) {
    // Apply specific styles for page 4.2 if it exists
    // This is a placeholder for specific page styling
}

function restoreAttributesPage() {
    // Restore attributes page after PDF generation
    // This is a placeholder for page restoration logic
}

async function showPreview() {
    showNotification('Generating PDF preview...', 'info');
    
    createPdfPreviewModal();
    
    const playerPhoto = document.getElementById("playerPhoto");
    await waitForImageLoad(playerPhoto);

    prepareForPDF();
    document.body.classList.add("pdf-mode");
    
    await new Promise(resolve => setTimeout(resolve, 100));
    await splitAttributesPageIfNeeded();

    const pages = document.querySelectorAll(".page");
    const canvases = [];

    for (const p of pages) {
        await new Promise(resolve => setTimeout(resolve, 100));

        const canvas = await html2canvas(p, {
            scale: 2,
            useCORS: true,
            allowTaint: false,
            onclone: (clonedDoc) => {
                applyPage42Styles(clonedDoc);
            }
        });

        canvases.push(canvas);
    }

    document.body.classList.remove("pdf-mode");
    restoreAttributesPage();

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4" });

    const highlightsUrlInput = document.getElementById('highlightsUrl');
    const videoUrl = highlightsUrlInput && highlightsUrlInput.value 
        ? normalizeUrlForQR(highlightsUrlInput.value) 
        : null;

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

    if (videoUrl && page3Index >= 0) {
        const page3 = document.getElementById('page3');
        if (page3) {
            if (page3Index > 0) {
                pdf.setPage(page3Index + 1);
            }
            
            const qrContainer = page3.querySelector('#videoQrContainer');
            if (qrContainer) {
                await new Promise(r => setTimeout(r, 50));
                
                const rect = qrContainer.getBoundingClientRect();
                const pageRect = page3.getBoundingClientRect();

                const pageWidthPx  = page3.offsetWidth  || pageRect.width;
                const pageHeightPx = page3.offsetHeight || pageRect.height;

                const mmPerPxX = 210 / pageWidthPx;
                const mmPerPxY = 297 / pageHeightPx;

                const x = (rect.left - pageRect.left) * mmPerPxX;
                const y = (rect.top  - pageRect.top)  * mmPerPxY;
                const w = rect.width  * mmPerPxX;
                const h = rect.height * mmPerPxY;

                try {
                    if (typeof pdf.link === 'function') {
                        pdf.link(x, y, w, h, { url: videoUrl });
                        console.log('Clickable link added over QR code');
                    }
                } catch (e) {
                    console.error('Error adding link:', e);
                }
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
    
    // Restore controls
    const controls = document.querySelector('.controls-panel');
    if (controls) controls.style.display = '';
    restoreInputs();
    
    showNotification('Preview ready', 'success');
}

async function exportToPDF() {
    showNotification('Generating PDF...', 'info');
    
    const playerPhoto = document.getElementById("playerPhoto");
    await waitForImageLoad(playerPhoto);

    prepareForPDF();
    document.body.classList.add("pdf-mode");
    
    await new Promise(r => setTimeout(r, 100));
    await splitAttributesPageIfNeeded();

    const pages = document.querySelectorAll(".page");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4" });

    const highlightsUrlInput = document.getElementById('highlightsUrl');
    const videoUrl = highlightsUrlInput && highlightsUrlInput.value
        ? normalizeUrlForQR(highlightsUrlInput.value)
        : null;

    for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        showNotification(`Generating page ${i + 1} of ${pages.length}...`, 'info');
        await new Promise(r => setTimeout(r, 80));

        const canvas = await html2canvas(p, {
            scale: 2.3,
            useCORS: true,
            allowTaint: false,
            onclone: (clonedDoc) => {
                applyPage42Styles(clonedDoc);
            }
        });

        const img = canvas.toDataURL("image/jpeg", 0.88);

        if (i > 0) pdf.addPage();
        pdf.addImage(img, "JPEG", 0, 0, 210, 297);

        if (videoUrl && p.id === 'page3') {
            const qrContainer = p.querySelector('#videoQrContainer');
            if (qrContainer) {
                await new Promise(r => setTimeout(r, 50));
                
                const rect = qrContainer.getBoundingClientRect();
                const pageRect = p.getBoundingClientRect();

                const pageWidthPx  = p.offsetWidth  || pageRect.width;
                const pageHeightPx = p.offsetHeight || pageRect.height;

                const mmPerPxX = 210 / pageWidthPx;
                const mmPerPxY = 297 / pageHeightPx;

                const x = (rect.left - pageRect.left) * mmPerPxX;
                const y = (rect.top  - pageRect.top)  * mmPerPxY;
                const w = rect.width  * mmPerPxX;
                const h = rect.height * mmPerPxY;

                try {
                    if (typeof pdf.link === 'function') {
                        pdf.link(x, y, w, h, { url: videoUrl });
                        console.log('Clickable link added over QR code');
                    }
                } catch (e) {
                    console.error('Error adding link:', e);
                }
            }
        }
    }

    document.body.classList.remove("pdf-mode");
    restoreAttributesPage();

    pdf.save(generateFileName());
    
    // Restore controls
    const controls = document.querySelector('.controls-panel');
    if (controls) controls.style.display = '';
    restoreInputs();
    
    showNotification('PDF successfully created!', 'success');
}

function generateFileName() {
    const name = document.getElementById('playerName').value || 'Football-Portfolio';
    const cleanName = name.replace(/[^a-zA-Z0-9]/g, '_');
    const date = new Date().toISOString().slice(0, 10);
    return `${cleanName}_${date}.pdf`;
}

async function exportPagesAsPNG() {
    showNotification('Generating page images...', 'info');
    
    const controls = document.querySelector('.controls-panel');
    const originalControlsDisplay = controls ? controls.style.display : '';
    if (controls) controls.style.display = 'none';
    
    restoreInputs();
    convertInputsToText();
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const pages = document.querySelectorAll(".page");
    
    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        showNotification(`Generating page ${i + 1} of ${pages.length}...`, 'info');

        const canvas = await html2canvas(page, {
            scale: 3,
            useCORS: true,
            allowTaint: true,
            onclone: (clonedDoc) => {
                applyPage42Styles(clonedDoc);
            }
        });

        const img = canvas.toDataURL("image/png");

        const a = document.createElement("a");
        a.href = img;
        a.download = `portfolio_page_${i + 1}.png`;
        a.click();
    }
    
    showNotification(`All ${pages.length} pages saved as PNG!`, 'success');
    
    if (controls) controls.style.display = originalControlsDisplay;
    restoreInputs();
}

function convertInputsToText() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"], input[type="tel"], input[type="email"], input[type="date"]');
    
    inputs.forEach(input => {
        if (!input || !input.parentNode) return;
        if (input.dataset.pdfConverted === 'true') return;
        if (input.type === 'file' || input.type === 'button') return;
        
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
        
        input.dataset.pdfConverted = 'true';
        input.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        input.parentNode.insertBefore(wrapper, input);
    });
    
    // Handle selects
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        if (!select || !select.parentNode) return;
        if (select.dataset.pdfConverted === 'true') return;
        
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
        
        select.dataset.pdfConverted = 'true';
        select.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        select.parentNode.insertBefore(wrapper, select);
    });
    
    // Handle textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        if (!textarea || !textarea.parentNode) return;
        if (textarea.dataset.pdfConverted === 'true') return;
        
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
        
        textarea.dataset.pdfConverted = 'true';
        textarea.style.cssText = 'position: absolute; left: -9999px; opacity: 0; pointer-events: none; width: 1px; height: 1px;';
        textarea.parentNode.insertBefore(wrapper, textarea);
    });
    
    // Handle table inputs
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
    
    // Hide buttons and controls
    document.querySelectorAll('.photo-btn, .upload-btn, .add-row-btn, .add-language-btn, .remove-row-btn, .remove-language-btn, .skill-slider, .skill-value').forEach(el => {
        if (el) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            el.style.position = 'absolute';
        }
    });
    
    // Hide radar controls
    const radarControls = document.querySelector('.radar-controls');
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
    
    void document.body.offsetHeight;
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
            delete el.dataset.pdfConverted;
            el.style.cssText = '';
        }
    });
    
    // Restore hidden blocks (languages, leadership, contacts)
    const blocksToRestore = [
        '.languages-block',
        '.leadership-block', 
        '.contacts-block'
    ];
    
    blocksToRestore.forEach(selector => {
        const block = document.querySelector(selector);
        if (block) {
            block.style.display = '';
            block.style.visibility = '';
            block.style.height = '';
            block.style.overflow = '';
        }
    });
    
    // Show buttons and controls
    document.querySelectorAll('.photo-btn, .upload-btn, .add-row-btn, .add-language-btn, .remove-row-btn, .remove-language-btn, .skill-slider, .skill-value').forEach(el => {
        if (el) {
            el.style.opacity = '';
            el.style.pointerEvents = '';
            el.style.position = '';
        }
    });
    
    // Show radar controls
    const radarControls = document.querySelector('.radar-controls');
    if (radarControls) {
        radarControls.style.opacity = '';
        radarControls.style.pointerEvents = '';
    }
    
    // Restore page styles
    document.querySelectorAll('.page').forEach(page => {
        page.style.height = '';
        page.style.minHeight = '';
    });
}

function showNotification(message, type = 'success') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<span>${message}</span>`;
    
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
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Auto-save functionality =====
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
    localStorage.setItem('footballPortfolioEN', JSON.stringify(data));
}, 2000);

// Attach auto-save to all inputs
document.addEventListener('input', autoSave);
document.addEventListener('change', autoSave);

// Make functions available globally
window.addLanguage = addLanguage;
window.removeLanguage = removeLanguage;
window.addCareerRow = addCareerRow;
window.removeCareerRow = removeCareerRow;
window.saveData = saveData;
window.loadData = loadData;
window.showPreview = showPreview;
window.exportToPDF = exportToPDF;
window.exportPagesAsPNG = exportPagesAsPNG;
window.closePdfPreview = closePdfPreview;