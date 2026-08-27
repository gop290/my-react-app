import { useState } from "react";
import Footer from "./footer";
import "./HomePage.css";
import Picture from "./remove back.png";
import VideoAds from "./webAds.mp4";
import SmokeCursor from "./Cursor";
import About from "./About";
import Animation from "./Animatin";
import { Link } from "react-router-dom";
export default function HomePage() {
  const [title, setTitle] = useState("Introduction");
  const [title2, setTitle2] = useState("Introduction");
  const [title3, setTitle3] = useState("Introduction");
  const [title4, setTitle4] = useState("Introduction");
  const [title5, setTitle5] = useState("Introduction");
  const [title6, setTitle6] = useState("Introduction");
  const [title7, setTitle7] = useState("Introduction");
  const [title8, setTitle8] = useState("Introduction");
  const handleTimeUpdate = (e) => {
    const time = e.target.currentTime;
    if (time < 2) {
      setTitle("Vite");
      setTitle2("Webpack");
      setTitle3("Javascript");
      setTitle5("Npm");
      setTitle6("Express.js");
      setTitle7("Database");
      setTitle8("Accessibility");
    } else if (time < 4) {
      setTitle("Api");
      setTitle2("Https");
      setTitle3("Optimization");
      setTitle4("Cool");
      setTitle5("Dns");
      setTitle6("Testing");
      setTitle7("DevTools");
      setTitle8("WebSocket");
    } else if (time < 6) {
      setTitle("Jquery");
      setTitle2("Deployment");
      setTitle3("FrameWork");
      setTitle4("profiational");
      setTitle5("Authentication");
      setTitle6("Web Security");
      setTitle7("Performance");
      setTitle8("Design");
    } else if (time < 8) {
      setTitle("Style");
      setTitle2("Sass");
      setTitle3("Modules");
      setTitle4("Best");
      setTitle5("Bootstrap");
      setTitle6("Tailwind");
      setTitle7("Browser Api");
      setTitle8("TypeScript");
    } else {
      setTitle("Html");
      setTitle2("Css");
      setTitle3("Javascript");
      setTitle4("Edit");
      setTitle5("React");
      setTitle6("GitHub");
      setTitle7("Responsive");
      setTitle8("Animation");
    }
  };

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
            <Link to="/" className="Active">
              Home
            </Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
      <div className="Video-Ads">
        <div className="list-course">
          <ul>
            <li>{title2}</li>
            <li>{title3}</li>
            <li>{title4}</li>
            <li>{title5}</li>
          </ul>
        </div>
        <div className="Video">
          <video
            src={VideoAds}
            width="100%"
            height="100%"
            autoPlay
            loop
            muted
            playsInline
            onTimeUpdate={handleTimeUpdate}
          />
        </div>

        <div className="list-course">
          <ul>
            <li>{title}</li>
            <li>{title6}</li>
            <li>{title7}</li>
            <li>{title8}</li>
          </ul>
        </div>
      </div>
      <Animation />
      <br />
      <Footer />
    </>
  );
}
