const ball = document.querySelector('.ball');
const button = document.querySelector('.button');

let y = 0;
let v = 0;
let rafId = null;

const gravitation = 0.8;
const damping = 0.7;
const frameHeight = 402;
const ballSize = 80;
const floor = frameHeight - ballSize;

const animate = () => {
  v += gravitation;
  y  += v;

  if (y >= floor) {
    y = floor;
    v = -v * damping;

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
