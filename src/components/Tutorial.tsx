"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import CodeEditor from "@/components/CodeEditor";
import OutputPanel from "@/components/OutputPanel";
import type { TutorialStep } from "@/data/levels";
import { playSuccess, playFail, playClick } from "@/lib/sounds";
import { validateCode } from "@/lib/progress";
import { runCode, type RunResult } from "@/lib/codeRunner";

interface TutorialProps {
  steps: TutorialStep[];
  onComplete: () => void;
  missionTitle: string;
}

export default function Tutorial({
  steps,
  onComplete,
  missionTitle,
}: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [code, setCode] = useState(steps[0]?.starterCode || "");
  const [result, setResult] = useState<"success" | "fail" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const allComplete = completedSteps.size === steps.length;

  async function handleRun() {
    playClick();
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
    playClick();

    // Run the code first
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

    // Must execute without errors
    if (!execResult.success) {
      setResult("fail");
      playFail();
      return;
    }

    // Check keywords
    const isValid = validateCode(code, step.validationKeywords);
    if (isValid) {
      setResult("success");
      playSuccess();
      setShowExplanation(true);
      setCompletedSteps((prev) => new Set([...prev, currentStep]));
    } else {
      setResult("fail");
      playFail();
    }
  }

  function handleNext() {
    if (isLastStep && allComplete) {
      onComplete();
      return;
    }

    const nextStep = currentStep + 1;
    if (nextStep < steps.length) {
      setCurrentStep(nextStep);
      setCode(steps[nextStep].starterCode);
      setResult(null);
      setShowHint(false);
      setShowExplanation(false);
      setRunResult(null);
      setHasRun(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Tutorial Header */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap size={18} className="text-cyan-400" />
          <span className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
            Tutorial Mode
          </span>
          <span className="text-xs text-slate-500 ml-auto">
            {missionTitle}
          </span>
        </div>
        <p className="text-xs text-slate-400">
          Complete each step to learn the skills needed for this mission. Type
          the code yourself — that&apos;s how it sticks.
        </p>

        {/* Step Progress */}
        <div className="flex items-center gap-1.5 mt-3">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                completedSteps.has(i)
                  ? "bg-emerald-400"
                  : i === currentStep
                  ? "bg-cyan-400"
                  : "bg-slate-700"
              }`}
            />
          ))}
        </div>
        <div className="text-xs text-slate-500 mt-1.5">
          Step {currentStep + 1} of {steps.length}
        </div>
      </div>

      {/* Current Step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Instruction */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 mb-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <span className="text-xs font-bold text-cyan-400">
                  {currentStep + 1}
                </span>
              </div>
              <div>
                <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                  {step.instruction}
                </p>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-700">
              <span className="text-xs font-medium text-slate-400">
                Type your code here
              </span>
              {completedSteps.has(currentStep) && (
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 size={12} /> Done
                </span>
              )}
            </div>

            <CodeEditor
              defaultValue={code}
              onChange={(val) => setCode(val || "")}
            />

            <div className="p-3 border-t border-slate-700 flex items-center gap-2">
              <button
                onClick={handleRun}
                disabled={showExplanation || isRunning}
                className="flex-1 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
              >
                {isRunning ? "Running..." : "Run Code"}
              </button>

              <button
                onClick={handleSubmit}
                disabled={showExplanation || isRunning}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
              >
                Check Code
              </button>

              <button
                onClick={() => setShowHint(!showHint)}
                className="px-3 py-2.5 text-yellow-400 hover:bg-yellow-500/10 rounded-lg transition-colors"
                title="Need a hint?"
              >
                <Lightbulb size={16} />
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="mt-3">
            <OutputPanel
              output={runResult?.output || []}
              errors={runResult?.errors || []}
              isRunning={isRunning}
              hasRun={hasRun}
            />
          </div>

          {/* Hint */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-3"
              >
                <p className="text-sm text-yellow-200">{step.hint}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fail */}
          <AnimatePresence>
            {result === "fail" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4"
              >
                <div className="flex items-start gap-2">
                  <XCircle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-red-400">
                      Not quite right
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Check your code carefully. Make sure you typed everything
                      exactly as described. Use the hint if you need help.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Explanation (shown after success) */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 space-y-3"
              >
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-2">
                    <BookOpen
                      size={16}
                      className="text-emerald-400 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-emerald-400 mb-1">
                        Nice work! Here&apos;s what you just did:
                      </p>
                      <p className="text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                        {step.explanation}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                >
                  {isLastStep && allComplete ? (
                    <>
                      Start the Mission Challenge
                      <ChevronRight size={16} />
                    </>
                  ) : (
                    <>
                      Next Step
                      <ChevronRight size={16} />
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
