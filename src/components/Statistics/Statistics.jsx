import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { FaCode, FaGithub, FaCertificate, FaLayerGroup } from "react-icons/fa";
import { TbBrain, TbTrophy } from "react-icons/tb";

const stats = [
  { icon: FaCode,        value: 8,   suffix: "+", label: "Projects Built"   },
  { icon: FaGithub,      value: 8,  suffix: "+", label: "GitHub Repos"     },
  { icon: FaCertificate, value: 3,   suffix: "+", label: "Certifications"   },
  { icon: TbBrain,       value: 2,   suffix: "+", label: "AI Projects"      },
  { icon: TbTrophy,      value: 200, suffix: "+", label: "Problems Solved"  },
  { icon: FaLayerGroup,  value: 15,  suffix: "+", label: "Technologies"     },
];

// Simple animated counter — no external dependency
const AnimatedNumber = ({ target, duration = 2000, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span>{count}</span>;
};

const Statistics = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 relative overflow-hidden">
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map(({ icon: Icon, value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Icon size={22} className="text-white" />
              </div>
              <div className="text-3xl font-extrabold text-white">
                <AnimatedNumber target={value} inView={inView} />
                {suffix}
              </div>
              <p className="text-blue-200 text-xs mt-1 font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;