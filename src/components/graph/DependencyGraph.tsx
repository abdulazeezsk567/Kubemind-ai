import { useEffect, useRef, useState } from "react";
import cytoscape, { type Core, type NodeSingular } from "cytoscape";
import { motion, AnimatePresence } from "framer-motion";
import { graphNodes, graphEdges } from "../../data/mockData";
import GlowCard from "../ui/GlowCard";
import Badge from "../ui/Badge";

const healthColors: Record<string, string> = {
  healthy: "#10b981",
  warning: "#f59e0b",
  degraded: "#f97316",
  critical: "#f43f5e",
};

const edgeColors: Record<string, string> = {
  depends_on: "#475569",
  influences: "#8b5cf6",
  causes_latency: "#f43f5e",
  retry_chain: "#f59e0b",
};

export default function DependencyGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    label: string;
    health: string;
    confidence: number;
  } | null>(null);
  const [propagationStep, setPropagationStep] = useState(0);

  const propagationOrder = [
    "pvc-storage",
    "payment-db",
    "payment-api",
    "redis",
    "frontend",
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = [
      ...graphNodes.map((n) => ({
        data: {
          id: n.id,
          label: n.label,
          health: n.health,
          confidence: n.confidence,
        },
      })),
      ...graphEdges.map((e, i) => ({
        data: {
          id: `e${i}`,
          source: e.source,
          target: e.target,
          type: e.type,
        },
      })),
    ];

    const cy = cytoscape({
      container: containerRef.current,
      elements,
      style: [
        {
          selector: "node",
          style: {
            label: "data(label)",
            "text-valign": "center",
            "text-halign": "center",
            color: "#e2e8f0",
            "font-size": "11px",
            "font-family": "JetBrains Mono, monospace",
            "background-color": (ele: NodeSingular) =>
              healthColors[ele.data("health")] || "#64748b",
            width: 72,
            height: 72,
            "border-width": 3,
            "border-color": "#0f172a",
            "text-outline-color": "#0f172a",
            "text-outline-width": 2,
            "overlay-opacity": 0,
          },
        },
        {
          selector: "node.highlighted",
          style: {
            "border-color": "#22d3ee",
            "border-width": 4,
          },
        },
        {
          selector: "node.pulse",
          style: {
            "border-color": "#f43f5e",
            "border-width": 5,
          },
        },
        {
          selector: "edge",
          style: {
            width: 2,
            "line-color": (ele) => edgeColors[ele.data("type")] || "#475569",
            "target-arrow-color": (ele) =>
              edgeColors[ele.data("type")] || "#475569",
            "target-arrow-shape": "triangle",
            "curve-style": "bezier",
            label: "data(type)",
            "font-size": "8px",
            color: "#64748b",
            "text-rotation": "autorotate",
            "text-margin-y": -8,
          },
        },
        {
          selector: "edge.active-flow",
          style: {
            width: 4,
            "line-color": "#f43f5e",
            "target-arrow-color": "#f43f5e",
            "line-style": "dashed",
          },
        },
      ],
      layout: {
        name: "breadthfirst",
        directed: true,
        padding: 40,
        spacingFactor: 1.4,
        roots: ["#pvc-storage"],
      },
      minZoom: 0.4,
      maxZoom: 2,
      wheelSensitivity: 0.3,
    });

    cy.on("tap", "node", (evt) => {
      const node = evt.target;
      setSelectedNode({
        id: node.id(),
        label: node.data("label"),
        health: node.data("health"),
        confidence: node.data("confidence"),
      });
    });

    cy.on("tap", (evt) => {
      if (evt.target === cy) setSelectedNode(null);
    });

    cyRef.current = cy;

    return () => {
      cy.destroy();
    };
  }, []);

  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;

    cy.nodes().removeClass("highlighted pulse");
    cy.edges().removeClass("active-flow");

    const activeId = propagationOrder[propagationStep];
    if (activeId) {
      cy.getElementById(activeId).addClass("pulse");
      propagationOrder.slice(0, propagationStep + 1).forEach((id) => {
        cy.getElementById(id).addClass("highlighted");
      });
      if (propagationStep > 0) {
        const prev = propagationOrder[propagationStep - 1];
        cy.edges(`[source = "${prev}"][target = "${activeId}"]`).addClass(
          "active-flow",
        );
        cy.edges(`[source = "${activeId}"][target = "${prev}"]`).addClass(
          "active-flow",
        );
      }
    }
  }, [propagationStep]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPropagationStep((s) => (s + 1) % (propagationOrder.length + 1));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <GlowCard className="flex h-full min-h-[520px] flex-col p-4" glow="cyan">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <motion.div>
          <h3 className="text-lg font-semibold text-white">
            Causal Dependency Intelligence
          </h3>
          <p className="text-sm text-slate-400">
            Failure propagation: PVC → DB → API → Frontend
          </p>
        </motion.div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(edgeColors).map(([type, color]) => (
            <span
              key={type}
              className="flex items-center gap-1.5 rounded-full border border-slate-700/50 px-2 py-1 text-[10px] text-slate-400"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {type.replace("_", " ")}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex-1">
        <div ref={containerRef} className="cy-container" />
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-4 top-4 w-56 rounded-xl border border-slate-700/50 bg-slate-900/95 p-4 backdrop-blur-xl"
            >
              <p className="font-mono text-sm font-bold text-white">
                {selectedNode.label}
              </p>
              <div className="mt-2 flex gap-2">
                <Badge
                  variant={
                    selectedNode.health as "critical" | "warning" | "healthy"
                  }
                >
                  {selectedNode.health}
                </Badge>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                AI Confidence
              </p>
              <p className="font-mono text-lg text-cyan-400">
                {selectedNode.confidence}%
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="h-2 w-2 rounded-full bg-rose-500" />
          <span className="text-xs text-rose-300">
            Live failure propagation • Step {propagationStep + 1}/
            {propagationOrder.length}
          </span>
        </motion.div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {propagationOrder.map((id, i) => (
          <button
            key={id}
            type="button"
            onClick={() => setPropagationStep(i)}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
              propagationStep >= i
                ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                : "bg-slate-800/50 text-slate-500 border border-slate-700/30"
            }`}
          >
            {id}
          </button>
        ))}
      </div>
    </GlowCard>
  );
}
