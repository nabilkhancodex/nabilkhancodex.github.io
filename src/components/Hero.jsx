import { motion } from "framer-motion";
import { personal, heroTech } from "../data/portfolio";
import { asset, initials } from "../utils";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  // A transparent-background photo gets the "pop-out" style
  const cutout = Boolean(personal.photo && personal.photoCutout);

  return (
    <section id="home" className="relative overflow-hidden min-h-screen bg-ink-950 flex items-center justify-center px-6 pt-32 pb-16">
      {/* Soft colored light behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(60%_45%_at_50%_0%,var(--color-accent-500),transparent),radial-gradient(40%_35%_at_85%_60%,var(--color-accent2-500),transparent)]"
      />
      <div className="relative max-w-6xl w-full mx-auto text-center">
        {/* Open to work badge */}
        {personal.openToWork && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-ink-900 border border-ink-700"
          >
            <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            <p className="text-ink-300">Open To Work</p>
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-accent-400 text-xl md:text-2xl"
        >
          {personal.greeting}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6"
        >
          <span className="block text-5xl sm:text-7xl md:text-8xl font-black text-fg">
            {personal.name}
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-2xl md:text-3xl font-semibold text-ink-300"
        >
          {personal.role}
        </motion.h2>

        {/* Profile picture with glow + float */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className={`${cutout ? "mt-24" : "mt-14"} flex justify-center`}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-accent-500 to-accent2-500 blur-3xl opacity-40" />
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-60 h-60 md:w-72 md:h-72"
            >
              {/* The circle */}
              <div className="absolute inset-0 rounded-full border-4 border-accent-400 glow-lg overflow-hidden bg-linear-to-br from-accent-400 via-accent-600 to-accent2-500 flex items-center justify-center">
                {!personal.photo && (
                  <span className="text-7xl md:text-8xl font-black font-[Poppins] text-on-accent">
                    {initials(personal.name)}
                  </span>
                )}
                {personal.photo && !cutout && (
                  <img
                    src={asset(personal.photo)}
                    alt={personal.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Cut-out photo (transparent background): the head rises above the
                  circle and the bottom is clipped to the circle's curve */}
              {cutout && (
                <div className="absolute inset-x-1 bottom-1 h-[128%] overflow-hidden rounded-b-full">
                  <img
                    src={asset(personal.photo)}
                    alt={personal.name}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-none"
                  />
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Short bio, below the photo */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-12 max-w-3xl mx-auto text-ink-300 text-lg sm:text-xl md:text-2xl leading-relaxed text-balance"
        >
          {personal.bio.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
          {personal.bioHighlight && (
            <span className="block mt-2 font-semibold text-gradient">{personal.bioHighlight}</span>
          )}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-5 mt-12"
        >
          {personal.resume && (
            <a
              href={asset(personal.resume)}
              download
              className="bg-accent-500 hover:bg-accent-400 text-on-accent px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Download Resume
            </a>
          )}
          <a
            href="#contact"
            className="bg-accent-500 hover:bg-accent-400 text-on-accent px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
          <SocialLinks className="mt-12" />
        </motion.div>

        {/* Tech pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-wrap justify-center gap-4 mt-14"
        >
          {heroTech.map(({ icon: Icon, name }) => (
            <div
              key={name}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-ink-900 border border-ink-700 hover:border-accent-400 hover:bg-ink-800 transition-all duration-300 cursor-default hover:scale-105"
            >
              <span className="text-accent-400 text-xl">
                <Icon />
              </span>
              <span className="text-ink-300">{name}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.a
          href="#about"
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="inline-block mt-20 text-ink-500 text-sm hover:text-accent-400 transition-colors"
        >
          Scroll Down
          <div className="text-3xl mt-2">↓</div>
        </motion.a>
      </div>
    </section>
  );
}
