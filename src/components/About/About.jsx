import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaBriefcase, FaGraduationCap, FaCode } from "react-icons/fa";
import SectionHeading from "../common/SectionHeading";
import { PERSONAL } from "../../utils/constants";

const stats = [
  { icon: FaCode, label: "Projects Built", value: "6+" },
  { icon: FaBriefcase, label: "Technologies", value: "15+" },
  { icon: FaGraduationCap, label: "Certifications", value: "4+" },
  { icon: FaMapMarkerAlt, label: "Location", value: "India" },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 p-8 shadow-2xl shadow-blue-500/20">
              {/* Code snippet decoration */}
              <div className="glass rounded-2xl p-5 font-mono text-sm">
                <div className="flex gap-1.5 mb-4">
                  {["#ef4444", "#f59e0b", "#22c55e"].map((c) => (
                    <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <p className="text-blue-300">const developer = {"{"}</p>
                <p className="pl-4 text-cyan-300">name: <span className="text-green-300">"Thota Rojasree"</span>,</p>
                <p className="pl-4 text-cyan-300">role: <span className="text-green-300">"MERN Stack Dev"</span>,</p>
                <p className="pl-4 text-cyan-300">passion: <span className="text-green-300">"AI & Web"</span>,</p>
                <p className="pl-4 text-cyan-300">status: <span className="text-yellow-300">"available"</span>,</p>
                <p className="pl-4 text-cyan-300">location: <span className="text-green-300">"India 🇮🇳"</span>,</p>
                <p className="text-blue-300">{"}"}</p>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3 mt-5">
                {stats.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="glass rounded-xl p-3 flex items-center gap-3">
                    <Icon className="text-blue-300 flex-shrink-0" size={16} />
                    <div>
                      <p className="text-white font-bold text-sm">{value}</p>
                      <p className="text-blue-200 text-xs">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              I build things for the <span className="text-gradient">web & AI</span>
            </h3>
            <p className="text-blue-600 dark:text-blue-400 font-medium mb-5 flex items-center gap-2">
              <FaMapMarkerAlt size={14} /> India · Open to Remote & On-site Roles
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              {PERSONAL.bio}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              I thrive on turning complex problems into elegant solutions — from real-time web apps with Socket.IO to intelligent AI pipelines using LangChain and RAG. Every project I build is an opportunity to learn, iterate, and deliver impact.
            </p>

            {/* Career objective */}
            <div className="glass rounded-2xl p-5 border-l-4 border-blue-500 mb-6">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wide">Career Objective</h4>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{PERSONAL.objective}</p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                View GitHub
              </a>
              <a href={`mailto:${PERSONAL.email}`} className="btn-outline text-sm">
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;