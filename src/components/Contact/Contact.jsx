import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import ContactForm from "./ContactForm";
import SectionHeading from "../common/SectionHeading";
import { PERSONAL } from "../../utils/constants";

const info = [
  { icon: FaEnvelope, label: "Email", value: PERSONAL.email, href: `mailto:${PERSONAL.email}`, color: "from-red-500 to-red-600" },
  { icon: FaGithub, label: "GitHub", value: "thota-rojasree-19", href: PERSONAL.github, color: "from-slate-600 to-slate-800" },
  { icon: FaLinkedin, label: "LinkedIn", value: "thota-rojasree", href: PERSONAL.linkedin, color: "from-blue-600 to-blue-700" },
  { icon: FaMapMarkerAlt, label: "Location", value: "India", href: "#", color: "from-green-500 to-green-600" },
];

const Contact = () => (
  <section id="contact" className="section-padding bg-white dark:bg-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <SectionHeading title="Get In Touch" subtitle="Contact Me" />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">
            Let's work <span className="text-gradient">together</span>
          </h3>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
            I'm actively looking for full-time roles and internships in Full Stack / MERN Stack / AI domains. Whether you have a project, job offer, or just want to connect — my inbox is always open!
          </p>

          <div className="space-y-4 mb-8">
            {info.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all duration-200 group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md flex-shrink-0`}>
                  <Icon size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">{label}</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-green-700 dark:text-green-400 font-medium">
              Available for opportunities
            </span>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-xl"
        >
          <h4 className="font-bold text-slate-800 dark:text-white mb-6 text-lg">Send a Message</h4>
          <ContactForm />
        </motion.div>
      </div>
    </div>
  </section>
);

export default Contact;