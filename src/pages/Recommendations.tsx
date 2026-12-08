import { motion } from "framer-motion";
import { ArrowRight, Lightbulb, Zap } from "lucide-react";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import Badge from "../components/ui/Badge";
import { recommendations } from "../data/mockData";

const priorityGlow = {
  critical: "rose" as const,
  high: "amber" as const,
  medium: "cyan" as const,
  low: "emerald" as const,
};

export default function Recommendations() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="AI Recommendation Engine"
        subtitle="Autonomous remediation suggestions with confidence scoring"
      />
      <div className="grid-bg flex-1 overflow-y-auto p-6">
        <GlowCard glow="violet" className="mb-6 p-4">
          <div className="flex items-center gap-3">
            <Lightbulb className="h-6 w-6 text-amber-400" />
            <p className="text-sm text-slate-300">
              Recommendations ranked by causal impact and confidence. Execute
              via GitOps or one-click apply (demo mode).
            </p>
          </div>
        </GlowCard>

        <div className="space-y-4">
          {recommendations.map((rec, i) => (
            <GlowCard
              key={rec.action}
              glow={priorityGlow[rec.priority as keyof typeof priorityGlow]}
              delay={i * 0.1}
              className="p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        rec.priority === "critical"
                          ? "critical"
                          : rec.priority === "high"
                            ? "high"
                            : rec.priority === "medium"
                              ? "medium"
                              : "low"
                      }
                    >
                      {rec.priority}
                    </Badge>
                    <span className="font-mono text-xs text-slate-500">
                      → {rec.target}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {rec.action}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{rec.impact}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Confidence</p>
                  <p className="font-mono text-2xl font-bold text-cyan-400">
                    {rec.confidence}%
                  </p>
                  <motion.div
                    className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-800"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${rec.confidence}%` }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                    />
                  </motion.div>
                </div>
              </div>
              <motion.button
                type="button"
                className="mt-4 flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-500/20"
                whileHover={{ x: 4 }}
              >
                <Zap className="h-4 w-4" />
                Apply Recommendation
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </GlowCard>
          ))}
        </div>
      </div>
    </div>
  );
}
