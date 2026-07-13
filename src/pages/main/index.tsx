import {BallAnimation} from '@widgets/rAF'
import styles from "./styles.module.css";

export const HomePage = () => {
    return (
        <div className={styles.container}>
            <h1>requestAnimationFrame</h1>
            <BallAnimation/>
        </div>
    )
}
