
    import NextImage from "next/image";
    import styles from "./BeyondTheMapCaseStudy.module.css";

    import countryImage from "../../../../public/images/projects/beyondthemap/country.png";
    import lisabiImage from "../../../../public/images/projects/beyondthemap/lisabi.png";
    import storyImage from "../../../../public/images/projects/beyondthemap/story.png";

    const experiences = [
    {
        number: "01",
        category: "GEOGRAPHIC DISCOVERY",
        title: "The world at your fingertips.",
        description:
        "Interact with the 3D Earth to discover countries, geographic information, flags, capitals and population data.",
        image: countryImage,
    },
    {
        number: "02",
        category: "CULTURAL HERITAGE",
        title: "More than a location.",
        description:
        "Discover the story of Lisabi and the heritage of the Egba people through an immersive cultural experience.",
        image: lisabiImage,
    },
    {
        number: "03",
        category: "INTERACTIVE STORYTELLING",
        title: "History, experienced differently.",
        description:
        "Explore chapter-based narratives that connect history, culture and technology through visual storytelling.",
        image: storyImage,
    },
    ];

    export default function BeyondTheMapGallery() {
    return (
        <section className={`container ${styles.gallery}`}>
        <div className={styles.galleryHeading}>
            <span>THE PRODUCT EXPERIENCE</span>

            <h2>
            A world worth
            <br />
            discovering.
            </h2>

            <p>
            A closer look at the experiences that bring
            Beyond the Map to life.
            </p>
        </div>

        {experiences.map((experience) => (
            <article
            className={styles.galleryItem}
            key={experience.number}
            >
            <div className={styles.galleryImage}>
                <NextImage
                src={experience.image}
                alt={experience.title}
                sizes="(max-width: 900px) 100vw, 1200px"
                />
            </div>

            <div className={styles.galleryCaption}>
                <span>{experience.number}</span>

                <div>
                <span>{experience.category}</span>
                <h3>{experience.title}</h3>
                </div>

                <p>{experience.description}</p>
            </div>
            </article>
        ))}
        </section>
    );
    }
