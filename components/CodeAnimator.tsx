"use client";
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAnimationStore } from "@/lib/store";
import { detectLanguage } from "@/lib/parser";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const SAMPLE_CODES: Record<string, { code: string; lang: string }> = {
  "Two Sum": {
    lang: "python",
    code: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Test
nums = [2, 7, 11, 15]
target = 9
print(twoSum(nums, target))`,
  },
  "Bubble Sort": {
    lang: "python",
    code: `def bubbleSort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

arr = [64, 34, 25, 12, 22, 11, 90]
print(bubbleSort(arr))`,
  },
  "Fibonacci": {
    lang: "python",
    code: `def fib(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n-1, memo) + fib(n-2, memo)
    return memo[n]

for i in range(8):
    print(f"fib({i}) = {fib(i)}")`,
  },
};

export default function CodeAnimator() {
  const { code, language, setCode, setLanguage, setAnimationData, setLoading, isLoading, animationData } =
    useAnimationStore();

  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [selectedSample, setSelectedSample] = useState("");
  const editorRef = useRef<unknown>(null);
  const currentStep = useAnimationStore((s) => s.currentStep);
  const steps = animationData?.steps;

  // Sync highlighted line
  useEffect(() => {
    if (steps && steps[currentStep]) {
      setHighlightedLine(steps[currentStep].lineNumber);
    }
  }, [currentStep, steps]);

  // Highlight line in Monaco
  useEffect(() => {
    if (!editorRef.current || !highlightedLine) return;
    const editor = editorRef.current as {
      deltaDecorations: (a: string[], b: unknown[]) => string[];
    };
    editor.deltaDecorations([], [
      {
        range: {
          startLineNumber: highlightedLine,
          startColumn: 1,
          endLineNumber: highlightedLine,
          endColumn: 1000,
        },
        options: {
          isWholeLine: true,
          className: "line-highlight",
          inlineClassName: "line-highlight",
          linesDecorationsClassName: "line-gutter-highlight",
        },
      },
    ]);
  }, [highlightedLine]);

  async function handleVisualize() {
    if (!code.trim()) return;
    setLoading(true);
    setAnimationData(null);

    const detectedLang = detectLanguage(code);
    if (detectedLang !== "unknown") setLanguage(detectedLang);

    try {
      const response = await fetch("/api/animate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language: language || detectedLang }),
      });

      const json = await response.json();

      if (!response.ok || json.error) {
        throw new Error(json.error || "Failed to generate animation");
      }

      const parsed = json.data;
      if (!parsed || !parsed.steps) throw new Error("No animation data returned");

      setAnimationData({
        title: parsed.title || "Code Execution",
        summary: parsed.summary || "",
        language: parsed.language || language,
        steps: parsed.steps as import("@/lib/visualizer").VisualizationStep[],
        code,
      });
    } catch (err) {
      const error = err instanceof Error ? err.message : "Unknown error";
      useAnimationStore.getState().setError(error);
    } finally {
      setLoading(false);
    }
  }

  const detectedLang = detectLanguage(code);
  const langLabel = language !== "unknown" ? language : detectedLang !== "unknown" ? detectedLang : "auto";

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div
        className="flex items-center gap-2 px-3 py-2 flex-wrap"
        style={{
          background: "rgba(5,8,16,0.9)",
          borderBottom: "1px solid rgba(26,32,64,0.8)",
        }}
      >
        {/* Sample selector */}
        <select
          value={selectedSample}
          onChange={(e) => {
            const sample = SAMPLE_CODES[e.target.value];
            if (sample) {
              setCode(sample.code);
              setLanguage(sample.lang);
              setSelectedSample(e.target.value);
            }
          }}
          className="text-xs font-mono rounded px-2 py-1.5 outline-none"
          style={{
            background: "rgba(10,15,30,0.9)",
            border: "1px solid rgba(26,32,64,0.8)",
            color: "#64748b",
          }}
        >
          <option value="">Load example...</option>
          {Object.keys(SAMPLE_CODES).map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>

        {/* Language tag */}
        <span className="tag-cyan ml-auto">{langLabel}</span>

        {/* Visualize button */}
        <motion.button
          onClick={handleVisualize}
          disabled={isLoading || !code.trim()}
          whileHover={!isLoading ? { scale: 1.02 } : {}}
          whileTap={!isLoading ? { scale: 0.98 } : {}}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-mono font-bold transition-all disabled:opacity-40"
          style={{
            background: "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(180,79,255,0.15))",
            border: "1px solid rgba(0,229,255,0.4)",
            color: "#00e5ff",
            boxShadow: isLoading ? "none" : "0 0 15px rgba(0,229,255,0.2)",
          }}
        >
          {isLoading ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block"
              >
                ⟳
              </motion.span>
              Analyzing...
            </>
          ) : (
            <>▶ Visualize</>
          )}
        </motion.button>
      </div>

      {/* Editor */}
      <div className="flex-1 relative">
        <MonacoEditor
          height="100%"
          language={language === "cpp" ? "cpp" : language === "typescript" ? "typescript" : language}
          value={code}
          onChange={(val) => setCode(val || "")}
          onMount={(editor) => {
            editorRef.current = editor;
          }}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            fontLigatures: true,
            lineHeight: 22,
            padding: { top: 12, bottom: 12 },
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            renderLineHighlight: "gutter",
            lineNumbers: "on",
            wordWrap: "on",
            bracketPairColorization: { enabled: true },
            automaticLayout: true,
          }}
        />

        {/* Placeholder */}
        {!code && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="font-mono text-sm text-slate-700">
                Paste your code here or load an example
              </p>
              <p className="font-mono text-xs text-slate-800 mt-1">
                Python · JavaScript · Java · C++ · Go · TypeScript
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Current line narration */}
      {steps && steps[currentStep] && (
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-3 py-2 text-xs font-mono border-t"
          style={{
            background: "rgba(0,229,255,0.04)",
            borderColor: "rgba(0,229,255,0.1)",
            color: "#94a3b8",
          }}
        >
          <span style={{ color: "#00e5ff" }}>Line {steps[currentStep].lineNumber}:</span>{" "}
          {steps[currentStep].description}
        </motion.div>
      )}
    </div>
  );
}
