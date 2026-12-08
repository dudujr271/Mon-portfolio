import "./styles/base.css";
import { SECTIONS } from "./data/data";
import useActiveSection from "./hooks/useActiveSection";
import Splash from "./components/Splash";
import Particles from "./components/Particles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Parcours from "./components/Parcours";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const active = useActiveSection(SECTIONS.map(([id]) => id));
  return (
    <div className="pf">
      <div className="glow" />
      <Particles />
      <Splash />
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Parcours />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
