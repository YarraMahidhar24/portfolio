"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function ClickEffect() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    // Only trigger on interactive elements (links, buttons, nav)
    const isInteractive =
      target.closest("a") ||
      target.closest("button") ||
      target.closest("nav") ||
      target.tagName === "A" ||
      target.tagName === "BUTTON";

    if (!isInteractive) return;

    const id = Date.now();
    setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 800);
  }, []);

  useEffect(() => {
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [handleClick]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute"
            style={{
              left: ripple.x - 30,
              top: ripple.y - 30,
              width: 60,
              height: 60,
            }}
          >
            {/* Outer ring */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0.8 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-cyan-400/40"
            />
            {/* Inner glow dot */}
            <motion.div
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 m-auto w-3 h-3 rounded-full bg-cyan-400/60 blur-sm"
            />
            {/* Flash */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0.7 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0 m-auto w-4 h-4 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(0,240,255,0.4), transparent)",
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
