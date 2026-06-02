import { motion } from "framer-motion";
import { FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="relative w-12 h-6 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-300 flex items-center"
      aria-label="Toggle theme"
    >
      <motion.div
        className="w-5 h-5 rounded-full flex items-center justify-center shadow-md bg-white dark:bg-blue-600"
        animate={{ x: isDark ? 26 : 2 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {isDark ? <FaMoon size={10} className="text-white" /> : <FaSun size={10} className="text-yellow-500" />}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;