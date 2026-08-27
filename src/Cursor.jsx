import { useEffect, useRef } from "react";
import "./HomePage.css";
export default function SmokeCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function mouseMove(e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Create smoke
      for (let i = 0; i < 4; i++) {
        particles.push({
          x: mouse.x + (Math.random() - 0.5) * 20,
          y: mouse.y + (Math.random() - 0.5) * 20,

          size: Math.random() * 20 + 10,

          vx: (Math.random() - 0.5) * 0.8,
          vy: -(Math.random() * 1.2 + 0.2),

          alpha: 0.25,

          growth: Math.random() * 0.4 + 0.2,
        });
      }
    }

    window.addEventListener("mousemove", mouseMove);

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.size += particle.growth;
        particle.alpha -= 0.004;

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size,
        );

        gradient.addColorStop(0, `rgba(180, 180, 180, ${particle.alpha})`);

        gradient.addColorStop(1, ` rgba(180, 180, 180, 0)`);

        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        if (particle.alpha <= 0) {
          particles.splice(index, 1);
        }
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="smoke-canvas" />;
}
