import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Brain,
  Cpu,
  Radar,
  Server,
  TrendingUp,
} from "lucide-react";
import Header from "../components/layout/Header";
import StatCard from "../components/ui/StatCard";
import MetricChart from "../components/ui/MetricChart";
import AIInsightPanel from "../components/ui/AIInsightPanel";
import { aiInsight, clusterStats, metricTimeSeries } from "../data/mockData";

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="Mission Control"
        subtitle="Autonomous Kubernetes Intelligence & Causal Analysis"
      />
      <div className="grid-bg flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          <StatCard
            label="Cluster Health"
            value={clusterStats.healthScore}
            suffix="/100"
            icon={Activity}
            trend="down"
            trendValue="↓ 12% from baseline"
            glow="amber"
            delay={0}
            alert
          />
          <StatCard
            label="Active Pods"
            value={clusterStats.activePods}
            icon={Server}
            glow="cyan"
            delay={0.05}
          />
          <StatCard
            label="Critical Incidents"
            value={clusterStats.criticalIncidents}
            icon={AlertTriangle}
            trend="up"
            trendValue="↑ 2 in last hour"
            glow="rose"
            delay={0.1}
            alert
          />
          <StatCard
            label="Blast Radius Risk"
            value={clusterStats.blastRadiusRisk}
            suffix="%"
            icon={Radar}
            trend="up"
            trendValue="High propagation risk"
            glow="rose"
            delay={0.15}
            alert
          />
          <StatCard
            label="AI Confidence"
            value={clusterStats.aiConfidence}
            suffix="%"
            icon={Brain}
            glow="violet"
            delay={0.2}
          />
          <StatCard
            label="Predicted Failures"
            value={clusterStats.predictedFailures}
            icon={TrendingUp}
            trend="up"
            trendValue="Within 15 min window"
            glow="amber"
            delay={0.25}
            alert
          />
        </div>

        <div className="mt-6">
          <AIInsightPanel
            title={aiInsight.title}
            message={aiInsight.message}
            confidence={aiInsight.confidence}
            severity={aiInsight.severity}
          />
        </div>

        <motion.div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricChart
            title="CPU Utilization"
            data={metricTimeSeries.cpu}
            color="#22d3ee"
            delay={0.3}
          />
          <MetricChart
            title="Memory Usage"
            data={metricTimeSeries.memory}
            color="#8b5cf6"
            delay={0.35}
          />
          <MetricChart
            title="PVC I/O Saturation"
            data={metricTimeSeries.pvcIo}
            color="#f43f5e"
            unit="%"
            delay={0.4}
          />
          <MetricChart
            title="Network Traffic"
            data={metricTimeSeries.network}
            color="#10b981"
            unit=" MB/s"
            delay={0.45}
          />
        </motion.div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-4 lg:col-span-2">
            <div className="mb-3 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-400" />
              <h3 className="font-medium text-white">Active Anomaly Stream</h3>
              <span className="ml-auto flex items-center gap-1 text-xs text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Live
              </span>
            </div>
            <motion.div className="space-y-2 font-mono text-xs">
              {[
                "[10:06:12] payment-db: PVC write latency 340ms (threshold: 50ms)",
                "[10:05:44] payment-api: retry storm detected — 847 retries/min",
                "[10:05:21] frontend: CPU deviation +204% from learned baseline",
                "[10:04:58] redis: connection pool wait time elevated",
                "[10:04:12] AI Agent: causal chain identified — confidence 92%",
              ].map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="rounded-lg bg-slate-800/40 px-3 py-2 text-slate-300"
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>
          </div>
          <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
            <h3 className="mb-3 text-sm font-medium text-violet-300">
              AI Agent Actions
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Mapped dependency graph (7 nodes, 11 edges)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Identified root cause: PVC saturation
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400">⟳</span>
                Predicting blast radius expansion...
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">→</span>
                Generating remediation plan
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
