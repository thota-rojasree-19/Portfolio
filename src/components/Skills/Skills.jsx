import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills";
import SectionHeading from "../common/SectionHeading";
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, FaGitAlt, FaCode,
} from "react-icons/fa";
import {
  SiJavascript, SiMongodb, SiMysql, SiTailwindcss, SiExpress,
  SiFastapi, SiSocketdotio, SiPostman, SiVercel, SiLangchain,
} from "react-icons/si";
import { TbApi, TbBrain, TbCpu, TbSparkles } from "react-icons/tb";

const iconMap = {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, FaGitAlt, FaCode,
  SiJavascript, SiMongodb, SiMysql, SiTailwindcss, SiExpress,
  SiFastapi, SiSocketdotio, SiPostman, SiVercel, SiLangchain,
  TbApi, TbBrain, TbCpu, TbSparkles,
};

const SkillBar = ({ name, level, iconName, index }) => {
  const Icon = iconMap[iconName];
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={14} className="text-blue-500" />}
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{name}</span>
        </div>
        <span className="text-xs font-mono text-blue-600 dark:text-blue-400">{level}%</span>
      </div>
      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.08, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Technical Skills" subtitle="My Expertise" />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg shadow-blue-500/5 border border-slate-200/80 dark:border-slate-700/50 card-hover"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md`}>
                  <span className="text-white text-sm font-bold">{cat.title.charAt(0)}</span>
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white">{cat.title}</h3>
                <span className="ml-auto text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full">
                  {cat.skills.length} skills
                </span>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} iconName={skill.icon} index={i} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech logos row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-2xl p-6 border border-blue-200/30 dark:border-blue-700/30"
        >
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-5 uppercase tracking-wider">Technologies I Work With</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { Icon: FaReact, name: "React", color: "#61DAFB" },
              { Icon: FaNodeJs, name: "Node.js", color: "#339933" },
              { Icon: SiMongodb, name: "MongoDB", color: "#47A248" },
              { Icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
              { Icon: FaPython, name: "Python", color: "#3776AB" },
              { Icon: SiFastapi, name: "FastAPI", color: "#009688" },
              { Icon: FaGitAlt, name: "Git", color: "#F05032" },
              { Icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
            ].map(({ Icon, name, color }) => (
              <motion.div
                key={name}
                whileHover={{ scale: 1.1, y: -3 }}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Icon size={22} style={{ color }} />
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">{name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;