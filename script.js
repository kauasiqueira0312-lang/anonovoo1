// --- CONTAGEM REGRESSIVA PARA 2027 ---
const nextYear = new Date().getFullYear() + 1;
const newYearTime = new Date(`January 01 ${nextYear} 00:00:00`);

document.getElementById('year-title').innerText = nextYear;

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const messageEl = document.getElementById('message');

let isNewYear = false;

function updateCountdown() {
    const currentTime = new Date();
    const diff = newYearTime - currentTime;

    if (diff <= 0) {
        isNewYear = true;
        document.getElementById('countdown').style.display = 'none';
        document.getElementById('subtitle-top').innerText = 'BEM-VINDO A';
        messageEl.innerText = `✨ Feliz Ano Novo! Que ${nextYear} seja repleto de grandes conquistas! ✨`;
        return;
    }

    const d = Math.floor(diff / 1000 / 60 / 60 / 24);
    const h = Math.floor(diff / 1000 / 60 / 60) % 24;
    const m = Math.floor(diff / 1000 / 60) % 60;
    const s = Math.floor(diff / 1000) % 60;

    daysEl.innerText = d < 10 ? '0' + d : d;
    hoursEl.innerText = h < 10 ? '0' + h : h;
    minutesEl.innerText = m < 10 ? '0' + m : m;
    secondsEl.innerText = s < 10 ? '0' + s : s;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// --- FOGOS DE ARTIFÍCIO ---
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor(x, y, color, speedMultiplier = 1) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 5 + 1) * speedMultiplier;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.012 + 0.01;
        this.size = Math.random() * 2.5 + 1.5;
    }

    update() {
        this.vx *= 0.97;
        this.vy *= 0.97;
        this.vy += 0.04;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
}

let particles = [];
const defaultColors = ['#fff6d6', '#f5d384', '#e6b85c', '#ffffff', '#ffdf9e', '#ffaa00'];
const goldenShowerColors = ['#ffd700', '#ffea75', '#f5d384', '#fff8d6', '#e6b85c'];

function createFirework(x, y, palette = defaultColors, particleCount = 65, speedMultiplier = 1) {
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y, color, speedMultiplier));
    }
}

function launchFireworkShow(count = 6) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            createFirework(
                Math.random() * (canvas.width * 0.8) + (canvas.width * 0.1),
                Math.random() * (canvas.height * 0.45)
            );
        }, i * 250);
    }
}

function launchGoldenShower() {
    for (let i = 0; i < 14; i++) {
        setTimeout(() => {
            createFirework(
                Math.random() * (canvas.width * 0.9) + (canvas.width * 0.05),
                Math.random() * (canvas.height * 0.5),
                goldenShowerColors,
                95,
                1.25
            );
        }, i * 160);
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const chance = isNewYear ? 0.12 : 0.025;
    if (Math.random() < chance) {
        createFirework(
            Math.random() * canvas.width,
            Math.random() * (canvas.height * 0.5)
        );
    }

    particles.forEach((particle, index) => {
        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        } else {
            particle.update();
            particle.draw();
        }
    });

    requestAnimationFrame(animate);
}

// --- FRASES PARA 2027 ---
const frases2027 = [
    "Que 2027 seja o ano em que seus maiores projetos saiam do papel e brilhem!",
    "365 novas oportunidades para inovar, aprender e conquistar grandes resultados.",
    "Que a energia da virada traga saúde, prosperidade e ideias extraordinárias em 2027!",
    "Um novo capítulo começa agora: que cada meta se transforme em vitória.",
    "Que 2027 multiplique os motivos para celebrar e brilhar ainda mais!",
    "Novos desafios, novas conexões e um horizonte cheio de conquistas em 2027."
];

let lastQuoteIndex = -1;
const modalQuoteEl = document.getElementById('modal-quote');

function sortearFrase2027() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * frases2027.length);
    } while (randomIndex === lastQuoteIndex && frases2027.length > 1);

    lastQuoteIndex = randomIndex;
    modalQuoteEl.style.opacity = '0';

    setTimeout(() => {
        modalQuoteEl.innerText = `✨ "${frases2027[randomIndex]}" ✨`;
        modalQuoteEl.style.opacity = '1';
    }, 180);
}

// --- CONTROLE DA JANELA DE CELEBRAÇÃO ---
const mainScreen = document.getElementById('main-screen');
const celebrationModal = document.getElementById('celebration-modal');
const celebrateBtn = document.getElementById('celebrate-btn');
const closeModalBtn = document.getElementById('close-modal');
const backBtn = document.getElementById('back-btn');
const comboBtn = document.getElementById('combo-btn');
const copyBtn = document.getElementById('copy-btn');
const ceuFormBtn = document.getElementById('ceu-form-btn');

// Ficheiro dentro da pasta projetoanonovo
const ceuDestinoUrl = 'ceu-branding-logo-brief (1)_2.html';

celebrateBtn.addEventListener('click', () => {
    mainScreen.classList.add('hidden');
    celebrationModal.classList.remove('hidden');
    launchFireworkShow(8);
});

function closeCelebrationTab() {
    celebrationModal.classList.add('hidden');
    mainScreen.classList.remove('hidden');
}

closeModalBtn.addEventListener('click', closeCelebrationTab);
backBtn.addEventListener('click', closeCelebrationTab);

comboBtn.addEventListener('click', () => {
    sortearFrase2027();
    launchGoldenShower();
});

// --- FUNÇÃO COPIAR FRASE ---
copyBtn.addEventListener('click', () => {
    const fraseAtual = modalQuoteEl.innerText.trim();
    const desejoAtual = wishDisplay.innerText.trim();
    const textoParaCopiar = desejoAtual ? `${fraseAtual}\n${desejoAtual}` : fraseAtual;

    navigator.clipboard.writeText(textoParaCopiar).then(() => {
        const textoOriginal = copyBtn.innerText;
        copyBtn.innerText = 'Copiado! ✅';
        setTimeout(() => {
            copyBtn.innerText = textoOriginal;
        }, 2000);
    }).catch(() => {
        const areaTemp = document.createElement('textarea');
        areaTemp.value = textoParaCopiar;
        document.body.appendChild(areaTemp);
        areaTemp.select();
        document.execCommand('copy');
        document.body.removeChild(areaTemp);

        const textoOriginal = copyBtn.innerText;
        copyBtn.innerText = 'Copiado! ✅';
        setTimeout(() => {
            copyBtn.innerText = textoOriginal;
        }, 2000);
    });
});

// --- ABRIR NA HORA AO CLICAR EM "CEU & TECH 2027 ⚡" ---
ceuFormBtn.addEventListener('click', () => {
    window.location.href = ceuDestinoUrl;
});

const wishInput = document.getElementById('wish-input');
const addWishBtn = document.getElementById('add-wish-btn');
const wishDisplay = document.getElementById('wish-display');

addWishBtn.addEventListener('click', () => {
    const wish = wishInput.value.trim();
    if (wish !== '') {
        wishDisplay.innerText = `✨ O teu desejo para 2027: "${wish}" ✨`;
        wishInput.value = '';
        launchFireworkShow(4);
    }
});

wishInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addWishBtn.click();
    }
});

animate();