const img = document.querySelector('.kit');

let x = 0;
let direction = 1;
const speed = 200;
let lastTime = null;

function animate(time) {
    if (lastTime === null) {
        lastTime = time;
    }
    const delta = (time - lastTime) / 1000;
    lastTime = time;

    x += direction * speed * delta;


    const maxX = window.innerWidth - img.offsetWidth;
    if (x >= maxX) {
        x = maxX;
        direction = -1;
    } else if (x <= 0) {
        x = 0;
        direction = 1;
    }

    const flip = direction === 1 ? -1 : 1;
    img.style.transform = `translateX(${x}px) scaleX(${flip})`;

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);