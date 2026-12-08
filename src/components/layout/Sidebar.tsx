import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  GitBranch,
  Search,
  Radar,
  MessageSquare,
  Play,
  Fingerprint,
  Lightbulb,
  FlaskConical,
  Brain,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Mission Control" },
  { to: "/dependency-graph", icon: GitBranch, label: "Dependency Graph" },
  { to: "/root-cause", icon: Search, label: "Root Cause Analysis" },
  { to: "/blast-radius", icon: Radar, label: "Blast Radius" },
  { to: "/ai-chat", icon: MessageSquare, label: "AI Assistant" },
  { to: "/incident-replay", icon: Play, label: "Incident Replay" },
  { to: "/fingerprints", icon: Fingerprint, label: "Pod Fingerprints" },
  { to: "/recommendations", icon: Lightbulb, label: "Recommendations" },
  { to: "/what-if", icon: FlaskConical, label: "What-If Simulator" },
];

export default function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
      <div className="border-b border-slate-800/80 p-5">
        <div className="flex items-center gap-3">
          <motion.div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <Brain className="h-5 w-5 text-white" />
          </motion.div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              KubeMind<span className="text-cyan-400">AI</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              K8s Intelligence
            </p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 shadow-[inset_0_0_20px_rgba(34,211,238,0.08)]"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`h-4 w-4 ${isActive ? "text-cyan-400" : ""}`} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-400"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <motion.div
        className="m-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <p className="text-[10px] font-medium uppercase tracking-wider text-cyan-400/80">
          AI Agent Status
        </p>
        <p className="mt-1 text-xs text-slate-300">Analyzing cluster • Live</p>
        <motion.div className="mt-2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1 flex-1 rounded-full bg-cyan-500/60"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </motion.div>
    </aside>
  );
}
