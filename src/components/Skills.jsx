import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-ink-950">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Explore" title="My Skills" />

        <div className="grid md:grid-cols-2 gap-10 mt-20">
          {skills.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.5, delay: (gi % 2) * 0.15 }}
              viewport={{ once: true }}
              className="bg-ink-900 border border-ink-700 rounded-3xl p-6 md:p-8 hover:border-accent-400/60 transition-colors duration-300"
            >
              <h3 className="text-3xl font-bold text-accent-400 mb-8">{group.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {group.items.map(({ icon: Icon, name }) => (
                  <div
                    key={name}
                    className="flex items-center gap-4 bg-ink-800 rounded-xl p-4 hover:bg-ink-700 transition-all duration-300"
                  >
                    <div className="text-3xl text-accent-400">
                      <Icon />
                    </div>
                    <p className="font-medium">{name}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
