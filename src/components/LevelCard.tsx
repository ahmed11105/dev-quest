"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

interface Level {
  id: number;
  title: string;
  description: string;
  icon: string;
  requiredXp: number;
}

interface LevelCardProps {
  level: Level;
  userXp: number;
  completedMissions: number;
  totalMissions: number;
  isUnlocked: boolean;
}

export default function LevelCard({
  level,
  userXp,
  completedMissions,
  totalMissions,
  isUnlocked,
}: LevelCardProps) {
  const progressPercent =
    totalMissions > 0 ? (completedMissions / totalMissions) * 100 : 0;
  const allComplete = completedMissions === totalMissions && totalMissions > 0;

  const card = (
    <motion.div
      className={`relative rounded-xl border p-6 ${
        isUnlocked
          ? "bg-slate-800 border-slate-700 hover:border-cyan-500/50"
          : "bg-slate-800/40 border-slate-700/50 opacity-50 cursor-not-allowed"
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isUnlocked ? 1 : 0.5, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={isUnlocked ? { scale: 1.03, y: -4 } : {}}
    >
      {/* Icon and lock overlay */}
      <div className="flex items-center gap-4 mb-3">
        <div className="text-4xl">{level.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3
              className={`text-xl font-bold ${
                isUnlocked ? "text-white" : "text-slate-500"
              }`}
            >
              {level.title}
            </h3>
            {!isUnlocked && <Lock className="w-4 h-4 text-slate-600" />}
          </div>
          <p className="text-sm text-slate-400 line-clamp-2 mt-1">
            {level.description}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-slate-400">
            {completedMissions}/{totalMissions} missions
          </span>
          {allComplete && (
            <span className="text-emerald-400 font-medium">Complete</span>
          )}
        </div>
        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${
              allComplete
                ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                : "bg-gradient-to-r from-cyan-500 to-purple-500"
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          />
        </div>
      </div>

      {!isUnlocked && (
        <p className="text-xs text-slate-500 mt-3">
          Requires {level.requiredXp} XP to unlock
        </p>
      )}
    </motion.div>
  );

  if (!isUnlocked) {
    return card;
  }

  return <Link href={`/level/${level.id}`}>{card}</Link>;
}
