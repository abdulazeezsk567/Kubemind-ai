export const clusterStats = {
  healthScore: 67,
  activePods: 142,
  criticalIncidents: 3,
  blastRadiusRisk: 78,
  aiConfidence: 94,
  predictedFailures: 2,
};

export const aiInsight = {
  title: "Root Cause Detected",
  message:
    "PVC saturation in payment-db causing cascading latency across payment-api, Redis, and frontend response times.",
  severity: "critical" as const,
  confidence: 92,
};

export const metricTimeSeries = {
  cpu: [
    { time: "09:50", value: 32 },
    { time: "09:52", value: 35 },
    { time: "09:54", value: 38 },
    { time: "09:56", value: 42 },
    { time: "09:58", value: 48 },
    { time: "10:00", value: 55 },
    { time: "10:02", value: 72 },
    { time: "10:04", value: 88 },
    { time: "10:06", value: 91 },
  ],
  memory: [
    { time: "09:50", value: 45 },
    { time: "09:52", value: 47 },
    { time: "09:54", value: 48 },
    { time: "09:56", value: 50 },
    { time: "09:58", value: 52 },
    { time: "10:00", value: 58 },
    { time: "10:02", value: 65 },
    { time: "10:04", value: 74 },
    { time: "10:06", value: 78 },
  ],
  pvcIo: [
    { time: "09:50", value: 12 },
    { time: "09:52", value: 14 },
    { time: "09:54", value: 18 },
    { time: "09:56", value: 25 },
    { time: "09:58", value: 42 },
    { time: "10:00", value: 68 },
    { time: "10:02", value: 89 },
    { time: "10:04", value: 95 },
    { time: "10:06", value: 98 },
  ],
  network: [
    { time: "09:50", value: 120 },
    { time: "09:52", value: 125 },
    { time: "09:54", value: 130 },
    { time: "09:56", value: 145 },
    { time: "09:58", value: 180 },
    { time: "10:00", value: 220 },
    { time: "10:02", value: 310 },
    { time: "10:04", value: 380 },
    { time: "10:06", value: 420 },
  ],
};

export const incidentTimeline = [
  {
    time: "10:01",
    event: "PVC latency increased",
    severity: "warning",
    detail: "Write IOPS exceeded threshold on pvc-storage",
  },
  {
    time: "10:03",
    event: "Database slowed",
    severity: "high",
    detail: "payment-db query p99 rose from 12ms to 340ms",
  },
  {
    time: "10:04",
    event: "API retries increased",
    severity: "high",
    detail: "payment-api retry rate 12x baseline",
  },
  {
    time: "10:05",
    event: "Frontend CPU spike",
    severity: "critical",
    detail: "frontend pod CPU 88% — connection pool exhaustion",
  },
  {
    time: "10:06",
    event: "Pod restart triggered",
    severity: "critical",
    detail: "OOMKill prevented — proactive restart initiated by AI agent",
  },
];

export const rcaOutput = {
  rootCause: "PVC saturation in payment-db",
  confidence: 92,
  severity: "HIGH",
  recommendation: "Scale PVC throughput / optimize disk writes / enable write caching",
  chain:
    "pvc-storage → payment-db → payment-api → redis → frontend",
};

export const blastRadiusPredictions = [
  { service: "payment-api", probability: 92, status: "critical" },
  { service: "frontend", probability: 71, status: "high" },
  { service: "redis", probability: 38, status: "medium" },
  { service: "auth-service", probability: 22, status: "low" },
  { service: "cache-service", probability: 15, status: "low" },
];

export const podFingerprints = [
  {
    name: "payment-api",
    namespace: "production",
    normalCpu: "20-30%",
    currentCpu: "88%",
    deviation: "+190%",
    risk: "High",
    anomaly: true,
  },
  {
    name: "frontend",
    namespace: "production",
    normalCpu: "15-25%",
    currentCpu: "76%",
    deviation: "+204%",
    risk: "High",
    anomaly: true,
  },
  {
    name: "payment-db",
    namespace: "production",
    normalCpu: "35-45%",
    currentCpu: "91%",
    deviation: "+102%",
    risk: "Critical",
    anomaly: true,
  },
  {
    name: "redis",
    namespace: "production",
    normalCpu: "10-15%",
    currentCpu: "42%",
    deviation: "+180%",
    risk: "Medium",
    anomaly: true,
  },
  {
    name: "auth-service",
    namespace: "production",
    normalCpu: "8-12%",
    currentCpu: "11%",
    deviation: "+8%",
    risk: "Low",
    anomaly: false,
  },
];

export const recommendations = [
  {
    action: "Optimize PVC throughput",
    target: "pvc-storage",
    confidence: 94,
    impact: "Resolves root cause",
    priority: "critical",
  },
  {
    action: "Scale payment-api replicas",
    target: "payment-api",
    confidence: 87,
    impact: "Reduces retry pressure",
    priority: "high",
  },
  {
    action: "Increase memory limits",
    target: "frontend",
    confidence: 82,
    impact: "Prevents OOM cascade",
    priority: "high",
  },
  {
    action: "Tune retry limits",
    target: "payment-api",
    confidence: 78,
    impact: "Reduces thundering herd",
    priority: "medium",
  },
  {
    action: "Restart redis cache",
    target: "redis",
    confidence: 65,
    impact: "Clears stale connections",
    priority: "low",
  },
];

export const chatMessages = [
  {
    role: "user" as const,
    content: "Why is frontend slow?",
  },
  {
    role: "assistant" as const,
    content:
      "PVC saturation in payment-db caused backend retries, increasing frontend latency and CPU usage. The causal chain: pvc-storage (98% I/O) → payment-db (340ms p99) → payment-api (12x retries) → frontend (88% CPU). Confidence: 92%.",
  },
  {
    role: "user" as const,
    content: "Which pod caused this anomaly?",
  },
  {
    role: "assistant" as const,
    content:
      "Root origin: pvc-storage attached to payment-db. This is not a frontend issue — it's upstream storage saturation propagating through the dependency graph. payment-db shows +102% CPU deviation from learned baseline.",
  },
  {
    role: "user" as const,
    content: "What changed in the last 10 minutes?",
  },
  {
    role: "assistant" as const,
    content:
      "10:01 — PVC write latency spike\n10:03 — DB query degradation\n10:04 — API retry storm\n10:05 — Frontend CPU anomaly\n10:06 — Proactive pod restart\n\nNo deployments detected. Change correlates with disk I/O pattern, not code release.",
  },
  {
    role: "user" as const,
    content: "Which services are at risk?",
  },
  {
    role: "assistant" as const,
    content:
      "Blast radius prediction: payment-api (92%), frontend (71%), redis (38%). auth-service and cache-service remain low risk. Recommend scaling PVC within 4 minutes to prevent cascade to checkout flow.",
  },
];

export const whatIfScenario = {
  question: "What happens if Redis fails?",
  impactedPods: ["payment-api", "frontend", "auth-service"],
  latencyIncrease: "+340ms",
  blastRadius: [
    { service: "payment-api", impact: 95 },
    { service: "frontend", impact: 88 },
    { service: "auth-service", impact: 62 },
    { service: "cache-service", impact: 45 },
  ],
  failureChain: [
    "redis pod terminates",
    "payment-api cache miss rate → 100%",
    "DB connection pool saturation",
    "frontend timeout errors spike",
    "checkout flow degraded",
  ],
};

export const graphNodes = [
  { id: "frontend", label: "frontend", health: "warning", confidence: 78 },
  { id: "payment-api", label: "payment-api", health: "degraded", confidence: 85 },
  { id: "redis", label: "redis", health: "warning", confidence: 72 },
  { id: "payment-db", label: "payment-db", health: "degraded", confidence: 91 },
  { id: "pvc-storage", label: "pvc-storage", health: "critical", confidence: 96 },
  { id: "auth-service", label: "auth-service", health: "healthy", confidence: 98 },
  { id: "cache-service", label: "cache-service", health: "healthy", confidence: 97 },
];

export const graphEdges = [
  { source: "frontend", target: "payment-api", type: "depends_on" },
  { source: "frontend", target: "auth-service", type: "depends_on" },
  { source: "payment-api", target: "payment-db", type: "depends_on" },
  { source: "payment-api", target: "redis", type: "depends_on" },
  { source: "payment-db", target: "pvc-storage", type: "depends_on" },
  { source: "pvc-storage", target: "payment-db", type: "causes_latency" },
  { source: "payment-db", target: "payment-api", type: "influences" },
  { source: "payment-api", target: "frontend", type: "causes_latency" },
  { source: "redis", target: "payment-api", type: "influences" },
  { source: "payment-api", target: "redis", type: "retry_chain" },
  { source: "cache-service", target: "payment-api", type: "influences" },
];

export const futureRiskCards = [
  { title: "Checkout degradation", eta: "4 min", probability: 89 },
  { title: "Redis connection exhaustion", eta: "7 min", probability: 64 },
  { title: "Multi-pod restart cascade", eta: "12 min", probability: 41 },
];
