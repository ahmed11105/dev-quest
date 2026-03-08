"use client";

import { motion } from "framer-motion";

interface XPBarProps {
  currentXp: number;
  maxXp: number;
  level: number;
}

export default function XPBar({ currentXp, maxXp, level }: XPBarProps) {
  const percentage = Math.min((currentXp / maxXp) * 100, 100);
  const nearCompletion = percentage >= 80;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-cyan-400 tracking-wide">
          Level {level}
        </span>
        <span className="text-sm text-slate-300">
          {currentXp} / {maxXp} XP
        </span>
      </div>
      <div className="relative w-full h-4 bg-slate-900 rounded-full border border-slate-700 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 ${
            nearCompletion ? "shadow-[0_0_12px_rgba(34,211,238,0.6)]" : ""
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        {nearCompletion && (
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-500/20"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>
    </div>
  );
}
