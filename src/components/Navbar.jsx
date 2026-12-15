import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { personal, navLinks } from "../data/portfolio";
import { asset, initials } from "../utils";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Highlight the nav link of the section currently on screen
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const onScroll = () => {
      let current = "home";
      sections.forEach((s) => {
        const top = s.offsetTop - 120;
        if (window.scrollY >= top && window.scrollY < top + s.offsetHeight) {
          current = s.id;
        }
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-ink-900/70 border-b border-ink-700">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-8 py-5">
        {/* Logo + name */}
        <a href="#home" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-accent-400 to-accent2-500 flex items-center justify-center font-extrabold text-on-accent shadow-lg shadow-accent-500/30">
            {initials(personal.name)}
          </div>
          <div>
            <p className="text-xl font-bold font-[Poppins] leading-tight">{personal.name}</p>
            {personal.navTagline && (
              <p className="text-xs text-accent-400 whitespace-nowrap">{personal.navTagline}</p>
            )}
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex gap-6 xl:gap-10 text-lg font-medium">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`relative transition-all duration-300 hover:text-accent-400 ${
                  active === link.id ? "text-accent-400" : "text-fg"
                }`}
              >
                {link.name}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 -bottom-2 w-full h-0.5 bg-linear-to-r from-accent-400 to-accent2-400 rounded-full"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop socials + resume */}
        <div className="hidden lg:flex items-center gap-5">
          {personal.github && (
            <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub className="text-2xl hover:text-accent-400 duration-300" />
            </a>
          )}
          {personal.linkedin && (
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin className="text-2xl hover:text-accent-400 duration-300" />
            </a>
          )}
          {personal.resume && (
            <a
              href={asset(personal.resume)}
              download
              className="bg-accent-500 hover:bg-accent-400 text-on-accent px-5 py-2 rounded-lg font-semibold duration-300"
            >
              Resume
            </a>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FaTimes className="text-3xl" /> : <FaBars className="text-3xl" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-ink-900 border-t border-ink-700 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`transition duration-300 ${
                    active === link.id ? "text-accent-400" : "text-fg hover:text-accent-400"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-ink-700" />
              {personal.github && (
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-400">
                  GitHub
                </a>
              )}
              {personal.linkedin && (
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-400">
                  LinkedIn
                </a>
              )}
              {personal.resume && (
                <a
                  href={asset(personal.resume)}
                  download
                  className="bg-accent-500 hover:bg-accent-400 text-on-accent text-center py-3 rounded-xl font-semibold transition duration-300"
                >
                  Download Resume
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
