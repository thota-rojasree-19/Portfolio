import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { PERSONAL } from "../../utils/constants";

const Footer = () => (
  <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-10 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
            <span className="text-white font-bold text-sm font-mono">TR</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{PERSONAL.name}</p>
            <p className="text-xs text-slate-500">MERN Stack & AI Developer</p>
          </div>
        </div>

        {/* Links */}
        <nav className="flex gap-6 text-sm">
          {["About", "Projects", "Skills", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-400 transition-colors">
              {item}
            </a>
          ))}
        </nav>

        {/* Social */}
        <div className="flex gap-3">
          {[
            { Icon: FaGithub, href: PERSONAL.github, label: "GitHub" },
            { Icon: FaLinkedin, href: PERSONAL.linkedin, label: "LinkedIn" },
            { Icon: FaEnvelope, href: `mailto:${PERSONAL.email}`, label: "Email" },
          ].map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <Icon size={15} />
            </motion.a>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-600">
        <p>
          Made with <FaHeart className="inline text-red-500 mx-1" size={11} /> by{" "}
          <span className="text-blue-400">Thota Rojasree</span> · {new Date().getFullYear()}
        </p>
        <p className="mt-1">Built with React.js · Tailwind CSS · Framer Motion</p>
      </div>
    </div>
  </footer>
);

export default Footer;