const GRAVITY = 0.8
const DAMPING = 0.7
const FRAME_HEIGHT = 402
const BALL_SIZE = 80
const FLOOR = FRAME_HEIGHT - BALL_SIZE

type BallState = {
    y: number;
    v: number;
    rafId: number;
}

type AnimateParams = {
    element: HTMLElement;
    physicsState: BallState;
}

export const animate = ({element, physicsState}: AnimateParams) => {
    let {y, v} = physicsState;

    v += GRAVITY;
    y += v;

    if (y >= FLOOR) {
        y = FLOOR;
        v = -v * DAMPING;

        if (Math.abs(v) < 0.5) {
            physicsState.y = FLOOR;
            physicsState.v = 0;
            element.style.transform = `translateY(${y}px)`;
            return;
        }
    }

    physicsState.y = y;
    physicsState.v = v;
    element.style.transform = `translateY(${y}px)`;
    physicsState.rafId = requestAnimationFrame(() => animate({element, physicsState}));
}

export const start = ({element, physicsState}: AnimateParams) => {
    cancelAnimationFrame(physicsState.rafId);
    physicsState.y = 0;
    physicsState.v = 0;
    physicsState.rafId = requestAnimationFrame(() => animate({element, physicsState}));
}
