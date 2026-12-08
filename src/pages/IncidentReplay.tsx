import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import Badge from "../components/ui/Badge";
import { incidentTimeline } from "../data/mockData";

export default function IncidentReplay() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= incidentTimeline.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [playing]);

  const progress = ((step + 1) / incidentTimeline.length) * 100;

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="Incident Replay Mode"
        subtitle="Movie-style timeline replay of cascading failures"
      />
      <div className="grid-bg flex-1 overflow-y-auto p-6">
        <GlowCard glow="cyan" className="p-8">
          <div className="mb-8 text-center">
            <p className="text-xs uppercase tracking-widest text-cyan-400">
              Incident Playback
            </p>
            <p className="mt-2 font-mono text-4xl font-bold text-white">
              {incidentTimeline[step]?.time ?? "—"}
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-2 text-lg text-slate-300"
              >
                {incidentTimeline[step]?.event}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="relative mb-8">
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 via-violet-500 to-rose-500"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={incidentTimeline.length - 1}
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
              className="absolute inset-0 w-full cursor-pointer opacity-0"
            />
            <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-500">
              {incidentTimeline.map((t) => (
                <span key={t.time}>{t.time}</span>
              ))}
            </div>
          </div>

          <div className="mb-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setStep(0)}
              className="rounded-xl border border-slate-700/50 p-3 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <RotateCcw className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="rounded-xl border border-slate-700/50 p-3 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <SkipBack className="h-5 w-5" />
            </button>
            <motion.button
              type="button"
              onClick={() => setPlaying(!playing)}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {playing ? (
                <Pause className="h-7 w-7" />
              ) : (
                <Play className="h-7 w-7 ml-0.5" />
              )}
            </motion.button>
            <button
              type="button"
              onClick={() =>
                setStep((s) => Math.min(incidentTimeline.length - 1, s + 1))
              }
              className="rounded-xl border border-slate-700/50 p-3 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <SkipForward className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-5">
            {incidentTimeline.map((item, i) => (
              <motion.button
                key={item.time}
                type="button"
                onClick={() => setStep(i)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  i <= step
                    ? "border-cyan-500/40 bg-cyan-500/10"
                    : "border-slate-700/30 bg-slate-900/30 opacity-50"
                }`}
                animate={
                  i === step
                    ? {
                        boxShadow: [
                          "0 0 0px #22d3ee00",
                          "0 0 24px #22d3ee40",
                          "0 0 0px #22d3ee00",
                        ],
                      }
                    : {}
                }
                transition={{ duration: 2, repeat: i === step ? Infinity : 0 }}
              >
                <p className="font-mono text-xs text-cyan-400">{item.time}</p>
                <p className="mt-1 text-sm font-medium text-white">
                  {item.event}
                </p>
                <Badge
                  variant={
                    item.severity === "critical"
                      ? "critical"
                      : item.severity === "high"
                        ? "high"
                        : "warning"
                  }
                  className="mt-2"
                >
                  {item.severity}
                </Badge>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 rounded-xl border border-slate-700/50 bg-slate-900/50 p-4"
            >
              <p className="text-xs uppercase text-slate-500">Event Detail</p>
              <p className="mt-1 text-sm text-slate-300">
                {incidentTimeline[step]?.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </GlowCard>
      </div>
    </div>
  );
}
