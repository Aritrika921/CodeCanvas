"use client";
import { motion } from "framer-motion";
import { useAnimationStore } from "@/lib/store";
import { useEffect, useRef } from "react";

export default function TimelineControls() {
  const {
    currentStep,
    animationData,
    isPlaying,
    speed,
    togglePlay,
    nextStep,
    prevStep,
    setCurrentStep,
    setSpeed,
    reset,
  } = useAnimationStore();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const totalSteps = animationData?.steps.length || 0;
  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (isPlaying && animationData) {
      intervalRef.current = setInterval(() => {
        nextStep();
      }, 1200 / speed);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, speed, nextStep, animationData]);

  const speeds = [0.5, 1, 2, 5];

  const btn = (
    onClick: () => void,
    icon: string,
    label: string,
    disabled = false,
    accent = false
  ) => (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      title={label}
      className="flex items-center justify-center rounded-lg transition-all text-sm disabled:opacity-30 disabled:cursor-not-allowed"
      style={{
        width: 36,
        height: 36,
        background: accent
          ? "rgba(0,229,255,0.15)"
          : "rgba(10,15,30,0.9)",
        border: `1px solid ${accent ? "rgba(0,229,255,0.4)" : "rgba(26,32,64,0.8)"}`,
        color: accent ? "#00e5ff" : "#64748b",
        boxShadow: accent ? "0 0 12px rgba(0,229,255,0.2)" : "none",
      }}
    >
      {icon}
    </motion.button>
  );

  return (
    <div
      className="p-3 rounded-xl space-y-3"
      style={{
        background: "rgba(5,8,16,0.9)",
        border: "1px solid rgba(26,32,64,0.8)",
      }}
    >
      {/* Step info */}
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-slate-600">
          Step{" "}
          <span style={{ color: "#00e5ff" }}>
            {totalSteps > 0 ? currentStep + 1 : 0}
          </span>{" "}
          / {totalSteps}
        </span>
        {isPlaying && (
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-xs"
            style={{ color: "#00ff9d" }}
          >
            ● RUNNING
          </motion.span>
        )}
      </div>

      {/* Progress bar */}
      <div
        className="relative h-1 rounded-full cursor-pointer overflow-hidden"
        style={{ background: "rgba(26,32,64,0.8)" }}
        onClick={(e) => {
          if (!totalSteps) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const pct = x / rect.width;
          setCurrentStep(Math.round(pct * (totalSteps - 1)));
        }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #00e5ff, #b44fff)",
            boxShadow: "0 0 8px rgba(0,229,255,0.5)",
          }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {btn(() => { reset(); }, "⟳", "Reset", !animationData)}
        {btn(() => prevStep(), "⟨", "Previous Step", currentStep === 0 || !animationData)}
        {btn(() => togglePlay(), isPlaying ? "⏸" : "▶", isPlaying ? "Pause" : "Play", !animationData, true)}
        {btn(() => nextStep(), "⟩", "Next Step", currentStep >= totalSteps - 1 || !animationData)}

        {/* Speed controls */}
        <div className="ml-auto flex items-center gap-1">
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className="px-2 py-1 rounded text-xs font-mono transition-all"
              style={{
                background: speed === s ? "rgba(0,229,255,0.15)" : "rgba(10,15,30,0.9)",
                border: `1px solid ${speed === s ? "rgba(0,229,255,0.35)" : "rgba(26,32,64,0.8)"}`,
                color: speed === s ? "#00e5ff" : "#475569",
              }}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
