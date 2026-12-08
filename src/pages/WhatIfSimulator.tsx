import { useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, Play } from "lucide-react";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import Badge from "../components/ui/Badge";
import { whatIfScenario } from "../data/mockData";

const scenarios = [
  "What happens if Redis fails?",
  "What happens if payment-db crashes?",
  "What happens if PVC is detached?",
  "What happens if frontend scales to 0?",
];

export default function WhatIfSimulator() {
  const [active, setActive] = useState(whatIfScenario.question);
  const [simulating, setSimulating] = useState(false);
  const [showResults, setShowResults] = useState(true);

  const runSimulation = (q: string) => {
    setActive(q);
    setShowResults(false);
    setSimulating(true);
    setTimeout(() => {
      setSimulating(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="What-If Simulator"
        subtitle="Predict failure cascades before they happen"
      />
      <div className="grid-bg flex-1 overflow-y-auto p-6">
        <GlowCard glow="violet" className="mb-6 p-6">
          <div className="flex items-center gap-3">
            <FlaskConical className="h-8 w-8 text-violet-400" />
            <div>
              <p className="text-lg font-semibold text-white">{active}</p>
              <p className="text-sm text-slate-400">
                Monte Carlo failure simulation • Demo mode
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {scenarios.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => runSimulation(q)}
                className={`rounded-lg px-3 py-2 text-xs transition ${
                  active === q
                    ? "bg-violet-500/20 text-violet-300 border border-violet-500/40"
                    : "bg-slate-800/50 text-slate-400 border border-slate-700/30 hover:text-white"
                }`}
              >
                {q}
              </button>
            ))}
          </div>
          <motion.button
            type="button"
            onClick={() => runSimulation(active)}
            disabled={simulating}
            className="mt-4 flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
          >
            <Play className="h-4 w-4" />
            {simulating ? "Simulating..." : "Run Simulation"}
          </motion.button>
        </GlowCard>

        {simulating && (
          <motion.div
            className="mb-6 flex items-center justify-center gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-8"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
            <span className="text-cyan-300">
              Propagating failure through dependency graph...
            </span>
          </motion.div>
        )}

        {showResults && !simulating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <GlowCard className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Impacted Pods
              </h3>
              <div className="flex flex-wrap gap-2">
                {whatIfScenario.impactedPods.map((pod, i) => (
                  <motion.span
                    key={pod}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 font-mono text-sm text-rose-300"
                  >
                    {pod}
                  </motion.span>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Predicted latency increase:{" "}
                <span className="font-mono text-rose-400">
                  {whatIfScenario.latencyIncrease}
                </span>
              </p>
            </GlowCard>

            <GlowCard glow="rose" className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Blast Radius
              </h3>
              <div className="space-y-3">
                {whatIfScenario.blastRadius.map((item, i) => (
                  <motion.div key={item.service} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                    <div className="mb-1 flex justify-between">
                      <span className="font-mono text-sm">{item.service}</span>
                      <span className="text-rose-400">{item.impact}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <motion.div
                        className="h-full rounded-full bg-rose-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.impact}%` }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlowCard>

            <GlowCard glow="amber" className="p-6 lg:col-span-2">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Failure Chain
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {whatIfScenario.failureChain.map((step, i) => (
                  <motion.div key={step} className="flex items-center gap-2">
                    <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-200">
                      {step}
                    </span>
                    {i < whatIfScenario.failureChain.length - 1 && (
                      <span className="text-slate-500">→</span>
                    )}
                  </motion.div>
                ))}
              </div>
              <div className="mt-4">
                <Badge variant="critical">Simulation Complete</Badge>
              </div>
            </GlowCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
