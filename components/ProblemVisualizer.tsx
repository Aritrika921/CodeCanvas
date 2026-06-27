"use client";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState } from "react";

interface VisStep {
  description: string;
  state?: Record<string, unknown>;
  highlight?: number[];
  annotation?: string;
  pointers?: Record<string, number>;
  activeIndices?: number[];
  windowStart?: number;
  windowEnd?: number;
}

interface VisualizationData {
  type: string;
  steps: VisStep[];
  result?: string;
  resultExplanation?: string;
  description?: string;
  inputData?: unknown[];
}

interface Explanation {
  category?: string[];
  title?: string;
  difficulty?: string;
  explanation?: string;
  intuition?: string;
  bruteForce?: { approach?: string; code?: string; timeComplexity?: string; spaceComplexity?: string };
  optimal?: { approach?: string; code?: string; timeComplexity?: string; spaceComplexity?: string };
  dryRun?: string;
  visualization?: VisualizationData;
  keyInsights?: string[];
  commonMistakes?: string[];
  relatedProblems?: string[];
}

interface Props {
  explanation: Explanation | null;
  streamedText: string;
  isLoading: boolean;
}

type Tab = "explanation" | "brute" | "optimal" | "dryrun" | "visual";

export default function ProblemVisualizer({ explanation, streamedText, isLoading }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("explanation");
  const [visStep, setVisStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  if (isLoading && !explanation) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="relative w-16 h-16 mb-6">
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
            style={{ borderTopColor: "#00e5ff", borderRightColor: "rgba(0,229,255,0.3)" }}
          />
          <div
            className="absolute inset-2 rounded-full border-2 border-transparent animate-spin"
            style={{
              borderTopColor: "#b44fff",
              borderRightColor: "rgba(180,79,255,0.3)",
              animationDirection: "reverse",
              animationDuration: "0.8s",
            }}
          />
        </div>
        <p className="font-mono text-xs text-slate-500">Analyzing problem...</p>
        {streamedText && (
          <div className="mt-4 max-w-lg text-xs text-slate-600 font-mono whitespace-pre-wrap text-left max-h-24 overflow-hidden">
            {streamedText.slice(-200)}
          </div>
        )}
      </div>
    );
  }

  if (!explanation) return null;

  const tabs: { id: Tab; label: string }[] = [
    { id: "explanation", label: "📖 Explain" },
    { id: "brute", label: "🐢 Brute Force" },
    { id: "optimal", label: "⚡ Optimal" },
    { id: "dryrun", label: "🔍 Dry Run" },
    { id: "visual", label: "🎨 Visualize" },
  ];

  const vis = explanation.visualization;
  const visSteps = vis?.steps || [];

  // Auto-play logic
  const startPlay = () => {
    setIsPlaying(true);
    setVisStep(0);
    const interval = setInterval(() => {
      setVisStep((prev) => {
        if (prev >= visSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div
        className="p-4 rounded-xl"
        style={{
          background: "rgba(10,15,30,0.9)",
          border: "1px solid rgba(0,229,255,0.15)",
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              {explanation.title || "Problem Analysis"}
            </h2>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {explanation.category?.map((cat) => (
                <span key={cat} className="tag-cyan">{cat}</span>
              ))}
              {explanation.difficulty && (
                <span
                  className="font-mono text-xs px-2 py-0.5 rounded"
                  style={{
                    background:
                      explanation.difficulty === "Easy"
                        ? "rgba(0,255,157,0.1)"
                        : explanation.difficulty === "Medium"
                        ? "rgba(255,179,0,0.1)"
                        : "rgba(255,80,80,0.1)",
                    border: `1px solid ${
                      explanation.difficulty === "Easy"
                        ? "rgba(0,255,157,0.3)"
                        : explanation.difficulty === "Medium"
                        ? "rgba(255,179,0,0.3)"
                        : "rgba(255,80,80,0.3)"
                    }`,
                    color:
                      explanation.difficulty === "Easy"
                        ? "#00ff9d"
                        : explanation.difficulty === "Medium"
                        ? "#ffb300"
                        : "#ff5050",
                  }}
                >
                  {explanation.difficulty}
                </span>
              )}
            </div>
          </div>

          {explanation.optimal && (
            <div className="flex gap-2 text-xs font-mono">
              <div style={{ background: "rgba(0,229,255,0.05)", border: "1px solid rgba(0,229,255,0.15)", borderRadius: 6, padding: "4px 10px" }}>
                <span className="text-slate-500">Time: </span>
                <span style={{ color: "#00e5ff" }}>{explanation.optimal.timeComplexity}</span>
              </div>
              <div style={{ background: "rgba(180,79,255,0.05)", border: "1px solid rgba(180,79,255,0.15)", borderRadius: 6, padding: "4px 10px" }}>
                <span className="text-slate-500">Space: </span>
                <span style={{ color: "#b44fff" }}>{explanation.optimal.spaceComplexity}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setVisStep(0); }}
            className="px-3 py-2 rounded-lg text-xs font-mono whitespace-nowrap transition-all"
            style={
              activeTab === tab.id
                ? {
                    background: "rgba(0,229,255,0.12)",
                    border: "1px solid rgba(0,229,255,0.3)",
                    color: "#00e5ff",
                  }
                : {
                    background: "rgba(10,15,30,0.6)",
                    border: "1px solid rgba(26,32,64,0.8)",
                    color: "#475569",
                  }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
          className="p-5 rounded-xl prose-dark"
          style={{
            background: "rgba(10,15,30,0.8)",
            border: "1px solid rgba(26,32,64,0.8)",
            minHeight: 200,
          }}
        >
          {activeTab === "explanation" && (
            <div className="space-y-4">
              {explanation.intuition && (
                <div
                  className="p-3 rounded-lg"
                  style={{
                    background: "rgba(0,229,255,0.05)",
                    border: "1px solid rgba(0,229,255,0.1)",
                  }}
                >
                  <p className="text-xs font-mono text-cyan-400 mb-1">💡 Key Intuition</p>
                  <p className="text-sm text-slate-300">{explanation.intuition}</p>
                </div>
              )}
              <div className="text-sm text-slate-300 leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{explanation.explanation || ""}</ReactMarkdown>
              </div>

              {explanation.keyInsights && (
                <div className="mt-4">
                  <p className="font-mono text-xs text-slate-500 mb-2">KEY INSIGHTS</p>
                  <div className="space-y-1.5">
                    {explanation.keyInsights.map((insight, i) => (
                      <div key={i} className="flex gap-2 text-sm text-slate-400">
                        <span style={{ color: "#00e5ff" }}>→</span>
                        <span>{insight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {explanation.commonMistakes && explanation.commonMistakes.length > 0 && (
                <div className="mt-4">
                  <p className="font-mono text-xs text-slate-500 mb-2">COMMON MISTAKES</p>
                  <div className="space-y-1.5">
                    {explanation.commonMistakes.map((m, i) => (
                      <div key={i} className="flex gap-2 text-sm text-slate-400">
                        <span style={{ color: "#ff5050" }}>⚠</span>
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "brute" && explanation.bruteForce && (
            <div className="space-y-4">
              <ComplexityBar
                time={explanation.bruteForce.timeComplexity}
                space={explanation.bruteForce.spaceComplexity}
              />
              <p className="text-sm text-slate-300">{explanation.bruteForce.approach}</p>
              {explanation.bruteForce.code && (
                <pre
                  className="text-xs font-mono overflow-x-auto p-4 rounded-lg"
                  style={{
                    background: "#060a14",
                    border: "1px solid #1a2040",
                    color: "#00e5ff",
                  }}
                >
                  {explanation.bruteForce.code}
                </pre>
              )}
            </div>
          )}

          {activeTab === "optimal" && explanation.optimal && (
            <div className="space-y-4">
              <ComplexityBar
                time={explanation.optimal.timeComplexity}
                space={explanation.optimal.spaceComplexity}
                isOptimal
              />
              <p className="text-sm text-slate-300">{explanation.optimal.approach}</p>
              {explanation.optimal.code && (
                <pre
                  className="text-xs font-mono overflow-x-auto p-4 rounded-lg"
                  style={{
                    background: "#060a14",
                    border: "1px solid rgba(180,79,255,0.2)",
                    color: "#b44fff",
                  }}
                >
                  {explanation.optimal.code}
                </pre>
              )}
            </div>
          )}

          {activeTab === "dryrun" && (
            <div className="text-sm text-slate-300 leading-relaxed">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{explanation.dryRun || ""}</ReactMarkdown>
            </div>
          )}

          {activeTab === "visual" && vis && (
            <VisualizationPanel
              vis={vis}
              visStep={visStep}
              setVisStep={setVisStep}
              isPlaying={isPlaying}
              onPlay={startPlay}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Related problems */}
      {explanation.relatedProblems && explanation.relatedProblems.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-slate-600 font-mono">Related:</span>
          {explanation.relatedProblems.map((p) => (
            <span key={p} className="tag-purple">{p}</span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function ComplexityBar({
  time,
  space,
  isOptimal = false,
}: {
  time?: string;
  space?: string;
  isOptimal?: boolean;
}) {
  return (
    <div className="flex gap-3 flex-wrap">
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono"
        style={{
          background: "rgba(0,229,255,0.05)",
          border: "1px solid rgba(0,229,255,0.15)",
        }}
      >
        <span className="text-slate-500">⏱ Time:</span>
        <span style={{ color: "#00e5ff" }}>{time || "—"}</span>
      </div>
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono"
        style={{
          background: "rgba(180,79,255,0.05)",
          border: "1px solid rgba(180,79,255,0.15)",
        }}
      >
        <span className="text-slate-500">📦 Space:</span>
        <span style={{ color: "#b44fff" }}>{space || "—"}</span>
      </div>
      {isOptimal && (
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono"
          style={{
            background: "rgba(0,255,157,0.05)",
            border: "1px solid rgba(0,255,157,0.15)",
          }}
        >
          <span style={{ color: "#00ff9d" }}>✓ Optimal Solution</span>
        </div>
      )}
    </div>
  );
}

// ─── Rich Visualization Panel ────────────────────────────────────────────────

function VisualizationPanel({
  vis,
  visStep,
  setVisStep,
  isPlaying,
  onPlay,
}: {
  vis: VisualizationData;
  visStep: number;
  setVisStep: (n: number) => void;
  isPlaying: boolean;
  onPlay: () => void;
}) {
  const steps = vis.steps || [];
  if (steps.length === 0) {
    return <p className="text-slate-500 text-sm font-mono">No visualization steps available.</p>;
  }
  const current = steps[Math.min(visStep, steps.length - 1)];

  return (
    <div className="space-y-4">
      {/* Type badge + description */}
      <div className="flex items-center gap-3">
        <span
          className="text-xs font-mono px-2 py-1 rounded"
          style={{
            background: "rgba(0,229,255,0.08)",
            border: "1px solid rgba(0,229,255,0.2)",
            color: "#00e5ff",
          }}
        >
          {(vis.type || "general").toUpperCase()}
        </span>
        {vis.description && (
          <p className="text-xs text-slate-500 font-mono">{vis.description}</p>
        )}
      </div>

      {/* Main visual area */}
      <motion.div
        key={visStep}
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="p-4 rounded-xl min-h-32"
        style={{
          background: "rgba(0,5,15,0.8)",
          border: "1px solid rgba(0,229,255,0.08)",
        }}
      >
        {/* Step description */}
        <p className="text-sm text-slate-300 mb-4 font-mono">{current.description}</p>

        {/* Input array visualization */}
        {vis.inputData && Array.isArray(vis.inputData) && vis.inputData.length > 0 && (
          <ArrayVis
            data={vis.inputData}
            highlight={current.highlight}
            activeIndices={current.activeIndices}
            pointers={current.pointers}
            windowStart={current.windowStart}
            windowEnd={current.windowEnd}
          />
        )}

        {/* State variables */}
        {current.state && Object.keys(current.state).length > 0 && (
          <StateVis state={current.state} visType={vis.type} />
        )}

        {/* Annotation */}
        {current.annotation && (
          <p className="mt-3 text-xs text-cyan-600 italic font-mono">💬 {current.annotation}</p>
        )}
      </motion.div>

      {/* Progress bar */}
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(26,32,64,0.8)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #00e5ff, #b44fff)" }}
          animate={{ width: `${((visStep + 1) / steps.length) * 100}%` }}
          transition={{ type: "spring", stiffness: 200 }}
        />
      </div>

      {/* Step counter */}
      <p className="text-xs font-mono text-slate-600 text-center">
        Step {visStep + 1} / {steps.length}
      </p>

      {/* Controls */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setVisStep(Math.max(0, visStep - 1))}
          disabled={visStep === 0}
          className="px-3 py-1.5 rounded text-xs font-mono transition-all disabled:opacity-30"
          style={{ background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)", color: "#00e5ff" }}
        >
          ← Prev
        </button>
        <button
          onClick={() => setVisStep(Math.min(steps.length - 1, visStep + 1))}
          disabled={visStep === steps.length - 1}
          className="px-3 py-1.5 rounded text-xs font-mono transition-all disabled:opacity-30"
          style={{ background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)", color: "#00e5ff" }}
        >
          Next →
        </button>
        <button
          onClick={onPlay}
          disabled={isPlaying}
          className="px-3 py-1.5 rounded text-xs font-mono transition-all disabled:opacity-40"
          style={{ background: "rgba(180,79,255,0.08)", border: "1px solid rgba(180,79,255,0.2)", color: "#b44fff" }}
        >
          {isPlaying ? "▶ Playing..." : "▶ Auto Play"}
        </button>
        <button
          onClick={() => setVisStep(0)}
          className="px-3 py-1.5 rounded text-xs font-mono transition-all"
          style={{ background: "rgba(26,32,64,0.6)", border: "1px solid rgba(26,32,64,0.8)", color: "#475569" }}
        >
          ↺ Reset
        </button>

        {vis.result && visStep === steps.length - 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="ml-auto px-4 py-1.5 rounded font-mono text-xs font-bold"
            style={{
              background: "rgba(0,255,157,0.1)",
              border: "1px solid rgba(0,255,157,0.4)",
              color: "#00ff9d",
              boxShadow: "0 0 15px rgba(0,255,157,0.2)",
            }}
          >
            ✓ Answer: {vis.result}
          </motion.div>
        )}
      </div>

      {vis.resultExplanation && visStep === steps.length - 1 && (
        <p className="text-xs text-slate-500 font-mono">{vis.resultExplanation}</p>
      )}
    </div>
  );
}

// ─── Array Visualization ──────────────────────────────────────────────────────

function ArrayVis({
  data,
  highlight,
  activeIndices,
  pointers,
  windowStart,
  windowEnd,
}: {
  data: unknown[];
  highlight?: number[];
  activeIndices?: number[];
  pointers?: Record<string, number>;
  windowStart?: number;
  windowEnd?: number;
}) {
  const allHighlighted = new Set([...(highlight || []), ...(activeIndices || [])]);

  return (
    <div className="mb-4">
      <p className="text-xs font-mono text-slate-600 mb-2">Array</p>
      <div className="relative">
        {/* Window highlight */}
        {windowStart !== undefined && windowEnd !== undefined && (
          <div
            className="absolute rounded"
            style={{
              top: -2,
              left: `calc(${windowStart} * (44px + 4px))`,
              width: `calc(${windowEnd - windowStart + 1} * (44px + 4px) - 4px)`,
              height: "44px",
              background: "rgba(180,79,255,0.08)",
              border: "1px solid rgba(180,79,255,0.3)",
              borderRadius: 6,
              pointerEvents: "none",
            }}
          />
        )}
        <div className="flex flex-wrap gap-1 relative">
          {data.map((val, i) => {
            const isHighlighted = allHighlighted.has(i);
            const inWindow = windowStart !== undefined && windowEnd !== undefined && i >= windowStart && i <= windowEnd;
            return (
              <motion.div
                key={i}
                initial={{ scale: 0.8 }}
                animate={{ scale: isHighlighted ? 1.1 : 1 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center"
                style={{ width: 44 }}
              >
                <div
                  className="w-full h-10 flex items-center justify-center rounded font-mono text-sm font-bold"
                  style={{
                    background: isHighlighted
                      ? "rgba(0,229,255,0.2)"
                      : inWindow
                      ? "rgba(180,79,255,0.1)"
                      : "rgba(26,32,64,0.6)",
                    border: isHighlighted
                      ? "1px solid rgba(0,229,255,0.6)"
                      : inWindow
                      ? "1px solid rgba(180,79,255,0.4)"
                      : "1px solid rgba(26,32,64,0.8)",
                    color: isHighlighted ? "#00e5ff" : inWindow ? "#b44fff" : "#64748b",
                    boxShadow: isHighlighted ? "0 0 10px rgba(0,229,255,0.3)" : "none",
                  }}
                >
                  {String(val)}
                </div>
                <span className="text-xs font-mono text-slate-700 mt-0.5">{i}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Pointer arrows */}
        {pointers && Object.entries(pointers).length > 0 && (
          <div className="flex gap-1 mt-1 relative" style={{ height: 20 }}>
            {Object.entries(pointers).map(([name, idx]) => (
              <div
                key={name}
                className="absolute flex flex-col items-center"
                style={{ left: `calc(${idx} * 48px + 14px)` }}
              >
                <span className="text-xs font-mono" style={{ color: "#00ff9d", fontSize: 10 }}>
                  ▲{name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── State Variables Visualization ───────────────────────────────────────────

function StateVis({ state, visType }: { state: Record<string, unknown>; visType?: string }) {
  const isHashmap = visType === "hashmap" || 
    Object.values(state).some(v => typeof v === "object" && v !== null && !Array.isArray(v));

  return (
    <div className="mt-3">
      <p className="text-xs font-mono text-slate-600 mb-2">State</p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(state).map(([k, v]) => {
          const isObj = typeof v === "object" && v !== null;
          if (isObj && !Array.isArray(v)) {
            // HashMap visualization
            return (
              <div key={k} className="w-full">
                <p className="text-xs font-mono text-slate-500 mb-1">{k}:</p>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(v as Record<string, unknown>).map(([hk, hv]) => (
                    <motion.div
                      key={hk}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs"
                      style={{
                        background: "rgba(180,79,255,0.08)",
                        border: "1px solid rgba(180,79,255,0.25)",
                      }}
                    >
                      <span style={{ color: "#b44fff" }}>{hk}</span>
                      <span className="text-slate-600">→</span>
                      <span style={{ color: "#00e5ff" }}>{String(hv)}</span>
                    </motion.div>
                  ))}
                  {Object.keys(v as Record<string, unknown>).length === 0 && (
                    <span className="text-xs font-mono text-slate-700">{"{ }"}</span>
                  )}
                </div>
              </div>
            );
          }

          if (Array.isArray(v)) {
            return (
              <div key={k} className="flex items-center gap-1 px-3 py-1.5 rounded font-mono text-xs"
                style={{ background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.15)" }}>
                <span className="text-slate-500">{k}:</span>
                <span style={{ color: "#00e5ff" }}>[{(v as unknown[]).join(", ")}]</span>
              </div>
            );
          }

          return (
            <motion.div
              key={k}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs"
              style={{
                background: "rgba(0,229,255,0.08)",
                border: "1px solid rgba(0,229,255,0.2)",
              }}
            >
              <span className="text-slate-400">{k}</span>
              <span className="text-slate-600">=</span>
              <span style={{ color: "#00e5ff", fontWeight: "bold" }}>{String(v)}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
