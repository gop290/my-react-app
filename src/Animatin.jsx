import { useEffect, useState } from "react";
import "./Animatin.css";

const steps = [
  {
    name: "HTML",
    color: "#e44d26",
    code: "<div>Hello World</div>",
  },
  {
    name: "CSS",
    color: "#264de4",
    code: "color: #61dafb;",
  },
  {
    name: "JavaScript",
    color: "#f7df1e",
    code: "button.addEventListener()",
  },
  {
    name: "React",
    color: "#61dafb",
    code: "<Component />",
  },
];

function Animation() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((current) => (current + 1) % steps.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="app">
      <section className="hero">
        <div className="content">
          <p className="small-title">WEB DEVELOPMENT</p>

          <h1>
            From <span>Code</span>
            <br />
            To Website
          </h1>

          <p className="description">
            HTML creates the structure, CSS creates the design, JavaScript adds
            interaction, and React brings everything together.
          </p>

          <div className="steps">
            {steps.map((item, index) => (
              <div
                key={item.name}
                className={`step ${step === index ? "active" : ""}`}
              >
                <span className="dot" style={{ background: item.color }} />

                {item.name}
              </div>
            ))}
          </div>
        </div>

        <div className="animation">
          <svg
            viewBox="0 0 600 500"
            className="web-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background circles */}

            <circle cx="300" cy="250" r="210" className="circle circle1" />

            <circle cx="300" cy="250" r="165" className="circle circle2" />

            {/* Connection path */}

            <path
              d="M120 250 C180 100 420 100 480 250
                 C420 400 180 400 120 250"
              className="path"
            />

            {/* HTML */}

            <g className={`tech ${step === 0 ? "selected" : ""}`}>
              <circle cx="120" cy="250" r="55" className="tech-circle html" />

              <text x="120" y="257" textAnchor="middle" className="tech-text">
                HTML
              </text>
            </g>

            {/* CSS */}

            <g className={`tech ${step === 1 ? "selected" : ""}`}>
              <circle cx="220" cy="120" r="55" className="tech-circle css" />

              <text x="220" y="127" textAnchor="middle" className="tech-text">
                CSS
              </text>
            </g>

            {/* JavaScript */}

            <g className={`tech ${step === 2 ? "selected" : ""}`}>
              <circle cx="380" cy="120" r="55" className="tech-circle js" />

              <text x="380" y="127" textAnchor="middle" className="tech-text">
                JS
              </text>
            </g>

            {/* React */}

            <g className={`tech ${step === 3 ? "selected" : ""}`}>
              <circle cx="480" cy="250" r="55" className="tech-circle react" />

              <text x="480" y="257" textAnchor="middle" className="tech-text">
                REACT
              </text>
            </g>

            {/* Center */}

            <circle cx="300" cy="250" r="80" className="center" />

            <text x="300" y="240" textAnchor="middle" className="center-title">
              WEB
            </text>

            <text x="300" y="270" textAnchor="middle" className="center-title">
              DEV
            </text>
          </svg>

          {/* Code window */}

          <div className="code-window">
            <div className="window-header">
              <span />
              <span />
              <span />
            </div>

            <div className="code">
              <span className="purple">{"<"}</span>

              <span className="blue">{steps[step].name.toLowerCase()}</span>

              <span className="purple">{">"}</span>

              <br />

              <span className="green">{steps[step].code}</span>

              <br />

              <span className="purple">{"</"}</span>

              <span className="blue">{steps[step].name.toLowerCase()}</span>

              <span className="purple">{">"}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Animation;
