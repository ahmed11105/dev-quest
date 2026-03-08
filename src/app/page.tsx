"use client";

import { useEffect, useState } from "react";
import { levels } from "@/data/levels";
import { loadProgress, type LocalProgress } from "@/lib/progress";
import LevelCard from "@/components/LevelCard";
import XPBar from "@/components/XPBar";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Trophy, Flame, Target, Lock } from "lucide-react";
import { getAllAchievements } from "@/lib/useAchievements";

export default function Dashboard() {
  const [progress, setProgress] = useState<LocalProgress | null>(null);

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  if (!progress) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-cyan-400 text-lg">Loading Dev Quest...</div>
      </div>
    );
  }

  const allAchievements = getAllAchievements();
  const unlockedCount = allAchievements.filter((a) => a.unlocked).length;

  const totalPossibleXp = levels.length * 1000;
  const completedMissionsTotal = Object.keys(progress.completedMissions).length;
  const completedBossesTotal = Object.keys(progress.completedBosses).length;
  const totalMissions = levels.length * 5;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 pt-24 pb-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Dev Quest</h1>
          <p className="text-slate-400 text-lg">
            Master full-stack web development through missions and challenges
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <Trophy className="text-yellow-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-white">
              {progress.totalXp}
            </div>
            <div className="text-xs text-slate-400">Total XP</div>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <Target className="text-cyan-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-white">
              {completedMissionsTotal}/{totalMissions}
            </div>
            <div className="text-xs text-slate-400">Missions</div>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <Flame className="text-red-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-white">
              {completedBossesTotal}/{levels.length}
            </div>
            <div className="text-xs text-slate-400">Bosses Defeated</div>
          </div>
        </motion.div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <XPBar
            currentXp={progress.totalXp}
            maxXp={totalPossibleXp}
            level={progress.currentLevel}
          />
        </motion.div>

        {/* Level Map */}
        <h2 className="text-lg font-bold text-white mb-4">Level Map</h2>
        <div className="space-y-4">
          {levels.map((level, index) => {
            const completedMissions = level.missions.filter(
              (m) => progress.completedMissions[`${level.id}-${m.id}`]
            ).length;
            const bossComplete = progress.completedBosses[`${level.id}`];

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <LevelCard
                  level={level}
                  userXp={progress.totalXp}
                  completedMissions={
                    completedMissions + (bossComplete ? 1 : 0)
                  }
                  totalMissions={6}
                  isUnlocked={progress.totalXp >= level.requiredXp}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Achievements</h2>
            <span className="text-sm text-slate-400">
              {unlockedCount}/{allAchievements.length} unlocked
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {allAchievements.map(({ achievement, unlocked }) => (
              <div
                key={achievement.id}
                className={`relative rounded-xl border p-3 text-center transition-all ${
                  unlocked
                    ? "bg-slate-900 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.1)]"
                    : "bg-slate-900/50 border-slate-700/50 opacity-50"
                }`}
              >
                <div className="text-2xl mb-1">
                  {unlocked ? achievement.icon : <Lock size={20} className="mx-auto text-slate-600" />}
                </div>
                <div className={`text-xs font-bold ${unlocked ? "text-white" : "text-slate-500"}`}>
                  {unlocked ? achievement.title : "???"}
                </div>
                {unlocked && (
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {achievement.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-slate-500">
            Tip: Sign up to save your progress across devices. Your progress
            also saves locally in your browser.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
