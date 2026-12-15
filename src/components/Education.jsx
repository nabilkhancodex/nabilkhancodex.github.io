import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { education } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-28 bg-ink-950">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Academic Journey" title="Education" />

        <div className="relative mt-20">
          <div className="absolute left-[22px] top-0 h-full w-1 bg-ink-700 rounded-full" />

          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative pl-16 md:pl-20 pb-14 last:pb-0"
            >
              <div className="absolute left-0 w-12 h-12 rounded-full bg-linear-to-br from-accent-400 to-accent2-500 text-on-accent flex items-center justify-center text-xl shadow-lg shadow-accent-500/40">
                <FaGraduationCap />
              </div>

              <div className="bg-ink-900 border border-ink-700 rounded-3xl p-6 md:p-8 hover:border-accent-400 hover:-translate-y-2 hover:glow transition-all duration-300">
                <h3 className="text-2xl font-bold">{edu.degree}</h3>
                {edu.specialization && <p className="text-accent-400 mt-2 text-lg">{edu.specialization}</p>}
                <p className="text-ink-300 mt-4">{edu.institute}</p>
                {edu.location && <p className="text-ink-500">📍 {edu.location}</p>}
                {edu.duration && <p className="text-ink-400 mt-4">📅 {edu.duration}</p>}
                {edu.score && <p className="text-green-400 light:text-green-700 mt-4 font-semibold">🎓 {edu.score}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
