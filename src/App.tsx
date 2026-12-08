import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import DependencyGraphPage from "./pages/DependencyGraphPage";
import RootCauseAnalysis from "./pages/RootCauseAnalysis";
import BlastRadius from "./pages/BlastRadius";
import AIChatPage from "./pages/AIChatPage";
import IncidentReplay from "./pages/IncidentReplay";
import PodFingerprinting from "./pages/PodFingerprinting";
import Recommendations from "./pages/Recommendations";
import WhatIfSimulator from "./pages/WhatIfSimulator";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="dependency-graph" element={<DependencyGraphPage />} />
        <Route path="root-cause" element={<RootCauseAnalysis />} />
        <Route path="blast-radius" element={<BlastRadius />} />
        <Route path="ai-chat" element={<AIChatPage />} />
        <Route path="incident-replay" element={<IncidentReplay />} />
        <Route path="fingerprints" element={<PodFingerprinting />} />
        <Route path="recommendations" element={<Recommendations />} />
        <Route path="what-if" element={<WhatIfSimulator />} />
      </Route>
    </Routes>
  );
}
