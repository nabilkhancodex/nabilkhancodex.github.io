import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { about } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  const MainIcon = about.icon;

  return (
    <section id="about" className="py-24 bg-ink-925">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Know More" title="About Me" />

        <div className="grid lg:grid-cols-2 gap-16 mt-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-ink-900 rounded-3xl p-8 md:p-12 border border-ink-700">
              <MainIcon className="text-7xl text-accent-400" />
              <h3 className="text-3xl font-bold mt-8">{about.title}</h3>
              <div className="mt-6 text-ink-400 leading-8 space-y-6">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {about.highlights.map(({ icon: Icon, title, text, items, link }) => (
                <div
                  key={title}
                  className="flex flex-col bg-ink-900 border border-ink-700 rounded-2xl p-8 hover:border-accent-400 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="text-accent-400 text-5xl">
                    <Icon />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{title}</h3>

                  {/* text: one string or a list (one line each) */}
                  {(Array.isArray(text) ? text : text ? [text] : []).map((line, i) => (
                    <p key={line} className={`${i === 0 ? "mt-3" : "mt-1.5"} text-ink-400 leading-snug`}>
                      {line}
                    </p>
                  ))}

                  {/* items: a bulleted list */}
                  {items?.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-ink-400 leading-snug">
                          <span className="text-accent-400">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* link: small "see more" link, pinned to the bottom so links line up */}
                  {link && (
                    <a
                      href={link.href}
                      className="group self-start inline-flex items-center gap-1.5 mt-auto pt-5 text-sm font-semibold text-accent-400 hover:text-accent-300 transition-colors"
                    >
                      {link.label}
                      <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
