
    import styles from "./Experience.module.css";

    type ExperienceItem = {
    period: string;
    title: string;
    role: string;
    location: string;
    description: string;
    tags: string[];
    website?: string;
    };

    const experiences: ExperienceItem[] = [
    {
        period: "JUL 2026 — PRESENT",
        title: "BEYOND THE MAP",
        role: "FOUNDER & SOFTWARE DEVELOPER",
        location: "Independent · Indianapolis, USA",
        description:
        "Founded and developed an immersive 3D exploration platform combining geography, cultural heritage and historical storytelling. Built an interactive Earth with custom shaders, geographic country detection using GeoJSON and Turf.js, dynamic country information through REST APIs, and chapter-based cultural experiences.",
        tags: [
        "React",
        "TypeScript",
        "Three.js",
        "React Three Fiber",
        "Turf.js",
        "REST APIs",
        ],
        website: "https://explorebeyondthemap.org/",
    },
    {
        period: "DEC 2025 — PRESENT",
        title: "INVITEWAVE",
        role: "FOUNDER & SOFTWARE DEVELOPER",
        location: "Independent · Indianapolis, USA",
        description:
        "Founded and developed an event discovery and management platform. Implemented event creation and management, Firebase integration, Firestore data persistence, guest RSVP experiences, private event access and responsive user interfaces. Manage ongoing product development, deployment and improvements.",
        tags: [
        "React",
        "JavaScript",
        "Firebase",
        "Firestore",
        "CSS",
        "Vite",
        ],
        website: "https://invitewave.events/",
    },
    {
        period: "OCT 2024 — DEC 2024",
        title: "VENTURE TRIBE",
        role: "FRONTEND DEVELOPER INTERN",
        location: "Lagos, Nigeria",
        description:
        "Contributed to responsive web interfaces and frontend development while collaborating within a team environment. Worked on interface improvements, reusable components and translating design requirements into functional web experiences.",
        tags: [
        "React",
        "JavaScript",
        "HTML",
        "CSS",
        "Git",
        ],
    },
    {
        period: "AUG 2023 — NOV 2024",
        title: "NIIT",
        role: "WEB DEVELOPMENT TRAINING",
        location: "Lagos, Nigeria",
        description:
        "Completed structured web development training covering frontend technologies, responsive design, programming fundamentals and practical application development.",
        tags: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "PHP",
        ],
    },
    ];

    export default function Experience() {
    return (
        <section
        id="experience"
        className={styles.experience}
        >
        <div className={`container ${styles.inner}`}>

            {/* SECTION HEADER */}

            <div className={styles.topRow}>
            <span>05 / EXPERIENCE</span>
            <span>WHERE I&apos;VE BUILT</span>
            </div>

            {/* HEADING */}

            <div className={styles.heading}>
            <h2>
                EXPERIENCE IS
                <br />
                WHAT YOU&apos;VE HAD
                <br />
                TO <span>FIGURE OUT.</span>
            </h2>

            <p>
                From structured learning and collaborative
                development to independently founding and
                building digital products. Every experience
                has shaped how I approach technology, design
                and problem-solving.
            </p>
            </div>

            {/* EXPERIENCE TIMELINE */}

            <div className={styles.timeline}>
            {experiences.map((experience) => (
                <article
                className={styles.row}
                key={experience.title}
                >
                <div className={styles.period}>
                    <span>{experience.period}</span>
                </div>

                <div className={styles.identity}>
                    <h3>{experience.title}</h3>

                    <span>{experience.location}</span>

                    {experience.website && (
                    <a
                        href={experience.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.companyLink}
                    >
                        VISIT WEBSITE ↗
                    </a>
                    )}
                </div>

                <div className={styles.content}>
                    <span className={styles.role}>
                    {experience.role}
                    </span>

                    <p>{experience.description}</p>

                    <div className={styles.tags}>
                    {experience.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                    ))}
                    </div>
                </div>
                </article>
            ))}
            </div>

            {/* CURRENTLY EXPLORING */}

            <div className={styles.current}>
            <div>
                <span className={styles.currentLabel}>
                CURRENTLY EXPLORING
                </span>

                <h3>WHAT&apos;S NEXT →</h3>
            </div>

            <div className={styles.currentList}>
                <span>Advanced Next.js Development</span>
                <span>Backend Engineering</span>
                <span>Python Programming</span>
                <span>AI / Machine Learning</span>
            </div>
            </div>

        </div>
        </section>
    );
    }
