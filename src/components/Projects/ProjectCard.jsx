import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";

const techColors = {
  "React.js": "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
  "Node.js": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  "MongoDB": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  "Socket.IO": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "Python": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
  "FastAPI": "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
  "LangChain": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  default: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
};

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            project.category === "ai"
              ? "bg-purple-600 text-white"
              : "bg-blue-600 text-white"
          }`}>
            {project.category === "ai" ? "AI / GenAI" : "Full Stack"}
          </span>
        </div>

        {/* Year */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 rounded-lg bg-black/40 text-white text-xs font-mono">
            {project.year}
          </span>
        </div>

        {/* Links overlay */}
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-black/60 text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={14} />
            </a>
          )}
          {project.live !== "#" && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-black/60 text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
              aria-label="Live Demo"
            >
              <FaExternalLinkAlt size={12} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-3">{project.subtitle}</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Features */}
        <ul className="space-y-1 mb-4">
          {project.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className={`px-2 py-0.5 rounded-md text-xs font-medium ${techColors[t] || techColors.default}`}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-500">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Bottom links */}
        <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          {project.github !== "#" ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <FaGithub size={14} /> Code
            </a>
          ) : (
            <span className="flex items-center gap-1.5 text-sm text-slate-400">
              <FaGithub size={14} /> Private
            </span>
          )}
          {project.live !== "#" && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors ml-auto"
            >
              <FaExternalLinkAlt size={12} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;