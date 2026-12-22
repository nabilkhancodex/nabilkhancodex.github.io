import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import { experience } from "../data/portfolio";
import { asset } from "../utils";
import SectionHeading from "./SectionHeading";

// Tag colours cycle through this list (full class names so Tailwind picks them up)
const TAG_COLORS = [
  "bg-accent-500/20 text-accent-400",
  "bg-green-500/20 text-green-400 light:text-green-700",
  "bg-yellow-500/20 text-yellow-400 light:text-yellow-700",
  "bg-purple-500/20 text-purple-400 light:text-purple-700",
  "bg-orange-500/20 text-orange-400 light:text-orange-700",
  "bg-blue-500/20 text-blue-400 light:text-blue-700",
  "bg-cyan-500/20 text-cyan-400 light:text-cyan-700",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-ink-925">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading eyebrow="My Journey" title="Experience" bar={false} />

        <div className="relative mt-20">
          {/* timeline line */}
          <div className="absolute left-[22px] top-0 h-full w-1 bg-ink-700 rounded-full" />

          {experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative pl-16 md:pl-20 pb-16 last:pb-0"
            >
              <div className="absolute left-0 w-12 h-12 rounded-full bg-linear-to-br from-accent-400 to-accent2-500 text-on-accent flex items-center justify-center shadow-lg shadow-accent-500/40">
                <FaBriefcase />
              </div>

              <div className="bg-ink-900 border border-ink-700 rounded-2xl p-6 md:p-8 hover:border-accent-400 transition-all">
                <h3 className="text-2xl font-bold">{job.title}</h3>
                <p className="text-accent-400 mt-2">{job.company}</p>
                <p className="text-ink-500 mt-2">{job.duration}</p>

                {job.product && (
                  <div className="flex items-center gap-3 mt-4">
                    <span className="text-xs uppercase tracking-wider text-ink-500">Product</span>
                    <span className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border border-[#FD752D]/40 bg-[#FD752D]/10 text-[#FD752D] light:text-[#C2410C] font-semibold">
                      {job.product.logo && (
                        <img src={asset(job.product.logo)} alt="" className="w-5 h-5" />
                      )}
                      {job.product.name}
                    </span>
                  </div>
                )}

                {job.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.tags.map((tag, t) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-sm ${TAG_COLORS[t % TAG_COLORS.length]}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-5 space-y-3 text-ink-400">
                  {job.points.map((point, p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span className="text-accent-400 mt-1">▹</span>
                      <span>{withHighlights(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Shows **double-starred** words in bold white, e.g. "Built **fast** apps"
function withHighlights(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-fg">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
