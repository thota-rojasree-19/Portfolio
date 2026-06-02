import { motion } from "framer-motion";
import { TbBrain, TbDatabase, TbApi, TbCode, TbSparkles, TbCpu } from "react-icons/tb";
import { FaPython } from "react-icons/fa";
import { SiFastapi } from "react-icons/si";
import SectionHeading from "../common/SectionHeading";

const aiItems = [
  {
    icon: TbBrain,
    title: "RAG Systems",
    description: "Built multi-PDF Retrieval-Augmented Generation pipelines using LangChain and FAISS vector stores for intelligent document Q&A.",
    tags: ["LangChain", "FAISS", "ChromaDB"],
    color: "from-purple-500 to-purple-700",
  },
  {
    icon: TbDatabase,
    title: "Vector Databases",
    description: "Experienced with FAISS and ChromaDB for semantic search, embedding storage, and similarity retrieval in production AI pipelines.",
    tags: ["FAISS", "ChromaDB", "Embeddings"],
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: TbSparkles,
    title: "Prompt Engineering",
    description: "Designing effective prompts for LLMs including chain-of-thought, few-shot learning, and system-level context management.",
    tags: ["GPT", "Gemini", "Claude"],
    color: "from-orange-500 to-orange-700",
  },
  {
    icon: TbCode,
    title: "LangChain",
    description: "Building LLM-powered applications with LangChain — chains, agents, memory, and tool integrations for complex AI workflows.",
    tags: ["Chains", "Agents", "Memory"],
    color: "from-green-500 to-green-700",
  },
  {
    icon: SiFastapi,
    title: "FastAPI Backend",
    description: "Production-grade AI API backends using FastAPI with async support, Pydantic validation, and seamless ML model integration.",
    tags: ["FastAPI", "Pydantic", "Async"],
    color: "from-teal-500 to-teal-700",
  },
  {
    icon: TbCpu,
    title: "Machine Learning",
    description: "Foundational ML knowledge including deep learning (NPTEL certified), NLP pipelines, and neural network architectures.",
    tags: ["Deep Learning", "NLP", "NPTEL"],
    color: "from-rose-500 to-rose-700",
  },
];

const AIExpertise = () => {
  return (
    <section id="ai" className="section-padding bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading title="AI & GenAI Expertise" subtitle="Intelligent Systems" />

        {/* Hero banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 border border-blue-200/30 dark:border-blue-700/30 mb-12 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <TbBrain size={28} className="text-white" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Building the Future with <span className="text-gradient">Generative AI</span>
          </h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From RAG pipelines to AI-powered analyzers, I bridge the gap between raw LLM capabilities and real-world applications — creating intelligent systems that are accurate, scalable, and user-centric.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            {["LangChain", "RAG", "FastAPI", "FAISS", "Prompt Engineering", "Deep Learning"].map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-md`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AIExpertise;