import { motion } from "framer-motion";
import { AlertTriangle, Fingerprint } from "lucide-react";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import Badge from "../components/ui/Badge";
import { podFingerprints } from "../data/mockData";

export default function PodFingerprinting() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="Pod Behavioral Fingerprinting"
        subtitle="AI-learned baselines vs current anomalies"
      />
      <div className="grid-bg flex-1 overflow-y-auto p-6">
        <div className="mb-6 rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
          <div className="flex items-center gap-3">
            <Fingerprint className="h-6 w-6 text-violet-400" />
            <div>
              <p className="text-sm font-medium text-white">
                Behavioral Learning Engine
              </p>
              <p className="text-xs text-slate-400">
                14-day baseline learned • Detecting deviations in real-time
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {podFingerprints.map((pod, i) => (
            <GlowCard
              key={pod.name}
              glow={pod.anomaly ? "rose" : "emerald"}
              delay={i * 0.08}
              className="p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-lg font-bold text-white">
                    {pod.name}
                  </p>
                  <p className="text-xs text-slate-500">{pod.namespace}</p>
                </div>
                {pod.anomaly && (
                  <motion.div
                    animate={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                  </motion.div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-800/40 p-3">
                  <p className="text-[10px] uppercase text-slate-500">Normal</p>
                  <p className="font-mono text-sm text-emerald-400">
                    CPU {pod.normalCpu}
                  </p>
                </div>
                <div
                  className={`rounded-lg p-3 ${
                    pod.anomaly ? "bg-rose-500/10" : "bg-slate-800/40"
                  }`}
                >
                  <p className="text-[10px] uppercase text-slate-500">Current</p>
                  <p
                    className={`font-mono text-sm ${
                      pod.anomaly ? "text-rose-400" : "text-slate-300"
                    }`}
                  >
                    CPU {pod.currentCpu}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase text-slate-500">
                    Deviation
                  </p>
                  <p
                    className={`font-mono text-xl font-bold ${
                      pod.anomaly ? "text-rose-400" : "text-slate-400"
                    }`}
                  >
                    {pod.deviation}
                  </p>
                </div>
                <Badge
                  variant={
                    pod.risk === "Critical"
                      ? "critical"
                      : pod.risk === "High"
                        ? "high"
                        : pod.risk === "Medium"
                          ? "medium"
                          : "low"
                  }
                >
                  {pod.risk} Risk
                </Badge>
              </div>

              {pod.anomaly && (
                <motion.div
                  className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-center text-xs font-medium text-rose-300"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ANOMALY DETECTED
                </motion.div>
              )}
            </GlowCard>
          ))}
        </div>
      </div>
    </div>
  );
}
