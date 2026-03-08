"use client";

import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700">
      <span className="text-slate-400 text-sm">Loading editor...</span>
    </div>
  ),
});

interface CodeEditorProps {
  defaultValue?: string;
  onChange?: (value: string | undefined) => void;
  language?: string;
}

export default function CodeEditor({
  defaultValue = "",
  onChange,
  language = "javascript",
}: CodeEditorProps) {
  return (
    <div className="w-full rounded-lg overflow-hidden border border-slate-700">
      <MonacoEditor
        height="400px"
        language={language}
        value={defaultValue}
        theme="vs-dark"
        onChange={onChange}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          padding: { top: 16 },
          lineNumbersMinChars: 3,
          roundedSelection: true,
          automaticLayout: true,
        }}
      />
    </div>
  );
}
