import {useEffect, useRef} from "react";
import {start} from './lib'
import styles from './styles.module.css'

export const BallAnimation = () => {
    const ballRef = useRef<HTMLImageElement>(null);
    const ballPhysics = useRef({y: 0, v: 0, rafId: 0});

    useEffect(() => {
        if (ballRef.current) {
            start({element: ballRef.current, state: ballPhysics.current});
        }
    }, []);

    const handleClick = () => {
        if (ballRef.current) {
            start({element: ballRef.current, state: ballPhysics.current});
        }
    };

    return (
        <>
            <div className={styles.frame}>
                <img
                    ref={ballRef}
                    src="assets/ball.svg"
                    alt="ball"
                    className={styles.ball}
                />
            </div>
            <button className={styles.button} onClick={handleClick}>
                Restart
            </button>
        </>
    )
}
