"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ProblemVisualizer from "@/components/ProblemVisualizer";

const EXAMPLE_PROBLEMS = [
  {
    label: "Two Sum",
    text: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nExample:\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]`,
  },
  {
    label: "Longest Substring",
    text: `Given a string s, find the length of the longest substring without repeating characters.\n\nExample:\nInput: s = "abcabcbb"\nOutput: 3`,
  },
  {
    label: "Max Subarray",
    text: `Given an integer array nums, find the subarray with the largest sum, and return its sum.\n\nExample:\nInput: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6`,
  },
  {
    label: "Climbing Stairs",
    text: `You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?\n\nExample:\nInput: n = 3\nOutput: 3`,
  },
];

export default function ExplainProblemPage() {
  const [problem, setProblem] = useState("");
  const [explanation, setExplanation] = useState<Record<string, unknown> | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleExplain() {
    if (!problem.trim()) return;
    setIsLoading(true);
    setError(null);
    setExplanation(null);

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem }),
      });

      const json = await response.json();

      if (!response.ok || json.error) {
        throw new Error(json.error || "Failed to analyze problem");
      }

      if (json.data) {
        setExplanation(json.data);
      } else {
        throw new Error("No data returned from API");
      }
    } catch (err) {
      setError((err as Error).message || "Unknown error occurred");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#050810",
        backgroundImage:
          "linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl" style={{ color: "#00e5ff", textShadow: "0 0 15px rgba(0,229,255,0.5)" }}>◈</span>
            <h1 className="font-display text-2xl font-bold text-white">Explain Problem</h1>
          </div>
          <p className="text-sm text-slate-500 font-mono ml-9">
            Paste any coding problem → get deep AI analysis with visualizations
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs font-mono text-slate-600 self-center">Examples:</span>
            {EXAMPLE_PROBLEMS.map((ex) => (
              <button
                key={ex.label}
                onClick={() => setProblem(ex.text)}
                className="text-xs font-mono px-3 py-1 rounded-lg transition-all"
                style={{ background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.15)", color: "#64748b" }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#00e5ff"; (e.target as HTMLElement).style.borderColor = "rgba(0,229,255,0.3)"; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#64748b"; (e.target as HTMLElement).style.borderColor = "rgba(0,229,255,0.15)"; }}
              >
                {ex.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Paste your LeetCode problem, coding challenge, or algorithm description here..."
              className="w-full resize-none outline-none font-mono text-sm leading-relaxed"
              rows={8}
              style={{
                background: "rgba(10,15,30,0.9)",
                border: "1px solid rgba(26,32,64,0.8)",
                borderRadius: 12,
                padding: "16px",
                color: "#94a3b8",
                caretColor: "#00e5ff",
              }}
              onFocus={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(0,229,255,0.3)"; }}
              onBlur={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(26,32,64,0.8)"; }}
            />
            <div className="absolute bottom-3 right-3 text-xs font-mono text-slate-700">{problem.length} chars</div>
          </div>

          <div className="flex justify-between items-center mt-3">
            <div className="text-xs font-mono text-slate-700">Supports LeetCode, HackerRank, CodeForces, custom problems</div>
            <motion.button
              onClick={handleExplain}
              disabled={isLoading || !problem.trim()}
              whileHover={!isLoading && problem.trim() ? { scale: 1.02 } : {}}
              whileTap={!isLoading && problem.trim() ? { scale: 0.98 } : {}}
              className="px-5 py-2 rounded-lg text-sm font-mono font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(180,79,255,0.15))",
                border: "1px solid rgba(0,229,255,0.4)",
                color: "#00e5ff",
                boxShadow: "0 0 20px rgba(0,229,255,0.15)",
              }}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="inline-block">⟳</motion.span>
                  Analyzing...
                </span>
              ) : "◈ Explain Problem"}
            </motion.button>
          </div>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 rounded-xl text-sm font-mono"
            style={{ background: "rgba(255,80,80,0.06)", border: "1px solid rgba(255,80,80,0.2)", color: "#ff5050" }}
          >
            ✕ {error}
          </motion.div>
        )}

        <ProblemVisualizer explanation={explanation} streamedText="" isLoading={isLoading} />
      </div>
    </div>
  );
}
