import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaBriefcase } from "react-icons/fa";
import { TbBrain } from "react-icons/tb";
import { experiences } from "../../data/experience";
import SectionHeading from "../common/SectionHeading";

const iconMap = { FaCode, FaLaptopCode, FaBriefcase, TbBrain };

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Experience & Journey" subtitle="My Timeline" />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-blue-400 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const Icon = iconMap[exp.icon] || FaCode;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`relative flex flex-col md:flex-row gap-6 ${isEven ? "" : "md:flex-row-reverse"}`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-6 w-3 h-3 rounded-full bg-blue-600 border-2 border-white dark:border-slate-900 shadow-md z-10" />

                  {/* Card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isEven ? "md:mr-auto md:text-right" : "md:ml-auto"}`}>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-lg transition-shadow">
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? "md:flex-row-reverse" : ""}`}>
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                          <Icon size={18} className="text-white" />
                        </div>
                        <div className={isEven ? "md:text-right" : ""}>
                          <h3 className="font-bold text-slate-800 dark:text-white text-sm">{exp.title}</h3>
                          <p className="text-blue-600 dark:text-blue-400 text-xs font-medium">{exp.company}</p>
                        </div>
                      </div>
                      <div className={`mb-2 ${isEven ? "md:text-right" : ""}`}>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                          {exp.duration}
                        </span>
                      </div>
                      <p className={`text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-3 ${isEven ? "md:text-right" : ""}`}>
                        {exp.description}
                      </p>
                      <div className={`flex flex-wrap gap-1.5 ${isEven ? "md:justify-end" : ""}`}>
                        {exp.skills.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded-md text-xs bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;