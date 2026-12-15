import { motion } from "framer-motion";

// "Eyebrow" label + big title + optional subtitle + sky underline bar
export default function SectionHeading({ eyebrow, title, highlight, subtitle, bar = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <p className="text-accent-400 text-lg font-medium">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-bold mt-3">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-gradient">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="text-ink-400 mt-6 max-w-2xl mx-auto leading-8">{subtitle}</p>
      )}
      {bar && <div className="w-24 h-1 bg-linear-to-r from-accent-400 to-accent2-400 rounded-full mx-auto mt-5" />}
    </motion.div>
  );
}
