import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Animated SVG line */}
      <svg
        className="footer-line"
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0 50
             C150 0 250 100 400 50
             S650 0 800 50
             S950 100 1000 50"
        />
      </svg>

      <div className="footer-content">
        <div className="footer-main">
          <div>
            <p className="footer-label">HAVE A PROJECT?</p>

            <h2>
              Let's build
              <br />
              <span>something amazing.</span>
            </h2>
          </div>

          <a
            href="mailto:abdulhafiz091181@gmail.com"
            className="contact-button"
          >
            Let's Talk
            <span>↗</span>
          </a>
        </div>

        <div className="footer-links">
          <a href="https://github.com/gop290" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="#projects">Projects</a>

          <a href="#about">About</a>

          <a href="#skills">Skills</a>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Abdulhafiz Zyad</p>

          <p>Frontend Developer</p>

          <button
            className="top-button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
