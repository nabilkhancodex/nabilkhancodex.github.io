import { AnimatePresence, motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";
import { personal, contact } from "../data/portfolio";
import { asset } from "../utils";
import SectionHeading from "./SectionHeading";
import useCopy from "../useCopy";

export default function Contact() {
  const [copied, copy] = useCopy();

  const rows = [
    personal.email && {
      icon: FaEnvelope,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      copyOnClick: true, // also copy the address, in case no email app opens
    },
    personal.phone && {
      icon: FaPhoneAlt,
      label: "Phone",
      value: personal.phone,
      href: `tel:${personal.phone.replace(/[^\d+]/g, "")}`,
    },
    personal.location && { icon: FaMapMarkerAlt, label: "Location", value: personal.location },
  ].filter(Boolean);

  return (
    <section id="contact" className="py-28 bg-ink-925">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading eyebrow="Let's Connect" title="Get In Touch" subtitle={contact.intro} />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-ink-900 border border-ink-700 rounded-3xl p-6 md:p-10 hover:border-accent-400 transition-all duration-300"
        >
          {rows.map(({ icon: Icon, label, value, href, copyOnClick }, i) => (
            <div
              key={label}
              className={`flex items-center gap-5 border-b border-ink-700 ${i === 0 ? "pb-6" : "py-6"}`}
            >
              <div className="w-14 h-14 shrink-0 rounded-full bg-accent-500/10 flex items-center justify-center text-accent-400 text-2xl">
                <Icon />
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold">{label}</h3>
                {href ? (
                  <>
                    <a
                      href={href}
                      onClick={copyOnClick ? () => copy(value) : undefined}
                      className="text-ink-400 hover:text-accent-400 transition break-all"
                    >
                      {value}
                    </a>
                    {copyOnClick && (
                      <AnimatePresence>
                        {copied && (
                          <motion.span
                            role="status"
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="inline-block ml-3 align-middle rounded-md bg-accent-500 text-on-accent text-xs font-semibold px-2 py-0.5"
                          >
                            Copied!
                          </motion.span>
                        )}
                      </AnimatePresence>
                    )}
                  </>
                ) : (
                  <p className="text-ink-400">{value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            {personal.github && (
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 bg-ink-800 hover:bg-accent-500 hover:text-on-accent px-6 py-4 rounded-xl transition-all duration-300"
              >
                <FaGithub /> GitHub
              </a>
            )}
            {personal.linkedin && (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 bg-ink-800 hover:bg-accent-500 hover:text-on-accent px-6 py-4 rounded-xl transition-all duration-300"
              >
                <FaLinkedin /> LinkedIn
              </a>
            )}
            {personal.resume && (
              <a
                href={asset(personal.resume)}
                download
                className="flex items-center gap-3 bg-accent-500 hover:bg-accent-400 text-on-accent px-6 py-4 rounded-xl font-semibold transition-all duration-300"
              >
                <FaDownload /> Download Resume
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
