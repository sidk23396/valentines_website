import './style.css';
import confetti from 'canvas-confetti';

const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const mainTitle = document.querySelector('.main-title');
const subText = document.querySelector('.sub-text');
const gifContainer = document.querySelector('.gif-wrapper');
const heartIcon = document.querySelector('.heart-icon');

// Config
let yesFontSize = 1.2; // Initial font size in rem

// Yes Button Click
yesBtn.addEventListener('click', () => {
    // Celebration Confetti
    triggerConfetti();

    // UI Update
    mainTitle.innerHTML = "YAY! I love you! ❤️";
    subText.innerHTML = "Best decision ever! See you on the 14th! 🥂";

    // Change GIF to happy one
    // Using a happy cat/bear gif
    const happyGif = '/bear-kiss.gif';
    gifContainer.innerHTML = `<img src="${happyGif}" alt="Happy Celebration" class="cute-gif">`;

    // Remove buttons
    document.querySelector('.btn-group').style.display = 'none';

    // Intensify heart beat
    heartIcon.style.animation = "beat 0.5s infinite";
});

// No Button Interaction (Run away & Grow Yes)
const moveNoButton = () => {
    const container = document.querySelector('.glass-card');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate new position within the card/container boundaries to keep it visible but annoying
    // Or actually, let's keep it simple and just allow it to go a bit crazy but mostly within screen if possible,
    // but to prevent stickiness let's just use absolute positioning relative to nearest relative parent.
    // Actually, random translation is easier.

    const x = Math.random() * (window.innerWidth - btnRect.width) - (window.innerWidth / 2);
    const y = Math.random() * (window.innerHeight - btnRect.height) - (window.innerHeight / 2);

    // Apply transform
    // Note: This relies on the button being relatively positioned initially or using fixed positioning overrides.
    // To make it run 'away' effectively, we can just set it to position absolute on first hover.

    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.random() * 90 + '%'; // 0-90%
    noBtn.style.top = Math.random() * 90 + '%';  // 0-90%

    // Grow Yes Button
    yesFontSize += 0.5;
    yesBtn.style.fontSize = `${yesFontSize}rem`;
    yesBtn.style.padding = `${12 + (yesFontSize * 5)}px ${30 + (yesFontSize * 10)}px`;
};

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton); // For mobile taps

// Confetti Effect function
function triggerConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
