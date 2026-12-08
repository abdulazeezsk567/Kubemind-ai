import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import GlowCard from "./GlowCard";

interface StatCardProps {
  label: string;
  value: string | number;
  suffix?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  glow?: "cyan" | "violet" | "rose" | "amber" | "emerald";
  delay?: number;
  alert?: boolean;
}

export default function StatCard({
  label,
  value,
  suffix = "",
  icon: Icon,
  trend,
  trendValue,
  glow = "cyan",
  delay = 0,
  alert = false,
}: StatCardProps) {
  return (
    <GlowCard glow={glow} delay={delay} className="p-4">
      <motion.div
        className="flex items-start justify-between"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {label}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">
            {value}
            {suffix && (
              <span className="ml-1 text-sm font-normal text-slate-400">
                {suffix}
              </span>
            )}
          </p>
          {trendValue && (
            <p
              className={`mt-1 text-xs ${
                trend === "up"
                  ? "text-rose-400"
                  : trend === "down"
                    ? "text-emerald-400"
                    : "text-slate-400"
              }`}
            >
              {trendValue}
            </p>
          )}
        </div>
        <div
          className={`rounded-lg p-2 ${
            alert
              ? "bg-rose-500/20 text-rose-400"
              : "bg-cyan-500/10 text-cyan-400"
          }`}
        >
          <Icon className="h-5 w-5" />
          {alert && (
            <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
            </span>
          )}
        </div>
      </motion.div>
    </GlowCard>
  );
}
