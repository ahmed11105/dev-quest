"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpCircle } from "lucide-react";

interface LevelUpOverlayProps {
  show: boolean;
  newLevel: number;
  onDone: () => void;
}

export default function LevelUpOverlay({
  show,
  newLevel,
  onDone,
}: LevelUpOverlayProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[95] flex items-center justify-center pointer-events-auto"
          onClick={onDone}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />

          {/* Expanding ring */}
          <motion.div
            className="absolute w-32 h-32 rounded-full border-4 border-cyan-400/50"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <motion.div
            className="absolute w-32 h-32 rounded-full border-4 border-purple-400/50"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.15 }}
          />

          {/* Center content */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              damping: 12,
              stiffness: 200,
              delay: 0.2,
            }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowUpCircle size={64} className="text-cyan-400 mx-auto mb-4" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-2"
            >
              Level Up
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="text-8xl font-black bg-gradient-to-b from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            >
              {newLevel}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-slate-400 mt-4 text-sm"
            >
              Tap anywhere to continue
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
