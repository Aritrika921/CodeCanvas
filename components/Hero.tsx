"use client";
import { motion } from "framer-motion";
import Link from "next/link";

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated grid */}
      <div
        className="absolute inset-0 bg-grid"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "rgba(0,229,255,0.06)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "rgba(180,79,255,0.06)" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{ background: "rgba(0,229,255,0.03)" }}
      />

      {/* Corner accents */}
      <div
        className="absolute top-0 left-0 w-64 h-64"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,229,255,0.08) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-64 h-64"
        style={{
          background:
            "linear-gradient(315deg, rgba(180,79,255,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Scan line effect */}
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,229,255,0.15), transparent)",
        }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

function FloatingCode() {
  const snippets = [
    { code: "O(n log n)", x: "8%", y: "20%" },
    { code: "dp[i] = max(dp[i-1], val)", x: "78%", y: "15%" },
    { code: "left, right = 0, n-1", x: "85%", y: "65%" },
    { code: "freq[num] += 1", x: "5%", y: "70%" },
    { code: "stack.append(node)", x: "60%", y: "82%" },
    { code: "while l < r:", x: "20%", y: "88%" },
  ];

  return (
    <>
      {snippets.map((s, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-xs select-none pointer-events-none"
          style={{
            left: s.x,
            top: s.y,
            color: i % 2 === 0 ? "rgba(0,229,255,0.2)" : "rgba(180,79,255,0.2)",
          }}
          animate={{ y: [0, -8, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{
            duration: 4 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.8,
          }}
        >
          {s.code}
        </motion.div>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <GridBackground />
      <FloatingCode />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <span
            className="font-mono text-xs px-3 py-1 rounded-full"
            style={{
              background: "rgba(0,229,255,0.08)",
              border: "1px solid rgba(0,229,255,0.2)",
              color: "#00e5ff",
            }}
          >
            ⚡ AI-Powered Code Visualization
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-6xl md:text-8xl font-bold mb-4 leading-none"
        >
          <span className="text-white">Code</span>
          <span
            style={{
              color: "#00e5ff",
              textShadow: "0 0 30px rgba(0,229,255,0.5), 0 0 60px rgba(0,229,255,0.2)",
            }}
          >
            Canvas
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 mb-3 font-body"
        >
          Turn logic into visual understanding.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-slate-600 mb-14 font-mono"
        >
          Powered by Claude AI · Real-time execution tracing · Beautiful animations
        </motion.p>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-2xl"
        >
          <FeatureCard
            href="/explain-problem"
            icon="◈"
            title="Explain Problem"
            description="Paste any coding problem. Get human-friendly explanations, brute force & optimal solutions, time/space complexity, dry runs, and interactive visualizations."
            color="cyan"
            tags={["LeetCode", "Interviews", "Algorithms"]}
          />
          <FeatureCard
            href="/animate-code"
            icon="◉"
            title="Animate Code"
            description="Paste any source code. Watch it execute step-by-step with variables, arrays, hashmaps, stacks, trees, and graphs animated in real-time."
            color="purple"
            tags={["Python", "JS", "Java", "C++"]}
          />
        </motion.div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-xs text-slate-700 font-mono"
        >
          Works with any algorithm · No hardcoded examples · Fully dynamic
        </motion.p>
      </div>
    </div>
  );
}

function FeatureCard({
  href,
  icon,
  title,
  description,
  color,
  tags,
}: {
  href: string;
  icon: string;
  title: string;
  description: string;
  color: "cyan" | "purple";
  tags: string[];
}) {
  const isCyan = color === "cyan";
  const accent = isCyan ? "#00e5ff" : "#b44fff";
  const glowColor = isCyan ? "rgba(0,229,255," : "rgba(180,79,255,";

  return (
    <Link href={href} className="group block">
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative p-6 rounded-2xl text-left overflow-hidden cursor-pointer"
        style={{
          background: `linear-gradient(135deg, ${glowColor}0.04) 0%, rgba(10,15,30,0.9) 100%)`,
          border: `1px solid ${glowColor}0.2)`,
          transition: "box-shadow 0.3s",
        }}
        onHoverStart={(e) => {
          (e.target as HTMLElement).style.boxShadow = `0 0 40px ${glowColor}0.15), 0 0 80px ${glowColor}0.05)`;
        }}
        onHoverEnd={(e) => {
          (e.target as HTMLElement).style.boxShadow = "none";
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            opacity: 0.6,
          }}
        />

        {/* Icon */}
        <div
          className="text-2xl mb-4"
          style={{ color: accent, textShadow: `0 0 15px ${accent}` }}
        >
          {icon}
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-opacity-90">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed mb-4">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2 py-0.5 rounded"
              style={{
                background: `${glowColor}0.08)`,
                border: `1px solid ${glowColor}0.2)`,
                color: accent,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute bottom-5 right-5 text-xs font-mono"
          style={{ color: accent }}
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          →
        </motion.div>
      </motion.div>
    </Link>
  );
}
