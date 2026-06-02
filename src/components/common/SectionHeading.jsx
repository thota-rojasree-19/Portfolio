import { motion } from "framer-motion";

const SectionHeading = ({ title, subtitle, accent = "blue" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4 tracking-wider uppercase"
      >
        {subtitle}
      </motion.span>
      <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
        {title.split(" ").map((word, i) =>
          i === title.split(" ").length - 1 ? (
            <span key={i} className="text-gradient"> {word}</span>
          ) : (
            <span key={i}>{word} </span>
          )
        )}
      </h2>
      <div className="mt-4 flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" />
      </div>
    </motion.div>
  );
};

export default SectionHeading;