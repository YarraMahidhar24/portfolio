"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experience = [
  {
    role: "AI Engineer",
    company: "Infoshare Soft Solutions",
    period: "Aug 2025 – Present",
    type: "Full-time",
    description: "Building autonomous AI agents and intelligent automation systems using both cloud and local LLMs. Rapidly adapting to new technologies to deliver production-ready AI solutions across security, data processing, and API automation domains.",
    achievements: [
      "Developed autonomous AI agents for real-time data processing and intelligent decision-making",
      "Built LLM-powered automation pipelines using both cloud APIs and local models (Ollama)",
      "Architected high-throughput data systems handling >1,000 events/sec with ClickHouse & Milvus",
      "Designed self-correcting agent workflows with RAG and prompt engineering patterns",
      "National Qualifier (Phase 2) — Gov. of India AI Challenge (company project)",
    ],
    tech: ["Python", "FastAPI", "Ollama", "LLM APIs", "ClickHouse", "Milvus", "Docker", "RAG"],
    color: "#00f0ff",
    gradient: "from-cyan-500 to-blue-500",
  },
];

const education = [
  {
    degree: "B.Tech in Computer Science (AI & ML)",
    institution: "Vel Tech University, Chennai",
    period: "2022 – 2026",
    cgpa: "CGPA: 8.2 / 10",
    highlights: [
      "Specialization in Artificial Intelligence and Machine Learning",
      "Major Project: Cardiovascular Disease Detection (97% accuracy)",
      "Published research on ensemble ML methods for healthcare diagnostics",
    ],
    color: "#8b5cf6",
  },
];

const certifications = [
  { name: "Python Programming", issuer: "HackerRank", icon: "🐍" },
  { name: "Machine Learning", issuer: "Infosys Springboard", icon: "🤖" },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-50" />
      <div className="orb-cyan bottom-0 left-1/4 opacity-20" />
      <div className="orb-purple top-1/3 -right-60 opacity-20" />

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
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-60" />
            </div>
            <span className="text-xs font-mono text-emerald-400 tracking-[0.2em] uppercase">Background</span>
          </motion.div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Experience &{" "}
            <span className="text-gradient-animated">Education</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Experience - takes 3 cols */}
          <div className="lg:col-span-3 space-y-8">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold text-accent-cyan uppercase tracking-[0.2em] mb-2 flex items-center gap-3"
            >
              <span className="w-10 h-px bg-gradient-to-r from-accent-cyan to-transparent" />
              Professional Experience
            </motion.h3>

            {experience.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                {/* Glow border on hover */}
                <motion.div
                  className="absolute -inset-[1px] rounded-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${exp.color}25, transparent, ${exp.color}10)` }}
                />

                <div className="relative glass-card p-7 sm:p-9 overflow-hidden">
                  {/* Top gradient line */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${exp.gradient} opacity-60`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <h4 className="text-xl font-bold text-white tracking-tight">{exp.role}</h4>
                      <p className="text-sm font-medium" style={{ color: exp.color }}>{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2.5 flex-shrink-0">
                      <span className="text-xs font-mono text-slate-500">{exp.period}</span>
                      <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">{exp.description}</p>

                  <ul className="space-y-3 mb-7">
                    {exp.achievements.map((a) => (
                      <li key={a} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: exp.color }} />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-xl text-[11px] font-mono bg-white/[0.03] border border-white/[0.06] text-slate-500 hover:text-slate-300 hover:border-white/[0.12] transition-all duration-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education + Certs - takes 2 cols */}
          <div className="lg:col-span-2 space-y-8">
            {/* Education */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm font-semibold text-accent-purple uppercase tracking-[0.2em] mb-6 flex items-center gap-3"
              >
                <span className="w-10 h-px bg-gradient-to-r from-accent-purple to-transparent" />
                Education
              </motion.h3>

              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative group"
                >
                  <motion.div
                    className="absolute -inset-[1px] rounded-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, ${edu.color}20, transparent)` }}
                  />
                  <div className="relative glass-card p-7 overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-violet-500 opacity-60`} />
                    <h4 className="text-base font-bold text-white mb-1.5 tracking-tight">{edu.degree}</h4>
                    <p className="text-sm font-medium text-accent-purple mb-2">{edu.institution}</p>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-xs font-mono text-slate-500">{edu.period}</span>
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan">
                        {edu.cgpa}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-sm font-semibold text-emerald-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3"
              >
                <span className="w-10 h-px bg-gradient-to-r from-emerald-500 to-transparent" />
                Certifications
              </motion.h3>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                    className="group glass-card p-5 flex items-center gap-4 hover:border-emerald-500/20 transition-all duration-300 cursor-default"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl"
                    >
                      {cert.icon}
                    </motion.div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{cert.name}</h4>
                      <p className="text-xs text-slate-500">{cert.issuer}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
