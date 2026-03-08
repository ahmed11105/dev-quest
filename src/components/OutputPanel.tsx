"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

interface OutputPanelProps {
  output: string[];
  errors: string[];
  isRunning: boolean;
  hasRun: boolean;
}

export default function OutputPanel({
  output,
  errors,
  isRunning,
  hasRun,
}: OutputPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output, errors]);

  const hasErrors = errors.length > 0;
  const hasOutput = output.length > 0;

  return (
    <div className="bg-slate-950 border border-slate-700 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-700 bg-slate-900">
        <Terminal size={14} className="text-slate-400" />
        <span className="text-xs font-medium text-slate-400">Output</span>
        {hasRun && !isRunning && (
          <span className="ml-auto flex items-center gap-1">
            {hasErrors ? (
              <>
                <AlertCircle size={12} className="text-red-400" />
                <span className="text-xs text-red-400">
                  {errors.length} error{errors.length !== 1 ? "s" : ""}
                </span>
              </>
            ) : hasOutput ? (
              <>
                <CheckCircle2 size={12} className="text-emerald-400" />
                <span className="text-xs text-emerald-400">Ran successfully</span>
              </>
            ) : (
              <span className="text-xs text-slate-500">No output</span>
            )}
          </span>
        )}
      </div>

      <div
        ref={scrollRef}
        className="p-3 font-mono text-xs min-h-[80px] max-h-[200px] overflow-y-auto"
      >
        <AnimatePresence mode="wait">
          {isRunning ? (
            <motion.div
              key="running"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-cyan-400"
            >
              <Loader2 size={14} className="animate-spin" />
              Running...
            </motion.div>
          ) : !hasRun ? (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-600"
            >
              Click &quot;Run Code&quot; to see the output here.
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {output.map((line, i) => (
                <div key={`out-${i}`} className="text-slate-300 whitespace-pre-wrap mb-0.5">
                  <span className="text-slate-600 select-none">&gt; </span>
                  {line}
                </div>
              ))}
              {errors.map((line, i) => (
                <div key={`err-${i}`} className="text-red-400 whitespace-pre-wrap mb-0.5">
                  <span className="text-red-600 select-none">✗ </span>
                  {line}
                </div>
              ))}
              {!hasOutput && !hasErrors && (
                <div className="text-slate-600">
                  Code ran without output. Add console.log() to see values.
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
