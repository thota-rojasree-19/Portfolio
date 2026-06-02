import { motion } from "framer-motion";
import { FaGraduationCap, FaSchool, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { education } from "../../data/education";
import SectionHeading from "../common/SectionHeading";

const iconMap = { FaGraduationCap, FaSchool };

const Education = () => {
  return (
    <section id="education" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Education" subtitle="Academic Background" />
        <div className="space-y-6">
          {education.map((edu, i) => {
            const Icon = iconMap[edu.icon] || FaGraduationCap;
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-800 dark:to-blue-950/30 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden"
              >
                {/* Background decoration */}
                <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />

                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white">{edu.degree}</h3>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm">{edu.field}</p>
                      </div>
                      {edu.current && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                          Currently Pursuing
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-slate-700 dark:text-slate-200 mb-2">{edu.institution}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
                      <span className="flex items-center gap-1.5">
                        <FaMapMarkerAlt size={12} className="text-blue-500" /> {edu.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt size={12} className="text-blue-500" /> {edu.duration}
                      </span>
                      <span className="font-medium text-blue-700 dark:text-blue-300">{edu.grade}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">{edu.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map((c) => (
                        <span key={c} className="px-2 py-0.5 rounded-md text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                          {c}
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
    </section>
  );
};

export default Education;