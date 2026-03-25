import React, { useState, useEffect, useCallback } from "react";
import "./Portofolio.css";

import image1 from "../assets/IMG-20260222-WA0018.jpg";
import image2 from "../assets/IMG-20260222-WA0019.jpg";
import image3 from "../assets/IMG-20260224-WA0000.jpg";
import image4 from "../assets/IMG-20260224-WA0001.jpg";
import image5 from "../assets/IMG-20260224-WA0002.jpg";
import image6 from "../assets/IMG-20260224-WA0003.jpg";
import image7 from "../assets/IMG-20260224-WA0006.jpg";
import image8 from "../assets/IMG-20260224-WA0036.jpg";
import image9 from "../assets/IMG-20260224-WA0008.jpg";
import image10 from "../assets/IMG-20260224-WA0009.jpg";
import image11 from "../assets/IMG-20260224-WA0010.jpg";
import image12 from "../assets/IMG-20260224-WA0011.jpg";
import image13 from "../assets/IMG-20260224-WA0012.jpg";

const PROJECTS = [
  {
    id: 1,
    title: "Disjoncteur modulaire",
    description: " Protection contre le courts-circuits.",
    media: [
      { type: "img", src: image1 },
      { type: "img", src: image2 },
      { type: "img", src: image3 },
      {
        type: "img",
        src: image11,
      },
    ],
    interval: 3600,
  },
  {
    id: 2,
    title: "Douile pour ampoule/ support de lampe",
    description: "Sert à fixer une ampoule.",
    media: [
      { type: "img", src: image4 },
      { type: "img", src: image5 },
      {
        type: "img",
        src: image12,
      },
    ],
    interval: 3000,
  },
  {
    id: 3,
    title: "Cable électrique rigide",
    description: "Fil conducteur pour l'installation électrique.",
    media: [
      { type: "img", src: image6 },
      {
        type: "img",
        src: image13,
      },
    ],
    interval: 3600,
  },
  {
    id: 4,
    title: "Prise électrique multiprise",
    description: "Prise renforcée.",
    media: [
      { type: "img", src: image7 },
      { type: "img", src: image10 },
    ],
    interval: 3600,
  },
  {
    id: 5,
    title: "Interrupteur double",
    description: "Premet de controles deux lampes.",
    media: [
      { type: "img", src: image8 },
      { type: "img", src: image9 },
    ],
    interval: 3000,
  },
];

const ProjectCard = ({ project, autoReverse = false }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) =>
      prev === project.media.length - 1 ? 0 : prev + 1
    );
  }, [project.media.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) =>
      prev === 0 ? project.media.length - 1 : prev - 1
    );
  }, [project.media.length]);

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      autoReverse ? prevSlide() : nextSlide();
    }, project.interval || 3000);

    return () => clearInterval(timer);
  }, [nextSlide, prevSlide, project.interval, autoReverse, isHovered]);

  return (
    <article
      className="project-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="carousel-container">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {project.media.map((item, index) => (
            <div className="carousel-slide" key={index}>
              {item.type === "img" ? (
                <img src={item.src} alt={project.title} loading="lazy" />
              ) : (
                <video src={item.src} muted loop playsInline autoPlay />
              )}
            </div>
          ))}
        </div>

        <button
          className="carousel-control prev"
          onClick={prevSlide}
          aria-label="Précédent"
        >
          ‹
        </button>
        <button
          className="carousel-control next"
          onClick={nextSlide}
          aria-label="Suivant"
        >
          ›
        </button>

        <div className="carousel-dots">
          {project.media.map((_, i) => (
            <span
              key={i}
              className={`dot ${currentSlide === i ? "active" : ""}`}
              onClick={() => setCurrentSlide(i)}
            />
          ))}
        </div>
      </div>

      <div className="project-info">
        <h3 className="TITLE">{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
};

const Portfolio = () => {
  return (
    <section className="portfolio-wrapper" id="portfolio">
      <div className="portfolio-container">
        <header className="portfolio-header">
          <h2>Gallerie d'article</h2>
          <div className="header-line"></div>
          <p>Découvrez la listes des nos d'articles.</p>
        </header>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              autoReverse={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
