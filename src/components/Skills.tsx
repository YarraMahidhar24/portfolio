"use client";

import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState, MouseEvent } from "react";

const skillNodes = [
  {
    title: "Generative AI & Agents",
    icon: "🧠",
    gradient: "from-cyan-400 via-blue-400 to-cyan-300",
    color: "#00f0ff",
    shadow: "0 0 40px rgba(0,240,255,0.15)",
    skills: ["Ollama", "RAG", "Autonomous Agents", "Prompt Engineering", "AI Agents"],
    desc: "Cloud & Local LLM Inference",
  },
  {
    title: "Machine Learning",
    icon: "⚡",
    gradient: "from-emerald-400 via-teal-400 to-emerald-300",
    color: "#10b981",
    shadow: "0 0 40px rgba(16,185,129,0.15)",
    skills: ["Random Forest", "XGBoost", "Scikit-learn", "NLP (spaCy/BERT)", "Feature Engineering", "Model Optimization"],
    desc: "End-to-End ML Pipelines",
  },
  {
    title: "Languages",
    icon: "💻",
    gradient: "from-blue-400 via-indigo-400 to-blue-300",
    color: "#3b82f6",
    shadow: "0 0 40px rgba(59,130,246,0.15)",
    skills: ["Python", "SQL"],
    desc: "Core Programming",
  },
  {
    title: "Development",
    icon: "🚀",
    gradient: "from-amber-400 via-orange-400 to-amber-300",
    color: "#f59e0b",
    shadow: "0 0 40px rgba(245,158,11,0.15)",
    skills: ["FastAPI", "Flutter", "Docker", "AWS", "Git/GitHub"],
    desc: "Full-Stack & Cloud",
  },
  {
    title: "Databases",
    icon: "🗄️",
    gradient: "from-purple-400 via-violet-400 to-purple-300",
    color: "#8b5cf6",
    shadow: "0 0 40px rgba(139,92,246,0.15)",
    skills: ["Milvus (Vector DB)", "PostgreSQL", "MongoDB"],
    desc: "Vector & Relational",
  },
  {
    title: "Tools & Platforms",
    icon: "🛠️",
    gradient: "from-rose-400 via-pink-400 to-rose-300",
    color: "#f43f5e",
    shadow: "0 0 40px rgba(244,63,94,0.15)",
    skills: ["VS Code", "Jupyter Notebook", "Google Colab", "Kaggle Lab", "PyCharm", "Postman", "Swagger Editor"],
    desc: "IDEs & Notebooks",
  },
];

function TiltCard({
  children,
  className,
  glowColor,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {/* Glow behind card */}
      <motion.div
        className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity duration-500 -z-10"
        style={{ background: glowColor }}
        animate={{ opacity: isHovered ? 0.15 : 0 }}
      />
      {children}
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative section-padding overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 dot-bg opacity-50" />
      <div className="orb-purple top-0 -right-80 opacity-30" />
      <div className="orb-cyan bottom-0 -left-80 opacity-20" />
      <div className="orb-blue top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15" />

      <div ref={ref} className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.06] mb-8 backdrop-blur-sm"
          >
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-accent-cyan" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-cyan animate-ping opacity-60" />
            </div>
            <span className="text-xs font-mono text-accent-cyan tracking-[0.2em] uppercase">
              Technical Stack
            </span>
          </motion.div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Skills I&apos;ve{" "}
            <span className="text-gradient-animated">Mastered</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-base sm:text-lg leading-relaxed">
            The neural architecture powering my AI systems
          </p>
        </motion.div>

        {/* Skill Cards - Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillNodes.map((node, i) => (
            <TiltCard
              key={node.title}
              glowColor={node.color}
              className="relative"
            >
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.15 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative glass-card p-7 h-full group cursor-default overflow-hidden"
              >
                {/* Animated top gradient bar */}
                <motion.div
                  className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r ${node.gradient}`}
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true }}
                />

                {/* Corner accent glow */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"
                  style={{ background: `radial-gradient(circle, ${node.color}20, transparent)` }}
                />

                {/* Icon & Title Row */}
                <div className="flex items-center gap-4 mb-5">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl border border-white/[0.06]"
                    style={{
                      background: `linear-gradient(135deg, ${node.color}15, ${node.color}05)`,
                      boxShadow: node.shadow,
                    }}
                  >
                    {node.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-base font-semibold text-white tracking-tight">{node.title}</h3>
                    <p className="text-[11px] font-mono tracking-wider uppercase" style={{ color: `${node.color}99` }}>
                      {node.desc}
                    </p>
                  </div>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-2">
                  {node.skills.map((skill, j) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1 + j * 0.04 }}
                      className="group/pill relative px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 border border-white/[0.06] bg-white/[0.02] hover:text-white hover:border-white/[0.12] transition-all duration-300 cursor-default"
                    >
                      {/* Hover glow behind pill */}
                      <span
                        className="absolute inset-0 rounded-xl opacity-0 group-hover/pill:opacity-100 transition-opacity duration-300"
                        style={{ background: `${node.color}08` }}
                      />
                      <span className="relative z-10">{skill}</span>
                    </motion.span>
                  ))}
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-20"
                  style={{ background: `linear-gradient(90deg, transparent, ${node.color}, transparent)` }}
                />
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
