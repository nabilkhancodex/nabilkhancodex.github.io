import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { personal, footer } from "../data/portfolio";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-ink-800 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold"
        >
          Thanks for Visiting 👋
        </motion.h2>
        <p className="text-accent-400 text-xl mt-4">{personal.name}</p>
        <p className="text-ink-400 mt-3">{personal.role}</p>
        <p className="max-w-2xl mx-auto mt-6 text-ink-500 leading-8">{footer.tagline}</p>

        <div className="w-full h-px bg-ink-700 my-10" />
        <SocialLinks />
        <div className="w-full h-px bg-ink-700 my-10" />

        <p className="text-ink-500">
          © {new Date().getFullYear()} {personal.name}. All Rights Reserved.
        </p>
        <p className="flex flex-wrap justify-center items-center gap-2 text-ink-500 mt-3">
          Built with <FaHeart className="text-red-500" /> using React, Tailwind CSS &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
}
