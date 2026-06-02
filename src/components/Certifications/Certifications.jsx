import { motion } from "framer-motion";
import { FaCode, FaPython, FaCertificate, FaExternalLinkAlt } from "react-icons/fa";
import { TbBrain, TbSparkles } from "react-icons/tb";
import { certifications } from "../../data/certifications";
import SectionHeading from "../common/SectionHeading";

const iconMap = { FaCode, FaPython, FaCertificate, TbBrain, TbSparkles };

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Certifications" subtitle="My Credentials" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || FaCertificate;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className="text-white" />
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 mb-3">
                  {cert.badge}
                </span>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-1 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs mb-1">{cert.issuer}</p>
                <p className="text-blue-600 dark:text-blue-400 text-xs font-medium mb-3">{cert.date}</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">
                  {cert.description}
                </p>
                {cert.credentialUrl !== "#" && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    View Credential <FaExternalLinkAlt size={10} />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;