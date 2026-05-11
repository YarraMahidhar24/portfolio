"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    name: "GitHub",
    url: "https://github.com/YarraMahidhar24",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
    ),
    color: "#f0f0f0",
    label: "YarraMahidhar24",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/mahidhar-yarra",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
    ),
    color: "#0a66c2",
    label: "mahidhar-yarra",
  },
  {
    name: "Email",
    url: "mailto:mahidharyarra@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
    ),
    color: "#00f0ff",
    label: "mahidharyarra@gmail.com",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-50" />
      <div className="orb-cyan top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div ref={ref} className="section-container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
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
              <span className="text-xs font-mono text-accent-cyan tracking-[0.2em] uppercase">Get in Touch</span>
            </motion.div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Let&apos;s Build{" "}
              <span className="text-gradient-animated">Together</span>
            </h2>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-12">
              Looking for an AI engineer who can ship production-ready agents,
              ML pipelines, and intelligent automation? Let&apos;s talk.
            </p>
          </motion.div>

          {/* Email CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-14"
          >
            <motion.a
              href="mailto:mahidharyarra@gmail.com"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="magnetic-glow inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-medium text-base text-accent-cyan transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              mahidharyarra@gmail.com
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </motion.a>
          </motion.div>

          {/* Social cards */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {socials.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.url}
                target={social.name !== "Email" ? "_blank" : undefined}
                rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group glass-card px-6 py-4 flex items-center gap-4 hover:border-white/[0.12] transition-all duration-300 w-full sm:w-auto"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-300 border border-white/[0.06]"
                  style={{ background: `${social.color}10` }}
                >
                  {social.icon}
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-500 font-mono">{social.name}</div>
                  <div className="text-sm text-slate-300 group-hover:text-white transition-colors">{social.label}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
