// Kategori Filtreleme ve Otomatik Sayaç Güncelleme
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

function updateFilterCounts() {
    const allCount = projectCards.length;
    const htmlCount = document.querySelectorAll('.project-card[data-category="html-css"]').length;
    const bootstrapCount = document.querySelectorAll('.project-card[data-category="bootstrap"]').length;

    const elAll = document.getElementById('count-all');
    const elHtml = document.getElementById('count-html');
    const elBootstrap = document.getElementById('count-bootstrap');

    if (elAll) elAll.textContent = allCount;
    if (elHtml) elHtml.textContent = htmlCount;
    if (elBootstrap) elBootstrap.textContent = bootstrapCount;
}

updateFilterCounts();

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue || category === 'all') {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Kart Üzerinde Mouse Takip Eden Spotlight Işığı
projectCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Hakkında Bölümüne İnince Şarkı Çalar Kontrolü
const aboutSection = document.getElementById('hakkinda');
const aboutAudio = document.getElementById('about-audio');
const musicToggleBtn = document.getElementById('music-toggle-btn');
const musicPlayIcon = document.getElementById('music-play-icon');
const musicStatus = document.getElementById('music-status');
const musicCover = document.getElementById('music-cover');

let hasAutoTriggered = false;

function syncMusicUI(isPlaying) {
    if (isPlaying) {
        musicPlayIcon.className = 'ri-pause-fill';
        musicStatus.textContent = 'Şimdi çalıyor';
        musicCover.classList.add('is-playing');
    } else {
        musicPlayIcon.className = 'ri-play-fill';
        musicStatus.textContent = 'Duraklatıldı';
        musicCover.classList.remove('is-playing');
    }
}

async function playAboutTrack() {
    if (!aboutAudio) return;
    try {
        await aboutAudio.play();
        syncMusicUI(true);
    } catch (err) {
        musicStatus.textContent = 'Çalmak için oynat butonuna bas';
        syncMusicUI(false);
    }
}

function pauseAboutTrack() {
    if (!aboutAudio) return;
    aboutAudio.pause();
    syncMusicUI(false);
}

if (musicToggleBtn && aboutAudio) {
    musicToggleBtn.addEventListener('click', () => {
        if (aboutAudio.paused) {
            playAboutTrack();
        } else {
            pauseAboutTrack();
        }
    });

    aboutAudio.addEventListener('ended', () => {
        syncMusicUI(false);
        musicStatus.textContent = 'Tekrar dinlemek için oynat';
    });
}

if (aboutSection && aboutAudio && 'IntersectionObserver' in window) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAutoTriggered) {
                hasAutoTriggered = true;
                playAboutTrack();
            }
        });
    }, { threshold: 0.35 });

    aboutObserver.observe(aboutSection);
}

// İletişim Formu Geri Bildirimi
const contactForm = document.getElementById('contact-form');
const contactFeedback = document.getElementById('contact-feedback');

if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactFeedback.textContent = 'Mesajın hazırlandı. Doğrudan iletişim için erenwicas@info.com adresini de kullanabilirsin.';
        contactForm.reset();
    });
}

// Hızlı Önizleme (Modal) Sistemi
const modal = document.getElementById('preview-modal');
const closeModalBtn = document.getElementById('close-modal');

const modalTitle = document.getElementById('modal-title');
const modalWeek = document.getElementById('modal-week');
const modalDesc = document.getElementById('modal-desc');
const modalIframe = document.getElementById('modal-iframe');
const modalExtLink = document.getElementById('modal-ext-link');

document.addEventListener('click', (e) => {
    const btn = e.target.closest('.preview-btn');
    if (!btn || !modal) return;

    const card = btn.closest('.project-card');
    const cardLink = card ? card.querySelector('.project-link')?.getAttribute('href') : '';
    const link = btn.getAttribute('data-link') || cardLink || '#';

    modalTitle.textContent = btn.getAttribute('data-title') || 'Proje Önizleme';
    modalWeek.textContent = btn.getAttribute('data-week') || '';
    modalDesc.textContent = btn.getAttribute('data-desc') || '';
    modalIframe.src = link;
    modalExtLink.href = link;
    modal.classList.add('active');
});

function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    if (modalIframe) modalIframe.src = '';
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Arka Plan Kod Simgeleri Yağmuru
const canvas = document.getElementById('code-rain');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const symbols = ['</>', '{}', '=>', '&&', '||', '===', '!=', '[]', '()', ';', '#', '<div>', 'const', 'let', '/* */', '++', '::', '01'];
const colors = [
    'rgba(99, 102, 241, 0.22)',
    'rgba(168, 85, 247, 0.20)',
    'rgba(56, 189, 248, 0.16)',
    'rgba(244, 244, 245, 0.12)'
];

const particles = [];
const particleCount = Math.floor(width / 28);

class CodeParticle {
    constructor(initial = false) {
        this.reset(initial);
    }

    reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -30;
        this.text = symbols[Math.floor(Math.random() * symbols.length)];
        this.size = Math.floor(Math.random() * 6) + 12;
        this.speed = Math.random() * 0.7 + 0.35;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.drift = (Math.random() - 0.5) * 0.25;
    }

    update() {
        this.y += this.speed;
        this.x += this.drift;

        if (this.y > height + 30) {
            this.reset();
        }
    }

    draw() {
        ctx.font = `600 ${this.size}px "Fira Code", monospace`;
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new CodeParticle(true));
}

function animateRain() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateRain);
}

animateRain();