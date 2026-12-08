import { motion } from "framer-motion";
import { Brain, Sparkles } from "lucide-react";
import GlowCard from "./GlowCard";
import Badge from "./Badge";

interface AIInsightPanelProps {
  title: string;
  message: string;
  confidence: number;
  severity?: "critical" | "warning" | "info";
}

export default function AIInsightPanel({
  title,
  message,
  confidence,
  severity = "critical",
}: AIInsightPanelProps) {
  return (
    <GlowCard glow="violet" className="p-5">
      <div className="flex items-start gap-4">
        <motion.div
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20"
          animate={{ boxShadow: ["0 0 0px #8b5cf600", "0 0 24px #8b5cf640", "0 0 0px #8b5cf600"] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Brain className="h-6 w-6 text-violet-400" />
          <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-cyan-400 ai-pulse" />
        </motion.div>
        <motion.div
          className="flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="mb-2 flex flex-wrap items-center gap-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              AI Reasoning Engine
            </span>
            <Badge variant={severity === "critical" ? "critical" : "warning"}>
              {severity}
            </Badge>
            <span className="font-mono text-xs text-cyan-400">
              {confidence}% confidence
            </span>
          </motion.div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{message}</p>
          <motion.div
            className="mt-4 h-1 overflow-hidden rounded-full bg-slate-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1.2, delay: 0.6 }}
            />
          </motion.div>
        </motion.div>
      </div>
    </GlowCard>
  );
}
