import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import { testimonials } from "../../data/testimonials";
import SectionHeading from "../common/SectionHeading";

const Testimonials = () => (
  <section className="section-padding bg-white dark:bg-slate-900">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <SectionHeading title="Testimonials" subtitle="What People Say" />
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg relative"
          >
            <FaQuoteLeft className="text-blue-200 dark:text-blue-800 text-3xl mb-4" />
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 italic">
              "{t.text}"
            </p>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-white text-sm">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role} · {t.company}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;