"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Sparkles, ChevronRight } from "lucide-react";

interface VictoryOverlayProps {
  show: boolean;
  type: "mission" | "boss";
  xpEarned: number;
  title: string;
  subtitle?: string;
  onContinue: () => void;
}

function AnimatedXP({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target <= 0) return;
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}</span>;
}

export default function VictoryOverlay({
  show,
  type,
  xpEarned,
  title,
  subtitle,
  onContinue,
}: VictoryOverlayProps) {
  const isBoss = type === "boss";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />

          {/* Screen flash */}
          {isBoss && (
            <motion.div
              className="absolute inset-0 bg-amber-400/30"
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}

          {/* Radial glow */}
          <motion.div
            className={`absolute w-[500px] h-[500px] rounded-full ${
              isBoss
                ? "bg-amber-500/10"
                : "bg-cyan-500/10"
            }`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ filter: "blur(80px)" }}
          />

          {/* Content card */}
          <motion.div
            className="relative z-10 text-center max-w-md mx-4"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
          >
            {/* Floating particles */}
            {isBoss && (
              <>
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-amber-400 rounded-full"
                    initial={{
                      x: 0,
                      y: 0,
                      opacity: 0,
                    }}
                    animate={{
                      x: (Math.random() - 0.5) * 300,
                      y: (Math.random() - 0.5) * 300,
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: 0.3 + i * 0.15,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                    style={{ left: "50%", top: "50%" }}
                  />
                ))}
              </>
            )}

            {/* Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 10, stiffness: 150, delay: 0.2 }}
              className="mb-4"
            >
              {isBoss ? (
                <div className="relative inline-block">
                  <Shield size={72} className="text-amber-400" />
                  <motion.div
                    className="absolute inset-0"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Shield
                      size={72}
                      className="text-amber-400"
                      style={{ filter: "blur(8px)" }}
                    />
                  </motion.div>
                </div>
              ) : (
                <div className="relative inline-block">
                  <Sparkles size={56} className="text-cyan-400" />
                  <motion.div
                    className="absolute inset-0"
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles
                      size={56}
                      className="text-cyan-400"
                      style={{ filter: "blur(6px)" }}
                    />
                  </motion.div>
                </div>
              )}
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className={`text-3xl font-black mb-2 ${
                isBoss ? "text-amber-400" : "text-cyan-400"
              }`}
            >
              {title}
            </motion.h2>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="text-slate-300 mb-4"
              >
                {subtitle}
              </motion.p>
            )}

            {/* XP earned */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className={`inline-block px-6 py-3 rounded-xl mb-6 ${
                isBoss
                  ? "bg-amber-500/20 border border-amber-500/40"
                  : "bg-cyan-500/20 border border-cyan-500/40"
              }`}
            >
              <span
                className={`text-4xl font-black ${
                  isBoss ? "text-amber-400" : "text-cyan-400"
                }`}
              >
                +<AnimatedXP target={xpEarned} />
              </span>
              <span className="text-sm text-slate-400 ml-2">XP</span>
            </motion.div>

            {/* Continue button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <button
                onClick={onContinue}
                className={`group flex items-center gap-2 mx-auto px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                  isBoss
                    ? "bg-amber-500 hover:bg-amber-400 text-black hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]"
                    : "bg-cyan-500 hover:bg-cyan-400 text-black hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                }`}
              >
                Continue
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
