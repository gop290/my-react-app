import { Route, Routes } from "react-router-dom";
import HomePage from "./HomePage";
import About from "./About";
import Contact from "./Contact";
export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
