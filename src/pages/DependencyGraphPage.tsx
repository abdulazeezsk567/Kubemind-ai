import Header from "../components/layout/Header";
import DependencyGraph from "../components/graph/DependencyGraph";

export default function DependencyGraphPage() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Header
        title="Dependency Intelligence Graph"
        subtitle="Causal dependency mapping with live failure propagation"
      />
      <div className="grid-bg flex-1 overflow-hidden p-6">
        <DependencyGraph />
      </div>
    </div>
  );
}
