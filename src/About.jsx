import SmokeCursor from "./Cursor";
import Picture from "./remove back.png";
import "./About.css";
import { Link } from "react-router-dom";
import picture2 from "./ChatGPT Image Aug 23, 2026, 06_57_19 PM.png";
import Video from "./about_web_development.mp4";
import LogoSlider from "./LogoSlider";
import Projects from "./Projects";
import banner from "./banner.png";
import Footer from "./footer";
export default function About() {
  return (
    <>
      <SmokeCursor />

      <div id="logoSlide">
        <h1>
          {" "}
          <img id="profile-image" src={Picture} alt="" width="100%" /> Front-end
          Developer
        </h1>

        <div id="listLink">
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about" className="Active">
              About
            </Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
      <div className="about-intro">
        <div className="image-about">
          <img src={picture2} width="100%" />
        </div>
        <div className="video-about">
          <video src={Video} loop autoPlay playsInline></video>
        </div>
        <div className="about-contact">
          <h2 className="title-about">About Me</h2>
          <p>
            I’m Abdulhafiz Zyade, a passionate Frontend Web Developer who loves
            turning ideas into modern, interactive, and responsive websites. I
            specialize in HTML, CSS, JavaScript, and React, and I’m continuously
            expanding my skills with technologies such as TypeScript, Tailwind
            CSS, Three.js, and modern web development tools. My goal is to
            create websites that are not only visually attractive but also fast,
            responsive, accessible, and easy to use. I enjoy solving problems,
            learning new technologies, and transforming designs into real-world
            web experiences. I believe great websites combine clean code,
            thoughtful design, smooth animations, and excellent user experience.
            Every project is an opportunity for me to learn something new and
            build something better. What I Do Build responsive websites for
            desktop, tablet, and mobile Create modern user interfaces with React
            Write clean and maintainable code Add interactive animations and
            smooth experiences Optimize websites for performance Turn ideas and
            designs into functional web applications I'm always learning,
            building, and improving — one project at a time.
          </p>
        </div>
      </div>
      <LogoSlider />
      <Projects />
      <div className="Image-banner">
        <img src={banner} width="100%" />
      </div>
      <Footer />
    </>
  );
}
