const gameContainer = document.getElementById('game-container');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const finalScoreEl = document.getElementById('final-score');
const gameCanvas = document.getElementById('game-canvas');

let score = 0;
let timeLeft = 60;
let gameActive = false;
let spawnInterval;
let timerInterval;

const balloonColors = [
    'linear-gradient(135deg, #ff4757, #ff6b81)',
    'linear-gradient(135deg, #1e90ff, #70a1ff)',
    'linear-gradient(135deg, #2ed573, #7bed9f)',
    'linear-gradient(135deg, #ffa502, #eccc68)',
    'linear-gradient(135deg, #5352ed, #70a1ff)',
    'linear-gradient(135deg, #ff7f50, #ff6348)'
];

function initGame() {
    score = 0;
    timeLeft = 60;
    scoreEl.innerText = score;
    timeEl.innerText = timeLeft;
    gameCanvas.innerHTML = '';
}

function startGame() {
    initGame();
    gameActive = true;
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');

    spawnInterval = setInterval(createBalloon, 800);
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    timeLeft--;
    timeEl.innerText = timeLeft;
    if (timeLeft <= 0) {
        endGame();
    }
}

function endGame() {
    gameActive = false;
    clearInterval(spawnInterval);
    clearInterval(timerInterval);
    finalScoreEl.innerText = score;
    gameOverScreen.classList.remove('hidden');
}

function createBalloon() {
    if (!gameActive) return;

    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    
    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.background = color;

    const xPos = Math.random() * (window.innerWidth - 100) + 50;
    balloon.style.left = `${xPos}px`;
    balloon.style.bottom = `-100px`;

    const duration = Math.random() * 3 + 4; // 4-7 seconds
    balloon.style.animation = `floatUp ${duration}s linear forwards`;

    balloon.addEventListener('click', (e) => {
        popBalloon(balloon, e.clientX, e.clientY);
    });

    gameCanvas.appendChild(balloon);

    // Remove balloon after animation ends
    setTimeout(() => {
        if (balloon.parentNode) {
            balloon.parentNode.removeChild(balloon);
        }
    }, duration * 1000);
}

function popBalloon(balloon, x, y) {
    if (!gameActive) return;

    score += 10;
    scoreEl.innerText = score;

    createParticles(x, y, balloon.style.background);
    
    balloon.style.animation = 'pop 0.3s ease-out forwards';
    balloon.style.pointerEvents = 'none';

    setTimeout(() => {
        if (balloon.parentNode) {
            balloon.parentNode.removeChild(balloon);
        }
    }, 300);
}

function createParticles(x, y, color) {
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.background = color;
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        gameCanvas.appendChild(particle);

        let op = 1;
        const moveParticle = setInterval(() => {
            const currentX = parseFloat(particle.style.left);
            const currentY = parseFloat(particle.style.top);
            particle.style.left = `${currentX + vx}px`;
            particle.style.top = `${currentY + vy}px`;
            op -= 0.05;
            particle.style.opacity = op;

            if (op <= 0) {
                clearInterval(moveParticle);
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }
        }, 30);
    }
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

// Handle window resize
window.addEventListener('resize', () => {
    if (!gameActive) return;
});
