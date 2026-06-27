"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/explain-problem", label: "Explain Problem" },
    { href: "/animate-code", label: "Animate Code" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: "rgba(5,8,16,0.8)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0,229,255,0.08)",
      }}
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-7 h-7 relative">
          <div
            className="absolute inset-0 rounded"
            style={{
              background: "linear-gradient(135deg, #00e5ff, #b44fff)",
              opacity: 0.9,
            }}
          />
          <div className="absolute inset-0.5 rounded bg-[#050810]" />
          <div className="absolute inset-1 rounded" style={{ background: "linear-gradient(135deg, #00e5ff, #b44fff)" }} />
        </div>
        <span
          className="font-display text-sm font-bold text-white group-hover:text-cyan-glow transition-colors"
          style={{ letterSpacing: "0.05em" }}
        >
          Code<span style={{ color: "#00e5ff" }}>Canvas</span>
        </span>
      </Link>

      <div className="flex items-center gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-4 py-1.5 rounded text-xs font-mono transition-all duration-200 ${
              pathname === link.href
                ? "text-[#00e5ff]"
                : "text-slate-400 hover:text-slate-200"
            }`}
            style={
              pathname === link.href
                ? {
                    background: "rgba(0,229,255,0.1)",
                    border: "1px solid rgba(0,229,255,0.2)",
                  }
                : {}
            }
          >
            {link.label}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
