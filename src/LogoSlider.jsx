import { useRef, useEffect, useState } from "react";
import "./LogoSlider.css";

const logos = [
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🎨" },
  { name: "JavaScript", icon: "🟨" },
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Tailwind", icon: "🌊" },
  { name: "Git", icon: "🔶" },
  { name: "GitHub", icon: "🐙" },
  { name: "LinkedIn", icon: "in" },
  { name: "YouTube", icon: "▶️" },
];

export default function LogoSlider() {
  const sliderRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;

    const move = () => {
      if (!slider || paused) return;

      slider.scrollLeft += 1;

      // Infinite loop
      if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
        slider.scrollLeft = 0;
      }
    };

    const interval = setInterval(move, 20);

    return () => clearInterval(interval);
  }, [paused]);

  const moveLeft = () => {
    sliderRef.current.scrollBy({
      left: -250,
      behavior: "smooth",
    });
  };

  const moveRight = () => {
    sliderRef.current.scrollBy({
      left: 250,
      behavior: "smooth",
    });
  };

  return (
    <section className="logo-section">
      <button className="logo-arrow left" onClick={moveLeft}>
        ‹
      </button>

      <div
        className="logo-container"
        ref={sliderRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="logo-track">
          {logos.map((logo, index) => (
            <div className="logo-card" key={index}>
              <div className="logo-icon">{logo.icon}</div>
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="logo-arrow right" onClick={moveRight}>
        ›
      </button>
    </section>
  );
}
