import { motion } from "framer-motion";
import { FaGithub, FaCode } from "react-icons/fa";
import { projects } from "../data/portfolio";
import { asset } from "../utils";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => p !== featured);

  return (
    <section id="projects" className="py-28 bg-ink-950">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="My Work" title="Featured" highlight="Projects" />

        {/* Big featured card */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 bg-ink-900 border border-ink-700 rounded-3xl p-6 md:p-8 hover:border-accent-400 transition-all duration-300"
          >
            <div className="inline-flex items-center gap-2 bg-accent2-500/15 text-accent2-400 border border-accent2-500/30 rounded-full px-5 py-2 text-sm font-semibold">
              🏆 FEATURED PROJECT
            </div>

            <div className="grid lg:grid-cols-2 gap-10 items-center mt-8">
              <div className="overflow-hidden rounded-2xl border border-ink-700">
                <ProjectImage project={featured} className="h-72" />
              </div>

              <div>
                <h3 className="text-3xl md:text-4xl font-bold leading-tight">{featured.title}</h3>
                <Description text={featured.description} className="text-ink-400 mt-6 leading-8" />
                <TechList tech={featured.tech} />
                <ProjectLinks project={featured} large />
              </div>
            </div>
          </motion.div>
        )}

        {/* Other projects */}
        {others.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 mt-10">
            {others.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex flex-col bg-ink-900 border border-ink-700 rounded-3xl overflow-hidden hover:border-accent-400 hover:glow transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <ProjectImage project={project} className="h-60" />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                  <Description text={project.description} className="mt-5 text-ink-400 leading-8" />
                  <TechList tech={project.tech} />
                  <div className="mt-auto">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectImage({ project, className }) {
  if (project.image) {
    return (
      <img
        src={asset(project.image)}
        alt={project.title}
        loading="lazy"
        className={`w-full object-cover hover:scale-105 transition-transform duration-500 ${className}`}
      />
    );
  }
  // Placeholder art (the project's logo, or its icon) until a screenshot is added
  const Icon = project.icon || FaCode;
  return (
    <div
      className={`w-full bg-linear-to-br from-accent-500/25 via-ink-800 to-accent2-500/15 flex flex-col items-center justify-center gap-4 hover:scale-105 transition-transform duration-500 ${className}`}
    >
      {project.logo ? (
        <img
          src={asset(project.logo)}
          alt={`${project.title} logo`}
          className="h-28 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
        />
      ) : (
        <Icon className="text-6xl text-accent-400" />
      )}
      <p className="text-ink-300 font-semibold px-6 text-center">{project.title}</p>
    </div>
  );
}

function Description({ text, className }) {
  const paragraphs = Array.isArray(text) ? text : [text];
  return (
    <div className={`space-y-5 ${className}`}>
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function TechList({ tech = [] }) {
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      {tech.map((t) => {
        const { name, icon: Icon } = typeof t === "string" ? { name: t } : t;
        return (
          <div
            key={name}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ink-700 bg-ink-800 hover:border-accent-400 hover:bg-ink-700 transition-all duration-300"
          >
            {Icon && (
              <span className="text-accent-400 text-lg">
                <Icon />
              </span>
            )}
            <span className="text-fg text-sm font-medium">{name}</span>
          </div>
        );
      })}
    </div>
  );
}

function ProjectLinks({ project, large }) {
  if (!project.github && !project.live) return null;
  const size = large ? "px-8 py-4" : "px-6 py-3";
  // github: a URL opens the repo; `true` shows the button without a link (for now)
  const ghIsLink = typeof project.github === "string";
  const GhTag = ghIsLink ? "a" : "button";
  return (
    <div className={`flex flex-wrap gap-4 ${large ? "mt-10" : "mt-8"}`}>
      {project.github && (
        <GhTag
          {...(ghIsLink
            ? { href: project.github, target: "_blank", rel: "noreferrer" }
            : { type: "button" })}
          className={`inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-400 text-on-accent ${size} rounded-xl font-semibold transition-all duration-300`}
        >
          <FaGithub />
          {large ? "GitHub Repository" : "GitHub"}
        </GhTag>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-3 border border-accent2-400 text-accent2-400 hover:bg-accent2-400/15 ${size} rounded-xl font-semibold transition-all duration-300`}
        >
          🌐 Live Demo
        </a>
      )}
    </div>
  );
}
