import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function App() {
  return (
    // Respects the visitor's "reduce motion" OS setting
    <MotionConfig reducedMotion="user">
      <Navbar />
      {/* overflow-x-clip stops slide-in animations from widening the page on mobile */}
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <ScrollToTop />
      {/* Color picker: only shows with `npm run dev`, never on the live site */}
      {import.meta.env.DEV && <ThemeSwitcher />}
      <Footer />
    </MotionConfig>
  );
}
