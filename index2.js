const ball = document.querySelector('.ball');
const button = document.querySelector('.button');

let rafId = null;

const FRAME_HEIGHT = 402;
const BALL_SIZE = 80;
const FLOOR = FRAME_HEIGHT - BALL_SIZE;
const DURATION = 1600;

const bounce = (t) => {
    for (let a = 0, b = 1; ; a += b, b /= 2) {
        if (t >= (7 - 4 * a) / 11) {
            return -Math.pow((11 - 6 * a - 11 * t) / 4, 2) + Math.pow(b, 2);
        }
    }
};

const bounceOut = (t) => 1 - bounce(1 - t);

let startTime = 0;

const animate = () => {
    const elapsed = performance.now() - startTime;
    const t = Math.min(elapsed / DURATION, 1);
    const y = bounceOut(t) * FLOOR;
    ball.style.transform = `translateY(${y}px)`;

    if (t < 1) {
        rafId = requestAnimationFrame(animate);
    }
}

const start = () => {
    cancelAnimationFrame(rafId);
    startTime = performance.now();
    rafId = requestAnimationFrame(animate);
}

start();

button.addEventListener('click', start);
