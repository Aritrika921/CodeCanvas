"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { VisualizationStep } from "@/lib/visualizer";

interface Props {
  step: VisualizationStep | null;
}

export default function MemoryPanel({ step }: Props) {
  if (!step) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div
          className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center"
          style={{
            background: "rgba(180,79,255,0.08)",
            border: "1px solid rgba(180,79,255,0.15)",
          }}
        >
          <span className="text-xl" style={{ color: "#b44fff" }}>
            ◉
          </span>
        </div>

        <p className="font-mono text-xs text-slate-600">
          Run the visualizer to see memory state
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">

      {/* INPUTS */}
      <Section title="Inputs" color="cyan">
        <div className="space-y-2">
          {step.variables &&
            Object.values(step.variables)
              .filter(
                (v) =>
                  !["i", "j", "left", "right", "mid", "ptr"].includes(v.name)
              )
              .slice(0, 5)
              .map((v) => (
                <div
                  key={v.name}
                  className="flex items-center justify-between px-3 py-2 rounded-lg"
                  style={{
                    background: "rgba(10,15,30,0.8)",
                    border: "1px solid rgba(26,32,64,0.8)",
                  }}
                >
                  <span className="font-mono text-xs text-slate-400">
                    {v.name}
                  </span>

                  <span
                    className="font-mono text-sm"
                    style={{ color: "#00e5ff" }}
                  >
                    {typeof v.value === "object"
                      ? JSON.stringify(v.value)
                      : String(v.value)}
                  </span>
                </div>
              ))}

          {(!step.variables || Object.keys(step.variables).length === 0) && (
            <div className="text-xs font-mono text-slate-600">
              Inputs auto-detected from code
            </div>
          )}
        </div>
      </Section>

      {/* STEP INFO */}
      <motion.div
        key={step.id}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-3 rounded-lg"
        style={{
          background: "rgba(180,79,255,0.06)",
          border: "1px solid rgba(180,79,255,0.15)",
        }}
      >
        <p className="text-xs font-mono text-slate-400 leading-relaxed">
          {step.description}
        </p>

        {step.result && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-2 px-2 py-1 rounded font-mono text-xs font-bold"
            style={{
              background: "rgba(0,255,157,0.1)",
              border: "1px solid rgba(0,255,157,0.3)",
              color: "#00ff9d",
            }}
          >
            ✓ Result: {step.result}
          </motion.div>
        )}
      </motion.div>

      {/* VARIABLES */}
      {step.variables && Object.keys(step.variables).length > 0 && (
        <Section title="Variables" color="cyan">
          <div className="grid grid-cols-2 gap-2">
            {Object.values(step.variables).map((v) => (
              <motion.div
                key={v.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-2 rounded-lg"
                style={{
                  background: v.changed
                    ? "rgba(0,229,255,0.08)"
                    : "rgba(10,15,30,0.8)",
                  border: `1px solid ${
                    v.changed
                      ? "rgba(0,229,255,0.25)"
                      : "rgba(26,32,64,0.8)"
                  }`,
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-slate-400">
                    {v.name}
                  </span>
                  <span className="text-xs font-mono text-slate-600">
                    {v.type}
                  </span>
                </div>

                <div
                  className="text-sm font-mono font-bold truncate"
                  style={{ color: v.changed ? "#00e5ff" : "#64748b" }}
                >
                  {typeof v.value === "object"
                    ? JSON.stringify(v.value)
                    : String(v.value)}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* ARRAYS */}
      <AnimatePresence>
        {step.arrays?.map((arr) => (
          <Section key={arr.name} title={`Array: ${arr.name}`} color="purple">
            <div className="overflow-x-auto">
              <div className="flex gap-1 min-w-max pb-2">
                {arr.elements.map((el) => (
                  <motion.div
                    key={el.index}
                    layout
                    className="flex flex-col items-center gap-0.5"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm font-bold"
                      style={{
                        background: el.active
                          ? "rgba(0,229,255,0.2)"
                          : el.highlighted
                          ? "rgba(180,79,255,0.15)"
                          : "rgba(15,22,41,0.9)",
                        border: `2px solid ${
                          el.active
                            ? "#00e5ff"
                            : el.highlighted
                            ? "#b44fff"
                            : "#1a2040"
                        }`,
                        color: el.active
                          ? "#00e5ff"
                          : el.highlighted
                          ? "#b44fff"
                          : "#64748b",
                      }}
                    >
                      {String(el.value)}
                    </div>

                    <span className="text-xs font-mono text-slate-700">
                      {el.index}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>
        ))}
      </AnimatePresence>

      {/* HASHMAP */}
      <AnimatePresence>
        {step.hashmaps?.map((hm) => (
          <Section key={hm.name} title={`HashMap: ${hm.name}`} color="amber">
            <div className="space-y-1">
              {hm.entries.length === 0 ? (
                <span className="text-xs font-mono text-slate-600">{`{ }`}</span>
              ) : (
                hm.entries.map((entry) => (
                  <div
                    key={entry.key}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{
                      background: "rgba(10,15,30,0.8)",
                      border: "1px solid rgba(26,32,64,0.8)",
                    }}
                  >
                    <span className="font-mono text-xs text-amber-400">
                      {entry.key}
                    </span>
                    <span className="text-slate-600">→</span>
                    <span className="font-mono text-xs text-white">
                      {String(entry.value)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </Section>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Section({
  title,
  color,
  children,
}: {
  title: string;
  color: "cyan" | "purple" | "amber" | "emerald";
  children: React.ReactNode;
}) {
  const colors = {
    cyan: {
      text: "#00e5ff",
      border: "rgba(0,229,255,0.15)",
      bg: "rgba(0,229,255,0.03)",
    },
    purple: {
      text: "#b44fff",
      border: "rgba(180,79,255,0.15)",
      bg: "rgba(180,79,255,0.03)",
    },
    amber: {
      text: "#ffb300",
      border: "rgba(255,179,0,0.15)",
      bg: "rgba(255,179,0,0.03)",
    },
    emerald: {
      text: "#00ff9d",
      border: "rgba(0,255,157,0.15)",
      bg: "rgba(0,255,157,0.03)",
    },
  };

  const c = colors[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl overflow-hidden"
      style={{ border: `1px solid ${c.border}` }}
    >
      <div
        className="px-3 py-2 flex items-center gap-2"
        style={{
          background: c.bg,
          borderBottom: `1px solid ${c.border}`,
        }}
      >
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: c.text,
            boxShadow: `0 0 6px ${c.text}`,
          }}
        />
        <span className="font-mono text-xs" style={{ color: c.text }}>
          {title}
        </span>
      </div>

      <div className="p-3" style={{ background: "rgba(5,8,16,0.6)" }}>
        {children}
      </div>
    </motion.div>
  );
}