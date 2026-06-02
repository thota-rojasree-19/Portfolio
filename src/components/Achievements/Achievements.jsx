import { motion } from "framer-motion";
import { FaCode, FaGithub, FaCertificate, FaLayerGroup } from "react-icons/fa";
import { TbBrain, TbTrophy } from "react-icons/tb";
import { achievements } from "../../data/achievements";
import SectionHeading from "../common/SectionHeading";

const iconMap = { FaCode, FaGithub, FaCertificate, FaLayerGroup, TbBrain, TbTrophy };

const Achievements = () => (
  <section id="achievements" className="section-padding bg-slate-50 dark:bg-slate-950">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <SectionHeading title="Achievements" subtitle="Milestones" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((a, i) => {
          const Icon = iconMap[a.icon] || FaCode;
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-4"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${a.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                <Icon size={24} className="text-white" />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-gradient">{a.value}</p>
                <p className="font-bold text-slate-800 dark:text-white text-sm">{a.title}</p>
                <p className="text-slate-400 text-xs mt-0.5">{a.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Achievements;