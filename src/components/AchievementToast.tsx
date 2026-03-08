"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Award } from "lucide-react";

interface AchievementToastProps {
  achievement: { title: string; description: string; icon: string } | null;
  onDone: () => void;
}

export default function AchievementToast({
  achievement,
  onDone,
}: AchievementToastProps) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          onAnimationComplete={(def) => {
            if (def === "exit") return;
            setTimeout(onDone, 3500);
          }}
          className="fixed top-20 right-4 z-[100] max-w-xs"
        >
          <div className="relative bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/50 rounded-xl p-4 backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.2)]">
            {/* Shine sweep */}
            <motion.div
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-amber-400/10 to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ duration: 1, delay: 0.3 }}
            />

            <div className="flex items-center gap-3 relative">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <motion.span
                  className="text-2xl"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    damping: 10,
                    stiffness: 200,
                    delay: 0.2,
                  }}
                >
                  {achievement.icon}
                </motion.span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Award size={12} className="text-amber-400" />
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                    Achievement Unlocked
                  </span>
                </div>
                <p className="text-sm font-bold text-white truncate">
                  {achievement.title}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {achievement.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
