import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { personal } from "../data/portfolio";
import useCopy from "../useCopy";

// Round icon buttons (GitHub / LinkedIn / Email) used in the hero and footer.
// The email button opens the visitor's email app and also copies the address,
// so it still does something when no email app is set up.
export default function SocialLinks({ className = "" }) {
  const [copied, copy] = useCopy();

  const links = [
    personal.github && { href: personal.github, label: "GitHub", Icon: FaGithub, external: true },
    personal.linkedin && { href: personal.linkedin, label: "LinkedIn", Icon: FaLinkedin, external: true },
    personal.email && {
      href: `mailto:${personal.email}`,
      label: "Email",
      Icon: FaEnvelope,
      onClick: () => copy(personal.email),
    },
  ].filter(Boolean);

  return (
    <div className={`flex justify-center gap-6 ${className}`}>
      {links.map(({ href, label, Icon, external, onClick }) => (
        <div key={label} className="relative">
          <a
            href={href}
            aria-label={label}
            title={label}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="w-14 h-14 rounded-full bg-ink-900 border border-ink-700 flex items-center justify-center text-xl hover:bg-accent-500 hover:border-accent-500 hover:text-on-accent transition-all duration-300"
          >
            <Icon />
          </a>

          {/* "Email copied!" bubble */}
          {onClick && (
            <AnimatePresence>
              {copied && (
                <motion.span
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 whitespace-nowrap rounded-lg bg-accent-500 text-on-accent text-xs font-semibold px-3 py-1.5 shadow-lg pointer-events-none"
                >
                  Email copied!
                </motion.span>
              )}
            </AnimatePresence>
          )}
        </div>
      ))}
    </div>
  );
}
