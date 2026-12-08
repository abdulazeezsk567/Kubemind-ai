import { motion } from "framer-motion";
import { AlertOctagon, CheckCircle2, Link2 } from "lucide-react";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import Badge from "../components/ui/Badge";
import { incidentTimeline, rcaOutput } from "../data/mockData";

const severityColors: Record<string, string> = {
  warning: "border-amber-500/50 bg-amber-500/10",
  high: "border-orange-500/50 bg-orange-500/10",
  critical: "border-rose-500/50 bg-rose-500/10",
};

export default function RootCauseAnalysis() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="Root Cause Analysis"
        subtitle="AI-powered causal reasoning — not just monitoring"
      />
      <div className="grid-bg flex-1 overflow-y-auto p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <GlowCard glow="cyan" className="p-6">
            <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              Incident Timeline
            </h3>
            <div className="relative space-y-0">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/50 via-rose-500/50 to-transparent" />
              {incidentTimeline.map((item, i) => (
                <motion.div
                  key={item.time}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="relative flex gap-4 pb-6"
                >
                  <motion.div
                    className={`z-10 mt-1 h-6 w-6 shrink-0 rounded-full border-2 ${
                      item.severity === "critical"
                        ? "border-rose-500 bg-rose-500/30"
                        : item.severity === "high"
                          ? "border-orange-500 bg-orange-500/30"
                          : "border-amber-500 bg-amber-500/30"
                    }`}
                    animate={
                      i === incidentTimeline.length - 1
                        ? { scale: [1, 1.2, 1] }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div
                    className={`flex-1 rounded-xl border p-4 ${severityColors[item.severity]}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-cyan-400">
                        {item.time}
                      </span>
                      <Badge
                        variant={
                          item.severity === "critical"
                            ? "critical"
                            : item.severity === "high"
                              ? "high"
                              : "warning"
                        }
                      >
                        {item.severity}
                      </Badge>
                    </div>
                    <p className="mt-1 font-medium text-white">{item.event}</p>
                    <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlowCard>

          <GlowCard glow="violet" className="p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-violet-500/20 p-3">
                <AlertOctagon className="h-6 w-6 text-violet-400" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-violet-400">
                  AI RCA Output
                </p>
                <h3 className="text-lg font-semibold text-white">
                  Causal Root Cause Identified
                </h3>
              </div>
            </div>

            <div className="space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Root Cause
                </p>
                <p className="mt-1 text-xl font-bold text-rose-400">
                  {rcaOutput.rootCause}
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-4">
                  <p className="text-xs text-slate-500">Confidence</p>
                  <p className="font-mono text-3xl font-bold text-cyan-400">
                    {rcaOutput.confidence}%
                  </p>
                  <motion.div
                    className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${rcaOutput.confidence}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </motion.div>
                </div>
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                  <p className="text-xs text-slate-500">Severity</p>
                  <p className="font-mono text-3xl font-bold text-rose-400">
                    {rcaOutput.severity}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Recommendation
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {rcaOutput.recommendation}
                </p>
              </div>

              <div className="rounded-xl border border-slate-700/50 bg-slate-800/20 p-4">
                <p className="flex items-center gap-2 text-xs text-slate-500">
                  <Link2 className="h-3 w-3" />
                  Causal Chain
                </p>
                <p className="mt-2 font-mono text-sm text-cyan-300">
                  {rcaOutput.chain}
                </p>
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </div>
  );
}
