import { useEffect, useState } from "react";
import "./Projects.css";
import Travel from "./travel.png";
import dashboard from "./dashboard.png";
import Blog from "./blog.png";
import Ecommarce from "./ecommerce.png";
import Protofile from "./portfolio.png";
const projects = [
  {
    title: "Dashboard",
    category: "Admin Dashboard",
    description: "A modern admin dashboard with analytics and charts.",
    image: dashboard,
    tech: "React",
  },
  {
    title: "E-Commerce",
    category: "Online Store",
    description: "A fully responsive e-commerce website for online shopping.",
    image: Ecommarce,
    tech: "React",
  },
  {
    title: "Portfolio Website",
    category: "Personal Portfolio",
    description:
      "My personal portfolio website showcasing my skills and projects.",
    image: Protofile,
    tech: "React",
  },
  {
    title: "Blog Website",
    category: "Blog Platform",
    description: "A clean and minimal blog website for writers.",
    image: Blog,
    tech: "Next.js",
  },
  {
    title: "Travel Website",
    category: "Travel & Tourism",
    description: "A travel website to explore destinations around the world.",
    image: Travel,
    tech: "HTML",
  },
];

export default function Projects() {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);

  const next = () => {
    setActive((current) => (current + 1) % projects.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + projects.length) % projects.length);
  };

  // Automatic movement
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      next();
    }, 3000);

    return () => clearInterval(timer);
  }, [paused]);

  // Get position relative to center
  const getPosition = (index) => {
    let position = index - active;

    const half = Math.floor(projects.length / 2);

    if (position > half) {
      position -= projects.length;
    }

    if (position < -half) {
      position += projects.length;
    }

    return position;
  };

  return (
    <section
      className="projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="projects-heading">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="heading-line">
          <span></span>
          <b>&lt;/&gt;</b>
          <span></span>
        </div>

        <p>Some of the websites and applications I've built.</p>
      </div>

      <div className="carousel">
        {/* LEFT ARROW */}
        <button className="carousel-arrow left-arrow" onClick={previous}>
          ←
        </button>

        {/* PROJECT CARDS */}
        <div className="cards">
          {projects.map((project, index) => {
            const position = getPosition(index);

            return (
              <div
                key={project.title}
                className={`project-card position-${position}`}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>

                  <h4>{project.category}</h4>

                  <p>{project.description}</p>

                  <span className="technology">{project.tech}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT ARROW */}
        <button className="carousel-arrow right-arrow" onClick={next}>
          →
        </button>
      </div>

      {/* DOTS */}
      <div className="dots">
        {projects.map((_, index) => (
          <button
            key={index}
            className={active === index ? "active-dot" : ""}
            onClick={() => setActive(index)}
          />
        ))}
      </div>

      {/* STATS */}
      <div className="project-stats">
        <div className="stat">
          <div className="stat-icon">&lt;/&gt;</div>
          <div>
            <strong>20+</strong>
            <span>Projects Completed</span>
          </div>
        </div>

        <div className="stat">
          <div className="stat-icon">●</div>
          <div>
            <strong>10+</strong>
            <span>Happy Clients</span>
          </div>
        </div>

        <div className="stat">
          <div className="stat-icon">🚀</div>
          <div>
            <strong>2+</strong>
            <span>Years Experience</span>
          </div>
        </div>

        <div className="stat">
          <div className="stat-icon">★</div>
          <div>
            <strong>100%</strong>
            <span>Dedication</span>
          </div>
        </div>
      </div>
    </section>
  );
}
