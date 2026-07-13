const ball = document.querySelector('.ball');
const button = document.querySelector('.button');

let y = 0;
let v = 0;
let rafId = null;

const GRAVITATION = 0.8;
const DAMPING = 0.7;
const FRAME_HEIGHT = 402;
const BALL_SIZE = 80;
const FLOOR = FRAME_HEIGHT - BALL_SIZE;

const animate = () => {
  v += GRAVITATION;
  y  += v;

  if (y >= FLOOR) {
    y = FLOOR;
    v = -v * DAMPING;

    if (Math.abs(v) < 0.5) {
      v = 0;
      ball.style.transform = `translateY(${y}px)`;
      return;
    }
  }

  ball.style.transform = `translateY(${y}px)`;
  rafId = requestAnimationFrame(animate);
}

const start = () => {
  cancelAnimationFrame(rafId);
  y = 0;
  v = 0;

  rafId = requestAnimationFrame(animate);
}

start();

button.addEventListener('click', start);
