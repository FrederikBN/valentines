const envelope = document.getElementById('envelope');
const heartSeal = document.getElementById('heartSeal');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const title = document.querySelector('.title');
const mainImage = document.getElementById('mainImage');
const passwordScreen = document.getElementById('password-screen');
const mainContent = document.getElementById('main-content');
const celebrationScreen = document.getElementById('celebration-screen');
const inputs = document.querySelectorAll('.pass-input');

// Password Logic
const PASSWORD = "selma";

inputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        const val = e.target.value;

        // Auto advance
        if (val.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }

        checkPassword();
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
            inputs[index - 1].focus();
        }
    });
});

function checkPassword() {
    const entered = Array.from(inputs).map(i => i.value).join('').toLowerCase();
    if (entered === PASSWORD) {
        unlockCard();
    }
}

function unlockCard() {
    passwordScreen.style.opacity = '0';
    setTimeout(() => {
        passwordScreen.style.display = 'none';
        mainContent.style.display = 'block';
        // Add fade in animation class if desired
        mainContent.style.animation = 'fadeIn 1s forwards';
    }, 500);
}

// Envelope Interaction
let isOpen = false;
function openEnvelope() {
    if (isOpen) return;
    isOpen = true;
    envelope.classList.add('open');
    heartSeal.style.display = 'none';
}

if (envelope) {
    envelope.addEventListener('click', openEnvelope);
    heartSeal.addEventListener('click', (e) => {
        e.stopPropagation();
        openEnvelope();
    });
}

// State for "No" button interactions
let noCount = 0;
const noTexts = [
    "Er du sikker?",
    "Helt sikker?",
    "Tænk igen!",
    "Sidste chance!",
    "Virkelig ikke?",
    "Du vil fortryde det!",
    "Tænk lige over det!",
    "Er du helt 100?",
    "Det er en fejl!",
    "Vær nu sød!",
    "Vær ikke kold!",
    "Har du ombestemt dig?",
    "Genovervej det lige?",
    "Er det dit endelige svar?",
    "Du knuser mit hjerte ;("
];

yesBtn.addEventListener('click', () => {
    // Confetti
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });

    // fjern no button
    noBtn.style.display = 'none';

    // Loop confetti
    let duration = 5 * 1000;
    let animationEnd = Date.now() + duration;
    let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    let interval = setInterval(function () {
        let timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        let particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 250);

    // Transition to Celebration Screen
    mainContent.style.display = 'none';
    celebrationScreen.style.display = 'flex';
    celebrationScreen.style.animation = 'popIn 0.8s forwards';

    // Remove all random GIFs
    document.querySelectorAll('.random-gif').forEach(el => el.remove());
});

noBtn.addEventListener('mouseover', handleNoClick);
noBtn.addEventListener('click', handleNoClick);

function handleNoClick() {
    noCount++;
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const newSize = currentSize * 1.2;

    // Cap usage to prevent breaking layout (max 60px)
    if (newSize < 200) {
        yesBtn.style.fontSize = `${newSize}px`;
    }

    const textIndex = Math.min(noCount, noTexts.length - 1);
    noBtn.innerText = noTexts[textIndex];
    moveNoButton();
    spawnRandomGif();
}

function spawnRandomGif() {
    const gifs = ['images/catstare.gif', 'images/cry-crying.gif', 'images/standing-kitty.gif'];
    const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

    const img = document.createElement('img');
    img.src = randomGif;
    img.className = 'random-gif';
    img.style.position = 'absolute';

    // Random position
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
    img.style.width = '100px'; // Placeholder size
    img.style.height = 'auto';
    img.style.zIndex = '999';
    img.style.pointerEvents = 'none'; // Don't block clicks

    document.body.appendChild(img);
}

function moveNoButton() {
    // If button is still inside the envelope structure, move it to body
    // so fixed positioning works relative to viewport (not affected by transforms)
    if (noBtn.parentNode !== document.body) {
        document.body.appendChild(noBtn);
    }

    const btnRect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - btnRect.width - 20;
    const maxY = window.innerHeight - btnRect.height - 20;

    // Ensure positive bounds
    const safeMaxX = Math.max(0, maxX);
    const safeMaxY = Math.max(0, maxY);

    const randomX = Math.random() * safeMaxX;
    const randomY = Math.random() * safeMaxY;

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000'; // Ensure it's on top
}
