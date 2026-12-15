import { motion } from "framer-motion";
import { achievements, certifications } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

// Column count follows the number of cards so 3 or 4 both fill the row
const COLS = {
  1: "lg:grid-cols-1 max-w-md mx-auto",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 bg-ink-925">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Milestones" title="Achievements" />

        <div className={`grid md:grid-cols-2 ${COLS[Math.min(achievements.length, 4)]} gap-8 mt-20`}>
          {achievements.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-ink-900 border border-ink-700 rounded-3xl p-8 hover:border-accent-400 hover:-translate-y-3 hover:glow transition-all duration-300 text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-accent-500/10 flex items-center justify-center text-accent-400 text-4xl border border-accent-500/20">
                <Icon />
              </div>
              <h3 className="text-2xl font-bold mt-8">{title}</h3>
              <p className="text-ink-400 mt-5 leading-8">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        {certifications?.length > 0 && (
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-center">
              <span className="text-gradient">Certifications</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {certifications.map(({ icon: Icon, name, issuer }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 bg-ink-900 border border-ink-700 rounded-2xl p-6 hover:border-accent-400 hover:glow transition-all duration-300"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center text-accent-400 text-xl">
                    <Icon />
                  </div>
                  <div>
                    <p className="font-semibold leading-snug">{name}</p>
                    <p className="text-accent-400 text-sm mt-2">{issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
