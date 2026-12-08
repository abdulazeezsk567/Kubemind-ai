import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  glow?: "cyan" | "violet" | "rose" | "amber" | "emerald";
}

const glowColors = {
  cyan: "from-cyan-500/20 via-transparent to-violet-500/10",
  violet: "from-violet-500/20 via-transparent to-cyan-500/10",
  rose: "from-rose-500/20 via-transparent to-amber-500/10",
  amber: "from-amber-500/20 via-transparent to-rose-500/10",
  emerald: "from-emerald-500/20 via-transparent to-cyan-500/10",
};

export default function GlowCard({
  children,
  className = "",
  delay = 0,
  glow = "cyan",
}: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`relative overflow-hidden rounded-xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl ${className}`}
    >
      <motion.div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glowColors[glow]}`}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
