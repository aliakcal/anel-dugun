// --- FALLING PETALS ANIMATION ---
const canvas = document.getElementById('petals-canvas');
const ctx = canvas.getContext('2d');

let petalsArray = [];
const maxPetals = 45;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Petal {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height - 20;
        this.size = Math.random() * 8 + 6;
        this.speedX = Math.random() * 1.5 - 0.5;
        this.speedY = Math.random() * 1.5 + 1;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 1.5 - 0.75;
        this.opacity = Math.random() * 0.4 + 0.4;
        
        // Colors: soft pastel pinks, coral, and white hues
        const colors = [
            'rgba(229, 169, 169, opacity)',
            'rgba(244, 219, 219, opacity)',
            'rgba(212, 175, 55, opacity)', // Gold touch
            'rgba(251, 243, 243, opacity)'
        ];
        this.colorTemplate = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        
        // Replace opacity placeholder in color string
        ctx.fillStyle = this.colorTemplate.replace('opacity', this.opacity);
        
        // Draw an organic petal leaf shape
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.5;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height + 20) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
            this.speedY = Math.random() * 1.5 + 1;
            this.speedX = Math.random() * 1.5 - 0.5;
        }
    }
}

function initPetals() {
    petalsArray = [];
    for (let i = 0; i < maxPetals; i++) {
        petalsArray.push(new Petal());
    }
}

function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petalsArray.forEach(petal => {
        petal.update();
        petal.draw();
    });
    requestAnimationFrame(animatePetals);
}

// Start Petal simulation
initPetals();
animatePetals();


// --- WELCOME SCREEN & MUSIC ---
const enterBtn = document.getElementById('enter-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle-btn');
let isMusicPlaying = false;

// Attempt to play music when davetiye is opened
enterBtn.addEventListener('click', () => {
    // Hide Welcome screen with transition
    welcomeScreen.classList.add('fade-out');
    mainContent.classList.remove('hidden');
    
    // Play music
    playMusic();
    
    // Initialise Scroll Reveal after entry
    initScrollReveal();
});

function playMusic() {
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicToggleBtn.classList.add('playing');
    }).catch(err => {
        console.log("Auto-play blocked or audio source error:", err);
    });
}

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        musicToggleBtn.classList.remove('playing');
    } else {
        bgMusic.play();
        isMusicPlaying = true;
        musicToggleBtn.classList.add('playing');
    }
}

musicToggleBtn.addEventListener('click', toggleMusic);


// --- COUNTDOWN TIMER ---
const countdownContainer = document.querySelector('.countdown-container');
const targetDate = new Date(countdownContainer.dataset.date).getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
        document.getElementById('days').innerText = "00";
        document.getElementById('hours').innerText = "00";
        document.getElementById('minutes').innerText = "00";
        document.getElementById('seconds').innerText = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();


// --- SCROLL REVEAL ANIMATIONS ---
function initScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    reveals.forEach(element => {
        observer.observe(element);
    });
}


// --- RSVP FORM HANDLING ---
const rsvpForm = document.getElementById('rsvp-form');
const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
const guestsCountGroup = document.getElementById('guests-count-group');
const rsvpModal = document.getElementById('rsvp-modal');
const closeModalBtn = document.querySelector('.close-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');

// Toggle guests count dropdown based on RSVP status
attendanceRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'yes') {
            guestsCountGroup.style.display = 'flex';
        } else {
            guestsCountGroup.style.display = 'none';
        }
    });
});

rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('guest-name').value;
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    const count = attendance === 'yes' ? document.getElementById('guests-count').value : 0;
    const note = document.getElementById('guest-note').value;
    
    // Simulate submission (e.g. sending to sheet/db)
    console.log("RSVP Submitted:", { name, attendance, count, note });

    // Show custom modal
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');

    if (attendance === 'yes') {
        modalTitle.innerText = "Harika!";
        modalMessage.innerText = `Sevgili ${name}, düğünümüzde sizinle birlikte olacağımız için çok mutluyuz.`;
    } else {
        modalTitle.innerText = "Sağlık Olsun";
        modalMessage.innerText = `Sevgili ${name}, gelemediğiniz için üzgünüz ama güzel dilekleriniz için teşekkür ederiz.`;
    }

    rsvpModal.classList.add('show');
});

// Close modal handlers
function closeModal() {
    rsvpModal.classList.remove('show');
    rsvpForm.reset();
    guestsCountGroup.style.display = 'flex';
}

closeModalBtn.addEventListener('click', closeModal);
modalCloseBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === rsvpModal) {
        closeModal();
    }
});


// --- PARALLAX EFFECT FOR CORNERS ---
window.addEventListener('mousemove', (e) => {
    const corners = document.querySelectorAll('.floral-corner');
    const moveX = (e.clientX - window.innerWidth / 2) * 0.015;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.015;
    
    corners.forEach(corner => {
        // preserve rotational offsets
        let rotation = '0deg';
        if (corner.classList.contains('top-right')) rotation = '90deg';
        else if (corner.classList.contains('bottom-left')) rotation = '270deg';
        else if (corner.classList.contains('bottom-right')) rotation = '180deg';
        
        corner.style.transform = `rotate(${rotation}) translate(${moveX}px, ${moveY}px)`;
    });
});
