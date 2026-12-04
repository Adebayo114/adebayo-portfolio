
    import styles from "./ProjectVideo.module.css";

    type Props = {
    title: string;
    description: string;
    video: string;
    poster: string;
    };

    export default function ProjectVideo({
    title,
    description,
    video,
    poster,
    }: Props) {
    return (
        <section
        id="demo"
        className={`container ${styles.section}`}
        >
        <div className={styles.heading}>
            <span>THE PRODUCT IN ACTION</span>

            <h2>{title}</h2>

            <p>{description}</p>
        </div>

        <div className={styles.videoFrame}>
            <div className={styles.topBar}>
            <div className={styles.dots}>
                <span />
                <span />
                <span />
            </div>

            <span>PRODUCT WALKTHROUGH / 2026</span>
            </div>

            <video
            className={styles.video}
            controls
            playsInline
            preload="none"
            poster={poster}
            aria-label={title}
            >
            <source src={video} type="video/mp4" />

            Your browser does not support video playback.
            </video>
        </div>

        <div className={styles.caption}>
            <span>01 / VIDEO DEMONSTRATION</span>
            <span>DESIGNED & DEVELOPED BY ME</span>
        </div>
        </section>
    );
    }
