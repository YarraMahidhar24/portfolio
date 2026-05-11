"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function TypeWriter({ texts, className }: { texts: string[]; className?: string }) {
  const [currentText, setCurrentText] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIdx < texts[textIdx].length) {
          setCurrentText(texts[textIdx].slice(0, charIdx + 1));
          setCharIdx(charIdx + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIdx > 0) {
          setCurrentText(texts[textIdx].slice(0, charIdx - 1));
          setCharIdx(charIdx - 1);
        } else {
          setIsDeleting(false);
          setTextIdx((textIdx + 1) % texts.length);
        }
      }
    }, isDeleting ? 30 : 80);
    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, textIdx, texts]);

  return (
    <span className={className}>
      {currentText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="text-accent-cyan"
      >
        |
      </motion.span>
    </span>
  );
}

function StatCard({
  stat,
  index,
  scrollYProgress,
}: {
  stat: { value: string; label: string; sublabel: string; icon: string };
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Gate split: cards 0,1 go left; cards 2,3 go right
  const isLeft = index < 2;
  const distance = index === 0 || index === 3 ? 350 : 180;
  const xDir = isLeft ? -distance : distance;

  const x = useTransform(scrollYProgress, [0.25, 0.65], [0, xDir]);
  const scale = useTransform(scrollYProgress, [0.25, 0.65], [1, 0.5]);
  const cardOpacity = useTransform(scrollYProgress, [0.25, 0.6], [1, 0]);
  const rotate = useTransform(scrollYProgress, [0.25, 0.65], [0, isLeft ? -12 : 12]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 1.5 + index * 0.1 }}
      style={{ x, scale, opacity: cardOpacity, rotate }}
      whileHover={{ y: -4 }}
      className="glass-panel p-5 text-center group hover:border-accent-cyan/15 transition-colors duration-300 cursor-default will-change-transform"
    >
      <div className="text-lg mb-2">{stat.icon}</div>
      <div className="text-2xl sm:text-3xl font-bold font-display text-gradient-cyan mb-1">
        {stat.value}
      </div>
      <div className="text-sm font-medium text-slate-300 mb-0.5">
        {stat.label}
      </div>
      <div className="text-xs text-slate-500">{stat.sublabel}</div>
    </motion.div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const stats = [
    { value: "1,000+", label: "EPS Processed", sublabel: "Real-time", icon: "📡" },
    { value: "97%", label: "ML Accuracy", sublabel: "CVD Detection", icon: "🎯" },
    { value: "Phase 2", label: "National Qualifier", sublabel: "Gov. of India", icon: "🏆" },
    { value: "8.2", label: "CGPA", sublabel: "B.Tech CS (AI/ML)", icon: "🎓" },
  ];

  const roles = [
    "AI Agents",
    "LLM Automations",
    "ML Pipelines",
    "RAG Systems",
    "Security Platforms",
  ];

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-x-clip">
      <div className="absolute inset-0 grid-bg" />

      {/* Ambient orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="orb-cyan -top-40 -right-40"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="orb-purple -bottom-40 -left-40"
      />
      <motion.div
        animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/[0.04] blur-[60px] pointer-events-none"
      />

      {/* Scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none z-10"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,240,255,0.3), transparent)" }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Side system status */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute right-4 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-3 z-20"
      >
        {[
          { label: "SYS", status: "ONLINE", color: "bg-emerald-400" },
          { label: "AI", status: "READY", color: "bg-cyan-400" },
          { label: "SEC", status: "ARMED", color: "bg-amber-400" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.2 + i * 0.15 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${s.color} animate-pulse`} />
            <span className="text-[9px] font-mono text-slate-500 tracking-wider">
              {s.label}: {s.status}
            </span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div style={{ y }} className="relative z-10 section-container pb-10">
        {/* Main content - fades on scroll */}
        <motion.div style={{ opacity: contentOpacity }} className="max-w-5xl mx-auto text-center">
          {/* Top badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-cyan animate-ping opacity-75" />
              </div>
              <span className="text-xs font-mono text-slate-400 tracking-wider uppercase">
                AI/ML Engineer
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-xs font-mono text-emerald-400/80">Open to Work</span>
            </div>
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
          >
            <motion.span
              className="inline-block text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Mahidhar
            </motion.span>
            <br />
            <motion.span
              className="inline-block text-gradient-cyan"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Yarra
            </motion.span>
          </motion.h1>

          {/* Typewriter subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mb-6"
          >
            <p className="text-base sm:text-lg font-mono text-slate-500 max-w-2xl mx-auto">
              <span className="text-accent-cyan/70">&gt;</span> Architecting{" "}
              <TypeWriter texts={roles} className="text-slate-300" />
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="text-sm text-slate-500 max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Building autonomous agents and high-throughput security systems
            that process thousands of events per second with private AI inference.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <a href="#projects" className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-medium text-sm overflow-hidden transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 group-hover:from-cyan-500/30 group-hover:via-blue-500/30 group-hover:to-purple-500/30 transition-all duration-500" />
              <div className="absolute inset-[1px] rounded-[11px] bg-[#030712]/90" />
              <span className="relative z-10 flex items-center gap-2 text-accent-cyan">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
                View Projects
                <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-slate-400 hover:text-white border border-white/[0.06] hover:border-white/[0.12] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              Get in Touch
            </a>
          </motion.div>
        </motion.div>

        {/* Stats grid — Gate Split on scroll */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.label}
                stat={stat}
                index={i}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          style={{ opacity: contentOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-slate-600 tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-accent-cyan/50" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
