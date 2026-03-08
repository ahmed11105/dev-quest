"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { levels } from "@/data/levels";
import {
  loadProgress,
  completeBoss,
  submitPortfolioProject,
  validateCode,
  type LocalProgress,
} from "@/lib/progress";
import CodeEditor from "@/components/CodeEditor";
import OutputPanel from "@/components/OutputPanel";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  RotateCcw,
  Shield,
  BookOpen,
  ExternalLink,
  Rocket,
  Globe,
  Link2,
  Play,
} from "lucide-react";
import { runCode, type RunResult } from "@/lib/codeRunner";
import { motion, AnimatePresence } from "framer-motion";
import { playBossDefeat, playFail, playClick, playSuccess, playLevelUp } from "@/lib/sounds";
import { fireBossConfetti, fireProjectConfetti, fireLevelUpConfetti } from "@/lib/confetti";
import { useAchievements } from "@/lib/useAchievements";
import VictoryOverlay from "@/components/VictoryOverlay";
import LevelUpOverlay from "@/components/LevelUpOverlay";
import AchievementToast from "@/components/AchievementToast";

export default function BossPage() {
  const params = useParams();
  const router = useRouter();
  const levelId = Number(params.levelId);

  const level = levels.find((l) => l.id === levelId);
  const boss = level?.bossChallenge;

  const [progress, setProgress] = useState<LocalProgress | null>(null);
  const [code, setCode] = useState("");
  const [result, setResult] = useState<"success" | "fail" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);
  const [projectUrl, setProjectUrl] = useState("");
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [projectError, setProjectError] = useState("");
  const [showVictory, setShowVictory] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [previousLevel, setPreviousLevel] = useState(0);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const { currentToast, dismissToast, checkAchievements } = useAchievements();

  useEffect(() => {
    if (!boss) return;
    loadProgress().then((p) => {
      setProgress(p);
      const key = `${levelId}`;
      if (p.completedBosses[key]) {
        setAlreadyCompleted(true);
        setCode(p.codeSubmissions[`boss-${key}`] || boss.solution);
      } else {
        setCode(boss.starterCode);
      }
      if (p.projectUrls[key]) {
        setProjectUrl(p.projectUrls[key]);
        setProjectSubmitted(true);
      }
    });
  }, [levelId, boss]);

  if (!level || !boss) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Boss not found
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

  async function handleRun() {
    setIsRunning(true);
    setResult(null);
    try {
      const result = await runCode(code);
      setRunResult(result);
      setHasRun(true);
    } finally {
      setIsRunning(false);
    }
  }

  async function handleSubmit() {
    if (!boss || !progress) return;

    // Run code first
    setIsRunning(true);
    setResult(null);
    let execResult: RunResult;
    try {
      execResult = await runCode(code);
      setRunResult(execResult);
      setHasRun(true);
    } finally {
      setIsRunning(false);
    }

    if (!execResult.success) {
      setResult("fail");
      playFail();
      return;
    }

    const isValid = validateCode(code, boss.validationKeywords);
    if (!isValid) {
      setResult("fail");
      playFail();
      return;
    }

    setResult("success");
    playBossDefeat();
    if (!alreadyCompleted) {
      setPreviousLevel(progress.currentLevel);
      const updated = await completeBoss(levelId, code, boss.xp);
      setProgress(updated);
      setAlreadyCompleted(true);
      fireBossConfetti();
      setShowVictory(true);
      checkAchievements(updated);

      if (updated.currentLevel > progress.currentLevel) {
        setTimeout(() => {
          playLevelUp();
          fireLevelUpConfetti();
          setShowLevelUp(true);
        }, 2500);
      }
    }
  }

  function handleReset() {
    if (!boss) return;
    setCode(boss.starterCode);
    setResult(null);
    setRunResult(null);
    setHasRun(false);
  }

  async function handleProjectSubmit() {
    if (!boss?.portfolioProject) return;
    setProjectError("");

    const trimmed = projectUrl.trim();
    if (!trimmed) {
      setProjectError("Please enter your deployed project URL.");
      return;
    }

    try {
      new URL(trimmed);
    } catch {
      setProjectError("Please enter a valid URL (e.g., https://your-project.vercel.app).");
      return;
    }

    const updated = await submitPortfolioProject(
      levelId,
      trimmed,
      boss.portfolioProject.xp
    );
    setProgress(updated);
    setProjectSubmitted(true);
    playSuccess();
    fireProjectConfetti();
    checkAchievements(updated);
  }

  const nextLevel = levels.find((l) => l.id === levelId + 1);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-24 pb-12">
        <Link
          href={`/level/${levelId}`}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to {level.title}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Boss Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-purple-500/10 to-slate-900 border border-purple-500/30 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Shield className="text-purple-400" size={20} />
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  Boss Challenge
                </span>
                <span className="text-xs font-medium text-yellow-400 bg-yellow-500/10 px-2 py-1 rounded ml-auto">
                  {boss.xp} XP
                </span>
                {alreadyCompleted && (
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded flex items-center gap-1">
                    <CheckCircle2 size={12} /> Defeated
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold text-white mb-4">
                {boss.title}
              </h1>

              {/* Briefing - teaches the concept */}
              {boss.briefing && (
                <div className="mb-4 bg-purple-500/5 border border-purple-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen size={14} className="text-purple-400" />
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                      Boss Briefing
                    </span>
                  </div>
                  <div className="text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                    {boss.briefing}
                  </div>
                </div>
              )}

              <p className="text-slate-300 whitespace-pre-line">
                {boss.description}
              </p>

              {/* Hint */}
              <div className="mt-6">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  <Lightbulb size={16} />
                  {showHint ? "Hide Hint" : "Stuck? Get a Hint"}
                </button>
                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3"
                    >
                      <p className="text-sm text-yellow-200">
                        Think about how each mission skill combines. Review your completed missions for reference. Break the problem into small pieces.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Solution */}
              <div className="mt-3">
                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-400 transition-colors"
                >
                  <Eye size={16} />
                  {showSolution ? "Hide Solution" : "Show Solution"}
                </button>
                <AnimatePresence>
                  {showSolution && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 bg-slate-800 rounded-lg p-3 overflow-auto max-h-96"
                    >
                      <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono">
                        {boss.solution}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Reference Links */}
              {level.referenceLinks.length > 0 && (
                <div className="mt-5 pt-4 border-t border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen size={14} className="text-emerald-400" />
                    <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">
                      Verify What You Learn
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {level.referenceLinks.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-slate-400 hover:text-purple-300 transition-colors group"
                      >
                        <ExternalLink size={10} className="flex-shrink-0 opacity-50 group-hover:opacity-100" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Portfolio Project */}
            {boss.portfolioProject && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 bg-gradient-to-br from-amber-500/10 to-slate-900 border border-amber-500/30 rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Rocket className="text-amber-400" size={20} />
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Portfolio Project
                  </span>
                  <span className="text-xs font-medium text-amber-300 bg-amber-500/10 px-2 py-1 rounded ml-auto">
                    +{boss.portfolioProject.xp} XP
                  </span>
                  {projectSubmitted && (
                    <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded flex items-center gap-1">
                      <CheckCircle2 size={12} /> Submitted
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-white mb-2">
                  {boss.portfolioProject.title}
                </h2>

                <p className="text-sm text-slate-300 mb-4">
                  {boss.portfolioProject.description}
                </p>

                <div className="mb-4">
                  <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                    Requirements
                  </h3>
                  <ul className="space-y-1.5">
                    {boss.portfolioProject.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <CheckCircle2 size={12} className="flex-shrink-0 mt-0.5 text-amber-500/50" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4 bg-slate-800/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Globe size={12} className="text-cyan-400" />
                    <span className="text-xs font-medium text-cyan-400">
                      Deployment Instructions
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {boss.portfolioProject.deploymentInstructions}
                  </p>
                </div>

                {/* URL Submission */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Link2 size={14} className="text-amber-400" />
                    <span className="text-sm font-medium text-white">
                      Submit Your Deployed URL
                    </span>
                  </div>

                  {projectSubmitted ? (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
                      <p className="text-sm text-emerald-400 font-medium mb-1">
                        Project submitted!
                      </p>
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-cyan-400 hover:text-cyan-300 underline break-all"
                      >
                        {projectUrl}
                      </a>
                    </div>
                  ) : (
                    <>
                      <input
                        type="url"
                        value={projectUrl}
                        onChange={(e) => setProjectUrl(e.target.value)}
                        placeholder="https://your-project.vercel.app"
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                      {projectError && (
                        <p className="text-xs text-red-400">{projectError}</p>
                      )}
                      <button
                        onClick={() => {
                          playClick();
                          handleProjectSubmit();
                        }}
                        disabled={!alreadyCompleted}
                        className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
                      >
                        {alreadyCompleted
                          ? "Submit Project"
                          : "Defeat the Boss First"}
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Code Editor */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-900 border border-purple-500/20 rounded-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-purple-500/5">
                <span className="text-sm font-medium text-purple-300">
                  Boss Arena
                </span>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              </div>

              <CodeEditor
                defaultValue={code}
                onChange={(val) => setCode(val || "")}
              />

              <div className="p-3 border-t border-slate-700 flex items-center gap-2">
                <button
                  onClick={() => {
                    playClick();
                    handleRun();
                  }}
                  disabled={isRunning}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                >
                  <Play size={14} />
                  {isRunning ? "Running..." : "Run Code"}
                </button>
                <button
                  onClick={() => {
                    playClick();
                    handleSubmit();
                  }}
                  disabled={isRunning}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-800 text-white font-bold py-2.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                >
                  Fight the Boss
                </button>
              </div>
            </motion.div>

            {/* Output Panel */}
            <div className="mt-3">
              <OutputPanel
                output={runResult?.output || []}
                errors={runResult?.errors || []}
                isRunning={isRunning}
                hasRun={hasRun}
              />
            </div>

            {/* Fail Result */}
            <AnimatePresence>
              {result === "fail" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 rounded-2xl p-6 border bg-red-500/10 border-red-500/30"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ x: [0, -4, 4, -4, 4, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <XCircle
                        className="text-red-400 mx-auto mb-2"
                        size={32}
                      />
                    </motion.div>
                    <h3 className="text-lg font-bold text-red-400 mb-1">
                      The Boss Stands Strong
                    </h3>
                    <p className="text-sm text-slate-300">
                      Review your code carefully. Make sure you have used all the skills from this level.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Already completed re-submission */}
            <AnimatePresence>
              {result === "success" && alreadyCompleted && !showVictory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 rounded-2xl p-6 border bg-emerald-500/10 border-emerald-500/30"
                >
                  <div className="text-center">
                    <CheckCircle2
                      className="text-emerald-400 mx-auto mb-2"
                      size={32}
                    />
                    <h3 className="text-lg font-bold text-emerald-400 mb-1">
                      Already Defeated
                    </h3>
                    {nextLevel ? (
                      <Link
                        href={`/level/${nextLevel.id}`}
                        className="inline-block mt-3 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg text-sm transition-colors"
                      >
                        Advance to {nextLevel.title}
                      </Link>
                    ) : (
                      <Link
                        href="/"
                        className="inline-block mt-3 bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg text-sm transition-colors"
                      >
                        View Your Journey
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Victory Overlay */}
      <VictoryOverlay
        show={showVictory}
        type="boss"
        xpEarned={boss.xp}
        title="Boss Defeated!"
        subtitle={`You have mastered ${level.title}!`}
        onContinue={() => {
          setShowVictory(false);
          if (!showLevelUp) {
            if (nextLevel) {
              router.push(`/level/${nextLevel.id}`);
            } else {
              router.push("/");
            }
          }
        }}
      />

      {/* Level Up Overlay */}
      <LevelUpOverlay
        show={showLevelUp}
        newLevel={progress?.currentLevel ?? previousLevel + 1}
        onDone={() => {
          setShowLevelUp(false);
          if (nextLevel) {
            router.push(`/level/${nextLevel.id}`);
          } else {
            router.push("/");
          }
        }}
      />

      {/* Achievement Toast */}
      <AchievementToast achievement={currentToast} onDone={dismissToast} />
    </div>
  );
}
