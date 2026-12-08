import { motion } from "framer-motion";
import { Activity, Bell, Cpu, Zap } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/50 px-6 py-4 backdrop-blur-sm">
      <div>
        <motion.h2
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold text-white"
        >
          {title}
        </motion.h2>
        {subtitle && (
          <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-700/50 bg-slate-900/50 px-3 py-1.5 md:flex">
          <Cpu className="h-3.5 w-3.5 text-cyan-400" />
          <span className="font-mono text-xs text-slate-300">prod-cluster-01</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <motion.div
          className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5"
          animate={{ boxShadow: ["0 0 0px #f59e0b00", "0 0 12px #f59e0b30", "0 0 0px #f59e0b00"] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Zap className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-xs font-medium text-amber-300">3 Active Incidents</span>
        </motion.div>
        <button
          type="button"
          className="relative rounded-lg border border-slate-700/50 p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5">
          <Activity className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs text-emerald-300">AI Agent Online</span>
        </div>
      </div>
    </header>
  );
}
