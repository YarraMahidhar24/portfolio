"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

interface ArchModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: (typeof featuredProjects)[0] | null;
}

function ArchitectureModal({ isOpen, onClose, project }: ArchModalProps) {
  if (!project) return null;
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glass-card p-8 sm:p-10 z-10"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:rotate-90 transition-all duration-300"
            >
              ✕
            </button>

            {/* Header */}
            <div className="mb-8">
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="tag-pill mb-4 inline-block"
              >
                {project.tag}
              </motion.span>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl font-bold text-white mb-2 tracking-tight"
              >
                {project.title}
              </motion.h3>
              <p className="text-slate-400 text-sm leading-relaxed">{project.subtitle}</p>
            </div>

            <div className="space-y-8">
              {/* Architecture flow */}
              <div>
                <h4 className="text-sm font-semibold text-accent-cyan mb-4 uppercase tracking-[0.15em] flex items-center gap-2">
                  <span className="w-6 h-px bg-accent-cyan/50" />
                  System Architecture
                </h4>
                <div className="space-y-3 relative">
                  {/* Vertical line */}
                  <div className="absolute left-[13px] top-4 bottom-4 w-px bg-gradient-to-b from-cyan-500/30 to-transparent" />
                  {project.archFlow.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="flex items-start gap-4 relative"
                    >
                      <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-xs font-bold text-accent-cyan font-mono z-10">
                        {i + 1}
                      </div>
                      <div className="pt-1">
                        <p className="text-sm text-slate-300 leading-relaxed">{step}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tech stack */}
              <div>
                <h4 className="text-sm font-semibold text-accent-purple mb-4 uppercase tracking-[0.15em] flex items-center gap-2">
                  <span className="w-6 h-px bg-accent-purple/50" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-300 hover:bg-purple-500/15 transition-colors"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div>
                <h4 className="text-sm font-semibold text-emerald-400 mb-4 uppercase tracking-[0.15em] flex items-center gap-2">
                  <span className="w-6 h-px bg-emerald-500/50" />
                  Key Metrics
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {project.metrics.map((m, i) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/15 text-center"
                    >
                      <div className="text-xl font-bold text-emerald-400 mb-1">{m.value}</div>
                      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{m.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const featuredProjects = [
  {
    title: "X-SOC",
    subtitle: "Autonomous Predictive SIEM",
    tag: "Enterprise Security",
    description: "Real-time Security Information and Event Management system with autonomous AI triage. Processes >1,000 events per second with private LLM-powered threat analysis using local Ollama models.",
    highlights: [
      "Real-time ingestion of >1,000 EPS via high-throughput pipeline",
      "Private AI triage using local LLMs (Ollama) — zero data exfiltration",
      "Autonomous threat correlation and incident prioritization",
    ],
    techStack: ["Python", "FastAPI", "ClickHouse", "Milvus", "Redis", "Ollama", "Docker", "Kafka"],
    archFlow: [
      "Log sources feed into Kafka-based ingestion pipeline at >1,000 EPS",
      "Redis buffering layer handles burst traffic and deduplication",
      "ClickHouse OLAP engine stores and indexes normalized events",
      "Milvus vector DB enables semantic similarity search across logs",
      "Local Ollama LLM performs private AI triage and threat classification",
      "Autonomous correlation engine generates prioritized incidents",
      "Real-time dashboard with sub-second query response",
    ],
    metrics: [
      { value: ">1K", label: "EPS Throughput" },
      { value: "0", label: "Data Exfiltration" },
      { value: "<1s", label: "Query Latency" },
    ],
    gradient: "from-cyan-500 to-blue-500",
    color: "#00f0ff",
  },
  {
    title: "X-Connector",
    subtitle: "LLM-Powered API Agent",
    tag: "Autonomous Agent",
    description: "Intelligent autonomous agent that extracts structured JSON from API documentation. Uses Llama 3.3 for natural language understanding and Playwright for dynamic page parsing.",
    highlights: [
      "Autonomous extraction of JSON schemas from API documentation",
      "Llama 3.3 for intelligent document understanding",
      "Self-correcting pipeline with validation loops",
    ],
    techStack: ["Python", "Llama 3.3", "Ollama", "Playwright", "FastAPI", "JSON Schema"],
    archFlow: [
      "User provides API documentation URL or raw text input",
      "Playwright headless browser navigates and captures dynamic content",
      "Content extraction pipeline normalizes HTML to structured text",
      "Llama 3.3 (via Ollama) analyzes documentation for API schemas",
      "JSON extraction engine parses LLM output into valid schemas",
      "Self-correction loop validates and retries on malformed output",
      "Final validated JSON API specification output",
    ],
    metrics: [
      { value: "Auto", label: "Extraction Mode" },
      { value: "99%", label: "Schema Validity" },
      { value: "Local", label: "LLM Processing" },
    ],
    gradient: "from-purple-500 to-violet-500",
    color: "#8b5cf6",
  },
];

const openSourceProjects = [
  {
    title: "AI Phishing Detection",
    description: "National Qualifier (Phase 2) for Gov. of India AI Challenge. ML system for detecting phishing with ensemble methods.",
    badge: "🏆 Phase 2 Qualifier",
    badgeColor: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    techStack: ["Python", "Scikit-learn", "NLP", "XGBoost"],
    github: "https://github.com/YarraMahidhar24/AI-Phishing-Detection-System",
    color: "#f59e0b",
  },
  {
    title: "Job Fit AI",
    description: "LLM-powered candidate evaluation platform with AWS S3 integration. Automates resume parsing and skill matching.",
    badge: "Open Source",
    badgeColor: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
    techStack: ["Python", "FastAPI", "LLM", "AWS S3"],
    github: "https://github.com/YarraMahidhar24/JOB_FIT_AI",
    color: "#00f0ff",
  },
  {
    title: "CVD Detection",
    description: "97% accuracy cardiovascular disease prediction using ensemble ML. Full pipeline from preprocessing to deployment.",
    badge: "97% Accuracy",
    badgeColor: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    techStack: ["Python", "XGBoost", "Random Forest", "Pandas"],
    github: "https://github.com/YarraMahidhar24/Major-Project",
    color: "#10b981",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof featuredProjects)[0] | null>(null);
  const [hoveredFeatured, setHoveredFeatured] = useState<number | null>(null);

  return (
    <section id="projects" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="orb-cyan top-1/3 -left-60 opacity-30" />
      <div className="orb-purple bottom-1/4 -right-60 opacity-30" />

      <div ref={ref} className="section-container relative z-10">
        {/* Header */}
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
              <div className="w-2 h-2 rounded-full bg-accent-purple" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-purple animate-ping opacity-60" />
            </div>
            <span className="text-xs font-mono text-accent-purple tracking-[0.2em] uppercase">Portfolio</span>
          </motion.div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Project{" "}
            <span className="text-gradient-animated">Showcase</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-base sm:text-lg leading-relaxed">
            Systems I&apos;ve designed, built, and deployed
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold text-accent-cyan uppercase tracking-[0.2em] mb-8 flex items-center gap-3"
          >
            <span className="w-10 h-px bg-gradient-to-r from-accent-cyan to-transparent" />
            Featured Work
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan">
              Private
            </span>
          </motion.h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredProjects.map((proj, i) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredFeatured(i)}
                onMouseLeave={() => setHoveredFeatured(null)}
                className="relative group"
              >
                {/* Animated border glow */}
                <motion.div
                  className="absolute -inset-[1px] rounded-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${proj.color}30, transparent, ${proj.color}15)`,
                  }}
                />

                <div className="relative glass-card p-7 sm:p-8 flex flex-col h-full overflow-hidden">
                  {/* Animated top bar */}
                  <motion.div
                    className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r ${proj.gradient}`}
                    initial={{ width: "0%" }}
                    animate={{ width: hoveredFeatured === i ? "100%" : "40%" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />

                  {/* Corner glow */}
                  <div
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 blur-3xl"
                    style={{ background: `radial-gradient(circle, ${proj.color}15, transparent)` }}
                  />

                  <div className="mb-5">
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="tag-pill mb-4 inline-block cursor-default"
                    >
                      {proj.tag}
                    </motion.span>
                    <h4 className="text-2xl font-bold text-white mb-1.5 tracking-tight">{proj.title}</h4>
                    <p className="text-sm font-mono" style={{ color: `${proj.color}99` }}>{proj.subtitle}</p>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow">{proj.description}</p>

                  <ul className="space-y-2.5 mb-6">
                    {proj.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: proj.color }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.techStack.slice(0, 5).map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-white/[0.03] border border-white/[0.06] text-slate-500 hover:text-slate-300 transition-colors">{t}</span>
                    ))}
                    {proj.techStack.length > 5 && (
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-white/[0.03] border border-white/[0.06] text-slate-600">
                        +{proj.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setSelectedProject(proj); setModalOpen(true); }}
                    className="magnetic-glow self-start inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300"
                    style={{ color: proj.color }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    View Architecture
                    <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Open Source */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm font-semibold text-accent-purple uppercase tracking-[0.2em] mb-8 flex items-center gap-3"
          >
            <span className="w-10 h-px bg-gradient-to-r from-accent-purple to-transparent" />
            Open Source
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {openSourceProjects.map((proj, i) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                <motion.div
                  className="absolute -inset-[1px] rounded-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${proj.color}20, transparent, ${proj.color}10)`,
                  }}
                />
                <div className="relative glass-card p-6 flex flex-col h-full overflow-hidden">
                  {/* Top line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, ${proj.color}, transparent)` }}
                  />

                  <div className={`inline-flex self-start items-center px-3 py-1 rounded-full text-[10px] font-semibold border mb-5 ${proj.badgeColor}`}>
                    {proj.badge}
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2 tracking-tight">{proj.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5 flex-grow">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.techStack.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-white/[0.03] border border-white/[0.06] text-slate-500">{t}</span>
                    ))}
                  </div>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-line inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-all duration-300 pb-1"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    View on GitHub
                    <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ArchitectureModal isOpen={modalOpen} onClose={() => setModalOpen(false)} project={selectedProject} />
    </section>
  );
}
