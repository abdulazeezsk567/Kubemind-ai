import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Radar, Target } from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import Badge from "../components/ui/Badge";
import {
  blastRadiusPredictions,
  futureRiskCards,
} from "../data/mockData";

const barColors = ["#f43f5e", "#f97316", "#f59e0b", "#64748b", "#475569"];

export default function BlastRadius() {
  const [countdown, setCountdown] = useState(247);

  useEffect(() => {
    const t = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 247)), 1000);
    return () => clearInterval(t);
  }, []);

  const mins = Math.floor(countdown / 60);
  const secs = countdown % 60;

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="Blast Radius Prediction"
        subtitle="AI-predicted failure propagation across service mesh"
      />
      <motion.div className="grid-bg flex-1 overflow-y-auto p-6">
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <GlowCard glow="rose" className="p-5 md:col-span-1">
            <motion.div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-rose-400" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Current Issue Origin
                </p>
                <p className="font-mono text-2xl font-bold text-white">
                  payment-db
                </p>
              </div>
            </motion.div>
          </GlowCard>
          <GlowCard glow="amber" className="p-5 md:col-span-1">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-amber-400" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Cascade ETA Countdown
                </p>
                <p className="font-mono text-2xl font-bold text-amber-400">
                  {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                </p>
              </div>
            </div>
          </GlowCard>
          <GlowCard glow="violet" className="p-5 md:col-span-1">
            <motion.div
              className="flex items-center gap-3"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Radar className="h-8 w-8 text-violet-400" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Max Blast Radius
                </p>
                <p className="font-mono text-2xl font-bold text-violet-400">
                  78%
                </p>
              </div>
            </motion.div>
          </GlowCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <GlowCard className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">
              Predicted Impact
            </h3>
            <div className="space-y-4">
              {blastRadiusPredictions.map((p, i) => (
                <motion.div
                  key={p.service}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="font-mono text-sm text-slate-200">
                      {p.service}
                    </span>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          p.status as "critical" | "high" | "medium" | "low"
                        }
                      >
                        {p.status}
                      </Badge>
                      <span className="font-mono text-sm font-bold text-rose-400">
                        {p.probability}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${barColors[i]}, ${barColors[i]}88)`,
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${p.probability}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlowCard>

          <GlowCard glow="cyan" className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">
              Impact Graph
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={blastRadiusPredictions}
                  layout="vertical"
                  margin={{ left: 80 }}
                >
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} />
                  <YAxis
                    type="category"
                    dataKey="service"
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                    width={75}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0f1624",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="probability" radius={[0, 4, 4, 0]}>
                    {blastRadiusPredictions.map((_, i) => (
                      <Cell key={i} fill={barColors[i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlowCard>
        </div>

        <h3 className="mb-4 mt-8 text-lg font-semibold text-white">
          Future Risk Predictions
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {futureRiskCards.map((card, i) => (
            <GlowCard key={card.title} glow="rose" delay={i * 0.1} className="p-5">
              <p className="text-sm font-medium text-white">{card.title}</p>
              <p className="mt-2 font-mono text-2xl text-rose-400">
                {card.probability}%
              </p>
              <p className="mt-1 text-xs text-slate-500">ETA: {card.eta}</p>
              <motion.div
                className="mt-3 h-1 overflow-hidden rounded-full bg-slate-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="h-full bg-rose-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${card.probability}%` }}
                  transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
                />
              </motion.div>
            </GlowCard>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
