import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, User } from "lucide-react";
import Header from "../components/layout/Header";
import GlowCard from "../components/ui/GlowCard";
import { chatMessages } from "../data/mockData";

const suggestedQuestions = [
  "Why is frontend slow?",
  "Which pod caused this anomaly?",
  "What changed in the last 10 minutes?",
  "Which services are at risk?",
];

export default function AIChatPage() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user" as const, content: text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant" as const,
          content:
            "Analyzing causal dependency graph... PVC saturation in payment-db remains the primary root cause. Blast radius: payment-api (92%), frontend (71%). Recommend scaling PVC throughput immediately.",
        },
      ]);
      setTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="AI Infrastructure Assistant"
        subtitle="ChatGPT for Kubernetes Operations — causal reasoning, not metrics"
      />
      <div className="grid-bg flex flex-1 flex-col overflow-hidden p-6">
        <GlowCard className="flex flex-1 flex-col overflow-hidden" glow="violet">
          <div className="border-b border-slate-700/50 px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-400" />
              <span className="text-sm text-slate-400">
                KubeMind AI • Context: prod-cluster-01 • Incident active
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300 transition hover:bg-cyan-500/20"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={`${msg.role}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      msg.role === "user"
                        ? "bg-cyan-500/20 text-cyan-400"
                        : "bg-violet-500/20 text-violet-400"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-cyan-500/10 text-cyan-100 border border-cyan-500/20"
                        : "bg-slate-800/80 text-slate-200 border border-slate-700/50"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20">
                  <Bot className="h-4 w-4 text-violet-400" />
                </div>
                <div className="flex gap-1 rounded-2xl border border-slate-700/50 bg-slate-800/80 px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-2 w-2 rounded-full bg-violet-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <form
            className="border-t border-slate-700/50 p-4"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about incidents, root causes, blast radius..."
                className="flex-1 rounded-xl border border-slate-700/50 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </div>
          </form>
        </GlowCard>
      </div>
    </div>
  );
}
