"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { levels } from "@/data/levels";
import { loadProgress, type LocalProgress } from "@/lib/progress";
import MissionCard from "@/components/MissionCard";
import XPBar from "@/components/XPBar";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, CheckCircle2, BookOpen, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function LevelPage() {
  const params = useParams();
  const levelId = Number(params.levelId);
  const level = levels.find((l) => l.id === levelId);
  const [progress, setProgress] = useState<LocalProgress | null>(null);

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  if (!level) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Level not found
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-cyan-400">
        Loading...
      </div>
    );
  }

  const isUnlocked = progress.totalXp >= level.requiredXp;
  const completedCount = level.missions.filter(
    (m) => progress.completedMissions[`${levelId}-${m.id}`]
  ).length;
  const bossCompleted = progress.completedBosses[`${levelId}`];
  const allMissionsComplete = completedCount === 5;
  const levelXp = completedCount * 100 + (bossCompleted ? 500 : 0);

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 pt-24 text-center">
          <Lock className="text-slate-600 mx-auto mb-4" size={64} />
          <h1 className="text-2xl font-bold text-slate-400 mb-2">
            Level Locked
          </h1>
          <p className="text-slate-500 mb-6">
            You need {level.requiredXp} XP to unlock this level. You have{" "}
            {progress.totalXp} XP.
          </p>
          <Link
            href="/"
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 pt-24 pb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Dashboard
        </Link>

        {/* Level Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">{level.icon}</div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-1">
                {level.title}
              </h1>
              <p className="text-slate-400 mb-3">{level.description}</p>
              <div className="bg-slate-800 rounded-lg p-3 mb-3">
                <p className="text-sm text-cyan-400 font-medium mb-1">
                  Learning Goal
                </p>
                <p className="text-sm text-slate-300">{level.learningGoal}</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-3">
                <p className="text-sm text-purple-400 font-medium mb-1">
                  Why This Matters
                </p>
                <p className="text-sm text-slate-300">
                  {level.realWorldExplanation}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <XPBar currentXp={levelXp} maxXp={1000} level={levelId} />
          </div>

          {/* Reference Links */}
          {level.referenceLinks.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={16} className="text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">
                  Official Documentation
                </span>
                <span className="text-xs text-slate-500 ml-1">
                  — verify everything you learn here
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {level.referenceLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 px-3 py-1.5 rounded-full transition-colors"
                  >
                    <ExternalLink size={10} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Missions */}
        <h2 className="text-lg font-bold text-white mb-4">Missions</h2>
        <div className="space-y-3 mb-8">
          {level.missions.map((mission, index) => {
            const prevCompleted =
              index === 0 ||
              progress.completedMissions[
                `${levelId}-${level.missions[index - 1].id}`
              ];
            return (
              <MissionCard
                key={mission.id}
                mission={mission}
                levelId={levelId}
                completed={
                  !!progress.completedMissions[`${levelId}-${mission.id}`]
                }
                locked={!prevCompleted}
              />
            );
          })}
        </div>

        {/* Boss Challenge */}
        <h2 className="text-lg font-bold text-white mb-4">Boss Challenge</h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {allMissionsComplete ? (
            <Link href={`/level/${levelId}/boss`}>
              <div
                className={`border rounded-2xl p-6 transition-all cursor-pointer ${
                  bossCompleted
                    ? "bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-400"
                    : "bg-purple-500/10 border-purple-500/30 hover:border-purple-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  {bossCompleted ? (
                    <CheckCircle2 className="text-emerald-400" size={24} />
                  ) : (
                    <Shield className="text-purple-400" size={24} />
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {level.bossChallenge.title}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {level.bossChallenge.description}
                    </p>
                  </div>
                  <div className="ml-auto text-right">
                    <span
                      className={`text-lg font-bold ${
                        bossCompleted ? "text-emerald-400" : "text-purple-400"
                      }`}
                    >
                      {bossCompleted ? "Defeated" : `${level.bossChallenge.xp} XP`}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ) : (
            <div className="border border-slate-700 rounded-2xl p-6 bg-slate-900/50 opacity-60">
              <div className="flex items-center gap-3">
                <Lock className="text-slate-500" size={24} />
                <div>
                  <h3 className="text-lg font-bold text-slate-400">
                    {level.bossChallenge.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    Complete all 5 missions to unlock the boss challenge
                  </p>
                </div>
                <div className="ml-auto">
                  <span className="text-lg font-bold text-slate-500">
                    {level.bossChallenge.xp} XP
                  </span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
