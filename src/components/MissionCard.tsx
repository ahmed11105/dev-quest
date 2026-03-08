"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Lock, Zap } from "lucide-react";

interface Mission {
  id: number;
  title: string;
  description: string;
  xp: number;
}

interface MissionCardProps {
  mission: Mission;
  levelId: number;
  completed: boolean;
  locked: boolean;
}

export default function MissionCard({
  mission,
  levelId,
  completed,
  locked,
}: MissionCardProps) {
  const cardContent = (
    <motion.div
      className={`relative rounded-xl border p-5 transition-colors ${
        completed
          ? "bg-slate-800 border-emerald-500/50"
          : locked
          ? "bg-slate-800/50 border-slate-700 opacity-60 cursor-not-allowed"
          : "bg-slate-800 border-cyan-500/30 hover:border-cyan-400/60"
      }`}
      whileHover={!locked ? { scale: 1.02, y: -2 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold mb-1 ${
              completed
                ? "text-emerald-400"
                : locked
                ? "text-slate-500"
                : "text-white"
            }`}
          >
            {mission.title}
          </h3>
          <p className="text-sm text-slate-400 line-clamp-2">
            {mission.description}
          </p>
        </div>
        <div className="flex-shrink-0 mt-1">
          {completed ? (
            <CheckCircle className="w-6 h-6 text-emerald-400" />
          ) : locked ? (
            <Lock className="w-5 h-5 text-slate-600" />
          ) : null}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <Zap className="w-4 h-4 text-cyan-400" />
        <span
          className={`text-sm font-medium ${
            locked ? "text-slate-600" : "text-cyan-400"
          }`}
        >
          {mission.xp} XP
        </span>
      </div>
    </motion.div>
  );

  if (locked) {
    return cardContent;
  }

  return (
    <Link href={`/level/${levelId}/mission/${mission.id}`}>
      {cardContent}
    </Link>
  );
}
