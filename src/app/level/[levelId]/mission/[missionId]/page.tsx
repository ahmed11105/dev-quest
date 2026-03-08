"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { levels } from "@/data/levels";
import {
  loadProgress,
  completeMission,
  completeTutorial,
  validateCode,
  type LocalProgress,
} from "@/lib/progress";
import CodeEditor from "@/components/CodeEditor";
import OutputPanel from "@/components/OutputPanel";
import Tutorial from "@/components/Tutorial";
import { runCode, type RunResult } from "@/lib/codeRunner";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  RotateCcw,
  BookOpen,
  ExternalLink,
  Bot,
  UserPen,
  MessageCircleQuestion,
  Target,
  Play,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { playSuccess, playFail, playClick } from "@/lib/sounds";
import { fireMissionConfetti } from "@/lib/confetti";
import { useAchievements } from "@/lib/useAchievements";
import VictoryOverlay from "@/components/VictoryOverlay";
import AchievementToast from "@/components/AchievementToast";

export default function MissionPage() {
  const params = useParams();
  const router = useRouter();
  const levelId = Number(params.levelId);
  const missionId = Number(params.missionId);

  const level = levels.find((l) => l.id === levelId);
  const mission = level?.missions.find((m) => m.id === missionId);

  const [progress, setProgress] = useState<LocalProgress | null>(null);
  const [code, setCode] = useState("");
  const [result, setResult] = useState<"success" | "fail" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [tutorialDone, setTutorialDone] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const { currentToast, dismissToast, checkAchievements } = useAchievements();

  useEffect(() => {
    if (!mission) return;
    loadProgress().then((p) => {
      setProgress(p);
      const key = `${levelId}-${missionId}`;
      if (p.completedMissions[key]) {
        setAlreadyCompleted(true);
        setCode(p.codeSubmissions[key] || mission.solution);
        setTutorialDone(true);
      } else if (p.completedTutorials[key]) {
        setTutorialDone(true);
        setCode(mission.starterCode);
      } else if (!mission.tutorial || mission.tutorial.length === 0) {
        setTutorialDone(true);
        setCode(mission.starterCode);
      } else {
        setCode(mission.starterCode);
      }
    });
  }, [levelId, missionId, mission]);

  function handleTutorialComplete() {
    completeTutorial(levelId, missionId);
    setTutorialDone(true);
  }

  if (!level || !mission) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Mission not found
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
    if (!mission) return;

    // First, run the code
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

    // Code must execute without errors
    if (!execResult.success) {
      setResult("fail");
      playFail();
      return;
    }

    // Also check keywords for structural validation
    const hasKeywords = validateCode(code, mission.validationKeywords);
    if (!hasKeywords) {
      setResult("fail");
      playFail();
      return;
    }

    // Both passed — success!
    setResult("success");
    playSuccess();
    if (!alreadyCompleted) {
      const updated = await completeMission(
        levelId,
        missionId,
        code,
        mission.xp
      );
      setProgress(updated);
      setAlreadyCompleted(true);
      fireMissionConfetti();
      setShowVictory(true);
      checkAchievements(updated);
    }
  }

  function handleReset() {
    if (!mission) return;
    setCode(mission.starterCode);
    setResult(null);
    setRunResult(null);
    setHasRun(false);
    setShowHint(false);
    setShowSolution(false);
  }

  const nextMission = level.missions.find((m) => m.id === missionId + 1);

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

        {/* Tutorial Phase */}
        {!tutorialDone && mission.tutorial && mission.tutorial.length > 0 && (
          <div className="max-w-3xl mx-auto">
            <Tutorial
              steps={mission.tutorial}
              onComplete={handleTutorialComplete}
              missionTitle={mission.title}
            />
          </div>
        )}

        {/* Mission Phase */}
        {tutorialDone && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Mission Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">
                  Mission {missionId}
                </span>
                <span className="text-xs font-medium text-purple-400 bg-purple-500/10 px-2 py-1 rounded">
                  {mission.xp} XP
                </span>
                {alreadyCompleted && (
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded flex items-center gap-1">
                    <CheckCircle2 size={12} /> Completed
                  </span>
                )}
              </div>

              <h1 className="text-xl font-bold text-white mt-3 mb-3">
                {mission.title}
              </h1>

              {/* Briefing - teaches the concept */}
              {mission.briefing && (
                <div className="mb-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen size={14} className="text-cyan-400" />
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                      Mission Briefing
                    </span>
                  </div>
                  <div className="text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                    {mission.briefing}
                  </div>
                </div>
              )}

              {/* Challenge */}
              <div className="prose prose-invert prose-sm max-w-none">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={14} className="text-purple-400" />
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                    Your Challenge
                  </span>
                </div>
                <p className="text-slate-300 whitespace-pre-line">
                  {mission.description}
                </p>
              </div>

              {/* Hint */}
              <div className="mt-4">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  <Lightbulb size={16} />
                  {showHint ? "Hide Hint" : "Need a Hint?"}
                </button>
                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3"
                    >
                      <p className="text-sm text-yellow-200">{mission.hint}</p>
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
                      className="mt-2 bg-slate-800 rounded-lg p-3 overflow-auto"
                    >
                      <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono">
                        {mission.solution}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Ownership Training */}
              {mission.ownershipTraining && (
                <div className="mt-5 pt-4 border-t border-slate-700 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Ownership Training
                  </h3>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Bot size={14} className="text-cyan-400" />
                      <span className="text-xs font-medium text-cyan-400">
                        What Claude Can Help With
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {mission.ownershipTraining.claudeHelps.map((item, i) => (
                        <li key={i} className="text-xs text-slate-400 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-cyan-500/50">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <UserPen size={14} className="text-amber-400" />
                      <span className="text-xs font-medium text-amber-400">
                        What You Must Do Manually
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {mission.ownershipTraining.studentMustDo.map((item, i) => (
                        <li key={i} className="text-xs text-slate-400 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-amber-500/50">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MessageCircleQuestion size={14} className="text-purple-400" />
                      <span className="text-xs font-medium text-purple-400">
                        What You Must Be Able to Explain
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {mission.ownershipTraining.mustExplain.map((item, i) => (
                        <li key={i} className="text-xs text-slate-400 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-purple-500/50">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Reference Links */}
              {level.referenceLinks.length > 0 && (
                <div className="mt-5 pt-4 border-t border-slate-700">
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
                        className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors group"
                      >
                        <ExternalLink size={10} className="flex-shrink-0 opacity-50 group-hover:opacity-100" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right: Code Editor */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
                <span className="text-sm font-medium text-slate-300">
                  Code Editor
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
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
                >
                  Submit Code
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
                      Not Quite Right
                    </h3>
                    <p className="text-sm text-slate-300">
                      Check your code and try again. Use the hint if you are stuck!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success inline (for already completed re-submissions) */}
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
                      Already Completed
                    </h3>
                    {nextMission ? (
                      <Link
                        href={`/level/${levelId}/mission/${nextMission.id}`}
                        className="inline-block mt-3 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg text-sm transition-colors"
                      >
                        Next Mission
                      </Link>
                    ) : (
                      <Link
                        href={`/level/${levelId}`}
                        className="inline-block mt-3 bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg text-sm transition-colors"
                      >
                        Back to Level
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        )}
      </div>

      {/* Victory Overlay */}
      <VictoryOverlay
        show={showVictory}
        type="mission"
        xpEarned={mission.xp}
        title="Mission Complete!"
        subtitle={mission.title}
        onContinue={() => {
          setShowVictory(false);
          if (nextMission) {
            router.push(`/level/${levelId}/mission/${nextMission.id}`);
          } else {
            router.push(`/level/${levelId}`);
          }
        }}
      />

      {/* Achievement Toast */}
      <AchievementToast achievement={currentToast} onDone={dismissToast} />
    </div>
  );
}
