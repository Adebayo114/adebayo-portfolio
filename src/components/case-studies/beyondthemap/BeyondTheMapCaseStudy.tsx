     import BeyondTheMapGallery from "./BeyondTheMapGallery";
    import styles from "../invitewave/InviteWaveCaseStudy.module.css";
    import customStyles from "./BeyondTheMapCaseStudy.module.css";
    import ProjectVideo from "@/components/ui/ProjectVideo";
    import Link from "next/link";
    import NextImage from "next/image";

    import beyondTheMapImage from "../../../../public/images/projects/beyondthemap/hero.png";

    const features = [
    {
        title: "Interactive 3D Earth",
        description:
        "Explore a rotating three-dimensional Earth with interactive controls and geographic selection.",
    },
    {
        title: "Day & Night Rendering",
        description:
        "Custom visual effects bring the planet to life through lighting, atmospheric glow and day-night transitions.",
    },
    {
        title: "Country Detection",
        description:
        "Globe interactions are translated into geographic coordinates to identify countries using GeoJSON and Turf.js.",
    },
    {
        title: "Country Discovery",
        description:
        "Discover country information, flags, capitals and population data through an integrated REST API.",
    },
    {
        title: "Cultural Storytelling",
        description:
        "Immersive, chapter-based experiences introduce users to cultural heritage, history and traditions.",
    },
    {
        title: "Immersive Exploration",
        description:
        "Cinematic visuals, atmospheric effects and interactive navigation create a distinctive exploration experience.",
    },
    ];

    const challenges = [
    {
        title: "Connecting 3D interactions to geography",
        description:
        "Selecting a point on a three-dimensional globe does not automatically identify a country. I converted globe interactions into latitude and longitude coordinates, then used GeoJSON boundaries and Turf.js to determine the selected country.",
    },
    {
        title: "Creating a believable Earth",
        description:
        "I combined Earth textures, lighting, atmospheric effects and custom shaders to create a globe that feels immersive while remaining interactive.",
    },
    {
        title: "API integration and deployment",
        description:
        "Country information worked locally but encountered issues in production. I investigated the API responses, country identifiers and deployment configuration to improve country information retrieval.",
    },
    {
        title: "Combining technology with storytelling",
        description:
        "Beyond the Map needed to be more than a geographic visualization. I introduced chapter-based cultural experiences that allow users to discover the stories behind different places.",
    },
    ];

    export default function BeyondTheMapCaseStudy() {
    return (
        <main className={styles.caseStudy}>

        {/* NAVIGATION */}

        <nav className={`container ${styles.nav}`}>
            <Link href="/#work">
            ← BACK TO PORTFOLIO
            </Link>

            <span>CASE STUDY / 01</span>
        </nav>

        {/* HERO */}

        <section className={`container ${styles.hero}`}>
            <span className={styles.label}>
            SELECTED WORK / 2026
            </span>

            <h1 className={customStyles.title}>
            BEYOND
            <br />
            THE MAP.
            </h1>

            <p className={styles.intro}>
            An immersive digital exploration platform combining
            interactive 3D technology, geography, cultural heritage
            and historical storytelling.
            </p>

            <div className={styles.projectInfo}>
            <div>
                <span>ROLE</span>
                <p>Founder & Software Developer</p>
            </div>

            <div>
                <span>TYPE</span>
                <p>Interactive 3D Platform</p>
            </div>

            <div>
                <span>STACK</span>
                <p>
                React · TypeScript · Three.js · Turf.js
                </p>
            </div>

            <div>
                <span>YEAR</span>
                <p>2026 — Present</p>
            </div>
            </div>
        </section>

        {/* PROJECT VISUAL */}

        <section className={`container ${styles.projectVisual}`}>
            <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots}>
                <span />
                <span />
                <span />
                </div>

                <span className={styles.browserUrl}>
                explorebeyondthemap.org
                </span>
            </div>

            <div className={styles.imageWrapper}>
                <NextImage
                src={beyondTheMapImage}
                alt="Beyond the Map interactive 3D Earth"
                className={styles.projectImage}
                sizes="(max-width: 900px) 100vw, 1200px"
                priority
                />
            </div>
            </div>
        </section>

        {/* THE PROBLEM */}

        <section className={`container ${styles.storySection}`}>
            <span className={styles.sectionNumber}>01</span>

            <div>
            <span className={styles.label}>
                THE PROBLEM
            </span>

            <h2>
                The world is more than lines drawn on a map.
            </h2>

            <p>
                Traditional maps help us understand where places
                exist, but they rarely communicate the cultures,
                histories and stories that make those places
                meaningful.
            </p>

            <p>
                I wanted to create an experience that encourages
                people to explore the world with curiosity rather
                than simply search for locations.
            </p>
            </div>
        </section>

        {/* THE IDEA */}

        <section className={`container ${styles.storySection}`}>
            <span className={styles.sectionNumber}>02</span>

            <div>
            <span className={styles.label}>
                THE IDEA
            </span>

            <h2>
                What if exploring the world felt like discovering
                a story?
            </h2>

            <p>
                Beyond the Map brings interactive geography,
                three-dimensional visualization and digital
                storytelling into one experience.
            </p>

            <p>
                Users can interact with the Earth, discover
                countries and explore cultural experiences that
                reveal more about the places they encounter.
            </p>
            </div>
        </section>

        {/* FEATURES */}

        <section className={`container ${styles.features}`}>
            <div className={styles.sectionHeading}>
            <span className={styles.sectionNumber}>03</span>

            <div>
                <span className={styles.label}>
                KEY FEATURES
                </span>

                <h2>
                Designed to make exploration feel different.
                </h2>
            </div>
            </div>

            <div className={styles.featureGrid}>
            {features.map((feature, index) => (
                <article key={feature.title}>
                <span>
                    {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
                </article>
            ))}
            </div>
        </section>

            
        <BeyondTheMapGallery />

        <ProjectVideo
        title="Experience the world differently."
        description="A walkthrough of the interactive 3D Earth, country discovery and cultural storytelling experiences that bring Beyond the Map to life."
        video="/videos/beyondthemap.mp4"
        poster="/images/projects/beyondthemap/hero.png"
        />


        {/* TECHNICAL DECISIONS */}

        <section className={`container ${styles.storySection}`}>
            <span className={styles.sectionNumber}>04</span>

            <div>
            <span className={styles.label}>
                TECHNICAL DECISIONS
            </span>

            <h2>
                Where creative design meets technical engineering.
            </h2>

            <p>
                The platform is built with React and TypeScript,
                using Three.js and React Three Fiber to render and
                manage the interactive three-dimensional Earth.
            </p>

            <p>
                GeoJSON and Turf.js handle geographic detection,
                while REST API integration provides dynamic
                country information.
            </p>

            <p>
                Custom shaders, atmospheric effects and lighting
                create the visual experience, while reusable React
                components organize the exploration interface and
                cultural stories.
            </p>
            </div>
        </section>

        {/* CHALLENGES */}

        <section className={`container ${styles.challenges}`}>
            <div className={styles.sectionHeading}>
            <span className={styles.sectionNumber}>05</span>

            <div>
                <span className={styles.label}>
                CHALLENGES & SOLUTIONS
                </span>

                <h2>
                The most interesting challenges existed beneath
                the surface.
                </h2>
            </div>
            </div>

            <div className={styles.challengeList}>
            {challenges.map((challenge, index) => (
                <article key={challenge.title}>
                <span>
                    {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                    <h3>{challenge.title}</h3>

                    <p>{challenge.description}</p>
                </div>
                </article>
            ))}
            </div>
        </section>

        {/* CULTURAL STORYTELLING */}

        <section className={`container ${styles.storySection}`}>
            <span className={styles.sectionNumber}>06</span>

            <div>
            <span className={styles.label}>
                BEYOND GEOGRAPHY
            </span>

            <h2>
                Every place has a story worth discovering.
            </h2>

            <p>
                One of the cultural experiences developed for
                Beyond the Map explores the story of Lisabi and
                the heritage of the Egba people.
            </p>

            <p>
                Through chapter-based storytelling and visual
                experiences, the platform connects historical
                narratives with cultural identity and contemporary
                traditions.
            </p>

            <p>
                This represents the broader vision of Beyond the
                Map: a growing collection of meaningful stories
                from around the world.
            </p>
            </div>
        </section>

        {/* WHAT I LEARNED */}

        <section className={`container ${styles.lesson}`}>
            <span className={styles.label}>
            WHAT I LEARNED
            </span>

            <blockquote>
            Technology becomes more meaningful when it helps
            people discover something they might otherwise
            never experience.
            </blockquote>
        </section>

        {/* FINAL CTA */}

        <section className={`container ${styles.finalSection}`}>
            <span className={styles.label}>
            THE RESULT
            </span>

            <h2>
            There&apos;s a whole world waiting to be discovered.
            </h2>

            <div className={styles.links}>
            <a
                href="https://explorebeyondthemap.org/"
                target="_blank"
                rel="noopener noreferrer"
            >
                EXPLORE BEYOND THE MAP ↗
            </a>

            <Link href="/#work">
                BACK TO PORTFOLIO →
            </Link>
            </div>
        </section>

        {/* NEXT PROJECT */}

        <section className={styles.nextProject}>
            <div className="container">
            <span>NEXT PROJECT</span>

            <Link href="/work/invitewave">
                INVITEWAVE →
            </Link>
            </div>
        </section>

        </main>
    );
    }
