
    "use client";
   
    import { motion, useScroll, useTransform } from "framer-motion";
    import { useRef } from "react";
    import NextImage from "next/image";
    import Link from "next/link";
    import ProjectReaction from "../ui/ProjectReaction";
    import styles from "./InviteWaveShowcase.module.css";
    import beyondTheMapImage from "../../../public/images/projects/beyondthemap/hero.png";

    export default function BeyondTheMapShowcase() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "center center"],
    });

    const rotate = useTransform(scrollYProgress, [0, 1], [4, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

    return (
        <section
        id="invitewave"
        ref={sectionRef}
        className={styles.section}
        >
        <div className={`container ${styles.inner}`}>

            <div className={styles.topRow}>
            <span>01 / SELECTED WORK</span>
            <span>3D EXPERIENCE / WEB PLATFORM</span>
            </div>

            <div className={styles.intro}>
            <div>
                <h2>
                BEYOND
                <br />
                THE MAP.
                </h2>

                <p className={styles.tagline}>
                The world is more than borders, coordinates and maps.
                </p>
            </div>

            <p className={styles.description}>
                An immersive digital exploration platform that combines
                interactive 3D technology, geography, cultural heritage
                and historical storytelling to bring the world closer
                to people.
            </p>
            </div>

            <div className={styles.stack}>
            <span>React</span>
            <span>TypeScript</span>
            <span>Three.js</span>
            <span>React Three Fiber</span>
            <span>Turf.js</span>
            <span>GeoJSON</span>
            <span>REST APIs</span>
            </div>

            <motion.div
            className={styles.preview}
            style={{
                rotate,
                scale,
                y,
            }}
            >
            <div className={styles.browserBar}>
                <div className={styles.dots}>
                <span />
                <span />
                <span />
                </div>

                <span>explorebeyondthemap.org</span>
            </div>

            <NextImage
                src={beyondTheMapImage}
                alt="Beyond the Map interactive 3D Earth experience"
                className={styles.projectImage}
                sizes="(max-width: 900px) 100vw, 1200px"
            />
            </motion.div>

            <div className={styles.actions}>
            <a
                href="https://explorebeyondthemap.org/"
                target="_blank"
                rel="noopener noreferrer"
            >
                VISIT LIVE ↗
            </a>

            <Link href="/work/beyondthemap">
                CASE STUDY →
            </Link>


            <Link href="/work/beyondthemap#demo">
            WATCH DEMO ▷
            </Link>
                        </div>

                        <ProjectReaction projectId="beyondthemap" />

        </div>
        </section>
    );
    }
